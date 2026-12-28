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
const withPoster = process.env.ZUI_REQUIRE_POSTER === '1' || new URL(url).hostname.endsWith('.github.io')
page.setDefaultTimeout(withPoster ? 30000 : 6500)
if (withPoster) {
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname
    if (/\.(glb|gltf|fbx|usdz)\b|\/fixtures\/|\/home-cast\/|\/home-sofa\/coral\/|\/home-scene-/.test(path)) {
      problems.add('Unexpected scene request ' + path)
    }
  })
}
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
    const { samples, usageCode } = await vite.ssrLoadModule('/src/examples.ts')
    const { entries, directory, family, ranges, initial, usesPlayground, hasLiquid } =
      await vite.ssrLoadModule('/src/catalog.ts')
    assert.equal(entries.filter(usesPlayground).length, 54)
    for (const item of entries) {
      const config = {
        ...initial(item),
        glass: hasLiquid(item),
        theme: 'dark',
        art: './art/',
        en: true,
        flag: false,
        value: ranges[item.range]?.[1] ?? 1,
        pick: item.pick ? item.pick.split(',').length - 1 : 0,
        text: 'Z "UI"\n$test'
      }
      const usage = usageCode(item, { ...config, glass: false })
      if (usage) files.set(path.resolve('src', 'usage-' + item.id + '.tsx'), usage)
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
    assert.equal(ue, 8)
    console.log(
      'Generated four platforms for',
      entries.length,
      'variants, including',
      ue,
      'UE TS examples'
    )
    const exposed = directory.flatMap((item) => (family(item)?.members ?? [item]).map((x) => x.id))
    assert.equal(exposed.length, 85)
    for (const [demo, count] of Object.entries({
      Action: 8,
      Login: 9,
      Confirm: 7,
      Notice: 6,
      Members: 2,
      Loading: 3
    })) {
      const group = directory.filter((x) => x.demo === demo)
      assert.equal(group.length, 1, demo)
      assert.equal(family(group[0]).members.length, count, demo)
    }
    assert(!entries.some((x) => x.demo === 'Guide'))
    assert.deepEqual(exposed.sort(), entries.map((x) => x.id).sort())
    return {
      ids: entries.map((item) => item.id),
      directoryIds: directory.map((x) => x.id),
      liquidIds: entries.filter(hasLiquid).map((item) => item.id)
    }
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
  const { ids, directoryIds, liquidIds } = await checkPlatforms()
  const tiles = await page.locator('.tile').evaluateAll((all) => all.map((a) => a.hash.slice(1)))
  assert.equal(tiles.length, 32)
  assert.equal(await page.locator('nav a[href="#design"]').count(), 0)
  assert.equal(tiles.filter((id) => id.startsWith('process-login-')).length, 1)
  assert(tiles.includes('glass'))
  assert(!tiles.includes('sidebar-icon-button'))
  const filter = page.getByPlaceholder('按名称或关键词筛选')
  for (const [q, target] of [
    ['按钮', 'action-button'],
    ['编辑昵称', 'user-card-edit'],
    ['登录流程', 'process-login-entry'],
    ['验证错误', 'process-login-code-error'],
    ['#process-login-email-ready', 'process-login-email-ready'],
    ['侧边栏图标按钮', 'sidebar-icon-button'],
    ['PlaygroundButton', 'action-button'],
    ['三按钮确认', 'confirmation-three'],
    ['房间邀请', 'toast-room-invitation'],
    ['下拉刷新', 'party-lobby-refresh'],
    ['vertical-scrollbar', 'vertical-scrollbar']
  ]) {
    await filter.fill(q)
    await page.locator('.tile[href="#' + target + '"]').waitFor()
    if (q === '按钮' || q === '登录流程') assert.equal(await page.locator('.tile').count(), 1)
  }
  await filter.fill('')
  assert.deepEqual(tiles.sort(), directoryIds.sort())
  assert.equal(ids.length, 85)
  assert.equal(new Set(ids).size, ids.length)
  if (withPoster) {
    await go('home-layout')
    const room = page.locator('.stage .home-scene-host')
    const poster = room.locator('img.room-poster')
    await poster.waitFor()
    await poster.evaluate((image) => image.decode())
    assert.deepEqual(await poster.evaluate((image) => [image.naturalWidth, image.naturalHeight]), [1748, 804])
    assert.equal(await room.locator('canvas').count(), 0)
    assert.equal(await page.locator('.stage .room-alt').count(), 0)
    const teddy = room.locator('button[aria-label*=Teddy]')
    await teddy.click()
    await room.getByRole('button', { name: '更换状态' }).click()
    await room.getByRole('button', { name: '赶DDL' }).click()
    const selected = room.locator('button[aria-label="Teddy · 赶DDL"]')
    await selected.waitFor({ state: 'attached' })
    await room.getByRole('button', { name: '关闭状态选择' }).click()
    await selected.waitFor()
    await go('photo-wall-crop')
    await page.frameLocator('.photo-editor').locator('.workspace').waitFor()
    console.log('Verified room poster, interactive status picker and photo editor')
  }
  for (const id of ids) {
    await go(id)
    const views = page.locator('.code-view button')
    if (await views.count()) {
      await views.first().click()
      const usage = await page.locator('.examples code').textContent()
      assert(usage.includes(id.startsWith('process-login-') ? '<LoginDialog' : '<PlaygroundButton'), id)
      files.set(path.resolve('src', 'basic-' + id + '.tsx'), usage)
      await views.last().click()
    }
    const code = await page.locator('.examples code').textContent()
    files.set(path.resolve('src', 'demo-' + id + '.tsx'), code)
    assert(code.includes('export default function Demo()'), id)
    await page.evaluate(() => {
      const buttons = [
        ...document.querySelectorAll('.formrow .switcher button:nth-child(2),.form [role=switch]')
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
  assert.equal(liquidIds.length, 35)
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
  const finder = page.locator('.finder input')
  await finder.waitFor()
  assert.equal(await page.locator('.finder .results a').count(), directoryIds.length)
  await finder.fill('验收规范')
  assert.equal(await page.locator('.finder .results a').count(), 0)
  await finder.fill('LoginDialog')
  assert.equal(await page.locator('.finder .results a').count(), 1)
  await finder.fill('LiquidGlassSwitch')
  await page.keyboard.press('Enter')
  await page.locator('[data-entry=liquid-glass-switch]').waitFor()
  const toggle = page.locator('.stage [role=switch]').first()
  assert.equal(await toggle.getAttribute('aria-checked'), 'false')
  await toggle.click()
  assert.equal(await toggle.getAttribute('aria-checked'), 'true')
  await go('action-button')
  assert.equal(await page.locator('.stage .zui-pair button').count(), 2)
  const picker = page.getByLabel('按钮类型 · kind')
  assert.equal(await picker.locator('option').count(), 8)
  const example = page.locator('.examples code')
  assert.match(await example.textContent(), /kind="pair"/)
  await copy()
  await page.getByRole('button', { name: '完整示例', exact: true }).click()
  assert((await example.textContent()).includes('previewStyles'))
  await page.getByRole('button', { name: '基础用法', exact: true }).click()
  await page.getByLabel('按钮状态').selectOption('5')
  assert.equal(await page.locator('.stage .zui-pair').count(), 4)
  await page.getByLabel('按钮类型 · kind').selectOption('party-lobby-actions')
  await page.waitForSelector('.stage .zx-party-action')
  assert.equal(await page.locator('.stage .zx-party-action').count(), 3)
  assert.equal(await page.locator('.sidegroup a[aria-current]').getAttribute('href'), '#action-button')
  assert.equal(await page.locator('.sidegroup a').count(), directoryIds.length)
  assert.match(await example.textContent(), /kind="party"/)
  await page.locator('.form').getByText('深色', { exact: true }).click()
  await picker.selectOption('close-button')
  await page.locator('[data-entry=close-button] .stage[data-theme=dark]').waitFor()
  assert.match(await example.textContent(), /kind="close"/)
  await go('process-login-entry')
  const steps = page.getByRole('group', { name: '起始步骤' })
  await steps.getByText('邮箱', { exact: true }).click()
  const preset = page.getByLabel('初始状态')
  await preset.selectOption('process-login-email-ready')
  await page.locator('[data-entry=process-login-email-ready]').waitFor()
  await page.locator('.form [aria-label="液态玻璃"]').click()
  await steps.getByText('验证码', { exact: true }).click()
  await preset.selectOption('process-login-code-error')
  await page
    .locator('[data-entry=process-login-code-error] .stage .zx-liquid-panel[data-live=true]')
    .waitFor()
  await page.locator('.stage').getByText('验证码不正确', { exact: false }).first().waitFor()
  await page.locator('.form [aria-label="液态玻璃"]').click()
  assert((await example.textContent()).includes('invalid: true'))
  await steps.getByText('登录入口', { exact: true }).click()
  await page.locator('[data-entry=process-login-entry] .zx-process-opener').click()
  assert.equal(await preset.count(), 0)
  for (const id of liquidIds) {
    await go(id)
    const material = page.locator('.controls [aria-label="液态玻璃"]')
    if ((await material.getAttribute('aria-checked')) === 'false') await material.click()
    if (id === 'process-login-entry') await page.locator('.login-stage button').click()
    if (await page.locator('.stage .photo-editor').count()) {
      const editor = page.frameLocator('.photo-editor')
      await editor.locator('body[data-material=glass]').waitFor()
      await editor.locator('.workspace').waitFor()
      await material.click()
      await editor.locator('body[data-material=solid]').waitFor()
      continue
    }
    if (await page.locator('.stage .wall-sample').count()) {
      if (await page.locator('.stage .review-close').count())
        await page.locator('.stage .review-close').click()
      await page.locator('.stage .wall-options').click()
    }
    const lens = page.locator('.stage .zx-liquid-panel[data-live=true] > canvas').first()
    await lens.waitFor()
    assert.equal(await page.locator('.stage canvas.scene').count(), 1, id)
    assert(
      await lens.evaluate((el) => {
        const data = el.getContext('2d').getImageData(0, 0, el.width, el.height).data
        return data.some((x, i) => i % 4 === 3 && x > 0)
      }),
      id + ' lens has no pixels'
    )
    const code = await page.locator('.examples code').textContent()
    assert(
      code.includes('LiquidGlassProvider source={scene}') && code.includes('paintScene(scene.current!'),
      id
    )
    assert(!code.includes('./fixtures/'), id)
    await material.click()
    await page.waitForSelector('.stage .zx-liquid-panel', { state: 'detached' })
  }
  console.log(
    'Verified material changes in photo scenes and liquid canvas pixels in SDK previews across',
    liquidIds.length,
    'entries'
  )
  await go('glass')
  // Changing to the current hash preserves its last material selection.
  await page.locator('.controls .minor').click()
  await page.locator('.stage [data-live=true]').waitFor()
  await page.locator('.form [aria-label="背景采样"]').click()
  await page.locator('.stage .zx-liquid-panel[data-status=off]').waitFor()
  await page.locator('.form [aria-label="液态玻璃"]').click()
  assert.equal(await page.locator('.stage canvas.scene').count(), 1)
  assert.equal(await page.locator('.stage .zx-liquid-panel').count(), 0)

  await go('vertical-scrollbar')
  const bar = page.getByRole('scrollbar')
  await page.locator('.form [aria-label="液态玻璃"]').click()
  await page.locator('.album-window > .zx-liquid-panel[data-live=true]').waitFor()
  const trackBox = await bar.boundingBox()
  await page.mouse.move(trackBox.x + trackBox.width / 2, trackBox.y + 10)
  await page.mouse.down()
  await page.mouse.move(trackBox.x + trackBox.width / 2, trackBox.y + trackBox.height, { steps: 6 })
  await page.mouse.up()
  await page.locator('[role=scrollbar][aria-valuenow="100"]').waitFor()
  await page.locator('.form [aria-label="液态玻璃"]').click()
  assert.equal(await page.locator('.album-window .zx-liquid-panel').count(), 0)
  assert.equal(await bar.getAttribute('aria-valuenow'), '100')
  await bar.press('Home')
  await page.locator('[role=scrollbar][aria-valuenow="0"]').waitFor()

  const stage = page.locator('.fit-inner')
  const scene = page.locator('.form select[aria-label="场景"]')
  const click = async (name) => stage.getByRole('button', { name, exact: true }).click()
  const pickTab = async (name) => stage.getByRole('tab', { name, exact: true }).click()
  const cards = stage.locator('.zx-party-room-card')
  await page.getByRole('button', { name: '演示滚动' }).click()
  await page.locator('[role=scrollbar][aria-valuenow="100"]').waitFor()
  await scene.selectOption('album-details')
  await page.locator('[data-entry=album-details]').waitFor()
  await click('照片 2')
  await stage.locator('.zx-print-tools button').click()
  await stage.getByText('Old Town Rooftop', { exact: false }).first().waitFor()
  await page.locator('.form [aria-label="液态玻璃"]').click()
  await stage.getByText('Old Town Rooftop', { exact: false }).first().waitFor()
  await click('删除照片')
  await click('删除')
  await stage.locator('.zx-thumbnail').nth(8).waitFor({ state: 'detached' })
  assert.equal(await stage.locator('.zx-thumbnail').count(), 8)

  await go('party-lobby')
  await pickTab('我的派对')
  assert.equal(await cards.count(), 2)
  await click('历史派对')
  await pickTab('最近加入')
  assert.equal(await cards.count(), 1)
  await click('返回派对列表')
  assert.equal(await cards.count(), 2)
  await scene.selectOption('party-lobby-refresh')
  await page.getByRole('button', { name: '35 px', exact: true }).click()
  await stage.getByText('35 px · 未触发刷新').waitFor()
  await page.getByRole('button', { name: '36 px', exact: true }).click()
  await stage.locator('.party-feedback[data-state=success]').waitFor()
  await page.getByRole('button', { name: '模拟失败', exact: true }).click()
  await stage.locator('.retry-list').waitFor()
  assert.equal(await cards.count(), 4)
  await click('重试')
  await stage.locator('.party-feedback[data-state=success]').waitFor()

  await scene.selectOption('party-lobby-countdown')
  await page.getByRole('button', { name: '0:01', exact: true }).click()
  await stage.locator('.zx-party-countdown-time').filter({ hasText: '0:00' }).waitFor()
  await go('confirmation')
  await stage.getByText('确认执行此操作？').waitFor()
  await click('取消')
  await click('打开确认弹窗')
  await stage.getByText('确认执行此操作？').waitFor()
  await page.getByLabel('弹窗示例').selectOption('confirmation-three')
  await stage.getByText('继续游戏').waitFor()
  for (const id of [
    'design',
    'colors',
    'typography',
    'layout',
    'control-sizing',
    'motion',
    'acceptance'
  ]) {
    await page.goto(url + '#' + id)
    await page.waitForURL('**/#components')
    await page.waitForSelector('.tile')
    assert.equal(await page.locator('.tile').count(), directoryIds.length)
  }
  await go('feature-menu')
  await click('更多功能')
  await stage.locator('[data-item=wardrobe]').press('Shift+Enter')
  await stage.locator('[data-list=system] [data-item=wardrobe]').waitFor()
  await page.keyboard.press('Escape')
  await stage.locator('.home-shortcuts').waitFor()
  await go('user-card-visitor-more')
  await click('举报')
  await click('虚假信息')
  await click('提交')
  await click('取消')
  await stage.locator('.report-next').waitFor()
  await click('关闭')
  await click('屏蔽')
  await stage.locator('dialog[open]').waitFor()
  await click('取消')
  await stage.locator('.guest-add').waitFor()
  console.log('Verified grouped routes, album, lobby, shortcuts and visitor dialogs')

  await go('liquid-glass-switch')
  await page.getByRole('switch', { name: '折射检查背景' }).click()
  const track = page.locator('.zx-track[data-painted]')
  await track.waitFor({ timeout: 12000 })
  const rect = await track.boundingBox()
  await page.mouse.move(rect.x + 12, rect.y + 12)
  await page.mouse.down()
  await page.mouse.move(rect.x + 30, rect.y + 12, { steps: 6 })
  await page.locator('.lens-detail canvas').waitFor()
  await page.mouse.up()
  assert.equal(await toggle.getAttribute('aria-checked'), 'true')
  await page.locator('.form [aria-label="液态玻璃"]').click()
  await page.locator('.stage .zx-liquid-panel[data-live=true]').waitFor()
  assert.equal(await toggle.getAttribute('aria-checked'), 'true')
  await go('segmented-tabs')
  const tab = page.locator('.stage [role=tab]').first()
  await page.locator('.stage .zx-tab-lens[data-live=true]').waitFor()
  const box = await tab.boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.locator('.zx-tabs[data-glass-moving]').waitFor()
  await page.mouse.move(box.x + box.width * 1.45, box.y + box.height / 2, { steps: 8 })
  await page.mouse.up()
  await page.locator('.stage [role=tab]:last-child[aria-selected=true]').waitFor()
  await page.locator('.form [aria-label="液态玻璃"]').click()
  await page.locator('.stage .zx-liquid-panel[data-live=true]').waitFor()
  assert.equal(await page.locator('.stage [role=tab]').last().getAttribute('aria-selected'), 'true')
  console.log('Button kinds, drag lenses and liquid glass rendering checks passed')
  await page.setViewportSize({ width: 390, height: 844 })
  for (const hash of [
    'home',
    'components',
    'design',
    'start',
    'confirmation-three',
    'party-room-badges',
    'process-login-email',
    'process-login-code-error',
    'sidebar-icon-button',
    'album-details',
    'colors',
    'control-sizing',
    'home-layout-primary'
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
