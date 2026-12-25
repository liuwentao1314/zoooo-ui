import { useLayoutEffect, useRef, useState, type Ref } from 'react'
import type { ZuiActionRole, ZuiPressEvent, ZuiTheme } from './protocol.js'

export interface ButtonProps {
  label: string
  variant?: ZuiActionRole
  theme?: ZuiTheme
  disabled?: boolean
  stretch?: boolean
  ref?: Ref<HTMLButtonElement>
  onPress: (event: ZuiPressEvent) => void
}

/** The native button owns activation, focus and the fixed hit area. Only its face animates. */
export function Button({ label, variant = 'primary', disabled, theme, stretch, ref, onPress }: ButtonProps) {
  const pointer = useRef<number | null>(null)
  const cancelled = useRef(false)
  const [held, setHeld] = useState(false)
  const reset = () => {
    cancelled.current = pointer.current !== null
    pointer.current = null
    setHeld(false)
  }
  const inside = (el: HTMLButtonElement, x: number, y: number) => {
    const r = el.getBoundingClientRect()
    return x >= r.left && y >= r.top && x < r.right && y < r.bottom
  }
  return <button ref={ref} type="button" className="zui-action" disabled={disabled}
    data-tone={variant} data-theme={theme} data-stretch={stretch || undefined} data-held={held || undefined}
    onPointerDown={e => {
      if (disabled || !e.isPrimary || e.button !== 0) return
      cancelled.current = false
      pointer.current = e.pointerId
      e.currentTarget.setPointerCapture(e.pointerId)
      setHeld(true)
    }}
    onMouseDown={e => {
      // WebKit blurs an already focused button on mouse down, cancelling a second press.
      if (e.button === 0 && document.activeElement === e.currentTarget) e.preventDefault()
    }}
    onPointerMove={e => {
      if (pointer.current === e.pointerId) setHeld(inside(e.currentTarget, e.clientX, e.clientY))
    }}
    onPointerUp={e => {
      if (pointer.current !== e.pointerId) return
      cancelled.current = !inside(e.currentTarget, e.clientX, e.clientY)
      pointer.current = null
      setHeld(false)
    }}
    onLostPointerCapture={e => { if (pointer.current === e.pointerId) reset() }}
    onPointerCancel={reset} onBlur={reset}
    onKeyDown={e => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.repeat) e.preventDefault()
        else setHeld(true)
      }
    }}
    onKeyUp={() => setHeld(false)}
    onClick={e => {
      if (disabled || (e.detail && cancelled.current)) return
      // WebKit clears focus on mouse down. Restore it after activation, before opening a modal.
      e.currentTarget.focus({ preventScroll: true })
      onPress({ type: 'press' })
    }}><span>{label}</span></button>
}

// Paired actions follow Playground review/actions.js. Measure the actual fallback
// font instead of guessing a character limit or shrinking long labels.
export function ActionPair({cancel,confirm,theme,disabled,pressed,hit,onCancel,onConfirm}:{
  theme?:ZuiTheme
  cancel:string; confirm:string; disabled?:boolean; pressed?:boolean; hit?:boolean
  onCancel:ButtonProps['onPress']; onConfirm:ButtonProps['onPress']
}){
  const group=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    const row=group.current!
    let active=true
    function fit(){
      if(!active||!row.clientWidth)return
      const style=getComputedStyle(row)
      const available=row.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)
      const column=(available-parseFloat(style.columnGap))/2
      const stack=Array.from(row.querySelectorAll('button > span')).some(face=>{
        const probe=face.cloneNode(true) as HTMLElement
        probe.className='zui-probe'
        face.parentNode!.appendChild(probe)
        const overflow=probe.offsetWidth>column
        probe.remove()
        return overflow
      })
      row.toggleAttribute('data-stack',stack)
      if(hit){
        const first=row.querySelector('button')!
        row.style.setProperty('--zui-hit','"'+first.offsetWidth+' × '+first.offsetHeight+' px"')
      }
    }
    const observer=new ResizeObserver(fit)
    observer.observe(row)
    fit()
    document.fonts.ready.then(fit)
    return ()=>{active=false;observer.disconnect()}
  },[cancel,confirm,hit])
  return <div className="zui-pair" data-zui-theme={theme} ref={group} data-pressed={pressed||undefined} data-hit={hit||undefined}>
    <Button stretch theme={theme} variant="secondary" label={cancel} onPress={onCancel}/>
    <Button stretch theme={theme} label={confirm} disabled={disabled} onPress={onConfirm}/>
  </div>
}
