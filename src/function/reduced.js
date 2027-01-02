import _reduced from '../_internals/_reduced.js'
/** @import { Reduced } from '../_internals/_types.js' */

/**
 * @name reduced
 * @function
 * @since v0.11.0
 * @category Function
 * @sig (a -> a) -> a
 * @description
 * Used to optimize reduce iterations, can be used to short circuit a reduce without needing to iterate an entire array.
 * The returned value should be considered as a black box, it is not guaranteed to be stable.
 * This optimization works with `reduce`, `reduceRight`, and `transduce` (including inside a transducer chain)
 * @param {Any} x The data that is considered reduced
 * @return {Any} The wrapped value
 * @example
 * import { compose, dec, gt, inc, lt, pipe, reduce, reduced, when } from 'kyanite'
 *
 * reduce((item, acc) =>
 *   item > 3 ? reduced(acc) : acc.concat(item), [], [1, 2, 3, 4, 5]) // => [1, 2, 3]
 * reduce((item, acc) =>
 *   acc.length === 3 ? reduced(acc) : acc.concat(item * 2), [], [1, 2, 3, 4, 5]) // => [2, 4, 6]
 *
 * // Using it with pipe is also do able
 * const fn = pipe([
 *   when(lt(10), compose(reduced, inc)),
 *   when(gt(10), compose(reduced, dec))
 * ])
 *
 * fn(1) // => 2
 * fn(20) // => 19
 * fn(10) // => 10
 */
export default /** @type {{
  <T = any>(x: T): Reduced<T>
}} */ (_reduced)
