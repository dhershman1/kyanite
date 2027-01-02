import _curry2 from '../_internals/_curry2.js'
import _mutAssoc from '../_internals/_mutAssoc.js'
import _reduce from '../_internals/_reduce.js'
import keys from './keys.js'

/** @private @type {<T = any>(fn: (a: T) => boolean, obj: { [key: string]: T }) => { [key: string]: T }} */
const sift = (fn, obj) => _reduce((k, acc) =>
  fn(obj[k]) ? _mutAssoc(acc, k, obj[k]) : acc, {}, keys(obj))

/**
 * @name sift
 * @function
 * @since v0.1.0
 * @deprecated since v5.0.0, use {@link pickBy} instead
 * @category Object
 * @sig (a -> Boolean) -> Object -> Object
 * @description Works a lot like an array filter, but for the object data type.
 * Accepts a function and an object, it then runs the function against each value
 * @param {Function} fn A function to run against the values within the object
 * @param {Object} obj The object to sift through
 * @return {Object} A new filtered out object
 *
 * @example
 * import { sift } from 'kyanite'
 *
 * sift(x => typeof x === 'string', {
 *   id: 44,
 *   thing: 'test',
 *   other: 'cool'
 * }) // => { thing: 'test', other: 'cool' }
 *
 * // It's also curried
 *
 * const sifter = sift(x => typeof x === 'string')
 *
 * sifter({ id: 44, thing: 'test', other: 'cool' }) // => { thing: 'test', other: 'cool' }
 */
export default /** @type {{
  <T = any>(fn: (a: T) => boolean): (obj: { [key: string]: T }) => { [key: string]: T }
  <T = any>(fn: (a: T) => boolean, obj: { [key: string]: T }): { [key: string]: T }
}} */ (_curry2(sift))
