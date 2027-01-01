import maxBy from '../../src/array/maxBy.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('maxBy -- Grabs the max number', () => {
  const result = maxBy(x => x.size, [{ size: 4 }, { size: 2 }, { size: 6 }, { size: 3 }])

  assert.deepEqual(result, { size: 6 })
})

test('maxBy -- Grabs the max letter', () => {
  const result = maxBy(x => x.alpha, [{ alpha: 'b' }, { alpha: 'c' }, { alpha: 'a' }])

  assert.deepEqual(result, { alpha: 'c' })
})

test('maxBy -- It is curried', () => {
  const m = maxBy(x => x.size)
  const result = m([{ size: 4 }, { size: 2 }, { size: 6 }, { size: 3 }])

  assert.deepEqual(result, { size: 6 })
})

test('maxBy -- Returns undefined for an empty list, like max', () => {
  assert.equal(maxBy(x => x, []), undefined)
  assert.equal(maxBy(x => x, new Set()), undefined)
})

test('maxBy -- Works with any iterable', () => {
  assert.deepEqual(maxBy(x => x.v, new Set([{ v: 2 }, { v: 3 }, { v: 1 }])), { v: 3 })
})

test('maxBy -- Keeps the first value on a tie, and calls fn once per value', () => {
  let calls = 0
  const result = maxBy(x => { calls++; return x.v }, [{ v: 1, id: 'a' }, { v: 1, id: 'b' }])

  assert.equal(result.id, 'a')
  assert.equal(calls, 2)
})

test('maxBy -- Returns the value with a NaN key no matter where it is in the list', () => {
  const bad = { v: NaN }

  assert.equal(maxBy(x => x.v, [bad, { v: 1 }, { v: 2 }]), bad)
  assert.equal(maxBy(x => x.v, [{ v: 1 }, bad, { v: 2 }]), bad)
  assert.equal(maxBy(x => x.v, [{ v: 1 }, { v: 2 }, bad]), bad)
})
