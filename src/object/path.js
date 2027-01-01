import _curry2 from '../_internals/_curry2.js'
import isNil from '../function/isNil.js'
/** @import { Path } from '../_internals/_types.js' */

/** @private @type {(keys: Path, obj: any) => any} */
const path = (keys, obj) => {
  let value = obj

  for (const key of keys) {
    if (isNil(value)) {
      return undefined
    }

    value = value[key]
  }

  // An empty path doesn't point at anything
  return keys.length ? value : undefined
}

/**
 * @name path
 * @function
 * @since v0.1.0
 * @category Object
 * @sig [k] -> { k: a } -> a | Undefined
 * @description Safe way to find a value within an object will return the value if found, undefined if not
 * @param  {Array} keys The path to safely traverse the object with
 * @param  {Object} obj The object to traverse
 * @return {Any} Returns the value if found, undefined if not
 *
 * @example
 * import { path } from 'kyanite'
 *
 * path(['a', 'b'], { a: { b: 3 } }) // => 3
 * path(['a', 'b', 'c'], { a: 3 }) // => undefined
 *
 * // Is also curried
 *
 * const safetyPath = path(['a', 'b'])
 *
 * safetyPath({ a: { b: 2 } }) // => 2
 */
export default /** @type {{
  (keys: Path): (obj: any) => any
  (keys: Path, obj: any): any
}} */ (_curry2(path))
