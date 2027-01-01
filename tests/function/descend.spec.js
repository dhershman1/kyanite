import descend from '../../src/function/descend.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('descend -- Sorts in descending order', () => {
  const result = [4, 10, 1, 6, 7, 12].sort(descend)

  assert.deepEqual(result, [12, 10, 7, 6, 4, 1])
})

test('descend -- Handles every order, for numbers and strings', () => {
  assert.equal(descend(1, 2), 1)
  assert.equal(descend(2, 1), -1)
  assert.equal(descend(1, 1), 0)
  assert.equal(descend('a', 'b'), 1)
  assert.equal(descend('b', 'a'), -1)
})
