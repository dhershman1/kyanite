import round from '../../src/number/round.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('round -- Returns value with no round up or down', () => {
  assert.equal(round(2, 112.332), 112.33)
})

test('round -- Returns value rounded up', () => {
  assert.equal(round(2, 112.335), 112.34)
})

test('round -- Is curried', () => {
  const rounder = round(2)

  assert.equal(rounder(112.445), 112.45)
})

test('round -- Handles really small and really large numbers', () => {
  assert.equal(round(2, 1e-7), 0)
  assert.equal(round(8, 1.26e-7), 1.3e-7)
  assert.equal(round(2, 1e21), 1e21)
  assert.equal(round(2, 1e307), 1e307)
  assert.equal(round(2, Infinity), Infinity)
  assert.equal(round(2, -Infinity), -Infinity)
  assert.equal(round(2, NaN), NaN)
})

test('round -- Rounds to tens and hundreds with a negative precision', () => {
  assert.equal(round(-2, 1234), 1200)
  assert.equal(round(-1, 1235), 1240)
  assert.equal(round(-3, 499), 0)
})

test('round -- Rounds halves up, and leaves whole numbers alone', () => {
  assert.equal(round(0, 2.5), 3)
  assert.equal(round(0, -2.5), -2)
  assert.equal(round(2, 1.005), 1.01)
  assert.equal(round(2, 5), 5)
})
