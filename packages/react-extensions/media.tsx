import {type CSSProperties,type ReactNode} from 'react'

export interface LoadingSceneProps {
  progress:number
  artwork?:string
  logo?:string
  stillLogo?:string
  icons?:{exit?:string;reload?:string;retry?:string}
  tip?:string
  failed?:boolean
  language?:'zh-CN'|'en-US'
  theme?:'light'|'dark'
  onReload?:()=>void
  onExit?:()=>void
}

// The host owns progress and timeout. The SVG logo is clipped, never scaled by progress.
export function LoadingScene({progress,artwork,logo,stillLogo,icons,tip,failed,language,theme,onExit,onReload}:LoadingSceneProps){
  const en=language==='en-US'
  const percent=Number.isFinite(progress)?Math.min(100,Math.max(0,progress)):0
  const display=tip?tip.includes('\n')?'two':'one':'none'
  const logoLayer=(id:string)=><picture className={'logo-'+id}>
    {stillLogo&&<source media="(prefers-reduced-motion: reduce)" srcSet={stillLogo}/>}
    {logo?<img src={logo} alt=""/>:<span className="zx-progress-fallback"/>}
  </picture>
  const button=(icon:string|undefined,action?:()=>void,exit=false)=>action&&
    <button type="button" data-reload={!exit||undefined} data-exit={exit||undefined} onClick={action}>
      {icon&&<img src={icon} alt=""/>}<span>{exit?(en?'Exit':'退出'):(en?'Reload':'重新加载')}</span>
    </button>
  return <div className="zx-loading-container">
    <div className="zx-loading-scene" data-tone={theme}>
      <div className="safe-area" data-tip={display} data-loading-state={failed?'failed':percent===100?'complete':'loading'}>
        {artwork&&<div className="truck"><img src={artwork} alt="" draggable={false}/></div>}
        <div className="loading-footer">
          <div className="logo-progress" role="progressbar" aria-valuenow={Math.round(percent)} aria-label={en?'Loading':'加载'}
            style={{'--progress':percent+'%'} as CSSProperties}>
            {logoLayer('track')}{logoLayer('fill')}
          </div>
          <p className="loading-tip">{tip}</p>
        </div>
        <div className="loading-actions">
          {button(icons?.reload,onReload)}{button(icons?.exit,onExit,true)}
        </div>
        <div className="loading-failure">
          <span role="status">{en?'Failed to Load':'加载失败'}</span>
          {button(icons?.retry,onReload)}
        </div>
      </div>
    </div>
  </div>
}

export function AlbumAddButton({compact,language,theme,icon,onExpand,onAdd,disabled}:{
  compact:boolean;language?:'zh-CN'|'en-US';theme?:'light'|'dark'
  icon?:ReactNode;onExpand:()=>void;onAdd:()=>void;disabled?:boolean
}){
  const en=language==='en-US'
  return <button type="button" className="zx-album-add" disabled={disabled} data-compact={compact?'':undefined}
    data-tone={theme} aria-expanded={!compact} onClick={compact?onExpand:onAdd}
    aria-label={compact?(en?'Show Add button':'展开添加按钮'):(en?'Add photos':'添加照片')}>
    <span className="zx-album-add-face" aria-hidden="true">
      <span className="zx-album-add-label">{icon??'+'}<span>{en?'Add':'添加'}</span></span>
      <svg className="zx-album-add-dots" viewBox="0 0 4 18" fill="currentColor">
        <circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/>
      </svg>
    </span>
  </button>
}
