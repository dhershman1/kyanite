import _curry2 from '../_internals/_curry2.js'
import _matchesAt from '../_internals/_matchesAt.js'

/** @private @type {(a: ReadonlyArray<any> | string, list: ReadonlyArray<any> | string) => boolean} */
const endsWith = (a, list) => typeof list === 'string'
  ? list.endsWith(/** @type {string} */ (a))
  : _matchesAt(a, list, list.length - a.length)

/**
 * @name endsWith
 * @function
 * @since v0.10.0
 * @category List
 * @sig
 * a -> List -> Boolean
 * String -> String -> Boolean
 * @description Checks to see if the provided value is at the end of a given list.
 * Strings are checked like `String.prototype.endsWith`, arrays have each item compared with SameValueZero (like `includes`), so objects only match if they're the same object
 * @param {String|Array} a The value to check for at the end of the list
 * @param {String|Array} list The list to check through
 * @return {Boolean} If the value is at the end of the provided list
 * @example
 * import { endsWith } from 'kyanite'
 *
 * endsWith('c' , 'abc') // => true
 * endsWith(['c'], ['a', 'b', 'c']) // => true
 * endsWith('b', 'abc') // => false
 * endsWith(['b'], ['a', 'b', 'c']) // => false
 * endsWith('', 'abc') // => true
 *
 * // It's also curried
 * const fn = endsWith('c')
 *
 * fn('abc') // => true
 * fn('cba') // => false
 */
export default /** @type {{
  (a: string): (list: string) => boolean
  <T>(a: ReadonlyArray<T>): (list: ReadonlyArray<T>) => boolean
  (a: string, list: string): boolean
  <T>(a: ReadonlyArray<T>, list: ReadonlyArray<T>): boolean
}} */ (_curry2(endsWith))
