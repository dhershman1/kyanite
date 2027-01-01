import _curry2 from '../_internals/_curry2.js'
import _mutAssoc from '../_internals/_mutAssoc.js'
import _reduce from '../_internals/_reduce.js'
import keys from './keys.js'
import prop from './prop.js'
/** @import { Schema } from '../_internals/_types.js' */

/** @private @type {(schema: Schema, obj: { [key: string]: any } | null | undefined) => { [key: string]: any }} */
const plan = (schema, obj) =>
  Object.assign({}, obj, _reduce((k, acc) =>
    !Object.prototype.hasOwnProperty.call(Object(obj), k) ? acc : _mutAssoc(acc, k, schema[k](prop(k, obj))), {}, keys(schema)))

/**
 * @name plan
 * @function
 * @since v0.1.0
 * @category Object
 * @sig Object -> Object -> Object
 * @description Uses a schema to allow you to plan out functions being ran against values within your object, a null or undefined object counts as an empty one
 * @param {Object} schema The object of functions we want to apply
 * @param {Object} obj The object to apply our functions too
 * @return {Object} A new object with the updated data from our applied functions
 * @example
 * import { plan } from 'kyanite'
 *
 * const testFns = {
 *   a: x => x * 2,
 *   b: x => x + 10
 * }
 *
 * plan(testFns, { a: 5, b: 10 }) // => { a: 10, b: 20 }
 *
 * // It's also curried
 *
 * const p = plan(testFns)
 *
 * p({ a: 5, b: 10 }) // => { a: 10, b: 20 }
 */
export default /** @type {{
  (schema: Schema): (obj: { [key: string]: any } | null | undefined) => { [key: string]: any }
  (schema: Schema, obj: { [key: string]: any } | null | undefined): { [key: string]: any }
}} */ (_curry2(plan))
