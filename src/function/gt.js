import _curry2 from '../_internals/_curry2.js'

/** @import { Ord } from '../_internals/_types.js' */

/** @private @type {(a: Ord, b: Ord) => boolean} */
const gt = (a, b) => b > a

/**
 * @name gt
 * @function
 * @since v0.1.0
 * @category Function
 * @sig a -> b -> Boolean
 * @description Checks if the second value is greater than the first, so `gt(2)` reads as "greater than 2"
 * @param {Any} a The value to compare against
 * @param {Any} b The value to check is greater than a
 * @return {Boolean} Based on the outcome of the logic a Boolean
 * @example
 * import { gt } from 'kyanite'
 *
 * gt(1, 2) // => true
 * gt('a', 'b') // => true
 *
 * // It's also curried
 *
 * const fn = gt(2)
 *
 * fn(1) // => false
 * fn(2) // => false
 * fn(3) // => true
 */
export default /** @type {{
  (a: Ord): (b: Ord) => boolean
  (a: Ord, b: Ord): boolean
}} */ (_curry2(gt))
