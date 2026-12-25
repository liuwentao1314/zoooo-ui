import{c as on,r as U,j as x,a as Dc,_ as Nc,i as yl,p as co,s as Ic,b as Uc,e as Fi,d as El,z as wl,X as Fc,S as Oc,m as uo,f as Bc}from"./index-KR8RZ56r.js";import{C as us,a as ho,S as zc}from"./Copy-yAEaqyu-.js";const kc=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Gc=on("chevron-down",kc);const Hc=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Vc=on("chevron-left",Hc);const Wc=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],jc=on("code-xml",Wc);const Xc=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],qc=on("grid-2x2",Xc);const Yc=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],$c=on("image",Yc);const Kc=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Zc=on("layers",Kc);const Jc=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Qc=on("maximize-2",Jc);const eu=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],tu=on("minimize-2",eu);const nu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}]],iu=on("panel-left",nu);const ru=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],su=on("play",ru);const au=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],ou=on("rotate-ccw",au);const lu=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],cu=on("sliders-horizontal",lu);function Bt({label:n,variant:e="primary",disabled:t,theme:i,stretch:r,ref:s,onPress:a}){const o=U.useRef(null),l=U.useRef(!1),[c,u]=U.useState(!1),h=()=>{l.current=o.current!==null,o.current=null,u(!1)},d=(f,g,M)=>{const m=f.getBoundingClientRect();return g>=m.left&&M>=m.top&&g<m.right&&M<m.bottom};return x.jsx("button",{ref:s,type:"button",className:"zui-action",disabled:t,"data-tone":e,"data-theme":i,"data-stretch":r||void 0,"data-held":c||void 0,onPointerDown:f=>{t||!f.isPrimary||f.button!==0||(l.current=!1,o.current=f.pointerId,f.currentTarget.setPointerCapture(f.pointerId),u(!0))},onMouseDown:f=>{f.button===0&&document.activeElement===f.currentTarget&&f.preventDefault()},onPointerMove:f=>{o.current===f.pointerId&&u(d(f.currentTarget,f.clientX,f.clientY))},onPointerUp:f=>{o.current===f.pointerId&&(l.current=!d(f.currentTarget,f.clientX,f.clientY),o.current=null,u(!1))},onLostPointerCapture:f=>{o.current===f.pointerId&&h()},onPointerCancel:h,onBlur:h,onKeyDown:f=>{(f.key==="Enter"||f.key===" ")&&(f.repeat?f.preventDefault():u(!0))},onKeyUp:()=>u(!1),onClick:f=>{t||f.detail&&l.current||(f.currentTarget.focus({preventScroll:!0}),a({type:"press"}))},children:x.jsx("span",{children:n})})}var uu=Dc();function fo(n,e){const t=typeof n=="string"?n:e?.(n.key);if(!t?.trim())throw Error("Expected a non-empty label or translation");return t}function du(n,e,t=2){const{actions:i,initialFocus:r=i[0]?.id}=n;if(n.schemaVersion!=="1.0.0"||n.component!=="confirmation"||i.length!==t||new Set(i.map(o=>o.id)).size!==t||i[0].role!=="secondary"||i[1].role==="secondary")throw Error("Invalid dialog actions");const s=i.find(o=>o.id===r);if(!s||s.disabled||s.role==="destructive")throw Error("Unsafe focus");const a=o=>({...o,label:fo(o.label,e)});return{title:fo(n.title,e),initialFocus:r,actions:i.map(a)}}let po=0,mo="";function hu(){return po++||(mo=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden"),()=>{--po||(document.documentElement.style.overflow=mo)}}function fu(n){return x.jsx(Tl,{...n,count:2})}function Tl({preset:n,open:e,busy:t,message:i,closeLabel:r,translate:s,onEvent:a,glass:o,sampling:l,count:c,inline:u=!1,artwork:h,description:d,onBackdrop:f,language:g}){const{title:M,actions:m,initialFocus:p}=du(n,s,c),E=U.useId(),T=U.useRef(null),y=U.useRef(null),w=U.useRef(null),R=U.useRef(a),[b,_]=U.useState(e),[v,z]=U.useState("light"),P=U.useRef(!1);if(U.useLayoutEffect(()=>{R.current=a}),U.useLayoutEffect(()=>{if(e&&!b&&_(!0),e||!b)return;const N=setTimeout(()=>{P.current=!0,_(!1)},u||matchMedia("(prefers-reduced-motion: reduce)").matches?0:150);return()=>clearTimeout(N)},[e,b,u]),U.useLayoutEffect(()=>{if(!b||!T.current){P.current&&(P.current=!1,R.current({type:"afterClose"}));return}const N=T.current,oe=document.activeElement;w.current=oe instanceof HTMLElement?oe:null,z(oe?.closest("[data-zui-theme]")?.getAttribute("data-zui-theme")==="dark"?"dark":"light");const ee=u?void 0:hu();return u?N.show():N.showModal(),y.current?.focus({preventScroll:!0}),()=>{N.close(),ee?.(),w.current?.isConnected&&w.current.focus({preventScroll:!0}),w.current=null}},[b,u]),U.useLayoutEffect(()=>{!u&&e&&b&&!t&&!T.current?.contains(document.activeElement)&&y.current?.focus()},[e,b,t,o,u]),!b||typeof document>"u")return null;const k=!!t||!e,F=N=>{k||a({type:"dismiss",reason:N})},W=x.jsxs("div",{className:"zui-body",children:[x.jsxs("div",{className:"zui-dialog-head",children:[x.jsx("div",{"aria-hidden":"true",className:"zui-artwork",children:h??x.jsxs("svg",{viewBox:"0 0 46 46",width:"46",height:"46",children:[x.jsx("circle",{cx:"23",cy:"23",r:"22",fill:"#ffba47"}),x.jsx("path",{d:"M23 12v13m0 7v1",stroke:"#fff",strokeWidth:"5",strokeLinecap:"round"})]})}),x.jsx("button",{className:"zui-close",type:"button",disabled:k,"aria-label":r,onClick:()=>F("closeButton")})]}),x.jsxs("div",{className:"zui-dialog-copy",children:[x.jsx("h2",{id:E,children:M}),d&&x.jsx("div",{id:E+"-description",children:d}),i&&x.jsx("p",{role:"status",children:i})]}),x.jsx("div",{className:"zui-actions","data-stack":c>2||m.some(N=>Array.from(N.label).reduce((oe,ee)=>oe+(/[^\x00-\xff]/.test(ee)?2:1),0)>14)||void 0,children:m.map(N=>x.jsx(Bt,{stretch:!0,ref:N.id===p?y:void 0,variant:N.role,label:N.label,disabled:k||N.disabled,onPress:()=>a({type:"action",id:N.id})},N.id))})]}),X=n.theme??v,H=x.jsx("dialog",{ref:T,lang:g,"data-inline":u||void 0,"aria-describedby":d?E+"-description":void 0,onMouseDown:N=>{c===3&&N.target===N.currentTarget&&N.preventDefault()},onClick:N=>{!k&&c===2&&N.target===N.currentTarget&&f?.()},"aria-labelledby":E,"aria-busy":!!t,className:"zui-dialog","data-zui-theme":X,"data-exit":!e||void 0,onCancel:N=>{N.preventDefault(),F("escape")},onKeyDown:N=>{if(u&&N.key==="Escape"){N.preventDefault(),F("escape");return}if(u||N.key!=="Tab")return;const oe=Array.from(N.currentTarget.querySelectorAll("button:enabled"));if(!oe.length){N.preventDefault();return}document.activeElement===(N.shiftKey?oe[0]:oe.at(-1))&&(N.preventDefault(),(N.shiftKey?oe.at(-1):oe[0])?.focus())},children:x.jsx("div",{className:"zui-dialog-card",children:n.material==="glass"&&o?x.jsx(o,{theme:X,sampling:l,children:W}):x.jsx("div",{className:"zui-solid","data-surface":n.material==="glass"?"fallback":"solid","data-reason":n.material==="glass"?"missing-adapter":void 0,children:W})})});return u?H:uu.createPortal(H,document.body)}function pu({source:n}){const e=U.useRef(null),[t,i]=U.useState(!1);return U.useLayoutEffect(()=>{const r=e.current,s=r.getContext("2d");if(!s)return;let a=0,o=!1;function l(){const c=n.current,u=c?.getBoundingClientRect(),h=r.getBoundingClientRect(),d=!!(c?.width&&c.height&&u?.width&&u.height&&h.width&&h.height);if(c&&u&&d&&s){const f=Math.ceil(h.width),g=Math.ceil(h.height);(r.width!==f||r.height!==g)&&(r.width=f,r.height=g),s.clearRect(0,0,f,g),s.drawImage(c,u.left-h.left,u.top-h.top,u.width,u.height)}o!==d&&(o=d,i(d)),a=requestAnimationFrame(l)}return l(),()=>cancelAnimationFrame(a)},[n]),x.jsx("canvas",{"aria-hidden":"true",className:"zui-backdrop","data-ready":t,ref:e})}function Al({theme:n="light",palette:e="scene",sampling:t=!0,source:i,children:r}){const s=typeof CSS<"u"&&(i?CSS.supports("filter","blur(1px)"):CSS.supports("backdrop-filter","blur(1px)")||CSS.supports("-webkit-backdrop-filter","blur(1px)")),a=t?s?void 0:"filter-unavailable":"sampling-disabled",o=!a&&i;return x.jsxs("div",{"data-live-blur":o?!0:void 0,className:"zui-glass","data-surface":a?"fallback":"glass","data-reason":a,"data-tint":n,"data-palette":e,"data-zui-theme":e==="scene"?"dark":n,children:[o&&x.jsx(pu,{source:o}),r]})}function Jn(n,e,{omega:t,zeta:i},r){const s=n.x-e;if(i>.9995){const l=n.v+t*s,c=Math.exp(-t*r);n.x=e+(s+l*r)*c,n.v=(n.v-t*l*r)*c}else{const l=t*Math.sqrt(1-i*i),c=(n.v+i*t*s)/l,u=Math.exp(-i*t*r),h=Math.cos(l*r),d=Math.sin(l*r),f=(s*h+c*d)*u;n.x=e+f,n.v=u*l*(c*h-s*d)-i*t*f}const a=Math.max(1,Math.abs(e)),o=Math.abs(n.x-e)<5e-4*a&&Math.abs(n.v)<.005*a;return o&&(n.x=e,n.v=0),!o}const rr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},gt={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Ks={...rr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5};({...rr});({...Ks});const xn={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},ds={press:{omega:16,zeta:.6},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Rt={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},mi={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function mu(n){return Math.min(Math.max(mi.reach*n,mi.reachMin),Math.max(mi.reachMin,mi.reachMax))}const hs=new WeakSet;function go(n,e,t=.55){return e>0?Math.sign(n)*e*(1-1/(Math.abs(n)*t/e+1)):0}const Mn=(n,e,t)=>n+(e-n)*t,pt=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),vr=(n,e,t)=>{const i=pt((t-n)/(e-n));return i*i*(3-2*i)},gu=120,xu=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,_u=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec3 uDrop;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uRestingAlpha;
uniform float uBorderWidth, uBorderAlpha;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uLabelPress;
uniform vec3 uRestInk;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec3 uBlobLine;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, lod);
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = roundRect(p - vec2(uBodyX, 0.0), uHalf, uRadius);
  if (uDrop.y <= 0.0) return body;
  float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
  float k = max(uDrop.z, 1e-3);
  float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
  return mix(d, body, h) - k * h * (1.0 - h);
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = roundRect(p - vec2(uBodyX, 0.0), uHalf, uFieldRadius);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  float outside = smoothstep(-4.0 * scale, 14.0 * scale, dist);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : roundRect(local - vec2(uBodyX, 0.0), uHalf, uRadius);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // During the DOM-to-canvas handoff both sides of the rim use the same label texture.
  // The material fades independently, so antialiased strokes keep their coverage.
  float glassOpacity = 1.0 - uFrost;
  float outerInk = texture(uFront, gl_FragCoord.xy / uSize).a * 0.8;
  outsideCol = mix(outsideCol * glassOpacity, vec4(uRestInk, 1.0), outerInk);
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, roundRect(local - vec2(uBodyX, 0.0), uHalf, uRadius));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  float inkAlpha = 0.0;
  vec3 glass;
  if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < 1.0) {
      vec3 frost = frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3)));
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    inkAlpha = textureLod(uBack, toUv(at + bend), lod).a;
    if (frostBlur > 0.0 && dist < 1.0) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      vec3 frost = frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3)));
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated.
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, uColor, frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  vec3 seen = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    vec2 at = rimAt + dir * look * (0.4 + 0.3 * float(i));
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
  }
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from the surface the glass sits on. A neighbour
  // of another colour shows on the rim that faces it; a darker one dims it a little.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from the surface; hue: that difference at full strength.
  vec3 differs = (seen - uSurface) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the surface's colour is taken out of the glass; then the glass is lifted
  // towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(uSurface + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // ...and the white line of a blob with its own glass.
  glass = mix(glass, vec3(1.0), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  // Reveal the actual scene through the lens. Only lettering and the rim
  // need coverage while moving; at rest match the CSS pill's fill alpha.
  float rimAlpha = (1.0 - smoothstep(0.0, 2.5 * aa, -dist)) * 0.78;
  float faceAlpha = mix(max(inkAlpha, rimAlpha), uRestingAlpha, uFrost);
  faceAlpha *= glassOpacity;
  vec4 face = vec4(clamp(glass, 0.0, 1.0) * faceAlpha, faceAlpha);

  // Sample each stroke at one evolving size. Only the bevel separates its colours.
  float labelScale = mix(1.0, 16.0 / 14.0, uLabelPress);
  float rim = (1.0 - smoothstep(0.0, 9.0 * uCssPx, -dist)) * uLabelPress;
  vec2 at = uCenter + local / labelScale - dir * (3.0 * rim * uCssPx);
  vec2 spread = dir * (1.3 * rim * uCssPx);
  vec3 ink = vec3(texture(uFront, toUv(at + spread)).a,
                  texture(uFront, toUv(at + spread * 0.35)).a,
                  texture(uFront, toUv(at - spread)).a);
  ink = mix(ink.ggg, ink, 0.78);
  // A slight delay towards the tips keeps the whole title from matching the
  // pale background on the same frame as it passes through mid-grey.
  float tipDelay = 0.30 * smoothstep(0.03, 0.86, abs(nx));
  float tone = smoothstep(0.10 + tipDelay, 0.62 + tipDelay, uLabelPress);
  vec3 inkColor = mix(uRestInk, vec3(27.0, 27.0, 32.0) / 255.0, tone);
  face.rgb = mix(face.rgb, inkColor, ink);
  face.a = mix(face.a, 1.0, max(ink.r, max(ink.g, ink.b)));
  outColor = mix(outsideCol, face, mask * cover);
}
`;function vu(){const n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;const t=(C,D)=>{const te=e.createShader(C);return te?(e.shaderSource(te,D),e.compileShader(te),e.getShaderParameter(te,e.COMPILE_STATUS)?te:(console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(te)),null)):null},i=t(e.VERTEX_SHADER,xu),r=t(e.FRAGMENT_SHADER,_u),s=e.createProgram();if(!i||!r||!s||(e.attachShader(s,i),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)))return null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const a=e.getAttribLocation(s,"a");e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,0,0);const o=()=>{const C=document.createElement("canvas");return{canvas:C,ctx:C.getContext("2d")}},l=C=>{const D=e.createTexture();return e.bindTexture(e.TEXTURE_2D,D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,C?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),C&&e.generateMipmap(e.TEXTURE_2D),D},c=o(),u=o();if(!c.ctx||!u.ctx)return null;const h=new Map,d=o();if(!d.ctx)return null;const f=[],g=new Map,M=.5,m=400,p=2e3;let E=!1,T=!1;const y={back:l(!0),front:l(!1)},w=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);const R=new Map,b=C=>(R.has(C)||R.set(C,e.getUniformLocation(s,C)),R.get(C)??null),_=[],v=(C,D,te,ie,j)=>{const K=b(C);te===void 0?e.uniform1f(K,D):ie===void 0?e.uniform2f(K,D,te):j===void 0?e.uniform3f(K,D,te,ie):e.uniform4f(K,D,te,ie,j),_.push(D,te??0,ie??0,j??0)},z=new WeakMap,P=new Set,k=window.matchMedia("(prefers-reduced-motion: reduce)");let F=!1;const W=document.createElement("canvas");W.width=W.height=1;const X=W.getContext("2d",{willReadFrequently:!0}),H=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,N=new Map,oe=C=>{if(!X)return[1,1,1,1];const D=H.test(C)&&!/currentcolor/i.test(C),te=D?N.get(C):void 0;if(te)return[te[0],te[1],te[2],te[3]];const ie=document.createElement("span");ie.style.color=C,document.body.appendChild(ie);const j=getComputedStyle(ie).color;ie.remove(),X.clearRect(0,0,1,1),X.fillStyle=j,X.fillRect(0,0,1,1);const[K,pe,Ue,Ze]=X.getImageData(0,0,1,1).data;return D&&(N.size>400&&N.clear(),N.set(C,[K/255,pe/255,Ue/255,Ze/255])),[K/255,pe/255,Ue/255,Ze/255]},ee={x:0,y:0,active:!1,moved:!1,mix:0},J={x:0,y:0,over:null,id:-1},ae=new Map;let he=!1;const ve=C=>C.canvas.parentElement,fe=C=>!!C.blob&&Math.abs(J.x-(C.sx-C.bodyX+C.blob.x))<=C.blob.hx&&Math.abs(J.y-(C.sy+C.blob.y))<=C.blob.hy,le=(C,D)=>{if((Math.abs(J.x-D.sx)>D.hx||Math.abs(J.y-D.sy)>D.hy)&&!fe(D))return!1;if(D.free)return!0;const te=ve(C);return!!te&&J.over instanceof Node&&te.contains(J.over)&&!te.matches(':disabled, [data-disabled], [aria-disabled="true"]')},B=C=>{const D=ve(C);for(const[te,ie]of ae){const j=ve(te);if(te!==C&&!ie.free&&te.visible&&D&&j&&j!==D&&D.contains(j)&&le(te,ie))return!1}return!0},ne=(C,D,te)=>{const ie=ae.get(C);if(!ie)return!1;const j=ie.press||ie.key,K=j?xn.press:0;if(te){const pe=ie.glow.x!==K;return ie.glow.x=K,ie.glow.v=0,pe}return Jn(ie.glow,K,j?{omega:2*Math.PI/Math.max(xn.rise,.01),zeta:pt(1-xn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(xn.fade,.01),zeta:1},D)},ue=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",we=new Map,ye=C=>{if(C<=0)return rr;if(C>=1)return Ks;const D={...rr};for(const te of Object.keys(D))D[te]=Mn(rr[te],Ks[te],C);return D},Te=(C,D,te,ie)=>{const j=ve(C);if(!j)return null;let K=we.get(C);K||we.set(C,K={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1});const pe=j.getBoundingClientRect();K.glow.x<.08&&(K.spread.x=K.spread.v=0),K.x=D===void 0?0:pt(D-(pe.left+pe.width/2),-pe.width/2,pe.width/2),K.y=te===void 0?0:pt(te-(pe.top+pe.height/2),-pe.height/2,pe.height/2),K.choice=!!ie,K.height=(ie??j).offsetHeight,K.small=ie?0:1-vr(2,2.4,j.offsetWidth/Math.max(K.height,1));const Ue=ye(K.small);return K.level=Math.min(Math.max(K.glow.x,0)+(ie?Ue.select:1),Ue.stack),K.hold=Ue.hold,Me(),K},rt=(C,D,te)=>{const ie=we.get(C);if(!ie)return!1;if(te){const Oe=ie.glow.x!==0;return ie.glow.x=ie.glow.v=ie.spread.x=ie.spread.v=ie.hold=0,Oe}const j=ie.by!==-1||ie.key||ie.hold>0,K=ie.hold>0;ie.hold=Math.max(0,ie.hold-D);const pe=ye(ie.small),Ue=Jn(ie.glow,j?ie.level:0,{omega:j?pe.riseSpeed:pe.fadeSpeed,zeta:1},D),Ze=Jn(ie.spread,j||ie.glow.x>.004?1:0,{omega:pe.spreadSpeed,zeta:1},D);return K||Ue||Ze&&ie.glow.x>.004},Xe=C=>{const D=we.get(C);if(!D||D.glow.x<=.004)return;const te=ye(D.small),ie=Math.max(.5,C.grow??1),j=pt(D.spread.x),K=D.choice?te.selectReach+te.selectSpread*j:te.reach+te.spread*j;return{x:D.x/ie,y:D.y/ie,r:D.height*K,amount:Math.max(0,D.glow.x)*te.amount,blob:1}},Ve=new Map,Je=C=>{let D=Ve.get(C);return D||Ve.set(C,D={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),D},qe=(C,D)=>{const te=C.getBoundingClientRect();return{x:te.left+te.width/2-D.x.x,y:te.top+te.height/2-D.y.x}},ft=(C,D)=>{D.by=null,C.held=!1},I=(C,D,te)=>{const ie=Ve.get(C);if(!ie&&C.grow===void 0)return!1;const j=ve(C);if(!j)return!1;const K=ie??Je(C);K.by&&C.pull!==!0&&ft(C,K);let pe=1,Ue=1,Ze=!1;if(te)K.x.x=K.x.v=K.y.x=K.y.v=K.driftX=K.driftY=0;else if(K.by||K.x.x!==0||K.y.x!==0||K.x.v!==0||K.y.v!==0||K.driftX!==0||K.driftY!==0){const zt=Math.max(j.offsetWidth,1),Xt=Math.max(j.offsetHeight,1),St=Math.max(zt,Xt),$t=St<=Rt.smallUntil;let kt=0,ii=0;const yt=K.by;if(yt){const ge=qe(j,K),Ce=$t?yt.nowX-yt.x-(ge.x-yt.cx):yt.nowX-pt(yt.nowX,ge.x-zt/2,ge.x+zt/2),Q=$t?yt.nowY-yt.y-(ge.y-yt.cy):yt.nowY-pt(yt.nowY,ge.y-Xt/2,ge.y+Xt/2),Ae=$t?Rt.smallReach+Rt.smallReachPerPx*St:Math.min(Rt.reachMax,Rt.reach+Rt.reachPerPx*St);kt=go(Ce,Ae,Rt.resistance),ii=go(Q,Ae,Rt.resistance),D>0&&(K.driftX+=((ge.x-yt.lastX)/D-K.driftX)*Math.min(1,D*Rt.driftIn),K.driftY+=((ge.y-yt.lastY)/D-K.driftY)*Math.min(1,D*Rt.driftIn)),yt.lastX=ge.x,yt.lastY=ge.y}else K.driftX=Math.abs(K.driftX)<1?0:K.driftX*Math.exp(-D*Rt.driftOut),K.driftY=Math.abs(K.driftY)<1?0:K.driftY*Math.exp(-D*Rt.driftOut);const Vn=yt?{omega:2*Math.PI/(Rt.follow+Rt.followPerPx*yt.size),zeta:1}:{omega:2*Math.PI/Rt.release,zeta:1-Rt.releaseBounce},_i=Jn(K.x,kt,Vn,D),A=Jn(K.y,ii,Vn,D),G=$t?Rt.smallStretchMax:Rt.stretchMax,q=(ge,Ce,Q)=>Math.min(G,Rt.stretch*Math.abs(ge.x)/Ce+Rt.stretchPerSpeed*Math.abs(ge.v)+Rt.stretchPerDrift*Math.abs(Q)),$=q(K.x,zt,K.driftX),Y=q(K.y,Xt,K.driftY);pe=(1+$)/Math.sqrt(1+Y),Ue=(1+Y)/Math.sqrt(1+$),Ze=!!yt||_i||A||K.driftX!==0||K.driftY!==0}const Oe=Math.abs(K.x.x)>.01||Math.abs(K.y.x)>.01,ze=`${K.x.x.toFixed(3)}px`,Qe=`${K.y.x.toFixed(3)}px`,ke=Oe?K.own?`calc(${K.own[0]} + ${ze}) calc(${K.own[1]??"0px"} + ${Qe})`:`${ze} ${Qe}`:"",mt=C.grow??1,Mt=Math.abs(pe-1)<1e-4&&Math.abs(Ue-1)<1e-4,Tt=Mt?mt===1?"":mt.toFixed(4):`${(mt*pe).toFixed(5)} ${(mt*Ue).toFixed(5)}`;(ke!==K.moved||Tt!==K.scaled)&&(Ze=!0),ke!==K.moved&&(j.style.translate=K.moved=ke),Tt!==K.scaled&&(j.style.scale=K.scaled=Tt);const Qt=C.pulled??(C.pulled={x:0,y:0,sx:1,sy:1});return Qt.x=Oe?K.x.x:0,Qt.y=Oe?K.y.x:0,Qt.sx=Mt?1:pe,Qt.sy=Mt?1:Ue,Ze},De=C=>{const D=ee.x-C.screenX,te=ee.y-C.screenY,ie=Math.hypot(D,te),j=C.cursorLight?ee.mix:0;return{aim:j>0&&ie>.5?Math.round(Math.atan2(te,D)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:j}},Ke=(C,D)=>{const te=D.pointerLight!==!1?pt(C.glow.x):0;if(te<=0)return null;const ie=.2126*D.surface[0]+.7152*D.surface[1]+.0722*D.surface[2],j=C.onBlob&&C.blob?Math.max(C.blob.hx,C.blob.hy):Math.max(D.hx,D.hy),K=pt(xn.size*2*j,xn.sizeMin,Math.max(xn.sizeMin,xn.sizeMax));return[C.x,C.y,K,te*pt(Mn(xn.strengthDark,xn.strength,vr(.25,.6,ie)))]},st=4,Fe=Array.from({length:st},(C,D)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(te=>`${te}[${D}]`)),L=Array.from({length:st},(C,D)=>`uNearPair[${D}]`),S=Fe[0].length*4+2,V=C=>C.refraction?C.strength*Math.max(0,C.tune?.mirror??1)*pt((1-C.refraction.frost)/.4):0,ce=C=>{const D=C.reflection?pt(C.reflection.height*gt.reach,gt.reachMin,Math.max(gt.reachMin,gt.reachMax)):0;return{deep:Math.max(.01,gt.depth)*Math.max(1,Math.min(C.hx,C.hy,D||1/0)),reach:V(C)>0&&C.reflection?D:0,soft:Math.max(0,gt.soft)*D}},de=new Map;let se=new Set,Ne=!1;const Ee=(C,D)=>{const te=ve(C);if(!te||!D||D.width<2||D.height<2)return null;const ie=D.scale&&D.scale>0?D.scale:1,j=Math.max(0,Math.min(D.radius,D.hx-.5,D.hy-.5)),K=D.refraction?(D.band??0)*D.unit:0;return{v:C,m:D,host:te,g:ie,sx:D.screenX,sy:D.screenY,x:D.screenX+D.bodyX*ie,y:D.screenY,hx:Math.max(D.hx,.5*D.unit)*ie,hy:Math.max(D.hy,.5*D.unit)*ie,r:j*ie,fr:Math.min(Math.max(j,K),Math.max(0,Math.min(D.hx,D.hy)-.5))*ie,rest:gu*D.unit*ie,du:D.unit*ie}},je=(C,D,te,ie,j)=>{const K=1/C.du,pe=D.m,Ue=pe.refraction,Ze=pe.border?Math.max(0,pe.borderWidth??1):0,Oe=pe.border??pe.color;j.push((D.x-C.sx)*K,(D.y-C.sy)*K,D.hx*K,D.hy*K),j.push(D.r*K,D.fr*K,Math.max(te*K,.001),Math.max(pe.bevel,2)*D.du*K),j.push(pe.color[0],pe.color[1],pe.color[2],Ue?pt(Ue.frost):0),j.push(Oe[0],Oe[1],Oe[2],Ze>0?pt(pe.borderAlpha??1):0),j.push((Ue?.refract??0)*D.du*K,Ue?1:0,Ze*D.g*K,De(pe).aim),j.push(pe.shadow*pe.strength,pe.shadowSoftness*D.du*K,pe.shadowOffset*D.du*K,D.du*K);const ze=ce(pe),Qe=V(C.m);j.push(ze.deep*D.g*K,ze.reach*D.g*K,ze.soft*D.g*K,Qe>0?V(pe)/Qe:0);const ke=pe.glow??Xe(D.v);ke?j.push((D.sx+ke.x*D.g-C.sx)*K,(D.sy+ke.y*D.g-C.sy)*K,ke.r*D.g*K,Math.max(0,ke.amount)):j.push(0,0,1,0);const mt=ae.get(D.v),Mt=mt?Ke(mt,pe):null;Mt?j.push((D.sx+Mt[0]*D.g-C.sx)*K,(D.sy+Mt[1]*D.g-C.sy)*K,Mt[2]*D.g*K,Mt[3]):j.push(0,0,1,0),j.push(C.host.compareDocumentPosition(D.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,ie)},$e=C=>{const D=[],te=new Set;for(const pe of P){if(pe.button!==!0||!pe.visible)continue;te.add(pe);let Ue=C.get(pe);Ue===void 0&&C.set(pe,Ue=pe.lens(!1));const Ze=Ee(pe,Ue);Ze&&D.push(Ze)}se=te;const ie=new Set,j=new Set,K=new Set;for(const pe of D){const Ue=[];for(const ke of D){if(ke===pe||pe.host.contains(ke.host)||ke.host.contains(pe.host))continue;const mt=mu(Math.min(pe.rest,ke.rest));if(mt<=0)continue;const Mt=Math.max(Math.abs(ke.x-pe.x)-pe.hx-ke.hx,Math.abs(ke.y-pe.y)-pe.hy-ke.hy),Tt=mt*(1-vr(.5,1,Mt/mt));Tt>.05&&Ue.push({b:ke,gap:Mt,k:Tt,join:(1-vr(mt/4,mt/2,Mt))*pt(mi.light)})}Ue.sort((ke,mt)=>ke.gap-mt.gap);const Ze=[],Oe=[];for(const{b:ke,k:mt,join:Mt}of Ue.slice(0,st))je(pe,ke,mt,Mt,Ze),Oe.push(ke.host);const ze=de.get(pe.v);((ze?.length??0)!==Ze.length||Ze.some((ke,mt)=>ke!==ze[mt]))&&ie.add(pe.v),Ze.length?(de.set(pe.v,Ze),K.add(pe.v)):de.delete(pe.v);const Qe=pe.v.near??[];(Qe.length!==Oe.length||Oe.some(ke=>!Qe.includes(ke)))&&(pe.v.near=Oe.length?Oe:void 0,j.add(pe.v))}for(const pe of[...de.keys()])K.has(pe)||(de.delete(pe),ie.add(pe));return{changed:ie,regrouped:j}},me=(C,D,te,ie)=>{const j=ie!==void 0?ie:C.lens(D);let K=z.get(C);if(K||z.set(C,K={sent:[],box:""}),!j||j.width<2||j.height<2){C.ctx.clearRect(0,0,C.canvas.width,C.canvas.height),K.sent.length=0;return}const pe=`${j.left}|${j.top}|${j.width}|${j.height}`;if(pe!==K.box){K.box=pe;const Q=C.canvas.style;Q.left=`${j.left}px`,Q.top=`${j.top}px`,Q.width=`${j.width}px`,Q.height=`${j.height}px`}const Ue=Math.min(window.devicePixelRatio||1,3),Ze=Math.max(2,Math.round(j.width*Ue)),Oe=Math.max(2,Math.round(j.height*Ue));(C.canvas.width!==Ze||C.canvas.height!==Oe)&&(C.canvas.width=Ze,C.canvas.height=Oe,K.sent.length=0),(n.width<Ze||n.height<Oe)&&(n.width=Math.max(n.width,Ze),n.height=Math.max(n.height,Oe)),e.viewport(0,0,Ze,Oe);const ze=j.unit,Qe=j.refraction;let ke=!0;if(Qe){let Q=h.get(C);Q||h.set(C,Q={back:l(!0),front:l(!1),w:0,h:0,at:0});const Ae=performance.now(),Pe=Q.w===Ze&&Q.h===Oe,We=Qe.paint.length>1;if(ke=!te&&Pe&&Ae-Q.at<w,e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,Q.back),!ke){for(const Ye of We?[c,u]:[c])(Ye.canvas.width!==Ze||Ye.canvas.height!==Oe)&&(Ye.canvas.width=Ze,Ye.canvas.height=Oe),Ye.ctx.setTransform(1,0,0,1,0,0),Ye.ctx.clearRect(0,0,Ze,Oe),Ye.ctx.setTransform(Ue,0,0,Ue,0,0);ke=Qe.paint(c.ctx,u.ctx)===!1&&Pe}ke||(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,c.canvas),e.generateMipmap(e.TEXTURE_2D)),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,We?Q.front:y.front),ke||(We&&e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,u.canvas),Q.w=Ze,Q.h=Oe,Q.at=Ae)}else e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,y.back),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,y.front);_.length=0;const mt=Qe?pt((1-Qe.frost)/.4):0,Mt=j.strength*Math.max(0,j.tune?.mirror??1)*mt,Tt=Mt>0?j.reflection:void 0;if(D&&j.reflection&&!Tt){const Q=g.get(C);Q&&(Q.due=!0)}if(e.activeTexture(e.TEXTURE2),Tt){let Q=g.get(C);Q||g.set(C,Q={tex:l(!0),w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});const Ae=Q,Pe=pt(Tt.height*gt.reach,gt.reachMin,Math.max(gt.reachMin,gt.reachMax)),We=Math.max(2,Math.ceil((j.width+2*Pe)*M)),Ye=Math.max(2,Math.ceil((j.height+2*Pe)*M)),Ge=performance.now();if(e.bindTexture(e.TEXTURE_2D,Q.tex),(D||Tt.live&&te||Q.w!==We||Q.h!==Ye||Q.reach!==Pe)&&(Q.due=!0),Q.due&&Q.w&&E&&!Tt.live&&Ge-Q.at<p)Q.busy=!0;else if(Q.due&&Q.w&&Ge-Q.at<m)Q.timer||(Q.timer=window.setTimeout(()=>{Ae.timer=0,g.get(C)===Ae&&(C.repaint=!0,Me())},m-(Ge-Q.at)));else if(Q.due){Q.due=!1,(d.canvas.width!==We||d.canvas.height!==Ye)&&(d.canvas.width=We,d.canvas.height=Ye);const lt=d.ctx;lt.setTransform(1,0,0,1,0,0),lt.clearRect(0,0,We,Ye),lt.setTransform(M,0,0,M,Pe*M,Pe*M),Tt.paint(lt,Pe),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,d.canvas),e.generateMipmap(e.TEXTURE_2D),Q.w=We,Q.h=Ye,Q.at=Ge,Q.left=j.left,Q.top=j.top,Q.reach=Pe,f.push(Q),ke=!1}v("uAroundBox",(Q.left-j.left-Q.reach)/ze,(Q.top-j.top-Q.reach)/ze,Q.w/M/ze,Q.h/M/ze),v("uAroundScale",M*ze),v("uReach",Pe/ze)}else e.bindTexture(e.TEXTURE_2D,y.back),v("uAroundBox",0,0,1,1),v("uAroundScale",1),v("uReach",0);v("uTextured",Qe?1:0),v("uRefract",Qe?.refract??0),v("uMag",Qe?.magnify??0),v("uDisp",Qe?.dispersion??0),v("uLabelPress",Qe?.labelPress??0),v("uRestInk",...Qe?.restInk??[1,1,1]),v("uBlurCenter",Qe?.blurCenter??0),v("uBlurEdge",Qe?.blurEdge??0),v("uBlurShift",Math.log2(Math.max(ze*Ue/2.27,.001))),v("uFrost",Qe?.frost??0),v("uFrostBlur",Math.max(0,Qe?.blur??0)/ze),v("uFrostMix",pt(Qe?.blurMix??1));const Qt=Math.max(0,Qe?.radial??0);v("uRadial",Qt*window.innerWidth/ze,Qt*window.innerHeight/ze),v("uCssPx",1/ze),v("uSize",Ze,Oe),v("uUnit",ze*Ue),v("uDevicePx",1/(ze*Ue)),v("uCenter",j.cx/ze,j.cy/ze),v("uHalf",Math.max(j.hx/ze,.5),Math.max(j.hy/ze,.5));const zt=Math.max(0,Math.min(j.radius,j.hx-.5,j.hy-.5)/ze);v("uRadius",zt);const Xt=Qe?j.band??0:0;v("uBand",Xt),v("uFieldRadius",Math.min(Math.max(zt,Xt),Math.max(0,(Math.min(j.hx,j.hy)-.5)/ze))),v("uBodyX",j.bodyX/ze),v("uDrop",(j.droplet?.x??0)/ze,(j.droplet?.r??0)/ze,(j.droplet?.k??0)/ze);const St=j.blob;v("uBlob",(St?.x??0)/ze,(St?.y??0)/ze,(St?.hx??0)/ze,(St?.hy??0)/ze),v("uBlobShape",(St?.r??0)/ze,(St?.k??0)/ze),v("uBlobNeck",(St?.neck?.x??0)/ze,(St?.neck?.w??0)/ze),v("uBlobFade",St?.fade?.amount??0,St?.fade?.reach??.5);const $t=St?.material;v("uBlobMat",pt($t?.frost??0),Math.max(0,$t?.blur??0)/ze,Math.max(.05,$t?.bendCurve??1.6),.35*Math.max(.05,$t?.bendDepth??1)),v("uBlobLine",Math.max(0,$t?.borderWidth??0)/ze,pt($t?.borderAlpha??0),$t?1:0),v("uBevel",Math.max(j.bevel,2));const kt=j.tune??{};v("uRim",.55*j.strength*(kt.rim??1)),v("uCaustic",.08*j.strength*(kt.caustic??1)),v("uInner",.1*j.strength*(kt.inner??1)),v("uTopRefl",.3*j.strength*(kt.reflection??1)),v("uTopBase",.02*j.strength*(kt.reflection??1)),v("uRimWidth",Math.max(.05,kt.rimWidth??1)),v("uFresnel",.02*(kt.fresnel??1));const ii=j.reflection?pt(j.reflection.height*gt.reach,gt.reachMin,Math.max(gt.reachMin,gt.reachMax)):0,yt=Math.max(.01,gt.depth)*Math.max(1,Math.min(j.hx,j.hy,ii||1/0))/ze;v("uMirror",pt(gt.line)*Mt,gt.band*Mt,yt,pt(gt.dim)),v("uSoft",Math.max(0,gt.soft)*ii/ze);const Vn=Math.max(gt.near+gt.mid+gt.far,.001);v("uSeen",gt.near/Vn,gt.mid/Vn,gt.far/Vn,Math.max(0,gt.gain)),v("uBounce",Math.max(0,gt.bounce),pt(gt.tint)*mt),v("uFall",Math.max(.05,gt.fall)),v("uBendCurve",Math.max(.05,kt.bendCurve??1.6)),v("uEdgeBand",.35*Math.max(.05,kt.bendDepth??1)),v("uSaturation",Math.max(0,kt.saturation??1)),v("uFrostEdge",Math.max(.05,kt.frostEdge??1)),v("uShadow",j.shadow*j.strength),v("uShadowSoft",j.shadowSoftness),v("uShadowOffset",j.shadowOffset),v("uSurface",...j.surface),v("uColor",...j.color),v("uRestingAlpha",j.restingAlpha??1),v("uEdgeClear",j.edgeClear),v("uBorder",...j.border??j.color),v("uBorderWidth",j.border?Math.max(0,j.borderWidth??1)/ze:0),v("uBorderAlpha",pt(j.borderAlpha??1));const{aim:_i,mix:A}=De(j);v("uLightDir",Math.cos(_i),Math.sin(_i)),v("uLightMix",A);const G=j.glow??Xe(C);v("uGlow",(G?.x??0)/ze,(G?.y??0)/ze,(G?.r??0)/ze,Math.max(0,G?.amount??0)),v("uGlowHalo",G?.halo?G.halo.around==="blob"&&St?2:1:0,pt(G?.halo?.amount??0)),v("uGlowBlob",pt(G?.blob??1));let q=ae.get(C);const $=j.lightOf&&j.lightOf!==C?ae.get(j.lightOf):void 0;if($)q={...$,x:$.x+$.sx-$.bodyX-j.screenX,y:$.y+$.sy-j.screenY};else if(j.pointerLight!==!1){if(!q){const Ae=ve(C);q={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ae&&getComputedStyle(Ae).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},ae.set(C,q)}q.sx=j.screenX+j.bodyX,q.sy=j.screenY,q.hx=j.hx,q.hy=j.hy,q.bodyX=j.bodyX,q.blob=St?{x:St.x,y:St.y,hx:St.hx,hy:St.hy}:null;const Q=q.press||J.id!==-1&&le(C,q)&&B(C);Q!==q.press&&(he=!0,Q&&(q.x=J.x-j.screenX,q.y=J.y-j.screenY,q.onBlob=fe(q)&&(Math.abs(J.x-q.sx)>q.hx||Math.abs(J.y-q.sy)>q.hy))),q.press=Q}const Y=q?Ke(q,j):null;Y?v("uLight",Y[0]/ze,Y[1]/ze,Y[2]/ze,Y[3]):v("uLight",0,0,1,0);const ge=C.button===!0&&mi.on?de.get(C):void 0,Ce=ge?Math.min(st,ge.length/S):0;v("uNearCount",Ce),Ce&&v("uNearFade",Math.max(.01,mi.lightFade));for(let Q=0;Q<Ce;Q++){const Ae=Fe[Q];for(let Pe=0;Pe<Ae.length;Pe++){const We=Q*S+Pe*4;v(Ae[Pe],ge[We],ge[We+1],ge[We+2],ge[We+3])}v(L[Q],ge[Q*S+S-2],ge[Q*S+S-1])}ke&&K.sent.length===_.length&&_.every((Q,Ae)=>Q===K.sent[Ae])||(K.sent=_.slice(),e.drawArrays(e.TRIANGLES,0,3),C.ctx.clearRect(0,0,Ze,Oe),C.ctx.drawImage(n,0,n.height-Oe,Ze,Oe,0,0,Ze,Oe),C.drawn?.())};let _e=0,Ie=0;const Be=C=>{if(_e=0,F)return;const D=Ie?Math.min((C-Ie)/1e3,1/30):1/60;Ie=C;const te=k.matches,ie=ee.active&&!te?1:0,j=ee.mix;ee.mix+=(ie-ee.mix)*Math.min(1,D*6),Math.abs(ee.mix-ie)<.002&&(ee.mix=ie);const K=ee.moved||ee.mix!==j;ee.moved=!1;let pe=ee.mix!==ie;E=T||pe;const Ue=[];let Ze=Ne;Ne=!1;for(const Oe of P){const ze=Oe.step(D,te),Qe=I(Oe,D,te),ke=ze||Qe,mt=ne(Oe,D,te),Mt=rt(Oe,D,te),Tt=mt||Mt;(ke||Tt)&&(pe=E=!0);const Qt=Oe.button===!0;if(Qt&&Oe.visible!==se.has(Oe)&&(Ze=!0),!Oe.visible)continue;const zt=Oe.repaint===!0;if(ke||Tt||Oe.dirty||zt||K){const Xt=Oe.dirty;Oe.dirty=!1,Oe.repaint=!1,Qt?Ue.push({v:Oe,refresh:Xt,repaint:ke||Xt||zt}):me(Oe,Xt,ke||Xt||zt)}}if(Ue.length||Ze){const Oe=new Map;for(const ke of Ue)Oe.set(ke.v,ke.v.lens(ke.refresh));const{changed:ze,regrouped:Qe}=$e(Oe);for(const ke of Ue)me(ke.v,ke.refresh,ke.repaint||Qe.has(ke.v),Oe.get(ke.v));for(const ke of ze)ke.visible&&!Ue.some(mt=>mt.v===ke)&&me(ke,!1,Qe.has(ke),Oe.get(ke))}if(he&&(pe=!0),he=!1,pe)for(const Oe of f)Oe.busy=!0;if(f.length=0,T=pe,pe)Me();else{_e||(Ie=0);let Oe=!1;for(const[ze,Qe]of g)Qe.busy&&(Qe.busy=!1,Qe.due=!0,Qe.at=0,ze.repaint=!0,Oe=!0);Oe&&Me()}},Me=()=>{!_e&&!F&&(_e=requestAnimationFrame(Be))},et=()=>{for(const C of P)C.dirty=!0;Me()};window.addEventListener("pointermove",C=>{C.pointerType==="mouse"&&(ee.x=C.clientX,ee.y=C.clientY,ee.active=!0,ee.moved=!0,Me())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ee.active=!1,ee.moved=!0,Me()}),window.addEventListener("pointerdown",C=>{if(C.button!==0||k.matches||!(C.target instanceof Node)||hs.has(C))return;let D=null,te=null;for(const K of P){const pe=ve(K);if(!(K.pull!==!0||!pe||!pe.contains(C.target)||pe.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ve.get(K)?.by)return;(!te||te.contains(pe))&&(D=K,te=pe)}}if(!D||!te)return;const ie=Je(D);if(!ie.moved){const K=getComputedStyle(te).translate;ie.own=!K||K==="none"?null:K.split(" ")}const j=qe(te,ie);ie.by={id:C.pointerId,x:C.clientX,y:C.clientY,nowX:C.clientX,nowY:C.clientY,cx:j.x,cy:j.y,lastX:j.x,lastY:j.y,size:Math.max(te.offsetWidth,te.offsetHeight)},ie.driftX=ie.driftY=0,D.held=!0,Me()},{passive:!0,capture:!0}),window.addEventListener("pointermove",C=>{for(const D of Ve.values())D.by?.id===C.pointerId&&(D.by.nowX=C.clientX,D.by.nowY=C.clientY,Me())},{passive:!0,capture:!0});const O=C=>{for(const[D,te]of Ve)te.by?.id===C.pointerId&&(ft(D,te),Me())};window.addEventListener("pointerup",O,{passive:!0,capture:!0}),window.addEventListener("pointercancel",O,{passive:!0,capture:!0});const be=()=>{ee.moved=!0,Me()};window.addEventListener("pointermove",C=>{C.pointerId===J.id&&(J.x=C.clientX,J.y=C.clientY,J.over=C.target,be())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",C=>{C.button!==0||hs.has(C)||(J.x=C.clientX,J.y=C.clientY,J.over=C.target,J.id=C.pointerId,be())},{passive:!0,capture:!0});const Se=C=>{if(C.pointerId===J.id){J.id=-1;for(const D of ae.values())D.press=!1;be()}};window.addEventListener("pointerup",Se,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Se,{passive:!0,capture:!0}),window.addEventListener("pointerdown",C=>{if(C.button!==0||hs.has(C)||!(C.target instanceof Node))return;const D=C.target instanceof Element?C.target.closest(ue):null,te=D&&!D.matches('[data-disabled], [aria-disabled="true"]')?D:null;let ie=null,j=null;for(const pe of P){const Ue=ve(pe);!Ue||Ue.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(pe.button===!0?!(pe.pressArea??Ue).contains(C.target):!te||pe.choices===!1||!pe.visible||!Ue.contains(te))||(!j||j.contains(Ue))&&(ie=pe,j=Ue)}const K=ie&&Te(ie,C.clientX,C.clientY,ie.button===!0?void 0:te??void 0);K&&(K.by=C.pointerId)},{passive:!0,capture:!0});const Le=C=>{for(const D of we.values())D.by===C.pointerId&&(D.by=-1,Me())};window.addEventListener("pointerup",Le,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Le,{passive:!0,capture:!0});const xe=C=>{if(C.key!==" "&&C.key!=="Enter")return;const D=C.type==="keydown";if(D&&C.repeat)return;if(!D){for(const Ue of we.values())Ue.key=!1;return Me()}const te=document.activeElement;if(!te)return;const ie=te.closest(ue),j=ie&&!ie.matches('[data-disabled], [aria-disabled="true"]')?ie:null;let K=null,pe=null;for(const Ue of P){const Ze=ve(Ue);if(!(!Ze||Ze.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(Ue.button===!0){if(!te.contains(Ue.canvas))continue;const Oe=Te(Ue);Oe&&(Oe.key=!0)}else j&&Ue.choices!==!1&&Ue.visible&&Ze.contains(j)&&(!pe||pe.contains(Ze))&&(K=Ue,pe=Ze)}if(K&&j){const Ue=j.getBoundingClientRect(),Ze=Te(K,Ue.left+Ue.width/2,Ue.top+Ue.height/2,j);Ze&&(Ze.key=!0)}Me()};window.addEventListener("keydown",xe,!0),window.addEventListener("keyup",xe,!0),window.addEventListener("focusout",()=>{for(const C of we.values())C.key=!1;Me()},!0);const re=C=>{if(C.key!==" "&&C.key!=="Enter")return;const D=C.type==="keydown";if(D&&C.repeat)return;const te=document.activeElement;for(const[ie,j]of ae){const K=D&&!j.free&&!!te&&te.contains(ie.canvas);K&&!j.key&&!j.press&&(j.x=j.bodyX,j.y=0),j.key=K}Me()};return window.addEventListener("keydown",re,!0),window.addEventListener("keyup",re,!0),window.addEventListener("focusout",()=>{for(const C of ae.values())C.key=!1;Me()},!0),new MutationObserver(et).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(et).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",et),window.addEventListener("resize",et,{passive:!0}),n.addEventListener("webglcontextlost",()=>{F=!0;for(const C of P)C.lost(),C.ctx.clearRect(0,0,C.canvas.width,C.canvas.height);for(const[C,D]of Ve){const te=ve(C);C.held=!1,te&&D.moved&&(te.style.translate=""),te&&D.scaled&&(te.style.scale="")}Ve.clear(),jr=void 0}),{add:C=>{P.add(C),Ne=!0,Me()},remove:C=>{P.delete(C),ae.delete(C),we.delete(C),C.button===!0&&(Ne=!0,Me()),de.delete(C),se.delete(C),C.near=void 0;const D=Ve.get(C);if(D){Ve.delete(C),C.held=!1;const j=ve(C);j&&D.moved&&(j.style.translate=""),j&&D.scaled&&(j.style.scale="")}const te=g.get(C);te&&(g.delete(C),clearTimeout(te.timer),e.deleteTexture(te.tex));const ie=h.get(C);ie&&(h.delete(C),e.deleteTexture(ie.back),e.deleteTexture(ie.front))},wake:Me,resolveColor:oe}}let jr;function Rl(){return typeof window>"u"?null:(jr===void 0&&(jr=vu()),jr)}function Cl(n,e,{restingAlpha:t=0,restInk:i,labelPress:r=0}={}){return{bevel:Mn(80*.42,62*.9,n),shadow:.12*Mn(.55,1,n),shadowSoftness:34*.9*Mn(.6,1,n),shadowOffset:22*.9*Mn(.5,1,n),strength:n,color:[1,1,1],surface:[.77,.73,.68],restingAlpha:t,edgeClear:0,refraction:{paint:e,restInk:i,labelPress:r,refract:Mn(6,37,n)*.9*Mn(.06,1,n),magnify:.12*n,dispersion:.12*n,blurCenter:Mn(4,.35,n),blurEdge:Mn(4,2.2,n),frost:1-n}}}function Mu(n,e,{enabled:t=!0,onLost:i,directionalDrag:r=!1,immediateReducedMotion:s=!1,backdropTint:a,restingAlpha:o=.2,matchLabelOpacity:l=!1,restingLabelColor:c}={}){const u=n.parentElement,h=[...u.querySelectorAll('[role="tab"]')],d=()=>h.findIndex(fe=>fe.getAttribute("aria-selected")==="true"),f=t?Rl():null,g=new AbortController,M={signal:g.signal},m={x:d(),v:0},p={x:0,v:0},E={x:0,v:0},T={omega:30,zeta:1},y=32,w=64,R=document.createElement("canvas");let b,_=!1,v=!1,z=0,P=0,k;function F(){e?.(fe=>{if(g.signal.aborted||!u.isConnected)return;const le=u.getBoundingClientRect(),B=fe.getBoundingClientRect();if(!le.width||!B.width||!B.height)return;const ne=fe.width/B.width,ue=fe.height/B.height;R.width=Math.round((le.width+2*w)*ne),R.height=Math.round((le.height+2*w)*ue),R.getContext("2d").drawImage(fe,(le.left-B.left-w)*ne,(le.top-B.top-w)*ue,R.width,R.height,0,0,R.width,R.height),H()})}function W(fe){const le=u.clientWidth,B=u.clientHeight;R.width&&R.height&&fe.drawImage(R,y-w,y-w,le+2*w,B+2*w),fe.fillStyle=getComputedStyle(u).backgroundColor,fe.beginPath(),fe.roundRect(y,y,le,B,B/2),fe.fill()}function X(fe,le){const{width:B,height:ne}=fe.canvas;if(z===B&&P===ne)return!1;W(fe),a&&(fe.fillStyle=a,fe.fillRect(0,0,u.clientWidth+y*2,u.clientHeight+y*2));const ue=getComputedStyle(h[0]);le.font=`${ue.fontWeight} ${ue.fontSize} ${ue.fontFamily}`,le.textAlign="center";const we=le.measureText("Ag"),ye=(we.fontBoundingBoxAscent-we.fontBoundingBoxDescent)/2;le.save();for(const Te of h){const rt=y+Te.offsetLeft+Te.offsetWidth/2,Xe=y+Te.offsetTop+Te.offsetHeight/2;l&&(le.globalAlpha=Te.getAttribute("aria-selected")==="true"?1:.8),le.fillText(Te.querySelector(".tab-title").textContent,rt,Xe+ye)}le.restore(),z=B,P=ne}function H(){z=0,c&&(k=f?.resolveColor(c()).slice(0,3)),N()}function N(){he.dirty=!0,f?.wake()}function oe(fe){const le=h[0].getBoundingClientRect();return pt((fe-le.left-le.width/2)/le.width)}u.addEventListener("pointerdown",fe=>{const le=fe.target.closest("button");!fe.isPrimary||fe.button!==0||!le||(_=!1,b={id:fe.pointerId,start:fe.clientX,startY:fe.clientY,pressedIndex:h.indexOf(le),value:null,axis:null},le.setPointerCapture(fe.pointerId),v=!0,F(),N())},M);function ee(fe){if(b?.id===fe.pointerId){if(r&&!b.axis){const le=Math.abs(fe.clientX-b.start),B=Math.abs(fe.clientY-b.startY);if(Math.max(le,B)<4)return;b.axis=le>B?"x":"y"}if(b.axis==="y"||Math.abs(fe.clientX-b.start)<4&&b.value===null){N();return}b.value=oe(fe.clientX),N()}}u.addEventListener("pointermove",ee,M);function J(fe){if(b?.id!==fe.pointerId)return;r&&fe.type==="pointerup"&&ee(fe);const le=fe.type==="pointerup"&&b.value!==null;r&&(_=fe.type!=="pointerup"||b.axis==="y"),b=null,le&&(_=!0,h[Math.round(oe(fe.clientX))].click()),N()}for(const fe of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(fe,J,M);u.addEventListener("click",fe=>{_&&fe.isTrusted&&fe.detail&&(_=!1,fe.stopImmediatePropagation())},{...M,capture:!0}),window.addEventListener("blur",()=>{b&&(b=null,_=!0,N())},M);function ae(){u.removeAttribute("data-glass-moving"),u.style.removeProperty("--lens-position"),u.style.removeProperty("--lens-mix")}const he={canvas:n,ctx:n.getContext("2d"),dirty:!0,visible:!0,step(fe,le){if(!v)return!1;if(le&&s)return Object.assign(m,{x:d(),v:0}),Object.assign(p,{x:0,v:0}),Object.assign(E,{x:0,v:0}),v=!1,ae(),!1;const B=!!(b&&b.axis!=="y"),ne=B?b.value??b.pressedIndex:d(),ue=!le&&Jn(m,ne,b?.value!=null?ds.drag:ds.slide,fe);le&&Object.assign(m,{x:ne,v:0});const we=B||Math.abs(m.x-ne)>.06,ye=!le&&Jn(p,we?1:0,ds.press,fe);le&&Object.assign(p,{x:Number(we),v:0});const Te=!le&&Jn(E,Number(B),T,fe);return le&&Object.assign(E,{x:Number(B),v:0}),!b&&!ue&&!ye&&!Te&&(v=!1,ae(),he.dirty=!0),ue||ye||Te},lens(){if(!v)return null;const fe=u.getBoundingClientRect(),le=h[0],B=le.clientWidth,ne=le.clientHeight,ue=ne/80;if(!B||!ne)return null;const we=pt(p.x,-.12,1.15),ye=pt(we),Te=B*(.5+m.x),rt=B/2*(1+.12*we),Xe=ne/2+12*we;u.style.setProperty("--lens-position",m.x),u.style.setProperty("--lens-mix",ye);const Ve=le.offsetLeft+Te,Je=le.offsetTop+ne/2;return{left:-y,top:-y,width:u.clientWidth+y*2,height:u.clientHeight+y*2,cx:y+Ve,cy:y+Je,hx:rt,hy:Xe,radius:999,unit:ue,bodyX:0,screenX:fe.left+Ve,screenY:fe.top+Je,cursorLight:!0,pointerLight:!0,...Cl(ye,X,{restingAlpha:o,restInk:k,labelPress:Math.min(ye,E.x)}),reflection:{height:ne,paint:W}}},drawn(){u.setAttribute("data-glass-moving","")},lost(){v=!1,ae(),i?.()}};f?.add(he),document.fonts.ready.then(()=>{g.signal.aborted||H()});const ve=new ResizeObserver(F);return ve.observe(u),{available:!!f,refresh(){H(),F()},sync(){f&&!v&&u.style.setProperty("--lens-position",m.x),v=!0,l?H():N()},dispose(){g.abort(),ve.disconnect(),f?.remove(he),ae()}}}const Pl=U.createContext({});function ji({glass:n,theme:e}){const{source:t}=U.useContext(Pl),i=n?t?"liquid":"glass":"solid";return{material:i,lightInk:i==="glass"||e==="dark"}}function Su({children:n,glass:e,theme:t}){const{material:i}=ji({glass:e,theme:t});return x.jsxs("div",{className:"zx-switch-card","data-material":i,"data-theme":t,children:[i==="liquid"&&x.jsx(pr,{radius:24,theme:t}),n]})}function Ll(n,e){const t=n.getBoundingClientRect(),i=n.querySelector(":scope > .zx-liquid-panel[data-live=true] > canvas");if(i)return{image:i,rect:i.getBoundingClientRect()};const r=getComputedStyle(n).backgroundColor,s=n.closest("[data-zui-stage]"),a=s&&n.closest("[data-material]")?.dataset.material==="glass"?getComputedStyle(s).backgroundImage.match(/rgba?\([^)]+\)/g):null,o=window.devicePixelRatio,l=s?t.top-s.getBoundingClientRect().top:0,c=Math.round(n.clientWidth*o),u=Math.round(n.clientHeight*o),h=[c,u,r,a,l,s?.clientHeight].join("|");if(e.dataset.stamp!==h){e.width=c,e.height=u;const d=e.getContext("2d");if(a?.length===2&&s){const f=d.createLinearGradient(0,-l*o,0,(s.clientHeight-l)*o);f.addColorStop(0,a[0]),f.addColorStop(1,a[1]),d.fillStyle=f,d.fillRect(0,0,c,u)}d.fillStyle=r,d.fillRect(0,0,c,u),e.dataset.stamp=h}return{image:e,rect:t}}function Dl(n,e){const[t,i]=U.useState(0),[r,s]=U.useState("loading"),a=U.useRef(void 0),o=U.useRef(e);o.current=e;const l=U.useCallback(u=>{s(u),o.current?.(u)},[]),c=U.useCallback(()=>{l("unavailable"),clearTimeout(a.current),a.current=window.setTimeout(()=>i(u=>u+1),800)},[l]);return U.useLayoutEffect(()=>()=>clearTimeout(a.current),[n]),{generation:t,status:r,report:l,lost:c}}function pr({source:n,children:e,theme:t="light",radius:i=34,sampling:r=!0,live:s=!0,onLensStatus:a}){const o=U.useContext(Pl),l=n??o.source,c=U.useRef(null),{generation:u,status:h,report:d,lost:f}=Dl(r,a??o.onLensStatus);return U.useLayoutEffect(()=>{if(!r){d("off");return}if(!l){d("unavailable");return}const g=Rl(),M=c.current,m=M.parentElement,p=M.getContext("2d");if(!g||!p){d("unavailable");return}let E;const T=32,y={canvas:M,ctx:p,visible:!0,dirty:!0,choices:!1,step:(z,P)=>y.visible&&s&&!P,lens(){const z=l.current,P=m.getBoundingClientRect(),k=z?.getBoundingClientRect(),F=m.clientWidth,W=m.clientHeight;if(!z||!z.width||!z.height||!k?.width||!k.height||!F||!W||!P.width||!P.height)return E!==!1&&(E=!1,d("unavailable")),null;const X=H=>{const N=F/P.width,oe=W/P.height;H.drawImage(z,(k.left-P.left)*N+T,(k.top-P.top)*oe+T,k.width*N,k.height*oe),m.dataset.tint==="dark"&&(H.fillStyle="rgb(9 15 34 / 54%)",H.fillRect(0,0,F+T*2,W+T*2))};return{left:-T,top:-T,width:F+2*T,height:W+2*T,cx:T+F/2,cy:T+W/2,hx:F/2,hy:W/2,radius:Math.min(i,F/2,W/2),unit:1,bodyX:0,screenX:P.left+P.width/2,screenY:P.top+P.height/2,cursorLight:!0,pointerLight:!0,...Cl(1,X),reflection:{height:W,paint:X}}},drawn(){E||(E=!0,d("ready"))},lost:f},w=()=>{y.dirty=!0,g.wake()},R=new MutationObserver(w);R.observe(m,{attributes:!0,attributeFilter:["data-tint"]}),m.parentElement&&R.observe(m.parentElement,{attributes:!0,attributeFilter:["data-dock-side","style"]});const b=l.current;b?.addEventListener("zui-redraw",w);const _=new ResizeObserver(w);_.observe(m),b&&_.observe(b);const v=new IntersectionObserver(([z])=>{y.visible=z.isIntersecting,y.visible&&w()});return v.observe(m),window.addEventListener("scroll",w,!0),d("loading"),g.add(y),()=>{R.disconnect(),b?.removeEventListener("zui-redraw",w),_.disconnect(),v.disconnect(),window.removeEventListener("scroll",w,!0),g.remove(y)}},[l,i,r,s,u,f,d]),x.jsxs("div",{className:"zx-liquid-panel","data-surface":"liquid","data-tint":t,"data-live":h==="ready","data-status":h,style:{borderRadius:i},children:[x.jsx("canvas",{className:"zx-panel-lens","aria-hidden":"true",ref:c}),e]})}function bu({selected:n,onChange:e,labels:t,panels:i,label:r,source:s,theme:a,glass:o=!1,optics:l=!0,resetOnSwitch:c=!1,onLensStatus:u}){const h=U.useId(),{material:d}=ji({glass:o,theme:a}),f=U.useRef(null),g=U.useRef(null),M=U.useRef(null),m=U.useRef(n),{generation:p,status:E,report:T,lost:y}=Dl(l,u);U.useLayoutEffect(()=>{const R=g.current,b=R.parentElement,_=Mu(R,v=>{if(s?.current)return v(s.current);const z=f.current;v(Ll(z.parentElement,z).image)},{enabled:l,onLost:y,directionalDrag:!0,immediateReducedMotion:!0,backdropTint:"rgb(255 255 255 / 42%)",restingAlpha:0,matchLabelOpacity:!0,restingLabelColor:()=>getComputedStyle(b).color});return M.current=_,T(l?_.available?"ready":"unavailable":"off"),()=>{M.current=null,_.dispose()}},[s,l,p,y,T]),U.useLayoutEffect(()=>{M.current?.refresh()},[t[0],t[1],d,a]),U.useLayoutEffect(()=>{if(m.current===n)return;m.current=n,f.current.parentElement.querySelectorAll("[role=tabpanel]").forEach((b,_)=>{b.toggleAttribute("data-entering",_===n),c&&_===n&&(b.scrollTop=0)}),M.current?.sync()},[n,c]);function w(R){R!==n&&(e(R),g.current.parentElement.querySelectorAll("button")[R]?.focus({preventScroll:!0}))}return x.jsxs("div",{className:"zx-segments","data-material":d,"data-theme":a,children:[d==="liquid"&&x.jsx(pr,{radius:24,theme:a}),x.jsx("canvas",{className:"zx-tab-scene","aria-hidden":"true",ref:f}),x.jsxs("div",{className:"zx-tabs",role:"tablist","aria-label":r,children:[x.jsx("span",{className:"zx-thumb","data-glass-highlight":"","aria-hidden":"true"}),x.jsx("canvas",{className:"zx-tab-lens","data-live":E==="ready","aria-hidden":"true",ref:g}),[0,1].map(R=>x.jsx("button",{type:"button",role:"tab",id:h+R,"aria-controls":h+"p"+R,"aria-selected":R===n,tabIndex:R===n?0:-1,onClick:()=>w(R),onKeyDown:b=>{["ArrowLeft","ArrowRight","Home","End"].includes(b.key)&&(b.preventDefault(),w(b.key==="Home"?0:b.key==="End"||R===0?1:0))},children:x.jsx("span",{className:"tab-title",children:t[R]})},R))]}),i.map((R,b)=>x.jsx("article",{className:"zx-tab-panel",role:"tabpanel","aria-labelledby":h+b,id:h+"p"+b,hidden:n!==b,tabIndex:0,children:R},b))]})}const an=24/60,xo={w:18/an,h:18/an},_o={w:81*1.55,h:51*1.55},vo=20;function yu(n,e,t,i,r){const s=e.getBoundingClientRect(),a=r?.current;if(a&&a.width&&a.height){const c=a.getBoundingClientRect();n.drawImage(a,c.left-s.left,c.top-s.top,c.width,c.height)}else{const c=t.closest(".zx-panel")??t.parentElement,{image:u,rect:h}=Ll(c,i);u.width&&u.height&&n.drawImage(u,h.left-s.left,h.top-s.top,h.width,h.height)}const o=t.getBoundingClientRect(),l=getComputedStyle(t);n.fillStyle=l.backgroundColor,n.beginPath(),n.roundRect(o.left-s.left,o.top-s.top,o.width,o.height,parseFloat(l.borderRadius)),n.fill()}function Nl({label:n,ariaLabel:e,checked:t,onChange:i,source:r,compact:s,optics:a=!0,onLensStatus:o}){const l=U.useRef(null),c=U.useRef(null),u=U.useRef(null),h=U.useRef(null),d=U.useRef(null),f=U.useRef(null),g=U.useRef(!1),M=U.useRef(!1),m=U.useRef(o);U.useLayoutEffect(()=>{m.current=o,h.current?.invalidate()}),U.useEffect(()=>{const y=c.current,w=u.current,R=l.current;let b=!1,_=0,v=!1;const z=H=>{b||(w.dataset.live=String(H==="ready"),y.toggleAttribute("data-painted",H==="ready"),m.current?.(H))};function P(){d.current&&(M.current=!0),d.current=null,g.current=!1,f.current=null,h.current?.invalidate()}const k=document.createElement("canvas"),F={x:+(R.getAttribute("aria-checked")==="true"),v:0},W={x:0,v:0};async function X(){const{getGlassRuntime:H,stepSpring:N,PRESS:oe,pressedLens:ee,sliderOptics:J,scaleOptics:ae,drawTrack:he,saturate:ve}=await Nc(async()=>{const{getGlassRuntime:ue,stepSpring:we,PRESS:ye,pressedLens:Te,sliderOptics:rt,scaleOptics:Xe,drawTrack:Ve,saturate:Je}=await import("./switch-engine-qdU4wNsD.js");return{getGlassRuntime:ue,stepSpring:we,PRESS:ye,pressedLens:Te,sliderOptics:rt,scaleOptics:Xe,drawTrack:Ve,saturate:Je}},[],import.meta.url);if(b)return;const fe=await H();if(b)return;const le={...ae(J,_o.h/120),refraction:26,cornerRadius:999},B={width:44+120*an,height:240*an,unit:an,cursorLight:!0,lensOnly:!0,step(ue,we){const ye=f.current??+(R.getAttribute("aria-checked")==="true"),Te=!!d.current||g.current;let rt=!1,Xe=!1;if(we)F.x=ye,F.v=0,W.x=Number(Te),W.v=0;else{const Ve=f.current===null&&Math.abs(F.x-ye)>.08;rt=N(F,ye,f.current===null?15:40,f.current===null?.7:1,ue),Xe=N(W,Number(Te||Ve),oe.omega,oe.zeta,ue)}return y.style.setProperty("--switch-progress",String(ve(F.x))),y.toggleAttribute("data-lensing",Te||rt||Xe),rt||Xe||!!(Te&&r?.current&&!we)},draw(ue){yu(ue,w,R,k,r);const we=getComputedStyle(R);he(ue,{x:60*an,y:80*an,length:44,height:60*an,fillEnd:60*an+44,track:we.getPropertyValue("--switch-off").trim()||"#ffffff36",accent:we.getPropertyValue("--zx-selected").trim()||"#00BF6F",fillOpacity:ve(F.x)});const ye=ee(W.x,xo,_o,1,le),Te=60+3/an+xo.w/2+F.x*vo/an;return!v&&!_&&(_=requestAnimationFrame(()=>{if(_=0,b||w.width<=2)return;w.getContext("2d")?.getImageData(w.width*Te*an/B.width,w.height/3,1,1)?.data[3]&&(v=!0,z("ready"))})),{...ye,x:Te,y:80,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}},ne=await fe.createView(w,()=>B);b?ne.dispose():(h.current=ne,ne.invalidate())}return window.addEventListener("blur",P),z(a?"loading":"off"),a&&X().catch(H=>{b||(z("unavailable"),console.warn("Switch lens unavailable",H))}),()=>{b=!0,window.removeEventListener("blur",P),cancelAnimationFrame(_),h.current?.dispose(),h.current=null,y.removeAttribute("data-painted"),y.removeAttribute("data-lensing"),y.style.removeProperty("--switch-progress")}},[a,r]);function p(y){const w=d.current;if(!w||w.id!==y.pointerId)return 0;const R=y.clientX-w.x,b=y.clientY-w.y;return!w.axis&&Math.max(Math.abs(R),Math.abs(b))>=4&&(w.axis=Math.abs(R)>Math.abs(b)?"x":"y"),w.axis==="x"&&(f.current=Math.max(0,Math.min(1,w.start+R/vo)),h.current?.invalidate()),R}function E(y){const w=d.current;if(!w||w.id!==y.pointerId)return;const R=y.type==="pointerup",b=R?p(y):0;M.current=!R||!!w.axis,d.current=null,f.current=null,R&&w.axis==="x"&&(w.start?-b:b)>=6&&Number(t)===w.start&&i(!t),h.current?.invalidate()}function T(){g.current=!1,h.current?.invalidate()}return x.jsxs("button",{ref:l,type:"button",className:"zx-switch",role:"switch","aria-label":e??n,"aria-checked":t,"data-compact":s||void 0,onPointerDownCapture:()=>{d.current||(M.current=!1)},onClick:y=>{(!M.current||!y.detail&&!y.nativeEvent.pointerType)&&i(!t),M.current=!1},onKeyDown:y=>{(y.key===" "||y.key==="Enter")&&(y.repeat&&y.preventDefault(),g.current=!0,h.current?.invalidate())},onKeyUp:T,onBlur:T,children:[!s&&x.jsx("span",{children:n}),x.jsxs("span",{className:"zx-track",ref:c,"aria-hidden":"true",onPointerDown:y=>{!y.isPrimary||y.button!==0||d.current||(d.current={id:y.pointerId,x:y.clientX,y:y.clientY,start:Number(t)},y.currentTarget.setPointerCapture(y.pointerId),h.current?.invalidate())},onPointerMove:p,onPointerUp:E,onPointerCancel:E,onLostPointerCapture:E,children:[x.jsx("span",{className:"zx-knob"}),x.jsx("canvas",{ref:u})]})]})}function Il({label:n,onClick:e,disabled:t,theme:i}){return x.jsx("button",{type:"button",className:"zx-process-close","aria-label":n,onClick:e,"data-tone":i,disabled:t})}function Xr({label:n,onClick:e,icon:t,theme:i,disabled:r}){return x.jsxs("button",{type:"button",className:"zx-home-primary-button","data-tone":i,disabled:r,onClick:e,children:[t&&x.jsx("span",{className:"zx-home-primary-icon","aria-hidden":"true",children:t}),x.jsx("span",{children:n})]})}function Ul({src:n,alt:e="",crop:t}){return x.jsx("div",{className:"zx-dialog-artwork","data-artwork":t,children:x.jsx("img",{src:n,alt:e,draggable:!1})})}function Va({src:n,alt:e="",size:t="small",crop:i}){return x.jsx("span",{className:"zx-avatar","data-size":t,"data-crop":i,children:n&&x.jsx("img",{alt:e,src:n,draggable:!1})})}function Eu({label:n,icon:e,kind:t,onClick:i,disabled:r,theme:s}){return x.jsx("button",{type:"button",className:"zx-icon","data-icon":t,"data-tone":s,"aria-label":n,disabled:r,onClick:i,children:e})}function wu({items:n,value:e,onChange:t,label:i,theme:r}){const s=Math.max(0,n.findIndex(a=>a.id===e));return x.jsx("div",{className:"zx-album-sample-options",role:"radiogroup","aria-label":i,"data-tone":r,children:n.map((a,o)=>x.jsx("button",{type:"button",className:"zx-selection-ring",role:"radio","aria-checked":a.id===e,"data-selected":a.id===e,"aria-label":a.label,tabIndex:s===o?0:-1,onClick:()=>{e!==a.id&&t(a.id)},onKeyDown:l=>{const c=Ol(l.key,o,n.length);if(c===void 0)return;l.preventDefault();const u=l.currentTarget.parentElement.children[c];u.focus({preventScroll:!0}),u.click()},children:x.jsx("span",{className:"zx-selection-ring-content",children:a.content})},a.id))})}function Fl({src:n,selected:e,label:t,onClick:i,theme:r,disabled:s}){return x.jsx("button",{className:"zx-selection-ring zx-thumbnail","data-tone":r,type:"button","data-selected":e,"aria-pressed":e,"aria-label":t,onClick:i,disabled:s,children:x.jsx("span",{className:"zx-selection-ring-content",children:x.jsx("img",{alt:"",src:n||void 0,draggable:!1})})})}function Ol(n,e,t){switch(n){case"ArrowRight":case"ArrowDown":return(e+1)%t;case"ArrowLeft":case"ArrowUp":return(e+t-1)%t;case"Home":return 0;case"End":return t-1}}function Tu({member:n,open:e,expand:t,remove:i,icons:r,labels:s,lightInk:a}){const o=U.useId(),l=U.useRef(null),c=U.useRef(null),u=U.useRef(null),h=U.useRef(!1);function d(f){const g=u.current;if(!(!g||g.id!==f.pointerId)&&(u.current=null,!!g.dragging)){if(h.current=!0,f.type==="pointerup"){const M=g.x-f.clientX;t(g.start?M>-30:M>=30)}l.current.removeAttribute("data-dragging"),l.current.style.removeProperty("--reveal")}}return x.jsxs("div",{ref:l,className:"zx-member-item","data-open":e||void 0,onKeyDown:f=>{e&&f.key==="Escape"&&(f.stopPropagation(),f.preventDefault(),t(!1),c.current?.focus({preventScroll:!0}))},children:[x.jsxs("div",{className:"zx-member-row",onPointerDown:f=>{!f.isPrimary||f.button!==0||(h.current=!1,u.current={id:f.pointerId,x:f.clientX,y:f.clientY,start:Number(e),dragging:!1})},onPointerMove:f=>{const g=u.current;if(!g||g.id!==f.pointerId)return;const M=f.clientX-g.x,m=f.clientY-g.y;if(!g.dragging){if(Math.max(Math.abs(M),Math.abs(m))<6)return;if(Math.abs(m)>=Math.abs(M)){u.current=null;return}f.currentTarget.setPointerCapture(f.pointerId),g.start||t(!1),g.dragging=!0,l.current.dataset.dragging=""}l.current.style.setProperty("--reveal",String(Math.max(0,Math.min(1,g.start-M/60))))},onPointerLeave:()=>{u.current?.dragging||(u.current=null)},onPointerUp:d,onPointerCancel:d,onLostPointerCapture:d,onClickCapture:f=>{h.current&&f.detail&&(f.stopPropagation(),f.preventDefault()),h.current=!1},children:[x.jsxs("span",{className:"zx-member-identity",children:[x.jsx(Va,{src:n.avatar,crop:n.crop}),x.jsx("span",{children:n.name})]}),x.jsx("button",{ref:c,type:"button",className:"zx-icon","data-icon":"more","aria-expanded":e,"aria-controls":o,"aria-label":s.more(n.name),onClick:()=>t(!e),children:r?x.jsx("img",{alt:"",src:a&&r.moreGlass||r.more,draggable:!1}):"•••"})]}),x.jsx("div",{className:"zx-member-actions",children:x.jsx("button",{type:"button",id:o,className:"zx-icon","data-icon":"remove",inert:!e,"aria-label":s.remove(n.name),onClick:()=>{e&&i()},children:r?x.jsx("img",{alt:"",src:r.remove,draggable:!1}):"−"})})]})}function Au(n,e){const t=U.useRef(null),i=U.useRef(null),r=U.useRef(e);return U.useLayoutEffect(()=>{r.current=e}),U.useLayoutEffect(()=>{const s=t.current,a=s.parentElement,o=i.current,l=s.querySelector("header"),c=new AbortController,u=c.signal,h=()=>{const b=s.getBoundingClientRect();return b.left+b.width/2},d=n==="right"?"left":"right";let f,g=0,M,m=!1;const p='button,a,input,textarea,select,[role="button"],[contenteditable]';function E(){if(!f?.dragging)return;const b=s.offsetWidth,_=s.offsetHeight,v=a.clientWidth/874;o.style.width=b+"px",o.style.height=_+"px",o.style.setProperty("--dock-outline-unit",String(v)),o.querySelector("svg").setAttribute("viewBox",[0,0,b,_].join(" "));const z=o.querySelector("rect");for(const[P,k]of Object.entries({x:2*v,y:2*v,width:b-4*v,height:_-4*v}))z.setAttribute(P,String(k))}function T(b){const _=f,v=o.getBoundingClientRect(),z=b.clientX-_.x,P=_.origin+z;return P>=v.left&&P<=v.right&&b.clientY>=v.top&&b.clientY<=v.bottom&&(n==="right"?-z:z)>=16}function y(b,_){M?.cancel(),_!==n&&(s.dataset.dockSide=_,r.current(_));const v=b-h();Math.abs(v)<1||matchMedia("(prefers-reduced-motion: reduce)").matches||(M=s.animate([{translate:v+"px"},{translate:"0px"}],{duration:240,easing:"cubic-bezier(.22,1.4,.36,1)"}))}function w(b){if(!f||b&&f.id!==b.pointerId)return;clearTimeout(g);const _=f.dragging&&b?.type==="pointerup"&&T(b),v=f;if(f=void 0,!v.dragging)return;m=!0;const z=h();s.hasPointerCapture(v.id)&&s.releasePointerCapture(v.id),o.removeAttribute("data-visible"),a.removeAttribute("data-docking"),s.removeAttribute("data-dragging"),s.style.removeProperty("translate"),y(z,_?d:n)}s.addEventListener("pointerdown",b=>{if(m=!1,f||!b.isPrimary||b.button!==0||b.target.closest(p))return;const _=f={id:b.pointerId,x:b.clientX,y:b.clientY,origin:0,dragging:!1};g=window.setTimeout(()=>{if(!s.getClientRects().length||f!==_){w();return}M?.cancel(),_.origin=h(),_.dragging=!0,o.dataset.side=d,o.removeAttribute("data-ready"),E(),o.dataset.visible="",s.dataset.dragging="",a.dataset.docking="",s.setPointerCapture(_.id)},350)},{signal:u}),window.addEventListener("pointermove",b=>{if(!f||f.id!==b.pointerId)return;const _=b.clientX-f.x;if(!f.dragging){Math.hypot(_,b.clientY-f.y)>=8&&w();return}s.style.translate=_+"px",o.toggleAttribute("data-ready",T(b))},{signal:u});for(const b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,w,{capture:!0,signal:u});window.addEventListener("blur",()=>w(),{signal:u}),window.addEventListener("keydown",b=>{b.key==="Escape"&&f&&(b.preventDefault(),b.stopPropagation(),w())},{capture:!0,signal:u}),s.addEventListener("contextmenu",b=>{f&&b.preventDefault()},{signal:u}),s.addEventListener("click",b=>{m&&b.detail&&(m=!1,b.preventDefault(),b.stopPropagation())},{capture:!0,signal:u}),l.addEventListener("keydown",b=>{if(b.target!==l||!b.shiftKey||!["ArrowLeft","ArrowRight"].includes(b.key))return;b.preventDefault();const _=b.key==="ArrowLeft"?"left":"right";n!==_&&y(h(),_)},{signal:u});const R=new ResizeObserver(E);return R.observe(a),()=>{c.abort(),R.disconnect(),w(),s.isConnected||M?.cancel()}},[n]),{panel:t,zone:i}}function Ru({members:n,capacity:e,title:t,side:i,onSideChange:r,onRemove:s,onAdd:a,onDismiss:o,labels:l,icons:c,glass:u=!1,theme:h,grid:d=!1,onMember:f}){const{material:g,lightInk:M}=ji({glass:u,theme:h}),[m,p]=U.useState(null),E=U.useRef(null),T=U.useRef(null),y=U.useRef(null);return U.useLayoutEffect(()=>{const w=E.current,R=y.current;if(R&&!n.some(v=>v.id===R.removed)){const v=w.querySelectorAll('[data-icon="more"]');(v[R.next]??v[R.next-1]??T.current)?.focus({preventScroll:!0}),y.current=null}m&&!n.some(v=>v.id===m)&&p(null);function b(){const v=w.clientHeight,z=Math.max(0,w.scrollHeight-v),P=Math.max(0,Math.min(z,w.scrollTop)),k=Math.min(27,v*.09);w.style.setProperty("--fade-top",Math.min(k,P)+"px"),w.style.setProperty("--fade-bottom",Math.min(k,z-P)+"px"),w.toggleAttribute("data-scroll-overflow",z>0)}const _=new ResizeObserver(b);return _.observe(w),w.addEventListener("scroll",b,{passive:!0}),b(),()=>{_.disconnect(),w.removeEventListener("scroll",b)}},[n,m,d]),x.jsxs(Bl,{side:i,title:t,onSideChange:r,onDismiss:o,theme:h,material:g,layout:d?"grid":"list",label:l.back,icon:c&&(M&&c.backGlass||c.back),count:d?String(n.length):n.length+"/"+e,children:[x.jsx("div",{className:"zx-content",ref:E,children:d?n.map(w=>x.jsxs("button",{type:"button",className:"zx-grid-member",onClick:()=>f?.(w.id),disabled:!f,children:[x.jsx(Va,{src:w.avatar,size:"medium"}),x.jsx("span",{children:w.name})]},w.id)):n.map((w,R)=>x.jsx(Tu,{member:w,icons:c,labels:l,lightInk:M,open:m===w.id,expand:b=>p(b?w.id:null),remove:()=>{y.current={removed:w.id,next:R},p(null),s(w.id)}},w.id))}),x.jsx("footer",{className:"zx-footer",children:x.jsxs("button",{type:"button",ref:T,onClick:a,children:[c&&x.jsx("img",{alt:"",width:"16",height:"16",src:c.add,draggable:!1}),x.jsx("span",{children:l.add})]})})]})}function Bl({side:n,onSideChange:e,onDismiss:t,title:i,theme:r,material:s,layout:a,icon:o,label:l,count:c,children:u}){const{panel:h,zone:d}=Au(n,e),f=U.useId(),g=a==="settings";return x.jsxs("div",{className:"zx-dock-stage","data-material":s,"data-theme":r,children:[x.jsxs("section",{ref:h,"aria-labelledby":f,className:"zx-panel zx-dock-item","data-layout":a,"data-dock-side":n,onKeyDown:M=>{M.key==="Escape"&&(M.preventDefault(),t())},children:[s==="liquid"&&x.jsx(pr,{radius:34,theme:r}),x.jsxs("header",{className:"zx-header",tabIndex:0,"aria-keyshortcuts":"Shift+ArrowLeft Shift+ArrowRight",children:[x.jsx("button",{className:"zx-icon","data-icon":g?"close":"back",type:"button","aria-label":l,onClick:t,children:o?x.jsx("img",{alt:"",src:o,draggable:!1}):g?"×":"‹"}),x.jsx("h4",{id:f,children:i}),c&&x.jsx("span",{className:"zx-count",children:c})]}),u]}),x.jsx("div",{ref:d,className:"zx-drop-zone","aria-hidden":"true",children:x.jsx("svg",{className:"zx-drop-outline",children:x.jsx("rect",{rx:"30"})})})]})}function Cu({groups:n,icons:e,closeLabel:t,...i}){const{material:r,lightInk:s}=ji(i),a=e&&(s&&e.closeGlass||e.close),o=e&&(s&&e.nextGlass||e.next);return x.jsx(Bl,{...i,material:r,layout:"settings",label:t,icon:a,children:x.jsx("div",{className:"zx-content",children:n.map((l,c)=>x.jsxs("section",{className:"zx-settings-group",children:[x.jsx("h5",{children:l.title}),l.items.map(u=>"checked"in u?x.jsx(Nl,{label:u.label,ariaLabel:u.ariaLabel,checked:u.checked,onChange:u.onChange},u.id):x.jsxs("button",{className:"zx-setting",type:"button",onClick:u.onSelect,"aria-label":u.ariaLabel,children:[x.jsx("span",{children:u.label}),o?x.jsx("img",{alt:"",src:o,draggable:!1}):"›"]},u.id))]},c))})})}function sr(n,e){return n?x.jsx("img",{src:n,alt:"",draggable:!1}):x.jsx("span",{"aria-hidden":"true",children:e})}function Wa({children:n,onClick:e,disabled:t,theme:i,placement:r}){return x.jsx("button",{type:"button","data-tone":i,className:"zx-process-pill"+(r?" zx-process-"+r:""),"aria-haspopup":r==="opener"?"dialog":void 0,disabled:t,onClick:e,children:n})}function zl({label:n,icon:e,onClick:t,theme:i}){return x.jsx("button",{type:"button",className:"zx-process-provider","data-tone":i,"aria-label":n,onClick:t,children:e})}function kl({language:n,theme:e,brand:t,checked:i,onChange:r,onDocument:s,mark:a}){const o=n==="en-US",l=(c,u)=>x.jsx("button",{type:"button",className:"zx-process-link",onClick:()=>s(c),children:u});return x.jsxs("div",{className:"zx-process-consent","data-tone":e,children:[x.jsxs("label",{className:"zx-process-consent-hit",children:[x.jsx("input",{type:"checkbox",checked:i,"aria-label":o?"Agreement Checkbox":"协议勾选框",onChange:c=>r(c.currentTarget.checked)}),x.jsx("span",{className:"zx-process-consent-visual","aria-hidden":"true",children:x.jsx("span",{className:"zx-process-consent-mark",children:sr(a,"✓")})})]}),x.jsxs("p",{children:[o?"By continuing, you agree to "+t+"’s ":"继续即表示你同意 "+t+" 的",l("terms",o?"Terms of Use":"使用条款"),o?", ":"、",l("data",o?"User Data Agreement":"用户数据协议"),o?" and ":"和",l("privacy",o?"Privacy Policy":"隐私政策"),o?".":"。"]})]})}const ar=n=>n.replace(/\D/g,"").slice(0,6),Gl=n=>{const e=n.replace(/[\s-]/g,"");return/^\d{1,6}$/.test(e)?e:""};function Hl({value:n,invalid:e,onOpen:t,language:i,theme:r,noticeId:s,fieldRef:a}){const o=ar(n),l=i==="en-US"?"Enter your code":"输入验证码";return x.jsx("button",{type:"button",className:"zx-process-code",ref:a,"data-tone":r,"aria-label":o?l+", "+o.split("").join(" "):l,"aria-invalid":e||void 0,"aria-describedby":s,onClick:()=>t(),onKeyDown:c=>{c.ctrlKey||c.metaKey||c.altKey||c.nativeEvent.isComposing||(/^\d$/.test(c.key)||c.key==="Backspace")&&(c.preventDefault(),t(c.key))},onPaste:c=>{c.preventDefault();const u=Gl(c.clipboardData.getData("text/plain"));u&&t(u)},children:Array.from({length:6},(c,u)=>x.jsx("span",{className:"zx-process-code-cell","aria-hidden":"true","data-selected":u===(e?5:Math.min(5,o.length)),"data-invalid":e&&u===5?"":void 0,children:o[u]},u))})}function Zs(n,e,t,i){const r=n.value,s=n.selectionStart??r.length,a=n.selectionEnd??s;e==="clear"?n.value="":e==="delete"?n.setRangeText("",s===a?Math.max(0,s-1):s,a,"end"):e.length===6||r===t?n.value=e:r.length+e.length-(a-s)<=6&&n.setRangeText(e,s,a,"end"),i(n.value),n.focus({preventScroll:!0})}function ja({kind:n="email",value:e,onChange:t,onSubmit:i,language:r,theme:s,inputRef:a,sendIcon:o,rejected:l,busy:c,noticeId:u}){const h=r==="en-US",d=n==="code",f=d?h?"Enter your code":"输入验证码":h?"Enter your email":"输入邮箱",g=U.useRef(null),M=a??g,[m,p]=U.useState(!0);U.useLayoutEffect(()=>{p(!!M.current?.validity.valid)},[n,e,M]);const E=c||!e||(d?e.length!==6||e===l:!m);return x.jsxs("form",{className:"zx-process-editor","data-tone":s,noValidate:!0,onSubmit:T=>{T.preventDefault(),!E&&M.current?.validity.valid&&i(e)},children:[x.jsx("input",{ref:M,className:"zx-process-input",type:d?"text":"email",inputMode:d?"numeric":"email",autoComplete:"off",spellCheck:!1,placeholder:f,value:e,readOnly:c,"aria-label":d&&u?h?"Enter six-digit code":"输入六位验证码":f,"aria-invalid":d&&e===l||void 0,"aria-describedby":u,onChange:T=>t(d?ar(T.currentTarget.value):T.currentTarget.value),onBeforeInput:T=>{if(!d||c)return;const y=T.data;y&&(/^\d+$/.test(y)?e===l&&(T.preventDefault(),Zs(T.currentTarget,ar(y),l,t)):T.preventDefault())},onPaste:T=>{if(!d||c)return;T.preventDefault();const y=Gl(T.clipboardData.getData("text/plain"));y&&Zs(T.currentTarget,y,l,t)}}),x.jsx("button",{type:"submit","aria-label":h?"Submit":"提交",className:"zx-process-send",disabled:E,children:sr(o,"↗")})]})}function Pu({en:n,press:e}){return x.jsx("div",{className:"zx-process-keyboard",role:"group","aria-label":n?"Preview number pad":"模拟数字键盘",children:["1","2","3","4","5","6","7","8","9","clear","0","delete"].map(t=>x.jsx("button",{type:"button",value:t,onPointerDown:i=>i.preventDefault(),onClick:()=>e(t),"aria-label":t==="delete"?n?"Backspace":"退格":void 0,children:t==="clear"?n?"Clear":"清空":t==="delete"?x.jsx("svg",{width:"23",height:"20",viewBox:"0 0 24 20",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:x.jsx("path",{d:"M1 10 8 2h12q2 0 2 2v12q0 2-2 2H8zM11 7l6 6m0-6-6 6"})}):t},t))})}function Lu({initial:n={},language:e="zh-CN",theme:t="light",glass:i,brand:r,icons:s,providers:a,keyboardPreview:o,onProvider:l,onDocument:c,onRequestCode:u,verify:h,onVerified:d,onDismiss:f}){const g=e==="en-US",{material:M}=ji({theme:t,glass:i}),m=U.useId(),p=U.useId(),E=U.useRef(null),T=U.useRef(null),y=U.useRef(null),[w,R]=U.useState(n.step??"email"),b=w==="code",_=U.useRef(null),[v,z]=U.useState(!!n.editing&&!o),[P,k]=U.useState(n.email??""),[F,W]=U.useState(n.consent??b),[X,H]=U.useState(ar(n.code??"")),[N,oe]=U.useState(b?X:n.email??""),[ee,J]=U.useState(n.invalid?X:void 0),[ae,he]=U.useState(""),[ve,fe]=U.useState(!1),le=U.useRef(!1),B=U.useRef(0),ne=v?N:X,ue=b&&ee!==void 0&&ne===ee,we=b?!!ee:!!P&&F,ye=U.useRef(v?"editor":null),Te=U.useRef(!1),rt=U.useRef(!!n.editing),Xe=U.useRef(!!n.editing&&!!o);U.useLayoutEffect(()=>{const De=_.current;if(v||De.focus({preventScroll:!0}),!Xe.current)return;const Ke=()=>{Xe.current&&(ye.current="editor",z(!0))};if(matchMedia("(prefers-reduced-motion: reduce)").matches){Ke();return}let st;const Fe=requestAnimationFrame(()=>{st=window.setTimeout(Ke,600)});return()=>{cancelAnimationFrame(Fe),clearTimeout(st)}},[]),U.useLayoutEffect(()=>()=>{B.current++},[]),U.useLayoutEffect(()=>{const De=ye.current;ye.current=null,De&&(De==="editor"?E:De==="header"?y:T).current?.focus({preventScroll:!0}),Te.current&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&T.current?.animate([0,-6,5,-3,0].map(Ke=>({translate:Ke+"px 0"})),{duration:280,delay:125,easing:"ease-out"}),Te.current=!1},[w,v,ve]);function Ve(){Xe.current=!1,B.current++,le.current=!1,fe(!1),he(""),v?(ye.current="field",z(!1)):b?(ye.current="header",rt.current=!1,R("email"),H(""),J(void 0)):f()}function Je(De){if(le.current)return;rt.current=!0,Xe.current=!1;const Ke=b?X:P;oe(De?De==="Backspace"?Ke.slice(0,-1):Ke===ee||De.length===6?De:ar(Ke+De):Ke),he(""),ye.current="editor",z(!0)}async function qe(De){if(le.current)return;const Ke=++B.current;le.current=!0,fe(!0),he("");let st=!1;try{De==="verify"?st=await h(P,N):await u(P)}catch{Ke===B.current&&(he(g?"Request failed. Please try again.":"请求失败，请重试。"),De==="verify"&&(ye.current="editor"));return}finally{Ke===B.current&&(le.current=!1,fe(!1))}if(Ke===B.current)if(De==="verify"){if(st){d();return}H(N),J(N),Te.current=!0,z(!1),ye.current="field"}else J(void 0),H(""),oe(""),rt.current=!1,R("code"),De==="resend"?(he(g?"A new code was requested.":"已请求新验证码。"),T.current?.focus({preventScroll:!0})):ye.current="header"}const ft=ue?g?"That code didn’t match. Try again.":"验证码不正确，请重试。":ae,I=x.jsx("p",{className:"zx-process-notice",id:p,role:"status",children:ft});return x.jsxs("section",{ref:_,tabIndex:-1,onClickCapture:()=>{Xe.current=!1},className:"zx-process-shell","data-step":w,"data-editing":v,"data-tone":t,lang:e,"data-enter":!rt.current,"data-otp-error":ue?"":void 0,"data-otp-retry":v&&ee?"":void 0,"data-keyboard":!!o,role:"dialog","aria-labelledby":m,"aria-busy":ve,onKeyDown:De=>{if(!v&&ue&&De.target!==T.current&&!De.metaKey&&!De.ctrlKey&&!De.altKey&&(/^\d$/.test(De.key)||De.key==="Backspace")){De.preventDefault(),Je(De.key);return}De.key==="Escape"&&!De.nativeEvent.isComposing&&(De.preventDefault(),De.stopPropagation(),Ve())},children:[x.jsxs("div",{className:"zx-process-panel","data-ready":we,"data-material":M,inert:v,children:[M==="liquid"&&x.jsx(pr,{radius:32,theme:t}),x.jsxs("header",{className:"zx-process-header",children:[b&&x.jsx("button",{type:"button",ref:y,className:"zx-process-round","aria-label":g?"Back":"返回",onClick:Ve,children:sr(s?.arrow,"‹")}),x.jsx("h3",{className:"zx-process-title",id:m,children:b?g?"Check your email":"查收验证邮件":g?"Log In / Sign Up":"登录 / 注册"}),!b&&x.jsx("button",{type:"button",ref:y,className:"zx-process-close","aria-label":g?"Close":"关闭",onClick:Ve})]}),x.jsx("div",{className:"zx-process-content",children:b?x.jsxs(x.Fragment,{children:[x.jsx(Hl,{language:e,fieldRef:T,value:ne,invalid:!v&&ue,onOpen:Je,noticeId:v?void 0:p}),I,x.jsxs("div",{className:"zx-process-resend",children:[g?"Didn’t get the code?":"没收到验证码？",x.jsxs("button",{type:"button",className:"zx-process-link zx-process-refresh",disabled:ve,onClick:()=>qe("resend"),children:[sr(s?.refresh,"↻"),g?"Refresh":"重新获取"]})]})]}):x.jsxs(x.Fragment,{children:[x.jsx("button",{ref:T,type:"button",className:"zx-process-email-trigger","data-empty":!P,disabled:ve,onClick:()=>Je(),children:P||(g?"Enter your email":"输入邮箱")}),!!a?.length&&l&&x.jsx("div",{className:"zx-process-providers",children:a.map(De=>x.jsx(zl,{label:De.label,icon:De.icon,onClick:()=>l(De.id)},De.id))}),x.jsx(kl,{language:e,brand:r,checked:F,onChange:De=>{ve||W(De)},mark:s?.consent,onDocument:c}),ae&&I]})}),x.jsx(Wa,{placement:"continue",disabled:!we||ve,onClick:()=>b?Je():qe("send"),children:b?g?"Try again":"重新输入":g?"Continue":"继续"})]},w),x.jsx("div",{className:"zx-process-dismiss-editor",onClick:Ve}),x.jsxs("div",{className:"zx-process-keyboard-layer",inert:!v,children:[v&&ae&&x.jsx("span",{className:"zx-process-retry",role:"alert",children:ae}),x.jsx(ja,{language:e,kind:w,inputRef:E,sendIcon:s?.send,busy:ve,value:N,onChange:De=>{oe(De),he("")},rejected:ee,noticeId:v&&b?p:void 0,onSubmit:De=>{b?qe("verify"):(k(De),Ve())}}),o&&(b?x.jsx(Pu,{en:g,press:De=>{!ve&&E.current&&Zs(E.current,De,ee,oe)}}):x.jsx("div",{className:"zx-process-keyboard","aria-hidden":"true",children:sr(o,"")}))]})]})}function Du({progress:n,artwork:e,logo:t,stillLogo:i,icons:r,tip:s,failed:a,language:o,theme:l,onExit:c,onReload:u}){const h=o==="en-US",d=Number.isFinite(n)?Math.min(100,Math.max(0,n)):0,f=s?s.includes(`
`)?"two":"one":"none",g=m=>x.jsxs("picture",{className:"logo-"+m,children:[i&&x.jsx("source",{media:"(prefers-reduced-motion: reduce)",srcSet:i}),t?x.jsx("img",{src:t,alt:""}):x.jsx("span",{className:"zx-progress-fallback"})]}),M=(m,p,E=!1)=>p&&x.jsxs("button",{type:"button","data-reload":!E||void 0,"data-exit":E||void 0,onClick:p,children:[m&&x.jsx("img",{src:m,alt:""}),x.jsx("span",{children:E?h?"Exit":"退出":h?"Reload":"重新加载"})]});return x.jsx("div",{className:"zx-loading-container",children:x.jsx("div",{className:"zx-loading-scene","data-tone":l,children:x.jsxs("div",{className:"safe-area","data-tip":f,"data-loading-state":a?"failed":d===100?"complete":"loading",children:[e&&x.jsx("div",{className:"truck",children:x.jsx("img",{src:e,alt:"",draggable:!1})}),x.jsxs("div",{className:"loading-footer",children:[x.jsxs("div",{className:"logo-progress",role:"progressbar","aria-valuenow":Math.round(d),"aria-label":h?"Loading":"加载",style:{"--progress":d+"%"},children:[g("track"),g("fill")]}),x.jsx("p",{className:"loading-tip",children:s})]}),x.jsxs("div",{className:"loading-actions",children:[M(r?.reload,u),M(r?.exit,c,!0)]}),x.jsxs("div",{className:"loading-failure",children:[x.jsx("span",{role:"status",children:h?"Failed to Load":"加载失败"}),M(r?.retry,u)]})]})})})}function Vl({compact:n,language:e,theme:t,icon:i,onExpand:r,onAdd:s,disabled:a}){const o=e==="en-US";return x.jsx("button",{type:"button",className:"zx-album-add",disabled:a,"data-compact":n?"":void 0,"data-tone":t,"aria-expanded":!n,onClick:n?r:s,"aria-label":n?o?"Show Add button":"展开添加按钮":o?"Add photos":"添加照片",children:x.jsxs("span",{className:"zx-album-add-face","aria-hidden":"true",children:[x.jsxs("span",{className:"zx-album-add-label",children:[i??"+",x.jsx("span",{children:o?"Add":"添加"})]}),x.jsxs("svg",{className:"zx-album-add-dots",viewBox:"0 0 4 18",fill:"currentColor",children:[x.jsx("circle",{cx:"2",cy:"2",r:"2"}),x.jsx("circle",{cx:"2",cy:"9",r:"2"}),x.jsx("circle",{cx:"2",cy:"16",r:"2"})]})]})})}function Wl({items:n,value:e,label:t,onChange:i,theme:r,children:s}){const a=U.useId(),o=Math.max(0,n.findIndex(l=>l.id===e));return x.jsxs(x.Fragment,{children:[x.jsx("div",{className:"zx-party-tabs",role:"tablist","aria-label":t,"data-tone":r,children:n.map(({id:l,label:c},u)=>x.jsx("button",{className:"zx-party-tab",role:"tab",type:"button",id:a+"-"+u,"aria-controls":a,"aria-selected":u===o,tabIndex:u===o?0:-1,onClick:h=>{h.currentTarget.focus({preventScroll:!0}),l!==e&&i(l)},onKeyDown:h=>{const d=Ol(h.key,u,n.length);if(d===void 0)return;h.preventDefault(),h.currentTarget.parentElement.children[d].click()},children:c},l))}),x.jsx("div",{id:a,role:"tabpanel","aria-labelledby":a+"-"+o,children:s})]})}function Xa({status:n,children:e,theme:t}){return x.jsx("span",{className:"zx-party-badge","data-tone":t,"data-status":n,children:e})}function qa({label:n,count:e,icon:t}){return x.jsxs("span",{className:"zx-party-capacity","aria-label":n,children:[t,e]})}function Nu({label:n,weaker:e}){return x.jsxs("span",{className:"zx-party-signal",role:"img","aria-label":n,"data-weaker":e?"":void 0,children:[x.jsx("i",{}),x.jsx("i",{}),x.jsx("i",{})]})}function Iu({action:n,label:e,icon:t,onClick:i,theme:r,disabled:s}){return x.jsx("button",{type:"button",className:"zx-party-action","data-action":n,"data-tone":r,disabled:s,"aria-label":e,onClick:i,children:n==="create"?x.jsxs(x.Fragment,{children:[x.jsx("span",{className:"zx-party-create-plus","aria-hidden":"true"}),e]}):n==="history"?x.jsxs(x.Fragment,{children:[e,t]}):t??e})}function jl({room:n,cover:e,title:t,badge:i,capacity:r,signal:s,privacy:a,host:o,countdown:l,onClick:c,theme:u}){return x.jsxs("button",{type:"button",className:"zx-party-room-card","data-tone":u,onClick:c,children:[x.jsxs("span",{className:"zx-party-room-cover","data-countdown":l?"":void 0,children:[x.jsx("img",{alt:"",src:e||void 0,draggable:!1,className:"zx-party-cover-art"}),x.jsxs("span",{className:"zx-party-cover-stats",children:[i,r]}),x.jsxs("span",{className:"zx-party-cover-title",children:[t,a,s]}),l&&x.jsxs("span",{className:"zx-party-countdown",children:[x.jsx("span",{className:"zx-party-countdown-time",children:l.time}),x.jsx("span",{className:"zx-party-countdown-caption",children:l.caption})]})]}),x.jsxs("span",{className:"zx-party-room-details",children:[x.jsx("span",{className:"zx-party-room-name",children:n}),x.jsxs("span",{className:"zx-party-room-host",children:[x.jsx("span",{className:"zx-party-host-portrait","data-crop":o.portraitCrop?"portrait":"square",children:x.jsx("img",{alt:"",src:o.avatar||void 0,draggable:!1})}),o.name]})]})]})}const es=900;function Xl(n){return n=Math.min(1,Math.max(0,n)),n*n*n*(n*(6*n-15)+10)}function Uu(n){const t=Math.PI/.36,i=n-.11*(1-Math.exp(-n/.11)),r=t*i,s=Math.exp(-6*i)*(Math.cos(r)+6/t*Math.sin(r)),a=1-Xl((n-.7)/.2);return 1-s*a}function ql(n,e=es){const t=[],i=Math.ceil(e/10);for(let r=0;r<=i;r++){const s=r/i,a=s*e/1e3,o=Uu(a),l=Xl(a/.49);t.push(n(s,l,180*o,.75*l+.25*o))}return t}function Fu({art:n,label:e,onClick:t,theme:i,hidden:r}){return x.jsx("button",{type:"button",className:"zx-phone","aria-label":e,"data-tone":i,onClick:t,hidden:r,children:n?x.jsxs("span",{className:"zx-phone-art",style:{"--phone-mask":'url("'+n.mask+'")'},children:[["frame","edge","screen"].map(s=>x.jsx("img",{className:"zx-phone-"+s,src:n[s],alt:"",draggable:!1},s)),x.jsxs("span",{className:"zx-phone-display",children:[x.jsx("span",{className:"zx-phone-wallpaper",children:x.jsx("img",{src:n.wallpaper,alt:"",draggable:!1})}),x.jsx("span",{className:"zx-phone-clock",children:x.jsx("img",{src:n.clock,alt:"",draggable:!1})})]})]}):x.jsx("span",{className:"zx-phone-placeholder",children:e})})}function Yl({label:n,src:e,theme:t,onClick:i,hidden:r}){return x.jsx("button",{type:"button","aria-haspopup":"dialog","aria-label":n,className:"zx-profile-avatar","data-tone":t,hidden:r,onClick:i,children:e?x.jsx("img",{src:e,alt:"",draggable:!1}):n})}function fs(n){if(!n.isConnected||(n.style.fontSize="",n.offsetHeight<=125))return;let e=16,t=68;for(;e<=t;){const i=Math.floor((e+t)/2);n.style.fontSize=i+"px",n.offsetHeight<=125?e=i+1:t=i-1}n.style.fontSize=Math.max(16,t)+"px"}function Mo(n){const e=document.createRange();e.selectNodeContents(n),e.collapse(!1);const t=document.getSelection();t?.removeAllRanges(),t?.addRange(e)}const ps=n=>Array.from(n).slice(0,18).join("");function Ou({name:n,language:e,onSave:t,art:i}){const r=U.useRef(null),s=U.useRef(null),[a,o]=U.useState(!1),l=e==="en-US",c=l?"Nickname":"昵称";U.useLayoutEffect(()=>{const h=r.current,d=h.parentElement;a?(h.focus({preventScroll:!0}),Mo(h)):h.textContent=n,fs(d),document.fonts.ready.then(()=>fs(d))},[a,n]);function u(h,d){const f=ps(r.current.textContent?.trim()??"");h&&f&&t(f),o(!1),d&&s.current?.focus({preventScroll:!0})}return x.jsx("div",{className:"zx-profile-name","data-editing":a||void 0,onBlur:h=>{a&&!h.currentTarget.contains(h.relatedTarget)&&u(!0,!1)},children:x.jsxs("div",{className:"zx-profile-name-display",children:[x.jsx("span",{ref:r,className:"zx-profile-name-field",spellCheck:!1,enterKeyHint:"done",role:a?"textbox":void 0,"aria-label":a?c:void 0,contentEditable:a?"plaintext-only":void 0,onInput:h=>{const d=h.currentTarget,f=d.textContent??"";!h.nativeEvent.isComposing&&f!==ps(f)&&(d.textContent=ps(f),Mo(d)),fs(d.parentElement)},onKeyDown:h=>{!h.nativeEvent.isComposing&&(h.key==="Enter"||h.key==="Escape")&&(h.preventDefault(),h.stopPropagation(),u(h.key==="Enter",!0))},onBeforeInput:h=>{["insertParagraph","insertLineBreak"].includes(h.nativeEvent.inputType)&&(h.preventDefault(),u(!0,!0))}}),x.jsx("button",{ref:s,type:"button",className:"zx-profile-edit","aria-pressed":a,"aria-label":l?"Edit Nickname":"编辑昵称",onPointerDown:h=>{a&&h.preventDefault()},onClick:()=>a?u(!0,!0):o(!0),children:i?.edit?x.jsx("img",{src:i.edit,alt:""}):"✎"})]})})}function Bu(n){const{theme:e,language:t,art:i,portrait:r,userId:s,avatarState:a="idle",onAvatar:o,onCopy:l,onDismiss:c}=n,u=U.useRef(null),h=U.useRef(null),[d,f]=U.useState(),g=U.useRef(c),M=U.useRef(null),m=t==="en-US",p=a==="loading",E=a==="ready"?m?"Your avatar is ready.":"形象已完成":p?m?"Creating avatar":"正在制作形象":m?"Create an avatar":"制作形象";return U.useLayoutEffect(()=>{g.current=c},[c]),U.useLayoutEffect(()=>{const T=u.current,y=h.current,w=document.activeElement,R=()=>y.style.setProperty("--user-card-scale",String(Math.min(y.clientWidth/520,y.clientHeight/300,1))),b=new ResizeObserver(R);R(),b.observe(y),T.focus({preventScroll:!0});const _=matchMedia("(prefers-reduced-motion: reduce)"),v=()=>M.current?.cancel();return _.matches||(M.current=T.animate(ql((z,P,k,F)=>({offset:z,transform:"perspective(850px) translateY("+(28-72*P)*(1-P)+"px) rotateY("+(k/2-90)+"deg) scale("+(.94+.06*F)+")"})),{duration:es,fill:"backwards"})),_.addEventListener("change",v),()=>{_.removeEventListener("change",v),v(),b.disconnect(),T.contains(document.activeElement)&&w instanceof HTMLElement&&w.focus({preventScroll:!0})}},[]),U.useLayoutEffect(()=>{if(!d)return;const T=M.current;T?.playState==="running"&&(T.updatePlaybackRate(-Math.max(1,Number(T.currentTime)/320)),T.play());const y=setTimeout(()=>g.current(d),matchMedia("(prefers-reduced-motion: reduce)").matches?0:320);return()=>clearTimeout(y)},[d]),x.jsx("div",{ref:h,className:"zx-profile-layer","data-tone":e,"data-closing":d||void 0,lang:t,onClick:T=>{T.target===T.currentTarget&&f("backdrop")},children:x.jsxs("section",{ref:u,role:"dialog",tabIndex:-1,className:"zx-profile","data-art":i?.card&&e!=="dark"?"":void 0,"aria-modal":"true","aria-label":m?"My UserCard":"我的名片",style:i?.card&&e!=="dark"?{backgroundImage:'url("'+i.card+'")'}:void 0,onKeyDown:T=>{if(T.key==="Escape"&&(T.preventDefault(),T.stopPropagation(),f("escape")),T.key!=="Tab")return;const y=T.currentTarget.querySelectorAll("button, [contenteditable]"),w=y[0],R=y[y.length-1];(document.activeElement===T.currentTarget||document.activeElement===(T.shiftKey?w:R))&&(T.preventDefault(),(T.shiftKey?R:w).focus({preventScroll:!0}))},children:[x.jsx("div",{className:"zx-profile-portrait",children:r&&x.jsx("img",{src:r,draggable:!1,alt:""})}),x.jsx("div",{className:"zx-profile-label",children:m?"Pass Card":"个人名片"}),x.jsx(Ou,{...n}),x.jsxs("div",{className:"zx-profile-identity",children:[i?.barcode&&x.jsx("img",{src:i.barcode,alt:""}),x.jsxs("div",{className:"zx-profile-id-row",children:[x.jsx("span",{children:"ID : "+s}),x.jsx("button",{type:"button",className:"zx-profile-copy","aria-label":m?"Copy ID":"复制 ID",onClick:()=>l(s),children:i?.copy?x.jsx("img",{src:i.copy,alt:""}):"⧉"})]})]}),x.jsxs("button",{type:"button",className:"zx-profile-avatar-action","aria-label":E,"data-state":a,"aria-busy":p,"aria-disabled":p,onClick:()=>{p||o()},children:[i?.camera?x.jsx("img",{src:i.camera,alt:""}):"○",i?.loading&&x.jsx("img",{className:"zx-profile-spinner",src:i.loading,alt:""}),x.jsx("span",{className:"zx-profile-avatar-badge","aria-hidden":"true"})]}),i?.stickers&&x.jsx("div",{className:"zx-profile-stars",children:[0,1].map(T=>x.jsx("span",{children:x.jsx("img",{src:i.stickers,alt:""})},T))})]})})}function zu(n,e){const t=n.getAnimations().filter(s=>s instanceof CSSAnimation&&(s.animationName==="zx-toast-settle"||s.animationName==="zx-toast-fade")),i=t.find(s=>s.animationName==="zx-toast-settle"),r=t.find(s=>s.animationName==="zx-toast-fade");if(i?.effect&&r?.effect&&i.currentTime!==null&&(r.effect.updateTiming({endDelay:Number(i.effect.getTiming().duration)-Number(r.effect.getTiming().duration)}),r.currentTime=i.currentTime),!t.length)return e();for(const s of t)s.reverse();Promise.allSettled(t.map(s=>s.finished)).then(e)}function ku({notice:n,onClose:e,theme:t="dark",glass:i,palette:r,dismiss:s}){const a=ji({glass:i,theme:t}).material==="liquid",o=U.useRef(null),l=U.useRef(e),[c,u]=U.useState(!1),h=U.useRef(""),d=U.useRef(!1),[f,g]=U.useState(!1),{id:M,text:m,card:p}=n,E=p?void 0:n.undo;function T(w){d.current||o.current?.inert||(d.current=!0,g(!0),w.run())}U.useLayoutEffect(()=>{l.current=e}),U.useLayoutEffect(()=>{const w=o.current;let R=!0,b;function _(){!R||w.inert||(w.inert=!0,zu(w,()=>{o.current===w&&l.current(M)}))}function v(){R&&(b=window.setTimeout(_,3e3))}if(s||f)_();else if(c&&h.current){const z=getComputedStyle(w),P=z.width,k="min("+P+", 100%)",F=w.animate([{width:h.current,minWidth:k},{width:P,minWidth:k}],{duration:320,easing:z.getPropertyValue("--panel-settle-easing").trim()}),W=w.querySelector(".zx-toast-header").animate([{opacity:0},{opacity:1}],{duration:145,easing:"ease-out"});Promise.allSettled([F.finished,W.finished]).then(v)}else(!E&&!p||c)&&v();return()=>{R=!1,clearTimeout(b)}},[M,c,!!E,!!p,s,f]);async function y(){if(!E||d.current)return;d.current=!0;const w=o.current,R=Array.from(w.querySelectorAll(":scope > .zx-toast-header, :scope > .zx-toast-actions"));if(R.forEach(b=>b.inert=!0),!matchMedia("(prefers-reduced-motion: reduce)").matches){if(await Promise.allSettled(R.map(b=>b.animate([{opacity:1},{opacity:0}],{duration:145,easing:"ease-out",fill:"forwards"}).finished)),!w.isConnected||w.inert)return;h.current=getComputedStyle(w).width}u(!0),E.run()}return x.jsxs("article",{className:"zx-toast",ref:o,role:"status","data-entering":"","data-theme":t,"data-palette":r,"data-material":a?"liquid":void 0,"data-card":p?"":void 0,"data-variant":p?.variant??(c?"text":E?"undo":n.icon?"icon":"text"),children:[x.jsxs("div",{className:"zx-toast-header",children:[!c&&n.icon&&x.jsx("span",{"aria-hidden":"true",className:"zx-toast-leading",children:n.icon}),x.jsxs("div",{className:"zx-toast-content",children:[p&&x.jsx("p",{className:"zx-toast-title",children:p.title}),x.jsx("p",{className:"zx-toast-message",children:c?E?.done:m})]})]},c?"result":"message"),p?.variant==="media"&&x.jsx("div",{className:"zx-toast-media",children:p.media}),p&&x.jsx("div",{className:"zx-toast-actions",children:p.actions.map((w,R)=>x.jsx("button",{type:"button",onClick:()=>T(w),children:w.label},R))}),!c&&E&&x.jsx("div",{className:"zx-toast-actions",children:x.jsxs("button",{type:"button",onClick:y,children:[E.icon,E.label]})}),a&&x.jsx(pr,{radius:p?{request:36,room:24,media:34}[p.variant]:20,theme:t})]})}function Gu(n){return n.notice?U.createElement(ku,{...n,notice:n.notice,key:n.notice.id}):null}function Hu(n){const{actions:e}=n.preset;if(e.length!==3||(n.preset.initialFocus??e[0].id)!==e[0].id||e[1].role!=="primary"||e[2].role!=="destructive")throw Error("Expected secondary, primary, destructive");return x.jsx(Tl,{...n,count:3})}const Ya="183",Vu=0,So=1,Wu=2,qr=1,ju=2,tr=3,ti=0,Jt=1,Zt=2,zn=0,Oi=1,bo=2,yo=3,Eo=4,Xu=5,fi=100,qu=101,Yu=102,$u=103,Ku=104,Zu=200,Ju=201,Qu=202,ed=203,Js=204,Qs=205,td=206,nd=207,id=208,rd=209,sd=210,ad=211,od=212,ld=213,cd=214,ea=0,ta=1,na=2,ki=3,ia=4,ra=5,sa=6,aa=7,$l=0,ud=1,dd=2,wn=0,Kl=1,Zl=2,Jl=3,$a=4,Ql=5,ec=6,tc=7,nc=300,xi=301,Gi=302,Yr=303,ms=304,rs=306,ni=1e3,On=1001,oa=1002,Ft=1003,hd=1004,Mr=1005,Pt=1006,gs=1007,Bn=1008,rn=1009,ic=1010,rc=1011,or=1012,Ka=1013,Rn=1014,bn=1015,Gn=1016,Za=1017,Ja=1018,lr=1020,sc=35902,ac=35899,oc=1021,lc=1022,mn=1023,Hn=1026,gi=1027,cc=1028,Qa=1029,Hi=1030,eo=1031,to=1033,$r=33776,Kr=33777,Zr=33778,Jr=33779,la=35840,ca=35841,ua=35842,da=35843,ha=36196,fa=37492,pa=37496,ma=37488,ga=37489,xa=37490,_a=37491,va=37808,Ma=37809,Sa=37810,ba=37811,ya=37812,Ea=37813,wa=37814,Ta=37815,Aa=37816,Ra=37817,Ca=37818,Pa=37819,La=37820,Da=37821,Na=36492,Ia=36494,Ua=36495,Fa=36283,Oa=36284,Ba=36285,za=36286,fd=3200,uc=0,pd=1,Qn="",Wt="srgb",Vi="srgb-linear",ts="linear",xt="srgb",Si=7680,wo=519,md=512,gd=513,xd=514,no=515,_d=516,vd=517,io=518,Md=519,To=35044,Ao="300 es",yn=2e3,cr=2001;function Sd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bd(){const n=ur("canvas");return n.style.display="block",n}const Ro={};function Co(...n){const e="THREE."+n.shift();console.log(e,...n)}function dc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=dc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=dc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ns(...n){const e=n.join(" ");e in Ro||(Ro[e]=!0,tt(...n))}function yd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Ed={[ea]:ta,[na]:sa,[ia]:aa,[ki]:ra,[ta]:ea,[sa]:na,[aa]:ia,[ra]:ki};class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xs=Math.PI/180,ka=180/Math.PI;function mr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function wd(n,e){return(n%e+e)%e}function _s(n,e,t){return(1-t)*n+t*e}function Yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class En{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[a+0],f=s[a+1],g=s[a+2],M=s[a+3];if(h!==M||l!==d||c!==f||u!==g){let m=l*d+c*f+u*g+h*M;m<0&&(d=-d,f=-f,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){const E=Math.acos(m),T=Math.sin(E);p=Math.sin(p*E)/T,o=Math.sin(o*E)/T,l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+M*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+M*o;const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),d=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,i=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Po.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Po.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vs.copy(this).projectOnVector(e),this.sub(vs)}reflect(e){return this.sub(vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vs=new Z,Po=new En;class nt{constructor(e,t,i,r,s,a,o,l,c){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],M=r[0],m=r[3],p=r[6],E=r[1],T=r[4],y=r[7],w=r[2],R=r[5],b=r[8];return s[0]=a*M+o*E+l*w,s[3]=a*m+o*T+l*R,s[6]=a*p+o*y+l*b,s[1]=c*M+u*E+h*w,s[4]=c*m+u*T+h*R,s[7]=c*p+u*y+h*b,s[2]=d*M+f*E+g*w,s[5]=d*m+f*T+g*R,s[8]=d*p+f*y+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,g=t*h+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(r*c-u*i)*M,e[2]=(o*i-r*a)*M,e[3]=d*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ms.makeScale(e,t)),this}rotate(e){return this.premultiply(Ms.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ms.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ms=new nt,Lo=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Do=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const n={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=kn(r.r),r.g=kn(r.g),r.b=kn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?ts:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ns("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ns("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vi]:{primaries:e,whitePoint:i,transfer:ts,toXYZ:Lo,fromXYZ:Do,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Lo,fromXYZ:Do,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}const ct=Td();function kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let bi;class Ad{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bi===void 0&&(bi=ur("canvas")),bi.width=e.width,bi.height=e.height;const r=bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=bi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ur("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=kn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(kn(t[i]/255)*255):t[i]=kn(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rd=0;class ro{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ss(r[a].image)):s.push(Ss(r[a]))}else s=Ss(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ss(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ad.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let Cd=0;const bs=new Z;class jt extends Xi{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=On,r=On,s=Pt,a=Bn,o=mn,l=rn,c=jt.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=mr(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bs).x}get height(){return this.source.getSize(bs).y}get depth(){return this.source.getSize(bs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=nc;jt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,r=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,y=(f+1)/2,w=(p+1)/2,R=(u+d)/4,b=(h+M)/4,_=(g+m)/4;return T>y&&T>w?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=R/i,s=b/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=R/r,s=_/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=b/s,r=_/s),this.set(i,r,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-M)*(h-M)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-M)/E,this.z=(d-u)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pd extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new jt(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends Pd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class hc extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ld extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bt{constructor(e,t,i,r,s,a,o,l,c,u,h,d,f,g,M,m){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,d,f,g,M,m)}set(e,t,i,r,s,a,o,l,c,u,h,d,f,g,M,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,r=1/yi.setFromMatrixColumn(e,0).length(),s=1/yi.setFromMatrixColumn(e,1).length(),a=1/yi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,M=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,M=c*h;t[0]=d+M*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,M=c*h;t[0]=d-M*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,M=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+M,t[1]=l*h,t[5]=M*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=M-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-M*h}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+M,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=M*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Nd)}lookAt(e,t,i){const r=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Xn.crossVectors(i,tn),Xn.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Xn.crossVectors(i,tn)),Xn.normalize(),Sr.crossVectors(tn,Xn),r[0]=Xn.x,r[4]=Sr.x,r[8]=tn.x,r[1]=Xn.y,r[5]=Sr.y,r[9]=tn.y,r[2]=Xn.z,r[6]=Sr.z,r[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],M=i[6],m=i[10],p=i[14],E=i[3],T=i[7],y=i[11],w=i[15],R=r[0],b=r[4],_=r[8],v=r[12],z=r[1],P=r[5],k=r[9],F=r[13],W=r[2],X=r[6],H=r[10],N=r[14],oe=r[3],ee=r[7],J=r[11],ae=r[15];return s[0]=a*R+o*z+l*W+c*oe,s[4]=a*b+o*P+l*X+c*ee,s[8]=a*_+o*k+l*H+c*J,s[12]=a*v+o*F+l*N+c*ae,s[1]=u*R+h*z+d*W+f*oe,s[5]=u*b+h*P+d*X+f*ee,s[9]=u*_+h*k+d*H+f*J,s[13]=u*v+h*F+d*N+f*ae,s[2]=g*R+M*z+m*W+p*oe,s[6]=g*b+M*P+m*X+p*ee,s[10]=g*_+M*k+m*H+p*J,s[14]=g*v+M*F+m*N+p*ae,s[3]=E*R+T*z+y*W+w*oe,s[7]=E*b+T*P+y*X+w*ee,s[11]=E*_+T*k+y*H+w*J,s[15]=E*v+T*F+y*N+w*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],M=e[7],m=e[11],p=e[15],E=l*f-c*d,T=o*f-c*h,y=o*d-l*h,w=a*f-c*u,R=a*d-l*u,b=a*h-o*u;return t*(M*E-m*T+p*y)-i*(g*E-m*w+p*R)+r*(g*T-M*w+p*b)-s*(g*y-M*R+m*b)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],M=e[13],m=e[14],p=e[15],E=t*o-i*a,T=t*l-r*a,y=t*c-s*a,w=i*l-r*o,R=i*c-s*o,b=r*c-s*l,_=u*M-h*g,v=u*m-d*g,z=u*p-f*g,P=h*m-d*M,k=h*p-f*M,F=d*p-f*m,W=E*F-T*k+y*P+w*z-R*v+b*_;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/W;return e[0]=(o*F-l*k+c*P)*X,e[1]=(r*k-i*F-s*P)*X,e[2]=(M*b-m*R+p*w)*X,e[3]=(d*R-h*b-f*w)*X,e[4]=(l*z-a*F-c*v)*X,e[5]=(t*F-r*z+s*v)*X,e[6]=(m*y-g*b-p*T)*X,e[7]=(u*b-d*y+f*T)*X,e[8]=(a*k-o*z+c*_)*X,e[9]=(i*z-t*k-s*_)*X,e[10]=(g*R-M*y+p*E)*X,e[11]=(h*y-u*R-f*E)*X,e[12]=(o*v-a*P-l*_)*X,e[13]=(t*P-i*v+r*_)*X,e[14]=(M*T-g*w-m*E)*X,e[15]=(u*w-h*T+d*E)*X,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,g=s*h,M=a*u,m=a*h,p=o*h,E=l*c,T=l*u,y=l*h,w=i.x,R=i.y,b=i.z;return r[0]=(1-(M+p))*w,r[1]=(f+y)*w,r[2]=(g-T)*w,r[3]=0,r[4]=(f-y)*R,r[5]=(1-(d+p))*R,r[6]=(m+E)*R,r[7]=0,r[8]=(g+T)*b,r[9]=(m-E)*b,r[10]=(1-(d+M))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return i.set(1,1,1),t.identity(),this;let a=yi.set(r[0],r[1],r[2]).length();const o=yi.set(r[4],r[5],r[6]).length(),l=yi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),un.copy(this);const c=1/a,u=1/o,h=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,t.setFromRotationMatrix(un),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=yn,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let g,M;if(l)g=s/(a-s),M=a*s/(a-s);else if(o===yn)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===cr)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=yn,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,M;if(l)g=1/(a-s),M=a/(a-s);else if(o===yn)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===cr)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const yi=new Z,un=new bt,Dd=new Z(0,0,0),Nd=new Z(1,1,1),Xn=new Z,Sr=new Z,tn=new Z,No=new bt,Io=new En;class Cn{constructor(e=0,t=0,i=0,r=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return No.makeRotationFromQuaternion(e),this.setFromRotationMatrix(No,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Io.setFromEuler(this),this.setFromQuaternion(Io,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Id=0;const Uo=new Z,Ei=new En,Dn=new bt,br=new Z,$i=new Z,Ud=new Z,Fd=new En,Fo=new Z(1,0,0),Oo=new Z(0,1,0),Bo=new Z(0,0,1),zo={type:"added"},Od={type:"removed"},wi={type:"childadded",child:null},ys={type:"childremoved",child:null};class Ot extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new Z,t=new Cn,i=new En,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new nt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Fo,e)}rotateY(e){return this.rotateOnAxis(Oo,e)}rotateZ(e){return this.rotateOnAxis(Bo,e)}translateOnAxis(e,t){return Uo.copy(e).applyQuaternion(this.quaternion),this.position.add(Uo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fo,e)}translateY(e){return this.translateOnAxis(Oo,e)}translateZ(e){return this.translateOnAxis(Bo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?br.copy(e):br.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt($i,br,this.up):Dn.lookAt(br,$i,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),Ei.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zo),wi.child=e,this.dispatchEvent(wi),wi.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od),ys.child=e,this.dispatchEvent(ys),ys.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zo),wi.child=e,this.dispatchEvent(wi),wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,Fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ot.DEFAULT_UP=new Z(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class nr extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bd={type:"move"};class Es{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},yr={h:0,s:0,l:0};function ws(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ot{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=wd(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ws(a,s,e+1/3),this.g=ws(a,s,e),this.b=ws(a,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const i=pc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ct.workingToColorSpace(Vt.copy(this),e),Math.round(at(Vt.r*255,0,255))*65536+Math.round(at(Vt.g*255,0,255))*256+Math.round(at(Vt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Vt.copy(this),t);const i=Vt.r,r=Vt.g,s=Vt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Wt){ct.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,i=Vt.g,r=Vt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(yr);const i=_s(qn.h,yr.h,t),r=_s(qn.s,yr.s,t),s=_s(qn.l,yr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new ot;ot.NAMES=pc;class zd extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const dn=new Z,Nn=new Z,Ts=new Z,In=new Z,Ti=new Z,Ai=new Z,ko=new Z,As=new Z,Rs=new Z,Cs=new Z,Ps=new wt,Ls=new wt,Ds=new wt;class pn{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),dn.subVectors(e,t),r.cross(dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){dn.subVectors(r,t),Nn.subVectors(i,t),Ts.subVectors(e,t);const a=dn.dot(dn),o=dn.dot(Nn),l=dn.dot(Ts),c=Nn.dot(Nn),u=Nn.dot(Ts),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ps.setScalar(0),Ls.setScalar(0),Ds.setScalar(0),Ps.fromBufferAttribute(e,t),Ls.fromBufferAttribute(e,i),Ds.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ps,s.x),a.addScaledVector(Ls,s.y),a.addScaledVector(Ds,s.z),a}static isFrontFacing(e,t,i,r){return dn.subVectors(i,t),Nn.subVectors(e,t),dn.cross(Nn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),dn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return pn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ti.subVectors(r,i),Ai.subVectors(s,i),As.subVectors(e,i);const l=Ti.dot(As),c=Ai.dot(As);if(l<=0&&c<=0)return t.copy(i);Rs.subVectors(e,r);const u=Ti.dot(Rs),h=Ai.dot(Rs);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ti,a);Cs.subVectors(e,s);const f=Ti.dot(Cs),g=Ai.dot(Cs);if(g>=0&&f<=g)return t.copy(s);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ai,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return ko.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(ko,o);const p=1/(m+M+d);return a=M*p,o=d*p,t.copy(i).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gr{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(s,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Er.copy(i.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ki),wr.subVectors(this.max,Ki),Ri.subVectors(e.a,Ki),Ci.subVectors(e.b,Ki),Pi.subVectors(e.c,Ki),Yn.subVectors(Ci,Ri),$n.subVectors(Pi,Ci),si.subVectors(Ri,Pi);let t=[0,-Yn.z,Yn.y,0,-$n.z,$n.y,0,-si.z,si.y,Yn.z,0,-Yn.x,$n.z,0,-$n.x,si.z,0,-si.x,-Yn.y,Yn.x,0,-$n.y,$n.x,0,-si.y,si.x,0];return!Ns(t,Ri,Ci,Pi,wr)||(t=[1,0,0,0,1,0,0,0,1],!Ns(t,Ri,Ci,Pi,wr))?!1:(Tr.crossVectors(Yn,$n),t=[Tr.x,Tr.y,Tr.z],Ns(t,Ri,Ci,Pi,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],hn=new Z,Er=new gr,Ri=new Z,Ci=new Z,Pi=new Z,Yn=new Z,$n=new Z,si=new Z,Ki=new Z,wr=new Z,Tr=new Z,ai=new Z;function Ns(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ai.fromArray(n,s);const o=r.x*Math.abs(ai.x)+r.y*Math.abs(ai.y)+r.z*Math.abs(ai.z),l=e.dot(ai),c=t.dot(ai),u=i.dot(ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ct=new Z,Ar=new ht;let kd=0;class An{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=To,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==To&&(e.usage=this.usage),e}}class mc extends An{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class gc extends An{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Yt extends An{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Gd=new gr,Zi=new Z,Is=new Z;class so{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Gd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zi.subVectors(e,this.center);const t=Zi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zi,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Is.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zi.copy(e.center).add(Is)),this.expandByPoint(Zi.copy(e.center).sub(Is))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Hd=0;const sn=new bt,Us=new Ot,Li=new Z,nn=new gr,Ji=new gr,It=new Z;class ln extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?gc:mc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,i){return sn.makeTranslation(e,t,i),this.applyMatrix4(sn),this}scale(e,t,i){return sn.makeScale(e,t,i),this.applyMatrix4(sn),this}lookAt(e){return Us.lookAt(e),Us.updateMatrix(),this.applyMatrix4(Us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ji.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(nn.min,Ji.min),nn.expandByPoint(It),It.addVectors(nn.max,Ji.max),nn.expandByPoint(It)):(nn.expandByPoint(Ji.min),nn.expandByPoint(Ji.max))}nn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(It));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)It.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(e,c),It.add(Li)),r=Math.max(r,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new Z,l[_]=new Z;const c=new Z,u=new Z,h=new Z,d=new ht,f=new ht,g=new ht,M=new Z,m=new Z;function p(_,v,z){c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,z),d.fromBufferAttribute(s,_),f.fromBufferAttribute(s,v),g.fromBufferAttribute(s,z),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),o[_].add(M),o[v].add(M),o[z].add(M),l[_].add(m),l[v].add(m),l[z].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let _=0,v=E.length;_<v;++_){const z=E[_],P=z.start,k=z.count;for(let F=P,W=P+k;F<W;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const T=new Z,y=new Z,w=new Z,R=new Z;function b(_){w.fromBufferAttribute(r,_),R.copy(w);const v=o[_];T.copy(v),T.sub(w.multiplyScalar(w.dot(v))).normalize(),y.crossVectors(R,v);const P=y.dot(l[_])<0?-1:1;a.setXYZW(_,T.x,T.y,T.z,P)}for(let _=0,v=E.length;_<v;++_){const z=E[_],P=z.start,k=z.count;for(let F=P,W=P+k;F<W;F+=3)b(e.getX(F+0)),b(e.getX(F+1)),b(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const r=new Z,s=new Z,a=new Z,o=new Z,l=new Z,c=new Z,u=new Z,h=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new An(d,u,h)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ln,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Vd=0;class xr extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Oi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Js,this.blendDst=Qs,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Js&&(i.blendSrc=this.blendSrc),this.blendDst!==Qs&&(i.blendDst=this.blendDst),this.blendEquation!==fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Fn=new Z,Fs=new Z,Rr=new Z,Kn=new Z,Os=new Z,Cr=new Z,Bs=new Z;class Wd{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Fs.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Fs);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=Kn.dot(this.direction),l=-Kn.dot(Rr),c=Kn.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const M=1/u;h*=M,d*=M,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Fs).addScaledVector(Rr,d),f}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const i=Fn.dot(this.direction),r=Fn.dot(Fn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,i,r,s){Os.subVectors(t,e),Cr.subVectors(i,e),Bs.crossVectors(Os,Cr);let a=this.direction.dot(Bs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);const l=o*this.direction.dot(Cr.crossVectors(Kn,Cr));if(l<0)return null;const c=o*this.direction.dot(Os.cross(Kn));if(c<0||l+c>a)return null;const u=-o*Kn.dot(Bs);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xc extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Go=new bt,oi=new Wd,Pr=new so,Ho=new Z,Lr=new Z,Dr=new Z,Nr=new Z,zs=new Z,Ir=new Z,Vo=new Z,Ur=new Z;class Pn extends Ot{constructor(e=new ln,t=new xc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Ir.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(zs.fromBufferAttribute(h,e),a?Ir.addScaledVector(zs,u):Ir.addScaledVector(zs.sub(t),u))}t.add(Ir)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(s),oi.copy(e.ray).recast(e.near),!(Pr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Pr,Ho)===null||oi.origin.distanceToSquared(Ho)>(e.far-e.near)**2))&&(Go.copy(s).invert(),oi.copy(e.ray).applyMatrix4(Go),!(i.boundingBox!==null&&oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const m=d[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,w=T;y<w;y+=3){const R=o.getX(y),b=o.getX(y+1),_=o.getX(y+2);r=Fr(this,p,e,i,c,u,h,R,b,_),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const E=o.getX(m),T=o.getX(m+1),y=o.getX(m+2);r=Fr(this,a,e,i,c,u,h,E,T,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const m=d[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,w=T;y<w;y+=3){const R=y,b=y+1,_=y+2;r=Fr(this,p,e,i,c,u,h,R,b,_),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const E=m,T=m+1,y=m+2;r=Fr(this,a,e,i,c,u,h,E,T,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function jd(n,e,t,i,r,s,a,o){let l;if(e.side===Jt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ti,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:n}}function Fr(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Lr),n.getVertexPosition(l,Dr),n.getVertexPosition(c,Nr);const u=jd(n,e,t,i,Lr,Dr,Nr,Vo);if(u){const h=new Z;pn.getBarycoord(Vo,Lr,Dr,Nr,h),r&&(u.uv=pn.getInterpolatedAttribute(r,o,l,c,h,new ht)),s&&(u.uv1=pn.getInterpolatedAttribute(s,o,l,c,h,new ht)),a&&(u.normal=pn.getInterpolatedAttribute(a,o,l,c,h,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new Z,materialIndex:0};pn.getNormal(Lr,Dr,Nr,d.normal),u.face=d,u.barycoord=h}return u}class ss extends jt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Ft,u=Ft,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ks=new Z,Xd=new Z,qd=new nt;class hi{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ks.subVectors(i,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ks),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||qd.getNormalMatrix(e),r=this.coplanarPoint(ks).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new so,Yd=new ht(.5,.5),Or=new Z;class ao{constructor(e=new hi,t=new hi,i=new hi,r=new hi,s=new hi,a=new hi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],M=s[9],m=s[10],p=s[11],E=s[12],T=s[13],y=s[14],w=s[15];if(r[0].setComponents(c-a,f-u,p-g,w-E).normalize(),r[1].setComponents(c+a,f+u,p+g,w+E).normalize(),r[2].setComponents(c+o,f+h,p+M,w+T).normalize(),r[3].setComponents(c-o,f-h,p-M,w-T).normalize(),i)r[4].setComponents(l,d,m,y).normalize(),r[5].setComponents(c-l,f-d,p-m,w-y).normalize();else if(r[4].setComponents(c-l,f-d,p-m,w-y).normalize(),t===yn)r[5].setComponents(c+l,f+d,p+m,w+y).normalize();else if(t===cr)r[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){li.center.set(0,0,0);const t=Yd.distanceTo(e.center);return li.radius=.7071067811865476+t,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Or.x=r.normal.x>0?e.max.x:e.min.x,Or.y=r.normal.y>0?e.max.y:e.min.y,Or.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _c extends jt{constructor(e=[],t=xi,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dr extends jt{constructor(e,t,i=Rn,r,s,a,o=Ft,l=Ft,c,u=Hn,h=1){if(u!==Hn&&u!==gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $d extends dr{constructor(e,t=Rn,i=xi,r,s,a=Ft,o=Ft,l,c=Hn){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vc extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _r extends ln{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function g(M,m,p,E,T,y,w,R,b,_,v){const z=y/b,P=w/_,k=y/2,F=w/2,W=R/2,X=b+1,H=_+1;let N=0,oe=0;const ee=new Z;for(let J=0;J<H;J++){const ae=J*P-F;for(let he=0;he<X;he++){const ve=he*z-k;ee[M]=ve*E,ee[m]=ae*T,ee[p]=W,c.push(ee.x,ee.y,ee.z),ee[M]=0,ee[m]=0,ee[p]=R>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(he/b),h.push(1-J/_),N+=1}}for(let J=0;J<_;J++)for(let ae=0;ae<b;ae++){const he=d+ae+X*J,ve=d+ae+X*(J+1),fe=d+(ae+1)+X*(J+1),le=d+(ae+1)+X*J;l.push(he,ve,le),l.push(ve,fe,le),oe+=6}o.addGroup(f,oe,v),f+=oe,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class as extends ln{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],M=[],m=[];for(let p=0;p<u;p++){const E=p*d-a;for(let T=0;T<c;T++){const y=T*h-s;g.push(y,-E,0),M.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){const T=E+c*p,y=E+c*(p+1),w=E+1+c*(p+1),R=E+1+c*p;f.push(T,y,R),f.push(y,w,R)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.width,e.height,e.widthSegments,e.heightSegments)}}function Wi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qt(n){const e={};for(let t=0;t<n.length;t++){const i=Wi(n[t]);for(const r in i)e[r]=i[r]}return e}function Kd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Zd={clone:Wi,merge:qt};var Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class eh extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hr extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class th extends hr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class nh extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ih extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Gs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Wo(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Wo(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Wo(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class rh{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sh=new rh;class oo{constructor(e){this.manager=e!==void 0?e:sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}oo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Di=new WeakMap;class ah extends oo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Gs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Di.get(a);h===void 0&&(h=[],Di.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=ur("img");function l(){u(),t&&t(this);const h=Di.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Di.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Gs.remove(`image:${e}`);const d=Di.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}Di.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gs.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class oh extends oo{constructor(e){super(e)}load(e,t,i,r){const s=new jt,a=new ah(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Sc extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class lh extends Sc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Hs=new bt,jo=new Z,Xo=new Z;class ch{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(jo),Xo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xo),t.updateMatrixWorld(),Hs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hs,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===cr||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Br=new Z,zr=new En,_n=new Z;class bc extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,zr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,_n.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Br,zr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,_n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new Z,qo=new ht,Yo=new ht;class fn extends bc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,qo,Yo),t.subVectors(Yo,qo)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class os extends bc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uh extends ch{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dh extends Sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ni=-90,Ii=1;class hh extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(Ni,Ii,e,t);r.layers=this.layers,this.add(r);const s=new fn(Ni,Ii,e,t);s.layers=this.layers,this.add(s);const a=new fn(Ni,Ii,e,t);a.layers=this.layers,this.add(a);const o=new fn(Ni,Ii,e,t);o.layers=this.layers,this.add(o);const l=new fn(Ni,Ii,e,t);l.layers=this.layers,this.add(l);const c=new fn(Ni,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class fh extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function $o(n,e,t,i){const r=ph(i);switch(t){case oc:return n*e;case cc:return n*e/r.components*r.byteLength;case Qa:return n*e/r.components*r.byteLength;case Hi:return n*e*2/r.components*r.byteLength;case eo:return n*e*2/r.components*r.byteLength;case lc:return n*e*3/r.components*r.byteLength;case mn:return n*e*4/r.components*r.byteLength;case to:return n*e*4/r.components*r.byteLength;case $r:case Kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ca:case da:return Math.max(n,16)*Math.max(e,8)/4;case la:case ua:return Math.max(n,8)*Math.max(e,8)/2;case ha:case fa:case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pa:case xa:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ba:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case La:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Na:case Ia:case Ua:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fa:case Oa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ba:case za:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ph(n){switch(n){case rn:case ic:return{byteLength:1,components:1};case or:case rc:case Gn:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Rn:case Ka:case bn:return{byteLength:4,components:1};case sc:case ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ya}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ya);function yc(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function mh(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],M=h[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,h[d]=M)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const M=h[f];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xh=`#ifdef USE_ALPHAHASH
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
#endif`,_h=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bh=`#ifdef USE_AOMAP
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
#endif`,yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eh=`#ifdef USE_BATCHING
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
#endif`,wh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Th=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ah=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rh=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Ph=`#ifdef USE_BUMPMAP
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
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Oh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zh=`#define PI 3.141592653589793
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
#endif`,Gh=`vec3 transformedNormal = objectNormal;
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
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xh="gl_FragColor = linearToOutputTexel( gl_FragColor );",qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yh=`#ifdef USE_ENVMAP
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
#endif`,$h=`#ifdef USE_ENVMAP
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
#endif`,Zh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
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
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`uniform sampler2D dfgLUT;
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
}`,gf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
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
#endif`,Wf=`#ifdef OPAQUE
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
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
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,up=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mp=`varying vec3 vWorldDirection;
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
}`,bp=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
}`,Ep=`#define DISTANCE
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
}`,wp=`#define DISTANCE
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
}`,Rp=`uniform float scale;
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
}`,Pp=`#include <common>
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#define LAMBERT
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
}`,Np=`#define LAMBERT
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
}`,Ip=`#define MATCAP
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
}`,Up=`#define MATCAP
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
}`,Fp=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,Bp=`#define PHONG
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
}`,zp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Wp=`uniform float size;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:gh,alphahash_pars_fragment:xh,alphamap_fragment:_h,alphamap_pars_fragment:vh,alphatest_fragment:Mh,alphatest_pars_fragment:Sh,aomap_fragment:bh,aomap_pars_fragment:yh,batching_pars_vertex:Eh,batching_vertex:wh,begin_vertex:Th,beginnormal_vertex:Ah,bsdfs:Rh,iridescence_fragment:Ch,bumpmap_pars_fragment:Ph,clipping_planes_fragment:Lh,clipping_planes_pars_fragment:Dh,clipping_planes_pars_vertex:Nh,clipping_planes_vertex:Ih,color_fragment:Uh,color_pars_fragment:Fh,color_pars_vertex:Oh,color_vertex:Bh,common:zh,cube_uv_reflection_fragment:kh,defaultnormal_vertex:Gh,displacementmap_pars_vertex:Hh,displacementmap_vertex:Vh,emissivemap_fragment:Wh,emissivemap_pars_fragment:jh,colorspace_fragment:Xh,colorspace_pars_fragment:qh,envmap_fragment:Yh,envmap_common_pars_fragment:$h,envmap_pars_fragment:Kh,envmap_pars_vertex:Zh,envmap_physical_pars_fragment:cf,envmap_vertex:Jh,fog_vertex:Qh,fog_pars_vertex:ef,fog_fragment:tf,fog_pars_fragment:nf,gradientmap_pars_fragment:rf,lightmap_pars_fragment:sf,lights_lambert_fragment:af,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:uf,lights_toon_pars_fragment:df,lights_phong_fragment:hf,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:xf,lights_fragment_end:_f,logdepthbuf_fragment:vf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:bf,map_fragment:yf,map_pars_fragment:Ef,map_particle_fragment:wf,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Cf,morphcolor_vertex:Pf,morphnormal_vertex:Lf,morphtarget_pars_vertex:Df,morphtarget_vertex:Nf,normal_fragment_begin:If,normal_fragment_maps:Uf,normal_pars_fragment:Ff,normal_pars_vertex:Of,normal_vertex:Bf,normalmap_pars_fragment:zf,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:Gf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Vf,opaque_fragment:Wf,packing:jf,premultiplied_alpha_fragment:Xf,project_vertex:qf,dithering_fragment:Yf,dithering_pars_fragment:$f,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:Qf,shadowmap_vertex:ep,shadowmask_pars_fragment:tp,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:rp,skinnormal_vertex:sp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:up,transmission_pars_fragment:dp,uv_pars_fragment:hp,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:xp,backgroundCube_vert:_p,backgroundCube_frag:vp,cube_vert:Mp,cube_frag:Sp,depth_vert:bp,depth_frag:yp,distance_vert:Ep,distance_frag:wp,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:Rp,linedashed_frag:Cp,meshbasic_vert:Pp,meshbasic_frag:Lp,meshlambert_vert:Dp,meshlambert_frag:Np,meshmatcap_vert:Ip,meshmatcap_frag:Up,meshnormal_vert:Fp,meshnormal_frag:Op,meshphong_vert:Bp,meshphong_frag:zp,meshphysical_vert:kp,meshphysical_frag:Gp,meshtoon_vert:Hp,meshtoon_frag:Vp,points_vert:Wp,points_frag:jp,shadow_vert:Xp,shadow_frag:qp,sprite_vert:Yp,sprite_frag:$p},Re={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Sn={basic:{uniforms:qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:qt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:qt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ot(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:qt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:qt([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:qt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:qt([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:qt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:qt([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:qt([Re.common,Re.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:qt([Re.lights,Re.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Sn.physical={uniforms:qt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const kr={r:0,b:0,g:0},ci=new Cn,Kp=new bt;function Zp(n,e,t,i,r,s){const a=new ot(0);let o=r===!0?0:1,l,c,u=null,h=0,d=null;function f(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){const y=E.backgroundBlurriness>0;T=e.get(T,y)}return T}function g(E){let T=!1;const y=f(E);y===null?m(a,o):y&&y.isColor&&(m(y,1),T=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,T){const y=f(T);y&&(y.isCubeTexture||y.mapping===rs)?(c===void 0&&(c=new Pn(new _r(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Wi(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ci.copy(T.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(ci)),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==xt,(u!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Pn(new as(2,2),new Ln({name:"BackgroundMaterial",uniforms:Wi(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,T){E.getRGB(kr,Mc(n)),t.buffers.color.setClear(kr.r,kr.g,kr.b,T,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,m(a,o)},render:g,addToRenderList:M,dispose:p}}function Jp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(P,k,F,W,X){let H=!1;const N=h(P,W,F,k);s!==N&&(s=N,c(s.object)),H=f(P,W,F,X),H&&g(P,W,F,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(P,k,F,W),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,k,F,W){const X=W.wireframe===!0;let H=i[k.id];H===void 0&&(H={},i[k.id]=H);const N=P.isInstancedMesh===!0?P.id:0;let oe=H[N];oe===void 0&&(oe={},H[N]=oe);let ee=oe[F.id];ee===void 0&&(ee={},oe[F.id]=ee);let J=ee[X];return J===void 0&&(J=d(l()),ee[X]=J),J}function d(P){const k=[],F=[],W=[];for(let X=0;X<t;X++)k[X]=0,F[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:W,object:P,attributes:{},index:null}}function f(P,k,F,W){const X=s.attributes,H=k.attributes;let N=0;const oe=F.getAttributes();for(const ee in oe)if(oe[ee].location>=0){const ae=X[ee];let he=H[ee];if(he===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(he=P.instanceColor)),ae===void 0||ae.attribute!==he||he&&ae.data!==he.data)return!0;N++}return s.attributesNum!==N||s.index!==W}function g(P,k,F,W){const X={},H=k.attributes;let N=0;const oe=F.getAttributes();for(const ee in oe)if(oe[ee].location>=0){let ae=H[ee];ae===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor));const he={};he.attribute=ae,ae&&ae.data&&(he.data=ae.data),X[ee]=he,N++}s.attributes=X,s.attributesNum=N,s.index=W}function M(){const P=s.newAttributes;for(let k=0,F=P.length;k<F;k++)P[k]=0}function m(P){p(P,0)}function p(P,k){const F=s.newAttributes,W=s.enabledAttributes,X=s.attributeDivisors;F[P]=1,W[P]===0&&(n.enableVertexAttribArray(P),W[P]=1),X[P]!==k&&(n.vertexAttribDivisor(P,k),X[P]=k)}function E(){const P=s.newAttributes,k=s.enabledAttributes;for(let F=0,W=k.length;F<W;F++)k[F]!==P[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function T(P,k,F,W,X,H,N){N===!0?n.vertexAttribIPointer(P,k,F,X,H):n.vertexAttribPointer(P,k,F,W,X,H)}function y(P,k,F,W){M();const X=W.attributes,H=F.getAttributes(),N=k.defaultAttributeValues;for(const oe in H){const ee=H[oe];if(ee.location>=0){let J=X[oe];if(J===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){const ae=J.normalized,he=J.itemSize,ve=e.get(J);if(ve===void 0)continue;const fe=ve.buffer,le=ve.type,B=ve.bytesPerElement,ne=le===n.INT||le===n.UNSIGNED_INT||J.gpuType===Ka;if(J.isInterleavedBufferAttribute){const ue=J.data,we=ue.stride,ye=J.offset;if(ue.isInstancedInterleavedBuffer){for(let Te=0;Te<ee.locationSize;Te++)p(ee.location+Te,ue.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Te=0;Te<ee.locationSize;Te++)m(ee.location+Te);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Te=0;Te<ee.locationSize;Te++)T(ee.location+Te,he/ee.locationSize,le,ae,we*B,(ye+he/ee.locationSize*Te)*B,ne)}else{if(J.isInstancedBufferAttribute){for(let ue=0;ue<ee.locationSize;ue++)p(ee.location+ue,J.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ue=0;ue<ee.locationSize;ue++)m(ee.location+ue);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let ue=0;ue<ee.locationSize;ue++)T(ee.location+ue,he/ee.locationSize,le,ae,he*B,he/ee.locationSize*ue*B,ne)}}else if(N!==void 0){const ae=N[oe];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(ee.location,ae);break;case 3:n.vertexAttrib3fv(ee.location,ae);break;case 4:n.vertexAttrib4fv(ee.location,ae);break;default:n.vertexAttrib1fv(ee.location,ae)}}}}E()}function w(){v();for(const P in i){const k=i[P];for(const F in k){const W=k[F];for(const X in W){const H=W[X];for(const N in H)u(H[N].object),delete H[N];delete W[X]}}delete i[P]}}function R(P){if(i[P.id]===void 0)return;const k=i[P.id];for(const F in k){const W=k[F];for(const X in W){const H=W[X];for(const N in H)u(H[N].object),delete H[N];delete W[X]}}delete i[P.id]}function b(P){for(const k in i){const F=i[k];for(const W in F){const X=F[W];if(X[P.id]===void 0)continue;const H=X[P.id];for(const N in H)u(H[N].object),delete H[N];delete X[P.id]}}}function _(P){for(const k in i){const F=i[k],W=P.isInstancedMesh===!0?P.id:0,X=F[W];if(X!==void 0){for(const H in X){const N=X[H];for(const oe in N)u(N[oe].object),delete N[oe];delete X[H]}delete F[W],Object.keys(F).length===0&&delete i[k]}}}function v(){z(),a=!0,s!==r&&(s=r,c(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:v,resetDefaultState:z,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfObject:_,releaseStatesOfProgram:b,initAttributes:M,enableAttribute:m,disableUnusedAttributes:E}}function Qp(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let M=0;M<h;M++)g+=u[M]*d[M];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function em(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==mn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const _=b===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==rn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==bn&&!_)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:y,maxSamples:w,samples:R}}function tm(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new hi,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,M=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const E=s?0:i,T=E*4;let y=p.clippingState||null;l.value=y,y=u(g,d,T,f);for(let w=0;w!==T;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){const M=h!==null?h.length:0;let m=null;if(M!==0){if(m=l.value,g!==!0||m===null){const p=f+M*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=f;T!==M;++T,y+=4)a.copy(h[T]).applyMatrix4(E,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}const ei=4,Ko=[.125,.215,.35,.446,.526,.582],pi=20,nm=256,Qi=new os,Zo=new ot;let Vs=null,Ws=0,js=0,Xs=!1;const im=new Z;class Jo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=im}=s;Vs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Xs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vs,Ws,js),this._renderer.xr.enabled=Xs,e.scissorTest=!1,Ui(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Xs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:Gn,format:mn,colorSpace:Vi,depthBuffer:!1},r=Qo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qo(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=rm(s)),this._blurMaterial=am(s,e,t),this._ggxMaterial=sm(s,e,t)}return r}_compileMaterial(e){const t=new Pn(new ln,e);this._renderer.compile(t,Qi)}_sceneToCubeUV(e,t,i,r,s){const l=new fn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Zo),h.toneMapping=wn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pn(new _r,new xc({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,m=M.material;let p=!1;const E=e.background;E?E.isColor&&(m.color.copy(E),e.background=null,p=!0):(m.color.copy(Zo),p=!0);for(let T=0;T<6;T++){const y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[T],s.y,s.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[T]));const w=this._cubeSize;Ui(r,y*w,T>2?w:0,w,w),h.setRenderTarget(r),p&&h.render(M,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===xi||e.mapping===Gi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ui(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Qi)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=0+c*1.25,f=h*d,{_lodMax:g}=this,M=this._sizeLods[i],m=3*M*(i>g-ei?i-g+ei:0),p=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Ui(s,m,p,3*M,2*M),r.setRenderTarget(s),r.render(o,Qi),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,Ui(e,m,p,3*M,2*M),r.setRenderTarget(e),r.render(o,Qi)}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&dt("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[r];h.material=c;const d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*pi-1),M=s/g,m=isFinite(s)?1+Math.floor(u*M):pi;m>pi&&tt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const p=[];let E=0;for(let b=0;b<pi;++b){const _=b/M,v=Math.exp(-_*_/2);p.push(v),b===0?E+=v:b<m&&(E+=2*v)}for(let b=0;b<p.length;b++)p[b]=p[b]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;const y=this._sizeLods[r],w=3*y*(r>T-ei?r-T+ei:0),R=4*(this._cubeSize-y);Ui(t,w,R,3*y,2*y),l.setRenderTarget(t),l.render(h,Qi)}}function rm(n){const e=[],t=[],i=[];let r=n;const s=n-ei+1+Ko.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>n-ei?l=Ko[a-n+ei-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,M=3,m=2,p=1,E=new Float32Array(M*g*f),T=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let R=0;R<f;R++){const b=R%3*2/3-1,_=R>2?0:-1,v=[b,_,0,b+2/3,_,0,b+2/3,_+1,0,b,_,0,b+2/3,_+1,0,b,_+1,0];E.set(v,M*g*R),T.set(d,m*g*R);const z=[R,R,R,R,R,R];y.set(z,p*g*R)}const w=new ln;w.setAttribute("position",new An(E,M)),w.setAttribute("uv",new An(T,m)),w.setAttribute("faceIndex",new An(y,p)),i.push(new Pn(w,null)),r>ei&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Qo(n,e,t){const i=new Tn(n,e,t);return i.texture.mapping=rs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ui(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function sm(n,e,t){return new Ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:nm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ls(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function am(n,e,t){const i=new Float32Array(pi),r=new Z(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ls(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function el(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ls(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function tl(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ls(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ls(){return`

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
	`}class Ec extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _r(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:Wi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:zn});s.uniforms.tEquirect.value=t;const a=new Pn(r,s),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Pt),new hh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function om(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===Yr||f===ms)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new Ec(g.height);return M.fromEquirectangularTexture(n,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,g=f===Yr||f===ms,M=f===xi||f===Gi;if(g||M){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Jo(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const E=d.image;return g&&E&&E.height>0||M&&E&&l(E)?(i===null&&(i=new Jo(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Yr?d.mapping=xi:f===ms&&(d.mapping=Gi),d}function l(d){let f=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function lm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ns("WebGLRenderer: "+i+" extension not supported."),r}}}function cm(n,e,t,i){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let M=0;if(g===void 0)return;if(f!==null){const E=f.array;M=f.version;for(let T=0,y=E.length;T<y;T+=3){const w=E[T+0],R=E[T+1],b=E[T+2];d.push(w,R,R,b,b,w)}}else{const E=g.array;M=g.version;for(let T=0,y=E.length/3-1;T<y;T+=3){const w=T+0,R=T+1,b=T+2;d.push(w,R,R,b,b,w)}}const m=new(g.count>=65535?gc:mc)(d,1);m.version=M;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function um(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*a,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function h(d,f,g,M){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,M,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*M[E];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function dm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hm(n,e,t){const i=new WeakMap,r=new wt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let v=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let y=o.attributes.position.count*T,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const R=new Float32Array(y*w*4*h),b=new hc(R,y,w,h);b.type=bn,b.needsUpdate=!0;const _=T*4;for(let z=0;z<h;z++){const P=m[z],k=p[z],F=E[z],W=y*w*4*z;for(let X=0;X<P.count;X++){const H=X*_;f===!0&&(r.fromBufferAttribute(P,X),R[W+H+0]=r.x,R[W+H+1]=r.y,R[W+H+2]=r.z,R[W+H+3]=0),g===!0&&(r.fromBufferAttribute(k,X),R[W+H+4]=r.x,R[W+H+5]=r.y,R[W+H+6]=r.z,R[W+H+7]=0),M===!0&&(r.fromBufferAttribute(F,X),R[W+H+8]=r.x,R[W+H+9]=r.y,R[W+H+10]=r.z,R[W+H+11]=F.itemSize===4?r.w:1)}}d={count:h,texture:b,size:new ht(y,w)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function fm(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const pm={[Kl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[ec]:"AGX_TONE_MAPPING",[tc]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};function mm(n,e,t,i,r){const s=new Tn(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),a=new Tn(e,t,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),o=new ln;o.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const l=new eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Pn(o,l),u=new os(-1,1,1,-1,0,1);let h=null,d=null,f=!1,g,M=null,m=[],p=!1;this.setSize=function(E,T){s.setSize(E,T),a.setSize(E,T);for(let y=0;y<m.length;y++){const w=m[y];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){m=E,p=m.length>0&&m[0].isRenderPass===!0;const T=s.width,y=s.height;for(let w=0;w<m.length;w++){const R=m[w];R.setSize&&R.setSize(T,y)}},this.begin=function(E,T){if(f||E.toneMapping===wn&&m.length===0)return!1;if(M=T,T!==null){const y=T.width,w=T.height;(s.width!==y||s.height!==w)&&this.setSize(y,w)}return p===!1&&E.setRenderTarget(s),g=E.toneMapping,E.toneMapping=wn,!0},this.hasRenderPass=function(){return p},this.end=function(E,T){E.toneMapping=g,f=!0;let y=s,w=a;for(let R=0;R<m.length;R++){const b=m[R];if(b.enabled!==!1&&(b.render(E,w,y,T),b.needsSwap!==!1)){const _=y;y=w,w=_}}if(h!==E.outputColorSpace||d!==E.toneMapping){h=E.outputColorSpace,d=E.toneMapping,l.defines={},ct.getTransfer(h)===xt&&(l.defines.SRGB_TRANSFER="");const R=pm[d];R&&(l.defines[R]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(M),E.render(c,u),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}const wc=new jt,Ga=new dr(1,1),Tc=new hc,Ac=new Ld,Rc=new _c,nl=[],il=[],rl=new Float32Array(16),sl=new Float32Array(9),al=new Float32Array(4);function qi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=nl[r];if(s===void 0&&(s=new Float32Array(r),nl[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cs(n,e){let t=il[e];t===void 0&&(t=new Int32Array(e),il[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function _m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function Mm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;al.set(i),n.uniformMatrix2fv(this.addr,!1,al),Dt(t,i)}}function Sm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;sl.set(i),n.uniformMatrix3fv(this.addr,!1,sl),Dt(t,i)}}function bm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;rl.set(i),n.uniformMatrix4fv(this.addr,!1,rl),Dt(t,i)}}function ym(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function Tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function Am(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function Cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function Lm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ga.compareFunction=t.isReversedDepthBuffer()?io:no,s=Ga):s=wc,t.setTexture2D(e||s,r)}function Dm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ac,r)}function Nm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Rc,r)}function Im(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Tc,r)}function Um(n){switch(n){case 5126:return gm;case 35664:return xm;case 35665:return _m;case 35666:return vm;case 35674:return Mm;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return ym;case 35667:case 35671:return Em;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Rm;case 36295:return Cm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Im}}function Fm(n,e){n.uniform1fv(this.addr,e)}function Om(n,e){const t=qi(e,this.size,2);n.uniform2fv(this.addr,t)}function Bm(n,e){const t=qi(e,this.size,3);n.uniform3fv(this.addr,t)}function zm(n,e){const t=qi(e,this.size,4);n.uniform4fv(this.addr,t)}function km(n,e){const t=qi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gm(n,e){const t=qi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hm(n,e){const t=qi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vm(n,e){n.uniform1iv(this.addr,e)}function Wm(n,e){n.uniform2iv(this.addr,e)}function jm(n,e){n.uniform3iv(this.addr,e)}function Xm(n,e){n.uniform4iv(this.addr,e)}function qm(n,e){n.uniform1uiv(this.addr,e)}function Ym(n,e){n.uniform2uiv(this.addr,e)}function $m(n,e){n.uniform3uiv(this.addr,e)}function Km(n,e){n.uniform4uiv(this.addr,e)}function Zm(n,e,t){const i=this.cache,r=e.length,s=cs(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ga:a=wc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Jm(n,e,t){const i=this.cache,r=e.length,s=cs(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ac,s[a])}function Qm(n,e,t){const i=this.cache,r=e.length,s=cs(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Rc,s[a])}function eg(n,e,t){const i=this.cache,r=e.length,s=cs(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Tc,s[a])}function tg(n){switch(n){case 5126:return Fm;case 35664:return Om;case 35665:return Bm;case 35666:return zm;case 35674:return km;case 35675:return Gm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Wm;case 35668:case 35672:return jm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return $m;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return eg}}class ng{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Um(t.type)}}class ig{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tg(t.type)}}class rg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const qs=/(\w+)(\])?(\[|\.)?/g;function ol(n,e){n.seq.push(e),n.map[e.id]=e}function sg(n,e,t){const i=n.name,r=i.length;for(qs.lastIndex=0;;){const s=qs.exec(i),a=qs.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ol(t,c===void 0?new ng(o,n,e):new ig(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new rg(o),ol(t,h)),t=h}}}class Qr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sg(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ll(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ag=37297;let og=0;function lg(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const cl=new nt;function cg(n){ct._getMatrix(cl,ct.workingColorSpace,n);const e=`mat3( ${cl.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case ts:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ul(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+lg(n.getShaderSource(e),o)}else return s}function ug(n,e){const t=cg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const dg={[Kl]:"Linear",[Zl]:"Reinhard",[Jl]:"Cineon",[$a]:"ACESFilmic",[ec]:"AgX",[tc]:"Neutral",[Ql]:"Custom"};function hg(n,e){const t=dg[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gr=new Z;function fg(){ct.getLuminanceCoefficients(Gr);const n=Gr.x.toFixed(4),e=Gr.y.toFixed(4),t=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function mg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ir(n){return n!==""}function dl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(n){return n.replace(xg,vg)}const _g=new Map;function vg(n,e){let t=it[e];if(t===void 0){const i=_g.get(e);if(i!==void 0)t=it[i],tt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ha(t)}const Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(n){return n.replace(Mg,Sg)}function Sg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const bg={[qr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function yg(n){return bg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Eg={[xi]:"ENVMAP_TYPE_CUBE",[Gi]:"ENVMAP_TYPE_CUBE",[rs]:"ENVMAP_TYPE_CUBE_UV"};function wg(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Eg[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Tg={[Gi]:"ENVMAP_MODE_REFRACTION"};function Ag(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Rg={[$l]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function Cg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Rg[n.combine]||"ENVMAP_BLENDING_NONE"}function Pg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Lg(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=yg(t),c=wg(t),u=Ag(t),h=Cg(t),d=Pg(t),f=pg(t),g=mg(s),M=r.createProgram();let m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(m=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?it.tonemapping_pars_fragment:"",t.toneMapping!==wn?hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ug("linearToOutputTexel",t.outputColorSpace),fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=Ha(a),a=dl(a,t),a=hl(a,t),o=Ha(o),o=dl(o,t),o=hl(o,t),a=fl(a),o=fl(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=E+m+a,y=E+p+o,w=ll(r,r.VERTEX_SHADER,T),R=ll(r,r.FRAGMENT_SHADER,y);r.attachShader(M,w),r.attachShader(M,R),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function b(P){if(n.debug.checkShaderErrors){const k=r.getProgramInfoLog(M)||"",F=r.getShaderInfoLog(w)||"",W=r.getShaderInfoLog(R)||"",X=k.trim(),H=F.trim(),N=W.trim();let oe=!0,ee=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(oe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,w,R);else{const J=ul(r,w,"vertex"),ae=ul(r,R,"fragment");dt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+J+`
`+ae)}else X!==""?tt("WebGLProgram: Program Info Log:",X):(H===""||N==="")&&(ee=!1);ee&&(P.diagnostics={runnable:oe,programLog:X,vertexShader:{log:H,prefix:m},fragmentShader:{log:N,prefix:p}})}r.deleteShader(w),r.deleteShader(R),_=new Qr(r,M),v=gg(r,M)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(M,ag)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=w,this.fragmentShader=R,this}let Dg=0;class Ng{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ig(e),t.set(e,i)),i}}class Ig{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}}function Ug(n,e,t,i,r,s){const a=new fc,o=new Ng,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function M(_,v,z,P,k){const F=P.fog,W=k.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||X,H),oe=N&&N.mapping===rs?N.image.height:null,ee=f[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const J=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ae=J!==void 0?J.length:0;let he=0;W.morphAttributes.position!==void 0&&(he=1),W.morphAttributes.normal!==void 0&&(he=2),W.morphAttributes.color!==void 0&&(he=3);let ve,fe,le,B;if(ee){const ie=Sn[ee];ve=ie.vertexShader,fe=ie.fragmentShader}else ve=_.vertexShader,fe=_.fragmentShader,o.update(_),le=o.getVertexShaderID(_),B=o.getFragmentShaderID(_);const ne=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),we=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,Te=!!_.map,rt=!!_.matcap,Xe=!!N,Ve=!!_.aoMap,Je=!!_.lightMap,qe=!!_.bumpMap,ft=!!_.normalMap,I=!!_.displacementMap,De=!!_.emissiveMap,Ke=!!_.metalnessMap,st=!!_.roughnessMap,Fe=_.anisotropy>0,L=_.clearcoat>0,S=_.dispersion>0,V=_.iridescence>0,ce=_.sheen>0,de=_.transmission>0,se=Fe&&!!_.anisotropyMap,Ne=L&&!!_.clearcoatMap,Ee=L&&!!_.clearcoatNormalMap,je=L&&!!_.clearcoatRoughnessMap,$e=V&&!!_.iridescenceMap,me=V&&!!_.iridescenceThicknessMap,_e=ce&&!!_.sheenColorMap,Ie=ce&&!!_.sheenRoughnessMap,Be=!!_.specularMap,Me=!!_.specularColorMap,et=!!_.specularIntensityMap,O=de&&!!_.transmissionMap,be=de&&!!_.thicknessMap,Se=!!_.gradientMap,Le=!!_.alphaMap,xe=_.alphaTest>0,re=!!_.alphaHash,C=!!_.extensions;let D=wn;_.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(D=n.toneMapping);const te={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:ve,fragmentShader:fe,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:we,instancingColor:we&&k.instanceColor!==null,instancingMorph:we&&k.morphTexture!==null,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Vi,alphaToCoverage:!!_.alphaToCoverage,map:Te,matcap:rt,envMap:Xe,envMapMode:Xe&&N.mapping,envMapCubeUVHeight:oe,aoMap:Ve,lightMap:Je,bumpMap:qe,normalMap:ft,displacementMap:I,emissiveMap:De,normalMapObjectSpace:ft&&_.normalMapType===pd,normalMapTangentSpace:ft&&_.normalMapType===uc,metalnessMap:Ke,roughnessMap:st,anisotropy:Fe,anisotropyMap:se,clearcoat:L,clearcoatMap:Ne,clearcoatNormalMap:Ee,clearcoatRoughnessMap:je,dispersion:S,iridescence:V,iridescenceMap:$e,iridescenceThicknessMap:me,sheen:ce,sheenColorMap:_e,sheenRoughnessMap:Ie,specularMap:Be,specularColorMap:Me,specularIntensityMap:et,transmission:de,transmissionMap:O,thicknessMap:be,gradientMap:Se,opaque:_.transparent===!1&&_.blending===Oi&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:xe,alphaHash:re,combine:_.combine,mapUv:Te&&g(_.map.channel),aoMapUv:Ve&&g(_.aoMap.channel),lightMapUv:Je&&g(_.lightMap.channel),bumpMapUv:qe&&g(_.bumpMap.channel),normalMapUv:ft&&g(_.normalMap.channel),displacementMapUv:I&&g(_.displacementMap.channel),emissiveMapUv:De&&g(_.emissiveMap.channel),metalnessMapUv:Ke&&g(_.metalnessMap.channel),roughnessMapUv:st&&g(_.roughnessMap.channel),anisotropyMapUv:se&&g(_.anisotropyMap.channel),clearcoatMapUv:Ne&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(_.sheenRoughnessMap.channel),specularMapUv:Be&&g(_.specularMap.channel),specularColorMapUv:Me&&g(_.specularColorMap.channel),specularIntensityMapUv:et&&g(_.specularIntensityMap.channel),transmissionMapUv:O&&g(_.transmissionMap.channel),thicknessMapUv:be&&g(_.thicknessMap.channel),alphaMapUv:Le&&g(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ft||Fe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(Te||Le),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&ft===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:he,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:D,decodeVideoTexture:Te&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zt,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:C&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(C&&_.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function m(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const z in _.defines)v.push(z),v.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(p(v,_),E(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function p(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function E(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function T(_){const v=f[_.type];let z;if(v){const P=Sn[v];z=Zd.clone(P.uniforms)}else z=_.uniforms;return z}function y(_,v){let z=u.get(v);return z!==void 0?++z.usedTimes:(z=new Lg(n,v,_,r),c.push(z),u.set(v,z)),z}function w(_){if(--_.usedTimes===0){const v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function b(){o.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:T,acquireProgram:y,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:b}}function Fg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ml(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,m,p){let E=n[e];return E===void 0?(E={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:p},n[e]=E):(E.id=d.id,E.object=d,E.geometry=f,E.material=g,E.materialVariant=a(d),E.groupOrder=M,E.renderOrder=d.renderOrder,E.z=m,E.group=p),e++,E}function l(d,f,g,M,m,p){const E=o(d,f,g,M,m,p);g.transmission>0?i.push(E):g.transparent===!0?r.push(E):t.push(E)}function c(d,f,g,M,m,p){const E=o(d,f,g,M,m,p);g.transmission>0?i.unshift(E):g.transparent===!0?r.unshift(E):t.unshift(E)}function u(d,f){t.length>1&&t.sort(d||Og),i.length>1&&i.sort(f||ml),r.length>1&&r.sort(f||ml)}function h(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Bg(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new gl,n.set(i,[a])):r>=s.length?(a=new gl,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function zg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new ot};break;case"SpotLight":t={position:new Z,direction:new Z,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function kg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Gg=0;function Hg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vg(n){const e=new zg,t=kg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);const r=new Z,s=new bt,a=new bt;function o(c){let u=0,h=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,E=0,T=0,y=0,w=0,R=0,b=0;c.sort(Hg);for(let v=0,z=c.length;v<z;v++){const P=c[v],k=P.color,F=P.intensity,W=P.distance;let X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hi?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*F,h+=k.g*F,d+=k.b*F;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],F);b++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const N=P.shadow,oe=t.get(P);oe.shadowIntensity=N.intensity,oe.shadowBias=N.bias,oe.shadowNormalBias=N.normalBias,oe.shadowRadius=N.radius,oe.shadowMapSize=N.mapSize,i.directionalShadow[f]=oe,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=P.shadow.matrix,E++}i.directional[f]=H,f++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(k).multiplyScalar(F),H.distance=W,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[M]=H;const N=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,N.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[M]=N.matrix,P.castShadow){const oe=t.get(P);oe.shadowIntensity=N.intensity,oe.shadowBias=N.bias,oe.shadowNormalBias=N.normalBias,oe.shadowRadius=N.radius,oe.shadowMapSize=N.mapSize,i.spotShadow[M]=oe,i.spotShadowMap[M]=X,y++}M++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(k).multiplyScalar(F),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=H,m++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const N=P.shadow,oe=t.get(P);oe.shadowIntensity=N.intensity,oe.shadowBias=N.bias,oe.shadowNormalBias=N.normalBias,oe.shadowRadius=N.radius,oe.shadowMapSize=N.mapSize,oe.shadowCameraNear=N.camera.near,oe.shadowCameraFar=N.camera.far,i.pointShadow[g]=oe,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=P.shadow.matrix,T++}i.point[g]=H,g++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(F),H.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const _=i.hash;(_.directionalLength!==f||_.pointLength!==g||_.spotLength!==M||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==E||_.numPointShadows!==T||_.numSpotShadows!==y||_.numSpotMaps!==w||_.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=M,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=y+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,_.directionalLength=f,_.pointLength=g,_.spotLength=M,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=E,_.numPointShadows=T,_.numSpotShadows=y,_.numSpotMaps=w,_.numLightProbes=b,i.version=Gg++)}function l(c,u){let h=0,d=0,f=0,g=0,M=0;const m=u.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const T=c[p];if(T.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(T.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(T.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const y=i.hemi[M];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),M++}}}return{setup:o,setupView:l,state:i}}function xl(n){const e=new Vg(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Wg(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new xl(n),e.set(r,[o])):s>=a.length?(o=new xl(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`,qg=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Yg=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],_l=new bt,er=new Z,Ys=new Z;function $g(n,e,t){let i=new ao;const r=new ht,s=new ht,a=new wt,o=new nh,l=new ih,c={},u=t.maxTextureSize,h={[ti]:Jt,[Jt]:ti,[Zt]:Zt},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:jg,fragmentShader:Xg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Pn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let p=this.type;this.render=function(R,b,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===ju&&(tt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=qr);const v=n.getRenderTarget(),z=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(zn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=p!==this.type;F&&b.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(X=>X.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,X=R.length;W<X;W++){const H=R[W],N=H.shadow;if(N===void 0){tt("WebGLShadowMap:",H,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const oe=N.getFrameExtents();r.multiply(oe),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/oe.x),r.x=s.x*oe.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/oe.y),r.y=s.y*oe.y,N.mapSize.y=s.y));const ee=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=ee,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===tr){if(H.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Tn(r.x,r.y,{format:Hi,type:Gn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),N.map.texture.name=H.name+".shadowMap",N.map.depthTexture=new dr(r.x,r.y,bn),N.map.depthTexture.name=H.name+".shadowMapDepth",N.map.depthTexture.format=Hn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ft,N.map.depthTexture.magFilter=Ft}else H.isPointLight?(N.map=new Ec(r.x),N.map.depthTexture=new $d(r.x,Rn)):(N.map=new Tn(r.x,r.y),N.map.depthTexture=new dr(r.x,r.y,Rn)),N.map.depthTexture.name=H.name+".shadowMap",N.map.depthTexture.format=Hn,this.type===qr?(N.map.depthTexture.compareFunction=ee?io:no,N.map.depthTexture.minFilter=Pt,N.map.depthTexture.magFilter=Pt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ft,N.map.depthTexture.magFilter=Ft);N.camera.updateProjectionMatrix()}const J=N.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<J;ae++){if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(N.map),n.clear());const he=N.getViewport(ae);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),k.viewport(a)}if(H.isPointLight){const he=N.camera,ve=N.matrix,fe=H.distance||he.far;fe!==he.far&&(he.far=fe,he.updateProjectionMatrix()),er.setFromMatrixPosition(H.matrixWorld),he.position.copy(er),Ys.copy(he.position),Ys.add(qg[ae]),he.up.copy(Yg[ae]),he.lookAt(Ys),he.updateMatrixWorld(),ve.makeTranslation(-er.x,-er.y,-er.z),_l.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),N._frustum.setFromProjectionMatrix(_l,he.coordinateSystem,he.reversedDepth)}else N.updateMatrices(H);i=N.getFrustum(),y(b,_,N.camera,H,this.type)}N.isPointLightShadow!==!0&&this.type===tr&&E(N,_),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,z,P)};function E(R,b){const _=e.update(M);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Tn(r.x,r.y,{format:Hi,type:Gn})),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(b,null,_,d,M,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(b,null,_,f,M,null)}function T(R,b,_,v){let z=null;const P=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)z=P;else if(z=_.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const k=z.uuid,F=b.uuid;let W=c[k];W===void 0&&(W={},c[k]=W);let X=W[F];X===void 0&&(X=z.clone(),W[F]=X,b.addEventListener("dispose",w)),z=X}if(z.visible=b.visible,z.wireframe=b.wireframe,v===tr?z.side=b.shadowSide!==null?b.shadowSide:b.side:z.side=b.shadowSide!==null?b.shadowSide:h[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,_.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const k=n.properties.get(z);k.light=_}return z}function y(R,b,_,v,z){if(R.visible===!1)return;if(R.layers.test(b.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&z===tr)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);const F=e.update(R),W=R.material;if(Array.isArray(W)){const X=F.groups;for(let H=0,N=X.length;H<N;H++){const oe=X[H],ee=W[oe.materialIndex];if(ee&&ee.visible){const J=T(R,ee,v,z);R.onBeforeShadow(n,R,b,_,F,J,oe),n.renderBufferDirect(_,null,F,J,R,oe),R.onAfterShadow(n,R,b,_,F,J,oe)}}}else if(W.visible){const X=T(R,W,v,z);R.onBeforeShadow(n,R,b,_,F,X,null),n.renderBufferDirect(_,null,F,X,R,null),R.onAfterShadow(n,R,b,_,F,X,null)}}const k=R.children;for(let F=0,W=k.length;F<W;F++)y(k[F],b,_,v,z)}function w(R){R.target.removeEventListener("dispose",w);for(const _ in c){const v=c[_],z=R.target.uuid;z in v&&(v[z].dispose(),delete v[z])}}}function Kg(n,e){function t(){let O=!1;const be=new wt;let Se=null;const Le=new wt(0,0,0,0);return{setMask:function(xe){Se!==xe&&!O&&(n.colorMask(xe,xe,xe,xe),Se=xe)},setLocked:function(xe){O=xe},setClear:function(xe,re,C,D,te){te===!0&&(xe*=D,re*=D,C*=D),be.set(xe,re,C,D),Le.equals(be)===!1&&(n.clearColor(xe,re,C,D),Le.copy(be))},reset:function(){O=!1,Se=null,Le.set(-1,0,0,0)}}}function i(){let O=!1,be=!1,Se=null,Le=null,xe=null;return{setReversed:function(re){if(be!==re){const C=e.get("EXT_clip_control");re?C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT):C.clipControlEXT(C.LOWER_LEFT_EXT,C.NEGATIVE_ONE_TO_ONE_EXT),be=re;const D=xe;xe=null,this.setClear(D)}},getReversed:function(){return be},setTest:function(re){re?ne(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(re){Se!==re&&!O&&(n.depthMask(re),Se=re)},setFunc:function(re){if(be&&(re=Ed[re]),Le!==re){switch(re){case ea:n.depthFunc(n.NEVER);break;case ta:n.depthFunc(n.ALWAYS);break;case na:n.depthFunc(n.LESS);break;case ki:n.depthFunc(n.LEQUAL);break;case ia:n.depthFunc(n.EQUAL);break;case ra:n.depthFunc(n.GEQUAL);break;case sa:n.depthFunc(n.GREATER);break;case aa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=re}},setLocked:function(re){O=re},setClear:function(re){xe!==re&&(xe=re,be&&(re=1-re),n.clearDepth(re))},reset:function(){O=!1,Se=null,Le=null,xe=null,be=!1}}}function r(){let O=!1,be=null,Se=null,Le=null,xe=null,re=null,C=null,D=null,te=null;return{setTest:function(ie){O||(ie?ne(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(ie){be!==ie&&!O&&(n.stencilMask(ie),be=ie)},setFunc:function(ie,j,K){(Se!==ie||Le!==j||xe!==K)&&(n.stencilFunc(ie,j,K),Se=ie,Le=j,xe=K)},setOp:function(ie,j,K){(re!==ie||C!==j||D!==K)&&(n.stencilOp(ie,j,K),re=ie,C=j,D=K)},setLocked:function(ie){O=ie},setClear:function(ie){te!==ie&&(n.clearStencil(ie),te=ie)},reset:function(){O=!1,be=null,Se=null,Le=null,xe=null,re=null,C=null,D=null,te=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,M=!1,m=null,p=null,E=null,T=null,y=null,w=null,R=null,b=new ot(0,0,0),_=0,v=!1,z=null,P=null,k=null,F=null,W=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,N=0;const oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(oe)[1]),H=N>=1):oe.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),H=N>=2);let ee=null,J={};const ae=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),ve=new wt().fromArray(ae),fe=new wt().fromArray(he);function le(O,be,Se,Le){const xe=new Uint8Array(4),re=n.createTexture();n.bindTexture(O,re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let C=0;C<Se;C++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(be+C,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return re}const B={};B[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(ki),qe(!1),ft(So),ne(n.CULL_FACE),Ve(zn);function ne(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ue(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function we(O,be){return h[O]!==be?(n.bindFramebuffer(O,be),h[O]=be,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=be),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=be),!0):!1}function ye(O,be){let Se=f,Le=!1;if(O){Se=d.get(be),Se===void 0&&(Se=[],d.set(be,Se));const xe=O.textures;if(Se.length!==xe.length||Se[0]!==n.COLOR_ATTACHMENT0){for(let re=0,C=xe.length;re<C;re++)Se[re]=n.COLOR_ATTACHMENT0+re;Se.length=xe.length,Le=!0}}else Se[0]!==n.BACK&&(Se[0]=n.BACK,Le=!0);Le&&n.drawBuffers(Se)}function Te(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const rt={[fi]:n.FUNC_ADD,[qu]:n.FUNC_SUBTRACT,[Yu]:n.FUNC_REVERSE_SUBTRACT};rt[$u]=n.MIN,rt[Ku]=n.MAX;const Xe={[Zu]:n.ZERO,[Ju]:n.ONE,[Qu]:n.SRC_COLOR,[Js]:n.SRC_ALPHA,[sd]:n.SRC_ALPHA_SATURATE,[id]:n.DST_COLOR,[td]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[Qs]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[nd]:n.ONE_MINUS_DST_ALPHA,[ad]:n.CONSTANT_COLOR,[od]:n.ONE_MINUS_CONSTANT_COLOR,[ld]:n.CONSTANT_ALPHA,[cd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(O,be,Se,Le,xe,re,C,D,te,ie){if(O===zn){M===!0&&(ue(n.BLEND),M=!1);return}if(M===!1&&(ne(n.BLEND),M=!0),O!==Xu){if(O!==m||ie!==v){if((p!==fi||y!==fi)&&(n.blendEquation(n.FUNC_ADD),p=fi,y=fi),ie)switch(O){case Oi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFunc(n.ONE,n.ONE);break;case yo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",O);break}else switch(O){case Oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yo:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eo:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",O);break}E=null,T=null,w=null,R=null,b.set(0,0,0),_=0,m=O,v=ie}return}xe=xe||be,re=re||Se,C=C||Le,(be!==p||xe!==y)&&(n.blendEquationSeparate(rt[be],rt[xe]),p=be,y=xe),(Se!==E||Le!==T||re!==w||C!==R)&&(n.blendFuncSeparate(Xe[Se],Xe[Le],Xe[re],Xe[C]),E=Se,T=Le,w=re,R=C),(D.equals(b)===!1||te!==_)&&(n.blendColor(D.r,D.g,D.b,te),b.copy(D),_=te),m=O,v=!1}function Je(O,be){O.side===Zt?ue(n.CULL_FACE):ne(n.CULL_FACE);let Se=O.side===Jt;be&&(Se=!Se),qe(Se),O.blending===Oi&&O.transparent===!1?Ve(zn):Ve(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const Le=O.stencilWrite;o.setTest(Le),Le&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),De(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(O){z!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),z=O)}function ft(O){O!==Vu?(ne(n.CULL_FACE),O!==P&&(O===So?n.cullFace(n.BACK):O===Wu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),P=O}function I(O){O!==k&&(H&&n.lineWidth(O),k=O)}function De(O,be,Se){O?(ne(n.POLYGON_OFFSET_FILL),(F!==be||W!==Se)&&(F=be,W=Se,a.getReversed()&&(be=-be),n.polygonOffset(be,Se))):ue(n.POLYGON_OFFSET_FILL)}function Ke(O){O?ne(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function st(O){O===void 0&&(O=n.TEXTURE0+X-1),ee!==O&&(n.activeTexture(O),ee=O)}function Fe(O,be,Se){Se===void 0&&(ee===null?Se=n.TEXTURE0+X-1:Se=ee);let Le=J[Se];Le===void 0&&(Le={type:void 0,texture:void 0},J[Se]=Le),(Le.type!==O||Le.texture!==be)&&(ee!==Se&&(n.activeTexture(Se),ee=Se),n.bindTexture(O,be||B[O]),Le.type=O,Le.texture=be)}function L(){const O=J[ee];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function ce(){try{n.texSubImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function de(){try{n.texSubImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function Ee(){try{n.texStorage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function je(){try{n.texStorage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function $e(){try{n.texImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function me(){try{n.texImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function _e(O){ve.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ve.copy(O))}function Ie(O){fe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function Be(O,be){let Se=c.get(be);Se===void 0&&(Se=new WeakMap,c.set(be,Se));let Le=Se.get(O);Le===void 0&&(Le=n.getUniformBlockIndex(be,O.name),Se.set(O,Le))}function Me(O,be){const Le=c.get(be).get(O);l.get(be)!==Le&&(n.uniformBlockBinding(be,Le,O.__bindingPointIndex),l.set(be,Le))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ee=null,J={},h={},d=new WeakMap,f=[],g=null,M=!1,m=null,p=null,E=null,T=null,y=null,w=null,R=null,b=new ot(0,0,0),_=0,v=!1,z=null,P=null,k=null,F=null,W=null,ve.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ne,disable:ue,bindFramebuffer:we,drawBuffers:ye,useProgram:Te,setBlending:Ve,setMaterial:Je,setFlipSided:qe,setCullFace:ft,setLineWidth:I,setPolygonOffset:De,setScissorTest:Ke,activeTexture:st,bindTexture:Fe,unbindTexture:L,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:$e,texImage3D:me,updateUBOMapping:Be,uniformBlockBinding:Me,texStorage2D:Ee,texStorage3D:je,texSubImage2D:ce,texSubImage3D:de,compressedTexSubImage2D:se,compressedTexSubImage3D:Ne,scissor:_e,viewport:Ie,reset:et}}function Zg(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return f?new OffscreenCanvas(L,S):ur("canvas")}function M(L,S,V){let ce=1;const de=Fe(L);if((de.width>V||de.height>V)&&(ce=V/Math.max(de.width,de.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const se=Math.floor(ce*de.width),Ne=Math.floor(ce*de.height);h===void 0&&(h=g(se,Ne));const Ee=S?g(se,Ne):h;return Ee.width=se,Ee.height=Ne,Ee.getContext("2d").drawImage(L,0,0,se,Ne),tt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+se+"x"+Ne+")."),Ee}else return"data"in L&&tt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(L,S,V,ce,de=!1){if(L!==null){if(n[L]!==void 0)return n[L];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let se=S;if(S===n.RED&&(V===n.FLOAT&&(se=n.R32F),V===n.HALF_FLOAT&&(se=n.R16F),V===n.UNSIGNED_BYTE&&(se=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.R8UI),V===n.UNSIGNED_SHORT&&(se=n.R16UI),V===n.UNSIGNED_INT&&(se=n.R32UI),V===n.BYTE&&(se=n.R8I),V===n.SHORT&&(se=n.R16I),V===n.INT&&(se=n.R32I)),S===n.RG&&(V===n.FLOAT&&(se=n.RG32F),V===n.HALF_FLOAT&&(se=n.RG16F),V===n.UNSIGNED_BYTE&&(se=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.RG8UI),V===n.UNSIGNED_SHORT&&(se=n.RG16UI),V===n.UNSIGNED_INT&&(se=n.RG32UI),V===n.BYTE&&(se=n.RG8I),V===n.SHORT&&(se=n.RG16I),V===n.INT&&(se=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.RGB8UI),V===n.UNSIGNED_SHORT&&(se=n.RGB16UI),V===n.UNSIGNED_INT&&(se=n.RGB32UI),V===n.BYTE&&(se=n.RGB8I),V===n.SHORT&&(se=n.RGB16I),V===n.INT&&(se=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),V===n.UNSIGNED_INT&&(se=n.RGBA32UI),V===n.BYTE&&(se=n.RGBA8I),V===n.SHORT&&(se=n.RGBA16I),V===n.INT&&(se=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),S===n.RGBA){const Ne=de?ts:ct.getTransfer(ce);V===n.FLOAT&&(se=n.RGBA32F),V===n.HALF_FLOAT&&(se=n.RGBA16F),V===n.UNSIGNED_BYTE&&(se=Ne===xt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(L,S){let V;return L?S===null||S===Rn||S===lr?V=n.DEPTH24_STENCIL8:S===bn?V=n.DEPTH32F_STENCIL8:S===or&&(V=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Rn||S===lr?V=n.DEPTH_COMPONENT24:S===bn?V=n.DEPTH_COMPONENT32F:S===or&&(V=n.DEPTH_COMPONENT16),V}function w(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ft&&L.minFilter!==Pt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function R(L){const S=L.target;S.removeEventListener("dispose",R),_(S),S.isVideoTexture&&u.delete(S)}function b(L){const S=L.target;S.removeEventListener("dispose",b),z(S)}function _(L){const S=i.get(L);if(S.__webglInit===void 0)return;const V=L.source,ce=d.get(V);if(ce){const de=ce[S.__cacheKey];de.usedTimes--,de.usedTimes===0&&v(L),Object.keys(ce).length===0&&d.delete(V)}i.remove(L)}function v(L){const S=i.get(L);n.deleteTexture(S.__webglTexture);const V=L.source,ce=d.get(V);delete ce[S.__cacheKey],a.memory.textures--}function z(L){const S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let de=0;de<S.__webglFramebuffer[ce].length;de++)n.deleteFramebuffer(S.__webglFramebuffer[ce][de]);else n.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[ce]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=L.textures;for(let ce=0,de=V.length;ce<de;ce++){const se=i.get(V[ce]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(V[ce])}i.remove(L)}let P=0;function k(){P=0}function F(){const L=P;return L>=r.maxTextures&&tt("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),P+=1,L}function W(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function X(L,S){const V=i.get(L);if(L.isVideoTexture&&Ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const ce=L.image;if(ce===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{B(V,L,S);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function H(L,S){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){B(V,L,S);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function N(L,S){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){B(V,L,S);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function oe(L,S){const V=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&V.__version!==L.version){ne(V,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}const ee={[ni]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[oa]:n.MIRRORED_REPEAT},J={[Ft]:n.NEAREST,[hd]:n.NEAREST_MIPMAP_NEAREST,[Mr]:n.NEAREST_MIPMAP_LINEAR,[Pt]:n.LINEAR,[gs]:n.LINEAR_MIPMAP_NEAREST,[Bn]:n.LINEAR_MIPMAP_LINEAR},ae={[md]:n.NEVER,[Md]:n.ALWAYS,[gd]:n.LESS,[no]:n.LEQUAL,[xd]:n.EQUAL,[io]:n.GEQUAL,[_d]:n.GREATER,[vd]:n.NOTEQUAL};function he(L,S){if(S.type===bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Pt||S.magFilter===gs||S.magFilter===Mr||S.magFilter===Bn||S.minFilter===Pt||S.minFilter===gs||S.minFilter===Mr||S.minFilter===Bn)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ee[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ee[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ee[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,J[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,J[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ft||S.minFilter!==Mr&&S.minFilter!==Bn||S.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ve(L,S){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",R));const ce=S.source;let de=d.get(ce);de===void 0&&(de={},d.set(ce,de));const se=W(S);if(se!==L.__cacheKey){de[se]===void 0&&(de[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),de[se].usedTimes++;const Ne=de[L.__cacheKey];Ne!==void 0&&(de[L.__cacheKey].usedTimes--,Ne.usedTimes===0&&v(S)),L.__cacheKey=se,L.__webglTexture=de[se].texture}return V}function fe(L,S,V){return Math.floor(Math.floor(L/V)/S)}function le(L,S,V,ce){const se=L.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,ce,S.data);else{se.sort((me,_e)=>me.start-_e.start);let Ne=0;for(let me=1;me<se.length;me++){const _e=se[Ne],Ie=se[me],Be=_e.start+_e.count,Me=fe(Ie.start,S.width,4),et=fe(_e.start,S.width,4);Ie.start<=Be+1&&Me===et&&fe(Ie.start+Ie.count-1,S.width,4)===Me?_e.count=Math.max(_e.count,Ie.start+Ie.count-_e.start):(++Ne,se[Ne]=Ie)}se.length=Ne+1;const Ee=n.getParameter(n.UNPACK_ROW_LENGTH),je=n.getParameter(n.UNPACK_SKIP_PIXELS),$e=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let me=0,_e=se.length;me<_e;me++){const Ie=se[me],Be=Math.floor(Ie.start/4),Me=Math.ceil(Ie.count/4),et=Be%S.width,O=Math.floor(Be/S.width),be=Me,Se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,et,O,be,Se,V,ce,S.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ee),n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,$e)}}function B(L,S,V){let ce=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=n.TEXTURE_3D);const de=ve(L,S),se=S.source;t.bindTexture(ce,L.__webglTexture,n.TEXTURE0+V);const Ne=i.get(se);if(se.version!==Ne.__version||de===!0){t.activeTexture(n.TEXTURE0+V);const Ee=ct.getPrimaries(ct.workingColorSpace),je=S.colorSpace===Qn?null:ct.getPrimaries(S.colorSpace),$e=S.colorSpace===Qn||Ee===je?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let me=M(S.image,!1,r.maxTextureSize);me=st(S,me);const _e=s.convert(S.format,S.colorSpace),Ie=s.convert(S.type);let Be=T(S.internalFormat,_e,Ie,S.colorSpace,S.isVideoTexture);he(ce,S);let Me;const et=S.mipmaps,O=S.isVideoTexture!==!0,be=Ne.__version===void 0||de===!0,Se=se.dataReady,Le=w(S,me);if(S.isDepthTexture)Be=y(S.format===gi,S.type),be&&(O?t.texStorage2D(n.TEXTURE_2D,1,Be,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Be,me.width,me.height,0,_e,Ie,null));else if(S.isDataTexture)if(et.length>0){O&&be&&t.texStorage2D(n.TEXTURE_2D,Le,Be,et[0].width,et[0].height);for(let xe=0,re=et.length;xe<re;xe++)Me=et[xe],O?Se&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Me.width,Me.height,_e,Ie,Me.data):t.texImage2D(n.TEXTURE_2D,xe,Be,Me.width,Me.height,0,_e,Ie,Me.data);S.generateMipmaps=!1}else O?(be&&t.texStorage2D(n.TEXTURE_2D,Le,Be,me.width,me.height),Se&&le(S,me,_e,Ie)):t.texImage2D(n.TEXTURE_2D,0,Be,me.width,me.height,0,_e,Ie,me.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Be,et[0].width,et[0].height,me.depth);for(let xe=0,re=et.length;xe<re;xe++)if(Me=et[xe],S.format!==mn)if(_e!==null)if(O){if(Se)if(S.layerUpdates.size>0){const C=$o(Me.width,Me.height,S.format,S.type);for(const D of S.layerUpdates){const te=Me.data.subarray(D*C/Me.data.BYTES_PER_ELEMENT,(D+1)*C/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,D,Me.width,Me.height,1,_e,te)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Me.width,Me.height,me.depth,_e,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,Be,Me.width,Me.height,me.depth,0,Me.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Me.width,Me.height,me.depth,_e,Ie,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,Be,Me.width,Me.height,me.depth,0,_e,Ie,Me.data)}else{O&&be&&t.texStorage2D(n.TEXTURE_2D,Le,Be,et[0].width,et[0].height);for(let xe=0,re=et.length;xe<re;xe++)Me=et[xe],S.format!==mn?_e!==null?O?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,Me.width,Me.height,_e,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,Be,Me.width,Me.height,0,Me.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Se&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Me.width,Me.height,_e,Ie,Me.data):t.texImage2D(n.TEXTURE_2D,xe,Be,Me.width,Me.height,0,_e,Ie,Me.data)}else if(S.isDataArrayTexture)if(O){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Be,me.width,me.height,me.depth),Se)if(S.layerUpdates.size>0){const xe=$o(me.width,me.height,S.format,S.type);for(const re of S.layerUpdates){const C=me.data.subarray(re*xe/me.data.BYTES_PER_ELEMENT,(re+1)*xe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,me.width,me.height,1,_e,Ie,C)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,_e,Ie,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,me.width,me.height,me.depth,0,_e,Ie,me.data);else if(S.isData3DTexture)O?(be&&t.texStorage3D(n.TEXTURE_3D,Le,Be,me.width,me.height,me.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,_e,Ie,me.data)):t.texImage3D(n.TEXTURE_3D,0,Be,me.width,me.height,me.depth,0,_e,Ie,me.data);else if(S.isFramebufferTexture){if(be)if(O)t.texStorage2D(n.TEXTURE_2D,Le,Be,me.width,me.height);else{let xe=me.width,re=me.height;for(let C=0;C<Le;C++)t.texImage2D(n.TEXTURE_2D,C,Be,xe,re,0,_e,Ie,null),xe>>=1,re>>=1}}else if(et.length>0){if(O&&be){const xe=Fe(et[0]);t.texStorage2D(n.TEXTURE_2D,Le,Be,xe.width,xe.height)}for(let xe=0,re=et.length;xe<re;xe++)Me=et[xe],O?Se&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,_e,Ie,Me):t.texImage2D(n.TEXTURE_2D,xe,Be,_e,Ie,Me);S.generateMipmaps=!1}else if(O){if(be){const xe=Fe(me);t.texStorage2D(n.TEXTURE_2D,Le,Be,xe.width,xe.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ie,me)}else t.texImage2D(n.TEXTURE_2D,0,Be,_e,Ie,me);m(S)&&p(ce),Ne.__version=se.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ne(L,S,V){if(S.image.length!==6)return;const ce=ve(L,S),de=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const se=i.get(de);if(de.version!==se.__version||ce===!0){t.activeTexture(n.TEXTURE0+V);const Ne=ct.getPrimaries(ct.workingColorSpace),Ee=S.colorSpace===Qn?null:ct.getPrimaries(S.colorSpace),je=S.colorSpace===Qn||Ne===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const $e=S.isCompressedTexture||S.image[0].isCompressedTexture,me=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let re=0;re<6;re++)!$e&&!me?_e[re]=M(S.image[re],!0,r.maxCubemapSize):_e[re]=me?S.image[re].image:S.image[re],_e[re]=st(S,_e[re]);const Ie=_e[0],Be=s.convert(S.format,S.colorSpace),Me=s.convert(S.type),et=T(S.internalFormat,Be,Me,S.colorSpace),O=S.isVideoTexture!==!0,be=se.__version===void 0||ce===!0,Se=de.dataReady;let Le=w(S,Ie);he(n.TEXTURE_CUBE_MAP,S);let xe;if($e){O&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,et,Ie.width,Ie.height);for(let re=0;re<6;re++){xe=_e[re].mipmaps;for(let C=0;C<xe.length;C++){const D=xe[C];S.format!==mn?Be!==null?O?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,C,0,0,D.width,D.height,Be,D.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,C,et,D.width,D.height,0,D.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,C,0,0,D.width,D.height,Be,Me,D.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,C,et,D.width,D.height,0,Be,Me,D.data)}}}else{if(xe=S.mipmaps,O&&be){xe.length>0&&Le++;const re=Fe(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,et,re.width,re.height)}for(let re=0;re<6;re++)if(me){O?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,_e[re].width,_e[re].height,Be,Me,_e[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,_e[re].width,_e[re].height,0,Be,Me,_e[re].data);for(let C=0;C<xe.length;C++){const te=xe[C].image[re].image;O?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,C+1,0,0,te.width,te.height,Be,Me,te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,C+1,et,te.width,te.height,0,Be,Me,te.data)}}else{O?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Be,Me,_e[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,Be,Me,_e[re]);for(let C=0;C<xe.length;C++){const D=xe[C];O?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,C+1,0,0,Be,Me,D.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,C+1,et,Be,Me,D.image[re])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),se.__version=de.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ue(L,S,V,ce,de,se){const Ne=s.convert(V.format,V.colorSpace),Ee=s.convert(V.type),je=T(V.internalFormat,Ne,Ee,V.colorSpace),$e=i.get(S),me=i.get(V);if(me.__renderTarget=S,!$e.__hasExternalTextures){const _e=Math.max(1,S.width>>se),Ie=Math.max(1,S.height>>se);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,se,je,_e,Ie,S.depth,0,Ne,Ee,null):t.texImage2D(de,se,je,_e,Ie,0,Ne,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),De(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,de,me.__webglTexture,0,I(S)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,de,me.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(L,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){const ce=S.depthTexture,de=ce&&ce.isDepthTexture?ce.type:null,se=y(S.stencilBuffer,de),Ne=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;De(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(S),se,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(S),se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,se,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,L)}else{const ce=S.textures;for(let de=0;de<ce.length;de++){const se=ce[de],Ne=s.convert(se.format,se.colorSpace),Ee=s.convert(se.type),je=T(se.internalFormat,Ne,Ee,se.colorSpace);De(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(S),je,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(S),je,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,je,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(L,S,V){const ce=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=i.get(S.depthTexture);if(de.__renderTarget=S,(!de.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ce){if(de.__webglInit===void 0&&(de.__webglInit=!0,S.depthTexture.addEventListener("dispose",R)),de.__webglTexture===void 0){de.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),he(n.TEXTURE_CUBE_MAP,S.depthTexture);const $e=s.convert(S.depthTexture.format),me=s.convert(S.depthTexture.type);let _e;S.depthTexture.format===Hn?_e=n.DEPTH_COMPONENT24:S.depthTexture.format===gi&&(_e=n.DEPTH24_STENCIL8);for(let Ie=0;Ie<6;Ie++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,_e,S.width,S.height,0,$e,me,null)}}else X(S.depthTexture,0);const se=de.__webglTexture,Ne=I(S),Ee=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,je=S.depthTexture.format===gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Hn)De(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,je,Ee,se,0,Ne):n.framebufferTexture2D(n.FRAMEBUFFER,je,Ee,se,0);else if(S.depthTexture.format===gi)De(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,je,Ee,se,0,Ne):n.framebufferTexture2D(n.FRAMEBUFFER,je,Ee,se,0);else throw new Error("Unknown depthTexture format")}function Te(L){const S=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const ce=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){const de=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",de)};ce.addEventListener("dispose",de),S.__depthDisposeCallback=de}S.__boundDepthTexture=ce}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)ye(S.__webglFramebuffer[ce],L,ce);else{const ce=L.texture.mipmaps;ce&&ce.length>0?ye(S.__webglFramebuffer[0],L,0):ye(S.__webglFramebuffer,L,0)}else if(V){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=n.createRenderbuffer(),we(S.__webglDepthbuffer[ce],L,!1);else{const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,se)}}else{const ce=L.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),we(S.__webglDepthbuffer,L,!1);else{const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(L,S,V){const ce=i.get(L);S!==void 0&&ue(ce.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Te(L)}function Xe(L){const S=L.texture,V=i.get(L),ce=i.get(S);L.addEventListener("dispose",b);const de=L.textures,se=L.isWebGLCubeRenderTarget===!0,Ne=de.length>1;if(Ne||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=S.version,a.memory.textures++),se){V.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[Ee]=[];for(let je=0;je<S.mipmaps.length;je++)V.__webglFramebuffer[Ee][je]=n.createFramebuffer()}else V.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)V.__webglFramebuffer[Ee]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let Ee=0,je=de.length;Ee<je;Ee++){const $e=i.get(de[Ee]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&De(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ee=0;Ee<de.length;Ee++){const je=de[Ee];V.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Ee]);const $e=s.convert(je.format,je.colorSpace),me=s.convert(je.type),_e=T(je.internalFormat,$e,me,je.colorSpace,L.isXRRenderTarget===!0),Ie=I(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,_e,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,V.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),we(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),he(n.TEXTURE_CUBE_MAP,S);for(let Ee=0;Ee<6;Ee++)if(S.mipmaps&&S.mipmaps.length>0)for(let je=0;je<S.mipmaps.length;je++)ue(V.__webglFramebuffer[Ee][je],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je);else ue(V.__webglFramebuffer[Ee],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let Ee=0,je=de.length;Ee<je;Ee++){const $e=de[Ee],me=i.get($e);let _e=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_e=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,me.__webglTexture),he(_e,$e),ue(V.__webglFramebuffer,L,$e,n.COLOR_ATTACHMENT0+Ee,_e,0),m($e)&&p(_e)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ee=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ce.__webglTexture),he(Ee,S),S.mipmaps&&S.mipmaps.length>0)for(let je=0;je<S.mipmaps.length;je++)ue(V.__webglFramebuffer[je],L,S,n.COLOR_ATTACHMENT0,Ee,je);else ue(V.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,Ee,0);m(S)&&p(Ee),t.unbindTexture()}L.depthBuffer&&Te(L)}function Ve(L){const S=L.textures;for(let V=0,ce=S.length;V<ce;V++){const de=S[V];if(m(de)){const se=E(L),Ne=i.get(de).__webglTexture;t.bindTexture(se,Ne),p(se),t.unbindTexture()}}}const Je=[],qe=[];function ft(L){if(L.samples>0){if(De(L)===!1){const S=L.textures,V=L.width,ce=L.height;let de=n.COLOR_BUFFER_BIT;const se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(L),Ee=S.length>1;if(Ee)for(let $e=0;$e<S.length;$e++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const je=L.texture.mipmaps;je&&je.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let $e=0;$e<S.length;$e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[$e]);const me=i.get(S[$e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,V,ce,0,0,V,ce,de,n.NEAREST),l===!0&&(Je.length=0,qe.length=0,Je.push(n.COLOR_ATTACHMENT0+$e),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Je.push(se),qe.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,qe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let $e=0;$e<S.length;$e++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[$e]);const me=i.get(S[$e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function I(L){return Math.min(r.maxSamples,L.samples)}function De(L){const S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ke(L){const S=a.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function st(L,S){const V=L.colorSpace,ce=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Vi&&V!==Qn&&(ct.getTransfer(V)===xt?(ce!==mn||de!==rn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",V)),S}function Fe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=N,this.setTextureCube=oe,this.rebindTextures=rt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=De,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Jg(n,e){function t(i,r=Qn){let s;const a=ct.getTransfer(r);if(i===rn)return n.UNSIGNED_BYTE;if(i===Za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ac)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ic)return n.BYTE;if(i===rc)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===Ka)return n.INT;if(i===Rn)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===oc)return n.ALPHA;if(i===lc)return n.RGB;if(i===mn)return n.RGBA;if(i===Hn)return n.DEPTH_COMPONENT;if(i===gi)return n.DEPTH_STENCIL;if(i===cc)return n.RED;if(i===Qa)return n.RED_INTEGER;if(i===Hi)return n.RG;if(i===eo)return n.RG_INTEGER;if(i===to)return n.RGBA_INTEGER;if(i===$r||i===Kr||i===Zr||i===Jr)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===la||i===ca||i===ua||i===da)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===la)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ca)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ua)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===da)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ha||i===fa||i===pa||i===ma||i===ga||i===xa||i===_a)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ha||i===fa)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ma)return s.COMPRESSED_R11_EAC;if(i===ga)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return s.COMPRESSED_RG11_EAC;if(i===_a)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===va||i===Ma||i===Sa||i===ba||i===ya||i===Ea||i===wa||i===Ta||i===Aa||i===Ra||i===Ca||i===Pa||i===La||i===Da)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===va)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ma)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ba)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ya)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ea)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ta)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Aa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ra)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ca)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===La)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Da)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Na||i===Ia||i===Ua)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Na)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ia)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ua)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fa||i===Oa||i===Ba||i===za)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Oa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ba)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===za)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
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

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ln({vertexShader:Qg,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pn(new as(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n0 extends Xi{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",m=new t0,p={},E=t.getContextAttributes();let T=null,y=null;const w=[],R=[],b=new ht;let _=null;const v=new fn;v.viewport=new wt;const z=new fn;z.viewport=new wt;const P=[v,z],k=new fh;let F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ne=w[B];return ne===void 0&&(ne=new Es,w[B]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(B){let ne=w[B];return ne===void 0&&(ne=new Es,w[B]=ne),ne.getGripSpace()},this.getHand=function(B){let ne=w[B];return ne===void 0&&(ne=new Es,w[B]=ne),ne.getHandSpace()};function X(B){const ne=R.indexOf(B.inputSource);if(ne===-1)return;const ue=w[ne];ue!==void 0&&(ue.update(B.inputSource,B.frame,c||a),ue.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",N);for(let B=0;B<w.length;B++){const ne=R[B];ne!==null&&(R[B]=null,w[B].disconnect(ne))}F=null,W=null,m.reset();for(const B in p)delete p[B];e.setRenderTarget(T),f=null,d=null,h=null,r=null,y=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",H),r.addEventListener("inputsourceschange",N),E.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(b),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,we=null,ye=null;E.depth&&(ye=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=E.stencil?gi:Hn,we=E.stencil?lr:Rn);const Te={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Te),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Tn(d.textureWidth,d.textureHeight,{format:mn,type:rn,depthTexture:new dr(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ue={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Tn(f.framebufferWidth,f.framebufferHeight,{format:mn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(B){for(let ne=0;ne<B.removed.length;ne++){const ue=B.removed[ne],we=R.indexOf(ue);we>=0&&(R[we]=null,w[we].disconnect(ue))}for(let ne=0;ne<B.added.length;ne++){const ue=B.added[ne];let we=R.indexOf(ue);if(we===-1){for(let Te=0;Te<w.length;Te++)if(Te>=R.length){R.push(ue),we=Te;break}else if(R[Te]===null){R[Te]=ue,we=Te;break}if(we===-1)break}const ye=w[we];ye&&ye.connect(ue)}}const oe=new Z,ee=new Z;function J(B,ne,ue){oe.setFromMatrixPosition(ne.matrixWorld),ee.setFromMatrixPosition(ue.matrixWorld);const we=oe.distanceTo(ee),ye=ne.projectionMatrix.elements,Te=ue.projectionMatrix.elements,rt=ye[14]/(ye[10]-1),Xe=ye[14]/(ye[10]+1),Ve=(ye[9]+1)/ye[5],Je=(ye[9]-1)/ye[5],qe=(ye[8]-1)/ye[0],ft=(Te[8]+1)/Te[0],I=rt*qe,De=rt*ft,Ke=we/(-qe+ft),st=Ke*-qe;if(ne.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(st),B.translateZ(Ke),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ye[10]===-1)B.projectionMatrix.copy(ne.projectionMatrix),B.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Fe=rt+Ke,L=Xe+Ke,S=I-st,V=De+(we-st),ce=Ve*Xe/L*Fe,de=Je*Xe/L*Fe;B.projectionMatrix.makePerspective(S,V,ce,de,Fe,L),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ae(B,ne){ne===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ne.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let ne=B.near,ue=B.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),k.near=z.near=v.near=ne,k.far=z.far=v.far=ue,(F!==k.near||W!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,W=k.far),k.layers.mask=B.layers.mask|6,v.layers.mask=k.layers.mask&-5,z.layers.mask=k.layers.mask&-3;const we=B.parent,ye=k.cameras;ae(k,we);for(let Te=0;Te<ye.length;Te++)ae(ye[Te],we);ye.length===2?J(k,v,z):k.projectionMatrix.copy(v.projectionMatrix),he(B,k,we)};function he(B,ne,ue){ue===null?B.matrix.copy(ne.matrixWorld):(B.matrix.copy(ue.matrixWorld),B.matrix.invert(),B.matrix.multiply(ne.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ne.projectionMatrix),B.projectionMatrixInverse.copy(ne.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ka*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(B){return p[B]};let ve=null;function fe(B,ne){if(u=ne.getViewerPose(c||a),g=ne,u!==null){const ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let we=!1;ue.length!==k.cameras.length&&(k.cameras.length=0,we=!0);for(let Xe=0;Xe<ue.length;Xe++){const Ve=ue[Xe];let Je=null;if(f!==null)Je=f.getViewport(Ve);else{const ft=h.getViewSubImage(d,Ve);Je=ft.viewport,Xe===0&&(e.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(y))}let qe=P[Xe];qe===void 0&&(qe=new fn,qe.layers.enable(Xe),qe.viewport=new wt,P[Xe]=qe),qe.matrix.fromArray(Ve.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ve.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Je.x,Je.y,Je.width,Je.height),Xe===0&&(k.matrix.copy(qe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),we===!0&&k.cameras.push(qe)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Xe=h.getDepthInformation(ue[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,r.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Xe=0;Xe<ue.length;Xe++){const Ve=ue[Xe].camera;if(Ve){let Je=p[Ve];Je||(Je=new vc,p[Ve]=Je);const qe=h.getCameraImage(Ve);Je.sourceTexture=qe}}}}for(let ue=0;ue<w.length;ue++){const we=R[ue],ye=w[ue];we!==null&&ye!==void 0&&ye.update(we,ne,c||a)}ve&&ve(B,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const le=new yc;le.setAnimationLoop(fe),this.setAnimationLoop=function(B){ve=B},this.dispose=function(){}}}const ui=new Cn,i0=new bt;function r0(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Mc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,E,T,y){p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),M(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=e.get(p),T=E.envMap,y=E.envMapRotation;T&&(m.envMap.value=T,ui.copy(y),ui.x*=-1,ui.y*=-1,ui.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),m.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(ui)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function s0(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,T){const y=T.program;i.uniformBlockBinding(E,y)}function c(E,T){let y=r[E.id];y===void 0&&(g(E),y=u(E),r[E.id]=y,E.addEventListener("dispose",m));const w=T.program;i.updateUBOMapping(E,w);const R=e.render.frame;s[E.id]!==R&&(d(E),s[E.id]=R)}function u(E){const T=h();E.__bindingPointIndex=T;const y=n.createBuffer(),w=E.__size,R=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,y),y}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const T=r[E.id],y=E.uniforms,w=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let R=0,b=y.length;R<b;R++){const _=Array.isArray(y[R])?y[R]:[y[R]];for(let v=0,z=_.length;v<z;v++){const P=_[v];if(f(P,R,v,w)===!0){const k=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let X=0;X<F.length;X++){const H=F[X],N=M(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,k+W,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,W),W+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,T,y,w){const R=E.value,b=T+"_"+y;if(w[b]===void 0)return typeof R=="number"||typeof R=="boolean"?w[b]=R:w[b]=R.clone(),!0;{const _=w[b];if(typeof R=="number"||typeof R=="boolean"){if(_!==R)return w[b]=R,!0}else if(_.equals(R)===!1)return _.copy(R),!0}return!1}function g(E){const T=E.uniforms;let y=0;const w=16;for(let b=0,_=T.length;b<_;b++){const v=Array.isArray(T[b])?T[b]:[T[b]];for(let z=0,P=v.length;z<P;z++){const k=v[z],F=Array.isArray(k.value)?k.value:[k.value];for(let W=0,X=F.length;W<X;W++){const H=F[W],N=M(H),oe=y%w,ee=oe%N.boundary,J=oe+ee;y+=ee,J!==0&&w-J<N.storage&&(y+=w-J),k.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=N.storage}}}const R=y%w;return R>0&&(y+=w-R),E.__size=y,E.__cache={},this}function M(E){const T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):tt("WebGLRenderer: Unsupported uniform value type.",E),T}function m(E){const T=E.target;T.removeEventListener("dispose",m);const y=a.indexOf(T.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function p(){for(const E in r)n.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}const a0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vn=null;function o0(){return vn===null&&(vn=new ss(a0,16,16,Hi,Gn),vn.name="DFG_LUT",vn.minFilter=Pt,vn.magFilter=Pt,vn.wrapS=On,vn.wrapT=On,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}class l0{constructor(e={}){const{canvas:t=bd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=f,m=new Set([to,eo,Qa]),p=new Set([rn,Rn,or,lr,Za,Ja]),E=new Uint32Array(4),T=new Int32Array(4);let y=null,w=null;const R=[],b=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let z=!1;this._outputColorSpace=Wt;let P=0,k=0,F=null,W=-1,X=null;const H=new wt,N=new wt;let oe=null;const ee=new ot(0);let J=0,ae=t.width,he=t.height,ve=1,fe=null,le=null;const B=new wt(0,0,ae,he),ne=new wt(0,0,ae,he);let ue=!1;const we=new ao;let ye=!1,Te=!1;const rt=new bt,Xe=new Z,Ve=new wt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function ft(){return F===null?ve:1}let I=i;function De(A,G){return t.getContext(A,G)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ya}`),t.addEventListener("webglcontextlost",C,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){const G="webgl2";if(I=De(G,A),I===null)throw De(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw dt("WebGLRenderer: "+A.message),A}let Ke,st,Fe,L,S,V,ce,de,se,Ne,Ee,je,$e,me,_e,Ie,Be,Me,et,O,be,Se,Le;function xe(){Ke=new lm(I),Ke.init(),be=new Jg(I,Ke),st=new em(I,Ke,e,be),Fe=new Kg(I,Ke),st.reversedDepthBuffer&&d&&Fe.buffers.depth.setReversed(!0),L=new dm(I),S=new Fg,V=new Zg(I,Ke,Fe,S,st,be,L),ce=new om(v),de=new mh(I),Se=new Jp(I,de),se=new cm(I,de,L,Se),Ne=new fm(I,se,de,Se,L),Me=new hm(I,st,V),_e=new tm(S),Ee=new Ug(v,ce,Ke,st,Se,_e),je=new r0(v,S),$e=new Bg,me=new Wg(Ke),Be=new Zp(v,ce,Fe,Ne,g,l),Ie=new $g(v,Ne,st),Le=new s0(I,L,st,Fe),et=new Qp(I,Ke,L),O=new um(I,Ke,L),L.programs=Ee.programs,v.capabilities=st,v.extensions=Ke,v.properties=S,v.renderLists=$e,v.shadowMap=Ie,v.state=Fe,v.info=L}xe(),M!==rn&&(_=new mm(M,t.width,t.height,r,s));const re=new n0(v,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=Ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(ae,he,!1))},this.getSize=function(A){return A.set(ae,he)},this.setSize=function(A,G,q=!0){if(re.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=A,he=G,t.width=Math.floor(A*ve),t.height=Math.floor(G*ve),q===!0&&(t.style.width=A+"px",t.style.height=G+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ae*ve,he*ve).floor()},this.setDrawingBufferSize=function(A,G,q){ae=A,he=G,ve=q,t.width=Math.floor(A*q),t.height=Math.floor(G*q),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(M===rn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(B)},this.setViewport=function(A,G,q,$){A.isVector4?B.set(A.x,A.y,A.z,A.w):B.set(A,G,q,$),Fe.viewport(H.copy(B).multiplyScalar(ve).round())},this.getScissor=function(A){return A.copy(ne)},this.setScissor=function(A,G,q,$){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,G,q,$),Fe.scissor(N.copy(ne).multiplyScalar(ve).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(A){Fe.setScissorTest(ue=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){le=A},this.getClearColor=function(A){return A.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,q=!0){let $=0;if(A){let Y=!1;if(F!==null){const ge=F.texture.format;Y=m.has(ge)}if(Y){const ge=F.texture.type,Ce=p.has(ge),Q=Be.getClearColor(),Ae=Be.getClearAlpha(),Pe=Q.r,We=Q.g,Ye=Q.b;Ce?(E[0]=Pe,E[1]=We,E[2]=Ye,E[3]=Ae,I.clearBufferuiv(I.COLOR,0,E)):(T[0]=Pe,T[1]=We,T[2]=Ye,T[3]=Ae,I.clearBufferiv(I.COLOR,0,T))}else $|=I.COLOR_BUFFER_BIT}G&&($|=I.DEPTH_BUFFER_BIT),q&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",C,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Be.dispose(),$e.dispose(),me.dispose(),S.dispose(),ce.dispose(),Ne.dispose(),Se.dispose(),Le.dispose(),Ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",Oe),re.removeEventListener("sessionend",ze),Qe.stop()};function C(A){A.preventDefault(),Co("WebGLRenderer: Context Lost."),z=!0}function D(){Co("WebGLRenderer: Context Restored."),z=!1;const A=L.autoReset,G=Ie.enabled,q=Ie.autoUpdate,$=Ie.needsUpdate,Y=Ie.type;xe(),L.autoReset=A,Ie.enabled=G,Ie.autoUpdate=q,Ie.needsUpdate=$,Ie.type=Y}function te(A){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){const G=A.target;G.removeEventListener("dispose",ie),j(G)}function j(A){K(A),S.remove(A)}function K(A){const G=S.get(A).programs;G!==void 0&&(G.forEach(function(q){Ee.releaseProgram(q)}),A.isShaderMaterial&&Ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,q,$,Y,ge){G===null&&(G=Je);const Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,Q=$t(A,G,q,$,Y);Fe.setMaterial($,Ce);let Ae=q.index,Pe=1;if($.wireframe===!0){if(Ae=se.getWireframeAttribute(q),Ae===void 0)return;Pe=2}const We=q.drawRange,Ye=q.attributes.position;let Ge=We.start*Pe,lt=(We.start+We.count)*Pe;ge!==null&&(Ge=Math.max(Ge,ge.start*Pe),lt=Math.min(lt,(ge.start+ge.count)*Pe)),Ae!==null?(Ge=Math.max(Ge,0),lt=Math.min(lt,Ae.count)):Ye!=null&&(Ge=Math.max(Ge,0),lt=Math.min(lt,Ye.count));const At=lt-Ge;if(At<0||At===1/0)return;Se.setup(Y,$,Q,q,Ae);let Et,_t=et;if(Ae!==null&&(Et=de.get(Ae),_t=O,_t.setIndex(Et)),Y.isMesh)$.wireframe===!0?(Fe.setLineWidth($.wireframeLinewidth*ft()),_t.setMode(I.LINES)):_t.setMode(I.TRIANGLES);else if(Y.isLine){let Gt=$.linewidth;Gt===void 0&&(Gt=1),Fe.setLineWidth(Gt*ft()),Y.isLineSegments?_t.setMode(I.LINES):Y.isLineLoop?_t.setMode(I.LINE_LOOP):_t.setMode(I.LINE_STRIP)}else Y.isPoints?_t.setMode(I.POINTS):Y.isSprite&&_t.setMode(I.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ns("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))_t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Gt=Y._multiDrawStarts,He=Y._multiDrawCounts,en=Y._multiDrawCount,ut=Ae?de.get(Ae).bytesPerElement:1,cn=S.get($).currentProgram.getUniforms();for(let gn=0;gn<en;gn++)cn.setValue(I,"_gl_DrawID",gn),_t.render(Gt[gn]/ut,He[gn])}else if(Y.isInstancedMesh)_t.renderInstances(Ge,At,Y.count);else if(q.isInstancedBufferGeometry){const Gt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,He=Math.min(q.instanceCount,Gt);_t.renderInstances(Ge,At,He)}else _t.render(Ge,At)};function pe(A,G,q){A.transparent===!0&&A.side===Zt&&A.forceSinglePass===!1?(A.side=Jt,A.needsUpdate=!0,zt(A,G,q),A.side=ti,A.needsUpdate=!0,zt(A,G,q),A.side=Zt):zt(A,G,q)}this.compile=function(A,G,q=null){q===null&&(q=A),w=me.get(q),w.init(G),b.push(w),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),A!==q&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights();const $=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ge=Y.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){const Q=ge[Ce];pe(Q,q,Y),$.add(Q)}else pe(ge,q,Y),$.add(ge)}),w=b.pop(),$},this.compileAsync=function(A,G,q=null){const $=this.compile(A,G,q);return new Promise(Y=>{function ge(){if($.forEach(function(Ce){S.get(Ce).currentProgram.isReady()&&$.delete(Ce)}),$.size===0){Y(A);return}setTimeout(ge,10)}Ke.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ue=null;function Ze(A){Ue&&Ue(A)}function Oe(){Qe.stop()}function ze(){Qe.start()}const Qe=new yc;Qe.setAnimationLoop(Ze),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(A){Ue=A,re.setAnimationLoop(A),A===null?Qe.stop():Qe.start()},re.addEventListener("sessionstart",Oe),re.addEventListener("sessionend",ze),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;const q=re.enabled===!0&&re.isPresenting===!0,$=_!==null&&(F===null||q)&&_.begin(v,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(G),G=re.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,G,F),w=me.get(A,b.length),w.init(G),b.push(w),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),we.setFromProjectionMatrix(rt,yn,G.reversedDepth),Te=this.localClippingEnabled,ye=_e.init(this.clippingPlanes,Te),y=$e.get(A,R.length),y.init(),R.push(y),re.enabled===!0&&re.isPresenting===!0){const Ce=v.xr.getDepthSensingMesh();Ce!==null&&ke(Ce,G,-1/0,v.sortObjects)}ke(A,G,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(fe,le),qe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,qe&&Be.addToRenderList(y,A),this.info.render.frame++,ye===!0&&_e.beginShadows();const Y=w.state.shadowsArray;if(Ie.render(Y,A,G),ye===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),($&&_.hasRenderPass())===!1){const Ce=y.opaque,Q=y.transmissive;if(w.setupLights(),G.isArrayCamera){const Ae=G.cameras;if(Q.length>0)for(let Pe=0,We=Ae.length;Pe<We;Pe++){const Ye=Ae[Pe];Mt(Ce,Q,A,Ye)}qe&&Be.render(A);for(let Pe=0,We=Ae.length;Pe<We;Pe++){const Ye=Ae[Pe];mt(y,A,Ye,Ye.viewport)}}else Q.length>0&&Mt(Ce,Q,A,G),qe&&Be.render(A),mt(y,A,G)}F!==null&&k===0&&(V.updateMultisampleRenderTarget(F),V.updateRenderTargetMipmap(F)),$&&_.end(v),A.isScene===!0&&A.onAfterRender(v,A,G),Se.resetDefaultState(),W=-1,X=null,b.pop(),b.length>0?(w=b[b.length-1],ye===!0&&_e.setGlobalState(v.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?y=R[R.length-1]:y=null};function ke(A,G,q,$){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||we.intersectsSprite(A)){$&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);const Ce=Ne.update(A),Q=A.material;Q.visible&&y.push(A,Ce,Q,q,Ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||we.intersectsObject(A))){const Ce=Ne.update(A),Q=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ve.copy(Ce.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(Q)){const Ae=Ce.groups;for(let Pe=0,We=Ae.length;Pe<We;Pe++){const Ye=Ae[Pe],Ge=Q[Ye.materialIndex];Ge&&Ge.visible&&y.push(A,Ce,Ge,q,Ve.z,Ye)}}else Q.visible&&y.push(A,Ce,Q,q,Ve.z,null)}}const ge=A.children;for(let Ce=0,Q=ge.length;Ce<Q;Ce++)ke(ge[Ce],G,q,$)}function mt(A,G,q,$){const{opaque:Y,transmissive:ge,transparent:Ce}=A;w.setupLightsView(q),ye===!0&&_e.setGlobalState(v.clippingPlanes,q),$&&Fe.viewport(H.copy($)),Y.length>0&&Tt(Y,G,q),ge.length>0&&Tt(ge,G,q),Ce.length>0&&Tt(Ce,G,q),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Mt(A,G,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){const Ge=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new Tn(1,1,{generateMipmaps:!0,type:Ge?Gn:rn,minFilter:Bn,samples:st.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const ge=w.state.transmissionRenderTarget[$.id],Ce=$.viewport||H;ge.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);const Q=v.getRenderTarget(),Ae=v.getActiveCubeFace(),Pe=v.getActiveMipmapLevel();v.setRenderTarget(ge),v.getClearColor(ee),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),qe&&Be.render(q);const We=v.toneMapping;v.toneMapping=wn;const Ye=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),ye===!0&&_e.setGlobalState(v.clippingPlanes,$),Tt(A,q,$),V.updateMultisampleRenderTarget(ge),V.updateRenderTargetMipmap(ge),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let lt=0,At=G.length;lt<At;lt++){const Et=G[lt],{object:_t,geometry:Gt,material:He,group:en}=Et;if(He.side===Zt&&_t.layers.test($.layers)){const ut=He.side;He.side=Jt,He.needsUpdate=!0,Qt(_t,q,$,Gt,He,en),He.side=ut,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(V.updateMultisampleRenderTarget(ge),V.updateRenderTargetMipmap(ge))}v.setRenderTarget(Q,Ae,Pe),v.setClearColor(ee,J),Ye!==void 0&&($.viewport=Ye),v.toneMapping=We}function Tt(A,G,q){const $=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,ge=A.length;Y<ge;Y++){const Ce=A[Y],{object:Q,geometry:Ae,group:Pe}=Ce;let We=Ce.material;We.allowOverride===!0&&$!==null&&(We=$),Q.layers.test(q.layers)&&Qt(Q,G,q,Ae,We,Pe)}}function Qt(A,G,q,$,Y,ge){A.onBeforeRender(v,G,q,$,Y,ge),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(v,G,q,$,A,ge),Y.transparent===!0&&Y.side===Zt&&Y.forceSinglePass===!1?(Y.side=Jt,Y.needsUpdate=!0,v.renderBufferDirect(q,G,$,Y,A,ge),Y.side=ti,Y.needsUpdate=!0,v.renderBufferDirect(q,G,$,Y,A,ge),Y.side=Zt):v.renderBufferDirect(q,G,$,Y,A,ge),A.onAfterRender(v,G,q,$,Y,ge)}function zt(A,G,q){G.isScene!==!0&&(G=Je);const $=S.get(A),Y=w.state.lights,ge=w.state.shadowsArray,Ce=Y.state.version,Q=Ee.getParameters(A,Y.state,ge,G,q),Ae=Ee.getProgramCacheKey(Q);let Pe=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;const We=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=ce.get(A.envMap||$.environment,We),$.envMapRotation=$.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Pe===void 0&&(A.addEventListener("dispose",ie),Pe=new Map,$.programs=Pe);let Ye=Pe.get(Ae);if(Ye!==void 0){if($.currentProgram===Ye&&$.lightsStateVersion===Ce)return St(A,Q),Ye}else Q.uniforms=Ee.getUniforms(A),A.onBeforeCompile(Q,v),Ye=Ee.acquireProgram(Q,Ae),Pe.set(Ae,Ye),$.uniforms=Q.uniforms;const Ge=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=_e.uniform),St(A,Q),$.needsLights=ii(A),$.lightsStateVersion=Ce,$.needsLights&&(Ge.ambientLightColor.value=Y.state.ambient,Ge.lightProbe.value=Y.state.probe,Ge.directionalLights.value=Y.state.directional,Ge.directionalLightShadows.value=Y.state.directionalShadow,Ge.spotLights.value=Y.state.spot,Ge.spotLightShadows.value=Y.state.spotShadow,Ge.rectAreaLights.value=Y.state.rectArea,Ge.ltc_1.value=Y.state.rectAreaLTC1,Ge.ltc_2.value=Y.state.rectAreaLTC2,Ge.pointLights.value=Y.state.point,Ge.pointLightShadows.value=Y.state.pointShadow,Ge.hemisphereLights.value=Y.state.hemi,Ge.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Y.state.spotLightMatrix,Ge.spotLightMap.value=Y.state.spotLightMap,Ge.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Ye,$.uniformsList=null,Ye}function Xt(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Qr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function St(A,G){const q=S.get(A);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function $t(A,G,q,$,Y){G.isScene!==!0&&(G=Je),V.resetTextureUnits();const ge=G.fog,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Q=F===null?v.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Vi,Ae=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Pe=ce.get($.envMap||Ce,Ae),We=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!q.morphAttributes.position,lt=!!q.morphAttributes.normal,At=!!q.morphAttributes.color;let Et=wn;$.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Et=v.toneMapping);const _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Gt=_t!==void 0?_t.length:0,He=S.get($),en=w.state.lights;if(ye===!0&&(Te===!0||A!==X)){const Nt=A===X&&$.id===W;_e.setState($,A,Nt)}let ut=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==en.state.version||He.outputColorSpace!==Q||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==Pe||$.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==_e.numPlanes||He.numIntersection!==_e.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==Ye||He.morphTargets!==Ge||He.morphNormals!==lt||He.morphColors!==At||He.toneMapping!==Et||He.morphTargetsCount!==Gt)&&(ut=!0):(ut=!0,He.__version=$.version);let cn=He.currentProgram;ut===!0&&(cn=zt($,G,Y));let gn=!1,ri=!1,vi=!1;const vt=cn.getUniforms(),Ut=He.uniforms;if(Fe.useProgram(cn.program)&&(gn=!0,ri=!0,vi=!0),$.id!==W&&(W=$.id,ri=!0),gn||X!==A){Fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(I,"projectionMatrix",A.projectionMatrix),vt.setValue(I,"viewMatrix",A.matrixWorldInverse);const jn=vt.map.cameraPosition;jn!==void 0&&jn.setValue(I,Xe.setFromMatrixPosition(A.matrixWorld)),st.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,ri=!0,vi=!0)}if(He.needsLights&&(en.state.directionalShadowMap.length>0&&vt.setValue(I,"directionalShadowMap",en.state.directionalShadowMap,V),en.state.spotShadowMap.length>0&&vt.setValue(I,"spotShadowMap",en.state.spotShadowMap,V),en.state.pointShadowMap.length>0&&vt.setValue(I,"pointShadowMap",en.state.pointShadowMap,V)),Y.isSkinnedMesh){vt.setOptional(I,Y,"bindMatrix"),vt.setOptional(I,Y,"bindMatrixInverse");const Nt=Y.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),vt.setValue(I,"boneTexture",Nt.boneTexture,V))}Y.isBatchedMesh&&(vt.setOptional(I,Y,"batchingTexture"),vt.setValue(I,"batchingTexture",Y._matricesTexture,V),vt.setOptional(I,Y,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",Y._indirectTexture,V),vt.setOptional(I,Y,"batchingColorTexture"),Y._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",Y._colorsTexture,V));const Wn=q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&Me.update(Y,q,cn),(ri||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,vt.setValue(I,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Ut.envMapIntensity.value=G.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=o0()),ri&&(vt.setValue(I,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&kt(Ut,vi),ge&&$.fog===!0&&je.refreshFogUniforms(Ut,ge),je.refreshMaterialUniforms(Ut,$,ve,he,w.state.transmissionRenderTarget[A.id]),Qr.upload(I,Xt(He),Ut,V)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Qr.upload(I,Xt(He),Ut,V),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(I,"center",Y.center),vt.setValue(I,"modelViewMatrix",Y.modelViewMatrix),vt.setValue(I,"normalMatrix",Y.normalMatrix),vt.setValue(I,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Nt=$.uniformsGroups;for(let jn=0,Mi=Nt.length;jn<Mi;jn++){const lo=Nt[jn];Le.update(lo,cn),Le.bind(lo,cn)}}return cn}function kt(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function ii(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,G,q){const $=S.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),S.get(A.texture).__webglTexture=G,S.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const q=S.get(A);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};const yt=I.createFramebuffer();this.setRenderTarget=function(A,G=0,q=0){F=A,P=G,k=q;let $=null,Y=!1,ge=!1;if(A){const Q=S.get(A);if(Q.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(I.FRAMEBUFFER,Q.__webglFramebuffer),H.copy(A.viewport),N.copy(A.scissor),oe=A.scissorTest,Fe.viewport(H),Fe.scissor(N),Fe.setScissorTest(oe),W=-1;return}else if(Q.__webglFramebuffer===void 0)V.setupRenderTarget(A);else if(Q.__hasExternalTextures)V.rebindTextures(A,S.get(A.texture).__webglTexture,S.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const We=A.depthTexture;if(Q.__boundDepthTexture!==We){if(We!==null&&S.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(A)}}const Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ge=!0);const Pe=S.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Pe[G])?$=Pe[G][q]:$=Pe[G],Y=!0):A.samples>0&&V.useMultisampledRTT(A)===!1?$=S.get(A).__webglMultisampledFramebuffer:Array.isArray(Pe)?$=Pe[q]:$=Pe,H.copy(A.viewport),N.copy(A.scissor),oe=A.scissorTest}else H.copy(B).multiplyScalar(ve).floor(),N.copy(ne).multiplyScalar(ve).floor(),oe=ue;if(q!==0&&($=yt),Fe.bindFramebuffer(I.FRAMEBUFFER,$)&&Fe.drawBuffers(A,$),Fe.viewport(H),Fe.scissor(N),Fe.setScissorTest(oe),Y){const Q=S.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Q.__webglTexture,q)}else if(ge){const Q=G;for(let Ae=0;Ae<A.textures.length;Ae++){const Pe=S.get(A.textures[Ae]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ae,Pe.__webglTexture,q,Q)}}else if(A!==null&&q!==0){const Q=S.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Q.__webglTexture,q)}W=-1},this.readRenderTargetPixels=function(A,G,q,$,Y,ge,Ce,Q=0){if(!(A&&A.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=S.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce]),Ae){Fe.bindFramebuffer(I.FRAMEBUFFER,Ae);try{const Pe=A.textures[Q],We=Pe.format,Ye=Pe.type;if(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Q),!st.textureFormatReadable(We)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ye)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-$&&q>=0&&q<=A.height-Y&&I.readPixels(G,q,$,Y,be.convert(We),be.convert(Ye),ge)}finally{const Pe=F!==null?S.get(F).__webglFramebuffer:null;Fe.bindFramebuffer(I.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(A,G,q,$,Y,ge,Ce,Q=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=S.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce]),Ae)if(G>=0&&G<=A.width-$&&q>=0&&q<=A.height-Y){Fe.bindFramebuffer(I.FRAMEBUFFER,Ae);const Pe=A.textures[Q],We=Pe.format,Ye=Pe.type;if(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Q),!st.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.bufferData(I.PIXEL_PACK_BUFFER,ge.byteLength,I.STREAM_READ),I.readPixels(G,q,$,Y,be.convert(We),be.convert(Ye),0);const lt=F!==null?S.get(F).__webglFramebuffer:null;Fe.bindFramebuffer(I.FRAMEBUFFER,lt);const At=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await yd(I,At,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ge),I.deleteBuffer(Ge),I.deleteSync(At),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,q=0){const $=Math.pow(2,-q),Y=Math.floor(A.image.width*$),ge=Math.floor(A.image.height*$),Ce=G!==null?G.x:0,Q=G!==null?G.y:0;V.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Ce,Q,Y,ge),Fe.unbindTexture()};const Vn=I.createFramebuffer(),_i=I.createFramebuffer();this.copyTextureToTexture=function(A,G,q=null,$=null,Y=0,ge=0){let Ce,Q,Ae,Pe,We,Ye,Ge,lt,At;const Et=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(q!==null)Ce=q.max.x-q.min.x,Q=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Pe=q.min.x,We=q.min.y,Ye=q.isBox3?q.min.z:0;else{const Ut=Math.pow(2,-Y);Ce=Math.floor(Et.width*Ut),Q=Math.floor(Et.height*Ut),A.isDataArrayTexture?Ae=Et.depth:A.isData3DTexture?Ae=Math.floor(Et.depth*Ut):Ae=1,Pe=0,We=0,Ye=0}$!==null?(Ge=$.x,lt=$.y,At=$.z):(Ge=0,lt=0,At=0);const _t=be.convert(G.format),Gt=be.convert(G.type);let He;G.isData3DTexture?(V.setTexture3D(G,0),He=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(V.setTexture2DArray(G,0),He=I.TEXTURE_2D_ARRAY):(V.setTexture2D(G,0),He=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);const en=I.getParameter(I.UNPACK_ROW_LENGTH),ut=I.getParameter(I.UNPACK_IMAGE_HEIGHT),cn=I.getParameter(I.UNPACK_SKIP_PIXELS),gn=I.getParameter(I.UNPACK_SKIP_ROWS),ri=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pe),I.pixelStorei(I.UNPACK_SKIP_ROWS,We),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ye);const vi=A.isDataArrayTexture||A.isData3DTexture,vt=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const Ut=S.get(A),Wn=S.get(G),Nt=S.get(Ut.__renderTarget),jn=S.get(Wn.__renderTarget);Fe.bindFramebuffer(I.READ_FRAMEBUFFER,Nt.__webglFramebuffer),Fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Mi=0;Mi<Ae;Mi++)vi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,S.get(A).__webglTexture,Y,Ye+Mi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,S.get(G).__webglTexture,ge,At+Mi)),I.blitFramebuffer(Pe,We,Ce,Q,Ge,lt,Ce,Q,I.DEPTH_BUFFER_BIT,I.NEAREST);Fe.bindFramebuffer(I.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||S.has(A)){const Ut=S.get(A),Wn=S.get(G);Fe.bindFramebuffer(I.READ_FRAMEBUFFER,Vn),Fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,_i);for(let Nt=0;Nt<Ae;Nt++)vi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.__webglTexture,Y,Ye+Nt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ut.__webglTexture,Y),vt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wn.__webglTexture,ge,At+Nt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wn.__webglTexture,ge),Y!==0?I.blitFramebuffer(Pe,We,Ce,Q,Ge,lt,Ce,Q,I.COLOR_BUFFER_BIT,I.NEAREST):vt?I.copyTexSubImage3D(He,ge,Ge,lt,At+Nt,Pe,We,Ce,Q):I.copyTexSubImage2D(He,ge,Ge,lt,Pe,We,Ce,Q);Fe.bindFramebuffer(I.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else vt?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(He,ge,Ge,lt,At,Ce,Q,Ae,_t,Gt,Et.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(He,ge,Ge,lt,At,Ce,Q,Ae,_t,Et.data):I.texSubImage3D(He,ge,Ge,lt,At,Ce,Q,Ae,_t,Gt,Et):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ge,Ge,lt,Ce,Q,_t,Gt,Et.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ge,Ge,lt,Et.width,Et.height,_t,Et.data):I.texSubImage2D(I.TEXTURE_2D,ge,Ge,lt,Ce,Q,_t,Gt,Et);I.pixelStorei(I.UNPACK_ROW_LENGTH,en),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ut),I.pixelStorei(I.UNPACK_SKIP_PIXELS,cn),I.pixelStorei(I.UNPACK_SKIP_ROWS,gn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ri),ge===0&&G.generateMipmaps&&I.generateMipmap(He),Fe.unbindTexture()},this.initRenderTarget=function(A){S.get(A).__webglFramebuffer===void 0&&V.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?V.setTextureCube(A,0):A.isData3DTexture?V.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?V.setTexture2DArray(A,0):V.setTexture2D(A,0),Fe.unbindTexture()},this.resetState=function(){P=0,k=0,F=null,Fe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const fr=.052,zi=2*Math.PI,c0=[[1,0],[1,.42],[.988,.48],[.96,.53],[.93,.51],[.902,.43],[.88,.43],[.85,.47],[.82,.46],[.8,.4],[.63,.38],[.6,.42],[.576,.41],[.55,.34],[.49,.275],[.43,.252],[.37,.255],[.31,.28],[.255,.33],[.215,.386],[.185,.4],[.155,.37],[.14,.32],[.065,.32],[.055,.36],[.029,.365],[0,.3],[0,.12],[.12,0]],u0=c0.map(([n,e])=>[n*fr,e*fr]);function d0(){let e=119;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=new Uint8Array(256*256);for(let l=0;l<i.length;l++)i[l]=t()*255;const r=(l,c)=>i[(l&255)+((c&255)<<8)]/255,s=new Uint8Array(256*256*4);for(let l=0;l<256;l++)for(let c=0;c<256;c++){const h=.96+(.024*Math.cos(zi*c/64+2*Math.sin(zi*l/32))+.022*Math.sin(zi*(2*c+l)/64))+.17*(r(c,l)-.5)-(r(c+7,l-3)>.97?.21:0),d=(l*256+c)*4;s.set([Math.min(255,234*h),Math.min(255,184*h),117*h,255],d)}const a=new ss(s,256,256);a.colorSpace=Wt,a.wrapS=a.wrapT=ni,a.magFilter=Pt,a.minFilter=Bn,a.generateMipmaps=a.needsUpdate=!0;const o=Cc();return new hr({map:a,bumpMap:a,bumpScale:24e-5,metalness:.64,roughness:.36,envMap:o,side:Zt})}function Cc(){const t=new Uint8Array(32768);for(let r=0;r<64;r++)for(let s=0;s<128;s++){const a=s/128,o=r/64,l=(a>.1&&a<.25||a>.55&&a<.61)&&o>.38&&o<.84,c=Math.round(l?255:42+90*o+18*Math.cos(zi*a));t.set([c,c,c,255],(r*128+s)*4)}const i=new ss(t,128,64);return i.mapping=Yr,i.magFilter=i.minFilter=Pt,i.needsUpdate=!0,i}function h0(n,e){const t=[],i=[],r=[],s=fr;for(let o=0;o<4;o++){let h=function(d,f,g,M){const m=Math.max(1,Math.round((c+2*d*s)/(f*s))),p=m*M,E=8,T=t.length/3;for(let y=0;y<=p;y++){const w=y/p,R=zi*w*m;for(let b=0;b<=E;b++){const[_,v]=g(R,zi*b/E),z=(d+_)*s,P=u*(w-.5)*(c+2*z),k=(l?-u:u)*((l?e:n)/2+z);if(t.push(l?P:k,l?k:P,v*s),i.push(w*(c+2*z)/.18,b/E*.06+o*.19),y<p&&b<E){const F=T+y*(E+1)+b,W=F+E+1;r.push(F,W,F+1,F+1,W,W+1)}}}};const l=o%2===0,c=l?n:e,u=o<2?1:-1;for(const d of[0,Math.PI])h(.716,.64,(f,g)=>[.055*Math.cos(f+d)+.047*Math.cos(g),.455+.039*Math.sin(f+d)+.043*Math.sin(g)],12);h(.101,.105,(d,f)=>{const g=.018+.025*(.5-.5*Math.cos(d));return[g*Math.cos(f),.334+g*Math.sin(f)]},6)}const a=new ln;return a.setAttribute("position",new Yt(t,3)),a.setAttribute("uv",new Yt(i,2)),a.setIndex(r),a.computeVertexNormals(),a}const f0=[["Mulberry Gloss",15/16,1.5,"lacquer",3.06716,5706521,.21,.03],["Somerset",.65,.95,"rope",5.50588,10582845,.36,.63],["Walnut",13/16,1.25,"gallery",3.78182,7885635,.54,0],["Toulouse with Burgundy Stripes",13/16,1.5,"tortoise",4.55238,4793620,.24,.03],["Mercer Slim",.75,1.125,"slim",4.23958,2631462,.53,0],["Giza",1,1.5,"burl",3.91045,14132842,.32,.02],["Sage Gloss with Sage",15/16,1.5,"lacquer",3.79389,10856076,.21,.03],["Richmond",.75,1,"classic",4.25773,11436871,.33,.57],["Irvine Slim",.75,1.125,"slim",5.60825,15526888,.49,0],["Black Walnut",13/16,1.25,"gallery",4.34211,3157292,.53,0],["Indigo Walnut",13/16,1.25,"gallery",3.77876,2244953,.51,0],["Zermatt",.83,.57,"lilypad",4.4466,11905941,.32,.62],["Oslo",.83,.57,"lilypad",4.29091,3747371,.45,.15],["Vienna",.83,.57,"lilypad",4.38318,13082193,.32,.64],["Quebec",.83,.57,"lilypad",4.31818,15657699,.25,.04],["Frederick",9/16,5/8,"burl",6.15278,8737079,.38,.01],["Newport",.75,1,"classic",4.33673,11841185,.35,.56]],$s=.0254,p0=Object.fromEntries(f0.map(([n,e,t,i,r,s,a,o])=>{const l=n.toLowerCase().replaceAll(" ","-"),c=e*$s,u=l==="sage-gloss-with-sage"?"#aeaf97":"#f2efea";return[l,{id:l,name:n,rail:c,depth:t*$s,section:i,repeat:r*c,mat:(2.55-e)*$s,color:s,roughness:a,metalness:o,matColor:u,stripe:l==="toulouse-with-burgundy-stripes",carved:i==="rope"||i==="lilypad"}]})),m0=.0072,g0={gallery:[[1,.96],[.965,1],[.06,1],[0,.94]],slim:[[1,.95],[.97,.985],[.925,1],[.09,1],[.04,.985],[0,.94]],lacquer:[[1,.92],[.99,.97],[.955,.996],[.91,1],[.065,1],[.025,.986],[0,.95]],burl:[[1,.94],[.975,.986],[.935,1],[.075,1],[.025,.976],[0,.93]],tortoise:[[1,.82],[.98,.91],[.93,.97],[.84,1],[.73,.995],[.62,.965],[.47,.9],[.27,.84],[.13,.82],[.05,.8],[0,.76]],classic:[[1,.89],[.965,.985],[.92,1],[.865,.96],[.83,.855],[.77,.835],[.73,.87],[.66,.78],[.48,.7],[.37,.69],[.33,.77],[.29,.79],[.25,.735],[.19,.78],[.13,.8],[.065,.76],[0,.65]],rope:[[1,.9],[.96,.99],[.91,1],[.86,.92],[.82,.86],[.73,.87],[.65,.925],[.52,.96],[.39,.92],[.29,.855],[.24,.85],[.19,.92],[.125,.94],[.07,.88],[0,.79]],lilypad:[[1,.8],[.975,.9],[.93,.94],[.86,.91],[.76,.9],[.62,.93],[.49,.96],[.37,.92],[.27,.86],[.22,.83],[.17,.86],[.115,.91],[.07,.885],[0,.76]]};function x0(n,e,t){const i=[],r=[],s=[],a=[],o=new ln,l=g0[t.section];for(let c=0;c<4;c++){let g=function(m,p,E){const T=i.length/3,y=E?s:a,w=p+1;for(const[R,b]of m){const _=R*t.rail,v=b*t.depth;for(let z=0;z<=p;z++){const P=(z/p-.5)*(h+2*_),k=(u?-f:f)*(d/2+_);i.push(u?f*P:k,u?k:f*P,v),r.push(P/t.repeat,E?R:.48+.2*b)}}for(let R=0;R<m.length-1;R++)for(let b=0;b<p;b++){const _=T+R*w+b;y.push(_,_+1,_+w+1,_,_+w+1,_+w)}};const u=c%2===0,h=u?n:e,d=u?e:n,f=c<2?1:-1,M=[];for(let m=0;m<l.length-1;m++){const[p,E]=l[m],[T,y]=l[m+1],w=t.carved?Math.max(1,Math.ceil((p-T)*22)):1;for(let R=0;R<w;R++)M.push([p+(T-p)*R/w,E+(y-E)*R/w])}M.push(l.at(-1)),g(M,t.carved?Math.ceil((h+2*t.rail)/(t.rail*.09)):1,!0),g([[1,0],l[0]],1,!1),g([l.at(-1),[0,0]],1,!1),g([[0,0],[1,0]],1,!1)}return o.setAttribute("position",new Yt(i,3)),o.setAttribute("uv",new Yt(r,2)),o.setIndex(s.concat(a)),o.addGroup(0,s.length,0),o.addGroup(s.length,a.length,1),o.computeVertexNormals(),o}function _0(n,e,t,i){const r=i?.[n.id+".webp"],s=i?.[n.id+"-height.png"],a=new th({color:n.color,roughness:n.roughness,metalness:n.metalness,envMap:Cc(),envMapIntensity:.85,clearcoat:n.roughness<.35?.42:.08,clearcoatRoughness:n.roughness,side:Zt}),o=a.clone();if(!r)return[a,o];const l=!n.carved&&n.section!=="classic",c=e.load(r,u=>{u.colorSpace=Wt,u.wrapS=ni,u.anisotropy=8,a.color.set(16777215),l&&o.color.set(15262425),a.needsUpdate=o.needsUpdate=!0,t()});if(a.map=c,l&&(o.map=c),n.carved&&s){const u=e.load(s,h=>{h.wrapS=ni,h.anisotropy=8,h.needsUpdate=!0,t()});a.displacementMap=a.bumpMap=u,a.displacementScale=n.depth*.065,a.bumpScale=n.rail*.05}return[a,o]}function v0(n){const e=new hr({color:n.matColor,roughness:.92,side:Zt});if(n.stripe){const t=[101,24,35,255],i=[246,237,225,255],r=new ss(new Uint8Array([...t,...t,...i,...i,...i]),5,1);r.colorSpace=Wt,r.wrapS=ni,r.magFilter=Pt,r.minFilter=Bn,r.generateMipmaps=!0,r.needsUpdate=!0,e.color.set(16777215),e.map=r}return e}const vl={...p0,heirloom:{rail:fr,depth:fr*.53},wood:{rail:.016,depth:.024,bevel:.0022,grain:"frame-honey-wood.jpg",color:11041620,roughness:.55},cream:{rail:.012,depth:.032,bevel:.0018,grain:"frame-oat-paper.jpg",color:14602677,roughness:.79,mat:.025},olive:{rail:.013,depth:.021,bevel:.0019,grain:"frame-olive-wood.jpg",color:8095083,roughness:.68},clay:{rail:.019,depth:.025,bevel:.0035,grain:"frame-clay-red.jpg",color:10708311,roughness:.76}},Hr=.18;function Pc(n){return vl[n]||vl.wood}function M0(n){const e=Pc(n);return e.rail+(e.mat||0)}function S0(n,e){return Math.min(n,e)*.1}function b0(n,e,t){return Math.min(1,S0(e,t)/M0(n))}function Ml(n,e,t,i=!1){const r=[],s=[],a=[],o=[[-1,-1],[1,-1],[1,1],[-1,1]];t.forEach(([u,h])=>{o.forEach(([d,f])=>r.push([d*(n/2+u),f*(e/2+u),h]))});const l=[];for(let u=0;u<4;u++){const h=u%2===0?n:e;for(let d=0;d<t.length;d++){const f=(d+1)%t.length,g=l.length/3,M=(u+1)%4,m=[r[d*4+u],r[d*4+M],r[f*4+M],r[f*4+u]];for(const v of m)l.push(...v);const[p,E]=t[d],[T,y]=t[f],w=(h/2+p)/Hr,R=(h/2+T)/Hr,b=u*.213+(p+E*.58)/Hr,_=u*.213+(T+y*.58)/Hr;s.push(-w,b,w,b,R,_,-R,_),a.push(g,g+1,g+2,g,g+2,g+3)}}const c=new ln;if(c.setAttribute("position",new Yt(l,3)),c.setAttribute("uv",new Yt(s,2)),c.setIndex(a),c.computeVertexNormals(),i){const u=c.getAttribute("normal"),h=t.length;for(let d=0;d<4;d++){const f=4*d*h,g=t.map((M,m)=>new Z().fromBufferAttribute(u,f+4*m));for(let M=0;M<h;M++){const m=(M+1)%h;if(g[M].dot(g[m])<.55)continue;const p=g[M].clone().add(g[m]).normalize();for(const E of[4*M+2,4*M+3,4*m,4*m+1])u.setXYZ(f+E,p.x,p.y,p.z)}}}return c}function y0(n,e){const t=new oh;let i=!1;const r=new Map,s=new Map;let a;const o=new hr({color:15657692,roughness:.93,side:Zt});function l(u,h){if(r.has(u))return r.get(u);if(h.section){const g=_0(h,t,n,e);return r.set(u,g),g}const d=new hr({color:h.color,roughness:h.roughness,side:Zt});r.set(u,d);const f=e?.[h.grain];return f&&t.load(f,g=>{if(i){g.dispose();return}g.colorSpace=Wt,g.wrapS=g.wrapT=ni,g.anisotropy=4,d.map=g,d.color.set(16777215),d.needsUpdate=!0,n()}),d}function c(u,h,d,f){const g=Pc(u),M=u==="heirloom";M&&(a??=d0());const m=g.mat||0,{rail:p,depth:E,bevel:T}=g,y=new nr;y.name=u,y.rotation.y=-Math.PI/2;function w(F,W,X=0){const H=new Pn(F,W);return H.position.z=X,H.castShadow=!0,H.receiveShadow=!0,y.add(H),H}const R=M?u0:[[p,0],[p,E-T],[p-T,E],[T,E],[0,E-T],[0,.006],[p*.19,0]],b=g.section?E*.66:.013,_=[[m+4e-4,b-.004],[m+4e-4,b],[.0017,b],[0,b-.0025],[0,b-.004]];function v(F,W){return g.section?x0(F+2*m,W+2*m,g):Ml(F+2*m,W+2*m,R,M)}function z(F,W){const X=Ml(F,W,_);if(g.stripe){const{position:H,uv:N}=X.attributes;for(let oe=0;oe<H.count;oe++)N.setXY(oe,(H.getX(oe)+F/2+m+p)/m0,.5)}return X}const P=h/f,k=d/f;return w(v(P,k),M?a:l(u,g)),M&&w(h0(P,k),a),g.section&&!s.has(u)&&s.set(u,v0(g)),m&&w(z(P,k),s.get(u)||o),y.scale.setScalar(f),y}return c.dispose=()=>{i=!0;const u=new Set([o,a,...r.values(),...s.values()].flat());for(const h of u)if(h?.isMaterial){for(const d of Object.values(h))d?.isTexture&&d.dispose();h.dispose()}r.clear(),s.clear()},c}const di=[{id:"mulberry-gloss",name:"Mulberry Gloss",zh:"桑葚色亮面"},{id:"somerset",name:"Somerset",zh:"Somerset"},{id:"walnut",name:"Walnut",zh:"胡桃木"},{id:"toulouse-with-burgundy-stripes",name:"Toulouse with Burgundy Stripes",zh:"图卢兹与勃艮第花纹"},{id:"mercer-slim",name:"Mercer Slim",zh:"梅瑟细框"},{id:"giza",name:"Giza",zh:"吉萨"},{id:"sage-gloss-with-sage",name:"Sage Gloss with Sage",zh:"鼠尾草绿亮面"},{id:"richmond",name:"Richmond",zh:"里士满"},{id:"irvine-slim",name:"Irvine Slim",zh:"欧文·斯林"},{id:"black-walnut",name:"Black Walnut",zh:"黑胡桃木"},{id:"indigo-walnut",name:"Indigo Walnut",zh:"靛蓝胡桃木"},{id:"zermatt",name:"Zermatt",zh:"泽尔马特"},{id:"oslo",name:"Oslo",zh:"奥斯陆"},{id:"vienna",name:"Vienna",zh:"维也纳"},{id:"quebec",name:"Quebec",zh:"魁北克"},{id:"frederick",name:"Frederick",zh:"弗雷德里克"},{id:"newport",name:"Newport",zh:"纽波特"},{id:"wood",name:"Honey Wood",zh:"蜜色木纹"},{id:"cream",name:"Oat Paper",zh:"燕麦色纸纹"},{id:"olive",name:"Moss Lacquer",zh:"苔绿漆面"},{id:"clay",name:"Terracotta",zh:"陶土色"},{id:"heirloom",name:"Gold Braid",zh:"金边"}],Vr=185,Sl=620,Wr=13;function E0(n){if(n<=0)return 1;if(n>=1)return 0;const e=9.8*n,t=Math.min(1,(1-n)/.18);return Math.exp(-6.4*n)*(Math.cos(e)+6.4/9.8*Math.sin(e))*t*t*(3-2*t)}function w0(n,e,t){const i=document.createElement("canvas"),r=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!r)return null;const s=new l0({canvas:i,context:r,alpha:!0,antialias:!0}),a=y0(W,e);s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setClearColor(0,0),s.toneMapping=$a;const o=new zd,l=new os(-1,1,1,-1,.01,20);l.position.z=5,o.add(new lh(16775921,13612958,1.85));const c=new dh(16774879,2.2);c.position.set(-2,3,4),o.add(c);const u=new Map,h=n.length,d=ae=>(ae%h+h)%h,f=matchMedia("(prefers-reduced-motion: reduce)");let g,M,m,p,E,T,y=[],w=0,R=0,b,_,v,z;function P(){z=null,s.domElement.style.removeProperty("opacity"),g?.parentElement?.classList.remove("wheel-entering")}function k(){if(!z||z.grabbed!==null)return;const ae=performance.now();ae-z.start<Vr-3*Wr?(P(),cancelAnimationFrame(w),F(ae)):z.grabbed=ae}function F(ae){if(w=0,!g||!T)return;if(m!==null){const B=m-M,ne=Math.min(60,ae-R||16);M+=B*(1-Math.exp(-ne/68)),(Math.abs(B)<.008||f.matches)&&(M=m,m=null)}R=ae;let he=0;if(z){const B=z.grabbed===null?0:Math.max(0,ae-z.grabbed);if(he=ae-z.start+B*B/100,f.matches||he>=Vr+Sl+3*Wr)P();else{const ne=Math.max(0,Math.min(1,(he-Vr+3*Wr)/125));s.domElement.style.opacity=String(ne*ne*(3-2*ne))}}const ve=d(Math.round(M));ve!==p&&(p!==-1&&t(n[ve].id),p=ve);for(const B of u.values())B.visible=!1;y=[];const fe=Math.min(Math.floor((h-1)/2),Math.ceil(g.clientHeight/(2*E))+1),le=Math.round(M);for(let B=le-fe;B<=le+fe;B++){const ne=B-M,ue=Math.abs(ne),we=Math.max(0,1-ue),ye=we*we*(3-2*we),Te=ne*E+Math.sign(ne)*(1-ye)*T*.4,rt=Vr+Wr*Math.max(-3,Math.min(3,ne)),Xe=z?E0((he-rt)/Sl):0,Ve=Te+Xe*Math.min(148,g.clientHeight*.43);if(Math.abs(Te)>g.clientHeight/2+T*.45&&Math.abs(Ve)>g.clientHeight/2+T*.45)continue;const Je=n[d(B)].id;let qe=u.get(Je);if(!qe){const Ke=b0(Je,.39,.275);qe=a(Je,.39,.275,Ke),o.add(qe),u.set(Je,qe)}qe.visible=!0;const ft=ye*(1-.63*Xe);qe.rotation.set((87-54*ft)*Math.PI/180,-.46*ft,-.048*ft,"YXZ"),qe.position.y=-Ve*.46/T,y.push({n:B,y:Ve})}s.render(o,l),(m!==null||z)&&W()}function W(){g&&!w&&(w=requestAnimationFrame(F))}function X(){if(!g||!g.clientHeight||!g.clientWidth)return;const ae=g.clientWidth,he=g.clientHeight;T=Math.min(ae*.68,he*.29),E=Math.max(23,T*.245);const ve=.46/T;l.left=-ae*ve*.4,l.right=l.left+ae*ve,l.top=he*ve/2,l.bottom=-l.top,l.updateProjectionMatrix(),s.setSize(ae,he,!1),W()}const H=new ResizeObserver(X);function N(ae){clearTimeout(_),m=Math.round(ae),R=performance.now(),W()}function oe(){P(),clearTimeout(_),v?.abort(),H.disconnect(),cancelAnimationFrame(w),w=0,g=null,b=null,m=null,s.domElement.remove()}function ee(ae,he,{animate:ve=!0}={}){oe(),g=ae,g.prepend(s.domElement),p=-1,M=Math.max(0,n.findIndex(le=>le.id===he)),v=new AbortController;const fe=(le,B,ne={})=>g.addEventListener(le,B,{signal:v.signal,...ne});X(),H.observe(ae),fe("blur",()=>{b&&(b=null,N(M))}),fe("pointerdown",le=>{if(!le.isPrimary||le.button!==0||b||!y.length)return;k(),clearTimeout(_),m=null;const B=le.clientY-g.getBoundingClientRect().top-g.clientHeight/2,ne=y.reduce((ue,we)=>Math.abs(ue.y-B)<Math.abs(we.y-B)?ue:we);b={id:le.pointerId,tapped:ne.n,startY:le.clientY,start:M,lastY:le.clientY,time:le.timeStamp,speed:0,moved:!1},g.setPointerCapture(le.pointerId)}),fe("pointermove",le=>{if(b?.id!==le.pointerId)return;const B=le.clientY-b.startY;if(!b.moved&&Math.abs(B)<3)return;b.moved=!0,M=b.start-B/E;const ne=(b.lastY-le.clientY)/Math.max(8,le.timeStamp-b.time)/E;b.speed=.65*ne+.35*b.speed,b.time=le.timeStamp,b.lastY=le.clientY,W()}),fe("pointerup",le=>{if(b?.id===le.pointerId){if(b.moved){const B=le.timeStamp-b.time<90?Math.max(-2,Math.min(2,b.speed*65)):0;N(M+B)}else N(b.tapped);b=null}}),fe("pointercancel",le=>{b?.id===le.pointerId&&(b=null,N(M))}),fe("lostpointercapture",le=>{b?.id===le.pointerId&&(b=null,N(M))}),window.addEventListener("blur",()=>{b&&(b=null,N(M))},{signal:v.signal}),fe("wheel",le=>{if(le.preventDefault(),b||!le.deltaY)return;k(),m=null;const B=le.deltaY*(le.deltaMode===1?16:le.deltaMode===2?g.clientHeight:1);M+=Math.max(-3,Math.min(3,B/E)),W(),clearTimeout(_),_=setTimeout(()=>N(M),95)},{passive:!1}),fe("keydown",le=>{const B=Math.round(m??M),ne={ArrowDown:B+1,ArrowUp:B-1,ArrowRight:B+1,ArrowLeft:B-1,End:B+h-1-d(B),Home:B-d(B)};Object.hasOwn(ne,le.key)&&(le.preventDefault(),k(),N(ne[le.key]))}),cancelAnimationFrame(w),F(performance.now()),ve&&!f.matches&&(z={start:performance.now(),grabbed:null},s.domElement.style.opacity="0",g.parentElement.classList.add("wheel-entering"),W())}function J(){oe(),o.traverse(ae=>ae.geometry?.dispose()),a.dispose(),u.clear(),s.dispose(),s.forceContextLoss()}return{open:ee,dispose:J}}function T0(n,e,t){const i=new AbortController,r=(J,ae,he)=>J.addEventListener(ae,he,{signal:i.signal}),s=n.querySelector(".zx-print-turn"),a=n.querySelector(".zx-print-sheet"),o=n.querySelector(".zx-print-front"),l=n.querySelector(".zx-print-back"),c=n.querySelector(".zx-print-tools");let u;const h=matchMedia("(prefers-reduced-motion: reduce)"),d=new En,f=new En().setFromAxisAngle(new Z(0,1,0),Math.PI),g=d.clone().multiply(f),M=d.clone(),m=new En,p=new En,E=new Z,T=new bt;let y=!1,w=null,R=!1,b=0,_=null,v;function z(){_?.cancel(),_=null,v?.cancel(),v=null}function P(){if(!_)return;const J=new DOMMatrix(getComputedStyle(a).transform);M.setFromRotationMatrix(T.fromArray(J.toFloat64Array())),v&&k()<0&&M.multiply(f),z(),F()}function k(){return 1-2*(M.x**2+M.y**2)}function F(){const J=k()<0;o.hidden=J,l.hidden=!J,m.copy(M),J&&m.multiply(f),a.style.transform=`matrix3d(${T.makeRotationFromQuaternion(m).elements.join(",")})`}function W(){cancelAnimationFrame(b);const J=y?g:d,ae=M.clone(),he=performance.now();if(h.matches||ae.angleTo(J)<.001){M.copy(J),F();return}const ve=fe=>{const le=Math.min(1,Math.max(0,(fe-he)/460)),B=1-(1-le)**3*Math.cos(le*Math.PI);M.slerpQuaternions(ae,J,B),F(),le<1&&(b=requestAnimationFrame(ve))};b=requestAnimationFrame(ve)}function X(){P(),y=!y,W(),t(y)}function H(){if(!w)return;const{id:J}=w;w=null,s.hasPointerCapture(J)&&s.releasePointerCapture(J),W()}r(s,"pointerdown",J=>{!J.isPrimary||J.button!==0||w||(P(),R=!1,cancelAnimationFrame(b),w={id:J.pointerId,x:J.clientX,y:J.clientY,startX:J.clientX,startY:J.clientY,width:s.getBoundingClientRect().width,height:s.getBoundingClientRect().height,moved:!1},s.setPointerCapture(J.pointerId))});function N(J){if(!w.moved&&Math.hypot(J.clientX-w.startX,J.clientY-w.startY)<3)return;w.moved=!0;const ae=(J.clientX-w.x)/w.width*Math.PI*1.22,he=-(J.clientY-w.y)/w.height*Math.PI*1.22;w.x=J.clientX,w.y=J.clientY;const ve=Math.hypot(he,ae);ve&&(E.set(he,ae,0).normalize(),M.premultiply(p.setFromAxisAngle(E,ve)).normalize(),F())}r(s,"pointermove",J=>{w?.id===J.pointerId&&N(J)}),r(s,"pointerup",J=>{if(w?.id===J.pointerId){if(N(J),R=w.moved,w.moved){const ae=k(),he=y?ae<.2:ae<-.2;he!==y&&(y=he,t(y))}H()}});for(const J of["pointercancel","lostpointercapture"])r(s,J,ae=>{w?.id===ae.pointerId&&H()});r(s,"click",J=>{J.detail&&R||X()}),r(c.querySelector("button"),"click",X),r(window,"blur",H);function oe(){const J={duration:es,easing:"linear"},ae=ql((ne,ue,we)=>({offset:ne,angle:we-180})),he=ae.findIndex(ne=>ne.angle>=-90),ve=ae[he-1],fe=ae[he],le=ve.offset+(fe.offset-ve.offset)*(-90-ve.angle)/(fe.angle-ve.angle);v=o.animate([{transform:"scaleX(-1)",easing:"step-end"},{offset:le,transform:"scaleX(1)"},{transform:"scaleX(1)"}],J),_=a.animate(ae.map(({offset:ne,angle:ue})=>({offset:ne,transform:`rotateY(${ue}deg)`})),J);const B=_;B.onfinish=()=>{_===B&&z()}}function ee(){H(),z(),cancelAnimationFrame(b),u?.cancel(),M.copy(y?g:d),F()}if(r(h,"change",()=>{h.matches&&ee()}),F(),e&&!h.matches){const J="translateY(15px) scale(.92)";u=c.animate([{offset:0,opacity:0,transform:J},{offset:.4,transform:J,easing:getComputedStyle(n).getPropertyValue("--zx-entry-spring").trim()||"ease-out"},{offset:.4,opacity:0,easing:"ease-out"},{offset:.571,opacity:1},{offset:1,opacity:1,transform:"translateY(0px) scale(1)"}],{duration:es}),oe()}return()=>{i.abort(),ee()}}function Lc({src:n,title:e,width:t,height:i,place:r,date:s,flipIcon:a,onFlip:o,theme:l,language:c,animate:u=!1}){const h=U.useRef(null),[d,f]=U.useState(!1),g=U.useRef(o);U.useLayoutEffect(()=>{g.current=o},[o]),U.useLayoutEffect(()=>(f(!1),T0(h.current,u,y=>{f(y),g.current?.(y)})),[n,u]);const M=c==="en-US",m=M?"Flip photo":"翻转照片",p=d?[r,s].filter(Boolean).join(", "):e,E=d?M?"Show front":"查看正面":M?"Show back":"查看背面",T=t>0&&i>0?t/i:1;return x.jsxs("div",{className:"zx-print",ref:h,"data-tone":l,lang:c,children:[x.jsx("div",{className:"zx-print-space",children:x.jsx("button",{className:"zx-print-turn",type:"button","aria-pressed":d,"aria-label":[p,E].filter(Boolean).join(" · "),style:{"--print-aspect":T},children:x.jsxs("span",{className:"zx-print-sheet",children:[x.jsx("span",{className:"zx-print-front",children:x.jsx("img",{src:n,alt:"",draggable:!1})}),x.jsxs("span",{className:"zx-print-back",hidden:!0,children:[x.jsx("span",{children:r}),x.jsx("span",{children:s})]})]})})}),x.jsx("div",{className:"zx-print-tools",children:x.jsx("button",{type:"button","aria-label":m,children:a?x.jsx("img",{src:a,alt:"",draggable:!1}):"↻"})})]})}function A0({textures:n,marker:e,theme:t,language:i,defaultValue:r,animate:s=!1,onChange:a}){const o=U.useRef(null),l=U.useRef(a),[c,u]=U.useState(!1),[h,d]=U.useState(()=>di.find(p=>p.id===r)?.id??di[0].id),f=U.useRef(h),g=i==="en-US",M=g?"Frame style":"相框样式",m=di.find(p=>p.id===h);return U.useLayoutEffect(()=>{l.current=a,f.current=h},[a,h]),U.useLayoutEffect(()=>{const p=o.current,E=w0(di,n,T=>{d(T),l.current?.(T)});if(u(!E),!!E)return E.open(p,f.current,{animate:s}),E.dispose},[n,s]),x.jsxs("div",{className:"zx-wheel","data-tone":t,lang:i,children:[x.jsx("div",{hidden:c,ref:o,className:"zx-frame-wheel",role:"slider",tabIndex:0,"aria-label":M,"aria-orientation":"vertical","aria-valuemin":1,"aria-valuemax":di.length,"aria-valuenow":di.indexOf(m)+1,"aria-valuetext":g?m.name:m.zh}),c?x.jsxs("label",{className:"zx-wheel-unavailable",children:[g?"WebGL 2 unavailable":"WebGL 2 不可用",x.jsx("select",{"aria-label":M,value:h,onChange:p=>{d(p.target.value),a?.(p.target.value)},children:di.map(p=>x.jsx("option",{value:p.id,children:g?p.name:p.zh},p.id))})]}):x.jsxs(x.Fragment,{children:[x.jsx("span",{className:"zx-wheel-marker","aria-hidden":"true",children:e?x.jsx("img",{src:e,alt:""}):"◀"}),x.jsx("span",{className:"zx-wheel-name","aria-hidden":"true",children:g?m.name:m.zh})]})]})}function R0(n){const e=["waiting","playing","created","invites","recent","private"],t=n.en?["Waiting","Live","Created","Invited","Recent","Private"]:["等待中","进行中","我创建的","收到邀请","最近加入","私密"];return t[Math.max(n.pick-1,0)]=n.text,x.jsx("div",{style:{display:"flex",flexWrap:"wrap",maxWidth:520,justifyContent:"center",alignItems:"center",gap:12},children:e.map((i,r)=>(!n.pick||n.pick===r+1)&&x.jsx("span",{style:r===5?{background:"#536283",borderRadius:6}:{},children:x.jsx(Xa,{theme:n.theme,status:i,children:t[r]})},i))})}function C0(n){const[e,t]=U.useState(""),i=n.en?"Cancel":"取消";return x.jsxs("div",{style:{display:"flex",gap:12,position:"relative"},children:[x.jsx(Bt,{theme:n.theme,label:i,variant:"secondary",onPress:()=>t(i)}),x.jsx(Bt,{theme:n.theme,label:n.text,disabled:n.flag,variant:["primary","secondary","destructive"][n.pick],onPress:()=>t(n.text)}),x.jsx("output",{style:{position:"absolute",top:62,width:"100%",textAlign:"center"},children:e})]})}function P0(n){const[e,t]=U.useState(!1);return x.jsxs(Wa,{theme:n.theme,disabled:n.flag,onClick:()=>t(!e),children:[e?"✓ ":"",n.text]})}function L0(n){const[e,t]=U.useState(!1);return x.jsx("div",{style:{background:"#405574",padding:32,borderRadius:24},children:x.jsx(Xr,{icon:e?"✓":"✦",label:n.text,theme:n.theme,onClick:()=>t(!e),disabled:n.flag})})}function D0(n){const[e,t]=U.useState(!0);return e?x.jsx(Il,{label:n.text,disabled:n.flag,theme:n.theme,onClick:()=>t(!1)}):x.jsx(Bt,{label:n.en?"Reopen":"重新打开",onPress:()=>t(!0)})}function N0(n){const[e,t]=U.useState(!1);return x.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center"},children:[x.jsx(Eu,{label:n.text,theme:n.theme,kind:["more","back","remove","close"][n.pick],icon:x.jsx("strong",{children:["•••","‹","−","×"][n.pick]}),disabled:n.flag,onClick:()=>t(!e)}),e&&n.text]})}function I0(n){const[e,t]=U.useState(!0),i=n.id==="confirmation-three",r=i?Hu:fu,s=n.id.endsWith("single-line-body")?n.en?"This cannot be undone.":"删除后无法找回。":n.id.endsWith("multiline-body")?n.en?"All members will leave. You can start a new party later.":"所有成员将同时离开房间。你可以随时在大厅重新创建派对。":n.id.endsWith("lost")?n.en?"Please check your network.":"请检查网络连接，然后重试。":void 0,a=[{id:"cancel",role:"secondary",label:n.en?"Cancel":"取消"},{id:"ok",role:"primary",label:i?n.en?"Save":"保存":n.en?"Confirm":"确认"},...i?[{id:"remove",role:"destructive",label:n.en?"Discard":"放弃"}]:[]];return x.jsxs("div",{style:{position:"relative",display:"grid",placeItems:"center",width:478,height:348},children:[!e&&x.jsx(Bt,{label:n.en?"Open dialog":"打开弹窗",onPress:()=>t(!0)}),x.jsx(r,{open:e,inline:!0,glass:Al,sampling:!0,description:s,artwork:n.id.endsWith("lost")?x.jsx(Ul,{src:n.art+"notice.svg"}):void 0,preset:{schemaVersion:"1.0.0",component:"confirmation",title:n.text,theme:n.theme,material:n.flag?"glass":"solid",actions:a},closeLabel:n.en?"Close":"关闭",onEvent:()=>t(!1)})]})}function U0(n){return x.jsxs("div",{style:{display:"grid",placeItems:"center",gap:8},children:[x.jsx("div",{style:{display:"grid",placeItems:"center",height:n.value,scale:String(n.value/44)},children:x.jsx(Ul,{src:n.art+"notice.svg",alt:n.text})}),n.text]})}function F0(n){const[e,t]=U.useState(""),[i,r]=U.useState(!0),s=n.id.includes("request")||n.id.includes("invitation"),a=n.id.endsWith("media")?"media":n.id.endsWith("invitation")?"room":"request",o=l=>({label:l,run:()=>t(l)});return i?x.jsx(Gu,{theme:n.theme,glass:n.flag,palette:"component",onClose:()=>r(!1),notice:{id:"demo",text:n.text,icon:s?x.jsx("img",{src:n.art+"pal1.svg",width:"42",alt:""}):n.id==="toast-icon"?"★":void 0,undo:n.id==="toast-undo"?{label:n.en?"Undo":"撤销",done:n.en?"Restored":"已恢复",run:()=>t("✓")}:void 0,card:s?{title:"Momo",variant:a,media:a==="media"?x.jsx("img",{alt:"",src:n.art+"bay0.svg"}):void 0,actions:[o(n.en?"Ignore":"忽略"),o(n.en?"Accept":"接受")]}:void 0}}):x.jsxs("div",{style:{textAlign:"center"},children:[e&&x.jsx("p",{children:e}),x.jsx(Bt,{label:n.en?"Show toast":"再次显示提示",onPress:()=>{r(!0),t("")}})]})}function O0(n){const[e,t]=U.useState(n.flag);return x.jsx(Su,{theme:n.theme,children:x.jsx(Nl,{label:n.text,checked:e,onChange:t,optics:n.pick===0})})}function B0(n){const[e,t]=U.useState(0);return x.jsx(bu,{selected:e,onChange:t,theme:n.theme,glass:n.flag,labels:[n.text,n.en?"Privacy":"隐私政策"],panels:[x.jsx("p",{children:n.en?"Read the terms before using this service.":"使用服务前，请先阅读使用条款。"}),x.jsx("p",{children:n.en?"Control how your data is used.":"在这里查看数据的收集与使用方式。"})]})}function z0(n){const[e,t]=U.useState(String(n.value-1));return x.jsx(wu,{label:n.text,value:e,theme:n.theme,onChange:t,items:[0,1,2].map(i=>({id:String(i),label:n.text+(i+1),content:x.jsx("img",{alt:"",width:"72",height:"72",style:{objectFit:"cover"},src:n.art+"bay"+i+".svg"})}))})}function k0(n){const e=n.id==="party-lobby-refresh",[t,i]=U.useState(0),[r,s]=U.useState(0),[a,o]=U.useState(0),l=U.useRef(null),c=U.useRef(null);U.useEffect(()=>{if(!r)return;const h=setTimeout(()=>s(r===1?2:0),r===1?1200:900);return()=>clearTimeout(h)},[r]);const u=()=>{l.current!=null&&t>45&&s(1),l.current=null,i(0)};return x.jsxs("div",{style:{width:324,padding:20,background:n.theme==="dark"?"#252942":"white",borderRadius:24},children:[x.jsx("b",{children:n.text}),e&&x.jsxs("button",{style:{float:"right",font:"inherit",border:0,color:"#456bff",background:"transparent"},onClick:()=>s(1),children:[n.en?"Refresh":"下拉刷新"," ↻"]}),x.jsxs("div",{style:{position:"relative",marginTop:12,overflow:"hidden"},children:[x.jsxs("div",{ref:c,style:{height:225,overflow:"auto",scrollbarWidth:"none",touchAction:e?"pan-x":"auto"},onPointerDown:h=>{e&&h.currentTarget.scrollTop===0&&!r&&(l.current=h.clientY,h.currentTarget.setPointerCapture(h.pointerId))},onPointerMove:h=>{l.current!==null&&i(Math.min(76,Math.max(0,h.clientY-l.current)*.65))},onPointerUp:u,onPointerCancel:u,onScroll:h=>o(h.currentTarget.scrollTop/(h.currentTarget.scrollHeight-225)),children:[x.jsx("div",{style:{height:r?46:t,textAlign:"center",overflow:"hidden",transition:"height .16s"},children:r===1?n.en?"Refreshing…":"正在刷新…":r===2?n.en?"Updated":"已更新":"↓"}),Array.from({length:n.value},(h,d)=>x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:"7px 0"},children:[x.jsx("img",{draggable:!1,alt:"",width:44,height:36,src:n.art+"bay"+d%4+".svg",style:{borderRadius:8,objectFit:"cover"}}),["Blue bay","Daydream","Forest","Lunar"][d%4]," · ",d+1]},d))]}),!e&&x.jsx("input",{type:"range","aria-label":n.text,min:0,max:100,value:a*100,onChange:h=>{const d=c.current;d.scrollTop=(d.scrollHeight-225)*Number(h.target.value)/100},style:{position:"absolute",right:2,top:0,writingMode:"vertical-lr",height:"98%",accentColor:"#81a6ef",opacity:.8}})]})]})}function G0(n){return x.jsx("div",{style:{display:"grid",placeItems:"center",width:72},children:x.jsx(Va,{size:n.flag?"medium":"small",alt:n.text,src:n.art+"pal"+n.pick+".svg"})})}function H0(n){const[e,t]=U.useState(n.pick?"left":"right"),[i,r]=U.useState(!0),[s,a]=U.useState(["Momo","Robin","Timo","Charlie"]);return i?x.jsx("div",{style:{width:540,height:390,position:"relative"},children:x.jsx(Ru,{title:n.text,grid:n.id.endsWith("grid"),capacity:8,theme:n.theme,glass:n.flag,side:e,onSideChange:t,onDismiss:()=>r(!1),members:s.map((o,l)=>({id:o,name:o,avatar:n.art+"pal"+l%4+".svg"})),onAdd:()=>a(o=>o.length<8?[...o,"Guest "+Date.now().toString().slice(-4)]:o),onRemove:o=>a(l=>l.filter(c=>c!==o)),labels:{back:n.en?"Back":"返回",add:n.en?"Add friend":"添加好友",remove:o=>(n.en?"Remove ":"移除")+o,more:o=>(n.en?"More ":"更多")+o}})}):x.jsx(Bt,{label:n.text,onPress:()=>r(!0)})}function V0(n){const[e,t]=U.useState(n.pick?"left":"right"),[i,r]=U.useState(!0),[s,a]=U.useState([!0,!1,!0]);if(!i)return x.jsx(Bt,{label:n.text,onPress:()=>r(!0)});const o=n.en?["Music","Notifications","Network latency"]:["背景音乐","消息提醒","显示延迟"];return x.jsx("div",{style:{width:540,height:390,position:"relative"},children:x.jsx(Cu,{theme:n.theme,glass:n.flag,title:n.text,side:e,onSideChange:t,closeLabel:n.en?"Close":"关闭",onDismiss:()=>r(!1),groups:[{title:n.en?"General":"通用",items:o.map((l,c)=>({id:String(c),label:l,checked:s[c],onChange:u=>a(s.map((h,d)=>c===d?u:h))}))}]})})}function W0(n){const[e,t]=U.useState(!1);return x.jsxs("fieldset",{disabled:n.flag,style:{border:0,display:"grid",gap:8,justifyItems:"center"},children:[x.jsx(zl,{label:n.text,icon:e?"✓":"✉",theme:n.theme,onClick:()=>t(!e)}),n.text]})}function j0(n){const[e,t]=U.useState(n.text),[i,r]=U.useState("");return x.jsxs("div",{style:{width:332,position:"relative",textAlign:"center"},children:[x.jsx(ja,{theme:n.theme,value:e,busy:n.flag,language:n.en?"en-US":"zh-CN",onChange:t,onSubmit:r}),i&&x.jsxs("p",{children:["✓ ",i]})]})}function X0(n){const[e,t]=U.useState(n.text.replace(/\D/g,"").slice(0,6)),[i,r]=U.useState(!1),s=U.useRef(null);return U.useEffect(()=>{i&&s.current?.focus()},[i]),x.jsxs("div",{style:{display:"grid",gap:18,width:342,justifyItems:"center"},children:[x.jsx(Hl,{value:e,theme:n.theme,language:n.en?"en-US":"zh-CN",invalid:n.flag,onOpen:a=>{r(!0),a&&t(a)}}),i&&x.jsx(ja,{kind:"code",inputRef:s,language:n.en?"en-US":"zh-CN",theme:n.theme,value:e,onChange:t,onSubmit:()=>r(!1)})]})}function q0(n){const[e,t]=U.useState(n.flag),[i,r]=U.useState("");return x.jsxs("div",{style:{textAlign:"center"},children:[x.jsx(kl,{brand:n.text,checked:e,onChange:t,theme:n.theme,language:n.en?"en-US":"zh-CN",onDocument:r}),i&&x.jsx("p",{children:i})]})}function Y0(n){const e=[n.text,n.en?"My parties":"我的派对",n.en?"History":"历史派对"],[t,i]=U.useState("0");return x.jsx("div",{style:{width:440},children:x.jsx(Wl,{items:e.map((r,s)=>({id:String(s),label:r})),value:t,label:n.text,onChange:i,theme:n.theme,children:x.jsx("p",{style:{textAlign:"center",marginTop:40},children:e[+t]})})})}function $0(n){return x.jsxs("div",{style:{background:"#364465",padding:22,borderRadius:16,display:"flex",alignItems:"center",gap:16,color:"white"},children:[n.text," ",x.jsx(qa,{count:n.value+"/10",label:n.text,icon:"♟"}),x.jsx(Nu,{label:n.en?"Signal":"信号",weaker:n.flag})]})}function K0(n){const[e,t]=U.useState("");return x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:24,position:"relative"},children:[["back","history","create"].map((i,r)=>{const s=[n.en?"Back":"返回",n.en?"History":"历史",n.text][r];return x.jsx(Iu,{label:s,disabled:n.flag,theme:n.theme,icon:["‹","›"][r],action:i,onClick:()=>t(s)},i)}),x.jsx("output",{style:{position:"absolute",top:68,width:"100%",textAlign:"center"},children:e})]})}function Z0(n){const[e,t]=U.useState(n.flag),[i,r]=U.useState(0);return x.jsxs("div",{style:{display:"grid",gap:10,justifyItems:"center"},children:[x.jsx(Vl,{compact:e,language:n.en?"en-US":"zh-CN",theme:n.theme,icon:"＋",onExpand:()=>t(!1),onAdd:()=>{r(i+1),t(!0)}}),n.text," ",i||""]})}function J0(n){const[e,t]=U.useState(n.flag);return x.jsx("div",{style:{width:128},children:x.jsx(Fl,{src:n.art+"bay"+n.pick+".svg",selected:e,label:n.text,theme:n.theme,onClick:()=>t(!e)})})}function Q0(n){return x.jsx("div",{style:{width:436,height:320},children:x.jsx(Lc,{title:n.text,place:n.text,date:"2026.06.07",theme:n.theme,language:n.en?"en-US":"zh-CN",width:326,height:224,animate:n.flag,src:n.art+"bay"+n.pick+".svg"})})}function ex(n){const[e,t]=U.useState("");return x.jsxs("div",{style:{display:"grid",justifyItems:"center",gap:18},children:[x.jsx("div",{style:{width:174,height:330,position:"relative",borderRadius:24,background:"#8f9ab5"},children:x.jsx(A0,{theme:n.theme,language:n.en?"en-US":"zh-CN",animate:n.flag,onChange:t})}),n.text," ",e]})}function tx(n){const[e,t]=U.useState(n.flag),[i,r]=U.useState(!0),s=n.id.endsWith("no-copy")?void 0:n.text+(n.id.endsWith("two-lines")?n.en?`
Almost there!`:`
马上就好！`:"");return i?x.jsx("div",{style:{width:640,height:298,position:"relative",background:n.theme==="dark"?"#182034":"#e0ebff"},children:x.jsx(Du,{progress:n.value,failed:e,language:n.en?"en-US":"zh-CN",theme:n.theme,artwork:n.art+"loading.svg",tip:s,onExit:()=>r(!1),onReload:()=>t(!1)})}):x.jsx(Bt,{label:n.text,onPress:()=>r(!0)})}function nx(n){const[e,t]=U.useState(n.text);U.useEffect(()=>t(n.text),[n.text]);const[i,r]=U.useState(n.id!=="home-layout-profile"),[s,a]=U.useState(n.value-1),[o,l]=U.useState(!1),c=U.useRef(null);U.useEffect(()=>{i&&n.id.endsWith("edit")&&c.current?.querySelector(".zx-profile-edit")?.click()},[i,n.id]);const u=n.art+"pal"+s+".svg";return i?x.jsxs("div",{ref:c,style:{position:"relative",width:540,height:350,overflow:"hidden",borderRadius:16},children:[x.jsx(Bu,{theme:n.theme,name:e,userId:"ZOO123456",language:n.en?"en-US":"zh-CN",portrait:u,avatarState:"ready",onAvatar:()=>a((s+1)%4),onSave:t,onDismiss:()=>r(!1),onCopy:h=>navigator.clipboard?.writeText(h).then(()=>l(!0),()=>l(!1))}),o&&x.jsxs("output",{style:{position:"absolute",bottom:0},children:["✓ ",n.en?"Copied":"已复制"]})]}):x.jsx(Yl,{src:u,label:e,theme:n.theme,onClick:()=>r(!0)})}function ix(n){const[e,t]=U.useState(!1);return x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:18},children:[x.jsx(Fu,{label:n.text,onClick:()=>t(!e),theme:n.theme}),e&&x.jsx(Bt,{label:n.text,onPress:()=>t(!1),theme:n.theme})]})}function rx(n){const[e,t]=U.useState(n.id==="feature-menu"),[i,r]=U.useState(""),[s,a]=U.useState(!1),o=!n.en,l=n.id.startsWith("feature-menu"),c=n.id==="nearby-interactions",u=n.id==="status-picker-motion",h=n.id==="home-layout",d=o?["好友","相册","设置","状态"]:["Friends","Album","Settings","Status"],f=o?["放松","听歌","忙碌"]:["Chill","Music","Busy"],g=h||n.id.endsWith("primary"),M=s?f:e?d:c?[n.text,o?"击掌":"High five"]:n.id.endsWith("shortcuts")?[n.text,d[2]]:n.id.endsWith("utilities")?[n.text,o?"表情":"Emoji"]:[n.text],m=s?["☀","♫","☕"]:e?["♧","▧","⚙","☻"]:c?["✋","✦"]:l?["⠿"]:u?["☻"]:g?["✧"]:n.id.endsWith("tile")?["♧"]:["▣","☻"];return x.jsxs("div",{style:{display:"grid",gap:24,justifyItems:"center",padding:16,borderRadius:22,background:g?"#7282a1":"transparent"},children:[h&&x.jsxs("div",{style:{width:420,display:"flex",alignItems:"center",justifyContent:"space-between"},children:[x.jsx(Yl,{label:"Momo",src:n.art+"pal0.svg",onClick:()=>r("Momo")}),x.jsx(Xr,{icon:"⠿",label:o?"更多":"More",theme:n.theme,onClick:()=>t(!e)})]}),x.jsxs("div",{style:{display:"flex",gap:14,alignItems:"center"},children:[g&&!e&&x.jsx(Xr,{icon:"⌂",label:o?"首页":"Home",onClick:()=>r("⌂"),theme:n.theme}),M.map((p,E)=>x.jsxs("button",{onClick:()=>{if(!e&&l)return t(!0);if(!s&&(u||e&&E===3))return a(!0);r(p),a(!1),e&&t(!1)},style:{display:"grid",justifyItems:"center",gap:8,background:"transparent",border:0,color:"inherit",cursor:"pointer"},children:[x.jsx("span",{style:{width:n.value+18,height:n.value+18,display:"grid",placeItems:"center",borderRadius:18,background:["#5464fb","#36bc94","#fea439","#a765ed"][E],color:"white",fontSize:n.value*.82},children:m[E]}),p]},E)),(e||s)&&x.jsx(Il,{label:o?"关闭":"Close",theme:n.theme,onClick:()=>s?a(!1):t(!1)}),!e&&h&&x.jsx(Xr,{label:o?"拍照":"Camera",icon:"▣",theme:n.theme,onClick:()=>r("▣")})]}),i&&x.jsxs("output",{children:["✓ ",i]})]})}function sx(n){const[e,t]=U.useState(n.text),[i,r]=U.useState(n.value-1),[s,a]=U.useState(!1);return n.id.endsWith("name")?x.jsx("input",{"aria-label":n.en?"Nickname":"昵称",value:e,maxLength:16,onChange:o=>t(o.target.value),style:{fontSize:n.value,width:290,color:"inherit",background:"#8881",padding:12,border:0,borderRadius:16}}):n.id.endsWith("id")?x.jsx(Bt,{theme:n.theme,label:(s?"✓ ":"ID · ")+n.text,onPress:()=>navigator.clipboard?.writeText(n.text).then(()=>a(!0),()=>a(!1))}):x.jsxs("div",{style:{display:"grid",gap:16,justifyItems:"center"},children:[x.jsx("img",{width:"158",src:n.art+"pal"+i+".svg",alt:n.text}),n.id.endsWith("action")?x.jsx(Bt,{theme:n.theme,label:n.text,onPress:()=>r((i+1)%4)}):n.text]})}function ax(n){const[e,t]=U.useState(n.id.endsWith("more")),[i,r]=U.useState(!1);return x.jsxs("div",{style:{background:n.theme==="light"?"white":"#262637",padding:26,borderRadius:22,display:"flex",alignItems:"center",gap:20},children:[x.jsx("img",{alt:"",src:n.art+"pal"+(n.value-1)+".svg",width:"140"}),x.jsxs("div",{style:{display:"grid",gap:14},children:[x.jsx("strong",{style:{fontSize:26},children:n.text}),x.jsx(Bt,{variant:"secondary",theme:n.theme,label:e?n.en?"Back":"返回":"•••",onPress:()=>t(!e)}),x.jsx(Bt,{theme:n.theme,label:i?"✓":e?n.en?"Mute":"静音":n.en?"Add friend":"添加好友",onPress:()=>r(!i)})]})]})}function ox(n){const e=n.id.startsWith("photo-wall"),[t,i]=U.useState(n.id.endsWith("edit")?2:n.id.endsWith("crop")?1:0),[r,s]=U.useState(0),[a,o]=U.useState(n.value),[l,c]=U.useState(1),[u,h]=U.useState("#fff7e1"),[d,f]=U.useState(0),g=p=>n.art+"bay"+p%4+".svg",M=!n.en,m=(p,E)=>x.jsx(Bt,{label:p,theme:n.theme,onPress:E});return x.jsxs("div",{style:{display:"grid",justifyItems:"center",gap:16},children:[x.jsx("strong",{children:n.text}),t===0?x.jsxs("div",{style:{display:"flex",gap:20,alignItems:"center"},children:[!e&&x.jsx("div",{style:{width:326,height:287},children:x.jsx(Lc,{title:n.text,src:g(r),width:286,height:194,date:"2026.06.07",place:["Capri","Sunset","Forest","Moon"][r%4],language:M?"zh-CN":"en-US"},r)}),x.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 88px)",width:308,gap:8,maxHeight:258,overflowY:"auto",padding:6},children:[Array.from({length:a},(p,E)=>x.jsx(Fl,{src:g(E),label:n.text+" "+(E+1),theme:n.theme,selected:E===r,onClick:()=>{s(E),e&&i(1)}},E)),!e&&x.jsx(Vl,{compact:!1,language:M?"zh-CN":"en-US",onExpand:()=>{},theme:n.theme,onAdd:()=>{o(a+1),s(a)}})]})]}):x.jsxs(x.Fragment,{children:[x.jsx("div",{style:{width:290,height:154,overflow:"hidden",border:"9px solid "+u,boxShadow:"0 8px 15px #15256124",position:"relative",left:t===2?d:0},children:x.jsx("img",{style:{width:"100%",height:"100%",objectFit:"cover",transform:"scale("+l+")"},alt:n.text,src:g(r)})}),x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[x.jsxs("label",{children:[M?"缩放":"Zoom"," ",x.jsx("input",{type:"range",min:"1",max:"2",step:".05",value:l,onChange:p=>c(+p.target.value)})]}),t===1?["#fff7e1","#9b6440","#343336"].map(p=>x.jsx("button",{"aria-label":p,onClick:()=>h(p),style:{width:28,height:28,background:p,borderRadius:"50%",border:p===u?"2px solid royalblue":"1px solid #9996"}},p)):x.jsxs("label",{children:[M?"移动":"Move"," ",x.jsx("input",{type:"range",min:"-90",max:"90",value:d,onChange:p=>f(+p.target.value)})]})]}),x.jsxs("div",{style:{display:"flex",gap:12},children:[m(M?"返回":"Back",()=>i(t-1)),t===1?m(M?"挂上墙":"Hang",()=>i(2)):m(M?"移除":"Remove",()=>{i(0),f(0),c(1)})]})]})]})}function lx(n){const[e,t]=U.useState(n.id.endsWith("entry")?"entry":"open"),i=!n.en,r=n.id.includes("code"),s=n.id.endsWith("typing"),a=n.id.endsWith("ready"),o=n.id.endsWith("error"),[l,c]=U.useState("");return e==="entry"?x.jsx(Wa,{theme:n.theme,onClick:()=>t("open"),children:i?"使用邮箱登录 "+n.text:"Sign in to "+n.text}):e!=="open"?x.jsx(Bt,{theme:n.theme,label:(e==="success"?"✓ ":"")+(i?"重新登录":"Sign in"),onPress:()=>t("open")}):x.jsxs("div",{style:{position:"relative",width:750,height:400,overflow:"hidden",borderRadius:20},children:[x.jsx(Lu,{brand:n.text,theme:n.theme,glass:n.flag,language:i?"zh-CN":"en-US",initial:{step:n.id.endsWith("entry")?void 0:r?"code":"email",email:r||a?"hello@example.com":s?"hello@":"",consent:a||r,code:o?"111111":r&&s?"123":"",invalid:o,editing:s||n.id.endsWith("focus")},onDocument:u=>c(u),onRequestCode:()=>{},verify:(u,h)=>h==="123456",onVerified:()=>t("success"),onDismiss:()=>t("closed")}),l&&x.jsxs("button",{style:{position:"absolute",top:0,right:0,zIndex:10},onClick:()=>c(""),children:[l," ×"]})]})}function cx(n){const[e,t]=U.useState(!1);return x.jsxs("div",{style:{display:"grid",gap:12,width:246,justifyItems:"center"},children:[x.jsx(jl,{theme:n.theme,room:n.text,title:"Azure Bay",cover:n.art+"bay0.svg",badge:x.jsx(Xa,{status:["waiting","playing","private"][n.pick],children:(n.en?["Waiting","Live","Private"]:["等待中","进行中","私密"])[n.pick]}),capacity:x.jsx(qa,{count:n.value+"/10",label:n.en?"Capacity":"人数"}),host:{name:"Momo",avatar:n.art+"pal0.svg"},onClick:()=>t(!e)}),e&&x.jsxs("output",{children:["✓ ",n.text]})]})}function ux(n){const e=!n.en,t=n.id.includes("history"),i=n.id.endsWith("countdown"),r=t?e?["历史派对","我创建的","收到邀请"]:["History","Created","Invited"]:e?["大厅","我的派对"]:["Lobby","My parties"],s=n.id.endsWith("invites")?2:n.id.endsWith("created")||n.id.endsWith("parties")?1:0;r[s]=n.text;const[a,o]=U.useState(String(s)),[l,c]=U.useState(n.value),[u,h]=U.useState("");U.useEffect(()=>{if(!i||l<=0)return;const g=setTimeout(()=>c(l-1),1e3);return()=>clearTimeout(g)},[i,l]);const d=r[+a],f=g=>x.jsx(jl,{theme:n.theme,room:d+" "+(g+1),title:["Azure Bay","Sunset","Forest","Moon"][g],cover:n.art+"bay"+g+".svg",badge:x.jsx(Xa,{status:t?"recent":"waiting",children:t?e?"最近":"Recent":e?"等待中":"Waiting"}),capacity:x.jsx(qa,{count:(i?0:n.value)+"/10",label:e?"人数":"Capacity"}),host:{name:["Momo","Jack","Amy","Coco"][g],avatar:n.art+"pal"+g+".svg"},countdown:i?{time:Math.floor(l/60)+":"+String(l%60).padStart(2,"0"),caption:n.text}:void 0,onClick:()=>i?c(n.value):h(d+" "+(g+1))},g);return i?f(0):u?x.jsx(Bt,{label:"‹ "+u,theme:n.theme,onPress:()=>h("")}):x.jsx("div",{style:{width:494,display:"grid",gap:22},children:x.jsx(Wl,{value:a,items:r.map((g,M)=>({id:String(M),label:g})),label:n.text,onChange:o,theme:n.theme,children:x.jsxs("div",{style:{display:"flex",gap:16},children:[f(+a),f(+a+1)]})})})}function dx(n){const[e,t]=U.useState(!1),i=n.value,r=n.en?["Keyboard","Focus","Feedback","Contrast"]:["键盘导航","焦点可见","点击反馈","主题对比度"];return x.jsxs("div",{style:{display:"grid",gap:14,justifyItems:"center"},children:[n.id!=="typography"&&x.jsx("strong",{children:n.text}),n.id==="colors"&&x.jsx("div",{style:{display:"flex"},children:[90,76,60,48,38].map(s=>x.jsx("div",{style:{width:74,height:92,background:"hsl("+i+" 90% "+s+"%)"}},s))}),n.id==="typography"&&[1,.75,.56].map((s,a)=>x.jsxs("span",{style:{fontSize:i*s,fontWeight:700-a*150},children:[n.text," · ",Math.round(i*s),"px"]},a)),n.id==="layout"&&x.jsx("div",{style:{display:"flex",gap:i},children:[1,2,3].map(s=>x.jsx("i",{style:{width:78,height:76,background:"#526aff",borderRadius:16}},s))}),n.id==="control-sizing"&&x.jsx("button",{onClick:()=>t(!e),style:{border:"1px dashed #526aff",background:"#526aff22",color:"#526aff",width:i,height:i,fontSize:18},children:e?"✓":"＋"}),n.id==="motion"&&x.jsxs("button",{style:{cursor:"pointer",border:0,background:"#526aff",color:"white",borderRadius:16,padding:16,transform:"translateX("+(e?98:-98)+"px)",transition:"transform "+i+"ms cubic-bezier(.3,1.5,.5,1)"},onClick:()=>t(!e),children:["✦ ",i,"ms"]}),n.id==="acceptance"&&x.jsx("div",{style:{display:"grid",gap:i},children:r.map(s=>x.jsxs("label",{children:[x.jsx("input",{type:"checkbox"})," ",s]},s))})]})}function hx(n){return x.jsx("div",{style:{width:456,height:262,borderRadius:28,display:"grid",placeItems:"center",background:"center / cover url("+n.art+"bay1.svg)"},children:x.jsx("div",{style:{position:"relative",borderRadius:24,overflow:"hidden",isolation:"isolate",background:n.flag?"#ffffff40":n.theme==="light"?"white":"#27304a",backdropFilter:n.flag?"blur(14px)":"none"},children:x.jsx(Al,{theme:n.theme,sampling:n.flag,children:x.jsx("h2",{style:{padding:"16px 44px"},children:n.text})})})})}const fx=Object.freeze(Object.defineProperty({__proto__:null,Account:nx,Action:C0,AlbumAdd:Z0,Artwork:U0,Avatar:G0,Badges:R0,Close:D0,Code:X0,Confirm:I0,Consent:q0,Glass:hx,Guide:dx,Home:L0,Indicators:$0,Input:j0,Loading:tx,Lobby:ux,LobbyActions:K0,Login:lx,Members:H0,Menu:rx,Notice:F0,PartyTabsDemo:Y0,Phone:ix,Photos:ox,Pill:P0,Print:Q0,ProfilePiece:sx,Provider:W0,Room:cx,Scroll:k0,Select:z0,Settings:V0,SideButton:N0,Tabs:B0,Thumbnail:J0,Toggle:O0,Visitor:ax,Wheel:ex},Symbol.toStringTag,{value:"Module"})),px=[...new Set(Fi.map(n=>n.group))];function mx({item:n}){const[e,t]=U.useState(""),[i,r]=U.useState(!1),s=U.useRef(null);return U.useLayoutEffect(()=>{const a=s.current,o=a?.closest("aside");a&&o&&(o.scrollTop=Math.max(0,a.offsetTop-o.clientHeight/2))},[n,i]),x.jsxs(x.Fragment,{children:[x.jsxs("button",{className:"mobile-menu",onClick:()=>r(!0),children:[x.jsx(iu,{size:16}),"全部组件"]}),i&&x.jsx("button",{className:"shade",onClick:()=>r(!1),"aria-label":"收起目录"}),x.jsxs("aside",{className:"side","data-open":i,children:[x.jsxs("div",{className:"side-top",children:[x.jsxs("a",{href:"#components",children:[x.jsx(Zc,{size:17}),"组件目录"]}),x.jsx("button",{className:"icon",onClick:()=>r(!1),children:x.jsx(Fc,{size:18})}),x.jsxs("label",{className:"filter",children:[x.jsx(Oc,{size:15}),x.jsx("input",{placeholder:"筛选组件",value:e,onChange:a=>t(a.target.value)})]})]}),px.map(a=>{const o=Fi.filter(l=>l.group===a&&uo(l,e));return o.length?x.jsxs("div",{className:"sidegroup",children:[x.jsx("h3",{children:a}),o.map(l=>x.jsx("a",{ref:l===n?s:void 0,href:"#"+l.id,"aria-current":l===n?"page":void 0,onClick:()=>r(!1),children:l.title},l.id))]},a):null}),!Fi.some(a=>uo(a,e))&&x.jsx("p",{className:"empty",children:"无匹配项"})]})]})}function bl({values:n,index:e,choose:t}){return x.jsx("div",{className:"switcher",children:n.map((i,r)=>x.jsx("button",{onClick:()=>t(r),"aria-pressed":e===r,children:i},r))})}function is(n,e){if(e.text.trim()||["Code","Input"].includes(n.demo))return e;const t=n.demo==="Badges"?(e.en?El:wl)[Math.max(0,e.pick-1)]:e.en?n.en:n.text;return{...e,text:t}}function gx({item:n,p:e,set:t,reset:i}){const[r,s,,a=1]=Bc[n.range||""]||[],o=u=>t(h=>({...h,...u})),l=(u,h)=>n.demo==="Badges"?(u?El:wl)[Math.max(h-1,0)]:u?n.en:n.text,c=e.id==="confirmation-two-line";return x.jsxs("div",{className:"controls",children:[x.jsxs("div",{className:"bar",children:[x.jsxs("strong",{children:[x.jsx(cu,{size:16}),"参数设置"]}),x.jsxs("button",{className:"minor",onClick:i,children:[x.jsx(ou,{size:13}),"重置"]})]}),x.jsxs("div",{className:"form",children:[x.jsxs("div",{className:"formrow",children:["组件主题",x.jsx(bl,{values:["浅色","深色"],index:+(e.theme==="dark"),choose:u=>o({theme:u?"dark":"light"})})]}),x.jsxs("div",{className:"formrow",children:["语言",x.jsx(bl,{values:["中文","EN"],index:+e.en,choose:u=>o({en:!!u,text:e.text===l(e.en,e.pick)?l(!!u,e.pick):e.text})})]}),n.pick&&x.jsxs("label",{className:"field",children:[n.demo==="Badges"?"标签状态":"样式选项",x.jsx("select",{value:e.pick,onChange:u=>{const h=+u.target.value;o({pick:h,text:n.demo==="Badges"?l(e.en,h):e.text})},children:n.pick.split(",").map((u,h)=>x.jsx("option",{value:h,children:u},h))})]}),n.id!=="loading-no-copy"&&x.jsxs("label",{className:"field",children:[n.demo==="Badges"&&e.pick===0?"首个标签文案":"显示文案",c?x.jsx("textarea",{placeholder:is(n,e).text,rows:2,value:e.text,maxLength:96,onChange:u=>o({text:u.target.value})}):x.jsx("input",{placeholder:is(n,e).text,value:e.text,maxLength:n.demo==="Code"?6:64,onChange:u=>o({text:n.demo==="Code"?u.target.value.replace(/\D/g,""):u.target.value})})]}),n.range&&x.jsxs("label",{className:"field",children:[x.jsxs("span",{children:[n.range,x.jsx("output",{children:e.value})]}),x.jsx("input",{type:"range",min:r,max:s,step:a,value:e.value,onChange:u=>o({value:+u.target.value})})]}),n.flag&&x.jsxs("div",{className:"formrow",children:[n.flag,x.jsx("button",{role:"switch","aria-label":n.flag,"aria-checked":e.flag,className:"flip",onClick:()=>o({flag:!e.flag})})]})]})]})}function xx({children:n}){const e=U.useRef(null),t=U.useRef(null);return U.useLayoutEffect(()=>{const i=e.current,r=t.current,s=()=>{const o=Math.min(1,(i.clientWidth-28)/Math.max(r.offsetWidth,1),(i.clientHeight-22)/Math.max(r.offsetHeight,1));r.style.transform="translate(-50%, -50%) scale("+Math.max(.1,o)+")"},a=new ResizeObserver(s);return a.observe(i),a.observe(r),s(),()=>a.disconnect()},[]),x.jsx("div",{className:"fit",ref:e,children:x.jsx("div",{className:"fit-inner",ref:t,children:n})})}const _x=["Scroll","Menu","Visitor","ProfilePiece","Guide","Photos","Lobby"],vx=["Account","Login","Members","Settings","Loading","Photos","Confirm","Lobby","Menu","Wheel","Print"];function Mx({item:n,p:e,set:t}){const[i,r]=U.useState(!1),[s,a]=U.useState(!1),[o,l]=U.useState(0),c=fx[n.demo],u=JSON.stringify(["Confirm","Login","Account","Members","Settings"].includes(n.demo)?{...e,text:""}:e)+o;return U.useEffect(()=>{if(!i)return;const h=d=>{d.key==="Escape"&&r(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[i]),x.jsxs("div",{className:"box workbench "+(i?"expanded":""),"data-big":vx.includes(n.demo),children:[x.jsxs("div",{className:"viewer",children:[x.jsxs("div",{className:"bar",children:[x.jsxs("strong",{children:[x.jsx("i",{className:"live"}),"在线预览 ",x.jsx("small",{children:"React"})]}),x.jsxs("div",{className:"tools",children:[x.jsxs("button",{className:"minor",onClick:()=>l(o+1),"aria-label":"重播",children:[x.jsx(su,{size:14}),"重播"]}),x.jsx("i",{className:"split"}),x.jsx("button",{className:"icon",onClick:()=>a(!s),"aria-label":"切换预览背景",title:"切换预览背景","aria-pressed":s,children:s?x.jsx(qc,{size:16}):x.jsx($c,{size:16})}),x.jsx("button",{className:"icon",onClick:()=>r(!i),"aria-label":i?"退出全屏":"全屏预览",title:i?"退出全屏":"全屏预览",children:i?x.jsx(tu,{size:16}):x.jsx(Qc,{size:16})})]})]}),x.jsx("div",{className:"stage","data-theme":e.theme,"data-scene":s,style:s?{backgroundImage:"url(./art/bay"+(e.theme==="light"?0:3)+".svg)"}:void 0,children:x.jsx(xx,{children:x.jsx(c,{...is(n,e)},u)})})]}),x.jsx(gx,{item:n,p:e,set:t,reset:()=>{a(!1),t(yl(n)),l(o+1)}})]})}function yx({item:n}){const[e,t]=U.useState(()=>yl(n)),[i,r]=U.useState(()=>Math.max(0,co.indexOf(sessionStorage.getItem("zui-platform")||""))),[s,a]=U.useState(!1),o=Ic(n,is(n,e),i),l=Fi.indexOf(n),c=Fi[l-1],u=Fi[l+1],h=n.section===Uc[2],d=_x.includes(n.demo),f=i===0?d?"组合示例，使用 React 在浏览器内模拟交互。":"使用 @zoooo/react 0.1.0，代码包含当前参数。":o.lang==="typescript"?"使用 @zoooo/ue 0.1.0，展示核心调用。界面预览由 React 渲染。":o.lang==="cpp"?"原生布局参考。请在 UE 项目中添加 Slate、SlateCore 依赖并连接回调。":"原生示例展示主要界面元素和部分参数。在线预览由 React 渲染。";return x.jsxs("div",{className:"lab",children:[x.jsx(mx,{item:n}),x.jsxs("article",{className:"detail","data-entry":n.id,children:[x.jsxs("div",{className:"crumb",children:[x.jsx("a",{href:h?"#design":"#components",children:h?"设计规范":"组件"}),!h&&x.jsxs(x.Fragment,{children:[x.jsx(us,{size:13}),n.group]}),x.jsx(us,{size:13}),n.title]}),x.jsxs("h1",{children:[n.title," ",x.jsx("span",{children:n.name})," ",x.jsx(ho,{text:location.href,link:!0})]}),x.jsx("p",{children:n.intro}),x.jsx(Mx,{item:n,p:e,set:t}),x.jsxs("h2",{children:[x.jsx(jc,{size:20}),"示例代码"]}),x.jsxs("section",{className:"box examples",children:[x.jsxs("div",{className:"bar",children:[x.jsx("div",{className:"platforms",children:co.map((g,M)=>x.jsx("button",{"aria-pressed":M===i,onClick:()=>{r(M),a(!1),sessionStorage.setItem("zui-platform",g)},children:g},M))}),x.jsx(ho,{text:o.text})]}),x.jsxs("div",{className:"note",children:[x.jsx("b",{children:o.kind}),f,(i===0||o.lang==="typescript")&&x.jsx("a",{href:"#start",children:"安装指南 ↗"})]}),x.jsx("div",{className:"snippet","data-long":s,children:x.jsx(zc,{lang:o.lang,text:o.text})}),o.text.split(`
`).length>16&&x.jsxs("button",{className:"more",onClick:()=>a(!s),children:[s?"收起代码":"展开完整代码",x.jsx(Gc,{size:14})]})]}),x.jsxs("div",{className:"adjacent",children:[c&&x.jsxs("a",{href:"#"+c.id,children:[x.jsx(Vc,{size:15}),c.title]}),u&&x.jsxs("a",{href:"#"+u.id,children:[u.title,x.jsx(us,{size:15})]})]})]})]})}export{yx as default};
