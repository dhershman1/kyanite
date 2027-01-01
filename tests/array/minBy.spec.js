import minBy from '../../src/array/minBy.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('minBy -- Grabs the max number', () => {
  const result = minBy(x => x.size, [{ size: 4 }, { size: 2 }, { size: 6 }, { size: 3 }])

  assert.deepEqual(result, { size: 2 })
})

test('minBy -- Grabs the max letter', () => {
  const result = minBy(x => x.alpha, [{ alpha: 'b' }, { alpha: 'c' }, { alpha: 'a' }])

  assert.deepEqual(result, { alpha: 'a' })
})

test('minBy -- It is curried', () => {
  const m = minBy(x => x.size)
  const result = m([{ size: 4 }, { size: 2 }, { size: 6 }, { size: 3 }])

  assert.deepEqual(result, { size: 2 })
})

test('minBy -- Returns undefined for an empty list, like min', () => {
  assert.equal(minBy(x => x, []), undefined)
  assert.equal(minBy(x => x, new Set()), undefined)
})

test('minBy -- Works with any iterable', () => {
  assert.deepEqual(minBy(x => x.v, new Set([{ v: 2 }, { v: 3 }, { v: 1 }])), { v: 1 })
})

test('minBy -- Keeps the first value on a tie, and calls fn once per value', () => {
  let calls = 0
  const result = minBy(x => { calls++; return x.v }, [{ v: 1, id: 'a' }, { v: 1, id: 'b' }])

  assert.equal(result.id, 'a')
  assert.equal(calls, 2)
})

test('minBy -- Returns the value with a NaN key no matter where it is in the list', () => {
  const bad = { v: NaN }

  assert.equal(minBy(x => x.v, [bad, { v: 1 }, { v: 2 }]), bad)
  assert.equal(minBy(x => x.v, [{ v: 1 }, bad, { v: 2 }]), bad)
  assert.equal(minBy(x => x.v, [{ v: 1 }, { v: 2 }, bad]), bad)
})
