import _curry2 from '../_internals/_curry2.js'
import gcd from './gcd.js'

/** @private @type {(a: number, b: number) => number} */
const lcm = (a, b) => {
  const divisor = gcd(a, b)

  // Only 0 and 0 have a divisor of 0, and 0 is the only multiple they share
  return divisor === 0 ? 0 : Math.abs(Math.floor(a / divisor * b))
}

/**
 * @name lcm
 * @function
 * @since v0.1.0
 * @category Number
 * @sig Number -> Number -> Number
 * @description Finds the least common multiple of the provided numbers
 * @param {Number} a The first number to use
 * @param {Number} b The second number to use
 * @return {Number} The least common multiple of the two numbers
 *
 * @example
 * import { lcm } from 'kyanite'
 *
 * lcm(90, 70) // => 630
 * lcm(91, 4) // => 364
 *
 * // It's also curried
 *
 * const a = lcm(90)
 *
 * a(70) // => 630
 * a(4) // => 180
 */
export default /** @type {{
  (a: number): (b: number) => number
  (a: number, b: number): number
}} */ (_curry2(lcm))
