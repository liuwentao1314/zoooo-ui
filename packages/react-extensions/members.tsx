import {useLayoutEffect, useRef, useState, useId, type ReactNode, type PointerEvent as ReactPointerEvent} from 'react'
import {LiquidGlassPanel, usePanelMaterial, type PanelProps} from './lens.js'
import {MemberAvatar} from './controls.js'
import {LiquidGlassSwitch} from './switch.js'

type Side='left'|'right'
export interface Member {
  id:string
  name:string
  avatar:string
  crop?:'chick-rick'|'leona'|'chip'
}
export interface MemberSidebarProps extends PanelProps {
  members:readonly Member[]
  capacity:number
  grid?:boolean
  onMember?:(id:string)=>void
  title:string
  side:Side
  onSideChange:(side:Side)=>void
  onRemove:(id:string)=>void
  onDismiss:()=>void
  onAdd:()=>void
  labels:{back:string;add:string;remove:(name:string)=>string;more:(name:string)=>string}
  icons?:{back:string; more:string; backGlass?:string; moreGlass?:string; remove:string; add:string}
}

// Interaction and motion from Playground, compact-sidebar-member-list.
// Leave the sequence and membership with the host. The list owns only disclosure.
function MemberRow({member,open,expand,remove,icons,labels,lightInk}:{
  member:Member;open:boolean;expand:(show:boolean)=>void;remove:()=>void;lightInk:boolean
} & Pick<MemberSidebarProps,'icons'|'labels'>){
  const id=useId()
  const item=useRef<HTMLDivElement>(null)
  const more=useRef<HTMLButtonElement>(null)
  const gesture=useRef<{id:number;x:number;y:number;start:number;dragging:boolean}|null>(null)
  const suppress=useRef(false)
  function finish(e:ReactPointerEvent){
    const g=gesture.current
    if(!g||g.id!==e.pointerId)return
    gesture.current=null
    if(!g.dragging)return
    suppress.current=true
    if(e.type==='pointerup'){
      const distance=g.x-e.clientX
      expand(g.start?distance> -30:distance>=30)
    }
    item.current!.removeAttribute('data-dragging')
    item.current!.style.removeProperty('--reveal')
  }
  return <div ref={item} className="zx-member-item" data-open={open||undefined} onKeyDown={e=>{
    if(open&&e.key==='Escape'){
      e.stopPropagation()
      e.preventDefault()
      expand(false)
      more.current?.focus({preventScroll:true})
    }
  }}>
    <div className="zx-member-row" onPointerDown={e=>{
      if(!e.isPrimary||e.button!==0)return
      suppress.current=false
      gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,start:Number(open),dragging:false}
    }} onPointerMove={e=>{
      const g=gesture.current
      if(!g||g.id!==e.pointerId)return
      const dx=e.clientX-g.x,dy=e.clientY-g.y
      if(!g.dragging){
        if(Math.max(Math.abs(dx),Math.abs(dy))<6)return
        if(Math.abs(dy)>=Math.abs(dx)){gesture.current=null;return}
        e.currentTarget.setPointerCapture(e.pointerId)
        if(!g.start)expand(false)
        g.dragging=true
        item.current!.dataset.dragging=''
      }
      item.current!.style.setProperty('--reveal',String(Math.max(0,Math.min(1,g.start-dx/60))))
    }} onPointerLeave={()=>{if(!gesture.current?.dragging)gesture.current=null}}
    onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}
    onClickCapture={e=>{
      if(suppress.current&&e.detail){e.stopPropagation();e.preventDefault()}
      suppress.current=false
    }}>
      <span className="zx-member-identity">
        <MemberAvatar src={member.avatar} crop={member.crop}/>
        <span>{member.name}</span>
      </span>
      <button ref={more} type="button" className="zx-icon" data-icon="more" aria-expanded={open}
        aria-controls={id} aria-label={labels.more(member.name)} onClick={()=>expand(!open)}>
        {icons?<img alt="" src={lightInk&&icons.moreGlass||icons.more} draggable={false}/>:'•••'}
      </button>
    </div>
    <div className="zx-member-actions">
      <button type="button" id={id} className="zx-icon" data-icon="remove" inert={!open}
        aria-label={labels.remove(member.name)} onClick={()=>{if(open)remove()}}>
        {icons?<img alt="" src={icons.remove} draggable={false}/>:'−'}
      </button>
    </div>
  </div>
}

// A press held for 350 ms starts docking. Movement of 8 px before that
// cancels docking, so a row swipe or a scroll can keep the gesture.
function useDock(side:Side,onSideChange:MemberSidebarProps['onSideChange']){
  const panel=useRef<HTMLElement>(null)
  const zone=useRef<HTMLDivElement>(null)
  const update=useRef(onSideChange)
  useLayoutEffect(()=>{update.current=onSideChange})
  useLayoutEffect(()=>{
    const card=panel.current!,stage=card.parentElement!,drop=zone.current!
    const header=card.querySelector('header')!
    const abort=new AbortController(),signal=abort.signal
    const center=()=>{const r=card.getBoundingClientRect();return r.left+r.width/2}
    const opposite=side==='right'?'left':'right'
    let gesture:{id:number;x:number;y:number;origin:number;dragging:boolean}|undefined
    let timer=0,anim:Animation|undefined,ignoreClick=false
    const interactive='button,a,input,textarea,select,[role="button"],[contenteditable]'
    function outline(){
      if(!gesture?.dragging)return
      const w=card.offsetWidth,h=card.offsetHeight,unit=stage.clientWidth/874
      drop.style.width=w+'px'
      drop.style.height=h+'px'
      drop.style.setProperty('--dock-outline-unit',String(unit))
      drop.querySelector('svg')!.setAttribute('viewBox',[0,0,w,h].join(' '))
      const rect=drop.querySelector('rect')!
      for(const [key,value] of Object.entries({x:2*unit,y:2*unit,width:w-4*unit,height:h-4*unit}))
        rect.setAttribute(key,String(value))
    }
    function matches(e:PointerEvent){
      const g=gesture!, r=drop.getBoundingClientRect(),dx=e.clientX-g.x
      const x=g.origin+dx
      return x>=r.left&&x<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&
        (side==='right'?-dx:dx)>=16
    }
    function settle(from:number,to:Side){
      anim?.cancel()
      if(to!==side){
        card.dataset.dockSide=to
        update.current(to)
      }
      const distance=from-center()
      if(Math.abs(distance)<1||matchMedia('(prefers-reduced-motion: reduce)').matches)return
      anim=card.animate([{translate:distance+'px'},{translate:'0px'}],{
        duration:240,easing:'cubic-bezier(.22,1.4,.36,1)'})
    }
    function end(e?:PointerEvent){
      if(!gesture||e&&gesture.id!==e.pointerId)return
      clearTimeout(timer)
      const commit=gesture.dragging&&e?.type==='pointerup'&&matches(e)
      const g=gesture
      gesture=undefined
      if(!g.dragging)return
      ignoreClick=true
      const from=center()
      if(card.hasPointerCapture(g.id))card.releasePointerCapture(g.id)
      drop.removeAttribute('data-visible')
      stage.removeAttribute('data-docking')
      card.removeAttribute('data-dragging')
      card.style.removeProperty('translate')
      settle(from,commit?opposite:side)
    }
    card.addEventListener('pointerdown',e=>{
      ignoreClick=false
      if(gesture||!e.isPrimary||e.button!==0||(e.target as Element).closest(interactive))return
      const g=gesture={id:e.pointerId,x:e.clientX,y:e.clientY,origin:0,dragging:false as boolean}
      timer=window.setTimeout(()=>{
        if(!card.getClientRects().length||gesture!==g){end();return}
        anim?.cancel()
        g.origin=center()
        g.dragging=true
        drop.dataset.side=opposite
        drop.removeAttribute('data-ready')
        outline()
        drop.dataset.visible=''
        card.dataset.dragging=''
        stage.dataset.docking=''
        card.setPointerCapture(g.id)
      },350)
    },{signal})
    window.addEventListener('pointermove',e=>{
      if(!gesture||gesture.id!==e.pointerId)return
      const dx=e.clientX-gesture.x
      if(!gesture.dragging){
        if(Math.hypot(dx,e.clientY-gesture.y)>=8)end()
        return
      }
      card.style.translate=dx+'px'
      drop.toggleAttribute('data-ready',matches(e))
    },{signal})
    for(const name of ['pointerup','pointercancel','lostpointercapture'] as const)
      window.addEventListener(name,end,{capture:true,signal})
    window.addEventListener('blur',()=>end(),{signal})
    window.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&gesture){e.preventDefault();e.stopPropagation();end()}
    },{capture:true,signal})
    card.addEventListener('contextmenu',e=>{if(gesture)e.preventDefault()},{signal})
    card.addEventListener('click',e=>{
      if(ignoreClick&&e.detail){ignoreClick=false;e.preventDefault();e.stopPropagation()}
    },{capture:true,signal})
    header.addEventListener('keydown',e=>{
      if(e.target!==header||!e.shiftKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
      e.preventDefault()
      const to=e.key==='ArrowLeft'?'left':'right'
      if(side!==to)settle(center(),to)
    },{signal})
    const observer=new ResizeObserver(outline)
    observer.observe(stage)
    return ()=>{
      abort.abort()
      observer.disconnect()
      end()
      if(!card.isConnected)anim?.cancel()
    }
  },[side])
  return {panel,zone}
}

export function MemberSidebar({members,capacity,title,side,onSideChange,onRemove,onAdd,onDismiss,
    labels,icons,glass=false,theme,grid=false,onMember}:MemberSidebarProps){
  const {material,lightInk}=usePanelMaterial({glass,theme})
  const [open,setOpen]=useState<string|null>(null)
  const list=useRef<HTMLDivElement>(null)
  const add=useRef<HTMLButtonElement>(null)
  const focusAfter=useRef<{removed:string;next:number}|null>(null)
  useLayoutEffect(()=>{
    const el=list.current!
    const pending=focusAfter.current
    if(pending&&!members.some(m=>m.id===pending.removed)){
      const buttons=el.querySelectorAll<HTMLButtonElement>('[data-icon="more"]')
      ;(buttons[pending.next]??buttons[pending.next-1]??add.current)?.focus({preventScroll:true})
      focusAfter.current=null
    }
    if(open&&!members.some(m=>m.id===open))setOpen(null)
    function fade(){
      const h=el.clientHeight,max=Math.max(0,el.scrollHeight-h),top=Math.max(0,Math.min(max,el.scrollTop))
      const edge=Math.min(27,h*.09)
      el.style.setProperty('--fade-top',Math.min(edge,top)+'px')
      el.style.setProperty('--fade-bottom',Math.min(edge,max-top)+'px')
      el.toggleAttribute('data-scroll-overflow',max>0)
    }
    const observer=new ResizeObserver(fade)
    observer.observe(el)
    el.addEventListener('scroll',fade,{passive:true})
    fade()
    return ()=>{observer.disconnect();el.removeEventListener('scroll',fade)}
  },[members,open,grid])
  return <DockPanel {...{side,title,onSideChange,onDismiss,theme,material}} layout={grid?'grid':'list'}
    label={labels.back} icon={icons&&(lightInk&&icons.backGlass||icons.back)}
    count={grid?String(members.length):members.length+'/'+capacity}>
      <div className="zx-content" ref={list}>
        {grid?members.map(m=><button type="button" key={m.id} className="zx-grid-member"
          onClick={()=>onMember?.(m.id)} disabled={!onMember}>
          <MemberAvatar src={m.avatar} size="medium"/>
          <span>{m.name}</span>
        </button>):members.map((member,i)=><MemberRow key={member.id} member={member} icons={icons} labels={labels}
          lightInk={lightInk} open={open===member.id} expand={show=>setOpen(show?member.id:null)} remove={()=>{
            focusAfter.current={removed:member.id,next:i}
            setOpen(null)
            onRemove(member.id)
          }}/>)}
      </div>
      <footer className="zx-footer">
        <button type="button" ref={add} onClick={onAdd}>
          {icons&&<img alt="" width="16" height="16" src={icons.add} draggable={false}/>}<span>{labels.add}</span>
        </button>
      </footer>
  </DockPanel>
}

type DockProps=Pick<MemberSidebarProps,'side'|'onSideChange'|'onDismiss'|'title'|'glass'|'theme'>
function DockPanel({side,onSideChange,onDismiss,title,theme,material,layout,icon,label,count,children}:DockProps & {
  material:ReturnType<typeof usePanelMaterial>['material']
  layout:'list'|'grid'|'settings';icon?:string;label:string;count?:string;children:ReactNode
}){
  const {panel,zone}=useDock(side,onSideChange)
  const id=useId(),close=layout==='settings'
  return <div className="zx-dock-stage" data-material={material} data-theme={theme}>
    <section ref={panel} aria-labelledby={id} className="zx-panel zx-dock-item" data-layout={layout}
      data-dock-side={side} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();onDismiss()}}}>
      {material==='liquid'&&<LiquidGlassPanel radius={34} theme={theme}/>}
      <header className="zx-header" tabIndex={0} aria-keyshortcuts="Shift+ArrowLeft Shift+ArrowRight">
        <button className="zx-icon" data-icon={close?'close':'back'} type="button" aria-label={label} onClick={onDismiss}>
          {icon?<img alt="" src={icon} draggable={false}/>:close?'×':'‹'}
        </button>
        <h4 id={id}>{title}</h4>
        {count&&<span className="zx-count">{count}</span>}
      </header>
      {children}
    </section>
    <div ref={zone} className="zx-drop-zone" aria-hidden="true"><svg className="zx-drop-outline"><rect rx="30"/></svg></div>
  </div>
}

export interface SettingsSidebarProps extends DockProps {
  closeLabel:string
  icons?:{close:string; closeGlass?:string; next:string; nextGlass?:string}
  groups:readonly {title:string;items:readonly (
    {id:string;label:string;ariaLabel?:string} & (
      {checked:boolean;onChange:(checked:boolean)=>void}|{onSelect:()=>void}
    )
  )[]}[]
}

export function SettingsSidebar({groups,icons,closeLabel,...dock}:SettingsSidebarProps){
  const {material,lightInk}=usePanelMaterial(dock)
  const icon=icons&&(lightInk&&icons.closeGlass||icons.close)
  const next=icons&&(lightInk&&icons.nextGlass||icons.next)
  return <DockPanel {...dock} material={material} layout="settings" label={closeLabel} icon={icon}>
    <div className="zx-content">{groups.map((group,i)=>
      <section className="zx-settings-group" key={i}>
        <h5>{group.title}</h5>
        {group.items.map(item=>'checked' in item?
          <LiquidGlassSwitch key={item.id} label={item.label} ariaLabel={item.ariaLabel}
            checked={item.checked} onChange={item.onChange}/>:
          <button key={item.id} className="zx-setting" type="button" onClick={item.onSelect} aria-label={item.ariaLabel}>
            <span>{item.label}</span>{next?<img alt="" src={next} draggable={false}/>:'›'}
          </button>)}
      </section>)}
    </div>
  </DockPanel>
}
