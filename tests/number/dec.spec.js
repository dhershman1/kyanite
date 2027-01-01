import { test } from 'node:test'
import assert from 'node:assert/strict'
import dec from '../../src/number/dec.js'

test('dec -- Decrements a number', () => {
  assert.deepEqual(dec(1), 0)
  assert.deepEqual(dec(dec(3)), 1)
})

test('dec -- Handles negatives, zero, and decimals', () => {
  assert.equal(dec(0), -1)
  assert.equal(dec(-1), -2)
  assert.equal(dec(1.5), 0.5)
})
