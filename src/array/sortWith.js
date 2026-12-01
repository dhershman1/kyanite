import _curry2 from '../_internals/_curry2.js'
import _reduce from '../_internals/_reduce.js'

/** @private @type {<T = any>(fns: ReadonlyArray<(a: T, b: T) => number>, arr: ReadonlyArray<T>) => T[]} */
const sortWith = (fns, arr) =>
  [...arr].sort((a, b) =>
    _reduce((f, acc) => acc === 0 ? f(a, b) : acc, 0, fns))

/**
 * @name sortWith
 * @function
 * @since v0.2.2
 * @category Array
 * @sig [(a, a) -> Number] -> [a] -> [a]
 * @description
 * Sorts an array based on the functions passed it, will go through the functions in order
 * and use ties to the next function in order to break ties
 * @param {Array} fns An array of functions to sort with
 * @param {Array} arr The array to be sorted
 * @return {Array} A new and sorted array
 *
 * @example
 * import { ascendBy, descendBy, sortWith } from 'kyanite'
 *
 * const data = [{name: 'alice', age: 40}, {name: 'bob', age: 30}, {name: 'clara', age: 40}]
 * sortWith([
 *   descendBy(x => x.age),
 *   ascendBy(x => x.name)
 * ], data) // => [{name: 'alice', age: 40}, {name: 'clara', age: 40}, {name: 'bob', age: 30}]
 *
 * // It's also curried
 *
 * const ageNameSort = sortWith([
 *   descendBy(x => x.age),
 *   ascendBy(x => x.name)
 * ])
 *
 * ageNameSort(data) // => [{name: 'alice', age: 40}, {name: 'clara', age: 40}, {name: 'bob', age: 30}]
 */
export default /** @type {{
  <T = any>(fns: ReadonlyArray<(a: T, b: T) => number>): (arr: ReadonlyArray<T>) => T[]
  <T = any>(fns: ReadonlyArray<(a: T, b: T) => number>, arr: ReadonlyArray<T>): T[]
}} */ (_curry2(sortWith))
