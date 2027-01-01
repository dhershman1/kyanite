import { test } from 'node:test'
import assert from 'node:assert/strict'
import composeP from '../../src/function/composeP.js'

const foo = a => new Promise(resolve => resolve(a + '123'))
const bar = a => new Promise(resolve => resolve(a + '555'))

test('composeP -- Handles basic functionality', async () => {
  assert.equal(await composeP(bar, foo, '100'), '100123555')
})

test('composeP -- Is curried', async () => {
  const fn = composeP(bar, foo)

  assert.equal(await fn('100'), '100123555')
})

test('composeP -- Works with functions that are not async, like pipeP', async () => {
  assert.equal(await composeP(x => x + 1, x => x * 2, 2), 5)
  assert.equal(await composeP(bar, x => x + '1', '0'), '01555')
})

test('composeP -- Rejects when either function throws', async () => {
  const fail = () => { throw new Error('nope') }

  await assert.rejects(composeP(bar, fail, '100'), /nope/)
  await assert.rejects(composeP(fail, foo, '100'), /nope/)
})
