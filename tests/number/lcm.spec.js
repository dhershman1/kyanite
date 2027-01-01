import lcm from '../../src/number/lcm.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('lcm -- Gets the lcm of two numbers', () => {
  assert.equal(lcm(90, 70), 630)
})

test('lcm -- Is curried', () => {
  const x = lcm(90)

  assert.equal(x(4), 180)
})

test('lcm -- Handles zeros and negatives', () => {
  assert.equal(lcm(0, 0), 0)
  assert.equal(lcm(0, 5), 0)
  assert.equal(lcm(5, 0), 0)
  assert.equal(lcm(-4, 6), 12)
  assert.equal(lcm(4, -6), 12)
})
