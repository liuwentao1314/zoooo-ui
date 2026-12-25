import {useLayoutEffect, useRef, useState, type ReactNode} from 'react'
import { LiquidGlassPanel, usePanelMaterial, type PanelProps } from './lens.js'

type NoticeAction={label:string;run:()=>void}
export interface Notice {
  id:string
  text:string
  icon?:ReactNode
  card?:{
    title:string
    variant:'request'|'room'|'media'
    media?:ReactNode
    actions:readonly [NoticeAction,NoticeAction]
  }
  undo?:{label:string, done:string, run:()=>void, icon?:ReactNode}
}
interface ToastProps extends PanelProps {
  notice:Notice|null
  onClose:(id:string)=>void
  palette?:'component'|'scene'
  dismiss?:boolean
}

// Playground site/review/toast.js. Reverse both tracks in sync,
// including when dismissed halfway through the entrance.
function dismissToast(el:HTMLElement,done:()=>void){
  const tracks=el.getAnimations().filter((a):a is CSSAnimation=>a instanceof CSSAnimation&&
    (a.animationName==='zx-toast-settle'||a.animationName==='zx-toast-fade'))
  const settle=tracks.find(a=>a.animationName==='zx-toast-settle')
  const fade=tracks.find(a=>a.animationName==='zx-toast-fade')
  if(settle?.effect && fade?.effect && settle.currentTime!==null){
    fade.effect.updateTiming({endDelay:Number(settle.effect.getTiming().duration)-Number(fade.effect.getTiming().duration)})
    fade.currentTime=settle.currentTime
  }
  if(!tracks.length)return done()
  for(const animation of tracks)animation.reverse()
  Promise.allSettled(tracks.map(a=>a.finished)).then(done)
}
function SingleToast({notice,onClose,theme='dark',glass,palette,dismiss}:ToastProps & {notice:Notice}){
  const liquid=usePanelMaterial({glass,theme}).material==='liquid'
  const root=useRef<HTMLElement>(null),latest=useRef(onClose)
  const [done,setDone]=useState(false)
  const previous=useRef(''),used=useRef(false)
  const [selected,choose]=useState(false)
  const {id,text,card}=notice
  const undo=card?undefined:notice.undo
  function act(action:NoticeAction){
    if(used.current||root.current?.inert)return
    used.current=true
    choose(true)
    action.run()
  }
  useLayoutEffect(()=>{latest.current=onClose})
  useLayoutEffect(()=>{
    const el=root.current!
    let active=true,timer:number|undefined
    function close(){
      if(!active||el.inert)return
      el.inert=true
      dismissToast(el,()=>{if(root.current===el)latest.current(id)})
    }
    function start(){if(active)timer=window.setTimeout(close,3000)}
    if(dismiss||selected)close()
    else if(done&&previous.current){
      const style=getComputedStyle(el),width=style.width,minWidth='min('+width+', 100%)'
      const resize=el.animate([{width:previous.current,minWidth},{width,minWidth}],{
        duration:320,easing:style.getPropertyValue('--panel-settle-easing').trim()})
      const fade=el.querySelector('.zx-toast-header')!.animate([{opacity:0},{opacity:1}],{duration:145,easing:'ease-out'})
      Promise.allSettled([resize.finished,fade.finished]).then(start)
    }else if(!undo&&!card||done)start()
    return ()=>{active=false;clearTimeout(timer)}
  },[id,done,!!undo,!!card,dismiss,selected])
  async function restore(){
    if(!undo||used.current)return
    used.current=true
    const el=root.current!
    // Keep the glass live while the message fades and the capsule shrinks.
    const children=Array.from(el.querySelectorAll<HTMLElement>(':scope > .zx-toast-header, :scope > .zx-toast-actions'))
    children.forEach(node=>node.inert=true)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      await Promise.allSettled(children.map(node=>node.animate([{opacity:1},{opacity:0}],
        {duration:145,easing:'ease-out',fill:'forwards'}).finished))
      if(!el.isConnected||el.inert)return
      previous.current=getComputedStyle(el).width
    }
    setDone(true)
    undo.run()
  }
  return <article className="zx-toast" ref={root} role="status" data-entering="" data-theme={theme} data-palette={palette}
    data-material={liquid?'liquid':undefined} data-card={card?'':undefined}
    data-variant={card?.variant??(done?'text':undo?'undo':notice.icon?'icon':'text')}>
    <div className="zx-toast-header" key={done?'result':'message'}>
      {!done&&notice.icon&&<span aria-hidden="true" className="zx-toast-leading">{notice.icon}</span>}
      <div className="zx-toast-content">
        {card&&<p className="zx-toast-title">{card.title}</p>}
        <p className="zx-toast-message">{done?undo?.done:text}</p>
      </div>
    </div>
    {card?.variant==='media'&&<div className="zx-toast-media">{card.media}</div>}
    {card&&<div className="zx-toast-actions">{card.actions.map((action,index)=>
      <button type="button" key={index} onClick={()=>act(action)}>{action.label}</button>)}</div>}
    {!done&&undo&&<div className="zx-toast-actions"><button type="button" onClick={restore}>{undo.icon}{undo.label}</button></div>}
    {liquid&&<LiquidGlassPanel radius={card?{request:36,room:24,media:34}[card.variant]:20} theme={theme}/>}
  </article>
}
export function Toast(props:ToastProps){
  return props.notice?<SingleToast {...props} notice={props.notice} key={props.notice.id}/>:null
}
