import {useId,type ReactNode} from 'react'
import {adjacent} from './controls.js'
import type {PanelProps} from './lens.js'

type Tone=Pick<PanelProps,'theme'>
type PartyStatus='waiting'|'playing'|'created'|'invites'|'recent'|'private'

export function PartyTabs({items,value,label,onChange,theme,children}:Tone & {
  items:readonly {id:string; label:string}[]; value:string; label:string
  onChange:(id:string)=>void; children:ReactNode
}){
  const panel=useId()
  const current=Math.max(0,items.findIndex(item=>item.id===value))
  return <>
    <div className="zx-party-tabs" role="tablist" aria-label={label} data-tone={theme}>
      {items.map(({id,label},i)=><button key={id} className="zx-party-tab" role="tab" type="button"
        id={panel+'-'+i} aria-controls={panel} aria-selected={i===current} tabIndex={i===current?0:-1}
        onClick={e=>{e.currentTarget.focus({preventScroll:true});if(id!==value)onChange(id)}}
        onKeyDown={e=>{
          const next=adjacent(e.key,i,items.length)
          if(next===undefined)return
          e.preventDefault()
          const button=e.currentTarget.parentElement!.children[next] as HTMLButtonElement
          button.click()
        }}>{label}</button>)}
    </div>
    <div id={panel} role="tabpanel" aria-labelledby={panel+'-'+current}>{children}</div>
  </>
}

export function PartyBadge({status,children,theme}:Tone & {status:PartyStatus;children:ReactNode}){
  return <span className="zx-party-badge" data-tone={theme} data-status={status}>{children}</span>
}

export function RoomCapacity({label,count,icon}:{
  label:string; count:string; icon?:ReactNode
}){
  return <span className="zx-party-capacity" aria-label={label}>{icon}{count}</span>
}

export function SignalStrength({label,weaker}:{label:string;weaker?:boolean}){
  return <span className="zx-party-signal" role="img" aria-label={label} data-weaker={weaker?'':undefined}><i/><i/><i/></span>
}

export function PartyAction({action,label,icon,onClick,theme,disabled}:Tone & {
  action:'back'|'history'|'create'|'close'; label:string; icon?:ReactNode; onClick:()=>void; disabled?:boolean
}){
  return <button type="button" className="zx-party-action" data-action={action} data-tone={theme}
    disabled={disabled} aria-label={label} onClick={onClick}>
    {action==='create'?<><span className="zx-party-create-plus" aria-hidden="true"/>{label}</>:
      action==='history'?<>{label}{icon}</>:icon??label}
  </button>
}

/** Time and room data are supplied by the host. */
export function PartyRoomCard({room,cover,title,badge,capacity,signal,privacy,host,countdown,onClick,theme}:Tone & {
  room:string; cover:string; title:string; badge:ReactNode; capacity?:ReactNode; signal?:ReactNode; privacy?:ReactNode
  host:{name:string;avatar:string;portraitCrop?:boolean}
  countdown?:{time:string;caption:string}; onClick:()=>void
}){
  return <button type="button" className="zx-party-room-card" data-tone={theme} onClick={onClick}>
    <span className="zx-party-room-cover" data-countdown={countdown?'':undefined}>
      <img alt="" src={cover||undefined} draggable={false} className="zx-party-cover-art"/>
      <span className="zx-party-cover-stats">{badge}{capacity}</span>
      <span className="zx-party-cover-title">{title}{privacy}{signal}</span>
      {countdown&&<span className="zx-party-countdown"><span className="zx-party-countdown-time">{countdown.time}</span>
        <span className="zx-party-countdown-caption">{countdown.caption}</span></span>}
    </span>
    <span className="zx-party-room-details">
      <span className="zx-party-room-name">{room}</span>
      <span className="zx-party-room-host"><span className="zx-party-host-portrait" data-crop={host.portraitCrop?'portrait':'square'}>
        <img alt="" src={host.avatar||undefined} draggable={false}/>
      </span>{host.name}</span>
    </span>
  </button>
}
