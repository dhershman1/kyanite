import clamp from '../../src/number/clamp.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('clamp -- Basic functionality', () => {
  assert.deepEqual(clamp(1, 900, 23), 23)
  assert.deepEqual(clamp(1, 900, 901), 900)
  assert.deepEqual(clamp(1, 900, 0), 1)
  assert.deepEqual(clamp(1, 900, 900), 900)
  assert.deepEqual(clamp(1, 900, 1), 1)
})

test('clamp -- Is curried', () => {
  const fn = clamp(1, 900)

  assert.deepEqual(fn(23), 23)
  assert.deepEqual(fn(901), 900)
  assert.deepEqual(fn(0), 1)
  assert.deepEqual(fn(900), 900)
  assert.deepEqual(fn(1), 1)
})

test('clamp -- Throws error', () => {
  assert.throws(() => clamp(900, 1, 30), { message: 'Min cannot be greater than max in clamp' })
  assert.equal(clamp(3, 3, 5), 3, 'The same min and max is fine')
})

test('clamp -- Gives back NaN for NaN', () => {
  assert.equal(clamp(0, 10, NaN), NaN)
})
