import gcd from '../../src/number/gcd.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('gcd -- Returns the gcd of two numbers', () => {
  assert.equal(gcd(80, 90), 10)
})

test('gcd -- Is curried', () => {
  const x = gcd(80)

  assert.equal(x(90), 10)
})

test('gcd -- Is never negative', () => {
  assert.equal(gcd(4, -6), 2)
  assert.equal(gcd(-4, 6), 2)
  assert.equal(gcd(-4, -6), 2)
  assert.equal(gcd(-5, 0), 5)
})

test('gcd -- Handles zeros and numbers with nothing in common', () => {
  assert.equal(gcd(0, 0), 0)
  assert.equal(gcd(0, 5), 5)
  assert.equal(gcd(7, 13), 1)
})
