import not from '../../src/function/not.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('not -- Test not() functionality', () => {
  assert.ok(!not(true))
  assert.ok(not(false))
  assert.ok(!not(1))
  assert.ok(not(0))
})

test('not -- Gives back a boolean for any value', () => {
  assert.equal(not(0), true)
  assert.equal(not(''), true)
  assert.equal(not(null), true)
  assert.equal(not(NaN), true)
  assert.equal(not([]), false)
  assert.equal(not('a'), false)
})
