// Bundles the built library the way a user would, and checks that whatever they don't import is left out
//
// This needs `npm run build` first, since it's the published file in `dist/` that has to be tree shakable
//
// We don't have it named with .spec.js because we don't want our coverage commands to pick it up since it isn't part of code coverage
import path from 'node:path'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { rollup } from 'rollup'
import * as kyanite from '../dist/kyanite.min.js'

const dist = path.join(import.meta.dirname, '../dist/kyanite.min.js')
const names = Object.keys(kyanite)

// The most bytes a single function is allowed to add to a minified bundle, including everything it uses
const MAX_BYTES = 1400

// Functions with their own limit, mostly ones which should stay really small
const LIMITS = {
  identity: 50,
  add: 200,
  pipe: 650,
  map: 700,
  // Brings all of `transduce` with it
  into: 1900
}

/**
 * Bundles some code with esbuild
 * @param {string} contents The code to bundle
 * @return {Promise<string>} The minified bundle
 */
const withEsbuild = async contents => {
  const { outputFiles } = await build({
    stdin: { contents, resolveDir: import.meta.dirname },
    alias: { kyanite: dist },
    bundle: true,
    minify: true,
    format: 'esm',
    write: false
  })

  return outputFiles[0].text.trim()
}

/**
 * Bundles some code with Rollup
 * @param {string} contents The code to bundle
 * @return {Promise<string>} The bundle, Rollup doesn't minify
 */
const withRollup = async contents => {
  const bundle = await rollup({
    input: 'entry',
    onwarn () {},
    plugins: [{
      name: 'entry',
      resolveId: id => id === 'kyanite' ? dist : id === 'entry' ? id : null,
      load: id => id === 'entry' ? contents : null
    }]
  })
  const { output } = await bundle.generate({ format: 'es' })

  return output[0].code.trim()
}

for (const [bundler, bundle] of Object.entries({ esbuild: withEsbuild, rollup: withRollup })) {
  test(`${bundler} -- Leaves out everything when nothing is used`, async () => {
    assert.equal(await bundle("import { map } from 'kyanite'"), '')
  })
}

test('esbuild -- Every function only brings in what it needs', async () => {
  const sizes = await Promise.all(names.map(async name => {
    const code = await withEsbuild(`export { ${name} } from 'kyanite'`)

    return { name, size: Buffer.byteLength(code), limit: LIMITS[name] ?? MAX_BYTES }
  }))

  assert.deepEqual(sizes.filter(({ size, limit }) => size > limit), [])
})
