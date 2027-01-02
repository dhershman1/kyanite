import _reduce from '../_internals/_reduce.js'
import _reduced from '../_internals/_reduced.js'
/** @import { Ord } from '../_internals/_types.js' */

/** @private @type {<T extends Ord>(list: Iterable<T>) => T | undefined} */
const min = list => {
  // A marker for "nothing seen yet", so an empty iterable (array, Set, string) gives back undefined
  const none = {}
  const result = _reduce((x, acc) => {
    // NaN can't be compared, so we decide like Math.min does: finding one makes the result NaN
    if (Number.isNaN(x)) {
      return _reduced(x)
    }

    return acc === none || x < acc ? x : acc
  }, none, list)

  return result === none ? undefined : result
}

/**
 * @name min
 * @function
 * @since v0.1.0
 * @category Array
 * @sig [Number|String] -> Number|String
 * @description
 * Iterates through an array to find the min value, if the array has a `NaN` in it the result is `NaN`.
 * On a tie the first value found is kept, like `minBy`
 * @param {Array|Iterable} list The Array (or any iterable) to iterate through
 * @return {Any} The found or "deemed" minimum value of the array, or undefined for an empty array
 *
 * @example
 * import { min } from 'kyanite'
 *
 * min([1, 3, 2, 5, 4]) // => 1
 * min(['c', 'a', 'b', 'f']) // => 'a'
 * min([]) // => undefined
 * min([1, NaN, 2]) // => NaN
 * min(new Set([1, 3, 2])) // => 1
 */
export default /** @type {{
  <T extends Ord>(list: Iterable<T>): T | undefined
}} */ (min)
