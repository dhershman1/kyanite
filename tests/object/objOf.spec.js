import { test } from 'node:test'
import assert from 'node:assert/strict'
import objOf from '../../src/object/objOf.js'

test('objOf -- creates an object with the specified key and value', (t) => {
  const key = 'name'
  const value = 'John'
  const expected = { name: 'John' }

  const result = objOf(key, value)

  assert.deepEqual(result, expected, 'The object should have the correct key and value')
})

test('objOf -- handles non-string keys', (t) => {
  const key = 123
  const value = 'value'
  const expected = { 123: 'value' }

  const result = objOf(key, value)

  assert.deepEqual(result, expected, 'The object should handle non-string keys correctly')
})

test('objOf -- handles undefined values', (t) => {
  const key = 'key'
  const value = undefined
  const expected = { key: undefined }

  const result = objOf(key, value)

  assert.deepEqual(result, expected, 'The object should handle undefined values correctly')
})

test('objOf -- Keeps a __proto__ key as a normal key', () => {
  const result = objOf('__proto__', 1)

  assert.deepEqual(Object.keys(result), ['__proto__'])
  assert.equal(Object.getPrototypeOf(result), Object.prototype)
})
