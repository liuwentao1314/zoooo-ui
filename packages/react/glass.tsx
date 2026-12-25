import { useLayoutEffect, useRef, useState, type RefObject, type ReactNode } from 'react'
import type { ZuiTheme } from './protocol.js'

type Scene = RefObject<HTMLCanvasElement | null>

// Opt-in for compositors that expose backdrop-filter but skip it in a native top layer.
// Use the host's actual canvas, including the area around the panel for the blur kernel.
function LiveBlur({ source }: { source: Scene }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  useLayoutEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let frame = 0, drawn = false
    function paint() {
      const scene = source.current
      const bounds = scene?.getBoundingClientRect(), dest = canvas.getBoundingClientRect()
      const valid = !!(scene?.width && scene.height && bounds?.width && bounds.height && dest.width && dest.height)
      if (scene && bounds && valid && ctx) {
        const w = Math.ceil(dest.width), h = Math.ceil(dest.height)
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
        ctx.clearRect(0, 0, w, h)
        ctx.drawImage(scene, bounds.left - dest.left, bounds.top - dest.top, bounds.width, bounds.height)
      }
      if (drawn !== valid) { drawn = valid; setReady(valid) }
      frame = requestAnimationFrame(paint)
    }
    paint()
    return () => cancelAnimationFrame(frame)
  }, [source])
  return <canvas aria-hidden="true" className="zui-backdrop" data-ready={ready} ref={ref}/>
}

/** Reports the requested sampling path. The host verifies the resulting pixels. */
export function GlassPanel({ theme = 'light', palette = 'scene', sampling = true, source, children }: {
  theme?: ZuiTheme, palette?: 'component' | 'scene', sampling?: boolean, source?: Scene, children: ReactNode
}) {
  const supported = typeof CSS !== 'undefined' && (source ? CSS.supports("filter", "blur(1px)") : CSS.supports('backdrop-filter', 'blur(1px)') ||
    CSS.supports('-webkit-backdrop-filter', 'blur(1px)'))
  const reason = !sampling ? 'sampling-disabled' : !supported ? 'filter-unavailable' : undefined
  const live = !reason && source
  return <div data-live-blur={live ? true : undefined} className="zui-glass" data-surface={reason ? 'fallback' : 'glass'} data-reason={reason}
    data-tint={theme} data-palette={palette} data-zui-theme={palette==='scene'?'dark':theme}>{live && <LiveBlur source={live}/>}{children}</div>
}
