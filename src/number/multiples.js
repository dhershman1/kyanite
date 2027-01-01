import _curry2 from '../_internals/_curry2.js'
import _mutAppend from '../_internals/_mutAppend.js'

/** @private @type {(limit: number, n: number) => number[]} */
const multiples = (limit, n) => {
  /** @type {number[]} */
  const m = []

  // Counting up by 0 or a negative number never passes the limit, and neither does counting up to Infinity
  if (!(n > 0) || !Number.isFinite(limit)) {
    return m
  }

  // i * n instead of adding n each time, so decimals don't drift
  for (let i = 0; i * n <= limit; i++) {
    _mutAppend(m, i * n)
  }

  return m
}

/**
 * @name multiples
 * @function
 * @since v1.0.0
 * @category Number
 * @sig Number -> Number -> Array [Number]
 * @description Finds all of the multiples of a number, starting at 0, up to and including the limit provided.
 * A number that is 0 or less (or NaN), or a limit that isn't finite, gives back an empty array
 * @param {Number} limit The limit to stop at, multiples greater than this value are left out
 * @param {Number} n The number to find the multiples for, should be greater than 0
 * @return {Array} A new Array of multiples that the function found
 * @example
 * import { multiples } from 'kyanite'
 *
 * multiples(100, 5) // => [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
 * multiples(100, 6) // => [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96]
 * multiples(5, 1) // => [0, 1, 2, 3, 4, 5]
 * multiples(2, 0.5) // => [0, 0.5, 1, 1.5, 2]
 * multiples(10, 0) // => []
 *
 * // It's also curried
 * const fn = multiples(100)
 *
 * fn(5) // => [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
 * fn(6) // => [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96]
 */
export default /** @type {{
  (limit: number): (n: number) => number[]
  (limit: number, n: number): number[]
}} */ (_curry2(multiples))
