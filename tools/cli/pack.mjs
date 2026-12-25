/** Produce three self-contained GitHub Release assets. Never publish to an npm registry. */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, realpathSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { prepare, extension, root } from '../web/build.mjs'
import { digest, packSDK, readJSON, writeJSON } from '../web/sdk.mjs'
import { react, shared, unreal } from './files.mjs'

const release = readJSON(join(root, 'tools/cli/release.json'))
const docs = existsSync(join(root, 'tools/cli/public/LICENSE')) ? join(root, 'tools/cli/public') : root
const base = join(root, '.local/cli')
mkdirSync(base, { recursive: true })
const run = mkdtempSync(join(base, 'build-'))
const output = join(run, 'release')
mkdirSync(output)
const setup = prepare()
extension(setup)
const sdk = packSDK(setup, { ...release, docs })
const compiler = realpathSync(createRequire(import.meta.url).resolve('typescript/package.json'))
assert.equal(readJSON(compiler).version, release.dependencies.typescript)
cpSync(sdk.archive, join(output, 'zoooo-react.tgz'))

function pack(targets, filename, name) {
  const dir = join(run, filename + '-stage')
  const files = {}
  function add(file, path = join(root, file)) {
    assert(lstatSync(path).isFile(), 'Expected a regular file: ' + file)
    const dest = join(dir, file)
    cpSync(path, dest)
    files[file] = digest(dest)
  }
  const manifest = { version: release.version, targets, files }
  for (const file of ['LICENSE', 'README.md', 'THIRD_PARTY_NOTICES.md']) add(file, join(docs, file))
  for (const file of [...shared, ...unreal]) add(file)
  chmodSync(join(dir, 'tools/cli/zoooo.mjs'), 0o755)
  if (targets.includes('react')) {
    for (const file of react) add(file.replace('/.gitignore', '/gitignore'), join(root, file))
    const file = 'sdk/' + sdk.archive.split(/[\\/]/).pop()
    add(file, sdk.archive)
    manifest.react = { version: sdk.meta.version, file }
  }
  writeJSON(join(dir, 'payload.json'), manifest)
  writeJSON(join(dir, 'package.json'), { ...release, name })
  // npm bundles TypeScript, including its own license, so npx needs no access to our registry.
  cpSync(join(compiler, '..'), join(dir, 'node_modules/typescript'), { recursive: true })
  const [result] = JSON.parse(execFileSync('npm', ['pack', '--offline', '--ignore-scripts', '--json',
    '--pack-destination', run], { cwd: dir, encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 }))
  const names = new Set(result.files.map(file => file.path))
  for (const file of [...Object.keys(files), 'payload.json', 'node_modules/typescript/bin/tsc',
      'node_modules/typescript/LICENSE.txt', 'node_modules/typescript/ThirdPartyNoticeText.txt']) {
    assert(names.has(file), 'npm excluded ' + file)
  }
  assert([...names].every(file => file.startsWith('node_modules/typescript/') ||
    Object.hasOwn(files, file) || ['package.json', 'payload.json'].includes(file)), 'Unexpected npm files')
  cpSync(join(run, result.filename), join(output, filename))
}

pack(['react', 'unreal'], 'zoooo-cli.tgz', release.name)
pack(['unreal'], 'zoooo-ue.tgz', '@zoooo/ue-installer')
const archives = ['zoooo-cli.tgz', 'zoooo-react.tgz', 'zoooo-ue.tgz']
const hashes = archives.map(name => digest(join(output, name)) + '  ' + name + '\n').join('')
writeFileSync(join(output, 'SHA256SUMS'), hashes)
console.log(hashes + 'Release files: ' + output)
