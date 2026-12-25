import { useEffect, useLayoutEffect, useRef, type PointerEvent } from 'react'
import type { View } from './optics/switch-engine.js'
import { paintPanel, type Backdrop } from './lens.js'

// Playground, room-tools/vendor/liquid-glass/switch.js and pa/eo in
// playground-CkjeuaCO.js. Keep the same optical units, springs and pointer rules.
// React owns checked. The renderer owns only the transient position and pressure.
const unit = 24 / 60
const knob = {w:18 / unit, h:18 / unit}
const heldLens = {w:81 * 1.55, h:51 * 1.55}
const travel = 20
type Gesture = {id:number; x:number; y:number; start:number; axis?:'x'|'y'}
export type LensStatus = 'loading'|'ready'|'unavailable'|'off'
export interface LiquidGlassSwitchProps {
  label:string
  ariaLabel?:string
  checked:boolean
  onChange:(checked:boolean)=>void
  /** A composited, origin-clean canvas for custom backdrops. */
  source?:Backdrop
  compact?:boolean
  optics?:boolean
  onLensStatus?:(status:LensStatus)=>void
}

function drawBackdrop(bg:CanvasRenderingContext2D, canvas:HTMLCanvasElement,
    button:HTMLButtonElement, backdrop:HTMLCanvasElement, source?:Backdrop){
  const frame = canvas.getBoundingClientRect()
  const image = source?.current
  if(image && image.width && image.height){
    const area = image.getBoundingClientRect()
    bg.drawImage(image,area.left-frame.left,area.top-frame.top,area.width,area.height)
  }else{
    // The reference composites its panel at device resolution first. Sampling
    // the gradient straight into the small lens would change edge pixels.
    const panel=button.closest<HTMLElement>('.zx-panel')??button.parentElement!
    const {image,rect}=paintPanel(panel,backdrop)
    if(image.width&&image.height)bg.drawImage(image,rect.left-frame.left,rect.top-frame.top,rect.width,rect.height)
  }
  const rect = button.getBoundingClientRect(), style = getComputedStyle(button)
  bg.fillStyle = style.backgroundColor
  bg.beginPath()
  bg.roundRect(rect.left-frame.left,rect.top-frame.top,rect.width,rect.height,parseFloat(style.borderRadius))
  bg.fill()
}

export function LiquidGlassSwitch({label,ariaLabel,checked,onChange,source,compact, optics=true,onLensStatus}:LiquidGlassSwitchProps){
  const button = useRef<HTMLButtonElement>(null)
  const track = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef<View|null>(null)
  const gesture = useRef<Gesture|null>(null)
  const drag = useRef<number|null>(null)
  const key = useRef(false)
  const skipClick = useRef(false)
  const notify = useRef(onLensStatus)
  useLayoutEffect(()=>{notify.current=onLensStatus;view.current?.invalidate()})

  useEffect(()=>{
    const surface=track.current!, layer=canvas.current!, row=button.current!
    let disposed=false, probe=0, ready=false
    const status=(value:LensStatus)=>{
      if(disposed)return
      layer.dataset.live=String(value==='ready')
      surface.toggleAttribute('data-painted',value==='ready')
      notify.current?.(value)
    }
    function cancel(){
      if(gesture.current)skipClick.current=true
      gesture.current=null
      key.current=false
      drag.current=null
      view.current?.invalidate()
    }
    const backdrop=document.createElement('canvas')
    const position={x:Number(row.getAttribute('aria-checked')==='true'),v:0},press={x:0,v:0}
    async function mount(){
      const {getGlassRuntime,stepSpring,PRESS,pressedLens,sliderOptics,scaleOptics,drawTrack,saturate} =
        await import('./optics/switch-engine.js')
      if(disposed)return
      const runtime=await getGlassRuntime()
      if(disposed)return
      const optical={...scaleOptics(sliderOptics,heldLens.h/120),refraction:26,cornerRadius:999}
      const spec={
        width:44+120*unit,height:(60+50+130)*unit,unit,cursorLight:true,lensOnly:true,
        step(dt:number,reduced:boolean){
          const target=drag.current ?? Number(row.getAttribute('aria-checked')==='true')
          const held=!!gesture.current||key.current
          let moving=false, swelling=false
          if(reduced){
            position.x=target; position.v=0; press.x=Number(held); press.v=0
          }else{
            const travelling=drag.current===null&&Math.abs(position.x-target)>.08
            moving=stepSpring(position,target,drag.current===null?15:40,drag.current===null ? .7 : 1,dt)
            swelling=stepSpring(press,Number(held||travelling),PRESS.omega,PRESS.zeta,dt)
          }
          surface.style.setProperty('--switch-progress',String(saturate(position.x)))
          surface.toggleAttribute('data-lensing',held||moving||swelling)
          return moving||swelling||!!(held&&source?.current&&!reduced)
        },
        draw(bg:CanvasRenderingContext2D){
          drawBackdrop(bg,layer,row,backdrop,source)
          const style=getComputedStyle(row)
          drawTrack(bg,{x:60*unit,y:80*unit,length:44,height:60*unit,fillEnd:60*unit+44,
            track:style.getPropertyValue('--switch-off').trim()||'#ffffff36',
            accent:style.getPropertyValue('--zx-selected').trim()||'#00BF6F',fillOpacity:saturate(position.x)})
          const lens=pressedLens(press.x,knob,heldLens,1,optical)
          const x=60+3/unit+knob.w/2+position.x*travel/unit
          // Do not hide the white knob until the original renderer has painted a lens.
          if(!ready&&!probe)probe=requestAnimationFrame(()=>{
            probe=0
            if(disposed||layer.width<=2)return
            const pixel=layer.getContext('2d')?.getImageData(layer.width*x*unit/spec.width,layer.height/3,1,1)
            if(pixel?.data[3]){ready=true;status('ready')}
          })
          return {...lens,x,y:80,stretchX:1,stretchY:1,shiftX:0,frostCenter:'#ffffff',frostEdge:'#e9ebef'}
        }
      }
      const next=await runtime.createView(layer,()=>spec)
      if(disposed)next.dispose()
      else {view.current=next;next.invalidate()}
    }
    window.addEventListener('blur',cancel)
    status(optics?'loading':'off')
    if(optics)mount().catch(error=>{
      if(!disposed){status('unavailable');console.warn('Switch lens unavailable',error)}
    })
    return ()=>{
      disposed=true
      window.removeEventListener('blur',cancel)
      cancelAnimationFrame(probe)
      view.current?.dispose()
      view.current=null
      surface.removeAttribute('data-painted')
      surface.removeAttribute('data-lensing')
      surface.style.removeProperty('--switch-progress')
    }
  },[optics,source])

  function move(e:PointerEvent){
    const g=gesture.current
    if(!g||g.id!==e.pointerId)return 0
    const dx=e.clientX-g.x,dy=e.clientY-g.y
    if(!g.axis&&Math.max(Math.abs(dx),Math.abs(dy))>=4)g.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'
    if(g.axis==='x'){
      drag.current=Math.max(0,Math.min(1,g.start+dx/travel))
      view.current?.invalidate()
    }
    return dx
  }
  function release(e:PointerEvent){
    const g=gesture.current
    if(!g||g.id!==e.pointerId)return
    const up=e.type==='pointerup',dx=up?move(e):0
    skipClick.current=!up||!!g.axis
    gesture.current=null
    drag.current=null
    if(up&&g.axis==='x'&&(g.start?-dx:dx)>=6&&Number(checked)===g.start)onChange(!checked)
    view.current?.invalidate()
  }
  function releaseKey(){key.current=false;view.current?.invalidate()}
  return <button ref={button} type="button" className="zx-switch" role="switch" aria-label={ariaLabel??label}
    aria-checked={checked} data-compact={compact||undefined}
    onPointerDownCapture={()=>{if(!gesture.current)skipClick.current=false}}
    onClick={e=>{
      if(!skipClick.current||(!e.detail&&!(e.nativeEvent as globalThis.PointerEvent).pointerType))onChange(!checked)
      skipClick.current=false
    }}
    onKeyDown={e=>{
      if(e.key===' '||e.key==='Enter'){
        if(e.repeat)e.preventDefault()
        key.current=true
        view.current?.invalidate()
      }
    }} onKeyUp={releaseKey} onBlur={releaseKey}>
    {!compact&&<span>{label}</span>}
    <span className="zx-track" ref={track} aria-hidden="true" onPointerDown={e=>{
      if(!e.isPrimary||e.button!==0||gesture.current)return
      gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,start:Number(checked)}
      e.currentTarget.setPointerCapture(e.pointerId)
      view.current?.invalidate()
    }} onPointerMove={move} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
      <span className="zx-knob"/><canvas ref={canvas}/>
    </span>
  </button>
}
