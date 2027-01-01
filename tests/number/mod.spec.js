import { test } from 'node:test'
import assert from 'node:assert/strict'
import mod from '../../src/number/mod.js'

test('mod -- Basic functionality', () => {
  assert.deepEqual(mod(-5, 4), 3)
  assert.deepEqual(mod(-17, 5), 3)
  assert.deepEqual(mod(17, 5), 2)
  assert.deepEqual(Number.isNaN(mod(17, -5)), true)
  assert.deepEqual(Number.isNaN(mod(17, 0)), true)
  assert.deepEqual(Number.isNaN(mod(17.2, 5)), true)
  assert.deepEqual(Number.isNaN(mod(17, 5.3)), true)
})

test('mod -- Is curried', () => {
  const fn = mod(17)

  assert.deepEqual(fn(5), 2)
  assert.deepEqual(Number.isNaN(fn(-5)), true)
  assert.deepEqual(Number.isNaN(fn(0)), true)
  assert.deepEqual(Number.isNaN(fn(5.3)), true)
})

test('mod -- Wraps negative numbers around', () => {
  assert.equal(mod(-1, 5), 4)
  assert.equal(mod(-5, 5), 0)
  assert.equal(mod(0, 5), 0)
  assert.equal(mod(7, 1), 0)
})

test('mod -- Gives back NaN for anything that is not a whole number with a positive modulus', () => {
  assert.equal(mod(5, 0), NaN)
  assert.equal(mod(5, -2), NaN)
  assert.equal(mod(5.5, 2), NaN)
  assert.equal(mod(5, 2.5), NaN)
  assert.equal(mod(NaN, 2), NaN)
})
