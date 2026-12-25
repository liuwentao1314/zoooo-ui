import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer, preview } from 'vite'
import ts from 'typescript'
import path from 'node:path'
import { readFileSync } from 'node:fs'

const server = process.env.SITE_URL ? null : await preview({ preview: { port: 0, host: '127.0.0.1' } })
const url = process.env.SITE_URL || server.resolvedUrls.local[0]
const browser = await chromium.launch({ channel: 'chrome', headless: true, chromiumSandbox: true })
const problems = new Set()
const files = new Map()
const page = await browser.newPage({
  viewport: { width: 1366, height: 900 },
  permissions: ['clipboard-read', 'clipboard-write']
})
page.setDefaultTimeout(6500)
page.on('pageerror', (e) => problems.add(locationId + ' ' + e.message))
page.on('console', (m) => {
  if (m.type() === 'error') problems.add(locationId + ' ' + m.text().slice(0, 180))
})
page.on('response', (r) => {
  if (r.status() >= 400) problems.add('HTTP ' + r.status() + ' ' + r.url())
})
let locationId = 'components'
const go = async (id) => {
  locationId = id
  await page.evaluate((hash) => {
    location.hash = hash
  }, id)
  await page.waitForSelector('[data-entry="' + id + '"] .stage .fit-inner > *', { state: 'attached' })
}
const copy = async () => {
  const control = page.locator('.examples .copy')
  await control.click()
  await page.getByText('已复制', { exact: true }).first().waitFor()
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    await page.locator('.examples code').textContent()
  )
}
// Exercise all platforms at non-default values, including text that needs escaping.
async function checkPlatforms() {
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    appType: 'custom'
  })
  let ue = 0
  try {
    const { samples } = await vite.ssrLoadModule('/src/examples.ts')
    const { entries, ranges } = await vite.ssrLoadModule('/src/catalog.ts')
    for (const item of entries) {
      const config = {
        id: item.id,
        theme: 'dark',
        art: './art/',
        en: true,
        flag: false,
        value: ranges[item.range]?.[1] ?? 1,
        pick: item.pick ? item.pick.split(',').length - 1 : 0,
        text: 'Z "UI"\n$test'
      }
      for (let i = 0; i < 4; i++) {
        const { text, lang } = samples(item, config, i)
        assert(text.length > 32, item.id)
        if (i === 0 || lang === 'typescript') {
          const file = path.resolve('src', 'platform-' + item.id + i + (i === 0 ? '.tsx' : '.ts'))
          files.set(file, text)
          if (i === 1) ue++
        }
        if (i === 2) {
          const result = ts.transpileModule(text, {
            fileName: 'demo.tsx',
            compilerOptions: { jsx: ts.JsxEmit.ReactJSX },
            reportDiagnostics: true
          })
          assert.equal(result.diagnostics.length, 0, item.id)
        }
      }
    }
    assert.equal(ue, 7)
    console.log(
      'Generated four platforms for',
      entries.length,
      'variants, including',
      ue,
      'UE TS examples'
    )
  } finally {
    await vite.close()
  }
}

function typecheck() {
  const config = ts.parseJsonConfigFileContent(
    JSON.parse(readFileSync('tsconfig.json', 'utf8')),
    ts.sys,
    process.cwd()
  )
  config.options.paths = { '@zoooo/ue': [path.resolve('../../packages/unreal-ts/SDK/index.ts')] }
  const host = ts.createCompilerHost(config.options)
  const load = host.getSourceFile.bind(host)
  host.getSourceFile = (file, ...args) =>
    files.has(file)
      ? ts.createSourceFile(file, files.get(file), ts.ScriptTarget.ESNext, true)
      : load(file, ...args)
  const program = ts.createProgram([...files.keys()], config.options, host)
  const diagnostics = ts.getPreEmitDiagnostics(program)
  assert.equal(diagnostics.length, 0, ts.formatDiagnostics(diagnostics, host))
}
try {
  await page.goto(url + '#components')
  await page.waitForSelector('.tile')
  const ids = await page.locator('.tile').evaluateAll((all) => all.map((a) => a.hash.slice(1)))
  assert.equal(ids.length, 90)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ids) {
    await go(id)
    const code = await page.locator('.examples code').textContent()
    files.set(path.resolve('src', 'demo-' + id + '.tsx'), code)
    assert(code.includes('export default function Demo()'), id)
    await page.evaluate(() => {
      const buttons = [
        ...document.querySelectorAll('.form .switcher button:nth-child(2),.form [role=switch]')
      ]
      buttons.forEach((b) => b.click())
    })
    await page.waitForSelector('.stage[data-theme="dark"]')
    const visible = await page.locator('.fit-inner').evaluate((e) => {
      const r = e.getBoundingClientRect()
      return r.width > 2 && r.height > 2
    })
    if (!visible) problems.add('Empty frame ' + id)
    assert.equal(await page.evaluate(() => document.body.scrollWidth <= innerWidth), true, id)
  }
  console.log('Rendered and changed settings in', ids.length, 'entries')
  await checkPlatforms()
  typecheck()
  console.log('Type-checked React and UE TypeScript examples')
  for (const id of [
    'confirmation',
    'user-card-edit',
    'process-login-email-focus',
    'process-login-code-typing'
  ]) {
    await go(id)
    const input = page.locator('.controls input:not([type=range])')
    await input.fill('')
    await input.pressSequentially('Zoooo UI', { delay: 26 })
    assert.equal(await input.inputValue(), 'Zoooo UI', id)
  }
  await go('party-room-badges')
  await page.locator('.form select').selectOption('2')
  await page.locator('.form input').fill('Team «Z»')
  assert.equal(await page.locator('.zx-party-badge').textContent(), 'Team «Z»')
  for (const tab of await page.locator('.platforms button').all()) {
    await tab.click()
    assert((await page.locator('.examples code').textContent()).includes('Team «Z»'))
    await copy()
  }
  await page.locator('.platforms button').first().click()
  await page.locator('.controls .minor').click()
  assert.equal(await page.locator('.zx-party-badge').count(), 6)
  await page.getByLabel('全屏预览').click()
  await page.keyboard.press('Escape')
  await page.getByLabel('全屏预览').waitFor()
  await page.keyboard.press('Control+k')
  await page.locator('.finder input').fill('LiquidGlassSwitch')
  await page.keyboard.press('Enter')
  await page.locator('[data-entry=liquid-glass-switch]').waitFor()
  const toggle = page.locator('.stage [role=switch]').first()
  await toggle.click()
  assert.equal(await toggle.getAttribute('aria-checked'), 'false')
  await page.setViewportSize({ width: 390, height: 844 })
  for (const hash of [
    'home',
    'components',
    'design',
    'start',
    'confirmation-three',
    'party-room-badges',
    'process-login-email',
    'album-details'
  ]) {
    await page.goto(url + '#' + hash)
    await page.waitForTimeout(180)
    assert.equal(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth),
      true,
      'Mobile ' + hash
    )
  }
  assert.deepEqual([...problems], [])
  console.log('Copy, search, switch, fullscreen and mobile checks passed')
} finally {
  if (problems.size) console.log(locationId, [...problems])
  await browser.close()
  await server?.httpServer.close()
}
