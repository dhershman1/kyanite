import _curry2 from '../_internals/_curry2.js'
import uniq from './uniq.js'

/** @private @type {<T = any>(a: ReadonlyArray<T>, b: ReadonlyArray<T>) => T[]} */
const union = (list, other) => uniq(list.concat(other))

/**
 * @name union
 * @function
 * @since v0.1.0
 * @category Array
 * @sig Array a -> Array a -> Array a
 * @description Creates a union between two arrays, removing duplicates from each
 * @param {Array} a The first array to combine
 * @param {Array} b The second array to combine
 * @return {Array} A new array of unique values from each of the passed in arrays
 *
 * @example
 * import { union } from 'kyanite'
 *
 * union([1, 2, 3], [3, 4, 5]) // => [1, 2, 3, 4, 5]
 *
 * // It's also curried
 *
 * const un = union([1, 2, 3])
 *
 * un([3, 4, 5]) // => [1, 2, 3, 4, 5]
 * un([2, 6]) // => [1, 2, 3, 6]
 */
export default /** @type {{
  <T = any>(a: ReadonlyArray<T>): (b: ReadonlyArray<T>) => T[]
  <T = any>(a: ReadonlyArray<T>, b: ReadonlyArray<T>): T[]
}} */ (_curry2(union))
