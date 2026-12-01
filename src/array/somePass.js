import _curry2 from '../_internals/_curry2.js'
import _reduce from '../_internals/_reduce.js'
import _reduced from '../_internals/_reduced.js'

/** @private @type {<T = any>(fns: ReadonlyArray<(a: T) => boolean>, data: T) => boolean} */
const somePass = (fns, data) => _reduce((f, acc) => f(data) ? _reduced(true) : acc, false, fns)

/**
 * @name somePass
 * @function
 * @since v0.12.0
 * @category Array
 * @sig [(a -> Boolean)] -> a -> Boolean
 * @description
 * Takes a value and passes it through an array of functions until a function returns true, or the end of the array is met
 * @param {Array} fns The array of functions to pass the value to
 * @param {Any} data The data value to give to each function
 * @return {Boolean} If any function passed then returns true, otherwise returns false
 *
 * @example
 * import { somePass } from 'kyanite'
 *
 * somePass([x => x > 2, x => x < 4], 3) // => true
 * somePass([x => x > 7, x => x < 3], 5) // => false
 * somePass([x => x === 4, x => x === 6], 5) // => false
 *
 * // It is also curried
 *
 * const fn = somePass([x => x > 10, x => x < 0])
 *
 * fn(11) // => true
 * fn(-1) // => true
 * fn(5) // => false
 */
export default /** @type {{
  <T = any>(fns: ReadonlyArray<(a: T) => boolean>): (data: T) => boolean
  <T = any>(fns: ReadonlyArray<(a: T) => boolean>, data: T): boolean
}} */ (_curry2(somePass))
