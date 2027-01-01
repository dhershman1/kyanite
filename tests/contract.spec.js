// Checks the promises every function in Kyanite makes, no matter what it does:
// - A curried function gives the same answer however its arguments are split up
// - The values passed in are never changed
//
// Every export needs an entry here, so a new function fails these tests until it's added
import * as kyanite from '../src/index.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'

const { inc, multiply } = kyanite

const gt1 = x => x > 1
const val = x => x.v
const byVal = (a, b) => a.v - b.v
const pair = (a, b) => [a, b]
const sumUp = (x, acc) => acc + x
const list = [3, 1, 2, 3]
const objs = [{ v: 2 }, { v: 1 }, { v: 2 }]
const obj = { a: 1, b: 2, c: { d: 3 } }

// The arguments to call each curried function with
const curried = {
  add: [1, 2],
  adjust: [1, inc, list],
  always: [1, 2],
  amend: [obj, { b: 3 }],
  and: [1, 2],
  any: [{ a: gt1, b: gt1 }, obj],
  ap: [a => b => a + b, inc, 2],
  apply: [inc, 1],
  applyN: [pair, [1, 2]],
  ascendBy: [val, objs[0], objs[1]],
  between: [1, 3, 2],
  both: [gt1, gt1, 2],
  branch: [gt1, inc, String, 1],
  chunk: [2, list],
  clamp: [1, 3, 5],
  complement: [gt1, 1],
  compose: [String, inc, 1],
  composeP: [String, inc, 1],
  concat: [[4], list],
  concatMap: [x => [x, x], list],
  cond: [[[gt1, String], [() => true, inc]], 1],
  converge: [pair, [inc, String], 1],
  countBy: [String, list],
  defaultTo: [1, null],
  descendBy: [val, objs[0], objs[1]],
  divide: [2, 4],
  draft: [String, obj],
  drop: [1, list],
  dropLast: [1, list],
  dropWhile: [gt1, list],
  either: [gt1, gt1, 2],
  encase: [inc, 1],
  endsWith: [[2, 3], list],
  eq: [1, 1],
  eqBy: [val, objs[0], objs[2]],
  every: [gt1, list],
  everyPass: [[gt1, Number.isInteger], 2],
  filter: [gt1, list],
  find: [gt1, list],
  findIndex: [x => x === 1, list],
  flip: [pair, 1, 2],
  fold: [sumUp, list],
  gcd: [4, 6],
  groupBy: [String, list],
  gt: [1, 2],
  gte: [1, 2],
  has: ['a', obj],
  includes: [3, list],
  insert: [1, 9, list],
  intersection: [list, [3]],
  into: [[0], [kyanite.map(inc)], list],
  join: ['-', list],
  juxt: [[pair, multiply], [2, 3]],
  lcm: [4, 6],
  lt: [1, 2],
  lte: [1, 2],
  map: [inc, list],
  match: [/b/, 'abc'],
  maxBy: [val, objs],
  minBy: [val, objs],
  mod: [-7, 5],
  multiples: [10, 3],
  multiply: [2, 3],
  notEq: [1, 2],
  nth: [-1, list],
  objOf: ['a', 1],
  omit: [['a'], obj],
  omitBy: [x => x === 1, obj],
  on: [pair, val, objs[0], objs[1]],
  or: [0, 2],
  over: ['a', inc, obj],
  partition: [gt1, list],
  path: [['c', 'd'], obj],
  pathOr: [9, ['c', 'x'], obj],
  pathSatisfies: [gt1, ['c', 'd'], obj],
  pick: [['a'], obj],
  pickBy: [x => x === 1, obj],
  pipe: [[inc, String], 1],
  pipeP: [[inc, String], 1],
  plan: [{ a: inc }, obj],
  pluck: ['v', objs],
  pow: [2, 3],
  prepend: [0, list],
  prop: ['a', obj],
  propEq: ['a', 1, obj],
  propOr: [9, 'x', obj],
  propSatisfies: [gt1, 'b', obj],
  props: [['a', 'b'], obj],
  range: [1, 4],
  reduce: [sumUp, 0, list],
  reduceRight: [sumUp, '', list],
  reject: [gt1, list],
  rem: [3, 7],
  remove: [1, list],
  replace: ['a', 'b', 'abc'],
  round: [1, 1.26],
  sift: [x => x === 1, obj],
  slice: [1, 3, list],
  some: [gt1, list],
  somePass: [[gt1, Number.isNaN], 2],
  sort: [(a, b) => a - b, list],
  sortBy: [val, objs],
  sortWith: [[byVal], objs],
  split: [',', 'a,b'],
  startsWith: [[3, 1], list],
  subtract: [1, 3],
  take: [2, list],
  takeLast: [2, list],
  takeWhile: [gt1, list],
  test: [/b/, 'abc'],
  transduce: [[kyanite.map(inc)], sumUp, 0, list],
  union: [list, [4]],
  uniqBy: [val, objs],
  unless: [gt1, inc, 1],
  update: [1, 9, list],
  when: [gt1, inc, 2],
  whole: [{ a: gt1, b: gt1 }, obj],
  withDefaults: [{ a: 0, z: 1 }, obj],
  within: [1, 3, 2],
  xor: [true, false],
  zip: [['a', 'b'], list]
}

// Functions that take a single argument, so there is nothing to curry
const unary = {
  F: [1],
  T: [1],
  capitalize: ['abc'],
  count: [list],
  dec: [1],
  difference: [[list, [3]]],
  ensureArray: [list],
  factors: [12],
  first: [list],
  fromPairs: [[['a', 1], ['b', 2]]],
  height: [obj],
  identity: [obj],
  inc: [1],
  isEmpty: [list],
  isEven: [2],
  isNil: [null],
  isOdd: [1],
  isPrime: [7],
  isZero: [0],
  keys: [obj],
  last: [list],
  length: [list],
  max: [list],
  mean: [list],
  median: [list],
  min: [list],
  negate: [1],
  not: [true],
  product: [list],
  reduced: [1],
  reverse: [list],
  sum: [list],
  tail: [list],
  toLower: ['ABC'],
  toUpper: ['abc'],
  trim: [' a '],
  type: [list],
  uniq: [list],
  values: [obj]
}

// These don't give back a plain value to compare, or curry in their own way, their own tests cover them
const special = ['addIndex', 'ascend', 'curry', 'curryN', 'descend', 'memoizeWith', 'through']

/**
 * Every way to split a list up into groups, keeping the order: [1, 2] gives [[1, 2]] and [[1], [2]]
 * @param {any[]} args The list to split up
 * @return {any[][][]} The different ways to split it
 */
const splits = args => args.length === 0
  ? [[]]
  : args.flatMap((_, i) => splits(args.slice(i + 1)).map(rest => [args.slice(0, i + 1), ...rest]))

/**
 * Freezes a value and everything inside of it, so changing any of it throws
 * @param {any} x The value to freeze
 * @return {any} The same value
 */
const deepFreeze = x => {
  if (Array.isArray(x) || Object.prototype.toString.call(x) === '[object Object]') {
    Object.values(x).forEach(deepFreeze)
    Object.freeze(x)
  }

  return x
}

test('contract -- Every export is checked', () => {
  const checked = [...Object.keys(curried), ...Object.keys(unary), ...special]

  assert.deepEqual(checked.toSorted(), Object.keys(kyanite).toSorted())
})

for (const [name, args] of Object.entries(curried)) {
  test(`contract -- ${name} gives the same answer however its arguments are split up`, async () => {
    const expected = await kyanite[name](...args)

    assert.notEqual(typeof expected, 'function', 'The sample has all of the arguments')

    for (const groups of splits(args)) {
      const call = groups.map(group => `(${group.length})`).join('')

      assert.deepEqual(await groups.reduce((fn, group) => fn(...group), kyanite[name]), expected, `${name}${call}`)
    }

    assert.deepEqual(await kyanite[name]()(...args), expected, 'Calling it with nothing changes nothing')
  })

  test(`contract -- ${name} can be reused after giving it some arguments`, async () => {
    const fn = kyanite[name](args[0])
    const rest = args.slice(1)

    assert.deepEqual(await fn(...rest), await fn(...rest))
  })
}

for (const [name, args] of Object.entries({ ...curried, ...unary })) {
  test(`contract -- ${name} never changes the values passed in`, async () => {
    const frozen = args.map(deepFreeze)

    await assert.doesNotReject(async () => kyanite[name](...frozen))
  })
}

// The functions that take an object last, `has`, `count`, and `isEmpty` check the type of what they're given instead
const objectLast = [
  'any', 'draft', 'omit', 'omitBy', 'over', 'path', 'pathOr', 'pathSatisfies', 'pick', 'pickBy', 'plan', 'prop',
  'propEq', 'propOr', 'propSatisfies', 'props', 'sift', 'whole', 'withDefaults'
]

for (const name of objectLast) {
  test(`contract -- ${name} treats a missing object as an empty one`, () => {
    const args = curried[name].slice(0, -1)
    const expected = kyanite[name](...args, {})

    assert.deepEqual(kyanite[name](...args, null), expected)
    assert.deepEqual(kyanite[name](...args, undefined), expected)
  })
}
