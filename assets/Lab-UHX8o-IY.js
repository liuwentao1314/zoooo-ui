import{c as Ot,r as R,j as u,a as Rc,_ as Pc,i as Nr,h as Aa,p as so,u as Nc,s as Lc,d as Ii,m as Pi,b as Qi,e as Dc,f as Lr,g as gl,z as xl,k as Ic,X as Uc,S as Fc,l as Oc,n as Bc,o as Dr,q as kc,t as zc}from"./index-fLJUQZl1.js";import{u as Wi,a as Gc,m as Vc,L as Dn,b as _l,p as Hc,c as jc,S as Wc}from"./scene-D1ASoQlt.js";import{C as qs,a as ro,S as Xc}from"./Copy-BVVIGIe5.js";const qc=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Yc=Ot("chevron-down",qc);const Kc=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],$c=Ot("chevron-left",Kc);const Zc=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],Jc=Ot("code-xml",Zc);const Qc=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],eu=Ot("grid-2x2",Qc);const tu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],nu=Ot("image",tu);const iu=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],su=Ot("layers",iu);const ru=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],au=Ot("maximize-2",ru);const ou=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],lu=Ot("minimize-2",ou);const cu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}]],uu=Ot("panel-left",cu);const du=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],hu=Ot("play",du);const fu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],pu=Ot("rotate-ccw",fu);const mu=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],gu=Ot("sliders-horizontal",mu);function qn({label:n,variant:e="primary",disabled:t,theme:i,stretch:s,ref:r,onPress:a}){const o=R.useRef(null),l=R.useRef(!1),[c,d]=R.useState(!1),f=()=>{l.current=o.current!==null,o.current=null,d(!1)},h=(p,x,v)=>{const g=p.getBoundingClientRect();return x>=g.left&&v>=g.top&&x<g.right&&v<g.bottom};return u.jsx("button",{ref:r,type:"button",className:"zui-action",disabled:t,"data-tone":e,"data-theme":i,"data-stretch":s||void 0,"data-held":c||void 0,onPointerDown:p=>{t||!p.isPrimary||p.button!==0||(l.current=!1,o.current=p.pointerId,p.currentTarget.setPointerCapture(p.pointerId),d(!0))},onMouseDown:p=>{p.button===0&&document.activeElement===p.currentTarget&&p.preventDefault()},onPointerMove:p=>{o.current===p.pointerId&&d(h(p.currentTarget,p.clientX,p.clientY))},onPointerUp:p=>{o.current===p.pointerId&&(l.current=!h(p.currentTarget,p.clientX,p.clientY),o.current=null,d(!1))},onLostPointerCapture:p=>{o.current===p.pointerId&&f()},onPointerCancel:f,onBlur:f,onKeyDown:p=>{(p.key==="Enter"||p.key===" ")&&(p.repeat?p.preventDefault():d(!0))},onKeyUp:()=>d(!1),onClick:p=>{t||p.detail&&l.current||(p.currentTarget.focus({preventScroll:!0}),a({type:"press"}))},children:u.jsx("span",{children:n})})}function xu({cancel:n,confirm:e,theme:t,disabled:i,pressed:s,hit:r,onCancel:a,onConfirm:o}){const l=R.useRef(null);return R.useLayoutEffect(()=>{const c=l.current;let d=!0;function f(){if(!d||!c.clientWidth)return;const p=getComputedStyle(c),v=(c.clientWidth-parseFloat(p.paddingLeft)-parseFloat(p.paddingRight)-parseFloat(p.columnGap))/2,g=Array.from(c.querySelectorAll("button > span")).some(m=>{const b=m.cloneNode(!0);b.className="zui-probe",m.parentNode.appendChild(b);const A=b.offsetWidth>v;return b.remove(),A});if(c.toggleAttribute("data-stack",g),r){const m=c.querySelector("button");c.style.setProperty("--zui-hit",'"'+m.offsetWidth+" × "+m.offsetHeight+' px"')}}const h=new ResizeObserver(f);return h.observe(c),f(),document.fonts.ready.then(f),()=>{d=!1,h.disconnect()}},[n,e,r]),u.jsxs("div",{className:"zui-pair","data-zui-theme":t,ref:l,"data-pressed":s||void 0,"data-hit":r||void 0,children:[u.jsx(qn,{stretch:!0,theme:t,variant:"secondary",label:n,onPress:a}),u.jsx(qn,{stretch:!0,theme:t,label:e,disabled:i,onPress:o})]})}var vl=Rc();function ao(n,e){const t=typeof n=="string"?n:e?.(n.key);if(!t?.trim())throw Error("Expected a non-empty label or translation");return t}function _u(n,e,t=2){const{actions:i,initialFocus:s=i[0]?.id}=n;if(n.schemaVersion!=="1.0.0"||n.component!=="confirmation"||i.length!==t||new Set(i.map(o=>o.id)).size!==t||i[0].role!=="secondary"||i[1].role==="secondary")throw Error("Invalid dialog actions");const r=i.find(o=>o.id===s);if(!r||r.disabled||r.role==="destructive")throw Error("Unsafe focus");const a=o=>({...o,label:ao(o.label,e)});return{title:ao(n.title,e),initialFocus:s,actions:i.map(a)}}let oo=0,lo="";function vu(){return oo++||(lo=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden"),()=>{--oo||(document.documentElement.style.overflow=lo)}}function wa(n){return u.jsx(Sl,{...n,count:2})}function Sl({preset:n,open:e,busy:t,message:i,closeLabel:s,translate:r,onEvent:a,glass:o,sampling:l,count:c,inline:d=!1,artwork:f,description:h,onBackdrop:p,language:x}){const{title:v,actions:g,initialFocus:m}=_u(n,r,c),b=R.useId(),A=R.useRef(null),M=R.useRef(null),T=R.useRef(null),C=R.useRef(a),[y,_]=R.useState(e),[E,z]=R.useState("light"),N=R.useRef(!1);if(R.useLayoutEffect(()=>{C.current=a}),R.useLayoutEffect(()=>{if(e&&!y&&_(!0),e||!y)return;const D=setTimeout(()=>{N.current=!0,_(!1)},d||matchMedia("(prefers-reduced-motion: reduce)").matches?0:150);return()=>clearTimeout(D)},[e,y,d]),R.useLayoutEffect(()=>{if(!y||!A.current){N.current&&(N.current=!1,C.current({type:"afterClose"}));return}const D=A.current,J=document.activeElement;T.current=J instanceof HTMLElement?J:null,z(J?.closest("[data-zui-theme]")?.getAttribute("data-zui-theme")==="dark"?"dark":"light");const X=d?void 0:vu();return d?D.show():D.showModal(),M.current?.focus({preventScroll:!0}),()=>{D.close(),X?.(),T.current?.isConnected&&T.current.focus({preventScroll:!0}),T.current=null}},[y,d]),R.useLayoutEffect(()=>{!d&&e&&y&&!t&&!A.current?.contains(document.activeElement)&&M.current?.focus()},[e,y,t,o,d]),!y||typeof document>"u")return null;const k=!!t||!e,F=D=>{k||a({type:"dismiss",reason:D})},L=u.jsxs("div",{className:"zui-body",children:[u.jsxs("div",{className:"zui-dialog-head",children:[u.jsx("div",{"aria-hidden":"true",className:"zui-artwork",children:f??u.jsxs("svg",{viewBox:"0 0 46 46",width:"46",height:"46",children:[u.jsx("circle",{cx:"23",cy:"23",r:"22",fill:"#ffba47"}),u.jsx("path",{d:"M23 12v13m0 7v1",stroke:"#fff",strokeWidth:"5",strokeLinecap:"round"})]})}),u.jsx("button",{className:"zui-close",type:"button",disabled:k,"aria-label":s,onClick:()=>F("closeButton")})]}),u.jsxs("div",{className:"zui-dialog-copy",children:[u.jsx("h2",{id:b,children:v}),h&&u.jsx("div",{id:b+"-description",children:h}),i&&u.jsx("p",{role:"status",children:i})]}),u.jsx("div",{className:"zui-actions","data-stack":c>2||g.some(D=>Array.from(D.label).reduce((J,X)=>J+(/[^\x00-\xff]/.test(X)?2:1),0)>14)||void 0,children:g.map(D=>u.jsx(qn,{stretch:!0,ref:D.id===m?M:void 0,variant:D.role,label:D.label,disabled:k||D.disabled,onPress:()=>a({type:"action",id:D.id})},D.id))})]}),O=n.theme??E,U=u.jsx("dialog",{ref:A,lang:x,"data-inline":d||void 0,"aria-describedby":h?b+"-description":void 0,onMouseDown:D=>{c===3&&D.target===D.currentTarget&&D.preventDefault()},onClick:D=>{!k&&c===2&&D.target===D.currentTarget&&p?.()},"aria-labelledby":b,"aria-busy":!!t,className:"zui-dialog","data-zui-theme":O,"data-exit":!e||void 0,onCancel:D=>{D.preventDefault(),F("escape")},onKeyDown:D=>{if(d&&D.key==="Escape"){D.preventDefault(),F("escape");return}if(d||D.key!=="Tab")return;const J=Array.from(D.currentTarget.querySelectorAll("button:enabled"));if(!J.length){D.preventDefault();return}document.activeElement===(D.shiftKey?J[0]:J.at(-1))&&(D.preventDefault(),(D.shiftKey?J.at(-1):J[0])?.focus())},children:u.jsx("div",{className:"zui-dialog-card",children:n.material==="glass"&&o?u.jsx(o,{theme:O,sampling:l,children:L}):u.jsx("div",{className:"zui-solid","data-surface":n.material==="glass"?"fallback":"solid","data-reason":n.material==="glass"?"missing-adapter":void 0,children:L})})});return d?U:vl.createPortal(U,document.body)}function Su({source:n}){const e=R.useRef(null),[t,i]=R.useState(!1);return R.useLayoutEffect(()=>{const s=e.current,r=s.getContext("2d");if(!r)return;let a=0,o=!1;function l(){const c=n.current,d=c?.getBoundingClientRect(),f=s.getBoundingClientRect(),h=!!(c?.width&&c.height&&d?.width&&d.height&&f.width&&f.height);if(c&&d&&h&&r){const p=Math.ceil(f.width),x=Math.ceil(f.height);(s.width!==p||s.height!==x)&&(s.width=p,s.height=x),r.clearRect(0,0,p,x),r.drawImage(c,d.left-f.left,d.top-f.top,d.width,d.height)}o!==h&&(o=h,i(h)),a=requestAnimationFrame(l)}return l(),()=>cancelAnimationFrame(a)},[n]),u.jsx("canvas",{"aria-hidden":"true",className:"zui-backdrop","data-ready":t,ref:e})}function Ml({theme:n="light",palette:e="scene",sampling:t=!0,source:i,children:s}){const r=typeof CSS<"u"&&(i?CSS.supports("filter","blur(1px)"):CSS.supports("backdrop-filter","blur(1px)")||CSS.supports("-webkit-backdrop-filter","blur(1px)")),a=t?r?void 0:"filter-unavailable":"sampling-disabled",o=!a&&i;return u.jsxs("div",{"data-live-blur":o?!0:void 0,className:"zui-glass","data-surface":a?"fallback":"glass","data-reason":a,"data-tint":n,"data-palette":e,"data-zui-theme":e==="scene"?"dark":n,children:[o&&u.jsx(Su,{source:o}),s]})}function Mu({selected:n,onChange:e,labels:t,panels:i,label:s,source:r,theme:a,glass:o=!1,optics:l=!0,resetOnSwitch:c=!1,onLensStatus:d}){const f=R.useId(),{material:h}=Wi({glass:o,theme:a}),p=R.useRef(null),x=R.useRef(null),v=R.useRef(null),g=R.useRef(n),{generation:m,status:b,report:A,lost:M}=Gc(l,d);R.useLayoutEffect(()=>{const C=x.current,y=C.parentElement,_=Vc(C,E=>{if(r?.current)return E(r.current);const z=p.current;E(_l(z.parentElement,z).image)},{enabled:l,onLost:M,directionalDrag:!0,immediateReducedMotion:!0,backdropTint:"rgb(255 255 255 / 42%)",restingAlpha:0,matchLabelOpacity:!0,restingLabelColor:()=>getComputedStyle(y).color});return v.current=_,A(l?_.available?"ready":"unavailable":"off"),()=>{v.current=null,_.dispose()}},[r,l,m,M,A]),R.useLayoutEffect(()=>{v.current?.refresh()},[t[0],t[1],h,a]),R.useLayoutEffect(()=>{if(g.current===n)return;g.current=n,p.current.parentElement.querySelectorAll("[role=tabpanel]").forEach((y,_)=>{y.toggleAttribute("data-entering",_===n),c&&_===n&&(y.scrollTop=0)}),v.current?.sync()},[n,c]);function T(C){C!==n&&(e(C),x.current.parentElement.querySelectorAll("button")[C]?.focus({preventScroll:!0}))}return u.jsxs("div",{className:"zx-segments","data-material":h,"data-theme":a,children:[h==="liquid"&&u.jsx(Dn,{radius:24,theme:a}),u.jsx("canvas",{className:"zx-tab-scene","aria-hidden":"true",ref:p}),u.jsxs("div",{className:"zx-tabs",role:"tablist","aria-label":s,children:[u.jsx("span",{className:"zx-thumb","data-glass-highlight":"","aria-hidden":"true"}),u.jsx("canvas",{className:"zx-tab-lens","data-live":b==="ready","aria-hidden":"true",ref:x}),[0,1].map(C=>u.jsx("button",{type:"button",role:"tab",id:f+C,"aria-controls":f+"p"+C,"aria-selected":C===n,tabIndex:C===n?0:-1,onClick:()=>T(C),onKeyDown:y=>{["ArrowLeft","ArrowRight","Home","End"].includes(y.key)&&(y.preventDefault(),T(y.key==="Home"?0:y.key==="End"||C===0?1:0))},children:u.jsx("span",{className:"tab-title",children:t[C]})},C))]}),i.map((C,y)=>u.jsx("article",{className:"zx-tab-panel",role:"tabpanel","aria-labelledby":f+y,id:f+"p"+y,hidden:n!==y,tabIndex:0,children:C},y))]})}const Ft=24/60,co={w:18/Ft,h:18/Ft},uo={w:81*1.55,h:51*1.55},ho=20;function bu(n,e,t,i,s){const r=e.getBoundingClientRect(),a=s?.current;if(a&&a.width&&a.height){const c=a.getBoundingClientRect();n.drawImage(a,c.left-r.left,c.top-r.top,c.width,c.height)}else{const c=t.closest(".zx-panel")??t.parentElement,{image:d,rect:f}=_l(c,i);d.width&&d.height&&n.drawImage(d,f.left-r.left,f.top-r.top,f.width,f.height)}const o=t.getBoundingClientRect(),l=getComputedStyle(t);n.fillStyle=l.backgroundColor,n.beginPath(),n.roundRect(o.left-r.left,o.top-r.top,o.width,o.height,parseFloat(l.borderRadius)),n.fill()}function bl({label:n,ariaLabel:e,checked:t,onChange:i,source:s,compact:r,optics:a=!0,onLensStatus:o}){const l=R.useRef(null),c=R.useRef(null),d=R.useRef(null),f=R.useRef(null),h=R.useRef(null),p=R.useRef(null),x=R.useRef(!1),v=R.useRef(!1),g=R.useRef(o);R.useLayoutEffect(()=>{g.current=o,f.current?.invalidate()}),R.useEffect(()=>{const M=c.current,T=d.current,C=l.current;let y=!1,_=0,E=!1;const z=U=>{y||(T.dataset.live=String(U==="ready"),M.toggleAttribute("data-painted",U==="ready"),g.current?.(U))};function N(){h.current&&(v.current=!0),h.current=null,x.current=!1,p.current=null,f.current?.invalidate()}const k=document.createElement("canvas"),F={x:+(C.getAttribute("aria-checked")==="true"),v:0},L={x:0,v:0};async function O(){const{getGlassRuntime:U,stepSpring:D,PRESS:J,pressedLens:X,sliderOptics:Z,scaleOptics:ne,drawTrack:H,saturate:re}=await Pc(async()=>{const{getGlassRuntime:se,stepSpring:ye,PRESS:me,pressedLens:K,sliderOptics:Se,scaleOptics:we,drawTrack:Be,saturate:Ge}=await import("./switch-engine-qdU4wNsD.js");return{getGlassRuntime:se,stepSpring:ye,PRESS:me,pressedLens:K,sliderOptics:Se,scaleOptics:we,drawTrack:Be,saturate:Ge}},[],import.meta.url);if(y)return;const Ae=await U();if(y)return;const ue={...ne(Z,uo.h/120),refraction:26,cornerRadius:999},j={width:44+120*Ft,height:240*Ft,unit:Ft,cursorLight:!0,lensOnly:!0,step(se,ye){const me=p.current??+(C.getAttribute("aria-checked")==="true"),K=!!h.current||x.current;let Se=!1,we=!1;if(ye)F.x=me,F.v=0,L.x=Number(K),L.v=0;else{const Be=p.current===null&&Math.abs(F.x-me)>.08;Se=D(F,me,p.current===null?15:40,p.current===null?.7:1,se),we=D(L,Number(K||Be),J.omega,J.zeta,se)}return M.style.setProperty("--switch-progress",String(re(F.x))),M.toggleAttribute("data-lensing",K||Se||we),Se||we||!!(K&&s?.current&&!ye)},draw(se){bu(se,T,C,k,s);const ye=getComputedStyle(C);H(se,{x:60*Ft,y:80*Ft,length:44,height:60*Ft,fillEnd:60*Ft+44,track:ye.getPropertyValue("--switch-off").trim()||"#ffffff36",accent:ye.getPropertyValue("--zx-selected").trim()||"#00BF6F",fillOpacity:re(F.x)});const me=X(L.x,co,uo,1,ue),K=60+3/Ft+co.w/2+F.x*ho/Ft;return!E&&!_&&(_=requestAnimationFrame(()=>{if(_=0,y||T.width<=2)return;T.getContext("2d")?.getImageData(T.width*K*Ft/j.width,T.height/3,1,1)?.data[3]&&(E=!0,z("ready"))})),{...me,x:K,y:80,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}},ee=await Ae.createView(T,()=>j);y?ee.dispose():(f.current=ee,ee.invalidate())}return window.addEventListener("blur",N),z(a?"loading":"off"),a&&O().catch(U=>{y||(z("unavailable"),console.warn("Switch lens unavailable",U))}),()=>{y=!0,window.removeEventListener("blur",N),cancelAnimationFrame(_),f.current?.dispose(),f.current=null,M.removeAttribute("data-painted"),M.removeAttribute("data-lensing"),M.style.removeProperty("--switch-progress")}},[a,s]);function m(M){const T=h.current;if(!T||T.id!==M.pointerId)return 0;const C=M.clientX-T.x,y=M.clientY-T.y;return!T.axis&&Math.max(Math.abs(C),Math.abs(y))>=4&&(T.axis=Math.abs(C)>Math.abs(y)?"x":"y"),T.axis==="x"&&(p.current=Math.max(0,Math.min(1,T.start+C/ho)),f.current?.invalidate()),C}function b(M){const T=h.current;if(!T||T.id!==M.pointerId)return;const C=M.type==="pointerup",y=C?m(M):0;v.current=!C||!!T.axis,h.current=null,p.current=null,C&&T.axis==="x"&&(T.start?-y:y)>=6&&Number(t)===T.start&&i(!t),f.current?.invalidate()}function A(){x.current=!1,f.current?.invalidate()}return u.jsxs("button",{ref:l,type:"button",className:"zx-switch",role:"switch","aria-label":e??n,"aria-checked":t,"data-compact":r||void 0,onPointerDownCapture:()=>{h.current||(v.current=!1)},onClick:M=>{(!v.current||!M.detail&&!M.nativeEvent.pointerType)&&i(!t),v.current=!1},onKeyDown:M=>{(M.key===" "||M.key==="Enter")&&(M.repeat&&M.preventDefault(),x.current=!0,f.current?.invalidate())},onKeyUp:A,onBlur:A,children:[!r&&u.jsx("span",{children:n}),u.jsxs("span",{className:"zx-track",ref:c,"aria-hidden":"true",onPointerDown:M=>{!M.isPrimary||M.button!==0||h.current||(h.current={id:M.pointerId,x:M.clientX,y:M.clientY,start:Number(t)},M.currentTarget.setPointerCapture(M.pointerId),f.current?.invalidate())},onPointerMove:m,onPointerUp:b,onPointerCancel:b,onLostPointerCapture:b,children:[u.jsx("span",{className:"zx-knob"}),u.jsx("canvas",{ref:d})]})]})}function yu({label:n,onClick:e,disabled:t,theme:i}){return u.jsx("button",{type:"button",className:"zx-process-close","aria-label":n,onClick:e,"data-tone":i,disabled:t})}function Eu({label:n,onClick:e,icon:t,theme:i,disabled:s}){return u.jsxs("button",{type:"button",className:"zx-home-primary-button","data-tone":i,disabled:s,onClick:e,children:[t&&u.jsx("span",{className:"zx-home-primary-icon","aria-hidden":"true",children:t}),u.jsx("span",{children:n})]})}function Tu({src:n,alt:e="",crop:t}){return u.jsx("div",{className:"zx-dialog-artwork","data-artwork":t,children:u.jsx("img",{src:n,alt:e,draggable:!1})})}function Ca({src:n,alt:e="",size:t="small",crop:i}){return u.jsx("span",{className:"zx-avatar","data-size":t,"data-crop":i,children:n&&u.jsx("img",{alt:e,src:n,draggable:!1})})}function Au({label:n,icon:e,kind:t,onClick:i,disabled:s,theme:r}){return u.jsx("button",{type:"button",className:"zx-icon","data-icon":t,"data-tone":r,"aria-label":n,disabled:s,onClick:i,children:e})}function wu({items:n,value:e,onChange:t,label:i,theme:s}){const r=Math.max(0,n.findIndex(a=>a.id===e));return u.jsx("div",{className:"zx-album-sample-options",role:"radiogroup","aria-label":i,"data-tone":s,children:n.map((a,o)=>u.jsx("button",{type:"button",className:"zx-selection-ring",role:"radio","aria-checked":a.id===e,"data-selected":a.id===e,"aria-label":a.label,tabIndex:r===o?0:-1,onClick:()=>{e!==a.id&&t(a.id)},onKeyDown:l=>{const c=El(l.key,o,n.length);if(c===void 0)return;l.preventDefault();const d=l.currentTarget.parentElement.children[c];d.focus({preventScroll:!0}),d.click()},children:u.jsx("span",{className:"zx-selection-ring-content",children:a.content})},a.id))})}function yl({src:n,selected:e,label:t,onClick:i,theme:s,disabled:r}){return u.jsx("button",{className:"zx-selection-ring zx-thumbnail","data-tone":s,type:"button","data-selected":e,"aria-pressed":e,"aria-label":t,onClick:i,disabled:r,children:u.jsx("span",{className:"zx-selection-ring-content",children:u.jsx("img",{alt:"",src:n||void 0,draggable:!1})})})}function El(n,e,t){switch(n){case"ArrowRight":case"ArrowDown":return(e+1)%t;case"ArrowLeft":case"ArrowUp":return(e+t-1)%t;case"Home":return 0;case"End":return t-1}}function Cu({member:n,open:e,expand:t,remove:i,icons:s,labels:r,lightInk:a}){const o=R.useId(),l=R.useRef(null),c=R.useRef(null),d=R.useRef(null),f=R.useRef(!1);function h(p){const x=d.current;if(!(!x||x.id!==p.pointerId)&&(d.current=null,!!x.dragging)){if(f.current=!0,p.type==="pointerup"){const v=x.x-p.clientX;t(x.start?v>-30:v>=30)}l.current.removeAttribute("data-dragging"),l.current.style.removeProperty("--reveal")}}return u.jsxs("div",{ref:l,className:"zx-member-item","data-open":e||void 0,onKeyDown:p=>{e&&p.key==="Escape"&&(p.stopPropagation(),p.preventDefault(),t(!1),c.current?.focus({preventScroll:!0}))},children:[u.jsxs("div",{className:"zx-member-row",onPointerDown:p=>{!p.isPrimary||p.button!==0||(f.current=!1,d.current={id:p.pointerId,x:p.clientX,y:p.clientY,start:Number(e),dragging:!1})},onPointerMove:p=>{const x=d.current;if(!x||x.id!==p.pointerId)return;const v=p.clientX-x.x,g=p.clientY-x.y;if(!x.dragging){if(Math.max(Math.abs(v),Math.abs(g))<6)return;if(Math.abs(g)>=Math.abs(v)){d.current=null;return}p.currentTarget.setPointerCapture(p.pointerId),x.start||t(!1),x.dragging=!0,l.current.dataset.dragging=""}l.current.style.setProperty("--reveal",String(Math.max(0,Math.min(1,x.start-v/60))))},onPointerLeave:()=>{d.current?.dragging||(d.current=null)},onPointerUp:h,onPointerCancel:h,onLostPointerCapture:h,onClickCapture:p=>{f.current&&p.detail&&(p.stopPropagation(),p.preventDefault()),f.current=!1},children:[u.jsxs("span",{className:"zx-member-identity",children:[u.jsx(Ca,{src:n.avatar,crop:n.crop}),u.jsx("span",{children:n.name})]}),u.jsx("button",{ref:c,type:"button",className:"zx-icon","data-icon":"more","aria-expanded":e,"aria-controls":o,"aria-label":r.more(n.name),onClick:()=>t(!e),children:s?u.jsx("img",{alt:"",src:a&&s.moreGlass||s.more,draggable:!1}):"•••"})]}),u.jsx("div",{className:"zx-member-actions",children:u.jsx("button",{type:"button",id:o,className:"zx-icon","data-icon":"remove",inert:!e,"aria-label":r.remove(n.name),onClick:()=>{e&&i()},children:s?u.jsx("img",{alt:"",src:s.remove,draggable:!1}):"−"})})]})}function Ru(n,e){const t=R.useRef(null),i=R.useRef(null),s=R.useRef(e);return R.useLayoutEffect(()=>{s.current=e}),R.useLayoutEffect(()=>{const r=t.current,a=r.parentElement,o=i.current,l=r.querySelector("header"),c=new AbortController,d=c.signal,f=()=>{const y=r.getBoundingClientRect();return y.left+y.width/2},h=n==="right"?"left":"right";let p,x=0,v,g=!1;const m='button,a,input,textarea,select,[role="button"],[contenteditable]';function b(){if(!p?.dragging)return;const y=r.offsetWidth,_=r.offsetHeight,E=a.clientWidth/874;o.style.width=y+"px",o.style.height=_+"px",o.style.setProperty("--dock-outline-unit",String(E)),o.querySelector("svg").setAttribute("viewBox",[0,0,y,_].join(" "));const z=o.querySelector("rect");for(const[N,k]of Object.entries({x:2*E,y:2*E,width:y-4*E,height:_-4*E}))z.setAttribute(N,String(k))}function A(y){const _=p,E=o.getBoundingClientRect(),z=y.clientX-_.x,N=_.origin+z;return N>=E.left&&N<=E.right&&y.clientY>=E.top&&y.clientY<=E.bottom&&(n==="right"?-z:z)>=16}function M(y,_){v?.cancel(),_!==n&&(r.dataset.dockSide=_,s.current(_));const E=y-f();Math.abs(E)<1||matchMedia("(prefers-reduced-motion: reduce)").matches||(v=r.animate([{translate:E+"px"},{translate:"0px"}],{duration:240,easing:"cubic-bezier(.22,1.4,.36,1)"}))}function T(y){if(!p||y&&p.id!==y.pointerId)return;clearTimeout(x);const _=p.dragging&&y?.type==="pointerup"&&A(y),E=p;if(p=void 0,!E.dragging)return;g=!0;const z=f();r.hasPointerCapture(E.id)&&r.releasePointerCapture(E.id),o.removeAttribute("data-visible"),a.removeAttribute("data-docking"),r.removeAttribute("data-dragging"),r.style.removeProperty("translate"),M(z,_?h:n)}r.addEventListener("pointerdown",y=>{if(g=!1,p||!y.isPrimary||y.button!==0||y.target.closest(m))return;const _=p={id:y.pointerId,x:y.clientX,y:y.clientY,origin:0,dragging:!1};x=window.setTimeout(()=>{if(!r.getClientRects().length||p!==_){T();return}v?.cancel(),_.origin=f(),_.dragging=!0,o.dataset.side=h,o.removeAttribute("data-ready"),b(),o.dataset.visible="",r.dataset.dragging="",a.dataset.docking="",r.setPointerCapture(_.id)},350)},{signal:d}),window.addEventListener("pointermove",y=>{if(!p||p.id!==y.pointerId)return;const _=y.clientX-p.x;if(!p.dragging){Math.hypot(_,y.clientY-p.y)>=8&&T();return}r.style.translate=_+"px",o.toggleAttribute("data-ready",A(y))},{signal:d});for(const y of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(y,T,{capture:!0,signal:d});window.addEventListener("blur",()=>T(),{signal:d}),window.addEventListener("keydown",y=>{y.key==="Escape"&&p&&(y.preventDefault(),y.stopPropagation(),T())},{capture:!0,signal:d}),r.addEventListener("contextmenu",y=>{p&&y.preventDefault()},{signal:d}),r.addEventListener("click",y=>{g&&y.detail&&(g=!1,y.preventDefault(),y.stopPropagation())},{capture:!0,signal:d}),l.addEventListener("keydown",y=>{if(y.target!==l||!y.shiftKey||!["ArrowLeft","ArrowRight"].includes(y.key))return;y.preventDefault();const _=y.key==="ArrowLeft"?"left":"right";n!==_&&M(f(),_)},{signal:d});const C=new ResizeObserver(b);return C.observe(a),()=>{c.abort(),C.disconnect(),T(),r.isConnected||v?.cancel()}},[n]),{panel:t,zone:i}}function Pu({members:n,capacity:e,title:t,side:i,onSideChange:s,onRemove:r,onAdd:a,onDismiss:o,labels:l,icons:c,glass:d=!1,theme:f,grid:h=!1,onMember:p}){const{material:x,lightInk:v}=Wi({glass:d,theme:f}),[g,m]=R.useState(null),b=R.useRef(null),A=R.useRef(null),M=R.useRef(null);return R.useLayoutEffect(()=>{const T=b.current,C=M.current;if(C&&!n.some(E=>E.id===C.removed)){const E=T.querySelectorAll('[data-icon="more"]');(E[C.next]??E[C.next-1]??A.current)?.focus({preventScroll:!0}),M.current=null}g&&!n.some(E=>E.id===g)&&m(null);function y(){const E=T.clientHeight,z=Math.max(0,T.scrollHeight-E),N=Math.max(0,Math.min(z,T.scrollTop)),k=Math.min(27,E*.09);T.style.setProperty("--fade-top",Math.min(k,N)+"px"),T.style.setProperty("--fade-bottom",Math.min(k,z-N)+"px"),T.toggleAttribute("data-scroll-overflow",z>0)}const _=new ResizeObserver(y);return _.observe(T),T.addEventListener("scroll",y,{passive:!0}),y(),()=>{_.disconnect(),T.removeEventListener("scroll",y)}},[n,g,h]),u.jsxs(Tl,{side:i,title:t,onSideChange:s,onDismiss:o,theme:f,material:x,layout:h?"grid":"list",label:l.back,icon:c&&(v&&c.backGlass||c.back),count:h?String(n.length):n.length+"/"+e,children:[u.jsx("div",{className:"zx-content",ref:b,children:h?n.map(T=>u.jsxs("button",{type:"button",className:"zx-grid-member",onClick:()=>p?.(T.id),disabled:!p,children:[u.jsx(Ca,{src:T.avatar,size:"medium"}),u.jsx("span",{children:T.name})]},T.id)):n.map((T,C)=>u.jsx(Cu,{member:T,icons:c,labels:l,lightInk:v,open:g===T.id,expand:y=>m(y?T.id:null),remove:()=>{M.current={removed:T.id,next:C},m(null),r(T.id)}},T.id))}),u.jsx("footer",{className:"zx-footer",children:u.jsxs("button",{type:"button",ref:A,onClick:a,children:[c&&u.jsx("img",{alt:"",width:"16",height:"16",src:c.add,draggable:!1}),u.jsx("span",{children:l.add})]})})]})}function Tl({side:n,onSideChange:e,onDismiss:t,title:i,theme:s,material:r,layout:a,icon:o,label:l,count:c,children:d}){const{panel:f,zone:h}=Ru(n,e),p=R.useId(),x=a==="settings";return u.jsxs("div",{className:"zx-dock-stage","data-material":r,"data-theme":s,children:[u.jsxs("section",{ref:f,"aria-labelledby":p,className:"zx-panel zx-dock-item","data-layout":a,"data-dock-side":n,onKeyDown:v=>{v.key==="Escape"&&(v.preventDefault(),t())},children:[r==="liquid"&&u.jsx(Dn,{radius:34,theme:s}),u.jsxs("header",{className:"zx-header",tabIndex:0,"aria-keyshortcuts":"Shift+ArrowLeft Shift+ArrowRight",children:[u.jsx("button",{className:"zx-icon","data-icon":x?"close":"back",type:"button","aria-label":l,onClick:t,children:o?u.jsx("img",{alt:"",src:o,draggable:!1}):x?"×":"‹"}),u.jsx("h4",{id:p,children:i}),c&&u.jsx("span",{className:"zx-count",children:c})]}),d]}),u.jsx("div",{ref:h,className:"zx-drop-zone","aria-hidden":"true",children:u.jsx("svg",{className:"zx-drop-outline",children:u.jsx("rect",{rx:"30"})})})]})}function Nu({groups:n,icons:e,closeLabel:t,...i}){const{material:s,lightInk:r}=Wi(i),a=e&&(r&&e.closeGlass||e.close),o=e&&(r&&e.nextGlass||e.next);return u.jsx(Tl,{...i,material:s,layout:"settings",label:t,icon:a,children:u.jsx("div",{className:"zx-content",children:n.map((l,c)=>u.jsxs("section",{className:"zx-settings-group",children:[u.jsx("h5",{children:l.title}),l.items.map(d=>"checked"in d?u.jsx(bl,{label:d.label,ariaLabel:d.ariaLabel,checked:d.checked,onChange:d.onChange},d.id):u.jsxs("button",{className:"zx-setting",type:"button",onClick:d.onSelect,"aria-label":d.ariaLabel,children:[u.jsx("span",{children:d.label}),o?u.jsx("img",{alt:"",src:o,draggable:!1}):"›"]},d.id))]},c))})})}function Ui(n,e){return n?u.jsx("img",{src:n,alt:"",draggable:!1}):u.jsx("span",{"aria-hidden":"true",children:e})}function Al({children:n,onClick:e,disabled:t,theme:i,placement:s}){return u.jsx("button",{type:"button","data-tone":i,className:"zx-process-pill"+(s?" zx-process-"+s:""),"aria-haspopup":s==="opener"?"dialog":void 0,disabled:t,onClick:e,children:n})}function wl({label:n,icon:e,onClick:t,theme:i}){return u.jsx("button",{type:"button",className:"zx-process-provider","data-tone":i,"aria-label":n,onClick:t,children:e})}function Cl({language:n,theme:e,brand:t,checked:i,onChange:s,onDocument:r,mark:a}){const o=n==="en-US",l=(c,d)=>u.jsx("button",{type:"button",className:"zx-process-link",onClick:()=>r(c),children:d});return u.jsxs("div",{className:"zx-process-consent","data-tone":e,children:[u.jsxs("label",{className:"zx-process-consent-hit",children:[u.jsx("input",{type:"checkbox",checked:i,"aria-label":o?"Agreement Checkbox":"协议勾选框",onChange:c=>s(c.currentTarget.checked)}),u.jsx("span",{className:"zx-process-consent-visual","aria-hidden":"true",children:u.jsx("span",{className:"zx-process-consent-mark",children:Ui(a,"✓")})})]}),u.jsxs("p",{children:[o?"By continuing, you agree to "+t+"’s ":"继续即表示你同意 "+t+" 的",l("terms",o?"Terms of Use":"使用条款"),o?", ":"、",l("data",o?"User Data Agreement":"用户数据协议"),o?" and ":"和",l("privacy",o?"Privacy Policy":"隐私政策"),o?".":"。"]})]})}const Fi=n=>n.replace(/\D/g,"").slice(0,6),Rl=n=>{const e=n.replace(/[\s-]/g,"");return/^\d{1,6}$/.test(e)?e:""};function Pl({value:n,invalid:e,onOpen:t,language:i,theme:s,noticeId:r,fieldRef:a}){const o=Fi(n),l=i==="en-US"?"Enter your code":"输入验证码";return u.jsx("button",{type:"button",className:"zx-process-code",ref:a,"data-tone":s,"aria-label":o?l+", "+o.split("").join(" "):l,"aria-invalid":e||void 0,"aria-describedby":r,onClick:()=>t(),onKeyDown:c=>{c.ctrlKey||c.metaKey||c.altKey||c.nativeEvent.isComposing||(/^\d$/.test(c.key)||c.key==="Backspace")&&(c.preventDefault(),t(c.key))},onPaste:c=>{c.preventDefault();const d=Rl(c.clipboardData.getData("text/plain"));d&&t(d)},children:Array.from({length:6},(c,d)=>u.jsx("span",{className:"zx-process-code-cell","aria-hidden":"true","data-selected":d===(e?5:Math.min(5,o.length)),"data-invalid":e&&d===5?"":void 0,children:o[d]},d))})}function Ir(n,e,t,i){const s=n.value,r=n.selectionStart??s.length,a=n.selectionEnd??r;e==="clear"?n.value="":e==="delete"?n.setRangeText("",r===a?Math.max(0,r-1):r,a,"end"):e.length===6||s===t?n.value=e:s.length+e.length-(a-r)<=6&&n.setRangeText(e,r,a,"end"),i(n.value),n.focus({preventScroll:!0})}function Ra({kind:n="email",value:e,onChange:t,onSubmit:i,language:s,theme:r,inputRef:a,sendIcon:o,rejected:l,busy:c,noticeId:d}){const f=s==="en-US",h=n==="code",p=h?f?"Enter your code":"输入验证码":f?"Enter your email":"输入邮箱",x=R.useRef(null),v=a??x,[g,m]=R.useState(!0);R.useLayoutEffect(()=>{m(!!v.current?.validity.valid)},[n,e,v]);const b=c||!e||(h?e.length!==6||e===l:!g);return u.jsxs("form",{className:"zx-process-editor","data-tone":r,noValidate:!0,onSubmit:A=>{A.preventDefault(),!b&&v.current?.validity.valid&&i(e)},children:[u.jsx("input",{ref:v,className:"zx-process-input",type:h?"text":"email",inputMode:h?"numeric":"email",autoComplete:"off",spellCheck:!1,placeholder:p,value:e,readOnly:c,"aria-label":h&&d?f?"Enter six-digit code":"输入六位验证码":p,"aria-invalid":h&&e===l||void 0,"aria-describedby":d,onChange:A=>t(h?Fi(A.currentTarget.value):A.currentTarget.value),onBeforeInput:A=>{if(!h||c)return;const M=A.data;M&&(/^\d+$/.test(M)?e===l&&(A.preventDefault(),Ir(A.currentTarget,Fi(M),l,t)):A.preventDefault())},onPaste:A=>{if(!h||c)return;A.preventDefault();const M=Rl(A.clipboardData.getData("text/plain"));M&&Ir(A.currentTarget,M,l,t)}}),u.jsx("button",{type:"submit","aria-label":f?"Submit":"提交",className:"zx-process-send",disabled:b,children:Ui(o,"↗")})]})}function Lu({en:n,press:e}){return u.jsx("div",{className:"zx-process-keyboard",role:"group","aria-label":n?"Preview number pad":"模拟数字键盘",children:["1","2","3","4","5","6","7","8","9","clear","0","delete"].map(t=>u.jsx("button",{type:"button",value:t,onPointerDown:i=>i.preventDefault(),onClick:()=>e(t),"aria-label":t==="delete"?n?"Backspace":"退格":void 0,children:t==="clear"?n?"Clear":"清空":t==="delete"?u.jsx("svg",{width:"23",height:"20",viewBox:"0 0 24 20",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"M1 10 8 2h12q2 0 2 2v12q0 2-2 2H8zM11 7l6 6m0-6-6 6"})}):t},t))})}function Du({initial:n={},language:e="zh-CN",theme:t="light",glass:i,brand:s,icons:r,providers:a,keyboardPreview:o,onProvider:l,onDocument:c,onRequestCode:d,verify:f,onVerified:h,onDismiss:p}){const x=e==="en-US",{material:v}=Wi({theme:t,glass:i}),g=R.useId(),m=R.useId(),b=R.useRef(null),A=R.useRef(null),M=R.useRef(null),[T,C]=R.useState(n.step??"email"),y=T==="code",_=R.useRef(null),[E,z]=R.useState(!!n.editing&&!o),[N,k]=R.useState(n.email??""),[F,L]=R.useState(n.consent??y),[O,U]=R.useState(Fi(n.code??"")),[D,J]=R.useState(y?O:n.email??""),[X,Z]=R.useState(n.invalid?O:void 0),[ne,H]=R.useState(""),[re,Ae]=R.useState(!1),ue=R.useRef(!1),j=R.useRef(0),ee=E?D:O,se=y&&X!==void 0&&ee===X,ye=y?!!X:!!N&&F,me=R.useRef(E?"editor":null),K=R.useRef(!1),Se=R.useRef(!!n.editing),we=R.useRef(!!n.editing&&!!o);R.useLayoutEffect(()=>{const ge=_.current;if(E||ge.focus({preventScroll:!0}),!we.current)return;const Oe=()=>{we.current&&(me.current="editor",z(!0))};if(matchMedia("(prefers-reduced-motion: reduce)").matches){Oe();return}let Ke;const Ee=requestAnimationFrame(()=>{Ke=window.setTimeout(Oe,600)});return()=>{cancelAnimationFrame(Ee),clearTimeout(Ke)}},[]),R.useLayoutEffect(()=>()=>{j.current++},[]),R.useLayoutEffect(()=>{const ge=me.current;me.current=null,ge&&(ge==="editor"?b:ge==="header"?M:A).current?.focus({preventScroll:!0}),K.current&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&A.current?.animate([0,-6,5,-3,0].map(Oe=>({translate:Oe+"px 0"})),{duration:280,delay:125,easing:"ease-out"}),K.current=!1},[T,E,re]);function Be(){we.current=!1,j.current++,ue.current=!1,Ae(!1),H(""),E?(me.current="field",z(!1)):y?(me.current="header",Se.current=!1,C("email"),U(""),Z(void 0)):p()}function Ge(ge){if(ue.current)return;Se.current=!0,we.current=!1;const Oe=y?O:N;J(ge?ge==="Backspace"?Oe.slice(0,-1):Oe===X||ge.length===6?ge:Fi(Oe+ge):Oe),H(""),me.current="editor",z(!0)}async function ce(ge){if(ue.current)return;const Oe=++j.current;ue.current=!0,Ae(!0),H("");let Ke=!1;try{ge==="verify"?Ke=await f(N,D):await d(N)}catch{Oe===j.current&&(H(x?"Request failed. Please try again.":"请求失败，请重试。"),ge==="verify"&&(me.current="editor"));return}finally{Oe===j.current&&(ue.current=!1,Ae(!1))}if(Oe===j.current)if(ge==="verify"){if(Ke){h();return}U(D),Z(D),K.current=!0,z(!1),me.current="field"}else Z(void 0),U(""),J(""),Se.current=!1,C("code"),ge==="resend"?(H(x?"A new code was requested.":"已请求新验证码。"),A.current?.focus({preventScroll:!0})):me.current="header"}const ke=se?x?"That code didn’t match. Try again.":"验证码不正确，请重试。":ne,I=u.jsx("p",{className:"zx-process-notice",id:m,role:"status",children:ke});return u.jsxs("section",{ref:_,tabIndex:-1,onClickCapture:()=>{we.current=!1},className:"zx-process-shell","data-step":T,"data-editing":E,"data-tone":t,lang:e,"data-enter":!Se.current,"data-otp-error":se?"":void 0,"data-otp-retry":E&&X?"":void 0,"data-keyboard":!!o,role:"dialog","aria-labelledby":g,"aria-busy":re,onKeyDown:ge=>{if(!E&&se&&ge.target!==A.current&&!ge.metaKey&&!ge.ctrlKey&&!ge.altKey&&(/^\d$/.test(ge.key)||ge.key==="Backspace")){ge.preventDefault(),Ge(ge.key);return}ge.key==="Escape"&&!ge.nativeEvent.isComposing&&(ge.preventDefault(),ge.stopPropagation(),Be())},children:[u.jsxs("div",{className:"zx-process-panel","data-ready":ye,"data-material":v,inert:E,children:[v==="liquid"&&u.jsx(Dn,{radius:32,theme:t}),u.jsxs("header",{className:"zx-process-header",children:[y&&u.jsx("button",{type:"button",ref:M,className:"zx-process-round","aria-label":x?"Back":"返回",onClick:Be,children:Ui(r?.arrow,"‹")}),u.jsx("h3",{className:"zx-process-title",id:g,children:y?x?"Check your email":"查收验证邮件":x?"Log In / Sign Up":"登录 / 注册"}),!y&&u.jsx("button",{type:"button",ref:M,className:"zx-process-close","aria-label":x?"Close":"关闭",onClick:Be})]}),u.jsx("div",{className:"zx-process-content",children:y?u.jsxs(u.Fragment,{children:[u.jsx(Pl,{language:e,fieldRef:A,value:ee,invalid:!E&&se,onOpen:Ge,noticeId:E?void 0:m}),I,u.jsxs("div",{className:"zx-process-resend",children:[x?"Didn’t get the code?":"没收到验证码？",u.jsxs("button",{type:"button",className:"zx-process-link zx-process-refresh",disabled:re,onClick:()=>ce("resend"),children:[Ui(r?.refresh,"↻"),x?"Refresh":"重新获取"]})]})]}):u.jsxs(u.Fragment,{children:[u.jsx("button",{ref:A,type:"button",className:"zx-process-email-trigger","data-empty":!N,disabled:re,onClick:()=>Ge(),children:N||(x?"Enter your email":"输入邮箱")}),!!a?.length&&l&&u.jsx("div",{className:"zx-process-providers",children:a.map(ge=>u.jsx(wl,{label:ge.label,icon:ge.icon,onClick:()=>l(ge.id)},ge.id))}),u.jsx(Cl,{language:e,brand:s,checked:F,onChange:ge=>{re||L(ge)},mark:r?.consent,onDocument:c}),ne&&I]})}),u.jsx(Al,{placement:"continue",disabled:!ye||re,onClick:()=>y?Ge():ce("send"),children:y?x?"Try again":"重新输入":x?"Continue":"继续"})]},T),u.jsx("div",{className:"zx-process-dismiss-editor",onClick:Be}),u.jsxs("div",{className:"zx-process-keyboard-layer",inert:!E,children:[E&&ne&&u.jsx("span",{className:"zx-process-retry",role:"alert",children:ne}),u.jsx(Ra,{language:e,kind:T,inputRef:b,sendIcon:r?.send,busy:re,value:D,onChange:ge=>{J(ge),H("")},rejected:X,noticeId:E&&y?m:void 0,onSubmit:ge=>{y?ce("verify"):(k(ge),Be())}}),o&&(y?u.jsx(Lu,{en:x,press:ge=>{!re&&b.current&&Ir(b.current,ge,X,J)}}):u.jsx("div",{className:"zx-process-keyboard","aria-hidden":"true",children:Ui(o,"")}))]})]})}function Iu({progress:n,artwork:e,logo:t,stillLogo:i,icons:s,tip:r,failed:a,language:o,theme:l,onExit:c,onReload:d}){const f=o==="en-US",h=Number.isFinite(n)?Math.min(100,Math.max(0,n)):0,p=r?r.includes(`
`)?"two":"one":"none",x=g=>u.jsxs("picture",{className:"logo-"+g,children:[i&&u.jsx("source",{media:"(prefers-reduced-motion: reduce)",srcSet:i}),t?u.jsx("img",{src:t,alt:""}):u.jsx("span",{className:"zx-progress-fallback"})]}),v=(g,m,b=!1)=>m&&u.jsxs("button",{type:"button","data-reload":!b||void 0,"data-exit":b||void 0,onClick:m,children:[g&&u.jsx("img",{src:g,alt:""}),u.jsx("span",{children:b?f?"Exit":"退出":f?"Reload":"重新加载"})]});return u.jsx("div",{className:"zx-loading-container",children:u.jsx("div",{className:"zx-loading-scene","data-tone":l,children:u.jsxs("div",{className:"safe-area","data-tip":p,"data-loading-state":a?"failed":h===100?"complete":"loading",children:[e&&u.jsx("div",{className:"truck",children:u.jsx("img",{src:e,alt:"",draggable:!1})}),u.jsxs("div",{className:"loading-footer",children:[u.jsxs("div",{className:"logo-progress",role:"progressbar","aria-valuenow":Math.round(h),"aria-label":f?"Loading":"加载",style:{"--progress":h+"%"},children:[x("track"),x("fill")]}),u.jsx("p",{className:"loading-tip",children:r})]}),u.jsxs("div",{className:"loading-actions",children:[v(s?.reload,d),v(s?.exit,c,!0)]}),u.jsxs("div",{className:"loading-failure",children:[u.jsx("span",{role:"status",children:f?"Failed to Load":"加载失败"}),v(s?.retry,d)]})]})})})}function Uu({compact:n,language:e,theme:t,icon:i,onExpand:s,onAdd:r,disabled:a}){const o=e==="en-US";return u.jsx("button",{type:"button",className:"zx-album-add",disabled:a,"data-compact":n?"":void 0,"data-tone":t,"aria-expanded":!n,onClick:n?s:r,"aria-label":n?o?"Show Add button":"展开添加按钮":o?"Add photos":"添加照片",children:u.jsxs("span",{className:"zx-album-add-face","aria-hidden":"true",children:[u.jsxs("span",{className:"zx-album-add-label",children:[i??"+",u.jsx("span",{children:o?"Add":"添加"})]}),u.jsxs("svg",{className:"zx-album-add-dots",viewBox:"0 0 4 18",fill:"currentColor",children:[u.jsx("circle",{cx:"2",cy:"2",r:"2"}),u.jsx("circle",{cx:"2",cy:"9",r:"2"}),u.jsx("circle",{cx:"2",cy:"16",r:"2"})]})]})})}function Nl({items:n,value:e,label:t,onChange:i,theme:s,children:r}){const a=R.useId(),o=Math.max(0,n.findIndex(l=>l.id===e));return u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"zx-party-tabs",role:"tablist","aria-label":t,"data-tone":s,children:n.map(({id:l,label:c},d)=>u.jsx("button",{className:"zx-party-tab",role:"tab",type:"button",id:a+"-"+d,"aria-controls":a,"aria-selected":d===o,tabIndex:d===o?0:-1,onClick:f=>{f.currentTarget.focus({preventScroll:!0}),l!==e&&i(l)},onKeyDown:f=>{const h=El(f.key,d,n.length);if(h===void 0)return;f.preventDefault(),f.currentTarget.parentElement.children[h].click()},children:c},l))}),u.jsx("div",{id:a,role:"tabpanel","aria-labelledby":a+"-"+o,children:r})]})}function Ls({status:n,children:e,theme:t}){return u.jsx("span",{className:"zx-party-badge","data-tone":t,"data-status":n,children:e})}function Pa({label:n,count:e,icon:t}){return u.jsxs("span",{className:"zx-party-capacity","aria-label":n,children:[t,e]})}function Ds({label:n,weaker:e}){return u.jsxs("span",{className:"zx-party-signal",role:"img","aria-label":n,"data-weaker":e?"":void 0,children:[u.jsx("i",{}),u.jsx("i",{}),u.jsx("i",{})]})}function Fu({action:n,label:e,icon:t,onClick:i,theme:s,disabled:r}){return u.jsx("button",{type:"button",className:"zx-party-action","data-action":n,"data-tone":s,disabled:r,"aria-label":e,onClick:i,children:n==="create"?u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"zx-party-create-plus","aria-hidden":"true"}),e]}):n==="history"?u.jsxs(u.Fragment,{children:[e,t]}):t??e})}function Ll({room:n,cover:e,title:t,badge:i,capacity:s,signal:r,privacy:a,host:o,countdown:l,onClick:c,theme:d}){return u.jsxs("button",{type:"button",className:"zx-party-room-card","data-tone":d,onClick:c,children:[u.jsxs("span",{className:"zx-party-room-cover","data-countdown":l?"":void 0,children:[u.jsx("img",{alt:"",src:e||void 0,draggable:!1,className:"zx-party-cover-art"}),u.jsxs("span",{className:"zx-party-cover-stats",children:[i,s]}),u.jsxs("span",{className:"zx-party-cover-title",children:[t,a,r]}),l&&u.jsxs("span",{className:"zx-party-countdown",children:[u.jsx("span",{className:"zx-party-countdown-time",children:l.time}),u.jsx("span",{className:"zx-party-countdown-caption",children:l.caption})]})]}),u.jsxs("span",{className:"zx-party-room-details",children:[u.jsx("span",{className:"zx-party-room-name",children:n}),u.jsxs("span",{className:"zx-party-room-host",children:[u.jsx("span",{className:"zx-party-host-portrait","data-crop":o.portraitCrop?"portrait":"square",children:u.jsx("img",{alt:"",src:o.avatar||void 0,draggable:!1})}),o.name]})]})]})}function Xt(n){switch(n.kind){case"pair":return u.jsx(xu,{...n});case"album-add":return u.jsx(Uu,{...n});case"party":return u.jsx(Fu,{...n});case"sidebar":return u.jsx(Au,{...n,kind:n.action});case"home":return u.jsx(Eu,{...n});case"close":return u.jsx(yu,{...n});case"process":return u.jsx(Al,{...n});case"provider":return u.jsx(wl,{...n})}}const Is=900;function Dl(n){return n=Math.min(1,Math.max(0,n)),n*n*n*(n*(6*n-15)+10)}function Ou(n){const t=Math.PI/.36,i=n-.11*(1-Math.exp(-n/.11)),s=t*i,r=Math.exp(-6*i)*(Math.cos(s)+6/t*Math.sin(s)),a=1-Dl((n-.7)/.2);return 1-r*a}function Il(n,e=Is){const t=[],i=Math.ceil(e/10);for(let s=0;s<=i;s++){const r=s/i,a=r*e/1e3,o=Ou(a),l=Dl(a/.49);t.push(n(r,l,180*o,.75*l+.25*o))}return t}function Ul({art:n,label:e,onClick:t,theme:i,hidden:s}){return u.jsx("button",{type:"button",className:"zx-phone","aria-label":e,"data-tone":i,onClick:t,hidden:s,children:n?u.jsxs("span",{className:"zx-phone-art",style:{"--phone-mask":'url("'+n.mask+'")'},children:[["frame","edge","screen"].map(r=>u.jsx("img",{className:"zx-phone-"+r,src:n[r],alt:"",draggable:!1},r)),u.jsxs("span",{className:"zx-phone-display",children:[u.jsx("span",{className:"zx-phone-wallpaper",children:u.jsx("img",{src:n.wallpaper,alt:"",draggable:!1})}),u.jsx("span",{className:"zx-phone-clock",children:u.jsx("img",{src:n.clock,alt:"",draggable:!1})})]})]}):u.jsx("span",{className:"zx-phone-placeholder",children:e})})}function Na({label:n,src:e,theme:t,onClick:i,hidden:s}){return u.jsx("button",{type:"button","aria-haspopup":"dialog","aria-label":n,className:"zx-profile-avatar","data-tone":t,hidden:s,onClick:i,children:e?u.jsx("img",{src:e,alt:"",draggable:!1}):n})}function Ys(n){if(!n.isConnected||(n.style.fontSize="",n.offsetHeight<=125))return;let e=16,t=68;for(;e<=t;){const i=Math.floor((e+t)/2);n.style.fontSize=i+"px",n.offsetHeight<=125?e=i+1:t=i-1}n.style.fontSize=Math.max(16,t)+"px"}function fo(n){const e=document.createRange();e.selectNodeContents(n),e.collapse(!1);const t=document.getSelection();t?.removeAllRanges(),t?.addRange(e)}const Ks=n=>Array.from(n).slice(0,18).join("");function Bu({name:n,language:e,onSave:t,art:i}){const s=R.useRef(null),r=R.useRef(null),[a,o]=R.useState(!1),l=e==="en-US",c=l?"Nickname":"昵称";R.useLayoutEffect(()=>{const f=s.current,h=f.parentElement;a?(f.focus({preventScroll:!0}),fo(f)):f.textContent=n,Ys(h),document.fonts.ready.then(()=>Ys(h))},[a,n]);function d(f,h){const p=Ks(s.current.textContent?.trim()??"");f&&p&&t(p),o(!1),h&&r.current?.focus({preventScroll:!0})}return u.jsx("div",{className:"zx-profile-name","data-editing":a||void 0,onBlur:f=>{a&&!f.currentTarget.contains(f.relatedTarget)&&d(!0,!1)},children:u.jsxs("div",{className:"zx-profile-name-display",children:[u.jsx("span",{ref:s,className:"zx-profile-name-field",spellCheck:!1,enterKeyHint:"done",role:a?"textbox":void 0,"aria-label":a?c:void 0,contentEditable:a?"plaintext-only":void 0,onInput:f=>{const h=f.currentTarget,p=h.textContent??"";!f.nativeEvent.isComposing&&p!==Ks(p)&&(h.textContent=Ks(p),fo(h)),Ys(h.parentElement)},onKeyDown:f=>{!f.nativeEvent.isComposing&&(f.key==="Enter"||f.key==="Escape")&&(f.preventDefault(),f.stopPropagation(),d(f.key==="Enter",!0))},onBeforeInput:f=>{["insertParagraph","insertLineBreak"].includes(f.nativeEvent.inputType)&&(f.preventDefault(),d(!0,!0))}}),u.jsx("button",{ref:r,type:"button",className:"zx-profile-edit","aria-pressed":a,"aria-label":l?"Edit Nickname":"编辑昵称",onPointerDown:f=>{a&&f.preventDefault()},onClick:()=>a?d(!0,!0):o(!0),children:i?.edit?u.jsx("img",{src:i.edit,alt:""}):"✎"})]})})}function La(n){const{theme:e,language:t,art:i,portrait:s,userId:r,avatarState:a="idle",onAvatar:o,onCopy:l,onDismiss:c}=n,d=R.useRef(null),f=R.useRef(null),[h,p]=R.useState(),x=R.useRef(c),v=R.useRef(null),g=t==="en-US",m=a==="loading",b=a==="ready"?g?"Your avatar is ready.":"形象已完成":m?g?"Creating avatar":"正在制作形象":g?"Create an avatar":"制作形象";return R.useLayoutEffect(()=>{x.current=c},[c]),R.useLayoutEffect(()=>{const A=d.current,M=f.current,T=document.activeElement,C=()=>M.style.setProperty("--user-card-scale",String(Math.min(M.clientWidth/520,M.clientHeight/300,1))),y=new ResizeObserver(C);C(),y.observe(M),A.focus({preventScroll:!0});const _=matchMedia("(prefers-reduced-motion: reduce)"),E=()=>v.current?.cancel();return _.matches||(v.current=A.animate(Il((z,N,k,F)=>({offset:z,transform:"perspective(850px) translateY("+(28-72*N)*(1-N)+"px) rotateY("+(k/2-90)+"deg) scale("+(.94+.06*F)+")"})),{duration:Is,fill:"backwards"})),_.addEventListener("change",E),()=>{_.removeEventListener("change",E),E(),y.disconnect(),A.contains(document.activeElement)&&T instanceof HTMLElement&&T.focus({preventScroll:!0})}},[]),R.useLayoutEffect(()=>{if(!h)return;const A=v.current;A?.playState==="running"&&(A.updatePlaybackRate(-Math.max(1,Number(A.currentTime)/320)),A.play());const M=setTimeout(()=>x.current(h),matchMedia("(prefers-reduced-motion: reduce)").matches?0:320);return()=>clearTimeout(M)},[h]),u.jsx("div",{ref:f,className:"zx-profile-layer","data-tone":e,"data-closing":h||void 0,lang:t,onClick:A=>{A.target===A.currentTarget&&p("backdrop")},children:u.jsxs("section",{ref:d,role:"dialog",tabIndex:-1,className:"zx-profile","data-art":i?.card&&e!=="dark"?"":void 0,"aria-modal":"true","aria-label":g?"My UserCard":"我的名片",style:i?.card&&e!=="dark"?{backgroundImage:'url("'+i.card+'")'}:void 0,onKeyDown:A=>{if(A.key==="Escape"&&(A.preventDefault(),A.stopPropagation(),p("escape")),A.key!=="Tab")return;const M=A.currentTarget.querySelectorAll("button, [contenteditable]"),T=M[0],C=M[M.length-1];(document.activeElement===A.currentTarget||document.activeElement===(A.shiftKey?T:C))&&(A.preventDefault(),(A.shiftKey?C:T).focus({preventScroll:!0}))},children:[u.jsx("div",{className:"zx-profile-portrait",children:s&&u.jsx("img",{src:s,draggable:!1,alt:""})}),u.jsx("div",{className:"zx-profile-label",children:g?"Pass Card":"个人名片"}),u.jsx(Bu,{...n}),u.jsxs("div",{className:"zx-profile-identity",children:[i?.barcode&&u.jsx("img",{src:i.barcode,alt:""}),u.jsxs("div",{className:"zx-profile-id-row",children:[u.jsx("span",{children:"ID : "+r}),u.jsx("button",{type:"button",className:"zx-profile-copy","aria-label":g?"Copy ID":"复制 ID",onClick:()=>l(r),children:i?.copy?u.jsx("img",{src:i.copy,alt:""}):"⧉"})]})]}),u.jsxs("button",{type:"button",className:"zx-profile-avatar-action","aria-label":b,"data-state":a,"aria-busy":m,"aria-disabled":m,onClick:()=>{m||o()},children:[i?.camera?u.jsx("img",{src:i.camera,alt:""}):"○",i?.loading&&u.jsx("img",{className:"zx-profile-spinner",src:i.loading,alt:""}),u.jsx("span",{className:"zx-profile-avatar-badge","aria-hidden":"true"})]}),i?.stickers&&u.jsx("div",{className:"zx-profile-stars",children:[0,1].map(A=>u.jsx("span",{children:u.jsx("img",{src:i.stickers,alt:""})},A))})]})})}function ku(n,e){const t=n.getAnimations().filter(r=>r instanceof CSSAnimation&&(r.animationName==="zx-toast-settle"||r.animationName==="zx-toast-fade")),i=t.find(r=>r.animationName==="zx-toast-settle"),s=t.find(r=>r.animationName==="zx-toast-fade");if(i?.effect&&s?.effect&&i.currentTime!==null&&(s.effect.updateTiming({endDelay:Number(i.effect.getTiming().duration)-Number(s.effect.getTiming().duration)}),s.currentTime=i.currentTime),!t.length)return e();for(const r of t)r.reverse();Promise.allSettled(t.map(r=>r.finished)).then(e)}function zu({notice:n,onClose:e,theme:t="dark",glass:i,palette:s,dismiss:r}){const a=Wi({glass:i,theme:t}).material==="liquid",o=R.useRef(null),l=R.useRef(e),[c,d]=R.useState(!1),f=R.useRef(""),h=R.useRef(!1),[p,x]=R.useState(!1),{id:v,text:g,card:m}=n,b=m?void 0:n.undo;function A(T){h.current||o.current?.inert||(h.current=!0,x(!0),T.run())}R.useLayoutEffect(()=>{l.current=e}),R.useLayoutEffect(()=>{const T=o.current;let C=!0,y;function _(){!C||T.inert||(T.inert=!0,ku(T,()=>{o.current===T&&l.current(v)}))}function E(){C&&(y=window.setTimeout(_,3e3))}if(r||p)_();else if(c&&f.current){const z=getComputedStyle(T),N=z.width,k="min("+N+", 100%)",F=T.animate([{width:f.current,minWidth:k},{width:N,minWidth:k}],{duration:320,easing:z.getPropertyValue("--panel-settle-easing").trim()}),L=T.querySelector(".zx-toast-header").animate([{opacity:0},{opacity:1}],{duration:145,easing:"ease-out"});Promise.allSettled([F.finished,L.finished]).then(E)}else(!b&&!m||c)&&E();return()=>{C=!1,clearTimeout(y)}},[v,c,!!b,!!m,r,p]);async function M(){if(!b||h.current)return;h.current=!0;const T=o.current,C=Array.from(T.querySelectorAll(":scope > .zx-toast-header, :scope > .zx-toast-actions"));if(C.forEach(y=>y.inert=!0),!matchMedia("(prefers-reduced-motion: reduce)").matches){if(await Promise.allSettled(C.map(y=>y.animate([{opacity:1},{opacity:0}],{duration:145,easing:"ease-out",fill:"forwards"}).finished)),!T.isConnected||T.inert)return;f.current=getComputedStyle(T).width}d(!0),b.run()}return u.jsxs("article",{className:"zx-toast",ref:o,role:"status","data-entering":"","data-theme":t,"data-palette":s,"data-material":a?"liquid":void 0,"data-card":m?"":void 0,"data-variant":m?.variant??(c?"text":b?"undo":n.icon?"icon":"text"),children:[u.jsxs("div",{className:"zx-toast-header",children:[!c&&n.icon&&u.jsx("span",{"aria-hidden":"true",className:"zx-toast-leading",children:n.icon}),u.jsxs("div",{className:"zx-toast-content",children:[m&&u.jsx("p",{className:"zx-toast-title",children:m.title}),u.jsx("p",{className:"zx-toast-message",children:c?b?.done:g})]})]},c?"result":"message"),m?.variant==="media"&&u.jsx("div",{className:"zx-toast-media",children:m.media}),m&&u.jsx("div",{className:"zx-toast-actions",children:m.actions.map((T,C)=>u.jsx("button",{type:"button",onClick:()=>A(T),children:T.label},C))}),!c&&b&&u.jsx("div",{className:"zx-toast-actions",children:u.jsxs("button",{type:"button",onClick:M,children:[b.icon,b.label]})}),a&&u.jsx(Dn,{radius:m?{request:36,room:24,media:34}[m.variant]:20,theme:t})]})}function Xi(n){return n.notice?R.createElement(zu,{...n,notice:n.notice,key:n.notice.id}):null}function Gu(n){const{actions:e}=n.preset;if(e.length!==3||(n.preset.initialFocus??e[0].id)!==e[0].id||e[1].role!=="primary"||e[2].role!=="destructive")throw Error("Expected secondary, primary, destructive");return u.jsx(Sl,{...n,count:3})}const Da="183",Vu=0,po=1,Hu=2,Ts=1,ju=2,Ni=3,Nn=0,Pt=1,Rt=2,xn=0,fi=1,mo=2,go=3,xo=4,Wu=5,jn=100,Xu=101,qu=102,Yu=103,Ku=104,$u=200,Zu=201,Ju=202,Qu=203,Ur=204,Fr=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,ad=212,od=213,ld=214,Or=0,Br=1,kr=2,gi=3,zr=4,Gr=5,Vr=6,Hr=7,Fl=0,cd=1,ud=2,en=0,Ol=1,Bl=2,kl=3,Ia=4,zl=5,Gl=6,Vl=7,Hl=300,Yn=301,xi=302,As=303,$s=304,ks=306,Ln=1e3,mn=1001,jr=1002,vt=1003,dd=1004,es=1005,ft=1006,Zs=1007,gn=1008,It=1009,jl=1010,Wl=1011,Oi=1012,Ua=1013,sn=1014,Zt=1015,vn=1016,Fa=1017,Oa=1018,Bi=1020,Xl=35902,ql=35899,Yl=1021,Kl=1022,Wt=1023,Sn=1026,Xn=1027,$l=1028,Ba=1029,_i=1030,ka=1031,za=1033,ws=33776,Cs=33777,Rs=33778,Ps=33779,Wr=35840,Xr=35841,qr=35842,Yr=35843,Kr=36196,$r=37492,Zr=37496,Jr=37488,Qr=37489,ea=37490,ta=37491,na=37808,ia=37809,sa=37810,ra=37811,aa=37812,oa=37813,la=37814,ca=37815,ua=37816,da=37817,ha=37818,fa=37819,pa=37820,ma=37821,ga=36492,xa=36494,_a=36495,va=36283,Sa=36284,Ma=36285,ba=36286,hd=3200,Zl=0,fd=1,Rn="",Et="srgb",vi="srgb-linear",Us="linear",it="srgb",Zn=7680,_o=519,pd=512,md=513,gd=514,Ga=515,xd=516,_d=517,Va=518,vd=519,vo=35044,So="300 es",Jt=2e3,ki=2001;function Sd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zi(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Md(){const n=zi("canvas");return n.style.display="block",n}const Mo={};function bo(...n){const e="THREE."+n.shift();console.log(e,...n)}function Jl(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=Jl(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=Jl(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fs(...n){const e=n.join(" ");e in Mo||(Mo[e]=!0,He(...n))}function bd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const yd={[Or]:Br,[kr]:Vr,[zr]:Hr,[gi]:Gr,[Br]:Or,[Vr]:kr,[Hr]:zr,[Gr]:gi};class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Js=Math.PI/180,ya=180/Math.PI;function qi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Ed(n,e){return(n%e+e)%e}function Qs(n,e,t){return(1-t)*n+t*e}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3],h=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==p||d!==x){let g=l*h+c*p+d*x+f*v;g<0&&(h=-h,p=-p,x=-x,v=-v,g=-g);let m=1-o;if(g<.9995){const b=Math.acos(g),A=Math.sin(b);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A,l=l*m+h*o,c=c*m+p*o,d=d*m+x*o,f=f*m+v*o}else{l=l*m+h*o,c=c*m+p*o,d=d*m+x*o,f=f*m+v*o;const b=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=b,c*=b,d*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+d*f+l*p-c*h,e[t+1]=l*x+d*h+c*f-o*p,e[t+2]=c*x+d*p+o*h-l*f,e[t+3]=d*x-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),f=o(r/2),h=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*d*f+c*p*x,this._y=c*p*f-h*d*x,this._z=c*d*x+h*p*f,this._w=c*d*f-h*p*x;break;case"YXZ":this._x=h*d*f+c*p*x,this._y=c*p*f-h*d*x,this._z=c*d*x-h*p*f,this._w=c*d*f+h*p*x;break;case"ZXY":this._x=h*d*f-c*p*x,this._y=c*p*f+h*d*x,this._z=c*d*x+h*p*f,this._w=c*d*f-h*p*x;break;case"ZYX":this._x=h*d*f-c*p*x,this._y=c*p*f+h*d*x,this._z=c*d*x-h*p*f,this._w=c*d*f+h*p*x;break;case"YZX":this._x=h*d*f+c*p*x,this._y=c*p*f+h*d*x,this._z=c*d*x-h*p*f,this._w=c*d*f-h*p*x;break;case"XZY":this._x=h*d*f-c*p*x,this._y=c*p*f-h*d*x,this._z=c*d*x+h*p*f,this._w=c*d*f+h*p*x;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],h=i+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,i=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*d,this.y=i+l*d+o*c-r*f,this.z=s+l*f+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return er.copy(this).projectOnVector(e),this.sub(er)}reflect(e){return this.sub(er.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const er=new Y,yo=new Qt;class We{constructor(e,t,i,s,r,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],h=i[2],p=i[5],x=i[8],v=s[0],g=s[3],m=s[6],b=s[1],A=s[4],M=s[7],T=s[2],C=s[5],y=s[8];return r[0]=a*v+o*b+l*T,r[3]=a*g+o*A+l*C,r[6]=a*m+o*M+l*y,r[1]=c*v+d*b+f*T,r[4]=c*g+d*A+f*C,r[7]=c*m+d*M+f*y,r[2]=h*v+p*b+x*T,r[5]=h*g+p*A+x*C,r[8]=h*m+p*M+x*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*a-o*c,h=o*l-d*r,p=c*r-a*l,x=t*f+i*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=f*v,e[1]=(s*c-d*i)*v,e[2]=(o*i-s*a)*v,e[3]=h*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tr.makeScale(e,t)),this}rotate(e){return this.premultiply(tr.makeRotation(-e)),this}translate(e,t){return this.premultiply(tr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const tr=new We,Eo=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),To=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const n={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(s.r=_n(s.r),s.g=_n(s.g),s.b=_n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vi]:{primaries:e,whitePoint:i,transfer:Us,toXYZ:Eo,fromXYZ:To,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Eo,fromXYZ:To,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),n}const Je=Td();function _n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Jn;class Ad{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Jn===void 0&&(Jn=zi("canvas")),Jn.width=e.width,Jn.height=e.height;const s=Jn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Jn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zi("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_n(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_n(t[i]/255)*255):t[i]=_n(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class Ha{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nr(s[a].image)):r.push(nr(s[a]))}else r=nr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function nr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ad.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let Cd=0;const ir=new Y;class Tt extends Mi{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,i=mn,s=mn,r=ft,a=gn,o=Wt,l=It,c=Tt.DEFAULT_ANISOTROPY,d=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=qi(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Hl;Tt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,i=0,s=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],f=l[8],h=l[1],p=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,M=(p+1)/2,T=(m+1)/2,C=(d+h)/4,y=(f+v)/4,_=(x+g)/4;return A>M&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=C/i,r=y/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=C/s,r=_/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=y/r,s=_/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-x)*(g-x)+(f-v)*(f-v)+(h-d)*(h-d));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(f-v)/b,this.z=(h-d)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rd extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new Tt(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ha(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends Rd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ql extends Tt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends Tt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lt{constructor(e,t,i,s,r,a,o,l,c,d,f,h,p,x,v,g){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,f,h,p,x,v,g)}set(e,t,i,s,r,a,o,l,c,d,f,h,p,x,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=f,m[14]=h,m[3]=p,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Qn.setFromMatrixColumn(e,0).length(),r=1/Qn.setFromMatrixColumn(e,1).length(),a=1/Qn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*d,p=a*f,x=o*d,v=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,p=l*f,x=c*d,v=c*f;t[0]=h+v*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=p*o-x,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,p=l*f,x=c*d,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*d,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,p=a*f,x=o*d,v=o*f;t[0]=l*d,t[4]=x*c-p,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,x=o*l,v=o*c;t[0]=l*d,t[4]=v-h*f,t[8]=x*f+p,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*f+x,t[10]=h-v*f}else if(e.order==="XZY"){const h=a*l,p=a*c,x=o*l,v=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=h*f+v,t[5]=a*d,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*d,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Ld)}lookAt(e,t,i){const s=this.elements;return Lt.subVectors(e,t),Lt.lengthSq()===0&&(Lt.z=1),Lt.normalize(),yn.crossVectors(i,Lt),yn.lengthSq()===0&&(Math.abs(i.z)===1?Lt.x+=1e-4:Lt.z+=1e-4,Lt.normalize(),yn.crossVectors(i,Lt)),yn.normalize(),ts.crossVectors(Lt,yn),s[0]=yn.x,s[4]=ts.x,s[8]=Lt.x,s[1]=yn.y,s[5]=ts.y,s[9]=Lt.y,s[2]=yn.z,s[6]=ts.z,s[10]=Lt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],h=i[9],p=i[13],x=i[2],v=i[6],g=i[10],m=i[14],b=i[3],A=i[7],M=i[11],T=i[15],C=s[0],y=s[4],_=s[8],E=s[12],z=s[1],N=s[5],k=s[9],F=s[13],L=s[2],O=s[6],U=s[10],D=s[14],J=s[3],X=s[7],Z=s[11],ne=s[15];return r[0]=a*C+o*z+l*L+c*J,r[4]=a*y+o*N+l*O+c*X,r[8]=a*_+o*k+l*U+c*Z,r[12]=a*E+o*F+l*D+c*ne,r[1]=d*C+f*z+h*L+p*J,r[5]=d*y+f*N+h*O+p*X,r[9]=d*_+f*k+h*U+p*Z,r[13]=d*E+f*F+h*D+p*ne,r[2]=x*C+v*z+g*L+m*J,r[6]=x*y+v*N+g*O+m*X,r[10]=x*_+v*k+g*U+m*Z,r[14]=x*E+v*F+g*D+m*ne,r[3]=b*C+A*z+M*L+T*J,r[7]=b*y+A*N+M*O+T*X,r[11]=b*_+A*k+M*U+T*Z,r[15]=b*E+A*F+M*D+T*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],h=e[10],p=e[14],x=e[3],v=e[7],g=e[11],m=e[15],b=l*p-c*h,A=o*p-c*f,M=o*h-l*f,T=a*p-c*d,C=a*h-l*d,y=a*f-o*d;return t*(v*b-g*A+m*M)-i*(x*b-g*T+m*C)+s*(x*A-v*T+m*y)-r*(x*M-v*C+g*y)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],h=e[10],p=e[11],x=e[12],v=e[13],g=e[14],m=e[15],b=t*o-i*a,A=t*l-s*a,M=t*c-r*a,T=i*l-s*o,C=i*c-r*o,y=s*c-r*l,_=d*v-f*x,E=d*g-h*x,z=d*m-p*x,N=f*g-h*v,k=f*m-p*v,F=h*m-p*g,L=b*F-A*k+M*N+T*z-C*E+y*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=(o*F-l*k+c*N)*O,e[1]=(s*k-i*F-r*N)*O,e[2]=(v*y-g*C+m*T)*O,e[3]=(h*C-f*y-p*T)*O,e[4]=(l*z-a*F-c*E)*O,e[5]=(t*F-s*z+r*E)*O,e[6]=(g*M-x*y-m*A)*O,e[7]=(d*y-h*M+p*A)*O,e[8]=(a*k-o*z+c*_)*O,e[9]=(i*z-t*k-r*_)*O,e[10]=(x*C-v*M+m*b)*O,e[11]=(f*M-d*C-p*b)*O,e[12]=(o*E-a*N-l*_)*O,e[13]=(t*N-i*E+s*_)*O,e[14]=(v*A-x*T-g*b)*O,e[15]=(d*T-f*A+h*b)*O,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,f=o+o,h=r*c,p=r*d,x=r*f,v=a*d,g=a*f,m=o*f,b=l*c,A=l*d,M=l*f,T=i.x,C=i.y,y=i.z;return s[0]=(1-(v+m))*T,s[1]=(p+M)*T,s[2]=(x-A)*T,s[3]=0,s[4]=(p-M)*C,s[5]=(1-(h+m))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(x+A)*y,s[9]=(g-b)*y,s[10]=(1-(h+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinant();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Qn.set(s[0],s[1],s[2]).length();const o=Qn.set(s[4],s[5],s[6]).length(),l=Qn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zt.copy(this);const c=1/a,d=1/o,f=1/l;return zt.elements[0]*=c,zt.elements[1]*=c,zt.elements[2]*=c,zt.elements[4]*=d,zt.elements[5]*=d,zt.elements[6]*=d,zt.elements[8]*=f,zt.elements[9]*=f,zt.elements[10]*=f,t.setFromRotationMatrix(zt),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Jt,l=!1){const c=this.elements,d=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s);let x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Jt)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ki)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Jt,l=!1){const c=this.elements,d=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s);let x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Jt)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===ki)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Qn=new Y,zt=new lt,Nd=new Y(0,0,0),Ld=new Y(1,1,1),yn=new Y,ts=new Y,Lt=new Y,Ao=new lt,wo=new Qt;class rn{constructor(e=0,t=0,i=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ao.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ao,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wo.setFromEuler(this),this.setFromQuaternion(wo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class ec{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const Co=new Y,ei=new Qt,un=new lt,ns=new Y,Ei=new Y,Id=new Y,Ud=new Qt,Ro=new Y(1,0,0),Po=new Y(0,1,0),No=new Y(0,0,1),Lo={type:"added"},Fd={type:"removed"},ti={type:"childadded",child:null},sr={type:"childremoved",child:null};class St extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new Y,t=new rn,i=new Qt,s=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new We}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(Ro,e)}rotateY(e){return this.rotateOnAxis(Po,e)}rotateZ(e){return this.rotateOnAxis(No,e)}translateOnAxis(e,t){return Co.copy(e).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ro,e)}translateY(e){return this.translateOnAxis(Po,e)}translateZ(e){return this.translateOnAxis(No,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ns.copy(e):ns.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Ei,ns,this.up):un.lookAt(ns,Ei,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),ei.setFromRotationMatrix(un),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lo),ti.child=e,this.dispatchEvent(ti),ti.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),sr.child=e,this.dispatchEvent(sr),sr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lo),ti.child=e,this.dispatchEvent(ti),ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ei,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ei,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}St.DEFAULT_UP=new Y(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Li extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Od={type:"move"};class rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Li;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},is={h:0,s:0,l:0};function ar(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=Ed(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ar(a,r,e+1/3),this.g=ar(a,r,e),this.b=ar(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const i=tc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Je.workingToColorSpace(yt.copy(this),e),Math.round($e(yt.r*255,0,255))*65536+Math.round($e(yt.g*255,0,255))*256+Math.round($e(yt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(yt.copy(this),t);const i=yt.r,s=yt.g,r=yt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=Et){Je.workingToColorSpace(yt.copy(this),e);const t=yt.r,i=yt.g,s=yt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(is);const i=Qs(En.h,is.h,t),s=Qs(En.s,is.s,t),r=Qs(En.l,is.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yt=new Ze;Ze.NAMES=tc;class Bd extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Gt=new Y,dn=new Y,or=new Y,hn=new Y,ni=new Y,ii=new Y,Do=new Y,lr=new Y,cr=new Y,ur=new Y,dr=new ut,hr=new ut,fr=new ut;class jt{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gt.subVectors(e,t),s.cross(Gt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gt.subVectors(s,t),dn.subVectors(i,t),or.subVectors(e,t);const a=Gt.dot(Gt),o=Gt.dot(dn),l=Gt.dot(or),c=dn.dot(dn),d=dn.dot(or),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(c*l-o*d)*h,x=(a*d-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(a,hn.y),l.addScaledVector(o,hn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return dr.setScalar(0),hr.setScalar(0),fr.setScalar(0),dr.fromBufferAttribute(e,t),hr.fromBufferAttribute(e,i),fr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(dr,r.x),a.addScaledVector(hr,r.y),a.addScaledVector(fr,r.z),a}static isFrontFacing(e,t,i,s){return Gt.subVectors(i,t),dn.subVectors(e,t),Gt.cross(dn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gt.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Gt.cross(dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return jt.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;ni.subVectors(s,i),ii.subVectors(r,i),lr.subVectors(e,i);const l=ni.dot(lr),c=ii.dot(lr);if(l<=0&&c<=0)return t.copy(i);cr.subVectors(e,s);const d=ni.dot(cr),f=ii.dot(cr);if(d>=0&&f<=d)return t.copy(s);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(ni,a);ur.subVectors(e,r);const p=ni.dot(ur),x=ii.dot(ur);if(x>=0&&p<=x)return t.copy(r);const v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(ii,o);const g=d*x-p*f;if(g<=0&&f-d>=0&&p-x>=0)return Do.subVectors(r,s),o=(f-d)/(f-d+(p-x)),t.copy(s).addScaledVector(Do,o);const m=1/(g+v+h);return a=v*m,o=h*m,t.copy(i).addScaledVector(ni,a).addScaledVector(ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yi{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vt):Vt.fromBufferAttribute(r,a),Vt.applyMatrix4(e.matrixWorld),this.expandByPoint(Vt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ss.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ss.copy(i.boundingBox)),ss.applyMatrix4(e.matrixWorld),this.union(ss)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vt),Vt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ti),rs.subVectors(this.max,Ti),si.subVectors(e.a,Ti),ri.subVectors(e.b,Ti),ai.subVectors(e.c,Ti),Tn.subVectors(ri,si),An.subVectors(ai,ri),Fn.subVectors(si,ai);let t=[0,-Tn.z,Tn.y,0,-An.z,An.y,0,-Fn.z,Fn.y,Tn.z,0,-Tn.x,An.z,0,-An.x,Fn.z,0,-Fn.x,-Tn.y,Tn.x,0,-An.y,An.x,0,-Fn.y,Fn.x,0];return!pr(t,si,ri,ai,rs)||(t=[1,0,0,0,1,0,0,0,1],!pr(t,si,ri,ai,rs))?!1:(as.crossVectors(Tn,An),t=[as.x,as.y,as.z],pr(t,si,ri,ai,rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Vt=new Y,ss=new Yi,si=new Y,ri=new Y,ai=new Y,Tn=new Y,An=new Y,Fn=new Y,Ti=new Y,rs=new Y,as=new Y,On=new Y;function pr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){On.fromArray(n,r);const o=s.x*Math.abs(On.x)+s.y*Math.abs(On.y)+s.z*Math.abs(On.z),l=e.dot(On),c=t.dot(On),d=i.dot(On);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const ht=new Y,os=new tt;let kd=0;class nn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vo,this.updateRanges=[],this.gpuType=Zt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXY(t,os.x,os.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vo&&(e.usage=this.usage),e}}class nc extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ic extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const zd=new Yi,Ai=new Y,mr=new Y;class ja{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ai.subVectors(e,this.center);const t=Ai.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ai,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ai.copy(e.center).add(mr)),this.expandByPoint(Ai.copy(e.center).sub(mr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gd=0;const Ut=new lt,gr=new St,oi=new Y,Dt=new Yi,wi=new Yi,xt=new Y;class Bt extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?ic:nc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ut.makeRotationFromQuaternion(e),this.applyMatrix4(Ut),this}rotateX(e){return Ut.makeRotationX(e),this.applyMatrix4(Ut),this}rotateY(e){return Ut.makeRotationY(e),this.applyMatrix4(Ut),this}rotateZ(e){return Ut.makeRotationZ(e),this.applyMatrix4(Ut),this}translate(e,t,i){return Ut.makeTranslation(e,t,i),this.applyMatrix4(Ut),this}scale(e,t,i){return Ut.makeScale(e,t,i),this.applyMatrix4(Ut),this}lookAt(e){return gr.lookAt(e),gr.updateMatrix(),this.applyMatrix4(gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Dt.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(Dt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];wi.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Dt.min,wi.min),Dt.expandByPoint(xt),xt.addVectors(Dt.max,wi.max),Dt.expandByPoint(xt)):(Dt.expandByPoint(wi.min),Dt.expandByPoint(wi.max))}Dt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)xt.fromBufferAttribute(o,c),l&&(oi.fromBufferAttribute(e,c),xt.add(oi)),s=Math.max(s,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new Y,l[_]=new Y;const c=new Y,d=new Y,f=new Y,h=new tt,p=new tt,x=new tt,v=new Y,g=new Y;function m(_,E,z){c.fromBufferAttribute(i,_),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,z),h.fromBufferAttribute(r,_),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,z),d.sub(c),f.sub(c),p.sub(h),x.sub(h);const N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(v.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(N),o[_].add(v),o[E].add(v),o[z].add(v),l[_].add(g),l[E].add(g),l[z].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,E=b.length;_<E;++_){const z=b[_],N=z.start,k=z.count;for(let F=N,L=N+k;F<L;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const A=new Y,M=new Y,T=new Y,C=new Y;function y(_){T.fromBufferAttribute(s,_),C.copy(T);const E=o[_];A.copy(E),A.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(C,E);const N=M.dot(l[_])<0?-1:1;a.setXYZW(_,A.x,A.y,A.z,N)}for(let _=0,E=b.length;_<E;++_){const z=b[_],N=z.start,k=z.count;for(let F=N,L=N+k;F<L;F+=3)y(e.getX(F+0)),y(e.getX(F+1)),y(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,d=new Y,f=new Y;if(e)for(let h=0,p=e.count;h<p;h+=3){const x=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d);let p=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*d;for(let m=0;m<d;m++)h[x++]=c[p++]}return new nn(h,d,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,f=c.length;d<f;d++){const h=c[d],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],f=r[c];for(let h=0,p=f.length;h<p;h++)d.push(f[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Vd=0;class Ki extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=fi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ur,this.blendDst=Fr,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ur&&(i.blendSrc=this.blendSrc),this.blendDst!==Fr&&(i.blendDst=this.blendDst),this.blendEquation!==jn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_o&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const pn=new Y,xr=new Y,ls=new Y,wn=new Y,_r=new Y,cs=new Y,vr=new Y;class Hd{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pn.copy(this.origin).addScaledVector(this.direction,t),pn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xr.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),wn.copy(this.origin).sub(xr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ls),o=wn.dot(this.direction),l=-wn.dot(ls),c=wn.lengthSq(),d=Math.abs(1-a*a);let f,h,p,x;if(d>0)if(f=a*l-o,h=a*o-l,x=r*d,f>=0)if(h>=-x)if(h<=x){const v=1/d;f*=v,h*=v,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xr).addScaledVector(ls,h),p}intersectSphere(e,t){pn.subVectors(e.center,this.origin);const i=pn.dot(this.direction),s=pn.dot(pn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pn)!==null}intersectTriangle(e,t,i,s,r){_r.subVectors(t,e),cs.subVectors(i,e),vr.crossVectors(_r,cs);let a=this.direction.dot(vr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wn.subVectors(this.origin,e);const l=o*this.direction.dot(cs.crossVectors(wn,cs));if(l<0)return null;const c=o*this.direction.dot(_r.cross(wn));if(c<0||l+c>a)return null;const d=-o*wn.dot(vr);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sc extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Io=new lt,Bn=new Hd,us=new ja,Uo=new Y,ds=new Y,hs=new Y,fs=new Y,Sr=new Y,ps=new Y,Fo=new Y,ms=new Y;class an extends St{constructor(e=new Bt,t=new sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ps.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],f=r[l];d!==0&&(Sr.fromBufferAttribute(f,e),a?ps.addScaledVector(Sr,d):ps.addScaledVector(Sr.sub(t),d))}t.add(ps)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),us.copy(i.boundingSphere),us.applyMatrix4(r),Bn.copy(e.ray).recast(e.near),!(us.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(us,Uo)===null||Bn.origin.distanceToSquared(Uo)>(e.far-e.near)**2))&&(Io.copy(r).invert(),Bn.copy(e.ray).applyMatrix4(Io),!(i.boundingBox!==null&&Bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bn)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=h.length;x<v;x++){const g=h[x],m=a[g.materialIndex],b=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=b,T=A;M<T;M+=3){const C=o.getX(M),y=o.getX(M+1),_=o.getX(M+2);s=gs(this,m,e,i,c,d,f,C,y,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){const b=o.getX(g),A=o.getX(g+1),M=o.getX(g+2);s=gs(this,a,e,i,c,d,f,b,A,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=h.length;x<v;x++){const g=h[x],m=a[g.materialIndex],b=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=b,T=A;M<T;M+=3){const C=M,y=M+1,_=M+2;s=gs(this,m,e,i,c,d,f,C,y,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){const b=g,A=g+1,M=g+2;s=gs(this,a,e,i,c,d,f,b,A,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function jd(n,e,t,i,s,r,a,o){let l;if(e.side===Pt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Nn,o),l===null)return null;ms.copy(o),ms.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ms);return c<t.near||c>t.far?null:{distance:c,point:ms.clone(),object:n}}function gs(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ds),n.getVertexPosition(l,hs),n.getVertexPosition(c,fs);const d=jd(n,e,t,i,ds,hs,fs,Fo);if(d){const f=new Y;jt.getBarycoord(Fo,ds,hs,fs,f),s&&(d.uv=jt.getInterpolatedAttribute(s,o,l,c,f,new tt)),r&&(d.uv1=jt.getInterpolatedAttribute(r,o,l,c,f,new tt)),a&&(d.normal=jt.getInterpolatedAttribute(a,o,l,c,f,new Y),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new Y,materialIndex:0};jt.getNormal(ds,hs,fs,h.normal),d.face=h,d.barycoord=f}return d}class zs extends Tt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=vt,d=vt,f,h){super(null,a,o,l,c,d,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mr=new Y,Wd=new Y,Xd=new We;class Hn{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Mr.subVectors(i,t).cross(Wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Mr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Xd.getNormalMatrix(e),s=this.coplanarPoint(Mr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kn=new ja,qd=new tt(.5,.5),xs=new Y;class Wa{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jt,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],f=r[5],h=r[6],p=r[7],x=r[8],v=r[9],g=r[10],m=r[11],b=r[12],A=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,p-d,m-x,T-b).normalize(),s[1].setComponents(c+a,p+d,m+x,T+b).normalize(),s[2].setComponents(c+o,p+f,m+v,T+A).normalize(),s[3].setComponents(c-o,p-f,m-v,T-A).normalize(),i)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,p-h,m-g,T-M).normalize();else if(s[4].setComponents(c-l,p-h,m-g,T-M).normalize(),t===Jt)s[5].setComponents(c+l,p+h,m+g,T+M).normalize();else if(t===ki)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(e){kn.center.set(0,0,0);const t=qd.distanceTo(e.center);return kn.radius=.7071067811865476+t,kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(xs.x=s.normal.x>0?e.max.x:e.min.x,xs.y=s.normal.y>0?e.max.y:e.min.y,xs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rc extends Tt{constructor(e=[],t=Yn,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gi extends Tt{constructor(e,t,i=sn,s,r,a,o=vt,l=vt,c,d=Sn,f=1){if(d!==Sn&&d!==Xn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yd extends Gi{constructor(e,t=sn,i=Yn,s,r,a=vt,o=vt,l,c=Sn){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ac extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $i extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],f=[];let h=0,p=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function x(v,g,m,b,A,M,T,C,y,_,E){const z=M/y,N=T/_,k=M/2,F=T/2,L=C/2,O=y+1,U=_+1;let D=0,J=0;const X=new Y;for(let Z=0;Z<U;Z++){const ne=Z*N-F;for(let H=0;H<O;H++){const re=H*z-k;X[v]=re*b,X[g]=ne*A,X[m]=L,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[m]=C>0?1:-1,d.push(X.x,X.y,X.z),f.push(H/y),f.push(1-Z/_),D+=1}}for(let Z=0;Z<_;Z++)for(let ne=0;ne<y;ne++){const H=h+ne+O*Z,re=h+ne+O*(Z+1),Ae=h+(ne+1)+O*(Z+1),ue=h+(ne+1)+O*Z;l.push(H,re,ue),l.push(re,Ae,ue),J+=6}o.addGroup(p,J,E),p+=J,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gs extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,f=e/o,h=t/l,p=[],x=[],v=[],g=[];for(let m=0;m<d;m++){const b=m*h-a;for(let A=0;A<c;A++){const M=A*f-r;x.push(M,-b,0),v.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){const A=b+c*m,M=b+c*(m+1),T=b+1+c*(m+1),C=b+1+c*m;p.push(A,M,C),p.push(M,T,C)}this.setIndex(p),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.width,e.height,e.widthSegments,e.heightSegments)}}function Si(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function At(n){const e={};for(let t=0;t<n.length;t++){const i=Si(n[t]);for(const s in i)e[s]=i[s]}return e}function Kd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function oc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const $d={clone:Si,merge:At};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Qd extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vi extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eh extends Vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class th extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nh extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const br={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Oo(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Oo(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Oo(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ih{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){const f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=c.length;f<h;f+=2){const p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sh=new ih;class Xa{constructor(e){this.manager=e!==void 0?e:sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";const li=new WeakMap;class rh extends Xa{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=br.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=li.get(a);f===void 0&&(f=[],li.set(a,f)),f.push({onLoad:t,onError:s})}return a}const o=zi("img");function l(){d(),t&&t(this);const f=li.get(this)||[];for(let h=0;h<f.length;h++){const p=f[h];p.onLoad&&p.onLoad(this)}li.delete(this),r.manager.itemEnd(e)}function c(f){d(),s&&s(f),br.remove(`image:${e}`);const h=li.get(this)||[];for(let p=0;p<h.length;p++){const x=h[p];x.onError&&x.onError(f)}li.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),br.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class ah extends Xa{constructor(e){super(e)}load(e,t,i,s){const r=new Tt,a=new rh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class lc extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class oh extends lc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const yr=new lt,Bo=new Y,ko=new Y;class lh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=It,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Bo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bo),ko.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ko),t.updateMatrixWorld(),yr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yr,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===ki||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const _s=new Y,vs=new Qt,Yt=new Y;class cc extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_s,vs,Yt),Yt.x===1&&Yt.y===1&&Yt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_s,vs,Yt.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(_s,vs,Yt),Yt.x===1&&Yt.y===1&&Yt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_s,vs,Yt.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new Y,zo=new tt,Go=new tt;class Ht extends cc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z)}getViewSize(e,t){return this.getViewBounds(e,zo,Go),t.subVectors(Go,zo)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Js*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Vs extends cc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ch extends lh{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uh extends lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ci=-90,ui=1;class dh extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(ci,ui,e,t);s.layers=this.layers,this.add(s);const r=new Ht(ci,ui,e,t);r.layers=this.layers,this.add(r);const a=new Ht(ci,ui,e,t);a.layers=this.layers,this.add(a);const o=new Ht(ci,ui,e,t);o.layers=this.layers,this.add(o);const l=new Ht(ci,ui,e,t);l.layers=this.layers,this.add(l);const c=new Ht(ci,ui,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Jt)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ki)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,h,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class hh extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Vo(n,e,t,i){const s=fh(i);switch(t){case Yl:return n*e;case $l:return n*e/s.components*s.byteLength;case Ba:return n*e/s.components*s.byteLength;case _i:return n*e*2/s.components*s.byteLength;case ka:return n*e*2/s.components*s.byteLength;case Kl:return n*e*3/s.components*s.byteLength;case Wt:return n*e*4/s.components*s.byteLength;case za:return n*e*4/s.components*s.byteLength;case ws:case Cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rs:case Ps:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xr:case Yr:return Math.max(n,16)*Math.max(e,8)/4;case Wr:case qr:return Math.max(n,8)*Math.max(e,8)/2;case Kr:case $r:case Jr:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zr:case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ia:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ra:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case aa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case la:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ca:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ua:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case da:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ha:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ma:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ga:case xa:case _a:return Math.ceil(n/4)*Math.ceil(e/4)*16;case va:case Sa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ma:case ba:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fh(n){switch(n){case It:case jl:return{byteLength:1,components:1};case Oi:case Wl:case vn:return{byteLength:2,components:1};case Fa:case Oa:return{byteLength:2,components:4};case sn:case Ua:case Zt:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);function uc(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ph(n){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const d=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,d);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){const x=f[h],v=f[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++h,f[h]=v)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){const v=f[p];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var mh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_h=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Eh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Th=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ah=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ch=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ih=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Oh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Bh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$h=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,If=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ep=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,up=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ep=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ip=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Op=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:mh,alphahash_pars_fragment:gh,alphamap_fragment:xh,alphamap_pars_fragment:_h,alphatest_fragment:vh,alphatest_pars_fragment:Sh,aomap_fragment:Mh,aomap_pars_fragment:bh,batching_pars_vertex:yh,batching_vertex:Eh,begin_vertex:Th,beginnormal_vertex:Ah,bsdfs:wh,iridescence_fragment:Ch,bumpmap_pars_fragment:Rh,clipping_planes_fragment:Ph,clipping_planes_pars_fragment:Nh,clipping_planes_pars_vertex:Lh,clipping_planes_vertex:Dh,color_fragment:Ih,color_pars_fragment:Uh,color_pars_vertex:Fh,color_vertex:Oh,common:Bh,cube_uv_reflection_fragment:kh,defaultnormal_vertex:zh,displacementmap_pars_vertex:Gh,displacementmap_vertex:Vh,emissivemap_fragment:Hh,emissivemap_pars_fragment:jh,colorspace_fragment:Wh,colorspace_pars_fragment:Xh,envmap_fragment:qh,envmap_common_pars_fragment:Yh,envmap_pars_fragment:Kh,envmap_pars_vertex:$h,envmap_physical_pars_fragment:lf,envmap_vertex:Zh,fog_vertex:Jh,fog_pars_vertex:Qh,fog_fragment:ef,fog_pars_fragment:tf,gradientmap_pars_fragment:nf,lightmap_pars_fragment:sf,lights_lambert_fragment:rf,lights_lambert_pars_fragment:af,lights_pars_begin:of,lights_toon_fragment:cf,lights_toon_pars_fragment:uf,lights_phong_fragment:df,lights_phong_pars_fragment:hf,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:xf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:Mf,map_fragment:bf,map_pars_fragment:yf,map_particle_fragment:Ef,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:wf,morphinstance_vertex:Cf,morphcolor_vertex:Rf,morphnormal_vertex:Pf,morphtarget_pars_vertex:Nf,morphtarget_vertex:Lf,normal_fragment_begin:Df,normal_fragment_maps:If,normal_pars_fragment:Uf,normal_pars_vertex:Ff,normal_vertex:Of,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:zf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Vf,opaque_fragment:Hf,packing:jf,premultiplied_alpha_fragment:Wf,project_vertex:Xf,dithering_fragment:qf,dithering_pars_fragment:Yf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Jf,shadowmap_vertex:Qf,shadowmask_pars_fragment:ep,skinbase_vertex:tp,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:rp,specularmap_pars_fragment:ap,tonemapping_fragment:op,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:up,uv_pars_fragment:dp,uv_pars_vertex:hp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:xp,backgroundCube_frag:_p,cube_vert:vp,cube_frag:Sp,depth_vert:Mp,depth_frag:bp,distance_vert:yp,distance_frag:Ep,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:wp,linedashed_frag:Cp,meshbasic_vert:Rp,meshbasic_frag:Pp,meshlambert_vert:Np,meshlambert_frag:Lp,meshmatcap_vert:Dp,meshmatcap_frag:Ip,meshnormal_vert:Up,meshnormal_frag:Fp,meshphong_vert:Op,meshphong_frag:Bp,meshphysical_vert:kp,meshphysical_frag:zp,meshtoon_vert:Gp,meshtoon_frag:Vp,points_vert:Hp,points_frag:jp,shadow_vert:Wp,shadow_frag:Xp,sprite_vert:qp,sprite_frag:Yp},xe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},$t={basic:{uniforms:At([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:At([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:At([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:At([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:At([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:At([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:At([xe.points,xe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:At([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:At([xe.common,xe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:At([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:At([xe.sprite,xe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:At([xe.common,xe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:At([xe.lights,xe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};$t.physical={uniforms:At([$t.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Ss={r:0,b:0,g:0},zn=new rn,Kp=new lt;function $p(n,e,t,i,s,r){const a=new Ze(0);let o=s===!0?0:1,l,c,d=null,f=0,h=null;function p(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){const M=b.backgroundBlurriness>0;A=e.get(A,M)}return A}function x(b){let A=!1;const M=p(b);M===null?g(a,o):M&&M.isColor&&(g(M,1),A=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,A){const M=p(A);M&&(M.isCubeTexture||M.mapping===ks)?(c===void 0&&(c=new an(new $i(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Si($t.backgroundCube.uniforms),vertexShader:$t.backgroundCube.vertexShader,fragmentShader:$t.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),zn.copy(A.backgroundRotation),zn.x*=-1,zn.y*=-1,zn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(zn)),c.material.toneMapped=Je.getTransfer(M.colorSpace)!==it,(d!==M||f!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new an(new Gs(2,2),new on({name:"BackgroundMaterial",uniforms:Si($t.background.uniforms),vertexShader:$t.background.vertexShader,fragmentShader:$t.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Je.getTransfer(M.colorSpace)!==it,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,A){b.getRGB(Ss,oc(n)),t.buffers.color.setClear(Ss.r,Ss.g,Ss.b,A,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,A=1){a.set(b),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:x,addToRenderList:v,dispose:m}}function Zp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(N,k,F,L,O){let U=!1;const D=f(N,L,F,k);r!==D&&(r=D,c(r.object)),U=p(N,L,F,O),U&&x(N,L,F,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(N,k,F,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function d(N){return n.deleteVertexArray(N)}function f(N,k,F,L){const O=L.wireframe===!0;let U=i[k.id];U===void 0&&(U={},i[k.id]=U);const D=N.isInstancedMesh===!0?N.id:0;let J=U[D];J===void 0&&(J={},U[D]=J);let X=J[F.id];X===void 0&&(X={},J[F.id]=X);let Z=X[O];return Z===void 0&&(Z=h(l()),X[O]=Z),Z}function h(N){const k=[],F=[],L=[];for(let O=0;O<t;O++)k[O]=0,F[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:L,object:N,attributes:{},index:null}}function p(N,k,F,L){const O=r.attributes,U=k.attributes;let D=0;const J=F.getAttributes();for(const X in J)if(J[X].location>=0){const ne=O[X];let H=U[X];if(H===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(H=N.instanceColor)),ne===void 0||ne.attribute!==H||H&&ne.data!==H.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function x(N,k,F,L){const O={},U=k.attributes;let D=0;const J=F.getAttributes();for(const X in J)if(J[X].location>=0){let ne=U[X];ne===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor));const H={};H.attribute=ne,ne&&ne.data&&(H.data=ne.data),O[X]=H,D++}r.attributes=O,r.attributesNum=D,r.index=L}function v(){const N=r.newAttributes;for(let k=0,F=N.length;k<F;k++)N[k]=0}function g(N){m(N,0)}function m(N,k){const F=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;F[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),O[N]!==k&&(n.vertexAttribDivisor(N,k),O[N]=k)}function b(){const N=r.newAttributes,k=r.enabledAttributes;for(let F=0,L=k.length;F<L;F++)k[F]!==N[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function A(N,k,F,L,O,U,D){D===!0?n.vertexAttribIPointer(N,k,F,O,U):n.vertexAttribPointer(N,k,F,L,O,U)}function M(N,k,F,L){v();const O=L.attributes,U=F.getAttributes(),D=k.defaultAttributeValues;for(const J in U){const X=U[J];if(X.location>=0){let Z=O[J];if(Z===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){const ne=Z.normalized,H=Z.itemSize,re=e.get(Z);if(re===void 0)continue;const Ae=re.buffer,ue=re.type,j=re.bytesPerElement,ee=ue===n.INT||ue===n.UNSIGNED_INT||Z.gpuType===Ua;if(Z.isInterleavedBufferAttribute){const se=Z.data,ye=se.stride,me=Z.offset;if(se.isInstancedInterleavedBuffer){for(let K=0;K<X.locationSize;K++)m(X.location+K,se.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let K=0;K<X.locationSize;K++)g(X.location+K);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let K=0;K<X.locationSize;K++)A(X.location+K,H/X.locationSize,ue,ne,ye*j,(me+H/X.locationSize*K)*j,ee)}else{if(Z.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)m(X.location+se,Z.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let se=0;se<X.locationSize;se++)g(X.location+se);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let se=0;se<X.locationSize;se++)A(X.location+se,H/X.locationSize,ue,ne,H*j,H/X.locationSize*se*j,ee)}}else if(D!==void 0){const ne=D[J];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(X.location,ne);break;case 3:n.vertexAttrib3fv(X.location,ne);break;case 4:n.vertexAttrib4fv(X.location,ne);break;default:n.vertexAttrib1fv(X.location,ne)}}}}b()}function T(){E();for(const N in i){const k=i[N];for(const F in k){const L=k[F];for(const O in L){const U=L[O];for(const D in U)d(U[D].object),delete U[D];delete L[O]}}delete i[N]}}function C(N){if(i[N.id]===void 0)return;const k=i[N.id];for(const F in k){const L=k[F];for(const O in L){const U=L[O];for(const D in U)d(U[D].object),delete U[D];delete L[O]}}delete i[N.id]}function y(N){for(const k in i){const F=i[k];for(const L in F){const O=F[L];if(O[N.id]===void 0)continue;const U=O[N.id];for(const D in U)d(U[D].object),delete U[D];delete O[N.id]}}}function _(N){for(const k in i){const F=i[k],L=N.isInstancedMesh===!0?N.id:0,O=F[L];if(O!==void 0){for(const U in O){const D=O[U];for(const J in D)d(D[J].object),delete D[J];delete O[U]}delete F[L],Object.keys(F).length===0&&delete i[k]}}}function E(){z(),a=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Jp(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,f){f!==0&&(n.drawArraysInstanced(i,c,d,f),t.update(d,i,f))}function o(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=d[x];t.update(p,i,1)}function l(c,d,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],d[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,f);let x=0;for(let v=0;v<f;v++)x+=d[v]*h[v];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Wt&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const _=y===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==It&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Zt&&!_)}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(He("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:C}}function em(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Hn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=d(f,h,0)},this.setState=function(f,h,p){const x=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?d(null):c();else{const b=r?0:i,A=b*4;let M=m.clippingState||null;l.value=M,M=d(x,h,A,p);for(let T=0;T!==A;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,p,x){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,x!==!0||g===null){const m=p+v*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,M=p;A!==v;++A,M+=4)a.copy(f[A]).applyMatrix4(b,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const Pn=4,Ho=[.125,.215,.35,.446,.526,.582],Wn=20,tm=256,Ci=new Vs,jo=new Ze;let Er=null,Tr=0,Ar=0,wr=!1;const nm=new Y;class Wo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=nm}=r;Er=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Ar=this._renderer.getActiveMipmapLevel(),wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Er,Tr,Ar),this._renderer.xr.enabled=wr,e.scissorTest=!1,di(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yn||e.mapping===xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Er=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Ar=this._renderer.getActiveMipmapLevel(),wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ft,minFilter:ft,generateMipmaps:!1,type:vn,format:Wt,colorSpace:vi,depthBuffer:!1},s=Xo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xo(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=im(r)),this._blurMaterial=rm(r,e,t),this._ggxMaterial=sm(r,e,t)}return s}_compileMaterial(e){const t=new an(new Bt,e);this._renderer.compile(t,Ci)}_sceneToCubeUV(e,t,i,s,r){const l=new Ht(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(jo),f.toneMapping=en,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new an(new $i,new sc({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,g=v.material;let m=!1;const b=e.background;b?b.isColor&&(g.color.copy(b),e.background=null,m=!0):(g.color.copy(jo),m=!0);for(let A=0;A<6;A++){const M=A%3;M===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[A],r.y,r.z)):M===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[A]));const T=this._cubeSize;di(s,M*T,A>2?T:0,T,T),f.setRenderTarget(s),m&&f.render(v,l),f.render(e,l)}f.toneMapping=p,f.autoClear=h,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Yn||e.mapping===xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qo());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;di(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ci)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,c=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-d*d),h=0+c*1.25,p=f*h,{_lodMax:x}=this,v=this._sizeLods[i],g=3*v*(i>x-Pn?i-x+Pn:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,di(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(o,Ci),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-i,di(e,g,m,3*v,2*v),s.setRenderTarget(e),s.render(o,Ci)}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");const d=3,f=this._lodMeshes[s];f.material=c;const h=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Wn-1),v=r/x,g=isFinite(r)?1+Math.floor(d*v):Wn;g>Wn&&He(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Wn}`);const m=[];let b=0;for(let y=0;y<Wn;++y){const _=y/v,E=Math.exp(-_*_/2);m.push(E),y===0?b+=E:y<g&&(b+=2*E)}for(let y=0;y<m.length;y++)m[y]=m[y]/b;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:A}=this;h.dTheta.value=x,h.mipInt.value=A-i;const M=this._sizeLods[s],T=3*M*(s>A-Pn?s-A+Pn:0),C=4*(this._cubeSize-M);di(t,T,C,3*M,2*M),l.setRenderTarget(t),l.render(f,Ci)}}function im(n){const e=[],t=[],i=[];let s=n;const r=n-Pn+1+Ho.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Pn?l=Ho[a-n+Pn-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),d=-c,f=1+c,h=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,x=6,v=3,g=2,m=1,b=new Float32Array(v*x*p),A=new Float32Array(g*x*p),M=new Float32Array(m*x*p);for(let C=0;C<p;C++){const y=C%3*2/3-1,_=C>2?0:-1,E=[y,_,0,y+2/3,_,0,y+2/3,_+1,0,y,_,0,y+2/3,_+1,0,y,_+1,0];b.set(E,v*x*C),A.set(h,g*x*C);const z=[C,C,C,C,C,C];M.set(z,m*x*C)}const T=new Bt;T.setAttribute("position",new nn(b,v)),T.setAttribute("uv",new nn(A,g)),T.setAttribute("faceIndex",new nn(M,m)),i.push(new an(T,null)),s>Pn&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Xo(n,e,t){const i=new tn(n,e,t);return i.texture.mapping=ks,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function di(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function sm(n,e,t){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:tm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hs(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function rm(n,e,t){const i=new Float32Array(Wn),s=new Y(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Wn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function qo(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Yo(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Hs(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class dc extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new rc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new $i(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Si(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pt,blending:xn});r.uniforms.tEquirect.value=t;const a=new an(s,r),o=t.minFilter;return t.minFilter===gn&&(t.minFilter=ft),new dh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}function am(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===As||p===$s)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const v=new dc(x.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const p=h.mapping,x=p===As||p===$s,v=p===Yn||p===xi;if(x||v){let g=t.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Wo(n)),g=x?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const b=h.image;return x&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new Wo(n)),g=x?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,p){return p===As?h.mapping=Yn:p===$s&&(h.mapping=xi),h}function l(h){let p=0;const x=6;for(let v=0;v<x;v++)h[v]!==void 0&&p++;return p===x}function c(h){const p=h.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function om(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Fs("WebGLRenderer: "+i+" extension not supported."),s}}}function lm(n,e,t,i){const s={},r=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(f){const h=[],p=f.index,x=f.attributes.position;let v=0;if(x===void 0)return;if(p!==null){const b=p.array;v=p.version;for(let A=0,M=b.length;A<M;A+=3){const T=b[A+0],C=b[A+1],y=b[A+2];h.push(T,C,C,y,y,T)}}else{const b=x.array;v=x.version;for(let A=0,M=b.length/3-1;A<M;A+=3){const T=A+0,C=A+1,y=A+2;h.push(T,C,C,y,y,T)}}const g=new(x.count>=65535?ic:nc)(h,1);g.version=v;const m=r.get(f);m&&e.remove(m),r.set(f,g)}function d(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function cm(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*a),t.update(p,i,1)}function c(h,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,h*a,x),t.update(p,i,x))}function d(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];t.update(g,i,1)}function f(h,p,x,v){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/a,p[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,v,0,x);let m=0;for(let b=0;b<x;b++)m+=p[b]*v[b];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function um(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function dm(n,e,t){const i=new WeakMap,s=new ut;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let E=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let A=0;p===!0&&(A=1),x===!0&&(A=2),v===!0&&(A=3);let M=o.attributes.position.count*A,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const C=new Float32Array(M*T*4*f),y=new Ql(C,M,T,f);y.type=Zt,y.needsUpdate=!0;const _=A*4;for(let z=0;z<f;z++){const N=g[z],k=m[z],F=b[z],L=M*T*4*z;for(let O=0;O<N.count;O++){const U=O*_;p===!0&&(s.fromBufferAttribute(N,O),C[L+U+0]=s.x,C[L+U+1]=s.y,C[L+U+2]=s.z,C[L+U+3]=0),x===!0&&(s.fromBufferAttribute(k,O),C[L+U+4]=s.x,C[L+U+5]=s.y,C[L+U+6]=s.z,C[L+U+7]=0),v===!0&&(s.fromBufferAttribute(F,O),C[L+U+8]=s.x,C[L+U+9]=s.y,C[L+U+10]=s.z,C[L+U+11]=F.itemSize===4?s.w:1)}}h={count:f,texture:y,size:new tt(M,T)},i.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function hm(n,e,t,i,s){let r=new WeakMap;function a(c){const d=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const fm={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[kl]:"CINEON_TONE_MAPPING",[Ia]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};function pm(n,e,t,i,s){const r=new tn(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),a=new tn(e,t,{type:vn,depthBuffer:!1,stencilBuffer:!1}),o=new Bt;o.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new wt([0,2,0,0,2,0],2));const l=new Qd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new an(o,l),d=new Vs(-1,1,1,-1,0,1);let f=null,h=null,p=!1,x,v=null,g=[],m=!1;this.setSize=function(b,A){r.setSize(b,A),a.setSize(b,A);for(let M=0;M<g.length;M++){const T=g[M];T.setSize&&T.setSize(b,A)}},this.setEffects=function(b){g=b,m=g.length>0&&g[0].isRenderPass===!0;const A=r.width,M=r.height;for(let T=0;T<g.length;T++){const C=g[T];C.setSize&&C.setSize(A,M)}},this.begin=function(b,A){if(p||b.toneMapping===en&&g.length===0)return!1;if(v=A,A!==null){const M=A.width,T=A.height;(r.width!==M||r.height!==T)&&this.setSize(M,T)}return m===!1&&b.setRenderTarget(r),x=b.toneMapping,b.toneMapping=en,!0},this.hasRenderPass=function(){return m},this.end=function(b,A){b.toneMapping=x,p=!0;let M=r,T=a;for(let C=0;C<g.length;C++){const y=g[C];if(y.enabled!==!1&&(y.render(b,T,M,A),y.needsSwap!==!1)){const _=M;M=T,T=_}}if(f!==b.outputColorSpace||h!==b.toneMapping){f=b.outputColorSpace,h=b.toneMapping,l.defines={},Je.getTransfer(f)===it&&(l.defines.SRGB_TRANSFER="");const C=fm[h];C&&(l.defines[C]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(v),b.render(c,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}const hc=new Tt,Ea=new Gi(1,1),fc=new Ql,pc=new Pd,mc=new rc,Ko=[],$o=[],Zo=new Float32Array(16),Jo=new Float32Array(9),Qo=new Float32Array(4);function bi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Ko[s];if(r===void 0&&(r=new Float32Array(s),Ko[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function js(n,e){let t=$o[e];t===void 0&&(t=new Int32Array(e),$o[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;n.uniform2fv(this.addr,e),mt(t,e)}}function xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;n.uniform3fv(this.addr,e),mt(t,e)}}function _m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;n.uniform4fv(this.addr,e),mt(t,e)}}function vm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;Qo.set(i),n.uniformMatrix2fv(this.addr,!1,Qo),mt(t,i)}}function Sm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;Jo.set(i),n.uniformMatrix3fv(this.addr,!1,Jo),mt(t,i)}}function Mm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;Zo.set(i),n.uniformMatrix4fv(this.addr,!1,Zo),mt(t,i)}}function bm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;n.uniform2iv(this.addr,e),mt(t,e)}}function Em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;n.uniform3iv(this.addr,e),mt(t,e)}}function Tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;n.uniform4iv(this.addr,e),mt(t,e)}}function Am(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;n.uniform2uiv(this.addr,e),mt(t,e)}}function Cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;n.uniform3uiv(this.addr,e),mt(t,e)}}function Rm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;n.uniform4uiv(this.addr,e),mt(t,e)}}function Pm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ea.compareFunction=t.isReversedDepthBuffer()?Va:Ga,r=Ea):r=hc,t.setTexture2D(e||r,s)}function Nm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pc,s)}function Lm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||mc,s)}function Dm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fc,s)}function Im(n){switch(n){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return _m;case 35674:return vm;case 35675:return Sm;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return ym;case 35668:case 35672:return Em;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return wm;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Um(n,e){n.uniform1fv(this.addr,e)}function Fm(n,e){const t=bi(e,this.size,2);n.uniform2fv(this.addr,t)}function Om(n,e){const t=bi(e,this.size,3);n.uniform3fv(this.addr,t)}function Bm(n,e){const t=bi(e,this.size,4);n.uniform4fv(this.addr,t)}function km(n,e){const t=bi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zm(n,e){const t=bi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gm(n,e){const t=bi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vm(n,e){n.uniform1iv(this.addr,e)}function Hm(n,e){n.uniform2iv(this.addr,e)}function jm(n,e){n.uniform3iv(this.addr,e)}function Wm(n,e){n.uniform4iv(this.addr,e)}function Xm(n,e){n.uniform1uiv(this.addr,e)}function qm(n,e){n.uniform2uiv(this.addr,e)}function Ym(n,e){n.uniform3uiv(this.addr,e)}function Km(n,e){n.uniform4uiv(this.addr,e)}function $m(n,e,t){const i=this.cache,s=e.length,r=js(t,s);pt(i,r)||(n.uniform1iv(this.addr,r),mt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ea:a=hc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zm(n,e,t){const i=this.cache,s=e.length,r=js(t,s);pt(i,r)||(n.uniform1iv(this.addr,r),mt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pc,r[a])}function Jm(n,e,t){const i=this.cache,s=e.length,r=js(t,s);pt(i,r)||(n.uniform1iv(this.addr,r),mt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||mc,r[a])}function Qm(n,e,t){const i=this.cache,s=e.length,r=js(t,s);pt(i,r)||(n.uniform1iv(this.addr,r),mt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fc,r[a])}function eg(n){switch(n){case 5126:return Um;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return km;case 35675:return zm;case 35676:return Gm;case 5124:case 35670:return Vm;case 35667:case 35671:return Hm;case 35668:case 35672:return jm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}class tg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Im(t.type)}}class ng{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eg(t.type)}}class ig{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Cr=/(\w+)(\])?(\[|\.)?/g;function el(n,e){n.seq.push(e),n.map[e.id]=e}function sg(n,e,t){const i=n.name,s=i.length;for(Cr.lastIndex=0;;){const r=Cr.exec(i),a=Cr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){el(t,c===void 0?new tg(o,n,e):new ng(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new ig(o),el(t,f)),t=f}}}class Ns{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function tl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const rg=37297;let ag=0;function og(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const nl=new We;function lg(n){Je._getMatrix(nl,Je.workingColorSpace,n);const e=`mat3( ${nl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case Us:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function il(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+og(n.getShaderSource(e),o)}else return r}function cg(n,e){const t=lg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ug={[Ol]:"Linear",[Bl]:"Reinhard",[kl]:"Cineon",[Ia]:"ACESFilmic",[Gl]:"AgX",[Vl]:"Neutral",[zl]:"Custom"};function dg(n,e){const t=ug[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ms=new Y;function hg(){Je.getLuminanceCoefficients(Ms);const n=Ms.x.toFixed(4),e=Ms.y.toFixed(4),t=Ms.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Di).join(`
`)}function pg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Di(n){return n!==""}function sl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(n){return n.replace(gg,_g)}const xg=new Map;function _g(n,e){let t=Xe[e];if(t===void 0){const i=xg.get(e);if(i!==void 0)t=Xe[i],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ta(t)}const vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(n){return n.replace(vg,Sg)}function Sg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ol(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Mg={[Ts]:"SHADOWMAP_TYPE_PCF",[Ni]:"SHADOWMAP_TYPE_VSM"};function bg(n){return Mg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yg={[Yn]:"ENVMAP_TYPE_CUBE",[xi]:"ENVMAP_TYPE_CUBE",[ks]:"ENVMAP_TYPE_CUBE_UV"};function Eg(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":yg[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Tg={[xi]:"ENVMAP_MODE_REFRACTION"};function Ag(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wg={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function Cg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wg[n.combine]||"ENVMAP_BLENDING_NONE"}function Rg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Pg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=bg(t),c=Eg(t),d=Ag(t),f=Cg(t),h=Rg(t),p=fg(t),x=pg(r),v=s.createProgram();let g,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Di).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Di).join(`
`),m.length>0&&(m+=`
`)):(g=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Di).join(`
`),m=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==en?"#define TONE_MAPPING":"",t.toneMapping!==en?Xe.tonemapping_pars_fragment:"",t.toneMapping!==en?dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,cg("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Di).join(`
`)),a=Ta(a),a=sl(a,t),a=rl(a,t),o=Ta(o),o=sl(o,t),o=rl(o,t),a=al(a),o=al(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===So?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===So?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const A=b+g+a,M=b+m+o,T=tl(s,s.VERTEX_SHADER,A),C=tl(s,s.FRAGMENT_SHADER,M);s.attachShader(v,T),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(N){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(C)||"",O=k.trim(),U=F.trim(),D=L.trim();let J=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,C);else{const Z=il(s,T,"vertex"),ne=il(s,C,"fragment");et("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+Z+`
`+ne)}else O!==""?He("WebGLProgram: Program Info Log:",O):(U===""||D==="")&&(X=!1);X&&(N.diagnostics={runnable:J,programLog:O,vertexShader:{log:U,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(T),s.deleteShader(C),_=new Ns(s,v),E=mg(s,v)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(v,rg)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ag++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=C,this}let Ng=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Dg(e),t.set(e,i)),i}}class Dg{constructor(e){this.id=Ng++,this.code=e,this.usedTimes=0}}function Ig(n,e,t,i,s,r){const a=new ec,o=new Lg,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer;let h=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,E,z,N,k){const F=N.fog,L=k.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||O,U),J=D&&D.mapping===ks?D.image.height:null,X=p[_.type];_.precision!==null&&(h=i.getMaxPrecision(_.precision),h!==_.precision&&He("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=Z!==void 0?Z.length:0;let H=0;L.morphAttributes.position!==void 0&&(H=1),L.morphAttributes.normal!==void 0&&(H=2),L.morphAttributes.color!==void 0&&(H=3);let re,Ae,ue,j;if(X){const nt=$t[X];re=nt.vertexShader,Ae=nt.fragmentShader}else re=_.vertexShader,Ae=_.fragmentShader,o.update(_),ue=o.getVertexShaderID(_),j=o.getFragmentShaderID(_);const ee=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ye=k.isInstancedMesh===!0,me=k.isBatchedMesh===!0,K=!!_.map,Se=!!_.matcap,we=!!D,Be=!!_.aoMap,Ge=!!_.lightMap,ce=!!_.bumpMap,ke=!!_.normalMap,I=!!_.displacementMap,ge=!!_.emissiveMap,Oe=!!_.metalnessMap,Ke=!!_.roughnessMap,Ee=_.anisotropy>0,P=_.clearcoat>0,S=_.dispersion>0,G=_.iridescence>0,ie=_.sheen>0,ae=_.transmission>0,te=Ee&&!!_.anisotropyMap,Ce=P&&!!_.clearcoatMap,fe=P&&!!_.clearcoatNormalMap,Fe=P&&!!_.clearcoatRoughnessMap,ze=G&&!!_.iridescenceMap,oe=G&&!!_.iridescenceThicknessMap,de=ie&&!!_.sheenColorMap,Re=ie&&!!_.sheenRoughnessMap,Ne=!!_.specularMap,Me=!!_.specularColorMap,qe=!!_.specularIntensityMap,B=ae&&!!_.transmissionMap,pe=ae&&!!_.thicknessMap,he=!!_.gradientMap,Te=!!_.alphaMap,le=_.alphaTest>0,Q=!!_.alphaHash,Pe=!!_.extensions;let Ve=en;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const ot={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:Ae,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:me,batchingColor:me&&k._colorsTexture!==null,instancing:ye,instancingColor:ye&&k.instanceColor!==null,instancingMorph:ye&&k.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vi,alphaToCoverage:!!_.alphaToCoverage,map:K,matcap:Se,envMap:we,envMapMode:we&&D.mapping,envMapCubeUVHeight:J,aoMap:Be,lightMap:Ge,bumpMap:ce,normalMap:ke,displacementMap:I,emissiveMap:ge,normalMapObjectSpace:ke&&_.normalMapType===fd,normalMapTangentSpace:ke&&_.normalMapType===Zl,metalnessMap:Oe,roughnessMap:Ke,anisotropy:Ee,anisotropyMap:te,clearcoat:P,clearcoatMap:Ce,clearcoatNormalMap:fe,clearcoatRoughnessMap:Fe,dispersion:S,iridescence:G,iridescenceMap:ze,iridescenceThicknessMap:oe,sheen:ie,sheenColorMap:de,sheenRoughnessMap:Re,specularMap:Ne,specularColorMap:Me,specularIntensityMap:qe,transmission:ae,transmissionMap:B,thicknessMap:pe,gradientMap:he,opaque:_.transparent===!1&&_.blending===fi&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:le,alphaHash:Q,combine:_.combine,mapUv:K&&x(_.map.channel),aoMapUv:Be&&x(_.aoMap.channel),lightMapUv:Ge&&x(_.lightMap.channel),bumpMapUv:ce&&x(_.bumpMap.channel),normalMapUv:ke&&x(_.normalMap.channel),displacementMapUv:I&&x(_.displacementMap.channel),emissiveMapUv:ge&&x(_.emissiveMap.channel),metalnessMapUv:Oe&&x(_.metalnessMap.channel),roughnessMapUv:Ke&&x(_.roughnessMap.channel),anisotropyMapUv:te&&x(_.anisotropyMap.channel),clearcoatMapUv:Ce&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Re&&x(_.sheenRoughnessMap.channel),specularMapUv:Ne&&x(_.specularMap.channel),specularColorMapUv:Me&&x(_.specularColorMap.channel),specularIntensityMapUv:qe&&x(_.specularIntensityMap.channel),transmissionMapUv:B&&x(_.transmissionMap.channel),thicknessMapUv:pe&&x(_.thicknessMap.channel),alphaMapUv:Te&&x(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ke||Ee),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(K||Te),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&ke===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:k.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:H,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:K&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===it,decodeVideoTextureEmissive:ge&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===it,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rt,flipSided:_.side===Pt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function g(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const z in _.defines)E.push(z),E.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(m(E,_),b(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function b(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),_.push(a.mask)}function A(_){const E=p[_.type];let z;if(E){const N=$t[E];z=$d.clone(N.uniforms)}else z=_.uniforms;return z}function M(_,E){let z=d.get(E);return z!==void 0?++z.usedTimes:(z=new Pg(n,E,_,s),c.push(z),d.set(E,z)),z}function T(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function y(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:A,acquireProgram:M,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:y}}function Ug(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ll(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cl(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,v,g,m){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},n[e]=b):(b.id=h.id,b.object=h,b.geometry=p,b.material=x,b.materialVariant=a(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=g,b.group=m),e++,b}function l(h,p,x,v,g,m){const b=o(h,p,x,v,g,m);x.transmission>0?i.push(b):x.transparent===!0?s.push(b):t.push(b)}function c(h,p,x,v,g,m){const b=o(h,p,x,v,g,m);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function d(h,p){t.length>1&&t.sort(h||Fg),i.length>1&&i.sort(p||ll),s.length>1&&s.sort(p||ll)}function f(){for(let h=e,p=n.length;h<p;h++){const x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function Og(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new cl,n.set(i,[a])):s>=r.length?(a=new cl,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Ze};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function kg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let zg=0;function Gg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vg(n){const e=new Bg,t=kg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);const s=new Y,r=new lt,a=new lt;function o(c){let d=0,f=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,x=0,v=0,g=0,m=0,b=0,A=0,M=0,T=0,C=0,y=0;c.sort(Gg);for(let E=0,z=c.length;E<z;E++){const N=c[E],k=N.color,F=N.intensity,L=N.distance;let O=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===_i?O=N.shadow.map.texture:O=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=k.r*F,f+=k.g*F,h+=k.b*F;else if(N.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(N.sh.coefficients[U],F);y++}else if(N.isDirectionalLight){const U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const D=N.shadow,J=t.get(N);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=N.shadow.matrix,b++}i.directional[p]=U,p++}else if(N.isSpotLight){const U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(k).multiplyScalar(F),U.distance=L,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,i.spot[v]=U;const D=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,D.updateMatrices(N),N.castShadow&&C++),i.spotLightMatrix[v]=D.matrix,N.castShadow){const J=t.get(N);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=O,M++}v++}else if(N.isRectAreaLight){const U=e.get(N);U.color.copy(k).multiplyScalar(F),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=U,g++}else if(N.isPointLight){const U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){const D=N.shadow,J=t.get(N);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,J.shadowCameraNear=D.camera.near,J.shadowCameraFar=D.camera.far,i.pointShadow[x]=J,i.pointShadowMap[x]=O,i.pointShadowMatrix[x]=N.shadow.matrix,A++}i.point[x]=U,x++}else if(N.isHemisphereLight){const U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(F),U.groundColor.copy(N.groundColor).multiplyScalar(F),i.hemi[m]=U,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const _=i.hash;(_.directionalLength!==p||_.pointLength!==x||_.spotLength!==v||_.rectAreaLength!==g||_.hemiLength!==m||_.numDirectionalShadows!==b||_.numPointShadows!==A||_.numSpotShadows!==M||_.numSpotMaps!==T||_.numLightProbes!==y)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=M+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=y,_.directionalLength=p,_.pointLength=x,_.spotLength=v,_.rectAreaLength=g,_.hemiLength=m,_.numDirectionalShadows=b,_.numPointShadows=A,_.numSpotShadows=M,_.numSpotMaps=T,_.numLightProbes=y,i.version=zg++)}function l(c,d){let f=0,h=0,p=0,x=0,v=0;const g=d.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){const A=c[m];if(A.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(A.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(A.isRectAreaLight){const M=i.rectArea[x];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){const M=i.point[h];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),h++}else if(A.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function ul(n){const e=new Vg(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hg(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ul(n),e.set(s,[o])):r>=a.length?(o=new ul(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Xg=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],qg=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],dl=new lt,Ri=new Y,Rr=new Y;function Yg(n,e,t){let i=new Wa;const s=new tt,r=new tt,a=new ut,o=new th,l=new nh,c={},d=t.maxTextureSize,f={[Nn]:Pt,[Pt]:Nn,[Rt]:Rt},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:jg,fragmentShader:Wg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new Bt;x.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new an(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let m=this.type;this.render=function(C,y,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===ju&&(He("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ts);const E=n.getRenderTarget(),z=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(xn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=m!==this.type;F&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=C.length;L<O;L++){const U=C[L],D=U.shadow;if(D===void 0){He("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const J=D.getFrameExtents();s.multiply(J),r.copy(D.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/J.x),s.x=r.x*J.x,D.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/J.y),s.y=r.y*J.y,D.mapSize.y=r.y));const X=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=X,D.map===null||F===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ni){if(U.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new tn(s.x,s.y,{format:_i,type:vn,minFilter:ft,magFilter:ft,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Gi(s.x,s.y,Zt),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=Sn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=vt,D.map.depthTexture.magFilter=vt}else U.isPointLight?(D.map=new dc(s.x),D.map.depthTexture=new Yd(s.x,sn)):(D.map=new tn(s.x,s.y),D.map.depthTexture=new Gi(s.x,s.y,sn)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=Sn,this.type===Ts?(D.map.depthTexture.compareFunction=X?Va:Ga,D.map.depthTexture.minFilter=ft,D.map.depthTexture.magFilter=ft):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=vt,D.map.depthTexture.magFilter=vt);D.camera.updateProjectionMatrix()}const Z=D.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<Z;ne++){if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(D.map),n.clear());const H=D.getViewport(ne);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),k.viewport(a)}if(U.isPointLight){const H=D.camera,re=D.matrix,Ae=U.distance||H.far;Ae!==H.far&&(H.far=Ae,H.updateProjectionMatrix()),Ri.setFromMatrixPosition(U.matrixWorld),H.position.copy(Ri),Rr.copy(H.position),Rr.add(Xg[ne]),H.up.copy(qg[ne]),H.lookAt(Rr),H.updateMatrixWorld(),re.makeTranslation(-Ri.x,-Ri.y,-Ri.z),dl.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D._frustum.setFromProjectionMatrix(dl,H.coordinateSystem,H.reversedDepth)}else D.updateMatrices(U);i=D.getFrustum(),M(y,_,D.camera,U,this.type)}D.isPointLightShadow!==!0&&this.type===Ni&&b(D,_),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,z,N)};function b(C,y){const _=e.update(v);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new tn(s.x,s.y,{format:_i,type:vn})),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(y,null,_,h,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(y,null,_,p,v,null)}function A(C,y,_,E){let z=null;const N=_.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)z=N;else if(z=_.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const k=z.uuid,F=y.uuid;let L=c[k];L===void 0&&(L={},c[k]=L);let O=L[F];O===void 0&&(O=z.clone(),L[F]=O,y.addEventListener("dispose",T)),z=O}if(z.visible=y.visible,z.wireframe=y.wireframe,E===Ni?z.side=y.shadowSide!==null?y.shadowSide:y.side:z.side=y.shadowSide!==null?y.shadowSide:f[y.side],z.alphaMap=y.alphaMap,z.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,z.map=y.map,z.clipShadows=y.clipShadows,z.clippingPlanes=y.clippingPlanes,z.clipIntersection=y.clipIntersection,z.displacementMap=y.displacementMap,z.displacementScale=y.displacementScale,z.displacementBias=y.displacementBias,z.wireframeLinewidth=y.wireframeLinewidth,z.linewidth=y.linewidth,_.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const k=n.properties.get(z);k.light=_}return z}function M(C,y,_,E,z){if(C.visible===!1)return;if(C.layers.test(y.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&z===Ni)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,C.matrixWorld);const F=e.update(C),L=C.material;if(Array.isArray(L)){const O=F.groups;for(let U=0,D=O.length;U<D;U++){const J=O[U],X=L[J.materialIndex];if(X&&X.visible){const Z=A(C,X,E,z);C.onBeforeShadow(n,C,y,_,F,Z,J),n.renderBufferDirect(_,null,F,Z,C,J),C.onAfterShadow(n,C,y,_,F,Z,J)}}}else if(L.visible){const O=A(C,L,E,z);C.onBeforeShadow(n,C,y,_,F,O,null),n.renderBufferDirect(_,null,F,O,C,null),C.onAfterShadow(n,C,y,_,F,O,null)}}const k=C.children;for(let F=0,L=k.length;F<L;F++)M(k[F],y,_,E,z)}function T(C){C.target.removeEventListener("dispose",T);for(const _ in c){const E=c[_],z=C.target.uuid;z in E&&(E[z].dispose(),delete E[z])}}}function Kg(n,e){function t(){let B=!1;const pe=new ut;let he=null;const Te=new ut(0,0,0,0);return{setMask:function(le){he!==le&&!B&&(n.colorMask(le,le,le,le),he=le)},setLocked:function(le){B=le},setClear:function(le,Q,Pe,Ve,ot){ot===!0&&(le*=Ve,Q*=Ve,Pe*=Ve),pe.set(le,Q,Pe,Ve),Te.equals(pe)===!1&&(n.clearColor(le,Q,Pe,Ve),Te.copy(pe))},reset:function(){B=!1,he=null,Te.set(-1,0,0,0)}}}function i(){let B=!1,pe=!1,he=null,Te=null,le=null;return{setReversed:function(Q){if(pe!==Q){const Pe=e.get("EXT_clip_control");Q?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),pe=Q;const Ve=le;le=null,this.setClear(Ve)}},getReversed:function(){return pe},setTest:function(Q){Q?ee(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(Q){he!==Q&&!B&&(n.depthMask(Q),he=Q)},setFunc:function(Q){if(pe&&(Q=yd[Q]),Te!==Q){switch(Q){case Or:n.depthFunc(n.NEVER);break;case Br:n.depthFunc(n.ALWAYS);break;case kr:n.depthFunc(n.LESS);break;case gi:n.depthFunc(n.LEQUAL);break;case zr:n.depthFunc(n.EQUAL);break;case Gr:n.depthFunc(n.GEQUAL);break;case Vr:n.depthFunc(n.GREATER);break;case Hr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Q}},setLocked:function(Q){B=Q},setClear:function(Q){le!==Q&&(le=Q,pe&&(Q=1-Q),n.clearDepth(Q))},reset:function(){B=!1,he=null,Te=null,le=null,pe=!1}}}function s(){let B=!1,pe=null,he=null,Te=null,le=null,Q=null,Pe=null,Ve=null,ot=null;return{setTest:function(nt){B||(nt?ee(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(nt){pe!==nt&&!B&&(n.stencilMask(nt),pe=nt)},setFunc:function(nt,ln,cn){(he!==nt||Te!==ln||le!==cn)&&(n.stencilFunc(nt,ln,cn),he=nt,Te=ln,le=cn)},setOp:function(nt,ln,cn){(Q!==nt||Pe!==ln||Ve!==cn)&&(n.stencilOp(nt,ln,cn),Q=nt,Pe=ln,Ve=cn)},setLocked:function(nt){B=nt},setClear:function(nt){ot!==nt&&(n.clearStencil(nt),ot=nt)},reset:function(){B=!1,pe=null,he=null,Te=null,le=null,Q=null,Pe=null,Ve=null,ot=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let d={},f={},h=new WeakMap,p=[],x=null,v=!1,g=null,m=null,b=null,A=null,M=null,T=null,C=null,y=new Ze(0,0,0),_=0,E=!1,z=null,N=null,k=null,F=null,L=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,D=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(J)[1]),U=D>=1):J.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),U=D>=2);let X=null,Z={};const ne=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),re=new ut().fromArray(ne),Ae=new ut().fromArray(H);function ue(B,pe,he,Te){const le=new Uint8Array(4),Q=n.createTexture();n.bindTexture(B,Q),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<he;Pe++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(pe+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return Q}const j={};j[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(n.DEPTH_TEST),a.setFunc(gi),ce(!1),ke(po),ee(n.CULL_FACE),Be(xn);function ee(B){d[B]!==!0&&(n.enable(B),d[B]=!0)}function se(B){d[B]!==!1&&(n.disable(B),d[B]=!1)}function ye(B,pe){return f[B]!==pe?(n.bindFramebuffer(B,pe),f[B]=pe,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pe),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function me(B,pe){let he=p,Te=!1;if(B){he=h.get(pe),he===void 0&&(he=[],h.set(pe,he));const le=B.textures;if(he.length!==le.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Pe=le.length;Q<Pe;Q++)he[Q]=n.COLOR_ATTACHMENT0+Q;he.length=le.length,Te=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Te=!0);Te&&n.drawBuffers(he)}function K(B){return x!==B?(n.useProgram(B),x=B,!0):!1}const Se={[jn]:n.FUNC_ADD,[Xu]:n.FUNC_SUBTRACT,[qu]:n.FUNC_REVERSE_SUBTRACT};Se[Yu]=n.MIN,Se[Ku]=n.MAX;const we={[$u]:n.ZERO,[Zu]:n.ONE,[Ju]:n.SRC_COLOR,[Ur]:n.SRC_ALPHA,[sd]:n.SRC_ALPHA_SATURATE,[nd]:n.DST_COLOR,[ed]:n.DST_ALPHA,[Qu]:n.ONE_MINUS_SRC_COLOR,[Fr]:n.ONE_MINUS_SRC_ALPHA,[id]:n.ONE_MINUS_DST_COLOR,[td]:n.ONE_MINUS_DST_ALPHA,[rd]:n.CONSTANT_COLOR,[ad]:n.ONE_MINUS_CONSTANT_COLOR,[od]:n.CONSTANT_ALPHA,[ld]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(B,pe,he,Te,le,Q,Pe,Ve,ot,nt){if(B===xn){v===!0&&(se(n.BLEND),v=!1);return}if(v===!1&&(ee(n.BLEND),v=!0),B!==Wu){if(B!==g||nt!==E){if((m!==jn||M!==jn)&&(n.blendEquation(n.FUNC_ADD),m=jn,M=jn),nt)switch(B){case fi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFunc(n.ONE,n.ONE);break;case go:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",B);break}else switch(B){case fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case go:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xo:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",B);break}b=null,A=null,T=null,C=null,y.set(0,0,0),_=0,g=B,E=nt}return}le=le||pe,Q=Q||he,Pe=Pe||Te,(pe!==m||le!==M)&&(n.blendEquationSeparate(Se[pe],Se[le]),m=pe,M=le),(he!==b||Te!==A||Q!==T||Pe!==C)&&(n.blendFuncSeparate(we[he],we[Te],we[Q],we[Pe]),b=he,A=Te,T=Q,C=Pe),(Ve.equals(y)===!1||ot!==_)&&(n.blendColor(Ve.r,Ve.g,Ve.b,ot),y.copy(Ve),_=ot),g=B,E=!1}function Ge(B,pe){B.side===Rt?se(n.CULL_FACE):ee(n.CULL_FACE);let he=B.side===Pt;pe&&(he=!he),ce(he),B.blending===fi&&B.transparent===!1?Be(xn):Be(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Te=B.stencilWrite;o.setTest(Te),Te&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ge(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(B){z!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),z=B)}function ke(B){B!==Vu?(ee(n.CULL_FACE),B!==N&&(B===po?n.cullFace(n.BACK):B===Hu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),N=B}function I(B){B!==k&&(U&&n.lineWidth(B),k=B)}function ge(B,pe,he){B?(ee(n.POLYGON_OFFSET_FILL),(F!==pe||L!==he)&&(F=pe,L=he,a.getReversed()&&(pe=-pe),n.polygonOffset(pe,he))):se(n.POLYGON_OFFSET_FILL)}function Oe(B){B?ee(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function Ke(B){B===void 0&&(B=n.TEXTURE0+O-1),X!==B&&(n.activeTexture(B),X=B)}function Ee(B,pe,he){he===void 0&&(X===null?he=n.TEXTURE0+O-1:he=X);let Te=Z[he];Te===void 0&&(Te={type:void 0,texture:void 0},Z[he]=Te),(Te.type!==B||Te.texture!==pe)&&(X!==he&&(n.activeTexture(he),X=he),n.bindTexture(B,pe||j[B]),Te.type=B,Te.texture=pe)}function P(){const B=Z[X];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function ie(){try{n.texSubImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function ae(){try{n.texSubImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function fe(){try{n.texStorage2D(...arguments)}catch(B){et("WebGLState:",B)}}function Fe(){try{n.texStorage3D(...arguments)}catch(B){et("WebGLState:",B)}}function ze(){try{n.texImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function oe(){try{n.texImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function de(B){re.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),re.copy(B))}function Re(B){Ae.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Ae.copy(B))}function Ne(B,pe){let he=c.get(pe);he===void 0&&(he=new WeakMap,c.set(pe,he));let Te=he.get(B);Te===void 0&&(Te=n.getUniformBlockIndex(pe,B.name),he.set(B,Te))}function Me(B,pe){const Te=c.get(pe).get(B);l.get(pe)!==Te&&(n.uniformBlockBinding(pe,Te,B.__bindingPointIndex),l.set(pe,Te))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},X=null,Z={},f={},h=new WeakMap,p=[],x=null,v=!1,g=null,m=null,b=null,A=null,M=null,T=null,C=null,y=new Ze(0,0,0),_=0,E=!1,z=null,N=null,k=null,F=null,L=null,re.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:se,bindFramebuffer:ye,drawBuffers:me,useProgram:K,setBlending:Be,setMaterial:Ge,setFlipSided:ce,setCullFace:ke,setLineWidth:I,setPolygonOffset:ge,setScissorTest:Oe,activeTexture:Ke,bindTexture:Ee,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:ze,texImage3D:oe,updateUBOMapping:Ne,uniformBlockBinding:Me,texStorage2D:fe,texStorage3D:Fe,texSubImage2D:ie,texSubImage3D:ae,compressedTexSubImage2D:te,compressedTexSubImage3D:Ce,scissor:de,viewport:Re,reset:qe}}function $g(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,d=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return p?new OffscreenCanvas(P,S):zi("canvas")}function v(P,S,G){let ie=1;const ae=Ee(P);if((ae.width>G||ae.height>G)&&(ie=G/Math.max(ae.width,ae.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const te=Math.floor(ie*ae.width),Ce=Math.floor(ie*ae.height);f===void 0&&(f=x(te,Ce));const fe=S?x(te,Ce):f;return fe.width=te,fe.height=Ce,fe.getContext("2d").drawImage(P,0,0,te,Ce),He("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+te+"x"+Ce+")."),fe}else return"data"in P&&He("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(P,S,G,ie,ae=!1){if(P!==null){if(n[P]!==void 0)return n[P];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let te=S;if(S===n.RED&&(G===n.FLOAT&&(te=n.R32F),G===n.HALF_FLOAT&&(te=n.R16F),G===n.UNSIGNED_BYTE&&(te=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(te=n.R8UI),G===n.UNSIGNED_SHORT&&(te=n.R16UI),G===n.UNSIGNED_INT&&(te=n.R32UI),G===n.BYTE&&(te=n.R8I),G===n.SHORT&&(te=n.R16I),G===n.INT&&(te=n.R32I)),S===n.RG&&(G===n.FLOAT&&(te=n.RG32F),G===n.HALF_FLOAT&&(te=n.RG16F),G===n.UNSIGNED_BYTE&&(te=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(te=n.RG8UI),G===n.UNSIGNED_SHORT&&(te=n.RG16UI),G===n.UNSIGNED_INT&&(te=n.RG32UI),G===n.BYTE&&(te=n.RG8I),G===n.SHORT&&(te=n.RG16I),G===n.INT&&(te=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(te=n.RGB8UI),G===n.UNSIGNED_SHORT&&(te=n.RGB16UI),G===n.UNSIGNED_INT&&(te=n.RGB32UI),G===n.BYTE&&(te=n.RGB8I),G===n.SHORT&&(te=n.RGB16I),G===n.INT&&(te=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),G===n.UNSIGNED_INT&&(te=n.RGBA32UI),G===n.BYTE&&(te=n.RGBA8I),G===n.SHORT&&(te=n.RGBA16I),G===n.INT&&(te=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),S===n.RGBA){const Ce=ae?Us:Je.getTransfer(ie);G===n.FLOAT&&(te=n.RGBA32F),G===n.HALF_FLOAT&&(te=n.RGBA16F),G===n.UNSIGNED_BYTE&&(te=Ce===it?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function M(P,S){let G;return P?S===null||S===sn||S===Bi?G=n.DEPTH24_STENCIL8:S===Zt?G=n.DEPTH32F_STENCIL8:S===Oi&&(G=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===sn||S===Bi?G=n.DEPTH_COMPONENT24:S===Zt?G=n.DEPTH_COMPONENT32F:S===Oi&&(G=n.DEPTH_COMPONENT16),G}function T(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==vt&&P.minFilter!==ft?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){const S=P.target;S.removeEventListener("dispose",C),_(S),S.isVideoTexture&&d.delete(S)}function y(P){const S=P.target;S.removeEventListener("dispose",y),z(S)}function _(P){const S=i.get(P);if(S.__webglInit===void 0)return;const G=P.source,ie=h.get(G);if(ie){const ae=ie[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&E(P),Object.keys(ie).length===0&&h.delete(G)}i.remove(P)}function E(P){const S=i.get(P);n.deleteTexture(S.__webglTexture);const G=P.source,ie=h.get(G);delete ie[S.__cacheKey],a.memory.textures--}function z(P){const S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let ae=0;ae<S.__webglFramebuffer[ie].length;ae++)n.deleteFramebuffer(S.__webglFramebuffer[ie][ae]);else n.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)n.deleteFramebuffer(S.__webglFramebuffer[ie]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=P.textures;for(let ie=0,ae=G.length;ie<ae;ie++){const te=i.get(G[ie]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(G[ie])}i.remove(P)}let N=0;function k(){N=0}function F(){const P=N;return P>=s.maxTextures&&He("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function L(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function O(P,S){const G=i.get(P);if(P.isVideoTexture&&Oe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const ie=P.image;if(ie===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,P,S);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function U(P,S){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,S);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function D(P,S){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,S);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function J(P,S){const G=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){ee(G,P,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}const X={[Ln]:n.REPEAT,[mn]:n.CLAMP_TO_EDGE,[jr]:n.MIRRORED_REPEAT},Z={[vt]:n.NEAREST,[dd]:n.NEAREST_MIPMAP_NEAREST,[es]:n.NEAREST_MIPMAP_LINEAR,[ft]:n.LINEAR,[Zs]:n.LINEAR_MIPMAP_NEAREST,[gn]:n.LINEAR_MIPMAP_LINEAR},ne={[pd]:n.NEVER,[vd]:n.ALWAYS,[md]:n.LESS,[Ga]:n.LEQUAL,[gd]:n.EQUAL,[Va]:n.GEQUAL,[xd]:n.GREATER,[_d]:n.NOTEQUAL};function H(P,S){if(S.type===Zt&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ft||S.magFilter===Zs||S.magFilter===es||S.magFilter===gn||S.minFilter===ft||S.minFilter===Zs||S.minFilter===es||S.minFilter===gn)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,X[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,X[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,X[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Z[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Z[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vt||S.minFilter!==es&&S.minFilter!==gn||S.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C));const ie=S.source;let ae=h.get(ie);ae===void 0&&(ae={},h.set(ie,ae));const te=L(S);if(te!==P.__cacheKey){ae[te]===void 0&&(ae[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ae[te].usedTimes++;const Ce=ae[P.__cacheKey];Ce!==void 0&&(ae[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&E(S)),P.__cacheKey=te,P.__webglTexture=ae[te].texture}return G}function Ae(P,S,G){return Math.floor(Math.floor(P/G)/S)}function ue(P,S,G,ie){const te=P.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,ie,S.data);else{te.sort((oe,de)=>oe.start-de.start);let Ce=0;for(let oe=1;oe<te.length;oe++){const de=te[Ce],Re=te[oe],Ne=de.start+de.count,Me=Ae(Re.start,S.width,4),qe=Ae(de.start,S.width,4);Re.start<=Ne+1&&Me===qe&&Ae(Re.start+Re.count-1,S.width,4)===Me?de.count=Math.max(de.count,Re.start+Re.count-de.start):(++Ce,te[Ce]=Re)}te.length=Ce+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),ze=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let oe=0,de=te.length;oe<de;oe++){const Re=te[oe],Ne=Math.floor(Re.start/4),Me=Math.ceil(Re.count/4),qe=Ne%S.width,B=Math.floor(Ne/S.width),pe=Me,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,qe,B,pe,he,G,ie,S.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,ze)}}function j(P,S,G){let ie=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=n.TEXTURE_3D);const ae=re(P,S),te=S.source;t.bindTexture(ie,P.__webglTexture,n.TEXTURE0+G);const Ce=i.get(te);if(te.version!==Ce.__version||ae===!0){t.activeTexture(n.TEXTURE0+G);const fe=Je.getPrimaries(Je.workingColorSpace),Fe=S.colorSpace===Rn?null:Je.getPrimaries(S.colorSpace),ze=S.colorSpace===Rn||fe===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let oe=v(S.image,!1,s.maxTextureSize);oe=Ke(S,oe);const de=r.convert(S.format,S.colorSpace),Re=r.convert(S.type);let Ne=A(S.internalFormat,de,Re,S.colorSpace,S.isVideoTexture);H(ie,S);let Me;const qe=S.mipmaps,B=S.isVideoTexture!==!0,pe=Ce.__version===void 0||ae===!0,he=te.dataReady,Te=T(S,oe);if(S.isDepthTexture)Ne=M(S.format===Xn,S.type),pe&&(B?t.texStorage2D(n.TEXTURE_2D,1,Ne,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ne,oe.width,oe.height,0,de,Re,null));else if(S.isDataTexture)if(qe.length>0){B&&pe&&t.texStorage2D(n.TEXTURE_2D,Te,Ne,qe[0].width,qe[0].height);for(let le=0,Q=qe.length;le<Q;le++)Me=qe[le],B?he&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,de,Re,Me.data):t.texImage2D(n.TEXTURE_2D,le,Ne,Me.width,Me.height,0,de,Re,Me.data);S.generateMipmaps=!1}else B?(pe&&t.texStorage2D(n.TEXTURE_2D,Te,Ne,oe.width,oe.height),he&&ue(S,oe,de,Re)):t.texImage2D(n.TEXTURE_2D,0,Ne,oe.width,oe.height,0,de,Re,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){B&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Ne,qe[0].width,qe[0].height,oe.depth);for(let le=0,Q=qe.length;le<Q;le++)if(Me=qe[le],S.format!==Wt)if(de!==null)if(B){if(he)if(S.layerUpdates.size>0){const Pe=Vo(Me.width,Me.height,S.format,S.type);for(const Ve of S.layerUpdates){const ot=Me.data.subarray(Ve*Pe/Me.data.BYTES_PER_ELEMENT,(Ve+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ve,Me.width,Me.height,1,de,ot)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,oe.depth,de,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Ne,Me.width,Me.height,oe.depth,0,Me.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,oe.depth,de,Re,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Ne,Me.width,Me.height,oe.depth,0,de,Re,Me.data)}else{B&&pe&&t.texStorage2D(n.TEXTURE_2D,Te,Ne,qe[0].width,qe[0].height);for(let le=0,Q=qe.length;le<Q;le++)Me=qe[le],S.format!==Wt?de!==null?B?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,de,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Ne,Me.width,Me.height,0,Me.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?he&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,de,Re,Me.data):t.texImage2D(n.TEXTURE_2D,le,Ne,Me.width,Me.height,0,de,Re,Me.data)}else if(S.isDataArrayTexture)if(B){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Ne,oe.width,oe.height,oe.depth),he)if(S.layerUpdates.size>0){const le=Vo(oe.width,oe.height,S.format,S.type);for(const Q of S.layerUpdates){const Pe=oe.data.subarray(Q*le/oe.data.BYTES_PER_ELEMENT,(Q+1)*le/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,de,Re,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,de,Re,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,oe.width,oe.height,oe.depth,0,de,Re,oe.data);else if(S.isData3DTexture)B?(pe&&t.texStorage3D(n.TEXTURE_3D,Te,Ne,oe.width,oe.height,oe.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,de,Re,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,oe.width,oe.height,oe.depth,0,de,Re,oe.data);else if(S.isFramebufferTexture){if(pe)if(B)t.texStorage2D(n.TEXTURE_2D,Te,Ne,oe.width,oe.height);else{let le=oe.width,Q=oe.height;for(let Pe=0;Pe<Te;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Ne,le,Q,0,de,Re,null),le>>=1,Q>>=1}}else if(qe.length>0){if(B&&pe){const le=Ee(qe[0]);t.texStorage2D(n.TEXTURE_2D,Te,Ne,le.width,le.height)}for(let le=0,Q=qe.length;le<Q;le++)Me=qe[le],B?he&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,de,Re,Me):t.texImage2D(n.TEXTURE_2D,le,Ne,de,Re,Me);S.generateMipmaps=!1}else if(B){if(pe){const le=Ee(oe);t.texStorage2D(n.TEXTURE_2D,Te,Ne,le.width,le.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Re,oe)}else t.texImage2D(n.TEXTURE_2D,0,Ne,de,Re,oe);g(S)&&m(ie),Ce.__version=te.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ee(P,S,G){if(S.image.length!==6)return;const ie=re(P,S),ae=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);const te=i.get(ae);if(ae.version!==te.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);const Ce=Je.getPrimaries(Je.workingColorSpace),fe=S.colorSpace===Rn?null:Je.getPrimaries(S.colorSpace),Fe=S.colorSpace===Rn||Ce===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ze=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,de=[];for(let Q=0;Q<6;Q++)!ze&&!oe?de[Q]=v(S.image[Q],!0,s.maxCubemapSize):de[Q]=oe?S.image[Q].image:S.image[Q],de[Q]=Ke(S,de[Q]);const Re=de[0],Ne=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),qe=A(S.internalFormat,Ne,Me,S.colorSpace),B=S.isVideoTexture!==!0,pe=te.__version===void 0||ie===!0,he=ae.dataReady;let Te=T(S,Re);H(n.TEXTURE_CUBE_MAP,S);let le;if(ze){B&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,qe,Re.width,Re.height);for(let Q=0;Q<6;Q++){le=de[Q].mipmaps;for(let Pe=0;Pe<le.length;Pe++){const Ve=le[Pe];S.format!==Wt?Ne!==null?B?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,0,0,Ve.width,Ve.height,Ne,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,qe,Ve.width,Ve.height,0,Ve.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,0,0,Ve.width,Ve.height,Ne,Me,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,qe,Ve.width,Ve.height,0,Ne,Me,Ve.data)}}}else{if(le=S.mipmaps,B&&pe){le.length>0&&Te++;const Q=Ee(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,qe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,de[Q].width,de[Q].height,Ne,Me,de[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,de[Q].width,de[Q].height,0,Ne,Me,de[Q].data);for(let Pe=0;Pe<le.length;Pe++){const ot=le[Pe].image[Q].image;B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,0,0,ot.width,ot.height,Ne,Me,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,qe,ot.width,ot.height,0,Ne,Me,ot.data)}}else{B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,Me,de[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,Ne,Me,de[Q]);for(let Pe=0;Pe<le.length;Pe++){const Ve=le[Pe];B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,0,0,Ne,Me,Ve.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,qe,Ne,Me,Ve.image[Q])}}}g(S)&&m(n.TEXTURE_CUBE_MAP),te.__version=ae.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function se(P,S,G,ie,ae,te){const Ce=r.convert(G.format,G.colorSpace),fe=r.convert(G.type),Fe=A(G.internalFormat,Ce,fe,G.colorSpace),ze=i.get(S),oe=i.get(G);if(oe.__renderTarget=S,!ze.__hasExternalTextures){const de=Math.max(1,S.width>>te),Re=Math.max(1,S.height>>te);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,te,Fe,de,Re,S.depth,0,Ce,fe,null):t.texImage2D(ae,te,Fe,de,Re,0,Ce,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ae,oe.__webglTexture,0,I(S)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ae,oe.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(P,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){const ie=S.depthTexture,ae=ie&&ie.isDepthTexture?ie.type:null,te=M(S.stencilBuffer,ae),Ce=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(S),te,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(S),te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,te,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,P)}else{const ie=S.textures;for(let ae=0;ae<ie.length;ae++){const te=ie[ae],Ce=r.convert(te.format,te.colorSpace),fe=r.convert(te.type),Fe=A(te.internalFormat,Ce,fe,te.colorSpace);ge(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(S),Fe,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(S),Fe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(P,S,G){const ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=i.get(S.depthTexture);if(ae.__renderTarget=S,(!ae.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ie){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,S.depthTexture.addEventListener("dispose",C)),ae.__webglTexture===void 0){ae.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),H(n.TEXTURE_CUBE_MAP,S.depthTexture);const ze=r.convert(S.depthTexture.format),oe=r.convert(S.depthTexture.type);let de;S.depthTexture.format===Sn?de=n.DEPTH_COMPONENT24:S.depthTexture.format===Xn&&(de=n.DEPTH24_STENCIL8);for(let Re=0;Re<6;Re++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,de,S.width,S.height,0,ze,oe,null)}}else O(S.depthTexture,0);const te=ae.__webglTexture,Ce=I(S),fe=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Fe=S.depthTexture.format===Xn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Sn)ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,fe,te,0,Ce):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,fe,te,0);else if(S.depthTexture.format===Xn)ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,fe,te,0,Ce):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,fe,te,0);else throw new Error("Unknown depthTexture format")}function K(P){const S=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const ie=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){const ae=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",ae)};ie.addEventListener("dispose",ae),S.__depthDisposeCallback=ae}S.__boundDepthTexture=ie}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)me(S.__webglFramebuffer[ie],P,ie);else{const ie=P.texture.mipmaps;ie&&ie.length>0?me(S.__webglFramebuffer[0],P,0):me(S.__webglFramebuffer,P,0)}else if(G){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=n.createRenderbuffer(),ye(S.__webglDepthbuffer[ie],P,!1);else{const ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,te)}}else{const ie=P.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ye(S.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(P,S,G){const ie=i.get(P);S!==void 0&&se(ie.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&K(P)}function we(P){const S=P.texture,G=i.get(P),ie=i.get(S);P.addEventListener("dispose",y);const ae=P.textures,te=P.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=S.version,a.memory.textures++),te){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let Fe=0;Fe<S.mipmaps.length;Fe++)G.__webglFramebuffer[fe][Fe]=n.createFramebuffer()}else G.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)G.__webglFramebuffer[fe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let fe=0,Fe=ae.length;fe<Fe;fe++){const ze=i.get(ae[fe]);ze.__webglTexture===void 0&&(ze.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ge(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<ae.length;fe++){const Fe=ae[fe];G.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);const ze=r.convert(Fe.format,Fe.colorSpace),oe=r.convert(Fe.type),de=A(Fe.internalFormat,ze,oe,Fe.colorSpace,P.isXRRenderTarget===!0),Re=I(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,de,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),H(n.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Fe=0;Fe<S.mipmaps.length;Fe++)se(G.__webglFramebuffer[fe][Fe],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Fe);else se(G.__webglFramebuffer[fe],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let fe=0,Fe=ae.length;fe<Fe;fe++){const ze=ae[fe],oe=i.get(ze);let de=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,oe.__webglTexture),H(de,ze),se(G.__webglFramebuffer,P,ze,n.COLOR_ATTACHMENT0+fe,de,0),g(ze)&&m(de)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ie.__webglTexture),H(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let Fe=0;Fe<S.mipmaps.length;Fe++)se(G.__webglFramebuffer[Fe],P,S,n.COLOR_ATTACHMENT0,fe,Fe);else se(G.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,fe,0);g(S)&&m(fe),t.unbindTexture()}P.depthBuffer&&K(P)}function Be(P){const S=P.textures;for(let G=0,ie=S.length;G<ie;G++){const ae=S[G];if(g(ae)){const te=b(P),Ce=i.get(ae).__webglTexture;t.bindTexture(te,Ce),m(te),t.unbindTexture()}}}const Ge=[],ce=[];function ke(P){if(P.samples>0){if(ge(P)===!1){const S=P.textures,G=P.width,ie=P.height;let ae=n.COLOR_BUFFER_BIT;const te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(P),fe=S.length>1;if(fe)for(let ze=0;ze<S.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Fe=P.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ze=0;ze<S.length;ze++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[ze]);const oe=i.get(S[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,G,ie,0,0,G,ie,ae,n.NEAREST),l===!0&&(Ge.length=0,ce.length=0,Ge.push(n.COLOR_ATTACHMENT0+ze),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ge.push(te),ce.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ce)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ze=0;ze<S.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[ze]);const oe=i.get(S[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function I(P){return Math.min(s.maxSamples,P.samples)}function ge(P){const S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Oe(P){const S=a.render.frame;d.get(P)!==S&&(d.set(P,S),P.update())}function Ke(P,S){const G=P.colorSpace,ie=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==vi&&G!==Rn&&(Je.getTransfer(G)===it?(ie!==Wt||ae!==It)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",G)),S}function Ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=D,this.setTextureCube=J,this.rebindTextures=Se,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ge,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Zg(n,e){function t(i,s=Rn){let r;const a=Je.getTransfer(s);if(i===It)return n.UNSIGNED_BYTE;if(i===Fa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ql)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jl)return n.BYTE;if(i===Wl)return n.SHORT;if(i===Oi)return n.UNSIGNED_SHORT;if(i===Ua)return n.INT;if(i===sn)return n.UNSIGNED_INT;if(i===Zt)return n.FLOAT;if(i===vn)return n.HALF_FLOAT;if(i===Yl)return n.ALPHA;if(i===Kl)return n.RGB;if(i===Wt)return n.RGBA;if(i===Sn)return n.DEPTH_COMPONENT;if(i===Xn)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===Ba)return n.RED_INTEGER;if(i===_i)return n.RG;if(i===ka)return n.RG_INTEGER;if(i===za)return n.RGBA_INTEGER;if(i===ws||i===Cs||i===Rs||i===Ps)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ps)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wr||i===Xr||i===qr||i===Yr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kr||i===$r||i===Zr||i===Jr||i===Qr||i===ea||i===ta)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kr||i===$r)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zr)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jr)return r.COMPRESSED_R11_EAC;if(i===Qr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===na||i===ia||i===sa||i===ra||i===aa||i===oa||i===la||i===ca||i===ua||i===da||i===ha||i===fa||i===pa||i===ma)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===na)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ia)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ra)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===aa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===la)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ca)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ua)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===da)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ha)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ma)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ga||i===xa||i===_a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ga)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===va||i===Sa||i===Ma||i===ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ex{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ac(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new on({vertexShader:Jg,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new an(new Gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tx extends Mi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,p=null,x=null;const v=typeof XRWebGLBinding<"u",g=new ex,m={},b=t.getContextAttributes();let A=null,M=null;const T=[],C=[],y=new tt;let _=null;const E=new Ht;E.viewport=new ut;const z=new Ht;z.viewport=new ut;const N=[E,z],k=new hh;let F=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ee=T[j];return ee===void 0&&(ee=new rr,T[j]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(j){let ee=T[j];return ee===void 0&&(ee=new rr,T[j]=ee),ee.getGripSpace()},this.getHand=function(j){let ee=T[j];return ee===void 0&&(ee=new rr,T[j]=ee),ee.getHandSpace()};function O(j){const ee=C.indexOf(j.inputSource);if(ee===-1)return;const se=T[ee];se!==void 0&&(se.update(j.inputSource,j.frame,c||a),se.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",D);for(let j=0;j<T.length;j++){const ee=C[j];ee!==null&&(C[j]=null,T[j].disconnect(ee))}F=null,L=null,g.reset();for(const j in m)delete m[j];e.setRenderTarget(A),p=null,h=null,f=null,s=null,M=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",D),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ye=null,me=null;b.depth&&(me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?Xn:Sn,ye=b.stencil?Bi:sn);const K={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(K),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new tn(h.textureWidth,h.textureHeight,{format:Wt,type:It,depthTexture:new Gi(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new tn(p.framebufferWidth,p.framebufferHeight,{format:Wt,type:It,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(j){for(let ee=0;ee<j.removed.length;ee++){const se=j.removed[ee],ye=C.indexOf(se);ye>=0&&(C[ye]=null,T[ye].disconnect(se))}for(let ee=0;ee<j.added.length;ee++){const se=j.added[ee];let ye=C.indexOf(se);if(ye===-1){for(let K=0;K<T.length;K++)if(K>=C.length){C.push(se),ye=K;break}else if(C[K]===null){C[K]=se,ye=K;break}if(ye===-1)break}const me=T[ye];me&&me.connect(se)}}const J=new Y,X=new Y;function Z(j,ee,se){J.setFromMatrixPosition(ee.matrixWorld),X.setFromMatrixPosition(se.matrixWorld);const ye=J.distanceTo(X),me=ee.projectionMatrix.elements,K=se.projectionMatrix.elements,Se=me[14]/(me[10]-1),we=me[14]/(me[10]+1),Be=(me[9]+1)/me[5],Ge=(me[9]-1)/me[5],ce=(me[8]-1)/me[0],ke=(K[8]+1)/K[0],I=Se*ce,ge=Se*ke,Oe=ye/(-ce+ke),Ke=Oe*-ce;if(ee.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ke),j.translateZ(Oe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),me[10]===-1)j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ee=Se+Oe,P=we+Oe,S=I-Ke,G=ge+(ye-Ke),ie=Be*we/P*Ee,ae=Ge*we/P*Ee;j.projectionMatrix.makePerspective(S,G,ie,ae,Ee,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ne(j,ee){ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ee=j.near,se=j.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(se=g.depthFar)),k.near=z.near=E.near=ee,k.far=z.far=E.far=se,(F!==k.near||L!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,L=k.far),k.layers.mask=j.layers.mask|6,E.layers.mask=k.layers.mask&-5,z.layers.mask=k.layers.mask&-3;const ye=j.parent,me=k.cameras;ne(k,ye);for(let K=0;K<me.length;K++)ne(me[K],ye);me.length===2?Z(k,E,z):k.projectionMatrix.copy(E.projectionMatrix),H(j,k,ye)};function H(j,ee,se){se===null?j.matrix.copy(ee.matrixWorld):(j.matrix.copy(se.matrixWorld),j.matrix.invert(),j.matrix.multiply(ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ya*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(j){return m[j]};let re=null;function Ae(j,ee){if(d=ee.getViewerPose(c||a),x=ee,d!==null){const se=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ye=!1;se.length!==k.cameras.length&&(k.cameras.length=0,ye=!0);for(let we=0;we<se.length;we++){const Be=se[we];let Ge=null;if(p!==null)Ge=p.getViewport(Be);else{const ke=f.getViewSubImage(h,Be);Ge=ke.viewport,we===0&&(e.setRenderTargetTextures(M,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(M))}let ce=N[we];ce===void 0&&(ce=new Ht,ce.layers.enable(we),ce.viewport=new ut,N[we]=ce),ce.matrix.fromArray(Be.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Be.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),we===0&&(k.matrix.copy(ce.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ye===!0&&k.cameras.push(ce)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const we=f.getDepthInformation(se[0]);we&&we.isValid&&we.texture&&g.init(we,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let we=0;we<se.length;we++){const Be=se[we].camera;if(Be){let Ge=m[Be];Ge||(Ge=new ac,m[Be]=Ge);const ce=f.getCameraImage(Be);Ge.sourceTexture=ce}}}}for(let se=0;se<T.length;se++){const ye=C[se],me=T[se];ye!==null&&me!==void 0&&me.update(ye,ee,c||a)}re&&re(j,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),x=null}const ue=new uc;ue.setAnimationLoop(Ae),this.setAnimationLoop=function(j){re=j},this.dispose=function(){}}}const Gn=new rn,nx=new lt;function ix(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,oc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,A,M){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const b=e.get(m),A=b.envMap,M=b.envMapRotation;A&&(g.envMap.value=A,Gn.copy(M),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),g.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(Gn)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sx(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,A){const M=A.program;i.uniformBlockBinding(b,M)}function c(b,A){let M=s[b.id];M===void 0&&(x(b),M=d(b),s[b.id]=M,b.addEventListener("dispose",g));const T=A.program;i.updateUBOMapping(b,T);const C=e.render.frame;r[b.id]!==C&&(h(b),r[b.id]=C)}function d(b){const A=f();b.__bindingPointIndex=A;const M=n.createBuffer(),T=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,M),M}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const A=s[b.id],M=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let C=0,y=M.length;C<y;C++){const _=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,z=_.length;E<z;E++){const N=_[E];if(p(N,C,E,T)===!0){const k=N.__offset,F=Array.isArray(N.value)?N.value:[N.value];let L=0;for(let O=0;O<F.length;O++){const U=F[O],D=v(U);typeof U=="number"||typeof U=="boolean"?(N.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,k+L,N.__data)):U.isMatrix3?(N.__data[0]=U.elements[0],N.__data[1]=U.elements[1],N.__data[2]=U.elements[2],N.__data[3]=0,N.__data[4]=U.elements[3],N.__data[5]=U.elements[4],N.__data[6]=U.elements[5],N.__data[7]=0,N.__data[8]=U.elements[6],N.__data[9]=U.elements[7],N.__data[10]=U.elements[8],N.__data[11]=0):(U.toArray(N.__data,L),L+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,A,M,T){const C=b.value,y=A+"_"+M;if(T[y]===void 0)return typeof C=="number"||typeof C=="boolean"?T[y]=C:T[y]=C.clone(),!0;{const _=T[y];if(typeof C=="number"||typeof C=="boolean"){if(_!==C)return T[y]=C,!0}else if(_.equals(C)===!1)return _.copy(C),!0}return!1}function x(b){const A=b.uniforms;let M=0;const T=16;for(let y=0,_=A.length;y<_;y++){const E=Array.isArray(A[y])?A[y]:[A[y]];for(let z=0,N=E.length;z<N;z++){const k=E[z],F=Array.isArray(k.value)?k.value:[k.value];for(let L=0,O=F.length;L<O;L++){const U=F[L],D=v(U),J=M%T,X=J%D.boundary,Z=J+X;M+=X,Z!==0&&T-Z<D.storage&&(M+=T-Z),k.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=D.storage}}}const C=M%T;return C>0&&(M+=T-C),b.__size=M,b.__cache={},this}function v(b){const A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):He("WebGLRenderer: Unsupported uniform value type.",b),A}function g(b){const A=b.target;A.removeEventListener("dispose",g);const M=a.indexOf(A.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}const rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Kt=null;function ax(){return Kt===null&&(Kt=new zs(rx,16,16,_i,vn),Kt.name="DFG_LUT",Kt.minFilter=ft,Kt.magFilter=ft,Kt.wrapS=mn,Kt.wrapT=mn,Kt.generateMipmaps=!1,Kt.needsUpdate=!0),Kt}class ox{constructor(e={}){const{canvas:t=Md(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=It}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const v=p,g=new Set([za,ka,Ba]),m=new Set([It,sn,Oi,Bi,Fa,Oa]),b=new Uint32Array(4),A=new Int32Array(4);let M=null,T=null;const C=[],y=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let z=!1;this._outputColorSpace=Et;let N=0,k=0,F=null,L=-1,O=null;const U=new ut,D=new ut;let J=null;const X=new Ze(0);let Z=0,ne=t.width,H=t.height,re=1,Ae=null,ue=null;const j=new ut(0,0,ne,H),ee=new ut(0,0,ne,H);let se=!1;const ye=new Wa;let me=!1,K=!1;const Se=new lt,we=new Y,Be=new ut,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function ke(){return F===null?re:1}let I=i;function ge(w,V){return t.getContext(w,V)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Da}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",ot,!1),I===null){const V="webgl2";if(I=ge(V,w),I===null)throw ge(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw et("WebGLRenderer: "+w.message),w}let Oe,Ke,Ee,P,S,G,ie,ae,te,Ce,fe,Fe,ze,oe,de,Re,Ne,Me,qe,B,pe,he,Te;function le(){Oe=new om(I),Oe.init(),pe=new Zg(I,Oe),Ke=new Qp(I,Oe,e,pe),Ee=new Kg(I,Oe),Ke.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),P=new um(I),S=new Ug,G=new $g(I,Oe,Ee,S,Ke,pe,P),ie=new am(E),ae=new ph(I),he=new Zp(I,ae),te=new lm(I,ae,P,he),Ce=new hm(I,te,ae,he,P),Me=new dm(I,Ke,G),de=new em(S),fe=new Ig(E,ie,Oe,Ke,he,de),Fe=new ix(E,S),ze=new Og,oe=new Hg(Oe),Ne=new $p(E,ie,Ee,Ce,x,l),Re=new Yg(E,Ce,Ke),Te=new sx(I,P,Ke,Ee),qe=new Jp(I,Oe,P),B=new cm(I,Oe,P),P.programs=fe.programs,E.capabilities=Ke,E.extensions=Oe,E.properties=S,E.renderLists=ze,E.shadowMap=Re,E.state=Ee,E.info=P}le(),v!==It&&(_=new pm(v,t.width,t.height,s,r));const Q=new tx(E,I);this.xr=Q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=Oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(w){w!==void 0&&(re=w,this.setSize(ne,H,!1))},this.getSize=function(w){return w.set(ne,H)},this.setSize=function(w,V,$=!0){if(Q.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=w,H=V,t.width=Math.floor(w*re),t.height=Math.floor(V*re),$===!0&&(t.style.width=w+"px",t.style.height=V+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(ne*re,H*re).floor()},this.setDrawingBufferSize=function(w,V,$){ne=w,H=V,re=$,t.width=Math.floor(w*$),t.height=Math.floor(V*$),this.setViewport(0,0,w,V)},this.setEffects=function(w){if(v===It){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let V=0;V<w.length;V++)if(w[V].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,V,$,q){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,V,$,q),Ee.viewport(U.copy(j).multiplyScalar(re).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,V,$,q){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,V,$,q),Ee.scissor(D.copy(ee).multiplyScalar(re).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){Ee.setScissorTest(se=w)},this.setOpaqueSort=function(w){Ae=w},this.setTransparentSort=function(w){ue=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,$=!0){let q=0;if(w){let W=!1;if(F!==null){const _e=F.texture.format;W=g.has(_e)}if(W){const _e=F.texture.type,be=m.has(_e),ve=Ne.getClearColor(),Le=Ne.getClearAlpha(),Ie=ve.r,je=ve.g,Ye=ve.b;be?(b[0]=Ie,b[1]=je,b[2]=Ye,b[3]=Le,I.clearBufferuiv(I.COLOR,0,b)):(A[0]=Ie,A[1]=je,A[2]=Ye,A[3]=Le,I.clearBufferiv(I.COLOR,0,A))}else q|=I.COLOR_BUFFER_BIT}V&&(q|=I.DEPTH_BUFFER_BIT),$&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),Ne.dispose(),ze.dispose(),oe.dispose(),S.dispose(),ie.dispose(),Ce.dispose(),he.dispose(),Te.dispose(),fe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",$a),Q.removeEventListener("sessionend",Za),In.stop()};function Pe(w){w.preventDefault(),bo("WebGLRenderer: Context Lost."),z=!0}function Ve(){bo("WebGLRenderer: Context Restored."),z=!1;const w=P.autoReset,V=Re.enabled,$=Re.autoUpdate,q=Re.needsUpdate,W=Re.type;le(),P.autoReset=w,Re.enabled=V,Re.autoUpdate=$,Re.needsUpdate=q,Re.type=W}function ot(w){et("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function nt(w){const V=w.target;V.removeEventListener("dispose",nt),ln(V)}function ln(w){cn(w),S.remove(w)}function cn(w){const V=S.get(w).programs;V!==void 0&&(V.forEach(function($){fe.releaseProgram($)}),w.isShaderMaterial&&fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,$,q,W,_e){V===null&&(V=Ge);const be=W.isMesh&&W.matrixWorld.determinant()<0,ve=yc(w,V,$,q,W);Ee.setMaterial(q,be);let Le=$.index,Ie=1;if(q.wireframe===!0){if(Le=te.getWireframeAttribute($),Le===void 0)return;Ie=2}const je=$.drawRange,Ye=$.attributes.position;let Ue=je.start*Ie,st=(je.start+je.count)*Ie;_e!==null&&(Ue=Math.max(Ue,_e.start*Ie),st=Math.min(st,(_e.start+_e.count)*Ie)),Le!==null?(Ue=Math.max(Ue,0),st=Math.min(st,Le.count)):Ye!=null&&(Ue=Math.max(Ue,0),st=Math.min(st,Ye.count));const dt=st-Ue;if(dt<0||dt===1/0)return;he.setup(W,q,ve,$,Le);let ct,rt=qe;if(Le!==null&&(ct=ae.get(Le),rt=B,rt.setIndex(ct)),W.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*ke()),rt.setMode(I.LINES)):rt.setMode(I.TRIANGLES);else if(W.isLine){let Mt=q.linewidth;Mt===void 0&&(Mt=1),Ee.setLineWidth(Mt*ke()),W.isLineSegments?rt.setMode(I.LINES):W.isLineLoop?rt.setMode(I.LINE_LOOP):rt.setMode(I.LINE_STRIP)}else W.isPoints?rt.setMode(I.POINTS):W.isSprite&&rt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Fs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))rt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Mt=W._multiDrawStarts,De=W._multiDrawCounts,Nt=W._multiDrawCount,Qe=Le?ae.get(Le).bytesPerElement:1,kt=S.get(q).currentProgram.getUniforms();for(let qt=0;qt<Nt;qt++)kt.setValue(I,"_gl_DrawID",qt),rt.render(Mt[qt]/Qe,De[qt])}else if(W.isInstancedMesh)rt.renderInstances(Ue,dt,W.count);else if($.isInstancedBufferGeometry){const Mt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,De=Math.min($.instanceCount,Mt);rt.renderInstances(Ue,dt,De)}else rt.render(Ue,dt)};function Ka(w,V,$){w.transparent===!0&&w.side===Rt&&w.forceSinglePass===!1?(w.side=Pt,w.needsUpdate=!0,Ji(w,V,$),w.side=Nn,w.needsUpdate=!0,Ji(w,V,$),w.side=Rt):Ji(w,V,$)}this.compile=function(w,V,$=null){$===null&&($=w),T=oe.get($),T.init(V),y.push(T),$.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),w!==$&&w.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights();const q=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const _e=W.material;if(_e)if(Array.isArray(_e))for(let be=0;be<_e.length;be++){const ve=_e[be];Ka(ve,$,W),q.add(ve)}else Ka(_e,$,W),q.add(_e)}),T=y.pop(),q},this.compileAsync=function(w,V,$=null){const q=this.compile(w,V,$);return new Promise(W=>{function _e(){if(q.forEach(function(be){S.get(be).currentProgram.isReady()&&q.delete(be)}),q.size===0){W(w);return}setTimeout(_e,10)}Oe.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ws=null;function bc(w){Ws&&Ws(w)}function $a(){In.stop()}function Za(){In.start()}const In=new uc;In.setAnimationLoop(bc),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(w){Ws=w,Q.setAnimationLoop(w),w===null?In.stop():In.start()},Q.addEventListener("sessionstart",$a),Q.addEventListener("sessionend",Za),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;const $=Q.enabled===!0&&Q.isPresenting===!0,q=_!==null&&(F===null||$)&&_.begin(E,F);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,V,F),T=oe.get(w,y.length),T.init(V),y.push(T),Se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ye.setFromProjectionMatrix(Se,Jt,V.reversedDepth),K=this.localClippingEnabled,me=de.init(this.clippingPlanes,K),M=ze.get(w,C.length),M.init(),C.push(M),Q.enabled===!0&&Q.isPresenting===!0){const be=E.xr.getDepthSensingMesh();be!==null&&Xs(be,V,-1/0,E.sortObjects)}Xs(w,V,0,E.sortObjects),M.finish(),E.sortObjects===!0&&M.sort(Ae,ue),ce=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ce&&Ne.addToRenderList(M,w),this.info.render.frame++,me===!0&&de.beginShadows();const W=T.state.shadowsArray;if(Re.render(W,w,V),me===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&_.hasRenderPass())===!1){const be=M.opaque,ve=M.transmissive;if(T.setupLights(),V.isArrayCamera){const Le=V.cameras;if(ve.length>0)for(let Ie=0,je=Le.length;Ie<je;Ie++){const Ye=Le[Ie];Qa(be,ve,w,Ye)}ce&&Ne.render(w);for(let Ie=0,je=Le.length;Ie<je;Ie++){const Ye=Le[Ie];Ja(M,w,Ye,Ye.viewport)}}else ve.length>0&&Qa(be,ve,w,V),ce&&Ne.render(w),Ja(M,w,V)}F!==null&&k===0&&(G.updateMultisampleRenderTarget(F),G.updateRenderTargetMipmap(F)),q&&_.end(E),w.isScene===!0&&w.onAfterRender(E,w,V),he.resetDefaultState(),L=-1,O=null,y.pop(),y.length>0?(T=y[y.length-1],me===!0&&de.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?M=C[C.length-1]:M=null};function Xs(w,V,$,q){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ye.intersectsSprite(w)){q&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Se);const be=Ce.update(w),ve=w.material;ve.visible&&M.push(w,be,ve,$,Be.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ye.intersectsObject(w))){const be=Ce.update(w),ve=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Be.copy(be.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(Se)),Array.isArray(ve)){const Le=be.groups;for(let Ie=0,je=Le.length;Ie<je;Ie++){const Ye=Le[Ie],Ue=ve[Ye.materialIndex];Ue&&Ue.visible&&M.push(w,be,Ue,$,Be.z,Ye)}}else ve.visible&&M.push(w,be,ve,$,Be.z,null)}}const _e=w.children;for(let be=0,ve=_e.length;be<ve;be++)Xs(_e[be],V,$,q)}function Ja(w,V,$,q){const{opaque:W,transmissive:_e,transparent:be}=w;T.setupLightsView($),me===!0&&de.setGlobalState(E.clippingPlanes,$),q&&Ee.viewport(U.copy(q)),W.length>0&&Zi(W,V,$),_e.length>0&&Zi(_e,V,$),be.length>0&&Zi(be,V,$),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Qa(w,V,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){const Ue=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new tn(1,1,{generateMipmaps:!0,type:Ue?vn:It,minFilter:gn,samples:Ke.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const _e=T.state.transmissionRenderTarget[q.id],be=q.viewport||U;_e.setSize(be.z*E.transmissionResolutionScale,be.w*E.transmissionResolutionScale);const ve=E.getRenderTarget(),Le=E.getActiveCubeFace(),Ie=E.getActiveMipmapLevel();E.setRenderTarget(_e),E.getClearColor(X),Z=E.getClearAlpha(),Z<1&&E.setClearColor(16777215,.5),E.clear(),ce&&Ne.render($);const je=E.toneMapping;E.toneMapping=en;const Ye=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),me===!0&&de.setGlobalState(E.clippingPlanes,q),Zi(w,$,q),G.updateMultisampleRenderTarget(_e),G.updateRenderTargetMipmap(_e),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let st=0,dt=V.length;st<dt;st++){const ct=V[st],{object:rt,geometry:Mt,material:De,group:Nt}=ct;if(De.side===Rt&&rt.layers.test(q.layers)){const Qe=De.side;De.side=Pt,De.needsUpdate=!0,eo(rt,$,q,Mt,De,Nt),De.side=Qe,De.needsUpdate=!0,Ue=!0}}Ue===!0&&(G.updateMultisampleRenderTarget(_e),G.updateRenderTargetMipmap(_e))}E.setRenderTarget(ve,Le,Ie),E.setClearColor(X,Z),Ye!==void 0&&(q.viewport=Ye),E.toneMapping=je}function Zi(w,V,$){const q=V.isScene===!0?V.overrideMaterial:null;for(let W=0,_e=w.length;W<_e;W++){const be=w[W],{object:ve,geometry:Le,group:Ie}=be;let je=be.material;je.allowOverride===!0&&q!==null&&(je=q),ve.layers.test($.layers)&&eo(ve,V,$,Le,je,Ie)}}function eo(w,V,$,q,W,_e){w.onBeforeRender(E,V,$,q,W,_e),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(E,V,$,q,w,_e),W.transparent===!0&&W.side===Rt&&W.forceSinglePass===!1?(W.side=Pt,W.needsUpdate=!0,E.renderBufferDirect($,V,q,W,w,_e),W.side=Nn,W.needsUpdate=!0,E.renderBufferDirect($,V,q,W,w,_e),W.side=Rt):E.renderBufferDirect($,V,q,W,w,_e),w.onAfterRender(E,V,$,q,W,_e)}function Ji(w,V,$){V.isScene!==!0&&(V=Ge);const q=S.get(w),W=T.state.lights,_e=T.state.shadowsArray,be=W.state.version,ve=fe.getParameters(w,W.state,_e,V,$),Le=fe.getProgramCacheKey(ve);let Ie=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?V.environment:null,q.fog=V.fog;const je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=ie.get(w.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Ie===void 0&&(w.addEventListener("dispose",nt),Ie=new Map,q.programs=Ie);let Ye=Ie.get(Le);if(Ye!==void 0){if(q.currentProgram===Ye&&q.lightsStateVersion===be)return no(w,ve),Ye}else ve.uniforms=fe.getUniforms(w),w.onBeforeCompile(ve,E),Ye=fe.acquireProgram(ve,Le),Ie.set(Le,Ye),q.uniforms=ve.uniforms;const Ue=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ue.clippingPlanes=de.uniform),no(w,ve),q.needsLights=Tc(w),q.lightsStateVersion=be,q.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),q.currentProgram=Ye,q.uniformsList=null,Ye}function to(w){if(w.uniformsList===null){const V=w.currentProgram.getUniforms();w.uniformsList=Ns.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function no(w,V){const $=S.get(w);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function yc(w,V,$,q,W){V.isScene!==!0&&(V=Ge),G.resetTextureUnits();const _e=V.fog,be=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?V.environment:null,ve=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:vi,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ie=ie.get(q.envMap||be,Le),je=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!$.morphAttributes.position,st=!!$.morphAttributes.normal,dt=!!$.morphAttributes.color;let ct=en;q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ct=E.toneMapping);const rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=rt!==void 0?rt.length:0,De=S.get(q),Nt=T.state.lights;if(me===!0&&(K===!0||w!==O)){const gt=w===O&&q.id===L;de.setState(q,w,gt)}let Qe=!1;q.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Nt.state.version||De.outputColorSpace!==ve||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==Ie||q.fog===!0&&De.fog!==_e||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==de.numPlanes||De.numIntersection!==de.numIntersection)||De.vertexAlphas!==je||De.vertexTangents!==Ye||De.morphTargets!==Ue||De.morphNormals!==st||De.morphColors!==dt||De.toneMapping!==ct||De.morphTargetsCount!==Mt)&&(Qe=!0):(Qe=!0,De.__version=q.version);let kt=De.currentProgram;Qe===!0&&(kt=Ji(q,V,W));let qt=!1,Un=!1,Kn=!1;const at=kt.getUniforms(),_t=De.uniforms;if(Ee.useProgram(kt.program)&&(qt=!0,Un=!0,Kn=!0),q.id!==L&&(L=q.id,Un=!0),qt||O!==w){Ee.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(I,"projectionMatrix",w.projectionMatrix),at.setValue(I,"viewMatrix",w.matrixWorldInverse);const bn=at.map.cameraPosition;bn!==void 0&&bn.setValue(I,we.setFromMatrixPosition(w.matrixWorld)),Ke.logarithmicDepthBuffer&&at.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&at.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),O!==w&&(O=w,Un=!0,Kn=!0)}if(De.needsLights&&(Nt.state.directionalShadowMap.length>0&&at.setValue(I,"directionalShadowMap",Nt.state.directionalShadowMap,G),Nt.state.spotShadowMap.length>0&&at.setValue(I,"spotShadowMap",Nt.state.spotShadowMap,G),Nt.state.pointShadowMap.length>0&&at.setValue(I,"pointShadowMap",Nt.state.pointShadowMap,G)),W.isSkinnedMesh){at.setOptional(I,W,"bindMatrix"),at.setOptional(I,W,"bindMatrixInverse");const gt=W.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),at.setValue(I,"boneTexture",gt.boneTexture,G))}W.isBatchedMesh&&(at.setOptional(I,W,"batchingTexture"),at.setValue(I,"batchingTexture",W._matricesTexture,G),at.setOptional(I,W,"batchingIdTexture"),at.setValue(I,"batchingIdTexture",W._indirectTexture,G),at.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&at.setValue(I,"batchingColorTexture",W._colorsTexture,G));const Mn=$.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&Me.update(W,$,kt),(Un||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,at.setValue(I,"receiveShadow",W.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&V.environment!==null&&(_t.envMapIntensity.value=V.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=ax()),Un&&(at.setValue(I,"toneMappingExposure",E.toneMappingExposure),De.needsLights&&Ec(_t,Kn),_e&&q.fog===!0&&Fe.refreshFogUniforms(_t,_e),Fe.refreshMaterialUniforms(_t,q,re,H,T.state.transmissionRenderTarget[w.id]),Ns.upload(I,to(De),_t,G)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ns.upload(I,to(De),_t,G),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&at.setValue(I,"center",W.center),at.setValue(I,"modelViewMatrix",W.modelViewMatrix),at.setValue(I,"normalMatrix",W.normalMatrix),at.setValue(I,"modelMatrix",W.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const gt=q.uniformsGroups;for(let bn=0,$n=gt.length;bn<$n;bn++){const io=gt[bn];Te.update(io,kt),Te.bind(io,kt)}}return kt}function Ec(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Tc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,V,$){const q=S.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),S.get(w.texture).__webglTexture=V,S.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){const $=S.get(w);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};const Ac=I.createFramebuffer();this.setRenderTarget=function(w,V=0,$=0){F=w,N=V,k=$;let q=null,W=!1,_e=!1;if(w){const ve=S.get(w);if(ve.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(I.FRAMEBUFFER,ve.__webglFramebuffer),U.copy(w.viewport),D.copy(w.scissor),J=w.scissorTest,Ee.viewport(U),Ee.scissor(D),Ee.setScissorTest(J),L=-1;return}else if(ve.__webglFramebuffer===void 0)G.setupRenderTarget(w);else if(ve.__hasExternalTextures)G.rebindTextures(w,S.get(w.texture).__webglTexture,S.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const je=w.depthTexture;if(ve.__boundDepthTexture!==je){if(je!==null&&S.has(je)&&(w.width!==je.image.width||w.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(w)}}const Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(_e=!0);const Ie=S.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ie[V])?q=Ie[V][$]:q=Ie[V],W=!0):w.samples>0&&G.useMultisampledRTT(w)===!1?q=S.get(w).__webglMultisampledFramebuffer:Array.isArray(Ie)?q=Ie[$]:q=Ie,U.copy(w.viewport),D.copy(w.scissor),J=w.scissorTest}else U.copy(j).multiplyScalar(re).floor(),D.copy(ee).multiplyScalar(re).floor(),J=se;if($!==0&&(q=Ac),Ee.bindFramebuffer(I.FRAMEBUFFER,q)&&Ee.drawBuffers(w,q),Ee.viewport(U),Ee.scissor(D),Ee.setScissorTest(J),W){const ve=S.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,ve.__webglTexture,$)}else if(_e){const ve=V;for(let Le=0;Le<w.textures.length;Le++){const Ie=S.get(w.textures[Le]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Le,Ie.__webglTexture,$,ve)}}else if(w!==null&&$!==0){const ve=S.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,$)}L=-1},this.readRenderTargetPixels=function(w,V,$,q,W,_e,be,ve=0){if(!(w&&w.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=S.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Le=Le[be]),Le){Ee.bindFramebuffer(I.FRAMEBUFFER,Le);try{const Ie=w.textures[ve],je=Ie.format,Ye=Ie.type;if(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve),!Ke.textureFormatReadable(je)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Ye)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-q&&$>=0&&$<=w.height-W&&I.readPixels(V,$,q,W,pe.convert(je),pe.convert(Ye),_e)}finally{const Ie=F!==null?S.get(F).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(w,V,$,q,W,_e,be,ve=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=S.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Le=Le[be]),Le)if(V>=0&&V<=w.width-q&&$>=0&&$<=w.height-W){Ee.bindFramebuffer(I.FRAMEBUFFER,Le);const Ie=w.textures[ve],je=Ie.format,Ye=Ie.type;if(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve),!Ke.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.bufferData(I.PIXEL_PACK_BUFFER,_e.byteLength,I.STREAM_READ),I.readPixels(V,$,q,W,pe.convert(je),pe.convert(Ye),0);const st=F!==null?S.get(F).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,st);const dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await bd(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_e),I.deleteBuffer(Ue),I.deleteSync(dt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,$=0){const q=Math.pow(2,-$),W=Math.floor(w.image.width*q),_e=Math.floor(w.image.height*q),be=V!==null?V.x:0,ve=V!==null?V.y:0;G.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,be,ve,W,_e),Ee.unbindTexture()};const wc=I.createFramebuffer(),Cc=I.createFramebuffer();this.copyTextureToTexture=function(w,V,$=null,q=null,W=0,_e=0){let be,ve,Le,Ie,je,Ye,Ue,st,dt;const ct=w.isCompressedTexture?w.mipmaps[_e]:w.image;if($!==null)be=$.max.x-$.min.x,ve=$.max.y-$.min.y,Le=$.isBox3?$.max.z-$.min.z:1,Ie=$.min.x,je=$.min.y,Ye=$.isBox3?$.min.z:0;else{const _t=Math.pow(2,-W);be=Math.floor(ct.width*_t),ve=Math.floor(ct.height*_t),w.isDataArrayTexture?Le=ct.depth:w.isData3DTexture?Le=Math.floor(ct.depth*_t):Le=1,Ie=0,je=0,Ye=0}q!==null?(Ue=q.x,st=q.y,dt=q.z):(Ue=0,st=0,dt=0);const rt=pe.convert(V.format),Mt=pe.convert(V.type);let De;V.isData3DTexture?(G.setTexture3D(V,0),De=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(G.setTexture2DArray(V,0),De=I.TEXTURE_2D_ARRAY):(G.setTexture2D(V,0),De=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const Nt=I.getParameter(I.UNPACK_ROW_LENGTH),Qe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),kt=I.getParameter(I.UNPACK_SKIP_PIXELS),qt=I.getParameter(I.UNPACK_SKIP_ROWS),Un=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ie),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ye);const Kn=w.isDataArrayTexture||w.isData3DTexture,at=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){const _t=S.get(w),Mn=S.get(V),gt=S.get(_t.__renderTarget),bn=S.get(Mn.__renderTarget);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,gt.__webglFramebuffer),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let $n=0;$n<Le;$n++)Kn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,S.get(w).__webglTexture,W,Ye+$n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,S.get(V).__webglTexture,_e,dt+$n)),I.blitFramebuffer(Ie,je,be,ve,Ue,st,be,ve,I.DEPTH_BUFFER_BIT,I.NEAREST);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||S.has(w)){const _t=S.get(w),Mn=S.get(V);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,wc),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,Cc);for(let gt=0;gt<Le;gt++)Kn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,W,Ye+gt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,W),at?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mn.__webglTexture,_e,dt+gt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mn.__webglTexture,_e),W!==0?I.blitFramebuffer(Ie,je,be,ve,Ue,st,be,ve,I.COLOR_BUFFER_BIT,I.NEAREST):at?I.copyTexSubImage3D(De,_e,Ue,st,dt+gt,Ie,je,be,ve):I.copyTexSubImage2D(De,_e,Ue,st,Ie,je,be,ve);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else at?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(De,_e,Ue,st,dt,be,ve,Le,rt,Mt,ct.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(De,_e,Ue,st,dt,be,ve,Le,rt,ct.data):I.texSubImage3D(De,_e,Ue,st,dt,be,ve,Le,rt,Mt,ct):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_e,Ue,st,be,ve,rt,Mt,ct.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_e,Ue,st,ct.width,ct.height,rt,ct.data):I.texSubImage2D(I.TEXTURE_2D,_e,Ue,st,be,ve,rt,Mt,ct);I.pixelStorei(I.UNPACK_ROW_LENGTH,Nt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Un),_e===0&&V.generateMipmaps&&I.generateMipmap(De),Ee.unbindTexture()},this.initRenderTarget=function(w){S.get(w).__webglFramebuffer===void 0&&G.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?G.setTextureCube(w,0):w.isData3DTexture?G.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?G.setTexture2DArray(w,0):G.setTexture2D(w,0),Ee.unbindTexture()},this.resetState=function(){N=0,k=0,F=null,Ee.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const Hi=.052,mi=2*Math.PI,lx=[[1,0],[1,.42],[.988,.48],[.96,.53],[.93,.51],[.902,.43],[.88,.43],[.85,.47],[.82,.46],[.8,.4],[.63,.38],[.6,.42],[.576,.41],[.55,.34],[.49,.275],[.43,.252],[.37,.255],[.31,.28],[.255,.33],[.215,.386],[.185,.4],[.155,.37],[.14,.32],[.065,.32],[.055,.36],[.029,.365],[0,.3],[0,.12],[.12,0]],cx=lx.map(([n,e])=>[n*Hi,e*Hi]);function ux(){let e=119;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=new Uint8Array(256*256);for(let l=0;l<i.length;l++)i[l]=t()*255;const s=(l,c)=>i[(l&255)+((c&255)<<8)]/255,r=new Uint8Array(256*256*4);for(let l=0;l<256;l++)for(let c=0;c<256;c++){const f=.96+(.024*Math.cos(mi*c/64+2*Math.sin(mi*l/32))+.022*Math.sin(mi*(2*c+l)/64))+.17*(s(c,l)-.5)-(s(c+7,l-3)>.97?.21:0),h=(l*256+c)*4;r.set([Math.min(255,234*f),Math.min(255,184*f),117*f,255],h)}const a=new zs(r,256,256);a.colorSpace=Et,a.wrapS=a.wrapT=Ln,a.magFilter=ft,a.minFilter=gn,a.generateMipmaps=a.needsUpdate=!0;const o=gc();return new Vi({map:a,bumpMap:a,bumpScale:24e-5,metalness:.64,roughness:.36,envMap:o,side:Rt})}function gc(){const t=new Uint8Array(32768);for(let s=0;s<64;s++)for(let r=0;r<128;r++){const a=r/128,o=s/64,l=(a>.1&&a<.25||a>.55&&a<.61)&&o>.38&&o<.84,c=Math.round(l?255:42+90*o+18*Math.cos(mi*a));t.set([c,c,c,255],(s*128+r)*4)}const i=new zs(t,128,64);return i.mapping=As,i.magFilter=i.minFilter=ft,i.needsUpdate=!0,i}function dx(n,e){const t=[],i=[],s=[],r=Hi;for(let o=0;o<4;o++){let f=function(h,p,x,v){const g=Math.max(1,Math.round((c+2*h*r)/(p*r))),m=g*v,b=8,A=t.length/3;for(let M=0;M<=m;M++){const T=M/m,C=mi*T*g;for(let y=0;y<=b;y++){const[_,E]=x(C,mi*y/b),z=(h+_)*r,N=d*(T-.5)*(c+2*z),k=(l?-d:d)*((l?e:n)/2+z);if(t.push(l?N:k,l?k:N,E*r),i.push(T*(c+2*z)/.18,y/b*.06+o*.19),M<m&&y<b){const F=A+M*(b+1)+y,L=F+b+1;s.push(F,L,F+1,F+1,L,L+1)}}}};const l=o%2===0,c=l?n:e,d=o<2?1:-1;for(const h of[0,Math.PI])f(.716,.64,(p,x)=>[.055*Math.cos(p+h)+.047*Math.cos(x),.455+.039*Math.sin(p+h)+.043*Math.sin(x)],12);f(.101,.105,(h,p)=>{const x=.018+.025*(.5-.5*Math.cos(h));return[x*Math.cos(p),.334+x*Math.sin(p)]},6)}const a=new Bt;return a.setAttribute("position",new wt(t,3)),a.setAttribute("uv",new wt(i,2)),a.setIndex(s),a.computeVertexNormals(),a}const hx=[["Mulberry Gloss",15/16,1.5,"lacquer",3.06716,5706521,.21,.03],["Somerset",.65,.95,"rope",5.50588,10582845,.36,.63],["Walnut",13/16,1.25,"gallery",3.78182,7885635,.54,0],["Toulouse with Burgundy Stripes",13/16,1.5,"tortoise",4.55238,4793620,.24,.03],["Mercer Slim",.75,1.125,"slim",4.23958,2631462,.53,0],["Giza",1,1.5,"burl",3.91045,14132842,.32,.02],["Sage Gloss with Sage",15/16,1.5,"lacquer",3.79389,10856076,.21,.03],["Richmond",.75,1,"classic",4.25773,11436871,.33,.57],["Irvine Slim",.75,1.125,"slim",5.60825,15526888,.49,0],["Black Walnut",13/16,1.25,"gallery",4.34211,3157292,.53,0],["Indigo Walnut",13/16,1.25,"gallery",3.77876,2244953,.51,0],["Zermatt",.83,.57,"lilypad",4.4466,11905941,.32,.62],["Oslo",.83,.57,"lilypad",4.29091,3747371,.45,.15],["Vienna",.83,.57,"lilypad",4.38318,13082193,.32,.64],["Quebec",.83,.57,"lilypad",4.31818,15657699,.25,.04],["Frederick",9/16,5/8,"burl",6.15278,8737079,.38,.01],["Newport",.75,1,"classic",4.33673,11841185,.35,.56]],Pr=.0254,fx=Object.fromEntries(hx.map(([n,e,t,i,s,r,a,o])=>{const l=n.toLowerCase().replaceAll(" ","-"),c=e*Pr,d=l==="sage-gloss-with-sage"?"#aeaf97":"#f2efea";return[l,{id:l,name:n,rail:c,depth:t*Pr,section:i,repeat:s*c,mat:(2.55-e)*Pr,color:r,roughness:a,metalness:o,matColor:d,stripe:l==="toulouse-with-burgundy-stripes",carved:i==="rope"||i==="lilypad"}]})),px=.0072,mx={gallery:[[1,.96],[.965,1],[.06,1],[0,.94]],slim:[[1,.95],[.97,.985],[.925,1],[.09,1],[.04,.985],[0,.94]],lacquer:[[1,.92],[.99,.97],[.955,.996],[.91,1],[.065,1],[.025,.986],[0,.95]],burl:[[1,.94],[.975,.986],[.935,1],[.075,1],[.025,.976],[0,.93]],tortoise:[[1,.82],[.98,.91],[.93,.97],[.84,1],[.73,.995],[.62,.965],[.47,.9],[.27,.84],[.13,.82],[.05,.8],[0,.76]],classic:[[1,.89],[.965,.985],[.92,1],[.865,.96],[.83,.855],[.77,.835],[.73,.87],[.66,.78],[.48,.7],[.37,.69],[.33,.77],[.29,.79],[.25,.735],[.19,.78],[.13,.8],[.065,.76],[0,.65]],rope:[[1,.9],[.96,.99],[.91,1],[.86,.92],[.82,.86],[.73,.87],[.65,.925],[.52,.96],[.39,.92],[.29,.855],[.24,.85],[.19,.92],[.125,.94],[.07,.88],[0,.79]],lilypad:[[1,.8],[.975,.9],[.93,.94],[.86,.91],[.76,.9],[.62,.93],[.49,.96],[.37,.92],[.27,.86],[.22,.83],[.17,.86],[.115,.91],[.07,.885],[0,.76]]};function gx(n,e,t){const i=[],s=[],r=[],a=[],o=new Bt,l=mx[t.section];for(let c=0;c<4;c++){let x=function(g,m,b){const A=i.length/3,M=b?r:a,T=m+1;for(const[C,y]of g){const _=C*t.rail,E=y*t.depth;for(let z=0;z<=m;z++){const N=(z/m-.5)*(f+2*_),k=(d?-p:p)*(h/2+_);i.push(d?p*N:k,d?k:p*N,E),s.push(N/t.repeat,b?C:.48+.2*y)}}for(let C=0;C<g.length-1;C++)for(let y=0;y<m;y++){const _=A+C*T+y;M.push(_,_+1,_+T+1,_,_+T+1,_+T)}};const d=c%2===0,f=d?n:e,h=d?e:n,p=c<2?1:-1,v=[];for(let g=0;g<l.length-1;g++){const[m,b]=l[g],[A,M]=l[g+1],T=t.carved?Math.max(1,Math.ceil((m-A)*22)):1;for(let C=0;C<T;C++)v.push([m+(A-m)*C/T,b+(M-b)*C/T])}v.push(l.at(-1)),x(v,t.carved?Math.ceil((f+2*t.rail)/(t.rail*.09)):1,!0),x([[1,0],l[0]],1,!1),x([l.at(-1),[0,0]],1,!1),x([[0,0],[1,0]],1,!1)}return o.setAttribute("position",new wt(i,3)),o.setAttribute("uv",new wt(s,2)),o.setIndex(r.concat(a)),o.addGroup(0,r.length,0),o.addGroup(r.length,a.length,1),o.computeVertexNormals(),o}function xx(n,e,t,i){const s=i?.[n.id+".webp"],r=i?.[n.id+"-height.png"],a=new eh({color:n.color,roughness:n.roughness,metalness:n.metalness,envMap:gc(),envMapIntensity:.85,clearcoat:n.roughness<.35?.42:.08,clearcoatRoughness:n.roughness,side:Rt}),o=a.clone();if(!s)return[a,o];const l=!n.carved&&n.section!=="classic",c=e.load(s,d=>{d.colorSpace=Et,d.wrapS=Ln,d.anisotropy=8,a.color.set(16777215),l&&o.color.set(15262425),a.needsUpdate=o.needsUpdate=!0,t()});if(a.map=c,l&&(o.map=c),n.carved&&r){const d=e.load(r,f=>{f.wrapS=Ln,f.anisotropy=8,f.needsUpdate=!0,t()});a.displacementMap=a.bumpMap=d,a.displacementScale=n.depth*.065,a.bumpScale=n.rail*.05}return[a,o]}function _x(n){const e=new Vi({color:n.matColor,roughness:.92,side:Rt});if(n.stripe){const t=[101,24,35,255],i=[246,237,225,255],s=new zs(new Uint8Array([...t,...t,...i,...i,...i]),5,1);s.colorSpace=Et,s.wrapS=Ln,s.magFilter=ft,s.minFilter=gn,s.generateMipmaps=!0,s.needsUpdate=!0,e.color.set(16777215),e.map=s}return e}const hl={...fx,heirloom:{rail:Hi,depth:Hi*.53},wood:{rail:.016,depth:.024,bevel:.0022,grain:"frame-honey-wood.jpg",color:11041620,roughness:.55},cream:{rail:.012,depth:.032,bevel:.0018,grain:"frame-oat-paper.jpg",color:14602677,roughness:.79,mat:.025},olive:{rail:.013,depth:.021,bevel:.0019,grain:"frame-olive-wood.jpg",color:8095083,roughness:.68},clay:{rail:.019,depth:.025,bevel:.0035,grain:"frame-clay-red.jpg",color:10708311,roughness:.76}},bs=.18;function xc(n){return hl[n]||hl.wood}function vx(n){const e=xc(n);return e.rail+(e.mat||0)}function Sx(n,e){return Math.min(n,e)*.1}function Mx(n,e,t){return Math.min(1,Sx(e,t)/vx(n))}function fl(n,e,t,i=!1){const s=[],r=[],a=[],o=[[-1,-1],[1,-1],[1,1],[-1,1]];t.forEach(([d,f])=>{o.forEach(([h,p])=>s.push([h*(n/2+d),p*(e/2+d),f]))});const l=[];for(let d=0;d<4;d++){const f=d%2===0?n:e;for(let h=0;h<t.length;h++){const p=(h+1)%t.length,x=l.length/3,v=(d+1)%4,g=[s[h*4+d],s[h*4+v],s[p*4+v],s[p*4+d]];for(const E of g)l.push(...E);const[m,b]=t[h],[A,M]=t[p],T=(f/2+m)/bs,C=(f/2+A)/bs,y=d*.213+(m+b*.58)/bs,_=d*.213+(A+M*.58)/bs;r.push(-T,y,T,y,C,_,-C,_),a.push(x,x+1,x+2,x,x+2,x+3)}}const c=new Bt;if(c.setAttribute("position",new wt(l,3)),c.setAttribute("uv",new wt(r,2)),c.setIndex(a),c.computeVertexNormals(),i){const d=c.getAttribute("normal"),f=t.length;for(let h=0;h<4;h++){const p=4*h*f,x=t.map((v,g)=>new Y().fromBufferAttribute(d,p+4*g));for(let v=0;v<f;v++){const g=(v+1)%f;if(x[v].dot(x[g])<.55)continue;const m=x[v].clone().add(x[g]).normalize();for(const b of[4*v+2,4*v+3,4*g,4*g+1])d.setXYZ(p+b,m.x,m.y,m.z)}}}return c}function bx(n,e){const t=new ah;let i=!1;const s=new Map,r=new Map;let a;const o=new Vi({color:15657692,roughness:.93,side:Rt});function l(d,f){if(s.has(d))return s.get(d);if(f.section){const x=xx(f,t,n,e);return s.set(d,x),x}const h=new Vi({color:f.color,roughness:f.roughness,side:Rt});s.set(d,h);const p=e?.[f.grain];return p&&t.load(p,x=>{if(i){x.dispose();return}x.colorSpace=Et,x.wrapS=x.wrapT=Ln,x.anisotropy=4,h.map=x,h.color.set(16777215),h.needsUpdate=!0,n()}),h}function c(d,f,h,p){const x=xc(d),v=d==="heirloom";v&&(a??=ux());const g=x.mat||0,{rail:m,depth:b,bevel:A}=x,M=new Li;M.name=d,M.rotation.y=-Math.PI/2;function T(F,L,O=0){const U=new an(F,L);return U.position.z=O,U.castShadow=!0,U.receiveShadow=!0,M.add(U),U}const C=v?cx:[[m,0],[m,b-A],[m-A,b],[A,b],[0,b-A],[0,.006],[m*.19,0]],y=x.section?b*.66:.013,_=[[g+4e-4,y-.004],[g+4e-4,y],[.0017,y],[0,y-.0025],[0,y-.004]];function E(F,L){return x.section?gx(F+2*g,L+2*g,x):fl(F+2*g,L+2*g,C,v)}function z(F,L){const O=fl(F,L,_);if(x.stripe){const{position:U,uv:D}=O.attributes;for(let J=0;J<U.count;J++)D.setXY(J,(U.getX(J)+F/2+g+m)/px,.5)}return O}const N=f/p,k=h/p;return T(E(N,k),v?a:l(d,x)),v&&T(dx(N,k),a),x.section&&!r.has(d)&&r.set(d,_x(x)),g&&T(z(N,k),r.get(d)||o),M.scale.setScalar(p),M}return c.dispose=()=>{i=!0;const d=new Set([o,a,...s.values(),...r.values()].flat());for(const f of d)if(f?.isMaterial){for(const h of Object.values(f))h?.isTexture&&h.dispose();f.dispose()}s.clear(),r.clear()},c}const Vn=[{id:"mulberry-gloss",name:"Mulberry Gloss",zh:"桑葚色亮面"},{id:"somerset",name:"Somerset",zh:"Somerset"},{id:"walnut",name:"Walnut",zh:"胡桃木"},{id:"toulouse-with-burgundy-stripes",name:"Toulouse with Burgundy Stripes",zh:"图卢兹与勃艮第花纹"},{id:"mercer-slim",name:"Mercer Slim",zh:"梅瑟细框"},{id:"giza",name:"Giza",zh:"吉萨"},{id:"sage-gloss-with-sage",name:"Sage Gloss with Sage",zh:"鼠尾草绿亮面"},{id:"richmond",name:"Richmond",zh:"里士满"},{id:"irvine-slim",name:"Irvine Slim",zh:"欧文·斯林"},{id:"black-walnut",name:"Black Walnut",zh:"黑胡桃木"},{id:"indigo-walnut",name:"Indigo Walnut",zh:"靛蓝胡桃木"},{id:"zermatt",name:"Zermatt",zh:"泽尔马特"},{id:"oslo",name:"Oslo",zh:"奥斯陆"},{id:"vienna",name:"Vienna",zh:"维也纳"},{id:"quebec",name:"Quebec",zh:"魁北克"},{id:"frederick",name:"Frederick",zh:"弗雷德里克"},{id:"newport",name:"Newport",zh:"纽波特"},{id:"wood",name:"Honey Wood",zh:"蜜色木纹"},{id:"cream",name:"Oat Paper",zh:"燕麦色纸纹"},{id:"olive",name:"Moss Lacquer",zh:"苔绿漆面"},{id:"clay",name:"Terracotta",zh:"陶土色"},{id:"heirloom",name:"Gold Braid",zh:"金边"}],ys=185,pl=620,Es=13;function yx(n){if(n<=0)return 1;if(n>=1)return 0;const e=9.8*n,t=Math.min(1,(1-n)/.18);return Math.exp(-6.4*n)*(Math.cos(e)+6.4/9.8*Math.sin(e))*t*t*(3-2*t)}function Ex(n,e,t){const i=document.createElement("canvas"),s=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!s)return null;const r=new ox({canvas:i,context:s,alpha:!0,antialias:!0}),a=bx(L,e);r.setPixelRatio(Math.min(devicePixelRatio,2)),r.setClearColor(0,0),r.toneMapping=Ia;const o=new Bd,l=new Vs(-1,1,1,-1,.01,20);l.position.z=5,o.add(new oh(16775921,13612958,1.85));const c=new uh(16774879,2.2);c.position.set(-2,3,4),o.add(c);const d=new Map,f=n.length,h=ne=>(ne%f+f)%f,p=matchMedia("(prefers-reduced-motion: reduce)");let x,v,g,m,b,A,M=[],T=0,C=0,y,_,E,z;function N(){z=null,r.domElement.style.removeProperty("opacity"),x?.parentElement?.classList.remove("wheel-entering")}function k(){if(!z||z.grabbed!==null)return;const ne=performance.now();ne-z.start<ys-3*Es?(N(),cancelAnimationFrame(T),F(ne)):z.grabbed=ne}function F(ne){if(T=0,!x||!A)return;if(g!==null){const j=g-v,ee=Math.min(60,ne-C||16);v+=j*(1-Math.exp(-ee/68)),(Math.abs(j)<.008||p.matches)&&(v=g,g=null)}C=ne;let H=0;if(z){const j=z.grabbed===null?0:Math.max(0,ne-z.grabbed);if(H=ne-z.start+j*j/100,p.matches||H>=ys+pl+3*Es)N();else{const ee=Math.max(0,Math.min(1,(H-ys+3*Es)/125));r.domElement.style.opacity=String(ee*ee*(3-2*ee))}}const re=h(Math.round(v));re!==m&&(m!==-1&&t(n[re].id),m=re);for(const j of d.values())j.visible=!1;M=[];const Ae=Math.min(Math.floor((f-1)/2),Math.ceil(x.clientHeight/(2*b))+1),ue=Math.round(v);for(let j=ue-Ae;j<=ue+Ae;j++){const ee=j-v,se=Math.abs(ee),ye=Math.max(0,1-se),me=ye*ye*(3-2*ye),K=ee*b+Math.sign(ee)*(1-me)*A*.4,Se=ys+Es*Math.max(-3,Math.min(3,ee)),we=z?yx((H-Se)/pl):0,Be=K+we*Math.min(148,x.clientHeight*.43);if(Math.abs(K)>x.clientHeight/2+A*.45&&Math.abs(Be)>x.clientHeight/2+A*.45)continue;const Ge=n[h(j)].id;let ce=d.get(Ge);if(!ce){const Oe=Mx(Ge,.39,.275);ce=a(Ge,.39,.275,Oe),o.add(ce),d.set(Ge,ce)}ce.visible=!0;const ke=me*(1-.63*we);ce.rotation.set((87-54*ke)*Math.PI/180,-.46*ke,-.048*ke,"YXZ"),ce.position.y=-Be*.46/A,M.push({n:j,y:Be})}r.render(o,l),(g!==null||z)&&L()}function L(){x&&!T&&(T=requestAnimationFrame(F))}function O(){if(!x||!x.clientHeight||!x.clientWidth)return;const ne=x.clientWidth,H=x.clientHeight;A=Math.min(ne*.68,H*.29),b=Math.max(23,A*.245);const re=.46/A;l.left=-ne*re*.4,l.right=l.left+ne*re,l.top=H*re/2,l.bottom=-l.top,l.updateProjectionMatrix(),r.setSize(ne,H,!1),L()}const U=new ResizeObserver(O);function D(ne){clearTimeout(_),g=Math.round(ne),C=performance.now(),L()}function J(){N(),clearTimeout(_),E?.abort(),U.disconnect(),cancelAnimationFrame(T),T=0,x=null,y=null,g=null,r.domElement.remove()}function X(ne,H,{animate:re=!0}={}){J(),x=ne,x.prepend(r.domElement),m=-1,v=Math.max(0,n.findIndex(ue=>ue.id===H)),E=new AbortController;const Ae=(ue,j,ee={})=>x.addEventListener(ue,j,{signal:E.signal,...ee});O(),U.observe(ne),Ae("blur",()=>{y&&(y=null,D(v))}),Ae("pointerdown",ue=>{if(!ue.isPrimary||ue.button!==0||y||!M.length)return;k(),clearTimeout(_),g=null;const j=ue.clientY-x.getBoundingClientRect().top-x.clientHeight/2,ee=M.reduce((se,ye)=>Math.abs(se.y-j)<Math.abs(ye.y-j)?se:ye);y={id:ue.pointerId,tapped:ee.n,startY:ue.clientY,start:v,lastY:ue.clientY,time:ue.timeStamp,speed:0,moved:!1},x.setPointerCapture(ue.pointerId)}),Ae("pointermove",ue=>{if(y?.id!==ue.pointerId)return;const j=ue.clientY-y.startY;if(!y.moved&&Math.abs(j)<3)return;y.moved=!0,v=y.start-j/b;const ee=(y.lastY-ue.clientY)/Math.max(8,ue.timeStamp-y.time)/b;y.speed=.65*ee+.35*y.speed,y.time=ue.timeStamp,y.lastY=ue.clientY,L()}),Ae("pointerup",ue=>{if(y?.id===ue.pointerId){if(y.moved){const j=ue.timeStamp-y.time<90?Math.max(-2,Math.min(2,y.speed*65)):0;D(v+j)}else D(y.tapped);y=null}}),Ae("pointercancel",ue=>{y?.id===ue.pointerId&&(y=null,D(v))}),Ae("lostpointercapture",ue=>{y?.id===ue.pointerId&&(y=null,D(v))}),window.addEventListener("blur",()=>{y&&(y=null,D(v))},{signal:E.signal}),Ae("wheel",ue=>{if(ue.preventDefault(),y||!ue.deltaY)return;k(),g=null;const j=ue.deltaY*(ue.deltaMode===1?16:ue.deltaMode===2?x.clientHeight:1);v+=Math.max(-3,Math.min(3,j/b)),L(),clearTimeout(_),_=setTimeout(()=>D(v),95)},{passive:!1}),Ae("keydown",ue=>{const j=Math.round(g??v),ee={ArrowDown:j+1,ArrowUp:j-1,ArrowRight:j+1,ArrowLeft:j-1,End:j+f-1-h(j),Home:j-h(j)};Object.hasOwn(ee,ue.key)&&(ue.preventDefault(),k(),D(ee[ue.key]))}),cancelAnimationFrame(T),F(performance.now()),re&&!p.matches&&(z={start:performance.now(),grabbed:null},r.domElement.style.opacity="0",x.parentElement.classList.add("wheel-entering"),L())}function Z(){J(),o.traverse(ne=>ne.geometry?.dispose()),a.dispose(),d.clear(),r.dispose(),r.forceContextLoss()}return{open:X,dispose:Z}}function Tx(n,e,t){const i=new AbortController,s=(Z,ne,H)=>Z.addEventListener(ne,H,{signal:i.signal}),r=n.querySelector(".zx-print-turn"),a=n.querySelector(".zx-print-sheet"),o=n.querySelector(".zx-print-front"),l=n.querySelector(".zx-print-back"),c=n.querySelector(".zx-print-tools");let d;const f=matchMedia("(prefers-reduced-motion: reduce)"),h=new Qt,p=new Qt().setFromAxisAngle(new Y(0,1,0),Math.PI),x=h.clone().multiply(p),v=h.clone(),g=new Qt,m=new Qt,b=new Y,A=new lt;let M=!1,T=null,C=!1,y=0,_=null,E;function z(){_?.cancel(),_=null,E?.cancel(),E=null}function N(){if(!_)return;const Z=new DOMMatrix(getComputedStyle(a).transform);v.setFromRotationMatrix(A.fromArray(Z.toFloat64Array())),E&&k()<0&&v.multiply(p),z(),F()}function k(){return 1-2*(v.x**2+v.y**2)}function F(){const Z=k()<0;o.hidden=Z,l.hidden=!Z,g.copy(v),Z&&g.multiply(p),a.style.transform=`matrix3d(${A.makeRotationFromQuaternion(g).elements.join(",")})`}function L(){cancelAnimationFrame(y);const Z=M?x:h,ne=v.clone(),H=performance.now();if(f.matches||ne.angleTo(Z)<.001){v.copy(Z),F();return}const re=Ae=>{const ue=Math.min(1,Math.max(0,(Ae-H)/460)),j=1-(1-ue)**3*Math.cos(ue*Math.PI);v.slerpQuaternions(ne,Z,j),F(),ue<1&&(y=requestAnimationFrame(re))};y=requestAnimationFrame(re)}function O(){N(),M=!M,L(),t(M)}function U(){if(!T)return;const{id:Z}=T;T=null,r.hasPointerCapture(Z)&&r.releasePointerCapture(Z),L()}s(r,"pointerdown",Z=>{!Z.isPrimary||Z.button!==0||T||(N(),C=!1,cancelAnimationFrame(y),T={id:Z.pointerId,x:Z.clientX,y:Z.clientY,startX:Z.clientX,startY:Z.clientY,width:r.getBoundingClientRect().width,height:r.getBoundingClientRect().height,moved:!1},r.setPointerCapture(Z.pointerId))});function D(Z){if(!T.moved&&Math.hypot(Z.clientX-T.startX,Z.clientY-T.startY)<3)return;T.moved=!0;const ne=(Z.clientX-T.x)/T.width*Math.PI*1.22,H=-(Z.clientY-T.y)/T.height*Math.PI*1.22;T.x=Z.clientX,T.y=Z.clientY;const re=Math.hypot(H,ne);re&&(b.set(H,ne,0).normalize(),v.premultiply(m.setFromAxisAngle(b,re)).normalize(),F())}s(r,"pointermove",Z=>{T?.id===Z.pointerId&&D(Z)}),s(r,"pointerup",Z=>{if(T?.id===Z.pointerId){if(D(Z),C=T.moved,T.moved){const ne=k(),H=M?ne<.2:ne<-.2;H!==M&&(M=H,t(M))}U()}});for(const Z of["pointercancel","lostpointercapture"])s(r,Z,ne=>{T?.id===ne.pointerId&&U()});s(r,"click",Z=>{Z.detail&&C||O()}),s(c.querySelector("button"),"click",O),s(window,"blur",U);function J(){const Z={duration:Is,easing:"linear"},ne=Il((ee,se,ye)=>({offset:ee,angle:ye-180})),H=ne.findIndex(ee=>ee.angle>=-90),re=ne[H-1],Ae=ne[H],ue=re.offset+(Ae.offset-re.offset)*(-90-re.angle)/(Ae.angle-re.angle);E=o.animate([{transform:"scaleX(-1)",easing:"step-end"},{offset:ue,transform:"scaleX(1)"},{transform:"scaleX(1)"}],Z),_=a.animate(ne.map(({offset:ee,angle:se})=>({offset:ee,transform:`rotateY(${se}deg)`})),Z);const j=_;j.onfinish=()=>{_===j&&z()}}function X(){U(),z(),cancelAnimationFrame(y),d?.cancel(),v.copy(M?x:h),F()}if(s(f,"change",()=>{f.matches&&X()}),F(),e&&!f.matches){const Z="translateY(15px) scale(.92)";d=c.animate([{offset:0,opacity:0,transform:Z},{offset:.4,transform:Z,easing:getComputedStyle(n).getPropertyValue("--zx-entry-spring").trim()||"ease-out"},{offset:.4,opacity:0,easing:"ease-out"},{offset:.571,opacity:1},{offset:1,opacity:1,transform:"translateY(0px) scale(1)"}],{duration:Is}),J()}return()=>{i.abort(),X()}}function qa({src:n,title:e,width:t,height:i,place:s,date:r,flipIcon:a,onFlip:o,theme:l,language:c,animate:d=!1}){const f=R.useRef(null),[h,p]=R.useState(!1),x=R.useRef(o);R.useLayoutEffect(()=>{x.current=o},[o]),R.useLayoutEffect(()=>(p(!1),Tx(f.current,d,M=>{p(M),x.current?.(M)})),[n,d]);const v=c==="en-US",g=v?"Flip photo":"翻转照片",m=h?[s,r].filter(Boolean).join(", "):e,b=h?v?"Show front":"查看正面":v?"Show back":"查看背面",A=t>0&&i>0?t/i:1;return u.jsxs("div",{className:"zx-print",ref:f,"data-tone":l,lang:c,children:[u.jsx("div",{className:"zx-print-space",children:u.jsx("button",{className:"zx-print-turn",type:"button","aria-pressed":h,"aria-label":[m,b].filter(Boolean).join(" · "),style:{"--print-aspect":A},children:u.jsxs("span",{className:"zx-print-sheet",children:[u.jsx("span",{className:"zx-print-front",children:u.jsx("img",{src:n,alt:"",draggable:!1})}),u.jsxs("span",{className:"zx-print-back",hidden:!0,children:[u.jsx("span",{children:s}),u.jsx("span",{children:r})]})]})})}),u.jsx("div",{className:"zx-print-tools",children:u.jsx("button",{type:"button","aria-label":g,children:a?u.jsx("img",{src:a,alt:"",draggable:!1}):"↻"})})]})}function _c({textures:n,marker:e,theme:t,language:i,defaultValue:s,animate:r=!1,onChange:a}){const o=R.useRef(null),l=R.useRef(a),[c,d]=R.useState(!1),[f,h]=R.useState(()=>Vn.find(m=>m.id===s)?.id??Vn[0].id),p=R.useRef(f),x=i==="en-US",v=x?"Frame style":"相框样式",g=Vn.find(m=>m.id===f);return R.useLayoutEffect(()=>{l.current=a,p.current=f},[a,f]),R.useLayoutEffect(()=>{const m=o.current,b=Ex(Vn,n,A=>{h(A),l.current?.(A)});if(d(!b),!!b)return b.open(m,p.current,{animate:r}),b.dispose},[n,r]),u.jsxs("div",{className:"zx-wheel","data-tone":t,lang:i,children:[u.jsx("div",{hidden:c,ref:o,className:"zx-frame-wheel",role:"slider",tabIndex:0,"aria-label":v,"aria-orientation":"vertical","aria-valuemin":1,"aria-valuemax":Vn.length,"aria-valuenow":Vn.indexOf(g)+1,"aria-valuetext":x?g.name:g.zh}),c?u.jsxs("label",{className:"zx-wheel-unavailable",children:[x?"WebGL 2 unavailable":"WebGL 2 不可用",u.jsx("select",{"aria-label":v,value:f,onChange:m=>{h(m.target.value),a?.(m.target.value)},children:Vn.map(m=>u.jsx("option",{value:m.id,children:x?m.name:m.zh},m.id))})]}):u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"zx-wheel-marker","aria-hidden":"true",children:e?u.jsx("img",{src:e,alt:""}):"◀"}),u.jsx("span",{className:"zx-wheel-name","aria-hidden":"true",children:x?g.name:g.zh})]})]})}function Ax({glass:n,color:e,stripes:t,panel:i,children:s}){const r=R.useRef(null),[a,o]=R.useState("loading"),l=n||e||i;return R.useLayoutEffect(()=>{if(l)return Hc(r.current,e,t)},[l,e,t]),u.jsxs(u.Fragment,{children:[l&&u.jsx("canvas",{ref:r,className:"scene","aria-hidden":"true",width:1280,height:760}),u.jsx(jc,{source:n?r:void 0,onLensStatus:o,children:s}),n&&(a==="unavailable"||a==="off")&&u.jsx("small",{role:"status",style:{position:"absolute",bottom:8,background:"#fff",color:"#20252e",padding:6},children:a==="off"?"背景采样已关闭，当前显示备用面板。":"当前环境无法渲染折射，请检查浏览器的硬件加速设置。"})]})}async function wx(){try{const n=await fetch("./art/preview.json?v=2",{cache:"no-cache",mode:"same-origin"});if(!n.ok)return{};const e=await n.json();if(e.assets?.sceneBase){const t=new URL(e.assets.sceneBase,document.baseURI);if(t.origin!==location.origin)return{};e.assets.sceneBase=t.href}return e}catch{return{}}}const ji=await wx();if(ji.fonts){const n=document.createElement("style");n.textContent=ji.fonts,document.head.append(n)}const Os=ji.assets??{},Cx=ji.copy??{},Rx=ji.tabs??{};function Px(n){const e=n.getContext("2d"),t=matchMedia("(prefers-reduced-motion: reduce)").matches;let i=0;function s(r){const a=t?0:Math.floor(r/65)%14;e.fillStyle="#8eb3d5",e.fillRect(0,0,n.width,n.height);for(let o=-14+a;o<n.width;o+=14)e.fillStyle="#eff9ff",e.fillRect(o,0,4,n.height),e.fillStyle="#41608c",e.fillRect(o+4,0,3,n.height);t||(i=requestAnimationFrame(s))}return s(0),()=>cancelAnimationFrame(i)}function Nx(n,e){const t=n.parentElement.querySelector(".zx-track canvas"),i=t.parentElement,s=e.getContext("2d");let r=0;function a(){if(!i.hasAttribute("data-painted")||!i.hasAttribute("data-lensing"))return;const c=t.width/92,d=t.height/96;s.clearRect(0,0,e.width,e.height),s.drawImage(t,6*c,13*d,80*c,38*d,0,0,e.width,e.height),r=requestAnimationFrame(a)}function o(){cancelAnimationFrame(r),a()}const l=new MutationObserver(o);return l.observe(i,{attributes:!0,attributeFilter:["data-painted","data-lensing"]}),o(),()=>{l.disconnect(),cancelAnimationFrame(r)}}function Lx(n){const e=["waiting","playing","created","invites","recent","private"],t=n.en?["Waiting","Playing","Created","Invites","Recent","Private"]:["等待中","进行中","我创建的","收到邀请","最近加入","私密"];return t[Math.max(n.pick-1,0)]=n.text,u.jsxs("div",{className:"control-samples","data-tone":n.theme,children:[u.jsx("div",{className:"demo-party-atom-surface",children:e.map((i,s)=>(!n.pick||n.pick===s+1)&&u.jsx(Ls,{theme:n.theme,status:i,children:t[s]},i))}),u.jsx("p",{className:"demo-party-atom-feedback",role:"status"})]})}function Dx(n){const[e,t]=R.useState(""),i=n.en?"Cancel":"取消",s=n.en?["Default","Pressed","Disabled","Long label"]:["默认","按下","禁用","长文案"],r=a=>{const o=a===3&&n.pick!==3?n.en?"Leave and discard changes":"确认离开并放弃本次更改":n.text;return u.jsx(Xt,{kind:"pair",theme:n.theme,cancel:i,confirm:o,disabled:n.flag||a===2,pressed:a===1,hit:a===4,onCancel:()=>t(i),onConfirm:()=>t(o)})};return u.jsxs(u.Fragment,{children:[n.pick===5?u.jsx("div",{className:"pair-grid",children:s.map((a,o)=>u.jsxs("div",{children:[u.jsxs("strong",{children:["0",o+1,"　",a]}),r(o)]},o))}):n.pick<6?r(n.pick):u.jsx(qn,{theme:n.theme,label:n.text,disabled:n.flag,variant:n.pick===6?"secondary":"destructive",onPress:()=>t(n.text)}),e&&u.jsx("output",{style:{position:"absolute",bottom:12},children:e})]})}function Ix(n){const[e,t]=R.useState(!1);return u.jsx("div",{className:"login-controls",children:u.jsxs("div",{className:"zx-process-atom-surface",lang:n.en?"en-US":"zh-CN","data-tone":n.theme,children:[u.jsx(Xt,{kind:"process",theme:n.theme,disabled:n.flag,onClick:()=>t(!e),children:n.text}),u.jsx("p",{className:"zx-process-atom-notice",role:"status",children:e&&"✓ "+n.text})]})})}function Ux(n){const[e,t]=R.useState(!1);return u.jsx(Xt,{kind:"home",label:n.text,theme:n.theme,disabled:n.flag,icon:e?"✓":n.assets.leave?u.jsx("img",{src:n.assets.leave,"data-sprite":"",alt:"",draggable:!1}):"◧",onClick:()=>t(!e)})}function Fx(n){const[e,t]=R.useState(!0);return e?u.jsx("div",{className:"control-samples","data-tone":n.theme,children:u.jsx("div",{className:"demo-dialog-atom-surface",children:u.jsx(Xt,{kind:"close",label:n.text,disabled:n.flag,theme:n.theme,onClick:()=>t(!1)})})}):u.jsx(qn,{label:n.en?"Reopen":"重新打开",onPress:()=>t(!0)})}function Ox(n){const[e,t]=R.useState(""),i=n.en?["Back","More Options","Remove Member","Close"]:["返回","更多操作","移除成员","关闭"];return i[n.pick?[0,1,0,2,3][n.pick]:1]=n.text,u.jsxs("div",{className:"control-samples","data-tone":n.theme,children:[u.jsx("div",{className:"demo-sidebar-atom-samples",children:["back","more","remove","close"].map((s,r)=>{if(n.pick?n.pick!==[2,1,3,4][r]:r===3)return null;const a=n.theme==="dark"&&s!=="remove"?n.assets[s+"Glass"]:n.assets[s];return u.jsxs("div",{className:"demo-sidebar-atom-sample",children:[u.jsx(Xt,{kind:"sidebar",label:i[r],theme:n.theme,action:s,icon:a?u.jsx("img",{src:a,alt:"",draggable:!1}):["‹","…","−","×"][r],disabled:n.flag,onClick:()=>t(i[r])}),u.jsx("span",{children:i[r]})]},s)})}),e&&u.jsx("output",{style:{position:"absolute",bottom:12},children:e})]})}function Bx(n){const[e,t]=R.useState(!0),[i,s]=R.useState(!1),[r,a]=R.useState(!1),o=n.id==="confirmation-three",l=n.id.endsWith("lost"),c=n.id.endsWith("retry"),d=o?Gu:wa;R.useEffect(()=>{if(!i)return;const g=setTimeout(()=>{s(!1),r?t(!1):a(!0)},450);return()=>clearTimeout(g)},[i,r]);const f=n.id.endsWith("single-line-body"),h=f||n.id.endsWith("multiline-body")?n.paragraphs.length?n.paragraphs:f?[n.en?"You can sign in again at any time.":"你可以随时重新登录。"]:n.en?["Check your photos and messages before deleting your account.","Some shared items may remain visible."]:["删除账号会影响好友、消息、形象和相册的访问。","已分享的内容可能会保留。"]:void 0,p=o?n.en?["Continue","Return home","Log out"]:["继续游戏","返回首页","退出登录"]:c?n.en?["Stay","Leave"]:["留下","离开"]:[n.en?"Cancel":"取消",l?n.en?"Reconnect":"重新连接":n.en?"Confirm":"确认"],x=[{id:"cancel",role:"secondary",label:p[0]},{id:"ok",role:"primary",label:p[1]},...o?[{id:"logout",role:"destructive",label:p[2]}]:[]],v=n.assets[l?"connection.png":"warning.png"];return u.jsxs(u.Fragment,{children:[!e&&u.jsx("button",{className:"scene-button",onClick:()=>{a(!1),t(!0)},children:n.en?"Open Dialog":"打开确认弹窗"}),u.jsx(d,{open:e,inline:!0,busy:i,language:n.en?"en-US":"zh-CN",glass:n.glass?Dn:Ml,sampling:n.flag,description:h?.map((g,m)=>u.jsx("p",{children:g},m)),artwork:v?u.jsx("img",{alt:"","data-connection":l||void 0,src:v}):u.jsx("img",{alt:"",src:n.art+"notice.svg",style:{inset:0,width:"100%",height:"100%"}}),preset:{schemaVersion:"1.0.0",component:"confirmation",title:n.text,theme:n.theme,material:n.glass?"glass":"solid",actions:x,initialFocus:"cancel"},message:i?n.en?"Submitting…":"正在提交…":r?n.en?"Couldn’t leave the party. Try again.":"未能离开派对，请重试。":void 0,closeLabel:n.en?"Close":"关闭",onBackdrop:()=>{i||t(!1)},onEvent:g=>{g.type!=="afterClose"&&(c&&g.type==="action"&&g.id==="ok"?s(!0):t(!1))}})]})}function kx(n){return u.jsx("div",{className:"control-samples","data-tone":n.theme,children:u.jsx("div",{className:"demo-dialog-atom-surface demo-dialog-atom-artwork-pair",children:["warning","connection-lost"].map((e,t)=>{const i=n.assets[t?"connection.png":"warning.png"];return u.jsxs("figure",{children:[u.jsx("div",{style:{display:"grid",placeItems:"center",height:n.value,scale:String(n.value/46)},children:u.jsx(Tu,{crop:i?e:void 0,src:i||n.art+"notice.svg"})}),u.jsx("figcaption",{children:t?n.en?"Connection Lost":"连接中断":n.text})]},e)})})})}function zx(n){const[e,t]=R.useState(""),[i,s]=R.useState(!0),r=n.id.includes("request")||n.id.includes("invitation"),a=n.id.endsWith("media")?"media":n.id.endsWith("invitation")?"room":"request",o=c=>({label:c,run:()=>t(c)});if(!i)return u.jsxs("div",{style:{textAlign:"center"},children:[e&&u.jsx("p",{children:e}),u.jsx("button",{className:"scene-button",onClick:()=>{s(!0),t("")},children:n.en?"Replay":"重播提示"})]});const l=n.assets["coin.png"]?u.jsx("span",{className:"toast-coin",children:u.jsxs("span",{className:"toast-coin-base",children:[u.jsx("img",{src:n.assets["coin.png"],alt:""}),u.jsx("span",{className:"toast-coin-detail",children:u.jsx("img",{src:n.assets["detail.png"],alt:""})})]})}):"●";return u.jsx("div",{className:"toast-preview-slot",children:u.jsx(Xi,{theme:n.theme,glass:n.glass,palette:"component",onClose:()=>s(!1),notice:{id:"demo",text:n.text,icon:r?u.jsx("img",{src:n.assets[a==="room"?"room.png":"request.png"]||n.art+"pal1.svg",width:"42",height:"42",alt:""}):n.id==="toast-icon"?l:void 0,undo:n.id==="toast-undo"?{label:n.en?"Undo":"撤销",done:n.en?"Undone.":"已撤销。",run:()=>t("✓"),icon:n.assets.undo&&u.jsx("img",{src:n.assets.undo,width:"16",height:"16",alt:""})}:void 0,card:r?{title:"Gegugu",variant:a,media:n.pick===1&&u.jsx("img",{alt:"",src:n.assets["camp.jpg"]||n.art+"bay0.svg"}),actions:[o(n.en?"Decline":"拒绝"),o(n.en?"Accept":"接受")]}:void 0}})})}function Gx(n){const[e,t]=R.useState(n.flag),[i,s]=R.useState(!0),r=R.useRef(null),a=R.useRef(null);return R.useEffect(()=>{if(!n.inspect)return;const o=Px(r.current),l=Nx(r.current,a.current);return()=>{o(),l()}},[n.inspect]),u.jsxs(u.Fragment,{children:[u.jsxs(Wc,{theme:n.theme,glass:n.glass,children:[n.inspect&&u.jsx("canvas",{className:"scene","aria-hidden":"true",ref:r,width:432,height:136}),u.jsx(bl,{label:n.text,checked:e,onChange:t,optics:n.pick===0,source:n.inspect?r:void 0,onLensStatus:o=>s(o!=="unavailable")})]}),n.inspect&&u.jsxs("figure",{className:"lens-detail","aria-hidden":"true",children:[u.jsx("canvas",{ref:a,width:240,height:114}),u.jsx("figcaption",{children:"3×"})]}),!i&&u.jsx("small",{role:"status",style:{position:"absolute",bottom:10},children:"动态透镜不可用，仍可切换开关。"})]})}function Vx(n){const[e,t]=R.useState(0),[i,s]=R.useState(!0),r=[n.text,n.en?"Privacy Policy":"隐私政策"],a=o=>u.jsxs(u.Fragment,{children:[u.jsx("h4",{children:r[o]}),u.jsx("p",{children:n.paragraphs[0]||(n.en?"The full text isn’t available yet.":"完整正文暂未提供。")}),u.jsx("p",{children:n.paragraphs[1+o*2]||(n.en?"This is an example of a scrollable document.":"此处展示可独立滚动的文档示例。")}),u.jsx("p",{children:n.paragraphs[2+o*2]||(n.en?"Select the current tab to keep reading. Switch to the other document to start at its beginning. Drag across the tabs to see the lens bend the letters.":"再次点选当前标签会保留阅读进度。切到另一份文档时，从文档顶部开始阅读。按住标签向另一侧拖动，观察文字经过透镜边缘时的折射。")})]});return u.jsxs(u.Fragment,{children:[u.jsx(Mu,{onLensStatus:o=>s(o!=="unavailable"),selected:e,onChange:t,theme:n.theme,glass:n.glass,optics:n.pick===0,resetOnSwitch:!0,label:n.en?"Legal documents":"协议与隐私",labels:r,panels:[a(0),a(1)]}),!i&&u.jsx("small",{role:"status",style:{position:"absolute",bottom:10},children:"动态透镜不可用，仍可切换标签。"})]})}function Hx(n){const[e,t]=R.useState(String(n.value-1)),i=["forest.jpg","hills.jpg","moon.jpg"].map((s,r)=>n.assets[s]||n.art+"bay"+r+".svg");return u.jsxs("div",{className:"demo-album-sample",children:[u.jsx("img",{className:"demo-album-sample-preview",src:i[+e],alt:"",draggable:!1}),u.jsx(wu,{label:n.text,value:e,theme:n.theme,onChange:t,items:i.map((s,r)=>({id:String(r),label:(n.en?["Forest","Hills","Moon"]:["森林","山丘","月亮"])[r],content:u.jsx("img",{src:s,alt:"",draggable:!1})}))})]})}function jx(n){const e=n.pick?[{src:n.art+"pal"+(n.pick-1)+".svg",name:n.text,large:n.flag}]:[{src:n.assets["chick-rick.png"]||n.art+"pal0.svg",name:n.text,large:n.flag},{src:n.assets["blink.png"]||n.art+"pal1.svg",name:"Blink",large:!0}];return u.jsx("div",{className:"control-samples","data-tone":n.theme,children:u.jsx("div",{className:"demo-sidebar-atom-samples",children:e.map((t,i)=>u.jsxs("div",{className:"demo-sidebar-atom-sample",children:[u.jsx(Ca,{src:t.src,alt:t.name,size:t.large?"medium":"small",crop:t.src===n.assets["chick-rick.png"]?"chick-rick":void 0}),u.jsx("span",{children:t.large?n.en?"Grid · 42 px":"网格 · 42 px":n.en?"List · 28 px":"列表 · 28 px"})]},i))})})}function Wx(n){const[e,t]=R.useState(n.pick?"left":"right"),[i,s]=R.useState(!0),r=n.id.endsWith("grid"),[a,o]=R.useState(""),[l,c]=R.useState(()=>Array.from({length:r?12:4},(g,m)=>{const b=(r?["Blink","Glo","AuntieBaaBaa","Blink"]:["Chick Rick","Leona","Chip","Ham"])[m%4],A=["chick-rick","leona","chip",void 0][m%4],M=r?["blink","glo","baa","blink2"][m%4]:A||"ham",T=n.assets[M+".png"];return{id:"m"+(m+1),name:b,avatar:T||n.art+"pal"+m%4+".svg",crop:!r&&T?A:void 0}})),{back:d,more:f,remove:h,add:p,backGlass:x,moreGlass:v}=n.assets;return i?u.jsxs(u.Fragment,{children:[u.jsx(Pu,{title:n.text,grid:r,capacity:8,theme:n.theme,glass:n.glass,side:e,onSideChange:t,onDismiss:()=>s(!1),icons:d?{back:d,more:f,remove:h,add:p,backGlass:x,moreGlass:v}:void 0,members:l,onMember:g=>o(l.find(m=>m.id===g)?.name||""),onAdd:()=>o(n.en?"Selected Add Friend.":"已点按添加好友。"),onRemove:g=>c(m=>m.filter(b=>b.id!==g)),labels:{back:n.en?"Back":"返回",add:n.en?"Add friend":"添加好友",remove:g=>(n.en?"Remove ":"移除")+g,more:g=>n.en?"More Options for "+g:g+" 的更多操作"}}),a&&u.jsx("output",{style:{position:"absolute",bottom:10},children:a})]}):u.jsx(qn,{label:n.text,onPress:()=>s(!0)})}function Xx(n){const[e,t]=R.useState(n.pick?"left":"right"),[i,s]=R.useState(!0),[r,a]=R.useState([!1,!0]),[o,l]=R.useState("");if(!i)return u.jsx(qn,{label:n.text,onPress:()=>s(!0)});const c=n.en?"Section Title":"分组标题",d=n.en?"Label":"选项",{close:f,next:h,closeGlass:p,nextGlass:x}=n.assets;return u.jsxs(u.Fragment,{children:[u.jsx(Nu,{theme:n.theme,glass:n.glass,title:n.text,side:e,onSideChange:t,closeLabel:n.en?"Close":"关闭",onDismiss:()=>s(!1),icons:f?{close:f,next:h,closeGlass:p,nextGlass:x}:void 0,groups:[{title:c,items:r.map((v,g)=>({id:"switch-"+g,label:d,checked:v,ariaLabel:(n.en?"Switch ":"开关 ")+(g+1),onChange:m=>a(r.map((b,A)=>g===A?m:b))}))},{title:c,items:[0,1].map(v=>({id:"nav-"+v,label:d,ariaLabel:(n.en?"Navigation Item ":"导航项 ")+(v+1),onSelect:()=>l((n.en?"Navigation Item ":"导航项 ")+(v+1))}))}]}),o&&u.jsx("output",{style:{position:"absolute",bottom:10},children:o})]})}function qx(n){const[e,t]=R.useState("");return u.jsx("div",{className:"login-controls",children:u.jsxs("div",{className:"zx-process-atom-surface",lang:n.en?"en-US":"zh-CN","data-tone":n.theme,inert:n.flag,style:{opacity:n.flag?.45:1},children:[["Apple","Google"].map((i,s)=>{const r=n.assets[i.toLowerCase()];return u.jsx(Xt,{kind:"provider",theme:n.theme,label:s?n.en?"Sign in with Google":"使用 Google 登录":n.text,icon:r?u.jsx("img",{src:r,draggable:!1,alt:""}):i[0],onClick:()=>t(i+(n.en?" sign-in is a visual preview.":" 登录仅作外观预览。"))},i)}),u.jsx("p",{className:"zx-process-atom-notice",role:"status",children:e})]})})}function Yx(n){const[e,t]=R.useState(n.text),[i,s]=R.useState(""),r=n.en?"en-US":"zh-CN";return u.jsx("div",{className:"login-controls",children:u.jsxs("div",{className:"zx-process-atom-surface",lang:r,"data-tone":n.theme,children:[u.jsx(Ra,{theme:n.theme,value:e,busy:n.flag,sendIcon:n.assets.send,language:r,onChange:t,onSubmit:s}),u.jsx("p",{className:"zx-process-atom-notice",role:"status",children:i&&"✓ "+i})]})})}function Kx(n){const[e,t]=R.useState(n.text.replace(/\D/g,"").slice(0,6)),[i,s]=R.useState(n.flag),r=R.useRef(null),a=n.en?"en-US":"zh-CN";return u.jsx("div",{className:"login-controls",children:u.jsxs("div",{className:"zx-process-atom-surface",lang:a,"data-tone":n.theme,children:[u.jsx(Pl,{value:e,theme:n.theme,language:a,invalid:i,onOpen:o=>{r.current?.focus({preventScroll:!0}),o&&(t(o==="Backspace"?e.slice(0,-1):i||o.length===6?o:(e+o).slice(0,6)),s(!1))}}),u.jsx(Ra,{kind:"code",inputRef:r,language:a,theme:n.theme,sendIcon:n.assets.send,value:e,rejected:i?e:void 0,onChange:o=>{t(o),s(!1)},onSubmit:o=>s(o==="123456")}),u.jsx("p",{className:"zx-process-atom-notice",role:"status",children:i&&(n.en?"Invalid code":"验证码不正确")})]})})}function $x(n){const[e,t]=R.useState(n.flag),[i,s]=R.useState(""),r=n.en?"en-US":"zh-CN";return u.jsx("div",{className:"login-controls",children:u.jsxs("div",{className:"zx-process-atom-surface",lang:r,"data-tone":n.theme,children:[u.jsx(Cl,{brand:n.text,checked:e,onChange:t,mark:n.assets.consent,theme:n.theme,language:r,onDocument:a=>s(n.en?a:{terms:"使用条款",data:"用户数据协议",privacy:"隐私政策"}[a])}),u.jsx("p",{className:"zx-process-atom-notice",role:"status",children:i})]})})}function Zx(n){const e=[n.text,n.en?"My Parties":"我的派对"],[t,i]=R.useState("0");return u.jsxs("div",{className:"control-samples","data-tone":n.theme,children:[u.jsx("div",{className:"demo-party-atom-surface",children:u.jsx(Nl,{items:e.map((s,r)=>({id:String(r),label:s})),value:t,label:n.en?"Party Lobby":"派对大厅",onChange:i,theme:n.theme,children:e[+t]})}),u.jsx("p",{className:"demo-party-atom-feedback",role:"status"})]})}function Jx(n){return u.jsxs("div",{className:"control-samples","data-tone":n.theme,children:[u.jsxs("div",{className:"demo-party-atom-surface demo-party-stat-surface",children:[u.jsx(Pa,{count:n.value+"/30",label:n.text+" "+n.value+"/30",icon:n.assets.participants&&u.jsx("img",{src:n.assets.participants,alt:"",draggable:!1})}),u.jsx(Ds,{label:n.en?"Good signal":"信号良好",weaker:n.flag}),u.jsx(Ds,{label:n.en?"Fair signal":"信号一般",weaker:!0})]}),u.jsx("p",{className:"demo-party-atom-feedback",role:"status"})]})}function Qx(n){const[e,t]=R.useState("");return u.jsxs("div",{className:"control-samples","data-tone":n.theme,children:[u.jsx("div",{className:"demo-party-atom-surface",children:["back","history","create"].map((i,s)=>{const r=[n.en?"Back to party list":"返回派对列表",n.en?"History":"历史派对",n.text][s],a=[n.assets.partyBack,n.assets.partyHistory][s];return u.jsx(Xt,{kind:"party",label:r,disabled:n.flag,theme:n.theme,icon:a?u.jsx("img",{src:a,draggable:!1,alt:""}):["‹","›"][s],action:i,onClick:()=>t(r)},i)})}),u.jsx("p",{className:"demo-party-atom-feedback",role:"status",children:e})]})}function e0(n){const[e,t]=R.useState(n.flag),[i,s]=R.useState(0),r=R.useRef(null);return u.jsxs(u.Fragment,{children:[u.jsx(Xt,{kind:"album-add",compact:e,language:n.en?"en-US":"zh-CN",theme:n.theme,icon:n.assets["album-add.svg"]?u.jsx("img",{src:n.assets["album-add.svg"],alt:"",draggable:!1}):"＋",onExpand:()=>t(!1),onAdd:()=>r.current?.click()}),u.jsx("input",{hidden:!0,type:"file",ref:r,multiple:!0,accept:"image/*",onChange:a=>{s(a.target.files?.length||0),a.target.value=""}}),!!i&&u.jsxs("output",{style:{position:"absolute",bottom:16},children:[n.text," · ",i]})]})}function t0(n){const[e,t]=R.useState(n.flag?0:-1),i=n.pick?[n.art+"bay"+(n.pick-1)+".svg"]:["camp.jpg","roof.jpg","cake.jpg"].map((s,r)=>n.assets[s]||n.art+"bay"+r+".svg");return u.jsx("ul",{className:"demo-photo-thumbnail-atom",style:n.pick?{width:128}:void 0,children:i.map((s,r)=>u.jsx("li",{children:u.jsx(yl,{src:s,selected:e===r,label:n.text+" "+(r+1),theme:n.theme,onClick:()=>t(n.pick&&e===r?-1:r)})},s))})}function n0(n){return u.jsx("div",{className:"demo-photo-scene",children:u.jsx(qa,{title:n.text,place:n.en?"Lakeside Camp":"湖滨营地",date:n.en?"May 16, 2026":"2026年5月16日",theme:n.theme,language:n.en?"en-US":"zh-CN",width:630,height:337,animate:n.flag,flipIcon:n.assets["flip.svg"],src:n.pick?n.art+"bay"+(n.pick-1)+".svg":n.assets["camp.jpg"]||n.art+"bay0.svg"})})}function i0(n){return u.jsx("div",{className:"demo-photo-scene",children:u.jsx(_c,{theme:n.theme,language:n.en?"en-US":"zh-CN",animate:n.flag,marker:n.assets["marker.png"],textures:n.assets["marker.png"]?n.assets:void 0})})}function s0(n){const[e,t]=R.useState(n.flag),[i,s]=R.useState(!0),[r,a]=R.useState(0),[o,l]=R.useState(0);R.useEffect(()=>{if(!i||e||n.pick===1)return;const f=n.pick===2&&r===0,h=performance.now(),p=setInterval(()=>{const x=performance.now()-h,v=f?Math.min(30,x*30/3500):Math.min(100,x/60);l(v),(v===100||x>=8e3)&&(clearInterval(p),t(f))},100);return()=>clearInterval(p)},[i,e,n.pick,r]);const c=()=>{l(0),t(!1),s(!0),a(r+1)},d=n.assets["loader.svg"];return i?u.jsx(Iu,{progress:n.pick===1?n.value:o,failed:e,language:n.en?"en-US":"zh-CN",theme:n.theme,artwork:n.assets["truck.png"]||n.art+"loading.svg",logo:d&&r?d+"?replay="+r:d,stillLogo:d&&d+"#zoooo-loader-still",icons:{reload:n.assets.reload,exit:n.assets["exit.svg"],retry:n.assets["retry.svg"]},tip:n.id.endsWith("no-copy")?void 0:n.text,onExit:()=>s(!1),onReload:c},r):u.jsx("button",{className:"scene-button",onClick:c,children:n.en?"Replay":"重新播放"})}function r0(n){const[e,t]=R.useState(n.text);R.useEffect(()=>t(n.text),[n.text]);const i=n.id==="home-layout-profile",[s,r]=R.useState(!0),[a,o]=R.useState(n.value-1),[l,c]=R.useState(!1),[d,f]=R.useState("idle"),h=R.useRef(null);R.useEffect(()=>{s&&n.id.endsWith("edit")&&h.current?.querySelector(".zx-profile-edit")?.click()},[s,n.id]),R.useEffect(()=>{if(d!=="loading")return;const g=setTimeout(()=>f("ready"),2200);return()=>clearTimeout(g)},[d]);const p=n.art+"pal"+a+".svg",x=n.assets,v=i&&a===0&&!!x["portrait.png"];return s?u.jsxs("div",{ref:h,style:i?{position:"absolute",inset:0,display:"grid",placeItems:"center"}:{position:"relative",width:540,height:350,overflow:"hidden",borderRadius:16},children:[u.jsx(La,{theme:n.theme,name:e,userId:i?"6EEKBNNJW4":"ZOO123456",language:n.en?"en-US":"zh-CN",portrait:v?x["portrait.png"]:p,art:i&&x["card.svg"]?{card:x["card.svg"],stickers:x["stickers.png"],copy:x["copy.svg"],edit:x["edit.svg"],barcode:x["barcode.svg"],camera:x["camera.svg"],loading:x["loading.svg"]}:void 0,avatarState:i?d:"ready",onAvatar:()=>i?f(d==="ready"?"idle":"loading"):o((a+1)%4),onSave:t,onDismiss:()=>{r(!1),c(!1)},onCopy:g=>navigator.clipboard?.writeText(g).then(()=>c(!0),()=>c(!1))}),l&&u.jsx("div",{className:"toast-preview-slot",style:{zIndex:3},children:u.jsx(Xi,{theme:n.theme,palette:"component",notice:{id:"copy",text:n.en?"ID copied.":"已复制 ID"},onClose:()=>c(!1)})})]}):u.jsx("div",{className:i?"demo-home-entry":void 0,children:u.jsx(Na,{src:v?x["avatar.png"]:p,label:n.en?"View Profile":"查看资料",theme:n.theme,onClick:()=>r(!0)})})}function a0(n){const[e,t]=R.useState(!1),i=n.assets;return u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"demo-home-entry",children:u.jsx(Ul,{label:n.text,theme:n.theme,onClick:()=>t(!e),art:i.phoneFrame?{frame:i.phoneFrame,edge:i.phoneEdge,screen:i.phoneScreen,mask:i.phoneMask,clock:i["clock.png"],wallpaper:i["wallpaper.png"]}:void 0})}),e&&u.jsxs("output",{style:{position:"absolute",bottom:12},children:[n.en?"Triggered ":"已触发","「",n.text,"」"]})]})}function o0(n){const[e,t]=R.useState(!n.id.endsWith("entry")),[i,s]=R.useState(""),[r,a]=R.useState(!1);return e?u.jsxs("div",{className:"login-stage",children:[u.jsx(Du,{brand:n.text,theme:n.theme,glass:n.glass,language:n.en?"en-US":"zh-CN",initial:r?{}:n.login,icons:n.assets,keyboardPreview:n.assets["keyboard.png"],providers:["Apple","Google"].map(o=>({id:o,label:n.en?"Sign in with "+o:"使用 "+o+" 登录",icon:n.assets[o.toLowerCase()]?u.jsx("img",{alt:"",draggable:!1,src:n.assets[o.toLowerCase()]}):o[0]})),onProvider:o=>s(o+(n.en?" · Preview":" · 登录预览")),onDocument:o=>s(n.en?o:{terms:"使用条款",data:"用户数据协议",privacy:"隐私政策"}[o]),onRequestCode:()=>s(""),verify:(o,l)=>l==="654321",onVerified:()=>t(!1),onDismiss:()=>t(!1)}),i&&u.jsxs("button",{className:"scene-button",style:{position:"absolute",top:0,right:0,zIndex:10},onClick:()=>s(""),children:[i," ×"]})]}):u.jsx("div",{className:"login-stage",children:u.jsx(Xt,{kind:"process",placement:"opener",theme:n.theme,onClick:()=>{a(!0),t(!0),s("")},children:n.en?"Log In / Sign Up":"登录 / 注册"})})}function l0(n){const[e,t]=R.useState(!1),i=n.value+"/30";return u.jsxs("div",{className:"control-samples","data-tone":n.theme,children:[u.jsx("div",{className:"demo-party-atom-surface demo-party-card-atom",children:u.jsx(Ll,{theme:n.theme,room:n.en?"Toast’s room":"Toast的房间",title:n.text,cover:n.assets["lawn.png"]||n.art+"bay0.svg",badge:u.jsx(Ls,{status:["waiting","playing","private"][n.pick],children:(n.en?["Waiting","Playing","Private"]:["等待中","进行中","私密"])[n.pick]}),capacity:u.jsx(Pa,{count:i,label:(n.en?"Participants: ":"人数 ")+i,icon:n.assets.participants&&u.jsx("img",{src:n.assets.participants,draggable:!1,alt:""})}),signal:u.jsx(Ds,{label:n.en?"Good signal":"信号良好"}),host:{name:"Toast",avatar:n.assets["host.png"]||n.art+"pal0.svg",portraitCrop:!!n.assets["host.png"]},onClick:()=>t(!e)})}),u.jsx("p",{className:"demo-party-atom-feedback",role:"status",children:e&&(n.en?"Room preview":"已点按派对房卡片。")})]})}function c0(n){const e=n.glass?Dn:Ml;return u.jsx("div",{className:"glasscase",children:u.jsx(e,{theme:n.theme,sampling:n.flag,palette:"component",children:u.jsxs("div",{className:"glasscopy",children:[u.jsxs("small",{children:["Zoooo UI　/　",n.glass?"Liquid Glass":"Frosted Glass"]}),u.jsx("strong",{children:n.text})]})})})}const u0=Object.freeze(Object.defineProperty({__proto__:null,Account:r0,Action:Dx,AlbumAdd:e0,Artwork:kx,Avatar:jx,Badges:Lx,Close:Fx,Code:Kx,Confirm:Bx,Consent:$x,Glass:c0,Home:Ux,Indicators:Jx,Input:Yx,Loading:s0,LobbyActions:Qx,Login:o0,Members:Wx,Notice:zx,PartyTabsDemo:Zx,Phone:a0,Pill:Ix,Print:n0,Provider:qx,Room:l0,Select:Hx,Settings:Xx,SideButton:Ox,Tabs:Vx,Thumbnail:t0,Toggle:Gx,Wheel:i0},Symbol.toStringTag,{value:"Module"}));function Ya(){const[n,e]=R.useState(!1),[t,i]=R.useState(0),s=R.useRef(0),r=R.useRef(void 0),a=()=>{window.clearTimeout(s.current),r.current=void 0,i(0)};return R.useEffect(()=>()=>window.clearTimeout(s.current),[]),{left:n,handle:{onPointerDown:l=>{if(!l.isPrimary||l.button!==0||l.target.closest("button"))return;const c=l.currentTarget;c.setPointerCapture(l.pointerId),r.current={x:l.clientX,scale:c.getBoundingClientRect().width/c.offsetWidth,active:!1},s.current=window.setTimeout(()=>{r.current&&(r.current.active=!0)},350)},onPointerMove:l=>{const c=r.current;if(!c||!l.currentTarget.hasPointerCapture(l.pointerId))return;const d=(l.clientX-c.x)/c.scale;c.active?i(d):Math.abs(d)>8&&a()},onPointerUp:l=>{r.current?.active&&Math.abs(l.clientX-r.current.x)>36*r.current.scale&&e(l.clientX<r.current.x),a()},onLostPointerCapture:a,onPointerCancel:a,onDoubleClick:l=>{l.target.closest("button")||e(!n)}},style:{transform:"translateX("+t+"px)",transition:t?"none":"left .28s ease, transform .22s ease"}}}function vc({target:n,label:e,onSeek:t}){const[i,s]=R.useState({ratio:1,progress:0}),r=R.useRef(0);if(R.useLayoutEffect(()=>{const l=n.current,c=()=>{const f=l.scrollHeight-l.clientHeight,h=f>0?Math.max(0,Math.min(1,l.scrollTop/f)):0;s({ratio:l.clientHeight/Math.max(1,l.scrollHeight),progress:h}),l.dataset.start=String(h===0),l.dataset.end=String(!f||h===1)},d=new ResizeObserver(c);return d.observe(l),d.observe(l.firstElementChild),l.addEventListener("scroll",c),c(),()=>{d.disconnect(),l.removeEventListener("scroll",c)}},[n]),i.ratio>=1)return null;const a=Math.max(.18,i.ratio),o=l=>{t?.();const c=l.currentTarget.getBoundingClientRect(),d=n.current;d.scrollTop=((l.clientY-c.top)/c.height-r.current)/(1-a)*(d.scrollHeight-d.clientHeight)};return u.jsx("div",{className:"review-rail",role:"scrollbar","aria-label":e,"aria-orientation":"vertical","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(i.progress*100),tabIndex:0,onPointerDown:l=>{l.currentTarget.setPointerCapture(l.pointerId);const c=l.currentTarget.getBoundingClientRect();r.current=l.target===l.currentTarget?a/2:(l.clientY-c.top)/c.height-i.progress*(1-a),o(l)},onPointerMove:l=>{l.currentTarget.hasPointerCapture(l.pointerId)&&o(l)},onKeyDown:l=>{const c=n.current,d={Home:0,End:c.scrollHeight,ArrowDown:c.scrollTop+32,ArrowUp:c.scrollTop-32,PageUp:c.scrollTop-c.clientHeight,PageDown:c.scrollTop+c.clientHeight};l.key in d&&(t?.(),l.preventDefault(),c.scrollTop=d[l.key])},children:u.jsx("i",{style:{height:a*100+"%",top:i.progress*(1-a)*100+"%"}})})}function Sc(n){const{id:e,en:t,theme:i,assets:s}=n,[r,a]=R.useState(e.startsWith("party-history")),[o,l]=R.useState(e==="party-my-parties"||e==="party-lobby-countdown"?"1":"0"),[c,d]=R.useState(e.endsWith("-created")?"1":e.endsWith("-invites")?"2":"0"),[f,h]=R.useState(!1),[p,x]=R.useState(""),v=e==="party-lobby-countdown"?n.value:300,[g,m]=R.useState(v),[b,A]=R.useState(0),[M,T]=R.useState("idle"),C=M==="loading"||M==="simulating",y=R.useRef(n.refreshAttempt),_=Ya(),E=R.useRef(null),z=R.useRef({}),N=r?"history"+c:o,k=R.useRef(null),F=R.useRef(!1),L=!r&&o==="1",O=n.flag&&(e==="party-lobby-countdown"||e==="party-my-parties"),U=36;R.useLayoutEffect(()=>{const H=E.current;H&&(H.scrollTop=z.current[N]||0,T("idle"),A(0))},[N,f]),R.useEffect(()=>{if(m(v),!O||f||!v)return;const H=Date.now()+v*1e3,re=setInterval(()=>{const Ae=Math.max(0,Math.ceil((H-Date.now())/1e3));m(Ae),Ae||clearInterval(re)},1e3);return()=>clearInterval(re)},[v,O,f,n.restartTimer]),R.useEffect(()=>{if(!n.refreshAttempt||y.current===n.refreshAttempt||(y.current=n.refreshAttempt,C))return;if(N!=="0"||f||E.current?.scrollTop){x(t?"Return to the top of the lobby first":"请回到大厅顶部后再试");return}const{distance:H,fail:re}=n.refreshAttempt;if(H<U){x(t?H+" px · Not triggered":H+" px · 未触发刷新");return}x(""),T(re?"simulating":"loading")},[n.refreshAttempt,N,C,f,t]),R.useEffect(()=>{if(M==="idle"||M==="failure")return;const H=setTimeout(()=>T(M==="simulating"?"failure":M==="loading"?"success":"idle"),M==="success"?950:700);return()=>clearTimeout(H)},[M]);const D=r?t?["All","Created","Invites","Recent"]:["全部","我创建的","收到邀请","最近加入"]:t?["Lobby","My Parties"]:["大厅","我的派对"],J=L?[0,3]:r?[[0,1,2,3],[0,1],[3],[2]][+c]:[0,1,2,3],X=()=>{E.current&&(E.current.scrollTop=0),T("loading")},Z=()=>{k.current=null,C||A(0)},ne=H=>{const re=H==="back"?t?"Back to party list":"返回派对列表":H==="history"?t?"History":"历史派对":t?"Create":"创建",Ae=H==="back"?s.partyBack:s.partyHistory;return u.jsx(Xt,{kind:"party",action:H,theme:i,label:re,icon:Ae?u.jsx("img",{alt:"",src:Ae}):H==="back"?"‹":"›",onClick:()=>{H==="create"?x(t?"Create a party":"已点选「创建」。"):a(H==="history")}})};return f?u.jsx("button",{className:"review-reopen",onClick:()=>h(!1),children:t?"Reopen":"重新打开"}):u.jsxs("div",{className:"party-review","data-tone":i,"data-left":_.left,children:[u.jsx("button",{"aria-label":t?"Close":"关闭",className:"review-close",onClick:()=>n.onClose?n.onClose():h(!0),children:s.close?u.jsx("img",{alt:"",src:s.close}):"×"}),u.jsxs("div",{className:"party-window",style:_.style,children:[u.jsx("div",{className:"review-grip",..._.handle,children:r&&ne("back")}),u.jsx("div",{className:"party-filters","data-history":r,children:u.jsx(Nl,{items:D.map((H,re)=>({id:String(re),label:H})),value:r?c:o,label:r?t?"History":"历史派对":t?"Party Lobby":"派对大厅",theme:i,onChange:H=>{(r?d:l)(H)},children:u.jsx("div",{className:"review-scroller",ref:E,onScroll:H=>{z.current[N]=H.currentTarget.scrollTop},onPointerDown:H=>{if(!H.isPrimary||H.button!==0)return;F.current=!1;const re=H.currentTarget;k.current={x:H.clientX,y:H.clientY,top:re.scrollTop,scale:re.getBoundingClientRect().width/re.offsetWidth,distance:0}},onPointerMove:H=>{const re=k.current;if(!re||!H.isPrimary)return;const Ae=(H.clientY-re.y)/re.scale;!F.current&&(Math.abs(Ae)<5||Math.abs(H.clientY-re.y)<Math.abs(H.clientX-re.x))||(H.currentTarget.setPointerCapture(H.pointerId),F.current=!0,H.currentTarget.scrollTop=re.top-Ae,re.distance=!r&&!L&&re.top===0?Math.max(0,Ae):0,C||A(re.distance))},onClickCapture:H=>{F.current&&H.detail&&(H.stopPropagation(),F.current=!1)},onPointerUp:()=>{const H=k.current;Z(),H&&H.distance>=U&&!C&&X()},onPointerCancel:Z,onLostPointerCapture:Z,onPointerLeave:H=>{H.currentTarget.hasPointerCapture(H.pointerId)||Z()},children:u.jsxs("div",{className:"party-list",children:[(b>0||M!=="idle")&&u.jsx("div",{className:"party-feedback",role:"status",style:b?{minHeight:Math.min(54,24+b*.5)}:void 0,"data-state":b?b>=U?"ready":"pull":M,children:b?b>=U?t?"↑ Release to refresh":"↑ 松开刷新":t?"↓ Pull to refresh":"↓ 下拉刷新":C?u.jsxs(u.Fragment,{children:[u.jsx("span",{"aria-hidden":"true",children:"↻"}),t?"Refreshing…":"正在刷新…"]}):M==="failure"?u.jsxs(u.Fragment,{children:[t?"Refresh failed. List unchanged.":"刷新失败，已保留原列表",u.jsx("button",{className:"retry-list",onClick:X,children:t?"Retry":"重试"})]}):t?"✓ Up to date":"✓ 已更新"}),J.map(H=>{const re=r?c==="3"?"recent":H<2?"created":"invites":H?"playing":"waiting",Ae=t?{waiting:"Waiting",playing:"Playing",created:"Created",invites:"Invites",recent:"Recent"}:{waiting:"等待中",playing:"进行中",created:"我创建的",invites:"收到邀请",recent:"最近加入"},ue=(t?["Lawn Party","Picnic!","Beach Bonfire","Game Night"]:["草坪派对","一起野餐！","海滩篝火","游戏之夜"])[H],j=L?H?"10/10":"3/10":[3,28,26,28][H]+"/30",ee="Gegugugugugugugu",se=L&&H===3||r&&H===0||H===1,ye=se?L?ee:"Gegugu":H===3?"Leona":"Toast",me=se?"gegugu.jpg":"host.png";return u.jsx(Ll,{theme:i,title:ue,room:(se?ee:["Toast",ee,"Chick Rick","Leona"][H])+(t?"’s room":"的房间"),badge:u.jsx(Ls,{status:re,children:Ae[re]}),cover:s[L&&H===3?"private-room.png":["lawn","picnic","beach","game"][H]+".png"]||n.art+"bay"+H+".svg",capacity:!r&&u.jsx(Pa,{count:j,label:(t?"Participants ":"人数 ")+j,icon:s.participants&&u.jsx("img",{src:s.participants,alt:""})}),signal:!r&&u.jsx(Ds,{weaker:H===2,label:H===2?t?"Weak signal":"信号一般":t?"Good signal":"信号良好"}),privacy:L&&H===3&&u.jsx(Ls,{status:"private",children:t?"Private":"私密"}),countdown:O&&L&&H===3?{time:Math.floor(g/60)+":"+String(g%60).padStart(2,"0"),caption:t?"Empty room · Closing in":"房间无人 · 距关闭"}:void 0,host:{name:ye,avatar:s[me]||n.art+"pal"+H+".svg",portraitCrop:me==="host.png"&&!!s[me]},onClick:()=>x(t?"Selected "+ue:"已点选「"+(se?ee:["Toast",ee,"Chick Rick","Leona"][H])+"的房间」。")},H)})]})})})}),u.jsx(vc,{target:E,label:t?"Parties":"派对列表"}),!r&&u.jsxs(u.Fragment,{children:[ne("history"),ne("create")]})]}),p&&u.jsx("div",{className:"toast-preview-slot",children:u.jsx(Xi,{theme:i,palette:"component",notice:{id:p,text:p},onClose:()=>x("")})})]})}function d0({p:n,say:e,editing:t}){const i=R.useRef(null),s=R.useRef(null),r=R.useRef(n);r.current=n;const[a,o]=R.useState(!1),[l,c]=R.useState(!1),[d,f]=R.useState(!1),[h,p]=R.useState(2),x=n.assets.sceneBase&&n.assets.sceneBase+"assets/",v=n.assets.roomPoster,g=n.en?["Slacking off","Deadline","Music","Sleepy"]:["偷偷摸鱼","赶DDL","自带BGM","困到掉线"];return R.useEffect(()=>{if(!x)return;let m=!0;const b=document.createElement("link");return b.rel="stylesheet",b.href=x+(v?"room-status.css":"home-scene-n6Cbli1i.css"),document.head.append(b),(async()=>{const T=await import(x+(v?"room-status.js":"home-scene-4qX-NS8s.js"));if(!m)return;const C=T.mountHomeScene(i.current,{poster:v,onState:y=>{m&&(y.error&&o(!0),y.ready&&c(!0))},onEditing:y=>{m&&t(y)},onNotice:y=>{m&&e(y)}});s.current=C,C.setLocale(r.current.en?"en":"zh"),C.setControlsVisible(!r.current.flag),C.setTeddyAction("自带BGM")})().catch(()=>{m&&o(!0)}),()=>{m=!1,s.current?.dispose(),s.current=null,b.remove()}},[x,v]),R.useEffect(()=>{s.current?.setLocale(n.en?"en":"zh"),s.current?.setControlsVisible(!n.flag)},[n.en,n.flag]),u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"home-scene-host",ref:i}),v&&!l&&u.jsx("img",{className:"room-poster",src:v,alt:"",draggable:!1}),!v&&x&&!l&&!a&&u.jsx("div",{className:"room-loading",children:u.jsx("img",{src:n.assets["truck.png"],alt:n.en?"Loading room":"正在加载客厅"})}),!v&&(!x||a)&&u.jsxs("div",{className:"room-alt",style:{backgroundImage:"url("+n.art+"bay3.svg)"},children:[!n.flag&&u.jsxs(u.Fragment,{children:[u.jsxs("button",{"aria-expanded":d,onClick:()=>f(!d),children:["Teddy · ",g[h]]}),d&&u.jsx("div",{children:g.map((m,b)=>u.jsx("button",{onPointerDown:()=>e(m),onClick:()=>{p(b),f(!1),e(m)},children:m},m))})]}),a&&u.jsx("small",{children:n.en?"3D unavailable":"三维场景不可用，当前显示简化预览"})]})]})}function h0(n){const{id:e,en:t,assets:i}=n,s=e==="home-layout"||e==="status-picker-motion",r=s&&n.pick===0,a=e==="feature-menu",o=e==="feature-menu-trigger",l=e==="feature-shortcut-tile",[c,d]=R.useState(!1),[f,h]=R.useState(!1),[p,x]=R.useState("Robert."),[v,g]=R.useState(!1),[m,b]=R.useState(!1),[A,M]=R.useState(""),[T,C]=R.useState(""),[y,_]=R.useState([["wardrobe","music","album","settings"],["journal","items"]]),[E,z]=R.useState(""),[N,k]=R.useState(""),F=Ya(),L=R.useRef(null),O=R.useRef(0),U=R.useRef(!1),D=t?{wardrobe:"Wardrobe",music:"Music",album:"Album",settings:"Settings",more:"More",journal:"Journal",items:"Items",status:"Change status",camera:"Camera",members:"Manage members",party:"Party",apartment:"Apartment"}:{wardrobe:"衣橱",music:"音乐",album:"相册",settings:"设置",more:"更多功能",journal:"日志",items:"物品",status:"修改动作状态",camera:"拍照",members:"管理首页成员",party:"派对",apartment:"公寓"},J={wardrobe:i.shortcutsWardrobe,music:i.shortcutsSound,album:i.shortcutsAlbum,settings:i.shortcutsSettings,more:i.shortcutsMore,apartment:i.homeApartment,party:i.homeParty,camera:i.homeCamera,members:i.homeMember,status:i.homeMember},X={wardrobe:"♧",music:"♫",album:"▧",settings:"⚙",more:"⠿",journal:"☷",items:"◈",status:"☺",camera:"◉",members:"☺",party:"✦",apartment:"⌂"},Z=K=>{if(K==="more")return u.jsxs("span",{"aria-hidden":"true",className:"shortcut-dots",children:[u.jsx("i",{}),u.jsx("i",{}),u.jsx("i",{}),u.jsx("i",{})]});if((K==="apartment"||K==="party")&&J[K])return u.jsx("span",{"aria-hidden":"true",className:"primary-art "+K,children:u.jsx("img",{src:J[K],alt:"",draggable:!1})});const Se=["journal","items"].includes(K)||(c||l)&&["music","settings"].includes(K),we=i.sceneBase&&(a||l||s)&&["journal","items","wardrobe","music","settings","album","status"].includes(K)?i.sceneBase+"assets/"+(Se?"legacy-feature/":"home-sofa/hud/")+(K==="status"?"members":K)+".svg":J[K];return we?u.jsx("img",{src:we,alt:"",draggable:!1}):X[K]},ne=R.useRef(null),H=R.useRef(null),re=()=>{window.clearTimeout(O.current),ne.current=null,z(""),k("")};R.useEffect(()=>()=>window.clearTimeout(O.current),[]),R.useEffect(()=>{if(!A)return;const K=setTimeout(()=>M(""),2100);return()=>clearTimeout(K)},[A]),R.useEffect(()=>{if(!a)return;const K=Se=>{Se.key==="Escape"&&(ne.current?(U.current=!0,re()):d(!1))};return window.addEventListener("keydown",K),()=>window.removeEventListener("keydown",K)},[a]);const Ae=K=>{if(K==="party"){h(!0);return}if(K==="more"&&(o||a)){d(!c);return}a&&d(!1),K==="music"&&C(T===K?"":K),M((t?"Triggered ":"已触发")+"「"+D[K]+"」")};function ue(K,Se,we,Be=!1){K!==we&&(_(Ge=>{const ce=Ge.map(I=>I.filter(ge=>ge!==K)),ke=we?ce[Se].indexOf(we):-1;return ce[Se].splice(ke<0?ce[Se].length:ke+Number(Be),0,K),ce}),requestAnimationFrame(()=>L.current?.querySelector(c?'[data-item="'+K+'"]':".home-shortcuts [aria-expanded]")?.focus({preventScroll:!0})))}const j=(K,Se)=>{const we=Se===-1,Be=(ce,ke)=>{const I=L.current,ge=document.elementFromPoint(ce,ke);if(!I.contains(ge))return null;const Oe=ge?.closest("[data-item],[data-list]");if(we)return Oe?.dataset.item==="more"?{group:1,id:"more"}:null;const Ke=Oe?.closest("[data-list]");if(!Ke)return!ge?.closest(".feature-box")&&Se===1?{group:0,id:"pinned"}:null;const Ee=Ke.dataset.list==="pinned"?0:1;if(Ee!==Se)return{group:Ee,id:Ke.dataset.list};const P=Oe?.dataset.item;if(!Oe||!P||P===K)return null;const S=Oe.getBoundingClientRect();return{group:Ee,id:P,before:P,after:ce>S.left+S.width/2}},Ge=(ce,ke)=>{const I=L.current,ge=I.getBoundingClientRect();H.current&&(H.current.style.translate=(ce-ge.x)*I.offsetWidth/ge.width+"px "+(ke-ge.y)*I.offsetHeight/ge.height+"px"),k(Be(ce,ke)?.id||"")};return{"aria-keyshortcuts":"Shift+Enter Shift+Space",onKeyDown(ce){(ce.key==="Enter"||ce.key===" ")&&ce.shiftKey&&(ce.preventDefault(),ce.repeat||ue(K,Se===1?0:1))},onPointerDown(ce){if(ce.button!==0||!ce.isPrimary||ne.current)return;U.current=!1;const ke=ce.currentTarget,I={x:ce.clientX,y:ce.clientY,id:ce.pointerId,slop:8*ke.getBoundingClientRect().width/ke.offsetWidth,held:!1};ne.current=I,ke.setPointerCapture(ce.pointerId),O.current=window.setTimeout(()=>{I.held=!0,U.current=!0,z(K),Ge(I.x,I.y)},350)},onPointerMove(ce){const ke=ne.current;!ke||ke.id!==ce.pointerId||(ke.held?Ge(ce.clientX,ce.clientY):Math.hypot(ke.x-ce.clientX,ke.y-ce.clientY)>ke.slop&&(U.current=!0,re()))},onPointerUp(ce){if(ne.current?.held){const ke=Be(ce.clientX,ce.clientY);ke&&ue(K,ke.group,ke.before,ke.after)}re()},onPointerCancel:re,onLostPointerCapture:re,onContextMenu:ce=>ce.preventDefault(),onClick(ce){(!U.current||!ce.detail)&&Ae(K),U.current=!1}}},ee=(K,Se)=>u.jsxs("button",{"data-item":K==="status"?void 0:K,"aria-label":D[K],"aria-pressed":K==="music"?T===K:void 0,"data-drag":E===K,"data-target":N===K,onClick:()=>Ae(K),...a&&K!=="status"?j(K,Se):{},children:[Z(K),u.jsx("span",{children:D[K]})]},K),se=K=>u.jsxs("button",{"aria-label":D[K],onClick:()=>Ae(K),"aria-expanded":K==="more"?c:void 0,"data-item":a?K:void 0,"aria-pressed":a&&K==="music"?T===K:void 0,"data-drag":E===K,"data-target":N===K,...a&&K!=="more"?j(K,-1):{},children:[Z(K),K==="party"&&(n.id==="status-picker-motion"?D.party:n.text)]},K);R.useEffect(()=>{if(!f)return;const K=Se=>{Se.key==="Escape"&&h(!1)};return window.addEventListener("keydown",K),()=>window.removeEventListener("keydown",K)},[f]);const ye=n.flag||m||f,me=u.jsx("output",{role:"status",children:o?c?t?"Menu expanded":"菜单已展开":t?"Menu collapsed":"菜单已收起":A});if(e==="nearby-interactions"){const K=t?["View","Sit","Enter","Fireworks","Snack","Lie down"]:["查看","坐下","进入","放烟花","吃零食","躺下"];return u.jsxs("div",{className:"home-review nearby-review",children:[u.jsx("div",{children:!n.flag&&(n.pick?[n.pick-1]:[0,1,2,3,4]).map(Se=>u.jsxs("button",{style:{animationDelay:Se*24+"ms"},onClick:()=>M((t?"Triggered ":"已触发")+"「"+K[Se]+"」"),children:[i["nearby"+Se]&&u.jsx("img",{src:i["nearby"+Se],alt:"",draggable:!1}),K[Se]]},Se))}),me]})}return u.jsxs("div",{ref:L,className:"home-review","data-full":s||a,"data-room":r,"data-feature":e.startsWith("feature-"),"data-tone":n.theme,"data-left":F.left,children:[r&&u.jsx(d0,{p:n,say:M,editing:b}),l&&u.jsx("div",{className:"feature-grid single",children:ee("music",0)}),o&&u.jsx("div",{className:"home-shortcuts",children:se("more")}),!ye&&u.jsxs(u.Fragment,{children:[s&&u.jsx("div",{className:"home-profile",children:u.jsx(Na,{theme:n.theme,src:i["avatar.png"]||n.art+"pal0.svg",label:t?"Profile":"查看资料",onClick:()=>g(!0)})}),(s||a||e.endsWith("shortcuts"))&&!c&&u.jsx("div",{className:"home-shortcuts",children:[...y[0],"more"].map(se)}),(s||e.endsWith("primary"))&&u.jsxs("div",{className:"home-main",children:[se("apartment"),se("party")]}),(s||e.endsWith("utilities"))&&u.jsxs("div",{className:"home-utilities",children:[se("camera"),se("members")]}),s&&u.jsx("div",{className:"home-phone",children:u.jsx(Ul,{label:t?"Phone":"手机",theme:n.theme,art:i.phoneFrame?{frame:i.phoneFrame,edge:i.phoneEdge,screen:i.phoneScreen,mask:i.phoneMask,clock:i["clock.png"],wallpaper:i["wallpaper.png"]}:void 0,onClick:()=>M(t?"Phone":"手机")})}),c&&!o&&u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"feature-scrim","aria-hidden":"true",onClick:()=>d(!1)}),u.jsxs("aside",{role:"dialog","aria-modal":"true","aria-label":t?"Feature menu":"功能菜单",className:"feature-box",style:F.style,onKeyDown:K=>{if(K.key!=="Tab")return;const Se=K.currentTarget.querySelectorAll("button"),we=Se[0],Be=Se[Se.length-1];K.target===(K.shiftKey?we:Be)&&(K.preventDefault(),(K.shiftKey?Be:we).focus())},children:[u.jsxs("div",{className:"review-grip",...F.handle,children:[t?"Feature menu":"功能菜单",u.jsx("button",{autoFocus:!0,"aria-label":t?"Close":"关闭",onClick:()=>d(!1),children:"×"})]}),y.map((K,Se)=>u.jsxs("section",{"data-target":N===(Se?"system":"pinned"),"data-list":Se?"system":"pinned",children:[u.jsx("h4",{children:(t?["Pinned","System menu"]:["已置顶","系统菜单"])[Se]}),u.jsxs("div",{className:"feature-grid",children:[K.map(we=>ee(we,Se)),Se===1&&ee("status",Se)]})]},Se))]})]}),a&&u.jsx("span",{className:"feature-ghost",ref:H,"aria-hidden":"true",children:E&&Z(E)})]}),f&&u.jsx(Sc,{...n,flag:!1,id:"party-lobby",onClose:()=>h(!1)}),v&&u.jsx(La,{theme:n.theme,name:p,userId:"6EEKBNNJW4",language:t?"en-US":"zh-CN",portrait:i["portrait.png"]||n.art+"pal0.svg",art:i["card.svg"]?{card:i["card.svg"],stickers:i["stickers.png"],copy:i["copy.svg"],edit:i["edit.svg"],barcode:i["barcode.svg"],camera:i["camera.svg"],loading:i["loading.svg"]}:void 0,onSave:x,onDismiss:()=>g(!1),onAvatar:()=>M(t?"Create avatar":"制作形象"),onCopy:K=>{navigator.clipboard?.writeText(K).catch(()=>M(K))}}),me]})}function f0(n){const{id:e,assets:t,en:i,theme:s}=n,r=e.includes("visitor"),a=e==="user-card-avatar-action"?"actions":e==="user-card-name"?"name":e==="user-card-id"?"identity":e==="user-card-portrait"?"portrait":"",[o,l]=R.useState(n.text),[c,d]=R.useState(!0),[f,h]=R.useState(e.endsWith("-more")),[p,x]=R.useState(""),[v,g]=R.useState("idle"),[m,b]=R.useState(""),[A,M]=R.useState(-1),[T,C]=R.useState(!1),[y,_]=R.useState("idle"),[E,z]=R.useState(null),N=R.useRef(null);R.useEffect(()=>l(n.text),[n.text]),R.useLayoutEffect(()=>{const X=N.current?.querySelector(".zx-profile")??null;z(X),X&&(e==="user-card-edit"&&X.querySelector(".zx-profile-edit")?.click(),a&&(X.removeAttribute("aria-modal"),X.setAttribute("role","group")))},[c,e]),R.useLayoutEffect(()=>{r&&E?.setAttribute("aria-label",i?"Visitor card":"访客名片")},[r,E,i]),R.useEffect(()=>{if(v!=="loading")return;const X=setTimeout(()=>g("ready"),2200);return()=>clearTimeout(X)},[v]),R.useEffect(()=>{if(y!=="pending")return;const X=setTimeout(()=>{_("sent"),x(i?"Friend request sent":"好友申请已发送")},220);return()=>clearTimeout(X)},[y,i]);const k=()=>_("pending"),F=()=>{a||(d(!1),h(!1))},L=(X,Z)=>t[X]?u.jsx("img",{alt:"",draggable:!1,src:t[X]}):Z,O=u.jsx("button",{className:"zx-profile-avatar-action guest-add",disabled:y!=="idle","aria-busy":y==="pending","aria-label":y==="sent"?i?"Friend request sent":"好友申请已发送":y==="pending"?i?"Sending":"申请中":i?"Add friend":"添加好友",onClick:k,children:y==="idle"?L("friend","＋"):y==="sent"?"✓":L("loading.svg","…")}),U=()=>{if(T&&m==="report"){C(!1);return}M(-1),C(!1),b("")};if(!c)return u.jsx(Na,{src:t["avatar.png"]||n.art+"pal0.svg",label:i?"View profile":"查看资料",theme:s,onClick:()=>d(!0)});const D=m==="report",J=i?["Inappropriate behavior","False information","I don’t like it"]:["不当行为","虚假信息","我不喜欢"];return u.jsxs("div",{className:"pass-review",ref:N,"data-piece":a||void 0,"data-guest":r,"data-overlay":!!m,onKeyDownCapture:X=>{X.key==="Escape"&&f&&!m&&!X.target.closest("[contenteditable]")&&(X.stopPropagation(),h(!1))},children:[u.jsx(La,{theme:s,name:o,userId:a==="identity"?n.text:e==="user-card-visitor"?"6EEKBNN":"6EEKBNNJW4",language:i?"en-US":"zh-CN",portrait:t["portrait.png"]||n.art+"pal0.svg",art:t["card.svg"]?{card:t["card.svg"],stickers:t["stickers.png"],copy:t["copy.svg"],edit:t["edit.svg"],barcode:t["barcode.svg"],camera:t["camera.svg"],loading:t["loading.svg"]}:void 0,avatarState:v,onAvatar:()=>g(v==="ready"?"idle":"loading"),onSave:l,onDismiss:F,onCopy:async X=>{try{await navigator.clipboard.writeText(X),x(i?"ID copied":"已复制 ID")}catch{x((i?"Copy ID manually ":"请手动复制 ")+X)}}}),E&&(r||a==="actions")&&vl.createPortal(u.jsxs(u.Fragment,{children:[O,r&&u.jsxs("div",{className:"visitor-menu",children:[f&&u.jsxs("div",{children:[u.jsx("button",{"aria-label":i?"Report":"举报",onClick:()=>{x(""),b("report")},children:L("report","!")}),u.jsx("button",{"aria-label":i?"Block":"屏蔽",onClick:()=>{x(""),b("block")},children:L("block","⊘")})]}),u.jsx("button",{"aria-label":f?i?"Hide visitor actions":"收起访客操作":i?"Visitor actions":"访客操作","aria-expanded":f,onClick:()=>h(!f),children:f?L("dismiss","×"):L("profile-more.svg","•••")})]})]}),E),D&&!T&&u.jsx("div",{className:"report-cover",onClick:X=>{X.currentTarget===X.target&&U()},onKeyDown:X=>{X.key==="Escape"&&(X.stopPropagation(),U())},children:u.jsxs("section",{className:"report-reasons",role:"dialog","aria-modal":"true","data-tone":s,"aria-label":i?"Report reason":"举报原因",children:[u.jsxs("header",{children:[i?"Why are you reporting?":"举报原因？",u.jsx("button",{autoFocus:!0,onClick:U,"aria-label":i?"Close":"关闭",children:"×"})]}),J.map((X,Z)=>u.jsx("button",{"aria-pressed":A===Z,onClick:()=>M(Z),children:X},X)),A>=0&&u.jsx("button",{className:"report-next",onClick:()=>C(!0),children:i?"Submit":"提交"})]})}),m&&(!D||T)&&u.jsx(wa,{inline:!0,open:!0,language:i?"en-US":"zh-CN",preset:{schemaVersion:"1.0.0",component:"confirmation",theme:s,material:"solid",title:D?i?"Submit report?":"确认提交举报？":i?"Block this player?":"屏蔽此人？",initialFocus:"cancel",actions:[{id:"cancel",role:"secondary",label:i?"Cancel":"取消"},{id:"ok",role:"primary",label:i?"Confirm":"确认"}]},artwork:u.jsx("img",{alt:"",src:t["warning.png"]||n.art+"notice.svg"}),closeLabel:i?"Close":"关闭",onBackdrop:U,onEvent:X=>{X.type!=="afterClose"&&(X.type==="action"&&X.id==="ok"?(x(D?i?"Report submitted":"已提交举报":i?"Blocked":"已屏蔽"),h(!1),M(-1),b(""),C(!1)):U())}}),p&&u.jsx("div",{className:"toast-preview-slot",style:{zIndex:30},children:u.jsx(Xi,{palette:"component",theme:s,notice:{id:p,text:p},onClose:()=>x("")})})]})}const p0=[["camp","Camp Selfie","Lakeside Camp","2026-05-16",630],["roof","Rooftop Breeze","Old Town Rooftop","2026-05-24",686],["cake","Strawberry Cake","Corner Café","2026-06-07",480],["river","Riverside Walk","Riverside Path","2026-06-21",705],["wheel","Night at the Fair","Starlight Amusement Park","2026-07-11",562],["cat","Rainy Day Cat","The Windowsill at Home","2026-07-19",475],["forest","Forest Stream","Firefly Forest","2026-08-08",2048],["moon","Moonlit Garden","Wisteria Garden","2026-08-23",2048],["hills","Moonlit Hills","Moonlit Hills","2026-09-05",2048]];function m0(n){const{assets:e,en:t,theme:i}=n,s=n.id==="vertical-scrollbar",r=e.sceneBase&&e.sceneBase+"assets/photo-wall/assets/",[a,o]=R.useState(()=>p0.map(([L,O,U,D,J],X)=>({src:e[L+".jpg"]||(r?r+L+".jpg":n.art+"bay"+X%4+".svg"),title:O,place:U,date:D,width:J,height:X<6?337:1148}))),[l,c]=R.useState(s?-1:0),[d,f]=R.useState(!1),[h,p]=R.useState(!1),[x,v]=R.useState(!0),[g,m]=R.useState(""),b=Ya(),A=R.useRef(null),M=R.useRef(null),T=R.useRef(new Set);R.useEffect(()=>{const L=T.current;return()=>{L.forEach(O=>URL.revokeObjectURL(O)),L.clear()}},[]);const C=R.useRef(null),y=R.useRef(0);R.useEffect(()=>{const L=M.current;!L||!s||!n.scrollDemo||(c(-1),L.scrollTo({top:L.scrollTop?0:L.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))},[n.scrollDemo,s]),R.useLayoutEffect(()=>{x&&M.current&&(M.current.scrollTop=y.current)},[x]);const _=a[l],E=async L=>{const O=[];for(const U of L){const D=new Image,J=URL.createObjectURL(U);T.current.add(J),D.src=J;try{await D.decode()}catch{URL.revokeObjectURL(J),T.current.delete(J),m(t?"Cannot read image":"无法读取图片");continue}if(!T.current.has(J))return;O.push({src:J,title:U.name,place:U.name,date:new Date(U.lastModified).toISOString().slice(0,10),width:D.naturalWidth,height:D.naturalHeight})}O.length&&(o(U=>[...O,...U]),c(U=>U<0?U:U+O.length),f(!1),M.current?.scrollTo(0,0))},z=()=>{if(n.flag){m(t?"Could not save photo":"保存照片失败");return}const L=document.createElement("a");L.href=_.src,L.download=_.title,L.click(),m(t?"Photo saved":"照片已保存")},N=()=>{T.current.delete(_.src)&&URL.revokeObjectURL(_.src),o(a.filter(L=>L!==_)),c(Math.min(l,a.length-2))},k=(L,O)=>r?u.jsx("img",{src:r+"album/"+L+".svg",alt:"",draggable:!1}):O,F=t?"en-US":"zh-CN";return x?u.jsxs("div",{className:"album-review","data-left":b.left,"data-tone":i,children:[!s&&u.jsx("button",{className:"review-close","aria-label":t?"Close album":"关闭相册",onClick:()=>{y.current=n.id==="album-add-scroll"?M.current?.scrollTop??0:0,v(!1)},children:e.close?u.jsx("img",{src:e.close,alt:""}):"×"}),u.jsxs("div",{className:"album-window",style:b.style,"data-material":n.glass?"liquid":"solid",children:[n.glass&&u.jsx(Dn,{theme:i,radius:28}),u.jsx("div",{className:"review-grip",...b.handle,children:n.text}),u.jsx("div",{className:"review-scroller",ref:M,onWheel:L=>{!L.ctrlKey&&Math.abs(L.deltaY)>Math.abs(L.deltaX)&&f(!0)},onTouchStart:L=>{const O=L.touches[0];C.current=L.touches.length===1?{x:O.clientX,y:O.clientY}:null},onTouchMove:L=>{const O=C.current;if(!O||L.touches.length!==1)return;const U=Math.abs(L.touches[0].clientY-O.y);U>=12&&U>Math.abs(L.touches[0].clientX-O.x)&&(f(!0),C.current=null)},onTouchEnd:()=>{C.current=null},onTouchCancel:()=>{C.current=null},children:u.jsxs("div",{className:"album-grid",children:[!a.length&&u.jsx("p",{role:"status",children:t?"No photos":"暂无照片"}),a.map(({src:L},O)=>u.jsx("div",{children:u.jsx(yl,{theme:i,src:L,selected:l===O,label:(t?"Photo ":"照片 ")+(O+1),onClick:()=>c(O)})},L+"-"+O))]})}),u.jsx(vc,{target:M,label:n.text,onSeek:()=>f(!0)}),!s&&u.jsxs("div",{className:"album-tool",children:[u.jsx(Xt,{kind:"album-add",theme:i,language:F,compact:d,onExpand:()=>f(!1),onAdd:()=>A.current?.click(),icon:e["album-add.svg"]?u.jsx("img",{src:e["album-add.svg"],alt:""}):"＋"}),u.jsx("input",{hidden:!0,ref:A,type:"file",accept:"image/*",multiple:!0,onChange:L=>{E(Array.from(L.target.files??[])),L.target.value=""}})]})]}),_&&u.jsxs("div",{className:"album-view",style:{"--photo-width":Math.min(406,244*_.width/_.height)+"px"},children:[s&&u.jsx("button",{className:"review-close","aria-label":t?"Close photo":"关闭照片",onClick:()=>c(-1),children:e.close?u.jsx("img",{src:e.close,alt:""}):"×"}),u.jsx(qa,{..._,date:new Date(_.date+"T12:00:00").toLocaleDateString(F,{year:"numeric",month:"long",day:"numeric"}),theme:i,language:F,flipIcon:e["flip.svg"],animate:!0}),u.jsx("button",{className:"album-trash","aria-label":t?"Delete photo":"删除照片",onClick:()=>p(!0),children:k("delete-photo","×")}),u.jsx("button",{className:"album-save","aria-label":t?"Save photo":"保存照片",onClick:z,children:k("save-photo","↓")})]}),h&&u.jsx(wa,{inline:!0,open:!0,language:F,artwork:u.jsx("img",{alt:"",src:e["warning.png"]||n.art+"notice.svg"}),preset:{schemaVersion:"1.0.0",component:"confirmation",theme:i,material:"solid",title:t?"Delete this photo from the album?":"从相册中删除这张照片？",initialFocus:"cancel",actions:[{id:"cancel",role:"secondary",label:t?"Cancel":"取消"},{id:"delete",role:"primary",label:t?"Delete":"删除"}]},closeLabel:t?"Close":"关闭",onBackdrop:()=>p(!1),onEvent:L=>{L.type==="action"&&L.id==="delete"&&N(),L.type!=="afterClose"&&p(!1)}}),g&&u.jsx("div",{className:"toast-preview-slot",children:u.jsx(Xi,{theme:i,palette:"component",notice:{id:g,text:g},onClose:()=>m("")})})]}):u.jsx("button",{className:"review-reopen",onClick:()=>{c(a.length?0:-1),f(!1),v(!0)},children:t?"Open album":"打开相册"})}function Mc(n){return n==="album-viewer-flow"?"album":n==="photo-wall-crop"?"crop":n==="photo-wall-edit"?"wall-edit":"wall"}function g0(n){const e=R.useRef(null),t=Mc(n.id),i=n.en?"en-US":"zh-CN",s=R.useRef(i),r=()=>{const a=e.current?.contentDocument?.documentElement;a?.classList.contains("playground-photo")&&(a.dataset.theme=n.theme,a.ownerDocument.body.dataset.material=n.glass?"glass":"solid",a.dataset.previewLanguage!==i&&(a.dataset.previewLanguage=i,e.current?.contentWindow?.dispatchEvent(new Event("zoooo-language"))))};return R.useLayoutEffect(r,[i,n.theme,n.glass]),R.useLayoutEffect(()=>{const a=e.current;if(!a)return;const o=l=>{const{drawer:c}=l.detail;c.classList.add("scrolling-album","scrolling-demo");const d=c.querySelector(".album-add");d&&(d.hidden=t==="crop"||t==="wall-edit")};return a.addEventListener("photo-wall-drawer",o),()=>a.removeEventListener("photo-wall-drawer",o)},[t]),n.assets.sceneBase?u.jsx("iframe",{ref:e,title:n.text,className:"photo-editor",src:n.assets.sceneBase+"assets/photo-wall/index.html?playground="+t+"&lang="+s.current,onLoad:a=>{r();const o=a.currentTarget.contentDocument;o.documentElement.style.setProperty("--stage-background","linear-gradient(#cecece,#f6f7f8)");const l=o.getElementById("remove-dialog"),c=l?.querySelector(".dialog-content");l&&c&&(l.classList.add("dialog-card"),l.replaceChildren(...c.children),l.querySelector(".remove-close")?.setAttribute("data-close-icon",""),l.querySelector('.remove-choices [data-action="dismiss-remove"]')?.setAttribute("data-action-variant","secondary"),l.querySelector('[data-action="remove"]')?.setAttribute("data-action-variant","primary")),a.currentTarget.contentWindow?.dispatchEvent(new Event("photo-wall-preview-start"))}}):u.jsx(x0,{...n})}function x0(n){const{en:e,theme:t}=n,[i,s]=R.useState(Mc(n.id)),[r,a]=R.useState(0),[o,l]=R.useState({x:0,y:0}),[c,d]=R.useState(1),[f,h]=R.useState({x:0,y:0,zoom:1}),[p,x]=R.useState(i==="wall-edit"),[v,g]=R.useState("mulberry-gloss"),m=R.useRef({x:0,y:0}),b=n.id==="album-viewer-flow",A=i==="wall-edit",M=i==="crop",T=i==="wall"||i==="album",C=n.art+"bay"+r+".svg",y=e?"en-US":"zh-CN",_=()=>{l({x:0,y:0}),d(1)};return u.jsxs("div",{className:"wall-sample",children:[T&&u.jsx("button",{className:"wall-options",onClick:()=>s("select"),children:b?n.text:e?"Add a photo":"添加照片"}),!T&&u.jsx("button",{className:"review-close",onClick:()=>{A&&x(!0),s(b?"album":"wall")},children:"×"}),i==="select"&&u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"wall-grid",children:[n.glass&&u.jsx(Dn,{theme:t,radius:28}),[0,1,2,3].map(E=>u.jsx("button",{"aria-pressed":E===r,onClick:()=>{a(E),b||(_(),s("crop"))},children:u.jsx("img",{src:n.art+"bay"+E+".svg",alt:(e?"Photo ":"照片 ")+(E+1)})},E))]}),b&&u.jsx("div",{className:"wall-detail",children:u.jsx(qa,{title:n.text,theme:t,language:y,width:400,height:222,src:C,place:n.text})})]}),(M||A||p&&T)&&u.jsx("div",{className:"wall-paper","data-active":A,style:{left:M?188:267,transform:M?"":"translate("+o.x+"px,"+o.y+"px) scale("+c+")",borderColor:v.includes("gold")?"#b69b45":v.includes("mulberry")?"#641316":"#73593e"},onPointerDown:E=>{if(T){s("wall-edit");return}E.currentTarget.setPointerCapture(E.pointerId),m.current={x:E.clientX-o.x,y:E.clientY-o.y}},onPointerMove:E=>{E.currentTarget.hasPointerCapture(E.pointerId)&&l({x:Math.max(-140,Math.min(140,E.clientX-m.current.x)),y:Math.max(-66,Math.min(66,E.clientY-m.current.y))})},children:u.jsx("img",{alt:n.text,src:C,draggable:!1,style:{transform:"translate("+(M?o.x:f.x)+"px,"+(M?o.y:f.y)+"px) scale("+(M?c:f.zoom)+")"}})}),M&&u.jsx(_c,{theme:t,language:y,defaultValue:v,onChange:g}),(A||M)&&u.jsxs("div",{className:"wall-tools",children:[u.jsx("input",{type:"range","aria-label":e?"Zoom":"缩放",min:M?1:.5,max:M?3:1.4,step:.05,value:c,onChange:E=>d(Number(E.target.value))}),A&&u.jsx("button",{onClick:()=>{x(!1),s("wall")},children:e?"Remove":"取下"}),u.jsx("button",{onClick:()=>{M?(h({...o,zoom:c}),_(),s("wall-edit")):(x(!0),s("wall"))},children:e?"Done":M?"完整相框":"完成"})]})]})}const _0=Object.freeze(Object.defineProperty({__proto__:null,Album:m0,Lobby:Sc,Menu:h0,Pass:f0,Wall:g0},Symbol.toStringTag,{value:"Module"})),v0={...u0,..._0},S0=[...new Set(Ii.map(n=>n.group))];function M0({item:n}){const[e,t]=R.useState(""),i=Ic(Ii,e),[s,r]=R.useState(!1),a=R.useRef(null);return R.useLayoutEffect(()=>{const o=a.current,l=o?.closest("aside");o&&l&&(l.scrollTop=Math.max(0,o.offsetTop-l.clientHeight/2))},[n,s]),u.jsxs(u.Fragment,{children:[u.jsxs("button",{className:"mobile-menu",onClick:()=>r(!0),children:[u.jsx(uu,{size:16}),"全部组件"]}),s&&u.jsx("button",{className:"shade",onClick:()=>r(!1),"aria-label":"收起目录"}),u.jsxs("aside",{className:"side","data-open":s,children:[u.jsxs("div",{className:"side-top",children:[u.jsxs("a",{href:"#components",children:[u.jsx(su,{size:17}),"组件目录"]}),u.jsx("button",{className:"icon",onClick:()=>r(!1),children:u.jsx(Uc,{size:18})}),u.jsxs("label",{className:"filter",children:[u.jsx(Fc,{size:15}),u.jsx("input",{placeholder:"筛选组件",value:e,onChange:o=>t(o.target.value)})]})]}),S0.map(o=>{const l=i.filter(c=>c.group===o);return l.length?u.jsxs("div",{className:"sidegroup",children:[u.jsx("h3",{children:o}),l.map(c=>u.jsx("a",{ref:Pi(c)===Pi(n)?a:void 0,href:"#"+c.id,"aria-current":Pi(c)===Pi(n)?"page":void 0,onClick:()=>r(!1),children:Oc(c)},c.id))]},o):null}),!i.length&&u.jsx("p",{className:"empty",children:"无匹配项"})]})]})}function ml({values:n,index:e,choose:t}){return u.jsx("div",{className:"switcher",children:n.map((i,s)=>u.jsx("button",{onClick:()=>t(s),"aria-pressed":e===s,children:i},s))})}function Bs(n,e){if(e.text.trim()||["Code","Input"].includes(n.demo))return e;const t=n.demo==="Badges"?(e.en?gl:xl)[Math.max(0,e.pick-1)]:e.en?n.en:n.text;return{...e,text:t}}function hi({label:n,value:e,change:t}){return u.jsxs("div",{className:"formrow",children:[n,u.jsx("button",{role:"switch","aria-label":n,"aria-checked":e,className:"flip",onClick:t})]})}function b0({item:n}){const e=zc(n);if(!e)return null;const t=r=>{location.hash=r};if(n.demo==="Login"){const r=["process-login-entry","process-login-email","process-login-code"],a=r.findIndex(l=>n.id.startsWith(l)),o=e.members.filter(l=>l.id.startsWith(r[a]));return u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"field",children:["起始步骤",u.jsx("div",{role:"group","aria-label":"起始步骤",className:"switcher login-steps",children:["登录入口","邮箱","验证码"].map((l,c)=>u.jsx("button",{"aria-pressed":a===c,onClick:()=>t(r[c]),children:l},l))})]}),o.length>1&&u.jsxs("label",{className:"field",children:["初始状态",u.jsx("select",{"aria-label":"初始状态",value:n.id,onChange:l=>t(l.target.value),children:o.map(l=>u.jsx("option",{value:l.id,children:l.title.split(" · ")[1]},l.id))})]})]})}const i=!!Lr[n.id],s=i?"按钮类型 · kind":{Confirm:"弹窗示例",Notice:"提示类型",Loading:"加载文案",Members:"展示方式"}[n.demo]??"场景";return u.jsxs("label",{className:"field",children:[s,u.jsx("select",{"aria-label":s,value:n.id,onChange:r=>t(r.target.value),children:e.members.map(r=>u.jsx("option",{value:r.id,children:i?(r.demo==="Action"?"确认与取消":r.title)+" · "+Lr[r.id]:r.id==="confirmation"?"基础确认":r.title},r.id))})]})}function y0({item:n,p:e,set:t,reset:i}){const[s,r,,a=1]=kc[n.range||""]||[],o=d=>t(f=>({...f,...d})),l=(d,f)=>n.demo==="Badges"?(d?gl:xl)[Math.max(f-1,0)]:n.demo==="Action"&&f===3?d?"Leave and discard changes":"确认离开并放弃本次更改":n.demo==="SideButton"?(d?["More Options","More Options","Back","Remove Member","Close"]:["更多操作","更多操作","返回","移除成员","关闭"])[f]:d?n.en:n.text,c=e.id==="confirmation-two-line"||e.id==="loading-two-lines";return u.jsxs("div",{className:"controls",children:[u.jsxs("div",{className:"bar",children:[u.jsxs("strong",{children:[u.jsx(gu,{size:16}),"参数设置"]}),u.jsxs("button",{className:"minor",onClick:i,children:[u.jsx(pu,{size:13}),"重置"]})]}),u.jsxs("div",{className:"form",children:[u.jsx(b0,{item:n}),u.jsxs("div",{className:"formrow",children:["组件主题",u.jsx(ml,{values:["浅色","深色"],index:+(e.theme==="dark"),choose:d=>o({theme:d?"dark":"light"})})]}),u.jsxs("div",{className:"formrow",children:["语言",u.jsx(ml,{values:["中文","EN"],index:+e.en,choose:d=>o({en:!!d,text:e.text===l(e.en,e.pick)?l(!!d,e.pick):e.text})})]}),Aa(n)&&u.jsx(hi,{label:"液态玻璃",value:e.glass,change:()=>o({glass:!e.glass,inspect:!1,...["Glass","Confirm"].includes(n.demo)?{flag:!0}:{}})}),e.id==="process-login-entry"&&u.jsxs("small",{children:["点击预览里的「",e.en?"Log In / Sign Up":"登录 / 注册","」打开弹窗，再切换液态玻璃查看效果。"]}),n.demo==="Glass"&&u.jsx(hi,{label:"折射检查背景",value:e.stripes,change:()=>o({stripes:!e.stripes})}),["Toggle","Tabs"].includes(n.demo)&&u.jsx(hi,{label:"动态透镜",value:e.pick===0,change:()=>o({pick:e.pick?0:1,inspect:!1})}),n.demo==="Toggle"&&u.jsxs(u.Fragment,{children:[u.jsx(hi,{label:"折射检查背景",value:e.inspect,change:()=>o({glass:!1,inspect:!e.inspect,pick:0})}),e.inspect&&u.jsx("small",{children:"按住滑块左右拖动，可在下方查看放大 3 倍的透镜。"})]}),n.demo==="Confirm"&&e.glass&&u.jsx(hi,{label:"背景采样",value:e.flag,change:()=>o({flag:!e.flag})}),n.pick&&u.jsxs("label",{className:"field",children:[n.demo==="Badges"?"标签状态":n.demo==="Action"?"按钮状态":n.demo==="Loading"?"进度模式":"样式选项",u.jsx("select",{value:e.pick,onChange:d=>{const f=+d.target.value;o({pick:f,text:n.demo==="Badges"||e.text===l(e.en,e.pick)?l(e.en,f):e.text})},children:n.pick.split(",").map((d,f)=>u.jsx("option",{value:f,children:d},f))})]}),(Dr(n)||n.demo==="Album"||["home-layout-primary","home-layout","user-card","user-card-edit","user-card-visitor","user-card-visitor-more","user-card-id","user-card-name"].includes(n.id))&&!["loading-no-copy","album-add-button","photo-frame-wheel"].includes(n.id)&&u.jsxs("label",{className:"field",children:[n.demo==="Login"?"品牌名称":n.demo==="Badges"&&e.pick===0?"首个标签文案":"显示文案",c?u.jsx("textarea",{placeholder:Bs(n,e).text,rows:2,value:e.text,maxLength:96,onChange:d=>o({text:d.target.value})}):u.jsx("input",{placeholder:Bs(n,e).text,value:e.text,maxLength:n.demo==="Code"?6:64,onChange:d=>o({text:n.demo==="Code"?d.target.value.replace(/\D/g,""):d.target.value})})]}),n.range&&!(n.demo==="Loading"&&e.pick!==1)&&u.jsxs("label",{className:"field",children:[u.jsxs("span",{children:[n.range,u.jsx("output",{children:e.value})]}),u.jsx("input",{type:"range",min:s,max:r,step:a,value:e.value,onChange:d=>o({value:+d.target.value})})]}),n.demo==="Loading"&&e.pick===2&&u.jsx("small",{children:"进度会停在 30%，8 秒后可以重试或退出。"}),n.id==="party-lobby-refresh"&&u.jsxs("div",{className:"field",children:[u.jsxs("div",{className:"formrow",children:["模拟下拉",u.jsx("button",{className:"minor",onClick:()=>o({refreshAttempt:{distance:36,fail:!0}}),children:"模拟失败"})]}),u.jsx("div",{className:"switcher",children:[35,36,60].map(d=>u.jsxs("button",{onClick:()=>o({refreshAttempt:{distance:d}}),children:[d," px"]},d))})]}),n.id==="party-lobby-countdown"&&u.jsx("div",{className:"switcher time-presets",children:[300,10,1,0].map(d=>u.jsxs("button",{onClick:()=>o({flag:!0,value:d,restartTimer:(e.restartTimer??0)+1}),children:[Math.floor(d/60),":",String(d%60).padStart(2,"0")]},d))}),n.flag&&u.jsx(hi,{label:n.flag,value:e.flag,change:()=>o({flag:!e.flag})})]})]})}function E0({children:n,stage:e,theme:t}){const i=R.useRef(null),s=R.useRef(null);return R.useLayoutEffect(()=>{const r=i.current,a=s.current,o=()=>{const c=Math.min(1,r.clientWidth/Math.max(a.offsetWidth,1),r.clientHeight/Math.max(a.offsetHeight,1));a.style.transform="scale("+Math.max(.1,c)+")",a.style.left=Math.round((r.clientWidth-a.offsetWidth)/2)+"px",a.style.top=Math.round((r.clientHeight-a.offsetHeight)/2)+"px"},l=new ResizeObserver(o);return l.observe(r),l.observe(a),o(),()=>l.disconnect()},[]),u.jsx("div",{className:"fit",ref:i,children:u.jsx("div",{className:"fit-inner demo "+e,ref:s,"data-zui-stage":"","data-theme":"light","data-palette":t,children:n})})}const T0=["Account","Login","Members","Settings","Loading","Wall","Pass","Album","Confirm","Lobby","Menu","Wheel","Print"];function A0({item:n,p:e,set:t}){const[i,s]=R.useState(!1),r=Bc(n,e),a=Bs(n,e),o=e.en?0:1,l=n.demo==="Tabs"?["legalSampleNotice","sampleTerms","sampleTermsDetails","samplePrivacy","samplePrivacyDetails"].map(v=>Rx[v]?.[o]??""):Cx[e.id.endsWith("single-line-body")?"logOutBody":"deleteAccountBody"]?.[o]??[],[c,d]=R.useState(0),f=n.id==="vertical-scrollbar",h=()=>f?t(v=>({...v,scrollDemo:(v.scrollDemo??0)+1})):d(c+1),p=v0[n.demo],x=Dr(n)?JSON.stringify({...e,...Aa(n)&&n.demo!=="Notice"?{glass:!1,color:!1,theme:""}:{},...["Confirm","Login","Account","Members","Settings","Toggle","Tabs"].includes(n.demo)?{text:""}:{},...["Toggle","Tabs"].includes(n.demo)?{pick:0,inspect:!1}:{}})+c:n.id+c;return R.useEffect(()=>{if(!i)return;const v=g=>{g.key==="Escape"&&s(!1)};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[i]),u.jsxs("div",{className:"box workbench "+(i?"expanded":""),"data-big":T0.includes(n.demo),children:[u.jsxs("div",{className:"viewer",children:[u.jsxs("div",{className:"bar",children:[u.jsxs("strong",{children:[u.jsx("i",{className:"live"}),"在线预览 ",u.jsx("small",{children:"React"})]}),u.jsxs("div",{className:"tools",children:[u.jsxs("button",{className:"minor",onClick:h,children:[u.jsx(hu,{size:14}),f?"演示滚动":"重播"]}),u.jsx("i",{className:"split"}),u.jsx("button",{className:"icon",onClick:()=>t(v=>({...v,color:!r})),disabled:e.inspect||n.demo==="Wall"&&!!Os.sceneBase,"aria-label":"切换预览背景",title:"切换预览背景","aria-pressed":r,children:r?u.jsx(eu,{size:16}):u.jsx(nu,{size:16})}),u.jsx("button",{className:"icon",onClick:()=>s(!i),"aria-label":i?"退出全屏":"全屏预览",title:i?"退出全屏":"全屏预览",children:i?u.jsx(lu,{size:16}):u.jsx(au,{size:16})})]})]}),u.jsx("div",{className:"stage","data-theme":e.theme,"data-scene":r,"data-composed":!Dr(n),children:u.jsx(E0,{stage:n.demo==="Glass"?"panel":"original",theme:e.theme,children:u.jsx(Ax,{glass:e.glass,color:r,stripes:e.stripes,panel:n.demo==="Glass",children:u.jsx(p,{...a,assets:Os,paragraphs:l},x)})})})]}),u.jsx(y0,{item:n,p:e,set:t,reset:()=>{t(Nr(n)),d(c+1)}})]})}function P0({item:n}){const[e,t]=R.useState(()=>{const m=Nr(n);return n.demo==="Settings"&&new URLSearchParams(location.search).get("sidebarSide")==="left"&&(m.pick=1),m}),i=e.id===n.id?e:{...Nr(n),theme:e.theme,en:e.en,text:n.demo==="Login"?e.text:e.en?n.en:n.text,glass:Aa(n)&&e.glass,color:e.color};i!==e&&t(i);const[s,r]=R.useState(()=>Math.max(0,so.indexOf(sessionStorage.getItem("zui-platform")||""))),[a,o]=R.useState(!1),[l,c]=R.useState(!1),d=Bs(n,i),f=s===0?Nc(n,d):void 0,h=f&&!l?{text:f,lang:"tsx",kind:"React · TSX"}:Lc(n,d,s),p=Ii.indexOf(Pi(n)),x=Ii[p-1],v=Ii[p+1],g=f&&!l?n.demo==="Login"?"由宿主提供发送、验证和关闭等回调。完整示例可体验本地模拟登录。":"通过 kind 选择样式，回调中接入自己的操作。":s===0?Os["portrait.png"]?"预览使用 Playground 素材。复制的示例使用可替换的轻量插图。":"使用 @zoooo/react 0.1.0，代码包含当前参数。":h.lang==="typescript"?"使用 @zoooo/ue 0.1.0，展示核心调用。界面预览由 React 渲染。":h.lang==="cpp"?"原生布局参考。请在 UE 项目中添加 Slate、SlateCore 依赖并连接回调。":"原生示例展示主要界面元素和部分参数。在线预览由 React 渲染。";return u.jsxs("div",{className:"lab",children:[u.jsx(M0,{item:n}),u.jsxs("article",{className:"detail","data-entry":n.id,children:[u.jsxs("div",{className:"crumb",children:[u.jsx("a",{href:"#components",children:"组件"}),u.jsx(qs,{size:13}),n.group,u.jsx(qs,{size:13}),Qi(n)]}),u.jsxs("h1",{children:[Qi(n)," ",u.jsx("span",{children:n.demo==="Glass"&&!i.glass?"GlassPanel":Dc(n)})," ",u.jsx(ro,{text:location.href,link:!0})]}),u.jsxs("p",{children:[Lr[n.id]&&u.jsxs(u.Fragment,{children:["用 ",u.jsx("code",{children:"kind"})," 选择按钮类型。"]}),n.id==="home-layout"&&Os.roomPoster?"客厅使用静态背景。点击头像查看名片，点击 Teddy 切换状态。":n.intro]}),u.jsx(A0,{item:n,p:i,set:t}),u.jsxs("h2",{children:[u.jsx(Jc,{size:20}),"示例代码",f&&u.jsx("div",{className:"switcher code-view",role:"group","aria-label":"代码视图",children:["基础用法","完整示例"].map((m,b)=>u.jsx("button",{"aria-pressed":l===!!b,onClick:()=>{c(!!b),o(!1)},children:m},m))})]}),u.jsxs("section",{className:"box examples",children:[u.jsxs("div",{className:"bar",children:[u.jsx("div",{className:"platforms",children:so.map((m,b)=>u.jsx("button",{"aria-pressed":b===s,onClick:()=>{r(b),o(!1),sessionStorage.setItem("zui-platform",m)},children:m},b))}),u.jsx(ro,{text:h.text})]}),u.jsxs("div",{className:"note",children:[u.jsx("b",{children:h.kind}),g,(s===0||h.lang==="typescript")&&u.jsx("a",{href:"#start",children:"安装指南 ↗"})]}),u.jsx("div",{className:"snippet","data-long":a,children:u.jsx(Xc,{lang:h.lang,text:h.text})}),h.text.split(`
`).length>16&&u.jsxs("button",{className:"more",onClick:()=>o(!a),children:[a?"收起代码":"展开完整代码",u.jsx(Yc,{size:14})]})]}),u.jsxs("div",{className:"adjacent",children:[x&&u.jsxs("a",{href:"#"+x.id,children:[u.jsx($c,{size:15}),Qi(x)]}),v&&u.jsxs("a",{href:"#"+v.id,children:[Qi(v),u.jsx(qs,{size:15})]})]})]})]})}export{P0 as default};
