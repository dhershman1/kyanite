import _mutAppend from '../_internals/_mutAppend.js'

/** @private @type {(n: number) => number[]} */
const factors = (n = 0) => {
  // Negative numbers have the same factors as their positive counterpart
  const x = Math.abs(n)

  // Only whole numbers have factors, and looking for the ones of Infinity would never end
  if (!Number.isInteger(x)) {
    return []
  }

  /** @type {number[]} */
  const low = []
  /** @type {number[]} */
  const high = []

  // Factors come in pairs (36 is 4 * 9), so we only need to look up to the square root to find them all
  for (let i = 1; i * i <= x; i++) {
    if (x % i === 0) {
      _mutAppend(low, i)

      if (i * i !== x) {
        _mutAppend(high, x / i)
      }
    }
  }

  return low.concat(high.reverse())
}

/**
 * @name factors
 * @function
 * @since v0.8.3
 * @category Number
 * @sig Number -> Array
 * @description Takes a number and builds an array of the positive factors for that number, a negative number has the same factors as its positive counterpart
 * @param {Number} n The number it should find the factors of
 * @return {Array} A new array which will contain the valid factors of the given number
 * @example
 * import { factors } from 'kyanite'
 *
 * factors(36) // => [1, 2, 3, 4, 6, 9, 12, 18, 36]
 * factors(-36) // => [1, 2, 3, 4, 6, 9, 12, 18, 36]
 * factors(102) // => [1, 2, 3, 6, 17, 34, 51, 102]
 * factors(-102) // => [1, 2, 3, 6, 17, 34, 51, 102]
 * factors() // => []
 * factors(0) // => []
 * factors(NaN) // => []
 *
 * // You can convert the array to negatives with map and negate
 * // (Imagining this is a brand new .js file)
 * import { compose, factors, map, negate } from 'kyanite'
 * map(negate, factors(-36)) // => [-1, -2, -3, -4, -6, -9, -12, -18, -36]
 * // Or even cleaner approach:
 * const negativeFactors = compose(map(negate), factors)
 *
 * negativeFactors(-36) // => [-1, -2, -3, -4, -6, -9, -12, -18, -36]
 * negativeFactors(36) // => [-1, -2, -3, -4, -6, -9, -12, -18, -36]
 */
export default /** @type {{
  (n: number): number[]
}} */ (factors)
