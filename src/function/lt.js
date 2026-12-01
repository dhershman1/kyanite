import _curry2 from '../_internals/_curry2.js'

/** @import { Ord } from '../_internals/_types.js' */

/** @private @type {(a: Ord, b: Ord) => boolean} */
const lt = (a, b) => b < a

/**
 * @name lt
 * @function
 * @since v0.1.0
 * @category Function
 * @sig a -> b -> Boolean
 * @description Checks if the second value is less than the first, so `lt(2)` reads as "less than 2"
 * @param {Any} a The value to compare against
 * @param {Any} b The value to check is less than a
 * @return {Boolean} Based on the outcome of the logic a Boolean
 * @example
 * import { lt } from 'kyanite'
 *
 * lt(2, 1) // => true
 * lt('b', 'a') // => true
 *
 * // It's also curried
 *
 * const fn = lt(2)
 *
 * fn(1) // => true
 * fn(2) // => false
 * fn(3) // => false
 */
export default /** @type {{
  (a: Ord): (b: Ord) => boolean
  (a: Ord, b: Ord): boolean
}} */ (_curry2(lt))
