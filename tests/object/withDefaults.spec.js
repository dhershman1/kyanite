import { test } from 'node:test'
import assert from 'node:assert/strict'
import withDefaults from '../../src/object/withDefaults.js'

test('withDefaults -- Fills in nil values with defaults', () => {
  assert.deepEqual(withDefaults({ a: 1, b: 2, c: 3 }, { b: 2, c: 3 }), { a: 1, b: 2, c: 3 })
  assert.deepEqual(withDefaults({ a: 1, b: 2, c: 3 }, { b: 10, c: 4 }), { a: 1, b: 10, c: 4 })
  assert.deepEqual(withDefaults({ a: 1, b: 2, c: 3 }, { a: null, b: 10, c: 4 }), { a: 1, b: 10, c: 4 })
  assert.deepEqual(withDefaults({ a: 1, b: 2, c: 3 }, { b: NaN, c: 4 }), { a: 1, b: 2, c: 4 })
})

test('withDefaults -- Is curried', () => {
  const fn = withDefaults({ a: 1, b: 2, c: 3 })

  assert.deepEqual(fn({ b: 10, c: 4 }), { a: 1, b: 10, c: 4 })
  assert.deepEqual(fn({ a: 12 }), { a: 12, b: 2, c: 3 })
  assert.deepEqual(fn({}), { a: 1, b: 2, c: 3 })
})

test('withDefaults -- Keeps falsy values, and only fills in null, undefined, and NaN', () => {
  assert.deepEqual(withDefaults({ a: 1, b: 1, c: 1 }, { a: 0, b: '', c: false }), { a: 0, b: '', c: false })
  assert.deepEqual(withDefaults({ a: 1, b: 1, c: 1 }, { a: null, b: NaN }), { a: 1, b: 1, c: 1 })
})

test('withDefaults -- Only gives back keys that have a default', () => {
  assert.deepEqual(withDefaults({ a: 1 }, { a: 2, b: 3 }), { a: 2 })
})

test('withDefaults -- Gives back the defaults when there is no object', () => {
  assert.deepEqual(withDefaults({ a: 1 }, null), { a: 1 })
})
