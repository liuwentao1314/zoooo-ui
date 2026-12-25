import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Button, Dialog, LiquidGlassSwitch, SelectionRing, Toast,
  type Notice, type ZuiConfirmationPreset
} from '@zoooo/react'
import '@zoooo/react/styles.css'
import { Coast, themes, type Design } from './Coast'
import './app.css'

const key = 'zoooo-ui:postcard'
const defaults: Design = { theme: 'day', stamp: true, sail: true }
const preset: ZuiConfirmationPreset = {
  schemaVersion: '1.0.0', component: 'confirmation', title: '保存这张明信片的设计？',
  actions: [
    { id: 'cancel', role: 'secondary', label: '再改改' },
    { id: 'save', role: 'primary', label: '确认保存' }
  ]
}

function readDesign(): Design {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (value && themes.some(item => item.id === value.theme) &&
        typeof value.stamp === 'boolean' && typeof value.sail === 'boolean') return value
  } catch { /* Storage can be disabled by the browser. */ }
  return defaults
}

function App() {
  const [design, setDesign] = useState(readDesign)
  const [open, setOpen] = useState(false)
  const [notice, notify] = useState<Notice | null>(null)
  const theme = themes.find(item => item.id === design.theme)!
  const items = themes.map(item => ({
    id: item.id, label: item.label, content: <span className="swatch" style={{ background: item.swatch }} />
  }))
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(design))
      notify({ id: String(Date.now()), text: '设计已保存到此浏览器' })
    } catch {
      notify({ id: String(Date.now()), text: '无法保存，请检查浏览器存储设置' })
    }
  }
  return <>
    <header className="mast">
      <div className="brand"><span aria-hidden="true">Z</span>Zoooo UI</div>
      <span className="stack">React <b>·</b> Vite <b>·</b> TypeScript</span>
    </header>
    <main>
      <figure className="postcard">
        <Coast design={design} />
        <figcaption>
          <strong>Cape Sol</strong>
          <span>THE COAST COLLECTION<small>NO. 0{themes.indexOf(theme) + 1} &nbsp; / &nbsp; {theme.name}</small></span>
        </figcaption>
      </figure>
      <section className="editor" aria-label="明信片设置">
        <h1>海岸明信片</h1>
        <div className="palette">
          <div>风景配色 <span>{theme.label}</span></div>
          <SelectionRing label="风景配色" value={design.theme} items={items}
            onChange={id => setDesign({ ...design, theme: id })} />
        </div>
        {(['stamp', 'sail'] as const).map(name => {
          const label = name === 'stamp' ? '显示邮戳' : '显示帆船'
          return <div className="row" key={name}>
            <span>{label}</span>
            <LiquidGlassSwitch label={label} compact checked={design[name]}
              onChange={checked => setDesign({ ...design, [name]: checked })} />
          </div>
        })}
        <div className="actions">
          <Button label="重置" variant="secondary" stretch onPress={() => setDesign(defaults)} />
          <Button label="保存设计" stretch onPress={() => setOpen(true)} />
        </div>
      </section>
    </main>
    <Dialog open={open} preset={preset} closeLabel="关闭" description="刷新或重新打开网页时，继续使用这份配色和装饰。"
      onEvent={event => {
        if (event.type === 'afterClose') return
        if (event.type === 'action' && event.id === 'save') save()
        setOpen(false)
      }} />
    <div className="notices">
      <Toast notice={notice} onClose={id => notify(old => old?.id === id ? null : old)} />
    </div>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
