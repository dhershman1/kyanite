/** @private @type {<T = any>(list: ReadonlyArray<T>) => T[]} */
const tail = list => Array.isArray(list) ? list.slice(1) : [...list].slice(1)

/**
 * @name tail
 * @since v1.2.0
 * @function
 * @category List
 * @sig List -> Array
 * @description Drops the first value of an array and returns the rest as a tail array
 * @param {Array} list The array we want to get the tail of
 * @return {Array} A new array of every value after the first
 * @example
 * import { tail } from 'kyanite'
 *
 * tail([1, 2, 3, 4, 5]) // => [2, 3, 4, 5]
 */
export default /** @type {{
  <T = any>(list: ReadonlyArray<T>): T[]
}} */ (tail)
