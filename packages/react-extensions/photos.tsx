import {useLayoutEffect,useRef,useState,type CSSProperties} from 'react'
import {createFrameWheel,frameStyles} from './photo/frame-wheel.js'
import {mountPrint} from './photo/print.js'

type Appearance={theme?:'light'|'dark';language?:'zh-CN'|'en-US';animate?:boolean}

export interface PhotoPrintProps extends Appearance {
  src:string
  title:string
  width:number
  height:number
  place?:string
  date?:string
  flipIcon?:string
  onFlip?:(back:boolean)=>void
}

// Keep the pointer target fixed even as the paper turns edge-on. The renderer
// owns only the temporary pose, so language and theme changes keep the same face.
export function PhotoPrint({src,title,width,height,place,date,flipIcon,onFlip,theme,language,animate=false}:PhotoPrintProps){
  const root=useRef<HTMLDivElement>(null)
  const [back,showBack]=useState(false)
  const callback=useRef(onFlip)
  useLayoutEffect(()=>{callback.current=onFlip},[onFlip])
  useLayoutEffect(()=>{
    showBack(false)
    return mountPrint(root.current!,animate,value=>{showBack(value);callback.current?.(value)})
  },[src,animate])
  const english=language==='en-US'
  const flip=english?'Flip photo':'翻转照片'
  const info=back?[place,date].filter(Boolean).join(', '):title
  const instruction=back?(english?'Show front':'查看正面'):(english?'Show back':'查看背面')
  const aspect=width>0&&height>0?width/height:1
  return <div className="zx-print" ref={root} data-tone={theme} lang={language}>
    <div className="zx-print-space">
      <button className="zx-print-turn" type="button" aria-pressed={back} aria-label={[info,instruction].filter(Boolean).join(' · ')}
        style={{'--print-aspect':aspect} as CSSProperties}>
        <span className="zx-print-sheet">
          <span className="zx-print-front"><img src={src} alt="" draggable={false}/></span>
          <span className="zx-print-back" hidden><span>{place}</span><span>{date}</span></span>
        </span>
      </button>
    </div>
    <div className="zx-print-tools"><button type="button" aria-label={flip}>
      {flipIcon?<img src={flipIcon} alt="" draggable={false}/>:'↻'}
    </button></div>
  </div>
}

export interface PhotoFrameWheelProps extends Appearance {
  /** Original filenames (e.g. mulberry-gloss.webp) mapped to readable texture URLs. */
  textures?:Readonly<Record<string,string>>
  marker?:string
  defaultValue?:string
  onChange?:(id:string)=>void
}

export const photoFrameStyles:readonly {id:string;name:string;zh:string}[]=frameStyles

export function PhotoFrameWheel({textures,marker,theme,language,defaultValue,animate=false,onChange}:PhotoFrameWheelProps){
  const slider=useRef<HTMLDivElement>(null)
  const callback=useRef(onChange)
  const [unavailable,setUnavailable]=useState(false)
  const [value,select]=useState(()=>frameStyles.find(f=>f.id===defaultValue)?.id??frameStyles[0].id)
  const selection=useRef(value)
  const english=language==='en-US'
  const label=english?'Frame style':'相框样式'
  const current=frameStyles.find(f=>f.id===value)!
  useLayoutEffect(()=>{callback.current=onChange;selection.current=value},[onChange,value])
  useLayoutEffect(()=>{
    const element=slider.current!
    const wheel=createFrameWheel(frameStyles,textures,style=>{
      select(style)
      callback.current?.(style)
    })
    setUnavailable(!wheel)
    if(!wheel)return
    // A host can replace the texture URLs without losing the current selection.
    wheel.open(element,selection.current,{animate})
    return wheel.dispose
  },[textures,animate])
  return <div className="zx-wheel" data-tone={theme} lang={language}>
    <div hidden={unavailable} ref={slider} className="zx-frame-wheel" role="slider" tabIndex={0}
      aria-label={label} aria-orientation="vertical" aria-valuemin={1} aria-valuemax={frameStyles.length}
      aria-valuenow={frameStyles.indexOf(current)+1} aria-valuetext={english?current.name:current.zh}/>
    {unavailable?<label className="zx-wheel-unavailable">
      {english?'WebGL 2 unavailable':'WebGL 2 不可用'}
      <select aria-label={label} value={value} onChange={e=>{select(e.target.value);onChange?.(e.target.value)}}>
        {frameStyles.map(s=><option key={s.id} value={s.id}>{english?s.name:s.zh}</option>)}
      </select>
    </label>:<>
      <span className="zx-wheel-marker" aria-hidden="true">{marker?<img src={marker} alt=""/>:'◀'}</span>
      <span className="zx-wheel-name" aria-hidden="true">{english?current.name:current.zh}</span>
    </>}
  </div>
}
