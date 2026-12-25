#!/usr/bin/env node
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, lstatSync, readdirSync, realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { digest, readJSON } from '../web/sdk.mjs'

const root = fileURLToPath(new URL('../../', import.meta.url))
const release = readJSON(join(root, 'tools/cli/release.json'))
const help = [
  'Zoooo UI ' + release.version,
  '  zoooo-ui init                            Detect and install in the current project',
  '  zoooo-ui install [react|unreal] [path]   Install into a project',
  '  zoooo-ui update [react|unreal] [path]    Use the SDKs shipped with this CLI version',
  '  zoooo-ui install react ../MySite --new',
  '  zoooo-ui install unreal ../MyGame --new',
  '  React:  --entry src/bootstrap.tsx | --no-style',
  '  Unreal: --engine <UE_5.8 root> | UE_ROOT, --no-build (skip final editor build)',
  '  General: --help, --version. Paths default to the current directory.',
  '  Run the newer CLI package to upgrade. Close your target UE project before installation.'
].join('\n')

function projects(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter(file => file.isFile() && file.name.endsWith('.uproject'))
    .map(file => join(dir, file.name))
}

export function plan(argv, cwd = process.cwd()) {
  const { values, positionals } = parseArgs({ args: argv, allowPositionals: true, options: {
    new: { type: 'boolean' }, 'no-build': { type: 'boolean' }, 'no-style': { type: 'boolean' },
    entry: { type: 'string' }, engine: { type: 'string' }, help: { type: 'boolean', short: 'h' },
    version: { type: 'boolean', short: 'v' }
  } })
  if (values.version) return { info: release.version }
  if (values.help || !positionals.length) return { info: help }
  const action = positionals.shift()
  assert(['init', 'install', 'update'].includes(action), 'Use init, install or update. See --help.')
  const platform = { react: 'react', web: 'react', ue: 'unreal', unreal: 'unreal' }
  let target = Object.hasOwn(platform, positionals[0]) ? platform[positionals.shift()] : undefined
  assert(positionals.length <= 1, 'Specify only one project path')
  const path = resolve(cwd, positionals[0] ?? '.')
  const update = action === 'update'
  assert(!(update && values.new), 'Cannot combine update and --new')
  const descriptor = path.endsWith('.uproject')
  if (descriptor) {
    assert(target !== 'react', 'A .uproject is an Unreal project')
    target = 'unreal'
  }
  let project = path
  if (values.new) {
    assert(target, 'Choose react or unreal for a new project')
    if (target === 'unreal' && !descriptor) project = join(path, basename(path) + '.uproject')
  } else if (!descriptor) {
    assert(lstatSync(path).isDirectory(), 'Specify an existing project directory or a .uproject')
    const games = projects(path)
    if (!target) {
      const manifest = join(path, 'package.json')
      const pkg = existsSync(manifest) && readJSON(manifest)
      const react = pkg && (pkg.dependencies?.react || pkg.devDependencies?.react)
      assert(!games.length || !react, 'Both React and Unreal detected. Specify react or unreal.')
      assert(games.length || react, 'No React or Unreal project detected. See --help.')
      target = games.length ? 'unreal' : 'react'
    }
    if (target === 'unreal') {
      assert(games.length === 1, 'Specify a single .uproject file')
      project = games[0]
    }
  }
  if (target === 'react') {
    assert(!values.engine && !values['no-build'], 'Engine options require Unreal')
    assert(!(values.entry && values['no-style']) && !(values.new && (values.entry || values['no-style'])),
      'Choose --entry or --no-style only for existing React apps')
  } else {
    assert(!values.entry && !values['no-style'], 'Style options require React')
  }
  return { target, project, options: { ...values, update } }
}

function distribution(target) {
  const file = join(root, 'payload.json')
  if (!existsSync(file)) {
    assert(existsSync(join(root, 'tools/cli/pack.mjs')), 'Missing SDK manifest. Reinstall the CLI.')
    return null
  }
  const manifest = readJSON(file)
  assert.equal(manifest.version, release.version, 'CLI version mismatch')
  assert(manifest.targets.includes(target), 'Use the full Zoooo UI CLI to install ' + target)
  for (const [name, hash] of Object.entries(manifest.files)) {
    assert.equal(digest(join(root, name)), hash, 'Package file changed: ' + name)
  }
  return manifest
}

async function main() {
  const { info, project, target, options } = plan(process.argv.slice(2))
  if (info) return console.log(info)
  const dist = distribution(target)
  console.log('Zoooo UI', release.version, target, options.update ? 'update' : 'install', project)
  if (target === 'react') {
    const { installReact } = await import('../web/install.mjs')
    return installReact(project, options, dist && { archive: join(root, dist.react.file),
      sha256: dist.files[dist.react.file], meta: { version: dist.react.version } })
  }
  const args = ['-B', join(root, 'tools/unreal/install.py'), project]
  if (options.engine) args.push('--engine', options.engine)
  if (options.new) args.push('--new')
  if (options.update) args.push('--update')
  if (options['no-build']) args.push('--no-build')
  const env = { ...process.env, ZOOOO_UI_TSC: createRequire(import.meta.url).resolve('typescript/bin/tsc') }
  if (dist && !env.ZOOOO_UI_HOME) env.ZOOOO_UI_HOME = join(homedir(), '.cache/zoooo-ui')
  const result = spawnSync('python3', args, { stdio: 'inherit', env })
  if (result.error) throw result.error
  if (result.status !== 0) process.exitCode = result.status || 1
}

// npm exposes the executable through a symlink in node_modules/.bin.
if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
  try { await main() } catch (error) {
    console.error('Zoooo UI:', error.message)
    process.exitCode = 1
  }
}
