const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GlassTile-dhEIzSNY.js","./scene-D1ASoQlt.js","./Lab-UHX8o-IY.js","./Copy-BVVIGIe5.js","./Lab-B6YAB-_6.css","./Start-BOUAsIn9.js"])))=>i.map(i=>d[i]);
(function(){const m=document.createElement("link").relList;if(m&&m.supports&&m.supports("modulepreload"))return;for(const z of document.querySelectorAll('link[rel="modulepreload"]'))r(z);new MutationObserver(z=>{for(const R of z)if(R.type==="childList")for(const N of R.addedNodes)N.tagName==="LINK"&&N.rel==="modulepreload"&&r(N)}).observe(document,{childList:!0,subtree:!0});function M(z){const R={};return z.integrity&&(R.integrity=z.integrity),z.referrerPolicy&&(R.referrerPolicy=z.referrerPolicy),z.crossOrigin==="use-credentials"?R.credentials="include":z.crossOrigin==="anonymous"?R.credentials="omit":R.credentials="same-origin",R}function r(z){if(z.ep)return;z.ep=!0;const R=M(z);fetch(z.href,R)}})();const Nh="modulepreload",kh=function(c,m){return new URL(c,m).href},kd={},ws=function(m,M,r){let z=Promise.resolve();if(M&&M.length>0){let x=function(U){return Promise.all(U.map(D=>Promise.resolve(D).then(X=>({status:"fulfilled",value:X}),X=>({status:"rejected",reason:X}))))};const N=document.getElementsByTagName("link"),O=document.querySelector("meta[property=csp-nonce]"),A=O?.nonce||O?.getAttribute("nonce");z=x(M.map(U=>{if(U=kh(U,r),U in kd)return;kd[U]=!0;const D=U.endsWith(".css"),X=D?'[rel="stylesheet"]':"";if(r)for(let Z=N.length-1;Z>=0;Z--){const ce=N[Z];if(ce.href===U&&(!D||ce.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${U}"]${X}`))return;const Q=document.createElement("link");if(Q.rel=D?"stylesheet":Nh,D||(Q.as="script"),Q.crossOrigin="",Q.href=U,A&&Q.setAttribute("nonce",A),document.head.appendChild(Q),D)return new Promise((Z,ce)=>{Q.addEventListener("load",Z),Q.addEventListener("error",()=>ce(new Error(`Unable to preload CSS for ${U}`)))})}))}function R(N){const O=new Event("vite:preloadError",{cancelable:!0});if(O.payload=N,window.dispatchEvent(O),!O.defaultPrevented)throw N}return z.then(N=>{for(const O of N||[])O.status==="rejected"&&R(O.reason);return m().catch(R)})};var hs={exports:{}},Tl={};var _d;function _h(){if(_d)return Tl;_d=1;var c=Symbol.for("react.transitional.element"),m=Symbol.for("react.fragment");function M(r,z,R){var N=null;if(R!==void 0&&(N=""+R),z.key!==void 0&&(N=""+z.key),"key"in z){R={};for(var O in z)O!=="key"&&(R[O]=z[O])}else R=z;return z=R.ref,{$$typeof:c,type:r,key:N,ref:z!==void 0?z:null,props:R}}return Tl.Fragment=m,Tl.jsx=M,Tl.jsxs=M,Tl}var Dd;function Dh(){return Dd||(Dd=1,hs.exports=_h()),hs.exports}var v=Dh(),gs={exports:{}},V={};var Od;function Oh(){if(Od)return V;Od=1;var c=Symbol.for("react.transitional.element"),m=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),z=Symbol.for("react.profiler"),R=Symbol.for("react.consumer"),N=Symbol.for("react.context"),O=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),X=Symbol.iterator;function Q(d){return d===null||typeof d!="object"?null:(d=X&&d[X]||d["@@iterator"],typeof d=="function"?d:null)}var Z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ce=Object.assign,ze={};function we(d,E,_){this.props=d,this.context=E,this.refs=ze,this.updater=_||Z}we.prototype.isReactComponent={},we.prototype.setState=function(d,E){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,E,"setState")},we.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function ot(){}ot.prototype=we.prototype;function je(d,E,_){this.props=d,this.context=E,this.refs=ze,this.updater=_||Z}var ae=je.prototype=new ot;ae.constructor=je,ce(ae,we.prototype),ae.isPureReactComponent=!0;var Je=Array.isArray;function Me(){}var W={H:null,A:null,T:null,S:null},He=Object.prototype.hasOwnProperty;function yt(d,E,_){var L=_.ref;return{$$typeof:c,type:d,key:E,ref:L!==void 0?L:null,props:_}}function ue(d,E){return yt(d.type,E,d.props)}function le(d){return typeof d=="object"&&d!==null&&d.$$typeof===c}function Re(d){var E={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(_){return E[_]})}var We=/\/+/g;function Ye(d,E){return typeof d=="object"&&d!==null&&d.key!=null?Re(""+d.key):E.toString(36)}function Ce(d){switch(d.status){case"fulfilled":return d.value;case"rejected":throw d.reason;default:switch(typeof d.status=="string"?d.then(Me,Me):(d.status="pending",d.then(function(E){d.status==="pending"&&(d.status="fulfilled",d.value=E)},function(E){d.status==="pending"&&(d.status="rejected",d.reason=E)})),d.status){case"fulfilled":return d.value;case"rejected":throw d.reason}}throw d}function w(d,E,_,L,K){var F=typeof d;(F==="undefined"||F==="boolean")&&(d=null);var re=!1;if(d===null)re=!0;else switch(F){case"bigint":case"string":case"number":re=!0;break;case"object":switch(d.$$typeof){case c:case m:re=!0;break;case U:return re=d._init,w(re(d._payload),E,_,L,K)}}if(re)return K=K(d),re=L===""?"."+Ye(d,0):L,Je(K)?(_="",re!=null&&(_=re.replace(We,"$&/")+"/"),w(K,E,_,"",function(Na){return Na})):K!=null&&(le(K)&&(K=ue(K,_+(K.key==null||d&&d.key===K.key?"":(""+K.key).replace(We,"$&/")+"/")+re)),E.push(K)),1;re=0;var Fe=L===""?".":L+":";if(Je(d))for(var Ne=0;Ne<d.length;Ne++)L=d[Ne],F=Fe+Ye(L,Ne),re+=w(L,E,_,F,K);else if(Ne=Q(d),typeof Ne=="function")for(d=Ne.call(d),Ne=0;!(L=d.next()).done;)L=L.value,F=Fe+Ye(L,Ne++),re+=w(L,E,_,F,K);else if(F==="object"){if(typeof d.then=="function")return w(Ce(d),E,_,L,K);throw E=String(d),Error("Objects are not valid as a React child (found: "+(E==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":E)+"). If you meant to render a collection of children, use an array instead.")}return re}function k(d,E,_){if(d==null)return d;var L=[],K=0;return w(d,L,"","",function(F){return E.call(_,F,K++)}),L}function G(d){if(d._status===-1){var E=d._result;E=E(),E.then(function(_){(d._status===0||d._status===-1)&&(d._status=1,d._result=_)},function(_){(d._status===0||d._status===-1)&&(d._status=2,d._result=_)}),d._status===-1&&(d._status=0,d._result=E)}if(d._status===1)return d._result.default;throw d._result}var Y=typeof reportError=="function"?reportError:function(d){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var E=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof d=="object"&&d!==null&&typeof d.message=="string"?String(d.message):String(d),error:d});if(!window.dispatchEvent(E))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",d);return}console.error(d)},fe={map:k,forEach:function(d,E,_){k(d,function(){E.apply(this,arguments)},_)},count:function(d){var E=0;return k(d,function(){E++}),E},toArray:function(d){return k(d,function(E){return E})||[]},only:function(d){if(!le(d))throw Error("React.Children.only expected to receive a single React element child.");return d}};return V.Activity=D,V.Children=fe,V.Component=we,V.Fragment=M,V.Profiler=z,V.PureComponent=je,V.StrictMode=r,V.Suspense=A,V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,V.__COMPILER_RUNTIME={__proto__:null,c:function(d){return W.H.useMemoCache(d)}},V.cache=function(d){return function(){return d.apply(null,arguments)}},V.cacheSignal=function(){return null},V.cloneElement=function(d,E,_){if(d==null)throw Error("The argument must be a React element, but you passed "+d+".");var L=ce({},d.props),K=d.key;if(E!=null)for(F in E.key!==void 0&&(K=""+E.key),E)!He.call(E,F)||F==="key"||F==="__self"||F==="__source"||F==="ref"&&E.ref===void 0||(L[F]=E[F]);var F=arguments.length-2;if(F===1)L.children=_;else if(1<F){for(var re=Array(F),Fe=0;Fe<F;Fe++)re[Fe]=arguments[Fe+2];L.children=re}return yt(d.type,K,L)},V.createContext=function(d){return d={$$typeof:N,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null},d.Provider=d,d.Consumer={$$typeof:R,_context:d},d},V.createElement=function(d,E,_){var L,K={},F=null;if(E!=null)for(L in E.key!==void 0&&(F=""+E.key),E)He.call(E,L)&&L!=="key"&&L!=="__self"&&L!=="__source"&&(K[L]=E[L]);var re=arguments.length-2;if(re===1)K.children=_;else if(1<re){for(var Fe=Array(re),Ne=0;Ne<re;Ne++)Fe[Ne]=arguments[Ne+2];K.children=Fe}if(d&&d.defaultProps)for(L in re=d.defaultProps,re)K[L]===void 0&&(K[L]=re[L]);return yt(d,F,K)},V.createRef=function(){return{current:null}},V.forwardRef=function(d){return{$$typeof:O,render:d}},V.isValidElement=le,V.lazy=function(d){return{$$typeof:U,_payload:{_status:-1,_result:d},_init:G}},V.memo=function(d,E){return{$$typeof:x,type:d,compare:E===void 0?null:E}},V.startTransition=function(d){var E=W.T,_={};W.T=_;try{var L=d(),K=W.S;K!==null&&K(_,L),typeof L=="object"&&L!==null&&typeof L.then=="function"&&L.then(Me,Y)}catch(F){Y(F)}finally{E!==null&&_.types!==null&&(E.types=_.types),W.T=E}},V.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},V.use=function(d){return W.H.use(d)},V.useActionState=function(d,E,_){return W.H.useActionState(d,E,_)},V.useCallback=function(d,E){return W.H.useCallback(d,E)},V.useContext=function(d){return W.H.useContext(d)},V.useDebugValue=function(){},V.useDeferredValue=function(d,E){return W.H.useDeferredValue(d,E)},V.useEffect=function(d,E){return W.H.useEffect(d,E)},V.useEffectEvent=function(d){return W.H.useEffectEvent(d)},V.useId=function(){return W.H.useId()},V.useImperativeHandle=function(d,E,_){return W.H.useImperativeHandle(d,E,_)},V.useInsertionEffect=function(d,E){return W.H.useInsertionEffect(d,E)},V.useLayoutEffect=function(d,E){return W.H.useLayoutEffect(d,E)},V.useMemo=function(d,E){return W.H.useMemo(d,E)},V.useOptimistic=function(d,E){return W.H.useOptimistic(d,E)},V.useReducer=function(d,E,_){return W.H.useReducer(d,E,_)},V.useRef=function(d){return W.H.useRef(d)},V.useState=function(d){return W.H.useState(d)},V.useSyncExternalStore=function(d,E,_){return W.H.useSyncExternalStore(d,E,_)},V.useTransition=function(){return W.H.useTransition()},V.version="19.2.3",V}var Bd;function Ts(){return Bd||(Bd=1,gs.exports=Oh()),gs.exports}var ve=Ts(),ys={exports:{}},Cl={},bs={exports:{}},vs={};var Ld;function Bh(){return Ld||(Ld=1,(function(c){function m(w,k){var G=w.length;w.push(k);e:for(;0<G;){var Y=G-1>>>1,fe=w[Y];if(0<z(fe,k))w[Y]=k,w[G]=fe,G=Y;else break e}}function M(w){return w.length===0?null:w[0]}function r(w){if(w.length===0)return null;var k=w[0],G=w.pop();if(G!==k){w[0]=G;e:for(var Y=0,fe=w.length,d=fe>>>1;Y<d;){var E=2*(Y+1)-1,_=w[E],L=E+1,K=w[L];if(0>z(_,G))L<fe&&0>z(K,_)?(w[Y]=K,w[L]=G,Y=L):(w[Y]=_,w[E]=G,Y=E);else if(L<fe&&0>z(K,G))w[Y]=K,w[L]=G,Y=L;else break e}}return k}function z(w,k){var G=w.sortIndex-k.sortIndex;return G!==0?G:w.id-k.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var R=performance;c.unstable_now=function(){return R.now()}}else{var N=Date,O=N.now();c.unstable_now=function(){return N.now()-O}}var A=[],x=[],U=1,D=null,X=3,Q=!1,Z=!1,ce=!1,ze=!1,we=typeof setTimeout=="function"?setTimeout:null,ot=typeof clearTimeout=="function"?clearTimeout:null,je=typeof setImmediate<"u"?setImmediate:null;function ae(w){for(var k=M(x);k!==null;){if(k.callback===null)r(x);else if(k.startTime<=w)r(x),k.sortIndex=k.expirationTime,m(A,k);else break;k=M(x)}}function Je(w){if(ce=!1,ae(w),!Z)if(M(A)!==null)Z=!0,Me||(Me=!0,Re());else{var k=M(x);k!==null&&Ce(Je,k.startTime-w)}}var Me=!1,W=-1,He=5,yt=-1;function ue(){return ze?!0:!(c.unstable_now()-yt<He)}function le(){if(ze=!1,Me){var w=c.unstable_now();yt=w;var k=!0;try{e:{Z=!1,ce&&(ce=!1,ot(W),W=-1),Q=!0;var G=X;try{t:{for(ae(w),D=M(A);D!==null&&!(D.expirationTime>w&&ue());){var Y=D.callback;if(typeof Y=="function"){D.callback=null,X=D.priorityLevel;var fe=Y(D.expirationTime<=w);if(w=c.unstable_now(),typeof fe=="function"){D.callback=fe,ae(w),k=!0;break t}D===M(A)&&r(A),ae(w)}else r(A);D=M(A)}if(D!==null)k=!0;else{var d=M(x);d!==null&&Ce(Je,d.startTime-w),k=!1}}break e}finally{D=null,X=G,Q=!1}k=void 0}}finally{k?Re():Me=!1}}}var Re;if(typeof je=="function")Re=function(){je(le)};else if(typeof MessageChannel<"u"){var We=new MessageChannel,Ye=We.port2;We.port1.onmessage=le,Re=function(){Ye.postMessage(null)}}else Re=function(){we(le,0)};function Ce(w,k){W=we(function(){w(c.unstable_now())},k)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(w){w.callback=null},c.unstable_forceFrameRate=function(w){0>w||125<w?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):He=0<w?Math.floor(1e3/w):5},c.unstable_getCurrentPriorityLevel=function(){return X},c.unstable_next=function(w){switch(X){case 1:case 2:case 3:var k=3;break;default:k=X}var G=X;X=k;try{return w()}finally{X=G}},c.unstable_requestPaint=function(){ze=!0},c.unstable_runWithPriority=function(w,k){switch(w){case 1:case 2:case 3:case 4:case 5:break;default:w=3}var G=X;X=w;try{return k()}finally{X=G}},c.unstable_scheduleCallback=function(w,k,G){var Y=c.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?Y+G:Y):G=Y,w){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=G+fe,w={id:U++,callback:k,priorityLevel:w,startTime:G,expirationTime:fe,sortIndex:-1},G>Y?(w.sortIndex=G,m(x,w),M(A)===null&&w===M(x)&&(ce?(ot(W),W=-1):ce=!0,Ce(Je,G-Y))):(w.sortIndex=fe,m(A,w),Z||Q||(Z=!0,Me||(Me=!0,Re()))),w},c.unstable_shouldYield=ue,c.unstable_wrapCallback=function(w){var k=X;return function(){var G=X;X=k;try{return w.apply(this,arguments)}finally{X=G}}}})(vs)),vs}var jd;function Lh(){return jd||(jd=1,bs.exports=Bh()),bs.exports}var xs={exports:{}},$e={};var Ud;function jh(){if(Ud)return $e;Ud=1;var c=Ts();function m(A){var x="https://react.dev/errors/"+A;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var U=2;U<arguments.length;U++)x+="&args[]="+encodeURIComponent(arguments[U])}return"Minified React error #"+A+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function M(){}var r={d:{f:M,r:function(){throw Error(m(522))},D:M,C:M,L:M,m:M,X:M,S:M,M},p:0,findDOMNode:null},z=Symbol.for("react.portal");function R(A,x,U){var D=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:D==null?null:""+D,children:A,containerInfo:x,implementation:U}}var N=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function O(A,x){if(A==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return $e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,$e.createPortal=function(A,x){var U=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(m(299));return R(A,x,null,U)},$e.flushSync=function(A){var x=N.T,U=r.p;try{if(N.T=null,r.p=2,A)return A()}finally{N.T=x,r.p=U,r.d.f()}},$e.preconnect=function(A,x){typeof A=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,r.d.C(A,x))},$e.prefetchDNS=function(A){typeof A=="string"&&r.d.D(A)},$e.preinit=function(A,x){if(typeof A=="string"&&x&&typeof x.as=="string"){var U=x.as,D=O(U,x.crossOrigin),X=typeof x.integrity=="string"?x.integrity:void 0,Q=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;U==="style"?r.d.S(A,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:D,integrity:X,fetchPriority:Q}):U==="script"&&r.d.X(A,{crossOrigin:D,integrity:X,fetchPriority:Q,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},$e.preinitModule=function(A,x){if(typeof A=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var U=O(x.as,x.crossOrigin);r.d.M(A,{crossOrigin:U,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0})}}else x==null&&r.d.M(A)},$e.preload=function(A,x){if(typeof A=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var U=x.as,D=O(U,x.crossOrigin);r.d.L(A,U,{crossOrigin:D,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},$e.preloadModule=function(A,x){if(typeof A=="string")if(x){var U=O(x.as,x.crossOrigin);r.d.m(A,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:U,integrity:typeof x.integrity=="string"?x.integrity:void 0})}else r.d.m(A)},$e.requestFormReset=function(A){r.d.r(A)},$e.unstable_batchedUpdates=function(A,x){return A(x)},$e.useFormState=function(A,x,U){return N.H.useFormState(A,x,U)},$e.useFormStatus=function(){return N.H.useHostTransitionStatus()},$e.version="19.2.3",$e}var Hd;function Uh(){if(Hd)return xs.exports;Hd=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(m){console.error(m)}}return c(),xs.exports=jh(),xs.exports}var qd;function Hh(){if(qd)return Cl;qd=1;var c=Lh(),m=Ts(),M=Uh();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function z(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function R(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function N(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function O(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(R(e)!==e)throw Error(r(188))}function x(e){var t=e.alternate;if(!t){if(t=R(e),t===null)throw Error(r(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return A(l),e;if(i===a)return A(l),t;i=i.sibling}throw Error(r(188))}if(n.return!==a.return)n=l,a=i;else{for(var o=!1,u=l.child;u;){if(u===n){o=!0,n=l,a=i;break}if(u===a){o=!0,a=l,n=i;break}u=u.sibling}if(!o){for(u=i.child;u;){if(u===n){o=!0,n=i,a=l;break}if(u===a){o=!0,a=i,n=l;break}u=u.sibling}if(!o)throw Error(r(189))}}if(n.alternate!==a)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function U(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=U(e),t!==null)return t;e=e.sibling}return null}var D=Object.assign,X=Symbol.for("react.element"),Q=Symbol.for("react.transitional.element"),Z=Symbol.for("react.portal"),ce=Symbol.for("react.fragment"),ze=Symbol.for("react.strict_mode"),we=Symbol.for("react.profiler"),ot=Symbol.for("react.consumer"),je=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),Je=Symbol.for("react.suspense"),Me=Symbol.for("react.suspense_list"),W=Symbol.for("react.memo"),He=Symbol.for("react.lazy"),yt=Symbol.for("react.activity"),ue=Symbol.for("react.memo_cache_sentinel"),le=Symbol.iterator;function Re(e){return e===null||typeof e!="object"?null:(e=le&&e[le]||e["@@iterator"],typeof e=="function"?e:null)}var We=Symbol.for("react.client.reference");function Ye(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===We?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ce:return"Fragment";case we:return"Profiler";case ze:return"StrictMode";case Je:return"Suspense";case Me:return"SuspenseList";case yt:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Z:return"Portal";case je:return e.displayName||"Context";case ot:return(e._context.displayName||"Context")+".Consumer";case ae:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case W:return t=e.displayName||null,t!==null?t:Ye(e.type)||"Memo";case He:t=e._payload,e=e._init;try{return Ye(e(t))}catch{}}return null}var Ce=Array.isArray,w=m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=M.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G={pending:!1,data:null,method:null,action:null},Y=[],fe=-1;function d(e){return{current:e}}function E(e){0>fe||(e.current=Y[fe],Y[fe]=null,fe--)}function _(e,t){fe++,Y[fe]=e.current,e.current=t}var L=d(null),K=d(null),F=d(null),re=d(null);function Fe(e,t){switch(_(F,t),_(K,e),_(L,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ed(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ed(t),e=td(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}E(L),_(L,e)}function Ne(){E(L),E(K),E(F)}function Na(e){e.memoizedState!==null&&_(re,e);var t=L.current,n=td(t,e.type);t!==n&&(_(K,e),_(L,n))}function Nl(e){K.current===e&&(E(L),E(K)),re.current===e&&(E(re),vl._currentValue=G)}var Wi,Rs;function An(e){if(Wi===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Wi=t&&t[1]||"",Rs=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wi+e+Rs}var Fi=!1;function Pi(e,t){if(!e||Fi)return"";Fi=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var C=function(){throw Error()};if(Object.defineProperty(C.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(C,[])}catch(b){var y=b}Reflect.construct(e,[],C)}else{try{C.call()}catch(b){y=b}e.call(C.prototype)}}else{try{throw Error()}catch(b){y=b}(C=e())&&typeof C.catch=="function"&&C.catch(function(){})}}catch(b){if(b&&y&&typeof b.stack=="string")return[b.stack,y.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),o=i[0],u=i[1];if(o&&u){var s=o.split(`
`),g=u.split(`
`);for(l=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;l<g.length&&!g[l].includes("DetermineComponentFrameRoot");)l++;if(a===s.length||l===g.length)for(a=s.length-1,l=g.length-1;1<=a&&0<=l&&s[a]!==g[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==g[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==g[l]){var S=`
`+s[a].replace(" at new "," at ");return e.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",e.displayName)),S}while(1<=a&&0<=l);break}}}finally{Fi=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?An(n):""}function um(e,t){switch(e.tag){case 26:case 27:case 5:return An(e.type);case 16:return An("Lazy");case 13:return e.child!==t&&t!==null?An("Suspense Fallback"):An("Suspense");case 19:return An("SuspenseList");case 0:case 15:return Pi(e.type,!1);case 11:return Pi(e.type.render,!1);case 1:return Pi(e.type,!0);case 31:return An("Activity");default:return""}}function Ns(e){try{var t="",n=null;do t+=um(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ii=Object.prototype.hasOwnProperty,eo=c.unstable_scheduleCallback,to=c.unstable_cancelCallback,sm=c.unstable_shouldYield,cm=c.unstable_requestPaint,ut=c.unstable_now,rm=c.unstable_getCurrentPriorityLevel,ks=c.unstable_ImmediatePriority,_s=c.unstable_UserBlockingPriority,kl=c.unstable_NormalPriority,fm=c.unstable_LowPriority,Ds=c.unstable_IdlePriority,dm=c.log,mm=c.unstable_setDisableYieldValue,ka=null,st=null;function tn(e){if(typeof dm=="function"&&mm(e),st&&typeof st.setStrictMode=="function")try{st.setStrictMode(ka,e)}catch{}}var ct=Math.clz32?Math.clz32:gm,pm=Math.log,hm=Math.LN2;function gm(e){return e>>>=0,e===0?32:31-(pm(e)/hm|0)|0}var _l=256,Dl=262144,Ol=4194304;function Mn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Bl(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var u=a&134217727;return u!==0?(a=u&~i,a!==0?l=Mn(a):(o&=u,o!==0?l=Mn(o):n||(n=u&~e,n!==0&&(l=Mn(n))))):(u=a&~i,u!==0?l=Mn(u):o!==0?l=Mn(o):n||(n=a&~e,n!==0&&(l=Mn(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function _a(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ym(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Os(){var e=Ol;return Ol<<=1,(Ol&62914560)===0&&(Ol=4194304),e}function no(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Da(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function bm(e,t,n,a,l,i){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var u=e.entanglements,s=e.expirationTimes,g=e.hiddenUpdates;for(n=o&~n;0<n;){var S=31-ct(n),C=1<<S;u[S]=0,s[S]=-1;var y=g[S];if(y!==null)for(g[S]=null,S=0;S<y.length;S++){var b=y[S];b!==null&&(b.lane&=-536870913)}n&=~C}a!==0&&Bs(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(o&~t))}function Bs(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-ct(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Ls(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-ct(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function js(e,t){var n=t&-t;return n=(n&42)!==0?1:ao(n),(n&(e.suspendedLanes|t))!==0?0:n}function ao(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function lo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Us(){var e=k.p;return e!==0?e:(e=window.event,e===void 0?32:Cd(e.type))}function Hs(e,t){var n=k.p;try{return k.p=e,t()}finally{k.p=n}}var nn=Math.random().toString(36).slice(2),Xe="__reactFiber$"+nn,Ie="__reactProps$"+nn,Zn="__reactContainer$"+nn,io="__reactEvents$"+nn,vm="__reactListeners$"+nn,xm="__reactHandles$"+nn,qs="__reactResources$"+nn,Oa="__reactMarker$"+nn;function oo(e){delete e[Xe],delete e[Ie],delete e[io],delete e[vm],delete e[xm]}function Kn(e){var t=e[Xe];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Zn]||n[Xe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=sd(e);e!==null;){if(n=e[Xe])return n;e=sd(e)}return t}e=n,n=e.parentNode}return null}function Jn(e){if(e=e[Xe]||e[Zn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ba(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(r(33))}function $n(e){var t=e[qs];return t||(t=e[qs]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function qe(e){e[Oa]=!0}var Gs=new Set,Ys={};function Rn(e,t){Wn(e,t),Wn(e+"Capture",t)}function Wn(e,t){for(Ys[e]=t,e=0;e<t.length;e++)Gs.add(t[e])}var Sm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xs={},Qs={};function wm(e){return Ii.call(Qs,e)?!0:Ii.call(Xs,e)?!1:Sm.test(e)?Qs[e]=!0:(Xs[e]=!0,!1)}function Ll(e,t,n){if(wm(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function jl(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function jt(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}function bt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Vs(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Tm(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){n=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function uo(e){if(!e._valueTracker){var t=Vs(e)?"checked":"value";e._valueTracker=Tm(e,t,""+e[t])}}function Zs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Vs(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Ul(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Cm=/[\n"\\]/g;function vt(e){return e.replace(Cm,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function so(e,t,n,a,l,i,o,u){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+bt(t)):e.value!==""+bt(t)&&(e.value=""+bt(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?co(e,o,bt(t)):n!=null?co(e,o,bt(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+bt(u):e.removeAttribute("name")}function Ks(e,t,n,a,l,i,o,u){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){uo(e);return}n=n!=null?""+bt(n):"",t=t!=null?""+bt(t):n,u||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=u?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),uo(e)}function co(e,t,n){t==="number"&&Ul(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Fn(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+bt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Js(e,t,n){if(t!=null&&(t=""+bt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+bt(n):""}function $s(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(r(92));if(Ce(a)){if(1<a.length)throw Error(r(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=bt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),uo(e)}function Pn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var zm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ws(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||zm.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Fs(e,t,n){if(t!=null&&typeof t!="object")throw Error(r(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&Ws(e,l,a)}else for(var i in t)t.hasOwnProperty(i)&&Ws(e,i,t[i])}function ro(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Em=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Am=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hl(e){return Am.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ut(){}var fo=null;function mo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var In=null,ea=null;function Ps(e){var t=Jn(e);if(t&&(e=t.stateNode)){var n=e[Ie]||null;e:switch(e=t.stateNode,t.type){case"input":if(so(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+vt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[Ie]||null;if(!l)throw Error(r(90));so(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Zs(a)}break e;case"textarea":Js(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Fn(e,!!n.multiple,t,!1)}}}var po=!1;function Is(e,t,n){if(po)return e(t,n);po=!0;try{var a=e(t);return a}finally{if(po=!1,(In!==null||ea!==null)&&(Ei(),In&&(t=In,e=ea,ea=In=null,Ps(t),e)))for(t=0;t<e.length;t++)Ps(e[t])}}function La(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Ie]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(r(231,t,typeof n));return n}var Ht=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ho=!1;if(Ht)try{var ja={};Object.defineProperty(ja,"passive",{get:function(){ho=!0}}),window.addEventListener("test",ja,ja),window.removeEventListener("test",ja,ja)}catch{ho=!1}var an=null,go=null,ql=null;function ec(){if(ql)return ql;var e,t=go,n=t.length,a,l="value"in an?an.value:an.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(a=1;a<=o&&t[n-a]===l[i-a];a++);return ql=l.slice(e,1<a?1-a:void 0)}function Gl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Yl(){return!0}function tc(){return!1}function et(e){function t(n,a,l,i,o){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(i):i[u]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Yl:tc,this.isPropagationStopped=tc,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Yl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Yl)},persist:function(){},isPersistent:Yl}),t}var Nn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xl=et(Nn),Ua=D({},Nn,{view:0,detail:0}),Mm=et(Ua),yo,bo,Ha,Ql=D({},Ua,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ha&&(Ha&&e.type==="mousemove"?(yo=e.screenX-Ha.screenX,bo=e.screenY-Ha.screenY):bo=yo=0,Ha=e),yo)},movementY:function(e){return"movementY"in e?e.movementY:bo}}),nc=et(Ql),Rm=D({},Ql,{dataTransfer:0}),Nm=et(Rm),km=D({},Ua,{relatedTarget:0}),vo=et(km),_m=D({},Nn,{animationName:0,elapsedTime:0,pseudoElement:0}),Dm=et(_m),Om=D({},Nn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Bm=et(Om),Lm=D({},Nn,{data:0}),ac=et(Lm),jm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Um={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Hm[e])?!!t[e]:!1}function xo(){return qm}var Gm=D({},Ua,{key:function(e){if(e.key){var t=jm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Gl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Um[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xo,charCode:function(e){return e.type==="keypress"?Gl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Gl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ym=et(Gm),Xm=D({},Ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lc=et(Xm),Qm=D({},Ua,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xo}),Vm=et(Qm),Zm=D({},Nn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Km=et(Zm),Jm=D({},Ql,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),$m=et(Jm),Wm=D({},Nn,{newState:0,oldState:0}),Fm=et(Wm),Pm=[9,13,27,32],So=Ht&&"CompositionEvent"in window,qa=null;Ht&&"documentMode"in document&&(qa=document.documentMode);var Im=Ht&&"TextEvent"in window&&!qa,ic=Ht&&(!So||qa&&8<qa&&11>=qa),oc=" ",uc=!1;function sc(e,t){switch(e){case"keyup":return Pm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ta=!1;function ep(e,t){switch(e){case"compositionend":return cc(t);case"keypress":return t.which!==32?null:(uc=!0,oc);case"textInput":return e=t.data,e===oc&&uc?null:e;default:return null}}function tp(e,t){if(ta)return e==="compositionend"||!So&&sc(e,t)?(e=ec(),ql=go=an=null,ta=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ic&&t.locale!=="ko"?null:t.data;default:return null}}var np={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!np[e.type]:t==="textarea"}function fc(e,t,n,a){In?ea?ea.push(a):ea=[a]:In=a,t=Di(t,"onChange"),0<t.length&&(n=new Xl("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Ga=null,Ya=null;function ap(e){Jf(e,0)}function Vl(e){var t=Ba(e);if(Zs(t))return e}function dc(e,t){if(e==="change")return t}var mc=!1;if(Ht){var wo;if(Ht){var To="oninput"in document;if(!To){var pc=document.createElement("div");pc.setAttribute("oninput","return;"),To=typeof pc.oninput=="function"}wo=To}else wo=!1;mc=wo&&(!document.documentMode||9<document.documentMode)}function hc(){Ga&&(Ga.detachEvent("onpropertychange",gc),Ya=Ga=null)}function gc(e){if(e.propertyName==="value"&&Vl(Ya)){var t=[];fc(t,Ya,e,mo(e)),Is(ap,t)}}function lp(e,t,n){e==="focusin"?(hc(),Ga=t,Ya=n,Ga.attachEvent("onpropertychange",gc)):e==="focusout"&&hc()}function ip(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Vl(Ya)}function op(e,t){if(e==="click")return Vl(t)}function up(e,t){if(e==="input"||e==="change")return Vl(t)}function sp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var rt=typeof Object.is=="function"?Object.is:sp;function Xa(e,t){if(rt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Ii.call(t,l)||!rt(e[l],t[l]))return!1}return!0}function yc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bc(e,t){var n=yc(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=yc(n)}}function vc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?vc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ul(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ul(e.document)}return t}function Co(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var cp=Ht&&"documentMode"in document&&11>=document.documentMode,na=null,zo=null,Qa=null,Eo=!1;function Sc(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Eo||na==null||na!==Ul(a)||(a=na,"selectionStart"in a&&Co(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Qa&&Xa(Qa,a)||(Qa=a,a=Di(zo,"onSelect"),0<a.length&&(t=new Xl("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=na)))}function kn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var aa={animationend:kn("Animation","AnimationEnd"),animationiteration:kn("Animation","AnimationIteration"),animationstart:kn("Animation","AnimationStart"),transitionrun:kn("Transition","TransitionRun"),transitionstart:kn("Transition","TransitionStart"),transitioncancel:kn("Transition","TransitionCancel"),transitionend:kn("Transition","TransitionEnd")},Ao={},wc={};Ht&&(wc=document.createElement("div").style,"AnimationEvent"in window||(delete aa.animationend.animation,delete aa.animationiteration.animation,delete aa.animationstart.animation),"TransitionEvent"in window||delete aa.transitionend.transition);function _n(e){if(Ao[e])return Ao[e];if(!aa[e])return e;var t=aa[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in wc)return Ao[e]=t[n];return e}var Tc=_n("animationend"),Cc=_n("animationiteration"),zc=_n("animationstart"),rp=_n("transitionrun"),fp=_n("transitionstart"),dp=_n("transitioncancel"),Ec=_n("transitionend"),Ac=new Map,Mo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Mo.push("scrollEnd");function Mt(e,t){Ac.set(e,t),Rn(t,[e])}var Zl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},xt=[],la=0,Ro=0;function Kl(){for(var e=la,t=Ro=la=0;t<e;){var n=xt[t];xt[t++]=null;var a=xt[t];xt[t++]=null;var l=xt[t];xt[t++]=null;var i=xt[t];if(xt[t++]=null,a!==null&&l!==null){var o=a.pending;o===null?l.next=l:(l.next=o.next,o.next=l),a.pending=l}i!==0&&Mc(n,l,i)}}function Jl(e,t,n,a){xt[la++]=e,xt[la++]=t,xt[la++]=n,xt[la++]=a,Ro|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function No(e,t,n,a){return Jl(e,t,n,a),$l(e)}function Dn(e,t){return Jl(e,null,null,t),$l(e)}function Mc(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-ct(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function $l(e){if(50<dl)throw dl=0,Hu=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ia={};function mp(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ft(e,t,n,a){return new mp(e,t,n,a)}function ko(e){return e=e.prototype,!(!e||!e.isReactComponent)}function qt(e,t){var n=e.alternate;return n===null?(n=ft(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Rc(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wl(e,t,n,a,l,i){var o=0;if(a=e,typeof e=="function")ko(e)&&(o=1);else if(typeof e=="string")o=bh(e,n,L.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case yt:return e=ft(31,n,t,l),e.elementType=yt,e.lanes=i,e;case ce:return On(n.children,l,i,t);case ze:o=8,l|=24;break;case we:return e=ft(12,n,t,l|2),e.elementType=we,e.lanes=i,e;case Je:return e=ft(13,n,t,l),e.elementType=Je,e.lanes=i,e;case Me:return e=ft(19,n,t,l),e.elementType=Me,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case je:o=10;break e;case ot:o=9;break e;case ae:o=11;break e;case W:o=14;break e;case He:o=16,a=null;break e}o=29,n=Error(r(130,e===null?"null":typeof e,"")),a=null}return t=ft(o,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function On(e,t,n,a){return e=ft(7,e,a,t),e.lanes=n,e}function _o(e,t,n){return e=ft(6,e,null,t),e.lanes=n,e}function Nc(e){var t=ft(18,null,null,0);return t.stateNode=e,t}function Do(e,t,n){return t=ft(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var kc=new WeakMap;function St(e,t){if(typeof e=="object"&&e!==null){var n=kc.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ns(t)},kc.set(e,t),t)}return{value:e,source:t,stack:Ns(t)}}var oa=[],ua=0,Fl=null,Va=0,wt=[],Tt=0,ln=null,Dt=1,Ot="";function Gt(e,t){oa[ua++]=Va,oa[ua++]=Fl,Fl=e,Va=t}function _c(e,t,n){wt[Tt++]=Dt,wt[Tt++]=Ot,wt[Tt++]=ln,ln=e;var a=Dt;e=Ot;var l=32-ct(a)-1;a&=~(1<<l),n+=1;var i=32-ct(t)+l;if(30<i){var o=l-l%5;i=(a&(1<<o)-1).toString(32),a>>=o,l-=o,Dt=1<<32-ct(t)+l|n<<l|a,Ot=i+e}else Dt=1<<i|n<<l|a,Ot=e}function Oo(e){e.return!==null&&(Gt(e,1),_c(e,1,0))}function Bo(e){for(;e===Fl;)Fl=oa[--ua],oa[ua]=null,Va=oa[--ua],oa[ua]=null;for(;e===ln;)ln=wt[--Tt],wt[Tt]=null,Ot=wt[--Tt],wt[Tt]=null,Dt=wt[--Tt],wt[Tt]=null}function Dc(e,t){wt[Tt++]=Dt,wt[Tt++]=Ot,wt[Tt++]=ln,Dt=t.id,Ot=t.overflow,ln=e}var Qe=null,xe=null,ne=!1,on=null,Ct=!1,Lo=Error(r(519));function un(e){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Za(St(t,e)),Lo}function Oc(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Xe]=e,t[Ie]=a,n){case"dialog":I("cancel",t),I("close",t);break;case"iframe":case"object":case"embed":I("load",t);break;case"video":case"audio":for(n=0;n<pl.length;n++)I(pl[n],t);break;case"source":I("error",t);break;case"img":case"image":case"link":I("error",t),I("load",t);break;case"details":I("toggle",t);break;case"input":I("invalid",t),Ks(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":I("invalid",t);break;case"textarea":I("invalid",t),$s(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Pf(t.textContent,n)?(a.popover!=null&&(I("beforetoggle",t),I("toggle",t)),a.onScroll!=null&&I("scroll",t),a.onScrollEnd!=null&&I("scrollend",t),a.onClick!=null&&(t.onclick=Ut),t=!0):t=!1,t||un(e,!0)}function Bc(e){for(Qe=e.return;Qe;)switch(Qe.tag){case 5:case 31:case 13:Ct=!1;return;case 27:case 3:Ct=!0;return;default:Qe=Qe.return}}function sa(e){if(e!==Qe)return!1;if(!ne)return Bc(e),ne=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||es(e.type,e.memoizedProps)),n=!n),n&&xe&&un(e),Bc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));xe=ud(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));xe=ud(e)}else t===27?(t=xe,Sn(e.type)?(e=is,is=null,xe=e):xe=t):xe=Qe?Et(e.stateNode.nextSibling):null;return!0}function Bn(){xe=Qe=null,ne=!1}function jo(){var e=on;return e!==null&&(lt===null?lt=e:lt.push.apply(lt,e),on=null),e}function Za(e){on===null?on=[e]:on.push(e)}var Uo=d(null),Ln=null,Yt=null;function sn(e,t,n){_(Uo,t._currentValue),t._currentValue=n}function Xt(e){e._currentValue=Uo.current,E(Uo)}function Ho(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function qo(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var o=l.child;i=i.firstContext;e:for(;i!==null;){var u=i;i=l;for(var s=0;s<t.length;s++)if(u.context===t[s]){i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Ho(i.return,n,e),a||(o=null);break e}i=u.next}}else if(l.tag===18){if(o=l.return,o===null)throw Error(r(341));o.lanes|=n,i=o.alternate,i!==null&&(i.lanes|=n),Ho(o,n,e),o=null}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===e){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}}function ca(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var o=l.alternate;if(o===null)throw Error(r(387));if(o=o.memoizedProps,o!==null){var u=l.type;rt(l.pendingProps.value,o.value)||(e!==null?e.push(u):e=[u])}}else if(l===re.current){if(o=l.alternate,o===null)throw Error(r(387));o.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(vl):e=[vl])}l=l.return}e!==null&&qo(t,e,n,a),t.flags|=262144}function Pl(e){for(e=e.firstContext;e!==null;){if(!rt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function jn(e){Ln=e,Yt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ve(e){return Lc(Ln,e)}function Il(e,t){return Ln===null&&jn(e),Lc(e,t)}function Lc(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Yt===null){if(e===null)throw Error(r(308));Yt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Yt=Yt.next=t;return n}var pp=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},hp=c.unstable_scheduleCallback,gp=c.unstable_NormalPriority,De={$$typeof:je,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Go(){return{controller:new pp,data:new Map,refCount:0}}function Ka(e){e.refCount--,e.refCount===0&&hp(gp,function(){e.controller.abort()})}var Ja=null,Yo=0,ra=0,fa=null;function yp(e,t){if(Ja===null){var n=Ja=[];Yo=0,ra=Vu(),fa={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Yo++,t.then(jc,jc),t}function jc(){if(--Yo===0&&Ja!==null){fa!==null&&(fa.status="fulfilled");var e=Ja;Ja=null,ra=0,fa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function bp(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var Uc=w.S;w.S=function(e,t){wf=ut(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&yp(e,t),Uc!==null&&Uc(e,t)};var Un=d(null);function Xo(){var e=Un.current;return e!==null?e:be.pooledCache}function ei(e,t){t===null?_(Un,Un.current):_(Un,t.pool)}function Hc(){var e=Xo();return e===null?null:{parent:De._currentValue,pool:e}}var da=Error(r(460)),Qo=Error(r(474)),ti=Error(r(542)),ni={then:function(){}};function qc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Gc(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ut,Ut),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Xc(e),e;default:if(typeof t.status=="string")t.then(Ut,Ut);else{if(e=be,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Xc(e),e}throw qn=t,da}}function Hn(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(qn=n,da):n}}var qn=null;function Yc(){if(qn===null)throw Error(r(459));var e=qn;return qn=null,e}function Xc(e){if(e===da||e===ti)throw Error(r(483))}var ma=null,$a=0;function ai(e){var t=$a;return $a+=1,ma===null&&(ma=[]),Gc(ma,e,t)}function Wa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function li(e,t){throw t.$$typeof===X?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Qc(e){function t(p,f){if(e){var h=p.deletions;h===null?(p.deletions=[f],p.flags|=16):h.push(f)}}function n(p,f){if(!e)return null;for(;f!==null;)t(p,f),f=f.sibling;return null}function a(p){for(var f=new Map;p!==null;)p.key!==null?f.set(p.key,p):f.set(p.index,p),p=p.sibling;return f}function l(p,f){return p=qt(p,f),p.index=0,p.sibling=null,p}function i(p,f,h){return p.index=h,e?(h=p.alternate,h!==null?(h=h.index,h<f?(p.flags|=67108866,f):h):(p.flags|=67108866,f)):(p.flags|=1048576,f)}function o(p){return e&&p.alternate===null&&(p.flags|=67108866),p}function u(p,f,h,T){return f===null||f.tag!==6?(f=_o(h,p.mode,T),f.return=p,f):(f=l(f,h),f.return=p,f)}function s(p,f,h,T){var H=h.type;return H===ce?S(p,f,h.props.children,T,h.key):f!==null&&(f.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===He&&Hn(H)===f.type)?(f=l(f,h.props),Wa(f,h),f.return=p,f):(f=Wl(h.type,h.key,h.props,null,p.mode,T),Wa(f,h),f.return=p,f)}function g(p,f,h,T){return f===null||f.tag!==4||f.stateNode.containerInfo!==h.containerInfo||f.stateNode.implementation!==h.implementation?(f=Do(h,p.mode,T),f.return=p,f):(f=l(f,h.children||[]),f.return=p,f)}function S(p,f,h,T,H){return f===null||f.tag!==7?(f=On(h,p.mode,T,H),f.return=p,f):(f=l(f,h),f.return=p,f)}function C(p,f,h){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=_o(""+f,p.mode,h),f.return=p,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Q:return h=Wl(f.type,f.key,f.props,null,p.mode,h),Wa(h,f),h.return=p,h;case Z:return f=Do(f,p.mode,h),f.return=p,f;case He:return f=Hn(f),C(p,f,h)}if(Ce(f)||Re(f))return f=On(f,p.mode,h,null),f.return=p,f;if(typeof f.then=="function")return C(p,ai(f),h);if(f.$$typeof===je)return C(p,Il(p,f),h);li(p,f)}return null}function y(p,f,h,T){var H=f!==null?f.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return H!==null?null:u(p,f,""+h,T);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Q:return h.key===H?s(p,f,h,T):null;case Z:return h.key===H?g(p,f,h,T):null;case He:return h=Hn(h),y(p,f,h,T)}if(Ce(h)||Re(h))return H!==null?null:S(p,f,h,T,null);if(typeof h.then=="function")return y(p,f,ai(h),T);if(h.$$typeof===je)return y(p,f,Il(p,h),T);li(p,h)}return null}function b(p,f,h,T,H){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return p=p.get(h)||null,u(f,p,""+T,H);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Q:return p=p.get(T.key===null?h:T.key)||null,s(f,p,T,H);case Z:return p=p.get(T.key===null?h:T.key)||null,g(f,p,T,H);case He:return T=Hn(T),b(p,f,h,T,H)}if(Ce(T)||Re(T))return p=p.get(h)||null,S(f,p,T,H,null);if(typeof T.then=="function")return b(p,f,h,ai(T),H);if(T.$$typeof===je)return b(p,f,h,Il(f,T),H);li(f,T)}return null}function B(p,f,h,T){for(var H=null,ie=null,j=f,$=f=0,te=null;j!==null&&$<h.length;$++){j.index>$?(te=j,j=null):te=j.sibling;var oe=y(p,j,h[$],T);if(oe===null){j===null&&(j=te);break}e&&j&&oe.alternate===null&&t(p,j),f=i(oe,f,$),ie===null?H=oe:ie.sibling=oe,ie=oe,j=te}if($===h.length)return n(p,j),ne&&Gt(p,$),H;if(j===null){for(;$<h.length;$++)j=C(p,h[$],T),j!==null&&(f=i(j,f,$),ie===null?H=j:ie.sibling=j,ie=j);return ne&&Gt(p,$),H}for(j=a(j);$<h.length;$++)te=b(j,p,$,h[$],T),te!==null&&(e&&te.alternate!==null&&j.delete(te.key===null?$:te.key),f=i(te,f,$),ie===null?H=te:ie.sibling=te,ie=te);return e&&j.forEach(function(En){return t(p,En)}),ne&&Gt(p,$),H}function q(p,f,h,T){if(h==null)throw Error(r(151));for(var H=null,ie=null,j=f,$=f=0,te=null,oe=h.next();j!==null&&!oe.done;$++,oe=h.next()){j.index>$?(te=j,j=null):te=j.sibling;var En=y(p,j,oe.value,T);if(En===null){j===null&&(j=te);break}e&&j&&En.alternate===null&&t(p,j),f=i(En,f,$),ie===null?H=En:ie.sibling=En,ie=En,j=te}if(oe.done)return n(p,j),ne&&Gt(p,$),H;if(j===null){for(;!oe.done;$++,oe=h.next())oe=C(p,oe.value,T),oe!==null&&(f=i(oe,f,$),ie===null?H=oe:ie.sibling=oe,ie=oe);return ne&&Gt(p,$),H}for(j=a(j);!oe.done;$++,oe=h.next())oe=b(j,p,$,oe.value,T),oe!==null&&(e&&oe.alternate!==null&&j.delete(oe.key===null?$:oe.key),f=i(oe,f,$),ie===null?H=oe:ie.sibling=oe,ie=oe);return e&&j.forEach(function(Rh){return t(p,Rh)}),ne&&Gt(p,$),H}function ge(p,f,h,T){if(typeof h=="object"&&h!==null&&h.type===ce&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Q:e:{for(var H=h.key;f!==null;){if(f.key===H){if(H=h.type,H===ce){if(f.tag===7){n(p,f.sibling),T=l(f,h.props.children),T.return=p,p=T;break e}}else if(f.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===He&&Hn(H)===f.type){n(p,f.sibling),T=l(f,h.props),Wa(T,h),T.return=p,p=T;break e}n(p,f);break}else t(p,f);f=f.sibling}h.type===ce?(T=On(h.props.children,p.mode,T,h.key),T.return=p,p=T):(T=Wl(h.type,h.key,h.props,null,p.mode,T),Wa(T,h),T.return=p,p=T)}return o(p);case Z:e:{for(H=h.key;f!==null;){if(f.key===H)if(f.tag===4&&f.stateNode.containerInfo===h.containerInfo&&f.stateNode.implementation===h.implementation){n(p,f.sibling),T=l(f,h.children||[]),T.return=p,p=T;break e}else{n(p,f);break}else t(p,f);f=f.sibling}T=Do(h,p.mode,T),T.return=p,p=T}return o(p);case He:return h=Hn(h),ge(p,f,h,T)}if(Ce(h))return B(p,f,h,T);if(Re(h)){if(H=Re(h),typeof H!="function")throw Error(r(150));return h=H.call(h),q(p,f,h,T)}if(typeof h.then=="function")return ge(p,f,ai(h),T);if(h.$$typeof===je)return ge(p,f,Il(p,h),T);li(p,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,f!==null&&f.tag===6?(n(p,f.sibling),T=l(f,h),T.return=p,p=T):(n(p,f),T=_o(h,p.mode,T),T.return=p,p=T),o(p)):n(p,f)}return function(p,f,h,T){try{$a=0;var H=ge(p,f,h,T);return ma=null,H}catch(j){if(j===da||j===ti)throw j;var ie=ft(29,j,null,p.mode);return ie.lanes=T,ie.return=p,ie}}}var Gn=Qc(!0),Vc=Qc(!1),cn=!1;function Vo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function rn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function fn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(se&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=$l(e),Mc(e,null,n),t}return Jl(e,a,t,n),$l(e)}function Fa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Ls(e,n)}}function Ko(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Jo=!1;function Pa(){if(Jo){var e=fa;if(e!==null)throw e}}function Ia(e,t,n,a){Jo=!1;var l=e.updateQueue;cn=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var s=u,g=s.next;s.next=null,o===null?i=g:o.next=g,o=s;var S=e.alternate;S!==null&&(S=S.updateQueue,u=S.lastBaseUpdate,u!==o&&(u===null?S.firstBaseUpdate=g:u.next=g,S.lastBaseUpdate=s))}if(i!==null){var C=l.baseState;o=0,S=g=s=null,u=i;do{var y=u.lane&-536870913,b=y!==u.lane;if(b?(ee&y)===y:(a&y)===y){y!==0&&y===ra&&(Jo=!0),S!==null&&(S=S.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var B=e,q=u;y=t;var ge=n;switch(q.tag){case 1:if(B=q.payload,typeof B=="function"){C=B.call(ge,C,y);break e}C=B;break e;case 3:B.flags=B.flags&-65537|128;case 0:if(B=q.payload,y=typeof B=="function"?B.call(ge,C,y):B,y==null)break e;C=D({},C,y);break e;case 2:cn=!0}}y=u.callback,y!==null&&(e.flags|=64,b&&(e.flags|=8192),b=l.callbacks,b===null?l.callbacks=[y]:b.push(y))}else b={lane:y,tag:u.tag,payload:u.payload,callback:u.callback,next:null},S===null?(g=S=b,s=C):S=S.next=b,o|=y;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;b=u,u=b.next,b.next=null,l.lastBaseUpdate=b,l.shared.pending=null}}while(!0);S===null&&(s=C),l.baseState=s,l.firstBaseUpdate=g,l.lastBaseUpdate=S,i===null&&(l.shared.lanes=0),gn|=o,e.lanes=o,e.memoizedState=C}}function Zc(e,t){if(typeof e!="function")throw Error(r(191,e));e.call(t)}function Kc(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Zc(n[e],t)}var pa=d(null),ii=d(0);function Jc(e,t){e=Pt,_(ii,e),_(pa,t),Pt=e|t.baseLanes}function $o(){_(ii,Pt),_(pa,pa.current)}function Wo(){Pt=ii.current,E(pa),E(ii)}var dt=d(null),zt=null;function dn(e){var t=e.alternate;_(ke,ke.current&1),_(dt,e),zt===null&&(t===null||pa.current!==null||t.memoizedState!==null)&&(zt=e)}function Fo(e){_(ke,ke.current),_(dt,e),zt===null&&(zt=e)}function $c(e){e.tag===22?(_(ke,ke.current),_(dt,e),zt===null&&(zt=e)):mn()}function mn(){_(ke,ke.current),_(dt,dt.current)}function mt(e){E(dt),zt===e&&(zt=null),E(ke)}var ke=d(0);function oi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||as(n)||ls(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Qt=0,J=null,pe=null,Oe=null,ui=!1,ha=!1,Yn=!1,si=0,el=0,ga=null,vp=0;function Ee(){throw Error(r(321))}function Po(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!rt(e[n],t[n]))return!1;return!0}function Io(e,t,n,a,l,i){return Qt=i,J=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?_r:pu,Yn=!1,i=n(a,l),Yn=!1,ha&&(i=Fc(t,n,a,l)),Wc(e),i}function Wc(e){w.H=al;var t=pe!==null&&pe.next!==null;if(Qt=0,Oe=pe=J=null,ui=!1,el=0,ga=null,t)throw Error(r(300));e===null||Be||(e=e.dependencies,e!==null&&Pl(e)&&(Be=!0))}function Fc(e,t,n,a){J=e;var l=0;do{if(ha&&(ga=null),el=0,ha=!1,25<=l)throw Error(r(301));if(l+=1,Oe=pe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}w.H=Dr,i=t(n,a)}while(ha);return i}function xp(){var e=w.H,t=e.useState()[0];return t=typeof t.then=="function"?tl(t):t,e=e.useState()[0],(pe!==null?pe.memoizedState:null)!==e&&(J.flags|=1024),t}function eu(){var e=si!==0;return si=0,e}function tu(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function nu(e){if(ui){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ui=!1}Qt=0,Oe=pe=J=null,ha=!1,el=si=0,ga=null}function Pe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Oe===null?J.memoizedState=Oe=e:Oe=Oe.next=e,Oe}function _e(){if(pe===null){var e=J.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=Oe===null?J.memoizedState:Oe.next;if(t!==null)Oe=t,pe=e;else{if(e===null)throw J.alternate===null?Error(r(467)):Error(r(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},Oe===null?J.memoizedState=Oe=e:Oe=Oe.next=e}return Oe}function ci(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tl(e){var t=el;return el+=1,ga===null&&(ga=[]),e=Gc(ga,e,t),t=J,(Oe===null?t.memoizedState:Oe.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?_r:pu),e}function ri(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return tl(e);if(e.$$typeof===je)return Ve(e)}throw Error(r(438,String(e)))}function au(e){var t=null,n=J.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=J.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=ci(),J.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=ue;return t.index++,n}function Vt(e,t){return typeof t=="function"?t(e):t}function fi(e){var t=_e();return lu(t,pe,e)}function lu(e,t,n){var a=e.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var u=o=null,s=null,g=t,S=!1;do{var C=g.lane&-536870913;if(C!==g.lane?(ee&C)===C:(Qt&C)===C){var y=g.revertLane;if(y===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),C===ra&&(S=!0);else if((Qt&y)===y){g=g.next,y===ra&&(S=!0);continue}else C={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},s===null?(u=s=C,o=i):s=s.next=C,J.lanes|=y,gn|=y;C=g.action,Yn&&n(i,C),i=g.hasEagerState?g.eagerState:n(i,C)}else y={lane:C,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},s===null?(u=s=y,o=i):s=s.next=y,J.lanes|=C,gn|=C;g=g.next}while(g!==null&&g!==t);if(s===null?o=i:s.next=u,!rt(i,e.memoizedState)&&(Be=!0,S&&(n=fa,n!==null)))throw n;e.memoizedState=i,e.baseState=o,e.baseQueue=s,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function iu(e){var t=_e(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);rt(i,t.memoizedState)||(Be=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function Pc(e,t,n){var a=J,l=_e(),i=ne;if(i){if(n===void 0)throw Error(r(407));n=n()}else n=t();var o=!rt((pe||l).memoizedState,n);if(o&&(l.memoizedState=n,Be=!0),l=l.queue,su(tr.bind(null,a,l,e),[e]),l.getSnapshot!==t||o||Oe!==null&&Oe.memoizedState.tag&1){if(a.flags|=2048,ya(9,{destroy:void 0},er.bind(null,a,l,n,t),null),be===null)throw Error(r(349));i||(Qt&127)!==0||Ic(a,t,n)}return n}function Ic(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=J.updateQueue,t===null?(t=ci(),J.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function er(e,t,n,a){t.value=n,t.getSnapshot=a,nr(t)&&ar(e)}function tr(e,t,n){return n(function(){nr(t)&&ar(e)})}function nr(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!rt(e,n)}catch{return!0}}function ar(e){var t=Dn(e,2);t!==null&&it(t,e,2)}function ou(e){var t=Pe();if(typeof e=="function"){var n=e;if(e=n(),Yn){tn(!0);try{n()}finally{tn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:e},t}function lr(e,t,n,a){return e.baseState=n,lu(e,pe,typeof a=="function"?a:Vt)}function Sp(e,t,n,a,l){if(pi(e))throw Error(r(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};w.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,ir(t,i)):(i.next=n.next,t.pending=n.next=i)}}function ir(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=w.T,o={};w.T=o;try{var u=n(l,a),s=w.S;s!==null&&s(o,u),or(e,t,u)}catch(g){uu(e,t,g)}finally{i!==null&&o.types!==null&&(i.types=o.types),w.T=i}}else try{i=n(l,a),or(e,t,i)}catch(g){uu(e,t,g)}}function or(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){ur(e,t,a)},function(a){return uu(e,t,a)}):ur(e,t,n)}function ur(e,t,n){t.status="fulfilled",t.value=n,sr(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,ir(e,n)))}function uu(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,sr(t),t=t.next;while(t!==a)}e.action=null}function sr(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function cr(e,t){return t}function rr(e,t){if(ne){var n=be.formState;if(n!==null){e:{var a=J;if(ne){if(xe){t:{for(var l=xe,i=Ct;l.nodeType!==8;){if(!i){l=null;break t}if(l=Et(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){xe=Et(l.nextSibling),a=l.data==="F!";break e}}un(a)}a=!1}a&&(t=n[0])}}return n=Pe(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cr,lastRenderedState:t},n.queue=a,n=Rr.bind(null,J,a),a.dispatch=n,a=ou(!1),i=mu.bind(null,J,!1,a.queue),a=Pe(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=Sp.bind(null,J,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function fr(e){var t=_e();return dr(t,pe,e)}function dr(e,t,n){if(t=lu(e,t,cr)[0],e=fi(Vt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=tl(t)}catch(o){throw o===da?ti:o}else a=t;t=_e();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(J.flags|=2048,ya(9,{destroy:void 0},wp.bind(null,l,n),null)),[a,i,e]}function wp(e,t){e.action=t}function mr(e){var t=_e(),n=pe;if(n!==null)return dr(t,n,e);_e(),t=t.memoizedState,n=_e();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ya(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=J.updateQueue,t===null&&(t=ci(),J.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function pr(){return _e().memoizedState}function di(e,t,n,a){var l=Pe();J.flags|=e,l.memoizedState=ya(1|t,{destroy:void 0},n,a===void 0?null:a)}function mi(e,t,n,a){var l=_e();a=a===void 0?null:a;var i=l.memoizedState.inst;pe!==null&&a!==null&&Po(a,pe.memoizedState.deps)?l.memoizedState=ya(t,i,n,a):(J.flags|=e,l.memoizedState=ya(1|t,i,n,a))}function hr(e,t){di(8390656,8,e,t)}function su(e,t){mi(2048,8,e,t)}function Tp(e){J.flags|=4;var t=J.updateQueue;if(t===null)t=ci(),J.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function gr(e){var t=_e().memoizedState;return Tp({ref:t,nextImpl:e}),function(){if((se&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function yr(e,t){return mi(4,2,e,t)}function br(e,t){return mi(4,4,e,t)}function vr(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function xr(e,t,n){n=n!=null?n.concat([e]):null,mi(4,4,vr.bind(null,t,e),n)}function cu(){}function Sr(e,t){var n=_e();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&Po(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function wr(e,t){var n=_e();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Po(t,a[1]))return a[0];if(a=e(),Yn){tn(!0);try{e()}finally{tn(!1)}}return n.memoizedState=[a,t],a}function ru(e,t,n){return n===void 0||(Qt&1073741824)!==0&&(ee&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Cf(),J.lanes|=e,gn|=e,n)}function Tr(e,t,n,a){return rt(n,t)?n:pa.current!==null?(e=ru(e,n,a),rt(e,t)||(Be=!0),e):(Qt&42)===0||(Qt&1073741824)!==0&&(ee&261930)===0?(Be=!0,e.memoizedState=n):(e=Cf(),J.lanes|=e,gn|=e,t)}function Cr(e,t,n,a,l){var i=k.p;k.p=i!==0&&8>i?i:8;var o=w.T,u={};w.T=u,mu(e,!1,t,n);try{var s=l(),g=w.S;if(g!==null&&g(u,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var S=bp(s,a);nl(e,t,S,gt(e))}else nl(e,t,a,gt(e))}catch(C){nl(e,t,{then:function(){},status:"rejected",reason:C},gt())}finally{k.p=i,o!==null&&u.types!==null&&(o.types=u.types),w.T=o}}function Cp(){}function fu(e,t,n,a){if(e.tag!==5)throw Error(r(476));var l=zr(e).queue;Cr(e,l,t,G,n===null?Cp:function(){return Er(e),n(a)})}function zr(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:G,baseState:G,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:G},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Er(e){var t=zr(e);t.next===null&&(t=e.alternate.memoizedState),nl(e,t.next.queue,{},gt())}function du(){return Ve(vl)}function Ar(){return _e().memoizedState}function Mr(){return _e().memoizedState}function zp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=gt();e=rn(n);var a=fn(t,e,n);a!==null&&(it(a,t,n),Fa(a,t,n)),t={cache:Go()},e.payload=t;return}t=t.return}}function Ep(e,t,n){var a=gt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pi(e)?Nr(t,n):(n=No(e,t,n,a),n!==null&&(it(n,e,a),kr(n,t,a)))}function Rr(e,t,n){var a=gt();nl(e,t,n,a)}function nl(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pi(e))Nr(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,u=i(o,n);if(l.hasEagerState=!0,l.eagerState=u,rt(u,o))return Jl(e,t,l,0),be===null&&Kl(),!1}catch{}if(n=No(e,t,l,a),n!==null)return it(n,e,a),kr(n,t,a),!0}return!1}function mu(e,t,n,a){if(a={lane:2,revertLane:Vu(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pi(e)){if(t)throw Error(r(479))}else t=No(e,n,a,2),t!==null&&it(t,e,2)}function pi(e){var t=e.alternate;return e===J||t!==null&&t===J}function Nr(e,t){ha=ui=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function kr(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Ls(e,n)}}var al={readContext:Ve,use:ri,useCallback:Ee,useContext:Ee,useEffect:Ee,useImperativeHandle:Ee,useLayoutEffect:Ee,useInsertionEffect:Ee,useMemo:Ee,useReducer:Ee,useRef:Ee,useState:Ee,useDebugValue:Ee,useDeferredValue:Ee,useTransition:Ee,useSyncExternalStore:Ee,useId:Ee,useHostTransitionStatus:Ee,useFormState:Ee,useActionState:Ee,useOptimistic:Ee,useMemoCache:Ee,useCacheRefresh:Ee};al.useEffectEvent=Ee;var _r={readContext:Ve,use:ri,useCallback:function(e,t){return Pe().memoizedState=[e,t===void 0?null:t],e},useContext:Ve,useEffect:hr,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,di(4194308,4,vr.bind(null,t,e),n)},useLayoutEffect:function(e,t){return di(4194308,4,e,t)},useInsertionEffect:function(e,t){di(4,2,e,t)},useMemo:function(e,t){var n=Pe();t=t===void 0?null:t;var a=e();if(Yn){tn(!0);try{e()}finally{tn(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Pe();if(n!==void 0){var l=n(t);if(Yn){tn(!0);try{n(t)}finally{tn(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Ep.bind(null,J,e),[a.memoizedState,e]},useRef:function(e){var t=Pe();return e={current:e},t.memoizedState=e},useState:function(e){e=ou(e);var t=e.queue,n=Rr.bind(null,J,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:cu,useDeferredValue:function(e,t){var n=Pe();return ru(n,e,t)},useTransition:function(){var e=ou(!1);return e=Cr.bind(null,J,e.queue,!0,!1),Pe().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=J,l=Pe();if(ne){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),be===null)throw Error(r(349));(ee&127)!==0||Ic(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,hr(tr.bind(null,a,i,e),[e]),a.flags|=2048,ya(9,{destroy:void 0},er.bind(null,a,i,n,t),null),n},useId:function(){var e=Pe(),t=be.identifierPrefix;if(ne){var n=Ot,a=Dt;n=(a&~(1<<32-ct(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=si++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=vp++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:du,useFormState:rr,useActionState:rr,useOptimistic:function(e){var t=Pe();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mu.bind(null,J,!0,n),n.dispatch=t,[e,t]},useMemoCache:au,useCacheRefresh:function(){return Pe().memoizedState=zp.bind(null,J)},useEffectEvent:function(e){var t=Pe(),n={impl:e};return t.memoizedState=n,function(){if((se&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}},pu={readContext:Ve,use:ri,useCallback:Sr,useContext:Ve,useEffect:su,useImperativeHandle:xr,useInsertionEffect:yr,useLayoutEffect:br,useMemo:wr,useReducer:fi,useRef:pr,useState:function(){return fi(Vt)},useDebugValue:cu,useDeferredValue:function(e,t){var n=_e();return Tr(n,pe.memoizedState,e,t)},useTransition:function(){var e=fi(Vt)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:tl(e),t]},useSyncExternalStore:Pc,useId:Ar,useHostTransitionStatus:du,useFormState:fr,useActionState:fr,useOptimistic:function(e,t){var n=_e();return lr(n,pe,e,t)},useMemoCache:au,useCacheRefresh:Mr};pu.useEffectEvent=gr;var Dr={readContext:Ve,use:ri,useCallback:Sr,useContext:Ve,useEffect:su,useImperativeHandle:xr,useInsertionEffect:yr,useLayoutEffect:br,useMemo:wr,useReducer:iu,useRef:pr,useState:function(){return iu(Vt)},useDebugValue:cu,useDeferredValue:function(e,t){var n=_e();return pe===null?ru(n,e,t):Tr(n,pe.memoizedState,e,t)},useTransition:function(){var e=iu(Vt)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:tl(e),t]},useSyncExternalStore:Pc,useId:Ar,useHostTransitionStatus:du,useFormState:mr,useActionState:mr,useOptimistic:function(e,t){var n=_e();return pe!==null?lr(n,pe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:au,useCacheRefresh:Mr};Dr.useEffectEvent=gr;function hu(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var gu={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=gt(),l=rn(a);l.payload=t,n!=null&&(l.callback=n),t=fn(e,l,a),t!==null&&(it(t,e,a),Fa(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=gt(),l=rn(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=fn(e,l,a),t!==null&&(it(t,e,a),Fa(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=gt(),a=rn(n);a.tag=2,t!=null&&(a.callback=t),t=fn(e,a,n),t!==null&&(it(t,e,n),Fa(t,e,n))}};function Or(e,t,n,a,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,o):t.prototype&&t.prototype.isPureReactComponent?!Xa(n,a)||!Xa(l,i):!0}function Br(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&gu.enqueueReplaceState(t,t.state,null)}function Xn(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=D({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function Lr(e){Zl(e)}function jr(e){console.error(e)}function Ur(e){Zl(e)}function hi(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Hr(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function yu(e,t,n){return n=rn(n),n.tag=3,n.payload={element:null},n.callback=function(){hi(e,t)},n}function qr(e){return e=rn(e),e.tag=3,e}function Gr(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){Hr(t,n,a)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){Hr(t,n,a),typeof l!="function"&&(yn===null?yn=new Set([this]):yn.add(this));var u=a.stack;this.componentDidCatch(a.value,{componentStack:u!==null?u:""})})}function Ap(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ca(t,n,l,!0),n=dt.current,n!==null){switch(n.tag){case 31:case 13:return zt===null?Ai():n.alternate===null&&Ae===0&&(Ae=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===ni?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Yu(e,a,l)),!1;case 22:return n.flags|=65536,a===ni?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Yu(e,a,l)),!1}throw Error(r(435,n.tag))}return Yu(e,a,l),Ai(),!1}if(ne)return t=dt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Lo&&(e=Error(r(422),{cause:a}),Za(St(e,n)))):(a!==Lo&&(t=Error(r(423),{cause:a}),Za(St(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=St(a,n),l=yu(e.stateNode,a,l),Ko(e,l),Ae!==4&&(Ae=2)),!1;var i=Error(r(520),{cause:a});if(i=St(i,n),fl===null?fl=[i]:fl.push(i),Ae!==4&&(Ae=2),t===null)return!0;a=St(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=yu(n.stateNode,a,e),Ko(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(yn===null||!yn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=qr(l),Gr(l,e,n,a),Ko(n,l),!1}n=n.return}while(n!==null);return!1}var bu=Error(r(461)),Be=!1;function Ze(e,t,n,a){t.child=e===null?Vc(t,null,n,a):Gn(t,e.child,n,a)}function Yr(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var o={};for(var u in a)u!=="ref"&&(o[u]=a[u])}else o=a;return jn(t),a=Io(e,t,n,o,i,l),u=eu(),e!==null&&!Be?(tu(e,t,l),Zt(e,t,l)):(ne&&u&&Oo(t),t.flags|=1,Ze(e,t,a,l),t.child)}function Xr(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!ko(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,Qr(e,t,i,a,l)):(e=Wl(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Eu(e,l)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Xa,n(o,a)&&e.ref===t.ref)return Zt(e,t,l)}return t.flags|=1,e=qt(i,a),e.ref=t.ref,e.return=t,t.child=e}function Qr(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(Xa(i,a)&&e.ref===t.ref)if(Be=!1,t.pendingProps=a=i,Eu(e,l))(e.flags&131072)!==0&&(Be=!0);else return t.lanes=e.lanes,Zt(e,t,l)}return vu(e,t,n,a,l)}function Vr(e,t,n,a){var l=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,t.child=null;return Zr(e,t,i,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ei(t,i!==null?i.cachePool:null),i!==null?Jc(t,i):$o(),$c(t);else return a=t.lanes=536870912,Zr(e,t,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(ei(t,i.cachePool),Jc(t,i),mn(),t.memoizedState=null):(e!==null&&ei(t,null),$o(),mn());return Ze(e,t,l,n),t.child}function ll(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Zr(e,t,n,a,l){var i=Xo();return i=i===null?null:{parent:De._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&ei(t,null),$o(),$c(t),e!==null&&ca(e,t,a,!0),t.childLanes=l,null}function gi(e,t){return t=bi({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Kr(e,t,n){return Gn(t,e.child,null,n),e=gi(t,t.pendingProps),e.flags|=2,mt(t),t.memoizedState=null,e}function Mp(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ne){if(a.mode==="hidden")return e=gi(t,a),t.lanes=536870912,ll(null,e);if(Fo(t),(e=xe)?(e=od(e,Ct),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ln!==null?{id:Dt,overflow:Ot}:null,retryLane:536870912,hydrationErrors:null},n=Nc(e),n.return=t,t.child=n,Qe=t,xe=null)):e=null,e===null)throw un(t);return t.lanes=536870912,null}return gi(t,a)}var i=e.memoizedState;if(i!==null){var o=i.dehydrated;if(Fo(t),l)if(t.flags&256)t.flags&=-257,t=Kr(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558));else if(Be||ca(e,t,n,!1),l=(n&e.childLanes)!==0,Be||l){if(a=be,a!==null&&(o=js(a,n),o!==0&&o!==i.retryLane))throw i.retryLane=o,Dn(e,o),it(a,e,o),bu;Ai(),t=Kr(e,t,n)}else e=i.treeContext,xe=Et(o.nextSibling),Qe=t,ne=!0,on=null,Ct=!1,e!==null&&Dc(t,e),t=gi(t,a),t.flags|=4096;return t}return e=qt(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function yi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(r(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function vu(e,t,n,a,l){return jn(t),n=Io(e,t,n,a,void 0,l),a=eu(),e!==null&&!Be?(tu(e,t,l),Zt(e,t,l)):(ne&&a&&Oo(t),t.flags|=1,Ze(e,t,n,l),t.child)}function Jr(e,t,n,a,l,i){return jn(t),t.updateQueue=null,n=Fc(t,a,n,l),Wc(e),a=eu(),e!==null&&!Be?(tu(e,t,i),Zt(e,t,i)):(ne&&a&&Oo(t),t.flags|=1,Ze(e,t,n,i),t.child)}function $r(e,t,n,a,l){if(jn(t),t.stateNode===null){var i=ia,o=n.contextType;typeof o=="object"&&o!==null&&(i=Ve(o)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=gu,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},Vo(t),o=n.contextType,i.context=typeof o=="object"&&o!==null?Ve(o):ia,i.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(hu(t,n,o,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&gu.enqueueReplaceState(i,i.state,null),Ia(t,a,i,l),Pa(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var u=t.memoizedProps,s=Xn(n,u);i.props=s;var g=i.context,S=n.contextType;o=ia,typeof S=="object"&&S!==null&&(o=Ve(S));var C=n.getDerivedStateFromProps;S=typeof C=="function"||typeof i.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,S||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u||g!==o)&&Br(t,i,a,o),cn=!1;var y=t.memoizedState;i.state=y,Ia(t,a,i,l),Pa(),g=t.memoizedState,u||y!==g||cn?(typeof C=="function"&&(hu(t,n,C,a),g=t.memoizedState),(s=cn||Or(t,n,s,a,y,g,o))?(S||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=g),i.props=a,i.state=g,i.context=o,a=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,Zo(e,t),o=t.memoizedProps,S=Xn(n,o),i.props=S,C=t.pendingProps,y=i.context,g=n.contextType,s=ia,typeof g=="object"&&g!==null&&(s=Ve(g)),u=n.getDerivedStateFromProps,(g=typeof u=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==C||y!==s)&&Br(t,i,a,s),cn=!1,y=t.memoizedState,i.state=y,Ia(t,a,i,l),Pa();var b=t.memoizedState;o!==C||y!==b||cn||e!==null&&e.dependencies!==null&&Pl(e.dependencies)?(typeof u=="function"&&(hu(t,n,u,a),b=t.memoizedState),(S=cn||Or(t,n,S,a,y,b,s)||e!==null&&e.dependencies!==null&&Pl(e.dependencies))?(g||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,b,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,b,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=b),i.props=a,i.state=b,i.context=s,a=S):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,yi(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=Gn(t,e.child,null,l),t.child=Gn(t,null,n,l)):Ze(e,t,n,l),t.memoizedState=i.state,e=t.child):e=Zt(e,t,l),e}function Wr(e,t,n,a){return Bn(),t.flags|=256,Ze(e,t,n,a),t.child}var xu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Su(e){return{baseLanes:e,cachePool:Hc()}}function wu(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ht),e}function Fr(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(ke.current&2)!==0),o&&(l=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(ne){if(l?dn(t):mn(),(e=xe)?(e=od(e,Ct),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ln!==null?{id:Dt,overflow:Ot}:null,retryLane:536870912,hydrationErrors:null},n=Nc(e),n.return=t,t.child=n,Qe=t,xe=null)):e=null,e===null)throw un(t);return ls(e)?t.lanes=32:t.lanes=536870912,null}var u=a.children;return a=a.fallback,l?(mn(),l=t.mode,u=bi({mode:"hidden",children:u},l),a=On(a,l,n,null),u.return=t,a.return=t,u.sibling=a,t.child=u,a=t.child,a.memoizedState=Su(n),a.childLanes=wu(e,o,n),t.memoizedState=xu,ll(null,a)):(dn(t),Tu(t,u))}var s=e.memoizedState;if(s!==null&&(u=s.dehydrated,u!==null)){if(i)t.flags&256?(dn(t),t.flags&=-257,t=Cu(e,t,n)):t.memoizedState!==null?(mn(),t.child=e.child,t.flags|=128,t=null):(mn(),u=a.fallback,l=t.mode,a=bi({mode:"visible",children:a.children},l),u=On(u,l,n,null),u.flags|=2,a.return=t,u.return=t,a.sibling=u,t.child=a,Gn(t,e.child,null,n),a=t.child,a.memoizedState=Su(n),a.childLanes=wu(e,o,n),t.memoizedState=xu,t=ll(null,a));else if(dn(t),ls(u)){if(o=u.nextSibling&&u.nextSibling.dataset,o)var g=o.dgst;o=g,a=Error(r(419)),a.stack="",a.digest=o,Za({value:a,source:null,stack:null}),t=Cu(e,t,n)}else if(Be||ca(e,t,n,!1),o=(n&e.childLanes)!==0,Be||o){if(o=be,o!==null&&(a=js(o,n),a!==0&&a!==s.retryLane))throw s.retryLane=a,Dn(e,a),it(o,e,a),bu;as(u)||Ai(),t=Cu(e,t,n)}else as(u)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,xe=Et(u.nextSibling),Qe=t,ne=!0,on=null,Ct=!1,e!==null&&Dc(t,e),t=Tu(t,a.children),t.flags|=4096);return t}return l?(mn(),u=a.fallback,l=t.mode,s=e.child,g=s.sibling,a=qt(s,{mode:"hidden",children:a.children}),a.subtreeFlags=s.subtreeFlags&65011712,g!==null?u=qt(g,u):(u=On(u,l,n,null),u.flags|=2),u.return=t,a.return=t,a.sibling=u,t.child=a,ll(null,a),a=t.child,u=e.child.memoizedState,u===null?u=Su(n):(l=u.cachePool,l!==null?(s=De._currentValue,l=l.parent!==s?{parent:s,pool:s}:l):l=Hc(),u={baseLanes:u.baseLanes|n,cachePool:l}),a.memoizedState=u,a.childLanes=wu(e,o,n),t.memoizedState=xu,ll(e.child,a)):(dn(t),n=e.child,e=n.sibling,n=qt(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Tu(e,t){return t=bi({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function bi(e,t){return e=ft(22,e,null,t),e.lanes=0,e}function Cu(e,t,n){return Gn(t,e.child,null,n),e=Tu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Pr(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Ho(e.return,t,n)}function zu(e,t,n,a,l,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=l,o.treeForkCount=i)}function Ir(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var o=ke.current,u=(o&2)!==0;if(u?(o=o&1|2,t.flags|=128):o&=1,_(ke,o),Ze(e,t,a,n),a=ne?Va:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Pr(e,n,t);else if(e.tag===19)Pr(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&oi(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),zu(t,!1,l,n,i,a);break;case"backwards":case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&oi(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}zu(t,!0,n,null,i,a);break;case"together":zu(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function Zt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),gn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ca(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=qt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=qt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Eu(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Pl(e)))}function Rp(e,t,n){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),sn(t,De,e.memoizedState.cache),Bn();break;case 27:case 5:Na(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:sn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fo(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(dn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Fr(e,t,n):(dn(t),e=Zt(e,t,n),e!==null?e.sibling:null);dn(t);break;case 19:var l=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(ca(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return Ir(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),_(ke,ke.current),a)break;return null;case 22:return t.lanes=0,Vr(e,t,n,t.pendingProps);case 24:sn(t,De,e.memoizedState.cache)}return Zt(e,t,n)}function ef(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Be=!0;else{if(!Eu(e,n)&&(t.flags&128)===0)return Be=!1,Rp(e,t,n);Be=(e.flags&131072)!==0}else Be=!1,ne&&(t.flags&1048576)!==0&&_c(t,Va,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Hn(t.elementType),t.type=e,typeof e=="function")ko(e)?(a=Xn(e,a),t.tag=1,t=$r(null,t,e,a,n)):(t.tag=0,t=vu(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===ae){t.tag=11,t=Yr(null,t,e,a,n);break e}else if(l===W){t.tag=14,t=Xr(null,t,e,a,n);break e}}throw t=Ye(e)||e,Error(r(306,t,""))}}return t;case 0:return vu(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Xn(a,t.pendingProps),$r(e,t,a,l,n);case 3:e:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(r(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,Zo(e,t),Ia(t,a,null,n);var o=t.memoizedState;if(a=o.cache,sn(t,De,a),a!==i.cache&&qo(t,[De],n,!0),Pa(),a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Wr(e,t,a,n);break e}else if(a!==l){l=St(Error(r(424)),t),Za(l),t=Wr(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,xe=Et(e.firstChild),Qe=t,ne=!0,on=null,Ct=!0,n=Vc(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Bn(),a===l){t=Zt(e,t,n);break e}Ze(e,t,a,n)}t=t.child}return t;case 26:return yi(e,t),e===null?(n=dd(t.type,null,t.pendingProps,null))?t.memoizedState=n:ne||(n=t.type,e=t.pendingProps,a=Oi(F.current).createElement(n),a[Xe]=t,a[Ie]=e,Ke(a,n,e),qe(a),t.stateNode=a):t.memoizedState=dd(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Na(t),e===null&&ne&&(a=t.stateNode=cd(t.type,t.pendingProps,F.current),Qe=t,Ct=!0,l=xe,Sn(t.type)?(is=l,xe=Et(a.firstChild)):xe=l),Ze(e,t,t.pendingProps.children,n),yi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ne&&((l=a=xe)&&(a=ih(a,t.type,t.pendingProps,Ct),a!==null?(t.stateNode=a,Qe=t,xe=Et(a.firstChild),Ct=!1,l=!0):l=!1),l||un(t)),Na(t),l=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,es(l,i)?a=null:o!==null&&es(l,o)&&(t.flags|=32),t.memoizedState!==null&&(l=Io(e,t,xp,null,null,n),vl._currentValue=l),yi(e,t),Ze(e,t,a,n),t.child;case 6:return e===null&&ne&&((e=n=xe)&&(n=oh(n,t.pendingProps,Ct),n!==null?(t.stateNode=n,Qe=t,xe=null,e=!0):e=!1),e||un(t)),null;case 13:return Fr(e,t,n);case 4:return Fe(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Gn(t,null,a,n):Ze(e,t,a,n),t.child;case 11:return Yr(e,t,t.type,t.pendingProps,n);case 7:return Ze(e,t,t.pendingProps,n),t.child;case 8:return Ze(e,t,t.pendingProps.children,n),t.child;case 12:return Ze(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,sn(t,t.type,a.value),Ze(e,t,a.children,n),t.child;case 9:return l=t.type._context,a=t.pendingProps.children,jn(t),l=Ve(l),a=a(l),t.flags|=1,Ze(e,t,a,n),t.child;case 14:return Xr(e,t,t.type,t.pendingProps,n);case 15:return Qr(e,t,t.type,t.pendingProps,n);case 19:return Ir(e,t,n);case 31:return Mp(e,t,n);case 22:return Vr(e,t,n,t.pendingProps);case 24:return jn(t),a=Ve(De),e===null?(l=Xo(),l===null&&(l=be,i=Go(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},Vo(t),sn(t,De,l)):((e.lanes&n)!==0&&(Zo(e,t),Ia(t,null,null,n),Pa()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),sn(t,De,a)):(a=i.cache,sn(t,De,a),a!==l.cache&&qo(t,[De],n,!0))),Ze(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function Kt(e){e.flags|=4}function Au(e,t,n,a,l){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Mf())e.flags|=8192;else throw qn=ni,Qo}else e.flags&=-16777217}function tf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!yd(t))if(Mf())e.flags|=8192;else throw qn=ni,Qo}function vi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Os():536870912,e.lanes|=t,Sa|=t)}function il(e,t){if(!ne)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function Se(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Np(e,t,n){var a=t.pendingProps;switch(Bo(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Se(t),null;case 1:return Se(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Xt(De),Ne(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(sa(t)?Kt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,jo())),Se(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(Kt(t),i!==null?(Se(t),tf(t,i)):(Se(t),Au(t,l,null,a,n))):i?i!==e.memoizedState?(Kt(t),Se(t),tf(t,i)):(Se(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Kt(t),Se(t),Au(t,l,e,a,n)),null;case 27:if(Nl(t),n=F.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Kt(t);else{if(!a){if(t.stateNode===null)throw Error(r(166));return Se(t),null}e=L.current,sa(t)?Oc(t):(e=cd(l,a,n),t.stateNode=e,Kt(t))}return Se(t),null;case 5:if(Nl(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Kt(t);else{if(!a){if(t.stateNode===null)throw Error(r(166));return Se(t),null}if(i=L.current,sa(t))Oc(t);else{var o=Oi(F.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?o.createElement(l,{is:a.is}):o.createElement(l)}}i[Xe]=t,i[Ie]=a;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=i;e:switch(Ke(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Kt(t)}}return Se(t),Au(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Kt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(r(166));if(e=F.current,sa(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Qe,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Xe]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Pf(e.nodeValue,n)),e||un(t,!0)}else e=Oi(e).createTextNode(a),e[Xe]=t,t.stateNode=e}return Se(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=sa(t),n!==null){if(e===null){if(!a)throw Error(r(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Xe]=t}else Bn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Se(t),e=!1}else n=jo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(mt(t),t):(mt(t),null);if((t.flags&128)!==0)throw Error(r(558))}return Se(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=sa(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(r(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Xe]=t}else Bn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Se(t),l=!1}else l=jo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(mt(t),t):(mt(t),null)}return mt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vi(t,t.updateQueue),Se(t),null);case 4:return Ne(),e===null&&$u(t.stateNode.containerInfo),Se(t),null;case 10:return Xt(t.type),Se(t),null;case 19:if(E(ke),a=t.memoizedState,a===null)return Se(t),null;if(l=(t.flags&128)!==0,i=a.rendering,i===null)if(l)il(a,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=oi(e),i!==null){for(t.flags|=128,il(a,!1),e=i.updateQueue,t.updateQueue=e,vi(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Rc(n,e),n=n.sibling;return _(ke,ke.current&1|2),ne&&Gt(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&ut()>Ci&&(t.flags|=128,l=!0,il(a,!1),t.lanes=4194304)}else{if(!l)if(e=oi(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,vi(t,e),il(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!ne)return Se(t),null}else 2*ut()-a.renderingStartTime>Ci&&n!==536870912&&(t.flags|=128,l=!0,il(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ut(),e.sibling=null,n=ke.current,_(ke,l?n&1|2:n&1),ne&&Gt(t,a.treeForkCount),e):(Se(t),null);case 22:case 23:return mt(t),Wo(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Se(t),t.subtreeFlags&6&&(t.flags|=8192)):Se(t),n=t.updateQueue,n!==null&&vi(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&E(Un),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Xt(De),Se(t),null;case 25:return null;case 30:return null}throw Error(r(156,t.tag))}function kp(e,t){switch(Bo(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Xt(De),Ne(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Nl(t),null;case 31:if(t.memoizedState!==null){if(mt(t),t.alternate===null)throw Error(r(340));Bn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(mt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));Bn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return E(ke),null;case 4:return Ne(),null;case 10:return Xt(t.type),null;case 22:case 23:return mt(t),Wo(),e!==null&&E(Un),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Xt(De),null;case 25:return null;default:return null}}function nf(e,t){switch(Bo(t),t.tag){case 3:Xt(De),Ne();break;case 26:case 27:case 5:Nl(t);break;case 4:Ne();break;case 31:t.memoizedState!==null&&mt(t);break;case 13:mt(t);break;case 19:E(ke);break;case 10:Xt(t.type);break;case 22:case 23:mt(t),Wo(),e!==null&&E(Un);break;case 24:Xt(De)}}function ol(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,o=n.inst;a=i(),o.destroy=a}n=n.next}while(n!==l)}}catch(u){me(t,t.return,u)}}function pn(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var o=a.inst,u=o.destroy;if(u!==void 0){o.destroy=void 0,l=t;var s=n,g=u;try{g()}catch(S){me(l,s,S)}}}a=a.next}while(a!==i)}}catch(S){me(t,t.return,S)}}function af(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Kc(t,n)}catch(a){me(e,e.return,a)}}}function lf(e,t,n){n.props=Xn(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){me(e,t,a)}}function ul(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){me(e,t,l)}}function Bt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){me(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){me(e,t,l)}else n.current=null}function of(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){me(e,e.return,l)}}function Mu(e,t,n){try{var a=e.stateNode;Ip(a,e.type,n,t),a[Ie]=t}catch(l){me(e,e.return,l)}}function uf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sn(e.type)||e.tag===4}function Ru(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||uf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Nu(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ut));else if(a!==4&&(a===27&&Sn(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Nu(e,t,n),e=e.sibling;e!==null;)Nu(e,t,n),e=e.sibling}function xi(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&Sn(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(xi(e,t,n),e=e.sibling;e!==null;)xi(e,t,n),e=e.sibling}function sf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Ke(t,a,n),t[Xe]=e,t[Ie]=n}catch(i){me(e,e.return,i)}}var Jt=!1,Le=!1,ku=!1,cf=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function _p(e,t){if(e=e.containerInfo,Pu=Gi,e=xc(e),Co(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,u=-1,s=-1,g=0,S=0,C=e,y=null;t:for(;;){for(var b;C!==n||l!==0&&C.nodeType!==3||(u=o+l),C!==i||a!==0&&C.nodeType!==3||(s=o+a),C.nodeType===3&&(o+=C.nodeValue.length),(b=C.firstChild)!==null;)y=C,C=b;for(;;){if(C===e)break t;if(y===n&&++g===l&&(u=o),y===i&&++S===a&&(s=o),(b=C.nextSibling)!==null)break;C=y,y=C.parentNode}C=b}n=u===-1||s===-1?null:{start:u,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Iu={focusedElem:e,selectionRange:n},Gi=!1,Ge=t;Ge!==null;)if(t=Ge,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Ge=e;else for(;Ge!==null;){switch(t=Ge,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)l=e[n],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,n=t,l=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var B=Xn(n.type,l);e=a.getSnapshotBeforeUpdate(B,i),a.__reactInternalSnapshotBeforeUpdate=e}catch(q){me(n,n.return,q)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ns(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ns(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=t.sibling,e!==null){e.return=t.return,Ge=e;break}Ge=t.return}}function rf(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Wt(e,n),a&4&&ol(5,n);break;case 1:if(Wt(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(o){me(n,n.return,o)}else{var l=Xn(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){me(n,n.return,o)}}a&64&&af(n),a&512&&ul(n,n.return);break;case 3:if(Wt(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Kc(e,t)}catch(o){me(n,n.return,o)}}break;case 27:t===null&&a&4&&sf(n);case 26:case 5:Wt(e,n),t===null&&a&4&&of(n),a&512&&ul(n,n.return);break;case 12:Wt(e,n);break;case 31:Wt(e,n),a&4&&mf(e,n);break;case 13:Wt(e,n),a&4&&pf(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Gp.bind(null,n),uh(e,n))));break;case 22:if(a=n.memoizedState!==null||Jt,!a){t=t!==null&&t.memoizedState!==null||Le,l=Jt;var i=Le;Jt=a,(Le=t)&&!i?Ft(e,n,(n.subtreeFlags&8772)!==0):Wt(e,n),Jt=l,Le=i}break;case 30:break;default:Wt(e,n)}}function ff(e){var t=e.alternate;t!==null&&(e.alternate=null,ff(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&oo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Te=null,tt=!1;function $t(e,t,n){for(n=n.child;n!==null;)df(e,t,n),n=n.sibling}function df(e,t,n){if(st&&typeof st.onCommitFiberUnmount=="function")try{st.onCommitFiberUnmount(ka,n)}catch{}switch(n.tag){case 26:Le||Bt(n,t),$t(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Le||Bt(n,t);var a=Te,l=tt;Sn(n.type)&&(Te=n.stateNode,tt=!1),$t(e,t,n),gl(n.stateNode),Te=a,tt=l;break;case 5:Le||Bt(n,t);case 6:if(a=Te,l=tt,Te=null,$t(e,t,n),Te=a,tt=l,Te!==null)if(tt)try{(Te.nodeType===9?Te.body:Te.nodeName==="HTML"?Te.ownerDocument.body:Te).removeChild(n.stateNode)}catch(i){me(n,t,i)}else try{Te.removeChild(n.stateNode)}catch(i){me(n,t,i)}break;case 18:Te!==null&&(tt?(e=Te,ld(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ra(e)):ld(Te,n.stateNode));break;case 4:a=Te,l=tt,Te=n.stateNode.containerInfo,tt=!0,$t(e,t,n),Te=a,tt=l;break;case 0:case 11:case 14:case 15:pn(2,n,t),Le||pn(4,n,t),$t(e,t,n);break;case 1:Le||(Bt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&lf(n,t,a)),$t(e,t,n);break;case 21:$t(e,t,n);break;case 22:Le=(a=Le)||n.memoizedState!==null,$t(e,t,n),Le=a;break;default:$t(e,t,n)}}function mf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ra(e)}catch(n){me(t,t.return,n)}}}function pf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ra(e)}catch(n){me(t,t.return,n)}}function Dp(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new cf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new cf),t;default:throw Error(r(435,e.tag))}}function Si(e,t){var n=Dp(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=Yp.bind(null,e,a);a.then(l,l)}})}function nt(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],i=e,o=t,u=o;e:for(;u!==null;){switch(u.tag){case 27:if(Sn(u.type)){Te=u.stateNode,tt=!1;break e}break;case 5:Te=u.stateNode,tt=!1;break e;case 3:case 4:Te=u.stateNode.containerInfo,tt=!0;break e}u=u.return}if(Te===null)throw Error(r(160));df(i,o,l),Te=null,tt=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)hf(t,e),t=t.sibling}var Rt=null;function hf(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:nt(t,e),at(e),a&4&&(pn(3,e,e.return),ol(3,e),pn(5,e,e.return));break;case 1:nt(t,e),at(e),a&512&&(Le||n===null||Bt(n,n.return)),a&64&&Jt&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=Rt;if(nt(t,e),at(e),a&512&&(Le||n===null||Bt(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,l=l.ownerDocument||l;t:switch(a){case"title":i=l.getElementsByTagName("title")[0],(!i||i[Oa]||i[Xe]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(a),l.head.insertBefore(i,l.querySelector("head > title"))),Ke(i,a,n),i[Xe]=e,qe(i),a=i;break e;case"link":var o=hd("link","href",l).get(a+(n.href||""));if(o){for(var u=0;u<o.length;u++)if(i=o[u],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(u,1);break t}}i=l.createElement(a),Ke(i,a,n),l.head.appendChild(i);break;case"meta":if(o=hd("meta","content",l).get(a+(n.content||""))){for(u=0;u<o.length;u++)if(i=o[u],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(u,1);break t}}i=l.createElement(a),Ke(i,a,n),l.head.appendChild(i);break;default:throw Error(r(468,a))}i[Xe]=e,qe(i),a=i}e.stateNode=a}else gd(l,e.type,e.stateNode);else e.stateNode=pd(l,a,e.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?gd(l,e.type,e.stateNode):pd(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Mu(e,e.memoizedProps,n.memoizedProps)}break;case 27:nt(t,e),at(e),a&512&&(Le||n===null||Bt(n,n.return)),n!==null&&a&4&&Mu(e,e.memoizedProps,n.memoizedProps);break;case 5:if(nt(t,e),at(e),a&512&&(Le||n===null||Bt(n,n.return)),e.flags&32){l=e.stateNode;try{Pn(l,"")}catch(B){me(e,e.return,B)}}a&4&&e.stateNode!=null&&(l=e.memoizedProps,Mu(e,l,n!==null?n.memoizedProps:l)),a&1024&&(ku=!0);break;case 6:if(nt(t,e),at(e),a&4){if(e.stateNode===null)throw Error(r(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(B){me(e,e.return,B)}}break;case 3:if(ji=null,l=Rt,Rt=Bi(t.containerInfo),nt(t,e),Rt=l,at(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Ra(t.containerInfo)}catch(B){me(e,e.return,B)}ku&&(ku=!1,gf(e));break;case 4:a=Rt,Rt=Bi(e.stateNode.containerInfo),nt(t,e),at(e),Rt=a;break;case 12:nt(t,e),at(e);break;case 31:nt(t,e),at(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Si(e,a)));break;case 13:nt(t,e),at(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Ti=ut()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Si(e,a)));break;case 22:l=e.memoizedState!==null;var s=n!==null&&n.memoizedState!==null,g=Jt,S=Le;if(Jt=g||l,Le=S||s,nt(t,e),Le=S,Jt=g,at(e),a&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(n===null||s||Jt||Le||Qn(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){s=n=t;try{if(i=s.stateNode,l)o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{u=s.stateNode;var C=s.memoizedProps.style,y=C!=null&&C.hasOwnProperty("display")?C.display:null;u.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(B){me(s,s.return,B)}}}else if(t.tag===6){if(n===null){s=t;try{s.stateNode.nodeValue=l?"":s.memoizedProps}catch(B){me(s,s.return,B)}}}else if(t.tag===18){if(n===null){s=t;try{var b=s.stateNode;l?id(b,!0):id(s.stateNode,!1)}catch(B){me(s,s.return,B)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Si(e,n))));break;case 19:nt(t,e),at(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Si(e,a)));break;case 30:break;case 21:break;default:nt(t,e),at(e)}}function at(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(uf(a)){n=a;break}a=a.return}if(n==null)throw Error(r(160));switch(n.tag){case 27:var l=n.stateNode,i=Ru(e);xi(e,i,l);break;case 5:var o=n.stateNode;n.flags&32&&(Pn(o,""),n.flags&=-33);var u=Ru(e);xi(e,u,o);break;case 3:case 4:var s=n.stateNode.containerInfo,g=Ru(e);Nu(e,g,s);break;default:throw Error(r(161))}}catch(S){me(e,e.return,S)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function gf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;gf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Wt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)rf(e,t.alternate,t),t=t.sibling}function Qn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:pn(4,t,t.return),Qn(t);break;case 1:Bt(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&lf(t,t.return,n),Qn(t);break;case 27:gl(t.stateNode);case 26:case 5:Bt(t,t.return),Qn(t);break;case 22:t.memoizedState===null&&Qn(t);break;case 30:Qn(t);break;default:Qn(t)}e=e.sibling}}function Ft(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,o=i.flags;switch(i.tag){case 0:case 11:case 15:Ft(l,i,n),ol(4,i);break;case 1:if(Ft(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(g){me(a,a.return,g)}if(a=i,l=a.updateQueue,l!==null){var u=a.stateNode;try{var s=l.shared.hiddenCallbacks;if(s!==null)for(l.shared.hiddenCallbacks=null,l=0;l<s.length;l++)Zc(s[l],u)}catch(g){me(a,a.return,g)}}n&&o&64&&af(i),ul(i,i.return);break;case 27:sf(i);case 26:case 5:Ft(l,i,n),n&&a===null&&o&4&&of(i),ul(i,i.return);break;case 12:Ft(l,i,n);break;case 31:Ft(l,i,n),n&&o&4&&mf(l,i);break;case 13:Ft(l,i,n),n&&o&4&&pf(l,i);break;case 22:i.memoizedState===null&&Ft(l,i,n),ul(i,i.return);break;case 30:break;default:Ft(l,i,n)}t=t.sibling}}function _u(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ka(n))}function Du(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ka(e))}function Nt(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)yf(e,t,n,a),t=t.sibling}function yf(e,t,n,a){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Nt(e,t,n,a),l&2048&&ol(9,t);break;case 1:Nt(e,t,n,a);break;case 3:Nt(e,t,n,a),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ka(e)));break;case 12:if(l&2048){Nt(e,t,n,a),e=t.stateNode;try{var i=t.memoizedProps,o=i.id,u=i.onPostCommit;typeof u=="function"&&u(o,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){me(t,t.return,s)}}else Nt(e,t,n,a);break;case 31:Nt(e,t,n,a);break;case 13:Nt(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,o=t.alternate,t.memoizedState!==null?i._visibility&2?Nt(e,t,n,a):sl(e,t):i._visibility&2?Nt(e,t,n,a):(i._visibility|=2,ba(e,t,n,a,(t.subtreeFlags&10256)!==0||!1)),l&2048&&_u(o,t);break;case 24:Nt(e,t,n,a),l&2048&&Du(t.alternate,t);break;default:Nt(e,t,n,a)}}function ba(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,o=t,u=n,s=a,g=o.flags;switch(o.tag){case 0:case 11:case 15:ba(i,o,u,s,l),ol(8,o);break;case 23:break;case 22:var S=o.stateNode;o.memoizedState!==null?S._visibility&2?ba(i,o,u,s,l):sl(i,o):(S._visibility|=2,ba(i,o,u,s,l)),l&&g&2048&&_u(o.alternate,o);break;case 24:ba(i,o,u,s,l),l&&g&2048&&Du(o.alternate,o);break;default:ba(i,o,u,s,l)}t=t.sibling}}function sl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:sl(n,a),l&2048&&_u(a.alternate,a);break;case 24:sl(n,a),l&2048&&Du(a.alternate,a);break;default:sl(n,a)}t=t.sibling}}var cl=8192;function va(e,t,n){if(e.subtreeFlags&cl)for(e=e.child;e!==null;)bf(e,t,n),e=e.sibling}function bf(e,t,n){switch(e.tag){case 26:va(e,t,n),e.flags&cl&&e.memoizedState!==null&&vh(n,Rt,e.memoizedState,e.memoizedProps);break;case 5:va(e,t,n);break;case 3:case 4:var a=Rt;Rt=Bi(e.stateNode.containerInfo),va(e,t,n),Rt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=cl,cl=16777216,va(e,t,n),cl=a):va(e,t,n));break;default:va(e,t,n)}}function vf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function rl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Ge=a,Sf(a,e)}vf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xf(e),e=e.sibling}function xf(e){switch(e.tag){case 0:case 11:case 15:rl(e),e.flags&2048&&pn(9,e,e.return);break;case 3:rl(e);break;case 12:rl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,wi(e)):rl(e);break;default:rl(e)}}function wi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Ge=a,Sf(a,e)}vf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:pn(8,t,t.return),wi(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,wi(t));break;default:wi(t)}e=e.sibling}}function Sf(e,t){for(;Ge!==null;){var n=Ge;switch(n.tag){case 0:case 11:case 15:pn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ka(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Ge=a;else e:for(n=e;Ge!==null;){a=Ge;var l=a.sibling,i=a.return;if(ff(a),a===n){Ge=null;break e}if(l!==null){l.return=i,Ge=l;break e}Ge=i}}}var Op={getCacheForType:function(e){var t=Ve(De),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ve(De).controller.signal}},Bp=typeof WeakMap=="function"?WeakMap:Map,se=0,be=null,P=null,ee=0,de=0,pt=null,hn=!1,xa=!1,Ou=!1,Pt=0,Ae=0,gn=0,Vn=0,Bu=0,ht=0,Sa=0,fl=null,lt=null,Lu=!1,Ti=0,wf=0,Ci=1/0,zi=null,yn=null,Ue=0,bn=null,wa=null,It=0,ju=0,Uu=null,Tf=null,dl=0,Hu=null;function gt(){return(se&2)!==0&&ee!==0?ee&-ee:w.T!==null?Vu():Us()}function Cf(){if(ht===0)if((ee&536870912)===0||ne){var e=Dl;Dl<<=1,(Dl&3932160)===0&&(Dl=262144),ht=e}else ht=536870912;return e=dt.current,e!==null&&(e.flags|=32),ht}function it(e,t,n){(e===be&&(de===2||de===9)||e.cancelPendingCommit!==null)&&(Ta(e,0),vn(e,ee,ht,!1)),Da(e,n),((se&2)===0||e!==be)&&(e===be&&((se&2)===0&&(Vn|=n),Ae===4&&vn(e,ee,ht,!1)),Lt(e))}function zf(e,t,n){if((se&6)!==0)throw Error(r(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||_a(e,t),l=a?Up(e,t):Gu(e,t,!0),i=a;do{if(l===0){xa&&!a&&vn(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!Lp(n)){l=Gu(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var u=e;l=fl;var s=u.current.memoizedState.isDehydrated;if(s&&(Ta(u,o).flags|=256),o=Gu(u,o,!1),o!==2){if(Ou&&!s){u.errorRecoveryDisabledLanes|=i,Vn|=i,l=4;break e}i=lt,lt=l,i!==null&&(lt===null?lt=i:lt.push.apply(lt,i))}l=o}if(i=!1,l!==2)continue}}if(l===1){Ta(e,0),vn(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t)break;case 6:vn(a,t,ht,!hn);break e;case 2:lt=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(l=Ti+300-ut(),10<l)){if(vn(a,t,ht,!hn),Bl(a,0,!0)!==0)break e;It=t,a.timeoutHandle=nd(Ef.bind(null,a,n,lt,zi,Lu,t,ht,Vn,Sa,hn,i,"Throttled",-0,0),l);break e}Ef(a,n,lt,zi,Lu,t,ht,Vn,Sa,hn,i,null,-0,0)}}break}while(!0);Lt(e)}function Ef(e,t,n,a,l,i,o,u,s,g,S,C,y,b){if(e.timeoutHandle=-1,C=t.subtreeFlags,C&8192||(C&16785408)===16785408){C={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ut},bf(t,i,C);var B=(i&62914560)===i?Ti-ut():(i&4194048)===i?wf-ut():0;if(B=xh(C,B),B!==null){It=i,e.cancelPendingCommit=B(Of.bind(null,e,t,i,n,a,l,o,u,s,S,C,null,y,b)),vn(e,i,o,!g);return}}Of(e,t,i,n,a,l,o,u,s)}function Lp(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!rt(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vn(e,t,n,a){t&=~Bu,t&=~Vn,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-ct(l),o=1<<i;a[i]=-1,l&=~o}n!==0&&Bs(e,n,t)}function Ei(){return(se&6)===0?(ml(0),!1):!0}function qu(){if(P!==null){if(de===0)var e=P.return;else e=P,Yt=Ln=null,nu(e),ma=null,$a=0,e=P;for(;e!==null;)nf(e.alternate,e),e=e.return;P=null}}function Ta(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,nh(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),It=0,qu(),be=e,P=n=qt(e.current,null),ee=t,de=0,pt=null,hn=!1,xa=_a(e,t),Ou=!1,Sa=ht=Bu=Vn=gn=Ae=0,lt=fl=null,Lu=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-ct(a),i=1<<l;t|=e[l],a&=~i}return Pt=t,Kl(),n}function Af(e,t){J=null,w.H=al,t===da||t===ti?(t=Yc(),de=3):t===Qo?(t=Yc(),de=4):de=t===bu?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,pt=t,P===null&&(Ae=1,hi(e,St(t,e.current)))}function Mf(){var e=dt.current;return e===null?!0:(ee&4194048)===ee?zt===null:(ee&62914560)===ee||(ee&536870912)!==0?e===zt:!1}function Rf(){var e=w.H;return w.H=al,e===null?al:e}function Nf(){var e=w.A;return w.A=Op,e}function Ai(){Ae=4,hn||(ee&4194048)!==ee&&dt.current!==null||(xa=!0),(gn&134217727)===0&&(Vn&134217727)===0||be===null||vn(be,ee,ht,!1)}function Gu(e,t,n){var a=se;se|=2;var l=Rf(),i=Nf();(be!==e||ee!==t)&&(zi=null,Ta(e,t)),t=!1;var o=Ae;e:do try{if(de!==0&&P!==null){var u=P,s=pt;switch(de){case 8:qu(),o=6;break e;case 3:case 2:case 9:case 6:dt.current===null&&(t=!0);var g=de;if(de=0,pt=null,Ca(e,u,s,g),n&&xa){o=0;break e}break;default:g=de,de=0,pt=null,Ca(e,u,s,g)}}jp(),o=Ae;break}catch(S){Af(e,S)}while(!0);return t&&e.shellSuspendCounter++,Yt=Ln=null,se=a,w.H=l,w.A=i,P===null&&(be=null,ee=0,Kl()),o}function jp(){for(;P!==null;)kf(P)}function Up(e,t){var n=se;se|=2;var a=Rf(),l=Nf();be!==e||ee!==t?(zi=null,Ci=ut()+500,Ta(e,t)):xa=_a(e,t);e:do try{if(de!==0&&P!==null){t=P;var i=pt;t:switch(de){case 1:de=0,pt=null,Ca(e,t,i,1);break;case 2:case 9:if(qc(i)){de=0,pt=null,_f(t);break}t=function(){de!==2&&de!==9||be!==e||(de=7),Lt(e)},i.then(t,t);break e;case 3:de=7;break e;case 4:de=5;break e;case 7:qc(i)?(de=0,pt=null,_f(t)):(de=0,pt=null,Ca(e,t,i,7));break;case 5:var o=null;switch(P.tag){case 26:o=P.memoizedState;case 5:case 27:var u=P;if(o?yd(o):u.stateNode.complete){de=0,pt=null;var s=u.sibling;if(s!==null)P=s;else{var g=u.return;g!==null?(P=g,Mi(g)):P=null}break t}}de=0,pt=null,Ca(e,t,i,5);break;case 6:de=0,pt=null,Ca(e,t,i,6);break;case 8:qu(),Ae=6;break e;default:throw Error(r(462))}}Hp();break}catch(S){Af(e,S)}while(!0);return Yt=Ln=null,w.H=a,w.A=l,se=n,P!==null?0:(be=null,ee=0,Kl(),Ae)}function Hp(){for(;P!==null&&!sm();)kf(P)}function kf(e){var t=ef(e.alternate,e,Pt);e.memoizedProps=e.pendingProps,t===null?Mi(e):P=t}function _f(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jr(n,t,t.pendingProps,t.type,void 0,ee);break;case 11:t=Jr(n,t,t.pendingProps,t.type.render,t.ref,ee);break;case 5:nu(t);default:nf(n,t),t=P=Rc(t,Pt),t=ef(n,t,Pt)}e.memoizedProps=e.pendingProps,t===null?Mi(e):P=t}function Ca(e,t,n,a){Yt=Ln=null,nu(t),ma=null,$a=0;var l=t.return;try{if(Ap(e,l,t,n,ee)){Ae=1,hi(e,St(n,e.current)),P=null;return}}catch(i){if(l!==null)throw P=l,i;Ae=1,hi(e,St(n,e.current)),P=null;return}t.flags&32768?(ne||a===1?e=!0:xa||(ee&536870912)!==0?e=!1:(hn=e=!0,(a===2||a===9||a===3||a===6)&&(a=dt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Df(t,e)):Mi(t)}function Mi(e){var t=e;do{if((t.flags&32768)!==0){Df(t,hn);return}e=t.return;var n=Np(t.alternate,t,Pt);if(n!==null){P=n;return}if(t=t.sibling,t!==null){P=t;return}P=t=e}while(t!==null);Ae===0&&(Ae=5)}function Df(e,t){do{var n=kp(e.alternate,e);if(n!==null){n.flags&=32767,P=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){P=e;return}P=e=n}while(e!==null);Ae=6,P=null}function Of(e,t,n,a,l,i,o,u,s){e.cancelPendingCommit=null;do Ri();while(Ue!==0);if((se&6)!==0)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));if(i=t.lanes|t.childLanes,i|=Ro,bm(e,n,i,o,u,s),e===be&&(P=be=null,ee=0),wa=t,bn=e,It=n,ju=i,Uu=l,Tf=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Xp(kl,function(){return Hf(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=w.T,w.T=null,l=k.p,k.p=2,o=se,se|=4;try{_p(e,t,n)}finally{se=o,k.p=l,w.T=a}}Ue=1,Bf(),Lf(),jf()}}function Bf(){if(Ue===1){Ue=0;var e=bn,t=wa,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=w.T,w.T=null;var a=k.p;k.p=2;var l=se;se|=4;try{hf(t,e);var i=Iu,o=xc(e.containerInfo),u=i.focusedElem,s=i.selectionRange;if(o!==u&&u&&u.ownerDocument&&vc(u.ownerDocument.documentElement,u)){if(s!==null&&Co(u)){var g=s.start,S=s.end;if(S===void 0&&(S=g),"selectionStart"in u)u.selectionStart=g,u.selectionEnd=Math.min(S,u.value.length);else{var C=u.ownerDocument||document,y=C&&C.defaultView||window;if(y.getSelection){var b=y.getSelection(),B=u.textContent.length,q=Math.min(s.start,B),ge=s.end===void 0?q:Math.min(s.end,B);!b.extend&&q>ge&&(o=ge,ge=q,q=o);var p=bc(u,q),f=bc(u,ge);if(p&&f&&(b.rangeCount!==1||b.anchorNode!==p.node||b.anchorOffset!==p.offset||b.focusNode!==f.node||b.focusOffset!==f.offset)){var h=C.createRange();h.setStart(p.node,p.offset),b.removeAllRanges(),q>ge?(b.addRange(h),b.extend(f.node,f.offset)):(h.setEnd(f.node,f.offset),b.addRange(h))}}}}for(C=[],b=u;b=b.parentNode;)b.nodeType===1&&C.push({element:b,left:b.scrollLeft,top:b.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<C.length;u++){var T=C[u];T.element.scrollLeft=T.left,T.element.scrollTop=T.top}}Gi=!!Pu,Iu=Pu=null}finally{se=l,k.p=a,w.T=n}}e.current=t,Ue=2}}function Lf(){if(Ue===2){Ue=0;var e=bn,t=wa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=w.T,w.T=null;var a=k.p;k.p=2;var l=se;se|=4;try{rf(e,t.alternate,t)}finally{se=l,k.p=a,w.T=n}}Ue=3}}function jf(){if(Ue===4||Ue===3){Ue=0,cm();var e=bn,t=wa,n=It,a=Tf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ue=5:(Ue=0,wa=bn=null,Uf(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(yn=null),lo(n),t=t.stateNode,st&&typeof st.onCommitFiberRoot=="function")try{st.onCommitFiberRoot(ka,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=w.T,l=k.p,k.p=2,w.T=null;try{for(var i=e.onRecoverableError,o=0;o<a.length;o++){var u=a[o];i(u.value,{componentStack:u.stack})}}finally{w.T=t,k.p=l}}(It&3)!==0&&Ri(),Lt(e),l=e.pendingLanes,(n&261930)!==0&&(l&42)!==0?e===Hu?dl++:(dl=0,Hu=e):dl=0,ml(0)}}function Uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ka(t)))}function Ri(){return Bf(),Lf(),jf(),Hf()}function Hf(){if(Ue!==5)return!1;var e=bn,t=ju;ju=0;var n=lo(It),a=w.T,l=k.p;try{k.p=32>n?32:n,w.T=null,n=Uu,Uu=null;var i=bn,o=It;if(Ue=0,wa=bn=null,It=0,(se&6)!==0)throw Error(r(331));var u=se;if(se|=4,xf(i.current),yf(i,i.current,o,n),se=u,ml(0,!1),st&&typeof st.onPostCommitFiberRoot=="function")try{st.onPostCommitFiberRoot(ka,i)}catch{}return!0}finally{k.p=l,w.T=a,Uf(e,t)}}function qf(e,t,n){t=St(n,t),t=yu(e.stateNode,t,2),e=fn(e,t,2),e!==null&&(Da(e,2),Lt(e))}function me(e,t,n){if(e.tag===3)qf(e,e,n);else for(;t!==null;){if(t.tag===3){qf(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(yn===null||!yn.has(a))){e=St(n,e),n=qr(2),a=fn(t,n,2),a!==null&&(Gr(n,a,t,e),Da(a,2),Lt(a));break}}t=t.return}}function Yu(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Bp;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Ou=!0,l.add(n),e=qp.bind(null,e,t,n),t.then(e,e))}function qp(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,be===e&&(ee&n)===n&&(Ae===4||Ae===3&&(ee&62914560)===ee&&300>ut()-Ti?(se&2)===0&&Ta(e,0):Bu|=n,Sa===ee&&(Sa=0)),Lt(e)}function Gf(e,t){t===0&&(t=Os()),e=Dn(e,t),e!==null&&(Da(e,t),Lt(e))}function Gp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Gf(e,n)}function Yp(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(r(314))}a!==null&&a.delete(t),Gf(e,n)}function Xp(e,t){return eo(e,t)}var Ni=null,za=null,Xu=!1,ki=!1,Qu=!1,xn=0;function Lt(e){e!==za&&e.next===null&&(za===null?Ni=za=e:za=za.next=e),ki=!0,Xu||(Xu=!0,Vp())}function ml(e,t){if(!Qu&&ki){Qu=!0;do for(var n=!1,a=Ni;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var o=a.suspendedLanes,u=a.pingedLanes;i=(1<<31-ct(42|e)+1)-1,i&=l&~(o&~u),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Vf(a,i))}else i=ee,i=Bl(a,a===be?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||_a(a,i)||(n=!0,Vf(a,i));a=a.next}while(n);Qu=!1}}function Qp(){Yf()}function Yf(){ki=Xu=!1;var e=0;xn!==0&&th()&&(e=xn);for(var t=ut(),n=null,a=Ni;a!==null;){var l=a.next,i=Xf(a,t);i===0?(a.next=null,n===null?Ni=l:n.next=l,l===null&&(za=n)):(n=a,(e!==0||(i&3)!==0)&&(ki=!0)),a=l}Ue!==0&&Ue!==5||ml(e),xn!==0&&(xn=0)}function Xf(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-ct(i),u=1<<o,s=l[o];s===-1?((u&n)===0||(u&a)!==0)&&(l[o]=ym(u,t)):s<=t&&(e.expiredLanes|=u),i&=~u}if(t=be,n=ee,n=Bl(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(de===2||de===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&to(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||_a(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&to(a),lo(n)){case 2:case 8:n=_s;break;case 32:n=kl;break;case 268435456:n=Ds;break;default:n=kl}return a=Qf.bind(null,e),n=eo(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&to(a),e.callbackPriority=2,e.callbackNode=null,2}function Qf(e,t){if(Ue!==0&&Ue!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ri()&&e.callbackNode!==n)return null;var a=ee;return a=Bl(e,e===be?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(zf(e,a,t),Xf(e,ut()),e.callbackNode!=null&&e.callbackNode===n?Qf.bind(null,e):null)}function Vf(e,t){if(Ri())return null;zf(e,t,!0)}function Vp(){ah(function(){(se&6)!==0?eo(ks,Qp):Yf()})}function Vu(){if(xn===0){var e=ra;e===0&&(e=_l,_l<<=1,(_l&261888)===0&&(_l=256)),xn=e}return xn}function Zf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Hl(""+e)}function Kf(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Zp(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=Zf((l[Ie]||null).action),o=a.submitter;o&&(t=(t=o[Ie]||null)?Zf(t.formAction):o.getAttribute("formAction"),t!==null&&(i=t,o=null));var u=new Xl("action","action",null,a,l);e.push({event:u,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(xn!==0){var s=o?Kf(l,o):new FormData(l);fu(n,{pending:!0,data:s,method:l.method,action:i},null,s)}}else typeof i=="function"&&(u.preventDefault(),s=o?Kf(l,o):new FormData(l),fu(n,{pending:!0,data:s,method:l.method,action:i},i,s))},currentTarget:l}]})}}for(var Zu=0;Zu<Mo.length;Zu++){var Ku=Mo[Zu],Kp=Ku.toLowerCase(),Jp=Ku[0].toUpperCase()+Ku.slice(1);Mt(Kp,"on"+Jp)}Mt(Tc,"onAnimationEnd"),Mt(Cc,"onAnimationIteration"),Mt(zc,"onAnimationStart"),Mt("dblclick","onDoubleClick"),Mt("focusin","onFocus"),Mt("focusout","onBlur"),Mt(rp,"onTransitionRun"),Mt(fp,"onTransitionStart"),Mt(dp,"onTransitionCancel"),Mt(Ec,"onTransitionEnd"),Wn("onMouseEnter",["mouseout","mouseover"]),Wn("onMouseLeave",["mouseout","mouseover"]),Wn("onPointerEnter",["pointerout","pointerover"]),Wn("onPointerLeave",["pointerout","pointerover"]),Rn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Rn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Rn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Rn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Rn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Rn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$p=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pl));function Jf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var o=a.length-1;0<=o;o--){var u=a[o],s=u.instance,g=u.currentTarget;if(u=u.listener,s!==i&&l.isPropagationStopped())break e;i=u,l.currentTarget=g;try{i(l)}catch(S){Zl(S)}l.currentTarget=null,i=s}else for(o=0;o<a.length;o++){if(u=a[o],s=u.instance,g=u.currentTarget,u=u.listener,s!==i&&l.isPropagationStopped())break e;i=u,l.currentTarget=g;try{i(l)}catch(S){Zl(S)}l.currentTarget=null,i=s}}}}function I(e,t){var n=t[io];n===void 0&&(n=t[io]=new Set);var a=e+"__bubble";n.has(a)||($f(t,e,2,!1),n.add(a))}function Ju(e,t,n){var a=0;t&&(a|=4),$f(n,e,a,t)}var _i="_reactListening"+Math.random().toString(36).slice(2);function $u(e){if(!e[_i]){e[_i]=!0,Gs.forEach(function(n){n!=="selectionchange"&&($p.has(n)||Ju(n,!1,e),Ju(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[_i]||(t[_i]=!0,Ju("selectionchange",!1,t))}}function $f(e,t,n,a){switch(Cd(t)){case 2:var l=Th;break;case 8:l=Ch;break;default:l=rs}n=l.bind(null,t,n,e),l=void 0,!ho||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Wu(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var u=a.stateNode.containerInfo;if(u===l)break;if(o===4)for(o=a.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===l)return;o=o.return}for(;u!==null;){if(o=Kn(u),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){a=i=o;continue e}u=u.parentNode}}a=a.return}Is(function(){var g=i,S=mo(n),C=[];e:{var y=Ac.get(e);if(y!==void 0){var b=Xl,B=e;switch(e){case"keypress":if(Gl(n)===0)break e;case"keydown":case"keyup":b=Ym;break;case"focusin":B="focus",b=vo;break;case"focusout":B="blur",b=vo;break;case"beforeblur":case"afterblur":b=vo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=nc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=Nm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=Vm;break;case Tc:case Cc:case zc:b=Dm;break;case Ec:b=Km;break;case"scroll":case"scrollend":b=Mm;break;case"wheel":b=$m;break;case"copy":case"cut":case"paste":b=Bm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=lc;break;case"toggle":case"beforetoggle":b=Fm}var q=(t&4)!==0,ge=!q&&(e==="scroll"||e==="scrollend"),p=q?y!==null?y+"Capture":null:y;q=[];for(var f=g,h;f!==null;){var T=f;if(h=T.stateNode,T=T.tag,T!==5&&T!==26&&T!==27||h===null||p===null||(T=La(f,p),T!=null&&q.push(hl(f,T,h))),ge)break;f=f.return}0<q.length&&(y=new b(y,B,null,n,S),C.push({event:y,listeners:q}))}}if((t&7)===0){e:{if(y=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",y&&n!==fo&&(B=n.relatedTarget||n.fromElement)&&(Kn(B)||B[Zn]))break e;if((b||y)&&(y=S.window===S?S:(y=S.ownerDocument)?y.defaultView||y.parentWindow:window,b?(B=n.relatedTarget||n.toElement,b=g,B=B?Kn(B):null,B!==null&&(ge=R(B),q=B.tag,B!==ge||q!==5&&q!==27&&q!==6)&&(B=null)):(b=null,B=g),b!==B)){if(q=nc,T="onMouseLeave",p="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(q=lc,T="onPointerLeave",p="onPointerEnter",f="pointer"),ge=b==null?y:Ba(b),h=B==null?y:Ba(B),y=new q(T,f+"leave",b,n,S),y.target=ge,y.relatedTarget=h,T=null,Kn(S)===g&&(q=new q(p,f+"enter",B,n,S),q.target=h,q.relatedTarget=ge,T=q),ge=T,b&&B)t:{for(q=Wp,p=b,f=B,h=0,T=p;T;T=q(T))h++;T=0;for(var H=f;H;H=q(H))T++;for(;0<h-T;)p=q(p),h--;for(;0<T-h;)f=q(f),T--;for(;h--;){if(p===f||f!==null&&p===f.alternate){q=p;break t}p=q(p),f=q(f)}q=null}else q=null;b!==null&&Wf(C,y,b,q,!1),B!==null&&ge!==null&&Wf(C,ge,B,q,!0)}}e:{if(y=g?Ba(g):window,b=y.nodeName&&y.nodeName.toLowerCase(),b==="select"||b==="input"&&y.type==="file")var ie=dc;else if(rc(y))if(mc)ie=up;else{ie=ip;var j=lp}else b=y.nodeName,!b||b.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?g&&ro(g.elementType)&&(ie=dc):ie=op;if(ie&&(ie=ie(e,g))){fc(C,ie,n,S);break e}j&&j(e,y,g),e==="focusout"&&g&&y.type==="number"&&g.memoizedProps.value!=null&&co(y,"number",y.value)}switch(j=g?Ba(g):window,e){case"focusin":(rc(j)||j.contentEditable==="true")&&(na=j,zo=g,Qa=null);break;case"focusout":Qa=zo=na=null;break;case"mousedown":Eo=!0;break;case"contextmenu":case"mouseup":case"dragend":Eo=!1,Sc(C,n,S);break;case"selectionchange":if(cp)break;case"keydown":case"keyup":Sc(C,n,S)}var $;if(So)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else ta?sc(e,n)&&(te="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(te="onCompositionStart");te&&(ic&&n.locale!=="ko"&&(ta||te!=="onCompositionStart"?te==="onCompositionEnd"&&ta&&($=ec()):(an=S,go="value"in an?an.value:an.textContent,ta=!0)),j=Di(g,te),0<j.length&&(te=new ac(te,e,null,n,S),C.push({event:te,listeners:j}),$?te.data=$:($=cc(n),$!==null&&(te.data=$)))),($=Im?ep(e,n):tp(e,n))&&(te=Di(g,"onBeforeInput"),0<te.length&&(j=new ac("onBeforeInput","beforeinput",null,n,S),C.push({event:j,listeners:te}),j.data=$)),Zp(C,e,g,n,S)}Jf(C,t)})}function hl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Di(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=La(e,n),l!=null&&a.unshift(hl(e,l,i)),l=La(e,t),l!=null&&a.push(hl(e,l,i))),e.tag===3)return a;e=e.return}return[]}function Wp(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Wf(e,t,n,a,l){for(var i=t._reactName,o=[];n!==null&&n!==a;){var u=n,s=u.alternate,g=u.stateNode;if(u=u.tag,s!==null&&s===a)break;u!==5&&u!==26&&u!==27||g===null||(s=g,l?(g=La(n,i),g!=null&&o.unshift(hl(n,g,s))):l||(g=La(n,i),g!=null&&o.push(hl(n,g,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Fp=/\r\n?/g,Pp=/\u0000|\uFFFD/g;function Ff(e){return(typeof e=="string"?e:""+e).replace(Fp,`
`).replace(Pp,"")}function Pf(e,t){return t=Ff(t),Ff(e)===t}function he(e,t,n,a,l,i){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||Pn(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&Pn(e,""+a);break;case"className":jl(e,"class",a);break;case"tabIndex":jl(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":jl(e,n,a);break;case"style":Fs(e,a,i);break;case"data":if(t!=="object"){jl(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Hl(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&he(e,t,"name",l.name,l,null),he(e,t,"formEncType",l.formEncType,l,null),he(e,t,"formMethod",l.formMethod,l,null),he(e,t,"formTarget",l.formTarget,l,null)):(he(e,t,"encType",l.encType,l,null),he(e,t,"method",l.method,l,null),he(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Hl(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Ut);break;case"onScroll":a!=null&&I("scroll",e);break;case"onScrollEnd":a!=null&&I("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(r(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Hl(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":I("beforetoggle",e),I("toggle",e),Ll(e,"popover",a);break;case"xlinkActuate":jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":jt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":jt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":jt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":jt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ll(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Em.get(n)||n,Ll(e,n,a))}}function Fu(e,t,n,a,l,i){switch(n){case"style":Fs(e,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(r(60));e.innerHTML=n}}break;case"children":typeof a=="string"?Pn(e,a):(typeof a=="number"||typeof a=="bigint")&&Pn(e,""+a);break;case"onScroll":a!=null&&I("scroll",e);break;case"onScrollEnd":a!=null&&I("scrollend",e);break;case"onClick":a!=null&&(e.onclick=Ut);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ys.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),t=n.slice(2,l?n.length-7:void 0),i=e[Ie]||null,i=i!=null?i[n]:null,typeof i=="function"&&e.removeEventListener(t,i,l),typeof a=="function")){typeof i!="function"&&i!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,l);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Ll(e,n,a)}}}function Ke(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":I("error",e),I("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var o=n[i];if(o!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:he(e,t,i,o,n,null)}}l&&he(e,t,"srcSet",n.srcSet,n,null),a&&he(e,t,"src",n.src,n,null);return;case"input":I("invalid",e);var u=i=o=l=null,s=null,g=null;for(a in n)if(n.hasOwnProperty(a)){var S=n[a];if(S!=null)switch(a){case"name":l=S;break;case"type":o=S;break;case"checked":s=S;break;case"defaultChecked":g=S;break;case"value":i=S;break;case"defaultValue":u=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(r(137,t));break;default:he(e,t,a,S,n,null)}}Ks(e,i,u,s,g,o,l,!1);return;case"select":I("invalid",e),a=o=i=null;for(l in n)if(n.hasOwnProperty(l)&&(u=n[l],u!=null))switch(l){case"value":i=u;break;case"defaultValue":o=u;break;case"multiple":a=u;default:he(e,t,l,u,n,null)}t=i,n=o,e.multiple=!!a,t!=null?Fn(e,!!a,t,!1):n!=null&&Fn(e,!!a,n,!0);return;case"textarea":I("invalid",e),i=l=a=null;for(o in n)if(n.hasOwnProperty(o)&&(u=n[o],u!=null))switch(o){case"value":a=u;break;case"defaultValue":l=u;break;case"children":i=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:he(e,t,o,u,n,null)}$s(e,a,l,i);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":he(e,t,s,a,n,null));return;case"dialog":I("beforetoggle",e),I("toggle",e),I("cancel",e),I("close",e);break;case"iframe":case"object":I("load",e);break;case"video":case"audio":for(a=0;a<pl.length;a++)I(pl[a],e);break;case"image":I("error",e),I("load",e);break;case"details":I("toggle",e);break;case"embed":case"source":case"link":I("error",e),I("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in n)if(n.hasOwnProperty(g)&&(a=n[g],a!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:he(e,t,g,a,n,null)}return;default:if(ro(t)){for(S in n)n.hasOwnProperty(S)&&(a=n[S],a!==void 0&&Fu(e,t,S,a,n,void 0));return}}for(u in n)n.hasOwnProperty(u)&&(a=n[u],a!=null&&he(e,t,u,a,n,null))}function Ip(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,o=null,u=null,s=null,g=null,S=null;for(b in n){var C=n[b];if(n.hasOwnProperty(b)&&C!=null)switch(b){case"checked":break;case"value":break;case"defaultValue":s=C;default:a.hasOwnProperty(b)||he(e,t,b,null,a,C)}}for(var y in a){var b=a[y];if(C=n[y],a.hasOwnProperty(y)&&(b!=null||C!=null))switch(y){case"type":i=b;break;case"name":l=b;break;case"checked":g=b;break;case"defaultChecked":S=b;break;case"value":o=b;break;case"defaultValue":u=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(137,t));break;default:b!==C&&he(e,t,y,b,a,C)}}so(e,o,u,s,g,S,i,l);return;case"select":b=o=u=y=null;for(i in n)if(s=n[i],n.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":b=s;default:a.hasOwnProperty(i)||he(e,t,i,null,a,s)}for(l in a)if(i=a[l],s=n[l],a.hasOwnProperty(l)&&(i!=null||s!=null))switch(l){case"value":y=i;break;case"defaultValue":u=i;break;case"multiple":o=i;default:i!==s&&he(e,t,l,i,a,s)}t=u,n=o,a=b,y!=null?Fn(e,!!n,y,!1):!!a!=!!n&&(t!=null?Fn(e,!!n,t,!0):Fn(e,!!n,n?[]:"",!1));return;case"textarea":b=y=null;for(u in n)if(l=n[u],n.hasOwnProperty(u)&&l!=null&&!a.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:he(e,t,u,null,a,l)}for(o in a)if(l=a[o],i=n[o],a.hasOwnProperty(o)&&(l!=null||i!=null))switch(o){case"value":y=l;break;case"defaultValue":b=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==i&&he(e,t,o,l,a,i)}Js(e,y,b);return;case"option":for(var B in n)y=n[B],n.hasOwnProperty(B)&&y!=null&&!a.hasOwnProperty(B)&&(B==="selected"?e.selected=!1:he(e,t,B,null,a,y));for(s in a)y=a[s],b=n[s],a.hasOwnProperty(s)&&y!==b&&(y!=null||b!=null)&&(s==="selected"?e.selected=y&&typeof y!="function"&&typeof y!="symbol":he(e,t,s,y,a,b));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var q in n)y=n[q],n.hasOwnProperty(q)&&y!=null&&!a.hasOwnProperty(q)&&he(e,t,q,null,a,y);for(g in a)if(y=a[g],b=n[g],a.hasOwnProperty(g)&&y!==b&&(y!=null||b!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(r(137,t));break;default:he(e,t,g,y,a,b)}return;default:if(ro(t)){for(var ge in n)y=n[ge],n.hasOwnProperty(ge)&&y!==void 0&&!a.hasOwnProperty(ge)&&Fu(e,t,ge,void 0,a,y);for(S in a)y=a[S],b=n[S],!a.hasOwnProperty(S)||y===b||y===void 0&&b===void 0||Fu(e,t,S,y,a,b);return}}for(var p in n)y=n[p],n.hasOwnProperty(p)&&y!=null&&!a.hasOwnProperty(p)&&he(e,t,p,null,a,y);for(C in a)y=a[C],b=n[C],!a.hasOwnProperty(C)||y===b||y==null&&b==null||he(e,t,C,y,a,b)}function If(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function eh(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],i=l.transferSize,o=l.initiatorType,u=l.duration;if(i&&u&&If(o)){for(o=0,u=l.responseEnd,a+=1;a<n.length;a++){var s=n[a],g=s.startTime;if(g>u)break;var S=s.transferSize,C=s.initiatorType;S&&If(C)&&(s=s.responseEnd,o+=S*(s<u?1:(u-g)/(s-g)))}if(--a,t+=8*(i+o)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Pu=null,Iu=null;function Oi(e){return e.nodeType===9?e:e.ownerDocument}function ed(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function td(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function es(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ts=null;function th(){var e=window.event;return e&&e.type==="popstate"?e===ts?!1:(ts=e,!0):(ts=null,!1)}var nd=typeof setTimeout=="function"?setTimeout:void 0,nh=typeof clearTimeout=="function"?clearTimeout:void 0,ad=typeof Promise=="function"?Promise:void 0,ah=typeof queueMicrotask=="function"?queueMicrotask:typeof ad<"u"?function(e){return ad.resolve(null).then(e).catch(lh)}:nd;function lh(e){setTimeout(function(){throw e})}function Sn(e){return e==="head"}function ld(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),Ra(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")gl(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,gl(n);for(var i=n.firstChild;i;){var o=i.nextSibling,u=i.nodeName;i[Oa]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=o}}else n==="body"&&gl(e.ownerDocument.body);n=l}while(n);Ra(t)}function id(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function ns(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ns(n),oo(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function ih(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Oa])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Et(e.nextSibling),e===null)break}return null}function oh(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Et(e.nextSibling),e===null))return null;return e}function od(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Et(e.nextSibling),e===null))return null;return e}function as(e){return e.data==="$?"||e.data==="$~"}function ls(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function uh(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Et(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var is=null;function ud(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Et(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function sd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function cd(e,t,n){switch(t=Oi(n),e){case"html":if(e=t.documentElement,!e)throw Error(r(452));return e;case"head":if(e=t.head,!e)throw Error(r(453));return e;case"body":if(e=t.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function gl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);oo(e)}var At=new Map,rd=new Set;function Bi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var en=k.d;k.d={f:sh,r:ch,D:rh,C:fh,L:dh,m:mh,X:hh,S:ph,M:gh};function sh(){var e=en.f(),t=Ei();return e||t}function ch(e){var t=Jn(e);t!==null&&t.tag===5&&t.type==="form"?Er(t):en.r(e)}var Ea=typeof document>"u"?null:document;function fd(e,t,n){var a=Ea;if(a&&typeof t=="string"&&t){var l=vt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),rd.has(l)||(rd.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),Ke(t,"link",e),qe(t),a.head.appendChild(t)))}}function rh(e){en.D(e),fd("dns-prefetch",e,null)}function fh(e,t){en.C(e,t),fd("preconnect",e,t)}function dh(e,t,n){en.L(e,t,n);var a=Ea;if(a&&e&&t){var l='link[rel="preload"][as="'+vt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+vt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+vt(n.imageSizes)+'"]')):l+='[href="'+vt(e)+'"]';var i=l;switch(t){case"style":i=Aa(e);break;case"script":i=Ma(e)}At.has(i)||(e=D({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),At.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(yl(i))||t==="script"&&a.querySelector(bl(i))||(t=a.createElement("link"),Ke(t,"link",e),qe(t),a.head.appendChild(t)))}}function mh(e,t){en.m(e,t);var n=Ea;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+vt(a)+'"][href="'+vt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ma(e)}if(!At.has(i)&&(e=D({rel:"modulepreload",href:e},t),At.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(bl(i)))return}a=n.createElement("link"),Ke(a,"link",e),qe(a),n.head.appendChild(a)}}}function ph(e,t,n){en.S(e,t,n);var a=Ea;if(a&&e){var l=$n(a).hoistableStyles,i=Aa(e);t=t||"default";var o=l.get(i);if(!o){var u={loading:0,preload:null};if(o=a.querySelector(yl(i)))u.loading=5;else{e=D({rel:"stylesheet",href:e,"data-precedence":t},n),(n=At.get(i))&&os(e,n);var s=o=a.createElement("link");qe(s),Ke(s,"link",e),s._p=new Promise(function(g,S){s.onload=g,s.onerror=S}),s.addEventListener("load",function(){u.loading|=1}),s.addEventListener("error",function(){u.loading|=2}),u.loading|=4,Li(o,t,a)}o={type:"stylesheet",instance:o,count:1,state:u},l.set(i,o)}}}function hh(e,t){en.X(e,t);var n=Ea;if(n&&e){var a=$n(n).hoistableScripts,l=Ma(e),i=a.get(l);i||(i=n.querySelector(bl(l)),i||(e=D({src:e,async:!0},t),(t=At.get(l))&&us(e,t),i=n.createElement("script"),qe(i),Ke(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function gh(e,t){en.M(e,t);var n=Ea;if(n&&e){var a=$n(n).hoistableScripts,l=Ma(e),i=a.get(l);i||(i=n.querySelector(bl(l)),i||(e=D({src:e,async:!0,type:"module"},t),(t=At.get(l))&&us(e,t),i=n.createElement("script"),qe(i),Ke(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function dd(e,t,n,a){var l=(l=F.current)?Bi(l):null;if(!l)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Aa(n.href),n=$n(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Aa(n.href);var i=$n(l).hoistableStyles,o=i.get(e);if(o||(l=l.ownerDocument||l,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,o),(i=l.querySelector(yl(e)))&&!i._p&&(o.instance=i,o.state.loading=5),At.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},At.set(e,n),i||yh(l,e,n,o.state))),t&&a===null)throw Error(r(528,""));return o}if(t&&a!==null)throw Error(r(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ma(n),n=$n(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Aa(e){return'href="'+vt(e)+'"'}function yl(e){return'link[rel="stylesheet"]['+e+"]"}function md(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function yh(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),Ke(t,"link",n),qe(t),e.head.appendChild(t))}function Ma(e){return'[src="'+vt(e)+'"]'}function bl(e){return"script[async]"+e}function pd(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+vt(n.href)+'"]');if(a)return t.instance=a,qe(a),a;var l=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),qe(a),Ke(a,"style",l),Li(a,n.precedence,e),t.instance=a;case"stylesheet":l=Aa(n.href);var i=e.querySelector(yl(l));if(i)return t.state.loading|=4,t.instance=i,qe(i),i;a=md(n),(l=At.get(l))&&os(a,l),i=(e.ownerDocument||e).createElement("link"),qe(i);var o=i;return o._p=new Promise(function(u,s){o.onload=u,o.onerror=s}),Ke(i,"link",a),t.state.loading|=4,Li(i,n.precedence,e),t.instance=i;case"script":return i=Ma(n.src),(l=e.querySelector(bl(i)))?(t.instance=l,qe(l),l):(a=n,(l=At.get(i))&&(a=D({},n),us(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),qe(l),Ke(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Li(a,n.precedence,e));return t.instance}function Li(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,o=0;o<a.length;o++){var u=a[o];if(u.dataset.precedence===t)i=u;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function os(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function us(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ji=null;function hd(e,t,n){if(ji===null){var a=new Map,l=ji=new Map;l.set(n,a)}else l=ji,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[Oa]||i[Xe]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(t)||"";o=e+o;var u=a.get(o);u?u.push(i):a.set(o,[i])}}return a}function gd(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function bh(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function yd(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function vh(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=Aa(a.href),i=t.querySelector(yl(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ui.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,qe(i);return}i=t.ownerDocument||t,a=md(a),(l=At.get(l))&&os(a,l),i=i.createElement("link"),qe(i);var o=i;o._p=new Promise(function(u,s){o.onload=u,o.onerror=s}),Ke(i,"link",a),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ui.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ss=0;function xh(e,t){return e.stylesheets&&e.count===0&&qi(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&qi(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&ss===0&&(ss=62500*eh());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&qi(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>ss?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Ui(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)qi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Hi=null;function qi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hi=new Map,t.forEach(Sh,e),Hi=null,Ui.call(e))}function Sh(e,t){if(!(t.state.loading&4)){var n=Hi.get(e);if(n)var a=n.get(null);else{n=new Map,Hi.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var o=l[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),a=o)}a&&n.set(null,a)}l=t.instance,o=l.getAttribute("data-precedence"),i=n.get(o)||a,i===a&&n.set(null,l),n.set(o,l),this.count++,a=Ui.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var vl={$$typeof:je,Provider:null,Consumer:null,_currentValue:G,_currentValue2:G,_threadCount:0};function wh(e,t,n,a,l,i,o,u,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=no(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=no(0),this.hiddenUpdates=no(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function bd(e,t,n,a,l,i,o,u,s,g,S,C){return e=new wh(e,t,n,o,s,g,S,C,u),t=1,i===!0&&(t|=24),i=ft(3,null,null,t),e.current=i,i.stateNode=e,t=Go(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},Vo(i),e}function vd(e){return e?(e=ia,e):ia}function xd(e,t,n,a,l,i){l=vd(l),a.context===null?a.context=l:a.pendingContext=l,a=rn(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=fn(e,a,t),n!==null&&(it(n,e,t),Fa(n,e,t))}function Sd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function cs(e,t){Sd(e,t),(e=e.alternate)&&Sd(e,t)}function wd(e){if(e.tag===13||e.tag===31){var t=Dn(e,67108864);t!==null&&it(t,e,67108864),cs(e,67108864)}}function Td(e){if(e.tag===13||e.tag===31){var t=gt();t=ao(t);var n=Dn(e,t);n!==null&&it(n,e,t),cs(e,t)}}var Gi=!0;function Th(e,t,n,a){var l=w.T;w.T=null;var i=k.p;try{k.p=2,rs(e,t,n,a)}finally{k.p=i,w.T=l}}function Ch(e,t,n,a){var l=w.T;w.T=null;var i=k.p;try{k.p=8,rs(e,t,n,a)}finally{k.p=i,w.T=l}}function rs(e,t,n,a){if(Gi){var l=fs(a);if(l===null)Wu(e,t,a,Yi,n),zd(e,a);else if(Eh(l,e,t,n,a))a.stopPropagation();else if(zd(e,a),t&4&&-1<zh.indexOf(e)){for(;l!==null;){var i=Jn(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=Mn(i.pendingLanes);if(o!==0){var u=i;for(u.pendingLanes|=2,u.entangledLanes|=2;o;){var s=1<<31-ct(o);u.entanglements[1]|=s,o&=~s}Lt(i),(se&6)===0&&(Ci=ut()+500,ml(0))}}break;case 31:case 13:u=Dn(i,2),u!==null&&it(u,i,2),Ei(),cs(i,2)}if(i=fs(a),i===null&&Wu(e,t,a,Yi,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else Wu(e,t,a,null,n)}}function fs(e){return e=mo(e),ds(e)}var Yi=null;function ds(e){if(Yi=null,e=Kn(e),e!==null){var t=R(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=N(t),e!==null)return e;e=null}else if(n===31){if(e=O(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Yi=e,null}function Cd(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(rm()){case ks:return 2;case _s:return 8;case kl:case fm:return 32;case Ds:return 268435456;default:return 32}default:return 32}}var ms=!1,wn=null,Tn=null,Cn=null,xl=new Map,Sl=new Map,zn=[],zh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function zd(e,t){switch(e){case"focusin":case"focusout":wn=null;break;case"dragenter":case"dragleave":Tn=null;break;case"mouseover":case"mouseout":Cn=null;break;case"pointerover":case"pointerout":xl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sl.delete(t.pointerId)}}function wl(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Jn(t),t!==null&&wd(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Eh(e,t,n,a,l){switch(t){case"focusin":return wn=wl(wn,e,t,n,a,l),!0;case"dragenter":return Tn=wl(Tn,e,t,n,a,l),!0;case"mouseover":return Cn=wl(Cn,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return xl.set(i,wl(xl.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,Sl.set(i,wl(Sl.get(i)||null,e,t,n,a,l)),!0}return!1}function Ed(e){var t=Kn(e.target);if(t!==null){var n=R(t);if(n!==null){if(t=n.tag,t===13){if(t=N(n),t!==null){e.blockedOn=t,Hs(e.priority,function(){Td(n)});return}}else if(t===31){if(t=O(n),t!==null){e.blockedOn=t,Hs(e.priority,function(){Td(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=fs(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);fo=a,n.target.dispatchEvent(a),fo=null}else return t=Jn(n),t!==null&&wd(t),e.blockedOn=n,!1;t.shift()}return!0}function Ad(e,t,n){Xi(e)&&n.delete(t)}function Ah(){ms=!1,wn!==null&&Xi(wn)&&(wn=null),Tn!==null&&Xi(Tn)&&(Tn=null),Cn!==null&&Xi(Cn)&&(Cn=null),xl.forEach(Ad),Sl.forEach(Ad)}function Qi(e,t){e.blockedOn===t&&(e.blockedOn=null,ms||(ms=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Ah)))}var Vi=null;function Md(e){Vi!==e&&(Vi=e,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){Vi===e&&(Vi=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(ds(a||n)===null)continue;break}var i=Jn(n);i!==null&&(e.splice(t,3),t-=3,fu(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function Ra(e){function t(s){return Qi(s,e)}wn!==null&&Qi(wn,e),Tn!==null&&Qi(Tn,e),Cn!==null&&Qi(Cn,e),xl.forEach(t),Sl.forEach(t);for(var n=0;n<zn.length;n++){var a=zn[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<zn.length&&(n=zn[0],n.blockedOn===null);)Ed(n),n.blockedOn===null&&zn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],o=l[Ie]||null;if(typeof i=="function")o||Md(n);else if(o){var u=null;if(i&&i.hasAttribute("formAction")){if(l=i,o=i[Ie]||null)u=o.formAction;else if(ds(l)!==null)continue}else u=o.action;typeof u=="function"?n[a+1]=u:(n.splice(a,3),a-=3),Md(n)}}}function Rd(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return l=o})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function ps(e){this._internalRoot=e}Zi.prototype.render=ps.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));var n=t.current,a=gt();xd(n,a,e,t,null,null)},Zi.prototype.unmount=ps.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;xd(e.current,2,null,e,null,null),Ei(),t[Zn]=null}};function Zi(e){this._internalRoot=e}Zi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Us();e={blockedOn:null,target:e,priority:t};for(var n=0;n<zn.length&&t!==0&&t<zn[n].priority;n++);zn.splice(n,0,e),n===0&&Ed(e)}};var Nd=m.version;if(Nd!=="19.2.3")throw Error(r(527,Nd,"19.2.3"));k.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=x(t),e=e!==null?U(e):null,e=e===null?null:e.stateNode,e};var Mh={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:w,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ki=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ki.isDisabled&&Ki.supportsFiber)try{ka=Ki.inject(Mh),st=Ki}catch{}}return Cl.createRoot=function(e,t){if(!z(e))throw Error(r(299));var n=!1,a="",l=Lr,i=jr,o=Ur;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=bd(e,1,!1,null,null,n,a,null,l,i,o,Rd),e[Zn]=t.current,$u(e),new ps(t)},Cl.hydrateRoot=function(e,t,n){if(!z(e))throw Error(r(299));var a=!1,l="",i=Lr,o=jr,u=Ur,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=bd(e,1,!0,t,n??null,a,l,s,i,o,u,Rd),t.context=vd(null),n=t.current,a=gt(),a=ao(a),l=rn(a),l.callback=null,fn(n,l,a),n=a,t.current.lanes=n,Da(t,n),Lt(t),e[Zn]=t.current,$u(e),new Zi(t)},Cl.version="19.2.3",Cl}var Gd;function qh(){if(Gd)return ys.exports;Gd=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(m){console.error(m)}}return c(),ys.exports=Hh(),ys.exports}var Gh=qh();const Zd=(...c)=>c.filter((m,M,r)=>!!m&&m.trim()!==""&&r.indexOf(m)===M).join(" ").trim();const Yh=c=>c.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();const Xh=c=>c.replace(/^([A-Z])|[\s-_]+(\w)/g,(m,M,r)=>r?r.toUpperCase():M.toLowerCase());const Yd=c=>{const m=Xh(c);return m.charAt(0).toUpperCase()+m.slice(1)};var Qh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Vh=c=>{for(const m in c)if(m.startsWith("aria-")||m==="role"||m==="title")return!0;return!1};const Zh=ve.forwardRef(({color:c="currentColor",size:m=24,strokeWidth:M=2,absoluteStrokeWidth:r,className:z="",children:R,iconNode:N,...O},A)=>ve.createElement("svg",{ref:A,...Qh,width:m,height:m,stroke:c,strokeWidth:r?Number(M)*24/Number(m):M,className:Zd("lucide",z),...!R&&!Vh(O)&&{"aria-hidden":"true"},...O},[...N.map(([x,U])=>ve.createElement(x,U)),...Array.isArray(R)?R:[R]]));const ye=(c,m)=>{const M=ve.forwardRef(({className:r,...z},R)=>ve.createElement(Zh,{ref:R,iconNode:m,className:Zd(`lucide-${Yh(Yd(c))}`,`lucide-${c}`,r),...z}));return M.displayName=Yd(c),M};const Kh=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Ji=ye("arrow-right",Kh);const Jh=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Kd=ye("arrow-up-right",Jh);const $h=[["path",{d:"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2",key:"1ah6g2"}],["rect",{x:"14",y:"2",width:"8",height:"8",rx:"1",key:"88lufb"}]],Jd=ye("blocks",$h);const Wh=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Fh=ye("check",Wh);const Ph=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ih=ye("circle-check",Ph);const eg=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]],tg=ye("command",eg);const ng=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],ag=ye("corner-down-left",ng);const lg=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],ig=ye("ellipsis",lg);const og=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],ug=ye("gamepad-2",og);const sg=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],cg=ye("github",sg);const rg=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],fg=ye("history",rg);const dg=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],mg=ye("house",dg);const pg=[["path",{d:"M16 10h2",key:"8sgtl7"}],["path",{d:"M16 14h2",key:"epxaof"}],["path",{d:"M6.17 15a3 3 0 0 1 5.66 0",key:"n6f512"}],["circle",{cx:"9",cy:"11",r:"2",key:"yxgjnd"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2",key:"qneu4z"}]],hg=ye("id-card",pg);const gg=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],yg=ye("image-plus",gg);const bg=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16",key:"9kzy35"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2",key:"1t0f0t"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor",key:"1obus6"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2",key:"1gvhby"}]],vg=ye("images",bg);const xg=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],Sg=ye("layout-grid",xg);const wg=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Tg=ye("menu",wg);const Cg=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],zg=ye("monitor",Cg);const Eg=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],Ag=ye("moon",Eg);const Mg=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]],Rg=ye("mouse-pointer-2",Mg);const Ng=[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]],kg=ye("mouse-pointer-click",Ng);const _g=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}]],Dg=ye("panel-right",_g);const Og=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M21 9H3",key:"1338ky"}],["path",{d:"M21 15H3",key:"9uk58r"}]],Bg=ye("rows-3",Og);const Lg=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Cs=ye("search",Lg);const jg=[["path",{d:"M2 20h.01",key:"4haj6o"}],["path",{d:"M7 20v-4",key:"j294jx"}],["path",{d:"M12 20v-8",key:"i3yub9"}],["path",{d:"M17 20V8",key:"1tkaf5"}],["path",{d:"M22 4v16",key:"sih9yq"}]],Ug=ye("signal",jg);const Hg=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],qg=ye("star",Hg);const Gg=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Yg=ye("sun",Gg);const Xg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],$d=ye("x",Xg),Rl=[],Wd=["通用组件","业务演示"],_t=(c,m,M)=>{for(const r of M.trim().split(`
`)){const[z,R,N,O,A,x,U,D,X,Q]=r.split("|");Rl.push({id:z,title:R,name:N,demo:O,text:A.replaceAll("\\n",`
`),en:x.replaceAll("\\n",`
`),intro:U,group:m,section:Wd[c],flag:D,range:X,pick:Q})}};_t(0,"基础组件",`
action-button|按钮|Button|Action|确认|Confirm|默认并排显示取消和确认操作。|禁用按钮||默认,按下,禁用,长文案,热区标注,四态对照,次要,危险
album-add-button|添加照片按钮|AlbumAddButton|AlbumAdd|添加照片|Add photo|点击收纳态按钮展开，再点击选择照片。只显示数量，文件留在本机。|收纳状态
party-lobby-actions|大厅操作按钮|PartyAction|LobbyActions|创建|Create|返回、浏览历史或创建新派对。|禁用按钮
sidebar-icon-button|侧边栏图标按钮|SidebarIconButton|SideButton|更多操作|More Options|对照侧边栏的返回、更多操作和移除成员按钮。|禁用按钮||全部,更多,返回,移除,关闭
home-primary-button|首页主功能按钮|HomePrimaryButton|Home|离开|Leave|用图标和文字标记首页的主要入口。|禁用按钮
close-button|关闭按钮|CloseButton|Close|关闭|Close|收起当前浮层，保留下方页面的操作上下文。|禁用按钮
process-pill|流程操作按钮|ProcessButton|Pill|继续|Continue|用于继续登录、注册等分步流程，可切换禁用状态。|禁用按钮
process-provider|第三方登录按钮|ProviderButton|Provider|使用 Apple 登录|Sign in with Apple|对照 Apple 与 Google 登录按钮，点击仅在当前页面反馈。|禁用按钮
glass|玻璃面板|LiquidGlassPanel|Glass|山色入窗|Through the hills|切换玻璃材质，观察光线在边缘的折射与色散。关闭液态玻璃可对照磨砂效果。|背景采样
`);_t(0,"反馈与弹窗",`
confirmation|确认弹窗|Dialog|Confirm|确认执行此操作？|Confirm action|需要用户在继续和取消之间作出选择时使用。
confirmation-three|三按钮确认|ThreeActionDialog|Confirm|离开当前游戏？|Leave the game?|在继续、返回首页和退出登录之间做选择。
confirmation-two-line|双行标题|Dialog|Confirm|确定将“Chick Rick”移出这场派对吗？|Remove “Chick Rick” from the party?|用较长的标题检查自动换行与两行间距。
confirmation-single-line-body|标题与单行正文|Dialog|Confirm|退出登录？|Log Out?|用简短正文说明操作的后果。
confirmation-multiline-body|标题与多行正文|Dialog|Confirm|删除账号前|Before You Delete？|预览包含多行补充说明的确认弹窗。
confirmation-connection-lost|连接中断|Dialog|Confirm|连接中断|Connection Lost|展示连接异常，用户可选择退出或重试。
confirmation-retry|退出派对与重试|Dialog|Confirm|退出派对？|Leave the party?|第一次离开会模拟失败，再次点击可重试。
status-artwork|状态插图|StatusArtwork|Artwork|警示|Warning|用图形补充状态提示，文字同时提供可读信息。||插图尺寸
toast-text|文字提示|Toast|Notice|+50 金币|+50 Coins|在操作后短暂展示反馈，不打断用户当前流程。
toast-icon|图标提示|Toast|Notice|+50 金币|+50 Coins|在提示前附加图标，强调操作结果。
toast-undo|撤销提示|Toast|Notice|+50 金币|+50 Coins|在短暂提示中提供一次反向操作。
toast-friend-request|好友申请|Toast|Notice|向你发来了好友申请。|sent you a friend request.|可直接回应的轻量好友申请。
toast-friend-request-media|带媒体的好友申请|Toast|Notice|向你发来了好友申请。|sent you a friend request.|在通知内预览图片并处理邀请。|||空白配图,填充示例配图
toast-room-invitation|房间邀请|Toast|Notice|邀请你加入房间。|invited you to join the room.|在通知内接受或忽略房间邀请。
loading-one-line|单行加载提示|LoadingScene|Loading|Glo 喜欢叫别人「亲爱的」。|Glo loves calling people “darling.”|用单行提示配合加载进度。|加载失败|进度|自动播放,手动进度,模拟超时
loading-two-lines|双行加载提示|LoadingScene|Loading|未知之海偶尔会在退潮时\\n留下一首只写了一半的诗。|The Unknown Sea sometimes leaves\\nhalf a poem at low tide.|在进度条旁增加一行补充说明。|加载失败|进度|自动播放,手动进度,模拟超时
loading-no-copy|无文案加载|LoadingScene|Loading|加载|Loading|仅保留进度和插图，查看最简加载样式。|加载失败|进度|自动播放,手动进度,模拟超时
`);_t(0,"切换与选择",`
liquid-glass-switch|液态玻璃开关|LiquidGlassSwitch|Toggle|显示网络延迟|Show Network Latency|点击切换，按住滑块拖动可观察动态透镜。液态玻璃控制外层面板。|初始开启
segmented-tabs|分段标签|SegmentedTabs|Tabs|使用条款|Terms of Use|按住标签并左右拖动，观察文字折射。松手切换文档。
selection-ring|容器选中态|SelectionRing|Select|选择风景|Select view|通过外圈标识选中项，试试键盘左右方向键。||初始选中
`);_t(0,"侧边栏",`
member-avatar|成员头像|MemberAvatar|Avatar|Chick Rick|Chick Rick|在列表和卡片里展示成员的形象。|大尺寸||尺寸对照,小熊,白猫,狐狸,小狗
compact-sidebar-member-list|成员列表|MemberSidebar|Members|首页成员|Home members|查看成员、打开更多操作或左滑移除。|||右侧,左侧
compact-sidebar-member-grid|成员网格|MemberSidebar|Members|首页成员|Home members|使用网格排列头像，提高可见成员数量。|||右侧,左侧
compact-sidebar-settings|设置侧边栏|SettingsSidebar|Settings|面板标题|Panel Title|将开关和二级导航按功能分组。|||右侧,左侧
`);_t(0,"登录与注册",`
process-input|输入框|ProcessInput|Input|||输入邮箱地址，点击发送图标或回车提交。示例不会发送邮件。|提交中
process-code-field|验证码输入格|CodeField|Code|||点击数字格进入输入状态，支持输入和粘贴。|错误状态
process-consent|协议勾选框|AgreementCheckbox|Consent|Pookie|Pookie|在登录前展示协议及独立的确认选项。|初始勾选
`);_t(0,"派对",`
party-lobby-tabs|大厅标签|PartyTabs|PartyTabsDemo|大厅|Lobby|在大厅和我的派对之间切换。
party-room-badges|状态标签|PartyBadge|Badges|等待中|Waiting|用颜色和短文本区分派对房状态，适用于大厅卡片和历史列表。|||全部状态,等待中,进行中,我创建的,收到邀请,最近加入,私密
party-room-indicators|房间指标|RoomCapacity|Indicators|房间人数|Capacity|用容量与信号强度快速传达房间状况。|弱信号|在线人数
`);_t(0,"照片与媒体",`
photo-thumbnail|照片缩略图|PhotoThumbnail|Thumbnail|照片|Photo|点击照片切换选中边框。|初始选中||照片组,晴空,落日,森林,夜色
photo-print|可翻面照片|PhotoPrint|Print|露营自拍|Camp Selfie|点击照片翻转，查看拍摄地点和日期。|开启动画||露营,晴空,落日,森林,夜色
photo-frame-wheel|相框样式滚轮|PhotoFrameWheel|Wheel|相框|Frame|上下滚动、拖动或点选相框。也可使用方向键切换。|开启动画
`);_t(1,"首页与交互",`
home-layout-profile|个人资料入口|ProfileCard|Account|Robert.|Robert.|编辑昵称、复制 ID 或制作形象。关闭后可从头像重新打开。||形象编号
home-layout-shortcuts|快捷功能|Shortcuts|Menu|快捷功能|Shortcuts|衣橱、音乐、相册、设置和更多功能。|收起功能
home-layout-primary|主功能|HomeActions|Menu|派对|Party|公寓和派对的主入口。|收起功能
home-layout-utilities|辅助功能|Utilities|Menu|辅助功能|Utilities|拍照和管理首页成员。|收起功能
home-layout-phone|手机|PhoneEntry|Phone|手机|Phone|查看手机边框、时钟和壁纸，点击手机触发入口事件。
feature-menu-trigger|四点入口|MenuTrigger|Menu|更多功能|More|点击四点入口，查看展开和收起状态。
feature-shortcut-tile|功能图标|ShortcutTile|Menu|音乐|Music|点击音乐图标切换选中状态。
home-layout|首页功能布局|HomeLayout|Menu|派对|Party|拖动旋转客厅。点击头像查看名片，点击角色名称选择状态。|收起功能||客厅场景,只看界面
feature-menu|四点功能菜单|FeatureMenu|Menu|功能菜单|Feature menu|长按 350 ms 拖动排序，或按 Shift + Enter 跨组移动。按 Esc 可取消拖动或收起菜单。
nearby-interactions|附近交互选项|NearbyActions|Menu|查看|View|附近可用的操作依次出现。|收起选项||全部,查看,坐下,进入,放烟花,吃零食,躺下
status-picker-motion|状态二级选择|StatusPicker|Menu|选择状态|Status|点击 Teddy 的名字，按住轮盘预览，松手后确认状态。
user-card-portrait|名片肖像|Portrait|Pass|Robert.|Robert.|查看肖像在名片中的裁切和圆角。
user-card-name|昵称|Nickname|Pass|Robert.|Robert.|点击铅笔编辑昵称，最多 18 个字符。回车保存，Esc 取消。
user-card-id|名片 ID|Identity|Pass|6EEKBNNJW4|6EEKBNNJW4|点击复制图标复制名片编号。
user-card-avatar-action|形象操作|AvatarAction|Pass|制作形象|Create avatar|对照本人的制作形象和访客的添加好友操作。
user-card|我的名片|ProfileCard|Pass|Robert.|Robert.|编辑自己的名片、复制 ID 或制作形象。
user-card-edit|编辑昵称|ProfileCard|Pass|Robert.|Robert.|在名片上编辑昵称。回车保存，Esc 取消。
user-card-visitor|访客视角|VisitorCard|Pass|Robertbbbbbbbbbb|Robertbbbbbbbbbb|查看访客名片，发送好友申请或打开更多操作。
user-card-visitor-more|访客操作|VisitorMenu|Pass|Robert.|Robert.|举报需要选择原因，屏蔽可以直接确认。操作仅在本地演示。
`);_t(1,"相册与照片墙",`
album-viewer-flow|从房间打开相册|AlbumViewer|Wall|相册|Album|从房间右上角打开相册，选择照片并翻面查看详情。
photo-wall-flow|照片墙流程|PhotoWall|Wall|照片墙|Photo wall|在房间里选择照片，裁剪、装框并挂上墙。
photo-wall-crop|裁剪与选框|PhotoCrop|Wall|裁剪与选框|Crop and frame|拖动照片调整位置，缩放画面并滚动选择相框。
photo-wall-edit|编辑墙上照片|WallEditor|Wall|编辑照片|Edit photo|移动、缩放或取下墙上的照片。
album-add-scroll|相册|Album|Album|相册|Album|首张照片自动展开。纵向滚动会收起添加按钮，回到顶部仍保持收起。点击按钮可展开。
album-details|相册与照片详情|PhotoDetails|Album|相册|Album|在照片下方翻面、删除或保存原片。|模拟保存失败
vertical-scrollbar|液态玻璃滚动条|Scrollbar|Album|相册|Album|在相册中滚动或拖动滑块。列表边缘的渐隐提示剩余内容。
`);const Qg=[["entry","登录入口"],["email","邮箱 · 空白"],["email-focus","邮箱 · 唤起键盘"],["email-typing","邮箱 · 输入中"],["email-ready","邮箱 · 可继续"],["code","验证码 · 空白"],["code-focus","验证码 · 唤起键盘"],["code-typing","验证码 · 输入中"],["code-error","验证码 · 验证错误"]];_t(1,"登录与注册",Qg.map(([c,m])=>`process-login-${c}|${m}|LoginDialog|Login|Pookie|Pookie|可体验完整登录流程，也可直接预览邮箱和验证码步骤。输入 654321 通过验证，123456 可查看错误。演示不会发送邮件。`).join(`
`));_t(1,"派对与历史",`
party-room-card|派对房卡片|PartyRoomCard|Room|草坪派对|Lawn Party|将封面、房主、状态和人数聚合成可点击的房间入口。||在线人数|等待中,进行中,私密
party-lobby|派对大厅|Lobby|Lobby|大厅|Lobby|浏览房间，长按标题栏可将面板拖到另一侧。
party-lobby-refresh|下拉刷新|PullToRefresh|Lobby|大厅|Lobby|在大厅顶部向下拉动至少 36 px，松开刷新。可模拟失败并重试。
party-my-parties|我的派对|MyParties|Lobby|我的派对|My parties|查看个人派对、私密标记和房间容量。|显示倒计时
party-lobby-countdown|解散倒计时|Countdown|Lobby|我的派对|My parties|空房间的倒计时从 5:00 开始，归零后停止。|显示倒计时|剩余秒数
party-history|历史派对|PartyHistory|Lobby|全部|All|按参与方式筛选。返回后保留原来的标签和滚动位置。
party-history-created|我创建的|CreatedParties|Lobby|我创建的|Created|筛选自己创建的房间。
party-history-invites|收到邀请|Invitations|Lobby|收到邀请|Invited|筛选通过邀请加入的房间。
`);const zs=c=>Rl.find(m=>m.id===c),Vg={在线人数:[1,30,3],形象编号:[1,4,1],字号:[14,44,24],进度:[0,100,64],初始选中:[1,3,1],插图尺寸:[32,98,46],列表长度:[5,24,10],图标尺寸:[24,50,38],照片数量:[4,16,8],剩余秒数:[0,300,300],间距:[4,32,12,4],热区:[24,62,44],时长:[100,1400,420,20],色相:[0,360,225]};function Zg(c){const m=c.startsWith("process-login-code"),M=c.endsWith("-typing"),r=c.endsWith("-ready"),z=c.endsWith("-error");return{step:m?"code":"email",email:m||r?"1234567890@123.com":M?"12345678@123.com":void 0,consent:r||m||void 0,code:z||m&&M?"123456":void 0,invalid:z||void 0,editing:M||c.endsWith("-focus")||void 0}}const Ey=c=>({id:c.id,login:c.demo==="Login"?Zg(c.id):void 0,text:c.text,en:!1,theme:"light",flag:c.id==="party-lobby-countdown"||c.demo==="Confirm"||["初始选中","背景采样"].includes(c.flag??""),glass:c.demo==="Glass",stripes:!0,inspect:!1,assets:{},paragraphs:[],value:Vg[c.range??""]?.[2]??1,pick:0,art:"./art/"}),$i={"action-button":"pair","album-add-button":"album-add","party-lobby-actions":"party","sidebar-icon-button":"sidebar","home-primary-button":"home","close-button":"close","process-pill":"process","process-provider":"provider"},zl=c=>Rl.filter(m=>m.demo===c).map(m=>m.id),Kg=[["按钮",...Object.keys($i)],["确认弹窗",...zl("Confirm")],["轻提示",...zl("Notice")],["加载页",...zl("Loading")],["成员侧边栏",...zl("Members")],["登录弹窗",...zl("Login")],["首页布局","home-layout","status-picker-motion","home-layout-shortcuts","home-layout-primary","home-layout-utilities"],["功能菜单","feature-menu","feature-menu-trigger","feature-shortcut-tile"],["个人名片","home-layout-profile","user-card","user-card-edit","user-card-visitor","user-card-visitor-more","user-card-portrait","user-card-name","user-card-id","user-card-avatar-action"],["相册","album-add-scroll","album-details","vertical-scrollbar","album-viewer-flow"],["照片墙","photo-wall-flow","photo-wall-crop","photo-wall-edit"],["派对大厅","party-lobby","party-lobby-refresh","party-my-parties","party-lobby-countdown"],["历史派对","party-history","party-history-created","party-history-invites"]],Jg=new Map(Kg.flatMap(([c,...m])=>{const M=m.map(r=>zs(r));return m.map(r=>[r,{title:c,members:M}])})),Al=c=>Jg.get(c.id),Ml=c=>Al(c)?.members[0]??c,Fd=c=>Al(c)?.title??c.title,Pd=c=>c===Ml(c)?Fd(c):c.title;function Es(c){return $i[c.id]?"PlaygroundButton":c.name}const Id=Rl.filter(c=>Ml(c)===c),Ay=c=>!["Menu","Pass","Album","Wall","Lobby"].includes(c.demo),em=(c,m)=>!m.inspect&&(m.color??(c.demo==="Glass"||m.glass&&c.demo!=="Wall")),My=c=>["Album","Wall","Glass","Toggle","Tabs","Confirm","Notice","Settings","Members","Login"].includes(c.demo),$g={"process-login-entry":"登录流程","process-input":"带发送按钮的输入框",glass:"玻璃材质","album-viewer-flow":"打开相册查看照片"},Ss=new Map(Rl.map(c=>{const m=[c.id,c.title,c.name,$i[c.id],$g[c.id]];return Ml(c)===c&&m.push(Fd(c),Es(c)),[c,m.filter(Boolean).map(M=>M.toLowerCase())]}));function tm(c,m){const M=m.trim().toLowerCase().replace(/^#/,"");if(!M)return c;const r=[],z=[],R=[],N=[];for(const O of c){const A=Al(O)?.members??[O],x=A.find(Q=>Ss.get(Q).includes(M));if(x){r.push(x);continue}const U=A.find(Q=>Ss.get(Q).some(Z=>Z.startsWith(M)));if(U){z.push(U);continue}const D=A.find(Q=>Ss.get(Q).some(Z=>Z.includes(M)));if(D){R.push(D);continue}const X=A.find(Q=>[Q.group,Q.section,Q.intro].some(Z=>Z.toLowerCase().includes(M)));X&&N.push(X)}return r.length?r:z.length||R.length?[...z,...R]:N}const Wg=`.album-review {
  display: grid;
  position: absolute;
  inset: 0;
  user-select: none;
}
.album-window {
  position: absolute;
  left: 486px;
  top: 20px;
  width: 328px;
  height: 362px;
  border-radius: 28px;
  background: #fff;
  color: #1b1b20;
}
.album-review[data-left='true'] .album-window {
  left: 60px;
}
.album-review[data-tone='dark'] .album-window {
  background: #202127;
  color: #fff;
}
.album-review .album-window[data-material='liquid'] {
  background: transparent;
}
.album-window > .zx-liquid-panel {
  position: absolute;
  inset: 0;
  border-radius: inherit;
}
.album-window .review-grip {
  position: relative;
  padding: 20px 17px 0;
  height: 56px;
  font:
    600 14px/20px Poppins,
    system-ui,
    sans-serif;
}
.album-window .review-scroller {
  position: absolute;
  inset: 56px 0 0;
  border-radius: 0 0 28px 28px;
}
.album-window .review-rail {
  top: 56px;
}
.album-grid {
  display: grid;
  grid-template-columns: repeat(3, 90px);
  gap: 12px;
  padding: 4px 17px 70px;
}
.album-grid > p {
  grid-column: 1/-1;
  text-align: center;
  padding-top: 76px;
}
.album-review dialog.zui-dialog[open] {
  z-index: 4;
  background-color: #0003;
}
.album-grid > div {
  width: 90px;
  height: 90px;
}
.album-grid .zx-thumbnail {
  height: 100%;
}
.album-grid .zx-thumbnail img {
  object-fit: cover;
  width: 100%;
  height: 100%;
}
.album-tool {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  filter: drop-shadow(0 3px 5px #0002);
}
.album-tool:has([data-compact]) {
  filter: none;
}
.album-review .album-tool [data-compact] .zx-album-add-face {
  background: transparent;
  backdrop-filter: none;
}
.album-review[data-tone='light'] .album-tool .zx-album-add:not([data-compact]) .zx-album-add-face {
  background-color: #efedf2;
}
.album-view {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 60px;
  width: 406px;
}
.album-review[data-left='true'] .album-view {
  left: 408px;
}
.album-view .zx-print {
  display: block;
  padding: 0;
}
.album-view .zx-print-space {
  position: absolute;
  inset: 86px 0 auto;
  height: 253px;
}
.album-view .zx-print-turn {
  width: var(--photo-width);
}
.album-view .zx-print-tools,
.album-view > button:where(:not(.review-close)) {
  position: absolute;
  top: 316px;
  left: 122px;
  filter: drop-shadow(0 2px 4px #0002);
}
.album-view > .review-close {
  left: 0;
  z-index: 1;
}
.album-view > button:where(:not(.review-close)) {
  display: grid;
  place-items: center;
  background: #ffffffe6;
  border-radius: 50%;
  border: 0;
  padding: 0;
  width: 48px;
  height: 48px;
}
.album-view > .album-trash {
  left: 188px;
}
.album-view > .album-save {
  left: 254px;
}
.album-view > button:where(:not(.review-close)) img {
  width: 24px;
  height: 24px;
}
.album-view > button:active {
  scale: 0.96;
}
.album-review[data-tone='dark'] .album-view > button {
  background: #1b1b20e6;
  color: white;
}
.album-review[data-tone='dark'] .album-view > button img {
  filter: invert(1);
}
`,Fg=`import * as React from 'react'
import {
  PhotoPrint,
  PhotoThumbnail,
  PlaygroundButton,
  Dialog,
  Toast,
  LiquidGlassPanel
} from '@zoooo/react'
import { useDock, ScrollRail } from './Dock'
import type { Config } from '../catalog'
const shots = [
  ['camp', 'Camp Selfie', 'Lakeside Camp', '2026-05-16', 630],
  ['roof', 'Rooftop Breeze', 'Old Town Rooftop', '2026-05-24', 686],
  ['cake', 'Strawberry Cake', 'Corner Café', '2026-06-07', 480],
  ['river', 'Riverside Walk', 'Riverside Path', '2026-06-21', 705],
  ['wheel', 'Night at the Fair', 'Starlight Amusement Park', '2026-07-11', 562],
  ['cat', 'Rainy Day Cat', 'The Windowsill at Home', '2026-07-19', 475],
  ['forest', 'Forest Stream', 'Firefly Forest', '2026-08-08', 2048],
  ['moon', 'Moonlit Garden', 'Wisteria Garden', '2026-08-23', 2048],
  ['hills', 'Moonlit Hills', 'Moonlit Hills', '2026-09-05', 2048]
] as const
type PrintData = {
  src: string
  title: string
  place: string
  date: string
  width: number
  height: number
}

export function Album(p: Config) {
  const { assets: a, en, theme } = p
  const railOnly = p.id === 'vertical-scrollbar'
  const base = a.sceneBase && a.sceneBase + 'assets/photo-wall/assets/'
  const [photos, setPhotos] = React.useState<PrintData[]>(() =>
    shots.map(([name, title, place, date, width], i) => ({
      src: a[name + '.jpg'] || (base ? base + name + '.jpg' : p.art + 'bay' + (i % 4) + '.svg'),
      title,
      place,
      date,
      width,
      height: i < 6 ? 337 : 1148
    }))
  )
  const [selected, select] = React.useState(railOnly ? -1 : 0)
  const [compact, fold] = React.useState(false)
  const [remove, confirm] = React.useState(false)
  const [open, show] = React.useState(true)
  const [notice, say] = React.useState('')
  const dock = useDock()
  const chooser = React.useRef<HTMLInputElement>(null)
  const viewport = React.useRef<HTMLDivElement>(null)
  const urls = React.useRef(new Set<string>())
  React.useEffect(() => {
    const set = urls.current
    return () => {
      set.forEach((src) => URL.revokeObjectURL(src))
      set.clear()
    }
  }, [])
  const touch = React.useRef<{ x: number; y: number } | null>(null)
  const scrollTop = React.useRef(0)
  React.useEffect(() => {
    const el = viewport.current
    if (!el || !railOnly || !p.scrollDemo) return
    select(-1)
    el.scrollTo({
      top: el.scrollTop ? 0 : el.scrollHeight,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  }, [p.scrollDemo, railOnly])
  React.useLayoutEffect(() => {
    if (open && viewport.current) viewport.current.scrollTop = scrollTop.current
  }, [open])
  const photo = photos[selected]
  const add = async (files: File[]) => {
    const fresh: PrintData[] = []
    for (const file of files) {
      const img = new Image()
      const src = URL.createObjectURL(file)
      urls.current.add(src)
      img.src = src
      try {
        await img.decode()
      } catch {
        URL.revokeObjectURL(src)
        urls.current.delete(src)
        say(en ? 'Cannot read image' : '无法读取图片')
        continue
      }
      if (!urls.current.has(src)) return
      fresh.push({
        src,
        title: file.name,
        place: file.name,
        date: new Date(file.lastModified).toISOString().slice(0, 10),
        width: img.naturalWidth,
        height: img.naturalHeight
      })
    }
    if (fresh.length) {
      setPhotos((old) => [...fresh, ...old])
      select((previous) => (previous < 0 ? previous : previous + fresh.length))
      fold(false)
      viewport.current?.scrollTo(0, 0)
    }
  }
  const save = () => {
    if (p.flag) {
      say(en ? 'Could not save photo' : '保存照片失败')
      return
    }
    const link = document.createElement('a')
    link.href = photo.src
    link.download = photo.title
    link.click()
    say(en ? 'Photo saved' : '照片已保存')
  }
  const removeSelected = () => {
    if (urls.current.delete(photo.src)) URL.revokeObjectURL(photo.src)
    setPhotos(photos.filter((x) => x !== photo))
    select(Math.min(selected, photos.length - 2))
  }
  const icon = (name: string, alt: string) =>
    base ? <img src={base + 'album/' + name + '.svg'} alt="" draggable={false} /> : alt
  const lang = en ? 'en-US' : 'zh-CN'
  if (!open)
    return (
      <button
        className="review-reopen"
        onClick={() => {
          select(photos.length ? 0 : -1)
          fold(false)
          show(true)
        }}
      >
        {en ? 'Open album' : '打开相册'}
      </button>
    )
  return (
    <div className="album-review" data-left={dock.left} data-tone={theme}>
      {!railOnly && (
        <button
          className="review-close"
          aria-label={en ? 'Close album' : '关闭相册'}
          onClick={() => {
            scrollTop.current = p.id === 'album-add-scroll' ? (viewport.current?.scrollTop ?? 0) : 0
            show(false)
          }}
        >
          {a.close ? <img src={a.close} alt="" /> : '×'}
        </button>
      )}
      <div className="album-window" style={dock.style} data-material={p.glass ? 'liquid' : 'solid'}>
        {p.glass && <LiquidGlassPanel theme={theme} radius={28} />}
        <div className="review-grip" {...dock.handle}>
          {p.text}
        </div>
        <div
          className="review-scroller"
          ref={viewport}
          onWheel={(e) => {
            if (!e.ctrlKey && Math.abs(e.deltaY) > Math.abs(e.deltaX)) fold(true)
          }}
          onTouchStart={(e) => {
            const t = e.touches[0]
            touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
          }}
          onTouchMove={(e) => {
            const start = touch.current
            if (!start || e.touches.length !== 1) return
            const dy = Math.abs(e.touches[0].clientY - start.y)
            if (dy >= 12 && dy > Math.abs(e.touches[0].clientX - start.x)) {
              fold(true)
              touch.current = null
            }
          }}
          onTouchEnd={() => {
            touch.current = null
          }}
          onTouchCancel={() => {
            touch.current = null
          }}
        >
          <div className="album-grid">
            {!photos.length && <p role="status">{en ? 'No photos' : '暂无照片'}</p>}
            {photos.map(({ src }, i) => (
              <div key={src + '-' + i}>
                <PhotoThumbnail
                  theme={theme}
                  src={src}
                  selected={selected === i}
                  label={(en ? 'Photo ' : '照片 ') + (i + 1)}
                  onClick={() => select(i)}
                />
              </div>
            ))}
          </div>
        </div>
        <ScrollRail target={viewport} label={p.text} onSeek={() => fold(true)} />
        {!railOnly && (
          <div className="album-tool">
            <PlaygroundButton
              kind="album-add"
              theme={theme}
              language={lang}
              compact={compact}
              onExpand={() => fold(false)}
              onAdd={() => chooser.current?.click()}
              icon={a['album-add.svg'] ? <img src={a['album-add.svg']} alt="" /> : '＋'}
            />
            <input
              hidden
              ref={chooser}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => {
                void add(Array.from(e.target.files ?? []))
                e.target.value = ''
              }}
            />
          </div>
        )}
      </div>
      {photo && (
        <div
          className="album-view"
          style={
            {
              '--photo-width': Math.min(406, (244 * photo.width) / photo.height) + 'px'
            } as React.CSSProperties
          }
        >
          {railOnly && (
            <button
              className="review-close"
              aria-label={en ? 'Close photo' : '关闭照片'}
              onClick={() => select(-1)}
            >
              {a.close ? <img src={a.close} alt="" /> : '×'}
            </button>
          )}
          <PhotoPrint
            {...photo}
            date={new Date(photo.date + 'T12:00:00').toLocaleDateString(lang, {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
            theme={theme}
            language={lang}
            flipIcon={a['flip.svg']}
            animate
          />
          <button
            className="album-trash"
            aria-label={en ? 'Delete photo' : '删除照片'}
            onClick={() => confirm(true)}
          >
            {icon('delete-photo', '×')}
          </button>
          <button className="album-save" aria-label={en ? 'Save photo' : '保存照片'} onClick={save}>
            {icon('save-photo', '↓')}
          </button>
        </div>
      )}
      {remove && (
        <Dialog
          inline
          open
          language={lang}
          artwork={<img alt="" src={a['warning.png'] || p.art + 'notice.svg'} />}
          preset={{
            schemaVersion: '1.0.0',
            component: 'confirmation',
            theme,
            material: 'solid',
            title: en ? 'Delete this photo from the album?' : '从相册中删除这张照片？',
            initialFocus: 'cancel',
            actions: [
              { id: 'cancel', role: 'secondary', label: en ? 'Cancel' : '取消' },
              { id: 'delete', role: 'primary', label: en ? 'Delete' : '删除' }
            ]
          }}
          closeLabel={en ? 'Close' : '关闭'}
          onBackdrop={() => confirm(false)}
          onEvent={(e) => {
            if (e.type === 'action' && e.id === 'delete') removeSelected()
            if (e.type !== 'afterClose') confirm(false)
          }}
        />
      )}
      {notice && (
        <div className="toast-preview-slot">
          <Toast
            theme={theme}
            palette="component"
            notice={{ id: notice, text: notice }}
            onClose={() => say('')}
          />
        </div>
      )}
    </div>
  )
}
`,Pg=`.review-rail {
  position: absolute;
  top: 54px;
  left: calc(100% + 8px);
  height: 82px;
  width: 6px;
  border-radius: 5px;
  background: #0003;
  touch-action: none;
  cursor: grab;
}
[data-left='true'] .review-rail {
  left: -14px;
}
.review-rail:before {
  content: '';
  position: absolute;
  inset: -6px -7px;
}
.review-rail i {
  position: absolute;
  left: 0;
  width: 100%;
  border-radius: inherit;
  background: white;
}
.review-scroller {
  scrollbar-width: none;
  overscroll-behavior: contain;
  overflow: auto;
  mask-image: linear-gradient(
    #0000,
    black var(--start, 30px),
    black calc(100% - var(--end, 30px)),
    #0000
  );
}
.review-scroller[data-start='true'] {
  --start: 0px;
}
.review-scroller[data-end='true'] {
  --end: 0px;
}
.review-grip {
  touch-action: none;
  cursor: grab;
  user-select: none;
}
.review-grip:active {
  cursor: grabbing;
}
.review-close {
  position: absolute;
  left: 60px;
  top: 28px;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #ffffffcc;
  color: #1b1b20;
  font: 600 22px/1 system-ui;
  padding: 0;
  border: 0;
}
.review-close img {
  width: 20px;
  height: 20px;
}
[data-left='true'] .review-close {
  left: auto;
  right: 60px;
}
`,Ig=`import * as React from 'react'

// Keep both the floating controls and the scroll rail anchored to the same edge.
export function useDock() {
  const [left, setLeft] = React.useState(false)
  const [dx, move] = React.useState(0)
  const timer = React.useRef<number>(0)
  const down = React.useRef<{ x: number; scale: number; active: boolean } | undefined>(undefined)
  const clear = () => {
    window.clearTimeout(timer.current)
    down.current = undefined
    move(0)
  }
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const handle: React.HTMLAttributes<HTMLDivElement> = {
    onPointerDown: (e) => {
      if (!e.isPrimary || e.button !== 0 || (e.target as Element).closest('button')) return
      const element = e.currentTarget
      element.setPointerCapture(e.pointerId)
      down.current = {
        x: e.clientX,
        scale: element.getBoundingClientRect().width / element.offsetWidth,
        active: false
      }
      timer.current = window.setTimeout(() => {
        if (down.current) down.current.active = true
      }, 350)
    },
    onPointerMove: (e) => {
      const d = down.current
      if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return
      const distance = (e.clientX - d.x) / d.scale
      if (d.active) move(distance)
      else if (Math.abs(distance) > 8) clear()
    },
    onPointerUp: (e) => {
      if (down.current?.active && Math.abs(e.clientX - down.current.x) > 36 * down.current.scale)
        setLeft(e.clientX < down.current.x)
      clear()
    },
    onLostPointerCapture: clear,
    onPointerCancel: clear,
    onDoubleClick: (e) => {
      if (!(e.target as Element).closest('button')) setLeft(!left)
    }
  }
  return {
    left,
    handle,
    style: {
      transform: 'translateX(' + dx + 'px)',
      transition: dx ? 'none' : 'left .28s ease, transform .22s ease'
    }
  }
}

export function ScrollRail({
  target,
  label,
  onSeek
}: {
  onSeek?: () => void
  target: React.RefObject<HTMLDivElement | null>
  label: string
}) {
  const [state, set] = React.useState({ ratio: 1, progress: 0 })
  const grab = React.useRef(0)
  React.useLayoutEffect(() => {
    const el = target.current!
    const measure = () => {
      const max = el.scrollHeight - el.clientHeight
      const progress = max > 0 ? Math.max(0, Math.min(1, el.scrollTop / max)) : 0
      set({ ratio: el.clientHeight / Math.max(1, el.scrollHeight), progress })
      el.dataset.start = String(progress === 0)
      el.dataset.end = String(!max || progress === 1)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    observer.observe(el.firstElementChild!)
    el.addEventListener('scroll', measure)
    measure()
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', measure)
    }
  }, [target])
  if (state.ratio >= 1) return null
  const size = Math.max(0.18, state.ratio)
  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    onSeek?.()
    const b = e.currentTarget.getBoundingClientRect()
    const el = target.current!
    el.scrollTop =
      (((e.clientY - b.top) / b.height - grab.current) / (1 - size)) *
      (el.scrollHeight - el.clientHeight)
  }
  return (
    <div
      className="review-rail"
      role="scrollbar"
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(state.progress * 100)}
      tabIndex={0}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        const b = e.currentTarget.getBoundingClientRect()
        grab.current =
          e.target === e.currentTarget
            ? size / 2
            : (e.clientY - b.top) / b.height - state.progress * (1 - size)
        seek(e)
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) seek(e)
      }}
      onKeyDown={(e) => {
        const el = target.current!
        const pos: Record<string, number> = {
          Home: 0,
          End: el.scrollHeight,
          ArrowDown: el.scrollTop + 32,
          ArrowUp: el.scrollTop - 32,
          PageUp: el.scrollTop - el.clientHeight,
          PageDown: el.scrollTop + el.clientHeight
        }
        if (e.key in pos) {
          onSeek?.()
          e.preventDefault()
          el.scrollTop = pos[e.key]
        }
      }}
    >
      <i style={{ height: size * 100 + '%', top: state.progress * (1 - size) * 100 + '%' }} />
    </div>
  )
}
`,ey=`.party-review {
  position: absolute;
  inset: 0;
}
.party-window {
  position: absolute;
  left: 340px;
  top: 22px;
  width: 504px;
  height: 358px;
  border-radius: 26px;
  background: #fff;
  user-select: none;
}
.party-review[data-left='true'] .party-window {
  left: 30px;
}
.party-review .review-close {
  left: 56px;
}
.party-review[data-tone='dark'] .party-window {
  background: #202127;
}
.party-window .review-grip {
  position: absolute;
  inset: 0 0 auto;
  height: 54px;
  padding: 16px 20px 0;
}
.party-filters .zx-party-tabs {
  position: absolute;
  top: 16px;
  left: 20px;
  max-width: 356px;
}
.party-filters[data-history='true'] .zx-party-tabs {
  left: 76px;
  max-width: 410px;
}
.party-window > .zx-party-action {
  position: absolute;
}
.party-window > .zx-party-action[data-action='history'] {
  top: 16px;
  right: 20px;
}
.party-window > .zx-party-action[data-action='create'] {
  bottom: 20px;
  right: 24px;
}
.party-window .review-scroller {
  position: absolute;
  inset: 54px 0 0;
  touch-action: none;
  border-radius: 0 0 26px 26px;
}
.party-window .zx-party-room-card {
  touch-action: none;
}
.party-list {
  display: grid;
  grid-template-columns: repeat(2, 226px);
  gap: 8px;
  padding: 14px 20px 80px;
  position: relative;
}
[data-history='true'] .party-list {
  padding-bottom: 20px;
}
.party-feedback {
  grid-column: 1/-1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 42px;
  font:
    500 13px/1.35 Poppins,
    system-ui,
    sans-serif;
  color: #646970;
}
.party-review[data-tone='dark'] .party-feedback {
  color: #c3c8d0;
}
.party-feedback:is([data-state='success'], [data-state='ready']) {
  color: #00bf6f;
}
.party-feedback[data-state='failure']:before {
  content: '!';
  font: 600 10px/1 sans-serif;
  display: grid;
  place-items: center;
  width: 13px;
  height: 13px;
  border: 1px solid currentColor;
  border-radius: 50%;
  margin: 0 2px;
}
.party-feedback[data-state='failure'] {
  margin-bottom: 4px;
  border-radius: 13px;
  color: #ff355d;
  background: #ff355d14;
  padding: 3px 4px 3px 12px;
}
.retry-list {
  margin-left: auto;
  min-width: 62px;
  min-height: 36px;
  background: white;
  color: #0090ff;
  border: 1px solid currentColor;
  border-radius: 10px;
  font: inherit;
}
@media (prefers-reduced-motion: no-preference) {
  .party-feedback span {
    animation: party-refresh 0.7s linear infinite;
  }
  @keyframes party-refresh {
    to {
      transform: rotate(360deg);
    }
  }
  .party-list .zx-party-room-card {
    animation: party-open 145ms ease-out;
  }
}
@keyframes party-open {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
`,ty=`import * as React from 'react'
import {
  PartyTabs,
  PlaygroundButton,
  PartyBadge,
  PartyRoomCard,
  RoomCapacity,
  SignalStrength,
  Toast
} from '@zoooo/react'
import { useDock, ScrollRail } from './Dock'
import type { Config } from '../catalog'

export function Lobby(p: Config & { onClose?: () => void }) {
  const { id, en, theme, assets: a } = p
  const [history, showHistory] = React.useState(id.startsWith('party-history'))
  const [tab, choose] = React.useState(
    id === 'party-my-parties' || id === 'party-lobby-countdown' ? '1' : '0'
  )
  const [filter, select] = React.useState(
    id.endsWith('-created') ? '1' : id.endsWith('-invites') ? '2' : '0'
  )
  const [closed, close] = React.useState(false)
  const [notice, say] = React.useState('')
  const startTime = id === 'party-lobby-countdown' ? p.value : 300
  const [seconds, tick] = React.useState(startTime)
  const [pull, stretch] = React.useState(0)
  const [refreshState, refresh] = React.useState<
    'idle' | 'loading' | 'simulating' | 'failure' | 'success'
  >('idle')
  const busy = refreshState === 'loading' || refreshState === 'simulating'
  const attempted = React.useRef(p.refreshAttempt)
  const dock = useDock()
  const viewport = React.useRef<HTMLDivElement>(null)
  const scrolls = React.useRef<Record<string, number>>({})
  const key = history ? 'history' + filter : tab
  const drag = React.useRef<{
    x: number
    y: number
    top: number
    scale: number
    distance: number
  } | null>(null)
  const suppress = React.useRef(false)
  const mine = !history && tab === '1'
  const countdown = p.flag && (id === 'party-lobby-countdown' || id === 'party-my-parties')
  const threshold = 36
  React.useLayoutEffect(() => {
    const el = viewport.current
    if (!el) return
    el.scrollTop = scrolls.current[key] || 0
    refresh('idle')
    stretch(0)
  }, [key, closed])
  React.useEffect(() => {
    tick(startTime)
    if (!countdown || closed || !startTime) return
    const end = Date.now() + startTime * 1000
    const timer = setInterval(() => {
      const t = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      tick(t)
      if (!t) clearInterval(timer)
    }, 1000)
    return () => clearInterval(timer)
  }, [startTime, countdown, closed, p.restartTimer])
  React.useEffect(() => {
    if (!p.refreshAttempt || attempted.current === p.refreshAttempt) return
    attempted.current = p.refreshAttempt
    if (busy) return
    if (key !== '0' || closed || viewport.current?.scrollTop) {
      say(en ? 'Return to the top of the lobby first' : '请回到大厅顶部后再试')
      return
    }
    const { distance, fail } = p.refreshAttempt
    if (distance < threshold) {
      say(en ? distance + ' px · Not triggered' : distance + ' px · 未触发刷新')
      return
    }
    say('')
    refresh(fail ? 'simulating' : 'loading')
  }, [p.refreshAttempt, key, busy, closed, en])
  React.useEffect(() => {
    if (refreshState === 'idle' || refreshState === 'failure') return
    const timer = setTimeout(
      () =>
        refresh(
          refreshState === 'simulating' ? 'failure' : refreshState === 'loading' ? 'success' : 'idle'
        ),
      refreshState === 'success' ? 950 : 700
    )
    return () => clearTimeout(timer)
  }, [refreshState])
  const tabs = history
    ? en
      ? ['All', 'Created', 'Invites', 'Recent']
      : ['全部', '我创建的', '收到邀请', '最近加入']
    : en
      ? ['Lobby', 'My Parties']
      : ['大厅', '我的派对']
  const rooms = mine ? [0, 3] : !history ? [0, 1, 2, 3] : [[0, 1, 2, 3], [0, 1], [3], [2]][+filter]
  const startRefresh = () => {
    if (viewport.current) viewport.current.scrollTop = 0
    refresh('loading')
  }
  const stop = () => {
    drag.current = null
    if (!busy) stretch(0)
  }
  const action = (kind: 'back' | 'create' | 'history') => {
    const label =
      kind === 'back'
        ? en
          ? 'Back to party list'
          : '返回派对列表'
        : kind === 'history'
          ? en
            ? 'History'
            : '历史派对'
          : en
            ? 'Create'
            : '创建'
    const icon = kind === 'back' ? a.partyBack : a.partyHistory
    return (
      <PlaygroundButton
        kind="party"
        action={kind}
        theme={theme}
        label={label}
        icon={icon ? <img alt="" src={icon} /> : kind === 'back' ? '‹' : '›'}
        onClick={() => {
          if (kind === 'create') say(en ? 'Create a party' : '已点选「创建」。')
          else {
            showHistory(kind === 'history')
          }
        }}
      />
    )
  }
  if (closed)
    return (
      <button className="review-reopen" onClick={() => close(false)}>
        {en ? 'Reopen' : '重新打开'}
      </button>
    )
  return (
    <div className="party-review" data-tone={theme} data-left={dock.left}>
      <button
        aria-label={en ? 'Close' : '关闭'}
        className="review-close"
        onClick={() => (p.onClose ? p.onClose() : close(true))}
      >
        {a.close ? <img alt="" src={a.close} /> : '×'}
      </button>
      <div className="party-window" style={dock.style}>
        <div className="review-grip" {...dock.handle}>
          {history && action('back')}
        </div>
        <div className="party-filters" data-history={history}>
          <PartyTabs
            items={tabs.map((label, i) => ({ id: String(i), label }))}
            value={history ? filter : tab}
            label={history ? (en ? 'History' : '历史派对') : en ? 'Party Lobby' : '派对大厅'}
            theme={theme}
            onChange={(value) => {
              ;(history ? select : choose)(value)
            }}
          >
            <div
              className="review-scroller"
              ref={viewport}
              onScroll={(e) => {
                scrolls.current[key] = e.currentTarget.scrollTop
              }}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0) return
                suppress.current = false
                const el = e.currentTarget
                drag.current = {
                  x: e.clientX,
                  y: e.clientY,
                  top: el.scrollTop,
                  scale: el.getBoundingClientRect().width / el.offsetWidth,
                  distance: 0
                }
              }}
              onPointerMove={(e) => {
                const d = drag.current
                if (!d || !e.isPrimary) return
                const dy = (e.clientY - d.y) / d.scale
                if (
                  !suppress.current &&
                  (Math.abs(dy) < 5 || Math.abs(e.clientY - d.y) < Math.abs(e.clientX - d.x))
                )
                  return
                e.currentTarget.setPointerCapture(e.pointerId)
                suppress.current = true
                e.currentTarget.scrollTop = d.top - dy
                d.distance = !history && !mine && d.top === 0 ? Math.max(0, dy) : 0
                if (!busy) stretch(d.distance)
              }}
              onClickCapture={(e) => {
                if (suppress.current && e.detail) {
                  e.stopPropagation()
                  suppress.current = false
                }
              }}
              onPointerUp={() => {
                const d = drag.current
                stop()
                if (d && d.distance >= threshold && !busy) startRefresh()
              }}
              onPointerCancel={stop}
              onLostPointerCapture={stop}
              onPointerLeave={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) stop()
              }}
            >
              <div className="party-list">
                {(pull > 0 || refreshState !== 'idle') && (
                  <div
                    className="party-feedback"
                    role="status"
                    style={pull ? { minHeight: Math.min(54, 24 + pull * 0.5) } : undefined}
                    data-state={pull ? (pull >= threshold ? 'ready' : 'pull') : refreshState}
                  >
                    {pull ? (
                      pull >= threshold ? (
                        en ? (
                          '↑ Release to refresh'
                        ) : (
                          '↑ 松开刷新'
                        )
                      ) : en ? (
                        '↓ Pull to refresh'
                      ) : (
                        '↓ 下拉刷新'
                      )
                    ) : busy ? (
                      <>
                        <span aria-hidden="true">↻</span>
                        {en ? 'Refreshing…' : '正在刷新…'}
                      </>
                    ) : refreshState === 'failure' ? (
                      <>
                        {en ? 'Refresh failed. List unchanged.' : '刷新失败，已保留原列表'}
                        <button className="retry-list" onClick={startRefresh}>
                          {en ? 'Retry' : '重试'}
                        </button>
                      </>
                    ) : en ? (
                      '✓ Up to date'
                    ) : (
                      '✓ 已更新'
                    )}
                  </div>
                )}
                {rooms.map((i) => {
                  const status = history
                    ? filter === '3'
                      ? 'recent'
                      : i < 2
                        ? 'created'
                        : 'invites'
                    : i
                      ? 'playing'
                      : 'waiting'
                  const badge = en
                    ? {
                        waiting: 'Waiting',
                        playing: 'Playing',
                        created: 'Created',
                        invites: 'Invites',
                        recent: 'Recent'
                      }
                    : {
                        waiting: '等待中',
                        playing: '进行中',
                        created: '我创建的',
                        invites: '收到邀请',
                        recent: '最近加入'
                      }
                  const title = (
                    en
                      ? ['Lawn Party', 'Picnic!', 'Beach Bonfire', 'Game Night']
                      : ['草坪派对', '一起野餐！', '海滩篝火', '游戏之夜']
                  )[i]
                  const count = mine ? (i ? '10/10' : '3/10') : [3, 28, 26, 28][i] + '/30'
                  const ge = 'Gegugugugugugugu'
                  const special = (mine && i === 3) || (history && i === 0) || i === 1
                  const host = special ? (mine ? ge : 'Gegugu') : i === 3 ? 'Leona' : 'Toast'
                  const avatar = special ? 'gegugu.jpg' : 'host.png'
                  return (
                    <PartyRoomCard
                      key={i}
                      theme={theme}
                      title={title}
                      room={
                        (special ? ge : ['Toast', ge, 'Chick Rick', 'Leona'][i]) +
                        (en ? '’s room' : '的房间')
                      }
                      badge={<PartyBadge status={status}>{badge[status]}</PartyBadge>}
                      cover={
                        a[
                          mine && i === 3
                            ? 'private-room.png'
                            : ['lawn', 'picnic', 'beach', 'game'][i] + '.png'
                        ] || p.art + 'bay' + i + '.svg'
                      }
                      capacity={
                        !history && (
                          <RoomCapacity
                            count={count}
                            label={(en ? 'Participants ' : '人数 ') + count}
                            icon={a.participants && <img src={a.participants} alt="" />}
                          />
                        )
                      }
                      signal={
                        !history && (
                          <SignalStrength
                            weaker={i === 2}
                            label={
                              i === 2
                                ? en
                                  ? 'Weak signal'
                                  : '信号一般'
                                : en
                                  ? 'Good signal'
                                  : '信号良好'
                            }
                          />
                        )
                      }
                      privacy={
                        mine &&
                        i === 3 && <PartyBadge status="private">{en ? 'Private' : '私密'}</PartyBadge>
                      }
                      countdown={
                        countdown && mine && i === 3
                          ? {
                              time:
                                Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0'),
                              caption: en ? 'Empty room · Closing in' : '房间无人 · 距关闭'
                            }
                          : undefined
                      }
                      host={{
                        name: host,
                        avatar: a[avatar] || p.art + 'pal' + i + '.svg',
                        portraitCrop: avatar === 'host.png' && !!a[avatar]
                      }}
                      onClick={() =>
                        say(
                          en
                            ? 'Selected ' + title
                            : '已点选「' +
                                (special ? ge : ['Toast', ge, 'Chick Rick', 'Leona'][i]) +
                                '的房间」。'
                        )
                      }
                    />
                  )
                })}
              </div>
            </div>
          </PartyTabs>
        </div>
        <ScrollRail target={viewport} label={en ? 'Parties' : '派对列表'} />
        {!history && (
          <>
            {action('history')}
            {action('create')}
          </>
        )}
      </div>
      {notice && (
        <div className="toast-preview-slot">
          <Toast
            theme={theme}
            palette="component"
            notice={{ id: notice, text: notice }}
            onClose={() => say('')}
          />
        </div>
      )}
    </div>
  )
}
`,ny=`.home-review,
.home-review .home-scene-host,
.room-loading,
.room-alt {
  position: absolute;
  inset: 0;
}
.home-review,
.room-loading,
.room-alt {
  display: grid;
  place-items: center;
  font:
    500 14px/1.4 Poppins,
    system-ui,
    sans-serif;
}
.home-review .home-scene-host {
  z-index: 0;
  isolation: isolate;
  container-type: inline-size;
}
.home-review .room-poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  user-select: none;
}
.home-review .home-scene-host canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}
.room-loading {
  pointer-events: none;
}
.room-loading img {
  width: 136px;
}
.room-alt {
  background-size: cover;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
}
.room-alt button,
.review-reopen {
  color: #1b1b20;
  background: white;
  border: 0;
  padding: 11px 20px;
  border-radius: 24px;
}
.home-shortcuts,
.home-utilities,
.home-main,
.feature-grid {
  position: relative;
  display: flex;
  align-items: center;
}
.home-review :is(.home-shortcuts, .home-utilities, .home-main, .feature-grid, .review-grip) button,
.nearby-review button {
  cursor: pointer;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
}
.home-review :is(.home-shortcuts, .home-utilities, .home-main, .feature-grid) button:active,
.nearby-review button:active {
  scale: 0.95;
}
.home-review :is(.home-shortcuts, .home-main, .home-utilities) img {
  width: 24px;
  height: 24px;
  filter: brightness(0) opacity(0.86);
}
.home-review:is([data-room='true'], [data-tone='dark'])
  :is(.home-shortcuts, .home-main, .home-utilities)
  img {
  filter: brightness(0) invert(1);
  opacity: 0.8;
}
.home-review:is([data-room='true'], [data-tone='dark']) {
  color: #fff;
}
.home-review[data-feature='false'] .home-shortcuts img {
  width: 32px;
  height: 32px;
}
.home-review .home-utilities button:last-child img {
  width: 20px;
  height: 20px;
}
.home-review .home-main img {
  width: 28px;
  height: 28px;
}
.home-review .home-shortcuts button {
  width: 44px;
  height: 44px;
}
.home-review .home-shortcuts button[aria-expanded='true'] {
  background: #0002;
  border-radius: 50%;
}
.home-review .home-utilities {
  gap: 18px;
}
.home-review .home-utilities button {
  width: 24px;
  height: 24px;
}
.home-review .home-main {
  gap: 8px;
}
.home-review .home-main button,
.nearby-review button {
  position: relative;
  width: 54px;
  height: 44px;
  gap: 4px;
  border-radius: 30px;
  font:
    600 16px/1.2 Poppins,
    system-ui,
    sans-serif;
}
.home-review .home-main button:before,
.nearby-review button:before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(150deg, #fff8, transparent 38% 62%, #fff8);
  mask:
    linear-gradient(white, white) content-box,
    linear-gradient(white, white);
  mask-composite: exclude;
  pointer-events: none;
}
.home-review .home-main button + button {
  min-width: 101px;
  width: auto;
  padding: 0 16px;
}
.home-review[data-full='true']
  :is(.home-shortcuts, .home-utilities, .home-main, .home-profile, .home-phone) {
  position: absolute;
}
.home-review[data-full='true'] .home-shortcuts {
  right: 54px;
  top: 14px;
}
.home-profile {
  left: 60px;
  top: 20px;
}
.home-phone {
  right: 60px;
  bottom: 20px;
}
.home-review[data-full='true'] .home-main {
  left: 60px;
  bottom: 32px;
}
.home-review[data-full='true'] .home-utilities {
  left: 241px;
  bottom: 42px;
}
.feature-box,
.feature-grid.single {
  background: #191c27d1;
  backdrop-filter: blur(40px);
  color: #ffffffce;
  border-radius: 28px;
}
.feature-box {
  position: absolute;
  top: 20px;
  left: 558px;
  width: 256px;
  height: 362px;
  padding: 12px;
  overflow: auto;
  scrollbar-width: none;
  box-shadow: inset 0 0 0 1px #ffffff3d;
}
.home-review[data-left='true'] .feature-box {
  left: 60px;
}
.feature-box .review-grip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
  color: white;
}
.home-review .feature-box .review-grip button {
  border-radius: 50%;
  width: 28px;
  height: 28px;
  background: #ffffff1f;
  font-size: 20px;
}
.feature-box h4 {
  margin: 12px 0 0;
  font-size: 12px;
  line-height: 18px;
  opacity: 0.6;
}
.feature-grid {
  flex-wrap: wrap;
  min-height: 69px;
}
.feature-box .feature-grid {
  padding-block: 8px;
}
.feature-box section:last-child {
  min-height: 183px;
}
.home-review[data-feature='true'] .home-shortcuts button {
  touch-action: none;
}
.home-review[data-feature='true'] .home-shortcuts button[aria-pressed='false'] {
  opacity: 0.57;
}
.home-review[data-feature='true'][data-tone='light'] .home-shortcuts img {
  filter: brightness(0.18);
}
.home-review .feature-ghost {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  pointer-events: none;
  transform: translate(-50%, -50%);
  filter: drop-shadow(0 2px 5px #0004);
}
.feature-ghost img {
  width: 44px;
  height: 44px;
}
.home-review .feature-scrim {
  position: absolute;
  inset: 0;
}
.home-review .feature-box [data-target='true'],
.home-review .home-shortcuts button[data-target='true'] {
  background: #ffffff52;
  border-radius: 14px;
}
.home-review .home-shortcuts button[data-drag='true'] {
  opacity: 0.4;
}
.feature-grid.single {
  border-radius: 16px;
}
.home-review .feature-grid button {
  border-radius: 16px;
  flex-direction: column;
  gap: 0;
  font:
    600 10px/1.3 Poppins,
    system-ui,
    sans-serif;
  width: 58px;
  height: 69px;
  touch-action: none;
  user-select: none;
}
.home-review .feature-grid button[data-target='true'],
.home-review .feature-grid button[aria-pressed='true'] {
  background: #ffffff36;
  color: white;
}
.home-review .feature-grid button[data-drag='true'] {
  opacity: 0.45;
  scale: 1.1;
}
.feature-grid img {
  width: 28px;
  height: 28px;
  margin-block: 7px;
  opacity: 0.96;
  filter: brightness(0) invert(1);
}
.feature-grid img[src*='legacy-feature'] {
  width: 42px;
  height: 42px;
  margin-block: 0;
}
.feature-grid.single button {
  width: 59px;
}
.feature-grid button span {
  max-width: 54px;
}
.feature-grid button[aria-pressed='true'] img {
  opacity: 1;
}

.home-review output {
  font-weight: 400;
  position: absolute;
  left: 16px;
  bottom: 12px;
  font-size: 12px;
  pointer-events: none;
}
.home-review[data-full='true'] output:not(:empty) {
  left: 50%;
  transform: translateX(-50%);
  background: #1b1b20bd;
  color: white;
  padding: 6px 14px;
  border-radius: 20px;
}
.nearby-review {
  background: linear-gradient(#393939, #606060);
  color: #fff;
}
.nearby-review > div {
  position: absolute;
  right: 217px;
  bottom: 32px;
  display: grid;
  gap: 8px;
}
.nearby-review button {
  width: 156px;
  height: 32px;
  padding: 0 12px;
  justify-content: flex-start;
  font-size: 12px;
  background: linear-gradient(160deg, #fff0, #fff1);
}
.nearby-review button img {
  width: 20px;
  height: 20px;
  filter: brightness(0) invert(1);
}
@media (prefers-reduced-motion: no-preference) {
  .nearby-review button,
  .feature-box,
  .home-review[data-full='true']
    :is(.home-shortcuts, .home-main, .home-utilities, .home-profile, .home-phone) {
    animation: home-reveal 0.32s cubic-bezier(0.22, 1.4, 0.36, 1) backwards;
  }
  @keyframes home-reveal {
    from {
      opacity: 0;
      translate: 0 12px;
      scale: 0.94;
    }
    to {
      opacity: 1;
      translate: none;
      scale: 1;
    }
  }
}
.home-review .primary-art {
  position: relative;
  display: block;
  width: 28px;
  height: 28px;
  pointer-events: none;
}
.home-review .home-main .primary-art img {
  position: absolute;
  max-width: none;
}
.home-review .primary-art.apartment img {
  left: -20px;
  top: -18px;
  width: 71px;
  height: 70px;
}
.home-review .primary-art.party img {
  left: -19px;
  top: -19px;
  width: 67px;
  height: 71px;
}
.home-review .shortcut-dots {
  display: grid;
  grid-template-columns: 6px 6px;
  gap: 4px;
  color: #606060;
}
.home-review .shortcut-dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.home-review:is([data-room='true'], [data-tone='dark']) .shortcut-dots {
  color: #fffb;
}
.home-review:is([data-room='true'], [data-tone='dark'])
  :is(.home-shortcuts, .home-main, .home-utilities)
  img {
  filter: none;
  opacity: 1;
}
.home-review .party-review {
  z-index: 4;
  background: linear-gradient(#cecece, #f6f7f8);
  color: #1b1b20;
}
`,ay=`import * as React from 'react'
import { PhoneEntry, ProfileAvatar, ProfileCard } from '@zoooo/react'
import { Lobby } from './Lobby'
import type { Config } from '../catalog'
import { useDock } from './Dock'

type RoomControls = {
  dispose: () => void
  setControlsVisible: (visible: boolean) => void
  setLocale: (locale: string) => void
  setTeddyAction: (action: string | null) => void
}
function LivingRoom({
  p,
  say,
  editing
}: {
  p: Config
  say: (v: string) => void
  editing: (value: boolean) => void
}) {
  const host = React.useRef<HTMLDivElement>(null)
  const instance = React.useRef<RoomControls | null>(null)
  const settings = React.useRef(p)
  settings.current = p
  const [failed, fail] = React.useState(false)
  const [ready, loaded] = React.useState(false)
  const [picker, open] = React.useState(false)
  const [mood, select] = React.useState(2)
  const assets = p.assets.sceneBase && p.assets.sceneBase + 'assets/'
  const poster = p.assets.roomPoster
  const moods = p.en
    ? ['Slacking off', 'Deadline', 'Music', 'Sleepy']
    : ['偷偷摸鱼', '赶DDL', '自带BGM', '困到掉线']
  React.useEffect(() => {
    if (!assets) return
    let active = true
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = assets + (poster ? 'room-status.css' : 'home-scene-n6Cbli1i.css')
    document.head.append(link)
    const load = async () => {
      const entry = poster ? 'room-status.js' : 'home-scene-4qX-NS8s.js'
      const module = await import(/* @vite-ignore */ assets + entry)
      if (!active) return
      const room: RoomControls = module.mountHomeScene(host.current!, {
        poster,
        onState: (state: { error?: string; ready?: boolean }) => {
          if (active) {
            if (state.error) fail(true)
            if (state.ready) loaded(true)
          }
        },
        onEditing: (value: boolean) => {
          if (active) editing(value)
        },
        onNotice: (message: string) => {
          if (active) say(message)
        }
      })
      instance.current = room
      room.setLocale(settings.current.en ? 'en' : 'zh')
      room.setControlsVisible(!settings.current.flag)
      room.setTeddyAction('自带BGM')
    }
    load().catch(() => {
      if (active) fail(true)
    })
    return () => {
      active = false
      instance.current?.dispose()
      instance.current = null
      link.remove()
    }
  }, [assets, poster])
  React.useEffect(() => {
    instance.current?.setLocale(p.en ? 'en' : 'zh')
    instance.current?.setControlsVisible(!p.flag)
  }, [p.en, p.flag])

  return (
    <>
      <div className="home-scene-host" ref={host} />
      {poster && !ready && <img className="room-poster" src={poster} alt="" draggable={false} />}
      {!poster && assets && !ready && !failed && (
        <div className="room-loading">
          <img src={p.assets['truck.png']} alt={p.en ? 'Loading room' : '正在加载客厅'} />
        </div>
      )}
      {!poster && (!assets || failed) && (
        <div className="room-alt" style={{ backgroundImage: 'url(' + p.art + 'bay3.svg)' }}>
          {!p.flag && (
            <>
              <button aria-expanded={picker} onClick={() => open(!picker)}>
                Teddy · {moods[mood]}
              </button>
              {picker && (
                <div>
                  {moods.map((label, i) => (
                    <button
                      key={label}
                      onPointerDown={() => say(label)}
                      onClick={() => {
                        select(i)
                        open(false)
                        say(label)
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
          {failed && <small>{p.en ? '3D unavailable' : '三维场景不可用，当前显示简化预览'}</small>}
        </div>
      )}
    </>
  )
}

export function Menu(p: Config) {
  const { id, en, assets: a } = p
  const room = id === 'home-layout' || id === 'status-picker-motion'
  const board = room && p.pick === 0
  const menu = id === 'feature-menu'
  const trigger = id === 'feature-menu-trigger'
  const atom = id === 'feature-shortcut-tile'
  const [expanded, expand] = React.useState(false)
  const [party, showParty] = React.useState(false)
  const [playerName, rename] = React.useState('Robert.')
  const [profile, showProfile] = React.useState(false)
  const [editing, edit] = React.useState(false)
  const [notice, say] = React.useState('')
  const [chosen, choose] = React.useState('')
  const [groups, arrange] = React.useState([
    ['wardrobe', 'music', 'album', 'settings'],
    ['journal', 'items']
  ])
  const [dragging, lift] = React.useState('')
  const [target, aim] = React.useState('')
  const dock = useDock()
  const host = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef(0)
  const dragged = React.useRef(false)
  const labels: Record<string, string> = en
    ? {
        wardrobe: 'Wardrobe',
        music: 'Music',
        album: 'Album',
        settings: 'Settings',
        more: 'More',
        journal: 'Journal',
        items: 'Items',
        status: 'Change status',
        camera: 'Camera',
        members: 'Manage members',
        party: 'Party',
        apartment: 'Apartment'
      }
    : {
        wardrobe: '衣橱',
        music: '音乐',
        album: '相册',
        settings: '设置',
        more: '更多功能',
        journal: '日志',
        items: '物品',
        status: '修改动作状态',
        camera: '拍照',
        members: '管理首页成员',
        party: '派对',
        apartment: '公寓'
      }
  const url: Record<string, string> = {
    wardrobe: a.shortcutsWardrobe,
    music: a.shortcutsSound,
    album: a.shortcutsAlbum,
    settings: a.shortcutsSettings,
    more: a.shortcutsMore,
    apartment: a.homeApartment,
    party: a.homeParty,
    camera: a.homeCamera,
    members: a.homeMember,
    status: a.homeMember
  }
  const glyph: Record<string, string> = {
    wardrobe: '♧',
    music: '♫',
    album: '▧',
    settings: '⚙',
    more: '⠿',
    journal: '☷',
    items: '◈',
    status: '☺',
    camera: '◉',
    members: '☺',
    party: '✦',
    apartment: '⌂'
  }
  const icon = (name: string) => {
    if (name === 'more')
      return (
        <span aria-hidden="true" className="shortcut-dots">
          <i />
          <i />
          <i />
          <i />
        </span>
      )
    if ((name === 'apartment' || name === 'party') && url[name])
      return (
        <span aria-hidden="true" className={'primary-art ' + name}>
          <img src={url[name]} alt="" draggable={false} />
        </span>
      )
    const legacy =
      ['journal', 'items'].includes(name) || ((expanded || atom) && ['music', 'settings'].includes(name))
    const src =
      a.sceneBase &&
      (menu || atom || room) &&
      ['journal', 'items', 'wardrobe', 'music', 'settings', 'album', 'status'].includes(name)
        ? a.sceneBase +
          'assets/' +
          (legacy ? 'legacy-feature/' : 'home-sofa/hud/') +
          (name === 'status' ? 'members' : name) +
          '.svg'
        : url[name]
    return src ? <img src={src} alt="" draggable={false} /> : glyph[name]
  }
  // Only shortcuts move. The status command always stays in the system section.
  const gesture = React.useRef<{ x: number; y: number; slop: number; id: number; held: boolean } | null>(
    null
  )
  const ghost = React.useRef<HTMLSpanElement>(null)
  const stop = () => {
    window.clearTimeout(timer.current)
    gesture.current = null
    lift('')
    aim('')
  }
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  React.useEffect(() => {
    if (!notice) return
    const timeout = setTimeout(() => say(''), 2100)
    return () => clearTimeout(timeout)
  }, [notice])
  React.useEffect(() => {
    if (!menu) return
    const handle = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (gesture.current) {
          dragged.current = true
          stop()
        } else expand(false)
      }
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [menu])
  const activate = (key: string) => {
    if (key === 'party') {
      showParty(true)
      return
    }
    if (key === 'more' && (trigger || menu)) {
      expand(!expanded)
      return
    }
    if (menu) expand(false)
    if (key === 'music') choose(chosen === key ? '' : key)
    say((en ? 'Triggered ' : '已触发') + '「' + labels[key] + '」')
  }
  function moveItem(name: string, group: number, before?: string, after = false) {
    if (name === before) return
    arrange((current) => {
      const next = current.map((list) => list.filter((x) => x !== name))
      const at = before ? next[group].indexOf(before) : -1
      next[group].splice(at < 0 ? next[group].length : at + Number(after), 0, name)
      return next
    })
    requestAnimationFrame(() =>
      host.current
        ?.querySelector<HTMLButtonElement>(
          expanded ? '[data-item="' + name + '"]' : '.home-shortcuts [aria-expanded]'
        )
        ?.focus({ preventScroll: true })
    )
  }
  const featureEvents = (name: string, group: number): React.ButtonHTMLAttributes<HTMLButtonElement> => {
    const toolbar = group === -1
    const locate = (x: number, y: number) => {
      const root = host.current!
      const el = document.elementFromPoint(x, y)
      if (!root.contains(el)) return null
      const target = el?.closest<HTMLElement>('[data-item],[data-list]')
      if (toolbar) return target?.dataset.item === 'more' ? { group: 1, id: 'more' } : null
      const section = target?.closest<HTMLElement>('[data-list]')
      if (!section)
        return !el?.closest('.feature-box') && group === 1 ? { group: 0, id: 'pinned' } : null
      const index = section.dataset.list === 'pinned' ? 0 : 1
      if (index !== group) return { group: index, id: section.dataset.list }
      const before = target?.dataset.item
      if (!target || !before || before === name) return null
      const box = target.getBoundingClientRect()
      return { group: index, id: before, before, after: x > box.left + box.width / 2 }
    }
    const position = (x: number, y: number) => {
      const root = host.current!,
        b = root.getBoundingClientRect()
      if (ghost.current)
        ghost.current.style.translate =
          ((x - b.x) * root.offsetWidth) / b.width +
          'px ' +
          ((y - b.y) * root.offsetHeight) / b.height +
          'px'
      aim(locate(x, y)?.id || '')
    }
    return {
      'aria-keyshortcuts': 'Shift+Enter Shift+Space',
      onKeyDown(e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.shiftKey) {
          e.preventDefault()
          if (!e.repeat) moveItem(name, group === 1 ? 0 : 1)
        }
      },
      onPointerDown(e) {
        if (e.button !== 0 || !e.isPrimary || gesture.current) return
        dragged.current = false
        const el = e.currentTarget
        const press = {
          x: e.clientX,
          y: e.clientY,
          id: e.pointerId,
          slop: (8 * el.getBoundingClientRect().width) / el.offsetWidth,
          held: false
        }
        gesture.current = press
        el.setPointerCapture(e.pointerId)
        timer.current = window.setTimeout(() => {
          press.held = true
          dragged.current = true
          lift(name)
          position(press.x, press.y)
        }, 350)
      },
      onPointerMove(e) {
        const d = gesture.current
        if (!d || d.id !== e.pointerId) return
        if (d.held) position(e.clientX, e.clientY)
        else if (Math.hypot(d.x - e.clientX, d.y - e.clientY) > d.slop) {
          dragged.current = true
          stop()
        }
      },
      onPointerUp(e) {
        if (gesture.current?.held) {
          const drop = locate(e.clientX, e.clientY)
          if (drop) moveItem(name, drop.group, drop.before, drop.after)
        }
        stop()
      },
      onPointerCancel: stop,
      onLostPointerCapture: stop,
      onContextMenu: (e) => e.preventDefault(),
      onClick(e) {
        if (!dragged.current || !e.detail) activate(name)
        dragged.current = false
      }
    }
  }
  const feature = (name: string, group: number) => (
    <button
      key={name}
      data-item={name === 'status' ? undefined : name}
      aria-label={labels[name]}
      aria-pressed={name === 'music' ? chosen === name : undefined}
      data-drag={dragging === name}
      data-target={target === name}
      onClick={() => activate(name)}
      {...(menu && name !== 'status' ? featureEvents(name, group) : {})}
    >
      {icon(name)}
      <span>{labels[name]}</span>
    </button>
  )
  const action = (name: string) => (
    <button
      key={name}
      aria-label={labels[name]}
      onClick={() => activate(name)}
      aria-expanded={name === 'more' ? expanded : undefined}
      data-item={menu ? name : undefined}
      aria-pressed={menu && name === 'music' ? chosen === name : undefined}
      data-drag={dragging === name}
      data-target={target === name}
      {...(menu && name !== 'more' ? featureEvents(name, -1) : {})}
    >
      {icon(name)}
      {name === 'party' && (p.id === 'status-picker-motion' ? labels.party : p.text)}
    </button>
  )
  React.useEffect(() => {
    if (!party) return
    const back = (e: KeyboardEvent) => {
      if (e.key === 'Escape') showParty(false)
    }
    window.addEventListener('keydown', back)
    return () => window.removeEventListener('keydown', back)
  }, [party])
  const hidden = p.flag || editing || party
  const feedback = (
    <output role="status">
      {trigger
        ? expanded
          ? en
            ? 'Menu expanded'
            : '菜单已展开'
          : en
            ? 'Menu collapsed'
            : '菜单已收起'
        : notice}
    </output>
  )
  if (id === 'nearby-interactions') {
    const items = en
      ? ['View', 'Sit', 'Enter', 'Fireworks', 'Snack', 'Lie down']
      : ['查看', '坐下', '进入', '放烟花', '吃零食', '躺下']
    return (
      <div className="home-review nearby-review">
        <div>
          {!p.flag &&
            (p.pick ? [p.pick - 1] : [0, 1, 2, 3, 4]).map((i) => (
              <button
                key={i}
                style={{ animationDelay: i * 24 + 'ms' }}
                onClick={() => say((en ? 'Triggered ' : '已触发') + '「' + items[i] + '」')}
              >
                {a['nearby' + i] && <img src={a['nearby' + i]} alt="" draggable={false} />}
                {items[i]}
              </button>
            ))}
        </div>
        {feedback}
      </div>
    )
  }
  return (
    <div
      ref={host}
      className="home-review"
      data-full={room || menu}
      data-room={board}
      data-feature={id.startsWith('feature-')}
      data-tone={p.theme}
      data-left={dock.left}
    >
      {board && <LivingRoom p={p} say={say} editing={edit} />}
      {atom && <div className="feature-grid single">{feature('music', 0)}</div>}
      {trigger && <div className="home-shortcuts">{action('more')}</div>}
      {!hidden && (
        <>
          {room && (
            <div className="home-profile">
              <ProfileAvatar
                theme={p.theme}
                src={a['avatar.png'] || p.art + 'pal0.svg'}
                label={en ? 'Profile' : '查看资料'}
                onClick={() => showProfile(true)}
              />
            </div>
          )}
          {(room || menu || id.endsWith('shortcuts')) && !expanded && (
            <div className="home-shortcuts">{[...groups[0], 'more'].map(action)}</div>
          )}
          {(room || id.endsWith('primary')) && (
            <div className="home-main">
              {action('apartment')}
              {action('party')}
            </div>
          )}
          {(room || id.endsWith('utilities')) && (
            <div className="home-utilities">
              {action('camera')}
              {action('members')}
            </div>
          )}
          {room && (
            <div className="home-phone">
              <PhoneEntry
                label={en ? 'Phone' : '手机'}
                theme={p.theme}
                art={
                  a.phoneFrame
                    ? {
                        frame: a.phoneFrame,
                        edge: a.phoneEdge,
                        screen: a.phoneScreen,
                        mask: a.phoneMask,
                        clock: a['clock.png'],
                        wallpaper: a['wallpaper.png']
                      }
                    : undefined
                }
                onClick={() => say(en ? 'Phone' : '手机')}
              />
            </div>
          )}
          {expanded && !trigger && (
            <>
              <div className="feature-scrim" aria-hidden="true" onClick={() => expand(false)} />
              <aside
                role="dialog"
                aria-modal="true"
                aria-label={en ? 'Feature menu' : '功能菜单'}
                className="feature-box"
                style={dock.style}
                onKeyDown={(e) => {
                  if (e.key !== 'Tab') return
                  const buttons = e.currentTarget.querySelectorAll('button')
                  const first = buttons[0],
                    last = buttons[buttons.length - 1]
                  if (e.target === (e.shiftKey ? first : last)) {
                    e.preventDefault()
                    const next = e.shiftKey ? last : first
                    next.focus()
                  }
                }}
              >
                <div className="review-grip" {...dock.handle}>
                  {en ? 'Feature menu' : '功能菜单'}
                  <button autoFocus aria-label={en ? 'Close' : '关闭'} onClick={() => expand(false)}>
                    ×
                  </button>
                </div>
                {groups.map((items, i) => (
                  <section
                    key={i}
                    data-target={target === (i ? 'system' : 'pinned')}
                    data-list={i ? 'system' : 'pinned'}
                  >
                    <h4>{(en ? ['Pinned', 'System menu'] : ['已置顶', '系统菜单'])[i]}</h4>
                    <div className="feature-grid">
                      {items.map((x) => feature(x, i))}
                      {i === 1 && feature('status', i)}
                    </div>
                  </section>
                ))}
              </aside>
            </>
          )}
          {menu && (
            <span className="feature-ghost" ref={ghost} aria-hidden="true">
              {dragging && icon(dragging)}
            </span>
          )}
        </>
      )}
      {party && <Lobby {...p} flag={false} id="party-lobby" onClose={() => showParty(false)} />}
      {profile && (
        <ProfileCard
          theme={p.theme}
          name={playerName}
          userId="6EEKBNNJW4"
          language={en ? 'en-US' : 'zh-CN'}
          portrait={a['portrait.png'] || p.art + 'pal0.svg'}
          art={
            a['card.svg']
              ? {
                  card: a['card.svg'],
                  stickers: a['stickers.png'],
                  copy: a['copy.svg'],
                  edit: a['edit.svg'],
                  barcode: a['barcode.svg'],
                  camera: a['camera.svg'],
                  loading: a['loading.svg']
                }
              : undefined
          }
          onSave={rename}
          onDismiss={() => showProfile(false)}
          onAvatar={() => say(en ? 'Create avatar' : '制作形象')}
          onCopy={(key) => void navigator.clipboard?.writeText(key).catch(() => say(key))}
        />
      )}
      {feedback}
    </div>
  )
}
`,ly=`.pass-review {
  display: grid;
  position: absolute;
  inset: 0;
}
.pass-review[data-piece] .zx-profile-layer {
  background: transparent;
  pointer-events: none;
  animation: none;
}
.pass-review[data-piece] .zx-profile {
  width: 420px;
  height: auto;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border-radius: 20px;
  background: #fff !important;
  pointer-events: auto;
}
.pass-review[data-piece] [data-tone='dark'] .zx-profile {
  background: #30272c !important;
}
.pass-review[data-piece] .zx-profile > * {
  display: none;
  position: relative;
  inset: auto;
}
.pass-review[data-piece='portrait'] .zx-profile > .zx-profile-portrait,
.pass-review[data-piece='name'] .zx-profile > .zx-profile-name,
.pass-review[data-piece='identity'] .zx-profile > .zx-profile-identity {
  display: block;
  height: auto;
}
.pass-review[data-piece='portrait'] .zx-profile > .zx-profile-portrait {
  height: 200px;
}
.pass-review[data-piece='actions'] .zx-profile > .zx-profile-avatar-action {
  display: grid;
}
.pass-review[data-guest='true'] .zx-profile-avatar-action:not(.guest-add) {
  display: none;
}
.visitor-menu,
.visitor-menu > div {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
}
.visitor-menu {
  position: absolute;
  right: 18px;
  top: 23px;
}
.visitor-menu > div,
.zx-profile .visitor-menu > button {
  border-radius: 24px;
  background: #401b20;
  color: #fff;
}
.visitor-menu > div {
  width: 104px;
  justify-content: center;
  gap: 0;
}
.zx-profile .visitor-menu button {
  display: grid;
  place-items: center;
  width: 38px;
  height: 36px;
  color: #fff;
}
.zx-profile .visitor-menu > button {
  width: 28px;
  height: 28px;
}
.visitor-menu img {
  width: 20px;
  height: 20px;
  filter: brightness(0) invert(1);
}
.visitor-menu > button img {
  width: 16px;
  height: 16px;
}
.pass-review[data-overlay='true'] .zx-profile-layer {
  visibility: hidden;
}
.pass-review .guest-add[aria-busy='true'] img {
  animation: zx-card-spin 1s linear infinite;
}
.pass-review .guest-add:disabled {
  cursor: default;
  color: #401b20;
}
.pass-review dialog.zui-dialog[open] {
  background: #0003;
}
.report-cover {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: #0003;
  z-index: 5;
}
.report-reasons {
  width: 390px;
  display: grid;
  padding: 24px 32px 32px;
  border-radius: 34px;
  background: linear-gradient(#efefeff7, #f7f7f7f2);
  box-shadow:
    inset 0 0 0 1px #fff,
    0 12px 38px #0002;
  gap: 16px;
  color: #1b1b20;
  font:
    600 16px/1.4 Poppins,
    system-ui,
    sans-serif;
}
.report-reasons header {
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.report-reasons button {
  border: none;
  color: inherit;
  font: inherit;
  background: #1b1b2014;
  border-radius: 28px;
  height: 48px;
}
.report-reasons header button {
  width: 32px;
  height: 32px;
  background: #fffc;
  margin-right: -8px;
  color: #1b1b20;
}
.report-reasons button[aria-pressed='true'] {
  outline: 4px solid #00bf6f;
}
.report-reasons .report-next {
  background: #1b1b20;
  color: #fff;
}
.report-reasons[data-tone='dark'] {
  background: #24252a;
  color: white;
}
.report-reasons[data-tone='dark'] > button {
  background: #fff2;
}
.pass-review:is([data-guest='true'], [data-piece]) .zx-profile {
  font-family: Preahvihear, sans-serif;
}
.pass-review[data-guest='true'] .zx-profile-label {
  top: 35px;
}
`,iy=`import * as React from 'react'
import { createPortal } from 'react-dom'
import { ProfileAvatar, ProfileCard, Toast, Dialog } from '@zoooo/react'
import type { Config } from '../catalog'

export function Pass(p: Config) {
  const { id, assets: a, en, theme } = p
  const visitor = id.includes('visitor')
  const piece =
    id === 'user-card-avatar-action'
      ? 'actions'
      : id === 'user-card-name'
        ? 'name'
        : id === 'user-card-id'
          ? 'identity'
          : id === 'user-card-portrait'
            ? 'portrait'
            : ''
  const [name, rename] = React.useState(p.text)
  const [open, show] = React.useState(true)
  const [more, expand] = React.useState(id.endsWith('-more'))
  const [notice, say] = React.useState('')
  const [camera, setCamera] = React.useState<'idle' | 'loading' | 'ready'>('idle')
  const [dialog, ask] = React.useState<'report' | 'block' | ''>('')
  const [reason, choose] = React.useState(-1)
  const [checking, review] = React.useState(false)
  const [friendState, send] = React.useState<'idle' | 'pending' | 'sent'>('idle')
  const [card, mount] = React.useState<HTMLElement | null>(null)
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => rename(p.text), [p.text])
  React.useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('.zx-profile') ?? null
    mount(el)
    if (!el) return
    if (id === 'user-card-edit') el.querySelector<HTMLElement>('.zx-profile-edit')?.click()
    if (piece) {
      el.removeAttribute('aria-modal')
      el.setAttribute('role', 'group')
    }
  }, [open, id])
  React.useLayoutEffect(() => {
    if (visitor) card?.setAttribute('aria-label', en ? 'Visitor card' : '访客名片')
  }, [visitor, card, en])
  React.useEffect(() => {
    if (camera !== 'loading') return
    const timer = setTimeout(() => setCamera('ready'), 2200)
    return () => clearTimeout(timer)
  }, [camera])
  React.useEffect(() => {
    if (friendState !== 'pending') return
    const timer = setTimeout(() => {
      send('sent')
      say(en ? 'Friend request sent' : '好友申请已发送')
    }, 220)
    return () => clearTimeout(timer)
  }, [friendState, en])
  const addFriend = () => send('pending')
  const close = () => {
    if (!piece) {
      show(false)
      expand(false)
    }
  }
  const icon = (key: string, fallback: string) =>
    a[key] ? <img alt="" draggable={false} src={a[key]} /> : fallback
  const friend = (
    <button
      className="zx-profile-avatar-action guest-add"
      disabled={friendState !== 'idle'}
      aria-busy={friendState === 'pending'}
      aria-label={
        friendState === 'sent'
          ? en
            ? 'Friend request sent'
            : '好友申请已发送'
          : friendState === 'pending'
            ? en
              ? 'Sending'
              : '申请中'
            : en
              ? 'Add friend'
              : '添加好友'
      }
      onClick={addFriend}
    >
      {friendState === 'idle'
        ? icon('friend', '＋')
        : friendState === 'sent'
          ? '✓'
          : icon('loading.svg', '…')}
    </button>
  )
  const cancel = () => {
    if (checking && dialog === 'report') {
      review(false)
      return
    }
    choose(-1)
    review(false)
    ask('')
  }
  if (!open)
    return (
      <ProfileAvatar
        src={a['avatar.png'] || p.art + 'pal0.svg'}
        label={en ? 'View profile' : '查看资料'}
        theme={theme}
        onClick={() => show(true)}
      />
    )
  const report = dialog === 'report'
  const reasons = en
    ? ['Inappropriate behavior', 'False information', 'I don’t like it']
    : ['不当行为', '虚假信息', '我不喜欢']
  return (
    <div
      className="pass-review"
      ref={ref}
      data-piece={piece || undefined}
      data-guest={visitor}
      data-overlay={!!dialog}
      onKeyDownCapture={(e) => {
        if (
          e.key === 'Escape' &&
          more &&
          !dialog &&
          !(e.target as Element).closest('[contenteditable]')
        ) {
          e.stopPropagation()
          expand(false)
        }
      }}
    >
      <ProfileCard
        theme={theme}
        name={name}
        userId={piece === 'identity' ? p.text : id === 'user-card-visitor' ? '6EEKBNN' : '6EEKBNNJW4'}
        language={en ? 'en-US' : 'zh-CN'}
        portrait={a['portrait.png'] || p.art + 'pal0.svg'}
        art={
          a['card.svg']
            ? {
                card: a['card.svg'],
                stickers: a['stickers.png'],
                copy: a['copy.svg'],
                edit: a['edit.svg'],
                barcode: a['barcode.svg'],
                camera: a['camera.svg'],
                loading: a['loading.svg']
              }
            : undefined
        }
        avatarState={camera}
        onAvatar={() => setCamera(camera === 'ready' ? 'idle' : 'loading')}
        onSave={rename}
        onDismiss={close}
        onCopy={async (key) => {
          try {
            await navigator.clipboard.writeText(key)
            say(en ? 'ID copied' : '已复制 ID')
          } catch {
            say((en ? 'Copy ID manually ' : '请手动复制 ') + key)
          }
        }}
      />
      {card &&
        (visitor || piece === 'actions') &&
        createPortal(
          <>
            {friend}
            {visitor && (
              <div className="visitor-menu">
                {more && (
                  <div>
                    <button
                      aria-label={en ? 'Report' : '举报'}
                      onClick={() => {
                        say('')
                        ask('report')
                      }}
                    >
                      {icon('report', '!')}
                    </button>
                    <button
                      aria-label={en ? 'Block' : '屏蔽'}
                      onClick={() => {
                        say('')
                        ask('block')
                      }}
                    >
                      {icon('block', '⊘')}
                    </button>
                  </div>
                )}
                <button
                  aria-label={
                    more
                      ? en
                        ? 'Hide visitor actions'
                        : '收起访客操作'
                      : en
                        ? 'Visitor actions'
                        : '访客操作'
                  }
                  aria-expanded={more}
                  onClick={() => expand(!more)}
                >
                  {more ? icon('dismiss', '×') : icon('profile-more.svg', '•••')}
                </button>
              </div>
            )}
          </>,
          card
        )}
      {report && !checking && (
        <div
          className="report-cover"
          onClick={(e) => {
            if (e.currentTarget === e.target) cancel()
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation()
              cancel()
            }
          }}
        >
          <section
            className="report-reasons"
            role="dialog"
            aria-modal="true"
            data-tone={theme}
            aria-label={en ? 'Report reason' : '举报原因'}
          >
            <header>
              {en ? 'Why are you reporting?' : '举报原因？'}
              <button autoFocus onClick={cancel} aria-label={en ? 'Close' : '关闭'}>
                ×
              </button>
            </header>
            {reasons.map((text, i) => (
              <button key={text} aria-pressed={reason === i} onClick={() => choose(i)}>
                {text}
              </button>
            ))}
            {reason >= 0 && (
              <button className="report-next" onClick={() => review(true)}>
                {en ? 'Submit' : '提交'}
              </button>
            )}
          </section>
        </div>
      )}
      {dialog && (!report || checking) && (
        <Dialog
          inline
          open
          language={en ? 'en-US' : 'zh-CN'}
          preset={{
            schemaVersion: '1.0.0',
            component: 'confirmation',
            theme,
            material: 'solid',
            title: report
              ? en
                ? 'Submit report?'
                : '确认提交举报？'
              : en
                ? 'Block this player?'
                : '屏蔽此人？',
            initialFocus: 'cancel',
            actions: [
              { id: 'cancel', role: 'secondary', label: en ? 'Cancel' : '取消' },
              { id: 'ok', role: 'primary', label: en ? 'Confirm' : '确认' }
            ]
          }}
          artwork={<img alt="" src={a['warning.png'] || p.art + 'notice.svg'} />}
          closeLabel={en ? 'Close' : '关闭'}
          onBackdrop={cancel}
          onEvent={(e) => {
            if (e.type === 'afterClose') return
            if (e.type === 'action' && e.id === 'ok') {
              say(report ? (en ? 'Report submitted' : '已提交举报') : en ? 'Blocked' : '已屏蔽')
              expand(false)
              choose(-1)
              ask('')
              review(false)
            } else cancel()
          }}
        />
      )}
      {notice && (
        <div className="toast-preview-slot" style={{ zIndex: 30 }}>
          <Toast
            palette="component"
            theme={theme}
            notice={{ id: notice, text: notice }}
            onClose={() => say('')}
          />
        </div>
      )}
    </div>
  )
}
`,oy=`.photo-editor,
.wall-sample {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: none;
}
.wall-sample {
  background: linear-gradient(115deg, #eee7dcbe, #cfc8b996);
}
.wall-options,
.wall-tools button {
  border: 0;
  background: white;
  color: #1b1b20;
  padding: 12px 20px;
  border-radius: 26px;
  font-weight: 600;
}
.wall-options {
  position: absolute;
  right: 60px;
  top: 24px;
}
.wall-grid {
  position: absolute;
  top: 20px;
  right: 60px;
  bottom: 20px;
  width: 328px;
  border-radius: 28px;
  background: #fffd;
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 16px;
  gap: 12px;
}
.wall-grid:has(.zx-liquid-panel) {
  background: none;
}
.wall-grid > .zx-liquid-panel {
  position: absolute;
  inset: 0;
}
.wall-grid button {
  position: relative;
  border: none;
  padding: 0;
  overflow: hidden;
  border-radius: 16px;
}
.wall-grid img,
.wall-paper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.wall-grid button[aria-pressed='true'] {
  outline: 4px solid #00bf6f;
}
.wall-detail {
  position: absolute;
  inset: 0 390px 0 0;
}
.wall-paper {
  position: absolute;
  top: 90px;
  width: 340px;
  height: 190px;
  overflow: hidden;
  touch-action: none;
  cursor: grab;
  border: 10px solid;
  padding: 0;
  background: #fff;
  box-shadow: 0 4px 20px #59352440;
}
.wall-paper[data-active='true'] {
  outline: 3px dashed white;
  outline-offset: 6px;
}
.wall-sample .zx-wheel {
  position: absolute;
  right: 60px;
  top: 0;
}
.wall-tools {
  display: flex;
  gap: 12px;
  position: absolute;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
}
`,uy=`import * as React from 'react'
import { PhotoFrameWheel, PhotoPrint, LiquidGlassPanel } from '@zoooo/react'
import type { Config } from '../catalog'

function wallMode(id: string) {
  return id === 'album-viewer-flow'
    ? 'album'
    : id === 'photo-wall-crop'
      ? 'crop'
      : id === 'photo-wall-edit'
        ? 'wall-edit'
        : 'wall'
}

// The isolated photo editor owns its WebGL renderer, file picker, gestures and crop state.
// Updating its presentation in place avoids losing a mounted frame or an unsaved edit.
export function Wall(p: Config) {
  const frame = React.useRef<HTMLIFrameElement>(null)
  const mode = wallMode(p.id)
  const lang = p.en ? 'en-US' : 'zh-CN'
  const initialLang = React.useRef(lang)
  const sync = () => {
    const root = frame.current?.contentDocument?.documentElement
    if (!root?.classList.contains('playground-photo')) return
    root.dataset.theme = p.theme
    root.ownerDocument.body.dataset.material = p.glass ? 'glass' : 'solid'
    if (root.dataset.previewLanguage !== lang) {
      root.dataset.previewLanguage = lang
      frame.current?.contentWindow?.dispatchEvent(new Event('zoooo-language'))
    }
  }
  React.useLayoutEffect(sync, [lang, p.theme, p.glass])
  React.useLayoutEffect(() => {
    const node = frame.current
    if (!node) return
    const drawerOpened = (e: Event) => {
      const { drawer } = (e as CustomEvent<{ drawer: HTMLElement }>).detail
      drawer.classList.add('scrolling-album', 'scrolling-demo')
      const add = drawer.querySelector<HTMLButtonElement>('.album-add')
      if (add) add.hidden = mode === 'crop' || mode === 'wall-edit'
    }
    node.addEventListener('photo-wall-drawer', drawerOpened)
    return () => node.removeEventListener('photo-wall-drawer', drawerOpened)
  }, [mode])
  if (!p.assets.sceneBase) return <WallExample {...p} />
  return (
    <iframe
      ref={frame}
      title={p.text}
      className="photo-editor"
      src={
        p.assets.sceneBase +
        'assets/photo-wall/index.html?playground=' +
        mode +
        '&lang=' +
        initialLang.current
      }
      onLoad={(e) => {
        sync()
        const doc = e.currentTarget.contentDocument!
        doc.documentElement.style.setProperty('--stage-background', 'linear-gradient(#cecece,#f6f7f8)')
        const dialog = doc.getElementById('remove-dialog')
        const inner = dialog?.querySelector('.dialog-content')
        if (dialog && inner) {
          dialog.classList.add('dialog-card')
          dialog.replaceChildren(...inner.children)
          dialog.querySelector('.remove-close')?.setAttribute('data-close-icon', '')
          dialog
            .querySelector('.remove-choices [data-action="dismiss-remove"]')
            ?.setAttribute('data-action-variant', 'secondary')
          dialog.querySelector('[data-action="remove"]')?.setAttribute('data-action-variant', 'primary')
        }
        e.currentTarget.contentWindow?.dispatchEvent(new Event('photo-wall-preview-start'))
      }}
    />
  )
}

// Portable version for hosts without the optional room assets.
function WallExample(p: Config) {
  const { en, theme } = p
  const [mode, setMode] = React.useState(wallMode(p.id))
  const [index, select] = React.useState(0)
  const [pos, move] = React.useState({ x: 0, y: 0 })
  const [zoom, scale] = React.useState(1)
  const [crop, setCrop] = React.useState({ x: 0, y: 0, zoom: 1 })
  const [mounted, hang] = React.useState(mode === 'wall-edit')
  const [frame, choose] = React.useState('mulberry-gloss')
  const drag = React.useRef({ x: 0, y: 0 })
  const album = p.id === 'album-viewer-flow',
    edit = mode === 'wall-edit',
    cropping = mode === 'crop',
    room = mode === 'wall' || mode === 'album'
  const src = p.art + 'bay' + index + '.svg'
  const language = en ? 'en-US' : 'zh-CN'
  const reset = () => {
    move({ x: 0, y: 0 })
    scale(1)
  }
  return (
    <div className="wall-sample">
      {room && (
        <button className="wall-options" onClick={() => setMode('select')}>
          {album ? p.text : en ? 'Add a photo' : '添加照片'}
        </button>
      )}
      {!room && (
        <button
          className="review-close"
          onClick={() => {
            if (edit) hang(true)
            setMode(album ? 'album' : 'wall')
          }}
        >
          ×
        </button>
      )}
      {mode === 'select' && (
        <>
          <div className="wall-grid">
            {p.glass && <LiquidGlassPanel theme={theme} radius={28} />}
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                aria-pressed={i === index}
                onClick={() => {
                  select(i)
                  if (!album) {
                    reset()
                    setMode('crop')
                  }
                }}
              >
                <img src={p.art + 'bay' + i + '.svg'} alt={(en ? 'Photo ' : '照片 ') + (i + 1)} />
              </button>
            ))}
          </div>
          {album && (
            <div className="wall-detail">
              <PhotoPrint
                title={p.text}
                theme={theme}
                language={language}
                width={400}
                height={222}
                src={src}
                place={p.text}
              />
            </div>
          )}
        </>
      )}
      {(cropping || edit || (mounted && room)) && (
        <div
          className="wall-paper"
          data-active={edit}
          style={{
            left: cropping ? 188 : 267,
            transform: cropping ? '' : 'translate(' + pos.x + 'px,' + pos.y + 'px) scale(' + zoom + ')',
            borderColor: frame.includes('gold')
              ? '#b69b45'
              : frame.includes('mulberry')
                ? '#641316'
                : '#73593e'
          }}
          onPointerDown={(e) => {
            if (room) {
              setMode('wall-edit')
              return
            }
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              move({
                x: Math.max(-140, Math.min(140, e.clientX - drag.current.x)),
                y: Math.max(-66, Math.min(66, e.clientY - drag.current.y))
              })
          }}
        >
          <img
            alt={p.text}
            src={src}
            draggable={false}
            style={{
              transform:
                'translate(' +
                (cropping ? pos.x : crop.x) +
                'px,' +
                (cropping ? pos.y : crop.y) +
                'px) scale(' +
                (cropping ? zoom : crop.zoom) +
                ')'
            }}
          />
        </div>
      )}
      {cropping && (
        <PhotoFrameWheel theme={theme} language={language} defaultValue={frame} onChange={choose} />
      )}
      {(edit || cropping) && (
        <div className="wall-tools">
          <input
            type="range"
            aria-label={en ? 'Zoom' : '缩放'}
            min={cropping ? 1 : 0.5}
            max={cropping ? 3 : 1.4}
            step={0.05}
            value={zoom}
            onChange={(e) => scale(Number(e.target.value))}
          />
          {edit && (
            <button
              onClick={() => {
                hang(false)
                setMode('wall')
              }}
            >
              {en ? 'Remove' : '取下'}
            </button>
          )}
          <button
            onClick={() => {
              if (cropping) {
                setCrop({ ...pos, zoom })
                reset()
                setMode('wall-edit')
              } else {
                hang(true)
                setMode('wall')
              }
            }}
          >
            {en ? 'Done' : cropping ? '完整相框' : '完成'}
          </button>
        </div>
      )}
    </div>
  )
}
`,El=`import { useState, useEffect, useRef } from 'react'
import {
  Button,
  CloseButton,
  HomePrimaryButton,
  PlaygroundButton,
  LiquidGlassPanel,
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
  ProcessInput,
  CodeField,
  AgreementCheckbox,
  PartyTabs,
  PartyBadge,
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
import { drawStripes, magnifyLens } from '../../playground/diagnostics'

export function Badges(p: Config) {
  const states = ['waiting', 'playing', 'created', 'invites', 'recent', 'private'] as const
  const labels = p.en
    ? ['Waiting', 'Playing', 'Created', 'Invites', 'Recent', 'Private']
    : ['等待中', '进行中', '我创建的', '收到邀请', '最近加入', '私密']
  labels[Math.max(p.pick - 1, 0)] = p.text
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface">
        {states.map(
          (status, i) =>
            (!p.pick || p.pick === i + 1) && (
              <PartyBadge key={status} theme={p.theme} status={status}>
                {labels[i]}
              </PartyBadge>
            )
        )}
      </div>
      <p className="demo-party-atom-feedback" role="status" />
    </div>
  )
}

export function Action(p: Config) {
  const [result, setResult] = useState('')
  const cancel = p.en ? 'Cancel' : '取消'
  const names = p.en
    ? ['Default', 'Pressed', 'Disabled', 'Long label']
    : ['默认', '按下', '禁用', '长文案']
  const pair = (i: number) => {
    const confirm =
      i === 3 && p.pick !== 3 ? (p.en ? 'Leave and discard changes' : '确认离开并放弃本次更改') : p.text
    return (
      <PlaygroundButton
        kind="pair"
        theme={p.theme}
        cancel={cancel}
        confirm={confirm}
        disabled={p.flag || i === 2}
        pressed={i === 1}
        hit={i === 4}
        onCancel={() => setResult(cancel)}
        onConfirm={() => setResult(confirm)}
      />
    )
  }
  return (
    <>
      {p.pick === 5 ? (
        <div className="pair-grid">
          {names.map((name, i) => (
            <div key={i}>
              <strong>
                0{i + 1}　{name}
              </strong>
              {pair(i)}
            </div>
          ))}
        </div>
      ) : p.pick < 6 ? (
        pair(p.pick)
      ) : (
        <Button
          theme={p.theme}
          label={p.text}
          disabled={p.flag}
          variant={p.pick === 6 ? 'secondary' : 'destructive'}
          onPress={() => setResult(p.text)}
        />
      )}
      {result && <output style={{ position: 'absolute', bottom: 12 }}>{result}</output>}
    </>
  )
}

export function Pill(p: Config) {
  const [done, set] = useState(false)
  return (
    <div className="login-controls">
      <div className="zx-process-atom-surface" lang={p.en ? 'en-US' : 'zh-CN'} data-tone={p.theme}>
        <PlaygroundButton kind="process" theme={p.theme} disabled={p.flag} onClick={() => set(!done)}>
          {p.text}
        </PlaygroundButton>
        <p className="zx-process-atom-notice" role="status">
          {done && '✓ ' + p.text}
        </p>
      </div>
    </div>
  )
}

export function Home(p: Config) {
  const [active, set] = useState(false)
  return (
    <PlaygroundButton
      kind="home"
      label={p.text}
      theme={p.theme}
      disabled={p.flag}
      icon={
        active ? (
          '✓'
        ) : p.assets.leave ? (
          <img src={p.assets.leave} data-sprite="" alt="" draggable={false} />
        ) : (
          '◧'
        )
      }
      onClick={() => set(!active)}
    />
  )
}

export function Close(p: Config) {
  const [open, set] = useState(true)
  return open ? (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-dialog-atom-surface">
        <PlaygroundButton
          kind="close"
          label={p.text}
          disabled={p.flag}
          theme={p.theme}
          onClick={() => set(false)}
        />
      </div>
    </div>
  ) : (
    <Button label={p.en ? 'Reopen' : '重新打开'} onPress={() => set(true)} />
  )
}

export function SideButton(p: Config) {
  const [pressed, set] = useState('')
  const labels = p.en
    ? ['Back', 'More Options', 'Remove Member', 'Close']
    : ['返回', '更多操作', '移除成员', '关闭']
  labels[p.pick ? [0, 1, 0, 2, 3][p.pick] : 1] = p.text
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-sidebar-atom-samples">
        {(['back', 'more', 'remove', 'close'] as const).map((action, i) => {
          if (p.pick ? p.pick !== [2, 1, 3, 4][i] : i === 3) return null
          const src =
            p.theme === 'dark' && action !== 'remove' ? p.assets[action + 'Glass'] : p.assets[action]
          return (
            <div className="demo-sidebar-atom-sample" key={action}>
              <PlaygroundButton
                kind="sidebar"
                label={labels[i]}
                theme={p.theme}
                action={action}
                icon={src ? <img src={src} alt="" draggable={false} /> : ['‹', '…', '−', '×'][i]}
                disabled={p.flag}
                onClick={() => set(labels[i])}
              />
              <span>{labels[i]}</span>
            </div>
          )
        })}
      </div>
      {pressed && <output style={{ position: 'absolute', bottom: 12 }}>{pressed}</output>}
    </div>
  )
}

export function Confirm(p: Config) {
  const [open, set] = useState(true)
  const [pending, wait] = useState(false)
  const [failed, fail] = useState(false)
  const triple = p.id === 'confirmation-three'
  const lost = p.id.endsWith('lost')
  const retry = p.id.endsWith('retry')
  const Box = triple ? ThreeActionDialog : Dialog
  useEffect(() => {
    if (!pending) return
    const timer = setTimeout(() => {
      wait(false)
      if (failed) set(false)
      else fail(true)
    }, 450)
    return () => clearTimeout(timer)
  }, [pending, failed])
  const single = p.id.endsWith('single-line-body')
  const body =
    single || p.id.endsWith('multiline-body')
      ? p.paragraphs.length
        ? p.paragraphs
        : single
          ? [p.en ? 'You can sign in again at any time.' : '你可以随时重新登录。']
          : p.en
            ? [
                'Check your photos and messages before deleting your account.',
                'Some shared items may remain visible.'
              ]
            : ['删除账号会影响好友、消息、形象和相册的访问。', '已分享的内容可能会保留。']
      : undefined
  const labels = triple
    ? p.en
      ? ['Continue', 'Return home', 'Log out']
      : ['继续游戏', '返回首页', '退出登录']
    : retry
      ? p.en
        ? ['Stay', 'Leave']
        : ['留下', '离开']
      : [p.en ? 'Cancel' : '取消', lost ? (p.en ? 'Reconnect' : '重新连接') : p.en ? 'Confirm' : '确认']
  const actions = [
    { id: 'cancel', role: 'secondary' as const, label: labels[0] },
    { id: 'ok', role: 'primary' as const, label: labels[1] },
    ...(triple ? [{ id: 'logout', role: 'destructive' as const, label: labels[2] }] : [])
  ] as const
  const image = p.assets[lost ? 'connection.png' : 'warning.png']
  return (
    <>
      {!open && (
        <button
          className="scene-button"
          onClick={() => {
            fail(false)
            set(true)
          }}
        >
          {p.en ? 'Open Dialog' : '打开确认弹窗'}
        </button>
      )}
      <Box
        open={open}
        inline
        busy={pending}
        language={p.en ? 'en-US' : 'zh-CN'}
        glass={p.glass ? LiquidGlassPanel : GlassPanel}
        sampling={p.flag}
        description={body?.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
        artwork={
          image ? (
            <img alt="" data-connection={lost || undefined} src={image} />
          ) : (
            <img alt="" src={p.art + 'notice.svg'} style={{ inset: 0, width: '100%', height: '100%' }} />
          )
        }
        preset={{
          schemaVersion: '1.0.0',
          component: 'confirmation',
          title: p.text,
          theme: p.theme,
          material: p.glass ? 'glass' : 'solid',
          actions,
          initialFocus: 'cancel'
        }}
        message={
          pending
            ? p.en
              ? 'Submitting…'
              : '正在提交…'
            : failed
              ? p.en
                ? 'Couldn’t leave the party. Try again.'
                : '未能离开派对，请重试。'
              : undefined
        }
        closeLabel={p.en ? 'Close' : '关闭'}
        onBackdrop={() => {
          if (!pending) set(false)
        }}
        onEvent={(event) => {
          if (event.type === 'afterClose') return
          if (retry && event.type === 'action' && event.id === 'ok') wait(true)
          else set(false)
        }}
      />
    </>
  )
}

export function Artwork(p: Config) {
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-dialog-atom-surface demo-dialog-atom-artwork-pair">
        {(['warning', 'connection-lost'] as const).map((crop, i) => {
          const src = p.assets[i ? 'connection.png' : 'warning.png']
          return (
            <figure key={crop}>
              <div
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  height: p.value,
                  scale: String(p.value / 46)
                }}
              >
                <StatusArtwork crop={src ? crop : undefined} src={src || p.art + 'notice.svg'} />
              </div>
              <figcaption>{i ? (p.en ? 'Connection Lost' : '连接中断') : p.text}</figcaption>
            </figure>
          )
        })}
      </div>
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
        <button
          className="scene-button"
          onClick={() => {
            show(true)
            set('')
          }}
        >
          {p.en ? 'Replay' : '重播提示'}
        </button>
      </div>
    )
  const coin = p.assets['coin.png'] ? (
    <span className="toast-coin">
      <span className="toast-coin-base">
        <img src={p.assets['coin.png']} alt="" />
        <span className="toast-coin-detail">
          <img src={p.assets['detail.png']} alt="" />
        </span>
      </span>
    </span>
  ) : (
    '●'
  )
  return (
    <div className="toast-preview-slot">
      <Toast
        theme={p.theme}
        glass={p.glass}
        palette="component"
        onClose={() => show(false)}
        notice={{
          id: 'demo',
          text: p.text,
          icon: card ? (
            <img
              src={p.assets[variant === 'room' ? 'room.png' : 'request.png'] || p.art + 'pal1.svg'}
              width="42"
              height="42"
              alt=""
            />
          ) : p.id === 'toast-icon' ? (
            coin
          ) : undefined,
          undo:
            p.id === 'toast-undo'
              ? {
                  label: p.en ? 'Undo' : '撤销',
                  done: p.en ? 'Undone.' : '已撤销。',
                  run: () => set('✓'),
                  icon: p.assets.undo && <img src={p.assets.undo} width="16" height="16" alt="" />
                }
              : undefined,
          card: card
            ? {
                title: 'Gegugu',
                variant,
                media: p.pick === 1 && <img alt="" src={p.assets['camp.jpg'] || p.art + 'bay0.svg'} />,
                actions: [reply(p.en ? 'Decline' : '拒绝'), reply(p.en ? 'Accept' : '接受')]
              }
            : undefined
        }}
      />
    </div>
  )
}

export function Toggle(p: Config) {
  const [checked, set] = useState(p.flag)
  const [available, setAvailable] = useState(true)
  const source = useRef<HTMLCanvasElement>(null)
  const zoom = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!p.inspect) return
    const stop = drawStripes(source.current!)
    const disconnect = magnifyLens(source.current!, zoom.current!)
    return () => {
      stop()
      disconnect()
    }
  }, [p.inspect])
  return (
    <>
      <SwitchCard theme={p.theme} glass={p.glass}>
        {p.inspect && (
          <canvas className="scene" aria-hidden="true" ref={source} width={432} height={136} />
        )}
        <LiquidGlassSwitch
          label={p.text}
          checked={checked}
          onChange={set}
          optics={p.pick === 0}
          source={p.inspect ? source : undefined}
          onLensStatus={(s) => setAvailable(s !== 'unavailable')}
        />
      </SwitchCard>
      {p.inspect && (
        <figure className="lens-detail" aria-hidden="true">
          <canvas ref={zoom} width={240} height={114} />
          <figcaption>3×</figcaption>
        </figure>
      )}
      {!available && (
        <small role="status" style={{ position: 'absolute', bottom: 10 }}>
          动态透镜不可用，仍可切换开关。
        </small>
      )}
    </>
  )
}

export function Tabs(p: Config) {
  const [index, set] = useState<0 | 1>(0)
  const [available, setAvailable] = useState(true)
  const labels: [string, string] = [p.text, p.en ? 'Privacy Policy' : '隐私政策']
  const page = (i: number) => (
    <>
      <h4>{labels[i]}</h4>
      <p>{p.paragraphs[0] || (p.en ? 'The full text isn’t available yet.' : '完整正文暂未提供。')}</p>
      <p>
        {p.paragraphs[1 + i * 2] ||
          (p.en ? 'This is an example of a scrollable document.' : '此处展示可独立滚动的文档示例。')}
      </p>
      <p>
        {p.paragraphs[2 + i * 2] ||
          (p.en
            ? 'Select the current tab to keep reading. Switch to the other document to start at its beginning. Drag across the tabs to see the lens bend the letters.'
            : '再次点选当前标签会保留阅读进度。切到另一份文档时，从文档顶部开始阅读。按住标签向另一侧拖动，观察文字经过透镜边缘时的折射。')}
      </p>
    </>
  )
  return (
    <>
      <SegmentedTabs
        onLensStatus={(s) => setAvailable(s !== 'unavailable')}
        selected={index}
        onChange={set}
        theme={p.theme}
        glass={p.glass}
        optics={p.pick === 0}
        resetOnSwitch
        label={p.en ? 'Legal documents' : '协议与隐私'}
        labels={labels}
        panels={[page(0), page(1)]}
      />
      {!available && (
        <small role="status" style={{ position: 'absolute', bottom: 10 }}>
          动态透镜不可用，仍可切换标签。
        </small>
      )}
    </>
  )
}

export function Select(p: Config) {
  const [value, set] = useState(String(p.value - 1))
  const photos = ['forest.jpg', 'hills.jpg', 'moon.jpg'].map(
    (key, i) => p.assets[key] || p.art + 'bay' + i + '.svg'
  )
  return (
    <div className="demo-album-sample">
      <img className="demo-album-sample-preview" src={photos[+value]} alt="" draggable={false} />
      <SelectionRing
        label={p.text}
        value={value}
        theme={p.theme}
        onChange={set}
        items={photos.map((src, i) => ({
          id: String(i),
          label: (p.en ? ['Forest', 'Hills', 'Moon'] : ['森林', '山丘', '月亮'])[i],
          content: <img src={src} alt="" draggable={false} />
        }))}
      />
    </div>
  )
}

export function Avatar(p: Config) {
  const items = p.pick
    ? [{ src: p.art + 'pal' + (p.pick - 1) + '.svg', name: p.text, large: p.flag }]
    : [
        { src: p.assets['chick-rick.png'] || p.art + 'pal0.svg', name: p.text, large: p.flag },
        { src: p.assets['blink.png'] || p.art + 'pal1.svg', name: 'Blink', large: true }
      ]
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-sidebar-atom-samples">
        {items.map((item, i) => (
          <div key={i} className="demo-sidebar-atom-sample">
            <MemberAvatar
              src={item.src}
              alt={item.name}
              size={item.large ? 'medium' : 'small'}
              crop={item.src === p.assets['chick-rick.png'] ? 'chick-rick' : undefined}
            />
            <span>
              {item.large
                ? p.en
                  ? 'Grid · 42 px'
                  : '网格 · 42 px'
                : p.en
                  ? 'List · 28 px'
                  : '列表 · 28 px'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Members(p: Config) {
  const [side, move] = useState<'left' | 'right'>(p.pick ? 'left' : 'right')
  const [open, show] = useState(true)
  const grid = p.id.endsWith('grid')
  const [selected, select] = useState('')
  const [members, set] = useState(() =>
    Array.from({ length: grid ? 12 : 4 }, (_, i) => {
      const name = (
        grid ? ['Blink', 'Glo', 'AuntieBaaBaa', 'Blink'] : ['Chick Rick', 'Leona', 'Chip', 'Ham']
      )[i % 4]
      const crop = (['chick-rick', 'leona', 'chip', undefined] as const)[i % 4]
      const file = grid ? ['blink', 'glo', 'baa', 'blink2'][i % 4] : crop || 'ham'
      const image = p.assets[file + '.png']
      return {
        id: 'm' + (i + 1),
        name,
        avatar: image || p.art + 'pal' + (i % 4) + '.svg',
        crop: !grid && image ? crop : undefined
      }
    })
  )
  const { back, more, remove, add, backGlass, moreGlass } = p.assets
  if (!open) return <Button label={p.text} onPress={() => show(true)} />
  return (
    <>
      <MemberSidebar
        title={p.text}
        grid={grid}
        capacity={8}
        theme={p.theme}
        glass={p.glass}
        side={side}
        onSideChange={move}
        onDismiss={() => show(false)}
        icons={back ? { back, more, remove, add, backGlass, moreGlass } : undefined}
        members={members}
        onMember={(id) => select(members.find((m) => m.id === id)?.name || '')}
        onAdd={() => select(p.en ? 'Selected Add Friend.' : '已点按添加好友。')}
        onRemove={(id) => set((old) => old.filter((item) => item.id !== id))}
        labels={{
          back: p.en ? 'Back' : '返回',
          add: p.en ? 'Add friend' : '添加好友',
          remove: (n) => (p.en ? 'Remove ' : '移除') + n,
          more: (n) => (p.en ? 'More Options for ' + n : n + ' 的更多操作')
        }}
      />
      {selected && <output style={{ position: 'absolute', bottom: 10 }}>{selected}</output>}
    </>
  )
}

export function Settings(p: Config) {
  const [side, move] = useState<'left' | 'right'>(p.pick ? 'left' : 'right')
  const [open, show] = useState(true)
  const [flags, set] = useState([false, true])
  const [selected, select] = useState('')
  if (!open) return <Button label={p.text} onPress={() => show(true)} />
  const title = p.en ? 'Section Title' : '分组标题'
  const label = p.en ? 'Label' : '选项'
  const { close, next, closeGlass, nextGlass } = p.assets
  return (
    <>
      <SettingsSidebar
        theme={p.theme}
        glass={p.glass}
        title={p.text}
        side={side}
        onSideChange={move}
        closeLabel={p.en ? 'Close' : '关闭'}
        onDismiss={() => show(false)}
        icons={close ? { close, next, closeGlass, nextGlass } : undefined}
        groups={[
          {
            title,
            items: flags.map((checked, i) => ({
              id: 'switch-' + i,
              label,
              checked,
              ariaLabel: (p.en ? 'Switch ' : '开关 ') + (i + 1),
              onChange: (next) => set(flags.map((x, k) => (i === k ? next : x)))
            }))
          },
          {
            title,
            items: [0, 1].map((i) => ({
              id: 'nav-' + i,
              label,
              ariaLabel: (p.en ? 'Navigation Item ' : '导航项 ') + (i + 1),
              onSelect: () => select((p.en ? 'Navigation Item ' : '导航项 ') + (i + 1))
            }))
          }
        ]}
      />
      {selected && <output style={{ position: 'absolute', bottom: 10 }}>{selected}</output>}
    </>
  )
}

export function Provider(p: Config) {
  const [notice, set] = useState('')
  return (
    <div className="login-controls">
      <div
        className="zx-process-atom-surface"
        lang={p.en ? 'en-US' : 'zh-CN'}
        data-tone={p.theme}
        inert={p.flag}
        style={{ opacity: p.flag ? 0.45 : 1 }}
      >
        {['Apple', 'Google'].map((name, i) => {
          const src = p.assets[name.toLowerCase()]
          return (
            <PlaygroundButton
              kind="provider"
              theme={p.theme}
              key={name}
              label={i ? (p.en ? 'Sign in with Google' : '使用 Google 登录') : p.text}
              icon={src ? <img src={src} draggable={false} alt="" /> : name[0]}
              onClick={() =>
                set(name + (p.en ? ' sign-in is a visual preview.' : ' 登录仅作外观预览。'))
              }
            />
          )
        })}
        <p className="zx-process-atom-notice" role="status">
          {notice}
        </p>
      </div>
    </div>
  )
}

export function Input(p: Config) {
  const [text, set] = useState(p.text)
  const [result, submit] = useState('')
  const language = p.en ? 'en-US' : 'zh-CN'
  return (
    <div className="login-controls">
      <div className="zx-process-atom-surface" lang={language} data-tone={p.theme}>
        <ProcessInput
          theme={p.theme}
          value={text}
          busy={p.flag}
          sendIcon={p.assets.send}
          language={language}
          onChange={set}
          onSubmit={submit}
        />
        <p className="zx-process-atom-notice" role="status">
          {result && '✓ ' + result}
        </p>
      </div>
    </div>
  )
}

export function Code(p: Config) {
  const [text, set] = useState(p.text.replace(/\\D/g, '').slice(0, 6))
  const [invalid, reject] = useState(p.flag)
  const ref = useRef<HTMLInputElement>(null)
  const language = p.en ? 'en-US' : 'zh-CN'
  return (
    <div className="login-controls">
      <div className="zx-process-atom-surface" lang={language} data-tone={p.theme}>
        <CodeField
          value={text}
          theme={p.theme}
          language={language}
          invalid={invalid}
          onOpen={(key) => {
            ref.current?.focus({ preventScroll: true })
            if (!key) return
            set(
              key === 'Backspace'
                ? text.slice(0, -1)
                : invalid || key.length === 6
                  ? key
                  : (text + key).slice(0, 6)
            )
            reject(false)
          }}
        />
        <ProcessInput
          kind="code"
          inputRef={ref}
          language={language}
          theme={p.theme}
          sendIcon={p.assets.send}
          value={text}
          rejected={invalid ? text : undefined}
          onChange={(v) => {
            set(v)
            reject(false)
          }}
          onSubmit={(v) => reject(v === '123456')}
        />
        <p className="zx-process-atom-notice" role="status">
          {invalid && (p.en ? 'Invalid code' : '验证码不正确')}
        </p>
      </div>
    </div>
  )
}

export function Consent(p: Config) {
  const [checked, set] = useState(p.flag)
  const [doc, open] = useState('')
  const language = p.en ? 'en-US' : 'zh-CN'
  return (
    <div className="login-controls">
      <div className="zx-process-atom-surface" lang={language} data-tone={p.theme}>
        <AgreementCheckbox
          brand={p.text}
          checked={checked}
          onChange={set}
          mark={p.assets.consent}
          theme={p.theme}
          language={language}
          onDocument={(id) =>
            open(p.en ? id : { terms: '使用条款', data: '用户数据协议', privacy: '隐私政策' }[id])
          }
        />
        <p className="zx-process-atom-notice" role="status">
          {doc}
        </p>
      </div>
    </div>
  )
}

export function PartyTabsDemo(p: Config) {
  const labels = [p.text, p.en ? 'My Parties' : '我的派对']
  const [active, set] = useState('0')
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface">
        <PartyTabs
          items={labels.map((label, i) => ({ id: String(i), label }))}
          value={active}
          label={p.en ? 'Party Lobby' : '派对大厅'}
          onChange={set}
          theme={p.theme}
        >
          {labels[+active]}
        </PartyTabs>
      </div>
      <p className="demo-party-atom-feedback" role="status" />
    </div>
  )
}

export function Indicators(p: Config) {
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface demo-party-stat-surface">
        <RoomCapacity
          count={p.value + '/30'}
          label={p.text + ' ' + p.value + '/30'}
          icon={p.assets.participants && <img src={p.assets.participants} alt="" draggable={false} />}
        />
        <SignalStrength label={p.en ? 'Good signal' : '信号良好'} weaker={p.flag} />
        <SignalStrength label={p.en ? 'Fair signal' : '信号一般'} weaker />
      </div>
      <p className="demo-party-atom-feedback" role="status" />
    </div>
  )
}

export function LobbyActions(p: Config) {
  const [action, set] = useState('')
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface">
        {(['back', 'history', 'create'] as const).map((kind, i) => {
          const label = [
            p.en ? 'Back to party list' : '返回派对列表',
            p.en ? 'History' : '历史派对',
            p.text
          ][i]
          const icon = [p.assets.partyBack, p.assets.partyHistory][i]
          return (
            <PlaygroundButton
              kind="party"
              key={kind}
              label={label}
              disabled={p.flag}
              theme={p.theme}
              icon={icon ? <img src={icon} draggable={false} alt="" /> : ['‹', '›'][i]}
              action={kind}
              onClick={() => set(label)}
            />
          )
        })}
      </div>
      <p className="demo-party-atom-feedback" role="status">
        {action}
      </p>
    </div>
  )
}

export function AlbumAdd(p: Config) {
  const [compact, set] = useState(p.flag)
  const [n, count] = useState(0)
  const picker = useRef<HTMLInputElement>(null)
  return (
    <>
      <PlaygroundButton
        kind="album-add"
        compact={compact}
        language={p.en ? 'en-US' : 'zh-CN'}
        theme={p.theme}
        icon={
          p.assets['album-add.svg'] ? (
            <img src={p.assets['album-add.svg']} alt="" draggable={false} />
          ) : (
            '＋'
          )
        }
        onExpand={() => set(false)}
        onAdd={() => picker.current?.click()}
      />
      <input
        hidden
        type="file"
        ref={picker}
        multiple
        accept="image/*"
        onChange={(e) => {
          count(e.target.files?.length || 0)
          e.target.value = ''
        }}
      />
      {!!n && (
        <output style={{ position: 'absolute', bottom: 16 }}>
          {p.text} · {n}
        </output>
      )}
    </>
  )
}

export function Thumbnail(p: Config) {
  const [selected, set] = useState(p.flag ? 0 : -1)
  const photos = p.pick
    ? [p.art + 'bay' + (p.pick - 1) + '.svg']
    : ['camp.jpg', 'roof.jpg', 'cake.jpg'].map((key, i) => p.assets[key] || p.art + 'bay' + i + '.svg')
  return (
    <ul className="demo-photo-thumbnail-atom" style={p.pick ? { width: 128 } : undefined}>
      {photos.map((src, i) => (
        <li key={src}>
          <PhotoThumbnail
            src={src}
            selected={selected === i}
            label={p.text + ' ' + (i + 1)}
            theme={p.theme}
            onClick={() => set(p.pick && selected === i ? -1 : i)}
          />
        </li>
      ))}
    </ul>
  )
}

export function Print(p: Config) {
  return (
    <div className="demo-photo-scene">
      <PhotoPrint
        title={p.text}
        place={p.en ? 'Lakeside Camp' : '湖滨营地'}
        date={p.en ? 'May 16, 2026' : '2026年5月16日'}
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        width={630}
        height={337}
        animate={p.flag}
        flipIcon={p.assets['flip.svg']}
        src={p.pick ? p.art + 'bay' + (p.pick - 1) + '.svg' : p.assets['camp.jpg'] || p.art + 'bay0.svg'}
      />
    </div>
  )
}

export function Wheel(p: Config) {
  return (
    <div className="demo-photo-scene">
      <PhotoFrameWheel
        theme={p.theme}
        language={p.en ? 'en-US' : 'zh-CN'}
        animate={p.flag}
        marker={p.assets['marker.png']}
        textures={p.assets['marker.png'] ? p.assets : undefined}
      />
    </div>
  )
}

export function Loading(p: Config) {
  const [failed, set] = useState(p.flag)
  const [open, show] = useState(true)
  const [run, replay] = useState(0)
  const [progress, update] = useState(0)
  useEffect(() => {
    if (!open || failed || p.pick === 1) return
    const stall = p.pick === 2 && run === 0
    const start = performance.now()
    const tick = setInterval(() => {
      const elapsed = performance.now() - start
      const next = stall ? Math.min(30, (elapsed * 30) / 3500) : Math.min(100, elapsed / 60)
      update(next)
      if (next === 100 || elapsed >= 8000) {
        clearInterval(tick)
        set(stall)
      }
    }, 100)
    return () => clearInterval(tick)
  }, [open, failed, p.pick, run])
  const reset = () => {
    update(0)
    set(false)
    show(true)
    replay(run + 1)
  }
  const logo = p.assets['loader.svg']
  return open ? (
    <LoadingScene
      key={run}
      progress={p.pick === 1 ? p.value : progress}
      failed={failed}
      language={p.en ? 'en-US' : 'zh-CN'}
      theme={p.theme}
      artwork={p.assets['truck.png'] || p.art + 'loading.svg'}
      logo={logo && run ? logo + '?replay=' + run : logo}
      stillLogo={logo && logo + '#zoooo-loader-still'}
      icons={{ reload: p.assets.reload, exit: p.assets['exit.svg'], retry: p.assets['retry.svg'] }}
      tip={p.id.endsWith('no-copy') ? undefined : p.text}
      onExit={() => show(false)}
      onReload={reset}
    />
  ) : (
    <button className="scene-button" onClick={reset}>
      {p.en ? 'Replay' : '重新播放'}
    </button>
  )
}

export function Account(p: Config) {
  const [name, set] = useState(p.text)
  useEffect(() => set(p.text), [p.text])
  const profile = p.id === 'home-layout-profile'
  const [open, show] = useState(true)
  const [index, swap] = useState(p.value - 1)
  const [copied, copy] = useState(false)
  const [camera, change] = useState<'idle' | 'loading' | 'ready'>('idle')
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (open && p.id.endsWith('edit'))
      host.current?.querySelector<HTMLElement>('.zx-profile-edit')?.click()
  }, [open, p.id])
  useEffect(() => {
    if (camera !== 'loading') return
    const timer = setTimeout(() => change('ready'), 2200)
    return () => clearTimeout(timer)
  }, [camera])
  const src = p.art + 'pal' + index + '.svg'
  const art = p.assets
  const original = profile && index === 0 && !!art['portrait.png']
  if (!open)
    return (
      <div className={profile ? 'demo-home-entry' : undefined}>
        <ProfileAvatar
          src={original ? art['avatar.png'] : src}
          label={p.en ? 'View Profile' : '查看资料'}
          theme={p.theme}
          onClick={() => show(true)}
        />
      </div>
    )
  return (
    <div
      ref={host}
      style={
        profile
          ? { position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }
          : { position: 'relative', width: 540, height: 350, overflow: 'hidden', borderRadius: 16 }
      }
    >
      <ProfileCard
        theme={p.theme}
        name={name}
        userId={profile ? '6EEKBNNJW4' : 'ZOO123456'}
        language={p.en ? 'en-US' : 'zh-CN'}
        portrait={original ? art['portrait.png'] : src}
        art={
          profile && art['card.svg']
            ? {
                card: art['card.svg'],
                stickers: art['stickers.png'],
                copy: art['copy.svg'],
                edit: art['edit.svg'],
                barcode: art['barcode.svg'],
                camera: art['camera.svg'],
                loading: art['loading.svg']
              }
            : undefined
        }
        avatarState={profile ? camera : 'ready'}
        onAvatar={() =>
          profile ? change(camera === 'ready' ? 'idle' : 'loading') : swap((index + 1) % 4)
        }
        onSave={set}
        onDismiss={() => {
          show(false)
          copy(false)
        }}
        onCopy={(id) =>
          navigator.clipboard?.writeText(id).then(
            () => copy(true),
            () => copy(false)
          )
        }
      />
      {copied && (
        <div className="toast-preview-slot" style={{ zIndex: 3 }}>
          <Toast
            theme={p.theme}
            palette="component"
            notice={{ id: 'copy', text: p.en ? 'ID copied.' : '已复制 ID' }}
            onClose={() => copy(false)}
          />
        </div>
      )}
    </div>
  )
}

export function Phone(p: Config) {
  const [open, set] = useState(false)
  const art = p.assets
  return (
    <>
      <div className="demo-home-entry">
        <PhoneEntry
          label={p.text}
          theme={p.theme}
          onClick={() => set(!open)}
          art={
            art.phoneFrame
              ? {
                  frame: art.phoneFrame,
                  edge: art.phoneEdge,
                  screen: art.phoneScreen,
                  mask: art.phoneMask,
                  clock: art['clock.png'],
                  wallpaper: art['wallpaper.png']
                }
              : undefined
          }
        />
      </div>
      {open && (
        <output style={{ position: 'absolute', bottom: 12 }}>
          {p.en ? 'Triggered ' : '已触发'}「{p.text}」
        </output>
      )}
    </>
  )
}

export function Login(p: Config) {
  const [open, show] = useState(!p.id.endsWith('entry'))
  const [info, doc] = useState('')
  const [fresh, reset] = useState(false)
  if (!open)
    return (
      <div className="login-stage">
        <PlaygroundButton
          kind="process"
          placement="opener"
          theme={p.theme}
          onClick={() => {
            reset(true)
            show(true)
            doc('')
          }}
        >
          {p.en ? 'Log In / Sign Up' : '登录 / 注册'}
        </PlaygroundButton>
      </div>
    )
  return (
    <div className="login-stage">
      <LoginDialog
        brand={p.text}
        theme={p.theme}
        glass={p.glass}
        language={p.en ? 'en-US' : 'zh-CN'}
        initial={fresh ? {} : p.login}
        icons={p.assets}
        keyboardPreview={p.assets['keyboard.png']}
        providers={['Apple', 'Google'].map((name) => ({
          id: name,
          label: p.en ? 'Sign in with ' + name : '使用 ' + name + ' 登录',
          icon: p.assets[name.toLowerCase()] ? (
            <img alt="" draggable={false} src={p.assets[name.toLowerCase()]} />
          ) : (
            name[0]
          )
        }))}
        onProvider={(name) => doc(name + (p.en ? ' · Preview' : ' · 登录预览'))}
        onDocument={(id) =>
          doc(p.en ? id : { terms: '使用条款', data: '用户数据协议', privacy: '隐私政策' }[id])
        }
        onRequestCode={() => doc('')}
        verify={(_, digits) => digits === '654321'}
        onVerified={() => show(false)}
        onDismiss={() => show(false)}
      />
      {info && (
        <button
          className="scene-button"
          style={{ position: 'absolute', top: 0, right: 0, zIndex: 10 }}
          onClick={() => doc('')}
        >
          {info} ×
        </button>
      )}
    </div>
  )
}

export function Room(p: Config) {
  const [inside, set] = useState(false)
  const count = p.value + '/30'
  return (
    <div className="control-samples" data-tone={p.theme}>
      <div className="demo-party-atom-surface demo-party-card-atom">
        <PartyRoomCard
          theme={p.theme}
          room={p.en ? 'Toast’s room' : 'Toast的房间'}
          title={p.text}
          cover={p.assets['lawn.png'] || p.art + 'bay0.svg'}
          badge={
            <PartyBadge status={(['waiting', 'playing', 'private'] as const)[p.pick]}>
              {(p.en ? ['Waiting', 'Playing', 'Private'] : ['等待中', '进行中', '私密'])[p.pick]}
            </PartyBadge>
          }
          capacity={
            <RoomCapacity
              count={count}
              label={(p.en ? 'Participants: ' : '人数 ') + count}
              icon={
                p.assets.participants && <img src={p.assets.participants} draggable={false} alt="" />
              }
            />
          }
          signal={<SignalStrength label={p.en ? 'Good signal' : '信号良好'} />}
          host={{
            name: 'Toast',
            avatar: p.assets['host.png'] || p.art + 'pal0.svg',
            portraitCrop: !!p.assets['host.png']
          }}
          onClick={() => set(!inside)}
        />
      </div>
      <p className="demo-party-atom-feedback" role="status">
        {inside && (p.en ? 'Room preview' : '已点按派对房卡片。')}
      </p>
    </div>
  )
}

export function Glass(p: Config) {
  const Panel = p.glass ? LiquidGlassPanel : GlassPanel
  return (
    <div className="glasscase">
      <Panel theme={p.theme} sampling={p.flag} palette="component">
        <div className="glasscopy">
          <small>Zoooo UI　/　{p.glass ? 'Liquid Glass' : 'Frosted Glass'}</small>
          <strong>{p.text}</strong>
        </div>
      </Panel>
    </div>
  )
}
`,sy=`// Optional switch diagnostic. Magnify pixels from the actual lens surface.
export function drawStripes(canvas:HTMLCanvasElement){
  const ctx=canvas.getContext('2d')!
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  let frame=0
  function render(t:number){
    const offset=reduce?0:Math.floor(t/65)%14
    ctx.fillStyle='#8eb3d5'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    for(let x=-14+offset;x<canvas.width;x+=14){
      ctx.fillStyle='#eff9ff'
      ctx.fillRect(x,0,4,canvas.height)
      ctx.fillStyle='#41608c'
      ctx.fillRect(x+4,0,3,canvas.height)
    }
    if(!reduce)frame=requestAnimationFrame(render)
  }
  render(0)
  return ()=>cancelAnimationFrame(frame)
}

export function magnifyLens(source:HTMLCanvasElement,preview:HTMLCanvasElement){
  const lens=source.parentElement!.querySelector<HTMLCanvasElement>('.zx-track canvas')!
  const track=lens.parentElement!
  const ctx=preview.getContext('2d')!
  let frame=0
  function draw(){
    if(!track.hasAttribute('data-painted')||!track.hasAttribute('data-lensing'))return
    const sx=lens.width/92,sy=lens.height/96
    ctx.clearRect(0,0,preview.width,preview.height)
    ctx.drawImage(lens,6*sx,13*sy,80*sx,38*sy,0,0,preview.width,preview.height)
    frame=requestAnimationFrame(draw)
  }
  function refresh(){cancelAnimationFrame(frame);draw()}
  const observer=new MutationObserver(refresh)
  observer.observe(track,{attributes:true,attributeFilter:['data-painted','data-lensing']})
  refresh()
  return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
}
`,nm=`// Keep the canvas and its optical sample in sync, including still/reduced-motion previews.
export function paintScene(canvas:HTMLCanvasElement,color:boolean,stripes:boolean,animated=true){
  const ctx=canvas.getContext('2d')!
  let frame=0
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const render=(now:number)=>{
    const t=motion.matches||!animated?1:now/2700
    const w=canvas.width,h=canvas.height
    const grad=ctx.createLinearGradient(0,0,w*.56,h)
    grad.addColorStop(0,color?'#acd6fb':'#b5bdc8')
    grad.addColorStop(.5,color?'#d4caed':'#dadce2')
    grad.addColorStop(1,color?'#ffcfac':'#f6f7f8')
    ctx.fillStyle=grad
    ctx.fillRect(0,0,w,h)
    const sun=ctx.createRadialGradient(w*.73,164,5,w*.73,164,84)
    sun.addColorStop(0,'#fff9da');sun.addColorStop(.85,'#fff3c5');sun.addColorStop(1,'#fff5dd70')
    ctx.fillStyle=color?sun:'#f8f9fb';ctx.beginPath();ctx.arc(w*.73,164,76,0,Math.PI*2);ctx.fill()
    const colors=!color?['#a9b0c4','#8894aa','#718198','#57647b','#384a61']:['#aa9ecd','#7d8dc6','#4c80ab','#266e82','#164959']
    colors.forEach((color,i)=>{
      ctx.beginPath();ctx.moveTo(0,h)
      for(let x=0;x<=w;x+=4){
        const y=344+73*i+Math.cos(x/(181+i*25)+i*2.3+t*.2)*84+Math.sin(x/90+i*3-t*.1)*16
        ctx.lineTo(x,y)
      }
      ctx.lineTo(w,h);ctx.fillStyle=color;ctx.fill()
    })
    if(stripes){
      for(let x=(now/20)%36-36;x<w;x+=36){ctx.fillStyle='#ffffff44';ctx.fillRect(x,0,12,h)}
    }
    if(animated&&!motion.matches)frame=requestAnimationFrame(render)
  }
  function start(){
    cancelAnimationFrame(frame)
    render(0)
    canvas.dispatchEvent(new Event('zui-redraw'))
  }
  start()
  motion.addEventListener('change',start)
  return ()=>{cancelAnimationFrame(frame);motion.removeEventListener('change',start)}
}
`,am=`.demo { position:relative; isolation:isolate; display:grid; place-items:center; overflow:hidden;
  min-height:400px; height:calc(100% - 106px); padding:18px 12px }
.scene { position:absolute; z-index:-1; inset:0; width:100%; height:100%; pointer-events:none }
.glasscase { width:min(330px,95%); border-radius:34px }
.glasscopy { padding:34px 30px; display:flex; flex-direction:column; gap:12px; text-shadow:0 2px 4px #0004 }
.glasscopy small { text-transform:uppercase; letter-spacing:2px; font-weight:600 }
.glasscopy strong { font-size:26px }
.zx-liquid-panel .glasscopy { padding:50px 36px; text-shadow:0 1px 7px #ffffffad }
.zx-liquid-panel[data-tint=dark] .glasscopy {text-shadow:0 2px 6px #121431aa}
.zx-liquid-panel .glasscopy strong {font-size:30px;line-height:1.3}
.login-controls {width:min(100% - 24px,420px)}
.login-stage {position:absolute;inset:0;display:grid;place-items:center}
.demo.original {
  color-scheme:light; contain:paint;
  grid-template:minmax(0,1fr)/minmax(0,1fr); container-type:inline-size;
  width:100%; max-width:874px; height:402px; min-height:0; padding:0; margin-inline:auto;
  border-radius:13px; background:linear-gradient(to bottom,#cecece,#f6f7f8);
  font:16px/normal "PingFang SC","Microsoft YaHei","Helvetica Neue",sans-serif;
}
.demo.original[data-theme=dark]{color-scheme:dark;background:linear-gradient(to bottom,#191c27,#484b5f)}
.pair-grid{display:grid;grid-template-columns:repeat(2,361px);gap:22px 34px;align-items:start;
  max-height:100%;overflow:auto;max-width:100%;padding:12px}
.pair-grid .zui-pair{width:100%}
.pair-grid strong{display:block;font-size:13px;letter-spacing:.015em;color:#303438;margin:0 0 9px 5px;font-weight:600}
[data-theme=dark] .pair-grid strong{color:white}
@container (width < 800px){.pair-grid{grid-template-columns:minmax(0,361px)}}
.zx-switch-card .scene{border-radius:inherit}
.scene-button{grid-area:1 / 1;min-height:45px;padding:8px 20px;border:0;border-radius:40px;background:#f1f1f3;color:#1b1b20;font-size:14px;font-weight:650}
.toast-preview-slot{position:absolute;inset:calc(var(--stage-safe-block) + 8px) var(--stage-safe-inline) auto;display:grid;justify-items:center;pointer-events:none}
.toast-coin{position:relative;width:24px;height:24px;overflow:hidden}
.toast-coin-base{position:absolute;inset:0 auto 0 .26px;width:22.486px;overflow:hidden}
.toast-coin-base>img{position:absolute;top:-21.03%;left:-37.91%;width:172.57%;height:143.93%}
.toast-coin-detail{position:absolute;inset:16.67% 38.88% 29.17% 16.64%;overflow:hidden}
.toast-coin-detail img{position:absolute;top:2.43%;left:3.75%;width:95.53%;height:97.57%}
.toast-preview-slot{--stage-safe-block:20px;--stage-safe-inline:clamp(20px,6.8649886%,60px)}
.toast-coin{display:block}
.scene-button{cursor:pointer}
.demo[data-palette=dark] .scene-button {color:white;background:#202332eb}
.lens-detail{display:none;position:absolute;bottom:8px;align-items:center;gap:6px;margin:0;pointer-events:none;
  color:#425575;font:600 12px system-ui,sans-serif}
.demo.original:has(.zx-track[data-painted][data-lensing]) .lens-detail{display:flex}
[data-theme=dark] .lens-detail{color:white}
`,cy=`.demo-dialog-atom-surface{display:grid;gap:13px;padding:20px;border-radius:20px;background:#fffffff2;color:#1b1b20;--focus: var(--z-action)}
.demo-dialog-atom-artwork-pair{grid-template-columns:repeat(2,minmax(0,1fr));width:min(260px,calc(100% - 32px))}
.demo-dialog-atom-artwork-pair figure{display:grid;place-items:center;align-content:start;gap:8px;margin:0;text-align:center;font:500 13px/1.5 Poppins,sans-serif}
.demo-sidebar-atom-samples{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:24px;padding:18px 24px;border-radius:16px;background:#f6f7f8;color:#1b1b20;font:500 12px/1.4 Poppins,sans-serif;--focus: var(--z-action)}
.demo-sidebar-atom-sample{display:grid;grid-template-rows:42px auto;justify-items:center;align-items:center;gap:8px;text-align:center}
.demo-album-sample{width:min(360px,calc(100% - 32px));-webkit-user-select:none;user-select:none}
.demo-album-sample-preview{display:block;width:100%;height:206px;border-radius:16px;background:#f6f7f8;object-fit:cover}
.demo-party-atom-surface{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;width:max-content;max-width:100%;gap:12px;margin:auto;padding:16px;border-radius:16px;background:#fff;color:#1b1b20}
.demo-party-stat-surface{background:#3c3c3c}
.demo-party-card-atom{width:min(226px,100%);padding:0;background:transparent}
.demo-party-atom-tab-content{flex-basis:100%;text-align:center;font-size:12px}
.demo-party-atom-feedback{margin:8px 0 0;text-align:center;font-size:12px}

.control-samples {width:min(100% - 24px,420px)}
.demo-party-atom-surface [role=tabpanel] {flex-basis:100%;text-align:center;font-size:12px}
.demo-party-atom-feedback {color:#667085}
.demo-photo-thumbnail-atom {display:flex;gap:12px;width:min(100%,302px);margin:0;padding:4px;list-style:none}
.demo-photo-thumbnail-atom li {flex:1;min-width:0}
.control-samples[data-tone=dark] :is(.demo-sidebar-atom-samples,.demo-dialog-atom-surface,.demo-party-atom-surface:not(.demo-party-card-atom)) {background:#242634;color:white}
.control-samples[data-tone=dark] .zx-avatar {border-color:#6e7894}
.control-samples[data-tone=dark] .zx-dialog-artwork {filter:drop-shadow(0 1px 2px #161928)}
.demo.original[data-theme=light]:has(.zx-home-primary-button) {background:linear-gradient(#393939,#606060)}
.demo-home-entry {
  display:flex; position:absolute; inset:50% auto auto 50%; align-items:center;
  translate:-50% -50%; will-change:transform
}
@media(prefers-reduced-motion:no-preference) {
  .demo-home-entry {animation:demo-hud-show .32s cubic-bezier(.22,1.4,.36,1) backwards}
}
@keyframes demo-hud-show {from{opacity:0;transform:translateX(8px) scale(.96)}to{opacity:1;transform:none}}
/* The original album owns its full-size background, inside the rounded stage. */
.demo-photo-scene {position:absolute; inset:0; display:grid; place-items:center; grid-template:100%/100%; transform:translateZ(0)}
.demo.original:not(:has(>.scene)) .demo-photo-scene {background:inherit}
`,ry=`export type Entry = {
  id: string
  title: string
  name: string
  demo: string
  group: string
  section: string
  text: string
  en: string
  intro: string
  range?: string
  flag?: string
  pick?: string
}
export const entries: Entry[] = []
export const sections = ['通用组件', '业务演示']
const add = (section: number, group: string, rows: string) => {
  for (const line of rows.trim().split('\\n')) {
    const [id, title, name, demo, text, en, intro, flag, range, pick] = line.split('|')
    entries.push({
      id,
      title,
      name,
      demo,
      text: text.replaceAll('\\\\n', '\\n'),
      en: en.replaceAll('\\\\n', '\\n'),
      intro,
      group,
      section: sections[section],
      flag,
      range,
      pick
    })
  }
}
add(
  0,
  '基础组件',
  \`
action-button|按钮|Button|Action|确认|Confirm|默认并排显示取消和确认操作。|禁用按钮||默认,按下,禁用,长文案,热区标注,四态对照,次要,危险
album-add-button|添加照片按钮|AlbumAddButton|AlbumAdd|添加照片|Add photo|点击收纳态按钮展开，再点击选择照片。只显示数量，文件留在本机。|收纳状态
party-lobby-actions|大厅操作按钮|PartyAction|LobbyActions|创建|Create|返回、浏览历史或创建新派对。|禁用按钮
sidebar-icon-button|侧边栏图标按钮|SidebarIconButton|SideButton|更多操作|More Options|对照侧边栏的返回、更多操作和移除成员按钮。|禁用按钮||全部,更多,返回,移除,关闭
home-primary-button|首页主功能按钮|HomePrimaryButton|Home|离开|Leave|用图标和文字标记首页的主要入口。|禁用按钮
close-button|关闭按钮|CloseButton|Close|关闭|Close|收起当前浮层，保留下方页面的操作上下文。|禁用按钮
process-pill|流程操作按钮|ProcessButton|Pill|继续|Continue|用于继续登录、注册等分步流程，可切换禁用状态。|禁用按钮
process-provider|第三方登录按钮|ProviderButton|Provider|使用 Apple 登录|Sign in with Apple|对照 Apple 与 Google 登录按钮，点击仅在当前页面反馈。|禁用按钮
glass|玻璃面板|LiquidGlassPanel|Glass|山色入窗|Through the hills|切换玻璃材质，观察光线在边缘的折射与色散。关闭液态玻璃可对照磨砂效果。|背景采样
\`
)
add(
  0,
  '反馈与弹窗',
  \`
confirmation|确认弹窗|Dialog|Confirm|确认执行此操作？|Confirm action|需要用户在继续和取消之间作出选择时使用。
confirmation-three|三按钮确认|ThreeActionDialog|Confirm|离开当前游戏？|Leave the game?|在继续、返回首页和退出登录之间做选择。
confirmation-two-line|双行标题|Dialog|Confirm|确定将“Chick Rick”移出这场派对吗？|Remove “Chick Rick” from the party?|用较长的标题检查自动换行与两行间距。
confirmation-single-line-body|标题与单行正文|Dialog|Confirm|退出登录？|Log Out?|用简短正文说明操作的后果。
confirmation-multiline-body|标题与多行正文|Dialog|Confirm|删除账号前|Before You Delete？|预览包含多行补充说明的确认弹窗。
confirmation-connection-lost|连接中断|Dialog|Confirm|连接中断|Connection Lost|展示连接异常，用户可选择退出或重试。
confirmation-retry|退出派对与重试|Dialog|Confirm|退出派对？|Leave the party?|第一次离开会模拟失败，再次点击可重试。
status-artwork|状态插图|StatusArtwork|Artwork|警示|Warning|用图形补充状态提示，文字同时提供可读信息。||插图尺寸
toast-text|文字提示|Toast|Notice|+50 金币|+50 Coins|在操作后短暂展示反馈，不打断用户当前流程。
toast-icon|图标提示|Toast|Notice|+50 金币|+50 Coins|在提示前附加图标，强调操作结果。
toast-undo|撤销提示|Toast|Notice|+50 金币|+50 Coins|在短暂提示中提供一次反向操作。
toast-friend-request|好友申请|Toast|Notice|向你发来了好友申请。|sent you a friend request.|可直接回应的轻量好友申请。
toast-friend-request-media|带媒体的好友申请|Toast|Notice|向你发来了好友申请。|sent you a friend request.|在通知内预览图片并处理邀请。|||空白配图,填充示例配图
toast-room-invitation|房间邀请|Toast|Notice|邀请你加入房间。|invited you to join the room.|在通知内接受或忽略房间邀请。
loading-one-line|单行加载提示|LoadingScene|Loading|Glo 喜欢叫别人「亲爱的」。|Glo loves calling people “darling.”|用单行提示配合加载进度。|加载失败|进度|自动播放,手动进度,模拟超时
loading-two-lines|双行加载提示|LoadingScene|Loading|未知之海偶尔会在退潮时\\\\n留下一首只写了一半的诗。|The Unknown Sea sometimes leaves\\\\nhalf a poem at low tide.|在进度条旁增加一行补充说明。|加载失败|进度|自动播放,手动进度,模拟超时
loading-no-copy|无文案加载|LoadingScene|Loading|加载|Loading|仅保留进度和插图，查看最简加载样式。|加载失败|进度|自动播放,手动进度,模拟超时
\`
)
add(
  0,
  '切换与选择',
  \`
liquid-glass-switch|液态玻璃开关|LiquidGlassSwitch|Toggle|显示网络延迟|Show Network Latency|点击切换，按住滑块拖动可观察动态透镜。液态玻璃控制外层面板。|初始开启
segmented-tabs|分段标签|SegmentedTabs|Tabs|使用条款|Terms of Use|按住标签并左右拖动，观察文字折射。松手切换文档。
selection-ring|容器选中态|SelectionRing|Select|选择风景|Select view|通过外圈标识选中项，试试键盘左右方向键。||初始选中
\`
)
add(
  0,
  '侧边栏',
  \`
member-avatar|成员头像|MemberAvatar|Avatar|Chick Rick|Chick Rick|在列表和卡片里展示成员的形象。|大尺寸||尺寸对照,小熊,白猫,狐狸,小狗
compact-sidebar-member-list|成员列表|MemberSidebar|Members|首页成员|Home members|查看成员、打开更多操作或左滑移除。|||右侧,左侧
compact-sidebar-member-grid|成员网格|MemberSidebar|Members|首页成员|Home members|使用网格排列头像，提高可见成员数量。|||右侧,左侧
compact-sidebar-settings|设置侧边栏|SettingsSidebar|Settings|面板标题|Panel Title|将开关和二级导航按功能分组。|||右侧,左侧
\`
)
add(
  0,
  '登录与注册',
  \`
process-input|输入框|ProcessInput|Input|||输入邮箱地址，点击发送图标或回车提交。示例不会发送邮件。|提交中
process-code-field|验证码输入格|CodeField|Code|||点击数字格进入输入状态，支持输入和粘贴。|错误状态
process-consent|协议勾选框|AgreementCheckbox|Consent|Pookie|Pookie|在登录前展示协议及独立的确认选项。|初始勾选
\`
)
add(
  0,
  '派对',
  \`
party-lobby-tabs|大厅标签|PartyTabs|PartyTabsDemo|大厅|Lobby|在大厅和我的派对之间切换。
party-room-badges|状态标签|PartyBadge|Badges|等待中|Waiting|用颜色和短文本区分派对房状态，适用于大厅卡片和历史列表。|||全部状态,等待中,进行中,我创建的,收到邀请,最近加入,私密
party-room-indicators|房间指标|RoomCapacity|Indicators|房间人数|Capacity|用容量与信号强度快速传达房间状况。|弱信号|在线人数
\`
)
add(
  0,
  '照片与媒体',
  \`
photo-thumbnail|照片缩略图|PhotoThumbnail|Thumbnail|照片|Photo|点击照片切换选中边框。|初始选中||照片组,晴空,落日,森林,夜色
photo-print|可翻面照片|PhotoPrint|Print|露营自拍|Camp Selfie|点击照片翻转，查看拍摄地点和日期。|开启动画||露营,晴空,落日,森林,夜色
photo-frame-wheel|相框样式滚轮|PhotoFrameWheel|Wheel|相框|Frame|上下滚动、拖动或点选相框。也可使用方向键切换。|开启动画
\`
)
add(
  1,
  '首页与交互',
  \`
home-layout-profile|个人资料入口|ProfileCard|Account|Robert.|Robert.|编辑昵称、复制 ID 或制作形象。关闭后可从头像重新打开。||形象编号
home-layout-shortcuts|快捷功能|Shortcuts|Menu|快捷功能|Shortcuts|衣橱、音乐、相册、设置和更多功能。|收起功能
home-layout-primary|主功能|HomeActions|Menu|派对|Party|公寓和派对的主入口。|收起功能
home-layout-utilities|辅助功能|Utilities|Menu|辅助功能|Utilities|拍照和管理首页成员。|收起功能
home-layout-phone|手机|PhoneEntry|Phone|手机|Phone|查看手机边框、时钟和壁纸，点击手机触发入口事件。
feature-menu-trigger|四点入口|MenuTrigger|Menu|更多功能|More|点击四点入口，查看展开和收起状态。
feature-shortcut-tile|功能图标|ShortcutTile|Menu|音乐|Music|点击音乐图标切换选中状态。
home-layout|首页功能布局|HomeLayout|Menu|派对|Party|拖动旋转客厅。点击头像查看名片，点击角色名称选择状态。|收起功能||客厅场景,只看界面
feature-menu|四点功能菜单|FeatureMenu|Menu|功能菜单|Feature menu|长按 350 ms 拖动排序，或按 Shift + Enter 跨组移动。按 Esc 可取消拖动或收起菜单。
nearby-interactions|附近交互选项|NearbyActions|Menu|查看|View|附近可用的操作依次出现。|收起选项||全部,查看,坐下,进入,放烟花,吃零食,躺下
status-picker-motion|状态二级选择|StatusPicker|Menu|选择状态|Status|点击 Teddy 的名字，按住轮盘预览，松手后确认状态。
user-card-portrait|名片肖像|Portrait|Pass|Robert.|Robert.|查看肖像在名片中的裁切和圆角。
user-card-name|昵称|Nickname|Pass|Robert.|Robert.|点击铅笔编辑昵称，最多 18 个字符。回车保存，Esc 取消。
user-card-id|名片 ID|Identity|Pass|6EEKBNNJW4|6EEKBNNJW4|点击复制图标复制名片编号。
user-card-avatar-action|形象操作|AvatarAction|Pass|制作形象|Create avatar|对照本人的制作形象和访客的添加好友操作。
user-card|我的名片|ProfileCard|Pass|Robert.|Robert.|编辑自己的名片、复制 ID 或制作形象。
user-card-edit|编辑昵称|ProfileCard|Pass|Robert.|Robert.|在名片上编辑昵称。回车保存，Esc 取消。
user-card-visitor|访客视角|VisitorCard|Pass|Robertbbbbbbbbbb|Robertbbbbbbbbbb|查看访客名片，发送好友申请或打开更多操作。
user-card-visitor-more|访客操作|VisitorMenu|Pass|Robert.|Robert.|举报需要选择原因，屏蔽可以直接确认。操作仅在本地演示。
\`
)
add(
  1,
  '相册与照片墙',
  \`
album-viewer-flow|从房间打开相册|AlbumViewer|Wall|相册|Album|从房间右上角打开相册，选择照片并翻面查看详情。
photo-wall-flow|照片墙流程|PhotoWall|Wall|照片墙|Photo wall|在房间里选择照片，裁剪、装框并挂上墙。
photo-wall-crop|裁剪与选框|PhotoCrop|Wall|裁剪与选框|Crop and frame|拖动照片调整位置，缩放画面并滚动选择相框。
photo-wall-edit|编辑墙上照片|WallEditor|Wall|编辑照片|Edit photo|移动、缩放或取下墙上的照片。
album-add-scroll|相册|Album|Album|相册|Album|首张照片自动展开。纵向滚动会收起添加按钮，回到顶部仍保持收起。点击按钮可展开。
album-details|相册与照片详情|PhotoDetails|Album|相册|Album|在照片下方翻面、删除或保存原片。|模拟保存失败
vertical-scrollbar|液态玻璃滚动条|Scrollbar|Album|相册|Album|在相册中滚动或拖动滑块。列表边缘的渐隐提示剩余内容。
\`
)
const login = [
  ['entry', '登录入口'],
  ['email', '邮箱 · 空白'],
  ['email-focus', '邮箱 · 唤起键盘'],
  ['email-typing', '邮箱 · 输入中'],
  ['email-ready', '邮箱 · 可继续'],
  ['code', '验证码 · 空白'],
  ['code-focus', '验证码 · 唤起键盘'],
  ['code-typing', '验证码 · 输入中'],
  ['code-error', '验证码 · 验证错误']
]
add(
  1,
  '登录与注册',
  login
    .map(
      ([id, title]) =>
        \`process-login-\${id}|\${title}|LoginDialog|Login|Pookie|Pookie|可体验完整登录流程，也可直接预览邮箱和验证码步骤。输入 654321 通过验证，123456 可查看错误。演示不会发送邮件。\`
    )
    .join('\\n')
)
add(
  1,
  '派对与历史',
  \`
party-room-card|派对房卡片|PartyRoomCard|Room|草坪派对|Lawn Party|将封面、房主、状态和人数聚合成可点击的房间入口。||在线人数|等待中,进行中,私密
party-lobby|派对大厅|Lobby|Lobby|大厅|Lobby|浏览房间，长按标题栏可将面板拖到另一侧。
party-lobby-refresh|下拉刷新|PullToRefresh|Lobby|大厅|Lobby|在大厅顶部向下拉动至少 36 px，松开刷新。可模拟失败并重试。
party-my-parties|我的派对|MyParties|Lobby|我的派对|My parties|查看个人派对、私密标记和房间容量。|显示倒计时
party-lobby-countdown|解散倒计时|Countdown|Lobby|我的派对|My parties|空房间的倒计时从 5:00 开始，归零后停止。|显示倒计时|剩余秒数
party-history|历史派对|PartyHistory|Lobby|全部|All|按参与方式筛选。返回后保留原来的标签和滚动位置。
party-history-created|我创建的|CreatedParties|Lobby|我创建的|Created|筛选自己创建的房间。
party-history-invites|收到邀请|Invitations|Lobby|收到邀请|Invited|筛选通过邀请加入的房间。
\`
)
export const findEntry = (id: string) => entries.find((x) => x.id === id)
export type Config = {
  id: string
  text: string
  en: boolean
  theme: 'dark' | 'light'
  flag: boolean
  value: number
  pick: number
  art: string
  assets: Record<string, string>
  paragraphs: string[]
  glass: boolean
  inspect: boolean
  stripes: boolean
  color?: boolean
  login?: {
    step: 'email' | 'code'
    email?: string
    consent?: boolean
    code?: string
    invalid?: boolean
    editing?: boolean
  }
  refreshAttempt?: { distance: number; fail?: boolean }
  restartTimer?: number
  scrollDemo?: number
}
export const ranges: Record<string, number[]> = {
  在线人数: [1, 30, 3],
  形象编号: [1, 4, 1],
  字号: [14, 44, 24],
  进度: [0, 100, 64],
  初始选中: [1, 3, 1],
  插图尺寸: [32, 98, 46],
  列表长度: [5, 24, 10],
  图标尺寸: [24, 50, 38],
  照片数量: [4, 16, 8],
  剩余秒数: [0, 300, 300],
  间距: [4, 32, 12, 4],
  热区: [24, 62, 44],
  时长: [100, 1400, 420, 20],
  色相: [0, 360, 225]
}
function loginInitial(id: string): Config['login'] {
  const code = id.startsWith('process-login-code')
  const typing = id.endsWith('-typing')
  const ready = id.endsWith('-ready')
  const error = id.endsWith('-error')
  return {
    step: code ? 'code' : 'email',
    email: code || ready ? '1234567890@123.com' : typing ? '12345678@123.com' : undefined,
    consent: ready || code || undefined,
    code: error || (code && typing) ? '123456' : undefined,
    invalid: error || undefined,
    editing: typing || id.endsWith('-focus') || undefined
  }
}

export const initial = (item: Entry): Config => ({
  id: item.id,
  login: item.demo === 'Login' ? loginInitial(item.id) : undefined,
  text: item.text,
  en: false,
  theme: 'light',
  flag:
    item.id === 'party-lobby-countdown' ||
    item.demo === 'Confirm' ||
    ['初始选中', '背景采样'].includes(item.flag ?? ''),
  glass: item.demo === 'Glass',
  stripes: true,
  inspect: false,
  assets: {},
  paragraphs: [],
  value: ranges[item.range ?? '']?.[2] ?? 1,
  pick: 0,
  art: './art/'
})
export const buttonKinds: Record<string, string> = {
  'action-button': 'pair',
  'album-add-button': 'album-add',
  'party-lobby-actions': 'party',
  'sidebar-icon-button': 'sidebar',
  'home-primary-button': 'home',
  'close-button': 'close',
  'process-pill': 'process',
  'process-provider': 'provider'
}
// Group initial states of the same flow without breaking deep links.
const variants = (demo: string) => entries.filter((x) => x.demo === demo).map((x) => x.id)
const families = [
  ['按钮', ...Object.keys(buttonKinds)],
  ['确认弹窗', ...variants('Confirm')],
  ['轻提示', ...variants('Notice')],
  ['加载页', ...variants('Loading')],
  ['成员侧边栏', ...variants('Members')],
  ['登录弹窗', ...variants('Login')],
  [
    '首页布局',
    'home-layout',
    'status-picker-motion',
    'home-layout-shortcuts',
    'home-layout-primary',
    'home-layout-utilities'
  ],
  ['功能菜单', 'feature-menu', 'feature-menu-trigger', 'feature-shortcut-tile'],
  [
    '个人名片',
    'home-layout-profile',
    'user-card',
    'user-card-edit',
    'user-card-visitor',
    'user-card-visitor-more',
    'user-card-portrait',
    'user-card-name',
    'user-card-id',
    'user-card-avatar-action'
  ],
  ['相册', 'album-add-scroll', 'album-details', 'vertical-scrollbar', 'album-viewer-flow'],
  ['照片墙', 'photo-wall-flow', 'photo-wall-crop', 'photo-wall-edit'],
  ['派对大厅', 'party-lobby', 'party-lobby-refresh', 'party-my-parties', 'party-lobby-countdown'],
  ['历史派对', 'party-history', 'party-history-created', 'party-history-invites']
]
const familiesById = new Map(
  families.flatMap(([title, ...ids]) => {
    const members = ids.map((id) => findEntry(id)!)
    return ids.map((id) => [id, { title, members }] as const)
  })
)
export const family = (item: Entry) => familiesById.get(item.id)
export const mainEntry = (item: Entry) => family(item)?.members[0] ?? item
export const displayTitle = (item: Entry) => family(item)?.title ?? item.title
export const resultTitle = (item: Entry) => (item === mainEntry(item) ? displayTitle(item) : item.title)

export function displayName(item: Entry) {
  return buttonKinds[item.id] ? 'PlaygroundButton' : item.name
}

export const directory = entries.filter((item) => mainEntry(item) === item)
export const usesPlayground = (item: Entry) =>
  !['Menu', 'Pass', 'Album', 'Wall', 'Lobby'].includes(item.demo)
export const previewColor = (item: Entry, p: Config) =>
  !p.inspect && (p.color ?? (item.demo === 'Glass' || (p.glass && item.demo !== 'Wall')))
export const hasLiquid = (item: Entry) =>
  [
    'Album',
    'Wall',
    'Glass',
    'Toggle',
    'Tabs',
    'Confirm',
    'Notice',
    'Settings',
    'Members',
    'Login'
  ].includes(item.demo)
// Search by public component or exact preset before falling back to descriptive text.
const aliases: Record<string, string> = {
  'process-login-entry': '登录流程',
  'process-input': '带发送按钮的输入框',
  glass: '玻璃材质',
  'album-viewer-flow': '打开相册查看照片'
}
const terms = new Map(
  entries.map((item) => {
    const names = [item.id, item.title, item.name, buttonKinds[item.id], aliases[item.id]]
    if (mainEntry(item) === item) names.push(displayTitle(item), displayName(item))
    return [item, names.filter(Boolean).map((term) => term.toLowerCase())]
  })
)

export function directoryResults(items: Entry[], q: string) {
  const query = q.trim().toLowerCase().replace(/^#/, '')
  if (!query) return items
  const exact: Entry[] = [],
    prefix: Entry[] = [],
    partial: Entry[] = [],
    related: Entry[] = []
  for (const item of items) {
    const members = family(item)?.members ?? [item]
    const byName = members.find((x) => terms.get(x)!.includes(query))
    if (byName) {
      exact.push(byName)
      continue
    }
    const start = members.find((x) => terms.get(x)!.some((term) => term.startsWith(query)))
    if (start) {
      prefix.push(start)
      continue
    }
    const part = members.find((x) => terms.get(x)!.some((term) => term.includes(query)))
    if (part) {
      partial.push(part)
      continue
    }
    const context = members.find((x) =>
      [x.group, x.section, x.intro].some((term) => term.toLowerCase().includes(query))
    )
    if (context) related.push(context)
  }
  if (exact.length) return exact
  return prefix.length || partial.length ? [...prefix, ...partial] : related
}
`,As="https://github.com/liuwentao1314/zoooo-ui",Ms="https://liuwentao1314.github.io/zoooo-ui/",Ry=["React","Unreal Engine","React Native","Flutter"],fy=["等待中","进行中","我创建的","收到邀请","最近加入","私密"],dy=["Waiting","Playing","Created","Invites","Recent","Private"],kt=c=>JSON.stringify(c),my=["#6BF26E","#FDC651","#74C7FF","#FFACD2","#DEDEE0","#536283"],lm=Object.assign({"./scenes/Album.css":Wg,"./scenes/Album.tsx":Fg,"./scenes/Dock.css":Pg,"./scenes/Dock.tsx":Ig,"./scenes/Lobby.css":ey,"./scenes/Lobby.tsx":ty,"./scenes/Menu.css":ny,"./scenes/Menu.tsx":ay,"./scenes/Pass.css":ly,"./scenes/Pass.tsx":iy,"./scenes/Wall.css":oy,"./scenes/Wall.tsx":uy});function py(c,m){const M=ze=>lm["./scenes/"+ze]||"",r=c.demo==="Menu",z=M(c.demo+".tsx")+(r?`
`+M("Lobby.tsx").replace("import * as React from 'react'",""):""),R=z.includes("from './Dock'"),N=R?M("Dock.tsx").replace("import * as React from 'react'",""):"",O=z.replace(/^import .*from ['"]\.\.?\/.*$/gm,""),A=ry.match(/export type Config = \{[\s\S]*?\n\}/)[0],x=JSON.stringify({...m,art:Ms+"art/",assets:{},paragraphs:[],scrollDemo:void 0,restartTimer:void 0,refreshAttempt:void 0},null,2),U=em(c,m),D=m.glass||U,Q="@scope (.zui-example) { * {box-sizing:border-box} p{margin:0} "+(am+(R?M("Dock.css"):"")+M(c.demo+".css")+(r?M("Lobby.css"):""))+"}",Z="<"+c.demo+" {...settings}/>",ce=m.glass?"<LiquidGlassProvider source={scene}>"+Z+"</LiquidGlassProvider>":Z;return`import '@zoooo/react/styles.css'
${m.glass?"import { LiquidGlassProvider } from '@zoooo/react'":""}
${O}
${N}
${A}
const settings:Config = ${x}
export default function Demo() {
 ${D?`const scene = React.useRef<HTMLCanvasElement>(null)
 React.useLayoutEffect(()=>paintScene(scene.current!, ${U}, ${m.stripes}),[])`:""}
 return <div className="zui-example">
   <style>{previewStyles}</style>
   <div className="demo original" data-zui-stage="" data-palette="${m.theme}" data-theme="light" style={{width:874,height:402,position:'relative'}}>
   ${D?'<canvas ref={scene} className="scene" width={1280} height={760} aria-hidden="true" />':""}
   ${ce}
   </div>
 </div>
}
${D?nm:""}
const previewStyles=${kt(Q)}`}function hy(c,m){if(lm["./scenes/"+c.demo+".tsx"])return py(c,m);const M=El.indexOf("export function "+c.demo+"(");if(M===-1)throw new Error(c.id);const r=El.slice(El.indexOf("{",M)+1,El.indexOf(`
}`,M)),z=Array.from(El.matchAll(/import \{([^}]+)\} from '([^']+)'/g),([,Z,ce])=>{if(ce.startsWith("."))return"";const ze=Z.split(",").filter(we=>we.trim()).map(we=>we.trim()).filter(we=>new RegExp("\\b"+we+"\\b").test(r));return ze.length?`import { ${ze.join(", ")} } from '${ce}'
`:""}).join(""),N=`{
  const p = {
${Object.entries({...m,art:Ms+"art/",assets:{},paragraphs:[]}).filter(([Z])=>new RegExp("\\bp\\."+Z+"\\b").test(r)).map(([Z,ce])=>{const ze=Z==="theme"?" as 'light' | 'dark'":Z==="login"?" as const":Z==="assets"?" as Record<string, string>":Z==="paragraphs"?" as string[]":"";return`    ${Z}: ${JSON.stringify(ce)}${ze}`}).join(`,
`)}
  }${r}
}`,O=z+`import '@zoooo/react/styles.css'
`,A=em(c,m),x=A||m.glass||c.demo==="Glass",D="@scope (.zui-example) { * {box-sizing:border-box} p {margin:0} "+(am+(r.includes("demo-")||r.includes("control-samples")?cy:""))+"}",X=x?'<canvas ref={scene} className="scene" width={1280} height={760} aria-hidden="true" />':"",Q=m.glass?"<LiquidGlassProvider source={scene}><Content /></LiquidGlassProvider>":"<Content />";return`${O}${x?`import * as React from 'react'
`:""}${m.glass?`import { LiquidGlassProvider } from '@zoooo/react'
`:""}
function Content() ${N}

export default function Demo() {${x?`
  const scene = React.useRef<HTMLCanvasElement>(null)
  React.useLayoutEffect(() => paintScene(scene.current!, ${A}, ${m.stripes}), [])`:""}
  return (
    <div className="zui-example">
      <style>{previewStyles}</style>
      <div className="demo${c.demo==="Glass"?"":" original"}" data-zui-stage="" data-theme="light"
        data-palette="${m.theme}" style={{height:402}}>
        ${X}
        ${Q}
      </div>
    </div>
  )
}
${x?`
`+nm.replace("export function paintScene","function paintScene"):""}
${c.demo==="Toggle"?sy.replaceAll("export function","function"):""}
const previewStyles = ${kt(D)}`}function Ny(c,m){const M=m.en?"en-US":"zh-CN",r="{"+kt(m.text)+"}";if(m.login){if(m.glass)return;const A=Object.entries(m.login).filter(([,x])=>x!==void 0).map(([x,U])=>x+": "+JSON.stringify(U)).join(`,
          `);return`import { LoginDialog, type LoginDialogProps } from '@zoooo/react'
import '@zoooo/react/styles.css'

type Actions = Pick<LoginDialogProps,
  'onRequestCode' | 'verify' | 'onVerified' | 'onDismiss' | 'onDocument'>

export default function Demo(actions: Actions) {
  return (
    <div style={{ position: 'relative', height: 402 }}>
      <LoginDialog
        {...actions}
        brand=${r}
        language="${M}"
        theme="${m.theme}"
        initial={{
          ${A}
        }}
      />
    </div>
  )
}`}const z=$i[c.id];if(!z)return;const R=[`kind="${z}"`,`theme="${m.theme}"`];(m.flag&&z!=="album-add"&&z!=="provider"||z==="pair"&&m.pick===2)&&R.push("disabled");const N='onClick={() => console.log("click")}';let O="";switch(z){case"pair":if(m.pick>=5)return;m.pick===1&&R.push("pressed"),m.pick===4&&R.push("hit"),R.push(`cancel="${m.en?"Cancel":"取消"}"`,"confirm="+r,'onCancel={() => console.log("cancel")}','onConfirm={() => console.log("confirm")}');break;case"album-add":O=`  const [compact, setCompact] = useState(${m.flag})
`,R.push(`language="${M}"`,"compact={compact}","onExpand={() => setCompact(false)}",'onAdd={() => console.log("add")}');break;case"sidebar":R.push(`action="${["more","more","back","remove","close"][m.pick]}"`,"label="+r,`icon="${["…","…","‹","−","×"][m.pick]}"`,N);break;case"party":R.push('action="create"',"label="+r,N);break;case"process":R.push("children="+r,N);break;case"provider":if(m.flag)return;R.push("label="+r,'icon="A"',N);break;case"home":R.push("label="+r,'icon="◧"',N);break;case"close":R.push("label="+r,N);break}return`${O?`import { useState } from 'react'
`:""}import { PlaygroundButton } from '@zoooo/react'
import '@zoooo/react/styles.css'

export default function Demo() {
${O}  return (
    <PlaygroundButton
      ${R.join(`
      `)}
    />
  )
}`}function gy(c,m){const M=kt(m.text),r=m.glass?"glass":"solid";if(c.demo==="Action"&&!m.flag)return`import { Button, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Button.show({
  text: ${M},
  type: '${m.pick===6?"secondary":m.pick===7?"destructive":"primary"}',
  onPress: () => Button.hide()
})`;if(c.demo==="Confirm"&&m.id!=="confirmation-three")return`import { Dialog, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Dialog.show({
  title: ${M},
  material: '${r}',
  actions: [
    { text: '${m.en?"Cancel":"取消"}' },
    { text: '${m.en?"Confirm":"确认"}', type: 'primary' }
  ]
})`;if(c.demo==="Glass")return`import { Panel } from '@zoooo/ue'

Panel.show({ title: ${M}, material: '${r}' })`}function ky(c,m,M){if(!M)return{lang:"tsx",kind:"React · TSX",text:hy(c,m)};const r=M===1&&gy(c,m);if(r)return{lang:"typescript",kind:"UE SDK · TypeScript",text:r};const z=c.demo,R=["Action","Pill","Provider","Close","Home","SideButton","LobbyActions","AlbumAdd","Phone"].includes(z),N=["Toggle","Consent"].includes(z),O=["Input","Code","Login"].includes(z)||m.id==="user-card-name",A=["Thumbnail","Avatar","Print","Account","Wall","Select","Pass","Room"].includes(z),x=[...m.en?dy:fy];x[Math.max(m.pick-1,0)]=m.text;const U=x.map((ue,le)=>({label:ue,bg:my[le],fg:le===5?"#FFFFFF":"#121421"})).filter((ue,le)=>!m.pick||le===m.pick-1),D=m.en?["Cancel","Confirm","Discard"]:["取消","确认","放弃"],X=z==="Confirm";m.id!=="confirmation-three"&&D.pop();const Q=z==="Members"||z==="Settings"||z==="Album"||z==="Lobby"||z==="Tabs"||z==="PartyTabsDemo"||z==="Menu",Z=z==="Members"?["Momo","Robin","Timo","Charlie"]:z==="Settings"?m.en?["Music","Notifications"]:["背景音乐","消息提醒"]:z==="Album"?Array.from({length:9},(ue,le)=>m.text+" "+(le+1)):z==="Tabs"?[m.en?"Privacy":"隐私政策"]:z==="Menu"?m.en?["Wardrobe","Music","Album","Settings"]:["衣橱","音乐","相册","设置"]:m.en?["My parties","History"]:["我的派对","历史派对"],ce=m.theme==="dark",ze=ce?"#F6F7FE":"#1B1D24",we=ce?"#303448":"#EDF1F8",ot=m.flag&&c.flag?.includes("禁用")===!0,je=Ms+"art/"+(["Avatar","Account","Pass"].includes(z)?"pal":"bay")+(c.range==="形象编号"?m.value-1:m.pick)%4+".png",ae=z==="Indicators"?m.text+" "+m.value+"/30":m.text;if(M===1){const ue=Y=>`FText::FromString(TEXT(${kt(Y)}))`,le=Y=>`SNew(STextBlock).Text(${ue(Y)})`,Re=Y=>`SNew(SButton).Text(${ue(Y)}).IsEnabled(${!ot})`,We=Y=>`SNew(SVerticalBox)
`+Y.map(fe=>`    + SVerticalBox::Slot().AutoHeight().Padding(4) [ ${fe} ]`).join(`
`),Ye=Y=>`FLinearColor::FromSRGBColor(FColor::FromHex(TEXT("${Y.slice(1)}")))`,Ce=Y=>`SNew(SBorder)
        .BorderImage(FCoreStyle::Get().GetBrush("WhiteBrush"))
        .BorderBackgroundColor(${Ye(Y.bg)})
        .Padding(FMargin(8,4))
        [ ${le(Y.label)}.ColorAndOpacity(${Ye(Y.fg)}) ]`,w=z==="Badges"?We(U.map(Ce)):X?We([le(ae),...D.map(Re)]):R?Re(ae):N?`SNew(SCheckBox).IsChecked(ECheckBoxState::${m.flag?"Checked":"Unchecked"}) [ ${le(ae)} ]`:O?`SNew(SEditableTextBox).Text(${ue(ae)})`:z==="Loading"?We([le(ae),`SNew(SProgressBar).Percent(TOptional<float>(${(m.value/100).toFixed(2)}f))`]):Q?We([le(ae),...Z.map(Re)]):A?We(["SNew(SImage).Image(ImageBrush)",le(ae)]):`SNew(SBorder).Padding(12).BorderBackgroundColor(${Ye(we)}) [ ${le(ae)}.ColorAndOpacity(${Ye(ze)}) ]`;return{lang:"cpp",kind:"Slate · C++",text:`${Object.entries({SBorder:"Widgets/Layout/SBorder.h",SButton:"Widgets/Input/SButton.h",SCheckBox:"Widgets/Input/SCheckBox.h",SEditableTextBox:"Widgets/Input/SEditableTextBox.h",SImage:"Widgets/Images/SImage.h",SProgressBar:"Widgets/Notifications/SProgressBar.h",STextBlock:"Widgets/Text/STextBlock.h",SVerticalBox:"Widgets/SBoxPanel.h",FCoreStyle:"Styling/CoreStyle.h"}).filter(([Y])=>w.includes(Y)).map(([,Y])=>Y).map(Y=>'#include "'+Y+'"').join(`
`)}

TSharedRef<SWidget> Make${c.name}(${A?"const FSlateBrush* ImageBrush":""})
{
    return ${w};
}`}}if(M===2){const ue=Ce=>`<Pressable disabled={${ot}} onPress={() => setValue(${kt(Ce)})}
        style={{ padding: 12, borderRadius: 24, backgroundColor: '#365CFF', opacity: ${ot?.5:1} }}>
        <Text style={{color:'white'}}>{${kt(Ce)}}</Text>
      </Pressable>`,le=`<Text style={{color:'${ze}', fontSize:${c.range==="字号"?m.value:16}}}>{${kt(ae)}}</Text>`,Re=z==="Badges"?U.map(Ce=>`<Text style={{color:'${Ce.fg}',backgroundColor:'${Ce.bg}',
        borderRadius:11, paddingVertical:4, paddingHorizontal:8, overflow:'hidden'}}>
        {${kt(Ce.label)}}
      </Text>`).join(`
      `):N?`${le}
      <Switch value={checked} onValueChange={setChecked}/>`:O?`<TextInput defaultValue={${kt(ae)}} style={{padding:12,color:'${ze}',backgroundColor:'${we}'}}
        keyboardType="${z==="Code"?"number-pad":"default"}"/>`:R?ue(ae):X?`${le}
      ${D.map(ue).join(`
      `)}`:Q?`${le}
      <ScrollView style={{maxHeight:240}}>
        ${Z.map(ue).join(`
        `)}
      </ScrollView>`:A?`<Image source={{uri:'${je}'}} style={{width:160,height:120,borderRadius:18}}/>
      ${le}`:z==="Loading"?`${le}
      <View style={{width:180,height:5,backgroundColor:'#dde1ee'}}>
        <View style={{width:'${m.value}%',height:5,backgroundColor:'#345dff'}}/>
      </View>`:le,We=["View","Text","Switch","TextInput","Image","Pressable","ScrollView"].filter(Ce=>Ce==="View"||new RegExp("<"+Ce+"\\b").test(Re)),Ye=N?"  const [checked, setChecked] = useState("+m.flag+`)
`:R||X||Q?`  const [value, setValue] = useState('')
`:"";return{lang:"tsx",kind:"React Native · TSX",text:`import React${Ye?", { useState }":""} from 'react'
import { ${We.join(", ")} } from 'react-native'

export default function Demo() {
${Ye}  return (
    <View style={{gap:12, alignItems:'center', padding:18, borderRadius:22,
      backgroundColor:'${we}'${z==="Badges"?", flexDirection:'row', flexWrap:'wrap'":""}}}>
      ${Re}${R||X||Q?`
      <Text style={{color:'${ze}'}}>{value}</Text>`:""}
    </View>
  )
}`}}const Je=ue=>kt(ue).replaceAll("$","\\$"),Me=ue=>"Text("+Je(ue)+")",W=ue=>`TextButton(onPressed: ${ot?"null":"() => debugPrint("+Je(ue)+")"}, child: ${Me(ue)})`,He=ue=>ue.join(`,
        `),yt=z==="Badges"?`Wrap(spacing: 12, runSpacing: 8, children: [
        ${He(U.map(ue=>`Chip(backgroundColor: Color(0xFF${ue.bg.slice(1)}), label: Text(${Je(ue.label)}, style: TextStyle(color: Color(0xFF${ue.fg.slice(1)}))))`))}
      ])`:N?`SwitchListTile(title: ${Me(ae)}, value: checked,
        onChanged: (v) => setState(() => checked = v))`:R?W(ae):X?`AlertDialog(title: ${Me(ae)}, actions: [
        ${He(D.map(W))}
      ])`:O?`TextFormField(initialValue: ${Je(ae)}, keyboardType: TextInputType.${z==="Code"?"number":"text"})`:Q?`ListView(shrinkWrap: true, children: [
        ${He([Me(ae),...Z.map(W)])}
      ])`:A?`Column(mainAxisSize: MainAxisSize.min, children: [
        Image.network('${je}', width: 160, height: 120),
        ${Me(ae)}
      ])`:z==="Loading"?`Column(mainAxisSize: MainAxisSize.min, children: [
        ${Me(ae)}, LinearProgressIndicator(value: ${m.value/100})
      ])`:`Card(color: Color(0xFF${we.slice(1)}), child: Padding(
        padding: const EdgeInsets.all(16),
        child: Text(${Je(ae)}, style: TextStyle(color: Color(0xFF${ze.slice(1)}), fontSize: ${c.range==="字号"?m.value:16})),
      ))`;return{lang:"dart",kind:"Flutter · Dart",text:`import 'package:flutter/material.dart';

${N?`class Demo extends StatefulWidget {
  const Demo({super.key});
  @override
  State<Demo> createState() => _DemoState();
}

class _DemoState extends State<Demo> {
  bool checked = ${m.flag};`:`class Demo extends StatelessWidget {
  const Demo({super.key});`}

  @override
  Widget build(BuildContext context) {
    return ${yt};
  }
}`}}const yy=ve.lazy(()=>ws(()=>import("./GlassTile-dhEIzSNY.js"),__vite__mapDeps([0,1]),import.meta.url)),by=ve.lazy(()=>ws(()=>import("./Lab-UHX8o-IY.js"),__vite__mapDeps([2,1,3,4]),import.meta.url)),vy=ve.lazy(()=>ws(()=>import("./Start-BOUAsIn9.js"),__vite__mapDeps([5,3]),import.meta.url)),im=[["home","首页"],["components","组件"],["start","快速开始"]];function Xd(){const c=location.hash.slice(1).replace(/^(catalog|components)\//,"")||"home";return["design","colors","typography","layout","control-sizing","motion","acceptance"].includes(c)?(history.replaceState(history.state,"","#components"),"components"):c}function om(){return v.jsxs("a",{className:"brand",href:"#home",children:[v.jsx("img",{alt:"",src:"./z.svg",width:34}),"Zoooo UI"]})}function xy({close:c}){const m=ve.useRef(null),[M,r]=ve.useState(""),[z,R]=ve.useState(0),N=tm(Id,M);return ve.useEffect(()=>{m.current?.showModal()},[]),ve.useEffect(()=>{m.current?.querySelector(".picked")?.scrollIntoView({block:"nearest"})},[z]),v.jsx("dialog",{ref:m,className:"finder","aria-label":"搜索组件",onCancel:c,onClick:O=>{O.target===O.currentTarget&&c()},onKeyDown:O=>{["ArrowDown","ArrowUp"].includes(O.key)&&N.length&&(R((z+(O.key==="ArrowDown"?1:-1)+N.length)%N.length),O.preventDefault()),O.key==="Enter"&&N[z]&&(O.preventDefault(),location.hash=N[z].id,c())},children:v.jsxs("div",{children:[v.jsxs("label",{className:"find-input",children:[v.jsx(Cs,{size:20}),v.jsx("input",{autoFocus:!0,autoComplete:"off",value:M,onChange:O=>{r(O.target.value),R(0)},placeholder:"搜索组件、演示或示例 ID"}),v.jsx("button",{onClick:c,children:"Esc"})]}),v.jsxs("div",{className:"results",children:[N.map((O,A)=>v.jsxs("a",{className:A===z?"picked":"",href:"#"+O.id,onClick:c,onMouseMove:()=>R(A),children:[v.jsx(Jd,{size:16}),v.jsx("b",{children:Pd(O)})," ",v.jsx("small",{children:Es(O)}),v.jsx("span",{}),O.group]},O.id)),!N.length&&v.jsx("div",{className:"empty",children:"没有找到相关组件，试试「按钮」或「Party」"})]}),v.jsxs("div",{className:"keyline",children:["↑ ↓ 选择 ",v.jsx(ag,{size:13})," 进入"]})]})})}function Sy({active:c}){const[m,M]=ve.useState(()=>localStorage.getItem("zui-theme")==="dark"),[r,z]=ve.useState(!1),[R,N]=ve.useState(!1);return ve.useEffect(()=>{document.documentElement.dataset.mode=m?"dark":"light",localStorage.setItem("zui-theme",m?"dark":"light")},[m]),ve.useEffect(()=>{const O=A=>{(A.metaKey||A.ctrlKey)&&A.key.toLowerCase()==="k"&&(A.preventDefault(),z(x=>!x)),A.key==="Escape"&&N(!1)};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[]),v.jsx("header",{className:"topbar",children:v.jsxs("div",{className:"topinner",children:[v.jsx(om,{}),v.jsx("i",{className:"split"}),v.jsxs("button",{className:"find",onClick:()=>z(!0),"aria-label":"搜索组件",children:[v.jsx(Cs,{size:17}),v.jsx("span",{children:"搜索组件"}),v.jsxs("kbd",{children:[v.jsx(tg,{size:12})," K"]})]}),v.jsx("nav",{"data-open":R,children:im.map(([O,A])=>v.jsx("a",{"aria-current":c===O?"page":void 0,href:"#"+O,onClick:()=>N(!1),children:A},O))}),v.jsx("i",{className:"split"}),v.jsx("a",{href:As,target:"_blank",rel:"noreferrer","aria-label":"GitHub",className:"icon",children:v.jsx(cg,{size:21})}),v.jsx("button",{"aria-label":m?"浅色主题":"深色主题",title:"切换主题",className:"icon",onClick:()=>M(!m),children:m?v.jsx(Yg,{size:20}):v.jsx(Ag,{size:20})}),v.jsx("button",{"aria-label":"导航",className:"icon hamburger",onClick:()=>N(!R),children:R?v.jsx($d,{}):v.jsx(Tg,{})}),r&&v.jsx(xy,{close:()=>z(!1)})]})})}function wy(){return v.jsx("div",{className:"hero",children:v.jsxs("div",{className:"wrap hero-inner",children:[v.jsxs("div",{className:"pitch",children:[v.jsxs("a",{className:"release",href:As+"/releases/tag/v0.1.0",target:"_blank",rel:"noreferrer",children:[v.jsx("span",{children:"v0.1.0"})," 版本发布 ",v.jsx(Kd,{size:14,strokeWidth:2.3})]}),v.jsxs("h1",{children:["Zoooo ",v.jsx("span",{children:"UI"})]}),v.jsxs("p",{children:["面向多平台的交互组件库，在线预览、调节参数，",v.jsx("br",{className:"desktop"}),"一键复制各平台示例代码。"]}),v.jsxs("div",{className:"hero-actions",children:[v.jsxs("a",{className:"primary",href:"#start",children:["快速开始",v.jsx(Ji,{size:18})]}),v.jsxs("a",{href:"#components",children:[v.jsx(Jd,{size:18}),"浏览组件"]})]})]}),v.jsx("div",{className:"artwork",children:v.jsx("img",{src:"./art/hero.webp",alt:"",fetchPriority:"high"})})]})})}const Qd=["action-button","liquid-glass-switch","party-room-badges","confirmation","segmented-tabs","toast-text","member-avatar","glass","process-input","photo-print","party-room-card","compact-sidebar-settings"],Vd=["blue","green","orange","violet","blue","green","orange","violet"];function Ty({item:c}){const m=c.demo,M=(N=0)=>v.jsx("img",{className:"face",src:"./art/pal"+N+".svg",loading:"lazy",alt:""},N),r=(N=0)=>v.jsx("img",{className:"mini-photo",src:"./art/bay"+N+".svg",loading:"lazy",alt:""},N);if(["Action","Pill","Home","Provider","LobbyActions"].includes(m))return v.jsxs("div",{className:"mini-btn",children:[c.text,v.jsx(Rg,{className:"cursor",fill:"#1b273d",stroke:"white",size:33,strokeWidth:1.6})]});if(m==="Badges")return v.jsxs("div",{className:"mini-tags",children:[v.jsx("b",{children:"等待中"}),v.jsx("b",{children:"进行中"}),v.jsx("b",{children:"我创建的"})]});if(m==="Toggle")return v.jsx("div",{className:"mini-switch",children:v.jsx("span",{})});if(m==="Confirm"||m==="Login")return v.jsxs("div",{className:"mini-form",children:[v.jsx("i",{}),v.jsx("i",{}),v.jsxs("div",{children:[v.jsx("b",{}),v.jsx("b",{}),c.id==="confirmation-three"&&v.jsx("b",{})]})]});if(m==="Tabs"||m==="PartyTabsDemo")return v.jsxs("div",{className:"mini-tabs",children:[v.jsx("b",{children:c.text}),m==="Tabs"?"隐私政策":"我的派对"]});if(m==="Notice")return v.jsxs("div",{className:"mini-toast",children:[c.id!=="toast-text"&&v.jsx(Ih,{size:16,color:"#61e0a2"}),c.text]});if(["Members","Avatar","Account"].includes(m)||c.id==="user-card-portrait")return v.jsx("div",{className:"faces",children:[0,1,2].map(M)});if(m==="Thumbnail"||m==="Print"||m==="Room")return v.jsx("div",{className:"mini-print",children:r(m==="Room"?1:0)});if(m==="Glass")return v.jsx(ve.Suspense,{fallback:null,children:v.jsx(yy,{})});if(m==="Select"||m==="Album"||c.id.startsWith("photo-wall-")||m==="Wheel")return v.jsx("div",{className:"mini-set "+m,children:[0,1,2].map(r)});if(m==="Input"||m==="Code")return v.jsxs("div",{className:"mini-field",children:[c.text||(m==="Input"?"输入邮箱":"输入验证码"),v.jsx(Ji,{size:16})]});if(m==="Consent")return v.jsxs("div",{className:"mini-field",children:[v.jsx(Fh,{size:16}),"同意协议"]});if(m==="Loading")return v.jsx("div",{className:"mini-progress",children:v.jsx("i",{})});if(m==="Artwork")return v.jsx("img",{width:"60",alt:"",src:"./art/notice.svg"});if(c.id==="user-card-name")return v.jsx("b",{style:{fontSize:40,color:"#3950cd"},children:"Aa"});const R={"home-layout-shortcuts":ug,"home-layout":mg,"nearby-interactions":kg,"party-history":fg}[c.id]||{AlbumAdd:yg,Settings:Dg,SideButton:ig,Menu:Sg,Close:$d,Lobby:Bg,Phone:zg,Wall:vg,Pass:hg,Indicators:Ug}[m]||qg;return v.jsx("div",{className:"mini-icon",children:v.jsx(R,{size:29})})}function Cy({page:c}){const m=c==="home",[M,r]=ve.useState("全部"),[z,R]=ve.useState(""),N=tm([...Qd.map(A=>zs(A)),...Id.filter(A=>!Qd.includes(A.id))].filter(A=>M==="全部"||M===A.section),z),O=m?N.slice(0,12):N;return v.jsxs(v.Fragment,{children:[m&&v.jsx(wy,{}),v.jsxs("section",{className:"wrap gallery "+(m?"front":""),children:[v.jsxs("div",{className:"gallery-head",children:[v.jsxs("h2",{children:["组件总览 ",v.jsx("small",{children:N.length})]}),!m&&v.jsxs("label",{className:"filter",children:[v.jsx(Cs,{size:16}),v.jsx("input",{placeholder:"按名称或关键词筛选",value:z,onChange:A=>R(A.target.value)})]}),m&&v.jsxs("a",{className:"jump",href:"#components",children:["查看全部 ",v.jsx(Ji,{size:16})]})]}),v.jsx("div",{className:"filters",children:["全部",...Wd].map(A=>v.jsx("button",{"aria-pressed":A===M,onClick:()=>r(A),children:A},A))}),v.jsx("div",{className:"grid-list",children:O.map((A,x)=>v.jsxs("a",{href:"#"+A.id,className:"tile",children:[v.jsx("div",{className:"picture "+Vd[x%Vd.length],children:v.jsx(Ty,{item:A})}),v.jsxs("div",{className:"tile-name",children:[v.jsx("b",{children:Pd(A)}),v.jsx("small",{children:Al(A)?Al(A).members.length+" 个示例":Es(A)}),v.jsx(Kd,{size:16})]})]},A.id))}),!N.length&&v.jsxs("div",{className:"empty",children:["没有匹配的组件"," ",v.jsx("button",{onClick:()=>{r("全部"),R("")},children:"清除筛选"})]}),m&&N.length>12&&v.jsxs("a",{href:"#components",className:"jump centered",children:["浏览完整目录 ",v.jsx(Ji,{size:16})]})]})]})}function zy(){const[c,m]=ve.useState(Xd),M=zs(c),r=M?"components":c;return ve.useEffect(()=>{const z=()=>m(Xd());return addEventListener("hashchange",z),()=>removeEventListener("hashchange",z)},[]),ve.useEffect(()=>{window.scrollTo(0,0)},[M?Ml(M).id:c]),ve.useEffect(()=>{document.title=(M?.title||im.find(z=>z[0]===c)?.[1]||"组件库")+" · Zoooo UI"},[c]),v.jsxs(v.Fragment,{children:[v.jsx(Sy,{active:r}),v.jsx("main",{children:v.jsx(ve.Suspense,{fallback:v.jsx("p",{className:"empty",children:"加载中…"}),children:M?v.jsx(by,{item:M},Ml(M).id):c==="start"?v.jsx(vy,{}):["components","home"].includes(c)?v.jsx(Cy,{page:c},c):v.jsxs("div",{className:"empty",children:["未找到这个页面。",v.jsx("a",{className:"jump",href:"#components",children:"浏览全部组件"})]})})}),!M&&v.jsx("footer",{children:v.jsxs("div",{className:"wrap",children:[v.jsx(om,{}),v.jsx("span",{children:v.jsx("a",{href:"./licenses.txt",target:"_blank",rel:"noreferrer",children:"MIT © Zoooo UI contributors"})}),v.jsx("a",{href:As,children:"GitHub ↗"})]})})]})}Gh.createRoot(document.getElementById("root")).render(v.jsx(zy,{}));export{Kd as A,Fh as C,Cs as S,$d as X,ws as _,Uh as a,Fd as b,ye as c,Id as d,Es as e,$i as f,dy as g,My as h,Ey as i,v as j,tm as k,Pd as l,Ml as m,em as n,Ay as o,Ry as p,Vg as q,ve as r,ky as s,Al as t,Ny as u,As as v,fy as z};
