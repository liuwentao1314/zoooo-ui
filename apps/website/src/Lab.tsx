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
import { entries, type Entry, type Config, matches, ranges, initial, sections } from './catalog'
import * as demos from './demos'
import { samples, platforms, enStates, zhStates } from './examples'
import { Source, CopyButton } from './Copy'

const groups = [...new Set(entries.map((x) => x.group))]
function Sidebar({ item }: { item: Entry }) {
  const [filter, set] = useState('')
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
          const rows = entries.filter((x) => x.group === group && matches(x, filter))
          return rows.length ? (
            <div key={group} className="sidegroup">
              <h3>{group}</h3>
              {rows.map((x) => (
                <a
                  key={x.id}
                  ref={x === item ? current : undefined}
                  href={'#' + x.id}
                  aria-current={x === item ? 'page' : undefined}
                  onClick={() => show(false)}
                >
                  {x.title}
                </a>
              ))}
            </div>
          ) : null
        })}
        {!entries.some((x) => matches(x, filter)) && <p className="empty">无匹配项</p>}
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
  const label = (en: boolean, pick: number) =>
    item.demo === 'Badges' ? (en ? enStates : zhStates)[Math.max(pick - 1, 0)] : en ? item.en : item.text
  const lines = p.id === 'confirmation-two-line'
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
        {item.pick && (
          <label className="field">
            {item.demo === 'Badges' ? '标签状态' : '样式选项'}
            <select
              value={p.pick}
              onChange={(e) => {
                const pick = +e.target.value
                patch({ pick, text: item.demo === 'Badges' ? label(p.en, pick) : p.text })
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
        {item.id !== 'loading-no-copy' && (
          <label className="field">
            {item.demo === 'Badges' && p.pick === 0 ? '首个标签文案' : '显示文案'}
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
        {item.range && (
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
        {item.flag && (
          <div className="formrow">
            {item.flag}
            <button
              role="switch"
              aria-label={item.flag}
              aria-checked={p.flag}
              className="flip"
              onClick={() => patch({ flag: !p.flag })}
            />
          </div>
        )}
      </div>
    </div>
  )
}

function Fit({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const container = host.current!,
      content = wrap.current!
    const size = () => {
      const scale = Math.min(
        1,
        (container.clientWidth - 28) / Math.max(content.offsetWidth, 1),
        (container.clientHeight - 22) / Math.max(content.offsetHeight, 1)
      )
      content.style.transform = 'translate(-50%, -50%) scale(' + Math.max(0.1, scale) + ')'
    }
    const observer = new ResizeObserver(size)
    observer.observe(container)
    observer.observe(content)
    size()
    return () => observer.disconnect()
  }, [])
  return (
    <div className="fit" ref={host}>
      <div className="fit-inner" ref={wrap}>
        {children}
      </div>
    </div>
  )
}
const composed = ['Scroll', 'Menu', 'Visitor', 'ProfilePiece', 'Guide', 'Photos', 'Lobby']
const large = [
  'Account',
  'Login',
  'Members',
  'Settings',
  'Loading',
  'Photos',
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
  const [scene, switchScene] = useState(false)
  const [run, replay] = useState(0)
  const Demo = demos[item.demo as keyof typeof demos]
  // Modal adapters focus their first field on mount. Preserve the editor focus when typing copy.
  const key =
    JSON.stringify(
      ['Confirm', 'Login', 'Account', 'Members', 'Settings'].includes(item.demo) ? { ...p, text: '' } : p
    ) + run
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
            <button className="minor" onClick={() => replay(run + 1)} aria-label="重播">
              <Play size={14} />
              重播
            </button>
            <i className="split" />
            <button
              className="icon"
              onClick={() => switchScene(!scene)}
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
          style={
            scene
              ? { backgroundImage: 'url(./art/bay' + (p.theme === 'light' ? 0 : 3) + '.svg)' }
              : undefined
          }
        >
          <Fit>
            <Demo key={key} {...effective(item, p)} />
          </Fit>
        </div>
      </div>
      <Controls
        item={item}
        p={p}
        set={set}
        reset={() => {
          switchScene(false)
          set(initial(item))
          replay(run + 1)
        }}
      />
    </div>
  )
}

export default function Lab({ item }: { item: Entry }) {
  const [config, set] = useState(() => initial(item))
  const [platform, choose] = useState(() =>
    Math.max(0, platforms.indexOf(sessionStorage.getItem('zui-platform') || ''))
  )
  const [long, more] = useState(false)
  const result = samples(item, effective(item, config), platform)
  const index = entries.indexOf(item)
  const prev = entries[index - 1],
    next = entries[index + 1]
  const spec = item.section === sections[2]
  const composedDemo = composed.includes(item.demo)
  const note =
    platform === 0
      ? composedDemo
        ? '组合示例，使用 React 在浏览器内模拟交互。'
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
          <a href={spec ? '#design' : '#components'}>{spec ? '设计规范' : '组件'}</a>
          {!spec && (
            <>
              <ChevronRight size={13} />
              {item.group}
            </>
          )}
          <ChevronRight size={13} />
          {item.title}
        </div>
        <h1>
          {item.title} <span>{item.name}</span> <CopyButton text={location.href} link />
        </h1>
        <p>{item.intro}</p>
        <Playground item={item} p={config} set={set} />
        <h2>
          <Code2 size={20} />
          示例代码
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
              {prev.title}
            </a>
          )}
          {next && (
            <a href={'#' + next.id}>
              {next.title}
              <ChevronRight size={15} />
            </a>
          )}
        </div>
      </article>
    </div>
  )
}
