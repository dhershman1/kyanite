import _curry2 from '../_internals/_curry2.js'
import _mutAssoc from '../_internals/_mutAssoc.js'
import _reduce from '../_internals/_reduce.js'
import defaultTo from '../function/defaultTo.js'
import keys from './keys.js'
import prop from './prop.js'

/** @private @type {<V = any>(def: { [key: string]: V }, obj: any) => any} */
const withDefaults = (def, obj) =>
  _reduce((k, acc) =>
    _mutAssoc(acc, k, defaultTo(def[k], prop(k, obj))), {}, keys(def))

/**
 * @name withDefaults
 * @function
 * @since v1.0.0
 * @category Object
 * @sig Object { k: v } -> Object { k: v } -> Object { k: v }
 * @description Fills in non existent property values (null, undefined, and NaN) with the provided defaults, a null or undefined object counts as an empty one
 * @param {Object} def An object containing the desired default values
 * @param {Object} obj The data object to check
 * @return {Object} A new object with filled in defaults if needed
 * @example
 * import { withDefaults } from 'kyanite'
 *
 * withDefaults({ a: 1, b: 2, c: 3 }, { b: 10, c: 4 }) // => { a: 1, b: 10, c: 4 }
 * withDefaults({ a: 1, b: 2, c: 3 }, { a: null, b: 10, c: 4 }) // => { a: 1, b: 10, c: 4 }
 * withDefaults({ a: 1, b: 2, c: 3 }, { b: NaN, c: 4 }) // => { a: 1, b: 2, c: 4 }
 *
 * // It's also curried
 * const fn = withDefaults({ a: 1, b: 2, c: 3 })
 *
 * fn({ b: 10, c: 4 }) // => { a: 1, b: 10, c: 4 }
 * fn({ a: 12 }) // => { a: 12, b: 2, c: 3 }
 * fn({}) // => { a: 1, b: 2, c: 3 }
 * fn(null) // => { a: 1, b: 2, c: 3 }
 */
export default /** @type {{
  <V = any>(def: { [key: string]: V }): (obj: any) => any
  <V = any>(def: { [key: string]: V }, obj: any): any
}} */ (_curry2(withDefaults))
