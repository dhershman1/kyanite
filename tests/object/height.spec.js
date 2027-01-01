import height from '../../src/object/height.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('height -- Basic functionality', () => {
  assert.equal(height({ a: 1, b: 2 }), 2)
})

test('height -- Ignores nested objects', () => {
  assert.equal(height({ a: 1, b: { c: 2 } }), 2)
})

test('height -- Handles empty objects and things that are not objects', () => {
  assert.equal(height({}), 0)
  assert.equal(height(null), 0)
  assert.equal(height([1, 2]), 2)
})

test('height -- Counts the keys without reading their values', () => {
  const obj = { a: 1, get b () { throw new Error('read') } }

  assert.equal(height(obj), 2)
})
