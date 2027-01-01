import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import through from '../../src/function/through.js'
import into from '../../src/function/into.js'
import concatMap from '../../src/array/concatMap.js'
import drop from '../../src/array/drop.js'
import filter from '../../src/array/filter.js'
import map from '../../src/array/map.js'
import take from '../../src/array/take.js'
import uniq from '../../src/array/uniq.js'

const isEven = n => n % 2 === 0

const collect = async source => {
  const results = []

  for await (const x of source) {
    results.push(x)
  }

  return results
}

// Counts up from 1, and keeps track of what was read and if it was closed
const counter = (end = Infinity) => {
  const seen = { read: 0, closed: false }

  async function * count () {
    try {
      while (seen.read < end) {
        seen.read += 1
        yield seen.read
      }
    } finally {
      seen.closed = true
    }
  }

  return { seen, source: count() }
}

// Follows the protocol like one from another library, it groups values and holds on to the last group
const pairs = xf => {
  let group = []

  return {
    '@@transducer/init': () => xf['@@transducer/init'](),
    '@@transducer/step': (acc, x) => {
      group.push(x)

      if (group.length < 2) {
        return acc
      }

      const full = group

      group = []

      return xf['@@transducer/step'](acc, full)
    },
    '@@transducer/result': acc =>
      xf['@@transducer/result'](group.length ? xf['@@transducer/step'](acc, group) : acc)
  }
}

test('through -- Runs async data through every step in order', async () => {
  const { seen, source } = counter(6)

  assert.deepEqual(await collect(through([map(n => n + 1), filter(isEven)], source)), [2, 4, 6])
  assert.deepEqual(seen, { read: 6, closed: true })
})

test('through -- Gives the same results as into', async () => {
  const list = [1, 2, 2, 3, 4, 5, 5, 6, 7, 8]
  const chains = [
    [],
    [uniq, drop(1)],
    [concatMap(n => [n, n * 10]), take(5)],
    [filter(isEven), take(0)],
    [pairs, take(2)],
    [pairs]
  ]

  for (const chain of chains) {
    assert.deepEqual(await collect(through(chain, Readable.from(list))), into([], chain, list))
  }
})

test('through -- Stops reading and closes the source once take has enough', async () => {
  const { seen, source } = counter()

  assert.deepEqual(await collect(through([filter(isEven), take(2)], source)), [2, 4])
  assert.deepEqual(seen, { read: 4, closed: true })
})

test('through -- Only reads when a result is asked for', async () => {
  const { seen, source } = counter()
  const results = through([map(n => n * 2)], source)

  assert.equal(seen.read, 0)
  assert.deepEqual(await results.next(), { value: 2, done: false })
  assert.equal(seen.read, 1)
  await results.return()
  assert.equal(seen.closed, true, 'Leaving early closes the source')
})

test('through -- Closes the source in the middle of many results', async () => {
  const { seen, source } = counter()
  const results = through([concatMap(n => [n, n, n])], source)

  assert.deepEqual(await results.next(), { value: 1, done: false })
  await results.return()

  assert.deepEqual(seen, { read: 1, closed: true })
})

test('through -- Hands over values that a step held on to', async () => {
  assert.deepEqual(await collect(through([pairs], counter(5).source)), [[1, 2], [3, 4], [5]])
})

test('through -- Opens up groups, and stops in the middle of one', async () => {
  async function * groups () {
    yield [1, 2, 3]
    yield []
    yield [4, 5, 6]
    throw new Error('Read too far')
  }

  assert.deepEqual(await collect(through([concatMap(g => g), filter(isEven), take(2)], groups())), [2, 4])
})

test('through -- Passes on errors after the results before them', async () => {
  const results = []
  const { seen, source } = counter()
  const failing = through([map(n => {
    if (n === 3) {
      throw new Error('bad step')
    }

    return n
  })], source)

  await assert.rejects(async () => {
    for await (const x of failing) {
      results.push(x)
    }
  }, { message: 'bad step' })
  assert.deepEqual(results, [1, 2])
  assert.equal(seen.closed, true)

  async function * broken () {
    yield 1
    throw new Error('bad source')
  }

  await assert.rejects(collect(through([map(n => n)], broken())), { message: 'bad source' })
})

test('through -- Takes normal iterables and closes them too', async () => {
  let closed = false

  function * naturals () {
    let n = 1

    try {
      while (true) yield n++
    } finally {
      closed = true
    }
  }

  assert.deepEqual(await collect(through([take(2)], new Set([5, 10, 15]))), [5, 10])
  assert.deepEqual(await collect(through([take(3)], naturals())), [1, 2, 3])
  assert.equal(closed, true)
})

test('through -- Takes a single transducer without an array', async () => {
  assert.deepEqual(await collect(through(map(n => n * 2), [1, 2])), [2, 4])
})

test('through -- Is curried, and nothing leaks between runs', async () => {
  const firstTwo = through([take(2)])
  const [a, b] = await Promise.all([collect(firstTwo([1, 2, 3])), collect(firstTwo([4, 5, 6]))])

  assert.deepEqual(a, [1, 2])
  assert.deepEqual(b, [4, 5])
})

test('through -- Throws right away when a step is not a transducer', () => {
  assert.throws(() => through(['nope'], [1]), TypeError)
})
