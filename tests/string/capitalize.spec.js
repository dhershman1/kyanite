import capitalize from '../../src/string/capitalize.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('capitalize -- Capitalizes first letter of string', () => {
  assert.equal(capitalize('test'), 'Test')
})

test('capitalize -- Capitalizes multi word strings', () => {
  assert.equal(capitalize('small brown cow'), 'Small brown cow')
})

test('capitalize -- Handles empty strings', () => {
  assert.equal(capitalize(''), '')
})

test('capitalize -- Leaves the rest of the string alone', () => {
  assert.equal(capitalize('1a'), '1a')
  assert.equal(capitalize('aBC'), 'ABC')
  assert.equal(capitalize('a'), 'A')
})
