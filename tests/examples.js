// Runs the @example block of every public function and checks each `expr // => expected` comment
// against what the code really gives back, so the docs can't drift away from the code
//
// We don't have it named with .spec.js because we don't want our coverage commands to pick it up since it isn't part of code coverage
//
// What an expected value can be:
// - Any JavaScript expression, compared with deep strict equality: `// => [1, 2]`, `// => { a: 1 }`, `// => kids`
// - `[Function]` for a value that should be a function
// - An error, for a call that should throw: `// => TypeError`, or `// => TypeError: Unsupported type: Number`
//   to also check the message
// Promises are awaited first, and a trailing `.then(console.log)` is left off so the resolved value is checked
import fs from 'node:fs'
import path from 'node:path'
import util from 'node:util'
import vm from 'node:vm'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as kyanite from '../src/index.js'

const srcDir = path.join(import.meta.dirname, '../src')

/**
 * Checks if a piece of code is a complete expression
 * @param {string} code The code to check
 * @return {boolean} If it parses
 */
const parses = code => {
  try {
    vm.compileFunction(`return (${code}\n)`)

    return true
  } catch {
    return false
  }
}

/**
 * Splits `const x = value` into its name and value, so the value can be checked and still assigned
 * @param {string} stmt The statement
 * @return {{ name: string | null, expr: string }} The declared name (if any) and the expression
 */
const splitDeclaration = stmt => {
  const m = stmt.match(/^(?:const|let)\s+(\w+)\s*=\s*([\s\S]*)$/)

  return m ? { name: m[1], expr: m[2] } : { name: null, expr: stmt }
}

/**
 * Turns the expected text after `// =>` into code that builds the expectation
 * @param {string} text The expected text
 * @return {string} Code for the expectation
 */
const expectation = text => {
  if (text === '[Function]') {
    return '{ fn: true }'
  }

  const err = text.match(/^(\w*Error)\b(?::\s*(.*))?$/)

  if (err) {
    return `{ error: ${JSON.stringify(err[1])}, message: ${JSON.stringify(err[2] ?? '')} }`
  }

  if (!parses(text)) {
    throw new Error(`Couldn't read the expected value "${text}", put any notes on their own line`)
  }

  return `{ value: () => (${text}\n) }`
}

/**
 * Rewrites an example so every `expr // => expected` line becomes a check
 * @param {string} example The example block, with the leading ` * ` already removed
 * @return {string} The example as runnable code
 */
const compile = example => {
  const lines = example.split('\n').filter(l => !l.trim().startsWith('import '))
  const out = []
  let start = 0

  lines.forEach((line, i) => {
    const arrow = line.match(/\/\/\s*=>(.*)$/)

    if (!arrow) {
      return
    }

    const code = line.slice(0, arrow.index)
    let k = i
    let stmt = ''

    // Walk back until the lines form a whole statement, so multi line examples work
    for (; k >= start; k--) {
      stmt = [...lines.slice(k, i), code].join('\n').trim().replace(/\.then\(console\.log\)$/, '')

      if (parses(splitDeclaration(stmt).expr)) {
        break
      }
    }

    if (k < start) {
      throw new Error(`Couldn't find where the example ending in "${line.trim()}" starts`)
    }

    const { name, expr } = splitDeclaration(stmt)
    const label = JSON.stringify(`${stmt.split('\n').pop()} // => ${arrow[1].trim()}`)

    out.push(...lines.slice(start, k))
    out.push(`${name ? `const ${name} = ` : ''}await __check(${label}, () => (${expr}\n), ${expectation(arrow[1].trim())})`)
    start = i + 1
  })

  return [...out, ...lines.slice(start)].join('\n')
}

/**
 * Runs one example line and compares it with what the docs say it gives back
 * @param {string} label The example line, for the failure message
 * @param {() => any} run Runs the example code
 * @param {{ value?: () => any, fn?: boolean, error?: string, message?: string }} expected What it should give back
 * @return {Promise<any>} The real result, so a `const x = ...` example still gets its value
 */
const check = async (label, run, expected) => {
  if (expected.error) {
    assert.throws(run, err => err.name === expected.error && err.message.includes(expected.message ?? ''), label)

    return undefined
  }

  const actual = await run()

  if (expected.fn) {
    assert.equal(typeof actual, 'function', label)
  } else if (expected.value && !util.isDeepStrictEqual(actual, expected.value())) {
    assert.fail(`${label}\n  but got: ${util.inspect(actual, { depth: 5 })}`)
  }

  return actual
}

const files = fs.readdirSync(srcDir, { recursive: true })
  .map(f => f.split(path.sep).join('/'))
  .filter(f => f.endsWith('.js') && f.includes('/') && !f.startsWith('_internals/'))
  .sort()

for (const file of files) {
  const source = fs.readFileSync(path.join(srcDir, file), 'utf8')
  const name = source.match(/@name (\S+)/)?.[1] ?? file
  const example = source.match(/@example\n([\s\S]*?)\*\//)?.[1]

  test(`examples -- ${name}`, async () => {
    assert.ok(example, `${file} has no @example`)

    const body = compile(example.split('\n').map(l => l.replace(/^\s*\*( |$)/, '')).join('\n'))
    // Kyanite's functions come in as variables of the outer function, so an example can still
    // declare its own (like a `sum` reducer) in the inner one
    const run = vm.runInThisContext(
      `(function ({ ${Object.keys(kyanite).join(', ')} }, __check) {\n  return async () => {\n${body}\n}\n})`,
      { filename: `src/${file} @example` }
    )

    await run(kyanite, check)()
  })
}
