import _curry2 from '../_internals/_curry2.js'

/** @private @type {<T = any>(i: number, list: ReadonlyArray<T>) => T[]} */
const remove = (i, list) => {
  const len = list.length

  if (i >= len || i < -len) {
    // Out of bounds hands back an unchanged copy
    return [...list]
  }

  // Negative indexes count back from the end, like adjust and update
  const idx = i < 0 ? len + i : i

  return [...list.slice(0, idx), ...list.slice(idx + 1)]
}

/**
 * @name remove
 * @function
 * @since v0.1.0
 * @category Array
 * @sig Number -> [a] -> [a]
 * @description Remove an item from a certain point in the index, a negative index counts back from the end of the list
 * @param  {Number} i The index number to remove from
 * @param  {Array} list The array in question
 * @return {Array} A new array without the removed item, or a copy of the array if the index is out of bounds
 *
 * @example
 * import { remove } from 'kyanite'
 *
 * remove(2, [1, 2, 3, 4]) // => [1, 2, 4]
 * remove(-1, [1, 2, 3, 4]) // => [1, 2, 3]
 * remove(10, [1, 2, 3, 4]) // => [1, 2, 3, 4]
 *
 * // This is also a curried method
 *
 * const remover = remove(2)
 *
 * remover([1, 2, 3, 4]) // => [1, 2, 4]
 */
export default /** @type {{
  (i: number): <T = any>(list: ReadonlyArray<T>) => T[]
  <T = any>(i: number, list: ReadonlyArray<T>): T[]
}} */ (_curry2(remove))
