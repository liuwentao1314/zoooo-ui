import { useState, useEffect, useRef } from 'react'
import {
  Button,
  CloseButton,
  HomePrimaryButton,
  PlaygroundButton,
  LiquidGlassPanel,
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
  ProcessInput,
  CodeField,
  AgreementCheckbox,
  PartyTabs,
  PartyBadge,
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
import { drawStripes, magnifyLens } from '../../playground/diagnostics'

export function Badges(p: Config) {
  const states = ['waiting', 'playing', 'created', 'invites', 'recent', 'private'] as const
  const labels = p.en
    ? ['Waiting', 'Playing', 'Created', 'Invites', 'Recent', 'Private']
    : ['等待中', '进行中', '我创建的', '收到邀请', '最近加入', '私密']
  labels[Math.max(p.pick - 1, 0)] = p.text
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface">
        {states.map(
          (status, i) =>
            (!p.pick || p.pick === i + 1) && (
              <PartyBadge key={status} theme={p.theme} status={status}>
                {labels[i]}
              </PartyBadge>
            )
        )}
      </div>
      <p className="demo-party-atom-feedback" role="status" />
    </div>
  )
}

export function Action(p: Config) {
  const [result, setResult] = useState('')
  const cancel = p.en ? 'Cancel' : '取消'
  const names = p.en
    ? ['Default', 'Pressed', 'Disabled', 'Long label']
    : ['默认', '按下', '禁用', '长文案']
  const pair = (i: number) => {
    const confirm =
      i === 3 && p.pick !== 3 ? (p.en ? 'Leave and discard changes' : '确认离开并放弃本次更改') : p.text
    return (
      <PlaygroundButton
        kind="pair"
        theme={p.theme}
        cancel={cancel}
        confirm={confirm}
        disabled={p.flag || i === 2}
        pressed={i === 1}
        hit={i === 4}
        onCancel={() => setResult(cancel)}
        onConfirm={() => setResult(confirm)}
      />
    )
  }
  return (
    <>
      {p.pick === 5 ? (
        <div className="pair-grid">
          {names.map((name, i) => (
            <div key={i}>
              <strong>
                0{i + 1}　{name}
              </strong>
              {pair(i)}
            </div>
          ))}
        </div>
      ) : p.pick < 6 ? (
        pair(p.pick)
      ) : (
        <Button
          theme={p.theme}
          label={p.text}
          disabled={p.flag}
          variant={p.pick === 6 ? 'secondary' : 'destructive'}
          onPress={() => setResult(p.text)}
        />
      )}
      {result && <output style={{ position: 'absolute', bottom: 12 }}>{result}</output>}
    </>
  )
}

export function Pill(p: Config) {
  const [done, set] = useState(false)
  return (
    <div className="login-controls">
      <div className="zx-process-atom-surface" lang={p.en ? 'en-US' : 'zh-CN'} data-tone={p.theme}>
        <PlaygroundButton kind="process" theme={p.theme} disabled={p.flag} onClick={() => set(!done)}>
          {p.text}
        </PlaygroundButton>
        <p className="zx-process-atom-notice" role="status">
          {done && '✓ ' + p.text}
        </p>
      </div>
    </div>
  )
}

export function Home(p: Config) {
  const [active, set] = useState(false)
  return (
    <PlaygroundButton
      kind="home"
      label={p.text}
      theme={p.theme}
      disabled={p.flag}
      icon={
        active ? (
          '✓'
        ) : p.assets.leave ? (
          <img src={p.assets.leave} data-sprite="" alt="" draggable={false} />
        ) : (
          '◧'
        )
      }
      onClick={() => set(!active)}
    />
  )
}

export function Close(p: Config) {
  const [open, set] = useState(true)
  return open ? (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-dialog-atom-surface">
        <PlaygroundButton
          kind="close"
          label={p.text}
          disabled={p.flag}
          theme={p.theme}
          onClick={() => set(false)}
        />
      </div>
    </div>
  ) : (
    <Button label={p.en ? 'Reopen' : '重新打开'} onPress={() => set(true)} />
  )
}

export function SideButton(p: Config) {
  const [pressed, set] = useState('')
  const labels = p.en
    ? ['Back', 'More Options', 'Remove Member', 'Close']
    : ['返回', '更多操作', '移除成员', '关闭']
  labels[p.pick ? [0, 1, 0, 2, 3][p.pick] : 1] = p.text
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-sidebar-atom-samples">
        {(['back', 'more', 'remove', 'close'] as const).map((action, i) => {
          if (p.pick ? p.pick !== [2, 1, 3, 4][i] : i === 3) return null
          const src =
            p.theme === 'dark' && action !== 'remove' ? p.assets[action + 'Glass'] : p.assets[action]
          return (
            <div className="demo-sidebar-atom-sample" key={action}>
              <PlaygroundButton
                kind="sidebar"
                label={labels[i]}
                theme={p.theme}
                action={action}
                icon={src ? <img src={src} alt="" draggable={false} /> : ['‹', '…', '−', '×'][i]}
                disabled={p.flag}
                onClick={() => set(labels[i])}
              />
              <span>{labels[i]}</span>
            </div>
          )
        })}
      </div>
      {pressed && <output style={{ position: 'absolute', bottom: 12 }}>{pressed}</output>}
    </div>
  )
}

export function Confirm(p: Config) {
  const [open, set] = useState(true)
  const [pending, wait] = useState(false)
  const [failed, fail] = useState(false)
  const triple = p.id === 'confirmation-three'
  const lost = p.id.endsWith('lost')
  const retry = p.id.endsWith('retry')
  const Box = triple ? ThreeActionDialog : Dialog
  useEffect(() => {
    if (!pending) return
    const timer = setTimeout(() => {
      wait(false)
      if (failed) set(false)
      else fail(true)
    }, 450)
    return () => clearTimeout(timer)
  }, [pending, failed])
  const single = p.id.endsWith('single-line-body')
  const body =
    single || p.id.endsWith('multiline-body')
      ? p.paragraphs.length
        ? p.paragraphs
        : single
          ? [p.en ? 'You can sign in again at any time.' : '你可以随时重新登录。']
          : p.en
            ? [
                'Check your photos and messages before deleting your account.',
                'Some shared items may remain visible.'
              ]
            : ['删除账号会影响好友、消息、形象和相册的访问。', '已分享的内容可能会保留。']
      : undefined
  const labels = triple
    ? p.en
      ? ['Continue', 'Return home', 'Log out']
      : ['继续游戏', '返回首页', '退出登录']
    : retry
      ? p.en
        ? ['Stay', 'Leave']
        : ['留下', '离开']
      : [p.en ? 'Cancel' : '取消', lost ? (p.en ? 'Reconnect' : '重新连接') : p.en ? 'Confirm' : '确认']
  const actions = [
    { id: 'cancel', role: 'secondary' as const, label: labels[0] },
    { id: 'ok', role: 'primary' as const, label: labels[1] },
    ...(triple ? [{ id: 'logout', role: 'destructive' as const, label: labels[2] }] : [])
  ] as const
  const image = p.assets[lost ? 'connection.png' : 'warning.png']
  return (
    <>
      {!open && (
        <button
          className="scene-button"
          onClick={() => {
            fail(false)
            set(true)
          }}
        >
          {p.en ? 'Open Dialog' : '打开确认弹窗'}
        </button>
      )}
      <Box
        open={open}
        inline
        busy={pending}
        language={p.en ? 'en-US' : 'zh-CN'}
        glass={p.glass ? LiquidGlassPanel : GlassPanel}
        sampling={p.flag}
        description={body?.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
        artwork={
          image ? (
            <img alt="" data-connection={lost || undefined} src={image} />
          ) : (
            <img alt="" src={p.art + 'notice.svg'} style={{ inset: 0, width: '100%', height: '100%' }} />
          )
        }
        preset={{
          schemaVersion: '1.0.0',
          component: 'confirmation',
          title: p.text,
          theme: p.theme,
          material: p.glass ? 'glass' : 'solid',
          actions,
          initialFocus: 'cancel'
        }}
        message={
          pending
            ? p.en
              ? 'Submitting…'
              : '正在提交…'
            : failed
              ? p.en
                ? 'Couldn’t leave the party. Try again.'
                : '未能离开派对，请重试。'
              : undefined
        }
        closeLabel={p.en ? 'Close' : '关闭'}
        onBackdrop={() => {
          if (!pending) set(false)
        }}
        onEvent={(event) => {
          if (event.type === 'afterClose') return
          if (retry && event.type === 'action' && event.id === 'ok') wait(true)
          else set(false)
        }}
      />
    </>
  )
}

export function Artwork(p: Config) {
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-dialog-atom-surface demo-dialog-atom-artwork-pair">
        {(['warning', 'connection-lost'] as const).map((crop, i) => {
          const src = p.assets[i ? 'connection.png' : 'warning.png']
          return (
            <figure key={crop}>
              <div
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  height: p.value,
                  scale: String(p.value / 46)
                }}
              >
                <StatusArtwork crop={src ? crop : undefined} src={src || p.art + 'notice.svg'} />
              </div>
              <figcaption>{i ? (p.en ? 'Connection Lost' : '连接中断') : p.text}</figcaption>
            </figure>
          )
        })}
      </div>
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
        <button
          className="scene-button"
          onClick={() => {
            show(true)
            set('')
          }}
        >
          {p.en ? 'Replay' : '重播提示'}
        </button>
      </div>
    )
  const coin = p.assets['coin.png'] ? (
    <span className="toast-coin">
      <span className="toast-coin-base">
        <img src={p.assets['coin.png']} alt="" />
        <span className="toast-coin-detail">
          <img src={p.assets['detail.png']} alt="" />
        </span>
      </span>
    </span>
  ) : (
    '●'
  )
  return (
    <div className="toast-preview-slot">
      <Toast
        theme={p.theme}
        glass={p.glass}
        palette="component"
        onClose={() => show(false)}
        notice={{
          id: 'demo',
          text: p.text,
          icon: card ? (
            <img
              src={p.assets[variant === 'room' ? 'room.png' : 'request.png'] || p.art + 'pal1.svg'}
              width="42"
              height="42"
              alt=""
            />
          ) : p.id === 'toast-icon' ? (
            coin
          ) : undefined,
          undo:
            p.id === 'toast-undo'
              ? {
                  label: p.en ? 'Undo' : '撤销',
                  done: p.en ? 'Undone.' : '已撤销。',
                  run: () => set('✓'),
                  icon: p.assets.undo && <img src={p.assets.undo} width="16" height="16" alt="" />
                }
              : undefined,
          card: card
            ? {
                title: 'Gegugu',
                variant,
                media: p.pick === 1 && <img alt="" src={p.assets['camp.jpg'] || p.art + 'bay0.svg'} />,
                actions: [reply(p.en ? 'Decline' : '拒绝'), reply(p.en ? 'Accept' : '接受')]
              }
            : undefined
        }}
      />
    </div>
  )
}

export function Toggle(p: Config) {
  const [checked, set] = useState(p.flag)
  const [available, setAvailable] = useState(true)
  const source = useRef<HTMLCanvasElement>(null)
  const zoom = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!p.inspect) return
    const stop = drawStripes(source.current!)
    const disconnect = magnifyLens(source.current!, zoom.current!)
    return () => {
      stop()
      disconnect()
    }
  }, [p.inspect])
  return (
    <>
      <SwitchCard theme={p.theme} glass={p.glass}>
        {p.inspect && (
          <canvas className="scene" aria-hidden="true" ref={source} width={432} height={136} />
        )}
        <LiquidGlassSwitch
          label={p.text}
          checked={checked}
          onChange={set}
          optics={p.pick === 0}
          source={p.inspect ? source : undefined}
          onLensStatus={(s) => setAvailable(s !== 'unavailable')}
        />
      </SwitchCard>
      {p.inspect && (
        <figure className="lens-detail" aria-hidden="true">
          <canvas ref={zoom} width={240} height={114} />
          <figcaption>3×</figcaption>
        </figure>
      )}
      {!available && (
        <small role="status" style={{ position: 'absolute', bottom: 10 }}>
          动态透镜不可用，仍可切换开关。
        </small>
      )}
    </>
  )
}

export function Tabs(p: Config) {
  const [index, set] = useState<0 | 1>(0)
  const [available, setAvailable] = useState(true)
  const labels: [string, string] = [p.text, p.en ? 'Privacy Policy' : '隐私政策']
  const page = (i: number) => (
    <>
      <h4>{labels[i]}</h4>
      <p>{p.paragraphs[0] || (p.en ? 'The full text isn’t available yet.' : '完整正文暂未提供。')}</p>
      <p>
        {p.paragraphs[1 + i * 2] ||
          (p.en ? 'This is an example of a scrollable document.' : '此处展示可独立滚动的文档示例。')}
      </p>
      <p>
        {p.paragraphs[2 + i * 2] ||
          (p.en
            ? 'Select the current tab to keep reading. Switch to the other document to start at its beginning. Drag across the tabs to see the lens bend the letters.'
            : '再次点选当前标签会保留阅读进度。切到另一份文档时，从文档顶部开始阅读。按住标签向另一侧拖动，观察文字经过透镜边缘时的折射。')}
      </p>
    </>
  )
  return (
    <>
      <SegmentedTabs
        onLensStatus={(s) => setAvailable(s !== 'unavailable')}
        selected={index}
        onChange={set}
        theme={p.theme}
        glass={p.glass}
        optics={p.pick === 0}
        resetOnSwitch
        label={p.en ? 'Legal documents' : '协议与隐私'}
        labels={labels}
        panels={[page(0), page(1)]}
      />
      {!available && (
        <small role="status" style={{ position: 'absolute', bottom: 10 }}>
          动态透镜不可用，仍可切换标签。
        </small>
      )}
    </>
  )
}

export function Select(p: Config) {
  const [value, set] = useState(String(p.value - 1))
  const photos = ['forest.jpg', 'hills.jpg', 'moon.jpg'].map(
    (key, i) => p.assets[key] || p.art + 'bay' + i + '.svg'
  )
  return (
    <div className="demo-album-sample">
      <img className="demo-album-sample-preview" src={photos[+value]} alt="" draggable={false} />
      <SelectionRing
        label={p.text}
        value={value}
        theme={p.theme}
        onChange={set}
        items={photos.map((src, i) => ({
          id: String(i),
          label: (p.en ? ['Forest', 'Hills', 'Moon'] : ['森林', '山丘', '月亮'])[i],
          content: <img src={src} alt="" draggable={false} />
        }))}
      />
    </div>
  )
}

export function Avatar(p: Config) {
  const items = p.pick
    ? [{ src: p.art + 'pal' + (p.pick - 1) + '.svg', name: p.text, large: p.flag }]
    : [
        { src: p.assets['chick-rick.png'] || p.art + 'pal0.svg', name: p.text, large: p.flag },
        { src: p.assets['blink.png'] || p.art + 'pal1.svg', name: 'Blink', large: true }
      ]
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-sidebar-atom-samples">
        {items.map((item, i) => (
          <div key={i} className="demo-sidebar-atom-sample">
            <MemberAvatar
              src={item.src}
              alt={item.name}
              size={item.large ? 'medium' : 'small'}
              crop={item.src === p.assets['chick-rick.png'] ? 'chick-rick' : undefined}
            />
            <span>
              {item.large
                ? p.en
                  ? 'Grid · 42 px'
                  : '网格 · 42 px'
                : p.en
                  ? 'List · 28 px'
                  : '列表 · 28 px'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Members(p: Config) {
  const [side, move] = useState<'left' | 'right'>(p.pick ? 'left' : 'right')
  const [open, show] = useState(true)
  const grid = p.id.endsWith('grid')
  const [selected, select] = useState('')
  const [members, set] = useState(() =>
    Array.from({ length: grid ? 12 : 4 }, (_, i) => {
      const name = (
        grid ? ['Blink', 'Glo', 'AuntieBaaBaa', 'Blink'] : ['Chick Rick', 'Leona', 'Chip', 'Ham']
      )[i % 4]
      const crop = (['chick-rick', 'leona', 'chip', undefined] as const)[i % 4]
      const file = grid ? ['blink', 'glo', 'baa', 'blink2'][i % 4] : crop || 'ham'
      const image = p.assets[file + '.png']
      return {
        id: 'm' + (i + 1),
        name,
        avatar: image || p.art + 'pal' + (i % 4) + '.svg',
        crop: !grid && image ? crop : undefined
      }
    })
  )
  const { back, more, remove, add, backGlass, moreGlass } = p.assets
  if (!open) return <Button label={p.text} onPress={() => show(true)} />
  return (
    <>
      <MemberSidebar
        title={p.text}
        grid={grid}
        capacity={8}
        theme={p.theme}
        glass={p.glass}
        side={side}
        onSideChange={move}
        onDismiss={() => show(false)}
        icons={back ? { back, more, remove, add, backGlass, moreGlass } : undefined}
        members={members}
        onMember={(id) => select(members.find((m) => m.id === id)?.name || '')}
        onAdd={() => select(p.en ? 'Selected Add Friend.' : '已点按添加好友。')}
        onRemove={(id) => set((old) => old.filter((item) => item.id !== id))}
        labels={{
          back: p.en ? 'Back' : '返回',
          add: p.en ? 'Add friend' : '添加好友',
          remove: (n) => (p.en ? 'Remove ' : '移除') + n,
          more: (n) => (p.en ? 'More Options for ' + n : n + ' 的更多操作')
        }}
      />
      {selected && <output style={{ position: 'absolute', bottom: 10 }}>{selected}</output>}
    </>
  )
}

export function Settings(p: Config) {
  const [side, move] = useState<'left' | 'right'>(p.pick ? 'left' : 'right')
  const [open, show] = useState(true)
  const [flags, set] = useState([false, true])
  const [selected, select] = useState('')
  if (!open) return <Button label={p.text} onPress={() => show(true)} />
  const title = p.en ? 'Section Title' : '分组标题'
  const label = p.en ? 'Label' : '选项'
  const { close, next, closeGlass, nextGlass } = p.assets
  return (
    <>
      <SettingsSidebar
        theme={p.theme}
        glass={p.glass}
        title={p.text}
        side={side}
        onSideChange={move}
        closeLabel={p.en ? 'Close' : '关闭'}
        onDismiss={() => show(false)}
        icons={close ? { close, next, closeGlass, nextGlass } : undefined}
        groups={[
          {
            title,
            items: flags.map((checked, i) => ({
              id: 'switch-' + i,
              label,
              checked,
              ariaLabel: (p.en ? 'Switch ' : '开关 ') + (i + 1),
              onChange: (next) => set(flags.map((x, k) => (i === k ? next : x)))
            }))
          },
          {
            title,
            items: [0, 1].map((i) => ({
              id: 'nav-' + i,
              label,
              ariaLabel: (p.en ? 'Navigation Item ' : '导航项 ') + (i + 1),
              onSelect: () => select((p.en ? 'Navigation Item ' : '导航项 ') + (i + 1))
            }))
          }
        ]}
      />
      {selected && <output style={{ position: 'absolute', bottom: 10 }}>{selected}</output>}
    </>
  )
}

export function Provider(p: Config) {
  const [notice, set] = useState('')
  return (
    <div className="login-controls">
      <div
        className="zx-process-atom-surface"
        lang={p.en ? 'en-US' : 'zh-CN'}
        data-tone={p.theme}
        inert={p.flag}
        style={{ opacity: p.flag ? 0.45 : 1 }}
      >
        {['Apple', 'Google'].map((name, i) => {
          const src = p.assets[name.toLowerCase()]
          return (
            <PlaygroundButton
              kind="provider"
              theme={p.theme}
              key={name}
              label={i ? (p.en ? 'Sign in with Google' : '使用 Google 登录') : p.text}
              icon={src ? <img src={src} draggable={false} alt="" /> : name[0]}
              onClick={() =>
                set(name + (p.en ? ' sign-in is a visual preview.' : ' 登录仅作外观预览。'))
              }
            />
          )
        })}
        <p className="zx-process-atom-notice" role="status">
          {notice}
        </p>
      </div>
    </div>
  )
}

export function Input(p: Config) {
  const [text, set] = useState(p.text)
  const [result, submit] = useState('')
  const language = p.en ? 'en-US' : 'zh-CN'
  return (
    <div className="login-controls">
      <div className="zx-process-atom-surface" lang={language} data-tone={p.theme}>
        <ProcessInput
          theme={p.theme}
          value={text}
          busy={p.flag}
          sendIcon={p.assets.send}
          language={language}
          onChange={set}
          onSubmit={submit}
        />
        <p className="zx-process-atom-notice" role="status">
          {result && '✓ ' + result}
        </p>
      </div>
    </div>
  )
}

export function Code(p: Config) {
  const [text, set] = useState(p.text.replace(/\D/g, '').slice(0, 6))
  const [invalid, reject] = useState(p.flag)
  const ref = useRef<HTMLInputElement>(null)
  const language = p.en ? 'en-US' : 'zh-CN'
  return (
    <div className="login-controls">
      <div className="zx-process-atom-surface" lang={language} data-tone={p.theme}>
        <CodeField
          value={text}
          theme={p.theme}
          language={language}
          invalid={invalid}
          onOpen={(key) => {
            ref.current?.focus({ preventScroll: true })
            if (!key) return
            set(
              key === 'Backspace'
                ? text.slice(0, -1)
                : invalid || key.length === 6
                  ? key
                  : (text + key).slice(0, 6)
            )
            reject(false)
          }}
        />
        <ProcessInput
          kind="code"
          inputRef={ref}
          language={language}
          theme={p.theme}
          sendIcon={p.assets.send}
          value={text}
          rejected={invalid ? text : undefined}
          onChange={(v) => {
            set(v)
            reject(false)
          }}
          onSubmit={(v) => reject(v === '123456')}
        />
        <p className="zx-process-atom-notice" role="status">
          {invalid && (p.en ? 'Invalid code' : '验证码不正确')}
        </p>
      </div>
    </div>
  )
}

export function Consent(p: Config) {
  const [checked, set] = useState(p.flag)
  const [doc, open] = useState('')
  const language = p.en ? 'en-US' : 'zh-CN'
  return (
    <div className="login-controls">
      <div className="zx-process-atom-surface" lang={language} data-tone={p.theme}>
        <AgreementCheckbox
          brand={p.text}
          checked={checked}
          onChange={set}
          mark={p.assets.consent}
          theme={p.theme}
          language={language}
          onDocument={(id) =>
            open(p.en ? id : { terms: '使用条款', data: '用户数据协议', privacy: '隐私政策' }[id])
          }
        />
        <p className="zx-process-atom-notice" role="status">
          {doc}
        </p>
      </div>
    </div>
  )
}

export function PartyTabsDemo(p: Config) {
  const labels = [p.text, p.en ? 'My Parties' : '我的派对']
  const [active, set] = useState('0')
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface">
        <PartyTabs
          items={labels.map((label, i) => ({ id: String(i), label }))}
          value={active}
          label={p.en ? 'Party Lobby' : '派对大厅'}
          onChange={set}
          theme={p.theme}
        >
          {labels[+active]}
        </PartyTabs>
      </div>
      <p className="demo-party-atom-feedback" role="status" />
    </div>
  )
}

export function Indicators(p: Config) {
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface demo-party-stat-surface">
        <RoomCapacity
          count={p.value + '/30'}
          label={p.text + ' ' + p.value + '/30'}
          icon={p.assets.participants && <img src={p.assets.participants} alt="" draggable={false} />}
        />
        <SignalStrength label={p.en ? 'Good signal' : '信号良好'} weaker={p.flag} />
        <SignalStrength label={p.en ? 'Fair signal' : '信号一般'} weaker />
      </div>
      <p className="demo-party-atom-feedback" role="status" />
    </div>
  )
}

export function LobbyActions(p: Config) {
  const [action, set] = useState('')
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface">
        {(['back', 'history', 'create'] as const).map((kind, i) => {
          const label = [
            p.en ? 'Back to party list' : '返回派对列表',
            p.en ? 'History' : '历史派对',
            p.text
          ][i]
          const icon = [p.assets.partyBack, p.assets.partyHistory][i]
          return (
            <PlaygroundButton
              kind="party"
              key={kind}
              label={label}
              disabled={p.flag}
              theme={p.theme}
              icon={icon ? <img src={icon} draggable={false} alt="" /> : ['‹', '›'][i]}
              action={kind}
              onClick={() => set(label)}
            />
          )
        })}
      </div>
      <p className="demo-party-atom-feedback" role="status">
        {action}
      </p>
    </div>
  )
}

export function AlbumAdd(p: Config) {
  const [compact, set] = useState(p.flag)
  const [n, count] = useState(0)
  const picker = useRef<HTMLInputElement>(null)
  return (
    <>
      <PlaygroundButton
        kind="album-add"
        compact={compact}
        language={p.en ? 'en-US' : 'zh-CN'}
        theme={p.theme}
        icon={
          p.assets['album-add.svg'] ? (
            <img src={p.assets['album-add.svg']} alt="" draggable={false} />
          ) : (
            '＋'
          )
        }
        onExpand={() => set(false)}
        onAdd={() => picker.current?.click()}
      />
      <input
        hidden
        type="file"
        ref={picker}
        multiple
        accept="image/*"
        onChange={(e) => {
          count(e.target.files?.length || 0)
          e.target.value = ''
        }}
      />
      {!!n && (
        <output style={{ position: 'absolute', bottom: 16 }}>
          {p.text} · {n}
        </output>
      )}
    </>
  )
}

export function Thumbnail(p: Config) {
  const [selected, set] = useState(p.flag ? 0 : -1)
  const photos = p.pick
    ? [p.art + 'bay' + (p.pick - 1) + '.svg']
    : ['camp.jpg', 'roof.jpg', 'cake.jpg'].map((key, i) => p.assets[key] || p.art + 'bay' + i + '.svg')
  return (
    <ul className="demo-photo-thumbnail-atom" style={p.pick ? { width: 128 } : undefined}>
      {photos.map((src, i) => (
        <li key={src}>
          <PhotoThumbnail
            src={src}
            selected={selected === i}
            label={p.text + ' ' + (i + 1)}
            theme={p.theme}
            onClick={() => set(p.pick && selected === i ? -1 : i)}
          />
        </li>
      ))}
    </ul>
  )
}

export function Print(p: Config) {
  return (
    <div className="demo-photo-scene">
      <PhotoPrint
        title={p.text}
        place={p.en ? 'Lakeside Camp' : '湖滨营地'}
        date={p.en ? 'May 16, 2026' : '2026年5月16日'}
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        width={630}
        height={337}
        animate={p.flag}
        flipIcon={p.assets['flip.svg']}
        src={p.pick ? p.art + 'bay' + (p.pick - 1) + '.svg' : p.assets['camp.jpg'] || p.art + 'bay0.svg'}
      />
    </div>
  )
}

export function Wheel(p: Config) {
  return (
    <div className="demo-photo-scene">
      <PhotoFrameWheel
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        animate={p.flag}
        marker={p.assets['marker.png']}
        textures={p.assets['marker.png'] ? p.assets : undefined}
      />
    </div>
  )
}

export function Loading(p: Config) {
  const [failed, set] = useState(p.flag)
  const [open, show] = useState(true)
  const [run, replay] = useState(0)
  const [progress, update] = useState(0)
  useEffect(() => {
    if (!open || failed || p.pick === 1) return
    const stall = p.pick === 2 && run === 0
    const start = performance.now()
    const tick = setInterval(() => {
      const elapsed = performance.now() - start
      const next = stall ? Math.min(30, (elapsed * 30) / 3500) : Math.min(100, elapsed / 60)
      update(next)
      if (next === 100 || elapsed >= 8000) {
        clearInterval(tick)
        set(stall)
      }
    }, 100)
    return () => clearInterval(tick)
  }, [open, failed, p.pick, run])
  const reset = () => {
    update(0)
    set(false)
    show(true)
    replay(run + 1)
  }
  const logo = p.assets['loader.svg']
  return open ? (
    <LoadingScene
      key={run}
      progress={p.pick === 1 ? p.value : progress}
      failed={failed}
      language={p.en ? 'en-US' : 'zh-CN'}
      theme={p.theme}
      artwork={p.assets['truck.png'] || p.art + 'loading.svg'}
      logo={logo && run ? logo + '?replay=' + run : logo}
      stillLogo={logo && logo + '#zoooo-loader-still'}
      icons={{ reload: p.assets.reload, exit: p.assets['exit.svg'], retry: p.assets['retry.svg'] }}
      tip={p.id.endsWith('no-copy') ? undefined : p.text}
      onExit={() => show(false)}
      onReload={reset}
    />
  ) : (
    <button className="scene-button" onClick={reset}>
      {p.en ? 'Replay' : '重新播放'}
    </button>
  )
}

export function Account(p: Config) {
  const [name, set] = useState(p.text)
  useEffect(() => set(p.text), [p.text])
  const profile = p.id === 'home-layout-profile'
  const [open, show] = useState(true)
  const [index, swap] = useState(p.value - 1)
  const [copied, copy] = useState(false)
  const [camera, change] = useState<'idle' | 'loading' | 'ready'>('idle')
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (open && p.id.endsWith('edit'))
      host.current?.querySelector<HTMLElement>('.zx-profile-edit')?.click()
  }, [open, p.id])
  useEffect(() => {
    if (camera !== 'loading') return
    const timer = setTimeout(() => change('ready'), 2200)
    return () => clearTimeout(timer)
  }, [camera])
  const src = p.art + 'pal' + index + '.svg'
  const art = p.assets
  const original = profile && index === 0 && !!art['portrait.png']
  if (!open)
    return (
      <div className={profile ? 'demo-home-entry' : undefined}>
        <ProfileAvatar
          src={original ? art['avatar.png'] : src}
          label={p.en ? 'View Profile' : '查看资料'}
          theme={p.theme}
          onClick={() => show(true)}
        />
      </div>
    )
  return (
    <div
      ref={host}
      style={
        profile
          ? { position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }
          : { position: 'relative', width: 540, height: 350, overflow: 'hidden', borderRadius: 16 }
      }
    >
      <ProfileCard
        theme={p.theme}
        name={name}
        userId={profile ? '6EEKBNNJW4' : 'ZOO123456'}
        language={p.en ? 'en-US' : 'zh-CN'}
        portrait={original ? art['portrait.png'] : src}
        art={
          profile && art['card.svg']
            ? {
                card: art['card.svg'],
                stickers: art['stickers.png'],
                copy: art['copy.svg'],
                edit: art['edit.svg'],
                barcode: art['barcode.svg'],
                camera: art['camera.svg'],
                loading: art['loading.svg']
              }
            : undefined
        }
        avatarState={profile ? camera : 'ready'}
        onAvatar={() =>
          profile ? change(camera === 'ready' ? 'idle' : 'loading') : swap((index + 1) % 4)
        }
        onSave={set}
        onDismiss={() => {
          show(false)
          copy(false)
        }}
        onCopy={(id) =>
          navigator.clipboard?.writeText(id).then(
            () => copy(true),
            () => copy(false)
          )
        }
      />
      {copied && (
        <div className="toast-preview-slot" style={{ zIndex: 3 }}>
          <Toast
            theme={p.theme}
            palette="component"
            notice={{ id: 'copy', text: p.en ? 'ID copied.' : '已复制 ID' }}
            onClose={() => copy(false)}
          />
        </div>
      )}
    </div>
  )
}

export function Phone(p: Config) {
  const [open, set] = useState(false)
  const art = p.assets
  return (
    <>
      <div className="demo-home-entry">
        <PhoneEntry
          label={p.text}
          theme={p.theme}
          onClick={() => set(!open)}
          art={
            art.phoneFrame
              ? {
                  frame: art.phoneFrame,
                  edge: art.phoneEdge,
                  screen: art.phoneScreen,
                  mask: art.phoneMask,
                  clock: art['clock.png'],
                  wallpaper: art['wallpaper.png']
                }
              : undefined
          }
        />
      </div>
      {open && (
        <output style={{ position: 'absolute', bottom: 12 }}>
          {p.en ? 'Triggered ' : '已触发'}「{p.text}」
        </output>
      )}
    </>
  )
}

export function Login(p: Config) {
  const [open, show] = useState(!p.id.endsWith('entry'))
  const [info, doc] = useState('')
  const [fresh, reset] = useState(false)
  if (!open)
    return (
      <div className="login-stage">
        <PlaygroundButton
          kind="process"
          placement="opener"
          theme={p.theme}
          onClick={() => {
            reset(true)
            show(true)
            doc('')
          }}
        >
          {p.en ? 'Log In / Sign Up' : '登录 / 注册'}
        </PlaygroundButton>
      </div>
    )
  return (
    <div className="login-stage">
      <LoginDialog
        brand={p.text}
        theme={p.theme}
        glass={p.glass}
        language={p.en ? 'en-US' : 'zh-CN'}
        initial={fresh ? {} : p.login}
        icons={p.assets}
        keyboardPreview={p.assets['keyboard.png']}
        providers={['Apple', 'Google'].map((name) => ({
          id: name,
          label: p.en ? 'Sign in with ' + name : '使用 ' + name + ' 登录',
          icon: p.assets[name.toLowerCase()] ? (
            <img alt="" draggable={false} src={p.assets[name.toLowerCase()]} />
          ) : (
            name[0]
          )
        }))}
        onProvider={(name) => doc(name + (p.en ? ' · Preview' : ' · 登录预览'))}
        onDocument={(id) =>
          doc(p.en ? id : { terms: '使用条款', data: '用户数据协议', privacy: '隐私政策' }[id])
        }
        onRequestCode={() => doc('')}
        verify={(_, digits) => digits === '654321'}
        onVerified={() => show(false)}
        onDismiss={() => show(false)}
      />
      {info && (
        <button
          className="scene-button"
          style={{ position: 'absolute', top: 0, right: 0, zIndex: 10 }}
          onClick={() => doc('')}
        >
          {info} ×
        </button>
      )}
    </div>
  )
}

export function Room(p: Config) {
  const [inside, set] = useState(false)
  const count = p.value + '/30'
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface demo-party-card-atom">
        <PartyRoomCard
          theme={p.theme}
          room={p.en ? 'Toast’s room' : 'Toast的房间'}
          title={p.text}
          cover={p.assets['lawn.png'] || p.art + 'bay0.svg'}
          badge={
            <PartyBadge status={(['waiting', 'playing', 'private'] as const)[p.pick]}>
              {(p.en ? ['Waiting', 'Playing', 'Private'] : ['等待中', '进行中', '私密'])[p.pick]}
            </PartyBadge>
          }
          capacity={
            <RoomCapacity
              count={count}
              label={(p.en ? 'Participants: ' : '人数 ') + count}
              icon={
                p.assets.participants && <img src={p.assets.participants} draggable={false} alt="" />
              }
            />
          }
          signal={<SignalStrength label={p.en ? 'Good signal' : '信号良好'} />}
          host={{
            name: 'Toast',
            avatar: p.assets['host.png'] || p.art + 'pal0.svg',
            portraitCrop: !!p.assets['host.png']
          }}
          onClick={() => set(!inside)}
        />
      </div>
      <p className="demo-party-atom-feedback" role="status">
        {inside && (p.en ? 'Room preview' : '已点按派对房卡片。')}
      </p>
    </div>
  )
}

export function Glass(p: Config) {
  const Panel = p.glass ? LiquidGlassPanel : GlassPanel
  return (
    <div className="glasscase">
      <Panel theme={p.theme} sampling={p.flag} palette="component">
        <div className="glasscopy">
          <small>Zoooo UI　/　{p.glass ? 'Liquid Glass' : 'Frosted Glass'}</small>
          <strong>{p.text}</strong>
        </div>
      </Panel>
    </div>
  )
}
