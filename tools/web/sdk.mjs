import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const digest = path => createHash('sha256').update(readFileSync(path)).digest('hex')
export const readJSON = path => JSON.parse(readFileSync(path, 'utf8'))
export const writeJSON = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2) + '\n')
const source = fileURLToPath(new URL('../../packages/react/sdk/', import.meta.url))

// Use the two verified build outputs. Keep the original candidate receipts and packages intact.
export function packSDK({ run, host, tsc }, release) {
  const core = readJSON(join(run, 'candidate/package.json'))
  const extension = readJSON(join(run, 'extension/package.json'))
  assert.equal(core.version, extension.peerDependencies[core.name], 'Incompatible extension package')
  const { three } = readJSON(join(host, 'package.json')).dependencies
  assert.equal(extension.peerDependencies.three, three.split('.').slice(0, 2).join('.') + '.x')
  const stage = join(host, 'unified')
  const dist = join(stage, 'dist')
  const output = join(run, 'sdk')
  mkdirSync(output)
  cpSync(join(run, 'candidate/dist'), dist, { recursive: true })
  cpSync(join(run, 'extension/dist'), join(dist, 'extensions'), { recursive: true })
  // The compiler resolves the source declarations against the same files that will ship.
  cpSync(join(source, 'public.ts'), join(dist, 'public.ts'))
  cpSync(join(source, 'styles.css'), join(dist, 'styles.css'))
  writeFileSync(join(dist, 'styles.css.d.ts'), 'export {}\n')
  const meta = {
    ...core, types: './dist/public.d.ts', dependencies: { three },
    exports: {
      ...core.exports,
      '.': { types: './dist/public.d.ts', default: './dist/public.js' },
      './styles.css': { types: './dist/styles.css.d.ts', default: './dist/styles.css' },
      './photos': './dist/extensions/photos.js', './three': './dist/extensions/three.js'
    }
  }
  if (release) {
    meta.license = release.license
    meta.version = release.version
    cpSync(join(release.docs, 'LICENSE'), join(stage, 'LICENSE'))
    cpSync(join(release.docs, 'THIRD_PARTY_NOTICES.md'), join(dist, 'THIRD_PARTY_NOTICES.md'))
  }
  writeJSON(join(stage, 'package.json'), meta)
  tsc('--module', 'NodeNext', '--target', 'ES2022', '--strict', '--declaration',
      '--noEmitOnError', join(dist, 'public.ts'))
  unlinkSync(join(dist, 'public.ts'))
  const [pack] = JSON.parse(execFileSync('npm', ['pack', '--ignore-scripts', '--offline', '--json',
    '--pack-destination', output], { cwd: stage, encoding: 'utf8' }))
  const file = join(output, pack.filename)
  const sha256 = digest(file)
  // A content-specific file dependency invalidates package manager caches even for the same test version.
  const archive = pack.filename.replace(/\.tgz$/, '-' + sha256.slice(0, 16) + '.tgz')
  renameSync(file, join(output, archive))
  writeJSON(join(output, 'receipt.json'), { name: meta.name, version: meta.version, archive, sha256 })
  return { archive: join(output, archive), sha256, meta }
}
