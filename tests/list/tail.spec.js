import { test } from 'node:test'
import assert from 'node:assert/strict'
import tail from '../../src/list/tail.js'

test('tail() Basics', () => {
  assert.deepEqual(tail([1, 2, 3, 4, 5]), [2, 3, 4, 5], 'Gives back tail end of array')
  assert.deepEqual(tail('wow'), ['o', 'w'], 'Works properly with strings')
})

test('tail -- Gives back an empty array when there is nothing left', () => {
  assert.deepEqual(tail([]), [])
  assert.deepEqual(tail([1]), [])
  assert.deepEqual(tail(''), [])
})

test('tail -- Works with any iterable', () => {
  assert.deepEqual(tail(new Set([1, 2, 3])), [2, 3])
})
