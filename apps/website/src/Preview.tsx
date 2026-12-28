import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { LiquidGlassProvider, type LensStatus } from '@zoooo/react'
import { paintScene } from '../../playground/scene'
import '../../playground/controls.css'
import '../../playground/preview.css'

export function Preview({
  glass,
  color,
  stripes,
  panel,
  children
}: {
  glass: boolean
  panel: boolean
  color: boolean
  stripes: boolean
  children: ReactNode
}) {
  const scene = useRef<HTMLCanvasElement>(null)
  const [status, report] = useState<LensStatus>('loading')
  const draw = glass || color || panel
  useLayoutEffect(() => {
    if (draw) return paintScene(scene.current!, color, stripes)
  }, [draw, color, stripes])
  return (
    <>
      {draw && <canvas ref={scene} className="scene" aria-hidden="true" width={1280} height={760} />}
      <LiquidGlassProvider source={glass ? scene : undefined} onLensStatus={report}>
        {children}
      </LiquidGlassProvider>
      {glass && (status === 'unavailable' || status === 'off') && (
        <small
          role="status"
          style={{ position: 'absolute', bottom: 8, background: '#fff', color: '#20252e', padding: 6 }}
        >
          {status === 'off'
            ? '背景采样已关闭，当前显示备用面板。'
            : '当前环境无法渲染折射，请检查浏览器的硬件加速设置。'}
        </small>
      )}
    </>
  )
}
