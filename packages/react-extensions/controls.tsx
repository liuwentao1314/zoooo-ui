import {type ReactNode} from 'react'
import type {Member} from './members.js'
import type {PanelProps} from './lens.js'

type Tone=Pick<PanelProps,'theme'>
type ButtonProps=Tone & {label:string; onClick:()=>void; disabled?:boolean}

export function CloseButton({label,onClick,disabled,theme}:ButtonProps){
  return <button type="button" className="zx-process-close" aria-label={label}
    onClick={onClick} data-tone={theme} disabled={disabled}/>
}

export function HomePrimaryButton({label,onClick,icon,theme,disabled}:ButtonProps & {icon?:ReactNode}){
  return <button type="button" className="zx-home-primary-button" data-tone={theme} disabled={disabled} onClick={onClick}>
    {icon&&<span className="zx-home-primary-icon" aria-hidden="true">{icon}</span>}
    <span>{label}</span>
  </button>
}

/** The original illustrations are cropped from a sprite. Ordinary images fill the slot. */
export function StatusArtwork({src,alt='',crop}:{
  src:string; alt?:string; crop?:'warning'|'connection-lost'
}){
  return <div className="zx-dialog-artwork" data-artwork={crop}>
    <img src={src} alt={alt} draggable={false}/>
  </div>
}

export function MemberAvatar({src,alt='',size='small',crop}:{
  src:string; alt?:string; size?:'small'|'medium'; crop?:Member['crop']
}){
  return <span className="zx-avatar" data-size={size} data-crop={crop}>
    {src&&<img alt={alt} src={src} draggable={false}/>}
  </span>
}

export function SidebarIconButton({label,icon,kind,onClick,disabled,theme}:ButtonProps & {
  icon:ReactNode; kind:'back'|'more'|'remove'|'close'
}){
  return <button type="button" className="zx-icon" data-icon={kind} data-tone={theme}
    aria-label={label} disabled={disabled} onClick={onClick}>{icon}</button>
}

type Choice={id:string; label:string; content:ReactNode}
export function SelectionRing({items,value,onChange,label,theme}:Tone & {
  items:readonly Choice[]; value:string; label:string; onChange:(id:string)=>void
}){
  const current=Math.max(0,items.findIndex(item=>item.id===value))
  return <div className="zx-album-sample-options" role="radiogroup" aria-label={label} data-tone={theme}>
    {items.map((item,i)=><button key={item.id} type="button" className="zx-selection-ring"
      role="radio" aria-checked={item.id===value} data-selected={item.id===value} aria-label={item.label}
      tabIndex={current===i?0:-1} onClick={()=>{if(value!==item.id)onChange(item.id)}}
      onKeyDown={e=>{
        const next=adjacent(e.key,i,items.length)
        if(next===undefined)return
        e.preventDefault()
        const button=e.currentTarget.parentElement!.children[next] as HTMLButtonElement
        button.focus({preventScroll:true})
        button.click()
      }}>
      <span className="zx-selection-ring-content">{item.content}</span>
    </button>)}
  </div>
}

export function PhotoThumbnail({src,selected,label,onClick,theme,disabled}:ButtonProps & {src:string;selected:boolean}){
  return <button className="zx-selection-ring zx-thumbnail" data-tone={theme} type="button" data-selected={selected}
    aria-pressed={selected} aria-label={label} onClick={onClick} disabled={disabled}>
    <span className="zx-selection-ring-content"><img alt="" src={src||undefined} draggable={false}/></span>
  </button>
}

export function adjacent(key:string,index:number,length:number){
  switch(key){
    case 'ArrowRight':case 'ArrowDown':return (index+1)%length
    case 'ArrowLeft':case 'ArrowUp':return (index+length-1)%length
    case 'Home':return 0
    case 'End':return length-1
  }
}
