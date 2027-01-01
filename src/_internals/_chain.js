/** @import { Transducer, Transformer } from './_types.js' */

/**
 * Builds one transformer out of a chain of transducers and the transformer that collects the results
 * Each transducer wraps the one after it, so building from the right leaves the first one on the
 * outside, where it sees every value first. Data flows through the list from left to right
 * @private
 * @param {Transducer | ReadonlyArray<Transducer>} xf The transducers in order, or a single one
 * @param {Transformer} last The transformer that values end up in
 * @return {Transformer} The whole chain as one transformer
 */
export default function _chain (xf, last) {
  return Array.isArray(xf)
    ? xf.reduceRight((next, t) => t(next), last)
    : /** @type {Transducer} */ (xf)(last)
}
