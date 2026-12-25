import { createContext, useContext, useCallback, useState, useLayoutEffect, useRef, type RefObject, type ReactNode } from 'react'
import type { LensStatus } from './switch.js'
import { liquidMaterial } from './optics/glass-lens.js'
import { getGlassEngine, type GlassView } from './optics/tabs-engine.js'

export type Backdrop = RefObject<HTMLCanvasElement | null>

type GlassScene = { source?:Backdrop; onLensStatus?:(status:LensStatus)=>void }
const SceneContext=createContext<GlassScene>({})

/** Share a readable canvas with liquid surfaces, including portalled dialogs.
 * Omitting the scene preserves the original frosted sidebar and tab material. */
export function LiquidGlassProvider({children,source,onLensStatus}:GlassScene & {children:ReactNode}){
  return <SceneContext.Provider value={{source,onLensStatus}}>{children}</SceneContext.Provider>
}

export type PanelProps={glass?:boolean; theme?:'light'|'dark'}
export function usePanelMaterial({glass,theme}:PanelProps){
  const {source}=useContext(SceneContext)
  const material=glass?(source?'liquid':'glass'):'solid'
  return {material,lightInk:material==='glass'||theme==='dark'}
}

export function SwitchCard({children,glass,theme}:PanelProps & {children:ReactNode}){
  const {material}=usePanelMaterial({glass,theme})
  return <div className="zx-switch-card" data-material={material} data-theme={theme}>
    {material==='liquid'&&<LiquidGlassPanel radius={24} theme={theme}/>}
    {children}
  </div>
}

// Snapshot the Playground panel in device pixels before taking a patch for a control.
export function paintPanel(panel:HTMLElement,backdrop:HTMLCanvasElement){
  const rect=panel.getBoundingClientRect()
  // Nested knobs must refract the already painted panel under the finger.
  const lens=panel.querySelector<HTMLCanvasElement>(':scope > .zx-liquid-panel[data-live=true] > canvas')
  if(lens)return {image:lens,rect:lens.getBoundingClientRect()}
  const base=getComputedStyle(panel).backgroundColor
  const stage=panel.closest('[data-zui-stage]')
  const colors=stage&&panel.closest<HTMLElement>('[data-material]')?.dataset.material==='glass'
    ?getComputedStyle(stage).backgroundImage.match(/rgba?\([^)]+\)/g):null
  const ratio=window.devicePixelRatio
  const y=stage?rect.top-stage.getBoundingClientRect().top:0
  const width=Math.round(panel.clientWidth*ratio),height=Math.round(panel.clientHeight*ratio)
  const stamp=[width,height,base,colors,y,stage?.clientHeight].join('|')
  if(backdrop.dataset.stamp!==stamp){
    backdrop.width=width
    backdrop.height=height
    const ctx=backdrop.getContext('2d')!
    if(colors?.length===2&&stage){
      const gradient=ctx.createLinearGradient(0,-y*ratio,0,(stage.clientHeight-y)*ratio)
      gradient.addColorStop(0,colors[0])
      gradient.addColorStop(1,colors[1])
      ctx.fillStyle=gradient
      ctx.fillRect(0,0,width,height)
    }
    ctx.fillStyle=base
    ctx.fillRect(0,0,width,height)
    backdrop.dataset.stamp=stamp
  }
  return {image:backdrop,rect}
}

// The shared offscreen WebGL context is discarded by Playground on loss. Reattach
// only mounted views to its replacement, keeping keyboard/pointer input available.
export function useLensStatus(enabled:boolean,onStatus?:(status:LensStatus)=>void){
  const [generation,retry]=useState(0)
  const [status,setStatus]=useState<LensStatus>('loading')
  const timer=useRef<number|undefined>(undefined)
  const callback=useRef(onStatus)
  callback.current=onStatus
  const report=useCallback((value:LensStatus)=>{
    setStatus(value)
    callback.current?.(value)
  },[])
  const lost=useCallback(()=>{
    report('unavailable')
    clearTimeout(timer.current)
    timer.current=window.setTimeout(()=>retry(x=>x+1),800)
  },[report])
  useLayoutEffect(()=>()=>clearTimeout(timer.current),[enabled])
  return {generation,status,report,lost}
}

export interface LiquidGlassPanelProps {
  /** Origin-clean canvas aligned with the rendered background in the same viewport. */
  source?:Backdrop
  children?:ReactNode
  theme?:'light'|'dark'
  radius?:number
  sampling?:boolean
  /** Set to false for a still backdrop. */
  live?:boolean
  onLensStatus?:(status:LensStatus)=>void
}

export function LiquidGlassPanel({source:override,children,theme='light',radius=34,sampling=true,live=true,onLensStatus}:LiquidGlassPanelProps){
  const scene=useContext(SceneContext)
  const source=override??scene.source
  const surface=useRef<HTMLCanvasElement>(null)
  const {generation,status,report,lost}=useLensStatus(sampling,onLensStatus??scene.onLensStatus)
  useLayoutEffect(()=>{
    if(!sampling){report('off');return}
    if(!source){report('unavailable');return}
    const engine=getGlassEngine(),canvas=surface.current!,panel=canvas.parentElement!
    const ctx=canvas.getContext('2d')
    if(!engine||!ctx){report('unavailable');return}
    let ready:boolean|undefined
    const pad=32
    const view:GlassView={
      canvas,ctx,visible:true,dirty:true,choices:false,
      step:(_,still)=>view.visible&&live&&!still,
      lens(){
        const image=source.current
        const box=panel.getBoundingClientRect(),area=image?.getBoundingClientRect()
        // CSS transforms during entry and docking affect screen sampling only.
        // Keep the canvas texture in layout pixels to avoid scaling it twice.
        const w=panel.clientWidth,h=panel.clientHeight
        if(!image||!image.width||!image.height||!area?.width||!area.height||!w||!h||!box.width||!box.height){
          if(ready!==false){ready=false;report('unavailable')}
          return null
        }
        // Register the source in logical lens coordinates. The engine accounts
        // for devicePixelRatio and the additional reach of the reflection pass.
        const paint=(layer:CanvasRenderingContext2D)=>{
          const sx=w/box.width,sy=h/box.height
          layer.drawImage(image,(area.left-box.left)*sx+pad,(area.top-box.top)*sy+pad,area.width*sx,area.height*sy)
          if(panel.dataset.tint==='dark'){
            layer.fillStyle='rgb(9 15 34 / 54%)'
            layer.fillRect(0,0,w+pad*2,h+pad*2)
          }
        }
        // Same optics as glass-lens.js at full pressure, in panel CSS units.
        return {
          left:-pad,top:-pad,width:w+2*pad,height:h+2*pad,
          cx:pad+w/2,cy:pad+h/2,hx:w/2,hy:h/2,radius:Math.min(radius,w/2,h/2),unit:1,bodyX:0,
          screenX:box.left+box.width/2,screenY:box.top+box.height/2,cursorLight:true,pointerLight:true,
          ...liquidMaterial(1,paint),
          reflection:{height:h,paint}
        }
      },
      drawn(){if(!ready){ready=true;report('ready')}},
      lost
    }
    const refresh=()=>{view.dirty=true;engine.wake()}
    // A reduced-motion scene may still change through a dock, user drag or repaint.
    const moves=new MutationObserver(refresh)
    moves.observe(panel,{attributes:true,attributeFilter:['data-tint']})
    if(panel.parentElement)moves.observe(panel.parentElement,{attributes:true,attributeFilter:['data-dock-side','style']})
    const image=source.current
    image?.addEventListener('zui-redraw',refresh)
    const size=new ResizeObserver(refresh)
    size.observe(panel)
    if(image)size.observe(image)
    const viewport=new IntersectionObserver(([entry])=>{
      view.visible=entry.isIntersecting
      if(view.visible)refresh()
    })
    viewport.observe(panel)
    window.addEventListener('scroll',refresh,true)
    report('loading')
    engine.add(view)
    return ()=>{
      moves.disconnect()
      image?.removeEventListener('zui-redraw',refresh)
      size.disconnect()
      viewport.disconnect()
      window.removeEventListener('scroll',refresh,true)
      engine.remove(view)
    }
  },[source,radius,sampling,live,generation,lost,report])
  return <div className="zx-liquid-panel" data-surface="liquid" data-tint={theme} data-live={status==='ready'} data-status={status} style={{borderRadius:radius}}>
    <canvas className="zx-panel-lens" aria-hidden="true" ref={surface}/>
    {children}
  </div>
}
