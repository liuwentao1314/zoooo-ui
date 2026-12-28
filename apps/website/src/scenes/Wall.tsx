import * as React from 'react'
import { PhotoFrameWheel, PhotoPrint, LiquidGlassPanel } from '@zoooo/react'
import type { Config } from '../catalog'

function wallMode(id: string) {
  return id === 'album-viewer-flow'
    ? 'album'
    : id === 'photo-wall-crop'
      ? 'crop'
      : id === 'photo-wall-edit'
        ? 'wall-edit'
        : 'wall'
}

// The isolated photo editor owns its WebGL renderer, file picker, gestures and crop state.
// Updating its presentation in place avoids losing a mounted frame or an unsaved edit.
export function Wall(p: Config) {
  const frame = React.useRef<HTMLIFrameElement>(null)
  const mode = wallMode(p.id)
  const lang = p.en ? 'en-US' : 'zh-CN'
  const initialLang = React.useRef(lang)
  const sync = () => {
    const root = frame.current?.contentDocument?.documentElement
    if (!root?.classList.contains('playground-photo')) return
    root.dataset.theme = p.theme
    root.ownerDocument.body.dataset.material = p.glass ? 'glass' : 'solid'
    if (root.dataset.previewLanguage !== lang) {
      root.dataset.previewLanguage = lang
      frame.current?.contentWindow?.dispatchEvent(new Event('zoooo-language'))
    }
  }
  React.useLayoutEffect(sync, [lang, p.theme, p.glass])
  React.useLayoutEffect(() => {
    const node = frame.current
    if (!node) return
    const drawerOpened = (e: Event) => {
      const { drawer } = (e as CustomEvent<{ drawer: HTMLElement }>).detail
      drawer.classList.add('scrolling-album', 'scrolling-demo')
      const add = drawer.querySelector<HTMLButtonElement>('.album-add')
      if (add) add.hidden = mode === 'crop' || mode === 'wall-edit'
    }
    node.addEventListener('photo-wall-drawer', drawerOpened)
    return () => node.removeEventListener('photo-wall-drawer', drawerOpened)
  }, [mode])
  if (!p.assets.sceneBase) return <WallExample {...p} />
  return (
    <iframe
      ref={frame}
      title={p.text}
      className="photo-editor"
      src={
        p.assets.sceneBase +
        'assets/photo-wall/index.html?playground=' +
        mode +
        '&lang=' +
        initialLang.current
      }
      onLoad={(e) => {
        sync()
        const doc = e.currentTarget.contentDocument!
        doc.documentElement.style.setProperty('--stage-background', 'linear-gradient(#cecece,#f6f7f8)')
        const dialog = doc.getElementById('remove-dialog')
        const inner = dialog?.querySelector('.dialog-content')
        if (dialog && inner) {
          dialog.classList.add('dialog-card')
          dialog.replaceChildren(...inner.children)
          dialog.querySelector('.remove-close')?.setAttribute('data-close-icon', '')
          dialog
            .querySelector('.remove-choices [data-action="dismiss-remove"]')
            ?.setAttribute('data-action-variant', 'secondary')
          dialog.querySelector('[data-action="remove"]')?.setAttribute('data-action-variant', 'primary')
        }
        e.currentTarget.contentWindow?.dispatchEvent(new Event('photo-wall-preview-start'))
      }}
    />
  )
}

// Portable version for hosts without the optional room assets.
function WallExample(p: Config) {
  const { en, theme } = p
  const [mode, setMode] = React.useState(wallMode(p.id))
  const [index, select] = React.useState(0)
  const [pos, move] = React.useState({ x: 0, y: 0 })
  const [zoom, scale] = React.useState(1)
  const [crop, setCrop] = React.useState({ x: 0, y: 0, zoom: 1 })
  const [mounted, hang] = React.useState(mode === 'wall-edit')
  const [frame, choose] = React.useState('mulberry-gloss')
  const drag = React.useRef({ x: 0, y: 0 })
  const album = p.id === 'album-viewer-flow',
    edit = mode === 'wall-edit',
    cropping = mode === 'crop',
    room = mode === 'wall' || mode === 'album'
  const src = p.art + 'bay' + index + '.svg'
  const language = en ? 'en-US' : 'zh-CN'
  const reset = () => {
    move({ x: 0, y: 0 })
    scale(1)
  }
  return (
    <div className="wall-sample">
      {room && (
        <button className="wall-options" onClick={() => setMode('select')}>
          {album ? p.text : en ? 'Add a photo' : '添加照片'}
        </button>
      )}
      {!room && (
        <button
          className="review-close"
          onClick={() => {
            if (edit) hang(true)
            setMode(album ? 'album' : 'wall')
          }}
        >
          ×
        </button>
      )}
      {mode === 'select' && (
        <>
          <div className="wall-grid">
            {p.glass && <LiquidGlassPanel theme={theme} radius={28} />}
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                aria-pressed={i === index}
                onClick={() => {
                  select(i)
                  if (!album) {
                    reset()
                    setMode('crop')
                  }
                }}
              >
                <img src={p.art + 'bay' + i + '.svg'} alt={(en ? 'Photo ' : '照片 ') + (i + 1)} />
              </button>
            ))}
          </div>
          {album && (
            <div className="wall-detail">
              <PhotoPrint
                title={p.text}
                theme={theme}
                language={language}
                width={400}
                height={222}
                src={src}
                place={p.text}
              />
            </div>
          )}
        </>
      )}
      {(cropping || edit || (mounted && room)) && (
        <div
          className="wall-paper"
          data-active={edit}
          style={{
            left: cropping ? 188 : 267,
            transform: cropping ? '' : 'translate(' + pos.x + 'px,' + pos.y + 'px) scale(' + zoom + ')',
            borderColor: frame.includes('gold')
              ? '#b69b45'
              : frame.includes('mulberry')
                ? '#641316'
                : '#73593e'
          }}
          onPointerDown={(e) => {
            if (room) {
              setMode('wall-edit')
              return
            }
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              move({
                x: Math.max(-140, Math.min(140, e.clientX - drag.current.x)),
                y: Math.max(-66, Math.min(66, e.clientY - drag.current.y))
              })
          }}
        >
          <img
            alt={p.text}
            src={src}
            draggable={false}
            style={{
              transform:
                'translate(' +
                (cropping ? pos.x : crop.x) +
                'px,' +
                (cropping ? pos.y : crop.y) +
                'px) scale(' +
                (cropping ? zoom : crop.zoom) +
                ')'
            }}
          />
        </div>
      )}
      {cropping && (
        <PhotoFrameWheel theme={theme} language={language} defaultValue={frame} onChange={choose} />
      )}
      {(edit || cropping) && (
        <div className="wall-tools">
          <input
            type="range"
            aria-label={en ? 'Zoom' : '缩放'}
            min={cropping ? 1 : 0.5}
            max={cropping ? 3 : 1.4}
            step={0.05}
            value={zoom}
            onChange={(e) => scale(Number(e.target.value))}
          />
          {edit && (
            <button
              onClick={() => {
                hang(false)
                setMode('wall')
              }}
            >
              {en ? 'Remove' : '取下'}
            </button>
          )}
          <button
            onClick={() => {
              if (cropping) {
                setCrop({ ...pos, zoom })
                reset()
                setMode('wall-edit')
              } else {
                hang(true)
                setMode('wall')
              }
            }}
          >
            {en ? 'Done' : cropping ? '完整相框' : '完成'}
          </button>
        </div>
      )}
    </div>
  )
}
