import ascend from '../function/ascend.js'
import _curry2 from '../_internals/_curry2.js'
import map from './map.js'
import partition from './partition.js'
import sort from './sort.js'

/** @private @type {<T = any>(fn: (a: T) => any, list: ReadonlyArray<T>) => T[]} */
const sortBy = (fn, arr) => {
  // Sorting always puts undefined last without comparing it, fn never has to handle it
  const [missing, values] = partition(x => x === undefined, arr)
  const keyed = map(value => ({ value, key: fn(value) }), values)

  return map(x => x.value, sort((a, b) => ascend(a.key, b.key), keyed)).concat(missing)
}

/**
 * @name sortBy
 * @function
 * @since v0.2.1
 * @category Array
 * @sig Function -> Array -> Array
 * @description Sorts through an array of values using the provided function on each value.
 * The function runs once per value, and any undefined values are put last without running it
 * @param {Function} fn The function to use on values within our array
 * @param {Array} list The array to run through
 * @return {Array} A newly sorted array
 *
 * @example
 * import { sortBy } from 'kyanite'
 *
 * sortBy(x => x.name, [
 *  { name: 'bob' },
 *  { name: 'amanda' },
 *  { name: 'carl' },
 *  { name: 'amanda' }
 * ]) // => [{ name: 'amanda' }, { name: 'amanda' }, { name: 'bob' }, { name: 'carl' }]
 *
 * // It's also curried
 *
 * const sb = sortBy(x => x.name)
 *
 * sb([
 *  { name: 'bob' },
 *  { name: 'amanda' },
 *  { name: 'carl' },
 *  { name: 'amanda' }
 * ]) // => [{ name: 'amanda' }, { name: 'amanda' }, { name: 'bob' }, { name: 'carl' }]
 */
export default /** @type {{
  <T = any>(fn: (a: T) => any): (list: ReadonlyArray<T>) => T[]
  <T = any>(fn: (a: T) => any, list: ReadonlyArray<T>): T[]
}} */ (_curry2(sortBy))
