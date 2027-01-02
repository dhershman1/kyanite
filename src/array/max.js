import _reduce from '../_internals/_reduce.js'
import _reduced from '../_internals/_reduced.js'
/** @import { Ord } from '../_internals/_types.js' */

/** @private @type {<T extends Ord>(list: Iterable<T>) => T | undefined} */
const max = list => {
  // A marker for "nothing seen yet", so an empty iterable (array, Set, string) gives back undefined
  const none = {}
  const result = _reduce((x, acc) => {
    // NaN can't be compared, so we decide like Math.max does: finding one makes the result NaN
    if (Number.isNaN(x)) {
      return _reduced(x)
    }

    return acc === none || x > acc ? x : acc
  }, none, list)

  return result === none ? undefined : result
}

/**
 * @name max
 * @function
 * @since v0.1.0
 * @category Array
 * @sig [Number|String] -> Number|String
 * @description
 * Iterates through an array to find the max value, if the array has a `NaN` in it the result is `NaN`.
 * On a tie the first value found is kept, like `maxBy`
 * @param {Array|Iterable} list The Array (or any iterable) to iterate through
 * @return {Any} The found or "deemed" maximum value of the array, or undefined for an empty array
 *
 * @example
 * import { max } from 'kyanite'
 *
 * max([1, 3, 2, 5, 4]) // => 5
 * max(['c', 'a', 'b', 'f']) // => 'f'
 * max([]) // => undefined
 * max([1, NaN, 2]) // => NaN
 * max(new Set([1, 3, 2])) // => 3
 */
export default /** @type {{
  <T extends Ord>(list: Iterable<T>): T | undefined
}} */ (max)
