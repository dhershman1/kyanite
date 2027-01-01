import slice from '../../src/list/slice.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('slice -- Handles basic lists', () => {
  assert.deepEqual(slice(1, 3, [1, 2, 3, 4, 5]), [2, 3])
})

test('slice -- Is curried', () => {
  const slicer = slice(1, 3)

  assert.deepEqual(slicer([1, 2, 3, 4, 5]), [2, 3])
})

test('slice -- Handles negative indexes, out of bounds, and strings', () => {
  assert.deepEqual(slice(-2, -1, [1, 2, 3]), [2])
  assert.deepEqual(slice(1, 10, [1, 2, 3]), [2, 3])
  assert.deepEqual(slice(2, 1, [1, 2, 3]), [])
  assert.equal(slice(0, 2, 'abc'), 'ab')
})
