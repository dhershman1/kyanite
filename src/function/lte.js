import _curry2 from '../_internals/_curry2.js'

/** @import { Ord } from '../_internals/_types.js' */

/** @private @type {(a: Ord, b: Ord) => boolean} */
const lte = (a, b) => b <= a

/**
 * @name lte
 * @function
 * @since v0.1.0
 * @category Function
 * @sig a -> b -> Boolean
 * @description Checks if the second value is less than or equal to the first, so `lte(2)` reads as "less than or equal to 2"
 * @param {Any} a The value to compare against
 * @param {Any} b The value to check is less than or equal to a
 * @return {Boolean} Based on the outcome of the logic a Boolean
 * @example
 * import { lte } from 'kyanite'
 *
 * lte(2, 1) // => true
 * lte(1, 1) // => true
 * lte('b', 'a') // => true
 *
 * // It's also curried
 *
 * const fn = lte(2)
 *
 * fn(1) // => true
 * fn(2) // => true
 * fn(3) // => false
 */
export default /** @type {{
  (a: Ord): (b: Ord) => boolean
  (a: Ord, b: Ord): boolean
}} */ (_curry2(lte))
