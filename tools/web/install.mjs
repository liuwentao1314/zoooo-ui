/** Build a portable @zoooo/react tarball and install it in a standalone consumer. */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { constants, copyFileSync, cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync,
  renameSync, rmSync, unlinkSync, writeFileSync } from 'node:fs'
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import ts from 'typescript'
import { digest, packSDK, readJSON, writeJSON } from './sdk.mjs'

const root = fileURLToPath(new URL('../../', import.meta.url))
const template = join(root, 'examples/react-vite')
const css = '@zoooo/react/styles.css'
const locks = ['package-lock.json', 'pnpm-lock.yaml']
const usage = 'pnpm web:install <project-directory> [--new] [--entry src/main.tsx | --no-style]'

function safePath(dir, name) {
  dir = resolve(dir)
  const path = resolve(dir, name)
  const rel = relative(dir, path)
  assert(rel && !isAbsolute(rel) && !/^\.\.(\/|\\|$)/.test(rel), 'Expected a project-relative path: ' + name)
  for (let item = path; item !== dir; item = dirname(item)) {
    assert(!lstatSync(item, { throwIfNoEntry: false })?.isSymbolicLink(), 'Refusing symlink: ' + item)
  }
  return path
}

export function addStyle(text, entry = 'main.tsx') {
  // Inspect syntax, then splice only one line. Comments and examples inside strings are not imports.
  const source = ts.createSourceFile(entry, text, ts.ScriptTarget.Latest)
  if (source.statements.some(node => ts.isImportDeclaration(node) && !node.importClause?.isTypeOnly &&
      node.moduleSpecifier.text === css)) return text
  const first = source.statements.find(node => !ts.isExpressionStatement(node) || !ts.isStringLiteral(node.expression))
  const at = first?.getStart(source) ?? text.length
  const prefix = text.slice(0, at)
  const newline = text.includes('\r\n') ? '\r\n' : '\n'
  const separator = prefix && prefix !== '\uFEFF' && !prefix.endsWith('\n') ? newline : ''
  return prefix + separator + "import '" + css + "'" + newline + text.slice(at)
}

export function inspect(dir, options = {}) {
  const manifest = readJSON(safePath(dir, 'package.json'))
  const deps = { ...manifest.devDependencies, ...manifest.dependencies }
  const prior = deps['@zoooo/react']
  assert(!options.update || prior, 'No managed @zoooo/react installation. Run install first.')
  assert(!prior || /^file:(?:\.\/)?vendor\/zoooo-ui\/zoooo-react-[\w.-]+-[a-f0-9]{16}\.tgz$/.test(prior),
    'An unmanaged @zoooo/react dependency is present. Keep it or migrate it explicitly.')
  if (options.update) {
    const old = safePath(dir, prior.slice(5))
    assert(existsSync(old) && old.endsWith('-' + digest(old).slice(0, 16) + '.tgz'),
      'Installed SDK archive is missing or has changed. Restore the vendor file before updating.')
  }
  for (const name of ['react', 'react-dom']) {
    const installed = join(dir, 'node_modules', name, 'package.json')
    const version = existsSync(installed) ? readJSON(installed).version : deps[name]
    assert(deps[name] && /^[~^]?19\.2(?:\.|$)/.test(version),
      'Expected ' + name + ' 19.2.x. Install matching React peers first.')
  }
  const present = locks.filter(file => existsSync(safePath(dir, file)))
  const manager = manifest.packageManager?.split('@')[0] || (present[0] === locks[1] ? 'pnpm' : 'npm')
  assert(['npm', 'pnpm'].includes(manager) && present.length <= 1 &&
    (!present.length || present[0] === locks[Number(manager === 'pnpm')]) &&
    !['yarn.lock', 'bun.lock', 'bun.lockb', 'npm-shrinkwrap.json', 'pnpm-workspace.yaml'].some(file => existsSync(join(dir, file))) &&
    !manifest.workspaces, 'Use a standalone npm or pnpm project with a single matching lockfile')
  const entry = options['no-style'] ? null : options.entry ||
    ['src/main.tsx', 'src/main.jsx', 'src/index.tsx', 'src/index.jsx'].find(name => existsSync(join(dir, name)))
  if (entry) {
    assert(/\.[jt]sx?$/.test(entry) && lstatSync(safePath(dir, entry)).isFile(), 'Expected a JS/TS entry')
  }
  return { manager, entry }
}

function installTar(dir, manager, spec, fresh) {
  const common = ['--ignore-scripts', '--prefer-offline']
  if (manager === 'pnpm') {
    execFileSync('pnpm', ['add', spec, ...common], { cwd: dir, stdio: 'inherit' })
  } else {
    if (fresh) common.push('--registry=https://registry.npmjs.org/')
    execFileSync('npm', ['install', spec, '--no-audit', '--no-fund', ...common], { cwd: dir, stdio: 'inherit' })
  }
}

export function applySDK(dir, sdk, options = {}, install = installTar) {
  const { manager, entry } = inspect(dir, options)
  const spec = 'vendor/zoooo-ui/' + basename(sdk.archive)
  const target = safePath(dir, spec)
  const present = existsSync(target)
  if (present) assert.equal(digest(target), sdk.sha256, 'Existing tarball differs')
  const files = ['package.json', ...locks].map(file => safePath(dir, file))
  const snapshot = new Map(files.map(path => [path, existsSync(path) ? readFileSync(path) : null]))
  mkdirSync(dirname(target), { recursive: true })
  if (!present) copyFileSync(sdk.archive, target, constants.COPYFILE_EXCL)
  try {
    assert.equal(digest(target), sdk.sha256, 'SDK archive changed')
    install(dir, manager, './' + spec, !!options.new)
    const installed = readJSON(join(dir, 'node_modules/@zoooo/react/package.json'))
    assert.equal(installed.version, sdk.meta.version)
    assert(installed.exports?.['./styles.css'], 'Expected a unified SDK')
    const manifest = readJSON(files[0])
    const ref = manifest.dependencies?.['@zoooo/react'] ?? manifest.devDependencies?.['@zoooo/react']
    assert.equal(ref?.replace(/^file:\.\//, 'file:'), 'file:' + spec, 'Expected a portable file dependency')
    if (entry) {
      const path = safePath(dir, entry)
      const original = readFileSync(path)
      const text = original.toString('utf8')
      const updated = addStyle(text, entry)
      if (updated !== text) {
        snapshot.set(path, original)
        writeFileSync(path, updated)
      }
    }
    return { manager, entry }
  } catch (error) {
    for (const [path, old] of snapshot) {
      if (old === null) {
        if (existsSync(path)) unlinkSync(path)
      } else if (!existsSync(path) || !old.equals(readFileSync(path))) writeFileSync(path, old)
    }
    if (!present) unlinkSync(target)
    throw error
  }
}

function create(dir, sdk, options) {
  const stage = mkdtempSync(join(dirname(dir), '.zoooo-vite-'))
  try {
    for (const file of ['src', 'index.html', 'package.json', 'tsconfig.json'])
      cpSync(join(template, file), join(stage, file), { recursive: true })
    copyFileSync(join(template, existsSync(join(template, '.gitignore')) ? '.gitignore' : 'gitignore'),
      join(stage, '.gitignore'))
    const file = join(stage, 'package.json')
    const name = basename(dir).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')
    writeJSON(file, { ...readJSON(file), name: name || 'zoooo-web-sandbox' })
    const result = applySDK(stage, sdk, options)
    execFileSync('npm', ['run', 'build'], { cwd: stage, stdio: 'inherit' })
    assert(!existsSync(dir), 'Target was created during setup')
    renameSync(stage, dir)
    return result
  } finally {
    if (existsSync(stage)) rmSync(stage, { recursive: true })
  }
}

export async function installReact(dir, values, bundled) {
  assert(dir !== resolve(root), 'Target must be a different project')
  if (values.new) {
    assert(!lstatSync(dir, { throwIfNoEntry: false }), 'Choose a new directory for --new')
    mkdirSync(dirname(dir), { recursive: true })
  } else inspect(dir, values)

  let sdk = bundled
  if (!sdk) {
    const { prepare, extension } = await import('./build.mjs')
    const setup = prepare()
    extension(setup)
    sdk = packSDK(setup)
  }
  const { entry, manager } = values.new ? create(dir, sdk, values) : applySDK(dir, sdk, values)
  console.log(values.update ? 'Updated @zoooo/react' : 'Installed @zoooo/react',
    sdk.meta.version, sdk.sha256.slice(0, 16), 'in', dir)
  console.log(entry ? 'Styles in ' + entry : "Add this to the entry module: import '@zoooo/react/styles.css'")
  if (values.new) console.log('Run', manager, 'run dev in', dir)
}

function main() {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    new: { type: 'boolean' }, entry: { type: 'string' }, 'no-style': { type: 'boolean' }, help: { type: 'boolean' }
  } })
  if (values.help) return console.log(usage)
  assert(positionals.length === 1 && !(values.entry && values['no-style']) &&
    !(values.new && (values.entry || values['no-style'])), usage)
  return installReact(resolve(positionals[0]), values)
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try { await main() } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
