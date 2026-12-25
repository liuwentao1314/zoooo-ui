const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Lab-DjRF8LpR.js","./Copy-yAEaqyu-.js","./Start-jIA0HnPP.js"])))=>i.map(i=>d[i]);
(function(){const p=document.createElement("link").relList;if(p&&p.supports&&p.supports("modulepreload"))return;for(const C of document.querySelectorAll('link[rel="modulepreload"]'))r(C);new MutationObserver(C=>{for(const N of C)if(N.type==="childList")for(const H of N.addedNodes)H.tagName==="LINK"&&H.rel==="modulepreload"&&r(H)}).observe(document,{childList:!0,subtree:!0});function _(C){const N={};return C.integrity&&(N.integrity=C.integrity),C.referrerPolicy&&(N.referrerPolicy=C.referrerPolicy),C.crossOrigin==="use-credentials"?N.credentials="include":C.crossOrigin==="anonymous"?N.credentials="omit":N.credentials="same-origin",N}function r(C){if(C.ep)return;C.ep=!0;const N=_(C);fetch(C.href,N)}})();const gy="modulepreload",py=function(v,p){return new URL(v,p).href},xd={},Yd=function(p,_,r){let C=Promise.resolve();if(_&&_.length>0){let b=function(G){return Promise.all(G.map(B=>Promise.resolve(B).then(k=>({status:"fulfilled",value:k}),k=>({status:"rejected",reason:k}))))};const H=document.getElementsByTagName("link"),U=document.querySelector("meta[property=csp-nonce]"),M=U?.nonce||U?.getAttribute("nonce");C=b(_.map(G=>{if(G=py(G,r),G in xd)return;xd[G]=!0;const B=G.endsWith(".css"),k=B?'[rel="stylesheet"]':"";if(r)for(let pt=H.length-1;pt>=0;pt--){const zt=H[pt];if(zt.href===G&&(!B||zt.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${G}"]${k}`))return;const ct=document.createElement("link");if(ct.rel=B?"stylesheet":gy,B||(ct.as="script"),ct.crossOrigin="",ct.href=G,M&&ct.setAttribute("nonce",M),document.head.appendChild(ct),B)return new Promise((pt,zt)=>{ct.addEventListener("load",pt),ct.addEventListener("error",()=>zt(new Error(`Unable to preload CSS for ${G}`)))})}))}function N(H){const U=new Event("vite:preloadError",{cancelable:!0});if(U.payload=H,window.dispatchEvent(U),!U.defaultPrevented)throw H}return C.then(H=>{for(const U of H||[])U.status==="rejected"&&N(U.reason);return p().catch(N)})};var df={exports:{}},xn={};var Ad;function by(){if(Ad)return xn;Ad=1;var v=Symbol.for("react.transitional.element"),p=Symbol.for("react.fragment");function _(r,C,N){var H=null;if(N!==void 0&&(H=""+N),C.key!==void 0&&(H=""+C.key),"key"in C){N={};for(var U in C)U!=="key"&&(N[U]=C[U])}else N=C;return C=N.ref,{$$typeof:v,type:r,key:H,ref:C!==void 0?C:null,props:N}}return xn.Fragment=p,xn.jsx=_,xn.jsxs=_,xn}var Ed;function Sy(){return Ed||(Ed=1,df.exports=by()),df.exports}var S=Sy(),mf={exports:{}},Z={};var Cd;function zy(){if(Cd)return Z;Cd=1;var v=Symbol.for("react.transitional.element"),p=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),N=Symbol.for("react.consumer"),H=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),M=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),B=Symbol.for("react.activity"),k=Symbol.iterator;function ct(s){return s===null||typeof s!="object"?null:(s=k&&s[k]||s["@@iterator"],typeof s=="function"?s:null)}var pt={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},zt=Object.assign,$t={};function qt(s,E,O){this.props=s,this.context=E,this.refs=$t,this.updater=O||pt}qt.prototype.isReactComponent={},qt.prototype.setState=function(s,E){if(typeof s!="object"&&typeof s!="function"&&s!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,s,E,"setState")},qt.prototype.forceUpdate=function(s){this.updater.enqueueForceUpdate(this,s,"forceUpdate")};function ce(){}ce.prototype=qt.prototype;function Rt(s,E,O){this.props=s,this.context=E,this.refs=$t,this.updater=O||pt}var et=Rt.prototype=new ce;et.constructor=Rt,zt(et,qt.prototype),et.isPureReactComponent=!0;var Jt=Array.isArray;function Ct(){}var J={H:null,A:null,T:null,S:null},Yt=Object.prototype.hasOwnProperty;function pe(s,E,O){var R=O.ref;return{$$typeof:v,type:s,key:E,ref:R!==void 0?R:null,props:O}}function ut(s,E){return pe(s.type,E,s.props)}function lt(s){return typeof s=="object"&&s!==null&&s.$$typeof===v}function Mt(s){var E={"=":"=0",":":"=2"};return"$"+s.replace(/[=:]/g,function(O){return E[O]})}var Wt=/\/+/g;function Xt(s,E){return typeof s=="object"&&s!==null&&s.key!=null?Mt(""+s.key):E.toString(36)}function Tt(s){switch(s.status){case"fulfilled":return s.value;case"rejected":throw s.reason;default:switch(typeof s.status=="string"?s.then(Ct,Ct):(s.status="pending",s.then(function(E){s.status==="pending"&&(s.status="fulfilled",s.value=E)},function(E){s.status==="pending"&&(s.status="rejected",s.reason=E)})),s.status){case"fulfilled":return s.value;case"rejected":throw s.reason}}throw s}function T(s,E,O,R,V){var $=typeof s;($==="undefined"||$==="boolean")&&(s=null);var ft=!1;if(s===null)ft=!0;else switch($){case"bigint":case"string":case"number":ft=!0;break;case"object":switch(s.$$typeof){case v:case p:ft=!0;break;case G:return ft=s._init,T(ft(s._payload),E,O,R,V)}}if(ft)return V=V(s),ft=R===""?"."+Xt(s,0):R,Jt(V)?(O="",ft!=null&&(O=ft.replace(Wt,"$&/")+"/"),T(V,E,O,"",function(Da){return Da})):V!=null&&(lt(V)&&(V=ut(V,O+(V.key==null||s&&s.key===V.key?"":(""+V.key).replace(Wt,"$&/")+"/")+ft)),E.push(V)),1;ft=0;var Ft=R===""?".":R+":";if(Jt(s))for(var _t=0;_t<s.length;_t++)R=s[_t],$=Ft+Xt(R,_t),ft+=T(R,E,O,$,V);else if(_t=ct(s),typeof _t=="function")for(s=_t.call(s),_t=0;!(R=s.next()).done;)R=R.value,$=Ft+Xt(R,_t++),ft+=T(R,E,O,$,V);else if($==="object"){if(typeof s.then=="function")return T(Tt(s),E,O,R,V);throw E=String(s),Error("Objects are not valid as a React child (found: "+(E==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":E)+"). If you meant to render a collection of children, use an array instead.")}return ft}function D(s,E,O){if(s==null)return s;var R=[],V=0;return T(s,R,"","",function($){return E.call(O,$,V++)}),R}function X(s){if(s._status===-1){var E=s._result;E=E(),E.then(function(O){(s._status===0||s._status===-1)&&(s._status=1,s._result=O)},function(O){(s._status===0||s._status===-1)&&(s._status=2,s._result=O)}),s._status===-1&&(s._status=0,s._result=E)}if(s._status===1)return s._result.default;throw s._result}var Q=typeof reportError=="function"?reportError:function(s){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var E=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof s=="object"&&s!==null&&typeof s.message=="string"?String(s.message):String(s),error:s});if(!window.dispatchEvent(E))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",s);return}console.error(s)},ot={map:D,forEach:function(s,E,O){D(s,function(){E.apply(this,arguments)},O)},count:function(s){var E=0;return D(s,function(){E++}),E},toArray:function(s){return D(s,function(E){return E})||[]},only:function(s){if(!lt(s))throw Error("React.Children.only expected to receive a single React element child.");return s}};return Z.Activity=B,Z.Children=ot,Z.Component=qt,Z.Fragment=_,Z.Profiler=C,Z.PureComponent=Rt,Z.StrictMode=r,Z.Suspense=M,Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=J,Z.__COMPILER_RUNTIME={__proto__:null,c:function(s){return J.H.useMemoCache(s)}},Z.cache=function(s){return function(){return s.apply(null,arguments)}},Z.cacheSignal=function(){return null},Z.cloneElement=function(s,E,O){if(s==null)throw Error("The argument must be a React element, but you passed "+s+".");var R=zt({},s.props),V=s.key;if(E!=null)for($ in E.key!==void 0&&(V=""+E.key),E)!Yt.call(E,$)||$==="key"||$==="__self"||$==="__source"||$==="ref"&&E.ref===void 0||(R[$]=E[$]);var $=arguments.length-2;if($===1)R.children=O;else if(1<$){for(var ft=Array($),Ft=0;Ft<$;Ft++)ft[Ft]=arguments[Ft+2];R.children=ft}return pe(s.type,V,R)},Z.createContext=function(s){return s={$$typeof:H,_currentValue:s,_currentValue2:s,_threadCount:0,Provider:null,Consumer:null},s.Provider=s,s.Consumer={$$typeof:N,_context:s},s},Z.createElement=function(s,E,O){var R,V={},$=null;if(E!=null)for(R in E.key!==void 0&&($=""+E.key),E)Yt.call(E,R)&&R!=="key"&&R!=="__self"&&R!=="__source"&&(V[R]=E[R]);var ft=arguments.length-2;if(ft===1)V.children=O;else if(1<ft){for(var Ft=Array(ft),_t=0;_t<ft;_t++)Ft[_t]=arguments[_t+2];V.children=Ft}if(s&&s.defaultProps)for(R in ft=s.defaultProps,ft)V[R]===void 0&&(V[R]=ft[R]);return pe(s,$,V)},Z.createRef=function(){return{current:null}},Z.forwardRef=function(s){return{$$typeof:U,render:s}},Z.isValidElement=lt,Z.lazy=function(s){return{$$typeof:G,_payload:{_status:-1,_result:s},_init:X}},Z.memo=function(s,E){return{$$typeof:b,type:s,compare:E===void 0?null:E}},Z.startTransition=function(s){var E=J.T,O={};J.T=O;try{var R=s(),V=J.S;V!==null&&V(O,R),typeof R=="object"&&R!==null&&typeof R.then=="function"&&R.then(Ct,Q)}catch($){Q($)}finally{E!==null&&O.types!==null&&(E.types=O.types),J.T=E}},Z.unstable_useCacheRefresh=function(){return J.H.useCacheRefresh()},Z.use=function(s){return J.H.use(s)},Z.useActionState=function(s,E,O){return J.H.useActionState(s,E,O)},Z.useCallback=function(s,E){return J.H.useCallback(s,E)},Z.useContext=function(s){return J.H.useContext(s)},Z.useDebugValue=function(){},Z.useDeferredValue=function(s,E){return J.H.useDeferredValue(s,E)},Z.useEffect=function(s,E){return J.H.useEffect(s,E)},Z.useEffectEvent=function(s){return J.H.useEffectEvent(s)},Z.useId=function(){return J.H.useId()},Z.useImperativeHandle=function(s,E,O){return J.H.useImperativeHandle(s,E,O)},Z.useInsertionEffect=function(s,E){return J.H.useInsertionEffect(s,E)},Z.useLayoutEffect=function(s,E){return J.H.useLayoutEffect(s,E)},Z.useMemo=function(s,E){return J.H.useMemo(s,E)},Z.useOptimistic=function(s,E){return J.H.useOptimistic(s,E)},Z.useReducer=function(s,E,O){return J.H.useReducer(s,E,O)},Z.useRef=function(s){return J.H.useRef(s)},Z.useState=function(s){return J.H.useState(s)},Z.useSyncExternalStore=function(s,E,O){return J.H.useSyncExternalStore(s,E,O)},Z.useTransition=function(){return J.H.useTransition()},Z.version="19.2.3",Z}var Md;function pf(){return Md||(Md=1,mf.exports=zy()),mf.exports}var xt=pf(),hf={exports:{}},An={},yf={exports:{}},vf={};var _d;function Ty(){return _d||(_d=1,(function(v){function p(T,D){var X=T.length;T.push(D);t:for(;0<X;){var Q=X-1>>>1,ot=T[Q];if(0<C(ot,D))T[Q]=D,T[X]=ot,X=Q;else break t}}function _(T){return T.length===0?null:T[0]}function r(T){if(T.length===0)return null;var D=T[0],X=T.pop();if(X!==D){T[0]=X;t:for(var Q=0,ot=T.length,s=ot>>>1;Q<s;){var E=2*(Q+1)-1,O=T[E],R=E+1,V=T[R];if(0>C(O,X))R<ot&&0>C(V,O)?(T[Q]=V,T[R]=X,Q=R):(T[Q]=O,T[E]=X,Q=E);else if(R<ot&&0>C(V,X))T[Q]=V,T[R]=X,Q=R;else break t}}return D}function C(T,D){var X=T.sortIndex-D.sortIndex;return X!==0?X:T.id-D.id}if(v.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var N=performance;v.unstable_now=function(){return N.now()}}else{var H=Date,U=H.now();v.unstable_now=function(){return H.now()-U}}var M=[],b=[],G=1,B=null,k=3,ct=!1,pt=!1,zt=!1,$t=!1,qt=typeof setTimeout=="function"?setTimeout:null,ce=typeof clearTimeout=="function"?clearTimeout:null,Rt=typeof setImmediate<"u"?setImmediate:null;function et(T){for(var D=_(b);D!==null;){if(D.callback===null)r(b);else if(D.startTime<=T)r(b),D.sortIndex=D.expirationTime,p(M,D);else break;D=_(b)}}function Jt(T){if(zt=!1,et(T),!pt)if(_(M)!==null)pt=!0,Ct||(Ct=!0,Mt());else{var D=_(b);D!==null&&Tt(Jt,D.startTime-T)}}var Ct=!1,J=-1,Yt=5,pe=-1;function ut(){return $t?!0:!(v.unstable_now()-pe<Yt)}function lt(){if($t=!1,Ct){var T=v.unstable_now();pe=T;var D=!0;try{t:{pt=!1,zt&&(zt=!1,ce(J),J=-1),ct=!0;var X=k;try{e:{for(et(T),B=_(M);B!==null&&!(B.expirationTime>T&&ut());){var Q=B.callback;if(typeof Q=="function"){B.callback=null,k=B.priorityLevel;var ot=Q(B.expirationTime<=T);if(T=v.unstable_now(),typeof ot=="function"){B.callback=ot,et(T),D=!0;break e}B===_(M)&&r(M),et(T)}else r(M);B=_(M)}if(B!==null)D=!0;else{var s=_(b);s!==null&&Tt(Jt,s.startTime-T),D=!1}}break t}finally{B=null,k=X,ct=!1}D=void 0}}finally{D?Mt():Ct=!1}}}var Mt;if(typeof Rt=="function")Mt=function(){Rt(lt)};else if(typeof MessageChannel<"u"){var Wt=new MessageChannel,Xt=Wt.port2;Wt.port1.onmessage=lt,Mt=function(){Xt.postMessage(null)}}else Mt=function(){qt(lt,0)};function Tt(T,D){J=qt(function(){T(v.unstable_now())},D)}v.unstable_IdlePriority=5,v.unstable_ImmediatePriority=1,v.unstable_LowPriority=4,v.unstable_NormalPriority=3,v.unstable_Profiling=null,v.unstable_UserBlockingPriority=2,v.unstable_cancelCallback=function(T){T.callback=null},v.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Yt=0<T?Math.floor(1e3/T):5},v.unstable_getCurrentPriorityLevel=function(){return k},v.unstable_next=function(T){switch(k){case 1:case 2:case 3:var D=3;break;default:D=k}var X=k;k=D;try{return T()}finally{k=X}},v.unstable_requestPaint=function(){$t=!0},v.unstable_runWithPriority=function(T,D){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var X=k;k=T;try{return D()}finally{k=X}},v.unstable_scheduleCallback=function(T,D,X){var Q=v.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?Q+X:Q):X=Q,T){case 1:var ot=-1;break;case 2:ot=250;break;case 5:ot=1073741823;break;case 4:ot=1e4;break;default:ot=5e3}return ot=X+ot,T={id:G++,callback:D,priorityLevel:T,startTime:X,expirationTime:ot,sortIndex:-1},X>Q?(T.sortIndex=X,p(b,T),_(M)===null&&T===_(b)&&(zt?(ce(J),J=-1):zt=!0,Tt(Jt,X-Q))):(T.sortIndex=ot,p(M,T),pt||ct||(pt=!0,Ct||(Ct=!0,Mt()))),T},v.unstable_shouldYield=ut,v.unstable_wrapCallback=function(T){var D=k;return function(){var X=k;k=D;try{return T.apply(this,arguments)}finally{k=X}}}})(vf)),vf}var Dd;function xy(){return Dd||(Dd=1,yf.exports=Ty()),yf.exports}var gf={exports:{}},kt={};var Od;function Ay(){if(Od)return kt;Od=1;var v=pf();function p(M){var b="https://react.dev/errors/"+M;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var G=2;G<arguments.length;G++)b+="&args[]="+encodeURIComponent(arguments[G])}return"Minified React error #"+M+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function _(){}var r={d:{f:_,r:function(){throw Error(p(522))},D:_,C:_,L:_,m:_,X:_,S:_,M:_},p:0,findDOMNode:null},C=Symbol.for("react.portal");function N(M,b,G){var B=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:C,key:B==null?null:""+B,children:M,containerInfo:b,implementation:G}}var H=v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function U(M,b){if(M==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,kt.createPortal=function(M,b){var G=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(p(299));return N(M,b,null,G)},kt.flushSync=function(M){var b=H.T,G=r.p;try{if(H.T=null,r.p=2,M)return M()}finally{H.T=b,r.p=G,r.d.f()}},kt.preconnect=function(M,b){typeof M=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,r.d.C(M,b))},kt.prefetchDNS=function(M){typeof M=="string"&&r.d.D(M)},kt.preinit=function(M,b){if(typeof M=="string"&&b&&typeof b.as=="string"){var G=b.as,B=U(G,b.crossOrigin),k=typeof b.integrity=="string"?b.integrity:void 0,ct=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;G==="style"?r.d.S(M,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:B,integrity:k,fetchPriority:ct}):G==="script"&&r.d.X(M,{crossOrigin:B,integrity:k,fetchPriority:ct,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},kt.preinitModule=function(M,b){if(typeof M=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var G=U(b.as,b.crossOrigin);r.d.M(M,{crossOrigin:G,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0})}}else b==null&&r.d.M(M)},kt.preload=function(M,b){if(typeof M=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var G=b.as,B=U(G,b.crossOrigin);r.d.L(M,G,{crossOrigin:B,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},kt.preloadModule=function(M,b){if(typeof M=="string")if(b){var G=U(b.as,b.crossOrigin);r.d.m(M,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:G,integrity:typeof b.integrity=="string"?b.integrity:void 0})}else r.d.m(M)},kt.requestFormReset=function(M){r.d.r(M)},kt.unstable_batchedUpdates=function(M,b){return M(b)},kt.useFormState=function(M,b,G){return H.H.useFormState(M,b,G)},kt.useFormStatus=function(){return H.H.useHostTransitionStatus()},kt.version="19.2.3",kt}var Nd;function Ey(){if(Nd)return gf.exports;Nd=1;function v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v)}catch(p){console.error(p)}}return v(),gf.exports=Ay(),gf.exports}var Ud;function Cy(){if(Ud)return An;Ud=1;var v=xy(),p=pf(),_=Ey();function r(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)e+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function C(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function N(t){var e=t,l=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(l=e.return),t=e.return;while(t)}return e.tag===3?l:null}function H(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function U(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function M(t){if(N(t)!==t)throw Error(r(188))}function b(t){var e=t.alternate;if(!e){if(e=N(t),e===null)throw Error(r(188));return e!==t?null:t}for(var l=t,a=e;;){var n=l.return;if(n===null)break;var u=n.alternate;if(u===null){if(a=n.return,a!==null){l=a;continue}break}if(n.child===u.child){for(u=n.child;u;){if(u===l)return M(n),t;if(u===a)return M(n),e;u=u.sibling}throw Error(r(188))}if(l.return!==a.return)l=n,a=u;else{for(var i=!1,c=n.child;c;){if(c===l){i=!0,l=n,a=u;break}if(c===a){i=!0,a=n,l=u;break}c=c.sibling}if(!i){for(c=u.child;c;){if(c===l){i=!0,l=u,a=n;break}if(c===a){i=!0,a=u,l=n;break}c=c.sibling}if(!i)throw Error(r(189))}}if(l.alternate!==a)throw Error(r(190))}if(l.tag!==3)throw Error(r(188));return l.stateNode.current===l?t:e}function G(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=G(t),e!==null)return e;t=t.sibling}return null}var B=Object.assign,k=Symbol.for("react.element"),ct=Symbol.for("react.transitional.element"),pt=Symbol.for("react.portal"),zt=Symbol.for("react.fragment"),$t=Symbol.for("react.strict_mode"),qt=Symbol.for("react.profiler"),ce=Symbol.for("react.consumer"),Rt=Symbol.for("react.context"),et=Symbol.for("react.forward_ref"),Jt=Symbol.for("react.suspense"),Ct=Symbol.for("react.suspense_list"),J=Symbol.for("react.memo"),Yt=Symbol.for("react.lazy"),pe=Symbol.for("react.activity"),ut=Symbol.for("react.memo_cache_sentinel"),lt=Symbol.iterator;function Mt(t){return t===null||typeof t!="object"?null:(t=lt&&t[lt]||t["@@iterator"],typeof t=="function"?t:null)}var Wt=Symbol.for("react.client.reference");function Xt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Wt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case zt:return"Fragment";case qt:return"Profiler";case $t:return"StrictMode";case Jt:return"Suspense";case Ct:return"SuspenseList";case pe:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case pt:return"Portal";case Rt:return t.displayName||"Context";case ce:return(t._context.displayName||"Context")+".Consumer";case et:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case J:return e=t.displayName||null,e!==null?e:Xt(t.type)||"Memo";case Yt:e=t._payload,t=t._init;try{return Xt(t(e))}catch{}}return null}var Tt=Array.isArray,T=p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=_.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X={pending:!1,data:null,method:null,action:null},Q=[],ot=-1;function s(t){return{current:t}}function E(t){0>ot||(t.current=Q[ot],Q[ot]=null,ot--)}function O(t,e){ot++,Q[ot]=t.current,t.current=e}var R=s(null),V=s(null),$=s(null),ft=s(null);function Ft(t,e){switch(O($,e),O(V,t),O(R,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Kr(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Kr(e),t=Jr(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}E(R),O(R,t)}function _t(){E(R),E(V),E($)}function Da(t){t.memoizedState!==null&&O(ft,t);var e=R.current,l=Jr(e,t.type);e!==l&&(O(V,t),O(R,l))}function Mn(t){V.current===t&&(E(R),E(V)),ft.current===t&&(E(ft),bn._currentValue=X)}var Ju,zf;function Cl(t){if(Ju===void 0)try{throw Error()}catch(l){var e=l.stack.trim().match(/\n( *(at )?)/);Ju=e&&e[1]||"",zf=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ju+t+zf}var ku=!1;function $u(t,e){if(!t||ku)return"";ku=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var A=function(){throw Error()};if(Object.defineProperty(A.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(A,[])}catch(g){var y=g}Reflect.construct(t,[],A)}else{try{A.call()}catch(g){y=g}t.call(A.prototype)}}else{try{throw Error()}catch(g){y=g}(A=t())&&typeof A.catch=="function"&&A.catch(function(){})}}catch(g){if(g&&y&&typeof g.stack=="string")return[g.stack,y.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=a.DetermineComponentFrameRoot(),i=u[0],c=u[1];if(i&&c){var f=i.split(`
`),h=c.split(`
`);for(n=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;n<h.length&&!h[n].includes("DetermineComponentFrameRoot");)n++;if(a===f.length||n===h.length)for(a=f.length-1,n=h.length-1;1<=a&&0<=n&&f[a]!==h[n];)n--;for(;1<=a&&0<=n;a--,n--)if(f[a]!==h[n]){if(a!==1||n!==1)do if(a--,n--,0>n||f[a]!==h[n]){var z=`
`+f[a].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=a&&0<=n);break}}}finally{ku=!1,Error.prepareStackTrace=l}return(l=t?t.displayName||t.name:"")?Cl(l):""}function kd(t,e){switch(t.tag){case 26:case 27:case 5:return Cl(t.type);case 16:return Cl("Lazy");case 13:return t.child!==e&&e!==null?Cl("Suspense Fallback"):Cl("Suspense");case 19:return Cl("SuspenseList");case 0:case 15:return $u(t.type,!1);case 11:return $u(t.type.render,!1);case 1:return $u(t.type,!0);case 31:return Cl("Activity");default:return""}}function Tf(t){try{var e="",l=null;do e+=kd(t,l),l=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Wu=Object.prototype.hasOwnProperty,Fu=v.unstable_scheduleCallback,Pu=v.unstable_cancelCallback,$d=v.unstable_shouldYield,Wd=v.unstable_requestPaint,fe=v.unstable_now,Fd=v.unstable_getCurrentPriorityLevel,xf=v.unstable_ImmediatePriority,Af=v.unstable_UserBlockingPriority,_n=v.unstable_NormalPriority,Pd=v.unstable_LowPriority,Ef=v.unstable_IdlePriority,Id=v.log,tm=v.unstable_setDisableYieldValue,Oa=null,oe=null;function tl(t){if(typeof Id=="function"&&tm(t),oe&&typeof oe.setStrictMode=="function")try{oe.setStrictMode(Oa,t)}catch{}}var se=Math.clz32?Math.clz32:am,em=Math.log,lm=Math.LN2;function am(t){return t>>>=0,t===0?32:31-(em(t)/lm|0)|0}var Dn=256,On=262144,Nn=4194304;function Ml(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Un(t,e,l){var a=t.pendingLanes;if(a===0)return 0;var n=0,u=t.suspendedLanes,i=t.pingedLanes;t=t.warmLanes;var c=a&134217727;return c!==0?(a=c&~u,a!==0?n=Ml(a):(i&=c,i!==0?n=Ml(i):l||(l=c&~t,l!==0&&(n=Ml(l))))):(c=a&~u,c!==0?n=Ml(c):i!==0?n=Ml(i):l||(l=a&~t,l!==0&&(n=Ml(l)))),n===0?0:e!==0&&e!==n&&(e&u)===0&&(u=n&-n,l=e&-e,u>=l||u===32&&(l&4194048)!==0)?e:n}function Na(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function nm(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cf(){var t=Nn;return Nn<<=1,(Nn&62914560)===0&&(Nn=4194304),t}function Iu(t){for(var e=[],l=0;31>l;l++)e.push(t);return e}function Ua(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function um(t,e,l,a,n,u){var i=t.pendingLanes;t.pendingLanes=l,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=l,t.entangledLanes&=l,t.errorRecoveryDisabledLanes&=l,t.shellSuspendCounter=0;var c=t.entanglements,f=t.expirationTimes,h=t.hiddenUpdates;for(l=i&~l;0<l;){var z=31-se(l),A=1<<z;c[z]=0,f[z]=-1;var y=h[z];if(y!==null)for(h[z]=null,z=0;z<y.length;z++){var g=y[z];g!==null&&(g.lane&=-536870913)}l&=~A}a!==0&&Mf(t,a,0),u!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=u&~(i&~e))}function Mf(t,e,l){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-se(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|l&261930}function _f(t,e){var l=t.entangledLanes|=e;for(t=t.entanglements;l;){var a=31-se(l),n=1<<a;n&e|t[a]&e&&(t[a]|=e),l&=~n}}function Df(t,e){var l=e&-e;return l=(l&42)!==0?1:ti(l),(l&(t.suspendedLanes|e))!==0?0:l}function ti(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ei(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Of(){var t=D.p;return t!==0?t:(t=window.event,t===void 0?32:vd(t.type))}function Nf(t,e){var l=D.p;try{return D.p=t,e()}finally{D.p=l}}var el=Math.random().toString(36).slice(2),Qt="__reactFiber$"+el,It="__reactProps$"+el,wl="__reactContainer$"+el,li="__reactEvents$"+el,im="__reactListeners$"+el,cm="__reactHandles$"+el,Uf="__reactResources$"+el,ja="__reactMarker$"+el;function ai(t){delete t[Qt],delete t[It],delete t[li],delete t[im],delete t[cm]}function Kl(t){var e=t[Qt];if(e)return e;for(var l=t.parentNode;l;){if(e=l[wl]||l[Qt]){if(l=e.alternate,e.child!==null||l!==null&&l.child!==null)for(t=td(t);t!==null;){if(l=t[Qt])return l;t=td(t)}return e}t=l,l=t.parentNode}return null}function Jl(t){if(t=t[Qt]||t[wl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Ba(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(r(33))}function kl(t){var e=t[Uf];return e||(e=t[Uf]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Gt(t){t[ja]=!0}var jf=new Set,Bf={};function _l(t,e){$l(t,e),$l(t+"Capture",e)}function $l(t,e){for(Bf[t]=e,t=0;t<e.length;t++)jf.add(e[t])}var fm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rf={},Hf={};function om(t){return Wu.call(Hf,t)?!0:Wu.call(Rf,t)?!1:fm.test(t)?Hf[t]=!0:(Rf[t]=!0,!1)}function jn(t,e,l){if(om(e))if(l===null)t.removeAttribute(e);else{switch(typeof l){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+l)}}function Bn(t,e,l){if(l===null)t.removeAttribute(e);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+l)}}function He(t,e,l,a){if(a===null)t.removeAttribute(l);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(l);return}t.setAttributeNS(e,l,""+a)}}function be(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function qf(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function sm(t,e,l){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,u=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return n.call(this)},set:function(i){l=""+i,u.call(this,i)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(i){l=""+i},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ni(t){if(!t._valueTracker){var e=qf(t)?"checked":"value";t._valueTracker=sm(t,e,""+t[e])}}function Yf(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var l=e.getValue(),a="";return t&&(a=qf(t)?t.checked?"true":"false":t.value),t=a,t!==l?(e.setValue(t),!0):!1}function Rn(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var rm=/[\n"\\]/g;function Se(t){return t.replace(rm,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ui(t,e,l,a,n,u,i,c){t.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?t.type=i:t.removeAttribute("type"),e!=null?i==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+be(e)):t.value!==""+be(e)&&(t.value=""+be(e)):i!=="submit"&&i!=="reset"||t.removeAttribute("value"),e!=null?ii(t,i,be(e)):l!=null?ii(t,i,be(l)):a!=null&&t.removeAttribute("value"),n==null&&u!=null&&(t.defaultChecked=!!u),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+be(c):t.removeAttribute("name")}function Gf(t,e,l,a,n,u,i,c){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||l!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){ni(t);return}l=l!=null?""+be(l):"",e=e!=null?""+be(e):l,c||e===t.value||(t.value=e),t.defaultValue=e}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=c?t.checked:!!a,t.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.name=i),ni(t)}function ii(t,e,l){e==="number"&&Rn(t.ownerDocument)===t||t.defaultValue===""+l||(t.defaultValue=""+l)}function Wl(t,e,l,a){if(t=t.options,e){e={};for(var n=0;n<l.length;n++)e["$"+l[n]]=!0;for(l=0;l<t.length;l++)n=e.hasOwnProperty("$"+t[l].value),t[l].selected!==n&&(t[l].selected=n),n&&a&&(t[l].defaultSelected=!0)}else{for(l=""+be(l),e=null,n=0;n<t.length;n++){if(t[n].value===l){t[n].selected=!0,a&&(t[n].defaultSelected=!0);return}e!==null||t[n].disabled||(e=t[n])}e!==null&&(e.selected=!0)}}function Lf(t,e,l){if(e!=null&&(e=""+be(e),e!==t.value&&(t.value=e),l==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=l!=null?""+be(l):""}function Xf(t,e,l,a){if(e==null){if(a!=null){if(l!=null)throw Error(r(92));if(Tt(a)){if(1<a.length)throw Error(r(93));a=a[0]}l=a}l==null&&(l=""),e=l}l=be(e),t.defaultValue=l,a=t.textContent,a===l&&a!==""&&a!==null&&(t.value=a),ni(t)}function Fl(t,e){if(e){var l=t.firstChild;if(l&&l===t.lastChild&&l.nodeType===3){l.nodeValue=e;return}}t.textContent=e}var dm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qf(t,e,l){var a=e.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,l):typeof l!="number"||l===0||dm.has(e)?e==="float"?t.cssFloat=l:t[e]=(""+l).trim():t[e]=l+"px"}function Zf(t,e,l){if(e!=null&&typeof e!="object")throw Error(r(62));if(t=t.style,l!=null){for(var a in l)!l.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="");for(var n in e)a=e[n],e.hasOwnProperty(n)&&l[n]!==a&&Qf(t,n,a)}else for(var u in e)e.hasOwnProperty(u)&&Qf(t,u,e[u])}function ci(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hm=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hn(t){return hm.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qe(){}var fi=null;function oi(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pl=null,Il=null;function Vf(t){var e=Jl(t);if(e&&(t=e.stateNode)){var l=t[It]||null;t:switch(t=e.stateNode,e.type){case"input":if(ui(t,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),e=l.name,l.type==="radio"&&e!=null){for(l=t;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Se(""+e)+'"][type="radio"]'),e=0;e<l.length;e++){var a=l[e];if(a!==t&&a.form===t.form){var n=a[It]||null;if(!n)throw Error(r(90));ui(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(e=0;e<l.length;e++)a=l[e],a.form===t.form&&Yf(a)}break t;case"textarea":Lf(t,l.value,l.defaultValue);break t;case"select":e=l.value,e!=null&&Wl(t,!!l.multiple,e,!1)}}}var si=!1;function wf(t,e,l){if(si)return t(e,l);si=!0;try{var a=t(e);return a}finally{if(si=!1,(Pl!==null||Il!==null)&&(xu(),Pl&&(e=Pl,t=Il,Il=Pl=null,Vf(e),t)))for(e=0;e<t.length;e++)Vf(t[e])}}function Ra(t,e){var l=t.stateNode;if(l===null)return null;var a=l[It]||null;if(a===null)return null;l=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(l&&typeof l!="function")throw Error(r(231,e,typeof l));return l}var Ye=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ri=!1;if(Ye)try{var Ha={};Object.defineProperty(Ha,"passive",{get:function(){ri=!0}}),window.addEventListener("test",Ha,Ha),window.removeEventListener("test",Ha,Ha)}catch{ri=!1}var ll=null,di=null,qn=null;function Kf(){if(qn)return qn;var t,e=di,l=e.length,a,n="value"in ll?ll.value:ll.textContent,u=n.length;for(t=0;t<l&&e[t]===n[t];t++);var i=l-t;for(a=1;a<=i&&e[l-a]===n[u-a];a++);return qn=n.slice(t,1<a?1-a:void 0)}function Yn(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Gn(){return!0}function Jf(){return!1}function te(t){function e(l,a,n,u,i){this._reactName=l,this._targetInst=n,this.type=a,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(l=t[c],this[c]=l?l(u):u[c]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Gn:Jf,this.isPropagationStopped=Jf,this}return B(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Gn)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Gn)},persist:function(){},isPersistent:Gn}),e}var Dl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ln=te(Dl),qa=B({},Dl,{view:0,detail:0}),ym=te(qa),mi,hi,Ya,Xn=B({},qa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vi,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ya&&(Ya&&t.type==="mousemove"?(mi=t.screenX-Ya.screenX,hi=t.screenY-Ya.screenY):hi=mi=0,Ya=t),mi)},movementY:function(t){return"movementY"in t?t.movementY:hi}}),kf=te(Xn),vm=B({},Xn,{dataTransfer:0}),gm=te(vm),pm=B({},qa,{relatedTarget:0}),yi=te(pm),bm=B({},Dl,{animationName:0,elapsedTime:0,pseudoElement:0}),Sm=te(bm),zm=B({},Dl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Tm=te(zm),xm=B({},Dl,{data:0}),$f=te(xm),Am={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Em={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Mm(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Cm[t])?!!e[t]:!1}function vi(){return Mm}var _m=B({},qa,{key:function(t){if(t.key){var e=Am[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Yn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Em[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vi,charCode:function(t){return t.type==="keypress"?Yn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Dm=te(_m),Om=B({},Xn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wf=te(Om),Nm=B({},qa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vi}),Um=te(Nm),jm=B({},Dl,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bm=te(jm),Rm=B({},Xn,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Hm=te(Rm),qm=B({},Dl,{newState:0,oldState:0}),Ym=te(qm),Gm=[9,13,27,32],gi=Ye&&"CompositionEvent"in window,Ga=null;Ye&&"documentMode"in document&&(Ga=document.documentMode);var Lm=Ye&&"TextEvent"in window&&!Ga,Ff=Ye&&(!gi||Ga&&8<Ga&&11>=Ga),Pf=" ",If=!1;function to(t,e){switch(t){case"keyup":return Gm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function eo(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ta=!1;function Xm(t,e){switch(t){case"compositionend":return eo(e);case"keypress":return e.which!==32?null:(If=!0,Pf);case"textInput":return t=e.data,t===Pf&&If?null:t;default:return null}}function Qm(t,e){if(ta)return t==="compositionend"||!gi&&to(t,e)?(t=Kf(),qn=di=ll=null,ta=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ff&&e.locale!=="ko"?null:e.data;default:return null}}var Zm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lo(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Zm[t.type]:e==="textarea"}function ao(t,e,l,a){Pl?Il?Il.push(a):Il=[a]:Pl=a,e=Ou(e,"onChange"),0<e.length&&(l=new Ln("onChange","change",null,l,a),t.push({event:l,listeners:e}))}var La=null,Xa=null;function Vm(t){Lr(t,0)}function Qn(t){var e=Ba(t);if(Yf(e))return t}function no(t,e){if(t==="change")return e}var uo=!1;if(Ye){var pi;if(Ye){var bi="oninput"in document;if(!bi){var io=document.createElement("div");io.setAttribute("oninput","return;"),bi=typeof io.oninput=="function"}pi=bi}else pi=!1;uo=pi&&(!document.documentMode||9<document.documentMode)}function co(){La&&(La.detachEvent("onpropertychange",fo),Xa=La=null)}function fo(t){if(t.propertyName==="value"&&Qn(Xa)){var e=[];ao(e,Xa,t,oi(t)),wf(Vm,e)}}function wm(t,e,l){t==="focusin"?(co(),La=e,Xa=l,La.attachEvent("onpropertychange",fo)):t==="focusout"&&co()}function Km(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Qn(Xa)}function Jm(t,e){if(t==="click")return Qn(e)}function km(t,e){if(t==="input"||t==="change")return Qn(e)}function $m(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var re=typeof Object.is=="function"?Object.is:$m;function Qa(t,e){if(re(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var l=Object.keys(t),a=Object.keys(e);if(l.length!==a.length)return!1;for(a=0;a<l.length;a++){var n=l[a];if(!Wu.call(e,n)||!re(t[n],e[n]))return!1}return!0}function oo(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function so(t,e){var l=oo(t);t=0;for(var a;l;){if(l.nodeType===3){if(a=t+l.textContent.length,t<=e&&a>=e)return{node:l,offset:e-t};t=a}t:{for(;l;){if(l.nextSibling){l=l.nextSibling;break t}l=l.parentNode}l=void 0}l=oo(l)}}function ro(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?ro(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function mo(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Rn(t.document);e instanceof t.HTMLIFrameElement;){try{var l=typeof e.contentWindow.location.href=="string"}catch{l=!1}if(l)t=e.contentWindow;else break;e=Rn(t.document)}return e}function Si(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Wm=Ye&&"documentMode"in document&&11>=document.documentMode,ea=null,zi=null,Za=null,Ti=!1;function ho(t,e,l){var a=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Ti||ea==null||ea!==Rn(a)||(a=ea,"selectionStart"in a&&Si(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Za&&Qa(Za,a)||(Za=a,a=Ou(zi,"onSelect"),0<a.length&&(e=new Ln("onSelect","select",null,e,l),t.push({event:e,listeners:a}),e.target=ea)))}function Ol(t,e){var l={};return l[t.toLowerCase()]=e.toLowerCase(),l["Webkit"+t]="webkit"+e,l["Moz"+t]="moz"+e,l}var la={animationend:Ol("Animation","AnimationEnd"),animationiteration:Ol("Animation","AnimationIteration"),animationstart:Ol("Animation","AnimationStart"),transitionrun:Ol("Transition","TransitionRun"),transitionstart:Ol("Transition","TransitionStart"),transitioncancel:Ol("Transition","TransitionCancel"),transitionend:Ol("Transition","TransitionEnd")},xi={},yo={};Ye&&(yo=document.createElement("div").style,"AnimationEvent"in window||(delete la.animationend.animation,delete la.animationiteration.animation,delete la.animationstart.animation),"TransitionEvent"in window||delete la.transitionend.transition);function Nl(t){if(xi[t])return xi[t];if(!la[t])return t;var e=la[t],l;for(l in e)if(e.hasOwnProperty(l)&&l in yo)return xi[t]=e[l];return t}var vo=Nl("animationend"),go=Nl("animationiteration"),po=Nl("animationstart"),Fm=Nl("transitionrun"),Pm=Nl("transitionstart"),Im=Nl("transitioncancel"),bo=Nl("transitionend"),So=new Map,Ai="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ai.push("scrollEnd");function De(t,e){So.set(t,e),_l(e,[t])}var Zn=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ze=[],aa=0,Ei=0;function Vn(){for(var t=aa,e=Ei=aa=0;e<t;){var l=ze[e];ze[e++]=null;var a=ze[e];ze[e++]=null;var n=ze[e];ze[e++]=null;var u=ze[e];if(ze[e++]=null,a!==null&&n!==null){var i=a.pending;i===null?n.next=n:(n.next=i.next,i.next=n),a.pending=n}u!==0&&zo(l,n,u)}}function wn(t,e,l,a){ze[aa++]=t,ze[aa++]=e,ze[aa++]=l,ze[aa++]=a,Ei|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Ci(t,e,l,a){return wn(t,e,l,a),Kn(t)}function Ul(t,e){return wn(t,null,null,e),Kn(t)}function zo(t,e,l){t.lanes|=l;var a=t.alternate;a!==null&&(a.lanes|=l);for(var n=!1,u=t.return;u!==null;)u.childLanes|=l,a=u.alternate,a!==null&&(a.childLanes|=l),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(n=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,n&&e!==null&&(n=31-se(l),t=u.hiddenUpdates,a=t[n],a===null?t[n]=[e]:a.push(e),e.lane=l|536870912),u):null}function Kn(t){if(50<dn)throw dn=0,Rc=null,Error(r(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var na={};function th(t,e,l,a){this.tag=t,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function de(t,e,l,a){return new th(t,e,l,a)}function Mi(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ge(t,e){var l=t.alternate;return l===null?(l=de(t.tag,e,t.key,t.mode),l.elementType=t.elementType,l.type=t.type,l.stateNode=t.stateNode,l.alternate=t,t.alternate=l):(l.pendingProps=e,l.type=t.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=t.flags&65011712,l.childLanes=t.childLanes,l.lanes=t.lanes,l.child=t.child,l.memoizedProps=t.memoizedProps,l.memoizedState=t.memoizedState,l.updateQueue=t.updateQueue,e=t.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},l.sibling=t.sibling,l.index=t.index,l.ref=t.ref,l.refCleanup=t.refCleanup,l}function To(t,e){t.flags&=65011714;var l=t.alternate;return l===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=l.childLanes,t.lanes=l.lanes,t.child=l.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=l.memoizedProps,t.memoizedState=l.memoizedState,t.updateQueue=l.updateQueue,t.type=l.type,e=l.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Jn(t,e,l,a,n,u){var i=0;if(a=t,typeof t=="function")Mi(t)&&(i=1);else if(typeof t=="string")i=uy(t,l,R.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case pe:return t=de(31,l,e,n),t.elementType=pe,t.lanes=u,t;case zt:return jl(l.children,n,u,e);case $t:i=8,n|=24;break;case qt:return t=de(12,l,e,n|2),t.elementType=qt,t.lanes=u,t;case Jt:return t=de(13,l,e,n),t.elementType=Jt,t.lanes=u,t;case Ct:return t=de(19,l,e,n),t.elementType=Ct,t.lanes=u,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Rt:i=10;break t;case ce:i=9;break t;case et:i=11;break t;case J:i=14;break t;case Yt:i=16,a=null;break t}i=29,l=Error(r(130,t===null?"null":typeof t,"")),a=null}return e=de(i,l,e,n),e.elementType=t,e.type=a,e.lanes=u,e}function jl(t,e,l,a){return t=de(7,t,a,e),t.lanes=l,t}function _i(t,e,l){return t=de(6,t,null,e),t.lanes=l,t}function xo(t){var e=de(18,null,null,0);return e.stateNode=t,e}function Di(t,e,l){return e=de(4,t.children!==null?t.children:[],t.key,e),e.lanes=l,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Ao=new WeakMap;function Te(t,e){if(typeof t=="object"&&t!==null){var l=Ao.get(t);return l!==void 0?l:(e={value:t,source:e,stack:Tf(e)},Ao.set(t,e),e)}return{value:t,source:e,stack:Tf(e)}}var ua=[],ia=0,kn=null,Va=0,xe=[],Ae=0,al=null,Ue=1,je="";function Le(t,e){ua[ia++]=Va,ua[ia++]=kn,kn=t,Va=e}function Eo(t,e,l){xe[Ae++]=Ue,xe[Ae++]=je,xe[Ae++]=al,al=t;var a=Ue;t=je;var n=32-se(a)-1;a&=~(1<<n),l+=1;var u=32-se(e)+n;if(30<u){var i=n-n%5;u=(a&(1<<i)-1).toString(32),a>>=i,n-=i,Ue=1<<32-se(e)+n|l<<n|a,je=u+t}else Ue=1<<u|l<<n|a,je=t}function Oi(t){t.return!==null&&(Le(t,1),Eo(t,1,0))}function Ni(t){for(;t===kn;)kn=ua[--ia],ua[ia]=null,Va=ua[--ia],ua[ia]=null;for(;t===al;)al=xe[--Ae],xe[Ae]=null,je=xe[--Ae],xe[Ae]=null,Ue=xe[--Ae],xe[Ae]=null}function Co(t,e){xe[Ae++]=Ue,xe[Ae++]=je,xe[Ae++]=al,Ue=e.id,je=e.overflow,al=t}var Zt=null,vt=null,tt=!1,nl=null,Ee=!1,Ui=Error(r(519));function ul(t){var e=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wa(Te(e,t)),Ui}function Mo(t){var e=t.stateNode,l=t.type,a=t.memoizedProps;switch(e[Qt]=t,e[It]=a,l){case"dialog":F("cancel",e),F("close",e);break;case"iframe":case"object":case"embed":F("load",e);break;case"video":case"audio":for(l=0;l<hn.length;l++)F(hn[l],e);break;case"source":F("error",e);break;case"img":case"image":case"link":F("error",e),F("load",e);break;case"details":F("toggle",e);break;case"input":F("invalid",e),Gf(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":F("invalid",e);break;case"textarea":F("invalid",e),Xf(e,a.value,a.defaultValue,a.children)}l=a.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||e.textContent===""+l||a.suppressHydrationWarning===!0||Vr(e.textContent,l)?(a.popover!=null&&(F("beforetoggle",e),F("toggle",e)),a.onScroll!=null&&F("scroll",e),a.onScrollEnd!=null&&F("scrollend",e),a.onClick!=null&&(e.onclick=qe),e=!0):e=!1,e||ul(t,!0)}function _o(t){for(Zt=t.return;Zt;)switch(Zt.tag){case 5:case 31:case 13:Ee=!1;return;case 27:case 3:Ee=!0;return;default:Zt=Zt.return}}function ca(t){if(t!==Zt)return!1;if(!tt)return _o(t),tt=!0,!1;var e=t.tag,l;if((l=e!==3&&e!==27)&&((l=e===5)&&(l=t.type,l=!(l!=="form"&&l!=="button")||Wc(t.type,t.memoizedProps)),l=!l),l&&vt&&ul(t),_o(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));vt=Ir(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));vt=Ir(t)}else e===27?(e=vt,bl(t.type)?(t=ef,ef=null,vt=t):vt=e):vt=Zt?Me(t.stateNode.nextSibling):null;return!0}function Bl(){vt=Zt=null,tt=!1}function ji(){var t=nl;return t!==null&&(ne===null?ne=t:ne.push.apply(ne,t),nl=null),t}function wa(t){nl===null?nl=[t]:nl.push(t)}var Bi=s(null),Rl=null,Xe=null;function il(t,e,l){O(Bi,e._currentValue),e._currentValue=l}function Qe(t){t._currentValue=Bi.current,E(Bi)}function Ri(t,e,l){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===l)break;t=t.return}}function Hi(t,e,l,a){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var u=n.dependencies;if(u!==null){var i=n.child;u=u.firstContext;t:for(;u!==null;){var c=u;u=n;for(var f=0;f<e.length;f++)if(c.context===e[f]){u.lanes|=l,c=u.alternate,c!==null&&(c.lanes|=l),Ri(u.return,l,t),a||(i=null);break t}u=c.next}}else if(n.tag===18){if(i=n.return,i===null)throw Error(r(341));i.lanes|=l,u=i.alternate,u!==null&&(u.lanes|=l),Ri(i,l,t),i=null}else i=n.child;if(i!==null)i.return=n;else for(i=n;i!==null;){if(i===t){i=null;break}if(n=i.sibling,n!==null){n.return=i.return,i=n;break}i=i.return}n=i}}function fa(t,e,l,a){t=null;for(var n=e,u=!1;n!==null;){if(!u){if((n.flags&524288)!==0)u=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var i=n.alternate;if(i===null)throw Error(r(387));if(i=i.memoizedProps,i!==null){var c=n.type;re(n.pendingProps.value,i.value)||(t!==null?t.push(c):t=[c])}}else if(n===ft.current){if(i=n.alternate,i===null)throw Error(r(387));i.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(bn):t=[bn])}n=n.return}t!==null&&Hi(e,t,l,a),e.flags|=262144}function $n(t){for(t=t.firstContext;t!==null;){if(!re(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Hl(t){Rl=t,Xe=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Vt(t){return Do(Rl,t)}function Wn(t,e){return Rl===null&&Hl(t),Do(t,e)}function Do(t,e){var l=e._currentValue;if(e={context:e,memoizedValue:l,next:null},Xe===null){if(t===null)throw Error(r(308));Xe=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Xe=Xe.next=e;return l}var eh=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(l,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(l){return l()})}},lh=v.unstable_scheduleCallback,ah=v.unstable_NormalPriority,Nt={$$typeof:Rt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qi(){return{controller:new eh,data:new Map,refCount:0}}function Ka(t){t.refCount--,t.refCount===0&&lh(ah,function(){t.controller.abort()})}var Ja=null,Yi=0,oa=0,sa=null;function nh(t,e){if(Ja===null){var l=Ja=[];Yi=0,oa=Xc(),sa={status:"pending",value:void 0,then:function(a){l.push(a)}}}return Yi++,e.then(Oo,Oo),e}function Oo(){if(--Yi===0&&Ja!==null){sa!==null&&(sa.status="fulfilled");var t=Ja;Ja=null,oa=0,sa=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function uh(t,e){var l=[],a={status:"pending",value:null,reason:null,then:function(n){l.push(n)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var n=0;n<l.length;n++)(0,l[n])(e)},function(n){for(a.status="rejected",a.reason=n,n=0;n<l.length;n++)(0,l[n])(void 0)}),a}var No=T.S;T.S=function(t,e){hr=fe(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&nh(t,e),No!==null&&No(t,e)};var ql=s(null);function Gi(){var t=ql.current;return t!==null?t:yt.pooledCache}function Fn(t,e){e===null?O(ql,ql.current):O(ql,e.pool)}function Uo(){var t=Gi();return t===null?null:{parent:Nt._currentValue,pool:t}}var ra=Error(r(460)),Li=Error(r(474)),Pn=Error(r(542)),In={then:function(){}};function jo(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Bo(t,e,l){switch(l=t[l],l===void 0?t.push(e):l!==e&&(e.then(qe,qe),e=l),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Ho(t),t;default:if(typeof e.status=="string")e.then(qe,qe);else{if(t=yt,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var n=e;n.status="fulfilled",n.value=a}},function(a){if(e.status==="pending"){var n=e;n.status="rejected",n.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Ho(t),t}throw Gl=e,ra}}function Yl(t){try{var e=t._init;return e(t._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Gl=l,ra):l}}var Gl=null;function Ro(){if(Gl===null)throw Error(r(459));var t=Gl;return Gl=null,t}function Ho(t){if(t===ra||t===Pn)throw Error(r(483))}var da=null,ka=0;function tu(t){var e=ka;return ka+=1,da===null&&(da=[]),Bo(da,t,e)}function $a(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function eu(t,e){throw e.$$typeof===k?Error(r(525)):(t=Object.prototype.toString.call(e),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function qo(t){function e(d,o){if(t){var m=d.deletions;m===null?(d.deletions=[o],d.flags|=16):m.push(o)}}function l(d,o){if(!t)return null;for(;o!==null;)e(d,o),o=o.sibling;return null}function a(d){for(var o=new Map;d!==null;)d.key!==null?o.set(d.key,d):o.set(d.index,d),d=d.sibling;return o}function n(d,o){return d=Ge(d,o),d.index=0,d.sibling=null,d}function u(d,o,m){return d.index=m,t?(m=d.alternate,m!==null?(m=m.index,m<o?(d.flags|=67108866,o):m):(d.flags|=67108866,o)):(d.flags|=1048576,o)}function i(d){return t&&d.alternate===null&&(d.flags|=67108866),d}function c(d,o,m,x){return o===null||o.tag!==6?(o=_i(m,d.mode,x),o.return=d,o):(o=n(o,m),o.return=d,o)}function f(d,o,m,x){var Y=m.type;return Y===zt?z(d,o,m.props.children,x,m.key):o!==null&&(o.elementType===Y||typeof Y=="object"&&Y!==null&&Y.$$typeof===Yt&&Yl(Y)===o.type)?(o=n(o,m.props),$a(o,m),o.return=d,o):(o=Jn(m.type,m.key,m.props,null,d.mode,x),$a(o,m),o.return=d,o)}function h(d,o,m,x){return o===null||o.tag!==4||o.stateNode.containerInfo!==m.containerInfo||o.stateNode.implementation!==m.implementation?(o=Di(m,d.mode,x),o.return=d,o):(o=n(o,m.children||[]),o.return=d,o)}function z(d,o,m,x,Y){return o===null||o.tag!==7?(o=jl(m,d.mode,x,Y),o.return=d,o):(o=n(o,m),o.return=d,o)}function A(d,o,m){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=_i(""+o,d.mode,m),o.return=d,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case ct:return m=Jn(o.type,o.key,o.props,null,d.mode,m),$a(m,o),m.return=d,m;case pt:return o=Di(o,d.mode,m),o.return=d,o;case Yt:return o=Yl(o),A(d,o,m)}if(Tt(o)||Mt(o))return o=jl(o,d.mode,m,null),o.return=d,o;if(typeof o.then=="function")return A(d,tu(o),m);if(o.$$typeof===Rt)return A(d,Wn(d,o),m);eu(d,o)}return null}function y(d,o,m,x){var Y=o!==null?o.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return Y!==null?null:c(d,o,""+m,x);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ct:return m.key===Y?f(d,o,m,x):null;case pt:return m.key===Y?h(d,o,m,x):null;case Yt:return m=Yl(m),y(d,o,m,x)}if(Tt(m)||Mt(m))return Y!==null?null:z(d,o,m,x,null);if(typeof m.then=="function")return y(d,o,tu(m),x);if(m.$$typeof===Rt)return y(d,o,Wn(d,m),x);eu(d,m)}return null}function g(d,o,m,x,Y){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return d=d.get(m)||null,c(o,d,""+x,Y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ct:return d=d.get(x.key===null?m:x.key)||null,f(o,d,x,Y);case pt:return d=d.get(x.key===null?m:x.key)||null,h(o,d,x,Y);case Yt:return x=Yl(x),g(d,o,m,x,Y)}if(Tt(x)||Mt(x))return d=d.get(m)||null,z(o,d,x,Y,null);if(typeof x.then=="function")return g(d,o,m,tu(x),Y);if(x.$$typeof===Rt)return g(d,o,m,Wn(o,x),Y);eu(o,x)}return null}function j(d,o,m,x){for(var Y=null,at=null,q=o,K=o=0,I=null;q!==null&&K<m.length;K++){q.index>K?(I=q,q=null):I=q.sibling;var nt=y(d,q,m[K],x);if(nt===null){q===null&&(q=I);break}t&&q&&nt.alternate===null&&e(d,q),o=u(nt,o,K),at===null?Y=nt:at.sibling=nt,at=nt,q=I}if(K===m.length)return l(d,q),tt&&Le(d,K),Y;if(q===null){for(;K<m.length;K++)q=A(d,m[K],x),q!==null&&(o=u(q,o,K),at===null?Y=q:at.sibling=q,at=q);return tt&&Le(d,K),Y}for(q=a(q);K<m.length;K++)I=g(q,d,K,m[K],x),I!==null&&(t&&I.alternate!==null&&q.delete(I.key===null?K:I.key),o=u(I,o,K),at===null?Y=I:at.sibling=I,at=I);return t&&q.forEach(function(Al){return e(d,Al)}),tt&&Le(d,K),Y}function L(d,o,m,x){if(m==null)throw Error(r(151));for(var Y=null,at=null,q=o,K=o=0,I=null,nt=m.next();q!==null&&!nt.done;K++,nt=m.next()){q.index>K?(I=q,q=null):I=q.sibling;var Al=y(d,q,nt.value,x);if(Al===null){q===null&&(q=I);break}t&&q&&Al.alternate===null&&e(d,q),o=u(Al,o,K),at===null?Y=Al:at.sibling=Al,at=Al,q=I}if(nt.done)return l(d,q),tt&&Le(d,K),Y;if(q===null){for(;!nt.done;K++,nt=m.next())nt=A(d,nt.value,x),nt!==null&&(o=u(nt,o,K),at===null?Y=nt:at.sibling=nt,at=nt);return tt&&Le(d,K),Y}for(q=a(q);!nt.done;K++,nt=m.next())nt=g(q,d,K,nt.value,x),nt!==null&&(t&&nt.alternate!==null&&q.delete(nt.key===null?K:nt.key),o=u(nt,o,K),at===null?Y=nt:at.sibling=nt,at=nt);return t&&q.forEach(function(vy){return e(d,vy)}),tt&&Le(d,K),Y}function ht(d,o,m,x){if(typeof m=="object"&&m!==null&&m.type===zt&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case ct:t:{for(var Y=m.key;o!==null;){if(o.key===Y){if(Y=m.type,Y===zt){if(o.tag===7){l(d,o.sibling),x=n(o,m.props.children),x.return=d,d=x;break t}}else if(o.elementType===Y||typeof Y=="object"&&Y!==null&&Y.$$typeof===Yt&&Yl(Y)===o.type){l(d,o.sibling),x=n(o,m.props),$a(x,m),x.return=d,d=x;break t}l(d,o);break}else e(d,o);o=o.sibling}m.type===zt?(x=jl(m.props.children,d.mode,x,m.key),x.return=d,d=x):(x=Jn(m.type,m.key,m.props,null,d.mode,x),$a(x,m),x.return=d,d=x)}return i(d);case pt:t:{for(Y=m.key;o!==null;){if(o.key===Y)if(o.tag===4&&o.stateNode.containerInfo===m.containerInfo&&o.stateNode.implementation===m.implementation){l(d,o.sibling),x=n(o,m.children||[]),x.return=d,d=x;break t}else{l(d,o);break}else e(d,o);o=o.sibling}x=Di(m,d.mode,x),x.return=d,d=x}return i(d);case Yt:return m=Yl(m),ht(d,o,m,x)}if(Tt(m))return j(d,o,m,x);if(Mt(m)){if(Y=Mt(m),typeof Y!="function")throw Error(r(150));return m=Y.call(m),L(d,o,m,x)}if(typeof m.then=="function")return ht(d,o,tu(m),x);if(m.$$typeof===Rt)return ht(d,o,Wn(d,m),x);eu(d,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,o!==null&&o.tag===6?(l(d,o.sibling),x=n(o,m),x.return=d,d=x):(l(d,o),x=_i(m,d.mode,x),x.return=d,d=x),i(d)):l(d,o)}return function(d,o,m,x){try{ka=0;var Y=ht(d,o,m,x);return da=null,Y}catch(q){if(q===ra||q===Pn)throw q;var at=de(29,q,null,d.mode);return at.lanes=x,at.return=d,at}}}var Ll=qo(!0),Yo=qo(!1),cl=!1;function Xi(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Qi(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function fl(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ol(t,e,l){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(it&2)!==0){var n=a.pending;return n===null?e.next=e:(e.next=n.next,n.next=e),a.pending=e,e=Kn(t),zo(t,null,l),e}return wn(t,a,e,l),Kn(t)}function Wa(t,e,l){if(e=e.updateQueue,e!==null&&(e=e.shared,(l&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,l|=a,e.lanes=l,_f(t,l)}}function Zi(t,e){var l=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,l===a)){var n=null,u=null;if(l=l.firstBaseUpdate,l!==null){do{var i={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};u===null?n=u=i:u=u.next=i,l=l.next}while(l!==null);u===null?n=u=e:u=u.next=e}else n=u=e;l={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:u,shared:a.shared,callbacks:a.callbacks},t.updateQueue=l;return}t=l.lastBaseUpdate,t===null?l.firstBaseUpdate=e:t.next=e,l.lastBaseUpdate=e}var Vi=!1;function Fa(){if(Vi){var t=sa;if(t!==null)throw t}}function Pa(t,e,l,a){Vi=!1;var n=t.updateQueue;cl=!1;var u=n.firstBaseUpdate,i=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var f=c,h=f.next;f.next=null,i===null?u=h:i.next=h,i=f;var z=t.alternate;z!==null&&(z=z.updateQueue,c=z.lastBaseUpdate,c!==i&&(c===null?z.firstBaseUpdate=h:c.next=h,z.lastBaseUpdate=f))}if(u!==null){var A=n.baseState;i=0,z=h=f=null,c=u;do{var y=c.lane&-536870913,g=y!==c.lane;if(g?(P&y)===y:(a&y)===y){y!==0&&y===oa&&(Vi=!0),z!==null&&(z=z.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var j=t,L=c;y=e;var ht=l;switch(L.tag){case 1:if(j=L.payload,typeof j=="function"){A=j.call(ht,A,y);break t}A=j;break t;case 3:j.flags=j.flags&-65537|128;case 0:if(j=L.payload,y=typeof j=="function"?j.call(ht,A,y):j,y==null)break t;A=B({},A,y);break t;case 2:cl=!0}}y=c.callback,y!==null&&(t.flags|=64,g&&(t.flags|=8192),g=n.callbacks,g===null?n.callbacks=[y]:g.push(y))}else g={lane:y,tag:c.tag,payload:c.payload,callback:c.callback,next:null},z===null?(h=z=g,f=A):z=z.next=g,i|=y;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;g=c,c=g.next,g.next=null,n.lastBaseUpdate=g,n.shared.pending=null}}while(!0);z===null&&(f=A),n.baseState=f,n.firstBaseUpdate=h,n.lastBaseUpdate=z,u===null&&(n.shared.lanes=0),hl|=i,t.lanes=i,t.memoizedState=A}}function Go(t,e){if(typeof t!="function")throw Error(r(191,t));t.call(e)}function Lo(t,e){var l=t.callbacks;if(l!==null)for(t.callbacks=null,t=0;t<l.length;t++)Go(l[t],e)}var ma=s(null),lu=s(0);function Xo(t,e){t=Fe,O(lu,t),O(ma,e),Fe=t|e.baseLanes}function wi(){O(lu,Fe),O(ma,ma.current)}function Ki(){Fe=lu.current,E(ma),E(lu)}var me=s(null),Ce=null;function sl(t){var e=t.alternate;O(Dt,Dt.current&1),O(me,t),Ce===null&&(e===null||ma.current!==null||e.memoizedState!==null)&&(Ce=t)}function Ji(t){O(Dt,Dt.current),O(me,t),Ce===null&&(Ce=t)}function Qo(t){t.tag===22?(O(Dt,Dt.current),O(me,t),Ce===null&&(Ce=t)):rl()}function rl(){O(Dt,Dt.current),O(me,me.current)}function he(t){E(me),Ce===t&&(Ce=null),E(Dt)}var Dt=s(0);function au(t){for(var e=t;e!==null;){if(e.tag===13){var l=e.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Ic(l)||tf(l)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ze=0,w=null,dt=null,Ut=null,nu=!1,ha=!1,Xl=!1,uu=0,Ia=0,ya=null,ih=0;function At(){throw Error(r(321))}function ki(t,e){if(e===null)return!1;for(var l=0;l<e.length&&l<t.length;l++)if(!re(t[l],e[l]))return!1;return!0}function $i(t,e,l,a,n,u){return Ze=u,w=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,T.H=t===null||t.memoizedState===null?Es:sc,Xl=!1,u=l(a,n),Xl=!1,ha&&(u=Vo(e,l,a,n)),Zo(t),u}function Zo(t){T.H=ln;var e=dt!==null&&dt.next!==null;if(Ze=0,Ut=dt=w=null,nu=!1,Ia=0,ya=null,e)throw Error(r(300));t===null||jt||(t=t.dependencies,t!==null&&$n(t)&&(jt=!0))}function Vo(t,e,l,a){w=t;var n=0;do{if(ha&&(ya=null),Ia=0,ha=!1,25<=n)throw Error(r(301));if(n+=1,Ut=dt=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}T.H=Cs,u=e(l,a)}while(ha);return u}function ch(){var t=T.H,e=t.useState()[0];return e=typeof e.then=="function"?tn(e):e,t=t.useState()[0],(dt!==null?dt.memoizedState:null)!==t&&(w.flags|=1024),e}function Wi(){var t=uu!==0;return uu=0,t}function Fi(t,e,l){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~l}function Pi(t){if(nu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}nu=!1}Ze=0,Ut=dt=w=null,ha=!1,Ia=uu=0,ya=null}function Pt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ut===null?w.memoizedState=Ut=t:Ut=Ut.next=t,Ut}function Ot(){if(dt===null){var t=w.alternate;t=t!==null?t.memoizedState:null}else t=dt.next;var e=Ut===null?w.memoizedState:Ut.next;if(e!==null)Ut=e,dt=t;else{if(t===null)throw w.alternate===null?Error(r(467)):Error(r(310));dt=t,t={memoizedState:dt.memoizedState,baseState:dt.baseState,baseQueue:dt.baseQueue,queue:dt.queue,next:null},Ut===null?w.memoizedState=Ut=t:Ut=Ut.next=t}return Ut}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tn(t){var e=Ia;return Ia+=1,ya===null&&(ya=[]),t=Bo(ya,t,e),e=w,(Ut===null?e.memoizedState:Ut.next)===null&&(e=e.alternate,T.H=e===null||e.memoizedState===null?Es:sc),t}function cu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return tn(t);if(t.$$typeof===Rt)return Vt(t)}throw Error(r(438,String(t)))}function Ii(t){var e=null,l=w.updateQueue;if(l!==null&&(e=l.memoCache),e==null){var a=w.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(n){return n.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),l===null&&(l=iu(),w.updateQueue=l),l.memoCache=e,l=e.data[e.index],l===void 0)for(l=e.data[e.index]=Array(t),a=0;a<t;a++)l[a]=ut;return e.index++,l}function Ve(t,e){return typeof e=="function"?e(t):e}function fu(t){var e=Ot();return tc(e,dt,t)}function tc(t,e,l){var a=t.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=l;var n=t.baseQueue,u=a.pending;if(u!==null){if(n!==null){var i=n.next;n.next=u.next,u.next=i}e.baseQueue=n=u,a.pending=null}if(u=t.baseState,n===null)t.memoizedState=u;else{e=n.next;var c=i=null,f=null,h=e,z=!1;do{var A=h.lane&-536870913;if(A!==h.lane?(P&A)===A:(Ze&A)===A){var y=h.revertLane;if(y===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),A===oa&&(z=!0);else if((Ze&y)===y){h=h.next,y===oa&&(z=!0);continue}else A={lane:0,revertLane:h.revertLane,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},f===null?(c=f=A,i=u):f=f.next=A,w.lanes|=y,hl|=y;A=h.action,Xl&&l(u,A),u=h.hasEagerState?h.eagerState:l(u,A)}else y={lane:A,revertLane:h.revertLane,gesture:h.gesture,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},f===null?(c=f=y,i=u):f=f.next=y,w.lanes|=A,hl|=A;h=h.next}while(h!==null&&h!==e);if(f===null?i=u:f.next=c,!re(u,t.memoizedState)&&(jt=!0,z&&(l=sa,l!==null)))throw l;t.memoizedState=u,t.baseState=i,t.baseQueue=f,a.lastRenderedState=u}return n===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function ec(t){var e=Ot(),l=e.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=t;var a=l.dispatch,n=l.pending,u=e.memoizedState;if(n!==null){l.pending=null;var i=n=n.next;do u=t(u,i.action),i=i.next;while(i!==n);re(u,e.memoizedState)||(jt=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),l.lastRenderedState=u}return[u,a]}function wo(t,e,l){var a=w,n=Ot(),u=tt;if(u){if(l===void 0)throw Error(r(407));l=l()}else l=e();var i=!re((dt||n).memoizedState,l);if(i&&(n.memoizedState=l,jt=!0),n=n.queue,nc(ko.bind(null,a,n,t),[t]),n.getSnapshot!==e||i||Ut!==null&&Ut.memoizedState.tag&1){if(a.flags|=2048,va(9,{destroy:void 0},Jo.bind(null,a,n,l,e),null),yt===null)throw Error(r(349));u||(Ze&127)!==0||Ko(a,e,l)}return l}function Ko(t,e,l){t.flags|=16384,t={getSnapshot:e,value:l},e=w.updateQueue,e===null?(e=iu(),w.updateQueue=e,e.stores=[t]):(l=e.stores,l===null?e.stores=[t]:l.push(t))}function Jo(t,e,l,a){e.value=l,e.getSnapshot=a,$o(e)&&Wo(t)}function ko(t,e,l){return l(function(){$o(e)&&Wo(t)})}function $o(t){var e=t.getSnapshot;t=t.value;try{var l=e();return!re(t,l)}catch{return!0}}function Wo(t){var e=Ul(t,2);e!==null&&ue(e,t,2)}function lc(t){var e=Pt();if(typeof t=="function"){var l=t;if(t=l(),Xl){tl(!0);try{l()}finally{tl(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ve,lastRenderedState:t},e}function Fo(t,e,l,a){return t.baseState=l,tc(t,dt,typeof a=="function"?a:Ve)}function fh(t,e,l,a,n){if(ru(t))throw Error(r(485));if(t=e.action,t!==null){var u={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};T.T!==null?l(!0):u.isTransition=!1,a(u),l=e.pending,l===null?(u.next=e.pending=u,Po(e,u)):(u.next=l.next,e.pending=l.next=u)}}function Po(t,e){var l=e.action,a=e.payload,n=t.state;if(e.isTransition){var u=T.T,i={};T.T=i;try{var c=l(n,a),f=T.S;f!==null&&f(i,c),Io(t,e,c)}catch(h){ac(t,e,h)}finally{u!==null&&i.types!==null&&(u.types=i.types),T.T=u}}else try{u=l(n,a),Io(t,e,u)}catch(h){ac(t,e,h)}}function Io(t,e,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(a){ts(t,e,a)},function(a){return ac(t,e,a)}):ts(t,e,l)}function ts(t,e,l){e.status="fulfilled",e.value=l,es(e),t.state=l,e=t.pending,e!==null&&(l=e.next,l===e?t.pending=null:(l=l.next,e.next=l,Po(t,l)))}function ac(t,e,l){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=l,es(e),e=e.next;while(e!==a)}t.action=null}function es(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function ls(t,e){return e}function as(t,e){if(tt){var l=yt.formState;if(l!==null){t:{var a=w;if(tt){if(vt){e:{for(var n=vt,u=Ee;n.nodeType!==8;){if(!u){n=null;break e}if(n=Me(n.nextSibling),n===null){n=null;break e}}u=n.data,n=u==="F!"||u==="F"?n:null}if(n){vt=Me(n.nextSibling),a=n.data==="F!";break t}}ul(a)}a=!1}a&&(e=l[0])}}return l=Pt(),l.memoizedState=l.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ls,lastRenderedState:e},l.queue=a,l=Ts.bind(null,w,a),a.dispatch=l,a=lc(!1),u=oc.bind(null,w,!1,a.queue),a=Pt(),n={state:e,dispatch:null,action:t,pending:null},a.queue=n,l=fh.bind(null,w,n,u,l),n.dispatch=l,a.memoizedState=t,[e,l,!1]}function ns(t){var e=Ot();return us(e,dt,t)}function us(t,e,l){if(e=tc(t,e,ls)[0],t=fu(Ve)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=tn(e)}catch(i){throw i===ra?Pn:i}else a=e;e=Ot();var n=e.queue,u=n.dispatch;return l!==e.memoizedState&&(w.flags|=2048,va(9,{destroy:void 0},oh.bind(null,n,l),null)),[a,u,t]}function oh(t,e){t.action=e}function is(t){var e=Ot(),l=dt;if(l!==null)return us(e,l,t);Ot(),e=e.memoizedState,l=Ot();var a=l.queue.dispatch;return l.memoizedState=t,[e,a,!1]}function va(t,e,l,a){return t={tag:t,create:l,deps:a,inst:e,next:null},e=w.updateQueue,e===null&&(e=iu(),w.updateQueue=e),l=e.lastEffect,l===null?e.lastEffect=t.next=t:(a=l.next,l.next=t,t.next=a,e.lastEffect=t),t}function cs(){return Ot().memoizedState}function ou(t,e,l,a){var n=Pt();w.flags|=t,n.memoizedState=va(1|e,{destroy:void 0},l,a===void 0?null:a)}function su(t,e,l,a){var n=Ot();a=a===void 0?null:a;var u=n.memoizedState.inst;dt!==null&&a!==null&&ki(a,dt.memoizedState.deps)?n.memoizedState=va(e,u,l,a):(w.flags|=t,n.memoizedState=va(1|e,u,l,a))}function fs(t,e){ou(8390656,8,t,e)}function nc(t,e){su(2048,8,t,e)}function sh(t){w.flags|=4;var e=w.updateQueue;if(e===null)e=iu(),w.updateQueue=e,e.events=[t];else{var l=e.events;l===null?e.events=[t]:l.push(t)}}function os(t){var e=Ot().memoizedState;return sh({ref:e,nextImpl:t}),function(){if((it&2)!==0)throw Error(r(440));return e.impl.apply(void 0,arguments)}}function ss(t,e){return su(4,2,t,e)}function rs(t,e){return su(4,4,t,e)}function ds(t,e){if(typeof e=="function"){t=t();var l=e(t);return function(){typeof l=="function"?l():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function ms(t,e,l){l=l!=null?l.concat([t]):null,su(4,4,ds.bind(null,e,t),l)}function uc(){}function hs(t,e){var l=Ot();e=e===void 0?null:e;var a=l.memoizedState;return e!==null&&ki(e,a[1])?a[0]:(l.memoizedState=[t,e],t)}function ys(t,e){var l=Ot();e=e===void 0?null:e;var a=l.memoizedState;if(e!==null&&ki(e,a[1]))return a[0];if(a=t(),Xl){tl(!0);try{t()}finally{tl(!1)}}return l.memoizedState=[a,e],a}function ic(t,e,l){return l===void 0||(Ze&1073741824)!==0&&(P&261930)===0?t.memoizedState=e:(t.memoizedState=l,t=vr(),w.lanes|=t,hl|=t,l)}function vs(t,e,l,a){return re(l,e)?l:ma.current!==null?(t=ic(t,l,a),re(t,e)||(jt=!0),t):(Ze&42)===0||(Ze&1073741824)!==0&&(P&261930)===0?(jt=!0,t.memoizedState=l):(t=vr(),w.lanes|=t,hl|=t,e)}function gs(t,e,l,a,n){var u=D.p;D.p=u!==0&&8>u?u:8;var i=T.T,c={};T.T=c,oc(t,!1,e,l);try{var f=n(),h=T.S;if(h!==null&&h(c,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var z=uh(f,a);en(t,e,z,ge(t))}else en(t,e,a,ge(t))}catch(A){en(t,e,{then:function(){},status:"rejected",reason:A},ge())}finally{D.p=u,i!==null&&c.types!==null&&(i.types=c.types),T.T=i}}function rh(){}function cc(t,e,l,a){if(t.tag!==5)throw Error(r(476));var n=ps(t).queue;gs(t,n,e,X,l===null?rh:function(){return bs(t),l(a)})}function ps(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:X,baseState:X,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ve,lastRenderedState:X},next:null};var l={};return e.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ve,lastRenderedState:l},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function bs(t){var e=ps(t);e.next===null&&(e=t.alternate.memoizedState),en(t,e.next.queue,{},ge())}function fc(){return Vt(bn)}function Ss(){return Ot().memoizedState}function zs(){return Ot().memoizedState}function dh(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var l=ge();t=fl(l);var a=ol(e,t,l);a!==null&&(ue(a,e,l),Wa(a,e,l)),e={cache:qi()},t.payload=e;return}e=e.return}}function mh(t,e,l){var a=ge();l={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},ru(t)?xs(e,l):(l=Ci(t,e,l,a),l!==null&&(ue(l,t,a),As(l,e,a)))}function Ts(t,e,l){var a=ge();en(t,e,l,a)}function en(t,e,l,a){var n={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(ru(t))xs(e,n);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var i=e.lastRenderedState,c=u(i,l);if(n.hasEagerState=!0,n.eagerState=c,re(c,i))return wn(t,e,n,0),yt===null&&Vn(),!1}catch{}if(l=Ci(t,e,n,a),l!==null)return ue(l,t,a),As(l,e,a),!0}return!1}function oc(t,e,l,a){if(a={lane:2,revertLane:Xc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ru(t)){if(e)throw Error(r(479))}else e=Ci(t,l,a,2),e!==null&&ue(e,t,2)}function ru(t){var e=t.alternate;return t===w||e!==null&&e===w}function xs(t,e){ha=nu=!0;var l=t.pending;l===null?e.next=e:(e.next=l.next,l.next=e),t.pending=e}function As(t,e,l){if((l&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,l|=a,e.lanes=l,_f(t,l)}}var ln={readContext:Vt,use:cu,useCallback:At,useContext:At,useEffect:At,useImperativeHandle:At,useLayoutEffect:At,useInsertionEffect:At,useMemo:At,useReducer:At,useRef:At,useState:At,useDebugValue:At,useDeferredValue:At,useTransition:At,useSyncExternalStore:At,useId:At,useHostTransitionStatus:At,useFormState:At,useActionState:At,useOptimistic:At,useMemoCache:At,useCacheRefresh:At};ln.useEffectEvent=At;var Es={readContext:Vt,use:cu,useCallback:function(t,e){return Pt().memoizedState=[t,e===void 0?null:e],t},useContext:Vt,useEffect:fs,useImperativeHandle:function(t,e,l){l=l!=null?l.concat([t]):null,ou(4194308,4,ds.bind(null,e,t),l)},useLayoutEffect:function(t,e){return ou(4194308,4,t,e)},useInsertionEffect:function(t,e){ou(4,2,t,e)},useMemo:function(t,e){var l=Pt();e=e===void 0?null:e;var a=t();if(Xl){tl(!0);try{t()}finally{tl(!1)}}return l.memoizedState=[a,e],a},useReducer:function(t,e,l){var a=Pt();if(l!==void 0){var n=l(e);if(Xl){tl(!0);try{l(e)}finally{tl(!1)}}}else n=e;return a.memoizedState=a.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=mh.bind(null,w,t),[a.memoizedState,t]},useRef:function(t){var e=Pt();return t={current:t},e.memoizedState=t},useState:function(t){t=lc(t);var e=t.queue,l=Ts.bind(null,w,e);return e.dispatch=l,[t.memoizedState,l]},useDebugValue:uc,useDeferredValue:function(t,e){var l=Pt();return ic(l,t,e)},useTransition:function(){var t=lc(!1);return t=gs.bind(null,w,t.queue,!0,!1),Pt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,l){var a=w,n=Pt();if(tt){if(l===void 0)throw Error(r(407));l=l()}else{if(l=e(),yt===null)throw Error(r(349));(P&127)!==0||Ko(a,e,l)}n.memoizedState=l;var u={value:l,getSnapshot:e};return n.queue=u,fs(ko.bind(null,a,u,t),[t]),a.flags|=2048,va(9,{destroy:void 0},Jo.bind(null,a,u,l,e),null),l},useId:function(){var t=Pt(),e=yt.identifierPrefix;if(tt){var l=je,a=Ue;l=(a&~(1<<32-se(a)-1)).toString(32)+l,e="_"+e+"R_"+l,l=uu++,0<l&&(e+="H"+l.toString(32)),e+="_"}else l=ih++,e="_"+e+"r_"+l.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:fc,useFormState:as,useActionState:as,useOptimistic:function(t){var e=Pt();e.memoizedState=e.baseState=t;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=l,e=oc.bind(null,w,!0,l),l.dispatch=e,[t,e]},useMemoCache:Ii,useCacheRefresh:function(){return Pt().memoizedState=dh.bind(null,w)},useEffectEvent:function(t){var e=Pt(),l={impl:t};return e.memoizedState=l,function(){if((it&2)!==0)throw Error(r(440));return l.impl.apply(void 0,arguments)}}},sc={readContext:Vt,use:cu,useCallback:hs,useContext:Vt,useEffect:nc,useImperativeHandle:ms,useInsertionEffect:ss,useLayoutEffect:rs,useMemo:ys,useReducer:fu,useRef:cs,useState:function(){return fu(Ve)},useDebugValue:uc,useDeferredValue:function(t,e){var l=Ot();return vs(l,dt.memoizedState,t,e)},useTransition:function(){var t=fu(Ve)[0],e=Ot().memoizedState;return[typeof t=="boolean"?t:tn(t),e]},useSyncExternalStore:wo,useId:Ss,useHostTransitionStatus:fc,useFormState:ns,useActionState:ns,useOptimistic:function(t,e){var l=Ot();return Fo(l,dt,t,e)},useMemoCache:Ii,useCacheRefresh:zs};sc.useEffectEvent=os;var Cs={readContext:Vt,use:cu,useCallback:hs,useContext:Vt,useEffect:nc,useImperativeHandle:ms,useInsertionEffect:ss,useLayoutEffect:rs,useMemo:ys,useReducer:ec,useRef:cs,useState:function(){return ec(Ve)},useDebugValue:uc,useDeferredValue:function(t,e){var l=Ot();return dt===null?ic(l,t,e):vs(l,dt.memoizedState,t,e)},useTransition:function(){var t=ec(Ve)[0],e=Ot().memoizedState;return[typeof t=="boolean"?t:tn(t),e]},useSyncExternalStore:wo,useId:Ss,useHostTransitionStatus:fc,useFormState:is,useActionState:is,useOptimistic:function(t,e){var l=Ot();return dt!==null?Fo(l,dt,t,e):(l.baseState=t,[t,l.queue.dispatch])},useMemoCache:Ii,useCacheRefresh:zs};Cs.useEffectEvent=os;function rc(t,e,l,a){e=t.memoizedState,l=l(a,e),l=l==null?e:B({},e,l),t.memoizedState=l,t.lanes===0&&(t.updateQueue.baseState=l)}var dc={enqueueSetState:function(t,e,l){t=t._reactInternals;var a=ge(),n=fl(a);n.payload=e,l!=null&&(n.callback=l),e=ol(t,n,a),e!==null&&(ue(e,t,a),Wa(e,t,a))},enqueueReplaceState:function(t,e,l){t=t._reactInternals;var a=ge(),n=fl(a);n.tag=1,n.payload=e,l!=null&&(n.callback=l),e=ol(t,n,a),e!==null&&(ue(e,t,a),Wa(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var l=ge(),a=fl(l);a.tag=2,e!=null&&(a.callback=e),e=ol(t,a,l),e!==null&&(ue(e,t,l),Wa(e,t,l))}};function Ms(t,e,l,a,n,u,i){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,i):e.prototype&&e.prototype.isPureReactComponent?!Qa(l,a)||!Qa(n,u):!0}function _s(t,e,l,a){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(l,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(l,a),e.state!==t&&dc.enqueueReplaceState(e,e.state,null)}function Ql(t,e){var l=e;if("ref"in e){l={};for(var a in e)a!=="ref"&&(l[a]=e[a])}if(t=t.defaultProps){l===e&&(l=B({},l));for(var n in t)l[n]===void 0&&(l[n]=t[n])}return l}function Ds(t){Zn(t)}function Os(t){console.error(t)}function Ns(t){Zn(t)}function du(t,e){try{var l=t.onUncaughtError;l(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Us(t,e,l){try{var a=t.onCaughtError;a(l.value,{componentStack:l.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function mc(t,e,l){return l=fl(l),l.tag=3,l.payload={element:null},l.callback=function(){du(t,e)},l}function js(t){return t=fl(t),t.tag=3,t}function Bs(t,e,l,a){var n=l.type.getDerivedStateFromError;if(typeof n=="function"){var u=a.value;t.payload=function(){return n(u)},t.callback=function(){Us(e,l,a)}}var i=l.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){Us(e,l,a),typeof n!="function"&&(yl===null?yl=new Set([this]):yl.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function hh(t,e,l,a,n){if(l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=l.alternate,e!==null&&fa(e,l,n,!0),l=me.current,l!==null){switch(l.tag){case 31:case 13:return Ce===null?Au():l.alternate===null&&Et===0&&(Et=3),l.flags&=-257,l.flags|=65536,l.lanes=n,a===In?l.flags|=16384:(e=l.updateQueue,e===null?l.updateQueue=new Set([a]):e.add(a),Yc(t,a,n)),!1;case 22:return l.flags|=65536,a===In?l.flags|=16384:(e=l.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},l.updateQueue=e):(l=e.retryQueue,l===null?e.retryQueue=new Set([a]):l.add(a)),Yc(t,a,n)),!1}throw Error(r(435,l.tag))}return Yc(t,a,n),Au(),!1}if(tt)return e=me.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=n,a!==Ui&&(t=Error(r(422),{cause:a}),wa(Te(t,l)))):(a!==Ui&&(e=Error(r(423),{cause:a}),wa(Te(e,l))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,a=Te(a,l),n=mc(t.stateNode,a,n),Zi(t,n),Et!==4&&(Et=2)),!1;var u=Error(r(520),{cause:a});if(u=Te(u,l),rn===null?rn=[u]:rn.push(u),Et!==4&&(Et=2),e===null)return!0;a=Te(a,l),l=e;do{switch(l.tag){case 3:return l.flags|=65536,t=n&-n,l.lanes|=t,t=mc(l.stateNode,a,t),Zi(l,t),!1;case 1:if(e=l.type,u=l.stateNode,(l.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(yl===null||!yl.has(u))))return l.flags|=65536,n&=-n,l.lanes|=n,n=js(n),Bs(n,t,l,a),Zi(l,n),!1}l=l.return}while(l!==null);return!1}var hc=Error(r(461)),jt=!1;function wt(t,e,l,a){e.child=t===null?Yo(e,null,l,a):Ll(e,t.child,l,a)}function Rs(t,e,l,a,n){l=l.render;var u=e.ref;if("ref"in a){var i={};for(var c in a)c!=="ref"&&(i[c]=a[c])}else i=a;return Hl(e),a=$i(t,e,l,i,u,n),c=Wi(),t!==null&&!jt?(Fi(t,e,n),we(t,e,n)):(tt&&c&&Oi(e),e.flags|=1,wt(t,e,a,n),e.child)}function Hs(t,e,l,a,n){if(t===null){var u=l.type;return typeof u=="function"&&!Mi(u)&&u.defaultProps===void 0&&l.compare===null?(e.tag=15,e.type=u,qs(t,e,u,a,n)):(t=Jn(l.type,null,a,e,e.mode,n),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!Tc(t,n)){var i=u.memoizedProps;if(l=l.compare,l=l!==null?l:Qa,l(i,a)&&t.ref===e.ref)return we(t,e,n)}return e.flags|=1,t=Ge(u,a),t.ref=e.ref,t.return=e,e.child=t}function qs(t,e,l,a,n){if(t!==null){var u=t.memoizedProps;if(Qa(u,a)&&t.ref===e.ref)if(jt=!1,e.pendingProps=a=u,Tc(t,n))(t.flags&131072)!==0&&(jt=!0);else return e.lanes=t.lanes,we(t,e,n)}return yc(t,e,l,a,n)}function Ys(t,e,l,a){var n=a.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|l:l,t!==null){for(a=e.child=t.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~u}else a=0,e.child=null;return Gs(t,e,u,l,a)}if((l&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Fn(e,u!==null?u.cachePool:null),u!==null?Xo(e,u):wi(),Qo(e);else return a=e.lanes=536870912,Gs(t,e,u!==null?u.baseLanes|l:l,l,a)}else u!==null?(Fn(e,u.cachePool),Xo(e,u),rl(),e.memoizedState=null):(t!==null&&Fn(e,null),wi(),rl());return wt(t,e,n,l),e.child}function an(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Gs(t,e,l,a,n){var u=Gi();return u=u===null?null:{parent:Nt._currentValue,pool:u},e.memoizedState={baseLanes:l,cachePool:u},t!==null&&Fn(e,null),wi(),Qo(e),t!==null&&fa(t,e,a,!0),e.childLanes=n,null}function mu(t,e){return e=yu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Ls(t,e,l){return Ll(e,t.child,null,l),t=mu(e,e.pendingProps),t.flags|=2,he(e),e.memoizedState=null,t}function yh(t,e,l){var a=e.pendingProps,n=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(tt){if(a.mode==="hidden")return t=mu(e,a),e.lanes=536870912,an(null,t);if(Ji(e),(t=vt)?(t=Pr(t,Ee),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:al!==null?{id:Ue,overflow:je}:null,retryLane:536870912,hydrationErrors:null},l=xo(t),l.return=e,e.child=l,Zt=e,vt=null)):t=null,t===null)throw ul(e);return e.lanes=536870912,null}return mu(e,a)}var u=t.memoizedState;if(u!==null){var i=u.dehydrated;if(Ji(e),n)if(e.flags&256)e.flags&=-257,e=Ls(t,e,l);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(r(558));else if(jt||fa(t,e,l,!1),n=(l&t.childLanes)!==0,jt||n){if(a=yt,a!==null&&(i=Df(a,l),i!==0&&i!==u.retryLane))throw u.retryLane=i,Ul(t,i),ue(a,t,i),hc;Au(),e=Ls(t,e,l)}else t=u.treeContext,vt=Me(i.nextSibling),Zt=e,tt=!0,nl=null,Ee=!1,t!==null&&Co(e,t),e=mu(e,a),e.flags|=4096;return e}return t=Ge(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function hu(t,e){var l=e.ref;if(l===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(r(284));(t===null||t.ref!==l)&&(e.flags|=4194816)}}function yc(t,e,l,a,n){return Hl(e),l=$i(t,e,l,a,void 0,n),a=Wi(),t!==null&&!jt?(Fi(t,e,n),we(t,e,n)):(tt&&a&&Oi(e),e.flags|=1,wt(t,e,l,n),e.child)}function Xs(t,e,l,a,n,u){return Hl(e),e.updateQueue=null,l=Vo(e,a,l,n),Zo(t),a=Wi(),t!==null&&!jt?(Fi(t,e,u),we(t,e,u)):(tt&&a&&Oi(e),e.flags|=1,wt(t,e,l,u),e.child)}function Qs(t,e,l,a,n){if(Hl(e),e.stateNode===null){var u=na,i=l.contextType;typeof i=="object"&&i!==null&&(u=Vt(i)),u=new l(a,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=dc,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=a,u.state=e.memoizedState,u.refs={},Xi(e),i=l.contextType,u.context=typeof i=="object"&&i!==null?Vt(i):na,u.state=e.memoizedState,i=l.getDerivedStateFromProps,typeof i=="function"&&(rc(e,l,i,a),u.state=e.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(i=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),i!==u.state&&dc.enqueueReplaceState(u,u.state,null),Pa(e,a,u,n),Fa(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(t===null){u=e.stateNode;var c=e.memoizedProps,f=Ql(l,c);u.props=f;var h=u.context,z=l.contextType;i=na,typeof z=="object"&&z!==null&&(i=Vt(z));var A=l.getDerivedStateFromProps;z=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,z||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c||h!==i)&&_s(e,u,a,i),cl=!1;var y=e.memoizedState;u.state=y,Pa(e,a,u,n),Fa(),h=e.memoizedState,c||y!==h||cl?(typeof A=="function"&&(rc(e,l,A,a),h=e.memoizedState),(f=cl||Ms(e,l,f,a,y,h,i))?(z||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=h),u.props=a,u.state=h,u.context=i,a=f):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{u=e.stateNode,Qi(t,e),i=e.memoizedProps,z=Ql(l,i),u.props=z,A=e.pendingProps,y=u.context,h=l.contextType,f=na,typeof h=="object"&&h!==null&&(f=Vt(h)),c=l.getDerivedStateFromProps,(h=typeof c=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(i!==A||y!==f)&&_s(e,u,a,f),cl=!1,y=e.memoizedState,u.state=y,Pa(e,a,u,n),Fa();var g=e.memoizedState;i!==A||y!==g||cl||t!==null&&t.dependencies!==null&&$n(t.dependencies)?(typeof c=="function"&&(rc(e,l,c,a),g=e.memoizedState),(z=cl||Ms(e,l,z,a,y,g,f)||t!==null&&t.dependencies!==null&&$n(t.dependencies))?(h||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(a,g,f),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(a,g,f)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||i===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=g),u.props=a,u.state=g,u.context=f,a=z):(typeof u.componentDidUpdate!="function"||i===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),a=!1)}return u=a,hu(t,e),a=(e.flags&128)!==0,u||a?(u=e.stateNode,l=a&&typeof l.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&a?(e.child=Ll(e,t.child,null,n),e.child=Ll(e,null,l,n)):wt(t,e,l,n),e.memoizedState=u.state,t=e.child):t=we(t,e,n),t}function Zs(t,e,l,a){return Bl(),e.flags|=256,wt(t,e,l,a),e.child}var vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function gc(t){return{baseLanes:t,cachePool:Uo()}}function pc(t,e,l){return t=t!==null?t.childLanes&~l:0,e&&(t|=ve),t}function Vs(t,e,l){var a=e.pendingProps,n=!1,u=(e.flags&128)!==0,i;if((i=u)||(i=t!==null&&t.memoizedState===null?!1:(Dt.current&2)!==0),i&&(n=!0,e.flags&=-129),i=(e.flags&32)!==0,e.flags&=-33,t===null){if(tt){if(n?sl(e):rl(),(t=vt)?(t=Pr(t,Ee),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:al!==null?{id:Ue,overflow:je}:null,retryLane:536870912,hydrationErrors:null},l=xo(t),l.return=e,e.child=l,Zt=e,vt=null)):t=null,t===null)throw ul(e);return tf(t)?e.lanes=32:e.lanes=536870912,null}var c=a.children;return a=a.fallback,n?(rl(),n=e.mode,c=yu({mode:"hidden",children:c},n),a=jl(a,n,l,null),c.return=e,a.return=e,c.sibling=a,e.child=c,a=e.child,a.memoizedState=gc(l),a.childLanes=pc(t,i,l),e.memoizedState=vc,an(null,a)):(sl(e),bc(e,c))}var f=t.memoizedState;if(f!==null&&(c=f.dehydrated,c!==null)){if(u)e.flags&256?(sl(e),e.flags&=-257,e=Sc(t,e,l)):e.memoizedState!==null?(rl(),e.child=t.child,e.flags|=128,e=null):(rl(),c=a.fallback,n=e.mode,a=yu({mode:"visible",children:a.children},n),c=jl(c,n,l,null),c.flags|=2,a.return=e,c.return=e,a.sibling=c,e.child=a,Ll(e,t.child,null,l),a=e.child,a.memoizedState=gc(l),a.childLanes=pc(t,i,l),e.memoizedState=vc,e=an(null,a));else if(sl(e),tf(c)){if(i=c.nextSibling&&c.nextSibling.dataset,i)var h=i.dgst;i=h,a=Error(r(419)),a.stack="",a.digest=i,wa({value:a,source:null,stack:null}),e=Sc(t,e,l)}else if(jt||fa(t,e,l,!1),i=(l&t.childLanes)!==0,jt||i){if(i=yt,i!==null&&(a=Df(i,l),a!==0&&a!==f.retryLane))throw f.retryLane=a,Ul(t,a),ue(i,t,a),hc;Ic(c)||Au(),e=Sc(t,e,l)}else Ic(c)?(e.flags|=192,e.child=t.child,e=null):(t=f.treeContext,vt=Me(c.nextSibling),Zt=e,tt=!0,nl=null,Ee=!1,t!==null&&Co(e,t),e=bc(e,a.children),e.flags|=4096);return e}return n?(rl(),c=a.fallback,n=e.mode,f=t.child,h=f.sibling,a=Ge(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&65011712,h!==null?c=Ge(h,c):(c=jl(c,n,l,null),c.flags|=2),c.return=e,a.return=e,a.sibling=c,e.child=a,an(null,a),a=e.child,c=t.child.memoizedState,c===null?c=gc(l):(n=c.cachePool,n!==null?(f=Nt._currentValue,n=n.parent!==f?{parent:f,pool:f}:n):n=Uo(),c={baseLanes:c.baseLanes|l,cachePool:n}),a.memoizedState=c,a.childLanes=pc(t,i,l),e.memoizedState=vc,an(t.child,a)):(sl(e),l=t.child,t=l.sibling,l=Ge(l,{mode:"visible",children:a.children}),l.return=e,l.sibling=null,t!==null&&(i=e.deletions,i===null?(e.deletions=[t],e.flags|=16):i.push(t)),e.child=l,e.memoizedState=null,l)}function bc(t,e){return e=yu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function yu(t,e){return t=de(22,t,null,e),t.lanes=0,t}function Sc(t,e,l){return Ll(e,t.child,null,l),t=bc(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function ws(t,e,l){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),Ri(t.return,e,l)}function zc(t,e,l,a,n,u){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:l,tailMode:n,treeForkCount:u}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=l,i.tailMode=n,i.treeForkCount=u)}function Ks(t,e,l){var a=e.pendingProps,n=a.revealOrder,u=a.tail;a=a.children;var i=Dt.current,c=(i&2)!==0;if(c?(i=i&1|2,e.flags|=128):i&=1,O(Dt,i),wt(t,e,a,l),a=tt?Va:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ws(t,l,e);else if(t.tag===19)ws(t,l,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"forwards":for(l=e.child,n=null;l!==null;)t=l.alternate,t!==null&&au(t)===null&&(n=l),l=l.sibling;l=n,l===null?(n=e.child,e.child=null):(n=l.sibling,l.sibling=null),zc(e,!1,n,l,u,a);break;case"backwards":case"unstable_legacy-backwards":for(l=null,n=e.child,e.child=null;n!==null;){if(t=n.alternate,t!==null&&au(t)===null){e.child=n;break}t=n.sibling,n.sibling=l,l=n,n=t}zc(e,!0,l,null,u,a);break;case"together":zc(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function we(t,e,l){if(t!==null&&(e.dependencies=t.dependencies),hl|=e.lanes,(l&e.childLanes)===0)if(t!==null){if(fa(t,e,l,!1),(l&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(r(153));if(e.child!==null){for(t=e.child,l=Ge(t,t.pendingProps),e.child=l,l.return=e;t.sibling!==null;)t=t.sibling,l=l.sibling=Ge(t,t.pendingProps),l.return=e;l.sibling=null}return e.child}function Tc(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&$n(t)))}function vh(t,e,l){switch(e.tag){case 3:Ft(e,e.stateNode.containerInfo),il(e,Nt,t.memoizedState.cache),Bl();break;case 27:case 5:Da(e);break;case 4:Ft(e,e.stateNode.containerInfo);break;case 10:il(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Ji(e),null;break;case 13:var a=e.memoizedState;if(a!==null)return a.dehydrated!==null?(sl(e),e.flags|=128,null):(l&e.child.childLanes)!==0?Vs(t,e,l):(sl(e),t=we(t,e,l),t!==null?t.sibling:null);sl(e);break;case 19:var n=(t.flags&128)!==0;if(a=(l&e.childLanes)!==0,a||(fa(t,e,l,!1),a=(l&e.childLanes)!==0),n){if(a)return Ks(t,e,l);e.flags|=128}if(n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),O(Dt,Dt.current),a)break;return null;case 22:return e.lanes=0,Ys(t,e,l,e.pendingProps);case 24:il(e,Nt,t.memoizedState.cache)}return we(t,e,l)}function Js(t,e,l){if(t!==null)if(t.memoizedProps!==e.pendingProps)jt=!0;else{if(!Tc(t,l)&&(e.flags&128)===0)return jt=!1,vh(t,e,l);jt=(t.flags&131072)!==0}else jt=!1,tt&&(e.flags&1048576)!==0&&Eo(e,Va,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=Yl(e.elementType),e.type=t,typeof t=="function")Mi(t)?(a=Ql(t,a),e.tag=1,e=Qs(null,e,t,a,l)):(e.tag=0,e=yc(null,e,t,a,l));else{if(t!=null){var n=t.$$typeof;if(n===et){e.tag=11,e=Rs(null,e,t,a,l);break t}else if(n===J){e.tag=14,e=Hs(null,e,t,a,l);break t}}throw e=Xt(t)||t,Error(r(306,e,""))}}return e;case 0:return yc(t,e,e.type,e.pendingProps,l);case 1:return a=e.type,n=Ql(a,e.pendingProps),Qs(t,e,a,n,l);case 3:t:{if(Ft(e,e.stateNode.containerInfo),t===null)throw Error(r(387));a=e.pendingProps;var u=e.memoizedState;n=u.element,Qi(t,e),Pa(e,a,null,l);var i=e.memoizedState;if(a=i.cache,il(e,Nt,a),a!==u.cache&&Hi(e,[Nt],l,!0),Fa(),a=i.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:i.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=Zs(t,e,a,l);break t}else if(a!==n){n=Te(Error(r(424)),e),wa(n),e=Zs(t,e,a,l);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,vt=Me(t.firstChild),Zt=e,tt=!0,nl=null,Ee=!0,l=Yo(e,null,a,l),e.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Bl(),a===n){e=we(t,e,l);break t}wt(t,e,a,l)}e=e.child}return e;case 26:return hu(t,e),t===null?(l=nd(e.type,null,e.pendingProps,null))?e.memoizedState=l:tt||(l=e.type,t=e.pendingProps,a=Nu($.current).createElement(l),a[Qt]=e,a[It]=t,Kt(a,l,t),Gt(a),e.stateNode=a):e.memoizedState=nd(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Da(e),t===null&&tt&&(a=e.stateNode=ed(e.type,e.pendingProps,$.current),Zt=e,Ee=!0,n=vt,bl(e.type)?(ef=n,vt=Me(a.firstChild)):vt=n),wt(t,e,e.pendingProps.children,l),hu(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&tt&&((n=a=vt)&&(a=Kh(a,e.type,e.pendingProps,Ee),a!==null?(e.stateNode=a,Zt=e,vt=Me(a.firstChild),Ee=!1,n=!0):n=!1),n||ul(e)),Da(e),n=e.type,u=e.pendingProps,i=t!==null?t.memoizedProps:null,a=u.children,Wc(n,u)?a=null:i!==null&&Wc(n,i)&&(e.flags|=32),e.memoizedState!==null&&(n=$i(t,e,ch,null,null,l),bn._currentValue=n),hu(t,e),wt(t,e,a,l),e.child;case 6:return t===null&&tt&&((t=l=vt)&&(l=Jh(l,e.pendingProps,Ee),l!==null?(e.stateNode=l,Zt=e,vt=null,t=!0):t=!1),t||ul(e)),null;case 13:return Vs(t,e,l);case 4:return Ft(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=Ll(e,null,a,l):wt(t,e,a,l),e.child;case 11:return Rs(t,e,e.type,e.pendingProps,l);case 7:return wt(t,e,e.pendingProps,l),e.child;case 8:return wt(t,e,e.pendingProps.children,l),e.child;case 12:return wt(t,e,e.pendingProps.children,l),e.child;case 10:return a=e.pendingProps,il(e,e.type,a.value),wt(t,e,a.children,l),e.child;case 9:return n=e.type._context,a=e.pendingProps.children,Hl(e),n=Vt(n),a=a(n),e.flags|=1,wt(t,e,a,l),e.child;case 14:return Hs(t,e,e.type,e.pendingProps,l);case 15:return qs(t,e,e.type,e.pendingProps,l);case 19:return Ks(t,e,l);case 31:return yh(t,e,l);case 22:return Ys(t,e,l,e.pendingProps);case 24:return Hl(e),a=Vt(Nt),t===null?(n=Gi(),n===null&&(n=yt,u=qi(),n.pooledCache=u,u.refCount++,u!==null&&(n.pooledCacheLanes|=l),n=u),e.memoizedState={parent:a,cache:n},Xi(e),il(e,Nt,n)):((t.lanes&l)!==0&&(Qi(t,e),Pa(e,null,null,l),Fa()),n=t.memoizedState,u=e.memoizedState,n.parent!==a?(n={parent:a,cache:a},e.memoizedState=n,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=n),il(e,Nt,a)):(a=u.cache,il(e,Nt,a),a!==n.cache&&Hi(e,[Nt],l,!0))),wt(t,e,e.pendingProps.children,l),e.child;case 29:throw e.pendingProps}throw Error(r(156,e.tag))}function Ke(t){t.flags|=4}function xc(t,e,l,a,n){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(Sr())t.flags|=8192;else throw Gl=In,Li}else t.flags&=-16777217}function ks(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!od(e))if(Sr())t.flags|=8192;else throw Gl=In,Li}function vu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Cf():536870912,t.lanes|=e,Sa|=e)}function nn(t,e){if(!tt)switch(t.tailMode){case"hidden":e=t.tail;for(var l=null;e!==null;)e.alternate!==null&&(l=e),e=e.sibling;l===null?t.tail=null:l.sibling=null;break;case"collapsed":l=t.tail;for(var a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function gt(t){var e=t.alternate!==null&&t.alternate.child===t.child,l=0,a=0;if(e)for(var n=t.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags&65011712,a|=n.flags&65011712,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=a,t.childLanes=l,e}function gh(t,e,l){var a=e.pendingProps;switch(Ni(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gt(e),null;case 1:return gt(e),null;case 3:return l=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Qe(Nt),_t(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(ca(e)?Ke(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ji())),gt(e),null;case 26:var n=e.type,u=e.memoizedState;return t===null?(Ke(e),u!==null?(gt(e),ks(e,u)):(gt(e),xc(e,n,null,a,l))):u?u!==t.memoizedState?(Ke(e),gt(e),ks(e,u)):(gt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&Ke(e),gt(e),xc(e,n,t,a,l)),null;case 27:if(Mn(e),l=$.current,n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&Ke(e);else{if(!a){if(e.stateNode===null)throw Error(r(166));return gt(e),null}t=R.current,ca(e)?Mo(e):(t=ed(n,a,l),e.stateNode=t,Ke(e))}return gt(e),null;case 5:if(Mn(e),n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&Ke(e);else{if(!a){if(e.stateNode===null)throw Error(r(166));return gt(e),null}if(u=R.current,ca(e))Mo(e);else{var i=Nu($.current);switch(u){case 1:u=i.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:u=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":u=i.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":u=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":u=i.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?u.multiple=!0:a.size&&(u.size=a.size);break;default:u=typeof a.is=="string"?i.createElement(n,{is:a.is}):i.createElement(n)}}u[Qt]=e,u[It]=a;t:for(i=e.child;i!==null;){if(i.tag===5||i.tag===6)u.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;i=i.return}i.sibling.return=i.return,i=i.sibling}e.stateNode=u;t:switch(Kt(u,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&Ke(e)}}return gt(e),xc(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,l),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&Ke(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(r(166));if(t=$.current,ca(e)){if(t=e.stateNode,l=e.memoizedProps,a=null,n=Zt,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}t[Qt]=e,t=!!(t.nodeValue===l||a!==null&&a.suppressHydrationWarning===!0||Vr(t.nodeValue,l)),t||ul(e,!0)}else t=Nu(t).createTextNode(a),t[Qt]=e,e.stateNode=t}return gt(e),null;case 31:if(l=e.memoizedState,t===null||t.memoizedState!==null){if(a=ca(e),l!==null){if(t===null){if(!a)throw Error(r(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Qt]=e}else Bl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;gt(e),t=!1}else l=ji(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),t=!0;if(!t)return e.flags&256?(he(e),e):(he(e),null);if((e.flags&128)!==0)throw Error(r(558))}return gt(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=ca(e),a!==null&&a.dehydrated!==null){if(t===null){if(!n)throw Error(r(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(r(317));n[Qt]=e}else Bl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;gt(e),n=!1}else n=ji(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return e.flags&256?(he(e),e):(he(e),null)}return he(e),(e.flags&128)!==0?(e.lanes=l,e):(l=a!==null,t=t!==null&&t.memoizedState!==null,l&&(a=e.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),u=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(u=a.memoizedState.cachePool.pool),u!==n&&(a.flags|=2048)),l!==t&&l&&(e.child.flags|=8192),vu(e,e.updateQueue),gt(e),null);case 4:return _t(),t===null&&wc(e.stateNode.containerInfo),gt(e),null;case 10:return Qe(e.type),gt(e),null;case 19:if(E(Dt),a=e.memoizedState,a===null)return gt(e),null;if(n=(e.flags&128)!==0,u=a.rendering,u===null)if(n)nn(a,!1);else{if(Et!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=au(t),u!==null){for(e.flags|=128,nn(a,!1),t=u.updateQueue,e.updateQueue=t,vu(e,t),e.subtreeFlags=0,t=l,l=e.child;l!==null;)To(l,t),l=l.sibling;return O(Dt,Dt.current&1|2),tt&&Le(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&fe()>zu&&(e.flags|=128,n=!0,nn(a,!1),e.lanes=4194304)}else{if(!n)if(t=au(u),t!==null){if(e.flags|=128,n=!0,t=t.updateQueue,e.updateQueue=t,vu(e,t),nn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!u.alternate&&!tt)return gt(e),null}else 2*fe()-a.renderingStartTime>zu&&l!==536870912&&(e.flags|=128,n=!0,nn(a,!1),e.lanes=4194304);a.isBackwards?(u.sibling=e.child,e.child=u):(t=a.last,t!==null?t.sibling=u:e.child=u,a.last=u)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=fe(),t.sibling=null,l=Dt.current,O(Dt,n?l&1|2:l&1),tt&&Le(e,a.treeForkCount),t):(gt(e),null);case 22:case 23:return he(e),Ki(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(l&536870912)!==0&&(e.flags&128)===0&&(gt(e),e.subtreeFlags&6&&(e.flags|=8192)):gt(e),l=e.updateQueue,l!==null&&vu(e,l.retryQueue),l=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==l&&(e.flags|=2048),t!==null&&E(ql),null;case 24:return l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Qe(Nt),gt(e),null;case 25:return null;case 30:return null}throw Error(r(156,e.tag))}function ph(t,e){switch(Ni(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Qe(Nt),_t(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Mn(e),null;case 31:if(e.memoizedState!==null){if(he(e),e.alternate===null)throw Error(r(340));Bl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(he(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(r(340));Bl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return E(Dt),null;case 4:return _t(),null;case 10:return Qe(e.type),null;case 22:case 23:return he(e),Ki(),t!==null&&E(ql),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Qe(Nt),null;case 25:return null;default:return null}}function $s(t,e){switch(Ni(e),e.tag){case 3:Qe(Nt),_t();break;case 26:case 27:case 5:Mn(e);break;case 4:_t();break;case 31:e.memoizedState!==null&&he(e);break;case 13:he(e);break;case 19:E(Dt);break;case 10:Qe(e.type);break;case 22:case 23:he(e),Ki(),t!==null&&E(ql);break;case 24:Qe(Nt)}}function un(t,e){try{var l=e.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var n=a.next;l=n;do{if((l.tag&t)===t){a=void 0;var u=l.create,i=l.inst;a=u(),i.destroy=a}l=l.next}while(l!==n)}}catch(c){rt(e,e.return,c)}}function dl(t,e,l){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var u=n.next;a=u;do{if((a.tag&t)===t){var i=a.inst,c=i.destroy;if(c!==void 0){i.destroy=void 0,n=e;var f=l,h=c;try{h()}catch(z){rt(n,f,z)}}}a=a.next}while(a!==u)}}catch(z){rt(e,e.return,z)}}function Ws(t){var e=t.updateQueue;if(e!==null){var l=t.stateNode;try{Lo(e,l)}catch(a){rt(t,t.return,a)}}}function Fs(t,e,l){l.props=Ql(t.type,t.memoizedProps),l.state=t.memoizedState;try{l.componentWillUnmount()}catch(a){rt(t,e,a)}}function cn(t,e){try{var l=t.ref;if(l!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:a=t.stateNode;break;default:a=t.stateNode}typeof l=="function"?t.refCleanup=l(a):l.current=a}}catch(n){rt(t,e,n)}}function Be(t,e){var l=t.ref,a=t.refCleanup;if(l!==null)if(typeof a=="function")try{a()}catch(n){rt(t,e,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(n){rt(t,e,n)}else l.current=null}function Ps(t){var e=t.type,l=t.memoizedProps,a=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break t;case"img":l.src?a.src=l.src:l.srcSet&&(a.srcset=l.srcSet)}}catch(n){rt(t,t.return,n)}}function Ac(t,e,l){try{var a=t.stateNode;Lh(a,t.type,l,e),a[It]=e}catch(n){rt(t,t.return,n)}}function Is(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&bl(t.type)||t.tag===4}function Ec(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Is(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&bl(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Cc(t,e,l){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(t,e):(e=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,e.appendChild(t),l=l._reactRootContainer,l!=null||e.onclick!==null||(e.onclick=qe));else if(a!==4&&(a===27&&bl(t.type)&&(l=t.stateNode,e=null),t=t.child,t!==null))for(Cc(t,e,l),t=t.sibling;t!==null;)Cc(t,e,l),t=t.sibling}function gu(t,e,l){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?l.insertBefore(t,e):l.appendChild(t);else if(a!==4&&(a===27&&bl(t.type)&&(l=t.stateNode),t=t.child,t!==null))for(gu(t,e,l),t=t.sibling;t!==null;)gu(t,e,l),t=t.sibling}function tr(t){var e=t.stateNode,l=t.memoizedProps;try{for(var a=t.type,n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Kt(e,a,l),e[Qt]=t,e[It]=l}catch(u){rt(t,t.return,u)}}var Je=!1,Bt=!1,Mc=!1,er=typeof WeakSet=="function"?WeakSet:Set,Lt=null;function bh(t,e){if(t=t.containerInfo,kc=Yu,t=mo(t),Si(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var n=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{l.nodeType,u.nodeType}catch{l=null;break t}var i=0,c=-1,f=-1,h=0,z=0,A=t,y=null;e:for(;;){for(var g;A!==l||n!==0&&A.nodeType!==3||(c=i+n),A!==u||a!==0&&A.nodeType!==3||(f=i+a),A.nodeType===3&&(i+=A.nodeValue.length),(g=A.firstChild)!==null;)y=A,A=g;for(;;){if(A===t)break e;if(y===l&&++h===n&&(c=i),y===u&&++z===a&&(f=i),(g=A.nextSibling)!==null)break;A=y,y=A.parentNode}A=g}l=c===-1||f===-1?null:{start:c,end:f}}else l=null}l=l||{start:0,end:0}}else l=null;for($c={focusedElem:t,selectionRange:l},Yu=!1,Lt=e;Lt!==null;)if(e=Lt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Lt=t;else for(;Lt!==null;){switch(e=Lt,u=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(l=0;l<t.length;l++)n=t[l],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&u!==null){t=void 0,l=e,n=u.memoizedProps,u=u.memoizedState,a=l.stateNode;try{var j=Ql(l.type,n);t=a.getSnapshotBeforeUpdate(j,u),a.__reactInternalSnapshotBeforeUpdate=t}catch(L){rt(l,l.return,L)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,l=t.nodeType,l===9)Pc(t);else if(l===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Pc(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=e.sibling,t!==null){t.return=e.return,Lt=t;break}Lt=e.return}}function lr(t,e,l){var a=l.flags;switch(l.tag){case 0:case 11:case 15:$e(t,l),a&4&&un(5,l);break;case 1:if($e(t,l),a&4)if(t=l.stateNode,e===null)try{t.componentDidMount()}catch(i){rt(l,l.return,i)}else{var n=Ql(l.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(n,e,t.__reactInternalSnapshotBeforeUpdate)}catch(i){rt(l,l.return,i)}}a&64&&Ws(l),a&512&&cn(l,l.return);break;case 3:if($e(t,l),a&64&&(t=l.updateQueue,t!==null)){if(e=null,l.child!==null)switch(l.child.tag){case 27:case 5:e=l.child.stateNode;break;case 1:e=l.child.stateNode}try{Lo(t,e)}catch(i){rt(l,l.return,i)}}break;case 27:e===null&&a&4&&tr(l);case 26:case 5:$e(t,l),e===null&&a&4&&Ps(l),a&512&&cn(l,l.return);break;case 12:$e(t,l);break;case 31:$e(t,l),a&4&&ur(t,l);break;case 13:$e(t,l),a&4&&ir(t,l),a&64&&(t=l.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(l=_h.bind(null,l),kh(t,l))));break;case 22:if(a=l.memoizedState!==null||Je,!a){e=e!==null&&e.memoizedState!==null||Bt,n=Je;var u=Bt;Je=a,(Bt=e)&&!u?We(t,l,(l.subtreeFlags&8772)!==0):$e(t,l),Je=n,Bt=u}break;case 30:break;default:$e(t,l)}}function ar(t){var e=t.alternate;e!==null&&(t.alternate=null,ar(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ai(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var bt=null,ee=!1;function ke(t,e,l){for(l=l.child;l!==null;)nr(t,e,l),l=l.sibling}function nr(t,e,l){if(oe&&typeof oe.onCommitFiberUnmount=="function")try{oe.onCommitFiberUnmount(Oa,l)}catch{}switch(l.tag){case 26:Bt||Be(l,e),ke(t,e,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:Bt||Be(l,e);var a=bt,n=ee;bl(l.type)&&(bt=l.stateNode,ee=!1),ke(t,e,l),vn(l.stateNode),bt=a,ee=n;break;case 5:Bt||Be(l,e);case 6:if(a=bt,n=ee,bt=null,ke(t,e,l),bt=a,ee=n,bt!==null)if(ee)try{(bt.nodeType===9?bt.body:bt.nodeName==="HTML"?bt.ownerDocument.body:bt).removeChild(l.stateNode)}catch(u){rt(l,e,u)}else try{bt.removeChild(l.stateNode)}catch(u){rt(l,e,u)}break;case 18:bt!==null&&(ee?(t=bt,Wr(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,l.stateNode),_a(t)):Wr(bt,l.stateNode));break;case 4:a=bt,n=ee,bt=l.stateNode.containerInfo,ee=!0,ke(t,e,l),bt=a,ee=n;break;case 0:case 11:case 14:case 15:dl(2,l,e),Bt||dl(4,l,e),ke(t,e,l);break;case 1:Bt||(Be(l,e),a=l.stateNode,typeof a.componentWillUnmount=="function"&&Fs(l,e,a)),ke(t,e,l);break;case 21:ke(t,e,l);break;case 22:Bt=(a=Bt)||l.memoizedState!==null,ke(t,e,l),Bt=a;break;default:ke(t,e,l)}}function ur(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{_a(t)}catch(l){rt(e,e.return,l)}}}function ir(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{_a(t)}catch(l){rt(e,e.return,l)}}function Sh(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new er),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new er),e;default:throw Error(r(435,t.tag))}}function pu(t,e){var l=Sh(t);e.forEach(function(a){if(!l.has(a)){l.add(a);var n=Dh.bind(null,t,a);a.then(n,n)}})}function le(t,e){var l=e.deletions;if(l!==null)for(var a=0;a<l.length;a++){var n=l[a],u=t,i=e,c=i;t:for(;c!==null;){switch(c.tag){case 27:if(bl(c.type)){bt=c.stateNode,ee=!1;break t}break;case 5:bt=c.stateNode,ee=!1;break t;case 3:case 4:bt=c.stateNode.containerInfo,ee=!0;break t}c=c.return}if(bt===null)throw Error(r(160));nr(u,i,n),bt=null,ee=!1,u=n.alternate,u!==null&&(u.return=null),n.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)cr(e,t),e=e.sibling}var Oe=null;function cr(t,e){var l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:le(e,t),ae(t),a&4&&(dl(3,t,t.return),un(3,t),dl(5,t,t.return));break;case 1:le(e,t),ae(t),a&512&&(Bt||l===null||Be(l,l.return)),a&64&&Je&&(t=t.updateQueue,t!==null&&(a=t.callbacks,a!==null&&(l=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=l===null?a:l.concat(a))));break;case 26:var n=Oe;if(le(e,t),ae(t),a&512&&(Bt||l===null||Be(l,l.return)),a&4){var u=l!==null?l.memoizedState:null;if(a=t.memoizedState,l===null)if(a===null)if(t.stateNode===null){t:{a=t.type,l=t.memoizedProps,n=n.ownerDocument||n;e:switch(a){case"title":u=n.getElementsByTagName("title")[0],(!u||u[ja]||u[Qt]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=n.createElement(a),n.head.insertBefore(u,n.querySelector("head > title"))),Kt(u,a,l),u[Qt]=t,Gt(u),a=u;break t;case"link":var i=cd("link","href",n).get(a+(l.href||""));if(i){for(var c=0;c<i.length;c++)if(u=i[c],u.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&u.getAttribute("rel")===(l.rel==null?null:l.rel)&&u.getAttribute("title")===(l.title==null?null:l.title)&&u.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){i.splice(c,1);break e}}u=n.createElement(a),Kt(u,a,l),n.head.appendChild(u);break;case"meta":if(i=cd("meta","content",n).get(a+(l.content||""))){for(c=0;c<i.length;c++)if(u=i[c],u.getAttribute("content")===(l.content==null?null:""+l.content)&&u.getAttribute("name")===(l.name==null?null:l.name)&&u.getAttribute("property")===(l.property==null?null:l.property)&&u.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&u.getAttribute("charset")===(l.charSet==null?null:l.charSet)){i.splice(c,1);break e}}u=n.createElement(a),Kt(u,a,l),n.head.appendChild(u);break;default:throw Error(r(468,a))}u[Qt]=t,Gt(u),a=u}t.stateNode=a}else fd(n,t.type,t.stateNode);else t.stateNode=id(n,a,t.memoizedProps);else u!==a?(u===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):u.count--,a===null?fd(n,t.type,t.stateNode):id(n,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ac(t,t.memoizedProps,l.memoizedProps)}break;case 27:le(e,t),ae(t),a&512&&(Bt||l===null||Be(l,l.return)),l!==null&&a&4&&Ac(t,t.memoizedProps,l.memoizedProps);break;case 5:if(le(e,t),ae(t),a&512&&(Bt||l===null||Be(l,l.return)),t.flags&32){n=t.stateNode;try{Fl(n,"")}catch(j){rt(t,t.return,j)}}a&4&&t.stateNode!=null&&(n=t.memoizedProps,Ac(t,n,l!==null?l.memoizedProps:n)),a&1024&&(Mc=!0);break;case 6:if(le(e,t),ae(t),a&4){if(t.stateNode===null)throw Error(r(162));a=t.memoizedProps,l=t.stateNode;try{l.nodeValue=a}catch(j){rt(t,t.return,j)}}break;case 3:if(Bu=null,n=Oe,Oe=Uu(e.containerInfo),le(e,t),Oe=n,ae(t),a&4&&l!==null&&l.memoizedState.isDehydrated)try{_a(e.containerInfo)}catch(j){rt(t,t.return,j)}Mc&&(Mc=!1,fr(t));break;case 4:a=Oe,Oe=Uu(t.stateNode.containerInfo),le(e,t),ae(t),Oe=a;break;case 12:le(e,t),ae(t);break;case 31:le(e,t),ae(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,pu(t,a)));break;case 13:le(e,t),ae(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Su=fe()),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,pu(t,a)));break;case 22:n=t.memoizedState!==null;var f=l!==null&&l.memoizedState!==null,h=Je,z=Bt;if(Je=h||n,Bt=z||f,le(e,t),Bt=z,Je=h,ae(t),a&8192)t:for(e=t.stateNode,e._visibility=n?e._visibility&-2:e._visibility|1,n&&(l===null||f||Je||Bt||Zl(t)),l=null,e=t;;){if(e.tag===5||e.tag===26){if(l===null){f=l=e;try{if(u=f.stateNode,n)i=u.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none";else{c=f.stateNode;var A=f.memoizedProps.style,y=A!=null&&A.hasOwnProperty("display")?A.display:null;c.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(j){rt(f,f.return,j)}}}else if(e.tag===6){if(l===null){f=e;try{f.stateNode.nodeValue=n?"":f.memoizedProps}catch(j){rt(f,f.return,j)}}}else if(e.tag===18){if(l===null){f=e;try{var g=f.stateNode;n?Fr(g,!0):Fr(f.stateNode,!1)}catch(j){rt(f,f.return,j)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;l===e&&(l=null),e=e.return}l===e&&(l=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=t.updateQueue,a!==null&&(l=a.retryQueue,l!==null&&(a.retryQueue=null,pu(t,l))));break;case 19:le(e,t),ae(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,pu(t,a)));break;case 30:break;case 21:break;default:le(e,t),ae(t)}}function ae(t){var e=t.flags;if(e&2){try{for(var l,a=t.return;a!==null;){if(Is(a)){l=a;break}a=a.return}if(l==null)throw Error(r(160));switch(l.tag){case 27:var n=l.stateNode,u=Ec(t);gu(t,u,n);break;case 5:var i=l.stateNode;l.flags&32&&(Fl(i,""),l.flags&=-33);var c=Ec(t);gu(t,c,i);break;case 3:case 4:var f=l.stateNode.containerInfo,h=Ec(t);Cc(t,h,f);break;default:throw Error(r(161))}}catch(z){rt(t,t.return,z)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function fr(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;fr(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function $e(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)lr(t,e.alternate,e),e=e.sibling}function Zl(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:dl(4,e,e.return),Zl(e);break;case 1:Be(e,e.return);var l=e.stateNode;typeof l.componentWillUnmount=="function"&&Fs(e,e.return,l),Zl(e);break;case 27:vn(e.stateNode);case 26:case 5:Be(e,e.return),Zl(e);break;case 22:e.memoizedState===null&&Zl(e);break;case 30:Zl(e);break;default:Zl(e)}t=t.sibling}}function We(t,e,l){for(l=l&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var a=e.alternate,n=t,u=e,i=u.flags;switch(u.tag){case 0:case 11:case 15:We(n,u,l),un(4,u);break;case 1:if(We(n,u,l),a=u,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(h){rt(a,a.return,h)}if(a=u,n=a.updateQueue,n!==null){var c=a.stateNode;try{var f=n.shared.hiddenCallbacks;if(f!==null)for(n.shared.hiddenCallbacks=null,n=0;n<f.length;n++)Go(f[n],c)}catch(h){rt(a,a.return,h)}}l&&i&64&&Ws(u),cn(u,u.return);break;case 27:tr(u);case 26:case 5:We(n,u,l),l&&a===null&&i&4&&Ps(u),cn(u,u.return);break;case 12:We(n,u,l);break;case 31:We(n,u,l),l&&i&4&&ur(n,u);break;case 13:We(n,u,l),l&&i&4&&ir(n,u);break;case 22:u.memoizedState===null&&We(n,u,l),cn(u,u.return);break;case 30:break;default:We(n,u,l)}e=e.sibling}}function _c(t,e){var l=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==l&&(t!=null&&t.refCount++,l!=null&&Ka(l))}function Dc(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ka(t))}function Ne(t,e,l,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)or(t,e,l,a),e=e.sibling}function or(t,e,l,a){var n=e.flags;switch(e.tag){case 0:case 11:case 15:Ne(t,e,l,a),n&2048&&un(9,e);break;case 1:Ne(t,e,l,a);break;case 3:Ne(t,e,l,a),n&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ka(t)));break;case 12:if(n&2048){Ne(t,e,l,a),t=e.stateNode;try{var u=e.memoizedProps,i=u.id,c=u.onPostCommit;typeof c=="function"&&c(i,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(f){rt(e,e.return,f)}}else Ne(t,e,l,a);break;case 31:Ne(t,e,l,a);break;case 13:Ne(t,e,l,a);break;case 23:break;case 22:u=e.stateNode,i=e.alternate,e.memoizedState!==null?u._visibility&2?Ne(t,e,l,a):fn(t,e):u._visibility&2?Ne(t,e,l,a):(u._visibility|=2,ga(t,e,l,a,(e.subtreeFlags&10256)!==0||!1)),n&2048&&_c(i,e);break;case 24:Ne(t,e,l,a),n&2048&&Dc(e.alternate,e);break;default:Ne(t,e,l,a)}}function ga(t,e,l,a,n){for(n=n&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,i=e,c=l,f=a,h=i.flags;switch(i.tag){case 0:case 11:case 15:ga(u,i,c,f,n),un(8,i);break;case 23:break;case 22:var z=i.stateNode;i.memoizedState!==null?z._visibility&2?ga(u,i,c,f,n):fn(u,i):(z._visibility|=2,ga(u,i,c,f,n)),n&&h&2048&&_c(i.alternate,i);break;case 24:ga(u,i,c,f,n),n&&h&2048&&Dc(i.alternate,i);break;default:ga(u,i,c,f,n)}e=e.sibling}}function fn(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var l=t,a=e,n=a.flags;switch(a.tag){case 22:fn(l,a),n&2048&&_c(a.alternate,a);break;case 24:fn(l,a),n&2048&&Dc(a.alternate,a);break;default:fn(l,a)}e=e.sibling}}var on=8192;function pa(t,e,l){if(t.subtreeFlags&on)for(t=t.child;t!==null;)sr(t,e,l),t=t.sibling}function sr(t,e,l){switch(t.tag){case 26:pa(t,e,l),t.flags&on&&t.memoizedState!==null&&iy(l,Oe,t.memoizedState,t.memoizedProps);break;case 5:pa(t,e,l);break;case 3:case 4:var a=Oe;Oe=Uu(t.stateNode.containerInfo),pa(t,e,l),Oe=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=on,on=16777216,pa(t,e,l),on=a):pa(t,e,l));break;default:pa(t,e,l)}}function rr(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function sn(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var l=0;l<e.length;l++){var a=e[l];Lt=a,mr(a,t)}rr(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)dr(t),t=t.sibling}function dr(t){switch(t.tag){case 0:case 11:case 15:sn(t),t.flags&2048&&dl(9,t,t.return);break;case 3:sn(t);break;case 12:sn(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,bu(t)):sn(t);break;default:sn(t)}}function bu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var l=0;l<e.length;l++){var a=e[l];Lt=a,mr(a,t)}rr(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:dl(8,e,e.return),bu(e);break;case 22:l=e.stateNode,l._visibility&2&&(l._visibility&=-3,bu(e));break;default:bu(e)}t=t.sibling}}function mr(t,e){for(;Lt!==null;){var l=Lt;switch(l.tag){case 0:case 11:case 15:dl(8,l,e);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var a=l.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ka(l.memoizedState.cache)}if(a=l.child,a!==null)a.return=l,Lt=a;else t:for(l=t;Lt!==null;){a=Lt;var n=a.sibling,u=a.return;if(ar(a),a===l){Lt=null;break t}if(n!==null){n.return=u,Lt=n;break t}Lt=u}}}var zh={getCacheForType:function(t){var e=Vt(Nt),l=e.data.get(t);return l===void 0&&(l=t(),e.data.set(t,l)),l},cacheSignal:function(){return Vt(Nt).controller.signal}},Th=typeof WeakMap=="function"?WeakMap:Map,it=0,yt=null,W=null,P=0,st=0,ye=null,ml=!1,ba=!1,Oc=!1,Fe=0,Et=0,hl=0,Vl=0,Nc=0,ve=0,Sa=0,rn=null,ne=null,Uc=!1,Su=0,hr=0,zu=1/0,Tu=null,yl=null,Ht=0,vl=null,za=null,Pe=0,jc=0,Bc=null,yr=null,dn=0,Rc=null;function ge(){return(it&2)!==0&&P!==0?P&-P:T.T!==null?Xc():Of()}function vr(){if(ve===0)if((P&536870912)===0||tt){var t=On;On<<=1,(On&3932160)===0&&(On=262144),ve=t}else ve=536870912;return t=me.current,t!==null&&(t.flags|=32),ve}function ue(t,e,l){(t===yt&&(st===2||st===9)||t.cancelPendingCommit!==null)&&(Ta(t,0),gl(t,P,ve,!1)),Ua(t,l),((it&2)===0||t!==yt)&&(t===yt&&((it&2)===0&&(Vl|=l),Et===4&&gl(t,P,ve,!1)),Re(t))}function gr(t,e,l){if((it&6)!==0)throw Error(r(327));var a=!l&&(e&127)===0&&(e&t.expiredLanes)===0||Na(t,e),n=a?Eh(t,e):qc(t,e,!0),u=a;do{if(n===0){ba&&!a&&gl(t,e,0,!1);break}else{if(l=t.current.alternate,u&&!xh(l)){n=qc(t,e,!1),u=!1;continue}if(n===2){if(u=e,t.errorRecoveryDisabledLanes&u)var i=0;else i=t.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){e=i;t:{var c=t;n=rn;var f=c.current.memoizedState.isDehydrated;if(f&&(Ta(c,i).flags|=256),i=qc(c,i,!1),i!==2){if(Oc&&!f){c.errorRecoveryDisabledLanes|=u,Vl|=u,n=4;break t}u=ne,ne=n,u!==null&&(ne===null?ne=u:ne.push.apply(ne,u))}n=i}if(u=!1,n!==2)continue}}if(n===1){Ta(t,0),gl(t,e,0,!0);break}t:{switch(a=t,u=n,u){case 0:case 1:throw Error(r(345));case 4:if((e&4194048)!==e)break;case 6:gl(a,e,ve,!ml);break t;case 2:ne=null;break;case 3:case 5:break;default:throw Error(r(329))}if((e&62914560)===e&&(n=Su+300-fe(),10<n)){if(gl(a,e,ve,!ml),Un(a,0,!0)!==0)break t;Pe=e,a.timeoutHandle=kr(pr.bind(null,a,l,ne,Tu,Uc,e,ve,Vl,Sa,ml,u,"Throttled",-0,0),n);break t}pr(a,l,ne,Tu,Uc,e,ve,Vl,Sa,ml,u,null,-0,0)}}break}while(!0);Re(t)}function pr(t,e,l,a,n,u,i,c,f,h,z,A,y,g){if(t.timeoutHandle=-1,A=e.subtreeFlags,A&8192||(A&16785408)===16785408){A={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qe},sr(e,u,A);var j=(u&62914560)===u?Su-fe():(u&4194048)===u?hr-fe():0;if(j=cy(A,j),j!==null){Pe=u,t.cancelPendingCommit=j(Cr.bind(null,t,e,u,l,a,n,i,c,f,z,A,null,y,g)),gl(t,u,i,!h);return}}Cr(t,e,u,l,a,n,i,c,f)}function xh(t){for(var e=t;;){var l=e.tag;if((l===0||l===11||l===15)&&e.flags&16384&&(l=e.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var a=0;a<l.length;a++){var n=l[a],u=n.getSnapshot;n=n.value;try{if(!re(u(),n))return!1}catch{return!1}}if(l=e.child,e.subtreeFlags&16384&&l!==null)l.return=e,e=l;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function gl(t,e,l,a){e&=~Nc,e&=~Vl,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var n=e;0<n;){var u=31-se(n),i=1<<u;a[u]=-1,n&=~i}l!==0&&Mf(t,l,e)}function xu(){return(it&6)===0?(mn(0),!1):!0}function Hc(){if(W!==null){if(st===0)var t=W.return;else t=W,Xe=Rl=null,Pi(t),da=null,ka=0,t=W;for(;t!==null;)$s(t.alternate,t),t=t.return;W=null}}function Ta(t,e){var l=t.timeoutHandle;l!==-1&&(t.timeoutHandle=-1,Zh(l)),l=t.cancelPendingCommit,l!==null&&(t.cancelPendingCommit=null,l()),Pe=0,Hc(),yt=t,W=l=Ge(t.current,null),P=e,st=0,ye=null,ml=!1,ba=Na(t,e),Oc=!1,Sa=ve=Nc=Vl=hl=Et=0,ne=rn=null,Uc=!1,(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-se(a),u=1<<n;e|=t[n],a&=~u}return Fe=e,Vn(),l}function br(t,e){w=null,T.H=ln,e===ra||e===Pn?(e=Ro(),st=3):e===Li?(e=Ro(),st=4):st=e===hc?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ye=e,W===null&&(Et=1,du(t,Te(e,t.current)))}function Sr(){var t=me.current;return t===null?!0:(P&4194048)===P?Ce===null:(P&62914560)===P||(P&536870912)!==0?t===Ce:!1}function zr(){var t=T.H;return T.H=ln,t===null?ln:t}function Tr(){var t=T.A;return T.A=zh,t}function Au(){Et=4,ml||(P&4194048)!==P&&me.current!==null||(ba=!0),(hl&134217727)===0&&(Vl&134217727)===0||yt===null||gl(yt,P,ve,!1)}function qc(t,e,l){var a=it;it|=2;var n=zr(),u=Tr();(yt!==t||P!==e)&&(Tu=null,Ta(t,e)),e=!1;var i=Et;t:do try{if(st!==0&&W!==null){var c=W,f=ye;switch(st){case 8:Hc(),i=6;break t;case 3:case 2:case 9:case 6:me.current===null&&(e=!0);var h=st;if(st=0,ye=null,xa(t,c,f,h),l&&ba){i=0;break t}break;default:h=st,st=0,ye=null,xa(t,c,f,h)}}Ah(),i=Et;break}catch(z){br(t,z)}while(!0);return e&&t.shellSuspendCounter++,Xe=Rl=null,it=a,T.H=n,T.A=u,W===null&&(yt=null,P=0,Vn()),i}function Ah(){for(;W!==null;)xr(W)}function Eh(t,e){var l=it;it|=2;var a=zr(),n=Tr();yt!==t||P!==e?(Tu=null,zu=fe()+500,Ta(t,e)):ba=Na(t,e);t:do try{if(st!==0&&W!==null){e=W;var u=ye;e:switch(st){case 1:st=0,ye=null,xa(t,e,u,1);break;case 2:case 9:if(jo(u)){st=0,ye=null,Ar(e);break}e=function(){st!==2&&st!==9||yt!==t||(st=7),Re(t)},u.then(e,e);break t;case 3:st=7;break t;case 4:st=5;break t;case 7:jo(u)?(st=0,ye=null,Ar(e)):(st=0,ye=null,xa(t,e,u,7));break;case 5:var i=null;switch(W.tag){case 26:i=W.memoizedState;case 5:case 27:var c=W;if(i?od(i):c.stateNode.complete){st=0,ye=null;var f=c.sibling;if(f!==null)W=f;else{var h=c.return;h!==null?(W=h,Eu(h)):W=null}break e}}st=0,ye=null,xa(t,e,u,5);break;case 6:st=0,ye=null,xa(t,e,u,6);break;case 8:Hc(),Et=6;break t;default:throw Error(r(462))}}Ch();break}catch(z){br(t,z)}while(!0);return Xe=Rl=null,T.H=a,T.A=n,it=l,W!==null?0:(yt=null,P=0,Vn(),Et)}function Ch(){for(;W!==null&&!$d();)xr(W)}function xr(t){var e=Js(t.alternate,t,Fe);t.memoizedProps=t.pendingProps,e===null?Eu(t):W=e}function Ar(t){var e=t,l=e.alternate;switch(e.tag){case 15:case 0:e=Xs(l,e,e.pendingProps,e.type,void 0,P);break;case 11:e=Xs(l,e,e.pendingProps,e.type.render,e.ref,P);break;case 5:Pi(e);default:$s(l,e),e=W=To(e,Fe),e=Js(l,e,Fe)}t.memoizedProps=t.pendingProps,e===null?Eu(t):W=e}function xa(t,e,l,a){Xe=Rl=null,Pi(e),da=null,ka=0;var n=e.return;try{if(hh(t,n,e,l,P)){Et=1,du(t,Te(l,t.current)),W=null;return}}catch(u){if(n!==null)throw W=n,u;Et=1,du(t,Te(l,t.current)),W=null;return}e.flags&32768?(tt||a===1?t=!0:ba||(P&536870912)!==0?t=!1:(ml=t=!0,(a===2||a===9||a===3||a===6)&&(a=me.current,a!==null&&a.tag===13&&(a.flags|=16384))),Er(e,t)):Eu(e)}function Eu(t){var e=t;do{if((e.flags&32768)!==0){Er(e,ml);return}t=e.return;var l=gh(e.alternate,e,Fe);if(l!==null){W=l;return}if(e=e.sibling,e!==null){W=e;return}W=e=t}while(e!==null);Et===0&&(Et=5)}function Er(t,e){do{var l=ph(t.alternate,t);if(l!==null){l.flags&=32767,W=l;return}if(l=t.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!e&&(t=t.sibling,t!==null)){W=t;return}W=t=l}while(t!==null);Et=6,W=null}function Cr(t,e,l,a,n,u,i,c,f){t.cancelPendingCommit=null;do Cu();while(Ht!==0);if((it&6)!==0)throw Error(r(327));if(e!==null){if(e===t.current)throw Error(r(177));if(u=e.lanes|e.childLanes,u|=Ei,um(t,l,u,i,c,f),t===yt&&(W=yt=null,P=0),za=e,vl=t,Pe=l,jc=u,Bc=n,yr=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Oh(_n,function(){return Nr(),null})):(t.callbackNode=null,t.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=T.T,T.T=null,n=D.p,D.p=2,i=it,it|=4;try{bh(t,e,l)}finally{it=i,D.p=n,T.T=a}}Ht=1,Mr(),_r(),Dr()}}function Mr(){if(Ht===1){Ht=0;var t=vl,e=za,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=T.T,T.T=null;var a=D.p;D.p=2;var n=it;it|=4;try{cr(e,t);var u=$c,i=mo(t.containerInfo),c=u.focusedElem,f=u.selectionRange;if(i!==c&&c&&c.ownerDocument&&ro(c.ownerDocument.documentElement,c)){if(f!==null&&Si(c)){var h=f.start,z=f.end;if(z===void 0&&(z=h),"selectionStart"in c)c.selectionStart=h,c.selectionEnd=Math.min(z,c.value.length);else{var A=c.ownerDocument||document,y=A&&A.defaultView||window;if(y.getSelection){var g=y.getSelection(),j=c.textContent.length,L=Math.min(f.start,j),ht=f.end===void 0?L:Math.min(f.end,j);!g.extend&&L>ht&&(i=ht,ht=L,L=i);var d=so(c,L),o=so(c,ht);if(d&&o&&(g.rangeCount!==1||g.anchorNode!==d.node||g.anchorOffset!==d.offset||g.focusNode!==o.node||g.focusOffset!==o.offset)){var m=A.createRange();m.setStart(d.node,d.offset),g.removeAllRanges(),L>ht?(g.addRange(m),g.extend(o.node,o.offset)):(m.setEnd(o.node,o.offset),g.addRange(m))}}}}for(A=[],g=c;g=g.parentNode;)g.nodeType===1&&A.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<A.length;c++){var x=A[c];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Yu=!!kc,$c=kc=null}finally{it=n,D.p=a,T.T=l}}t.current=e,Ht=2}}function _r(){if(Ht===2){Ht=0;var t=vl,e=za,l=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||l){l=T.T,T.T=null;var a=D.p;D.p=2;var n=it;it|=4;try{lr(t,e.alternate,e)}finally{it=n,D.p=a,T.T=l}}Ht=3}}function Dr(){if(Ht===4||Ht===3){Ht=0,Wd();var t=vl,e=za,l=Pe,a=yr;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Ht=5:(Ht=0,za=vl=null,Or(t,t.pendingLanes));var n=t.pendingLanes;if(n===0&&(yl=null),ei(l),e=e.stateNode,oe&&typeof oe.onCommitFiberRoot=="function")try{oe.onCommitFiberRoot(Oa,e,void 0,(e.current.flags&128)===128)}catch{}if(a!==null){e=T.T,n=D.p,D.p=2,T.T=null;try{for(var u=t.onRecoverableError,i=0;i<a.length;i++){var c=a[i];u(c.value,{componentStack:c.stack})}}finally{T.T=e,D.p=n}}(Pe&3)!==0&&Cu(),Re(t),n=t.pendingLanes,(l&261930)!==0&&(n&42)!==0?t===Rc?dn++:(dn=0,Rc=t):dn=0,mn(0)}}function Or(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ka(e)))}function Cu(){return Mr(),_r(),Dr(),Nr()}function Nr(){if(Ht!==5)return!1;var t=vl,e=jc;jc=0;var l=ei(Pe),a=T.T,n=D.p;try{D.p=32>l?32:l,T.T=null,l=Bc,Bc=null;var u=vl,i=Pe;if(Ht=0,za=vl=null,Pe=0,(it&6)!==0)throw Error(r(331));var c=it;if(it|=4,dr(u.current),or(u,u.current,i,l),it=c,mn(0,!1),oe&&typeof oe.onPostCommitFiberRoot=="function")try{oe.onPostCommitFiberRoot(Oa,u)}catch{}return!0}finally{D.p=n,T.T=a,Or(t,e)}}function Ur(t,e,l){e=Te(l,e),e=mc(t.stateNode,e,2),t=ol(t,e,2),t!==null&&(Ua(t,2),Re(t))}function rt(t,e,l){if(t.tag===3)Ur(t,t,l);else for(;e!==null;){if(e.tag===3){Ur(e,t,l);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(yl===null||!yl.has(a))){t=Te(l,t),l=js(2),a=ol(e,l,2),a!==null&&(Bs(l,a,e,t),Ua(a,2),Re(a));break}}e=e.return}}function Yc(t,e,l){var a=t.pingCache;if(a===null){a=t.pingCache=new Th;var n=new Set;a.set(e,n)}else n=a.get(e),n===void 0&&(n=new Set,a.set(e,n));n.has(l)||(Oc=!0,n.add(l),t=Mh.bind(null,t,e,l),e.then(t,t))}function Mh(t,e,l){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&l,t.warmLanes&=~l,yt===t&&(P&l)===l&&(Et===4||Et===3&&(P&62914560)===P&&300>fe()-Su?(it&2)===0&&Ta(t,0):Nc|=l,Sa===P&&(Sa=0)),Re(t)}function jr(t,e){e===0&&(e=Cf()),t=Ul(t,e),t!==null&&(Ua(t,e),Re(t))}function _h(t){var e=t.memoizedState,l=0;e!==null&&(l=e.retryLane),jr(t,l)}function Dh(t,e){var l=0;switch(t.tag){case 31:case 13:var a=t.stateNode,n=t.memoizedState;n!==null&&(l=n.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(r(314))}a!==null&&a.delete(e),jr(t,l)}function Oh(t,e){return Fu(t,e)}var Mu=null,Aa=null,Gc=!1,_u=!1,Lc=!1,pl=0;function Re(t){t!==Aa&&t.next===null&&(Aa===null?Mu=Aa=t:Aa=Aa.next=t),_u=!0,Gc||(Gc=!0,Uh())}function mn(t,e){if(!Lc&&_u){Lc=!0;do for(var l=!1,a=Mu;a!==null;){if(t!==0){var n=a.pendingLanes;if(n===0)var u=0;else{var i=a.suspendedLanes,c=a.pingedLanes;u=(1<<31-se(42|t)+1)-1,u&=n&~(i&~c),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(l=!0,qr(a,u))}else u=P,u=Un(a,a===yt?u:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(u&3)===0||Na(a,u)||(l=!0,qr(a,u));a=a.next}while(l);Lc=!1}}function Nh(){Br()}function Br(){_u=Gc=!1;var t=0;pl!==0&&Qh()&&(t=pl);for(var e=fe(),l=null,a=Mu;a!==null;){var n=a.next,u=Rr(a,e);u===0?(a.next=null,l===null?Mu=n:l.next=n,n===null&&(Aa=l)):(l=a,(t!==0||(u&3)!==0)&&(_u=!0)),a=n}Ht!==0&&Ht!==5||mn(t),pl!==0&&(pl=0)}function Rr(t,e){for(var l=t.suspendedLanes,a=t.pingedLanes,n=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var i=31-se(u),c=1<<i,f=n[i];f===-1?((c&l)===0||(c&a)!==0)&&(n[i]=nm(c,e)):f<=e&&(t.expiredLanes|=c),u&=~c}if(e=yt,l=P,l=Un(t,t===e?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,l===0||t===e&&(st===2||st===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&Pu(a),t.callbackNode=null,t.callbackPriority=0;if((l&3)===0||Na(t,l)){if(e=l&-l,e===t.callbackPriority)return e;switch(a!==null&&Pu(a),ei(l)){case 2:case 8:l=Af;break;case 32:l=_n;break;case 268435456:l=Ef;break;default:l=_n}return a=Hr.bind(null,t),l=Fu(l,a),t.callbackPriority=e,t.callbackNode=l,e}return a!==null&&a!==null&&Pu(a),t.callbackPriority=2,t.callbackNode=null,2}function Hr(t,e){if(Ht!==0&&Ht!==5)return t.callbackNode=null,t.callbackPriority=0,null;var l=t.callbackNode;if(Cu()&&t.callbackNode!==l)return null;var a=P;return a=Un(t,t===yt?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(gr(t,a,e),Rr(t,fe()),t.callbackNode!=null&&t.callbackNode===l?Hr.bind(null,t):null)}function qr(t,e){if(Cu())return null;gr(t,e,!0)}function Uh(){Vh(function(){(it&6)!==0?Fu(xf,Nh):Br()})}function Xc(){if(pl===0){var t=oa;t===0&&(t=Dn,Dn<<=1,(Dn&261888)===0&&(Dn=256)),pl=t}return pl}function Yr(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Hn(""+t)}function Gr(t,e){var l=e.ownerDocument.createElement("input");return l.name=e.name,l.value=e.value,t.id&&l.setAttribute("form",t.id),e.parentNode.insertBefore(l,e),t=new FormData(t),l.parentNode.removeChild(l),t}function jh(t,e,l,a,n){if(e==="submit"&&l&&l.stateNode===n){var u=Yr((n[It]||null).action),i=a.submitter;i&&(e=(e=i[It]||null)?Yr(e.formAction):i.getAttribute("formAction"),e!==null&&(u=e,i=null));var c=new Ln("action","action",null,a,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(pl!==0){var f=i?Gr(n,i):new FormData(n);cc(l,{pending:!0,data:f,method:n.method,action:u},null,f)}}else typeof u=="function"&&(c.preventDefault(),f=i?Gr(n,i):new FormData(n),cc(l,{pending:!0,data:f,method:n.method,action:u},u,f))},currentTarget:n}]})}}for(var Qc=0;Qc<Ai.length;Qc++){var Zc=Ai[Qc],Bh=Zc.toLowerCase(),Rh=Zc[0].toUpperCase()+Zc.slice(1);De(Bh,"on"+Rh)}De(vo,"onAnimationEnd"),De(go,"onAnimationIteration"),De(po,"onAnimationStart"),De("dblclick","onDoubleClick"),De("focusin","onFocus"),De("focusout","onBlur"),De(Fm,"onTransitionRun"),De(Pm,"onTransitionStart"),De(Im,"onTransitionCancel"),De(bo,"onTransitionEnd"),$l("onMouseEnter",["mouseout","mouseover"]),$l("onMouseLeave",["mouseout","mouseover"]),$l("onPointerEnter",["pointerout","pointerover"]),$l("onPointerLeave",["pointerout","pointerover"]),_l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_l("onBeforeInput",["compositionend","keypress","textInput","paste"]),_l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hh=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hn));function Lr(t,e){e=(e&4)!==0;for(var l=0;l<t.length;l++){var a=t[l],n=a.event;a=a.listeners;t:{var u=void 0;if(e)for(var i=a.length-1;0<=i;i--){var c=a[i],f=c.instance,h=c.currentTarget;if(c=c.listener,f!==u&&n.isPropagationStopped())break t;u=c,n.currentTarget=h;try{u(n)}catch(z){Zn(z)}n.currentTarget=null,u=f}else for(i=0;i<a.length;i++){if(c=a[i],f=c.instance,h=c.currentTarget,c=c.listener,f!==u&&n.isPropagationStopped())break t;u=c,n.currentTarget=h;try{u(n)}catch(z){Zn(z)}n.currentTarget=null,u=f}}}}function F(t,e){var l=e[li];l===void 0&&(l=e[li]=new Set);var a=t+"__bubble";l.has(a)||(Xr(e,t,2,!1),l.add(a))}function Vc(t,e,l){var a=0;e&&(a|=4),Xr(l,t,a,e)}var Du="_reactListening"+Math.random().toString(36).slice(2);function wc(t){if(!t[Du]){t[Du]=!0,jf.forEach(function(l){l!=="selectionchange"&&(Hh.has(l)||Vc(l,!1,t),Vc(l,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Du]||(e[Du]=!0,Vc("selectionchange",!1,e))}}function Xr(t,e,l,a){switch(vd(e)){case 2:var n=sy;break;case 8:n=ry;break;default:n=cf}l=n.bind(null,e,l,t),n=void 0,!ri||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(n=!0),a?n!==void 0?t.addEventListener(e,l,{capture:!0,passive:n}):t.addEventListener(e,l,!0):n!==void 0?t.addEventListener(e,l,{passive:n}):t.addEventListener(e,l,!1)}function Kc(t,e,l,a,n){var u=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var c=a.stateNode.containerInfo;if(c===n)break;if(i===4)for(i=a.return;i!==null;){var f=i.tag;if((f===3||f===4)&&i.stateNode.containerInfo===n)return;i=i.return}for(;c!==null;){if(i=Kl(c),i===null)return;if(f=i.tag,f===5||f===6||f===26||f===27){a=u=i;continue t}c=c.parentNode}}a=a.return}wf(function(){var h=u,z=oi(l),A=[];t:{var y=So.get(t);if(y!==void 0){var g=Ln,j=t;switch(t){case"keypress":if(Yn(l)===0)break t;case"keydown":case"keyup":g=Dm;break;case"focusin":j="focus",g=yi;break;case"focusout":j="blur",g=yi;break;case"beforeblur":case"afterblur":g=yi;break;case"click":if(l.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=kf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=gm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Um;break;case vo:case go:case po:g=Sm;break;case bo:g=Bm;break;case"scroll":case"scrollend":g=ym;break;case"wheel":g=Hm;break;case"copy":case"cut":case"paste":g=Tm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Wf;break;case"toggle":case"beforetoggle":g=Ym}var L=(e&4)!==0,ht=!L&&(t==="scroll"||t==="scrollend"),d=L?y!==null?y+"Capture":null:y;L=[];for(var o=h,m;o!==null;){var x=o;if(m=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||m===null||d===null||(x=Ra(o,d),x!=null&&L.push(yn(o,x,m))),ht)break;o=o.return}0<L.length&&(y=new g(y,j,null,l,z),A.push({event:y,listeners:L}))}}if((e&7)===0){t:{if(y=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",y&&l!==fi&&(j=l.relatedTarget||l.fromElement)&&(Kl(j)||j[wl]))break t;if((g||y)&&(y=z.window===z?z:(y=z.ownerDocument)?y.defaultView||y.parentWindow:window,g?(j=l.relatedTarget||l.toElement,g=h,j=j?Kl(j):null,j!==null&&(ht=N(j),L=j.tag,j!==ht||L!==5&&L!==27&&L!==6)&&(j=null)):(g=null,j=h),g!==j)){if(L=kf,x="onMouseLeave",d="onMouseEnter",o="mouse",(t==="pointerout"||t==="pointerover")&&(L=Wf,x="onPointerLeave",d="onPointerEnter",o="pointer"),ht=g==null?y:Ba(g),m=j==null?y:Ba(j),y=new L(x,o+"leave",g,l,z),y.target=ht,y.relatedTarget=m,x=null,Kl(z)===h&&(L=new L(d,o+"enter",j,l,z),L.target=m,L.relatedTarget=ht,x=L),ht=x,g&&j)e:{for(L=qh,d=g,o=j,m=0,x=d;x;x=L(x))m++;x=0;for(var Y=o;Y;Y=L(Y))x++;for(;0<m-x;)d=L(d),m--;for(;0<x-m;)o=L(o),x--;for(;m--;){if(d===o||o!==null&&d===o.alternate){L=d;break e}d=L(d),o=L(o)}L=null}else L=null;g!==null&&Qr(A,y,g,L,!1),j!==null&&ht!==null&&Qr(A,ht,j,L,!0)}}t:{if(y=h?Ba(h):window,g=y.nodeName&&y.nodeName.toLowerCase(),g==="select"||g==="input"&&y.type==="file")var at=no;else if(lo(y))if(uo)at=km;else{at=Km;var q=wm}else g=y.nodeName,!g||g.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?h&&ci(h.elementType)&&(at=no):at=Jm;if(at&&(at=at(t,h))){ao(A,at,l,z);break t}q&&q(t,y,h),t==="focusout"&&h&&y.type==="number"&&h.memoizedProps.value!=null&&ii(y,"number",y.value)}switch(q=h?Ba(h):window,t){case"focusin":(lo(q)||q.contentEditable==="true")&&(ea=q,zi=h,Za=null);break;case"focusout":Za=zi=ea=null;break;case"mousedown":Ti=!0;break;case"contextmenu":case"mouseup":case"dragend":Ti=!1,ho(A,l,z);break;case"selectionchange":if(Wm)break;case"keydown":case"keyup":ho(A,l,z)}var K;if(gi)t:{switch(t){case"compositionstart":var I="onCompositionStart";break t;case"compositionend":I="onCompositionEnd";break t;case"compositionupdate":I="onCompositionUpdate";break t}I=void 0}else ta?to(t,l)&&(I="onCompositionEnd"):t==="keydown"&&l.keyCode===229&&(I="onCompositionStart");I&&(Ff&&l.locale!=="ko"&&(ta||I!=="onCompositionStart"?I==="onCompositionEnd"&&ta&&(K=Kf()):(ll=z,di="value"in ll?ll.value:ll.textContent,ta=!0)),q=Ou(h,I),0<q.length&&(I=new $f(I,t,null,l,z),A.push({event:I,listeners:q}),K?I.data=K:(K=eo(l),K!==null&&(I.data=K)))),(K=Lm?Xm(t,l):Qm(t,l))&&(I=Ou(h,"onBeforeInput"),0<I.length&&(q=new $f("onBeforeInput","beforeinput",null,l,z),A.push({event:q,listeners:I}),q.data=K)),jh(A,t,h,l,z)}Lr(A,e)})}function yn(t,e,l){return{instance:t,listener:e,currentTarget:l}}function Ou(t,e){for(var l=e+"Capture",a=[];t!==null;){var n=t,u=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||u===null||(n=Ra(t,l),n!=null&&a.unshift(yn(t,n,u)),n=Ra(t,e),n!=null&&a.push(yn(t,n,u))),t.tag===3)return a;t=t.return}return[]}function qh(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Qr(t,e,l,a,n){for(var u=e._reactName,i=[];l!==null&&l!==a;){var c=l,f=c.alternate,h=c.stateNode;if(c=c.tag,f!==null&&f===a)break;c!==5&&c!==26&&c!==27||h===null||(f=h,n?(h=Ra(l,u),h!=null&&i.unshift(yn(l,h,f))):n||(h=Ra(l,u),h!=null&&i.push(yn(l,h,f)))),l=l.return}i.length!==0&&t.push({event:e,listeners:i})}var Yh=/\r\n?/g,Gh=/\u0000|\uFFFD/g;function Zr(t){return(typeof t=="string"?t:""+t).replace(Yh,`
`).replace(Gh,"")}function Vr(t,e){return e=Zr(e),Zr(t)===e}function mt(t,e,l,a,n,u){switch(l){case"children":typeof a=="string"?e==="body"||e==="textarea"&&a===""||Fl(t,a):(typeof a=="number"||typeof a=="bigint")&&e!=="body"&&Fl(t,""+a);break;case"className":Bn(t,"class",a);break;case"tabIndex":Bn(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Bn(t,l,a);break;case"style":Zf(t,a,u);break;case"data":if(e!=="object"){Bn(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||l!=="href")){t.removeAttribute(l);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(l);break}a=Hn(""+a),t.setAttribute(l,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(l==="formAction"?(e!=="input"&&mt(t,e,"name",n.name,n,null),mt(t,e,"formEncType",n.formEncType,n,null),mt(t,e,"formMethod",n.formMethod,n,null),mt(t,e,"formTarget",n.formTarget,n,null)):(mt(t,e,"encType",n.encType,n,null),mt(t,e,"method",n.method,n,null),mt(t,e,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(l);break}a=Hn(""+a),t.setAttribute(l,a);break;case"onClick":a!=null&&(t.onclick=qe);break;case"onScroll":a!=null&&F("scroll",t);break;case"onScrollEnd":a!=null&&F("scrollend",t);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(r(60));t.innerHTML=l}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}l=Hn(""+a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(l,""+a):t.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(l,""):t.removeAttribute(l);break;case"capture":case"download":a===!0?t.setAttribute(l,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(l,a):t.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(l,a):t.removeAttribute(l);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(l):t.setAttribute(l,a);break;case"popover":F("beforetoggle",t),F("toggle",t),jn(t,"popover",a);break;case"xlinkActuate":He(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":He(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":He(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":He(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":He(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":He(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":He(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":He(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":He(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":jn(t,"is",a);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=mm.get(l)||l,jn(t,l,a))}}function Jc(t,e,l,a,n,u){switch(l){case"style":Zf(t,a,u);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(r(60));t.innerHTML=l}}break;case"children":typeof a=="string"?Fl(t,a):(typeof a=="number"||typeof a=="bigint")&&Fl(t,""+a);break;case"onScroll":a!=null&&F("scroll",t);break;case"onScrollEnd":a!=null&&F("scrollend",t);break;case"onClick":a!=null&&(t.onclick=qe);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Bf.hasOwnProperty(l))t:{if(l[0]==="o"&&l[1]==="n"&&(n=l.endsWith("Capture"),e=l.slice(2,n?l.length-7:void 0),u=t[It]||null,u=u!=null?u[l]:null,typeof u=="function"&&t.removeEventListener(e,u,n),typeof a=="function")){typeof u!="function"&&u!==null&&(l in t?t[l]=null:t.hasAttribute(l)&&t.removeAttribute(l)),t.addEventListener(e,a,n);break t}l in t?t[l]=a:a===!0?t.setAttribute(l,""):jn(t,l,a)}}}function Kt(t,e,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":F("error",t),F("load",t);var a=!1,n=!1,u;for(u in l)if(l.hasOwnProperty(u)){var i=l[u];if(i!=null)switch(u){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:mt(t,e,u,i,l,null)}}n&&mt(t,e,"srcSet",l.srcSet,l,null),a&&mt(t,e,"src",l.src,l,null);return;case"input":F("invalid",t);var c=u=i=n=null,f=null,h=null;for(a in l)if(l.hasOwnProperty(a)){var z=l[a];if(z!=null)switch(a){case"name":n=z;break;case"type":i=z;break;case"checked":f=z;break;case"defaultChecked":h=z;break;case"value":u=z;break;case"defaultValue":c=z;break;case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(r(137,e));break;default:mt(t,e,a,z,l,null)}}Gf(t,u,c,f,h,i,n,!1);return;case"select":F("invalid",t),a=i=u=null;for(n in l)if(l.hasOwnProperty(n)&&(c=l[n],c!=null))switch(n){case"value":u=c;break;case"defaultValue":i=c;break;case"multiple":a=c;default:mt(t,e,n,c,l,null)}e=u,l=i,t.multiple=!!a,e!=null?Wl(t,!!a,e,!1):l!=null&&Wl(t,!!a,l,!0);return;case"textarea":F("invalid",t),u=n=a=null;for(i in l)if(l.hasOwnProperty(i)&&(c=l[i],c!=null))switch(i){case"value":a=c;break;case"defaultValue":n=c;break;case"children":u=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:mt(t,e,i,c,l,null)}Xf(t,a,n,u);return;case"option":for(f in l)l.hasOwnProperty(f)&&(a=l[f],a!=null)&&(f==="selected"?t.selected=a&&typeof a!="function"&&typeof a!="symbol":mt(t,e,f,a,l,null));return;case"dialog":F("beforetoggle",t),F("toggle",t),F("cancel",t),F("close",t);break;case"iframe":case"object":F("load",t);break;case"video":case"audio":for(a=0;a<hn.length;a++)F(hn[a],t);break;case"image":F("error",t),F("load",t);break;case"details":F("toggle",t);break;case"embed":case"source":case"link":F("error",t),F("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(h in l)if(l.hasOwnProperty(h)&&(a=l[h],a!=null))switch(h){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:mt(t,e,h,a,l,null)}return;default:if(ci(e)){for(z in l)l.hasOwnProperty(z)&&(a=l[z],a!==void 0&&Jc(t,e,z,a,l,void 0));return}}for(c in l)l.hasOwnProperty(c)&&(a=l[c],a!=null&&mt(t,e,c,a,l,null))}function Lh(t,e,l,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,u=null,i=null,c=null,f=null,h=null,z=null;for(g in l){var A=l[g];if(l.hasOwnProperty(g)&&A!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":f=A;default:a.hasOwnProperty(g)||mt(t,e,g,null,a,A)}}for(var y in a){var g=a[y];if(A=l[y],a.hasOwnProperty(y)&&(g!=null||A!=null))switch(y){case"type":u=g;break;case"name":n=g;break;case"checked":h=g;break;case"defaultChecked":z=g;break;case"value":i=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(r(137,e));break;default:g!==A&&mt(t,e,y,g,a,A)}}ui(t,i,c,f,h,z,u,n);return;case"select":g=i=c=y=null;for(u in l)if(f=l[u],l.hasOwnProperty(u)&&f!=null)switch(u){case"value":break;case"multiple":g=f;default:a.hasOwnProperty(u)||mt(t,e,u,null,a,f)}for(n in a)if(u=a[n],f=l[n],a.hasOwnProperty(n)&&(u!=null||f!=null))switch(n){case"value":y=u;break;case"defaultValue":c=u;break;case"multiple":i=u;default:u!==f&&mt(t,e,n,u,a,f)}e=c,l=i,a=g,y!=null?Wl(t,!!l,y,!1):!!a!=!!l&&(e!=null?Wl(t,!!l,e,!0):Wl(t,!!l,l?[]:"",!1));return;case"textarea":g=y=null;for(c in l)if(n=l[c],l.hasOwnProperty(c)&&n!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:mt(t,e,c,null,a,n)}for(i in a)if(n=a[i],u=l[i],a.hasOwnProperty(i)&&(n!=null||u!=null))switch(i){case"value":y=n;break;case"defaultValue":g=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(r(91));break;default:n!==u&&mt(t,e,i,n,a,u)}Lf(t,y,g);return;case"option":for(var j in l)y=l[j],l.hasOwnProperty(j)&&y!=null&&!a.hasOwnProperty(j)&&(j==="selected"?t.selected=!1:mt(t,e,j,null,a,y));for(f in a)y=a[f],g=l[f],a.hasOwnProperty(f)&&y!==g&&(y!=null||g!=null)&&(f==="selected"?t.selected=y&&typeof y!="function"&&typeof y!="symbol":mt(t,e,f,y,a,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var L in l)y=l[L],l.hasOwnProperty(L)&&y!=null&&!a.hasOwnProperty(L)&&mt(t,e,L,null,a,y);for(h in a)if(y=a[h],g=l[h],a.hasOwnProperty(h)&&y!==g&&(y!=null||g!=null))switch(h){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(r(137,e));break;default:mt(t,e,h,y,a,g)}return;default:if(ci(e)){for(var ht in l)y=l[ht],l.hasOwnProperty(ht)&&y!==void 0&&!a.hasOwnProperty(ht)&&Jc(t,e,ht,void 0,a,y);for(z in a)y=a[z],g=l[z],!a.hasOwnProperty(z)||y===g||y===void 0&&g===void 0||Jc(t,e,z,y,a,g);return}}for(var d in l)y=l[d],l.hasOwnProperty(d)&&y!=null&&!a.hasOwnProperty(d)&&mt(t,e,d,null,a,y);for(A in a)y=a[A],g=l[A],!a.hasOwnProperty(A)||y===g||y==null&&g==null||mt(t,e,A,y,a,g)}function wr(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Xh(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,l=performance.getEntriesByType("resource"),a=0;a<l.length;a++){var n=l[a],u=n.transferSize,i=n.initiatorType,c=n.duration;if(u&&c&&wr(i)){for(i=0,c=n.responseEnd,a+=1;a<l.length;a++){var f=l[a],h=f.startTime;if(h>c)break;var z=f.transferSize,A=f.initiatorType;z&&wr(A)&&(f=f.responseEnd,i+=z*(f<c?1:(c-h)/(f-h)))}if(--a,e+=8*(u+i)/(n.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var kc=null,$c=null;function Nu(t){return t.nodeType===9?t:t.ownerDocument}function Kr(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Jr(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Wc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Fc=null;function Qh(){var t=window.event;return t&&t.type==="popstate"?t===Fc?!1:(Fc=t,!0):(Fc=null,!1)}var kr=typeof setTimeout=="function"?setTimeout:void 0,Zh=typeof clearTimeout=="function"?clearTimeout:void 0,$r=typeof Promise=="function"?Promise:void 0,Vh=typeof queueMicrotask=="function"?queueMicrotask:typeof $r<"u"?function(t){return $r.resolve(null).then(t).catch(wh)}:kr;function wh(t){setTimeout(function(){throw t})}function bl(t){return t==="head"}function Wr(t,e){var l=e,a=0;do{var n=l.nextSibling;if(t.removeChild(l),n&&n.nodeType===8)if(l=n.data,l==="/$"||l==="/&"){if(a===0){t.removeChild(n),_a(e);return}a--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")a++;else if(l==="html")vn(t.ownerDocument.documentElement);else if(l==="head"){l=t.ownerDocument.head,vn(l);for(var u=l.firstChild;u;){var i=u.nextSibling,c=u.nodeName;u[ja]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&u.rel.toLowerCase()==="stylesheet"||l.removeChild(u),u=i}}else l==="body"&&vn(t.ownerDocument.body);l=n}while(l);_a(e)}function Fr(t,e){var l=t;t=0;do{var a=l.nextSibling;if(l.nodeType===1?e?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(e?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),a&&a.nodeType===8)if(l=a.data,l==="/$"){if(t===0)break;t--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||t++;l=a}while(l)}function Pc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var l=e;switch(e=e.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Pc(l),ai(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}t.removeChild(l)}}function Kh(t,e,l,a){for(;t.nodeType===1;){var n=l;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[ja])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Me(t.nextSibling),t===null)break}return null}function Jh(t,e,l){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!l||(t=Me(t.nextSibling),t===null))return null;return t}function Pr(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Me(t.nextSibling),t===null))return null;return t}function Ic(t){return t.data==="$?"||t.data==="$~"}function tf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function kh(t,e){var l=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||l.readyState!=="loading")e();else{var a=function(){e(),l.removeEventListener("DOMContentLoaded",a)};l.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function Me(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var ef=null;function Ir(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var l=t.data;if(l==="/$"||l==="/&"){if(e===0)return Me(t.nextSibling);e--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||e++}t=t.nextSibling}return null}function td(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var l=t.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(e===0)return t;e--}else l!=="/$"&&l!=="/&"||e++}t=t.previousSibling}return null}function ed(t,e,l){switch(e=Nu(l),t){case"html":if(t=e.documentElement,!t)throw Error(r(452));return t;case"head":if(t=e.head,!t)throw Error(r(453));return t;case"body":if(t=e.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function vn(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ai(t)}var _e=new Map,ld=new Set;function Uu(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ie=D.d;D.d={f:$h,r:Wh,D:Fh,C:Ph,L:Ih,m:ty,X:ly,S:ey,M:ay};function $h(){var t=Ie.f(),e=xu();return t||e}function Wh(t){var e=Jl(t);e!==null&&e.tag===5&&e.type==="form"?bs(e):Ie.r(t)}var Ea=typeof document>"u"?null:document;function ad(t,e,l){var a=Ea;if(a&&typeof e=="string"&&e){var n=Se(e);n='link[rel="'+t+'"][href="'+n+'"]',typeof l=="string"&&(n+='[crossorigin="'+l+'"]'),ld.has(n)||(ld.add(n),t={rel:t,crossOrigin:l,href:e},a.querySelector(n)===null&&(e=a.createElement("link"),Kt(e,"link",t),Gt(e),a.head.appendChild(e)))}}function Fh(t){Ie.D(t),ad("dns-prefetch",t,null)}function Ph(t,e){Ie.C(t,e),ad("preconnect",t,e)}function Ih(t,e,l){Ie.L(t,e,l);var a=Ea;if(a&&t&&e){var n='link[rel="preload"][as="'+Se(e)+'"]';e==="image"&&l&&l.imageSrcSet?(n+='[imagesrcset="'+Se(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(n+='[imagesizes="'+Se(l.imageSizes)+'"]')):n+='[href="'+Se(t)+'"]';var u=n;switch(e){case"style":u=Ca(t);break;case"script":u=Ma(t)}_e.has(u)||(t=B({rel:"preload",href:e==="image"&&l&&l.imageSrcSet?void 0:t,as:e},l),_e.set(u,t),a.querySelector(n)!==null||e==="style"&&a.querySelector(gn(u))||e==="script"&&a.querySelector(pn(u))||(e=a.createElement("link"),Kt(e,"link",t),Gt(e),a.head.appendChild(e)))}}function ty(t,e){Ie.m(t,e);var l=Ea;if(l&&t){var a=e&&typeof e.as=="string"?e.as:"script",n='link[rel="modulepreload"][as="'+Se(a)+'"][href="'+Se(t)+'"]',u=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ma(t)}if(!_e.has(u)&&(t=B({rel:"modulepreload",href:t},e),_e.set(u,t),l.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(pn(u)))return}a=l.createElement("link"),Kt(a,"link",t),Gt(a),l.head.appendChild(a)}}}function ey(t,e,l){Ie.S(t,e,l);var a=Ea;if(a&&t){var n=kl(a).hoistableStyles,u=Ca(t);e=e||"default";var i=n.get(u);if(!i){var c={loading:0,preload:null};if(i=a.querySelector(gn(u)))c.loading=5;else{t=B({rel:"stylesheet",href:t,"data-precedence":e},l),(l=_e.get(u))&&lf(t,l);var f=i=a.createElement("link");Gt(f),Kt(f,"link",t),f._p=new Promise(function(h,z){f.onload=h,f.onerror=z}),f.addEventListener("load",function(){c.loading|=1}),f.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ju(i,e,a)}i={type:"stylesheet",instance:i,count:1,state:c},n.set(u,i)}}}function ly(t,e){Ie.X(t,e);var l=Ea;if(l&&t){var a=kl(l).hoistableScripts,n=Ma(t),u=a.get(n);u||(u=l.querySelector(pn(n)),u||(t=B({src:t,async:!0},e),(e=_e.get(n))&&af(t,e),u=l.createElement("script"),Gt(u),Kt(u,"link",t),l.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(n,u))}}function ay(t,e){Ie.M(t,e);var l=Ea;if(l&&t){var a=kl(l).hoistableScripts,n=Ma(t),u=a.get(n);u||(u=l.querySelector(pn(n)),u||(t=B({src:t,async:!0,type:"module"},e),(e=_e.get(n))&&af(t,e),u=l.createElement("script"),Gt(u),Kt(u,"link",t),l.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(n,u))}}function nd(t,e,l,a){var n=(n=$.current)?Uu(n):null;if(!n)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(e=Ca(l.href),l=kl(n).hoistableStyles,a=l.get(e),a||(a={type:"style",instance:null,count:0,state:null},l.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){t=Ca(l.href);var u=kl(n).hoistableStyles,i=u.get(t);if(i||(n=n.ownerDocument||n,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,i),(u=n.querySelector(gn(t)))&&!u._p&&(i.instance=u,i.state.loading=5),_e.has(t)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},_e.set(t,l),u||ny(n,t,l,i.state))),e&&a===null)throw Error(r(528,""));return i}if(e&&a!==null)throw Error(r(529,""));return null;case"script":return e=l.async,l=l.src,typeof l=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Ma(l),l=kl(n).hoistableScripts,a=l.get(e),a||(a={type:"script",instance:null,count:0,state:null},l.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ca(t){return'href="'+Se(t)+'"'}function gn(t){return'link[rel="stylesheet"]['+t+"]"}function ud(t){return B({},t,{"data-precedence":t.precedence,precedence:null})}function ny(t,e,l,a){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=t.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),Kt(e,"link",l),Gt(e),t.head.appendChild(e))}function Ma(t){return'[src="'+Se(t)+'"]'}function pn(t){return"script[async]"+t}function id(t,e,l){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+Se(l.href)+'"]');if(a)return e.instance=a,Gt(a),a;var n=B({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),Gt(a),Kt(a,"style",n),ju(a,l.precedence,t),e.instance=a;case"stylesheet":n=Ca(l.href);var u=t.querySelector(gn(n));if(u)return e.state.loading|=4,e.instance=u,Gt(u),u;a=ud(l),(n=_e.get(n))&&lf(a,n),u=(t.ownerDocument||t).createElement("link"),Gt(u);var i=u;return i._p=new Promise(function(c,f){i.onload=c,i.onerror=f}),Kt(u,"link",a),e.state.loading|=4,ju(u,l.precedence,t),e.instance=u;case"script":return u=Ma(l.src),(n=t.querySelector(pn(u)))?(e.instance=n,Gt(n),n):(a=l,(n=_e.get(u))&&(a=B({},l),af(a,n)),t=t.ownerDocument||t,n=t.createElement("script"),Gt(n),Kt(n,"link",a),t.head.appendChild(n),e.instance=n);case"void":return null;default:throw Error(r(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,ju(a,l.precedence,t));return e.instance}function ju(t,e,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,u=n,i=0;i<a.length;i++){var c=a[i];if(c.dataset.precedence===e)u=c;else if(u!==n)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=l.nodeType===9?l.head:l,e.insertBefore(t,e.firstChild))}function lf(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function af(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Bu=null;function cd(t,e,l){if(Bu===null){var a=new Map,n=Bu=new Map;n.set(l,a)}else n=Bu,a=n.get(l),a||(a=new Map,n.set(l,a));if(a.has(t))return a;for(a.set(t,null),l=l.getElementsByTagName(t),n=0;n<l.length;n++){var u=l[n];if(!(u[ja]||u[Qt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var i=u.getAttribute(e)||"";i=t+i;var c=a.get(i);c?c.push(u):a.set(i,[u])}}return a}function fd(t,e,l){t=t.ownerDocument||t,t.head.insertBefore(l,e==="title"?t.querySelector("head > title"):null)}function uy(t,e,l){if(l===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function od(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function iy(t,e,l,a){if(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var n=Ca(a.href),u=e.querySelector(gn(n));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Ru.bind(t),e.then(t,t)),l.state.loading|=4,l.instance=u,Gt(u);return}u=e.ownerDocument||e,a=ud(a),(n=_e.get(n))&&lf(a,n),u=u.createElement("link"),Gt(u);var i=u;i._p=new Promise(function(c,f){i.onload=c,i.onerror=f}),Kt(u,"link",a),l.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(l,e),(e=l.state.preload)&&(l.state.loading&3)===0&&(t.count++,l=Ru.bind(t),e.addEventListener("load",l),e.addEventListener("error",l))}}var nf=0;function cy(t,e){return t.stylesheets&&t.count===0&&qu(t,t.stylesheets),0<t.count||0<t.imgCount?function(l){var a=setTimeout(function(){if(t.stylesheets&&qu(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&nf===0&&(nf=62500*Xh());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&qu(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>nf?50:800)+e);return t.unsuspend=l,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Ru(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)qu(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Hu=null;function qu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,e.forEach(fy,t),Hu=null,Ru.call(t))}function fy(t,e){if(!(e.state.loading&4)){var l=Hu.get(t);if(l)var a=l.get(null);else{l=new Map,Hu.set(t,l);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<n.length;u++){var i=n[u];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(l.set(i.dataset.precedence,i),a=i)}a&&l.set(null,a)}n=e.instance,i=n.getAttribute("data-precedence"),u=l.get(i)||a,u===a&&l.set(null,n),l.set(i,n),this.count++,a=Ru.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),u?u.parentNode.insertBefore(n,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),e.state.loading|=4}}var bn={$$typeof:Rt,Provider:null,Consumer:null,_currentValue:X,_currentValue2:X,_threadCount:0};function oy(t,e,l,a,n,u,i,c,f){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Iu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Iu(0),this.hiddenUpdates=Iu(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.incompleteTransitions=new Map}function sd(t,e,l,a,n,u,i,c,f,h,z,A){return t=new oy(t,e,l,i,f,h,z,A,c),e=1,u===!0&&(e|=24),u=de(3,null,null,e),t.current=u,u.stateNode=t,e=qi(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:a,isDehydrated:l,cache:e},Xi(u),t}function rd(t){return t?(t=na,t):na}function dd(t,e,l,a,n,u){n=rd(n),a.context===null?a.context=n:a.pendingContext=n,a=fl(e),a.payload={element:l},u=u===void 0?null:u,u!==null&&(a.callback=u),l=ol(t,a,e),l!==null&&(ue(l,t,e),Wa(l,t,e))}function md(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var l=t.retryLane;t.retryLane=l!==0&&l<e?l:e}}function uf(t,e){md(t,e),(t=t.alternate)&&md(t,e)}function hd(t){if(t.tag===13||t.tag===31){var e=Ul(t,67108864);e!==null&&ue(e,t,67108864),uf(t,67108864)}}function yd(t){if(t.tag===13||t.tag===31){var e=ge();e=ti(e);var l=Ul(t,e);l!==null&&ue(l,t,e),uf(t,e)}}var Yu=!0;function sy(t,e,l,a){var n=T.T;T.T=null;var u=D.p;try{D.p=2,cf(t,e,l,a)}finally{D.p=u,T.T=n}}function ry(t,e,l,a){var n=T.T;T.T=null;var u=D.p;try{D.p=8,cf(t,e,l,a)}finally{D.p=u,T.T=n}}function cf(t,e,l,a){if(Yu){var n=ff(a);if(n===null)Kc(t,e,a,Gu,l),gd(t,a);else if(my(n,t,e,l,a))a.stopPropagation();else if(gd(t,a),e&4&&-1<dy.indexOf(t)){for(;n!==null;){var u=Jl(n);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=Ml(u.pendingLanes);if(i!==0){var c=u;for(c.pendingLanes|=2,c.entangledLanes|=2;i;){var f=1<<31-se(i);c.entanglements[1]|=f,i&=~f}Re(u),(it&6)===0&&(zu=fe()+500,mn(0))}}break;case 31:case 13:c=Ul(u,2),c!==null&&ue(c,u,2),xu(),uf(u,2)}if(u=ff(a),u===null&&Kc(t,e,a,Gu,l),u===n)break;n=u}n!==null&&a.stopPropagation()}else Kc(t,e,a,null,l)}}function ff(t){return t=oi(t),of(t)}var Gu=null;function of(t){if(Gu=null,t=Kl(t),t!==null){var e=N(t);if(e===null)t=null;else{var l=e.tag;if(l===13){if(t=H(e),t!==null)return t;t=null}else if(l===31){if(t=U(e),t!==null)return t;t=null}else if(l===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Gu=t,null}function vd(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Fd()){case xf:return 2;case Af:return 8;case _n:case Pd:return 32;case Ef:return 268435456;default:return 32}default:return 32}}var sf=!1,Sl=null,zl=null,Tl=null,Sn=new Map,zn=new Map,xl=[],dy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gd(t,e){switch(t){case"focusin":case"focusout":Sl=null;break;case"dragenter":case"dragleave":zl=null;break;case"mouseover":case"mouseout":Tl=null;break;case"pointerover":case"pointerout":Sn.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":zn.delete(e.pointerId)}}function Tn(t,e,l,a,n,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:l,eventSystemFlags:a,nativeEvent:u,targetContainers:[n]},e!==null&&(e=Jl(e),e!==null&&hd(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,n!==null&&e.indexOf(n)===-1&&e.push(n),t)}function my(t,e,l,a,n){switch(e){case"focusin":return Sl=Tn(Sl,t,e,l,a,n),!0;case"dragenter":return zl=Tn(zl,t,e,l,a,n),!0;case"mouseover":return Tl=Tn(Tl,t,e,l,a,n),!0;case"pointerover":var u=n.pointerId;return Sn.set(u,Tn(Sn.get(u)||null,t,e,l,a,n)),!0;case"gotpointercapture":return u=n.pointerId,zn.set(u,Tn(zn.get(u)||null,t,e,l,a,n)),!0}return!1}function pd(t){var e=Kl(t.target);if(e!==null){var l=N(e);if(l!==null){if(e=l.tag,e===13){if(e=H(l),e!==null){t.blockedOn=e,Nf(t.priority,function(){yd(l)});return}}else if(e===31){if(e=U(l),e!==null){t.blockedOn=e,Nf(t.priority,function(){yd(l)});return}}else if(e===3&&l.stateNode.current.memoizedState.isDehydrated){t.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Lu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var l=ff(t.nativeEvent);if(l===null){l=t.nativeEvent;var a=new l.constructor(l.type,l);fi=a,l.target.dispatchEvent(a),fi=null}else return e=Jl(l),e!==null&&hd(e),t.blockedOn=l,!1;e.shift()}return!0}function bd(t,e,l){Lu(t)&&l.delete(e)}function hy(){sf=!1,Sl!==null&&Lu(Sl)&&(Sl=null),zl!==null&&Lu(zl)&&(zl=null),Tl!==null&&Lu(Tl)&&(Tl=null),Sn.forEach(bd),zn.forEach(bd)}function Xu(t,e){t.blockedOn===e&&(t.blockedOn=null,sf||(sf=!0,v.unstable_scheduleCallback(v.unstable_NormalPriority,hy)))}var Qu=null;function Sd(t){Qu!==t&&(Qu=t,v.unstable_scheduleCallback(v.unstable_NormalPriority,function(){Qu===t&&(Qu=null);for(var e=0;e<t.length;e+=3){var l=t[e],a=t[e+1],n=t[e+2];if(typeof a!="function"){if(of(a||l)===null)continue;break}var u=Jl(l);u!==null&&(t.splice(e,3),e-=3,cc(u,{pending:!0,data:n,method:l.method,action:a},a,n))}}))}function _a(t){function e(f){return Xu(f,t)}Sl!==null&&Xu(Sl,t),zl!==null&&Xu(zl,t),Tl!==null&&Xu(Tl,t),Sn.forEach(e),zn.forEach(e);for(var l=0;l<xl.length;l++){var a=xl[l];a.blockedOn===t&&(a.blockedOn=null)}for(;0<xl.length&&(l=xl[0],l.blockedOn===null);)pd(l),l.blockedOn===null&&xl.shift();if(l=(t.ownerDocument||t).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var n=l[a],u=l[a+1],i=n[It]||null;if(typeof u=="function")i||Sd(l);else if(i){var c=null;if(u&&u.hasAttribute("formAction")){if(n=u,i=u[It]||null)c=i.formAction;else if(of(n)!==null)continue}else c=i.action;typeof c=="function"?l[a+1]=c:(l.splice(a,3),a-=3),Sd(l)}}}function zd(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(i){return n=i})},focusReset:"manual",scroll:"manual"})}function e(){n!==null&&(n(),n=null),a||setTimeout(l,20)}function l(){if(!a&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),n!==null&&(n(),n=null)}}}function rf(t){this._internalRoot=t}Zu.prototype.render=rf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(r(409));var l=e.current,a=ge();dd(l,a,t,e,null,null)},Zu.prototype.unmount=rf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;dd(t.current,2,null,t,null,null),xu(),e[wl]=null}};function Zu(t){this._internalRoot=t}Zu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Of();t={blockedOn:null,target:t,priority:e};for(var l=0;l<xl.length&&e!==0&&e<xl[l].priority;l++);xl.splice(l,0,t),l===0&&pd(t)}};var Td=p.version;if(Td!=="19.2.3")throw Error(r(527,Td,"19.2.3"));D.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=b(e),t=t!==null?G(t):null,t=t===null?null:t.stateNode,t};var yy={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:T,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vu.isDisabled&&Vu.supportsFiber)try{Oa=Vu.inject(yy),oe=Vu}catch{}}return An.createRoot=function(t,e){if(!C(t))throw Error(r(299));var l=!1,a="",n=Ds,u=Os,i=Ns;return e!=null&&(e.unstable_strictMode===!0&&(l=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=sd(t,1,!1,null,null,l,a,null,n,u,i,zd),t[wl]=e.current,wc(t),new rf(e)},An.hydrateRoot=function(t,e,l){if(!C(t))throw Error(r(299));var a=!1,n="",u=Ds,i=Os,c=Ns,f=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(n=l.identifierPrefix),l.onUncaughtError!==void 0&&(u=l.onUncaughtError),l.onCaughtError!==void 0&&(i=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.formState!==void 0&&(f=l.formState)),e=sd(t,1,!0,e,l??null,a,n,f,u,i,c,zd),e.context=rd(null),l=e.current,a=ge(),a=ti(a),n=fl(a),n.callback=null,ol(l,n,a),l=a,e.current.lanes=l,Ua(e,l),Re(e),t[wl]=e.current,wc(t),new Zu(e)},An.version="19.2.3",An}var jd;function My(){if(jd)return hf.exports;jd=1;function v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v)}catch(p){console.error(p)}}return v(),hf.exports=Cy(),hf.exports}var _y=My();const Gd=(...v)=>v.filter((p,_,r)=>!!p&&p.trim()!==""&&r.indexOf(p)===_).join(" ").trim();const Dy=v=>v.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();const Oy=v=>v.replace(/^([A-Z])|[\s-_]+(\w)/g,(p,_,r)=>r?r.toUpperCase():_.toLowerCase());const Bd=v=>{const p=Oy(v);return p.charAt(0).toUpperCase()+p.slice(1)};var Ny={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Uy=v=>{for(const p in v)if(p.startsWith("aria-")||p==="role"||p==="title")return!0;return!1};const jy=xt.forwardRef(({color:v="currentColor",size:p=24,strokeWidth:_=2,absoluteStrokeWidth:r,className:C="",children:N,iconNode:H,...U},M)=>xt.createElement("svg",{ref:M,...Ny,width:p,height:p,stroke:v,strokeWidth:r?Number(_)*24/Number(p):_,className:Gd("lucide",C),...!N&&!Uy(U)&&{"aria-hidden":"true"},...U},[...H.map(([b,G])=>xt.createElement(b,G)),...Array.isArray(N)?N:[N]]));const St=(v,p)=>{const _=xt.forwardRef(({className:r,...C},N)=>xt.createElement(jy,{ref:N,iconNode:p,className:Gd(`lucide-${Dy(Bd(v))}`,`lucide-${v}`,r),...C}));return _.displayName=Bd(v),_};const By=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],wu=St("arrow-right",By);const Ry=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Ld=St("arrow-up-right",Ry);const Hy=[["path",{d:"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2",key:"1ah6g2"}],["rect",{x:"14",y:"2",width:"8",height:"8",rx:"1",key:"88lufb"}]],Xd=St("blocks",Hy);const qy=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Yy=St("camera",qy);const Gy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ly=St("check",Gy);const Xy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Qy=St("circle-check",Xy);const Zy=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]],Vy=St("command",Zy);const wy=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],Ky=St("corner-down-left",wy);const Jy=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],ky=St("ellipsis",Jy);const $y=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Wy=St("github",$y);const Fy=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],Py=St("image-plus",Fy);const Iy=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],t0=St("layout-grid",Iy);const e0=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],l0=St("menu",e0);const a0=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],n0=St("monitor",a0);const u0=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],i0=St("moon",u0);const c0=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]],f0=St("mouse-pointer-2",c0);const o0=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}]],s0=St("panel-right",o0);const r0=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M21 9H3",key:"1338ky"}],["path",{d:"M21 15H3",key:"9uk58r"}]],d0=St("rows-3",r0);const m0=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],bf=St("search",m0);const h0=[["path",{d:"M2 20h.01",key:"4haj6o"}],["path",{d:"M7 20v-4",key:"j294jx"}],["path",{d:"M12 20v-8",key:"i3yub9"}],["path",{d:"M17 20V8",key:"1tkaf5"}],["path",{d:"M22 4v16",key:"sih9yq"}]],y0=St("signal",h0);const v0=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z",key:"xwnzip"}],["path",{d:"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6",key:"14rsvq"}]],g0=St("square-mouse-pointer",v0);const p0=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],b0=St("star",p0);const S0=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],z0=St("sun",S0);const T0=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Qd=St("x",T0),Ku=[],Cn=["通用组件","业务演示","设计规范"],ie=(v,p,_)=>{for(const r of _.trim().split(`
`)){const[C,N,H,U,M,b,G,B,k,ct]=r.split("|");Ku.push({id:C,title:N,name:H,demo:U,text:M,en:b,intro:G,group:p,section:Cn[v],flag:B,range:k,pick:ct})}};ie(0,"按钮与操作",`
action-button|操作按钮|Button|Action|确认|Confirm|用一组主次分明的按钮，让用户确认或取消当前操作。|禁用按钮||主要,次要,危险
process-pill|流程操作按钮|ProcessButton|Pill|继续|Continue|用于继续登录、注册等分步流程，可切换禁用状态。|禁用按钮
home-primary-button|首页主功能按钮|HomePrimaryButton|Home|派对|Party|用图标和文字标记首页的主要入口。|禁用按钮
close-button|关闭按钮|CloseButton|Close|关闭|Close|收起当前浮层，保留下方页面的操作上下文。|禁用按钮
sidebar-icon-button|侧边栏图标按钮|SidebarIconButton|SideButton|更多|More|在紧凑的侧边栏中提供单个操作。|禁用按钮||更多,返回,移除,关闭
`);ie(0,"反馈与弹窗",`
confirmation|确认弹窗|Dialog|Confirm|确定要离开派对吗？|Leave the party?|需要用户在继续和取消之间作出选择时使用。|玻璃材质
confirmation-three|三按钮确认|ThreeActionDialog|Confirm|如何处理更改？|Save changes?|在取消和保存之外增加一个明确的危险操作。|玻璃材质
confirmation-two-line|双行标题|Dialog|Confirm|离开后将断开连接，\\n确定要继续吗？|Disconnect now?\\nYour session will end.|在语义停顿处主动换行，检查较长标题的视觉层级。|玻璃材质
confirmation-single-line-body|标题与单行正文|Dialog|Confirm|删除这张照片？|Delete this photo?|用简短正文说明操作的后果。|玻璃材质
confirmation-multiline-body|标题与多行正文|Dialog|Confirm|结束派对？|End the party?|预览包含多行补充说明的确认弹窗。|玻璃材质
confirmation-connection-lost|连接中断|Dialog|Confirm|连接已中断|Connection lost|展示连接异常，用户可选择退出或重试。|玻璃材质
status-artwork|状态插图|StatusArtwork|Artwork|请注意|Attention|用图形补充状态提示，文字同时提供可读信息。||插图尺寸
toast-text|文字提示|Toast|Notice|保存成功|Saved|在操作后短暂展示反馈，不打断用户当前流程。|玻璃材质
toast-icon|图标提示|Toast|Notice|已加入收藏|Added to favorites|在提示前附加图标，强调操作结果。|玻璃材质
toast-undo|撤销提示|Toast|Notice|照片已移除|Photo removed|在短暂提示中提供一次反向操作。|玻璃材质
`);ie(0,"切换与选择",`
liquid-glass-switch|液态玻璃开关|LiquidGlassSwitch|Toggle|显示网络延迟|Show latency|点击或拖动滑块，在两种状态间切换。|初始开启||液态玻璃,基础样式
segmented-tabs|分段标签|SegmentedTabs|Tabs|使用条款|Terms of use|在两块相关内容间切换，支持方向键导航。|玻璃材质
selection-ring|容器选中态|SelectionRing|Select|选择风景|Select view|通过外圈标识选中项，试试键盘左右方向键。||初始选中
vertical-scrollbar|液态玻璃滚动条|Scrollbar|Scroll|播放列表|Playlist|拖动或滚动列表，跟踪内容在视口中的位置。||列表长度
party-lobby-refresh|下拉刷新|PullToRefresh|Scroll|派对列表|Party list|在列表顶部下拉后松开，查看刷新、更新和复位状态。||列表长度
`);ie(0,"侧边栏",`
member-avatar|成员头像|MemberAvatar|Avatar|成员|Member|在列表和卡片里展示成员的形象。|大尺寸||小熊,白猫,狐狸,小狗
compact-sidebar-member-list|成员列表|MemberSidebar|Members|家庭成员|Members|查看成员、打开更多操作或左滑移除。|玻璃材质||右侧,左侧
compact-sidebar-member-grid|成员网格|MemberSidebar|Members|派对成员|Party members|使用网格排列头像，提高可见成员数量。|玻璃材质||右侧,左侧
compact-sidebar-settings|设置侧边栏|SettingsSidebar|Settings|设置|Settings|将开关和二级导航按功能分组。|玻璃材质||右侧,左侧
`);ie(0,"登录控件",`
process-provider|第三方登录按钮|ProviderButton|Provider|使用邮箱登录|Use email|显示登录方式，点击仅在当前页面反馈。|禁用按钮
process-input|带发送按钮的输入框|ProcessInput|Input|hello@example.com|hello@example.com|输入邮箱地址并回车提交。示例不会发送邮件。|提交中
process-code-field|验证码输入格|CodeField|Code|2408|2408|点击数字格进入输入状态，支持输入和粘贴。|错误状态
process-consent|协议勾选框|AgreementCheckbox|Consent|Zoooo|Zoooo|在登录前展示协议及独立的确认选项。|初始勾选
`);ie(0,"派对",`
party-lobby-tabs|大厅标签|PartyTabs|PartyTabsDemo|大厅|Lobby|在公开大厅、已加入和历史记录之间切换。
party-room-badges|状态标签|PartyBadge|Badges|等待中|Waiting|用颜色和短文本区分派对房状态，适用于大厅卡片和历史列表。|||全部状态,等待中,进行中,我创建的,收到邀请,最近加入,私密
party-room-indicators|房间指标|RoomCapacity|Indicators|房间人数|Capacity|用容量与信号强度快速传达房间状况。|弱信号|在线人数
party-lobby-actions|大厅操作按钮|PartyAction|LobbyActions|创建|Create|返回、浏览历史或创建新派对。|禁用按钮
`);ie(0,"照片与媒体",`
album-add-button|添加照片按钮|AlbumAddButton|AlbumAdd|添加照片|Add photo|点击收纳态按钮展开，再点击模拟添加照片。|收纳状态
photo-thumbnail|照片缩略图|PhotoThumbnail|Thumbnail|海岸|Coast|点击照片切换选中边框。|初始选中||晴空,落日,森林,夜色
photo-print|可翻面照片|PhotoPrint|Print|蔚蓝海岸|Azure coast|点击照片翻转，查看拍摄地点和日期。|开启动画||晴空,落日,森林,夜色
photo-frame-wheel|相框样式滚轮|PhotoFrameWheel|Wheel|相框|Frame|拖动滚轮或点击两侧相框，查看不同装裱效果。|开启动画
`);ie(0,"加载与通知",`
loading-one-line|单行加载提示|LoadingScene|Loading|正在准备派对…|Getting ready…|用单行提示配合加载进度。|加载失败|进度
loading-two-lines|双行加载提示|LoadingScene|Loading|正在准备派对…|Getting ready…|在进度条旁增加一行补充说明。|加载失败|进度
loading-no-copy|无文案加载|LoadingScene|Loading|加载|Loading|仅保留进度和插图，查看最简加载样式。|加载失败|进度
toast-friend-request|好友申请|Toast|Notice|想添加你为好友|Sent a friend request|可直接回应的轻量好友申请。|玻璃材质
toast-friend-request-media|带媒体的好友申请|Toast|Notice|向你发送了一张照片|Shared a photo|在通知内预览图片并处理邀请。|玻璃材质
toast-room-invitation|房间邀请|Toast|Notice|邀请你加入海岸派对|Invited you to a party|在通知内接受或忽略房间邀请。|玻璃材质
`);ie(1,"首页与交互",`
home-layout-profile|个人资料|ProfileAvatar|Account|Momo|Momo|点击头像，在当前画面中展开个人名片。||形象编号
home-layout-shortcuts|快捷功能|Shortcuts|Menu|相册|Album|一组固定在首页边缘的快捷操作入口。||图标尺寸
home-layout-primary|主功能|HomeActions|Menu|派对|Party|将首页与派对入口并排放置。||图标尺寸
home-layout-utilities|辅助功能|Utilities|Menu|拍照|Camera|独立触发拍照和表情操作。||图标尺寸
home-layout-phone|手机|PhoneEntry|Phone|手机|Phone|点击悬浮手机展开或收起快捷操作。
feature-menu-trigger|四点入口|MenuTrigger|Menu|更多|More|点击四点图标打开功能菜单。||图标尺寸
feature-shortcut-tile|功能图标|ShortcutTile|Menu|好友|Friends|带有文字的独立功能入口。||图标尺寸
home-layout|首页功能布局|HomeLayout|Menu|派对|Party|组合头像、快捷功能、拍照和派对操作。||图标尺寸
feature-menu|四点功能菜单|FeatureMenu|Menu|更多|More|展开与收起分组排列的功能菜单。||图标尺寸
nearby-interactions|附近交互选项|NearbyActions|Menu|打招呼|Say hello|点选当前可用的附近互动操作。||图标尺寸
status-picker-motion|状态二级选择|StatusPicker|Menu|选择状态|Choose status|打开二级选择，点击状态并返回。||图标尺寸
`);ie(1,"个人名片",`
user-card-portrait|名片肖像|Portrait|ProfilePiece|Momo|Momo|切换头像查看肖像区域的裁切。||形象编号
user-card-name|昵称|Nickname|ProfilePiece|Momo|Momo|在名片区域预览并编辑昵称。||字号
user-card-id|名片 ID|Identity|ProfilePiece|ZOO123456|ZOO123456|点击编号复制当前 ID。
user-card-avatar-action|形象操作|AvatarAction|ProfilePiece|更换形象|Change avatar|点击切换到下一种形象。||形象编号
user-card|我的名片|ProfileCard|Account|Momo|Momo|编辑昵称、复制编号或切换形象。||形象编号
user-card-edit|编辑昵称|ProfileCard|Account|Momo|Momo|在名片内编辑昵称，按回车保存。||形象编号
user-card-visitor|访客视角|VisitorCard|Visitor|Momo|Momo|以访客身份浏览公开资料，模拟好友申请。||形象编号
user-card-visitor-more|访客操作|VisitorMenu|Visitor|Momo|Momo|展开访客菜单，选择对好友的操作。||形象编号
`);ie(1,"相册与照片墙",`
album-viewer-flow|打开相册查看照片|AlbumViewer|Photos|相册|Album|打开相册并选择照片，点击大图切换详情。||照片数量
photo-wall-flow|照片墙流程|PhotoWall|Photos|照片墙|Photo wall|选择照片、设置相框，再将作品挂上照片墙。||照片数量
photo-wall-crop|裁剪与选框|PhotoCrop|Photos|裁剪与选框|Crop & frame|拖动滑块缩放照片，点击色块更换相框。||照片数量
photo-wall-edit|编辑墙上照片|WallEditor|Photos|编辑照片墙|Edit photo wall|移动、缩放和移除照片，所有变更仅保留在预览中。||照片数量
album-add-scroll|相册|Album|Photos|我的相册|My album|在照片网格中滚动、选择或添加一张示例照片。||照片数量
album-details|相册与照片详情|PhotoDetails|Photos|照片详情|Photo details|切换缩略图并查看当前照片的详情。||照片数量
`);const x0=[["entry","登录入口","Sign in"],["email","邮箱 · 空白","Email"],["email-focus","邮箱 · 唤起键盘","Email focus"],["email-typing","邮箱 · 输入中","Typing email"],["email-ready","邮箱 · 可继续","Email ready"],["code","验证码 · 空白","Verification code"],["code-focus","验证码 · 唤起键盘","Code focus"],["code-typing","验证码 · 输入中","Typing code"],["code-error","验证码 · 验证错误","Invalid code"]];ie(1,"登录流程",x0.map(([v,p])=>"process-login-"+v+"|"+p+"|LoginDialog|Login|Zoooo|Zoooo|演示邮箱登录和验证码流程。使用 123456 通过验证，数据仅在本地处理。|玻璃材质").join(`
`));ie(1,"派对与历史",`
party-room-card|派对房卡片|PartyRoomCard|Room|海岸派对|Coastal party|将封面、房主、状态和人数聚合成可点击的房间入口。||在线人数|等待中,进行中,私密
party-lobby|派对大厅|Lobby|Lobby|大厅|Lobby|在公开大厅与个人派对之间切换，选择房间查看详情。||在线人数
party-my-parties|我的派对|MyParties|Lobby|我的派对|My parties|快速回到自己创建或加入的派对。||在线人数
party-lobby-countdown|解散倒计时|Countdown|Lobby|空房间倒计时|Closing in|预览空房间解散前的倒计时。||剩余秒数
party-history|历史派对|PartyHistory|Lobby|历史派对|History|切换历史记录分组，浏览近期的派对房间。||在线人数
party-history-created|我创建的|CreatedParties|Lobby|我创建的|Created|查看由当前用户发起的派对记录。||在线人数
party-history-invites|收到邀请|Invitations|Lobby|收到邀请|Invited|浏览并点选过去收到的房间邀请。||在线人数
`);ie(2,"设计规范",`
colors|色彩规范|Colors|Guide|品牌蓝|Primary|检查主色与反馈色在不同主题中的搭配。||色相
typography|字体规范|Typography|Guide|清晰的文字层级|Type hierarchy|对照标题、正文和注释的字号与字重。||字号
layout|布局与间距|Spacing|Guide|容器间距|Spacing|以 4 像素为单位组织相邻元素间距。||间距
control-sizing|控件尺寸与热区|Sizing|Guide|点击区域|Hit area|分开查看图形尺寸和触控范围。||热区
motion|动效规范|Motion|Guide|重播动效|Replay|调节持续时间，观察控件的位移和回弹。||时长
glass|玻璃材质|GlassPanel|Glass|山色入窗|Through glass|对比带背景采样的毛玻璃与不透明面板。|背景采样
acceptance|验收规范|Checklist|Guide|交互检查|Checklist|逐项核对键盘操作、焦点、点击反馈和主题可读性。||间距
`);const Zd=v=>Ku.find(p=>p.id===v),A0={在线人数:[1,10,6],形象编号:[1,4,1],字号:[14,44,24],进度:[0,100,64],初始选中:[1,3,2],插图尺寸:[32,98,66],列表长度:[5,24,10],图标尺寸:[24,50,38],照片数量:[4,16,8],剩余秒数:[5,300,84],间距:[4,32,12,4],热区:[24,62,44],时长:[100,1400,420,20],色相:[0,360,225]},Y0=v=>({id:v.id,text:v.text,en:!1,theme:"light",flag:["初始开启","开启动画","初始选中","背景采样","初始勾选"].includes(v.flag??""),value:A0[v.range??""]?.[2]??1,pick:0,art:new URL("./art/",document.baseURI).href}),Vd=(v,p)=>(v.title+v.name+v.group+v.id+v.section+v.intro).toLowerCase().includes(p.trim().toLowerCase()),En=`import { useState, useEffect, useRef } from 'react'
import {
  Button,
  CloseButton,
  HomePrimaryButton,
  SidebarIconButton,
  ProcessButton,
  Dialog,
  ThreeActionDialog,
  Toast,
  StatusArtwork,
  SwitchCard,
  LiquidGlassSwitch,
  SegmentedTabs,
  SelectionRing,
  GlassPanel,
  MemberAvatar,
  MemberSidebar,
  SettingsSidebar,
  ProviderButton,
  ProcessInput,
  CodeField,
  AgreementCheckbox,
  PartyTabs,
  PartyBadge,
  PartyAction,
  RoomCapacity,
  SignalStrength,
  AlbumAddButton,
  PhotoThumbnail,
  PhotoPrint,
  PhotoFrameWheel,
  LoadingScene,
  ProfileAvatar,
  PhoneEntry,
  ProfileCard,
  LoginDialog,
  PartyRoomCard
} from '@zoooo/react'
import type { Config } from './catalog'

export function Badges(p: Config) {
  const states = ['waiting', 'playing', 'created', 'invites', 'recent', 'private'] as const
  const labels = p.en
    ? ['Waiting', 'Live', 'Created', 'Invited', 'Recent', 'Private']
    : ['等待中', '进行中', '我创建的', '收到邀请', '最近加入', '私密']
  labels[Math.max(p.pick - 1, 0)] = p.text
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        maxWidth: 520,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12
      }}
    >
      {states.map(
        (status, i) =>
          (!p.pick || p.pick === i + 1) && (
            <span key={status} style={i === 5 ? { background: '#536283', borderRadius: 6 } : {}}>
              <PartyBadge theme={p.theme} status={status}>
                {labels[i]}
              </PartyBadge>
            </span>
          )
      )}
    </div>
  )
}

export function Action(p: Config) {
  const [result, setResult] = useState('')
  const cancel = p.en ? 'Cancel' : '取消'
  return (
    <div style={{ display: 'flex', gap: 12, position: 'relative' }}>
      <Button theme={p.theme} label={cancel} variant="secondary" onPress={() => setResult(cancel)} />
      <Button
        theme={p.theme}
        label={p.text}
        disabled={p.flag}
        variant={(['primary', 'secondary', 'destructive'] as const)[p.pick]}
        onPress={() => setResult(p.text)}
      />
      <output style={{ position: 'absolute', top: 62, width: '100%', textAlign: 'center' }}>
        {result}
      </output>
    </div>
  )
}

export function Pill(p: Config) {
  const [done, set] = useState(false)
  return (
    <ProcessButton theme={p.theme} disabled={p.flag} onClick={() => set(!done)}>
      {done ? '✓ ' : ''}
      {p.text}
    </ProcessButton>
  )
}

export function Home(p: Config) {
  const [active, set] = useState(false)
  return (
    <div style={{ background: '#405574', padding: 32, borderRadius: 24 }}>
      <HomePrimaryButton
        icon={active ? '✓' : '✦'}
        label={p.text}
        theme={p.theme}
        onClick={() => set(!active)}
        disabled={p.flag}
      />
    </div>
  )
}

export function Close(p: Config) {
  const [open, set] = useState(true)
  return open ? (
    <CloseButton label={p.text} disabled={p.flag} theme={p.theme} onClick={() => set(false)} />
  ) : (
    <Button label={p.en ? 'Reopen' : '重新打开'} onPress={() => set(true)} />
  )
}

export function SideButton(p: Config) {
  const [pressed, set] = useState(false)
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <SidebarIconButton
        label={p.text}
        theme={p.theme}
        kind={(['more', 'back', 'remove', 'close'] as const)[p.pick]}
        icon={<strong>{['•••', '‹', '−', '×'][p.pick]}</strong>}
        disabled={p.flag}
        onClick={() => set(!pressed)}
      />
      {pressed && p.text}
    </div>
  )
}

export function Confirm(p: Config) {
  const [open, set] = useState(true)
  const triple = p.id === 'confirmation-three'
  const Box = triple ? ThreeActionDialog : Dialog
  const body = p.id.endsWith('single-line-body')
    ? p.en
      ? 'This cannot be undone.'
      : '删除后无法找回。'
    : p.id.endsWith('multiline-body')
      ? p.en
        ? 'All members will leave. You can start a new party later.'
        : '所有成员将同时离开房间。你可以随时在大厅重新创建派对。'
      : p.id.endsWith('lost')
        ? p.en
          ? 'Please check your network.'
          : '请检查网络连接，然后重试。'
        : undefined
  const actions = [
    { id: 'cancel', role: 'secondary' as const, label: p.en ? 'Cancel' : '取消' },
    {
      id: 'ok',
      role: 'primary' as const,
      label: triple ? (p.en ? 'Save' : '保存') : p.en ? 'Confirm' : '确认'
    },
    ...(triple ? [{ id: 'remove', role: 'destructive' as const, label: p.en ? 'Discard' : '放弃' }] : [])
  ] as const
  return (
    <div
      style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 478, height: 348 }}
    >
      {!open && <Button label={p.en ? 'Open dialog' : '打开弹窗'} onPress={() => set(true)} />}
      <Box
        open={open}
        inline
        glass={GlassPanel}
        sampling
        description={body}
        artwork={p.id.endsWith('lost') ? <StatusArtwork src={p.art + 'notice.svg'} /> : undefined}
        preset={{
          schemaVersion: '1.0.0',
          component: 'confirmation',
          title: p.text,
          theme: p.theme,
          material: p.flag ? 'glass' : 'solid',
          actions
        }}
        closeLabel={p.en ? 'Close' : '关闭'}
        onEvent={() => set(false)}
      />
    </div>
  )
}

export function Artwork(p: Config) {
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 8 }}>
      <div
        style={{ display: 'grid', placeItems: 'center', height: p.value, scale: String(p.value / 44) }}
      >
        <StatusArtwork src={p.art + 'notice.svg'} alt={p.text} />
      </div>
      {p.text}
    </div>
  )
}

export function Notice(p: Config) {
  const [message, set] = useState('')
  const [visible, show] = useState(true)
  const card = p.id.includes('request') || p.id.includes('invitation')
  const variant = p.id.endsWith('media') ? 'media' : p.id.endsWith('invitation') ? 'room' : 'request'
  const reply = (text: string) => ({ label: text, run: () => set(text) })
  if (!visible)
    return (
      <div style={{ textAlign: 'center' }}>
        {message && <p>{message}</p>}
        <Button
          label={p.en ? 'Show toast' : '再次显示提示'}
          onPress={() => {
            show(true)
            set('')
          }}
        />
      </div>
    )
  return (
    <Toast
      theme={p.theme}
      glass={p.flag}
      palette="component"
      onClose={() => show(false)}
      notice={{
        id: 'demo',
        text: p.text,
        icon: card ? (
          <img src={p.art + 'pal1.svg'} width="42" alt="" />
        ) : p.id === 'toast-icon' ? (
          '★'
        ) : undefined,
        undo:
          p.id === 'toast-undo'
            ? { label: p.en ? 'Undo' : '撤销', done: p.en ? 'Restored' : '已恢复', run: () => set('✓') }
            : undefined,
        card: card
          ? {
              title: 'Momo',
              variant,
              media: variant === 'media' ? <img alt="" src={p.art + 'bay0.svg'} /> : undefined,
              actions: [reply(p.en ? 'Ignore' : '忽略'), reply(p.en ? 'Accept' : '接受')]
            }
          : undefined
      }}
    />
  )
}

export function Toggle(p: Config) {
  const [checked, set] = useState(p.flag)
  return (
    <SwitchCard theme={p.theme}>
      <LiquidGlassSwitch label={p.text} checked={checked} onChange={set} optics={p.pick === 0} />
    </SwitchCard>
  )
}

export function Tabs(p: Config) {
  const [index, set] = useState<0 | 1>(0)
  return (
    <SegmentedTabs
      selected={index}
      onChange={set}
      theme={p.theme}
      glass={p.flag}
      labels={[p.text, p.en ? 'Privacy' : '隐私政策']}
      panels={[
        <p>{p.en ? 'Read the terms before using this service.' : '使用服务前，请先阅读使用条款。'}</p>,
        <p>{p.en ? 'Control how your data is used.' : '在这里查看数据的收集与使用方式。'}</p>
      ]}
    />
  )
}

export function Select(p: Config) {
  const [value, set] = useState(String(p.value - 1))
  return (
    <SelectionRing
      label={p.text}
      value={value}
      theme={p.theme}
      onChange={set}
      items={[0, 1, 2].map((i) => ({
        id: String(i),
        label: p.text + (i + 1),
        content: (
          <img
            alt=""
            width="72"
            height="72"
            style={{ objectFit: 'cover' }}
            src={p.art + 'bay' + i + '.svg'}
          />
        )
      }))}
    />
  )
}

export function Scroll(p: Config) {
  const pull = p.id === 'party-lobby-refresh'
  const [distance, drag] = useState(0)
  const [refreshing, update] = useState(0)
  const [progress, scroll] = useState(0)
  const start = useRef<number | null>(null)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!refreshing) return
    const timer = setTimeout(() => update(refreshing === 1 ? 2 : 0), refreshing === 1 ? 1200 : 900)
    return () => clearTimeout(timer)
  }, [refreshing])
  const release = () => {
    if (start.current != null && distance > 45) update(1)
    start.current = null
    drag(0)
  }
  return (
    <div
      style={{
        width: 324,
        padding: 20,
        background: p.theme === 'dark' ? '#252942' : 'white',
        borderRadius: 24
      }}
    >
      <b>{p.text}</b>
      {pull && (
        <button
          style={{
            float: 'right',
            font: 'inherit',
            border: 0,
            color: '#456bff',
            background: 'transparent'
          }}
          onClick={() => update(1)}
        >
          {p.en ? 'Refresh' : '下拉刷新'} ↻
        </button>
      )}
      <div style={{ position: 'relative', marginTop: 12, overflow: 'hidden' }}>
        <div
          ref={list}
          style={{
            height: 225,
            overflow: 'auto',
            scrollbarWidth: 'none',
            touchAction: pull ? 'pan-x' : 'auto'
          }}
          onPointerDown={(e) => {
            if (pull && e.currentTarget.scrollTop === 0 && !refreshing) {
              start.current = e.clientY
              e.currentTarget.setPointerCapture(e.pointerId)
            }
          }}
          onPointerMove={(e) => {
            if (start.current !== null) drag(Math.min(76, Math.max(0, e.clientY - start.current) * 0.65))
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onScroll={(e) => scroll(e.currentTarget.scrollTop / (e.currentTarget.scrollHeight - 225))}
        >
          <div
            style={{
              height: refreshing ? 46 : distance,
              textAlign: 'center',
              overflow: 'hidden',
              transition: 'height .16s'
            }}
          >
            {refreshing === 1
              ? p.en
                ? 'Refreshing…'
                : '正在刷新…'
              : refreshing === 2
                ? p.en
                  ? 'Updated'
                  : '已更新'
                : '↓'}
          </div>
          {Array.from({ length: p.value }, (_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '7px 0' }}>
              <img
                draggable={false}
                alt=""
                width={44}
                height={36}
                src={p.art + 'bay' + (i % 4) + '.svg'}
                style={{ borderRadius: 8, objectFit: 'cover' }}
              />
              {['Blue bay', 'Daydream', 'Forest', 'Lunar'][i % 4]} · {i + 1}
            </div>
          ))}
        </div>
        {!pull && (
          <input
            type="range"
            aria-label={p.text}
            min={0}
            max={100}
            value={progress * 100}
            onChange={(e) => {
              const n = list.current!
              n.scrollTop = ((n.scrollHeight - 225) * Number(e.target.value)) / 100
            }}
            style={{
              position: 'absolute',
              right: 2,
              top: 0,
              writingMode: 'vertical-lr',
              height: '98%',
              accentColor: '#81a6ef',
              opacity: 0.8
            }}
          />
        )}
      </div>
    </div>
  )
}

export function Avatar(p: Config) {
  return (
    <div style={{ display: 'grid', placeItems: 'center', width: 72 }}>
      <MemberAvatar
        size={p.flag ? 'medium' : 'small'}
        alt={p.text}
        src={p.art + 'pal' + p.pick + '.svg'}
      />
    </div>
  )
}

export function Members(p: Config) {
  const [side, move] = useState<'left' | 'right'>(p.pick ? 'left' : 'right')
  const [open, show] = useState(true)
  const [names, set] = useState(['Momo', 'Robin', 'Timo', 'Charlie'])
  if (!open) return <Button label={p.text} onPress={() => show(true)} />
  return (
    <div style={{ width: 540, height: 390, position: 'relative' }}>
      <MemberSidebar
        title={p.text}
        grid={p.id.endsWith('grid')}
        capacity={8}
        theme={p.theme}
        glass={p.flag}
        side={side}
        onSideChange={move}
        onDismiss={() => show(false)}
        members={names.map((name, i) => ({ id: name, name, avatar: p.art + 'pal' + (i % 4) + '.svg' }))}
        onAdd={() =>
          set((old) => (old.length < 8 ? [...old, 'Guest ' + Date.now().toString().slice(-4)] : old))
        }
        onRemove={(id) => set((old) => old.filter((item) => item !== id))}
        labels={{
          back: p.en ? 'Back' : '返回',
          add: p.en ? 'Add friend' : '添加好友',
          remove: (n) => (p.en ? 'Remove ' : '移除') + n,
          more: (n) => (p.en ? 'More ' : '更多') + n
        }}
      />
    </div>
  )
}

export function Settings(p: Config) {
  const [side, move] = useState<'left' | 'right'>(p.pick ? 'left' : 'right')
  const [open, show] = useState(true)
  const [flags, set] = useState([true, false, true])
  if (!open) return <Button label={p.text} onPress={() => show(true)} />
  const rows = p.en
    ? ['Music', 'Notifications', 'Network latency']
    : ['背景音乐', '消息提醒', '显示延迟']
  return (
    <div style={{ width: 540, height: 390, position: 'relative' }}>
      <SettingsSidebar
        theme={p.theme}
        glass={p.flag}
        title={p.text}
        side={side}
        onSideChange={move}
        closeLabel={p.en ? 'Close' : '关闭'}
        onDismiss={() => show(false)}
        groups={[
          {
            title: p.en ? 'General' : '通用',
            items: rows.map((label, i) => ({
              id: String(i),
              label,
              checked: flags[i],
              onChange: (next) => set(flags.map((x, k) => (i === k ? next : x)))
            }))
          }
        ]}
      />
    </div>
  )
}

export function Provider(p: Config) {
  const [done, set] = useState(false)
  return (
    <fieldset disabled={p.flag} style={{ border: 0, display: 'grid', gap: 8, justifyItems: 'center' }}>
      <ProviderButton
        label={p.text}
        icon={done ? '✓' : '✉'}
        theme={p.theme}
        onClick={() => set(!done)}
      />
      {p.text}
    </fieldset>
  )
}

export function Input(p: Config) {
  const [text, set] = useState(p.text)
  const [result, submit] = useState('')
  return (
    <div style={{ width: 332, position: 'relative', textAlign: 'center' }}>
      <ProcessInput
        theme={p.theme}
        value={text}
        busy={p.flag}
        language={p.en ? 'en-US' : 'zh-CN'}
        onChange={set}
        onSubmit={submit}
      />
      {result && <p>✓ {result}</p>}
    </div>
  )
}

export function Code(p: Config) {
  const [text, set] = useState(p.text.replace(/\\D/g, '').slice(0, 6))
  const [editing, edit] = useState(false)
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (editing) ref.current?.focus()
  }, [editing])
  return (
    <div style={{ display: 'grid', gap: 18, width: 342, justifyItems: 'center' }}>
      <CodeField
        value={text}
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        invalid={p.flag}
        onOpen={(key) => {
          edit(true)
          if (key) set(key)
        }}
      />
      {editing && (
        <ProcessInput
          kind="code"
          inputRef={ref}
          language={p.en ? 'en-US' : 'zh-CN'}
          theme={p.theme}
          value={text}
          onChange={set}
          onSubmit={() => edit(false)}
        />
      )}
    </div>
  )
}

export function Consent(p: Config) {
  const [checked, set] = useState(p.flag)
  const [doc, open] = useState('')
  return (
    <div style={{ textAlign: 'center' }}>
      <AgreementCheckbox
        brand={p.text}
        checked={checked}
        onChange={set}
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        onDocument={open}
      />
      {doc && <p>{doc}</p>}
    </div>
  )
}

export function PartyTabsDemo(p: Config) {
  const labels = [p.text, p.en ? 'My parties' : '我的派对', p.en ? 'History' : '历史派对']
  const [active, set] = useState('0')
  return (
    <div style={{ width: 440 }}>
      <PartyTabs
        items={labels.map((label, i) => ({ id: String(i), label }))}
        value={active}
        label={p.text}
        onChange={set}
        theme={p.theme}
      >
        <p style={{ textAlign: 'center', marginTop: 40 }}>{labels[+active]}</p>
      </PartyTabs>
    </div>
  )
}

export function Indicators(p: Config) {
  return (
    <div
      style={{
        background: '#364465',
        padding: 22,
        borderRadius: 16,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        color: 'white'
      }}
    >
      {p.text} <RoomCapacity count={p.value + '/10'} label={p.text} icon="♟" />
      <SignalStrength label={p.en ? 'Signal' : '信号'} weaker={p.flag} />
    </div>
  )
}

export function LobbyActions(p: Config) {
  const [action, set] = useState('')
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, position: 'relative' }}>
      {(['back', 'history', 'create'] as const).map((kind, i) => {
        const label = [p.en ? 'Back' : '返回', p.en ? 'History' : '历史', p.text][i]
        return (
          <PartyAction
            key={kind}
            label={label}
            disabled={p.flag}
            theme={p.theme}
            icon={['‹', '›'][i]}
            action={kind}
            onClick={() => set(label)}
          />
        )
      })}
      <output style={{ position: 'absolute', top: 68, width: '100%', textAlign: 'center' }}>
        {action}
      </output>
    </div>
  )
}

export function AlbumAdd(p: Config) {
  const [compact, set] = useState(p.flag)
  const [n, add] = useState(0)
  return (
    <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <AlbumAddButton
        compact={compact}
        language={p.en ? 'en-US' : 'zh-CN'}
        theme={p.theme}
        icon="＋"
        onExpand={() => set(false)}
        onAdd={() => {
          add(n + 1)
          set(true)
        }}
      />
      {p.text} {n || ''}
    </div>
  )
}

export function Thumbnail(p: Config) {
  const [selected, set] = useState(p.flag)
  return (
    <div style={{ width: 128 }}>
      <PhotoThumbnail
        src={p.art + 'bay' + p.pick + '.svg'}
        selected={selected}
        label={p.text}
        theme={p.theme}
        onClick={() => set(!selected)}
      />
    </div>
  )
}

export function Print(p: Config) {
  return (
    <div style={{ width: 436, height: 320 }}>
      <PhotoPrint
        title={p.text}
        place={p.text}
        date="2026.06.07"
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        width={326}
        height={224}
        animate={p.flag}
        src={p.art + 'bay' + p.pick + '.svg'}
      />
    </div>
  )
}

export function Wheel(p: Config) {
  const [name, set] = useState('')
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 18 }}>
      <div
        style={{
          width: 174,
          height: 330,
          position: 'relative',
          borderRadius: 24,
          background: '#8f9ab5'
        }}
      >
        <PhotoFrameWheel
          theme={p.theme}
          language={p.en ? 'en-US' : 'zh-CN'}
          animate={p.flag}
          onChange={set}
        />
      </div>
      {p.text} {name}
    </div>
  )
}

export function Loading(p: Config) {
  const [failed, set] = useState(p.flag)
  const [open, show] = useState(true)
  const tip = p.id.endsWith('no-copy')
    ? undefined
    : p.text + (p.id.endsWith('two-lines') ? (p.en ? '\\nAlmost there!' : '\\n马上就好！') : '')
  return open ? (
    <div
      style={{
        width: 640,
        height: 298,
        position: 'relative',
        background: p.theme === 'dark' ? '#182034' : '#e0ebff'
      }}
    >
      <LoadingScene
        progress={p.value}
        failed={failed}
        language={p.en ? 'en-US' : 'zh-CN'}
        theme={p.theme}
        artwork={p.art + 'loading.svg'}
        tip={tip}
        onExit={() => show(false)}
        onReload={() => set(false)}
      />
    </div>
  ) : (
    <Button label={p.text} onPress={() => show(true)} />
  )
}

export function Account(p: Config) {
  const [name, set] = useState(p.text)
  useEffect(() => set(p.text), [p.text])
  const [open, show] = useState(p.id !== 'home-layout-profile')
  const [index, swap] = useState(p.value - 1)
  const [copied, copy] = useState(false)
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (open && p.id.endsWith('edit'))
      host.current?.querySelector<HTMLElement>('.zx-profile-edit')?.click()
  }, [open, p.id])
  const src = p.art + 'pal' + index + '.svg'
  if (!open) return <ProfileAvatar src={src} label={name} theme={p.theme} onClick={() => show(true)} />
  return (
    <div
      ref={host}
      style={{ position: 'relative', width: 540, height: 350, overflow: 'hidden', borderRadius: 16 }}
    >
      <ProfileCard
        theme={p.theme}
        name={name}
        userId="ZOO123456"
        language={p.en ? 'en-US' : 'zh-CN'}
        portrait={src}
        avatarState="ready"
        onAvatar={() => swap((index + 1) % 4)}
        onSave={set}
        onDismiss={() => show(false)}
        onCopy={(id) =>
          navigator.clipboard?.writeText(id).then(
            () => copy(true),
            () => copy(false)
          )
        }
      />
      {copied && (
        <output style={{ position: 'absolute', bottom: 0 }}>✓ {p.en ? 'Copied' : '已复制'}</output>
      )}
    </div>
  )
}

export function Phone(p: Config) {
  const [open, set] = useState(false)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <PhoneEntry label={p.text} onClick={() => set(!open)} theme={p.theme} />
      {open && <Button label={p.text} onPress={() => set(false)} theme={p.theme} />}
    </div>
  )
}

export function Menu(p: Config) {
  const [open, show] = useState(p.id === 'feature-menu')
  const [value, set] = useState('')
  const [sub, change] = useState(false)
  const cn = !p.en
  const more = p.id.startsWith('feature-menu')
  const nearby = p.id === 'nearby-interactions'
  const picker = p.id === 'status-picker-motion'
  const layout = p.id === 'home-layout'
  const labels = cn ? ['好友', '相册', '设置', '状态'] : ['Friends', 'Album', 'Settings', 'Status']
  const faces = cn ? ['放松', '听歌', '忙碌'] : ['Chill', 'Music', 'Busy']
  const primary = layout || p.id.endsWith('primary')
  const tiles = sub
    ? faces
    : open
      ? labels
      : nearby
        ? [p.text, cn ? '击掌' : 'High five']
        : p.id.endsWith('shortcuts')
          ? [p.text, labels[2]]
          : p.id.endsWith('utilities')
            ? [p.text, cn ? '表情' : 'Emoji']
            : [p.text]
  const icons = sub
    ? ['☀', '♫', '☕']
    : open
      ? ['♧', '▧', '⚙', '☻']
      : nearby
        ? ['✋', '✦']
        : more
          ? ['⠿']
          : picker
            ? ['☻']
            : primary
              ? ['✧']
              : p.id.endsWith('tile')
                ? ['♧']
                : ['▣', '☻']
  return (
    <div
      style={{
        display: 'grid',
        gap: 24,
        justifyItems: 'center',
        padding: 16,
        borderRadius: 22,
        background: primary ? '#7282a1' : 'transparent'
      }}
    >
      {layout && (
        <div
          style={{ width: 420, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <ProfileAvatar label="Momo" src={p.art + 'pal0.svg'} onClick={() => set('Momo')} />
          <HomePrimaryButton
            icon="⠿"
            label={cn ? '更多' : 'More'}
            theme={p.theme}
            onClick={() => show(!open)}
          />
        </div>
      )}
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        {primary && !open && (
          <HomePrimaryButton
            icon="⌂"
            label={cn ? '首页' : 'Home'}
            onClick={() => set('⌂')}
            theme={p.theme}
          />
        )}
        {tiles.map((label, i) => (
          <button
            key={i}
            onClick={() => {
              if (!open && more) return show(true)
              if (!sub && (picker || (open && i === 3))) return change(true)
              set(label)
              change(false)
              if (open) show(false)
            }}
            style={{
              display: 'grid',
              justifyItems: 'center',
              gap: 8,
              background: 'transparent',
              border: 0,
              color: 'inherit',
              cursor: 'pointer'
            }}
          >
            <span
              style={{
                width: p.value + 18,
                height: p.value + 18,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 18,
                background: ['#5464fb', '#36bc94', '#fea439', '#a765ed'][i],
                color: 'white',
                fontSize: p.value * 0.82
              }}
            >
              {icons[i]}
            </span>
            {label}
          </button>
        ))}
        {(open || sub) && (
          <CloseButton
            label={cn ? '关闭' : 'Close'}
            theme={p.theme}
            onClick={() => (sub ? change(false) : show(false))}
          />
        )}
        {!open && layout && (
          <HomePrimaryButton
            label={cn ? '拍照' : 'Camera'}
            icon="▣"
            theme={p.theme}
            onClick={() => set('▣')}
          />
        )}
      </div>
      {value && <output>✓ {value}</output>}
    </div>
  )
}

export function ProfilePiece(p: Config) {
  const [name, set] = useState(p.text)
  const [index, swap] = useState(p.value - 1)
  const [copied, copy] = useState(false)
  if (p.id.endsWith('name'))
    return (
      <input
        aria-label={p.en ? 'Nickname' : '昵称'}
        value={name}
        maxLength={16}
        onChange={(e) => set(e.target.value)}
        style={{
          fontSize: p.value,
          width: 290,
          color: 'inherit',
          background: '#8881',
          padding: 12,
          border: 0,
          borderRadius: 16
        }}
      />
    )
  if (p.id.endsWith('id'))
    return (
      <Button
        theme={p.theme}
        label={(copied ? '✓ ' : 'ID · ') + p.text}
        onPress={() =>
          navigator.clipboard?.writeText(p.text).then(
            () => copy(true),
            () => copy(false)
          )
        }
      />
    )
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <img width="158" src={p.art + 'pal' + index + '.svg'} alt={p.text} />
      {p.id.endsWith('action') ? (
        <Button theme={p.theme} label={p.text} onPress={() => swap((index + 1) % 4)} />
      ) : (
        p.text
      )}
    </div>
  )
}

export function Visitor(p: Config) {
  const [open, show] = useState(p.id.endsWith('more'))
  const [done, set] = useState(false)
  return (
    <div
      style={{
        background: p.theme === 'light' ? 'white' : '#262637',
        padding: 26,
        borderRadius: 22,
        display: 'flex',
        alignItems: 'center',
        gap: 20
      }}
    >
      <img alt="" src={p.art + 'pal' + (p.value - 1) + '.svg'} width="140" />
      <div style={{ display: 'grid', gap: 14 }}>
        <strong style={{ fontSize: 26 }}>{p.text}</strong>
        <Button
          variant="secondary"
          theme={p.theme}
          label={open ? (p.en ? 'Back' : '返回') : '•••'}
          onPress={() => show(!open)}
        />
        <Button
          theme={p.theme}
          label={done ? '✓' : open ? (p.en ? 'Mute' : '静音') : p.en ? 'Add friend' : '添加好友'}
          onPress={() => set(!done)}
        />
      </div>
    </div>
  )
}

export function Photos(p: Config) {
  const wall = p.id.startsWith('photo-wall')
  const [stage, go] = useState(p.id.endsWith('edit') ? 2 : p.id.endsWith('crop') ? 1 : 0)
  const [selected, select] = useState(0)
  const [total, set] = useState(p.value)
  const [zoom, scale] = useState(1)
  const [frame, choose] = useState('#fff7e1')
  const [offset, move] = useState(0)
  const src = (i: number) => p.art + 'bay' + (i % 4) + '.svg'
  const cn = !p.en
  const button = (label: string, run: () => void) => (
    <Button label={label} theme={p.theme} onPress={run} />
  )
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
      <strong>{p.text}</strong>
      {stage === 0 ? (
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          {!wall && (
            <div style={{ width: 326, height: 287 }}>
              <PhotoPrint
                title={p.text}
                src={src(selected)}
                key={selected}
                width={286}
                height={194}
                date="2026.06.07"
                place={['Capri', 'Sunset', 'Forest', 'Moon'][selected % 4]}
                language={cn ? 'zh-CN' : 'en-US'}
              />
            </div>
          )}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 88px)',
              width: 308,
              gap: 8,
              maxHeight: 258,
              overflowY: 'auto',
              padding: 6
            }}
          >
            {Array.from({ length: total }, (_, i) => (
              <PhotoThumbnail
                key={i}
                src={src(i)}
                label={p.text + ' ' + (i + 1)}
                theme={p.theme}
                selected={i === selected}
                onClick={() => {
                  select(i)
                  if (wall) go(1)
                }}
              />
            ))}
            {!wall && (
              <AlbumAddButton
                compact={false}
                language={cn ? 'zh-CN' : 'en-US'}
                onExpand={() => {}}
                theme={p.theme}
                onAdd={() => {
                  set(total + 1)
                  select(total)
                }}
              />
            )}
          </div>
        </div>
      ) : (
        <>
          <div
            style={{
              width: 290,
              height: 154,
              overflow: 'hidden',
              border: '9px solid ' + frame,
              boxShadow: '0 8px 15px #15256124',
              position: 'relative',
              left: stage === 2 ? offset : 0
            }}
          >
            <img
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'scale(' + zoom + ')'
              }}
              alt={p.text}
              src={src(selected)}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <label>
              {cn ? '缩放' : 'Zoom'}{' '}
              <input
                type="range"
                min="1"
                max="2"
                step=".05"
                value={zoom}
                onChange={(e) => scale(+e.target.value)}
              />
            </label>
            {stage === 1 ? (
              ['#fff7e1', '#9b6440', '#343336'].map((color) => (
                <button
                  key={color}
                  aria-label={color}
                  onClick={() => choose(color)}
                  style={{
                    width: 28,
                    height: 28,
                    background: color,
                    borderRadius: '50%',
                    border: color === frame ? '2px solid royalblue' : '1px solid #9996'
                  }}
                />
              ))
            ) : (
              <label>
                {cn ? '移动' : 'Move'}{' '}
                <input
                  type="range"
                  min="-90"
                  max="90"
                  value={offset}
                  onChange={(e) => move(+e.target.value)}
                />
              </label>
            )}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {button(cn ? '返回' : 'Back', () => go(stage - 1))}
            {stage === 1
              ? button(cn ? '挂上墙' : 'Hang', () => go(2))
              : button(cn ? '移除' : 'Remove', () => {
                  go(0)
                  move(0)
                  scale(1)
                })}
          </div>
        </>
      )}
    </div>
  )
}

export function Login(p: Config) {
  const [state, set] = useState(p.id.endsWith('entry') ? 'entry' : 'open')
  const cn = !p.en
  const code = p.id.includes('code')
  const typing = p.id.endsWith('typing')
  const ready = p.id.endsWith('ready')
  const error = p.id.endsWith('error')
  const [info, doc] = useState('')
  if (state === 'entry')
    return (
      <ProcessButton theme={p.theme} onClick={() => set('open')}>
        {cn ? '使用邮箱登录 ' + p.text : 'Sign in to ' + p.text}
      </ProcessButton>
    )
  if (state !== 'open')
    return (
      <Button
        theme={p.theme}
        label={(state === 'success' ? '✓ ' : '') + (cn ? '重新登录' : 'Sign in')}
        onPress={() => set('open')}
      />
    )
  return (
    <div style={{ position: 'relative', width: 750, height: 400, overflow: 'hidden', borderRadius: 20 }}>
      <LoginDialog
        brand={p.text}
        theme={p.theme}
        glass={p.flag}
        language={cn ? 'zh-CN' : 'en-US'}
        initial={{
          step: p.id.endsWith('entry') ? undefined : code ? 'code' : 'email',
          email: code || ready ? 'hello@example.com' : typing ? 'hello@' : '',
          consent: ready || code,
          code: error ? '111111' : code && typing ? '123' : '',
          invalid: error,
          editing: typing || p.id.endsWith('focus')
        }}
        onDocument={(id) => doc(id)}
        onRequestCode={() => {}}
        verify={(_, digits) => digits === '123456'}
        onVerified={() => set('success')}
        onDismiss={() => set('closed')}
      />
      {info && (
        <button style={{ position: 'absolute', top: 0, right: 0, zIndex: 10 }} onClick={() => doc('')}>
          {info} ×
        </button>
      )}
    </div>
  )
}

export function Room(p: Config) {
  const [inside, set] = useState(false)
  return (
    <div style={{ display: 'grid', gap: 12, width: 246, justifyItems: 'center' }}>
      <PartyRoomCard
        theme={p.theme}
        room={p.text}
        title="Azure Bay"
        cover={p.art + 'bay0.svg'}
        badge={
          <PartyBadge status={(['waiting', 'playing', 'private'] as const)[p.pick]}>
            {(p.en ? ['Waiting', 'Live', 'Private'] : ['等待中', '进行中', '私密'])[p.pick]}
          </PartyBadge>
        }
        capacity={<RoomCapacity count={p.value + '/10'} label={p.en ? 'Capacity' : '人数'} />}
        host={{ name: 'Momo', avatar: p.art + 'pal0.svg' }}
        onClick={() => set(!inside)}
      />
      {inside && <output>✓ {p.text}</output>}
    </div>
  )
}

export function Lobby(p: Config) {
  const cn = !p.en
  const history = p.id.includes('history')
  const timer = p.id.endsWith('countdown')
  const names = history
    ? cn
      ? ['历史派对', '我创建的', '收到邀请']
      : ['History', 'Created', 'Invited']
    : cn
      ? ['大厅', '我的派对']
      : ['Lobby', 'My parties']
  const index = p.id.endsWith('invites')
    ? 2
    : p.id.endsWith('created') || p.id.endsWith('parties')
      ? 1
      : 0
  names[index] = p.text
  const [active, set] = useState(String(index))
  const [left, update] = useState(p.value)
  const [room, open] = useState('')
  useEffect(() => {
    if (!timer || left <= 0) return
    const id = setTimeout(() => update(left - 1), 1000)
    return () => clearTimeout(id)
  }, [timer, left])
  const label = names[+active]
  const card = (i: number) => (
    <PartyRoomCard
      key={i}
      theme={p.theme}
      room={label + ' ' + (i + 1)}
      title={['Azure Bay', 'Sunset', 'Forest', 'Moon'][i]}
      cover={p.art + 'bay' + i + '.svg'}
      badge={
        <PartyBadge status={history ? 'recent' : 'waiting'}>
          {history ? (cn ? '最近' : 'Recent') : cn ? '等待中' : 'Waiting'}
        </PartyBadge>
      }
      capacity={<RoomCapacity count={(timer ? 0 : p.value) + '/10'} label={cn ? '人数' : 'Capacity'} />}
      host={{ name: ['Momo', 'Jack', 'Amy', 'Coco'][i], avatar: p.art + 'pal' + i + '.svg' }}
      countdown={
        timer
          ? { time: Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'), caption: p.text }
          : undefined
      }
      onClick={() => (timer ? update(p.value) : open(label + ' ' + (i + 1)))}
    />
  )
  if (timer) return card(0)
  if (room) return <Button label={'‹ ' + room} theme={p.theme} onPress={() => open('')} />
  return (
    <div style={{ width: 494, display: 'grid', gap: 22 }}>
      <PartyTabs
        value={active}
        items={names.map((name, i) => ({ id: String(i), label: name }))}
        label={p.text}
        onChange={set}
        theme={p.theme}
      >
        <div style={{ display: 'flex', gap: 16 }}>
          {card(+active)}
          {card(+active + 1)}
        </div>
      </PartyTabs>
    </div>
  )
}

export function Guide(p: Config) {
  const [active, set] = useState(false)
  const size = p.value
  const list = p.en
    ? ['Keyboard', 'Focus', 'Feedback', 'Contrast']
    : ['键盘导航', '焦点可见', '点击反馈', '主题对比度']
  return (
    <div style={{ display: 'grid', gap: 14, justifyItems: 'center' }}>
      {p.id !== 'typography' && <strong>{p.text}</strong>}
      {p.id === 'colors' && (
        <div style={{ display: 'flex' }}>
          {[90, 76, 60, 48, 38].map((l) => (
            <div
              key={l}
              style={{ width: 74, height: 92, background: 'hsl(' + size + ' 90% ' + l + '%)' }}
            />
          ))}
        </div>
      )}
      {p.id === 'typography' &&
        [1, 0.75, 0.56].map((r, i) => (
          <span key={i} style={{ fontSize: size * r, fontWeight: 700 - i * 150 }}>
            {p.text} · {Math.round(size * r)}px
          </span>
        ))}
      {p.id === 'layout' && (
        <div style={{ display: 'flex', gap: size }}>
          {[1, 2, 3].map((i) => (
            <i key={i} style={{ width: 78, height: 76, background: '#526aff', borderRadius: 16 }} />
          ))}
        </div>
      )}
      {p.id === 'control-sizing' && (
        <button
          onClick={() => set(!active)}
          style={{
            border: '1px dashed #526aff',
            background: '#526aff22',
            color: '#526aff',
            width: size,
            height: size,
            fontSize: 18
          }}
        >
          {active ? '✓' : '＋'}
        </button>
      )}
      {p.id === 'motion' && (
        <button
          style={{
            cursor: 'pointer',
            border: 0,
            background: '#526aff',
            color: 'white',
            borderRadius: 16,
            padding: 16,
            transform: 'translateX(' + (active ? 98 : -98) + 'px)',
            transition: 'transform ' + size + 'ms cubic-bezier(.3,1.5,.5,1)'
          }}
          onClick={() => set(!active)}
        >
          ✦ {size}ms
        </button>
      )}
      {p.id === 'acceptance' && (
        <div style={{ display: 'grid', gap: size }}>
          {list.map((item) => (
            <label key={item}>
              <input type="checkbox" /> {item}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

export function Glass(p: Config) {
  return (
    <div
      style={{
        width: 456,
        height: 262,
        borderRadius: 28,
        display: 'grid',
        placeItems: 'center',
        background: 'center / cover url(' + p.art + 'bay1.svg)'
      }}
    >
      <div
        style={{
          position: 'relative',
          borderRadius: 24,
          overflow: 'hidden',
          isolation: 'isolate',
          background: p.flag ? '#ffffff40' : p.theme === 'light' ? 'white' : '#27304a',
          backdropFilter: p.flag ? 'blur(14px)' : 'none'
        }}
      >
        <GlassPanel theme={p.theme} sampling={p.flag}>
          <h2 style={{ padding: '16px 44px' }}>{p.text}</h2>
        </GlassPanel>
      </div>
    </div>
  )
}
`,Sf="https://github.com/liuwentao1314/zoooo-ui",wd="https://liuwentao1314.github.io/zoooo-ui/",G0=["React","Unreal Engine","React Native","Flutter"],E0=["等待中","进行中","我创建的","收到邀请","最近加入","私密"],C0=["Waiting","Live","Created","Invited","Recent","Private"],El=v=>JSON.stringify(v),M0=["#6BF26E","#FDC651","#74C7FF","#FFACD2","#DEDEE0","#536283"];function _0(v,p){const _=En.indexOf("export function "+v.demo+"(");if(_===-1)throw new Error(v.id);const r=En.slice(En.indexOf("{",_)+1,En.indexOf(`
}`,_)),C=Array.from(En.matchAll(/import \{([^}]+)\} from '([^']+)'/g),([,H,U])=>{const M=H.split(",").filter(b=>b.trim()).map(b=>b.trim()).filter(b=>new RegExp("\\b"+b+"\\b").test(r));return M.length?`import { ${M.join(", ")} } from '${U}'
`:""}).join(""),N=Object.entries({...p,art:wd+"art/"}).filter(([H])=>new RegExp("\\bp\\."+H+"\\b").test(r)).map(([H,U])=>`    ${H}: ${JSON.stringify(U)}${H==="theme"?" as 'light' | 'dark'":""}`);return`${C}import '@zoooo/react/styles.css'

export default function Demo() {
  const p = {
${N.join(`,
`)}
  }${r}
}`}function D0(v,p){const _=El(p.text),r=p.flag?"glass":"solid";if(v.demo==="Action"&&!p.flag)return`import { Button, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Button.show({
  text: ${_},
  type: '${["primary","secondary","destructive"][p.pick]}',
  onPress: () => Button.hide()
})`;if(v.demo==="Confirm"&&p.id!=="confirmation-three")return`import { Dialog, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Dialog.show({
  title: ${_},
  material: '${r}',
  actions: [
    { text: '${p.en?"Cancel":"取消"}' },
    { text: '${p.en?"Confirm":"确认"}', type: 'primary' }
  ]
})`;if(v.demo==="Glass")return`import { Panel } from '@zoooo/ue'

Panel.show({ title: ${_}, material: '${r}' })`}function L0(v,p,_){if(!_)return{lang:"tsx",kind:"React · TSX",text:_0(v,p)};const r=_===1&&D0(v,p);if(r)return{lang:"typescript",kind:"UE SDK · TypeScript",text:r};const C=v.demo,N=["Action","Pill","Provider","Close","Home","SideButton","LobbyActions","AlbumAdd","Phone"].includes(C),H=["Toggle","Consent"].includes(C),U=["Input","Code","Login"].includes(C)||p.id==="user-card-name",M=["Thumbnail","Avatar","Print","Account","Photos","Select","Visitor","Room"].includes(C),b=[...p.en?C0:E0];b[Math.max(p.pick-1,0)]=p.text;const G=b.map((ut,lt)=>({label:ut,bg:M0[lt],fg:lt===5?"#FFFFFF":"#121421"})).filter((ut,lt)=>!p.pick||lt===p.pick-1),B=p.en?["Cancel","Confirm","Discard"]:["取消","确认","放弃"],k=C==="Confirm";p.id!=="confirmation-three"&&B.pop();const ct=C==="Members"||C==="Settings"||C==="Scroll"||C==="Lobby"||C==="Tabs"||C==="PartyTabsDemo"||C==="Menu",pt=C==="Members"?["Momo","Robin","Timo","Charlie"]:C==="Settings"?p.en?["Music","Notifications"]:["背景音乐","消息提醒"]:C==="Scroll"?Array.from({length:p.value},(ut,lt)=>p.text+" "+(lt+1)):C==="Tabs"?[p.en?"Privacy":"隐私政策"]:C==="Menu"?p.en?["Friends","Album","Settings"]:["好友","相册","设置"]:p.en?["My parties","History"]:["我的派对","历史派对"],zt=p.theme==="dark",$t=zt?"#F6F7FE":"#1B1D24",qt=zt?"#303448":"#EDF1F8",ce=p.flag&&v.flag?.includes("禁用")===!0,Rt=wd+"art/"+(["Avatar","Account","Visitor"].includes(C)?"pal":"bay")+(v.range==="形象编号"?p.value-1:p.pick)%4+".png",et=C==="Indicators"?p.text+" "+p.value+"/10":p.text;if(_===1){const ut=Q=>`FText::FromString(TEXT(${El(Q)}))`,lt=Q=>`SNew(STextBlock).Text(${ut(Q)})`,Mt=Q=>`SNew(SButton).Text(${ut(Q)}).IsEnabled(${!ce})`,Wt=Q=>`SNew(SVerticalBox)
`+Q.map(ot=>`    + SVerticalBox::Slot().AutoHeight().Padding(4) [ ${ot} ]`).join(`
`),Xt=Q=>`FLinearColor::FromSRGBColor(FColor::FromHex(TEXT("${Q.slice(1)}")))`,Tt=Q=>`SNew(SBorder)
        .BorderImage(FCoreStyle::Get().GetBrush("WhiteBrush"))
        .BorderBackgroundColor(${Xt(Q.bg)})
        .Padding(FMargin(8,4))
        [ ${lt(Q.label)}.ColorAndOpacity(${Xt(Q.fg)}) ]`,T=C==="Badges"?Wt(G.map(Tt)):k?Wt([lt(et),...B.map(Mt)]):N?Mt(et):H?`SNew(SCheckBox).IsChecked(ECheckBoxState::${p.flag?"Checked":"Unchecked"}) [ ${lt(et)} ]`:U?`SNew(SEditableTextBox).Text(${ut(et)})`:C==="Loading"?Wt([lt(et),`SNew(SProgressBar).Percent(TOptional<float>(${(p.value/100).toFixed(2)}f))`]):ct?Wt([lt(et),...pt.map(Mt)]):M?Wt(["SNew(SImage).Image(ImageBrush)",lt(et)]):`SNew(SBorder).Padding(12).BorderBackgroundColor(${Xt(qt)}) [ ${lt(et)}.ColorAndOpacity(${Xt($t)}) ]`;return{lang:"cpp",kind:"Slate · C++",text:`${Object.entries({SBorder:"Widgets/Layout/SBorder.h",SButton:"Widgets/Input/SButton.h",SCheckBox:"Widgets/Input/SCheckBox.h",SEditableTextBox:"Widgets/Input/SEditableTextBox.h",SImage:"Widgets/Images/SImage.h",SProgressBar:"Widgets/Notifications/SProgressBar.h",STextBlock:"Widgets/Text/STextBlock.h",SVerticalBox:"Widgets/SBoxPanel.h",FCoreStyle:"Styling/CoreStyle.h"}).filter(([Q])=>T.includes(Q)).map(([,Q])=>Q).map(Q=>'#include "'+Q+'"').join(`
`)}

TSharedRef<SWidget> Make${v.name}(${M?"const FSlateBrush* ImageBrush":""})
{
    return ${T};
}`}}if(_===2){const ut=Tt=>`<Pressable disabled={${ce}} onPress={() => setValue(${El(Tt)})}
        style={{ padding: 12, borderRadius: 24, backgroundColor: '#365CFF', opacity: ${ce?.5:1} }}>
        <Text style={{color:'white'}}>{${El(Tt)}}</Text>
      </Pressable>`,lt=`<Text style={{color:'${$t}', fontSize:${v.range==="字号"?p.value:16}}}>{${El(et)}}</Text>`,Mt=C==="Badges"?G.map(Tt=>`<Text style={{color:'${Tt.fg}',backgroundColor:'${Tt.bg}',
        borderRadius:11, paddingVertical:4, paddingHorizontal:8, overflow:'hidden'}}>
        {${El(Tt.label)}}
      </Text>`).join(`
      `):H?`${lt}
      <Switch value={checked} onValueChange={setChecked}/>`:U?`<TextInput defaultValue={${El(et)}} style={{padding:12,color:'${$t}',backgroundColor:'${qt}'}}
        keyboardType="${C==="Code"?"number-pad":"default"}"/>`:N?ut(et):k?`${lt}
      ${B.map(ut).join(`
      `)}`:ct?`${lt}
      <ScrollView style={{maxHeight:240}}>
        ${pt.map(ut).join(`
        `)}
      </ScrollView>`:M?`<Image source={{uri:'${Rt}'}} style={{width:160,height:120,borderRadius:18}}/>
      ${lt}`:C==="Loading"?`${lt}
      <View style={{width:180,height:5,backgroundColor:'#dde1ee'}}>
        <View style={{width:'${p.value}%',height:5,backgroundColor:'#345dff'}}/>
      </View>`:lt,Wt=["View","Text","Switch","TextInput","Image","Pressable","ScrollView"].filter(Tt=>Tt==="View"||new RegExp("<"+Tt+"\\b").test(Mt)),Xt=H?"  const [checked, setChecked] = useState("+p.flag+`)
`:N||k||ct?`  const [value, setValue] = useState('')
`:"";return{lang:"tsx",kind:"React Native · TSX",text:`import React${Xt?", { useState }":""} from 'react'
import { ${Wt.join(", ")} } from 'react-native'

export default function Demo() {
${Xt}  return (
    <View style={{gap:12, alignItems:'center', padding:18, borderRadius:22,
      backgroundColor:'${qt}'${C==="Badges"?", flexDirection:'row', flexWrap:'wrap'":""}}}>
      ${Mt}${N||k||ct?`
      <Text style={{color:'${$t}'}}>{value}</Text>`:""}
    </View>
  )
}`}}const Jt=ut=>El(ut).replaceAll("$","\\$"),Ct=ut=>"Text("+Jt(ut)+")",J=ut=>`TextButton(onPressed: ${ce?"null":"() => debugPrint("+Jt(ut)+")"}, child: ${Ct(ut)})`,Yt=ut=>ut.join(`,
        `),pe=C==="Badges"?`Wrap(spacing: 12, runSpacing: 8, children: [
        ${Yt(G.map(ut=>`Chip(backgroundColor: Color(0xFF${ut.bg.slice(1)}), label: Text(${Jt(ut.label)}, style: TextStyle(color: Color(0xFF${ut.fg.slice(1)}))))`))}
      ])`:H?`SwitchListTile(title: ${Ct(et)}, value: checked,
        onChanged: (v) => setState(() => checked = v))`:N?J(et):k?`AlertDialog(title: ${Ct(et)}, actions: [
        ${Yt(B.map(J))}
      ])`:U?`TextFormField(initialValue: ${Jt(et)}, keyboardType: TextInputType.${C==="Code"?"number":"text"})`:ct?`ListView(shrinkWrap: true, children: [
        ${Yt([Ct(et),...pt.map(J)])}
      ])`:M?`Column(mainAxisSize: MainAxisSize.min, children: [
        Image.network('${Rt}', width: 160, height: 120),
        ${Ct(et)}
      ])`:C==="Loading"?`Column(mainAxisSize: MainAxisSize.min, children: [
        ${Ct(et)}, LinearProgressIndicator(value: ${p.value/100})
      ])`:`Card(color: Color(0xFF${qt.slice(1)}), child: Padding(
        padding: const EdgeInsets.all(16),
        child: Text(${Jt(et)}, style: TextStyle(color: Color(0xFF${$t.slice(1)}), fontSize: ${v.range==="字号"?p.value:16})),
      ))`;return{lang:"dart",kind:"Flutter · Dart",text:`import 'package:flutter/material.dart';

${H?`class Demo extends StatefulWidget {
  const Demo({super.key});
  @override
  State<Demo> createState() => _DemoState();
}

class _DemoState extends State<Demo> {
  bool checked = ${p.flag};`:`class Demo extends StatelessWidget {
  const Demo({super.key});`}

  @override
  Widget build(BuildContext context) {
    return ${pe};
  }
}`}}const O0=xt.lazy(()=>Yd(()=>import("./Lab-DjRF8LpR.js"),__vite__mapDeps([0,1]),import.meta.url)),N0=xt.lazy(()=>Yd(()=>import("./Start-jIA0HnPP.js"),__vite__mapDeps([2,1]),import.meta.url)),Kd=[["home","首页"],["components","组件"],["design","设计规范"],["start","快速开始"]];function Rd(){return location.hash.slice(1).replace(/^(catalog|components)\//,"")||"home"}function Jd(){return S.jsxs("a",{className:"brand",href:"#home",children:[S.jsx("img",{alt:"",src:"./z.svg",width:34}),"Zoooo UI"]})}function U0({close:v}){const p=xt.useRef(null),[_,r]=xt.useState(""),[C,N]=xt.useState(0),H=Ku.filter(U=>Vd(U,_));return xt.useEffect(()=>{p.current?.showModal()},[]),xt.useEffect(()=>{p.current?.querySelector(".picked")?.scrollIntoView({block:"nearest"})},[C]),S.jsx("dialog",{ref:p,className:"finder","aria-label":"搜索组件",onCancel:v,onClick:U=>{U.target===U.currentTarget&&v()},onKeyDown:U=>{["ArrowDown","ArrowUp"].includes(U.key)&&H.length&&(N((C+(U.key==="ArrowDown"?1:-1)+H.length)%H.length),U.preventDefault()),U.key==="Enter"&&H[C]&&(U.preventDefault(),location.hash=H[C].id,v())},children:S.jsxs("div",{children:[S.jsxs("label",{className:"find-input",children:[S.jsx(bf,{size:20}),S.jsx("input",{autoFocus:!0,autoComplete:"off",value:_,onChange:U=>{r(U.target.value),N(0)},placeholder:"搜索组件、演示和设计规范"}),S.jsx("button",{onClick:v,children:"Esc"})]}),S.jsxs("div",{className:"results",children:[H.map((U,M)=>S.jsxs("a",{className:M===C?"picked":"",href:"#"+U.id,onClick:v,onMouseMove:()=>N(M),children:[S.jsx(Xd,{size:16}),S.jsx("b",{children:U.title})," ",S.jsx("small",{children:U.name}),S.jsx("span",{}),U.group]},U.id)),!H.length&&S.jsx("div",{className:"empty",children:"没有找到相关组件，试试「按钮」或「Party」"})]}),S.jsxs("div",{className:"keyline",children:["↑ ↓ 选择 ",S.jsx(Ky,{size:13})," 进入"]})]})})}function j0({active:v}){const[p,_]=xt.useState(()=>localStorage.getItem("zui-theme")==="dark"),[r,C]=xt.useState(!1),[N,H]=xt.useState(!1);return xt.useEffect(()=>{document.documentElement.dataset.mode=p?"dark":"light",localStorage.setItem("zui-theme",p?"dark":"light")},[p]),xt.useEffect(()=>{const U=M=>{(M.metaKey||M.ctrlKey)&&M.key.toLowerCase()==="k"&&(M.preventDefault(),C(b=>!b)),M.key==="Escape"&&H(!1)};return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)},[]),S.jsx("header",{className:"topbar",children:S.jsxs("div",{className:"topinner",children:[S.jsx(Jd,{}),S.jsx("i",{className:"split"}),S.jsxs("button",{className:"find",onClick:()=>C(!0),"aria-label":"搜索组件",children:[S.jsx(bf,{size:17}),S.jsx("span",{children:"搜索组件"}),S.jsxs("kbd",{children:[S.jsx(Vy,{size:12})," K"]})]}),S.jsx("nav",{"data-open":N,children:Kd.map(([U,M])=>S.jsx("a",{"aria-current":v===U?"page":void 0,href:"#"+U,onClick:()=>H(!1),children:M},U))}),S.jsx("i",{className:"split"}),S.jsx("a",{href:Sf,target:"_blank",rel:"noreferrer","aria-label":"GitHub",className:"icon",children:S.jsx(Wy,{size:21})}),S.jsx("button",{"aria-label":p?"浅色主题":"深色主题",title:"切换主题",className:"icon",onClick:()=>_(!p),children:p?S.jsx(z0,{size:20}):S.jsx(i0,{size:20})}),S.jsx("button",{"aria-label":"导航",className:"icon hamburger",onClick:()=>H(!N),children:N?S.jsx(Qd,{}):S.jsx(l0,{})}),r&&S.jsx(U0,{close:()=>C(!1)})]})})}function B0(){return S.jsx("div",{className:"hero",children:S.jsxs("div",{className:"wrap hero-inner",children:[S.jsxs("div",{className:"pitch",children:[S.jsxs("a",{className:"release",href:Sf+"/releases/tag/v0.1.0",target:"_blank",rel:"noreferrer",children:[S.jsx("span",{children:"v0.1.0"})," 版本发布 ",S.jsx(Ld,{size:14,strokeWidth:2.3})]}),S.jsxs("h1",{children:["Zoooo ",S.jsx("span",{children:"UI"})]}),S.jsxs("p",{children:["面向多平台的交互组件库，在线预览、调节参数，",S.jsx("br",{className:"desktop"}),"一键复制各平台示例代码。"]}),S.jsxs("div",{className:"hero-actions",children:[S.jsxs("a",{className:"primary",href:"#start",children:["快速开始",S.jsx(wu,{size:18})]}),S.jsxs("a",{href:"#components",children:[S.jsx(Xd,{size:18}),"浏览组件"]})]})]}),S.jsx("div",{className:"artwork",children:S.jsx("img",{src:"./art/hero.webp",alt:"",fetchPriority:"high"})})]})})}const Hd=["action-button","liquid-glass-switch","party-room-badges","confirmation","segmented-tabs","toast-icon","member-avatar","glass","process-input","photo-print","party-room-card","compact-sidebar-settings"],qd=["blue","green","orange","violet","blue","green","orange","violet"];function R0({item:v}){const p=v.demo,_=(N=0)=>S.jsx("img",{className:"face",src:"./art/pal"+N+".svg",loading:"lazy",alt:""},N),r=(N=0)=>S.jsx("img",{className:"mini-photo",src:"./art/bay"+N+".svg",loading:"lazy",alt:""},N);if(["Action","Pill","Home","Provider","LobbyActions"].includes(p))return S.jsxs("div",{className:"mini-btn",children:[v.text,S.jsx(f0,{className:"cursor",fill:"#1b273d",stroke:"white",size:33,strokeWidth:1.6})]});if(p==="Badges")return S.jsxs("div",{className:"mini-tags",children:[S.jsx("b",{children:"等待中"}),S.jsx("b",{children:"进行中"}),S.jsx("b",{children:"我创建的"})]});if(p==="Toggle")return S.jsx("div",{className:"mini-switch",children:S.jsx("span",{})});if(p==="Confirm"||p==="Login")return S.jsxs("div",{className:"mini-form",children:[S.jsx("i",{}),S.jsx("i",{}),S.jsxs("div",{children:[S.jsx("b",{}),S.jsx("b",{}),v.id==="confirmation-three"&&S.jsx("b",{})]})]});if(p==="Tabs"||p==="PartyTabsDemo")return S.jsxs("div",{className:"mini-tabs",children:[S.jsx("b",{children:v.text}),p==="Tabs"?"隐私政策":"我的派对"]});if(p==="Notice")return S.jsxs("div",{className:"mini-toast",children:[v.id!=="toast-text"&&S.jsx(Qy,{size:16,color:"#61e0a2"}),v.text]});if(["Members","Avatar","Account","Visitor"].includes(p))return S.jsx("div",{className:"faces",children:[0,1,2].map(_)});if(p==="Thumbnail"||p==="Print"||p==="Room")return S.jsx("div",{className:"mini-print",children:r(p==="Room"?1:0)});if(p==="Glass"||p==="Select"||p==="Photos"||p==="Wheel")return S.jsx("div",{className:"mini-set "+p,children:[0,1,2].map(r)});if(p==="Input"||p==="Code")return S.jsxs("div",{className:"mini-field",children:[v.text,S.jsx(wu,{size:16})]});if(p==="Consent")return S.jsxs("div",{className:"mini-field",children:[S.jsx(Ly,{size:16}),"同意协议"]});if(p==="Loading")return S.jsx("div",{className:"mini-progress",children:S.jsx("i",{})});if(p==="Artwork")return S.jsx("img",{width:"60",alt:"",src:"./art/notice.svg"});if(v.id==="colors")return S.jsx("div",{className:"swatches",children:["#456bff","#18c799","#ffc257","#fa6582"].map(N=>S.jsx("i",{style:{background:N}},N))});if(v.id==="typography"||v.id==="user-card-name")return S.jsx("b",{style:{fontSize:40,color:"#3950cd"},children:"Aa"});const C={AlbumAdd:Py,Settings:s0,SideButton:ky,Menu:t0,Close:Qd,Scroll:d0,Phone:n0,ProfilePiece:Yy,Indicators:y0,Guide:g0}[p]||b0;return S.jsx("div",{className:"mini-icon",children:S.jsx(C,{size:29})})}function H0({page:v}){const p=v==="home",_=v==="design",[r,C]=xt.useState(_?Cn[2]:"全部"),[N,H]=xt.useState(""),U=[...Hd.map(b=>Zd(b)),...Ku.filter(b=>!Hd.includes(b.id))].filter(b=>(r==="全部"||r===b.section)&&Vd(b,N)),M=p?U.slice(0,12):U;return S.jsxs(S.Fragment,{children:[p&&S.jsx(B0,{}),S.jsxs("section",{className:"wrap gallery "+(p?"front":""),children:[S.jsxs("div",{className:"gallery-head",children:[S.jsxs("h2",{children:[_?"设计规范":"组件总览"," ",S.jsx("small",{children:U.length})]}),!p&&S.jsxs("label",{className:"filter",children:[S.jsx(bf,{size:16}),S.jsx("input",{placeholder:"按名称或关键词筛选",value:N,onChange:b=>H(b.target.value)})]}),p&&S.jsxs("a",{className:"jump",href:"#components",children:["查看全部 ",S.jsx(wu,{size:16})]})]}),!_&&S.jsx("div",{className:"filters",children:["全部",...Cn].map(b=>S.jsx("button",{"aria-pressed":b===r,onClick:()=>C(b),children:b},b))}),S.jsx("div",{className:"grid-list",children:M.map((b,G)=>S.jsxs("a",{href:"#"+b.id,className:"tile",children:[S.jsx("div",{className:"picture "+qd[G%qd.length],children:S.jsx(R0,{item:b})}),S.jsxs("div",{className:"tile-name",children:[S.jsx("b",{children:b.title}),S.jsx("small",{children:b.name}),S.jsx(Ld,{size:16})]})]},b.id))}),!U.length&&S.jsxs("div",{className:"empty",children:["没有匹配的组件"," ",S.jsx("button",{onClick:()=>{C(_?Cn[2]:"全部"),H("")},children:"清除筛选"})]}),p&&U.length>12&&S.jsxs("a",{href:"#components",className:"jump centered",children:["浏览完整目录 ",S.jsx(wu,{size:16})]})]})]})}function q0(){const[v,p]=xt.useState(Rd),_=Zd(v),r=_?_.section===Cn[2]?"design":"components":v;return xt.useEffect(()=>{const C=()=>p(Rd());return addEventListener("hashchange",C),()=>removeEventListener("hashchange",C)},[]),xt.useEffect(()=>{window.scrollTo(0,0),document.title=(_?.title||Kd.find(C=>C[0]===v)?.[1]||"组件库")+" · Zoooo UI"},[v]),S.jsxs(S.Fragment,{children:[S.jsx(j0,{active:r}),S.jsx("main",{children:S.jsx(xt.Suspense,{fallback:S.jsx("p",{className:"empty",children:"加载中…"}),children:_?S.jsx(O0,{item:_},v):v==="start"?S.jsx(N0,{}):["components","design","home"].includes(v)?S.jsx(H0,{page:v},v):S.jsxs("div",{className:"empty",children:["未找到这个页面。",S.jsx("a",{className:"jump",href:"#components",children:"浏览全部组件"})]})})}),!_&&S.jsx("footer",{children:S.jsxs("div",{className:"wrap",children:[S.jsx(Jd,{}),S.jsx("span",{children:S.jsx("a",{href:"./licenses.txt",target:"_blank",rel:"noreferrer",children:"MIT © Zoooo UI contributors"})}),S.jsx("a",{href:Sf,children:"GitHub ↗"})]})})]})}_y.createRoot(document.getElementById("root")).render(S.jsx(q0,{}));export{Ld as A,Ly as C,bf as S,Qd as X,Yd as _,Ey as a,Cn as b,St as c,C0 as d,Ku as e,A0 as f,Sf as g,Y0 as i,S as j,Vd as m,G0 as p,xt as r,L0 as s,E0 as z};
