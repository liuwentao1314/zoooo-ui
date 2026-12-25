import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { digest as sha, readJSON as load, writeJSON as save } from './sdk.mjs'

export const root = fileURLToPath(new URL('../../', import.meta.url))
const local = join(root, '.local/web')
const pkg = join(root, 'packages/react')
const app = join(root, 'examples/react')
const npm = (cwd, ...args) => execFileSync('npm', [...args, '--ignore-scripts', '--no-audit',
  '--no-fund', '--prefer-offline', '--registry=https://registry.npmjs.org'], { cwd, encoding: 'utf8' })

export function prepare() {
  mkdirSync(local, { recursive: true })
  assert.equal(realpathSync(local), local)
  const run = mkdtempSync(join(local, 'run-'))
  console.log('Web', run)
  const host = join(run, 'host')
  const stage = join(host, 'build')
  const builder = join(run, 'candidate')
  mkdirSync(stage, { recursive: true })
  for (const file of ['package.json','package-lock.json','tsconfig.json']) copyFileSync(join(app,file),join(host,file))
  npm(host, 'ci')
  const tsc = (...args) => execFileSync(process.execPath, [join(host, 'node_modules/typescript/bin/tsc'), ...args],
    { cwd: host, stdio: 'inherit' })
  const files = readdirSync(pkg).filter(name => /^[a-z-]+\.tsx?$/.test(name))
  for (const file of files) copyFileSync(join(pkg,file),join(stage,file))
  copyFileSync(join(root,'generated/protocol.ts'),join(stage,'protocol.ts'))
  copyFileSync(join(root,'packages/core-ts/actions.ts'),join(stage,'actions.ts'))
  tsc('--module','NodeNext','--target','ES2022','--jsx','react-jsx','--strict','--declaration',
    '--outDir',join(stage,'dist'), ...files.map(file => join(stage,file)))
  const tokens = readFileSync(join(root,'generated/tokens.css'),'utf8').split('\n')
  for (const file of readdirSync(pkg).filter(n => n.endsWith('.css'))) {
    const group = { 'button.css': 'action-button', 'glass.css':'glass', 'dialog.css':'confirmation' }[file]
    const vars = group ? ':root {\n' + tokens.filter(l => l.includes('--zui-' + group + '-')).join('\n') + '\n}\n' : ''
    writeFileSync(join(stage,'dist',file), vars + readFileSync(join(pkg,file),'utf8'))
  }
  copyFileSync(join(pkg,'package.json'),join(stage,'package.json'))
  renameSync(stage,builder)
  const [pack] = JSON.parse(npm(builder,'pack','--offline','--json','--pack-destination',run))
  const archive = join(run,pack.filename)
  npm(host, 'install','--offline','--no-save',archive)
  const installed = join(host,'node_modules/@zoooo/react')
  assert.equal(realpathSync(installed), installed)
  const meta = load(join(installed,'package.json'))
  for (const target of Object.values(meta.exports)) assert(sha(join(installed,target)))
  for (const {path} of pack.files) {
    assert(path === 'package.json' || /^dist\/[a-z-]+\.(js|d\.ts|css)$/.test(path))
    assert.equal(sha(join(installed,path)), sha(join(builder,path)))
  }
  const receipt = { sdkVersion: meta.version, sha256: sha(archive), archive: pack.filename,
    react: load(join(host,'node_modules/react/package.json')).version, files: pack.files.map(f=>f.path) }
  save(join(run,'candidate.json'),receipt)
  return { run, host, receipt, tsc }
}

export function extension({host,run,tsc}) {
  const ext=join(root,'packages/react-extensions')
  const build=join(host,'extension')
  mkdirSync(build)
  for (const f of ['index.tsx','three.tsx','lens.tsx','tabs.tsx','switch.tsx','members.tsx','toast.tsx','login.tsx','controls.tsx','party.tsx','media.tsx','button.tsx','profile.tsx','photos.tsx','opening.ts','package.json']) copyFileSync(join(ext,f),join(build,f))
  mkdirSync(join(build,'photo'))
  for(const file of ['frame-wheel.d.ts','print.d.ts'])
    copyFileSync(join(ext,'photo',file),join(build,'photo',file))
  mkdirSync(join(build,'optics'))
  for(const file of ['switch-engine.d.ts','tabs-engine.d.ts','glass-lens.d.ts'])
    copyFileSync(join(ext,'optics',file),join(build,'optics',file))
  tsc('--module','NodeNext','--target','ES2022','--jsx','react-jsx','--strict','--declaration',
      '--outDir',join(build,'dist'),join(build,'index.tsx'),join(build,'three.tsx'),join(build,'photos.tsx'))
  writeFileSync(join(build,'dist/styles.css'),['styles.css','login.css','controls.css','media.css','profile.css','photos.css'].map(file=>readFileSync(join(ext,file),'utf8')).join('\n'))
  mkdirSync(join(build,'dist/photo'))
  for(const file of ['frame-wheel.js','heirloom.js','frame-mesh.js','gift-frames.js','print.js'])
    copyFileSync(join(ext,'photo',file),join(build,'dist/photo',file))
  mkdirSync(join(build,'dist/optics'))
  for(const file of ['switch-engine.js','tabs-engine.js','glass-lens.js','LICENSE','THREE-LICENSE'])
    copyFileSync(join(ext,'optics',file),join(build,'dist/optics',file))
  const output=join(run,'extension')
  renameSync(build,output)
  const [pkg]=JSON.parse(npm(output,'pack','--offline','--json','--pack-destination',run))
  npm(host,'install','--offline','--no-save',join(run,load(join(run,'candidate.json')).archive),join(run,pkg.filename))
  const installed=join(host,'node_modules/@zoooo/react-extensions')
  assert.equal(realpathSync(installed),installed)
  for(const {path} of pkg.files) assert.equal(sha(join(installed,path)),sha(join(output,path)))
  save(join(run,'extension.json'),{version:pkg.version,sha256:sha(join(run,pkg.filename)),archive:pkg.filename})
}
