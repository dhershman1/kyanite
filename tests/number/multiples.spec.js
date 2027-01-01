import { test } from 'node:test'
import assert from 'node:assert/strict'
import multiples from '../../src/number/multiples.js'

test('multiples -- Basic math', () => {
  assert.deepEqual(multiples(100, 6), [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96])
  assert.deepEqual(multiples(100, 5), [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100])
  assert.deepEqual(multiples(0, 4), [0], 'The limit itself is included')
})

test('multiples -- is curried', () => {
  const fn = multiples(100)

  assert.deepEqual(fn(6), [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96])
  assert.deepEqual(fn(5), [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100])
})

test('multiples -- larger limits', () => {
  const result = multiples(10000, 10)
  const res2 = multiples(10000000, 10)

  assert.ok(result)
  assert.deepEqual(result.length, 1001)
  assert.deepEqual(result[result.length - 1], 10000)
  assert.deepEqual(res2.length, 1000001)
  assert.deepEqual(res2[res2.length - 1], 10000000)
})

test('multiples -- Includes the limit, and every multiple up to it', () => {
  assert.deepEqual(multiples(5, 1), [0, 1, 2, 3, 4, 5])
  assert.deepEqual(multiples(2, 0.5), [0, 0.5, 1, 1.5, 2])
  assert.deepEqual(multiples(10, 3), [0, 3, 6, 9])
})

test('multiples -- Gives back an empty list when counting up can never pass the limit', () => {
  assert.deepEqual(multiples(10, 0), [])
  assert.deepEqual(multiples(10, -2), [])
  assert.deepEqual(multiples(10, NaN), [])
  assert.deepEqual(multiples(Infinity, 2), [])
  assert.deepEqual(multiples(-4, 2), [])
})

test('multiples -- Stops at the last multiple under the limit', () => {
  assert.deepEqual(multiples(10, 3), [0, 3, 6, 9])
})
