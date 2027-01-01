import ascendBy from '../../src/function/ascendBy.js'
import descendBy from '../../src/function/descendBy.js'
import sortWith from '../../src/array/sortWith.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('sortWith -- Falls back to secondary functions to break ties', () => {
  const data = [{ name: 'alice', age: 40 }, { name: 'bob', age: 30 }, { name: 'clara', age: 40 }]

  const results = sortWith([
    descendBy(x => x.age),
    ascendBy(x => x.name)
  ], data)

  assert.deepEqual(results, [{ name: 'alice', age: 40 }, { name: 'clara', age: 40 }, { name: 'bob', age: 30 }])
})

test('sortWith -- Is also curried', () => {
  const data = [{ name: 'alice', age: 40 }, { name: 'bob', age: 30 }, { name: 'clara', age: 40 }]
  const nameAgeSort = sortWith([
    descendBy(x => x.age),
    ascendBy(x => x.name)
  ])
  const results = nameAgeSort(data)

  assert.deepEqual(results, [{ name: 'alice', age: 40 }, { name: 'clara', age: 40 }, { name: 'bob', age: 30 }])
})

test('sortWith -- Keeps the order of full ties, and leaves the original list alone', () => {
  const list = [{ v: 1, id: 'a' }, { v: 0, id: 'b' }, { v: 1, id: 'c' }]

  assert.deepEqual(sortWith([(a, b) => a.v - b.v], list).map(x => x.id), ['b', 'a', 'c'])
  assert.deepEqual(sortWith([], list), list)
  assert.equal(list[0].id, 'a')
})
