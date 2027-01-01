import { test } from 'node:test'
import assert from 'node:assert/strict'
import inc from '../../src/number/inc.js'

test('inc -- Increments a number', () => {
  assert.deepEqual(inc(1), 2)
  assert.deepEqual(inc(inc(1)), 3)
})

test('inc -- Handles negatives, zero, and decimals', () => {
  assert.equal(inc(-1), 0)
  assert.equal(inc(0), 1)
  assert.equal(inc(1.5), 2.5)
})
