// React adaptation of the Playground process controls and review/otp.js.
// Authentication, provider icons and specimen keyboards belong to the host.
import {useId, useLayoutEffect, useRef, useState, type ReactNode, type RefObject} from 'react'
import {LiquidGlassPanel, usePanelMaterial, type PanelProps} from './lens.js'

type Language='zh-CN'|'en-US'
type InputKind='email'|'code'
type Provider={id:string; label:string; icon:ReactNode}
type DocumentId='terms'|'data'|'privacy'
type Artwork=Partial<Record<'arrow'|'send'|'refresh'|'consent',string>>
type Appearance={language?:Language; theme?:PanelProps['theme']}

function icon(src:string|undefined,fallback:ReactNode){
  return src?<img src={src} alt="" draggable={false}/>:<span aria-hidden="true">{fallback}</span>
}

export function ProcessButton({children,onClick,disabled,theme,placement}:{
  children:ReactNode; onClick:()=>void; disabled?:boolean; theme?:PanelProps['theme']; placement?:'opener'|'continue'
}){
  return <button type="button" data-tone={theme} className={'zx-process-pill'+(placement?' zx-process-'+placement:'')}
    aria-haspopup={placement==='opener'?'dialog':undefined} disabled={disabled} onClick={onClick}>{children}</button>
}

export function ProviderButton({label,icon,onClick,theme}:Pick<Provider,'label'|'icon'> & {
  onClick:()=>void; theme?:PanelProps['theme']
}){
  return <button type="button" className="zx-process-provider" data-tone={theme}
    aria-label={label} onClick={onClick}>{icon}</button>
}

export function AgreementCheckbox({language,theme,brand,checked,onChange,onDocument,mark}:Appearance & {
  brand:string; checked:boolean; onChange:(checked:boolean)=>void; onDocument:(id:DocumentId)=>void; mark?:string
}){
  const en=language==='en-US'
  const link=(key:DocumentId,label:string)=><button type="button" className="zx-process-link" onClick={()=>onDocument(key)}>{label}</button>
  return <div className="zx-process-consent" data-tone={theme}>
    <label className="zx-process-consent-hit">
      <input type="checkbox" checked={checked} aria-label={en?'Agreement Checkbox':'协议勾选框'} onChange={e=>onChange(e.currentTarget.checked)}/>
      <span className="zx-process-consent-visual" aria-hidden="true">
        <span className="zx-process-consent-mark">{icon(mark,'✓')}</span>
      </span>
    </label>
    <p>{en?'By continuing, you agree to '+brand+'’s ':'继续即表示你同意 '+brand+' 的'}
      {link('terms',en?'Terms of Use':'使用条款')}{en?', ':'、'}
      {link('data',en?'User Data Agreement':'用户数据协议')}{en?' and ':'和'}
      {link('privacy',en?'Privacy Policy':'隐私政策')}{en?'.':'。'}</p>
  </div>
}

const digits=(s:string)=>s.replace(/\D/g,'').slice(0,6)
const pasteCode=(s:string)=>{
  const value=s.replace(/[\s-]/g,'')
  return /^\d{1,6}$/.test(value)?value:''
}

export function CodeField({value,invalid,onOpen,language,theme,noticeId,fieldRef}:Appearance & {
  value:string; invalid?:boolean; onOpen:(initialKey?:string)=>void; noticeId?:string; fieldRef?:RefObject<HTMLButtonElement|null>
}){
  const code=digits(value)
  const label=language==='en-US'?'Enter your code':'输入验证码'
  return <button type="button" className="zx-process-code" ref={fieldRef} data-tone={theme}
    aria-label={code?label+', '+code.split('').join(' '):label} aria-invalid={invalid||undefined}
    aria-describedby={noticeId} onClick={()=>onOpen()}
    onKeyDown={e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.nativeEvent.isComposing)return
      if(/^\d$/.test(e.key)||e.key==='Backspace'){e.preventDefault();onOpen(e.key)}
    }}
    onPaste={e=>{e.preventDefault();const code=pasteCode(e.clipboardData.getData('text/plain'));if(code)onOpen(code)}}>
    {Array.from({length:6},(_,i)=><span key={i} className="zx-process-code-cell" aria-hidden="true"
      data-selected={i===(invalid?5:Math.min(5,code.length))} data-invalid={invalid&&i===5?'':undefined}>{code[i]}</span>)}
  </button>
}

// Preserve the selection for the number pad. A new digit replaces a rejected
// code, but Backspace can still correct the last digit.
function insert(input:HTMLInputElement,key:string,rejected:string|undefined,change:(v:string)=>void){
  const value=input.value
  const start=input.selectionStart??value.length,end=input.selectionEnd??start
  if(key==='clear')input.value=''
  else if(key==='delete')input.setRangeText('',start===end?Math.max(0,start-1):start,end,'end')
  else if(key.length===6||value===rejected)input.value=key
  else if(value.length+key.length-(end-start)<=6)input.setRangeText(key,start,end,'end')
  change(input.value)
  input.focus({preventScroll:true})
}

export function ProcessInput({kind='email',value,onChange,onSubmit,language,theme,inputRef,sendIcon,rejected,busy,noticeId}:Appearance & {
  kind?:InputKind; value:string; onChange:(value:string)=>void; onSubmit:(value:string)=>void
  inputRef?:RefObject<HTMLInputElement|null>; sendIcon?:string; rejected?:string; busy?:boolean; noticeId?:string
}){
  const en=language==='en-US',numeric=kind==='code'
  const label=numeric?(en?'Enter your code':'输入验证码'):(en?'Enter your email':'输入邮箱')
  const local=useRef<HTMLInputElement>(null),ref=inputRef??local
  const [valid,setValid]=useState(true)
  useLayoutEffect(()=>{setValid(!!ref.current?.validity.valid)},[kind,value,ref])
  const disabled=busy||!value||(numeric?value.length!==6||value===rejected:!valid)
  return <form className="zx-process-editor" data-tone={theme} noValidate onSubmit={e=>{
    e.preventDefault()
    if(!disabled&&ref.current?.validity.valid)onSubmit(value)
  }}>
    <input ref={ref} className="zx-process-input" type={numeric?'text':'email'} inputMode={numeric?'numeric':'email'}
      autoComplete="off" spellCheck={false} placeholder={label} value={value} readOnly={busy}
      aria-label={numeric&&noticeId?(en?'Enter six-digit code':'输入六位验证码'):label}
      aria-invalid={numeric&&value===rejected||undefined} aria-describedby={noticeId}
      onChange={e=>onChange(numeric?digits(e.currentTarget.value):e.currentTarget.value)}
      onBeforeInput={e=>{
        if(!numeric||busy)return
        const data=e.data
        if(!data)return
        if(!/^\d+$/.test(data))e.preventDefault()
        else if(value===rejected){e.preventDefault();insert(e.currentTarget,digits(data),rejected,onChange)}
      }}
      onPaste={e=>{
        if(!numeric||busy)return
        e.preventDefault()
        const text=pasteCode(e.clipboardData.getData('text/plain'))
        if(text)insert(e.currentTarget,text,rejected,onChange)
      }}/>
    <button type="submit" aria-label={en?'Submit':'提交'} className="zx-process-send" disabled={disabled}>{icon(sendIcon,'↗')}</button>
  </form>
}

function NumberPad({en,press}:{en:boolean;press:(key:string)=>void}){
  return <div className="zx-process-keyboard" role="group" aria-label={en?'Preview number pad':'模拟数字键盘'}>
    {['1','2','3','4','5','6','7','8','9','clear','0','delete'].map(key=>
      <button key={key} type="button" value={key} onPointerDown={e=>e.preventDefault()} onClick={()=>press(key)}
        aria-label={key==='delete'?(en?'Backspace':'退格'):undefined}>
        {key==='clear'?(en?'Clear':'清空'):key==='delete'?
          <svg width="23" height="20" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1 10 8 2h12q2 0 2 2v12q0 2-2 2H8zM11 7l6 6m0-6-6 6"/>
          </svg>:key}
      </button>)}
  </div>
}

export type LoginState={
  step?:InputKind; email?:string; consent?:boolean; code?:string; invalid?:boolean; editing?:boolean
}
export interface LoginDialogProps extends PanelProps {
  initial?:LoginState
  language?:Language
  brand:string
  icons?:Artwork
  providers?:readonly Provider[]
  /** Optional local specimen. On devices, let the OS supply the keyboard. */
  keyboardPreview?:string
  onProvider?:(id:string)=>void
  onDocument:(id:DocumentId)=>void
  onRequestCode:(email:string)=>void|Promise<void>
  verify:(email:string,code:string)=>boolean|Promise<boolean>
  onVerified:()=>void
  onDismiss:()=>void
}

/** Mount inside a positioned host. The host owns visibility and sign-in. */
export function LoginDialog({initial={},language='zh-CN',theme='light',glass,brand,icons,providers,keyboardPreview,
  onProvider,onDocument,onRequestCode,verify,onVerified,onDismiss}:LoginDialogProps){
  const en=language==='en-US'
  const {material}=usePanelMaterial({theme,glass})
  const titleId=useId(),noticeId=useId()
  const input=useRef<HTMLInputElement>(null),trigger=useRef<HTMLButtonElement>(null),header=useRef<HTMLButtonElement>(null)
  const [step,setStep]=useState(initial.step??'email')
  const codeStep=step==='code'
  const shell=useRef<HTMLElement>(null)
  const [editing,edit]=useState(!!initial.editing&&!keyboardPreview)
  const [email,setEmail]=useState(initial.email??'')
  const [consent,check]=useState(initial.consent??codeStep)
  const [code,setCode]=useState(digits(initial.code??''))
  const [draft,setDraft]=useState(codeStep?code:initial.email??'')
  const [failed,reject]=useState(initial.invalid?code:undefined)
  const [notice,setNotice]=useState('')
  const [busy,setBusy]=useState(false)
  const pending=useRef(false),revision=useRef(0)
  const current=editing?draft:code
  const wrong=codeStep&&failed!==undefined&&current===failed
  const ready=codeStep?!!failed:!!email&&consent
  const focus=useRef<'editor'|'header'|'field'|null>(editing?'editor':null)
  const shake=useRef(false),entered=useRef(!!initial.editing)
  const previewEditor=useRef(!!initial.editing&&!!keyboardPreview)
  useLayoutEffect(()=>{
    const node=shell.current!
    if(!editing)node.focus({preventScroll:true})
    if(!previewEditor.current)return
    const show=()=>{
      if(!previewEditor.current)return
      focus.current='editor'
      edit(true)
    }
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){show();return}
    let timer:number
    const frame=requestAnimationFrame(()=>{timer=window.setTimeout(show,600)})
    return ()=>{cancelAnimationFrame(frame);clearTimeout(timer)}
  },[])
  useLayoutEffect(()=>()=>{revision.current++},[])
  useLayoutEffect(()=>{
    const target=focus.current
    focus.current=null
    if(target)(target==='editor'?input:target==='header'?header:trigger).current?.focus({preventScroll:true})
    if(shake.current&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      trigger.current?.animate([0,-6,5,-3,0].map(x=>({translate:x+'px 0'})),{duration:280,delay:125,easing:'ease-out'})
    }
    shake.current=false
  },[step,editing,busy])
  function cancel(){
    previewEditor.current=false
    revision.current++
    pending.current=false
    setBusy(false)
    setNotice('')
    if(editing){focus.current='field';edit(false)}
    else if(codeStep){focus.current='header';entered.current=false;setStep('email');setCode('');reject(undefined)}
    else onDismiss()
  }
  function openEditor(key?:string){
    if(pending.current)return
    entered.current=true
    previewEditor.current=false
    const value=codeStep?code:email
    setDraft(!key?value:key==='Backspace'?value.slice(0,-1):value===failed||key.length===6?key:digits(value+key))
    setNotice('')
    focus.current='editor'
    edit(true)
  }
  async function request(kind:'send'|'resend'|'verify'){
    if(pending.current)return
    const attempt=++revision.current
    pending.current=true
    setBusy(true)
    setNotice('')
    let success=false
    try{
      if(kind==='verify')success=await verify(email,draft)
      else await onRequestCode(email)
    }catch{
      if(attempt===revision.current){
        setNotice(en?'Request failed. Please try again.':'请求失败，请重试。')
        if(kind==='verify')focus.current='editor'
      }
      return
    }finally{
      if(attempt===revision.current){pending.current=false;setBusy(false)}
    }
    if(attempt!==revision.current)return
    if(kind==='verify'){
      if(success){onVerified();return}
      setCode(draft);reject(draft);shake.current=true;edit(false)
      focus.current='field'
    }else{
      reject(undefined);setCode('');setDraft('');entered.current=false;setStep('code')
      if(kind==='resend'){
        setNotice(en?'A new code was requested.':'已请求新验证码。')
        trigger.current?.focus({preventScroll:true})
      }else focus.current='header'
    }
  }
  const message=wrong?(en?'That code didn’t match. Try again.':'验证码不正确，请重试。'):notice
  const status=<p className="zx-process-notice" id={noticeId} role="status">{message}</p>
  return <section ref={shell} tabIndex={-1} onClickCapture={()=>{previewEditor.current=false}} className="zx-process-shell" data-step={step} data-editing={editing} data-tone={theme} lang={language}
    data-enter={!entered.current} data-otp-error={wrong?'':undefined} data-otp-retry={editing&&failed?'':undefined}
    data-keyboard={!!keyboardPreview} role="dialog" aria-labelledby={titleId} aria-busy={busy}
    onKeyDown={e=>{
      if(!editing&&wrong&&e.target!==trigger.current&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&(/^\d$/.test(e.key)||e.key==='Backspace')){
        e.preventDefault();openEditor(e.key);return
      }
      if(e.key==='Escape'&&!e.nativeEvent.isComposing){e.preventDefault();e.stopPropagation();cancel()}
    }}>
    <div key={step} className="zx-process-panel" data-ready={ready} data-material={material} inert={editing}>
      {material==='liquid'&&<LiquidGlassPanel radius={32} theme={theme}/>}
      <header className="zx-process-header">
        {codeStep&&<button type="button" ref={header} className="zx-process-round" aria-label={en?'Back':'返回'}
          onClick={cancel}>{icon(icons?.arrow,'‹')}</button>}
        <h3 className="zx-process-title" id={titleId}>{codeStep?(en?'Check your email':'查收验证邮件'):(en?'Log In / Sign Up':'登录 / 注册')}</h3>
        {!codeStep&&<button type="button" ref={header} className="zx-process-close" aria-label={en?'Close':'关闭'} onClick={cancel}/>}
      </header>
      <div className="zx-process-content">
        {codeStep?<><CodeField language={language} fieldRef={trigger} value={current} invalid={!editing&&wrong}
          onOpen={openEditor} noticeId={!editing?noticeId:undefined}/>
          {status}
          <div className="zx-process-resend">{en?'Didn’t get the code?':'没收到验证码？'}
            <button type="button" className="zx-process-link zx-process-refresh"
              disabled={busy} onClick={()=>request('resend')}>{icon(icons?.refresh,'↻')}{en?'Refresh':'重新获取'}</button>
          </div>
        </>:<>
          <button ref={trigger} type="button" className="zx-process-email-trigger" data-empty={!email}
            disabled={busy} onClick={()=>openEditor()}>{email||(en?'Enter your email':'输入邮箱')}</button>
          {!!providers?.length&&onProvider&&<div className="zx-process-providers">
            {providers.map(p=><ProviderButton key={p.id} label={p.label} icon={p.icon} onClick={()=>onProvider(p.id)}/>)}
          </div>}
          <AgreementCheckbox language={language} brand={brand} checked={consent} onChange={value=>{if(!busy)check(value)}}
            mark={icons?.consent} onDocument={onDocument}/>
          {notice&&status}
        </>}
      </div>
      <ProcessButton placement="continue" disabled={!ready||busy} onClick={()=>codeStep?openEditor():request('send')}>
        {codeStep?(en?'Try again':'重新输入'):(en?'Continue':'继续')}
      </ProcessButton>
    </div>
    <div className="zx-process-dismiss-editor" onClick={cancel}/>
    <div className="zx-process-keyboard-layer" inert={!editing}>
      {editing&&notice&&<span className="zx-process-retry" role="alert">{notice}</span>}
      <ProcessInput language={language} kind={step} inputRef={input} sendIcon={icons?.send} busy={busy}
        value={draft} onChange={value=>{setDraft(value);setNotice('')}} rejected={failed}
        noticeId={editing&&codeStep?noticeId:undefined}
        onSubmit={value=>{
          if(codeStep)request('verify')
          else{setEmail(value);cancel()}
        }}/>
      {keyboardPreview&&(codeStep?<NumberPad en={en} press={key=>{
        if(!busy&&input.current)insert(input.current,key,failed,setDraft)
      }}/>:<div className="zx-process-keyboard" aria-hidden="true">{icon(keyboardPreview,'')}</div>)}
    </div>
  </section>
}
