import _curry2 from '../_internals/_curry2.js'
import keys from './keys.js'
import prop from './prop.js'
/** @import { Schema } from '../_internals/_types.js' */

/** @private @type {(schema: Schema, obj: { [key: string]: any } | null | undefined) => boolean} */
const whole = (schema, obj) =>
  keys(schema).every(key =>
    schema[key](prop(key, obj)))

/**
 * @name whole
 * @function
 * @since v0.1.0
 * @category Object
 * @sig Object k (v -> Boolean) -> Object -> Boolean
 * @description Takes a schema of functions to apply to an object, and makes sure all of them pass, a null or undefined object counts as an empty one
 * @param {Object} schema An Object schema containing the matching properties and the function to run
 * @param {Object} obj The object to iterate through
 * @return {Boolean} A boolean dependent on whether or not all values passed
 *
 * @example
 * import { whole } from 'kyanite'
 *
 * const run = whole({ a: x => x === 'foo', b: x => x !== 'bar', x: x => x > 10, y: x => x < 20 })
 *
 * run({ a: 'foo', b: 'xxx', x: 11, y: 19 }) // => true
 * run({ a: 'xxx', b: 'xxx', x: 11, y: 19 }) // => false
 */
export default /** @type {{
  (schema: Schema): (obj: { [key: string]: any } | null | undefined) => boolean
  (schema: Schema, obj: { [key: string]: any } | null | undefined): boolean
}} */ (_curry2(whole))
