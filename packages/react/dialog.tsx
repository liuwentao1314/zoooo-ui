import { useId, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Button } from './index.js'
import { resolveDialog, type Translate } from './actions.js'
import type { ZuiActionEvent, ZuiAfterCloseEvent, ZuiConfirmationPreset, ZuiDismissEvent, ZuiTheme } from './protocol.js'

export interface ConfirmationProps {
  preset: ZuiConfirmationPreset
  open: boolean
  busy?: boolean
  message?: string
  description?: ReactNode
  artwork?: ReactNode
  /** Use the enclosing stage for positioning and focus, leaving its controls usable. */
  inline?: boolean
  onBackdrop?: () => void
  language?: string
  closeLabel: string
  translate?: Translate
  onEvent: (event: ZuiActionEvent | ZuiDismissEvent | ZuiAfterCloseEvent) => void
  glass?: ComponentType<{ theme?: ZuiTheme, sampling?: boolean, children: ReactNode }>
  sampling?: boolean
}

let locks = 0
let previousOverflow = ''
function lockScroll() {
  if (!locks++) {
    previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
  }
  return () => { if (!--locks) document.documentElement.style.overflow = previousOverflow }
}

export function ConfirmationDialog(props: ConfirmationProps) {
  return <DialogFrame {...props} count={2} />
}

/** Internal entry for the separately gated three-action extension. */
export function DialogFrame({ preset, open, busy, message, closeLabel, translate, onEvent,
  glass: Glass, sampling, count, inline=false, artwork, description, onBackdrop, language }: ConfirmationProps & { count: 2 | 3 }) {
  const { title, actions, initialFocus } = resolveDialog(preset, translate, count)
  const label = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const first = useRef<HTMLButtonElement>(null)
  const root = useRef<HTMLElement | null>(null)
  const notify = useRef(onEvent)
  const [mounted, setMounted] = useState(open)
  const [theme, setTheme] = useState<ZuiTheme>('light')
  const finished = useRef(false)
  useLayoutEffect(() => { notify.current = onEvent })
  useLayoutEffect(() => {
    if (open && !mounted) setMounted(true)
    if (open || !mounted) return
    const timer = setTimeout(() => {
      finished.current = true
      setMounted(false)
    }, inline || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 150)
    return () => clearTimeout(timer)
  }, [open, mounted, inline])
  useLayoutEffect(() => {
    if (!mounted || !dialog.current) {
      if (finished.current) {
        finished.current = false
        notify.current({ type: 'afterClose' })
      }
      return
    }
    const node = dialog.current
    const trigger = document.activeElement
    root.current = trigger instanceof HTMLElement ? trigger : null
    setTheme(trigger?.closest('[data-zui-theme]')?.getAttribute('data-zui-theme') === 'dark' ? 'dark' : 'light')
    const unlock = inline ? undefined : lockScroll()
    if (inline) node.show()
    else node.showModal()
    first.current?.focus({ preventScroll: true })
    return () => {
      node.close()
      unlock?.()
      if (root.current?.isConnected) root.current.focus({ preventScroll: true })
      root.current = null
    }
  }, [mounted, inline])
  useLayoutEffect(() => {
    if (!inline && open && mounted && !busy && !dialog.current?.contains(document.activeElement)) first.current?.focus()
  }, [open, mounted, busy, Glass, inline])
  if (!mounted || typeof document === 'undefined') return null
  const blocked = !!busy || !open
  const dismiss = (reason: ZuiDismissEvent['reason']) => {
    if (!blocked) onEvent({ type: 'dismiss', reason })
  }
  const content = <div className="zui-body">
    <div className="zui-dialog-head">
      <div aria-hidden="true" className="zui-artwork">{artwork ??
        <svg viewBox="0 0 46 46" width="46" height="46"><circle cx="23" cy="23" r="22" fill="#ffba47"/>
          <path d="M23 12v13m0 7v1" stroke="#fff" strokeWidth="5" strokeLinecap="round"/></svg>}</div>
      <button className="zui-close" type="button" disabled={blocked} aria-label={closeLabel}
        onClick={() => dismiss('closeButton')}/>
    </div>
    <div className="zui-dialog-copy">
      <h2 id={label}>{title}</h2>
      {description && <div id={label+'-description'}>{description}</div>}
      {message && <p role="status">{message}</p>}
    </div>
    <div className="zui-actions" data-stack={count > 2 || actions.some(a =>
      Array.from(a.label).reduce((n, c) => n + (/[^\x00-\xff]/.test(c) ? 2 : 1), 0) > 14) || undefined}>
      {actions.map(a => <Button key={a.id} stretch ref={a.id === initialFocus ? first : undefined}
        variant={a.role} label={a.label} disabled={blocked || a.disabled}
        onPress={() => onEvent({ type: 'action', id: a.id })} />)}
    </div>
  </div>
  const tone = preset.theme ?? theme
  const element=<dialog ref={dialog} lang={language} data-inline={inline||undefined}
    aria-describedby={description?label+'-description':undefined}
    onMouseDown={e=>{if(count===3&&e.target===e.currentTarget)e.preventDefault()}}
    onClick={e=>{if(!blocked&&count===2&&e.target===e.currentTarget)onBackdrop?.()}} aria-labelledby={label} aria-busy={!!busy}
    className="zui-dialog" data-zui-theme={tone} data-exit={!open || undefined}
    onCancel={e => { e.preventDefault(); dismiss('escape') }}
    onKeyDown={e => {
      if (inline && e.key==='Escape') { e.preventDefault(); dismiss('escape'); return }
      if (inline || e.key !== 'Tab') return
      const buttons = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled'))
      if (!buttons.length) { e.preventDefault(); return }
      if (document.activeElement === (e.shiftKey ? buttons[0] : buttons.at(-1))) {
        e.preventDefault()
        ;(e.shiftKey ? buttons.at(-1) : buttons[0])?.focus()
      }
    }}>
    <div className="zui-dialog-card">
    {preset.material === 'glass' && Glass
      ? <Glass theme={tone} sampling={sampling}>{content}</Glass>
      : <div className="zui-solid" data-surface={preset.material === 'glass' ? 'fallback' : 'solid'}
        data-reason={preset.material === 'glass' ? 'missing-adapter' : undefined}>{content}</div>}
    </div>
  </dialog>
  return inline ? element : createPortal(element,document.body)
}
