import join from '../../src/array/join.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('join -- Joins an array together', () => {
  const results = join(' ', ['test', 'this', 'thing'])

  assert.deepEqual(results, 'test this thing')
})

test('join -- It is curried', () => {
  const j = join(' ')
  const results = j(['test', 'this', 'thing'])

  assert.deepEqual(results, 'test this thing')
})

test('join -- Handles empty lists, and leaves out null and undefined', () => {
  assert.equal(join(',', []), '')
  assert.equal(join(',', [1, null, undefined, 2]), '1,,,2')
  assert.equal(join('', ['a', 'b']), 'ab')
})
