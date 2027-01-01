import isPrime from '../../src/number/isPrime.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('isPrime -- Basic functionality', () => {
  assert.deepEqual(isPrime(2), true)
  assert.deepEqual(isPrime(5), true)
  assert.deepEqual(isPrime(3), true)
  assert.deepEqual(isPrime(4), false)
})

test('isPrime -- Larger numbers', () => {
  assert.deepEqual(isPrime(2671), true)
  assert.deepEqual(isPrime(5009), true)
  assert.deepEqual(isPrime(7877), true)
  assert.deepEqual(isPrime(7878), false)
  assert.deepEqual(isPrime(5010), false)
  assert.deepEqual(isPrime(10543000), false)
})

test('isPrime -- Handles some edge cases', () => {
  assert.deepEqual(isPrime(0), false)
  assert.deepEqual(isPrime(undefined), false)
  assert.deepEqual(isPrime(NaN), false)
  assert.deepEqual(isPrime(-2), false)
})

test('isPrime -- Finds every prime up to 100', () => {
  const primes = Array.from({ length: 101 }, (_, i) => i).filter(isPrime)

  assert.deepEqual(primes, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97])
})

test('isPrime -- Only whole numbers can be prime', () => {
  assert.equal(isPrime(7.5), false)
  assert.equal(isPrime(2.5), false)
  assert.equal(isPrime(1.1), false)
  assert.equal(isPrime(Infinity), false)
})

test('isPrime -- Gives back false for odd numbers that are not prime', () => {
  assert.equal(isPrime(9), false)
  assert.equal(isPrime(49), false)
  assert.equal(isPrime(1), false)
})
