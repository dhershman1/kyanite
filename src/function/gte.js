import _curry2 from '../_internals/_curry2.js'

/** @import { Ord } from '../_internals/_types.js' */

/** @private @type {(a: Ord, b: Ord) => boolean} */
const gte = (a, b) => b >= a

/**
 * @name gte
 * @function
 * @since v0.1.0
 * @category Function
 * @sig a -> b -> Boolean
 * @description Checks if the second value is greater than or equal to the first, so `gte(2)` reads as "greater than or equal to 2"
 * @param {Any} a The value to compare against
 * @param {Any} b The value to check is greater than or equal to a
 * @return {Boolean} Based on the outcome of the logic a Boolean
 * @example
 * import { gte } from 'kyanite'
 *
 * gte(1, 2) // => true
 * gte(1, 1) // => true
 * gte('a', 'b') // => true
 *
 * // It's also curried
 *
 * const fn = gte(2)
 *
 * fn(1) // => false
 * fn(2) // => true
 * fn(3) // => true
 */
export default /** @type {{
  (a: Ord): (b: Ord) => boolean
  (a: Ord, b: Ord): boolean
}} */ (_curry2(gte))
