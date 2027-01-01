import { test } from 'node:test'
import assert from 'node:assert/strict'
import median from '../../src/number/median.js'

test('median -- Gets the median of a number array', () => {
  assert.deepEqual(median([2, 9, 7]), 7)
  assert.deepEqual(median([7, 2, 10, 9]), 8)
  assert.deepEqual(median([3, 13, 7, 5, 21, 23, 39, 23, 40, 23, 14, 12, 56, 23, 29]), 23)
  assert.deepEqual(median([3, 13, 7, 5, 21, 23, 23, 40, 23, 14, 12, 56, 23, 29]), 22)
  assert.deepEqual(Number.isNaN(median([])), true)
})

test('median -- Handles even, unsorted, and single value lists', () => {
  assert.equal(median([4, 1, 3, 2]), 2.5)
  assert.equal(median([10, 9, 1]), 9)
  assert.equal(median([3]), 3)
  assert.equal(median([-5, 5]), 0)
})

test('median -- Gives back NaN for an empty list', () => {
  assert.equal(median([]), NaN)
})

test('median -- Sorts by number instead of by text', () => {
  assert.equal(median([1, 10, 2]), 2)
})
