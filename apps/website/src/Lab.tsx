import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  type Dispatch,
  type SetStateAction,
  type ReactNode
} from 'react'
import {
  Layers,
  RotateCcw,
  Maximize2,
  Minimize2,
  Play,
  Search,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  SlidersHorizontal,
  PanelLeft,
  X,
  Code2,
  Grid2X2,
  Image
} from 'lucide-react'
import {
  buttonKinds,
  hasLiquid,
  usesPlayground,
  previewColor,
  type Entry,
  type Config,
  family,
  displayTitle,
  mainEntry,
  directory,
  directoryResults,
  ranges,
  initial,
  resultTitle,
  displayName
} from './catalog'
import { Preview } from './Preview'
import { assets, tabs, copy } from './assets'
import * as demos from './demos'
import * as scenes from './scenes'
const previews = { ...demos, ...scenes }
import { samples, usageCode, platforms, enStates, zhStates } from './examples'
import { Source, CopyButton } from './Copy'

const groups = [...new Set(directory.map((x) => x.group))]
function Sidebar({ item }: { item: Entry }) {
  const [filter, set] = useState('')
  const results = directoryResults(directory, filter)
  const [mobile, show] = useState(false)
  const current = useRef<HTMLAnchorElement>(null)
  useLayoutEffect(() => {
    const row = current.current
    const pane = row?.closest('aside')
    if (row && pane) pane.scrollTop = Math.max(0, row.offsetTop - pane.clientHeight / 2)
  }, [item, mobile])
  return (
    <>
      <button className="mobile-menu" onClick={() => show(true)}>
        <PanelLeft size={16} />
        全部组件
      </button>
      {mobile && <button className="shade" onClick={() => show(false)} aria-label="收起目录" />}
      <aside className="side" data-open={mobile}>
        <div className="side-top">
          <a href="#components">
            <Layers size={17} />
            组件目录
          </a>
          <button className="icon" onClick={() => show(false)}>
            <X size={18} />
          </button>
          <label className="filter">
            <Search size={15} />
            <input placeholder="筛选组件" value={filter} onChange={(e) => set(e.target.value)} />
          </label>
        </div>
        {groups.map((group) => {
          const rows = results.filter((x) => x.group === group)
          return rows.length ? (
            <div key={group} className="sidegroup">
              <h3>{group}</h3>
              {rows.map((x) => (
                <a
                  key={x.id}
                  ref={mainEntry(x) === mainEntry(item) ? current : undefined}
                  href={'#' + x.id}
                  aria-current={mainEntry(x) === mainEntry(item) ? 'page' : undefined}
                  onClick={() => show(false)}
                >
                  {resultTitle(x)}
                </a>
              ))}
            </div>
          ) : null
        })}
        {!results.length && <p className="empty">无匹配项</p>}
      </aside>
    </>
  )
}

function Segments({
  values,
  index,
  choose
}: {
  values: string[]
  index: number
  choose: (n: number) => void
}) {
  return (
    <div className="switcher">
      {values.map((v, i) => (
        <button key={i} onClick={() => choose(i)} aria-pressed={index === i}>
          {v}
        </button>
      ))}
    </div>
  )
}
function effective(item: Entry, p: Config): Config {
  if (p.text.trim() || ['Code', 'Input'].includes(item.demo)) return p
  const text =
    item.demo === 'Badges'
      ? (p.en ? enStates : zhStates)[Math.max(0, p.pick - 1)]
      : p.en
        ? item.en
        : item.text
  return { ...p, text }
}

function SwitchRow({ label, value, change }: { label: string; value: boolean; change: () => void }) {
  return (
    <div className="formrow">
      {label}
      <button role="switch" aria-label={label} aria-checked={value} className="flip" onClick={change} />
    </div>
  )
}

function VariantPicker({ item }: { item: Entry }) {
  const group = family(item)
  if (!group) return null
  const navigate = (id: string) => {
    location.hash = id
  }
  if (item.demo === 'Login') {
    const steps = ['process-login-entry', 'process-login-email', 'process-login-code']
    const active = steps.findIndex((id) => item.id.startsWith(id))
    const states = group.members.filter((x) => x.id.startsWith(steps[active]))
    return (
      <>
        <div className="field">
          起始步骤
          <div role="group" aria-label="起始步骤" className="switcher login-steps">
            {['登录入口', '邮箱', '验证码'].map((name, i) => (
              <button key={name} aria-pressed={active === i} onClick={() => navigate(steps[i])}>
                {name}
              </button>
            ))}
          </div>
        </div>
        {states.length > 1 && (
          <label className="field">
            初始状态
            <select aria-label="初始状态" value={item.id} onChange={(e) => navigate(e.target.value)}>
              {states.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.title.split(' · ')[1]}
                </option>
              ))}
            </select>
          </label>
        )}
      </>
    )
  }
  const button = !!buttonKinds[item.id]
  const label = button
    ? '按钮类型 · kind'
    : ((
        {
          Confirm: '弹窗示例',
          Notice: '提示类型',
          Loading: '加载文案',
          Members: '展示方式'
        } as Record<string, string>
      )[item.demo] ?? '场景')
  return (
    <label className="field">
      {label}
      <select aria-label={label} value={item.id} onChange={(e) => navigate(e.target.value)}>
        {group.members.map((x) => (
          <option key={x.id} value={x.id}>
            {button
              ? (x.demo === 'Action' ? '确认与取消' : x.title) + ' · ' + buttonKinds[x.id]
              : x.id === 'confirmation'
                ? '基础确认'
                : x.title}
          </option>
        ))}
      </select>
    </label>
  )
}

function Controls({
  item,
  p,
  set,
  reset
}: {
  item: Entry
  p: Config
  set: Dispatch<SetStateAction<Config>>
  reset: () => void
}) {
  const [min, max, , step = 1] = ranges[item.range || ''] || []
  const patch = (update: Partial<Config>) => set((old) => ({ ...old, ...update }))
  const label = (en: boolean, pick: number) => {
    if (item.demo === 'Badges') return (en ? enStates : zhStates)[Math.max(pick - 1, 0)]
    if (item.demo === 'Action' && pick === 3)
      return en ? 'Leave and discard changes' : '确认离开并放弃本次更改'
    if (item.demo === 'SideButton')
      return (
        en
          ? ['More Options', 'More Options', 'Back', 'Remove Member', 'Close']
          : ['更多操作', '更多操作', '返回', '移除成员', '关闭']
      )[pick]
    return en ? item.en : item.text
  }
  const lines = p.id === 'confirmation-two-line' || p.id === 'loading-two-lines'
  return (
    <div className="controls">
      <div className="bar">
        <strong>
          <SlidersHorizontal size={16} />
          参数设置
        </strong>
        <button className="minor" onClick={reset}>
          <RotateCcw size={13} />
          重置
        </button>
      </div>
      <div className="form">
        <VariantPicker item={item} />
        <div className="formrow">
          组件主题
          <Segments
            values={['浅色', '深色']}
            index={+(p.theme === 'dark')}
            choose={(i) => patch({ theme: i ? 'dark' : 'light' })}
          />
        </div>
        <div className="formrow">
          语言
          <Segments
            values={['中文', 'EN']}
            index={+p.en}
            choose={(i) =>
              patch({ en: !!i, text: p.text === label(p.en, p.pick) ? label(!!i, p.pick) : p.text })
            }
          />
        </div>
        {hasLiquid(item) && (
          <SwitchRow
            label="液态玻璃"
            value={p.glass}
            change={() =>
              patch({
                glass: !p.glass,
                inspect: false,
                ...(['Glass', 'Confirm'].includes(item.demo) ? { flag: true } : {})
              })
            }
          />
        )}
        {p.id === 'process-login-entry' && (
          <small>
            点击预览里的「{p.en ? 'Log In / Sign Up' : '登录 / 注册'}」打开弹窗，再切换液态玻璃查看效果。
          </small>
        )}
        {item.demo === 'Glass' && (
          <SwitchRow
            label="折射检查背景"
            value={p.stripes}
            change={() => patch({ stripes: !p.stripes })}
          />
        )}
        {['Toggle', 'Tabs'].includes(item.demo) && (
          <SwitchRow
            label="动态透镜"
            value={p.pick === 0}
            change={() => patch({ pick: p.pick ? 0 : 1, inspect: false })}
          />
        )}
        {item.demo === 'Toggle' && (
          <>
            <SwitchRow
              label="折射检查背景"
              value={p.inspect}
              change={() =>
                patch({
                  glass: false,
                  inspect: !p.inspect,
                  pick: 0
                })
              }
            />
            {p.inspect && <small>按住滑块左右拖动，可在下方查看放大 3 倍的透镜。</small>}
          </>
        )}
        {item.demo === 'Confirm' && p.glass && (
          <SwitchRow label="背景采样" value={p.flag} change={() => patch({ flag: !p.flag })} />
        )}
        {item.pick && (
          <label className="field">
            {item.demo === 'Badges'
              ? '标签状态'
              : item.demo === 'Action'
                ? '按钮状态'
                : item.demo === 'Loading'
                  ? '进度模式'
                  : '样式选项'}
            <select
              value={p.pick}
              onChange={(e) => {
                const pick = +e.target.value
                patch({
                  pick,
                  text:
                    item.demo === 'Badges' || p.text === label(p.en, p.pick) ? label(p.en, pick) : p.text
                })
              }}
            >
              {item.pick.split(',').map((s, i) => (
                <option key={i} value={i}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        )}
        {(usesPlayground(item) ||
          item.demo === 'Album' ||
          [
            'home-layout-primary',
            'home-layout',
            'user-card',
            'user-card-edit',
            'user-card-visitor',
            'user-card-visitor-more',
            'user-card-id',
            'user-card-name'
          ].includes(item.id)) &&
          !['loading-no-copy', 'album-add-button', 'photo-frame-wheel'].includes(item.id) && (
            <label className="field">
              {item.demo === 'Login'
                ? '品牌名称'
                : item.demo === 'Badges' && p.pick === 0
                  ? '首个标签文案'
                  : '显示文案'}
              {lines ? (
                <textarea
                  placeholder={effective(item, p).text}
                  rows={2}
                  value={p.text}
                  maxLength={96}
                  onChange={(e) => patch({ text: e.target.value })}
                />
              ) : (
                <input
                  placeholder={effective(item, p).text}
                  value={p.text}
                  maxLength={item.demo === 'Code' ? 6 : 64}
                  onChange={(e) =>
                    patch({
                      text: item.demo === 'Code' ? e.target.value.replace(/\D/g, '') : e.target.value
                    })
                  }
                />
              )}
            </label>
          )}
        {item.range && !(item.demo === 'Loading' && p.pick !== 1) && (
          <label className="field">
            <span>
              {item.range}
              <output>{p.value}</output>
            </span>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={p.value}
              onChange={(e) => patch({ value: +e.target.value })}
            />
          </label>
        )}
        {item.demo === 'Loading' && p.pick === 2 && (
          <small>进度会停在 30%，8 秒后可以重试或退出。</small>
        )}
        {item.id === 'party-lobby-refresh' && (
          <div className="field">
            <div className="formrow">
              模拟下拉
              <button
                className="minor"
                onClick={() => patch({ refreshAttempt: { distance: 36, fail: true } })}
              >
                模拟失败
              </button>
            </div>
            <div className="switcher">
              {[35, 36, 60].map((distance) => (
                <button key={distance} onClick={() => patch({ refreshAttempt: { distance } })}>
                  {distance} px
                </button>
              ))}
            </div>
          </div>
        )}
        {item.id === 'party-lobby-countdown' && (
          <div className="switcher time-presets">
            {[300, 10, 1, 0].map((value) => (
              <button
                key={value}
                onClick={() => patch({ flag: true, value, restartTimer: (p.restartTimer ?? 0) + 1 })}
              >
                {Math.floor(value / 60)}:{String(value % 60).padStart(2, '0')}
              </button>
            ))}
          </div>
        )}
        {item.flag && (
          <SwitchRow label={item.flag} value={p.flag} change={() => patch({ flag: !p.flag })} />
        )}
      </div>
    </div>
  )
}

function Fit({
  children,
  stage,
  theme
}: {
  children: ReactNode
  stage: 'original' | 'panel'
  theme: Config['theme']
}) {
  const host = useRef<HTMLDivElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const container = host.current!,
      content = wrap.current!
    const size = () => {
      const scale = Math.min(
        1,
        container.clientWidth / Math.max(content.offsetWidth, 1),
        container.clientHeight / Math.max(content.offsetHeight, 1)
      )
      content.style.transform = 'scale(' + Math.max(0.1, scale) + ')'
      content.style.left = Math.round((container.clientWidth - content.offsetWidth) / 2) + 'px'
      content.style.top = Math.round((container.clientHeight - content.offsetHeight) / 2) + 'px'
    }
    const observer = new ResizeObserver(size)
    observer.observe(container)
    observer.observe(content)
    size()
    return () => observer.disconnect()
  }, [])
  return (
    <div className="fit" ref={host}>
      <div
        className={'fit-inner demo ' + stage}
        ref={wrap}
        data-zui-stage=""
        data-theme="light"
        data-palette={theme}
      >
        {children}
      </div>
    </div>
  )
}
const large = [
  'Account',
  'Login',
  'Members',
  'Settings',
  'Loading',
  'Wall',
  'Pass',
  'Album',
  'Confirm',
  'Lobby',
  'Menu',
  'Wheel',
  'Print'
]
function Playground({
  item,
  p,
  set
}: {
  item: Entry
  p: Config
  set: Dispatch<SetStateAction<Config>>
}) {
  const [expand, toggle] = useState(false)
  const scene = previewColor(item, p)
  const active = effective(item, p)
  const lang = p.en ? 0 : 1
  const paragraphs =
    item.demo === 'Tabs'
      ? [
          'legalSampleNotice',
          'sampleTerms',
          'sampleTermsDetails',
          'samplePrivacy',
          'samplePrivacyDetails'
        ].map((key) => tabs[key]?.[lang] ?? '')
      : (copy[p.id.endsWith('single-line-body') ? 'logOutBody' : 'deleteAccountBody']?.[lang] ?? [])
  const [run, replay] = useState(0)
  const scrollDemo = item.id === 'vertical-scrollbar'
  const play = () =>
    scrollDemo ? set((old) => ({ ...old, scrollDemo: (old.scrollDemo ?? 0) + 1 })) : replay(run + 1)
  const Demo = previews[item.demo as keyof typeof previews]
  // Modal adapters focus their first field on mount. Preserve the editor focus when typing copy.
  const key = !usesPlayground(item)
    ? item.id + run
    : JSON.stringify({
        ...p,
        // Keep the live selection, draft and dock when comparing materials.
        ...(hasLiquid(item) && item.demo !== 'Notice' ? { glass: false, color: false, theme: '' } : {}),
        ...(['Confirm', 'Login', 'Account', 'Members', 'Settings', 'Toggle', 'Tabs'].includes(item.demo)
          ? { text: '' }
          : {}),
        ...(['Toggle', 'Tabs'].includes(item.demo) ? { pick: 0, inspect: false } : {})
      }) + run
  useEffect(() => {
    if (!expand) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') toggle(false)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [expand])
  return (
    <div className={'box workbench ' + (expand ? 'expanded' : '')} data-big={large.includes(item.demo)}>
      <div className="viewer">
        <div className="bar">
          <strong>
            <i className="live" />
            在线预览 <small>React</small>
          </strong>
          <div className="tools">
            <button className="minor" onClick={play}>
              <Play size={14} />
              {scrollDemo ? '演示滚动' : '重播'}
            </button>
            <i className="split" />
            <button
              className="icon"
              onClick={() => set((old) => ({ ...old, color: !scene }))}
              disabled={p.inspect || (item.demo === 'Wall' && !!assets.sceneBase)}
              aria-label="切换预览背景"
              title="切换预览背景"
              aria-pressed={scene}
            >
              {scene ? <Grid2X2 size={16} /> : <Image size={16} />}
            </button>
            <button
              className="icon"
              onClick={() => toggle(!expand)}
              aria-label={expand ? '退出全屏' : '全屏预览'}
              title={expand ? '退出全屏' : '全屏预览'}
            >
              {expand ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
        </div>
        <div
          className="stage"
          data-theme={p.theme}
          data-scene={scene}
          data-composed={!usesPlayground(item)}
        >
          <Fit stage={item.demo === 'Glass' ? 'panel' : 'original'} theme={p.theme}>
            <Preview glass={p.glass} color={scene} stripes={p.stripes} panel={item.demo === 'Glass'}>
              <Demo key={key} {...active} assets={assets} paragraphs={paragraphs} />
            </Preview>
          </Fit>
        </div>
      </div>
      <Controls
        item={item}
        p={p}
        set={set}
        reset={() => {
          set(initial(item))
          replay(run + 1)
        }}
      />
    </div>
  )
}

export default function Lab({ item }: { item: Entry }) {
  const [saved, set] = useState(() => {
    const start = initial(item)
    if (item.demo === 'Settings' && new URLSearchParams(location.search).get('sidebarSide') === 'left')
      start.pick = 1
    return start
  })
  // Changing a preset resets its demo, but preserves the viewer's comparisons.
  const config =
    saved.id === item.id
      ? saved
      : {
          ...initial(item),
          theme: saved.theme,
          en: saved.en,
          text: item.demo === 'Login' ? saved.text : saved.en ? item.en : item.text,
          glass: hasLiquid(item) && saved.glass,
          color: saved.color
        }
  if (config !== saved) set(config)
  const [platform, choose] = useState(() =>
    Math.max(0, platforms.indexOf(sessionStorage.getItem('zui-platform') || ''))
  )
  const [long, more] = useState(false)
  const [full, showFull] = useState(false)
  const active = effective(item, config)
  const usage = platform === 0 ? usageCode(item, active) : undefined
  const result =
    usage && !full ? { text: usage, lang: 'tsx', kind: 'React · TSX' } : samples(item, active, platform)
  const index = directory.indexOf(mainEntry(item))
  const prev = directory[index - 1],
    next = directory[index + 1]
  const composedDemo = !usesPlayground(item)
  const note =
    usage && !full
      ? item.demo === 'Login'
        ? '由宿主提供发送、验证和关闭等回调。完整示例可体验本地模拟登录。'
        : '通过 kind 选择样式，回调中接入自己的操作。'
      : platform === 0
        ? composedDemo
          ? assets.sceneBase
            ? '本机预览使用原版素材。示例代码使用公开插图，三维场景提供简化交互。'
            : '组合示例使用公开插图和简化场景。'
          : assets['portrait.png']
            ? '本机预览使用 Playground 素材。示例代码使用公开素材，可自行替换。'
            : '使用 @zoooo/react 0.1.0，代码包含当前参数。'
        : result.lang === 'typescript'
          ? '使用 @zoooo/ue 0.1.0，展示核心调用。界面预览由 React 渲染。'
          : result.lang === 'cpp'
            ? '原生布局参考。请在 UE 项目中添加 Slate、SlateCore 依赖并连接回调。'
            : '原生示例展示主要界面元素和部分参数。在线预览由 React 渲染。'
  return (
    <div className="lab">
      <Sidebar item={item} />
      <article className="detail" data-entry={item.id}>
        <div className="crumb">
          <a href="#components">组件</a>
          <ChevronRight size={13} />
          {item.group}
          <ChevronRight size={13} />
          {displayTitle(item)}
        </div>
        <h1>
          {displayTitle(item)}{' '}
          <span>{item.demo === 'Glass' && !config.glass ? 'GlassPanel' : displayName(item)}</span>{' '}
          <CopyButton text={location.href} link />
        </h1>
        <p>
          {buttonKinds[item.id] && (
            <>
              用 <code>kind</code> 选择按钮类型。
            </>
          )}
          {item.intro}
        </p>
        <Playground item={item} p={config} set={set} />
        <h2>
          <Code2 size={20} />
          示例代码
          {usage && (
            <div className="switcher code-view" role="group" aria-label="代码视图">
              {['基础用法', '完整示例'].map((name, i) => (
                <button
                  key={name}
                  aria-pressed={full === !!i}
                  onClick={() => {
                    showFull(!!i)
                    more(false)
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </h2>
        <section className="box examples">
          <div className="bar">
            <div className="platforms">
              {platforms.map((name, i) => (
                <button
                  aria-pressed={i === platform}
                  key={i}
                  onClick={() => {
                    choose(i)
                    more(false)
                    sessionStorage.setItem('zui-platform', name)
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
            <CopyButton text={result.text} />
          </div>
          <div className="note">
            <b>{result.kind}</b>
            {note}
            {(platform === 0 || result.lang === 'typescript') && <a href="#start">安装指南 ↗</a>}
          </div>
          <div className="snippet" data-long={long}>
            <Source lang={result.lang} text={result.text} />
          </div>
          {result.text.split('\n').length > 16 && (
            <button className="more" onClick={() => more(!long)}>
              {long ? '收起代码' : '展开完整代码'}
              <ChevronDown size={14} />
            </button>
          )}
        </section>
        <div className="adjacent">
          {prev && (
            <a href={'#' + prev.id}>
              <ChevronLeft size={15} />
              {displayTitle(prev)}
            </a>
          )}
          {next && (
            <a href={'#' + next.id}>
              {displayTitle(next)}
              <ChevronRight size={15} />
            </a>
          )}
        </div>
      </article>
    </div>
  )
}
