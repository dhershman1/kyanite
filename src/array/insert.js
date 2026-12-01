import _curry3 from '../_internals/_curry3.js'

/** @private @type {<T = any>(i: number, d: T, arr: ReadonlyArray<T>) => T[]} */
const insert = (i, d, arr) => {
  const idx = i < arr.length && i >= 0 ? i : arr.length
  const result = arr.slice(0)

  result.splice(idx, 0, d)

  return result
}

/**
 * @name insert
 * @function
 * @since v0.1.0
 * @category Array
 * @sig Number -> a -> [a] -> [a]
 * @description Insert an item in a certain index of an array, an index out of bounds adds it to the end
 * @param  {Number} i The index to insert the data at
 * @param  {Any} d The data we are going to be inserting
 * @param  {Array} arr The array to insert into
 * @return {Array} A new array with the inserted data
 *
 * @example
 * import { insert } from 'kyanite'
 *
 * insert(2, 'x', [1, 2, 3, 4]) // => [1, 2, 'x', 3, 4]
 *
 * // It's also curried
 *
 * const ins = insert(2)
 *
 * ins('x', [1, 2, 3, 4]) // => [1, 2, 'x', 3, 4]
 */
export default /** @type {{
  (i: number): {
    <T = any>(d: T): (arr: ReadonlyArray<T>) => T[]
    <T = any>(d: T, arr: ReadonlyArray<T>): T[]
  }
  <T = any>(i: number, d: T): (arr: ReadonlyArray<T>) => T[]
  <T = any>(i: number, d: T, arr: ReadonlyArray<T>): T[]
}} */ (_curry3(insert))
