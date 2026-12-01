import _curry2 from '../_internals/_curry2.js'
import _reduce from '../_internals/_reduce.js'
import _reduced from '../_internals/_reduced.js'

/** @private @type {<T>(fn: (a: T) => boolean, x: ReadonlyArray<T>) => boolean} */
const every = (fn, data) =>
  _reduce((val, acc) =>
    fn(val) ? acc : _reduced(false), true, data)

/**
 * @name every
 * @function
 * @since v0.1.0
 * @category Array
 * @sig (a -> Boolean) -> [a] -> Boolean
 * @description
 * Loops through a provided list verifying that every value evaluates to a truthy value.
 * @param {Function} fn The function to send our values to for validation
 * @param {Array} data The list we are to loop through
 * @return {Boolean} If all values passed will return true else false
 *
 * @example
 * import { every } from 'kyanite'
 *
 * const data = [1, 2, 3, 4]
 *
 * every(x => x > 0, data) // => true
 * every(x => x < 3, data) // => false
 *
 * // It is also curried
 *
 * const run = every(x => x > 0)
 *
 * run([1, 2, 3]) // => true
 * run([-1, 0, 1]) // => false
 */
export default /** @type {{
  <T>(fn: (a: T) => boolean): (x: ReadonlyArray<T>) => boolean
  <T>(fn: (a: T) => boolean, x: ReadonlyArray<T>): boolean
}} */ (_curry2(every))
