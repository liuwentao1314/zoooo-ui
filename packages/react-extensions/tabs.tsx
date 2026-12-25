import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { mountTabLens, type TabLens } from './optics/glass-lens.js'
import { LiquidGlassPanel, usePanelMaterial, type PanelProps, paintPanel, useLensStatus, type Backdrop } from './lens.js'
import type { LensStatus } from './switch.js'

type Tab = 0|1
export interface SegmentedTabsProps extends PanelProps {
  selected:Tab
  onChange:(next:Tab)=>void
  labels:[string,string]
  panels:[ReactNode,ReactNode]
  label?:string
  source?:Backdrop
  optics?:boolean
  resetOnSwitch?:boolean
  onLensStatus?:(status:LensStatus)=>void
}

export function SegmentedTabs({selected,onChange,labels,panels,label,source,theme,glass=false,
    optics=true,resetOnSwitch=false,onLensStatus}:SegmentedTabsProps){
  const id=useId()
  const {material}=usePanelMaterial({glass,theme})
  const scene=useRef<HTMLCanvasElement>(null)
  const surface=useRef<HTMLCanvasElement>(null)
  const handle=useRef<TabLens|null>(null)
  const previous=useRef(selected)
  const {generation,status,report,lost}=useLensStatus(optics,onLensStatus)

  useLayoutEffect(()=>{
    const canvas=surface.current!,row=canvas.parentElement!
    // The original lens takes two textures: the panel patch and the actual tab ink.
    // Keep this controller alive across selections so release retains spring velocity.
    const controller=mountTabLens(canvas,send=>{
      if(source?.current)return send(source.current)
      const backdrop=scene.current!
      send(paintPanel(backdrop.parentElement!,backdrop).image)
    },{
      enabled:optics,onLost:lost,directionalDrag:true,immediateReducedMotion:true,
      backdropTint:'rgb(255 255 255 / 42%)',restingAlpha:0,
      matchLabelOpacity:true,restingLabelColor:()=>getComputedStyle(row).color
    })
    handle.current=controller
    report(!optics?'off':controller.available?'ready':'unavailable')
    return ()=>{handle.current=null;controller.dispose()}
  },[source,optics,generation,lost,report])

  useLayoutEffect(()=>{ handle.current?.refresh() },[labels[0],labels[1],material,theme])
  useLayoutEffect(()=>{
    if(previous.current===selected)return
    previous.current=selected
    const root=scene.current!.parentElement!
    root.querySelectorAll('[role=tabpanel]').forEach((p,i)=>{
      p.toggleAttribute('data-entering',i===selected)
      if(resetOnSwitch&&i===selected)p.scrollTop=0
    })
    handle.current?.sync()
  },[selected,resetOnSwitch])

  function choose(next:Tab){
    if(next===selected)return
    onChange(next)
    surface.current!.parentElement!.querySelectorAll('button')[next]?.focus({preventScroll:true})
  }
  return <div className="zx-segments" data-material={material} data-theme={theme}>
    {material==='liquid'&&<LiquidGlassPanel radius={24} theme={theme}/>}
    <canvas className="zx-tab-scene" aria-hidden="true" ref={scene}/>
    <div className="zx-tabs" role="tablist" aria-label={label}>
      <span className="zx-thumb" data-glass-highlight="" aria-hidden="true"/>
      <canvas className="zx-tab-lens" data-live={status==='ready'} aria-hidden="true" ref={surface}/>
      {([0,1] as const).map(i=><button key={i} type="button" role="tab" id={id+i}
        aria-controls={id+'p'+i} aria-selected={i===selected} tabIndex={i===selected?0:-1}
        onClick={()=>choose(i)} onKeyDown={e=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
          e.preventDefault()
          choose(e.key==='Home'?0:e.key==='End'?1:i===0?1:0)
        }}><span className="tab-title">{labels[i]}</span></button>)}
    </div>
    {panels.map((body,i)=><article className="zx-tab-panel" key={i} role="tabpanel"
      aria-labelledby={id+i} id={id+'p'+i} hidden={selected!==i} tabIndex={0}>{body}</article>)}
  </div>
}
