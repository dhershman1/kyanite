import _curry2 from '../_internals/_curry2.js'
import drop from './drop.js'

/** @private @type {<T = any>(n: number, list: ReadonlyArray<T> | string) => T[] | string} */
// drop keeps a string a string and an array an array, the cast covers a list that could be either
const takeLast = (n, list) => drop(n >= 0 ? list.length - n : 0, /** @type {any} */ (list))

/**
 * @name takeLast
 * @function
 * @since v2.1.0
 * @category Array
 * @sig Number -> Array -> Array
 * @description Returns a new list containing the last n elements of the given list. If n > list.length, returns a list of list.length elements.
 * @param {Number} n How many values to take from the end of the list
 * @param {Array|String} list The array we are taking from
 * @return {Array|String} A new array of the values taken
 *
 * @example
 * import { takeLast } from 'kyanite'
 *
 * takeLast(3, [1, 2, 3, 4, 5]) // => [3, 4, 5]
 *
 * // It's also curried
 *
 * const t = takeLast(3)
 *
 * t([1, 2, 3, 4, 5]) // => [3, 4, 5]
 */
export default /** @type {{
  (n: number): {
    (list: string): string
    <T = any>(list: ReadonlyArray<T>): T[]
  }
  (n: number, list: string): string
  <T = any>(n: number, list: ReadonlyArray<T>): T[]
}} */ (_curry2(takeLast))
