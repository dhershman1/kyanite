import _chain from '../_internals/_chain.js'
import _curry2 from '../_internals/_curry2.js'
/** @import { Transducer, Transformer } from '../_internals/_types.js' */

/**
 * The end of the chain, it holds the results of one value until they're handed out
 * @private
 * @type {Transformer}
 */
const holder = {
  '@@transducer/init': () => [],
  '@@transducer/step': (held, x) => {
    held.push(x)

    return held
  },
  '@@transducer/result': held => held
}

/**
 * Reads one value at a time, sends it through the chain, and hands out the results before reading the next
 * @private
 * @param {Transformer} xform The whole chain
 * @param {AsyncIterable<any> | Iterable<any>} source Where the values come from
 * @return {AsyncGenerator<any, void, undefined>} The results, one by one
 */
async function * run (xform, source) {
  /** @type {any[]} */
  const held = xform['@@transducer/init']()

  // Leaving this loop in any way also closes the source
  for await (const value of source) {
    const acc = xform['@@transducer/step'](held, value)

    // One value can give no results (filter), or many (concatMap)
    // Skipping the empty ones and using an index is noticeably faster over a lot of values
    if (held.length) {
      for (let i = 0; i < held.length; i++) {
        yield held[i]
      }

      held.length = 0
    }

    if (acc && acc['@@transducer/reduced']) {
      break
    }
  }

  // A transducer that holds on to values hands over the last of them here
  xform['@@transducer/result'](held)
  yield * held
}

/**
 * @private
 * @type {(xf: Transducer | ReadonlyArray<Transducer>, source: AsyncIterable<any> | Iterable<any>) => AsyncGenerator<any, void, undefined>}
 */
const through = (xf, source) => run(_chain(xf, holder), source)

/**
 * @name through
 * @function
 * @since v4.1.0
 * @category Function
 * @sig [(Transformer -> Transformer)] -> AsyncIterable a -> AsyncGenerator b
 * @description
 * Runs async data, like a stream or an async generator, through a chain of transducers, and gives back the results one by one
 *
 * It takes the same transducers as `transduce` and `into`, but it never collects the results. A value is only read when the next result is asked for,
 * so it can go through more data than fits in memory. Once `take` has enough, or you stop reading, the source is closed
 *
 * The source can also be a normal list, or any other iterable. The transducers themselves aren't async, they get each value and pass it along right away
 * @param {Array|Function} xf The transducers to run each value through, in order
 * @param {AsyncIterable|Iterable} source The stream, generator, or list to read from
 * @return {AsyncGenerator} The results, to read with `for await` or to hand to a stream
 *
 * @example
 * import { filter, map, take, through } from 'kyanite'
 *
 * async function * findUsers () {
 *   yield { name: 'Abby', active: true }
 *   yield { name: 'Brad', active: false }
 *   yield { name: 'Cleo', active: true }
 *   yield { name: 'Dana', active: true }
 * }
 *
 * const names = []
 *
 * // Dana is never read, take closes the source once it has 2 values
 * for await (const name of through([filter(u => u.active), map(u => u.name), take(2)], findUsers())) {
 *   names.push(name)
 * }
 *
 * names // => ['Abby', 'Cleo']
 *
 * // It's also curried
 * const firstTwo = through([take(2)])
 *
 * Array.fromAsync(firstTwo([5, 10, 15])).then(console.log) // => [5, 10]
 */
export default /** @type {{
  (xf: Transducer | ReadonlyArray<Transducer>): <T = any>(source: AsyncIterable<any> | Iterable<any>) => AsyncGenerator<T, void, undefined>
  <T = any>(xf: Transducer | ReadonlyArray<Transducer>, source: AsyncIterable<any> | Iterable<any>): AsyncGenerator<T, void, undefined>
}} */ (_curry2(through))
