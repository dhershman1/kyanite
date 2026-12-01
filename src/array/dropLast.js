import _curry2 from '../_internals/_curry2.js'
import take from './take.js'

/** @private @type {<T = any>(n: number, list: ReadonlyArray<T> | string) => T[] | string} */
// take keeps a string a string and an array an array, the cast covers a list that could be either
const dropLast = (n, list) => take(n < list.length ? list.length - n : 0, /** @type {any} */ (list))

/**
 * @name dropLast
 * @since v2.1.0
 * @function
 * @category Array
 * @sig Number -> Array -> Array
 * @description Returns a list containing all but the last n elements of the given list.
 * @param {Number} n The number of values we want to drop
 * @param {Array} list The array we want to drop from
 * @return {Array} An array with the indicated values removed from the array
 *
 * @example
 * import { dropLast } from 'kyanite'
 *
 * dropLast(3, [1, 2, 3, 4, 5]) // => [1, 2]
 *
 * // It's also curried
 *
 * const d = dropLast(3)
 *
 * d([1, 2, 3, 4, 5]) // => [1, 2]
 */
export default /** @type {{
  (n: number): {
    (list: string): string
    <T = any>(list: ReadonlyArray<T>): T[]
  }
  (n: number, list: string): string
  <T = any>(n: number, list: ReadonlyArray<T>): T[]
}} */ (_curry2(dropLast))
