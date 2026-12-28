import { useLayoutEffect, useRef } from 'react'
import { LiquidGlassPanel } from '@zoooo/react'
import { paintScene } from '../../playground/scene'

export default function GlassTile() {
  const source = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => paintScene(source.current!, true, true, false), [])
  return (
    <div className="mini-glass" aria-hidden="true">
      <canvas width={1280} height={760} ref={source} />
      <div>
        <LiquidGlassPanel source={source} theme="light" radius={16} live={false}>
          <div style={{ height: 52 }} />
        </LiquidGlassPanel>
      </div>
    </div>
  )
}
