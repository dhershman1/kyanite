import _curry2 from '../_internals/_curry2.js'
import _mutAssoc from '../_internals/_mutAssoc.js'
import _reduce from '../_internals/_reduce.js'

/** @private @type {(keys: ReadonlyArray<PropertyKey>, obj: any) => { [key: PropertyKey]: any }} */
const pick = (keys, obj) =>
  // Only the object's own keys, so inherited ones like toString (or __proto__) aren't picked up
  // Object() turns null and undefined into an empty object
  _reduce((/** @type {PropertyKey} */ k, /** @type {any} */ acc) =>
    Object.prototype.hasOwnProperty.call(Object(obj), k) ? _mutAssoc(acc, k, obj[k]) : acc, {}, keys)

/**
 * @name pick
 * @function
 * @since v2.1.0
 * @category Object
 * @sig [k] -> { k: a } -> { k: a }
 * @description Picks only the requested keys from a provided object, keys the object doesn't have itself (including inherited ones) are left out, a null or undefined object counts as an empty one
 * @param  {Array} keys The keys we want to pick out of the object
 * @param  {Object} obj The object to pull the data from
 * @return {Object} Returns a new object of only the picked keys provided
 *
 * @example
 * import { pick } from 'kyanite'
 *
 * pick(['a', 'd'], { a: 1, b: 2, c: 3, d: 4 }) // => { a: 1, d: 4 }
 * pick(['a', 'e', 'f'], { a: 3 }) // => { a: 3 }
 * pick(['toString'], {}) // => {}
 * pick(['a'], null) // => {}
 *
 * // Is also curried
 *
 * const picker = pick(['a', 'd'])
 *
 * picker({ a: 1, b: 2, c: 3, d: 4 }) // => { a: 1, d: 4 }
 */
export default /** @type {{
  <K extends PropertyKey>(keys: ReadonlyArray<K>): <U>(obj: U) => Pick<U, Extract<keyof U, K>>
  <U, K extends PropertyKey>(keys: ReadonlyArray<K>, obj: U): Pick<U, Extract<keyof U, K>>
}} */ (_curry2(pick))
