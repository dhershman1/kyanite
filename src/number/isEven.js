/** @private @type {(n: number) => boolean} */
// Negative even numbers leave -0, which === treats the same as 0. NaN and decimals leave something else
const isEven = n => n % 2 === 0

/**
 * @name isEven
 * @function
 * @since v0.7.0
 * @category Number
 * @sig Number -> Boolean
 * @description Checks if the provided number is even or not
 * @param {Number} n The number to check if its even
 * @return {Boolean} Whether or not the provided number is even
 * @example
 * import { isEven } from 'kyanite'
 *
 * isEven(2) // => true
 * isEven(12) // => true
 * isEven(-2) // => true
 * isEven('h') // => false
 * isEven(1) // => false
 * isEven(NaN) // => false
 */
export default /** @type {{
  (n: number): boolean
}} */ (isEven)
