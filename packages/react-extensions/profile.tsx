import {useLayoutEffect,useRef,useState,type CSSProperties} from 'react'
import {openingFrames,photoOpeningDuration} from './opening.js'

type Tone={theme?:'dark'|'light'}
type Trigger=Tone & {label:string;onClick:()=>void;hidden?:boolean}
export interface PhoneArt {
  frame:string
  edge:string
  screen:string
  mask:string
  wallpaper:string
  clock:string
}

export function PhoneEntry({art,label,onClick,theme,hidden}:Trigger & {art?:PhoneArt}){
  return <button type="button" className="zx-phone" aria-label={label} data-tone={theme} onClick={onClick} hidden={hidden}>
    {art?<span className="zx-phone-art" style={{'--phone-mask':'url("'+art.mask+'")'} as CSSProperties}>
      {(['frame','edge','screen'] as const).map(layer=><img key={layer} className={'zx-phone-'+layer} src={art[layer]} alt="" draggable={false}/>)}
      <span className="zx-phone-display">
        <span className="zx-phone-wallpaper"><img src={art.wallpaper} alt="" draggable={false}/></span>
        <span className="zx-phone-clock"><img src={art.clock} alt="" draggable={false}/></span>
      </span>
    </span>:<span className="zx-phone-placeholder">{label}</span>}
  </button>
}

export function ProfileAvatar({label,src,theme,onClick,hidden}:Trigger & {src?:string}){
  return <button type="button" aria-haspopup="dialog" aria-label={label} className="zx-profile-avatar" data-tone={theme} hidden={hidden} onClick={onClick}>
    {src?<img src={src} alt="" draggable={false}/>:label}
  </button>
}

export interface ProfileCardProps extends Tone {
  language?:'zh-CN'|'en-US'
  name:string
  userId:string
  portrait?:string
  art?:Partial<Record<'stickers'|'card'|'edit'|'copy'|'barcode'|'camera'|'loading',string>>
  avatarState?:'idle'|'loading'|'ready'
  onAvatar:()=>void
  onSave:(nickname:string)=>void
  onCopy:(id:string)=>void
  onDismiss:(reason:'backdrop'|'escape')=>void
}

function fitName(display:HTMLElement){
  if(!display.isConnected)return
  display.style.fontSize=''
  if(display.offsetHeight<=125)return
  let low=16,high=68
  while(low<=high){
    const middle=Math.floor((low+high)/2)
    display.style.fontSize=middle+'px'
    if(display.offsetHeight<=125)low=middle+1
    else high=middle-1
  }
  display.style.fontSize=Math.max(16,high)+'px'
}
function endOfText(field:HTMLElement){
  const range=document.createRange()
  range.selectNodeContents(field)
  range.collapse(false)
  const selection=document.getSelection()
  selection?.removeAllRanges()
  selection?.addRange(range)
}
const limit=(s:string)=>Array.from(s).slice(0,18).join('')

function Nickname({name,language,onSave,art}:Pick<ProfileCardProps,'name'|'language'|'onSave'|'art'>){
  const field=useRef<HTMLSpanElement>(null)
  const toggle=useRef<HTMLButtonElement>(null)
  const [editing,edit]=useState(false)
  const english=language==='en-US'
  const label=english?'Nickname':'昵称'
  useLayoutEffect(()=>{
    const node=field.current!,display=node.parentElement!
    if(editing){
      node.focus({preventScroll:true})
      endOfText(node)
    }else node.textContent=name
    fitName(display)
    document.fonts.ready.then(()=>fitName(display))
  },[editing,name])
  function finish(save:boolean,focus:boolean){
    const value=limit(field.current!.textContent?.trim()??'')
    if(save&&value)onSave(value)
    edit(false)
    if(focus)toggle.current?.focus({preventScroll:true})
  }
  return <div className="zx-profile-name" data-editing={editing||undefined}
    onBlur={e=>{if(editing&&!e.currentTarget.contains(e.relatedTarget))finish(true,false)}}>
    <div className="zx-profile-name-display">
      <span ref={field} className="zx-profile-name-field" spellCheck={false} enterKeyHint="done"
        role={editing?'textbox':undefined} aria-label={editing?label:undefined}
        contentEditable={editing?'plaintext-only':undefined}
        onInput={e=>{
          const node=e.currentTarget,text=node.textContent??''
          if(!(e.nativeEvent as InputEvent).isComposing&&text!==limit(text)){
            node.textContent=limit(text)
            endOfText(node)
          }
          fitName(node.parentElement!)
        }}
        onKeyDown={e=>{
          if(!e.nativeEvent.isComposing&&(e.key==='Enter'||e.key==='Escape')){
            e.preventDefault();e.stopPropagation();finish(e.key==='Enter',true)
          }
        }}
        onBeforeInput={e=>{
          if(['insertParagraph','insertLineBreak'].includes((e.nativeEvent as InputEvent).inputType)){
            e.preventDefault();finish(true,true)
          }
        }}/><button ref={toggle} type="button" className="zx-profile-edit" aria-pressed={editing}
          aria-label={english?'Edit Nickname':'编辑昵称'}
          onPointerDown={e=>{if(editing)e.preventDefault()}} onClick={()=>editing?finish(true,true):edit(true)}>
          {art?.edit?<img src={art.edit} alt=""/>:'✎'}
        </button>
    </div>
  </div>
}

export function ProfileCard(props:ProfileCardProps){
  const {theme,language,art,portrait,userId,avatarState='idle',onAvatar,onCopy,onDismiss}=props
  const card=useRef<HTMLElement>(null)
  const layer=useRef<HTMLDivElement>(null)
  const [closing,close]=useState<'backdrop'|'escape'>()
  const dismiss=useRef(onDismiss)
  const entry=useRef<Animation|null>(null)
  const english=language==='en-US'
  const busy=avatarState==='loading'
  const cameraLabel=avatarState==='ready'?(english?'Your avatar is ready.':'形象已完成'):
    busy?(english?'Creating avatar':'正在制作形象'):(english?'Create an avatar':'制作形象')
  useLayoutEffect(()=>{dismiss.current=onDismiss},[onDismiss])
  useLayoutEffect(()=>{
    const node=card.current!,root=layer.current!
    const previous=document.activeElement
    const resize=()=>root.style.setProperty('--user-card-scale',String(Math.min(root.clientWidth/520,root.clientHeight/300,1)))
    const observer=new ResizeObserver(resize)
    resize();observer.observe(root)
    node.focus({preventScroll:true})
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    const stop=()=>entry.current?.cancel()
    if(!reduced.matches){
      entry.current=node.animate(openingFrames((offset,travel,turn,size)=>({
        offset,transform:'perspective(850px) translateY('+((28-72*travel)*(1-travel))+'px) rotateY('+(turn/2-90)+'deg) scale('+(.94+.06*size)+')'
      })),{duration:photoOpeningDuration,fill:'backwards'})
    }
    reduced.addEventListener('change',stop)
    return ()=>{
      reduced.removeEventListener('change',stop)
      stop();observer.disconnect()
      if(node.contains(document.activeElement)&&previous instanceof HTMLElement)previous.focus({preventScroll:true})
    }
  },[])
  useLayoutEffect(()=>{
    if(!closing)return
    const animation=entry.current
    if(animation?.playState==='running'){
      animation.updatePlaybackRate(-Math.max(1,Number(animation.currentTime)/320))
      animation.play()
    }
    const timer=setTimeout(()=>dismiss.current(closing),matchMedia('(prefers-reduced-motion: reduce)').matches?0:320)
    return ()=>clearTimeout(timer)
  },[closing])
  return <div ref={layer} className="zx-profile-layer" data-tone={theme} data-closing={closing||undefined} lang={language}
    onClick={e=>{if(e.target===e.currentTarget)close('backdrop')}}>
    <section ref={card} role="dialog" tabIndex={-1} className="zx-profile" data-art={art?.card&&theme!=='dark'?'':undefined} aria-modal="true" aria-label={english?'My UserCard':'我的名片'}
      style={art?.card&&theme!=='dark'?{backgroundImage:'url("'+art.card+'")'}:undefined}
      onKeyDown={e=>{
        if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close('escape')}
        if(e.key!=='Tab')return
        const nodes=e.currentTarget.querySelectorAll<HTMLElement>('button, [contenteditable]')
        const first=nodes[0],last=nodes[nodes.length-1]
        if(document.activeElement===e.currentTarget||document.activeElement===(e.shiftKey?first:last)){
          e.preventDefault();(e.shiftKey?last:first).focus({preventScroll:true})
        }
      }}>
      <div className="zx-profile-portrait">{portrait&&<img src={portrait} draggable={false} alt=""/>}</div>
      <div className="zx-profile-label">{english?'Pass Card':'个人名片'}</div>
      <Nickname {...props}/>
      <div className="zx-profile-identity">
        {art?.barcode&&<img src={art.barcode} alt=""/>}
        <div className="zx-profile-id-row"><span>{'ID : '+userId}</span>
          <button type="button" className="zx-profile-copy" aria-label={english?'Copy ID':'复制 ID'} onClick={()=>onCopy(userId)}>
            {art?.copy?<img src={art.copy} alt=""/>:'⧉'}
          </button>
        </div>
      </div>
      <button type="button" className="zx-profile-avatar-action" aria-label={cameraLabel} data-state={avatarState}
        aria-busy={busy} aria-disabled={busy} onClick={()=>{if(!busy)onAvatar()}}>
        {art?.camera?<img src={art.camera} alt=""/>:'○'}
        {art?.loading&&<img className="zx-profile-spinner" src={art.loading} alt=""/>}
        <span className="zx-profile-avatar-badge" aria-hidden="true"/>
      </button>
      {art?.stickers&&<div className="zx-profile-stars">{[0,1].map(i=>
        <span key={i}><img src={art.stickers} alt=""/></span>)}</div>}
    </section>
  </div>
}
