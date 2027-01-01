import { gzipSync } from 'node:zlib'
import terser from '@rollup/plugin-terser'
import { dts } from 'rollup-plugin-dts'

/**
 * Tiny replacement for rollup-plugin-filesize: logs the minified and gzipped size of each bundle
 * @returns {import('rollup').Plugin}
 */
function filesize () {
  return {
    name: 'filesize',
    writeBundle (options, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue

        const size = (n) => `${(n / 1024).toFixed(2)} KB`

        console.log(`${options.file}: ${size(Buffer.byteLength(chunk.code))} (gzip: ${size(gzipSync(chunk.code).length)})`)
      }
    }
  }
}

/**
 * Marks the calls that create our functions, like `_curry2(...)`, as pure so bundlers can drop the ones nobody imports
 *
 * Only calls used as the value of a `const` or an `export default` are marked. A call standing on its own line is there
 * for its side effect, so it's left alone and the tree shaking tests will point it out
 * @returns {import('rollup').Plugin}
 */
function pureCalls () {
  return {
    name: 'pure-calls',
    transform (code) {
      const starts = new Set()

      const findCalls = (node) => {
        if (Array.isArray(node)) return node.forEach(findCalls)
        // Calls inside of a function don't run when the module loads
        if (!node || typeof node !== 'object' || /Function/.test(node.type)) return
        if (node.type === 'CallExpression' || node.type === 'NewExpression') starts.add(node.start)

        Object.values(node).forEach(findCalls)
      }

      for (const node of this.parse(code).body) {
        const value = node.type.startsWith('Export') ? node.declaration : node

        if (value?.type !== 'ExpressionStatement') findCalls(value)
      }

      // Go from the end to the start so the earlier positions stay correct
      const marked = [...starts]
        .sort((a, b) => b - a)
        .reduce((acc, start) => `${acc.slice(0, start)}/*#__PURE__*/ ${acc.slice(start)}`, code)

      return { code: marked, map: null }
    }
  }
}

// Also declares the global `kyanite` for the IIFE build loaded with a script tag
const typesFooter = 'export as namespace kyanite'

export default [{
  input: './src/index.js',
  plugins: [pureCalls(), filesize()],
  output: [
    // Only the ES build can be tree shaken, so it's the only one that keeps the pure comments
    { file: 'dist/kyanite.min.js', format: 'es', plugins: [terser({ format: { preserve_annotations: true } })] },
    { file: 'dist/kyanite.min.cjs', format: 'cjs', plugins: [terser()] },
    { file: 'dist/kyanite.iife.min.js', format: 'iife', name: 'kyanite', plugins: [terser()] }
  ]
}, {
  // Bundles the declarations tsc generates from our JSDoc (see tsconfig.json) into one file per module format
  input: './.types/index.d.ts',
  plugins: [dts()],
  output: [
    { file: 'dist/kyanite.d.ts', format: 'es', footer: typesFooter },
    { file: 'dist/kyanite.d.cts', format: 'es', footer: typesFooter }
  ]
}]
