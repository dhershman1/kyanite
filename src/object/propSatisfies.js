import _curry3 from '../_internals/_curry3.js'
import prop from './prop.js'

/** @private @type {<T = any>(pred: (val: T) => boolean, key: PropertyKey, obj: any) => boolean} */
const propSatisfies = (pred, key, obj) =>
  pred(/** @type {any} */ (prop(key, obj)))

/**
 * @name propSatisfies
 * @function
 * @since v1.6.0
 * @category Object
 * @sig (a -> Boolean) -> String -> { String: a } -> Boolean
 * @description Pulls a values from an object and then passes it to a predicate function, the predicate is given undefined when there is no object to look through
 * @param {Function} pred The predicate function to run on the value that comes back from the object
 * @param {String|Number} key The key to pull from the provided object
 * @param {Object} obj The object to pull from
 * @return {Boolean} true if the found value satisfies the given predicate, false otherwise
 *
 * @example
 * import { propSatisfies } from 'kyanite'
 *
 * propSatisfies(y => y > 0, 'y', { x: 1, y: 4 }) // => true
 * propSatisfies(y => y > 0, 'b', { a: 3 }) // => false
 *
 * // Is also curried
 *
 * const safetyProp = propSatisfies(y => y > 0, 'y')
 *
 * safetyProp({ x: 1, y: 4 }) // => true
 */
export default /** @type {{
  <T = any>(pred: (val: T) => boolean): {
    (key: PropertyKey): (obj: any) => boolean
    (key: PropertyKey, obj: any): boolean
  }
  <T = any>(pred: (val: T) => boolean, key: PropertyKey): (obj: any) => boolean
  <T = any>(pred: (val: T) => boolean, key: PropertyKey, obj: any): boolean
}} */ (_curry3(propSatisfies))
