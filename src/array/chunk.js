import _curry2 from '../_internals/_curry2.js'
import _mutAppend from '../_internals/_mutAppend.js'

/** @private @type {<T = any>(size: number, data: ReadonlyArray<T>) => T[][]} */
const chunk = (size, data) => {
  // Any other size would lose values, or never move forward
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError(`chunk size must be a positive whole number, got ${size}`)
  }

  /** @type {any[]} */
  const result = []

  for (let i = 0; i < data.length; i += size) {
    _mutAppend(result, data.slice(i, i + size))
  }

  return result
}

/**
 * @name chunk
 * @since v0.12.0
 * @function
 * @category Array
 * @sig Number -> Array -> Array
 * @description Takes an array of data and chunks it into smaller arrays based on the size param passed in.
 * The size has to be a positive whole number, anything else throws a RangeError
 * @param {Number} size The size the inner arrays should be, a positive whole number
 * @param {Array} data The array of data to chunk out
 * @return {Array} A new array of arrays containing the chunked data
 * @example
 * import { chunk } from 'kyanite'
 *
 * chunk(2, [1, 2, 3, 4, 5, 6]) // => [[1, 2], [3, 4], [5, 6]]
 * chunk(2, [1, 2, 3, 4, 5]) // => [[1, 2], [3, 4], [5]]
 * chunk(0, [1, 2, 3]) // => RangeError: chunk size must be a positive whole number, got 0
 *
 * // It's also curried
 * const fn = chunk(2)
 *
 * fn([1, 2, 3, 4, 5, 6]) // => [[1, 2], [3, 4], [5, 6]]
 * fn([1, 2, 3, 4, 5]) // => [[1, 2], [3, 4], [5]]
 */
export default /** @type {{
  (size: number): <T = any>(data: ReadonlyArray<T>) => T[][]
  <T = any>(size: number, data: ReadonlyArray<T>): T[][]
}} */ (_curry2(chunk))
