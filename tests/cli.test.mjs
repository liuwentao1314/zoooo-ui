import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { plan } from '../tools/cli/zoooo.mjs'

function project(t) {
  const dir = mkdtempSync(join(tmpdir(), 'zui-commands-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  return dir
}
test('init detects a React project and update selects the same project', t => {
  const dir = project(t)
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies: { react: '19.2.3' } }))
  assert.equal(plan(['init'], dir).target, 'react')
  assert.equal(plan(['update'], dir).options.update, true)
  assert.equal(plan(['install', 'web', '--entry', 'other.tsx'], dir).options.entry, 'other.tsx')
})
test('UE discovery resolves exactly one descriptor and supports paths containing spaces', t => {
  const dir = project(t)
  const file = join(dir, 'Demo.uproject')
  writeFileSync(file, '{}')
  assert.equal(plan(['init'], dir).project, file)
  assert.equal(plan(['update', 'ue', '--engine', '/Epic Games/UE_5.8'], dir).options.engine, '/Epic Games/UE_5.8')
  writeFileSync(join(dir, 'Other.uproject'), '{}')
  assert.throws(() => plan(['update'], dir), /single/)
  assert.equal(plan(['update', file], dir).project, file)
})
test('refuse ambiguous, empty or conflicting requests', t => {
  const dir = project(t)
  assert.throws(() => plan(['init'], dir), /No React/)
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies: { react: '19.2.3' } }))
  writeFileSync(join(dir, 'Demo.uproject'), '{}')
  assert.throws(() => plan(['install'], dir), /Both React/)
  assert.equal(plan(['install', 'unreal'], dir).target, 'unreal')
  assert.equal(plan(['install', 'react'], dir).target, 'react')
  assert.throws(() => plan(['update', 'react', '--new'], dir), /update/)
  assert.throws(() => plan(['install', 'ue', '--entry', 'main.tsx'], dir), /React/)
  assert.throws(() => plan(['install', 'react', '--no-build'], dir), /Unreal/)
})
test('new projects require a platform and preserve the folder name', t => {
  const dir = project(t)
  assert.throws(() => plan(['install', 'Game', '--new'], dir), /Choose/)
  assert.equal(plan(['install', 'ue', 'Game', '--new'], dir).project, join(dir, 'Game/Game.uproject'))
  assert.equal(plan(['install', 'react', 'Cool Site', '--new'], dir).project, join(dir, 'Cool Site'))
})
