import insert from '../../src/array/insert.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('insert -- Inserts the desired value into the array', () => {
  const results = insert(2, 'x', [1, 2, 3, 4])

  assert.deepEqual(results, [1, 2, 'x', 3, 4])
})

test('insert -- Is curried', () => {
  const fn = insert()
  const ins = fn(2, 'x')

  assert.deepEqual(ins([1, 2, 3, 4]), [1, 2, 'x', 3, 4])
})

test('insert -- Handles double curry', () => {
  const x = insert(2)
  const y = x('x')

  assert.deepEqual(y([1, 2, 3, 4]), [1, 2, 'x', 3, 4])
})

test('insert -- Negative indexes count back from the end', () => {
  assert.deepEqual(insert(-1, 'b', ['a', 'c', 'd']), ['a', 'c', 'b', 'd'])
  assert.deepEqual(insert(-3, 'b', ['a', 'c', 'd']), ['b', 'a', 'c', 'd'])
})

test('insert -- An index out of bounds adds to the end', () => {
  assert.deepEqual(insert(3, 'b', ['a', 'c', 'd']), ['a', 'c', 'd', 'b'])
  assert.deepEqual(insert(10, 'b', ['a', 'c', 'd']), ['a', 'c', 'd', 'b'])
  assert.deepEqual(insert(-4, 'b', ['a', 'c', 'd']), ['a', 'c', 'd', 'b'])
  assert.deepEqual(insert(-1, 'b', []), ['b'])
})

test('insert -- Inserts at the start', () => {
  assert.deepEqual(insert(0, 'x', [1, 2]), ['x', 1, 2])
})
