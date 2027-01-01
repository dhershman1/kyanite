import rem from './rem.js'

/** @private @type {(x: number) => boolean} */
const isPrime = n => {
  // Only whole numbers can be prime, and 2 is the only even one, so after it only odd numbers need checking
  if (!Number.isInteger(n) || (n > 2 && !rem(2, n))) {
    return false
  }

  for (let i = 3, s = Math.sqrt(n); i <= s; i += 2) {
    if (!rem(i, n)) {
      return false
    }
  }

  return n > 1
}

/**
 * @name isPrime
 * @function
 * @since v0.8.3
 * @category Number
 * @sig Number -> Boolean
 * @description Determines if the number passed in is a prime number or not, only whole numbers can be prime
 * @param {Number} x The number to check if its prime or not
 * @return {Boolean} A boolean based on if the number is prime
 * @example
 * import { isPrime } from 'kyanite'
 *
 * isPrime(5) // => true
 * isPrime(5009) // => true
 * isPrime(6) // => false
 * isPrime(5010) // => false
 * isPrime(7.5) // => false
 */
export default /** @type {{
  (x: number): boolean
}} */ (isPrime)
