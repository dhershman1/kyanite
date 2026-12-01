/** @private @type {(x: ArrayLike<any>) => any} */
const last = x => x[x.length - 1]

/**
 * @name last
 * @function
 * @since v0.1.0
 * @category List
 * @sig
 * [a] -> a | Undefined
 * String -> String | Undefined
 * @description Grabs the last index of a list
 * @param  {Array|String} x The list or string we want to use
 * @return {Any} Returns whatever was the last piece of our list
 *
 * @example
 * import { last } from 'kyanite'
 *
 * const arr = last([1, 3]) // => 3
 * const str = last('abc') // => 'c'
 */
export default /** @type {{
  (x: string): string
  (x: readonly []): undefined
  <T = any>(x: readonly T[]): T | undefined
}} */ (last)
