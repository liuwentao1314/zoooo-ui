import * as React from 'react'
import {
  PhotoPrint,
  PhotoThumbnail,
  PlaygroundButton,
  Dialog,
  Toast,
  LiquidGlassPanel
} from '@zoooo/react'
import { useDock, ScrollRail } from './Dock'
import type { Config } from '../catalog'
const shots = [
  ['camp', 'Camp Selfie', 'Lakeside Camp', '2026-05-16', 630],
  ['roof', 'Rooftop Breeze', 'Old Town Rooftop', '2026-05-24', 686],
  ['cake', 'Strawberry Cake', 'Corner Café', '2026-06-07', 480],
  ['river', 'Riverside Walk', 'Riverside Path', '2026-06-21', 705],
  ['wheel', 'Night at the Fair', 'Starlight Amusement Park', '2026-07-11', 562],
  ['cat', 'Rainy Day Cat', 'The Windowsill at Home', '2026-07-19', 475],
  ['forest', 'Forest Stream', 'Firefly Forest', '2026-08-08', 2048],
  ['moon', 'Moonlit Garden', 'Wisteria Garden', '2026-08-23', 2048],
  ['hills', 'Moonlit Hills', 'Moonlit Hills', '2026-09-05', 2048]
] as const
type PrintData = {
  src: string
  title: string
  place: string
  date: string
  width: number
  height: number
}

export function Album(p: Config) {
  const { assets: a, en, theme } = p
  const railOnly = p.id === 'vertical-scrollbar'
  const base = a.sceneBase && a.sceneBase + 'assets/photo-wall/assets/'
  const [photos, setPhotos] = React.useState<PrintData[]>(() =>
    shots.map(([name, title, place, date, width], i) => ({
      src: a[name + '.jpg'] || (base ? base + name + '.jpg' : p.art + 'bay' + (i % 4) + '.svg'),
      title,
      place,
      date,
      width,
      height: i < 6 ? 337 : 1148
    }))
  )
  const [selected, select] = React.useState(railOnly ? -1 : 0)
  const [compact, fold] = React.useState(false)
  const [remove, confirm] = React.useState(false)
  const [open, show] = React.useState(true)
  const [notice, say] = React.useState('')
  const dock = useDock()
  const chooser = React.useRef<HTMLInputElement>(null)
  const viewport = React.useRef<HTMLDivElement>(null)
  const urls = React.useRef(new Set<string>())
  React.useEffect(() => {
    const set = urls.current
    return () => {
      set.forEach((src) => URL.revokeObjectURL(src))
      set.clear()
    }
  }, [])
  const touch = React.useRef<{ x: number; y: number } | null>(null)
  const scrollTop = React.useRef(0)
  React.useEffect(() => {
    const el = viewport.current
    if (!el || !railOnly || !p.scrollDemo) return
    select(-1)
    el.scrollTo({
      top: el.scrollTop ? 0 : el.scrollHeight,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  }, [p.scrollDemo, railOnly])
  React.useLayoutEffect(() => {
    if (open && viewport.current) viewport.current.scrollTop = scrollTop.current
  }, [open])
  const photo = photos[selected]
  const add = async (files: File[]) => {
    const fresh: PrintData[] = []
    for (const file of files) {
      const img = new Image()
      const src = URL.createObjectURL(file)
      urls.current.add(src)
      img.src = src
      try {
        await img.decode()
      } catch {
        URL.revokeObjectURL(src)
        urls.current.delete(src)
        say(en ? 'Cannot read image' : '无法读取图片')
        continue
      }
      if (!urls.current.has(src)) return
      fresh.push({
        src,
        title: file.name,
        place: file.name,
        date: new Date(file.lastModified).toISOString().slice(0, 10),
        width: img.naturalWidth,
        height: img.naturalHeight
      })
    }
    if (fresh.length) {
      setPhotos((old) => [...fresh, ...old])
      select((previous) => (previous < 0 ? previous : previous + fresh.length))
      fold(false)
      viewport.current?.scrollTo(0, 0)
    }
  }
  const save = () => {
    if (p.flag) {
      say(en ? 'Could not save photo' : '保存照片失败')
      return
    }
    const link = document.createElement('a')
    link.href = photo.src
    link.download = photo.title
    link.click()
    say(en ? 'Photo saved' : '照片已保存')
  }
  const removeSelected = () => {
    if (urls.current.delete(photo.src)) URL.revokeObjectURL(photo.src)
    setPhotos(photos.filter((x) => x !== photo))
    select(Math.min(selected, photos.length - 2))
  }
  const icon = (name: string, alt: string) =>
    base ? <img src={base + 'album/' + name + '.svg'} alt="" draggable={false} /> : alt
  const lang = en ? 'en-US' : 'zh-CN'
  if (!open)
    return (
      <button
        className="review-reopen"
        onClick={() => {
          select(photos.length ? 0 : -1)
          fold(false)
          show(true)
        }}
      >
        {en ? 'Open album' : '打开相册'}
      </button>
    )
  return (
    <div className="album-review" data-left={dock.left} data-tone={theme}>
      {!railOnly && (
        <button
          className="review-close"
          aria-label={en ? 'Close album' : '关闭相册'}
          onClick={() => {
            scrollTop.current = p.id === 'album-add-scroll' ? (viewport.current?.scrollTop ?? 0) : 0
            show(false)
          }}
        >
          {a.close ? <img src={a.close} alt="" /> : '×'}
        </button>
      )}
      <div className="album-window" style={dock.style} data-material={p.glass ? 'liquid' : 'solid'}>
        {p.glass && <LiquidGlassPanel theme={theme} radius={28} />}
        <div className="review-grip" {...dock.handle}>
          {p.text}
        </div>
        <div
          className="review-scroller"
          ref={viewport}
          onWheel={(e) => {
            if (!e.ctrlKey && Math.abs(e.deltaY) > Math.abs(e.deltaX)) fold(true)
          }}
          onTouchStart={(e) => {
            const t = e.touches[0]
            touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
          }}
          onTouchMove={(e) => {
            const start = touch.current
            if (!start || e.touches.length !== 1) return
            const dy = Math.abs(e.touches[0].clientY - start.y)
            if (dy >= 12 && dy > Math.abs(e.touches[0].clientX - start.x)) {
              fold(true)
              touch.current = null
            }
          }}
          onTouchEnd={() => {
            touch.current = null
          }}
          onTouchCancel={() => {
            touch.current = null
          }}
        >
          <div className="album-grid">
            {!photos.length && <p role="status">{en ? 'No photos' : '暂无照片'}</p>}
            {photos.map(({ src }, i) => (
              <div key={src + '-' + i}>
                <PhotoThumbnail
                  theme={theme}
                  src={src}
                  selected={selected === i}
                  label={(en ? 'Photo ' : '照片 ') + (i + 1)}
                  onClick={() => select(i)}
                />
              </div>
            ))}
          </div>
        </div>
        <ScrollRail target={viewport} label={p.text} onSeek={() => fold(true)} />
        {!railOnly && (
          <div className="album-tool">
            <PlaygroundButton
              kind="album-add"
              theme={theme}
              language={lang}
              compact={compact}
              onExpand={() => fold(false)}
              onAdd={() => chooser.current?.click()}
              icon={a['album-add.svg'] ? <img src={a['album-add.svg']} alt="" /> : '＋'}
            />
            <input
              hidden
              ref={chooser}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => {
                void add(Array.from(e.target.files ?? []))
                e.target.value = ''
              }}
            />
          </div>
        )}
      </div>
      {photo && (
        <div
          className="album-view"
          style={
            {
              '--photo-width': Math.min(406, (244 * photo.width) / photo.height) + 'px'
            } as React.CSSProperties
          }
        >
          {railOnly && (
            <button
              className="review-close"
              aria-label={en ? 'Close photo' : '关闭照片'}
              onClick={() => select(-1)}
            >
              {a.close ? <img src={a.close} alt="" /> : '×'}
            </button>
          )}
          <PhotoPrint
            {...photo}
            date={new Date(photo.date + 'T12:00:00').toLocaleDateString(lang, {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
            theme={theme}
            language={lang}
            flipIcon={a['flip.svg']}
            animate
          />
          <button
            className="album-trash"
            aria-label={en ? 'Delete photo' : '删除照片'}
            onClick={() => confirm(true)}
          >
            {icon('delete-photo', '×')}
          </button>
          <button className="album-save" aria-label={en ? 'Save photo' : '保存照片'} onClick={save}>
            {icon('save-photo', '↓')}
          </button>
        </div>
      )}
      {remove && (
        <Dialog
          inline
          open
          language={lang}
          artwork={<img alt="" src={a['warning.png'] || p.art + 'notice.svg'} />}
          preset={{
            schemaVersion: '1.0.0',
            component: 'confirmation',
            theme,
            material: 'solid',
            title: en ? 'Delete this photo from the album?' : '从相册中删除这张照片？',
            initialFocus: 'cancel',
            actions: [
              { id: 'cancel', role: 'secondary', label: en ? 'Cancel' : '取消' },
              { id: 'delete', role: 'primary', label: en ? 'Delete' : '删除' }
            ]
          }}
          closeLabel={en ? 'Close' : '关闭'}
          onBackdrop={() => confirm(false)}
          onEvent={(e) => {
            if (e.type === 'action' && e.id === 'delete') removeSelected()
            if (e.type !== 'afterClose') confirm(false)
          }}
        />
      )}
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
