import { test } from 'node:test'
import assert from 'node:assert/strict'
import isZero from '../../src/number/isZero.js'

test('isZero -- Basic functionality', () => {
  assert.deepEqual(isZero(1), false)
  assert.deepEqual(isZero('0'), false)
  assert.deepEqual(isZero(0), true)
})

test('isZero -- Handles negative zero and things that only look like zero', () => {
  assert.equal(isZero(-0), true)
  assert.equal(isZero(NaN), false)
  assert.equal(isZero(null), false)
  assert.equal(isZero(''), false)
  assert.equal(isZero(false), false)
})
