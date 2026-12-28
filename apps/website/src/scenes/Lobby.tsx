import * as React from 'react'
import {
  PartyTabs,
  PlaygroundButton,
  PartyBadge,
  PartyRoomCard,
  RoomCapacity,
  SignalStrength,
  Toast
} from '@zoooo/react'
import { useDock, ScrollRail } from './Dock'
import type { Config } from '../catalog'

export function Lobby(p: Config & { onClose?: () => void }) {
  const { id, en, theme, assets: a } = p
  const [history, showHistory] = React.useState(id.startsWith('party-history'))
  const [tab, choose] = React.useState(
    id === 'party-my-parties' || id === 'party-lobby-countdown' ? '1' : '0'
  )
  const [filter, select] = React.useState(
    id.endsWith('-created') ? '1' : id.endsWith('-invites') ? '2' : '0'
  )
  const [closed, close] = React.useState(false)
  const [notice, say] = React.useState('')
  const startTime = id === 'party-lobby-countdown' ? p.value : 300
  const [seconds, tick] = React.useState(startTime)
  const [pull, stretch] = React.useState(0)
  const [refreshState, refresh] = React.useState<
    'idle' | 'loading' | 'simulating' | 'failure' | 'success'
  >('idle')
  const busy = refreshState === 'loading' || refreshState === 'simulating'
  const attempted = React.useRef(p.refreshAttempt)
  const dock = useDock()
  const viewport = React.useRef<HTMLDivElement>(null)
  const scrolls = React.useRef<Record<string, number>>({})
  const key = history ? 'history' + filter : tab
  const drag = React.useRef<{
    x: number
    y: number
    top: number
    scale: number
    distance: number
  } | null>(null)
  const suppress = React.useRef(false)
  const mine = !history && tab === '1'
  const countdown = p.flag && (id === 'party-lobby-countdown' || id === 'party-my-parties')
  const threshold = 36
  React.useLayoutEffect(() => {
    const el = viewport.current
    if (!el) return
    el.scrollTop = scrolls.current[key] || 0
    refresh('idle')
    stretch(0)
  }, [key, closed])
  React.useEffect(() => {
    tick(startTime)
    if (!countdown || closed || !startTime) return
    const end = Date.now() + startTime * 1000
    const timer = setInterval(() => {
      const t = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      tick(t)
      if (!t) clearInterval(timer)
    }, 1000)
    return () => clearInterval(timer)
  }, [startTime, countdown, closed, p.restartTimer])
  React.useEffect(() => {
    if (!p.refreshAttempt || attempted.current === p.refreshAttempt) return
    attempted.current = p.refreshAttempt
    if (busy) return
    if (key !== '0' || closed || viewport.current?.scrollTop) {
      say(en ? 'Return to the top of the lobby first' : '请回到大厅顶部后再试')
      return
    }
    const { distance, fail } = p.refreshAttempt
    if (distance < threshold) {
      say(en ? distance + ' px · Not triggered' : distance + ' px · 未触发刷新')
      return
    }
    say('')
    refresh(fail ? 'simulating' : 'loading')
  }, [p.refreshAttempt, key, busy, closed, en])
  React.useEffect(() => {
    if (refreshState === 'idle' || refreshState === 'failure') return
    const timer = setTimeout(
      () =>
        refresh(
          refreshState === 'simulating' ? 'failure' : refreshState === 'loading' ? 'success' : 'idle'
        ),
      refreshState === 'success' ? 950 : 700
    )
    return () => clearTimeout(timer)
  }, [refreshState])
  const tabs = history
    ? en
      ? ['All', 'Created', 'Invites', 'Recent']
      : ['全部', '我创建的', '收到邀请', '最近加入']
    : en
      ? ['Lobby', 'My Parties']
      : ['大厅', '我的派对']
  const rooms = mine ? [0, 3] : !history ? [0, 1, 2, 3] : [[0, 1, 2, 3], [0, 1], [3], [2]][+filter]
  const startRefresh = () => {
    if (viewport.current) viewport.current.scrollTop = 0
    refresh('loading')
  }
  const stop = () => {
    drag.current = null
    if (!busy) stretch(0)
  }
  const action = (kind: 'back' | 'create' | 'history') => {
    const label =
      kind === 'back'
        ? en
          ? 'Back to party list'
          : '返回派对列表'
        : kind === 'history'
          ? en
            ? 'History'
            : '历史派对'
          : en
            ? 'Create'
            : '创建'
    const icon = kind === 'back' ? a.partyBack : a.partyHistory
    return (
      <PlaygroundButton
        kind="party"
        action={kind}
        theme={theme}
        label={label}
        icon={icon ? <img alt="" src={icon} /> : kind === 'back' ? '‹' : '›'}
        onClick={() => {
          if (kind === 'create') say(en ? 'Create a party' : '已点选「创建」。')
          else {
            showHistory(kind === 'history')
          }
        }}
      />
    )
  }
  if (closed)
    return (
      <button className="review-reopen" onClick={() => close(false)}>
        {en ? 'Reopen' : '重新打开'}
      </button>
    )
  return (
    <div className="party-review" data-tone={theme} data-left={dock.left}>
      <button
        aria-label={en ? 'Close' : '关闭'}
        className="review-close"
        onClick={() => (p.onClose ? p.onClose() : close(true))}
      >
        {a.close ? <img alt="" src={a.close} /> : '×'}
      </button>
      <div className="party-window" style={dock.style}>
        <div className="review-grip" {...dock.handle}>
          {history && action('back')}
        </div>
        <div className="party-filters" data-history={history}>
          <PartyTabs
            items={tabs.map((label, i) => ({ id: String(i), label }))}
            value={history ? filter : tab}
            label={history ? (en ? 'History' : '历史派对') : en ? 'Party Lobby' : '派对大厅'}
            theme={theme}
            onChange={(value) => {
              ;(history ? select : choose)(value)
            }}
          >
            <div
              className="review-scroller"
              ref={viewport}
              onScroll={(e) => {
                scrolls.current[key] = e.currentTarget.scrollTop
              }}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0) return
                suppress.current = false
                const el = e.currentTarget
                drag.current = {
                  x: e.clientX,
                  y: e.clientY,
                  top: el.scrollTop,
                  scale: el.getBoundingClientRect().width / el.offsetWidth,
                  distance: 0
                }
              }}
              onPointerMove={(e) => {
                const d = drag.current
                if (!d || !e.isPrimary) return
                const dy = (e.clientY - d.y) / d.scale
                if (
                  !suppress.current &&
                  (Math.abs(dy) < 5 || Math.abs(e.clientY - d.y) < Math.abs(e.clientX - d.x))
                )
                  return
                e.currentTarget.setPointerCapture(e.pointerId)
                suppress.current = true
                e.currentTarget.scrollTop = d.top - dy
                d.distance = !history && !mine && d.top === 0 ? Math.max(0, dy) : 0
                if (!busy) stretch(d.distance)
              }}
              onClickCapture={(e) => {
                if (suppress.current && e.detail) {
                  e.stopPropagation()
                  suppress.current = false
                }
              }}
              onPointerUp={() => {
                const d = drag.current
                stop()
                if (d && d.distance >= threshold && !busy) startRefresh()
              }}
              onPointerCancel={stop}
              onLostPointerCapture={stop}
              onPointerLeave={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) stop()
              }}
            >
              <div className="party-list">
                {(pull > 0 || refreshState !== 'idle') && (
                  <div
                    className="party-feedback"
                    role="status"
                    style={pull ? { minHeight: Math.min(54, 24 + pull * 0.5) } : undefined}
                    data-state={pull ? (pull >= threshold ? 'ready' : 'pull') : refreshState}
                  >
                    {pull ? (
                      pull >= threshold ? (
                        en ? (
                          '↑ Release to refresh'
                        ) : (
                          '↑ 松开刷新'
                        )
                      ) : en ? (
                        '↓ Pull to refresh'
                      ) : (
                        '↓ 下拉刷新'
                      )
                    ) : busy ? (
                      <>
                        <span aria-hidden="true">↻</span>
                        {en ? 'Refreshing…' : '正在刷新…'}
                      </>
                    ) : refreshState === 'failure' ? (
                      <>
                        {en ? 'Refresh failed. List unchanged.' : '刷新失败，已保留原列表'}
                        <button className="retry-list" onClick={startRefresh}>
                          {en ? 'Retry' : '重试'}
                        </button>
                      </>
                    ) : en ? (
                      '✓ Up to date'
                    ) : (
                      '✓ 已更新'
                    )}
                  </div>
                )}
                {rooms.map((i) => {
                  const status = history
                    ? filter === '3'
                      ? 'recent'
                      : i < 2
                        ? 'created'
                        : 'invites'
                    : i
                      ? 'playing'
                      : 'waiting'
                  const badge = en
                    ? {
                        waiting: 'Waiting',
                        playing: 'Playing',
                        created: 'Created',
                        invites: 'Invites',
                        recent: 'Recent'
                      }
                    : {
                        waiting: '等待中',
                        playing: '进行中',
                        created: '我创建的',
                        invites: '收到邀请',
                        recent: '最近加入'
                      }
                  const title = (
                    en
                      ? ['Lawn Party', 'Picnic!', 'Beach Bonfire', 'Game Night']
                      : ['草坪派对', '一起野餐！', '海滩篝火', '游戏之夜']
                  )[i]
                  const count = mine ? (i ? '10/10' : '3/10') : [3, 28, 26, 28][i] + '/30'
                  const ge = 'Gegugugugugugugu'
                  const special = (mine && i === 3) || (history && i === 0) || i === 1
                  const host = special ? (mine ? ge : 'Gegugu') : i === 3 ? 'Leona' : 'Toast'
                  const avatar = special ? 'gegugu.jpg' : 'host.png'
                  return (
                    <PartyRoomCard
                      key={i}
                      theme={theme}
                      title={title}
                      room={
                        (special ? ge : ['Toast', ge, 'Chick Rick', 'Leona'][i]) +
                        (en ? '’s room' : '的房间')
                      }
                      badge={<PartyBadge status={status}>{badge[status]}</PartyBadge>}
                      cover={
                        a[
                          mine && i === 3
                            ? 'private-room.png'
                            : ['lawn', 'picnic', 'beach', 'game'][i] + '.png'
                        ] || p.art + 'bay' + i + '.svg'
                      }
                      capacity={
                        !history && (
                          <RoomCapacity
                            count={count}
                            label={(en ? 'Participants ' : '人数 ') + count}
                            icon={a.participants && <img src={a.participants} alt="" />}
                          />
                        )
                      }
                      signal={
                        !history && (
                          <SignalStrength
                            weaker={i === 2}
                            label={
                              i === 2
                                ? en
                                  ? 'Weak signal'
                                  : '信号一般'
                                : en
                                  ? 'Good signal'
                                  : '信号良好'
                            }
                          />
                        )
                      }
                      privacy={
                        mine &&
                        i === 3 && <PartyBadge status="private">{en ? 'Private' : '私密'}</PartyBadge>
                      }
                      countdown={
                        countdown && mine && i === 3
                          ? {
                              time:
                                Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0'),
                              caption: en ? 'Empty room · Closing in' : '房间无人 · 距关闭'
                            }
                          : undefined
                      }
                      host={{
                        name: host,
                        avatar: a[avatar] || p.art + 'pal' + i + '.svg',
                        portraitCrop: avatar === 'host.png' && !!a[avatar]
                      }}
                      onClick={() =>
                        say(
                          en
                            ? 'Selected ' + title
                            : '已点选「' +
                                (special ? ge : ['Toast', ge, 'Chick Rick', 'Leona'][i]) +
                                '的房间」。'
                        )
                      }
                    />
                  )
                })}
              </div>
            </div>
          </PartyTabs>
        </div>
        <ScrollRail target={viewport} label={en ? 'Parties' : '派对列表'} />
        {!history && (
          <>
            {action('history')}
            {action('create')}
          </>
        )}
      </div>
      {notice && (
        <div className="toast-preview-slot">
          <Toast
            theme={theme}
            palette="component"
            notice={{ id: notice, text: notice }}
            onClose={() => say('')}
          />
        </div>
      )}
    </div>
  )
}
