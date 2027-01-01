import _curry2 from '../_internals/_curry2.js'
import isNil from '../function/isNil.js'

/** @private @type {<P extends PropertyKey, T>(p: P, obj: T) => P extends keyof NonNullable<T> ? NonNullable<T>[P] | (T extends null | undefined ? undefined : never) : undefined} */
const prop = (p, obj) => isNil(obj) ? undefined : /** @type {any} */ (obj)[p]

/**
 * @name prop
 * @function
 * @since v0.1.0
 * @category Object
 * @sig k -> {k: v} -> v | Undefined
 * @description
 * Brings back the indicated property of an object if it exists, or undefined when there is no object to look through
 * @param {String|Number} p The key of the property we are looking for
 * @param {Object} obj The object to search through
 * @return {Any} The value that exists at 'obj.p'
 *
 * @example
 * import { map, prop } from 'kyanite'
 *
 * prop('thing', { thing: 'test' }) // => 'test'
 * prop('thing', {}) // => undefined
 * prop('thing', null) // => undefined
 * map(prop('a'), [{ a: 1 }, { a: 2 }, { a: 3 }]) // => [1, 2, 3]
 *
 * // It is also curried
 *
 * const proper = prop('a')
 *
 * proper({ a: 1, b: 2 }) // => 1
 */
export default /** @type {{
  <P extends PropertyKey>(p: P): <T>(obj: T) => P extends keyof NonNullable<T> ? NonNullable<T>[P] | (T extends null | undefined ? undefined : never) : undefined
  <P extends PropertyKey, T>(p: P, obj: T): P extends keyof NonNullable<T> ? NonNullable<T>[P] | (T extends null | undefined ? undefined : never) : undefined
}} */ (_curry2(prop))
