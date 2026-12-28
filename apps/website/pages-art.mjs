// The website art lives on gh-pages, outside the SDK. Only restore the reviewed
// set. A local development cache may also contain model files and private data.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { appendFileSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const site = import.meta.dirname
const root = resolve(site, '../..')
const local = resolve(process.env.ZUI_PAGES_ART || join(root, '.local/website-pages-art'))
const git = (...args) => execFileSync('git', args, { cwd: root, maxBuffer: 12 * 1024 * 1024 })
const files = new Map()
if (existsSync(local)) {
  for (const name of ['preview.json', ...readdirSync(join(local, 'demo'), { recursive: true }).map(n => 'demo/' + n)]) {
    const path = join(local, name)
    const stat = lstatSync(path)
    if (stat.isDirectory()) continue
    assert(stat.isFile(), name)
    files.set(name, readFileSync(path))
  }
} else {
  // Read local Git objects only. Fetch the Pages branch before running this build.
  const ref = git('rev-parse', '--verify', 'origin/gh-pages^{commit}').toString().trim()
  const paths = git('ls-tree', '-r', '--name-only', ref, '--', 'art/demo', 'art/preview.json')
  for (const path of paths.toString().trim().split('\n')) {
    files.set(path.slice(4), git('cat-file', 'blob', ref + ':' + path))
  }
}

const digest = createHash('sha256')
for (const name of [...files.keys()].sort()) {
  const bytes = files.get(name)
  assert(/^(preview\.json|demo\/[\w./-]+\.(css|html|js|json|webmanifest|jpg|png|svg|webp|ttf|otf|wav|txt))$/.test(name), name)
  assert(!name.includes('..') && !name.includes('home-cast') && !name.includes('home-sofa/coral'), name)
  assert(!bytes.subarray(0, 64).toString().startsWith('version https://git-lfs.github.com'), name)
  assert(bytes.subarray(0, 4).toString() !== 'glTF', name)
  if (/\.(css|html|js|json|svg)$/.test(name)) {
    assert(!/\.(?:glb|gltf|fbx|usdz)\b|\/fixtures\/|home-cast\/|home-sofa\/coral\/|data:model\//i.test(bytes.toString()), name)
  }
  digest.update(name).update('\0').update(createHash('sha256').update(bytes).digest())
}
const checksum = digest.digest('hex')
assert.equal(checksum, '74a4a689d1f768930f7a68ed30bf74992fe4ba4e3df801919fdaa1b7763cbebb', 'The website art has changed. Review the new files before updating the checksum.')
const out = join(site, 'dist')
for (const [name, bytes] of files) {
  const target = join(out, 'art', name)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, bytes)
}
appendFileSync(join(out, 'licenses.txt'), '\n\n' + files.get('demo/notices.txt').toString())
console.log('Verified and staged', files.size, 'website files including the static room image')
