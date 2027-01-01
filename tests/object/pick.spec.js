import { test } from 'node:test'
import assert from 'node:assert/strict'
import pick from '../../src/object/pick.js'

test('pick -- picks the requested keys', () => {
  const results = pick(['a', 'd'], {
    a: 1,
    b: 2,
    c: 3,
    d: 4
  })

  assert.deepEqual(results, { a: 1, d: 4 })
})

test('pick -- picks only the requested keys', () => {
  const results = pick(['a', 'e', 'f'], {
    a: 1,
    b: 2,
    c: 3,
    d: 4
  })

  assert.deepEqual(results, { a: 1 })
})

test('pick -- is curried', () => {
  const picker = pick(['a', 'd'])

  assert.deepEqual(picker({ a: 1, b: 2, c: 3, d: 4 }), { a: 1, d: 4 })
  assert.deepEqual(picker({ a: 1, b: 2, c: 3 }), { a: 1 })
})

test('pick -- Only picks the object\'s own keys', () => {
  assert.deepEqual(pick(['toString', 'a'], { a: 1 }), { a: 1 })
  assert.deepEqual(pick(['a'], Object.create({ a: 1 })), {})
})

test('pick -- Keeps a __proto__ key as a normal key', () => {
  const result = pick(['__proto__'], JSON.parse('{ "__proto__": { "x": 1 } }'))

  assert.deepEqual(Object.keys(result), ['__proto__'])
  assert.equal(Object.getPrototypeOf(result), Object.prototype)
  assert.equal(result.x, undefined)
})

test('pick -- Gives back an empty object when there is no object', () => {
  assert.deepEqual(pick(['a'], null), {})
})
