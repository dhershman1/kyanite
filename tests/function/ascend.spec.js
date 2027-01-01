import ascend from '../../src/function/ascend.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('ascend -- Sorts in ascending order', () => {
  const result = [4, 10, 1, 6, 7, 12].sort(ascend)

  assert.deepEqual(result, [1, 4, 6, 7, 10, 12])
})

test('ascend -- Handles every order, for numbers and strings', () => {
  assert.equal(ascend(1, 2), -1)
  assert.equal(ascend(2, 1), 1)
  assert.equal(ascend(1, 1), 0)
  assert.equal(ascend('a', 'b'), -1)
  assert.equal(ascend('b', 'a'), 1)
})
