import ensureArray from '../../src/array/ensureArray.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('ensureArray -- Basic functionality', () => {
  assert.deepEqual(ensureArray([1]), [1])
  assert.deepEqual(ensureArray(1), [1])
  assert.deepEqual(ensureArray(), [])
  assert.deepEqual(ensureArray(null), [])
  assert.deepEqual(ensureArray('test'), ['test'])
})

test('ensureArray -- Wraps falsy values, but not null or undefined', () => {
  assert.deepEqual(ensureArray(0), [0])
  assert.deepEqual(ensureArray(''), [''])
  assert.deepEqual(ensureArray(false), [false])
  assert.deepEqual(ensureArray(null), [])
  assert.deepEqual(ensureArray(undefined), [])
})

test('ensureArray -- Hands back the same array when given one', () => {
  const arr = [1]

  assert.equal(ensureArray(arr), arr)
})
