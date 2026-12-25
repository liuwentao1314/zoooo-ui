import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { addStyle, applySDK, inspect } from '../tools/web/install.mjs'
import { digest, readJSON, writeJSON } from '../tools/web/sdk.mjs'

const style = "import '@zoooo/react/styles.css'"
const read = file => readFileSync(file, 'utf8')
function project(t, overrides = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'zoooo-web-test-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  mkdirSync(join(dir, 'src'))
  const entry = join(dir, 'src/main.tsx')
  const manifest = join(dir, 'package.json')
  writeJSON(manifest, { name: 'site', dependencies: { react: '19.2.3', 'react-dom': '19.2.3' }, ...overrides })
  writeFileSync(entry, "import { App } from './App'\nexport default App\n")
  const archive = join(dir, 'zoooo-react-test-' + createHash('sha256').update('test fixture').digest('hex').slice(0, 16) + '.tgz')
  writeFileSync(archive, 'test fixture')
  const sdk = { archive, sha256: digest(archive), meta: { version: 'test' } }
  const target = join(dir, 'vendor/zoooo-ui', basename(archive))
  return { dir, entry, manifest, sdk, target }
}

// Make file writes observable without invoking the network or package managers in unit tests.
function install(dir, manager, spec) {
  const file = join(dir, 'package.json')
  const manifest = readJSON(file)
  manifest.dependencies['@zoooo/react'] = 'file:' + spec.slice(2)
  writeJSON(file, manifest)
  const pkg = join(dir, 'node_modules/@zoooo/react')
  mkdirSync(pkg, { recursive: true })
  writeJSON(join(pkg, 'package.json'), { version: 'test', exports: { './styles.css': './dist/styles.css' } })
  writeFileSync(join(dir, manager === 'npm' ? 'package-lock.json' : 'pnpm-lock.yaml'), 'locked')
}

test('only real static imports suppress injection, preserving directives, BOM and CRLF', () => {
  const header = '\uFEFF// app\r\n"use client"; // keep\r\n'
  const app = 'export default () => <div />\r\n'
  const result = addStyle(header + app)
  assert.equal(result, header + style + '\r\n' + app)
  assert.equal(addStyle(result), result)
  const alternate = 'import /* shared */ "@zoooo/react/styles.css";\n' + app
  assert.equal(addStyle(alternate), alternate)
  assert.equal(addStyle('/*\n' + style + '\n*/\n' + app), '/*\n' + style + '\n*/\n' + style + '\r\n' + app)
})

test('install twice keeps one style, a portable tarball, and the original entry contents', t => {
  const { dir, entry, manifest, sdk, target } = project(t)
  const before = read(entry)
  assert.equal(applySDK(dir, sdk, {}, install).manager, 'npm')
  const first = read(manifest)
  assert.equal(readJSON(manifest).dependencies['@zoooo/react'], 'file:vendor/zoooo-ui/' + basename(sdk.archive))
  assert.equal(digest(target), sdk.sha256)
  applySDK(dir, sdk, {}, install)
  assert.equal(read(manifest), first)
  assert.equal(read(entry), style + '\n' + before)
})

test('pnpm custom entry and manual style mode leave the default entry alone', t => {
  const { dir, entry, sdk } = project(t)
  writeFileSync(join(dir, 'pnpm-lock.yaml'), 'old')
  const before = read(entry)
  const file = join(dir, 'src/start.jsx')
  writeFileSync(file, 'export default 1')
  assert.equal(applySDK(dir, sdk, { 'no-style': true }, install).manager, 'pnpm')
  assert.equal(read(file), 'export default 1')
  applySDK(dir, sdk, { entry: 'src/start.jsx' }, install)
  assert.equal(read(file), style + '\nexport default 1')
  assert.equal(read(entry), before)
  assert(!existsSync(join(dir, 'package-lock.json')))
})

test('a failed install restores manifests and locks without replacing ongoing source edits', t => {
  const { dir, entry, manifest, sdk, target } = project(t)
  const before = read(manifest)
  const lock = join(dir, 'package-lock.json')
  writeFileSync(lock, 'previous')
  assert.throws(() => applySDK(dir, sdk, {}, (...args) => {
    install(...args)
    writeFileSync(entry, 'new user edits')
    throw Error('failed install')
  }), /failed install/)
  assert.equal(read(manifest), before)
  assert.equal(read(lock), 'previous')
  assert.equal(read(entry), 'new user edits')
  assert(!existsSync(target))
})

test('reject an incomplete SDK and preserve an existing, different archive', t => {
  const { dir, manifest, sdk, target } = project(t)
  const before = read(manifest)
  assert.throws(() => applySDK(dir, sdk, {}, (...args) => {
    install(...args)
    writeJSON(join(dir, 'node_modules/@zoooo/react/package.json'), { version: 'test' })
  }), /unified SDK/)
  assert(!existsSync(join(dir, 'package-lock.json')))
  assert(!existsSync(target))
  writeFileSync(target, 'unrelated')
  assert.throws(() => applySDK(dir, sdk, {}, install), /tarball differs/)
  assert.equal(read(manifest), before)
  assert.equal(read(target), 'unrelated')
})

test('reject incompatible peers, conflicting lockfiles, and unmanaged dependencies', t => {
  const { dir, manifest } = project(t)
  const pkg = readJSON(manifest)
  writeJSON(manifest, { dependencies: { ...pkg.dependencies, react: '18.3.0' } })
  assert.throws(() => inspect(dir), /19\.2/)
  writeJSON(manifest, { dependencies: { ...pkg.dependencies, '@zoooo/react': '1.2.3' } })
  assert.throws(() => inspect(dir), /unmanaged/)
  writeJSON(manifest, pkg)
  for (const name of ['pnpm-lock.yaml', 'package-lock.json']) writeFileSync(join(dir, name), '')
  assert.throws(() => inspect(dir), /single matching lockfile/)
})

test('never inject through a symlink or an entry outside the project', t => {
  const { dir, entry, sdk } = project(t)
  symlinkSync(entry, join(dir, 'src/linked.tsx'))
  assert.throws(() => inspect(dir, { entry: 'src/linked.tsx' }), /symlink/)
  assert.throws(() => inspect(dir, { entry: '../other.tsx' }), /project-relative/)
  symlinkSync(join(dir, 'src'), join(dir, 'vendor'), 'dir')
  assert.throws(() => applySDK(dir, sdk, {}, install), /symlink/)
})

test('--new refuses an existing destination before building the SDK', t => {
  const { dir, manifest } = project(t)
  const before = read(manifest)
  const cli = fileURLToPath(new URL('../tools/web/install.mjs', import.meta.url))
  const run = spawnSync(process.execPath, [cli, dir, '--new'], { encoding: 'utf8' })
  assert.equal(run.status, 1)
  assert.match(run.stderr, /Choose a new directory/)
  assert.equal(read(manifest), before)
  assert(!existsSync(join(dir, 'node_modules')))
})

test('updates only a managed project with an intact previous archive', t => {
  const { dir, entry, manifest, sdk, target } = project(t)
  assert.throws(() => applySDK(dir, sdk, { update: true }, install), /Run install first/)
  applySDK(dir, sdk, {}, install)
  const app = read(entry)
  const sha256 = createHash('sha256').update('next').digest('hex')
  const archive = join(dir, 'zoooo-react-next-' + sha256.slice(0, 16) + '.tgz')
  writeFileSync(archive, 'next')
  applySDK(dir, { ...sdk, archive, sha256 }, { update: true }, install)
  assert.equal(read(manifest).includes(basename(archive)), true)
  assert.equal(read(entry), app)
  assert.equal(read(target), 'test fixture')
  writeFileSync(join(dir, 'vendor/zoooo-ui', basename(archive)), 'local changes')
  assert.throws(() => applySDK(dir, sdk, { update: true }, install), /has changed/)
  assert.equal(read(entry), app)
})
