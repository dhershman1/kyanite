import { test } from 'node:test'
import assert from 'node:assert/strict'
import negate from '../../src/number/negate.js'

test('negate -- Basic functionality', () => {
  assert.equal(negate(1), -1)
  assert.equal(negate(-1), 1)
  assert.equal(negate(0), -0)
})

test('negate -- Flips negatives back, and applying it twice changes nothing', () => {
  assert.equal(negate(-5), 5)
  assert.equal(negate(negate(5)), 5)
  assert.equal(negate(NaN), NaN)
})
