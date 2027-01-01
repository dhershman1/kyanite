import { test } from 'node:test'
import assert from 'node:assert/strict'
import chunk from '../../src/array/chunk.js'

test('chunk -- Basics', () => {
  assert.deepEqual(chunk(2, [1, 2, 3, 4, 5]), [[1, 2], [3, 4], [5]])
  assert.deepEqual(chunk(2, [1, 2, 3, 4, 5, 6]), [[1, 2], [3, 4], [5, 6]])
})

test('chunk -- Is curried', () => {
  const fn = chunk(2)

  assert.deepEqual(fn([1, 2, 3, 4, 5]), [[1, 2], [3, 4], [5]])
  assert.deepEqual(fn([1, 2, 3, 4, 5, 6]), [[1, 2], [3, 4], [5, 6]])
})

test('chunk -- Handles same length arrays', () => {
  const fn = chunk(3)
  assert.deepEqual(fn([1, 2, 3]), [[1, 2, 3]])
})

test('chunk -- Throws a RangeError for a size that is not a positive whole number', () => {
  for (const size of [0, -1, 1.5, NaN, Infinity]) {
    assert.throws(() => chunk(size, [1, 2, 3]), RangeError, `size ${size}`)
  }
})

test('chunk -- A size of 1 or more than the list length still works', () => {
  assert.deepEqual(chunk(1, [1, 2]), [[1], [2]])
  assert.deepEqual(chunk(5, [1, 2]), [[1, 2]])
})

test('chunk -- Handles empty lists and a shorter last chunk', () => {
  assert.deepEqual(chunk(2, []), [])
  assert.deepEqual(chunk(2, [1, 2, 3]), [[1, 2], [3]])
})
