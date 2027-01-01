import { test } from 'node:test'
import assert from 'node:assert/strict'
import zip from '../../src/array/zip.js'

test('zip -- Zipped even arrays', () => {
  const result = zip(['a', 'b', 'c'], [1, 2, 3])

  assert.deepEqual(result, { a: 1, b: 2, c: 3 })
})

test('zip -- Zipped different length arrays', () => {
  const res1 = zip(['a', 'b', 'c'], [1, 2, 3, 4])
  const res2 = zip(['a', 'b', 'c'], [1, 2])

  assert.deepEqual(res1, { a: 1, b: 2, c: 3 })
  assert.deepEqual(res2, { a: 1, b: 2 })
})

test('zip -- It is curried', () => {
  const z = zip(['a', 'b', 'c'])

  assert.deepEqual(z([1, 2, 3]), { a: 1, b: 2, c: 3 })
  assert.deepEqual(z([1, 2, 3, 4]), { a: 1, b: 2, c: 3 })
  assert.deepEqual(z([1, 2]), { a: 1, b: 2 })
})

test('zip -- Handles empty lists, and the last value wins for a repeated key', () => {
  assert.deepEqual(zip([], [1]), {})
  assert.deepEqual(zip(['a', 'a'], [1, 2]), { a: 2 })
})

test('zip -- Keeps a __proto__ key as a normal key', () => {
  const result = zip(['__proto__'], [1])

  assert.deepEqual(Object.keys(result), ['__proto__'])
  assert.equal(Object.getPrototypeOf(result), Object.prototype)
})
