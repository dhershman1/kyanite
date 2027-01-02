import _curry2 from '../_internals/_curry2.js'
/** @import { Ord } from '../_internals/_types.js' */

/** @private @type {<T = any>(fn: (a: T) => Ord, list: Iterable<T>) => T | undefined} */
const maxBy = (fn, list) => {
  let found = false
  /** @type {any} */
  let best
  /** @type {any} */
  let bestKey

  // fn runs once per value, and on a tie the first value found is kept
  for (const x of list) {
    const key = fn(x)

    // NaN can't be compared, so like max the first one found is the result
    if (Number.isNaN(key)) {
      return x
    }

    if (!found || key > bestKey) {
      found = true
      best = x
      bestKey = key
    }
  }

  return best
}

/**
 * @name maxBy
 * @function
 * @since v0.5.0
 * @category Array
 * @sig (a -> b) -> [a] -> a
 * @description
 * Finds the maximum value in an array by applying a provided function to the value first before comparing it, like `max` an empty array gives back undefined.
 * If the function gives back `NaN` for a value, the first value it does that for is the result
 * @param {Function} fn The function to apply to each value of the array
 * @param {Array|Iterable} list The Array (or any iterable) to iterate through
 * @return {Any} The found or "deemed" maximum value of the array, or undefined for an empty array
 *
 * @example
 * import { maxBy } from 'kyanite'
 *
 * maxBy(x => x.size, [{ size: 4 }, { size: 2 }, { size: 6 }, { size: 3 }]) // => { size: 6 }
 * maxBy(x => x.alpha, [{ alpha: 'b' }, { alpha: 'c' }, { alpha: 'a' }]) // => { alpha: 'c' }
 * maxBy(x => x.size, []) // => undefined
 *
 * // It's also curried
 *
 * const m = maxBy(x => x.size)
 *
 * m([{ size: 4 }, { size: 2 }, { size: 6 }, { size: 3 }]) // => { size: 6 }
 */
export default /** @type {{
  <T = any>(fn: (a: T) => Ord): (list: Iterable<T>) => T | undefined
  <T = any>(fn: (a: T) => Ord, list: Iterable<T>): T | undefined
}} */ (_curry2(maxBy))
