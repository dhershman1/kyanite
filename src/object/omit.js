import _mutAssoc from '../_internals/_mutAssoc.js'
import _curry2 from '../_internals/_curry2.js'
import not from '../function/not.js'
import _reduce from '../_internals/_reduce.js'
import keys from './keys.js'
import map from '../array/map.js'

/** @private @type {<T, E extends string | number>(keys: ReadonlyArray<E>, obj: T) => Omit<T, E>} */
const omit = (ks, obj) => {
  // An object's keys are always strings, so 1 has to match '1'
  const skip = new Set(map(String, ks))

  return _reduce((prop, acc) =>
    not(skip.has(prop)) ? _mutAssoc(acc, prop, /** @type {any} */ (obj)[prop]) : acc, {}, keys(obj))
}

/**
 * @name omit
 * @function
 * @since v0.1.0
 * @category Object
 * @sig [String|Number] -> {String: *} → {String: *}
 * @description
 * Builds out a new object but omits the provided keys in the new one
 * @param  {Array} keys The keys in which to omit from the data
 * @param  {Object} obj The object to search through and filter
 * @return {Object} Returns the newly created data without the omitted values
 *
 * @example
 * import { omit } from 'kyanite'
 *
 * const obj = omit(['test'], { test: '3432', thing: 123 }) // => { thing: 123 }
 * const arr = omit(['a', 'b'], { a: 1, b: 2, c: 3}) // => { c: 3 }
 * const num = omit([1], { 1: 'a', 2: 'b' }) // => { 2: 'b' }
 *
 * // omit is curried
 *
 * const omitKeys = omit(['test'])
 *
 * omitKeys({ test: '3432', thing: 123 }) // => { thing: 123 }
 */
export default /** @type {{
  <E extends string | number>(keys: ReadonlyArray<E>): <T>(obj: T) => Omit<T, E>
  <T, E extends string | number>(keys: ReadonlyArray<E>, obj: T): Omit<T, E>
}} */ (_curry2(omit))
