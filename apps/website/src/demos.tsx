import { useState, useEffect, useRef } from 'react'
import {
  Button,
  CloseButton,
  HomePrimaryButton,
  SidebarIconButton,
  ProcessButton,
  Dialog,
  ThreeActionDialog,
  Toast,
  StatusArtwork,
  SwitchCard,
  LiquidGlassSwitch,
  SegmentedTabs,
  SelectionRing,
  GlassPanel,
  MemberAvatar,
  MemberSidebar,
  SettingsSidebar,
  ProviderButton,
  ProcessInput,
  CodeField,
  AgreementCheckbox,
  PartyTabs,
  PartyBadge,
  PartyAction,
  RoomCapacity,
  SignalStrength,
  AlbumAddButton,
  PhotoThumbnail,
  PhotoPrint,
  PhotoFrameWheel,
  LoadingScene,
  ProfileAvatar,
  PhoneEntry,
  ProfileCard,
  LoginDialog,
  PartyRoomCard
} from '@zoooo/react'
import type { Config } from './catalog'

export function Badges(p: Config) {
  const states = ['waiting', 'playing', 'created', 'invites', 'recent', 'private'] as const
  const labels = p.en
    ? ['Waiting', 'Live', 'Created', 'Invited', 'Recent', 'Private']
    : ['等待中', '进行中', '我创建的', '收到邀请', '最近加入', '私密']
  labels[Math.max(p.pick - 1, 0)] = p.text
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        maxWidth: 520,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12
      }}
    >
      {states.map(
        (status, i) =>
          (!p.pick || p.pick === i + 1) && (
            <span key={status} style={i === 5 ? { background: '#536283', borderRadius: 6 } : {}}>
              <PartyBadge theme={p.theme} status={status}>
                {labels[i]}
              </PartyBadge>
            </span>
          )
      )}
    </div>
  )
}

export function Action(p: Config) {
  const [result, setResult] = useState('')
  const cancel = p.en ? 'Cancel' : '取消'
  return (
    <div style={{ display: 'flex', gap: 12, position: 'relative' }}>
      <Button theme={p.theme} label={cancel} variant="secondary" onPress={() => setResult(cancel)} />
      <Button
        theme={p.theme}
        label={p.text}
        disabled={p.flag}
        variant={(['primary', 'secondary', 'destructive'] as const)[p.pick]}
        onPress={() => setResult(p.text)}
      />
      <output style={{ position: 'absolute', top: 62, width: '100%', textAlign: 'center' }}>
        {result}
      </output>
    </div>
  )
}

export function Pill(p: Config) {
  const [done, set] = useState(false)
  return (
    <ProcessButton theme={p.theme} disabled={p.flag} onClick={() => set(!done)}>
      {done ? '✓ ' : ''}
      {p.text}
    </ProcessButton>
  )
}

export function Home(p: Config) {
  const [active, set] = useState(false)
  return (
    <div style={{ background: '#405574', padding: 32, borderRadius: 24 }}>
      <HomePrimaryButton
        icon={active ? '✓' : '✦'}
        label={p.text}
        theme={p.theme}
        onClick={() => set(!active)}
        disabled={p.flag}
      />
    </div>
  )
}

export function Close(p: Config) {
  const [open, set] = useState(true)
  return open ? (
    <CloseButton label={p.text} disabled={p.flag} theme={p.theme} onClick={() => set(false)} />
  ) : (
    <Button label={p.en ? 'Reopen' : '重新打开'} onPress={() => set(true)} />
  )
}

export function SideButton(p: Config) {
  const [pressed, set] = useState(false)
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <SidebarIconButton
        label={p.text}
        theme={p.theme}
        kind={(['more', 'back', 'remove', 'close'] as const)[p.pick]}
        icon={<strong>{['•••', '‹', '−', '×'][p.pick]}</strong>}
        disabled={p.flag}
        onClick={() => set(!pressed)}
      />
      {pressed && p.text}
    </div>
  )
}

export function Confirm(p: Config) {
  const [open, set] = useState(true)
  const triple = p.id === 'confirmation-three'
  const Box = triple ? ThreeActionDialog : Dialog
  const body = p.id.endsWith('single-line-body')
    ? p.en
      ? 'This cannot be undone.'
      : '删除后无法找回。'
    : p.id.endsWith('multiline-body')
      ? p.en
        ? 'All members will leave. You can start a new party later.'
        : '所有成员将同时离开房间。你可以随时在大厅重新创建派对。'
      : p.id.endsWith('lost')
        ? p.en
          ? 'Please check your network.'
          : '请检查网络连接，然后重试。'
        : undefined
  const actions = [
    { id: 'cancel', role: 'secondary' as const, label: p.en ? 'Cancel' : '取消' },
    {
      id: 'ok',
      role: 'primary' as const,
      label: triple ? (p.en ? 'Save' : '保存') : p.en ? 'Confirm' : '确认'
    },
    ...(triple ? [{ id: 'remove', role: 'destructive' as const, label: p.en ? 'Discard' : '放弃' }] : [])
  ] as const
  return (
    <div
      style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 478, height: 348 }}
    >
      {!open && <Button label={p.en ? 'Open dialog' : '打开弹窗'} onPress={() => set(true)} />}
      <Box
        open={open}
        inline
        glass={GlassPanel}
        sampling
        description={body}
        artwork={p.id.endsWith('lost') ? <StatusArtwork src={p.art + 'notice.svg'} /> : undefined}
        preset={{
          schemaVersion: '1.0.0',
          component: 'confirmation',
          title: p.text,
          theme: p.theme,
          material: p.flag ? 'glass' : 'solid',
          actions
        }}
        closeLabel={p.en ? 'Close' : '关闭'}
        onEvent={() => set(false)}
      />
    </div>
  )
}

export function Artwork(p: Config) {
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 8 }}>
      <div
        style={{ display: 'grid', placeItems: 'center', height: p.value, scale: String(p.value / 44) }}
      >
        <StatusArtwork src={p.art + 'notice.svg'} alt={p.text} />
      </div>
      {p.text}
    </div>
  )
}

export function Notice(p: Config) {
  const [message, set] = useState('')
  const [visible, show] = useState(true)
  const card = p.id.includes('request') || p.id.includes('invitation')
  const variant = p.id.endsWith('media') ? 'media' : p.id.endsWith('invitation') ? 'room' : 'request'
  const reply = (text: string) => ({ label: text, run: () => set(text) })
  if (!visible)
    return (
      <div style={{ textAlign: 'center' }}>
        {message && <p>{message}</p>}
        <Button
          label={p.en ? 'Show toast' : '再次显示提示'}
          onPress={() => {
            show(true)
            set('')
          }}
        />
      </div>
    )
  return (
    <Toast
      theme={p.theme}
      glass={p.flag}
      palette="component"
      onClose={() => show(false)}
      notice={{
        id: 'demo',
        text: p.text,
        icon: card ? (
          <img src={p.art + 'pal1.svg'} width="42" alt="" />
        ) : p.id === 'toast-icon' ? (
          '★'
        ) : undefined,
        undo:
          p.id === 'toast-undo'
            ? { label: p.en ? 'Undo' : '撤销', done: p.en ? 'Restored' : '已恢复', run: () => set('✓') }
            : undefined,
        card: card
          ? {
              title: 'Momo',
              variant,
              media: variant === 'media' ? <img alt="" src={p.art + 'bay0.svg'} /> : undefined,
              actions: [reply(p.en ? 'Ignore' : '忽略'), reply(p.en ? 'Accept' : '接受')]
            }
          : undefined
      }}
    />
  )
}

export function Toggle(p: Config) {
  const [checked, set] = useState(p.flag)
  return (
    <SwitchCard theme={p.theme}>
      <LiquidGlassSwitch label={p.text} checked={checked} onChange={set} optics={p.pick === 0} />
    </SwitchCard>
  )
}

export function Tabs(p: Config) {
  const [index, set] = useState<0 | 1>(0)
  return (
    <SegmentedTabs
      selected={index}
      onChange={set}
      theme={p.theme}
      glass={p.flag}
      labels={[p.text, p.en ? 'Privacy' : '隐私政策']}
      panels={[
        <p>{p.en ? 'Read the terms before using this service.' : '使用服务前，请先阅读使用条款。'}</p>,
        <p>{p.en ? 'Control how your data is used.' : '在这里查看数据的收集与使用方式。'}</p>
      ]}
    />
  )
}

export function Select(p: Config) {
  const [value, set] = useState(String(p.value - 1))
  return (
    <SelectionRing
      label={p.text}
      value={value}
      theme={p.theme}
      onChange={set}
      items={[0, 1, 2].map((i) => ({
        id: String(i),
        label: p.text + (i + 1),
        content: (
          <img
            alt=""
            width="72"
            height="72"
            style={{ objectFit: 'cover' }}
            src={p.art + 'bay' + i + '.svg'}
          />
        )
      }))}
    />
  )
}

export function Scroll(p: Config) {
  const pull = p.id === 'party-lobby-refresh'
  const [distance, drag] = useState(0)
  const [refreshing, update] = useState(0)
  const [progress, scroll] = useState(0)
  const start = useRef<number | null>(null)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!refreshing) return
    const timer = setTimeout(() => update(refreshing === 1 ? 2 : 0), refreshing === 1 ? 1200 : 900)
    return () => clearTimeout(timer)
  }, [refreshing])
  const release = () => {
    if (start.current != null && distance > 45) update(1)
    start.current = null
    drag(0)
  }
  return (
    <div
      style={{
        width: 324,
        padding: 20,
        background: p.theme === 'dark' ? '#252942' : 'white',
        borderRadius: 24
      }}
    >
      <b>{p.text}</b>
      {pull && (
        <button
          style={{
            float: 'right',
            font: 'inherit',
            border: 0,
            color: '#456bff',
            background: 'transparent'
          }}
          onClick={() => update(1)}
        >
          {p.en ? 'Refresh' : '下拉刷新'} ↻
        </button>
      )}
      <div style={{ position: 'relative', marginTop: 12, overflow: 'hidden' }}>
        <div
          ref={list}
          style={{
            height: 225,
            overflow: 'auto',
            scrollbarWidth: 'none',
            touchAction: pull ? 'pan-x' : 'auto'
          }}
          onPointerDown={(e) => {
            if (pull && e.currentTarget.scrollTop === 0 && !refreshing) {
              start.current = e.clientY
              e.currentTarget.setPointerCapture(e.pointerId)
            }
          }}
          onPointerMove={(e) => {
            if (start.current !== null) drag(Math.min(76, Math.max(0, e.clientY - start.current) * 0.65))
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onScroll={(e) => scroll(e.currentTarget.scrollTop / (e.currentTarget.scrollHeight - 225))}
        >
          <div
            style={{
              height: refreshing ? 46 : distance,
              textAlign: 'center',
              overflow: 'hidden',
              transition: 'height .16s'
            }}
          >
            {refreshing === 1
              ? p.en
                ? 'Refreshing…'
                : '正在刷新…'
              : refreshing === 2
                ? p.en
                  ? 'Updated'
                  : '已更新'
                : '↓'}
          </div>
          {Array.from({ length: p.value }, (_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '7px 0' }}>
              <img
                draggable={false}
                alt=""
                width={44}
                height={36}
                src={p.art + 'bay' + (i % 4) + '.svg'}
                style={{ borderRadius: 8, objectFit: 'cover' }}
              />
              {['Blue bay', 'Daydream', 'Forest', 'Lunar'][i % 4]} · {i + 1}
            </div>
          ))}
        </div>
        {!pull && (
          <input
            type="range"
            aria-label={p.text}
            min={0}
            max={100}
            value={progress * 100}
            onChange={(e) => {
              const n = list.current!
              n.scrollTop = ((n.scrollHeight - 225) * Number(e.target.value)) / 100
            }}
            style={{
              position: 'absolute',
              right: 2,
              top: 0,
              writingMode: 'vertical-lr',
              height: '98%',
              accentColor: '#81a6ef',
              opacity: 0.8
            }}
          />
        )}
      </div>
    </div>
  )
}

export function Avatar(p: Config) {
  return (
    <div style={{ display: 'grid', placeItems: 'center', width: 72 }}>
      <MemberAvatar
        size={p.flag ? 'medium' : 'small'}
        alt={p.text}
        src={p.art + 'pal' + p.pick + '.svg'}
      />
    </div>
  )
}

export function Members(p: Config) {
  const [side, move] = useState<'left' | 'right'>(p.pick ? 'left' : 'right')
  const [open, show] = useState(true)
  const [names, set] = useState(['Momo', 'Robin', 'Timo', 'Charlie'])
  if (!open) return <Button label={p.text} onPress={() => show(true)} />
  return (
    <div style={{ width: 540, height: 390, position: 'relative' }}>
      <MemberSidebar
        title={p.text}
        grid={p.id.endsWith('grid')}
        capacity={8}
        theme={p.theme}
        glass={p.flag}
        side={side}
        onSideChange={move}
        onDismiss={() => show(false)}
        members={names.map((name, i) => ({ id: name, name, avatar: p.art + 'pal' + (i % 4) + '.svg' }))}
        onAdd={() =>
          set((old) => (old.length < 8 ? [...old, 'Guest ' + Date.now().toString().slice(-4)] : old))
        }
        onRemove={(id) => set((old) => old.filter((item) => item !== id))}
        labels={{
          back: p.en ? 'Back' : '返回',
          add: p.en ? 'Add friend' : '添加好友',
          remove: (n) => (p.en ? 'Remove ' : '移除') + n,
          more: (n) => (p.en ? 'More ' : '更多') + n
        }}
      />
    </div>
  )
}

export function Settings(p: Config) {
  const [side, move] = useState<'left' | 'right'>(p.pick ? 'left' : 'right')
  const [open, show] = useState(true)
  const [flags, set] = useState([true, false, true])
  if (!open) return <Button label={p.text} onPress={() => show(true)} />
  const rows = p.en
    ? ['Music', 'Notifications', 'Network latency']
    : ['背景音乐', '消息提醒', '显示延迟']
  return (
    <div style={{ width: 540, height: 390, position: 'relative' }}>
      <SettingsSidebar
        theme={p.theme}
        glass={p.flag}
        title={p.text}
        side={side}
        onSideChange={move}
        closeLabel={p.en ? 'Close' : '关闭'}
        onDismiss={() => show(false)}
        groups={[
          {
            title: p.en ? 'General' : '通用',
            items: rows.map((label, i) => ({
              id: String(i),
              label,
              checked: flags[i],
              onChange: (next) => set(flags.map((x, k) => (i === k ? next : x)))
            }))
          }
        ]}
      />
    </div>
  )
}

export function Provider(p: Config) {
  const [done, set] = useState(false)
  return (
    <fieldset disabled={p.flag} style={{ border: 0, display: 'grid', gap: 8, justifyItems: 'center' }}>
      <ProviderButton
        label={p.text}
        icon={done ? '✓' : '✉'}
        theme={p.theme}
        onClick={() => set(!done)}
      />
      {p.text}
    </fieldset>
  )
}

export function Input(p: Config) {
  const [text, set] = useState(p.text)
  const [result, submit] = useState('')
  return (
    <div style={{ width: 332, position: 'relative', textAlign: 'center' }}>
      <ProcessInput
        theme={p.theme}
        value={text}
        busy={p.flag}
        language={p.en ? 'en-US' : 'zh-CN'}
        onChange={set}
        onSubmit={submit}
      />
      {result && <p>✓ {result}</p>}
    </div>
  )
}

export function Code(p: Config) {
  const [text, set] = useState(p.text.replace(/\D/g, '').slice(0, 6))
  const [editing, edit] = useState(false)
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (editing) ref.current?.focus()
  }, [editing])
  return (
    <div style={{ display: 'grid', gap: 18, width: 342, justifyItems: 'center' }}>
      <CodeField
        value={text}
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        invalid={p.flag}
        onOpen={(key) => {
          edit(true)
          if (key) set(key)
        }}
      />
      {editing && (
        <ProcessInput
          kind="code"
          inputRef={ref}
          language={p.en ? 'en-US' : 'zh-CN'}
          theme={p.theme}
          value={text}
          onChange={set}
          onSubmit={() => edit(false)}
        />
      )}
    </div>
  )
}

export function Consent(p: Config) {
  const [checked, set] = useState(p.flag)
  const [doc, open] = useState('')
  return (
    <div style={{ textAlign: 'center' }}>
      <AgreementCheckbox
        brand={p.text}
        checked={checked}
        onChange={set}
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        onDocument={open}
      />
      {doc && <p>{doc}</p>}
    </div>
  )
}

export function PartyTabsDemo(p: Config) {
  const labels = [p.text, p.en ? 'My parties' : '我的派对', p.en ? 'History' : '历史派对']
  const [active, set] = useState('0')
  return (
    <div style={{ width: 440 }}>
      <PartyTabs
        items={labels.map((label, i) => ({ id: String(i), label }))}
        value={active}
        label={p.text}
        onChange={set}
        theme={p.theme}
      >
        <p style={{ textAlign: 'center', marginTop: 40 }}>{labels[+active]}</p>
      </PartyTabs>
    </div>
  )
}

export function Indicators(p: Config) {
  return (
    <div
      style={{
        background: '#364465',
        padding: 22,
        borderRadius: 16,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        color: 'white'
      }}
    >
      {p.text} <RoomCapacity count={p.value + '/10'} label={p.text} icon="♟" />
      <SignalStrength label={p.en ? 'Signal' : '信号'} weaker={p.flag} />
    </div>
  )
}

export function LobbyActions(p: Config) {
  const [action, set] = useState('')
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, position: 'relative' }}>
      {(['back', 'history', 'create'] as const).map((kind, i) => {
        const label = [p.en ? 'Back' : '返回', p.en ? 'History' : '历史', p.text][i]
        return (
          <PartyAction
            key={kind}
            label={label}
            disabled={p.flag}
            theme={p.theme}
            icon={['‹', '›'][i]}
            action={kind}
            onClick={() => set(label)}
          />
        )
      })}
      <output style={{ position: 'absolute', top: 68, width: '100%', textAlign: 'center' }}>
        {action}
      </output>
    </div>
  )
}

export function AlbumAdd(p: Config) {
  const [compact, set] = useState(p.flag)
  const [n, add] = useState(0)
  return (
    <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <AlbumAddButton
        compact={compact}
        language={p.en ? 'en-US' : 'zh-CN'}
        theme={p.theme}
        icon="＋"
        onExpand={() => set(false)}
        onAdd={() => {
          add(n + 1)
          set(true)
        }}
      />
      {p.text} {n || ''}
    </div>
  )
}

export function Thumbnail(p: Config) {
  const [selected, set] = useState(p.flag)
  return (
    <div style={{ width: 128 }}>
      <PhotoThumbnail
        src={p.art + 'bay' + p.pick + '.svg'}
        selected={selected}
        label={p.text}
        theme={p.theme}
        onClick={() => set(!selected)}
      />
    </div>
  )
}

export function Print(p: Config) {
  return (
    <div style={{ width: 436, height: 320 }}>
      <PhotoPrint
        title={p.text}
        place={p.text}
        date="2026.06.07"
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        width={326}
        height={224}
        animate={p.flag}
        src={p.art + 'bay' + p.pick + '.svg'}
      />
    </div>
  )
}

export function Wheel(p: Config) {
  const [name, set] = useState('')
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 18 }}>
      <div
        style={{
          width: 174,
          height: 330,
          position: 'relative',
          borderRadius: 24,
          background: '#8f9ab5'
        }}
      >
        <PhotoFrameWheel
          theme={p.theme}
          language={p.en ? 'en-US' : 'zh-CN'}
          animate={p.flag}
          onChange={set}
        />
      </div>
      {p.text} {name}
    </div>
  )
}

export function Loading(p: Config) {
  const [failed, set] = useState(p.flag)
  const [open, show] = useState(true)
  const tip = p.id.endsWith('no-copy')
    ? undefined
    : p.text + (p.id.endsWith('two-lines') ? (p.en ? '\nAlmost there!' : '\n马上就好！') : '')
  return open ? (
    <div
      style={{
        width: 640,
        height: 298,
        position: 'relative',
        background: p.theme === 'dark' ? '#182034' : '#e0ebff'
      }}
    >
      <LoadingScene
        progress={p.value}
        failed={failed}
        language={p.en ? 'en-US' : 'zh-CN'}
        theme={p.theme}
        artwork={p.art + 'loading.svg'}
        tip={tip}
        onExit={() => show(false)}
        onReload={() => set(false)}
      />
    </div>
  ) : (
    <Button label={p.text} onPress={() => show(true)} />
  )
}

export function Account(p: Config) {
  const [name, set] = useState(p.text)
  useEffect(() => set(p.text), [p.text])
  const [open, show] = useState(p.id !== 'home-layout-profile')
  const [index, swap] = useState(p.value - 1)
  const [copied, copy] = useState(false)
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (open && p.id.endsWith('edit'))
      host.current?.querySelector<HTMLElement>('.zx-profile-edit')?.click()
  }, [open, p.id])
  const src = p.art + 'pal' + index + '.svg'
  if (!open) return <ProfileAvatar src={src} label={name} theme={p.theme} onClick={() => show(true)} />
  return (
    <div
      ref={host}
      style={{ position: 'relative', width: 540, height: 350, overflow: 'hidden', borderRadius: 16 }}
    >
      <ProfileCard
        theme={p.theme}
        name={name}
        userId="ZOO123456"
        language={p.en ? 'en-US' : 'zh-CN'}
        portrait={src}
        avatarState="ready"
        onAvatar={() => swap((index + 1) % 4)}
        onSave={set}
        onDismiss={() => show(false)}
        onCopy={(id) =>
          navigator.clipboard?.writeText(id).then(
            () => copy(true),
            () => copy(false)
          )
        }
      />
      {copied && (
        <output style={{ position: 'absolute', bottom: 0 }}>✓ {p.en ? 'Copied' : '已复制'}</output>
      )}
    </div>
  )
}

export function Phone(p: Config) {
  const [open, set] = useState(false)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <PhoneEntry label={p.text} onClick={() => set(!open)} theme={p.theme} />
      {open && <Button label={p.text} onPress={() => set(false)} theme={p.theme} />}
    </div>
  )
}

export function Menu(p: Config) {
  const [open, show] = useState(p.id === 'feature-menu')
  const [value, set] = useState('')
  const [sub, change] = useState(false)
  const cn = !p.en
  const more = p.id.startsWith('feature-menu')
  const nearby = p.id === 'nearby-interactions'
  const picker = p.id === 'status-picker-motion'
  const layout = p.id === 'home-layout'
  const labels = cn ? ['好友', '相册', '设置', '状态'] : ['Friends', 'Album', 'Settings', 'Status']
  const faces = cn ? ['放松', '听歌', '忙碌'] : ['Chill', 'Music', 'Busy']
  const primary = layout || p.id.endsWith('primary')
  const tiles = sub
    ? faces
    : open
      ? labels
      : nearby
        ? [p.text, cn ? '击掌' : 'High five']
        : p.id.endsWith('shortcuts')
          ? [p.text, labels[2]]
          : p.id.endsWith('utilities')
            ? [p.text, cn ? '表情' : 'Emoji']
            : [p.text]
  const icons = sub
    ? ['☀', '♫', '☕']
    : open
      ? ['♧', '▧', '⚙', '☻']
      : nearby
        ? ['✋', '✦']
        : more
          ? ['⠿']
          : picker
            ? ['☻']
            : primary
              ? ['✧']
              : p.id.endsWith('tile')
                ? ['♧']
                : ['▣', '☻']
  return (
    <div
      style={{
        display: 'grid',
        gap: 24,
        justifyItems: 'center',
        padding: 16,
        borderRadius: 22,
        background: primary ? '#7282a1' : 'transparent'
      }}
    >
      {layout && (
        <div
          style={{ width: 420, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <ProfileAvatar label="Momo" src={p.art + 'pal0.svg'} onClick={() => set('Momo')} />
          <HomePrimaryButton
            icon="⠿"
            label={cn ? '更多' : 'More'}
            theme={p.theme}
            onClick={() => show(!open)}
          />
        </div>
      )}
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        {primary && !open && (
          <HomePrimaryButton
            icon="⌂"
            label={cn ? '首页' : 'Home'}
            onClick={() => set('⌂')}
            theme={p.theme}
          />
        )}
        {tiles.map((label, i) => (
          <button
            key={i}
            onClick={() => {
              if (!open && more) return show(true)
              if (!sub && (picker || (open && i === 3))) return change(true)
              set(label)
              change(false)
              if (open) show(false)
            }}
            style={{
              display: 'grid',
              justifyItems: 'center',
              gap: 8,
              background: 'transparent',
              border: 0,
              color: 'inherit',
              cursor: 'pointer'
            }}
          >
            <span
              style={{
                width: p.value + 18,
                height: p.value + 18,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 18,
                background: ['#5464fb', '#36bc94', '#fea439', '#a765ed'][i],
                color: 'white',
                fontSize: p.value * 0.82
              }}
            >
              {icons[i]}
            </span>
            {label}
          </button>
        ))}
        {(open || sub) && (
          <CloseButton
            label={cn ? '关闭' : 'Close'}
            theme={p.theme}
            onClick={() => (sub ? change(false) : show(false))}
          />
        )}
        {!open && layout && (
          <HomePrimaryButton
            label={cn ? '拍照' : 'Camera'}
            icon="▣"
            theme={p.theme}
            onClick={() => set('▣')}
          />
        )}
      </div>
      {value && <output>✓ {value}</output>}
    </div>
  )
}

export function ProfilePiece(p: Config) {
  const [name, set] = useState(p.text)
  const [index, swap] = useState(p.value - 1)
  const [copied, copy] = useState(false)
  if (p.id.endsWith('name'))
    return (
      <input
        aria-label={p.en ? 'Nickname' : '昵称'}
        value={name}
        maxLength={16}
        onChange={(e) => set(e.target.value)}
        style={{
          fontSize: p.value,
          width: 290,
          color: 'inherit',
          background: '#8881',
          padding: 12,
          border: 0,
          borderRadius: 16
        }}
      />
    )
  if (p.id.endsWith('id'))
    return (
      <Button
        theme={p.theme}
        label={(copied ? '✓ ' : 'ID · ') + p.text}
        onPress={() =>
          navigator.clipboard?.writeText(p.text).then(
            () => copy(true),
            () => copy(false)
          )
        }
      />
    )
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <img width="158" src={p.art + 'pal' + index + '.svg'} alt={p.text} />
      {p.id.endsWith('action') ? (
        <Button theme={p.theme} label={p.text} onPress={() => swap((index + 1) % 4)} />
      ) : (
        p.text
      )}
    </div>
  )
}

export function Visitor(p: Config) {
  const [open, show] = useState(p.id.endsWith('more'))
  const [done, set] = useState(false)
  return (
    <div
      style={{
        background: p.theme === 'light' ? 'white' : '#262637',
        padding: 26,
        borderRadius: 22,
        display: 'flex',
        alignItems: 'center',
        gap: 20
      }}
    >
      <img alt="" src={p.art + 'pal' + (p.value - 1) + '.svg'} width="140" />
      <div style={{ display: 'grid', gap: 14 }}>
        <strong style={{ fontSize: 26 }}>{p.text}</strong>
        <Button
          variant="secondary"
          theme={p.theme}
          label={open ? (p.en ? 'Back' : '返回') : '•••'}
          onPress={() => show(!open)}
        />
        <Button
          theme={p.theme}
          label={done ? '✓' : open ? (p.en ? 'Mute' : '静音') : p.en ? 'Add friend' : '添加好友'}
          onPress={() => set(!done)}
        />
      </div>
    </div>
  )
}

export function Photos(p: Config) {
  const wall = p.id.startsWith('photo-wall')
  const [stage, go] = useState(p.id.endsWith('edit') ? 2 : p.id.endsWith('crop') ? 1 : 0)
  const [selected, select] = useState(0)
  const [total, set] = useState(p.value)
  const [zoom, scale] = useState(1)
  const [frame, choose] = useState('#fff7e1')
  const [offset, move] = useState(0)
  const src = (i: number) => p.art + 'bay' + (i % 4) + '.svg'
  const cn = !p.en
  const button = (label: string, run: () => void) => (
    <Button label={label} theme={p.theme} onPress={run} />
  )
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
      <strong>{p.text}</strong>
      {stage === 0 ? (
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          {!wall && (
            <div style={{ width: 326, height: 287 }}>
              <PhotoPrint
                title={p.text}
                src={src(selected)}
                key={selected}
                width={286}
                height={194}
                date="2026.06.07"
                place={['Capri', 'Sunset', 'Forest', 'Moon'][selected % 4]}
                language={cn ? 'zh-CN' : 'en-US'}
              />
            </div>
          )}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 88px)',
              width: 308,
              gap: 8,
              maxHeight: 258,
              overflowY: 'auto',
              padding: 6
            }}
          >
            {Array.from({ length: total }, (_, i) => (
              <PhotoThumbnail
                key={i}
                src={src(i)}
                label={p.text + ' ' + (i + 1)}
                theme={p.theme}
                selected={i === selected}
                onClick={() => {
                  select(i)
                  if (wall) go(1)
                }}
              />
            ))}
            {!wall && (
              <AlbumAddButton
                compact={false}
                language={cn ? 'zh-CN' : 'en-US'}
                onExpand={() => {}}
                theme={p.theme}
                onAdd={() => {
                  set(total + 1)
                  select(total)
                }}
              />
            )}
          </div>
        </div>
      ) : (
        <>
          <div
            style={{
              width: 290,
              height: 154,
              overflow: 'hidden',
              border: '9px solid ' + frame,
              boxShadow: '0 8px 15px #15256124',
              position: 'relative',
              left: stage === 2 ? offset : 0
            }}
          >
            <img
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'scale(' + zoom + ')'
              }}
              alt={p.text}
              src={src(selected)}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <label>
              {cn ? '缩放' : 'Zoom'}{' '}
              <input
                type="range"
                min="1"
                max="2"
                step=".05"
                value={zoom}
                onChange={(e) => scale(+e.target.value)}
              />
            </label>
            {stage === 1 ? (
              ['#fff7e1', '#9b6440', '#343336'].map((color) => (
                <button
                  key={color}
                  aria-label={color}
                  onClick={() => choose(color)}
                  style={{
                    width: 28,
                    height: 28,
                    background: color,
                    borderRadius: '50%',
                    border: color === frame ? '2px solid royalblue' : '1px solid #9996'
                  }}
                />
              ))
            ) : (
              <label>
                {cn ? '移动' : 'Move'}{' '}
                <input
                  type="range"
                  min="-90"
                  max="90"
                  value={offset}
                  onChange={(e) => move(+e.target.value)}
                />
              </label>
            )}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {button(cn ? '返回' : 'Back', () => go(stage - 1))}
            {stage === 1
              ? button(cn ? '挂上墙' : 'Hang', () => go(2))
              : button(cn ? '移除' : 'Remove', () => {
                  go(0)
                  move(0)
                  scale(1)
                })}
          </div>
        </>
      )}
    </div>
  )
}

export function Login(p: Config) {
  const [state, set] = useState(p.id.endsWith('entry') ? 'entry' : 'open')
  const cn = !p.en
  const code = p.id.includes('code')
  const typing = p.id.endsWith('typing')
  const ready = p.id.endsWith('ready')
  const error = p.id.endsWith('error')
  const [info, doc] = useState('')
  if (state === 'entry')
    return (
      <ProcessButton theme={p.theme} onClick={() => set('open')}>
        {cn ? '使用邮箱登录 ' + p.text : 'Sign in to ' + p.text}
      </ProcessButton>
    )
  if (state !== 'open')
    return (
      <Button
        theme={p.theme}
        label={(state === 'success' ? '✓ ' : '') + (cn ? '重新登录' : 'Sign in')}
        onPress={() => set('open')}
      />
    )
  return (
    <div style={{ position: 'relative', width: 750, height: 400, overflow: 'hidden', borderRadius: 20 }}>
      <LoginDialog
        brand={p.text}
        theme={p.theme}
        glass={p.flag}
        language={cn ? 'zh-CN' : 'en-US'}
        initial={{
          step: p.id.endsWith('entry') ? undefined : code ? 'code' : 'email',
          email: code || ready ? 'hello@example.com' : typing ? 'hello@' : '',
          consent: ready || code,
          code: error ? '111111' : code && typing ? '123' : '',
          invalid: error,
          editing: typing || p.id.endsWith('focus')
        }}
        onDocument={(id) => doc(id)}
        onRequestCode={() => {}}
        verify={(_, digits) => digits === '123456'}
        onVerified={() => set('success')}
        onDismiss={() => set('closed')}
      />
      {info && (
        <button style={{ position: 'absolute', top: 0, right: 0, zIndex: 10 }} onClick={() => doc('')}>
          {info} ×
        </button>
      )}
    </div>
  )
}

export function Room(p: Config) {
  const [inside, set] = useState(false)
  return (
    <div style={{ display: 'grid', gap: 12, width: 246, justifyItems: 'center' }}>
      <PartyRoomCard
        theme={p.theme}
        room={p.text}
        title="Azure Bay"
        cover={p.art + 'bay0.svg'}
        badge={
          <PartyBadge status={(['waiting', 'playing', 'private'] as const)[p.pick]}>
            {(p.en ? ['Waiting', 'Live', 'Private'] : ['等待中', '进行中', '私密'])[p.pick]}
          </PartyBadge>
        }
        capacity={<RoomCapacity count={p.value + '/10'} label={p.en ? 'Capacity' : '人数'} />}
        host={{ name: 'Momo', avatar: p.art + 'pal0.svg' }}
        onClick={() => set(!inside)}
      />
      {inside && <output>✓ {p.text}</output>}
    </div>
  )
}

export function Lobby(p: Config) {
  const cn = !p.en
  const history = p.id.includes('history')
  const timer = p.id.endsWith('countdown')
  const names = history
    ? cn
      ? ['历史派对', '我创建的', '收到邀请']
      : ['History', 'Created', 'Invited']
    : cn
      ? ['大厅', '我的派对']
      : ['Lobby', 'My parties']
  const index = p.id.endsWith('invites')
    ? 2
    : p.id.endsWith('created') || p.id.endsWith('parties')
      ? 1
      : 0
  names[index] = p.text
  const [active, set] = useState(String(index))
  const [left, update] = useState(p.value)
  const [room, open] = useState('')
  useEffect(() => {
    if (!timer || left <= 0) return
    const id = setTimeout(() => update(left - 1), 1000)
    return () => clearTimeout(id)
  }, [timer, left])
  const label = names[+active]
  const card = (i: number) => (
    <PartyRoomCard
      key={i}
      theme={p.theme}
      room={label + ' ' + (i + 1)}
      title={['Azure Bay', 'Sunset', 'Forest', 'Moon'][i]}
      cover={p.art + 'bay' + i + '.svg'}
      badge={
        <PartyBadge status={history ? 'recent' : 'waiting'}>
          {history ? (cn ? '最近' : 'Recent') : cn ? '等待中' : 'Waiting'}
        </PartyBadge>
      }
      capacity={<RoomCapacity count={(timer ? 0 : p.value) + '/10'} label={cn ? '人数' : 'Capacity'} />}
      host={{ name: ['Momo', 'Jack', 'Amy', 'Coco'][i], avatar: p.art + 'pal' + i + '.svg' }}
      countdown={
        timer
          ? { time: Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'), caption: p.text }
          : undefined
      }
      onClick={() => (timer ? update(p.value) : open(label + ' ' + (i + 1)))}
    />
  )
  if (timer) return card(0)
  if (room) return <Button label={'‹ ' + room} theme={p.theme} onPress={() => open('')} />
  return (
    <div style={{ width: 494, display: 'grid', gap: 22 }}>
      <PartyTabs
        value={active}
        items={names.map((name, i) => ({ id: String(i), label: name }))}
        label={p.text}
        onChange={set}
        theme={p.theme}
      >
        <div style={{ display: 'flex', gap: 16 }}>
          {card(+active)}
          {card(+active + 1)}
        </div>
      </PartyTabs>
    </div>
  )
}

export function Guide(p: Config) {
  const [active, set] = useState(false)
  const size = p.value
  const list = p.en
    ? ['Keyboard', 'Focus', 'Feedback', 'Contrast']
    : ['键盘导航', '焦点可见', '点击反馈', '主题对比度']
  return (
    <div style={{ display: 'grid', gap: 14, justifyItems: 'center' }}>
      {p.id !== 'typography' && <strong>{p.text}</strong>}
      {p.id === 'colors' && (
        <div style={{ display: 'flex' }}>
          {[90, 76, 60, 48, 38].map((l) => (
            <div
              key={l}
              style={{ width: 74, height: 92, background: 'hsl(' + size + ' 90% ' + l + '%)' }}
            />
          ))}
        </div>
      )}
      {p.id === 'typography' &&
        [1, 0.75, 0.56].map((r, i) => (
          <span key={i} style={{ fontSize: size * r, fontWeight: 700 - i * 150 }}>
            {p.text} · {Math.round(size * r)}px
          </span>
        ))}
      {p.id === 'layout' && (
        <div style={{ display: 'flex', gap: size }}>
          {[1, 2, 3].map((i) => (
            <i key={i} style={{ width: 78, height: 76, background: '#526aff', borderRadius: 16 }} />
          ))}
        </div>
      )}
      {p.id === 'control-sizing' && (
        <button
          onClick={() => set(!active)}
          style={{
            border: '1px dashed #526aff',
            background: '#526aff22',
            color: '#526aff',
            width: size,
            height: size,
            fontSize: 18
          }}
        >
          {active ? '✓' : '＋'}
        </button>
      )}
      {p.id === 'motion' && (
        <button
          style={{
            cursor: 'pointer',
            border: 0,
            background: '#526aff',
            color: 'white',
            borderRadius: 16,
            padding: 16,
            transform: 'translateX(' + (active ? 98 : -98) + 'px)',
            transition: 'transform ' + size + 'ms cubic-bezier(.3,1.5,.5,1)'
          }}
          onClick={() => set(!active)}
        >
          ✦ {size}ms
        </button>
      )}
      {p.id === 'acceptance' && (
        <div style={{ display: 'grid', gap: size }}>
          {list.map((item) => (
            <label key={item}>
              <input type="checkbox" /> {item}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

export function Glass(p: Config) {
  return (
    <div
      style={{
        width: 456,
        height: 262,
        borderRadius: 28,
        display: 'grid',
        placeItems: 'center',
        background: 'center / cover url(' + p.art + 'bay1.svg)'
      }}
    >
      <div
        style={{
          position: 'relative',
          borderRadius: 24,
          overflow: 'hidden',
          isolation: 'isolate',
          background: p.flag ? '#ffffff40' : p.theme === 'light' ? 'white' : '#27304a',
          backdropFilter: p.flag ? 'blur(14px)' : 'none'
        }}
      >
        <GlassPanel theme={p.theme} sampling={p.flag}>
          <h2 style={{ padding: '16px 44px' }}>{p.text}</h2>
        </GlassPanel>
      </div>
    </div>
  )
}
