import _curry2 from '../_internals/_curry2.js'
import _mutAppend from '../_internals/_mutAppend.js'
import _reduce from '../_internals/_reduce.js'

/** @private @type {<T = any>(fn: (a: T) => boolean, list: ReadonlyArray<T>) => [T[], T[]]} */
const partition = (fn, list) =>
  _reduce((v, acc) => {
    _mutAppend(acc[fn(v) ? 0 : 1], v)

    return acc
  }, [[], []], list)

/**
 * @name partition
 * @function
 * @since v0.1.0
 * @category Array
 * @sig (a -> Boolean) -> [a] -> [[a], [a]]
 * @description
 * Takes a predicate function and an array of data and returns the pair.
 * One contains the data which passes the predicate function, the other is the values that did not
 * @param {Function} fn The predicate function to check each of the values
 * @param {Array} list The array to partition out
 * @return {Array} An array containing the first set of elements that passed the predicate function,
 * And a second that did not
 *
 * @example
 * import { partition } from 'kyanite'
 *
 * const isString = x => typeof x === 'string'
 *
 * partition(isString, ['foo', 'bar', 100]) // => [ ['foo', 'bar'], [100] ]
 *
 * // Is curried as well
 *
 * const part = partition(isString)
 *
 * part(['foo', 'bar', 100]) // => [ ['foo', 'bar'], [100] ]
 */
export default /** @type {{
  <T = any>(fn: (a: T) => boolean): (list: ReadonlyArray<T>) => [T[], T[]]
  <T = any>(fn: (a: T) => boolean, list: ReadonlyArray<T>): [T[], T[]]
}} */ (_curry2(partition))
