import _reduce from '../_internals/_reduce.js'
import _mutAppend from '../_internals/_mutAppend.js'
import keys from './keys.js'

/** @private @type {<T = any>(obj: { [key: string]: T }) => T[]} */
const values = obj =>
  _reduce((k, acc) => _mutAppend(acc, obj[k]), [], keys(obj))

/**
 * @name values
 * @function
 * @since v1.4.0
 * @category Object
 * @sig Object { k: v } -> Array v
 * @description Takes an object and returns a list of the object values
 * @param {Object} obj The object to grab the values from
 * @return {Array} An array of values pulled from the object
 * @example
 * import { values } from 'kyanite'
 *
 * values({ a: 1, b: 2, c: 3 }) // => [1, 2, 3]
 */
export default /** @type {{
  <T = any>(obj: { [key: string]: T }): T[]
}} */ (values)
