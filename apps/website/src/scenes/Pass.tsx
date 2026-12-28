import * as React from 'react'
import { createPortal } from 'react-dom'
import { ProfileAvatar, ProfileCard, Toast, Dialog } from '@zoooo/react'
import type { Config } from '../catalog'

export function Pass(p: Config) {
  const { id, assets: a, en, theme } = p
  const visitor = id.includes('visitor')
  const piece =
    id === 'user-card-avatar-action'
      ? 'actions'
      : id === 'user-card-name'
        ? 'name'
        : id === 'user-card-id'
          ? 'identity'
          : id === 'user-card-portrait'
            ? 'portrait'
            : ''
  const [name, rename] = React.useState(p.text)
  const [open, show] = React.useState(true)
  const [more, expand] = React.useState(id.endsWith('-more'))
  const [notice, say] = React.useState('')
  const [camera, setCamera] = React.useState<'idle' | 'loading' | 'ready'>('idle')
  const [dialog, ask] = React.useState<'report' | 'block' | ''>('')
  const [reason, choose] = React.useState(-1)
  const [checking, review] = React.useState(false)
  const [friendState, send] = React.useState<'idle' | 'pending' | 'sent'>('idle')
  const [card, mount] = React.useState<HTMLElement | null>(null)
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => rename(p.text), [p.text])
  React.useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('.zx-profile') ?? null
    mount(el)
    if (!el) return
    if (id === 'user-card-edit') el.querySelector<HTMLElement>('.zx-profile-edit')?.click()
    if (piece) {
      el.removeAttribute('aria-modal')
      el.setAttribute('role', 'group')
    }
  }, [open, id])
  React.useLayoutEffect(() => {
    if (visitor) card?.setAttribute('aria-label', en ? 'Visitor card' : '访客名片')
  }, [visitor, card, en])
  React.useEffect(() => {
    if (camera !== 'loading') return
    const timer = setTimeout(() => setCamera('ready'), 2200)
    return () => clearTimeout(timer)
  }, [camera])
  React.useEffect(() => {
    if (friendState !== 'pending') return
    const timer = setTimeout(() => {
      send('sent')
      say(en ? 'Friend request sent' : '好友申请已发送')
    }, 220)
    return () => clearTimeout(timer)
  }, [friendState, en])
  const addFriend = () => send('pending')
  const close = () => {
    if (!piece) {
      show(false)
      expand(false)
    }
  }
  const icon = (key: string, fallback: string) =>
    a[key] ? <img alt="" draggable={false} src={a[key]} /> : fallback
  const friend = (
    <button
      className="zx-profile-avatar-action guest-add"
      disabled={friendState !== 'idle'}
      aria-busy={friendState === 'pending'}
      aria-label={
        friendState === 'sent'
          ? en
            ? 'Friend request sent'
            : '好友申请已发送'
          : friendState === 'pending'
            ? en
              ? 'Sending'
              : '申请中'
            : en
              ? 'Add friend'
              : '添加好友'
      }
      onClick={addFriend}
    >
      {friendState === 'idle'
        ? icon('friend', '＋')
        : friendState === 'sent'
          ? '✓'
          : icon('loading.svg', '…')}
    </button>
  )
  const cancel = () => {
    if (checking && dialog === 'report') {
      review(false)
      return
    }
    choose(-1)
    review(false)
    ask('')
  }
  if (!open)
    return (
      <ProfileAvatar
        src={a['avatar.png'] || p.art + 'pal0.svg'}
        label={en ? 'View profile' : '查看资料'}
        theme={theme}
        onClick={() => show(true)}
      />
    )
  const report = dialog === 'report'
  const reasons = en
    ? ['Inappropriate behavior', 'False information', 'I don’t like it']
    : ['不当行为', '虚假信息', '我不喜欢']
  return (
    <div
      className="pass-review"
      ref={ref}
      data-piece={piece || undefined}
      data-guest={visitor}
      data-overlay={!!dialog}
      onKeyDownCapture={(e) => {
        if (
          e.key === 'Escape' &&
          more &&
          !dialog &&
          !(e.target as Element).closest('[contenteditable]')
        ) {
          e.stopPropagation()
          expand(false)
        }
      }}
    >
      <ProfileCard
        theme={theme}
        name={name}
        userId={piece === 'identity' ? p.text : id === 'user-card-visitor' ? '6EEKBNN' : '6EEKBNNJW4'}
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
        avatarState={camera}
        onAvatar={() => setCamera(camera === 'ready' ? 'idle' : 'loading')}
        onSave={rename}
        onDismiss={close}
        onCopy={async (key) => {
          try {
            await navigator.clipboard.writeText(key)
            say(en ? 'ID copied' : '已复制 ID')
          } catch {
            say((en ? 'Copy ID manually ' : '请手动复制 ') + key)
          }
        }}
      />
      {card &&
        (visitor || piece === 'actions') &&
        createPortal(
          <>
            {friend}
            {visitor && (
              <div className="visitor-menu">
                {more && (
                  <div>
                    <button
                      aria-label={en ? 'Report' : '举报'}
                      onClick={() => {
                        say('')
                        ask('report')
                      }}
                    >
                      {icon('report', '!')}
                    </button>
                    <button
                      aria-label={en ? 'Block' : '屏蔽'}
                      onClick={() => {
                        say('')
                        ask('block')
                      }}
                    >
                      {icon('block', '⊘')}
                    </button>
                  </div>
                )}
                <button
                  aria-label={
                    more
                      ? en
                        ? 'Hide visitor actions'
                        : '收起访客操作'
                      : en
                        ? 'Visitor actions'
                        : '访客操作'
                  }
                  aria-expanded={more}
                  onClick={() => expand(!more)}
                >
                  {more ? icon('dismiss', '×') : icon('profile-more.svg', '•••')}
                </button>
              </div>
            )}
          </>,
          card
        )}
      {report && !checking && (
        <div
          className="report-cover"
          onClick={(e) => {
            if (e.currentTarget === e.target) cancel()
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation()
              cancel()
            }
          }}
        >
          <section
            className="report-reasons"
            role="dialog"
            aria-modal="true"
            data-tone={theme}
            aria-label={en ? 'Report reason' : '举报原因'}
          >
            <header>
              {en ? 'Why are you reporting?' : '举报原因？'}
              <button autoFocus onClick={cancel} aria-label={en ? 'Close' : '关闭'}>
                ×
              </button>
            </header>
            {reasons.map((text, i) => (
              <button key={text} aria-pressed={reason === i} onClick={() => choose(i)}>
                {text}
              </button>
            ))}
            {reason >= 0 && (
              <button className="report-next" onClick={() => review(true)}>
                {en ? 'Submit' : '提交'}
              </button>
            )}
          </section>
        </div>
      )}
      {dialog && (!report || checking) && (
        <Dialog
          inline
          open
          language={en ? 'en-US' : 'zh-CN'}
          preset={{
            schemaVersion: '1.0.0',
            component: 'confirmation',
            theme,
            material: 'solid',
            title: report
              ? en
                ? 'Submit report?'
                : '确认提交举报？'
              : en
                ? 'Block this player?'
                : '屏蔽此人？',
            initialFocus: 'cancel',
            actions: [
              { id: 'cancel', role: 'secondary', label: en ? 'Cancel' : '取消' },
              { id: 'ok', role: 'primary', label: en ? 'Confirm' : '确认' }
            ]
          }}
          artwork={<img alt="" src={a['warning.png'] || p.art + 'notice.svg'} />}
          closeLabel={en ? 'Close' : '关闭'}
          onBackdrop={cancel}
          onEvent={(e) => {
            if (e.type === 'afterClose') return
            if (e.type === 'action' && e.id === 'ok') {
              say(report ? (en ? 'Report submitted' : '已提交举报') : en ? 'Blocked' : '已屏蔽')
              expand(false)
              choose(-1)
              ask('')
              review(false)
            } else cancel()
          }}
        />
      )}
      {notice && (
        <div className="toast-preview-slot" style={{ zIndex: 30 }}>
          <Toast
            palette="component"
            theme={theme}
            notice={{ id: notice, text: notice }}
            onClose={() => say('')}
          />
        </div>
      )}
    </div>
  )
}
