import * as React from 'react'

// Keep both the floating controls and the scroll rail anchored to the same edge.
export function useDock() {
  const [left, setLeft] = React.useState(false)
  const [dx, move] = React.useState(0)
  const timer = React.useRef<number>(0)
  const down = React.useRef<{ x: number; scale: number; active: boolean } | undefined>(undefined)
  const clear = () => {
    window.clearTimeout(timer.current)
    down.current = undefined
    move(0)
  }
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const handle: React.HTMLAttributes<HTMLDivElement> = {
    onPointerDown: (e) => {
      if (!e.isPrimary || e.button !== 0 || (e.target as Element).closest('button')) return
      const element = e.currentTarget
      element.setPointerCapture(e.pointerId)
      down.current = {
        x: e.clientX,
        scale: element.getBoundingClientRect().width / element.offsetWidth,
        active: false
      }
      timer.current = window.setTimeout(() => {
        if (down.current) down.current.active = true
      }, 350)
    },
    onPointerMove: (e) => {
      const d = down.current
      if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return
      const distance = (e.clientX - d.x) / d.scale
      if (d.active) move(distance)
      else if (Math.abs(distance) > 8) clear()
    },
    onPointerUp: (e) => {
      if (down.current?.active && Math.abs(e.clientX - down.current.x) > 36 * down.current.scale)
        setLeft(e.clientX < down.current.x)
      clear()
    },
    onLostPointerCapture: clear,
    onPointerCancel: clear,
    onDoubleClick: (e) => {
      if (!(e.target as Element).closest('button')) setLeft(!left)
    }
  }
  return {
    left,
    handle,
    style: {
      transform: 'translateX(' + dx + 'px)',
      transition: dx ? 'none' : 'left .28s ease, transform .22s ease'
    }
  }
}

export function ScrollRail({
  target,
  label,
  onSeek
}: {
  onSeek?: () => void
  target: React.RefObject<HTMLDivElement | null>
  label: string
}) {
  const [state, set] = React.useState({ ratio: 1, progress: 0 })
  const grab = React.useRef(0)
  React.useLayoutEffect(() => {
    const el = target.current!
    const measure = () => {
      const max = el.scrollHeight - el.clientHeight
      const progress = max > 0 ? Math.max(0, Math.min(1, el.scrollTop / max)) : 0
      set({ ratio: el.clientHeight / Math.max(1, el.scrollHeight), progress })
      el.dataset.start = String(progress === 0)
      el.dataset.end = String(!max || progress === 1)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    observer.observe(el.firstElementChild!)
    el.addEventListener('scroll', measure)
    measure()
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', measure)
    }
  }, [target])
  if (state.ratio >= 1) return null
  const size = Math.max(0.18, state.ratio)
  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    onSeek?.()
    const b = e.currentTarget.getBoundingClientRect()
    const el = target.current!
    el.scrollTop =
      (((e.clientY - b.top) / b.height - grab.current) / (1 - size)) *
      (el.scrollHeight - el.clientHeight)
  }
  return (
    <div
      className="review-rail"
      role="scrollbar"
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(state.progress * 100)}
      tabIndex={0}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        const b = e.currentTarget.getBoundingClientRect()
        grab.current =
          e.target === e.currentTarget
            ? size / 2
            : (e.clientY - b.top) / b.height - state.progress * (1 - size)
        seek(e)
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) seek(e)
      }}
      onKeyDown={(e) => {
        const el = target.current!
        const pos: Record<string, number> = {
          Home: 0,
          End: el.scrollHeight,
          ArrowDown: el.scrollTop + 32,
          ArrowUp: el.scrollTop - 32,
          PageUp: el.scrollTop - el.clientHeight,
          PageDown: el.scrollTop + el.clientHeight
        }
        if (e.key in pos) {
          onSeek?.()
          e.preventDefault()
          el.scrollTop = pos[e.key]
        }
      }}
    >
      <i style={{ height: size * 100 + '%', top: state.progress * (1 - size) * 100 + '%' }} />
    </div>
  )
}
