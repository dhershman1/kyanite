import sortBy from '../../src/array/sortBy.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('sortBy -- Sorts using provided function', () => {
  const results = sortBy(x => x.name, [
    { name: 'bob' },
    { name: 'amanda' },
    { name: 'carl' },
    { name: 'amanda' }
  ])

  assert.deepEqual(results, [
    { name: 'amanda' },
    { name: 'amanda' },
    { name: 'bob' },
    { name: 'carl' }
  ])
})

test('sortBy -- Is curried', () => {
  const sb = sortBy(x => x.name)
  const results = sb([
    { name: 'bob' },
    { name: 'amanda' },
    { name: 'carl' },
    { name: 'amanda' }
  ])

  assert.deepEqual(results, [{ name: 'amanda' }, { name: 'amanda' }, { name: 'bob' }, { name: 'carl' }])
})

test('sortBy -- Runs the function once per value', () => {
  const seen = []
  const list = [5, 3, 4, 1, 2]
  const results = sortBy(x => {
    seen.push(x)

    return x
  }, list)

  assert.deepEqual(results, [1, 2, 3, 4, 5])
  assert.deepEqual(seen, [5, 3, 4, 1, 2])
  assert.deepEqual(list, [5, 3, 4, 1, 2], 'Leaves the original list alone')
})

test('sortBy -- Puts undefined last without running the function on it', () => {
  assert.deepEqual(sortBy(x => x.id, [undefined, { id: 2 }, undefined, { id: 1 }]), [{ id: 1 }, { id: 2 }, undefined, undefined])
})

test('sortBy -- Keeps the order of ties', () => {
  assert.deepEqual(sortBy(x => x.length, ['bb', 'a', 'cc', 'd', 'aa']), ['a', 'd', 'bb', 'cc', 'aa'])
})

test('sortBy -- Handles empty lists', () => {
  assert.deepEqual(sortBy(x => x, []), [])
})
