import { useEffect, useRef, useState, lazy, Suspense, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Moon,
  Sun,
  Github,
  Blocks,
  X,
  Menu,
  Check,
  Command,
  CornerDownLeft,
  PanelRight,
  Ellipsis,
  ImagePlus,
  Images,
  House,
  IdCard,
  History,
  MousePointerClick,
  Gamepad2,
  Signal,
  CircleCheck,
  Monitor,
  Star,
  MousePointer2,
  LayoutGrid,
  Rows3
} from 'lucide-react'
import '@fontsource-variable/manrope'
import '@zoooo/react/styles.css'
import './site.css'
import {
  sections,
  type Entry,
  findEntry,
  directory,
  resultTitle,
  displayName,
  mainEntry,
  family,
  directoryResults
} from './catalog'
import { repo } from './examples'

const GlassTile = lazy(() => import('./GlassTile'))
const Lab = lazy(() => import('./Lab'))
const Start = lazy(() => import('./Start'))
const links = [
  ['home', '首页'],
  ['components', '组件'],
  ['start', '快速开始']
]
function route() {
  const id = location.hash.slice(1).replace(/^(catalog|components)\//, '') || 'home'
  // Old bookmarks for the internal guides now open the public catalog.
  if (
    ['design', 'colors', 'typography', 'layout', 'control-sizing', 'motion', 'acceptance'].includes(id)
  ) {
    history.replaceState(history.state, '', '#components')
    return 'components'
  }
  return id
}
function Brand() {
  return (
    <a className="brand" href="#home">
      <img alt="" src="./z.svg" width={34} />
      Zoooo UI
    </a>
  )
}

function Finder({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [filter, set] = useState('')
  const [index, move] = useState(0)
  const items = directoryResults(directory, filter)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  useEffect(() => {
    dialog.current?.querySelector('.picked')?.scrollIntoView({ block: 'nearest' })
  }, [index])
  return (
    <dialog
      ref={dialog}
      className="finder"
      aria-label="搜索组件"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      onKeyDown={(e) => {
        if (['ArrowDown', 'ArrowUp'].includes(e.key) && items.length) {
          move((index + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length)
          e.preventDefault()
        }
        if (e.key === 'Enter' && items[index]) {
          e.preventDefault()
          location.hash = items[index].id
          close()
        }
      }}
    >
      <div>
        <label className="find-input">
          <Search size={20} />
          <input
            autoFocus
            autoComplete="off"
            value={filter}
            onChange={(e) => {
              set(e.target.value)
              move(0)
            }}
            placeholder="搜索组件、演示或示例 ID"
          />
          <button onClick={close}>Esc</button>
        </label>
        <div className="results">
          {items.map((x, i) => (
            <a
              className={i === index ? 'picked' : ''}
              href={'#' + x.id}
              key={x.id}
              onClick={close}
              onMouseMove={() => move(i)}
            >
              <Blocks size={16} />
              <b>{resultTitle(x)}</b> <small>{displayName(x)}</small>
              <span />
              {x.group}
            </a>
          ))}
          {!items.length && <div className="empty">没有找到相关组件，试试「按钮」或「Party」</div>}
        </div>
        <div className="keyline">
          ↑ ↓ 选择 <CornerDownLeft size={13} /> 进入
        </div>
      </div>
    </dialog>
  )
}

function Header({ active }: { active: string }) {
  const [dark, toggle] = useState(() => localStorage.getItem('zui-theme') === 'dark')
  const [search, open] = useState(false)
  const [nav, show] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.mode = dark ? 'dark' : 'light'
    localStorage.setItem('zui-theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open((v) => !v)
      }
      if (e.key === 'Escape') show(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="topbar">
      <div className="topinner">
        <Brand />
        <i className="split" />
        <button className="find" onClick={() => open(true)} aria-label="搜索组件">
          <Search size={17} />
          <span>搜索组件</span>
          <kbd>
            <Command size={12} /> K
          </kbd>
        </button>
        <nav data-open={nav}>
          {links.map(([id, label]) => (
            <a
              key={id}
              aria-current={active === id ? 'page' : undefined}
              href={'#' + id}
              onClick={() => show(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <i className="split" />
        <a href={repo} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon">
          <Github size={21} />
        </a>
        <button
          aria-label={dark ? '浅色主题' : '深色主题'}
          title="切换主题"
          className="icon"
          onClick={() => toggle(!dark)}
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button aria-label="导航" className="icon hamburger" onClick={() => show(!nav)}>
          {nav ? <X /> : <Menu />}
        </button>
        {search && <Finder close={() => open(false)} />}
      </div>
    </header>
  )
}

function Hero() {
  return (
    <div className="hero">
      <div className="wrap hero-inner">
        <div className="pitch">
          <a className="release" href={repo + '/releases/tag/v0.1.0'} target="_blank" rel="noreferrer">
            <span>v0.1.0</span> 版本发布 <ArrowUpRight size={14} strokeWidth={2.3} />
          </a>
          <h1>
            Zoooo <span>UI</span>
          </h1>
          <p>
            面向多平台的交互组件库，在线预览、调节参数，
            <br className="desktop" />
            一键复制各平台示例代码。
          </p>
          <div className="hero-actions">
            <a className="primary" href="#start">
              快速开始
              <ArrowRight size={18} />
            </a>
            <a href="#components">
              <Blocks size={18} />
              浏览组件
            </a>
          </div>
        </div>
        <div className="artwork">
          <img src="./art/hero.webp" alt="" fetchPriority="high" />
        </div>
      </div>
    </div>
  )
}

const spotlight = [
  'action-button',
  'liquid-glass-switch',
  'party-room-badges',
  'confirmation',
  'segmented-tabs',
  'toast-text',
  'member-avatar',
  'glass',
  'process-input',
  'photo-print',
  'party-room-card',
  'compact-sidebar-settings'
]
const tone = ['blue', 'green', 'orange', 'violet', 'blue', 'green', 'orange', 'violet']
function Mini({ item: x }: { item: Entry }): ReactNode {
  const d = x.demo
  const avatar = (i = 0) => (
    <img key={i} className="face" src={'./art/pal' + i + '.svg'} loading="lazy" alt="" />
  )
  const photo = (i = 0) => (
    <img key={i} className="mini-photo" src={'./art/bay' + i + '.svg'} loading="lazy" alt="" />
  )
  if (['Action', 'Pill', 'Home', 'Provider', 'LobbyActions'].includes(d))
    return (
      <div className="mini-btn">
        {x.text}
        <MousePointer2 className="cursor" fill="#1b273d" stroke="white" size={33} strokeWidth={1.6} />
      </div>
    )
  if (d === 'Badges')
    return (
      <div className="mini-tags">
        <b>等待中</b>
        <b>进行中</b>
        <b>我创建的</b>
      </div>
    )
  if (d === 'Toggle')
    return (
      <div className="mini-switch">
        <span />
      </div>
    )
  if (d === 'Confirm' || d === 'Login')
    return (
      <div className="mini-form">
        <i />
        <i />
        <div>
          <b />
          <b />
          {x.id === 'confirmation-three' && <b />}
        </div>
      </div>
    )
  if (d === 'Tabs' || d === 'PartyTabsDemo')
    return (
      <div className="mini-tabs">
        <b>{x.text}</b>
        {d === 'Tabs' ? '隐私政策' : '我的派对'}
      </div>
    )
  if (d === 'Notice')
    return (
      <div className="mini-toast">
        {x.id !== 'toast-text' && <CircleCheck size={16} color="#61e0a2" />}
        {x.text}
      </div>
    )
  if (['Members', 'Avatar', 'Account'].includes(d) || x.id === 'user-card-portrait')
    return <div className="faces">{[0, 1, 2].map(avatar)}</div>
  if (d === 'Thumbnail' || d === 'Print' || d === 'Room')
    return <div className="mini-print">{photo(d === 'Room' ? 1 : 0)}</div>
  if (d === 'Glass')
    return (
      <Suspense fallback={null}>
        <GlassTile />
      </Suspense>
    )
  if (d === 'Select' || d === 'Album' || x.id.startsWith('photo-wall-') || d === 'Wheel')
    return <div className={'mini-set ' + d}>{[0, 1, 2].map(photo)}</div>
  if (d === 'Input' || d === 'Code')
    return (
      <div className="mini-field">
        {x.text || (d === 'Input' ? '输入邮箱' : '输入验证码')}
        <ArrowRight size={16} />
      </div>
    )
  if (d === 'Consent')
    return (
      <div className="mini-field">
        <Check size={16} />
        同意协议
      </div>
    )
  if (d === 'Loading')
    return (
      <div className="mini-progress">
        <i />
      </div>
    )
  if (d === 'Artwork') return <img width="60" alt="" src="./art/notice.svg" />
  if (x.id === 'user-card-name') return <b style={{ fontSize: 40, color: '#3950cd' }}>Aa</b>
  const specific: Record<string, typeof Star> = {
    'home-layout-shortcuts': Gamepad2,
    'home-layout': House,
    'nearby-interactions': MousePointerClick,
    'party-history': History
  }
  const Icon =
    specific[x.id] ||
    {
      AlbumAdd: ImagePlus,
      Settings: PanelRight,
      SideButton: Ellipsis,
      Menu: LayoutGrid,
      Close: X,
      Lobby: Rows3,
      Phone: Monitor,
      Wall: Images,
      Pass: IdCard,
      Indicators: Signal
    }[d] ||
    Star
  return (
    <div className="mini-icon">
      <Icon size={29} />
    </div>
  )
}

function Gallery({ page }: { page: string }) {
  const home = page === 'home'
  const [filter, set] = useState('全部')
  const [q, search] = useState('')
  const list = directoryResults(
    [
      ...spotlight.map((id) => findEntry(id)!),
      ...directory.filter((x) => !spotlight.includes(x.id))
    ].filter((x) => filter === '全部' || filter === x.section),
    q
  )
  const all = home ? list.slice(0, 12) : list
  return (
    <>
      {home && <Hero />}
      <section className={'wrap gallery ' + (home ? 'front' : '')}>
        <div className="gallery-head">
          <h2>
            组件总览 <small>{list.length}</small>
          </h2>
          {!home && (
            <label className="filter">
              <Search size={16} />
              <input
                placeholder="按名称或关键词筛选"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
            </label>
          )}
          {home && (
            <a className="jump" href="#components">
              查看全部 <ArrowRight size={16} />
            </a>
          )}
        </div>
        <div className="filters">
          {['全部', ...sections].map((s) => (
            <button key={s} aria-pressed={s === filter} onClick={() => set(s)}>
              {s}
            </button>
          ))}
        </div>
        <div className="grid-list">
          {all.map((x, i) => (
            <a href={'#' + x.id} key={x.id} className="tile">
              <div className={'picture ' + tone[i % tone.length]}>
                <Mini item={x} />
              </div>
              <div className="tile-name">
                <b>{resultTitle(x)}</b>
                <small>{family(x) ? family(x)!.members.length + ' 个示例' : displayName(x)}</small>
                <ArrowUpRight size={16} />
              </div>
            </a>
          ))}
        </div>
        {!list.length && (
          <div className="empty">
            没有匹配的组件{' '}
            <button
              onClick={() => {
                set('全部')
                search('')
              }}
            >
              清除筛选
            </button>
          </div>
        )}
        {home && list.length > 12 && (
          <a href="#components" className="jump centered">
            浏览完整目录 <ArrowRight size={16} />
          </a>
        )}
      </section>
    </>
  )
}

function App() {
  const [page, go] = useState(route)
  const item = findEntry(page)
  const active = item ? 'components' : page
  useEffect(() => {
    const onHash = () => go(route())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [item ? mainEntry(item).id : page])
  useEffect(() => {
    document.title = (item?.title || links.find((l) => l[0] === page)?.[1] || '组件库') + ' · Zoooo UI'
  }, [page])
  return (
    <>
      <Header active={active} />
      <main>
        <Suspense fallback={<p className="empty">加载中…</p>}>
          {item ? (
            <Lab item={item} key={mainEntry(item).id} />
          ) : page === 'start' ? (
            <Start />
          ) : ['components', 'home'].includes(page) ? (
            <Gallery key={page} page={page} />
          ) : (
            <div className="empty">
              未找到这个页面。
              <a className="jump" href="#components">
                浏览全部组件
              </a>
            </div>
          )}
        </Suspense>
      </main>
      {!item && (
        <footer>
          <div className="wrap">
            <Brand />
            <span>
              <a href="./licenses.txt" target="_blank" rel="noreferrer">
                MIT © Zoooo UI contributors
              </a>
            </span>
            <a href={repo}>GitHub ↗</a>
          </div>
        </footer>
      )}
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
