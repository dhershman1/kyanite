import _curry2 from '../_internals/_curry2.js'

/**
 * Moves the decimal point of a number, going through its text so it doesn't pick up floating point errors
 * @private
 * @param {number} places How many places to move the point to the right, negative moves it to the left
 * @param {number} num The number to move the point of
 * @return {number} The number with its point moved
 */
const shift = (places, num) => {
  // Really small and really large numbers already have an exponent (like 1e-7)
  const [digits, exponent = 0] = `${num}`.split('e')

  return Number(`${digits}e${Number(exponent) + places}`)
}

/** @private @type {(precision: number, num: number) => number} */
const round = (precision, num) => {
  const shifted = shift(precision, num)

  // Infinity or a number so large it has nothing left to round
  if (Math.abs(num) === Infinity || Math.abs(shifted) === Infinity) {
    return num
  }

  return shift(-precision, Math.round(shifted))
}

/**
 * @name round
 * @function
 * @since v0.1.0
 * @category Number
 * @sig Number -> Number -> Number
 * @description Round a number using exponent rounding to a desired precision, a negative precision rounds to tens, hundreds, and so on
 * @param {Number} precision The precision we want the number to be rounded to
 * @param {Number} num The number we are going to round
 * @return {Number} The rounded number to the desired precision
 *
 * @example
 * import { round } from 'kyanite'
 *
 * round(2, 112.336) // => 112.34
 * round(3, 112.3354) // => 112.335
 * round(-2, 1234) // => 1200
 *
 * // It is curried
 * const rounder = round(3)
 *
 * rounder(122.4456) // => 122.446
 * rounder(122.332) // => 122.332
 */
export default /** @type {{
  (precision: number): (num: number) => number
  (precision: number, num: number): number
}} */ (_curry2(round))
