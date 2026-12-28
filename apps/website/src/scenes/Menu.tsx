import * as React from 'react'
import { PhoneEntry, ProfileAvatar, ProfileCard } from '@zoooo/react'
import { Lobby } from './Lobby'
import type { Config } from '../catalog'
import { useDock } from './Dock'

type RoomControls = {
  dispose: () => void
  setControlsVisible: (visible: boolean) => void
  setLocale: (locale: string) => void
  setTeddyAction: (action: string | null) => void
}
function LivingRoom({
  p,
  say,
  editing
}: {
  p: Config
  say: (v: string) => void
  editing: (value: boolean) => void
}) {
  const host = React.useRef<HTMLDivElement>(null)
  const instance = React.useRef<RoomControls | null>(null)
  const settings = React.useRef(p)
  settings.current = p
  const [failed, fail] = React.useState(false)
  const [ready, loaded] = React.useState(false)
  const [picker, open] = React.useState(false)
  const [mood, select] = React.useState(2)
  const assets = p.assets.sceneBase && p.assets.sceneBase + 'assets/'
  const poster = p.assets.roomPoster
  const moods = p.en
    ? ['Slacking off', 'Deadline', 'Music', 'Sleepy']
    : ['偷偷摸鱼', '赶DDL', '自带BGM', '困到掉线']
  React.useEffect(() => {
    if (!assets) return
    let active = true
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = assets + (poster ? 'room-status.css' : 'home-scene-n6Cbli1i.css')
    document.head.append(link)
    const load = async () => {
      const entry = poster ? 'room-status.js' : 'home-scene-4qX-NS8s.js'
      const module = await import(/* @vite-ignore */ assets + entry)
      if (!active) return
      const room: RoomControls = module.mountHomeScene(host.current!, {
        poster,
        onState: (state: { error?: string; ready?: boolean }) => {
          if (active) {
            if (state.error) fail(true)
            if (state.ready) loaded(true)
          }
        },
        onEditing: (value: boolean) => {
          if (active) editing(value)
        },
        onNotice: (message: string) => {
          if (active) say(message)
        }
      })
      instance.current = room
      room.setLocale(settings.current.en ? 'en' : 'zh')
      room.setControlsVisible(!settings.current.flag)
      room.setTeddyAction('自带BGM')
    }
    load().catch(() => {
      if (active) fail(true)
    })
    return () => {
      active = false
      instance.current?.dispose()
      instance.current = null
      link.remove()
    }
  }, [assets, poster])
  React.useEffect(() => {
    instance.current?.setLocale(p.en ? 'en' : 'zh')
    instance.current?.setControlsVisible(!p.flag)
  }, [p.en, p.flag])

  return (
    <>
      <div className="home-scene-host" ref={host} />
      {poster && !ready && <img className="room-poster" src={poster} alt="" draggable={false} />}
      {!poster && assets && !ready && !failed && (
        <div className="room-loading">
          <img src={p.assets['truck.png']} alt={p.en ? 'Loading room' : '正在加载客厅'} />
        </div>
      )}
      {!poster && (!assets || failed) && (
        <div className="room-alt" style={{ backgroundImage: 'url(' + p.art + 'bay3.svg)' }}>
          {!p.flag && (
            <>
              <button aria-expanded={picker} onClick={() => open(!picker)}>
                Teddy · {moods[mood]}
              </button>
              {picker && (
                <div>
                  {moods.map((label, i) => (
                    <button
                      key={label}
                      onPointerDown={() => say(label)}
                      onClick={() => {
                        select(i)
                        open(false)
                        say(label)
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
          {failed && <small>{p.en ? '3D unavailable' : '三维场景不可用，当前显示简化预览'}</small>}
        </div>
      )}
    </>
  )
}

export function Menu(p: Config) {
  const { id, en, assets: a } = p
  const room = id === 'home-layout' || id === 'status-picker-motion'
  const board = room && p.pick === 0
  const menu = id === 'feature-menu'
  const trigger = id === 'feature-menu-trigger'
  const atom = id === 'feature-shortcut-tile'
  const [expanded, expand] = React.useState(false)
  const [party, showParty] = React.useState(false)
  const [playerName, rename] = React.useState('Robert.')
  const [profile, showProfile] = React.useState(false)
  const [editing, edit] = React.useState(false)
  const [notice, say] = React.useState('')
  const [chosen, choose] = React.useState('')
  const [groups, arrange] = React.useState([
    ['wardrobe', 'music', 'album', 'settings'],
    ['journal', 'items']
  ])
  const [dragging, lift] = React.useState('')
  const [target, aim] = React.useState('')
  const dock = useDock()
  const host = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef(0)
  const dragged = React.useRef(false)
  const labels: Record<string, string> = en
    ? {
        wardrobe: 'Wardrobe',
        music: 'Music',
        album: 'Album',
        settings: 'Settings',
        more: 'More',
        journal: 'Journal',
        items: 'Items',
        status: 'Change status',
        camera: 'Camera',
        members: 'Manage members',
        party: 'Party',
        apartment: 'Apartment'
      }
    : {
        wardrobe: '衣橱',
        music: '音乐',
        album: '相册',
        settings: '设置',
        more: '更多功能',
        journal: '日志',
        items: '物品',
        status: '修改动作状态',
        camera: '拍照',
        members: '管理首页成员',
        party: '派对',
        apartment: '公寓'
      }
  const url: Record<string, string> = {
    wardrobe: a.shortcutsWardrobe,
    music: a.shortcutsSound,
    album: a.shortcutsAlbum,
    settings: a.shortcutsSettings,
    more: a.shortcutsMore,
    apartment: a.homeApartment,
    party: a.homeParty,
    camera: a.homeCamera,
    members: a.homeMember,
    status: a.homeMember
  }
  const glyph: Record<string, string> = {
    wardrobe: '♧',
    music: '♫',
    album: '▧',
    settings: '⚙',
    more: '⠿',
    journal: '☷',
    items: '◈',
    status: '☺',
    camera: '◉',
    members: '☺',
    party: '✦',
    apartment: '⌂'
  }
  const icon = (name: string) => {
    if (name === 'more')
      return (
        <span aria-hidden="true" className="shortcut-dots">
          <i />
          <i />
          <i />
          <i />
        </span>
      )
    if ((name === 'apartment' || name === 'party') && url[name])
      return (
        <span aria-hidden="true" className={'primary-art ' + name}>
          <img src={url[name]} alt="" draggable={false} />
        </span>
      )
    const legacy =
      ['journal', 'items'].includes(name) || ((expanded || atom) && ['music', 'settings'].includes(name))
    const src =
      a.sceneBase &&
      (menu || atom || room) &&
      ['journal', 'items', 'wardrobe', 'music', 'settings', 'album', 'status'].includes(name)
        ? a.sceneBase +
          'assets/' +
          (legacy ? 'legacy-feature/' : 'home-sofa/hud/') +
          (name === 'status' ? 'members' : name) +
          '.svg'
        : url[name]
    return src ? <img src={src} alt="" draggable={false} /> : glyph[name]
  }
  // Only shortcuts move. The status command always stays in the system section.
  const gesture = React.useRef<{ x: number; y: number; slop: number; id: number; held: boolean } | null>(
    null
  )
  const ghost = React.useRef<HTMLSpanElement>(null)
  const stop = () => {
    window.clearTimeout(timer.current)
    gesture.current = null
    lift('')
    aim('')
  }
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  React.useEffect(() => {
    if (!notice) return
    const timeout = setTimeout(() => say(''), 2100)
    return () => clearTimeout(timeout)
  }, [notice])
  React.useEffect(() => {
    if (!menu) return
    const handle = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (gesture.current) {
          dragged.current = true
          stop()
        } else expand(false)
      }
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [menu])
  const activate = (key: string) => {
    if (key === 'party') {
      showParty(true)
      return
    }
    if (key === 'more' && (trigger || menu)) {
      expand(!expanded)
      return
    }
    if (menu) expand(false)
    if (key === 'music') choose(chosen === key ? '' : key)
    say((en ? 'Triggered ' : '已触发') + '「' + labels[key] + '」')
  }
  function moveItem(name: string, group: number, before?: string, after = false) {
    if (name === before) return
    arrange((current) => {
      const next = current.map((list) => list.filter((x) => x !== name))
      const at = before ? next[group].indexOf(before) : -1
      next[group].splice(at < 0 ? next[group].length : at + Number(after), 0, name)
      return next
    })
    requestAnimationFrame(() =>
      host.current
        ?.querySelector<HTMLButtonElement>(
          expanded ? '[data-item="' + name + '"]' : '.home-shortcuts [aria-expanded]'
        )
        ?.focus({ preventScroll: true })
    )
  }
  const featureEvents = (name: string, group: number): React.ButtonHTMLAttributes<HTMLButtonElement> => {
    const toolbar = group === -1
    const locate = (x: number, y: number) => {
      const root = host.current!
      const el = document.elementFromPoint(x, y)
      if (!root.contains(el)) return null
      const target = el?.closest<HTMLElement>('[data-item],[data-list]')
      if (toolbar) return target?.dataset.item === 'more' ? { group: 1, id: 'more' } : null
      const section = target?.closest<HTMLElement>('[data-list]')
      if (!section)
        return !el?.closest('.feature-box') && group === 1 ? { group: 0, id: 'pinned' } : null
      const index = section.dataset.list === 'pinned' ? 0 : 1
      if (index !== group) return { group: index, id: section.dataset.list }
      const before = target?.dataset.item
      if (!target || !before || before === name) return null
      const box = target.getBoundingClientRect()
      return { group: index, id: before, before, after: x > box.left + box.width / 2 }
    }
    const position = (x: number, y: number) => {
      const root = host.current!,
        b = root.getBoundingClientRect()
      if (ghost.current)
        ghost.current.style.translate =
          ((x - b.x) * root.offsetWidth) / b.width +
          'px ' +
          ((y - b.y) * root.offsetHeight) / b.height +
          'px'
      aim(locate(x, y)?.id || '')
    }
    return {
      'aria-keyshortcuts': 'Shift+Enter Shift+Space',
      onKeyDown(e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.shiftKey) {
          e.preventDefault()
          if (!e.repeat) moveItem(name, group === 1 ? 0 : 1)
        }
      },
      onPointerDown(e) {
        if (e.button !== 0 || !e.isPrimary || gesture.current) return
        dragged.current = false
        const el = e.currentTarget
        const press = {
          x: e.clientX,
          y: e.clientY,
          id: e.pointerId,
          slop: (8 * el.getBoundingClientRect().width) / el.offsetWidth,
          held: false
        }
        gesture.current = press
        el.setPointerCapture(e.pointerId)
        timer.current = window.setTimeout(() => {
          press.held = true
          dragged.current = true
          lift(name)
          position(press.x, press.y)
        }, 350)
      },
      onPointerMove(e) {
        const d = gesture.current
        if (!d || d.id !== e.pointerId) return
        if (d.held) position(e.clientX, e.clientY)
        else if (Math.hypot(d.x - e.clientX, d.y - e.clientY) > d.slop) {
          dragged.current = true
          stop()
        }
      },
      onPointerUp(e) {
        if (gesture.current?.held) {
          const drop = locate(e.clientX, e.clientY)
          if (drop) moveItem(name, drop.group, drop.before, drop.after)
        }
        stop()
      },
      onPointerCancel: stop,
      onLostPointerCapture: stop,
      onContextMenu: (e) => e.preventDefault(),
      onClick(e) {
        if (!dragged.current || !e.detail) activate(name)
        dragged.current = false
      }
    }
  }
  const feature = (name: string, group: number) => (
    <button
      key={name}
      data-item={name === 'status' ? undefined : name}
      aria-label={labels[name]}
      aria-pressed={name === 'music' ? chosen === name : undefined}
      data-drag={dragging === name}
      data-target={target === name}
      onClick={() => activate(name)}
      {...(menu && name !== 'status' ? featureEvents(name, group) : {})}
    >
      {icon(name)}
      <span>{labels[name]}</span>
    </button>
  )
  const action = (name: string) => (
    <button
      key={name}
      aria-label={labels[name]}
      onClick={() => activate(name)}
      aria-expanded={name === 'more' ? expanded : undefined}
      data-item={menu ? name : undefined}
      aria-pressed={menu && name === 'music' ? chosen === name : undefined}
      data-drag={dragging === name}
      data-target={target === name}
      {...(menu && name !== 'more' ? featureEvents(name, -1) : {})}
    >
      {icon(name)}
      {name === 'party' && (p.id === 'status-picker-motion' ? labels.party : p.text)}
    </button>
  )
  React.useEffect(() => {
    if (!party) return
    const back = (e: KeyboardEvent) => {
      if (e.key === 'Escape') showParty(false)
    }
    window.addEventListener('keydown', back)
    return () => window.removeEventListener('keydown', back)
  }, [party])
  const hidden = p.flag || editing || party
  const feedback = (
    <output role="status">
      {trigger
        ? expanded
          ? en
            ? 'Menu expanded'
            : '菜单已展开'
          : en
            ? 'Menu collapsed'
            : '菜单已收起'
        : notice}
    </output>
  )
  if (id === 'nearby-interactions') {
    const items = en
      ? ['View', 'Sit', 'Enter', 'Fireworks', 'Snack', 'Lie down']
      : ['查看', '坐下', '进入', '放烟花', '吃零食', '躺下']
    return (
      <div className="home-review nearby-review">
        <div>
          {!p.flag &&
            (p.pick ? [p.pick - 1] : [0, 1, 2, 3, 4]).map((i) => (
              <button
                key={i}
                style={{ animationDelay: i * 24 + 'ms' }}
                onClick={() => say((en ? 'Triggered ' : '已触发') + '「' + items[i] + '」')}
              >
                {a['nearby' + i] && <img src={a['nearby' + i]} alt="" draggable={false} />}
                {items[i]}
              </button>
            ))}
        </div>
        {feedback}
      </div>
    )
  }
  return (
    <div
      ref={host}
      className="home-review"
      data-full={room || menu}
      data-room={board}
      data-feature={id.startsWith('feature-')}
      data-tone={p.theme}
      data-left={dock.left}
    >
      {board && <LivingRoom p={p} say={say} editing={edit} />}
      {atom && <div className="feature-grid single">{feature('music', 0)}</div>}
      {trigger && <div className="home-shortcuts">{action('more')}</div>}
      {!hidden && (
        <>
          {room && (
            <div className="home-profile">
              <ProfileAvatar
                theme={p.theme}
                src={a['avatar.png'] || p.art + 'pal0.svg'}
                label={en ? 'Profile' : '查看资料'}
                onClick={() => showProfile(true)}
              />
            </div>
          )}
          {(room || menu || id.endsWith('shortcuts')) && !expanded && (
            <div className="home-shortcuts">{[...groups[0], 'more'].map(action)}</div>
          )}
          {(room || id.endsWith('primary')) && (
            <div className="home-main">
              {action('apartment')}
              {action('party')}
            </div>
          )}
          {(room || id.endsWith('utilities')) && (
            <div className="home-utilities">
              {action('camera')}
              {action('members')}
            </div>
          )}
          {room && (
            <div className="home-phone">
              <PhoneEntry
                label={en ? 'Phone' : '手机'}
                theme={p.theme}
                art={
                  a.phoneFrame
                    ? {
                        frame: a.phoneFrame,
                        edge: a.phoneEdge,
                        screen: a.phoneScreen,
                        mask: a.phoneMask,
                        clock: a['clock.png'],
                        wallpaper: a['wallpaper.png']
                      }
                    : undefined
                }
                onClick={() => say(en ? 'Phone' : '手机')}
              />
            </div>
          )}
          {expanded && !trigger && (
            <>
              <div className="feature-scrim" aria-hidden="true" onClick={() => expand(false)} />
              <aside
                role="dialog"
                aria-modal="true"
                aria-label={en ? 'Feature menu' : '功能菜单'}
                className="feature-box"
                style={dock.style}
                onKeyDown={(e) => {
                  if (e.key !== 'Tab') return
                  const buttons = e.currentTarget.querySelectorAll('button')
                  const first = buttons[0],
                    last = buttons[buttons.length - 1]
                  if (e.target === (e.shiftKey ? first : last)) {
                    e.preventDefault()
                    const next = e.shiftKey ? last : first
                    next.focus()
                  }
                }}
              >
                <div className="review-grip" {...dock.handle}>
                  {en ? 'Feature menu' : '功能菜单'}
                  <button autoFocus aria-label={en ? 'Close' : '关闭'} onClick={() => expand(false)}>
                    ×
                  </button>
                </div>
                {groups.map((items, i) => (
                  <section
                    key={i}
                    data-target={target === (i ? 'system' : 'pinned')}
                    data-list={i ? 'system' : 'pinned'}
                  >
                    <h4>{(en ? ['Pinned', 'System menu'] : ['已置顶', '系统菜单'])[i]}</h4>
                    <div className="feature-grid">
                      {items.map((x) => feature(x, i))}
                      {i === 1 && feature('status', i)}
                    </div>
                  </section>
                ))}
              </aside>
            </>
          )}
          {menu && (
            <span className="feature-ghost" ref={ghost} aria-hidden="true">
              {dragging && icon(dragging)}
            </span>
          )}
        </>
      )}
      {party && <Lobby {...p} flag={false} id="party-lobby" onClose={() => showParty(false)} />}
      {profile && (
        <ProfileCard
          theme={p.theme}
          name={playerName}
          userId="6EEKBNNJW4"
          language={en ? 'en-US' : 'zh-CN'}
          portrait={a['portrait.png'] || p.art + 'pal0.svg'}
          art={
            a['card.svg']
              ? {
                  card: a['card.svg'],
                  stickers: a['stickers.png'],
                  copy: a['copy.svg'],
                  edit: a['edit.svg'],
                  barcode: a['barcode.svg'],
                  camera: a['camera.svg'],
                  loading: a['loading.svg']
                }
              : undefined
          }
          onSave={rename}
          onDismiss={() => showProfile(false)}
          onAvatar={() => say(en ? 'Create avatar' : '制作形象')}
          onCopy={(key) => void navigator.clipboard?.writeText(key).catch(() => say(key))}
        />
      )}
      {feedback}
    </div>
  )
}
