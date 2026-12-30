var Xs={exports:{}},On={};var gh;function Mm(){if(gh)return On;gh=1;var m=Symbol.for("react.transitional.element"),M=Symbol.for("react.fragment");function p(d,Q,K){var F=null;if(K!==void 0&&(F=""+K),Q.key!==void 0&&(F=""+Q.key),"key"in Q){K={};for(var ht in Q)ht!=="key"&&(K[ht]=Q[ht])}else K=Q;return Q=K.ref,{$$typeof:m,type:d,key:F,ref:Q!==void 0?Q:null,props:K}}return On.Fragment=M,On.jsx=p,On.jsxs=p,On}var Sh;function Cm(){return Sh||(Sh=1,Xs.exports=Mm()),Xs.exports}var f=Cm(),Qs={exports:{}},k={};var bh;function Dm(){if(bh)return k;bh=1;var m=Symbol.for("react.transitional.element"),M=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),Q=Symbol.for("react.profiler"),K=Symbol.for("react.consumer"),F=Symbol.for("react.context"),ht=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),P=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),E=Symbol.for("react.activity"),B=Symbol.for("react.view_transition"),et=Symbol.iterator;function X(r){return r===null||typeof r!="object"?null:(r=et&&r[et]||r["@@iterator"],typeof r=="function"?r:null)}var At={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},rt=Object.assign,Jt={};function $(r,x,R){this.props=r,this.context=x,this.refs=Jt,this.updater=R||At}$.prototype.isReactComponent={},$.prototype.setState=function(r,x){if(typeof r!="object"&&typeof r!="function"&&r!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,r,x,"setState")},$.prototype.forceUpdate=function(r){this.updater.enqueueForceUpdate(this,r,"forceUpdate")};function Ct(){}Ct.prototype=$.prototype;function Wt(r,x,R){this.props=r,this.context=x,this.refs=Jt,this.updater=R||At}var vl=Wt.prototype=new Ct;vl.constructor=Wt,rt(vl,$.prototype),vl.isPureReactComponent=!0;var ul=Array.isArray;function tt(){}var it={H:null,A:null,T:null,S:null},pt=Object.prototype.hasOwnProperty;function El(r,x,R){var H=R.ref;return{$$typeof:m,type:r,key:x,ref:H!==void 0?H:null,props:R}}function dl(r,x){return El(r.type,x,r.props)}function It(r){return typeof r=="object"&&r!==null&&r.$$typeof===m}function ce(r){var x={"=":"=0",":":"=2"};return"$"+r.replace(/[=:]/g,function(R){return x[R]})}var Xt=/\/+/g;function Ut(r,x){return typeof r=="object"&&r!==null&&r.key!=null?ce(""+r.key):x.toString(36)}function j(r){switch(r.status){case"fulfilled":return r.value;case"rejected":throw r.reason;default:switch(typeof r.status=="string"?r.then(tt,tt):(r.status="pending",r.then(function(x){r.status==="pending"&&(r.status="fulfilled",r.value=x)},function(x){r.status==="pending"&&(r.status="rejected",r.reason=x)})),r.status){case"fulfilled":return r.value;case"rejected":throw r.reason}}throw r}function L(r,x,R,H,at){var st=typeof r;(st==="undefined"||st==="boolean")&&(r=null);var ot=!1;if(r===null)ot=!0;else switch(st){case"bigint":case"string":case"number":ot=!0;break;case"object":switch(r.$$typeof){case m:case M:ot=!0;break;case C:return ot=r._init,L(ot(r._payload),x,R,H,at)}}if(ot)return at=at(r),ot=H===""?"."+Ut(r,0):H,ul(at)?(R="",ot!=null&&(R=ot.replace(Xt,"$&/")+"/"),L(at,x,R,"",function(Cl){return Cl})):at!=null&&(It(at)&&(at=dl(at,R+(at.key==null||r&&r.key===at.key?"":(""+at.key).replace(Xt,"$&/")+"/")+ot)),x.push(at)),1;ot=0;var q=H===""?".":H+":";if(ul(r))for(var w=0;w<r.length;w++)H=r[w],st=q+Ut(H,w),ot+=L(H,x,R,st,at);else if(w=X(r),typeof w=="function")for(r=w.call(r),w=0;!(H=r.next()).done;)H=H.value,st=q+Ut(H,w++),ot+=L(H,x,R,st,at);else if(st==="object"){if(typeof r.then=="function")return L(j(r),x,R,H,at);throw x=String(r),Error("Objects are not valid as a React child (found: "+(x==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":x)+"). If you meant to render a collection of children, use an array instead.")}return ot}function V(r,x,R){if(r==null)return r;var H=[],at=0;return L(r,H,"","",function(st){return x.call(R,st,at++)}),H}function gt(r){if(r._status===-1){var x=r._result,R=x();R.then(function(H){(r._status===0||r._status===-1)&&(r._status=1,r._result=H,R.status===void 0&&(R.status="fulfilled",R.value=H))},function(H){(r._status===0||r._status===-1)&&(r._status=2,r._result=H,R.status===void 0&&(R.status="rejected",R.reason=H))}),r._status===-1&&(r._status=0,r._result=R)}if(r._status===1)return r._result.default;throw r._result}var vt=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var x=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(x))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}console.error(r)};function kt(r){var x=it.T,R={};R.types=x!==null?x.types:null,it.T=R;try{var H=r(),at=it.S;at!==null&&at(R,H),typeof H=="object"&&H!==null&&typeof H.then=="function"&&H.then(tt,vt)}catch(st){vt(st)}finally{x!==null&&R.types!==null&&(x.types=R.types),it.T=x}}function Pl(r){var x=it.T;if(x!==null){var R=x.types;R===null?x.types=[r]:R.indexOf(r)===-1&&R.push(r)}else kt(Pl.bind(null,r))}var Ee={map:V,forEach:function(r,x,R){V(r,function(){x.apply(this,arguments)},R)},count:function(r){var x=0;return V(r,function(){x++}),x},toArray:function(r){return V(r,function(x){return x})||[]},only:function(r){if(!It(r))throw Error("React.Children.only expected to receive a single React element child.");return r}};return k.Activity=E,k.Children=Ee,k.Component=$,k.Fragment=p,k.Profiler=Q,k.PureComponent=Wt,k.StrictMode=d,k.Suspense=Y,k.ViewTransition=B,k.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=it,k.__COMPILER_RUNTIME={__proto__:null,c:function(r){return it.H.useMemoCache(r)}},k.addTransitionType=Pl,k.cache=function(r){return function(){return r.apply(null,arguments)}},k.cacheSignal=function(){return null},k.cloneElement=function(r,x,R){if(r==null)throw Error("The argument must be a React element, but you passed "+r+".");var H=rt({},r.props),at=r.key;if(x!=null)for(st in x.key!==void 0&&(at=""+x.key),x)!pt.call(x,st)||st==="key"||st==="__self"||st==="__source"||st==="ref"&&x.ref===void 0||(H[st]=x[st]);var st=arguments.length-2;if(st===1)H.children=R;else if(1<st){for(var ot=Array(st),q=0;q<st;q++)ot[q]=arguments[q+2];H.children=ot}return El(r.type,at,H)},k.createContext=function(r){return r={$$typeof:F,_currentValue:r,_currentValue2:r,_threadCount:0,Provider:null,Consumer:null},r.Provider=r,r.Consumer={$$typeof:K,_context:r},r},k.createElement=function(r,x,R){var H,at={},st=null;if(x!=null)for(H in x.key!==void 0&&(st=""+x.key),x)pt.call(x,H)&&H!=="key"&&H!=="__self"&&H!=="__source"&&(at[H]=x[H]);var ot=arguments.length-2;if(ot===1)at.children=R;else if(1<ot){for(var q=Array(ot),w=0;w<ot;w++)q[w]=arguments[w+2];at.children=q}if(r&&r.defaultProps)for(H in ot=r.defaultProps,ot)at[H]===void 0&&(at[H]=ot[H]);return El(r,st,at)},k.createRef=function(){return{current:null}},k.forwardRef=function(r){return{$$typeof:ht,render:r}},k.isValidElement=It,k.lazy=function(r){return{$$typeof:C,_payload:{_status:-1,_result:r},_init:gt}},k.memo=function(r,x){return{$$typeof:P,type:r,compare:x===void 0?null:x}},k.startTransition=kt,k.unstable_useCacheRefresh=function(){return it.H.useCacheRefresh()},k.use=function(r){return it.H.use(r)},k.useActionState=function(r,x,R){return it.H.useActionState(r,x,R)},k.useCallback=function(r,x){return it.H.useCallback(r,x)},k.useContext=function(r){return it.H.useContext(r)},k.useDebugValue=function(){},k.useDeferredValue=function(r,x){return it.H.useDeferredValue(r,x)},k.useEffect=function(r,x){return it.H.useEffect(r,x)},k.useEffectEvent=function(r){return it.H.useEffectEvent(r)},k.useId=function(){return it.H.useId()},k.useImperativeHandle=function(r,x,R){return it.H.useImperativeHandle(r,x,R)},k.useInsertionEffect=function(r,x){return it.H.useInsertionEffect(r,x)},k.useLayoutEffect=function(r,x){return it.H.useLayoutEffect(r,x)},k.useMemo=function(r,x){return it.H.useMemo(r,x)},k.useOptimistic=function(r,x){return it.H.useOptimistic(r,x)},k.useReducer=function(r,x,R){return it.H.useReducer(r,x,R)},k.useRef=function(r){return it.H.useRef(r)},k.useState=function(r){return it.H.useState(r)},k.useSyncExternalStore=function(r,x,R){return it.H.useSyncExternalStore(r,x,R)},k.useTransition=function(){return it.H.useTransition()},k.version="19.3.1",k}var Th;function Fs(){return Th||(Th=1,Qs.exports=Dm()),Qs.exports}var O=Fs(),Ls={exports:{}},Mn={},Vs={exports:{}},Zs={};var Eh;function Um(){return Eh||(Eh=1,(function(m){function M(j,L){var V=j.length;j.push(L);t:for(;0<V;){var gt=V-1>>>1,vt=j[gt];if(0<Q(vt,L))j[gt]=L,j[V]=vt,V=gt;else break t}}function p(j){return j.length===0?null:j[0]}function d(j){if(j.length===0)return null;var L=j[0],V=j.pop();if(V!==L){j[0]=V;t:for(var gt=0,vt=j.length,kt=vt>>>1;gt<kt;){var Pl=2*(gt+1)-1,Ee=j[Pl],r=Pl+1,x=j[r];if(0>Q(Ee,V))r<vt&&0>Q(x,Ee)?(j[gt]=x,j[r]=V,gt=r):(j[gt]=Ee,j[Pl]=V,gt=Pl);else if(r<vt&&0>Q(x,V))j[gt]=x,j[r]=V,gt=r;else break t}}return L}function Q(j,L){var V=j.sortIndex-L.sortIndex;return V!==0?V:j.id-L.id}if(m.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var K=performance;m.unstable_now=function(){return K.now()}}else{var F=Date,ht=F.now();m.unstable_now=function(){return F.now()-ht}}var Y=[],P=[],C=1,E=null,B=3,et=!1,X=!1,At=!1,rt=!1,Jt=typeof setTimeout=="function"?setTimeout:null,$=typeof clearTimeout=="function"?clearTimeout:null,Ct=typeof setImmediate<"u"?setImmediate:null;function Wt(j){for(var L=p(P);L!==null;){if(L.callback===null)d(P);else if(L.startTime<=j)d(P),L.sortIndex=L.expirationTime,M(Y,L);else break;L=p(P)}}function vl(j){if(At=!1,Wt(j),!X)if(p(Y)!==null)X=!0,ul||(ul=!0,It());else{var L=p(P);L!==null&&Ut(vl,L.startTime-j)}}var ul=!1,tt=-1,it=5,pt=-1;function El(){return rt?!0:!(m.unstable_now()-pt<it)}function dl(){if(rt=!1,ul){var j=m.unstable_now();pt=j;var L=!0;try{t:{X=!1,At&&(At=!1,$(tt),tt=-1),et=!0;var V=B;try{l:{for(Wt(j),E=p(Y);E!==null&&!(E.expirationTime>j&&El());){var gt=E.callback;if(typeof gt=="function"){E.callback=null,B=E.priorityLevel;var vt=gt(E.expirationTime<=j);if(j=m.unstable_now(),typeof vt=="function"){E.callback=vt,Wt(j),L=!0;break l}E===p(Y)&&d(Y),Wt(j)}else d(Y);E=p(Y)}if(E!==null)L=!0;else{var kt=p(P);kt!==null&&Ut(vl,kt.startTime-j),L=!1}}break t}finally{E=null,B=V,et=!1}L=void 0}}finally{L?It():ul=!1}}}var It;if(typeof Ct=="function")It=function(){Ct(dl)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,Xt=ce.port2;ce.port1.onmessage=dl,It=function(){Xt.postMessage(null)}}else It=function(){Jt(dl,0)};function Ut(j,L){tt=Jt(function(){j(m.unstable_now())},L)}m.unstable_IdlePriority=5,m.unstable_ImmediatePriority=1,m.unstable_LowPriority=4,m.unstable_NormalPriority=3,m.unstable_Profiling=null,m.unstable_UserBlockingPriority=2,m.unstable_cancelCallback=function(j){j.callback=null},m.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):it=0<j?Math.floor(1e3/j):5},m.unstable_getCurrentPriorityLevel=function(){return B},m.unstable_next=function(j){switch(B){case 1:case 2:case 3:var L=3;break;default:L=B}var V=B;B=L;try{return j()}finally{B=V}},m.unstable_requestPaint=function(){rt=!0},m.unstable_runWithPriority=function(j,L){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var V=B;B=j;try{return L()}finally{B=V}},m.unstable_scheduleCallback=function(j,L,V){var gt=m.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?gt+V:gt):V=gt,j){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=V+vt,j={id:C++,callback:L,priorityLevel:j,startTime:V,expirationTime:vt,sortIndex:-1},V>gt?(j.sortIndex=V,M(P,j),p(Y)===null&&j===p(P)&&(At?($(tt),tt=-1):At=!0,Ut(vl,V-gt))):(j.sortIndex=vt,M(Y,j),X||et||(X=!0,ul||(ul=!0,It()))),j},m.unstable_shouldYield=El,m.unstable_wrapCallback=function(j){var L=B;return function(){var V=B;B=L;try{return j.apply(this,arguments)}finally{B=V}}}})(Zs)),Zs}var zh;function Rm(){return zh||(zh=1,Vs.exports=Um()),Vs.exports}var ws={exports:{}},rl={};var Nh;function Hm(){if(Nh)return rl;Nh=1;var m=Fs();function M(C){var E="https://react.dev/errors/"+C;if(1<arguments.length){E+="?args[]="+encodeURIComponent(arguments[1]);for(var B=2;B<arguments.length;B++)E+="&args[]="+encodeURIComponent(arguments[B])}return"Minified React error #"+C+"; visit "+E+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function p(){}var d={d:{f:p,r:function(){throw Error(M(522))},D:p,C:p,L:p,m:p,X:p,S:p,M:p},p:0,findDOMNode:null},Q=Symbol.for("react.portal"),K=Symbol.for("react.recoverable"),F=Symbol.for("react.optimistic_key");function ht(C,E,B){var et=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Q,key:et==null?null:et===F?F:""+et,children:C,containerInfo:E,implementation:B}}var Y=m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function P(C,E){if(C==="font")return"";if(typeof E=="string")return E==="use-credentials"?E:""}return rl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,rl.browser=function(C){return{$$typeof:K,_reason:C}},rl.createPortal=function(C,E){var B=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!E||E.nodeType!==1&&E.nodeType!==9&&E.nodeType!==11)throw Error(M(299));return ht(C,E,null,B)},rl.flushSync=function(C){var E=Y.T,B=d.p;try{if(Y.T=null,d.p=2,C)return C()}finally{Y.T=E,d.p=B,d.d.f()}},rl.preconnect=function(C,E){typeof C=="string"&&(E?(E=E.crossOrigin,E=typeof E=="string"?E==="use-credentials"?E:"":void 0):E=null,d.d.C(C,E))},rl.prefetchDNS=function(C){typeof C=="string"&&d.d.D(C)},rl.preinit=function(C,E){if(typeof C=="string"&&E&&typeof E.as=="string"){var B=E.as,et=P(B,E.crossOrigin),X=typeof E.integrity=="string"?E.integrity:void 0,At=typeof E.fetchPriority=="string"?E.fetchPriority:void 0;B==="style"?d.d.S(C,typeof E.precedence=="string"?E.precedence:void 0,{crossOrigin:et,integrity:X,fetchPriority:At}):B==="script"&&d.d.X(C,{crossOrigin:et,integrity:X,fetchPriority:At,nonce:typeof E.nonce=="string"?E.nonce:void 0})}},rl.preinitModule=function(C,E){if(typeof C=="string")if(typeof E=="object"&&E!==null){if(E.as==null||E.as==="script"){var B=P(E.as,E.crossOrigin);d.d.M(C,{crossOrigin:B,integrity:typeof E.integrity=="string"?E.integrity:void 0,nonce:typeof E.nonce=="string"?E.nonce:void 0,fetchPriority:typeof E.fetchPriority=="string"?E.fetchPriority:void 0})}}else E==null&&d.d.M(C)},rl.preload=function(C,E){if(typeof C=="string"&&typeof E=="object"&&E!==null&&typeof E.as=="string"){var B=E.as,et=P(B,E.crossOrigin);d.d.L(C,B,{crossOrigin:et,integrity:typeof E.integrity=="string"?E.integrity:void 0,nonce:typeof E.nonce=="string"?E.nonce:void 0,type:typeof E.type=="string"?E.type:void 0,fetchPriority:typeof E.fetchPriority=="string"?E.fetchPriority:void 0,referrerPolicy:typeof E.referrerPolicy=="string"?E.referrerPolicy:void 0,imageSrcSet:typeof E.imageSrcSet=="string"?E.imageSrcSet:void 0,imageSizes:typeof E.imageSizes=="string"?E.imageSizes:void 0,media:typeof E.media=="string"?E.media:void 0})}},rl.preloadModule=function(C,E){if(typeof C=="string")if(E){var B=P(E.as,E.crossOrigin);d.d.m(C,{as:typeof E.as=="string"&&E.as!=="script"?E.as:void 0,crossOrigin:B,integrity:typeof E.integrity=="string"?E.integrity:void 0,nonce:typeof E.nonce=="string"?E.nonce:void 0,fetchPriority:typeof E.fetchPriority=="string"?E.fetchPriority:void 0})}else d.d.m(C)},rl.requestFormReset=function(C){d.d.r(C)},rl.unstable_batchedUpdates=function(C,E){return C(E)},rl.useFormState=function(C,E,B){return Y.H.useFormState(C,E,B)},rl.useFormStatus=function(){return Y.H.useHostTransitionStatus()},rl.version="19.3.1",rl}var xh;function qm(){if(xh)return ws.exports;xh=1;function m(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m)}catch(M){console.error(M)}}return m(),ws.exports=Hm(),ws.exports}var _h;function Bm(){if(_h)return Mn;_h=1;var m=Rm(),M=Fs(),p=qm();function d(t){var l="https://react.dev/errors/"+t;if(1<arguments.length){l+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)l+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+t+"; visit "+l+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Q(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function K(t){for(var l=t,e=l;e&&!e.alternate;)l=e,(l.flags&4098)!==0&&(t=l.return),e=l.return;for(;l.return;)l=l.return;return l.tag===3?t:null}function F(t){if(t.tag===13){var l=t.memoizedState;if(l===null&&(t=t.alternate,t!==null&&(l=t.memoizedState)),l!==null)return l.dehydrated}return null}function ht(t){if(t.tag===31){var l=t.memoizedState;if(l===null&&(t=t.alternate,t!==null&&(l=t.memoizedState)),l!==null)return l.dehydrated}return null}function Y(t){if(K(t)!==t)throw Error(d(188))}function P(t){var l=t.alternate;if(!l){if(l=K(t),l===null)throw Error(d(188));return l!==t?null:t}for(var e=t,a=l;;){var u=e.return;if(u===null)break;var n=u.alternate;if(n===null){if(a=u.return,a!==null){e=a;continue}break}if(u.child===n.child){for(n=u.child;n;){if(n===e)return Y(u),t;if(n===a)return Y(u),l;n=n.sibling}throw Error(d(188))}if(e.return!==a.return)e=u,a=n;else{for(var i=!1,c=u.child;c;){if(c===e){i=!0,e=u,a=n;break}if(c===a){i=!0,a=u,e=n;break}c=c.sibling}if(!i){for(c=n.child;c;){if(c===e){i=!0,e=n,a=u;break}if(c===a){i=!0,a=n,e=u;break}c=c.sibling}if(!i)throw Error(d(189))}}if(e.alternate!==a)throw Error(d(190))}if(e.tag!==3)throw Error(d(188));return e.stateNode.current===e?t:l}function C(t){var l=t.tag;if(l===5||l===26||l===27||l===6)return t;for(t=t.child;t!==null;){if(l=C(t),l!==null)return l;t=t.sibling}return null}function E(t,l,e,a,u,n){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&e(t,a,u,n)||(t.tag!==22||t.memoizedState===null)&&(l||t.tag!==5&&t.tag!==27)&&E(t.child,l,e,a,u,n))return!0;t=t.sibling}return!1}function B(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function et(t){var l=!1;for(t=t.return;t!==null&&(t.tag===4&&(l=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return l}function X(t){var l=[null,null],e=B(t);return e===null||At(l,t,e.child,{foundSelf:!1}),l}function At(t,l,e,a){for(;e!==null;){if(e===l)a.foundSelf=!0;else if(e.tag===5||e.tag===27||e.tag===6){if(a.foundSelf)return t[1]=e,!0;t[0]=e}else if((e.tag!==22||e.memoizedState===null)&&At(t,l,e.child,a))return!0;e=e.sibling}return!1}function rt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(d(559))}}var Jt=null,$=null;function Ct(t,l,e){return t===e?!0:t===l?(Jt=t,!0):!1}function Wt(t,l,e){return t===e?($=t,!1):t===l?($!==null&&(Jt=t),!0):!1}function vl(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function ul(t,l,e){for(var a=0,u=t;u;u=e(u))a++;u=0;for(var n=l;n;n=e(n))u++;for(;0<a-u;)t=e(t),a--;for(;0<u-a;)l=e(l),u--;for(;a--;){if(t===l||l!==null&&t===l.alternate)return t;t=e(t),l=e(l)}return null}var tt=Object.assign,it=Symbol.for("react.element"),pt=Symbol.for("react.transitional.element"),El=Symbol.for("react.portal"),dl=Symbol.for("react.fragment"),It=Symbol.for("react.strict_mode"),ce=Symbol.for("react.profiler"),Xt=Symbol.for("react.consumer"),Ut=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),kt=Symbol.for("react.activity"),Pl=Symbol.for("react.legacy_hidden"),Ee=Symbol.for("react.memo_cache_sentinel"),r=Symbol.for("react.view_transition"),x=Symbol.for("react.recoverable"),R=Symbol.iterator;function H(t){return t===null||typeof t!="object"?null:(t=R&&t[R]||t["@@iterator"],typeof t=="function"?t:null)}var at=Symbol.for("react.client.reference");function st(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===at?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case dl:return"Fragment";case ce:return"Profiler";case It:return"StrictMode";case L:return"Suspense";case V:return"SuspenseList";case kt:return"Activity";case r:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case El:return"Portal";case Ut:return t.displayName||"Context";case Xt:return(t._context.displayName||"Context")+".Consumer";case j:var l=t.render;return t=t.displayName,t||(t=l.displayName||l.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gt:return l=t.displayName||null,l!==null?l:st(t.type)||"Memo";case vt:l=t._payload,t=t._init;try{return st(t(l))}catch{}}return null}var ot=Array.isArray,q=M.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Cl={pending:!1,data:null,method:null,action:null},ma=[],fe=-1;function Pt(t){return{current:t}}function $t(t){0>fe||(t.current=ma[fe],ma[fe]=null,fe--)}function xt(t,l){fe++,ma[fe]=t.current,t.current=l}var Ll=Pt(null),Ye=Pt(null),Qt=Pt(null),Ge=Pt(null);function Xe(t,l){switch(xt(Qt,l),xt(Ye,t),xt(Ll,null),l.nodeType){case 9:case 11:t=(t=l.documentElement)&&(t=t.namespaceURI)?p0(t):0;break;default:if(t=l.tagName,l=l.namespaceURI)l=p0(l),t=j0(l,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}$t(Ll),xt(Ll,t)}function se(){$t(Ll),$t(Ye),$t(Qt)}function zl(t){var l=t.memoizedState;l!==null&&(Mu._currentValue=l.memoizedState,xt(Ge,t)),l=Ll.current;var e=j0(l,t.type);l!==e&&(xt(Ye,t),xt(Ll,e))}function Nl(t){Ye.current===t&&($t(Ll),$t(Ye)),Ge.current===t&&($t(Ge),Mu._currentValue=Cl)}var Vl,ya;function xl(t){if(Vl===void 0)try{throw Error()}catch(e){var l=e.stack.trim().match(/\n( *(at )?)/);Vl=l&&l[1]||"",ya=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Vl+t+ya}var ga=!1;function Qe(t,l){if(!t||ga)return"";ga=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(l){var N=function(){throw Error()};if(Object.defineProperty(N.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(N,[])}catch(A){var h=A}Reflect.construct(t,[],N)}else{try{N.call()}catch(A){h=A}N=!1;try{var b=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),N=!0,new t}finally{N&&(b!==void 0?Object.defineProperty(t.prototype,"props",b):delete t.prototype.props)}}}else{try{throw Error()}catch(A){h=A}(N=t())&&typeof N.catch=="function"&&N.catch(function(){})}}catch(A){if(A&&h&&typeof A.stack=="string")return[A.stack,h.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=a.DetermineComponentFrameRoot(),i=n[0],c=n[1];if(i&&c){var s=i.split(`
`),y=c.split(`
`);for(u=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;u<y.length&&!y[u].includes("DetermineComponentFrameRoot");)u++;if(a===s.length||u===y.length)for(a=s.length-1,u=y.length-1;1<=a&&0<=u&&s[a]!==y[u];)u--;for(;1<=a&&0<=u;a--,u--)if(s[a]!==y[u]){if(a!==1||u!==1)do if(a--,u--,0>u||s[a]!==y[u]){var T=`
`+s[a].replace(" at new "," at ");return t.displayName&&T.includes("<anonymous>")&&(T=T.replace("<anonymous>",t.displayName)),T}while(1<=a&&0<=u);break}}}finally{ga=!1,Error.prepareStackTrace=e}return(e=t?t.displayName||t.name:"")?xl(e):""}function te(t,l){switch(t.tag){case 26:case 27:case 5:return xl(t.type);case 16:return xl("Lazy");case 13:return t.child!==l&&l!==null?xl("Suspense Fallback"):xl("Suspense");case 19:return xl("SuspenseList");case 0:case 15:return Qe(t.type,!1);case 11:return Qe(t.type.render,!1);case 1:return Qe(t.type,!0);case 31:return xl("Activity");case 30:return xl("ViewTransition");default:return""}}function Ru(t){try{var l="",e=null;do l+=te(t,e),e=t,t=t.return;while(t);return l}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Sa=Object.prototype.hasOwnProperty,ze=m.unstable_scheduleCallback,Hu=m.unstable_cancelCallback,oc=m.unstable_shouldYield,rc=m.unstable_requestPaint,ml=m.unstable_now,ba=m.unstable_getCurrentPriorityLevel,yl=m.unstable_ImmediatePriority,S=m.unstable_UserBlockingPriority,_=m.unstable_NormalPriority,J=m.unstable_LowPriority,mt=m.unstable_IdlePriority,Rt=m.log,Lt=m.unstable_setDisableYieldValue,Ta=null,Dl=null;function Le(t){if(typeof Rt=="function"&&Lt(t),Dl&&typeof Dl.setStrictMode=="function")try{Dl.setStrictMode(Ta,t)}catch{}}var Ul=Math.clz32?Math.clz32:Vh,Qh=Math.log,Lh=Math.LN2;function Vh(t){return t>>>=0,t===0?32:31-(Qh(t)/Lh|0)|0}var Un=256,Rn=262144,Hn=4194304;function Ea(t){var l=t&42;if(l!==0)return l;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function qn(t,l,e){var a=t.pendingLanes;if(a===0)return 0;var u=0,n=t.suspendedLanes,i=t.pingedLanes;t=t.warmLanes;var c=a&134217727;return c!==0?(a=c&~n,a!==0?u=Ea(a):(i&=c,i!==0?u=Ea(i):e||(e=c&~t,e!==0&&(u=Ea(e))))):(c=a&~n,c!==0?u=Ea(c):i!==0?u=Ea(i):e||(e=a&~t,e!==0&&(u=Ea(e)))),u===0?0:l!==0&&l!==u&&(l&n)===0&&(n=u&-u,e=l&-l,n>=e||n===32&&(e&4194048)!==0)?l:u}function qu(t,l){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&l)===0}function Ws(t,l){(l&8)!==0&&(l|=l&32);var e=t.entangledLanes;if(e!==0)for(t=t.entanglements,e&=l;0<e;){var a=31-Ul(e),u=1<<a;l|=t[a],e&=~u}return l}function Zh(t,l){switch(t){case 1:case 2:case 4:case 8:case 64:return l+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return l+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Is(){var t=Hn;return Hn<<=1,(Hn&62914560)===0&&(Hn=4194304),t}function dc(t){for(var l=[],e=0;31>e;e++)l.push(t);return l}function Bu(t,l){t.pendingLanes|=l,l!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function wh(t,l,e,a,u,n){var i=t.pendingLanes;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=e,t.entangledLanes&=e,t.errorRecoveryDisabledLanes&=e,t.shellSuspendCounter=0;var c=t.entanglements,s=t.expirationTimes,y=t.hiddenUpdates;for(e=i&~e;0<e;){var T=31-Ul(e),N=1<<T;c[T]=0,s[T]=-1;var h=y[T];if(h!==null)for(y[T]=null,T=0;T<h.length;T++){var b=h[T];b!==null&&(b.lane&=-536870913)}e&=~N}a!==0&&Ps(t,a,0),n!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=n&~(i&~l))}function Ps(t,l,e){t.pendingLanes|=l,t.suspendedLanes&=~l;var a=31-Ul(l);t.entangledLanes|=l,t.entanglements[a]=t.entanglements[a]|1073741824|e&261930}function to(t,l){var e=t.entangledLanes|=l;for(t=t.entanglements;e;){var a=31-Ul(e),u=1<<a;u&l|t[a]&l&&(t[a]|=l),e&=~u}}function lo(t,l){var e=l&-l;return e=(e&42)!==0?1:hc(e),(e&(t.suspendedLanes|l))!==0?0:e}function hc(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function vc(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function eo(){var t=w.p;return t!==0?t:(t=window.event,t===void 0?32:oh(t.type))}function ao(t,l){var e=w.p;try{return w.p=t,l()}finally{w.p=e}}var Ne=Math.random().toString(36).slice(2),nl="__reactFiber$"+Ne,_l="__reactProps$"+Ne,Za="__reactContainer$"+Ne,uo="__reactEvents$"+Ne,Kh="__reactListeners$"+Ne,Jh="__reactHandles$"+Ne,no="__reactResources$"+Ne,Yu="__reactMarker$"+Ne,Bn="__reactLoad$"+Ne;function Yn(t){delete t[nl],delete t[_l],delete t[Kh],delete t[Jh]}function za(t){var l;if(l=t[nl])return l;for(var e=t.parentNode;e;){if(l=e[Za]||e[nl]){if(e=l.alternate,l.child!==null||e!==null&&e.child!==null)for(t=Z0(t);t!==null;){if(e=t[nl])return e;t=Z0(t)}return l}t=e,e=t.parentNode}return null}function wa(t){if(t=t[nl]||t[Za]){var l=t.tag;if(l===5||l===6||l===13||l===31||l===26||l===27||l===3)return t}return null}function Gu(t){var l=t.tag;if(l===5||l===26||l===27||l===6)return t.stateNode;throw Error(d(33))}function Ka(t){var l=t[no];return l||(l=t[no]={hoistableStyles:new Map,hoistableScripts:new Map}),l}function tl(t){t[Yu]=!0}function io(t){t[Bn]=void 0}var co=new Set,fo={};function Na(t,l){Ja(t,l),Ja(t+"Capture",l)}function Ja(t,l){for(fo[t]=l,t=0;t<l.length;t++)co.add(l[t])}var kh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),so={},oo={};function $h(t){return Sa.call(oo,t)?!0:Sa.call(so,t)?!1:kh.test(t)?oo[t]=!0:(so[t]=!0,!1)}var yt=!1;function ro(){var t=yt;return yt=!1,t}function Gn(t,l,e){if($h(l))if(e===null)t.removeAttribute(l);else{switch(typeof e){case"undefined":case"function":case"symbol":t.removeAttribute(l);return;case"boolean":var a=l.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(l);return}}t.setAttribute(l,e)}}function Xn(t,l,e){if(e===null)t.removeAttribute(l);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(l);return}t.setAttribute(l,e)}}function xe(t,l,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttributeNS(l,e,a)}}function Rl(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ho(t){var l=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(l==="checkbox"||l==="radio")}function Fh(t,l,e){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,l);if(!t.hasOwnProperty(l)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var u=a.get,n=a.set;return Object.defineProperty(t,l,{configurable:!0,get:function(){return u.call(this)},set:function(i){e=""+i,n.call(this,i)}}),Object.defineProperty(t,l,{enumerable:a.enumerable}),{getValue:function(){return e},setValue:function(i){e=""+i},stopTracking:function(){t._valueTracker=null,delete t[l]}}}}function mc(t){if(!t._valueTracker){var l=ho(t)?"checked":"value";t._valueTracker=Fh(t,l,""+t[l])}}function vo(t){if(!t)return!1;var l=t._valueTracker;if(!l)return!0;var e=l.getValue(),a="";return t&&(a=ho(t)?t.checked?"true":"false":t.value),t=a,t!==e?(l.setValue(t),!0):!1}var Wh=/[\n"\\]/g;function Zl(t){return t.replace(Wh,function(l){return"\\"+l.charCodeAt(0).toString(16)+" "})}function yc(t,l,e,a,u,n,i,c){t.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?t.type=i:t.removeAttribute("type"),l!=null?i==="number"?(l===0&&t.value===""||t.value!=l)&&(t.value=""+Rl(l)):t.value!==""+Rl(l)&&(t.value=""+Rl(l)):i!=="submit"&&i!=="reset"||t.removeAttribute("value"),l!=null?i==="number"&&t.value==l?gc(t,Rl(t.value)):gc(t,Rl(l)):e!=null?gc(t,Rl(e)):a!=null&&t.removeAttribute("value"),u==null&&n!=null&&(t.defaultChecked=!!n),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Rl(c):t.removeAttribute("name")}function mo(t,l,e,a,u,n,i,c){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(t.type=n),l!=null||e!=null){if(!(n!=="submit"&&n!=="reset"||l!=null)){mc(t);return}e=e!=null?""+Rl(e):"",l=l!=null?""+Rl(l):e,c||l===t.value||(t.value=l),t.defaultValue=l}a=a??u,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=c?t.checked:!!a,t.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.name=i),mc(t)}function gc(t,l){t.defaultValue!==""+l&&(t.defaultValue=""+l)}function ka(t,l,e,a){if(t=t.options,l){l={};for(var u=0;u<e.length;u++)l["$"+e[u]]=!0;for(e=0;e<t.length;e++)u=l.hasOwnProperty("$"+t[e].value),t[e].selected!==u&&(t[e].selected=u),u&&a&&(t[e].defaultSelected=!0)}else{for(e=""+Rl(e),l=null,u=0;u<t.length;u++){if(t[u].value===e){t[u].selected=!0,a&&(t[u].defaultSelected=!0);return}l!==null||t[u].disabled||(l=t[u])}l!==null&&(l.selected=!0)}}function yo(t,l,e){if(l!=null&&(l=""+Rl(l),l!==t.value&&(t.value=l),e==null)){t.defaultValue!==l&&(t.defaultValue=l);return}t.defaultValue=e!=null?""+Rl(e):""}function go(t,l,e,a){if(l==null){if(a!=null){if(e!=null)throw Error(d(92));if(ot(a)){if(1<a.length)throw Error(d(93));a=a[0]}e=a}e==null&&(e=""),l=e}e=Rl(l),t.defaultValue=e,a=t.textContent,a===e&&a!==""&&a!==null&&(t.value=a),mc(t)}function $a(t,l){if(l){var e=t.firstChild;if(e&&e===t.lastChild&&e.nodeType===3){e.nodeValue=l;return}}t.textContent=l}var Ih=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function So(t,l,e){var a=l.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?a?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="":a?t.setProperty(l,e):typeof e!="number"||e===0||Ih.has(l)?l==="float"?t.cssFloat=e:t[l]=(""+e).trim():t[l]=e+"px"}function bo(t,l,e){if(l!=null&&typeof l!="object")throw Error(d(62));if(t=t.style,e!=null){for(var a in e)!e.hasOwnProperty(a)||l!=null&&l.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="",yt=!0);for(var u in l)a=l[u],l.hasOwnProperty(u)&&e[u]!==a&&(So(t,u,a),yt=!0)}else for(var n in l)l.hasOwnProperty(n)&&So(t,n,l[n])}function Sc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ph=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),t1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qn(t){return t1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function oe(){}var bc=null;function Tc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Fa=null,Wa=null;function To(t){var l=wa(t);if(l&&(t=l.stateNode)){var e=t[_l]||null;t:switch(t=l.stateNode,l.type){case"input":if(yc(t,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),l=e.name,e.type==="radio"&&l!=null){for(e=t;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+Zl(""+l)+'"][type="radio"]'),l=0;l<e.length;l++){var a=e[l];if(a!==t&&a.form===t.form){var u=a[_l]||null;if(!u)throw Error(d(90));yc(a,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(l=0;l<e.length;l++)a=e[l],a.form===t.form&&vo(a)}break t;case"textarea":yo(t,e.value,e.defaultValue);break t;case"select":l=e.value,l!=null&&ka(t,!!e.multiple,l,!1)}}}var Ec=!1;function Eo(t,l,e){if(Ec)return t(l,e);Ec=!0;try{var a=t(l);return a}finally{if(Ec=!1,(Fa!==null||Wa!==null)&&(Qi(),Fa&&(l=Fa,t=Wa,Wa=Fa=null,To(l),t)))for(l=0;l<t.length;l++)To(t[l])}}function Xu(t,l){var e=t.stateNode;if(e===null)return null;var a=e[_l]||null;if(a===null)return null;e=a[l];t:switch(l){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(e&&typeof e!="function")throw Error(d(231,l,typeof e));return e}var _e=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zc=!1;if(_e)try{var Qu={};Object.defineProperty(Qu,"passive",{get:function(){zc=!0}}),window.addEventListener("test",Qu,Qu),window.removeEventListener("test",Qu,Qu)}catch{zc=!1}var Ve=null,Nc=null,Ln=null;function zo(){if(Ln)return Ln;var t,l=Nc,e=l.length,a,u="value"in Ve?Ve.value:Ve.textContent,n=u.length;for(t=0;t<e&&l[t]===u[t];t++);var i=e-t;for(a=1;a<=i&&l[e-a]===u[n-a];a++);return Ln=u.slice(t,1<a?1-a:void 0)}function Vn(t){var l=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&l===13&&(t=13)):t=l,t===10&&(t=13),32<=t||t===13?t:0}function Zn(){return!0}function No(){return!1}function gl(t){function l(e,a,u,n,i){this._reactName=e,this._targetInst=u,this.type=a,this.nativeEvent=n,this.target=i,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(e=t[c],this[c]=e?e(n):n[c]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?Zn:No,this.isPropagationStopped=No,this}return tt(l.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=Zn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=Zn)},persist:function(){},isPersistent:Zn}),l}var Ze={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wn=gl(Ze),Lu=tt({},Ze,{view:0,detail:0}),l1=gl(Lu),xc,_c,Vu,Kn=tt({},Lu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Vu&&(Vu&&t.type==="mousemove"?(xc=t.screenX-Vu.screenX,_c=t.screenY-Vu.screenY):_c=xc=0,Vu=t),xc)},movementY:function(t){return"movementY"in t?t.movementY:_c}}),xo=gl(Kn),e1=tt({},Kn,{dataTransfer:0}),a1=gl(e1),u1=tt({},Lu,{relatedTarget:0}),pc=gl(u1),n1=tt({},Ze,{animationName:0,elapsedTime:0,pseudoElement:0}),i1=gl(n1),c1=tt({},Ze,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),f1=gl(c1),s1=tt({},Ze,{data:0}),_o=gl(s1),o1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},r1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},d1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function h1(t){var l=this.nativeEvent;return l.getModifierState?l.getModifierState(t):(t=d1[t])?!!l[t]:!1}function jc(){return h1}var v1=tt({},Lu,{key:function(t){if(t.key){var l=o1[t.key]||t.key;if(l!=="Unidentified")return l}return t.type==="keypress"?(t=Vn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?r1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jc,charCode:function(t){return t.type==="keypress"?Vn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Vn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),m1=gl(v1),y1=tt({},Kn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),po=gl(y1),g1=tt({},Ze,{submitter:0}),S1=gl(g1),b1=tt({},Lu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jc}),T1=gl(b1),E1=tt({},Ze,{propertyName:0,elapsedTime:0,pseudoElement:0}),z1=gl(E1),N1=tt({},Kn,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),x1=gl(N1),_1=tt({},Ze,{newState:0,oldState:0,source:0}),p1=gl(_1),j1=[9,13,27,32],Ac=_e&&"CompositionEvent"in window,Zu=null;_e&&"documentMode"in document&&(Zu=document.documentMode);var A1=_e&&"TextEvent"in window&&!Zu,jo=_e&&(!Ac||Zu&&8<Zu&&11>=Zu),Ao=" ",Oo=!1;function Mo(t,l){switch(t){case"keyup":return j1.indexOf(l.keyCode)!==-1;case"keydown":return l.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Co(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ia=!1;function O1(t,l){switch(t){case"compositionend":return Co(l);case"keypress":return l.which!==32?null:(Oo=!0,Ao);case"textInput":return t=l.data,t===Ao&&Oo?null:t;default:return null}}function M1(t,l){if(Ia)return t==="compositionend"||!Ac&&Mo(t,l)?(t=zo(),Ln=Nc=Ve=null,Ia=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(l.ctrlKey||l.altKey||l.metaKey)||l.ctrlKey&&l.altKey){if(l.char&&1<l.char.length)return l.char;if(l.which)return String.fromCharCode(l.which)}return null;case"compositionend":return jo&&l.locale!=="ko"?null:l.data;default:return null}}var C1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Do(t){var l=t&&t.nodeName&&t.nodeName.toLowerCase();return l==="input"?!!C1[t.type]:l==="textarea"}function Uo(t,l,e,a){Fa?Wa?Wa.push(a):Wa=[a]:Fa=a,l=Ji(l,"onChange"),0<l.length&&(e=new wn("onChange","change",null,e,a),t.push({event:e,listeners:l}))}var wu=null,Ku=null;function D1(t){T0(t,0)}function Jn(t){var l=Gu(t);if(vo(l))return t}function Ro(t,l){if(t==="change")return l}var Ho=!1;if(_e){var Oc;if(_e){var Mc="oninput"in document;if(!Mc){var qo=document.createElement("div");qo.setAttribute("oninput","return;"),Mc=typeof qo.oninput=="function"}Oc=Mc}else Oc=!1;Ho=Oc&&(!document.documentMode||9<document.documentMode)}function Bo(){wu&&(wu.detachEvent("onpropertychange",Yo),Ku=wu=null)}function Yo(t){if(t.propertyName==="value"&&Jn(Ku)){var l=[];Uo(l,Ku,t,Tc(t)),Eo(D1,l)}}function U1(t,l,e){t==="focusin"?(Bo(),wu=l,Ku=e,wu.attachEvent("onpropertychange",Yo)):t==="focusout"&&Bo()}function R1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Jn(Ku)}function H1(t,l){if(t==="click")return Jn(l)}function q1(t,l){if(t==="input"||t==="change")return Jn(l)}function B1(t,l){return t===l&&(t!==0||1/t===1/l)||t!==t&&l!==l}var Hl=typeof Object.is=="function"?Object.is:B1;function Ju(t,l){if(Hl(t,l))return!0;if(typeof t!="object"||t===null||typeof l!="object"||l===null)return!1;var e=Object.keys(t),a=Object.keys(l);if(e.length!==a.length)return!1;for(a=0;a<e.length;a++){var u=e[a];if(!Sa.call(l,u)||!Hl(t[u],l[u]))return!1}return!0}function Cc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Go(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Xo(t,l){var e=Go(t);t=0;for(var a;e;){if(e.nodeType===3){if(a=t+e.textContent.length,t<=l&&a>=l)return{node:e,offset:l-t};t=a}t:{for(;e;){if(e.nextSibling){e=e.nextSibling;break t}e=e.parentNode}e=void 0}e=Go(e)}}function Qo(t,l){return t&&l?t===l?!0:t&&t.nodeType===3?!1:l&&l.nodeType===3?Qo(t,l.parentNode):"contains"in t?t.contains(l):t.compareDocumentPosition?!!(t.compareDocumentPosition(l)&16):!1:!1}function Lo(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var l=Cc(t.document);l instanceof t.HTMLIFrameElement;){try{var e=typeof l.contentWindow.location.href=="string"}catch{e=!1}if(e)t=l.contentWindow;else break;l=Cc(t.document)}return l}function Dc(t){var l=t&&t.nodeName&&t.nodeName.toLowerCase();return l&&(l==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||l==="textarea"||t.contentEditable==="true")}var Y1=_e&&"documentMode"in document&&11>=document.documentMode,Pa=null,Uc=null,ku=null,Rc=!1;function Vo(t,l,e){var a=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;Rc||Pa==null||Pa!==Cc(a)||(a=Pa,"selectionStart"in a&&Dc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ku&&Ju(ku,a)||(ku=a,a=Ji(Uc,"onSelect"),0<a.length&&(l=new wn("onSelect","select",null,l,e),t.push({event:l,listeners:a}),l.target=Pa)))}function xa(t,l){var e={};return e[t.toLowerCase()]=l.toLowerCase(),e["Webkit"+t]="webkit"+l,e["Moz"+t]="moz"+l,e}var tu={animationend:xa("Animation","AnimationEnd"),animationiteration:xa("Animation","AnimationIteration"),animationstart:xa("Animation","AnimationStart"),transitionrun:xa("Transition","TransitionRun"),transitionstart:xa("Transition","TransitionStart"),transitioncancel:xa("Transition","TransitionCancel"),transitionend:xa("Transition","TransitionEnd")},Hc={},Zo={};_e&&(Zo=document.createElement("div").style,"AnimationEvent"in window||(delete tu.animationend.animation,delete tu.animationiteration.animation,delete tu.animationstart.animation),"TransitionEvent"in window||delete tu.transitionend.transition);function _a(t){if(Hc[t])return Hc[t];if(!tu[t])return t;var l=tu[t],e;for(e in l)if(l.hasOwnProperty(e)&&e in Zo)return Hc[t]=l[e];return t}var wo=_a("animationend"),Ko=_a("animationiteration"),Jo=_a("animationstart"),G1=_a("transitionrun"),X1=_a("transitionstart"),Q1=_a("transitioncancel"),ko=_a("transitionend"),$o=new Map,qc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qc.push("scrollEnd");function le(t,l){$o.set(t,l),Na(l,[t])}var L1=0;function pe(t,l){if(t.name!=null&&t.name!=="auto")return t.name;if(l.autoName!==null)return l.autoName;t=ne.identifierPrefix;var e=L1++;return t="_"+t+"t_"+e.toString(32)+"_",l.autoName=t}function Fo(t){if(t==null||typeof t=="string")return t;var l=null,e=Tu;if(e!==null)for(var a=0;a<e.length;a++){var u=t[e[a]];if(u!=null){if(u==="none")return"none";l=l==null?u:l+(" "+u)}}return l??t.default}function je(t,l){return t=Fo(t),l=Fo(l),l==null?t==="auto"?null:t:l==="auto"?null:l}var kn=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var l=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(l))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},wl=[],lu=0,Bc=0;function $n(){for(var t=lu,l=Bc=lu=0;l<t;){var e=wl[l];wl[l++]=null;var a=wl[l];wl[l++]=null;var u=wl[l];wl[l++]=null;var n=wl[l];if(wl[l++]=null,a!==null&&u!==null){var i=a.pending;i===null?u.next=u:(u.next=i.next,i.next=u),a.pending=u}n!==0&&Wo(e,u,n)}}function Fn(t,l,e,a){wl[lu++]=t,wl[lu++]=l,wl[lu++]=e,wl[lu++]=a,Bc|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Yc(t,l,e,a){return Fn(t,l,e,a),Wn(t)}function pa(t,l){return Fn(t,null,null,l),Wn(t)}function Wo(t,l,e){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e);for(var u=!1,n=t.return;n!==null;)n.childLanes|=e,a=n.alternate,a!==null&&(a.childLanes|=e),n.tag===22&&(t=n.stateNode,t===null||t._visibility&1||(u=!0)),t=n,n=n.return;return t.tag===3?(n=t.stateNode,u&&l!==null&&(u=31-Ul(e),t=n.hiddenUpdates,a=t[u],a===null?t[u]=[l]:a.push(l),l.lane=e|536870912),n):null}function Wn(t){if(50<gn)throw gn=0,Xi=null,Error(d(185));for(var l=t.return;l!==null;)t=l,l=t.return;return t.tag===3?t.stateNode:null}var eu={};function V1(t,l,e,a){this.tag=t,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=l,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pl(t,l,e,a){return new V1(t,l,e,a)}function Gc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ae(t,l){var e=t.alternate;return e===null?(e=pl(t.tag,l,t.key,t.mode),e.elementType=t.elementType,e.type=t.type,e.stateNode=t.stateNode,e.alternate=t,t.alternate=e):(e.pendingProps=l,e.type=t.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=t.flags&1206910976,e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,l=t.dependencies,e.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext},e.sibling=t.sibling,e.index=t.index,e.ref=t.ref,e.refCleanup=t.refCleanup,e}function Io(t,l){t.flags&=1206910978;var e=t.alternate;return e===null?(t.childLanes=0,t.lanes=l,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,t.type=e.type,l=e.dependencies,t.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext}),t}function In(t,l,e,a,u,n){var i=0;if(a=t,typeof a=="function")Gc(a)&&(i=1);else if(typeof a=="string")i=gm(t,e,Ll.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(a){case kt:return t=pl(31,e,l,u),t.elementType=kt,t.lanes=n,t;case dl:return ja(e.children,u,n,l);case It:i=8,u|=24;break;case ce:return t=pl(12,e,l,u|2),t.elementType=ce,t.lanes=n,t;case L:return t=pl(13,e,l,u),t.elementType=L,t.lanes=n,t;case V:return t=pl(19,e,l,u),t.elementType=V,t.lanes=n,t;case Pl:case r:return t=u|32,t=pl(30,e,l,t),t.elementType=r,t.lanes=n,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Ut:i=10;break t;case Xt:i=9;break t;case j:i=11;break t;case gt:i=14;break t;case vt:i=16,a=null;break t}i=29,e=Error(d(130,t===null?"null":typeof t,"")),a=null}return l=pl(i,e,l,u),l.elementType=t,l.type=a,l.lanes=n,l}function ja(t,l,e,a){return t=pl(7,t,a,l),t.lanes=e,t}function Xc(t,l,e){return t=pl(6,t,null,l),t.lanes=e,t}function Po(t){var l=pl(18,null,null,0);return l.stateNode=t,l}function Qc(t,l,e){return l=pl(4,t.children!==null?t.children:[],t.key,l),l.lanes=e,l.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},l}var tr=new WeakMap;function Kl(t,l){if(typeof t=="object"&&t!==null){var e=tr.get(t);return e!==void 0?e:(l={value:t,source:l,stack:Ru(l)},tr.set(t,l),l)}return{value:t,source:l,stack:Ru(l)}}var au=[],uu=0,Pn=null,$u=0,Jl=[],kl=0,we=null,re=1,de="";function Oe(t,l){au[uu++]=$u,au[uu++]=Pn,Pn=t,$u=l}function lr(t,l,e){Jl[kl++]=re,Jl[kl++]=de,Jl[kl++]=we,we=t;var a=re;t=de;var u=32-Ul(a)-1;a&=~(1<<u),e+=1;var n=32-Ul(l)+u;if(30<n){var i=u-u%5;n=(a&(1<<i)-1).toString(32),a>>=i,u-=i,re=1<<32-Ul(l)+u|e<<u|a,de=n+t}else re=1<<n|e<<u|a,de=t}function ti(t){t.return!==null&&(Oe(t,1),lr(t,1,0))}function Lc(t){for(;t===Pn;)Pn=au[--uu],au[uu]=null,$u=au[--uu],au[uu]=null;for(;t===we;)we=Jl[--kl],Jl[kl]=null,de=Jl[--kl],Jl[kl]=null,re=Jl[--kl],Jl[kl]=null}function er(t,l){Jl[kl++]=re,Jl[kl++]=de,Jl[kl++]=we,re=l.id,de=l.overflow,we=t}var ll=null,Ot=null,lt=!1,Ke=null,$l=!1,Vc=Error(d(519));function Je(t){var l=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fu(Kl(l,t)),Vc}function ar(t){var l=t.stateNode,e=t.type,a=t.memoizedProps;switch(l[nl]=t,l[_l]=a,e){case"dialog":nt("cancel",l),nt("close",l);break;case"iframe":case"object":case"embed":nt("load",l);break;case"video":case"audio":for(e=0;e<bn.length;e++)nt(bn[e],l);break;case"source":nt("error",l);break;case"img":case"image":case"link":nt("error",l),nt("load",l);break;case"details":nt("toggle",l);break;case"input":nt("invalid",l),mo(l,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":nt("invalid",l);break;case"textarea":nt("invalid",l),go(l,a.value,a.defaultValue,a.children)}e=a.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||l.textContent===""+e||a.suppressHydrationWarning===!0||x0(l.textContent,e)?(a.popover!=null&&(nt("beforetoggle",l),nt("toggle",l)),a.onScroll!=null&&nt("scroll",l),a.onScrollEnd!=null&&nt("scrollend",l),a.onClick!=null&&(l.onclick=oe),l=!0):l=!1,l||Je(t,!0)}function li(t){for(ll=t.return;ll;)switch(ll.tag){case 5:case 31:case 13:$l=!1;return;case 27:case 3:$l=!0;return;default:ll=ll.return}}function nu(t){if(t!==ll)return!1;if(!lt)return li(t),lt=!0,!1;var l=t.tag,e;if((e=l!==3&&l!==27)&&((e=l===5)&&(e=t.type,e=!(e!=="form"&&e!=="button")||Ts(t.type,t.memoizedProps)),e=!e),e&&Ot&&Je(t),li(t),l===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));Ot=V0(t)}else if(l===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));Ot=V0(t)}else l===27?(l=Ot,sa(t.type)?(t=Os,Os=null,Ot=t):Ot=l):Ot=ll?Wl(t.stateNode.nextSibling):null;return!0}function Aa(){Ot=ll=null,lt=!1}function Zc(){var t=Ke;return t!==null&&(Ol===null?Ol=t:Ol.push.apply(Ol,t),Ke=null),t}function Fu(t){Ke===null?Ke=[t]:Ke.push(t)}var wc=Pt(null),Oa=null,Me=null;function ke(t,l,e){xt(wc,l._currentValue),l._currentValue=e}function Ce(t){t._currentValue=wc.current,$t(wc)}function ei(t,l,e){for(;t!==null;){var a=t.alternate;if((t.childLanes&l)!==l?(t.childLanes|=l,a!==null&&(a.childLanes|=l)):a!==null&&(a.childLanes&l)!==l&&(a.childLanes|=l),t===e)break;t=t.return}}function Kc(t,l,e,a){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var n=u.dependencies;if(n!==null){var i=u.child;n=n.firstContext;t:for(;n!==null;){var c=n;n=u;for(var s=0;s<l.length;s++)if(c.context===l[s]){n.lanes|=e,c=n.alternate,c!==null&&(c.lanes|=e),ei(n.return,e,t),a||(i=null);break t}n=c.next}}else if(u.tag===18){if(i=u.return,i===null)throw Error(d(341));i.lanes|=e,n=i.alternate,n!==null&&(n.lanes|=e),ei(i,e,t),i=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=e,i=u.alternate,i!==null&&(i.lanes|=e),ei(u.return,e,t),i=u.child,i=i!==null?i.sibling:null):i=u.child;if(i!==null)i.return=u;else for(i=u;i!==null;){if(i===t){i=null;break}if(u=i.sibling,u!==null){u.return=i.return,i=u;break}i=i.return}u=i}}function Ma(t,l,e,a){t=null;for(var u=l,n=!1;u!==null;){if(!n){if((u.flags&524288)!==0)n=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var i=u.alternate;if(i===null)throw Error(d(387));if(i=i.memoizedProps,i!==null){var c=u.type;Hl(u.pendingProps.value,i.value)||(t!==null?t.push(c):t=[c])}}else if(u===Ge.current){if(i=u.alternate,i===null)throw Error(d(387));i.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Mu):t=[Mu])}u=u.return}return t!==null&&Kc(l,t,e,a),l.flags|=262144,t!==null}function ai(t){for(t=t.firstContext;t!==null;){if(!Hl(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ca(t){Oa=t,Me=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function il(t){return ur(Oa,t)}function ui(t,l){return Oa===null&&Ca(t),ur(t,l)}function ur(t,l){var e=l._currentValue;if(l={context:l,memoizedValue:e,next:null},Me===null){if(t===null)throw Error(d(308));Me=l,t.dependencies={lanes:0,firstContext:l},t.flags|=524288}else Me=Me.next=l;return e}var Z1=typeof AbortController<"u"?AbortController:function(){var t=[],l=this.signal={aborted:!1,addEventListener:function(e,a){t.push(a)}};this.abort=function(){l.aborted=!0,t.forEach(function(e){return e()})}},w1=m.unstable_scheduleCallback,K1=m.unstable_NormalPriority,Vt={$$typeof:Ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Jc(){return{controller:new Z1,data:new Map,refCount:0}}function Wu(t){t.refCount--,t.refCount===0&&w1(K1,function(){t.controller.abort()})}function nr(t,l){if((t.pendingLanes&4194048)!==0){var e=t.transitionTypes;for(e===null&&(e=t.transitionTypes=[]),t=0;t<l.length;t++){var a=l[t];e.indexOf(a)===-1&&e.push(a)}}}var Iu=null;function J1(t){var l=t.transitionTypes;return t.transitionTypes=null,l}var Pu=null,kc=0,Da=0,iu=null;function k1(t,l){if(Pu===null){var e=Pu=[];kc=0,Da=rs(),iu={status:"pending",value:void 0,then:function(a){e.push(a)}}}return kc++,l.then(ir,ir),l}function ir(){if(--kc===0&&(Iu=null,Pu!==null)){iu!==null&&(iu.status="fulfilled");var t=Pu;Pu=null,Da=0,iu=null;for(var l=0;l<t.length;l++)(0,t[l])()}}function $1(t,l){var e=[],a={status:"pending",value:null,reason:null,then:function(u){e.push(u)}};return t.then(function(){a.status="fulfilled",a.value=l;for(var u=0;u<e.length;u++)(0,e[u])(l)},function(u){for(a.status="rejected",a.reason=u,u=0;u<e.length;u++)(0,e[u])(void 0)}),a}var cr=q.S;q.S=function(t,l){if(Pd=ml(),typeof l=="object"&&l!==null&&typeof l.then=="function"&&k1(t,l),Iu!==null)for(var e=xu;e!==null;)nr(e,Iu),e=e.next;if(e=t.types,e!==null){for(var a=xu;a!==null;)nr(a,e),a=a.next;if(Da!==0){a=Iu,a===null&&(a=Iu=[]);for(var u=0;u<e.length;u++){var n=e[u];a.indexOf(n)===-1&&a.push(n)}}}cr!==null&&cr(t,l)};var Ua=Pt(null);function $c(){var t=Ua.current;return t!==null?t:jt.pooledCache}function ni(t,l){l===null?xt(Ua,Ua.current):xt(Ua,l.pool)}function fr(){var t=$c();return t===null?null:{parent:Vt._currentValue,pool:t}}var cu=Error(d(460)),Fc=Error(d(474)),ii=Error(d(542)),ci={then:function(){}};function sr(t){return t=t.status,t==="fulfilled"||t==="rejected"}function or(t,l,e){switch(e=t[e],e===void 0?t.push(l):e!==l&&(l.then(oe,oe),l=e),l.status){case"fulfilled":return l.value;case"rejected":throw t=l.reason,dr(t),t===void 0&&!("reason"in l)?Error(d(600)):t;default:if(typeof l.status=="string")l.then(oe,oe);else{if(t=jt,t!==null&&100<t.shellSuspendCounter)throw Error(d(482));t=l,t.status="pending",t.then(function(a){if(l.status==="pending"){var u=l;u.status="fulfilled",u.value=a}},function(a){if(l.status==="pending"){var u=l;u.status="rejected",u.reason=a}})}switch(l.status){case"fulfilled":return l.value;case"rejected":throw t=l.reason,dr(t),t}throw Ha=l,cu}}function Ra(t){try{var l=t._init;return l(t._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(Ha=e,cu):e}}var Ha=null;function rr(){if(Ha===null)throw Error(d(459));var t=Ha;return Ha=null,t}function dr(t){if(t===cu||t===ii)throw Error(d(483))}var fu=null,tn=0;function fi(t){var l=tn;return tn+=1,fu===null&&(fu=[]),or(fu,t,l)}function $e(t,l){l=l.props.ref,t.ref=l!==void 0?l:null}function si(t,l){throw l.$$typeof===it?Error(d(525)):(t=Object.prototype.toString.call(l),Error(d(31,t==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":t)))}function hr(t){function l(v,o){if(t){var g=v.deletions;g===null?(v.deletions=[o],v.flags|=16):g.push(o)}}function e(v,o){if(!t)return null;for(;o!==null;)l(v,o),o=o.sibling;return null}function a(v){for(var o=new Map;v!==null;)v.key===null?o.set(v.index,v):o.set(v.key,v),v=v.sibling;return o}function u(v,o){return v=Ae(v,o),v.index=0,v.sibling=null,v}function n(v,o,g){return v.index=g,t?(g=v.alternate,g!==null?(g=g.index,g<o?(v.flags|=2,o):g):(v.flags|=134217730,o)):(v.flags|=1048576,o)}function i(v){return t&&v.alternate===null&&(v.flags|=134217730),v}function c(v,o,g,z){return o===null||o.tag!==6?(o=Xc(g,v.mode,z),o.return=v,o):(o=u(o,g),o.return=v,o)}function s(v,o,g,z){var D=g.type;return D===dl?(v=T(v,o,g.props.children,z,g.key),$e(v,g),v):o!==null&&(o.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===vt&&Ra(D)===o.type)?(o=u(o,g.props),$e(o,g),o.return=v,o):(o=In(g.type,g.key,g.props,null,v.mode,z),$e(o,g),o.return=v,o)}function y(v,o,g,z){return o===null||o.tag!==4||o.stateNode.containerInfo!==g.containerInfo||o.stateNode.implementation!==g.implementation?(o=Qc(g,v.mode,z),o.return=v,o):(o=u(o,g.children||[]),o.return=v,o)}function T(v,o,g,z,D){return o===null||o.tag!==7?(o=ja(g,v.mode,z,D),o.return=v,o):(o=u(o,g),o.return=v,o)}function N(v,o,g){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=Xc(""+o,v.mode,g),o.return=v,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case pt:return g=In(o.type,o.key,o.props,null,v.mode,g),$e(g,o),g.return=v,g;case El:return o=Qc(o,v.mode,g),o.return=v,o;case vt:return o=Ra(o),N(v,o,g)}if(ot(o)||H(o))return o=ja(o,v.mode,g,null),o.return=v,o;if(typeof o.then=="function")return N(v,fi(o),g);if(o.$$typeof===Ut)return N(v,ui(v,o),g);si(v,o)}return null}function h(v,o,g,z){var D=o!==null?o.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return D!==null?null:c(v,o,""+g,z);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case pt:return g.key===D?s(v,o,g,z):null;case El:return g.key===D?y(v,o,g,z):null;case vt:return g=Ra(g),h(v,o,g,z)}if(ot(g)||H(g))return D!==null?null:T(v,o,g,z,null);if(typeof g.then=="function")return h(v,o,fi(g),z);if(g.$$typeof===Ut)return h(v,o,ui(v,g),z);si(v,g)}return null}function b(v,o,g,z,D){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return v=v.get(g)||null,c(o,v,""+z,D);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case pt:return v=v.get(z.key===null?g:z.key)||null,s(o,v,z,D);case El:return v=v.get(z.key===null?g:z.key)||null,y(o,v,z,D);case vt:return z=Ra(z),b(v,o,g,z,D)}if(ot(z)||H(z))return v=v.get(g)||null,T(o,v,z,D,null);if(typeof z.then=="function")return b(v,o,g,fi(z),D);if(z.$$typeof===Ut)return b(v,o,g,ui(o,z),D);si(o,z)}return null}function A(v,o,g,z){for(var D=null,ft=null,G=o,Z=o=0,Kt=null;G!==null&&Z<g.length;Z++){G.index>Z?(Kt=G,G=null):Kt=G.sibling;var dt=h(v,G,g[Z],z);if(dt===null){G===null&&(G=Kt);break}t&&G&&dt.alternate===null&&l(v,G),o=n(dt,o,Z),ft===null?D=dt:ft.sibling=dt,ft=dt,G=Kt}if(Z===g.length)return e(v,G),lt&&Oe(v,Z),D;if(G===null){for(;Z<g.length;Z++)G=N(v,g[Z],z),G!==null&&(o=n(G,o,Z),ft===null?D=G:ft.sibling=G,ft=G);return lt&&Oe(v,Z),D}for(G=a(G);Z<g.length;Z++)Kt=b(G,v,Z,g[Z],z),Kt!==null&&(t&&(dt=Kt.alternate,dt!==null&&G.delete(dt.key===null?Z:dt.key)),o=n(Kt,o,Z),ft===null?D=Kt:ft.sibling=Kt,ft=Kt);return t&&G.forEach(function(va){return l(v,va)}),lt&&Oe(v,Z),D}function U(v,o,g,z){if(g==null)throw Error(d(151));for(var D=null,ft=null,G=o,Z=o=0,Kt=null,dt=g.next();G!==null&&!dt.done;Z++,dt=g.next()){G.index>Z?(Kt=G,G=null):Kt=G.sibling;var va=h(v,G,dt.value,z);if(va===null){G===null&&(G=Kt);break}t&&G&&va.alternate===null&&l(v,G),o=n(va,o,Z),ft===null?D=va:ft.sibling=va,ft=va,G=Kt}if(dt.done)return e(v,G),lt&&Oe(v,Z),D;if(G===null){for(;!dt.done;Z++,dt=g.next())dt=N(v,dt.value,z),dt!==null&&(o=n(dt,o,Z),ft===null?D=dt:ft.sibling=dt,ft=dt);return lt&&Oe(v,Z),D}for(G=a(G);!dt.done;Z++,dt=g.next())dt=b(G,v,Z,dt.value,z),dt!==null&&(t&&(Kt=dt.alternate,Kt!==null&&G.delete(Kt.key===null?Z:Kt.key)),o=n(dt,o,Z),ft===null?D=dt:ft.sibling=dt,ft=dt);return t&&G.forEach(function(Om){return l(v,Om)}),lt&&Oe(v,Z),D}function I(v,o,g,z){if(typeof g=="object"&&g!==null&&g.type===dl&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case pt:t:{for(var D=g.key;o!==null;){if(o.key===D){if(D=g.type,D===dl){if(o.tag===7){e(v,o.sibling),z=u(o,g.props.children),$e(z,g),z.return=v,v=z;break t}}else if(o.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===vt&&Ra(D)===o.type){e(v,o.sibling),z=u(o,g.props),$e(z,g),z.return=v,v=z;break t}e(v,o);break}else l(v,o);o=o.sibling}g.type===dl?(z=ja(g.props.children,v.mode,z,g.key),$e(z,g),z.return=v,v=z):(z=In(g.type,g.key,g.props,null,v.mode,z),$e(z,g),z.return=v,v=z)}return i(v);case El:t:{for(D=g.key;o!==null;){if(o.key===D)if(o.tag===4&&o.stateNode.containerInfo===g.containerInfo&&o.stateNode.implementation===g.implementation){e(v,o.sibling),z=u(o,g.children||[]),z.return=v,v=z;break t}else{e(v,o);break}else l(v,o);o=o.sibling}z=Qc(g,v.mode,z),z.return=v,v=z}return i(v);case vt:return g=Ra(g),I(v,o,g,z)}if(ot(g))return A(v,o,g,z);if(H(g)){if(D=H(g),typeof D!="function")throw Error(d(150));return g=D.call(g),U(v,o,g,z)}if(typeof g.then=="function")return I(v,o,fi(g),z);if(g.$$typeof===Ut)return I(v,o,ui(v,g),z);si(v,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,o!==null&&o.tag===6?(e(v,o.sibling),z=u(o,g),z.return=v,v=z):(e(v,o),z=Xc(g,v.mode,z),z.return=v,v=z),i(v)):e(v,o)}return function(v,o,g,z){try{tn=0;var D=I(v,o,g,z);return fu=null,D}catch(G){if(G===cu||G===ii)throw G;var ft=pl(29,G,null,v.mode);return ft.lanes=z,ft.return=v,ft}}}var qa=hr(!0),vr=hr(!1),Fe=!1;function Wc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ic(t,l){t=t.updateQueue,l.updateQueue===t&&(l.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function We(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ie(t,l,e){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(St&2)!==0){var u=a.pending;return u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l,l=Wn(t),Wo(t,null,e),l}return Fn(t,a,l,e),Wn(t)}function ln(t,l,e){if(l=l.updateQueue,l!==null&&(l=l.shared,(e&4194048)!==0)){var a=l.lanes;a&=t.pendingLanes,e|=a,l.lanes=e,to(t,e)}}function Pc(t,l){var e=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,e===a)){var u=null,n=null;if(e=e.firstBaseUpdate,e!==null){do{var i={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};n===null?u=n=i:n=n.next=i,e=e.next}while(e!==null);n===null?u=n=l:n=n.next=l}else u=n=l;e={baseState:a.baseState,firstBaseUpdate:u,lastBaseUpdate:n,shared:a.shared,callbacks:a.callbacks},t.updateQueue=e;return}t=e.lastBaseUpdate,t===null?e.firstBaseUpdate=l:t.next=l,e.lastBaseUpdate=l}var tf=!1;function en(){if(tf){var t=iu;if(t!==null)throw t}}function an(t,l,e,a){tf=!1;var u=t.updateQueue;Fe=!1;var n=u.firstBaseUpdate,i=u.lastBaseUpdate,c=u.shared.pending;if(c!==null){u.shared.pending=null;var s=c,y=s.next;s.next=null,i===null?n=y:i.next=y,i=s;var T=t.alternate;T!==null&&(T=T.updateQueue,c=T.lastBaseUpdate,c!==i&&(c===null?T.firstBaseUpdate=y:c.next=y,T.lastBaseUpdate=s))}if(n!==null){var N=u.baseState;i=0,T=y=s=null,c=n;do{var h=c.lane&-536870913,b=h!==c.lane;if(b?(ct&h)===h:(a&h)===h){h!==0&&h===Da&&(tf=!0),T!==null&&(T=T.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var A=t,U=c;h=l;var I=e;switch(U.tag){case 1:if(A=U.payload,typeof A=="function"){N=A.call(I,N,h);break t}N=A;break t;case 3:A.flags=A.flags&-65537|128;case 0:if(A=U.payload,h=typeof A=="function"?A.call(I,N,h):A,h==null)break t;N=tt({},N,h);break t;case 2:Fe=!0}}h=c.callback,h!==null&&(t.flags|=64,b&&(t.flags|=8192),b=u.callbacks,b===null?u.callbacks=[h]:b.push(h))}else b={lane:h,tag:c.tag,payload:c.payload,callback:c.callback,next:null},T===null?(y=T=b,s=N):T=T.next=b,i|=h;if(c=c.next,c===null){if(c=u.shared.pending,c===null)break;b=c,c=b.next,b.next=null,u.lastBaseUpdate=b,u.shared.pending=null}}while(!0);T===null&&(s=N),u.baseState=s,u.firstBaseUpdate=y,u.lastBaseUpdate=T,n===null&&(u.shared.lanes=0),na|=i,t.lanes=i,t.memoizedState=N}}function mr(t,l){if(typeof t!="function")throw Error(d(191,t));t.call(l)}function yr(t,l){var e=t.callbacks;if(e!==null)for(t.callbacks=null,t=0;t<e.length;t++)mr(e[t],l)}var Pe=Pt(null),oi=Pt(0);function gr(t,l){t=qe,xt(oi,t),xt(Pe,l),qe=t|l.baseLanes}function lf(){xt(oi,qe),xt(Pe,Pe.current)}function ef(){qe=oi.current,$t(Pe),$t(oi)}var cl=Pt(null),hl=null;function ta(t){var l=t.alternate;xt(fl,fl.current&1),xt(cl,t),hl===null&&(l===null||Pe.current!==null||l.memoizedState!==null)&&(hl=t)}function af(t){xt(fl,fl.current),xt(cl,t),hl===null&&(hl=t)}function Sr(t){t.tag===22?(xt(fl,fl.current),xt(cl,t),hl===null&&(hl=t)):la()}function la(){xt(fl,fl.current),xt(cl,cl.current)}function ql(t){$t(cl),hl===t&&(hl=null),$t(fl)}var fl=Pt(0);function un(t,l){xt(cl,cl.current),xt(fl,l)}function uf(t){$t(fl),$t(cl),hl===t&&(hl=null)}function ri(t){for(var l=t;l!==null;){if(l.tag===13){var e=l.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||js(e)||As(e)))return l}else if(l.tag===19&&l.memoizedProps.revealOrder!=="independent"){if((l.flags&128)!==0)return l}else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return null;l=l.return}l.sibling.return=l.return,l=l.sibling}return null}var De=0,W=null,_t=null,Zt=null,di=!1,su=!1,Ba=!1,hi=0,nn=0,ou=null,F1=0;function qt(){throw Error(d(321))}function nf(t,l){if(l===null)return!1;for(var e=0;e<l.length&&e<t.length;e++)if(!Hl(t[e],l[e]))return!1;return!0}function cf(t,l,e,a,u,n){return De=n,W=l,l.memoizedState=null,l.updateQueue=null,l.lanes=0,q.H=t===null||t.memoizedState===null?ld:ed,Ba=!1,n=e(a,u),Ba=!1,su&&(n=Tr(l,e,a,u)),br(t),n}function br(t){q.H=Ti;var l=_t!==null&&_t.next!==null;if(De=0,Zt=_t=W=null,di=!1,nn=0,ou=null,l)throw Error(d(300));t===null||wt||(t=t.dependencies,t!==null&&ai(t)&&(wt=!0))}function Tr(t,l,e,a){W=t;var u=0;do{if(su&&(ou=null),nn=0,su=!1,25<=u)throw Error(d(301));if(u+=1,Zt=_t=null,t.updateQueue!=null){var n=t.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}q.H=uv,n=l(e,a)}while(su);return n}function W1(){var t=q.H,l=t.useState()[0];return l=typeof l.then=="function"?cn(l):l,t=t.useState()[0],(_t!==null?_t.memoizedState:null)!==t&&(W.flags|=1024),l}function ff(){var t=hi!==0;return hi=0,t}function sf(t,l,e){l.updateQueue=t.updateQueue,l.flags&=-2053,t.lanes&=~e}function of(t){if(di){for(t=t.memoizedState;t!==null;){var l=t.queue;l!==null&&(l.pending=null),t=t.next}di=!1}De=0,Zt=_t=W=null,su=!1,nn=hi=0,ou=null}function Sl(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?W.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function Gt(){if(_t===null){var t=W.alternate;t=t!==null?t.memoizedState:null}else t=_t.next;var l=Zt===null?W.memoizedState:Zt.next;if(l!==null)Zt=l,_t=t;else{if(t===null)throw W.alternate===null?Error(d(467)):Error(d(310));_t=t,t={memoizedState:_t.memoizedState,baseState:_t.baseState,baseQueue:_t.baseQueue,queue:_t.queue,next:null},Zt===null?W.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function vi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cn(t){var l=nn;return nn+=1,ou===null&&(ou=[]),t=or(ou,t,l),l=W,(Zt===null?l.memoizedState:Zt.next)===null&&(l=l.alternate,q.H=l===null||l.memoizedState===null?ld:ed),t}function mi(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return cn(t);if(t.$$typeof===x)return;if(t.$$typeof===Ut)return il(t)}throw Error(d(438,String(t)))}function rf(t){var l=null,e=W.updateQueue;if(e!==null&&(l=e.memoCache),l==null){var a=W.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(l={data:a.data.map(function(u){return u.slice()}),index:0})))}if(l==null&&(l={data:[],index:0}),e===null&&(e=vi(),W.updateQueue=e),e.memoCache=l,e=l.data[l.index],e===void 0)for(e=l.data[l.index]=Array(t),a=0;a<t;a++)e[a]=Ee;return l.index++,e}function Ue(t,l){return typeof l=="function"?l(t):l}function yi(t){var l=Gt();return df(l,_t,t)}function df(t,l,e){var a=t.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var u=t.baseQueue,n=a.pending;if(n!==null){if(u!==null){var i=u.next;u.next=n.next,n.next=i}l.baseQueue=u=n,a.pending=null}if(n=t.baseState,u===null)t.memoizedState=n;else{l=u.next;var c=i=null,s=null,y=l,T=!1;do{var N=y.lane&-536870913;if(N!==y.lane?(ct&N)===N:(De&N)===N){var h=y.revertLane;if(h===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),N===Da&&(T=!0);else if((De&h)===h){y=y.next,h===Da&&(T=!0);continue}else N={lane:0,revertLane:y.revertLane,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},s===null?(c=s=N,i=n):s=s.next=N,W.lanes|=h,na|=h;N=y.action,Ba&&e(n,N),n=y.hasEagerState?y.eagerState:e(n,N)}else h={lane:N,revertLane:y.revertLane,gesture:y.gesture,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},s===null?(c=s=h,i=n):s=s.next=h,W.lanes|=N,na|=N;y=y.next}while(y!==null&&y!==l);if(s===null?i=n:s.next=c,!Hl(n,t.memoizedState)&&(wt=!0,T&&(e=iu,e!==null)))throw e;t.memoizedState=n,t.baseState=i,t.baseQueue=s,a.lastRenderedState=n}return u===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function hf(t){var l=Gt(),e=l.queue;if(e===null)throw Error(d(311));e.lastRenderedReducer=t;var a=e.dispatch,u=e.pending,n=l.memoizedState;if(u!==null){e.pending=null;var i=u=u.next;do n=t(n,i.action),i=i.next;while(i!==u);Hl(n,l.memoizedState)||(wt=!0),l.memoizedState=n,l.baseQueue===null&&(l.baseState=n),e.lastRenderedState=n}return[n,a]}function Er(t,l,e){var a=W,u=Gt(),n=lt;if(n){if(e===void 0)throw Error(d(407));e=e()}else e=l();var i=!Hl((_t||u).memoizedState,e);if(i&&(u.memoizedState=e,wt=!0),u=u.queue,yf(xr.bind(null,a,u,t),[t]),t=u.getSnapshot!==l||i||Zt!==null&&(Zt.memoizedState.tag&1)!==0,ru(t?9:8,{destroy:void 0},Nr.bind(null,a,u,e,l),null),t){if(a.flags|=2048,jt===null)throw Error(d(349));n||(De&127)!==0||zr(a,l,e)}return e}function zr(t,l,e){t.flags|=16384,t={getSnapshot:l,value:e},l=W.updateQueue,l===null?(l=vi(),W.updateQueue=l,l.stores=[t]):(e=l.stores,e===null?l.stores=[t]:e.push(t))}function Nr(t,l,e,a){l.value=e,l.getSnapshot=a,_r(l)&&pr(t)}function xr(t,l,e){return e(function(){_r(l)&&pr(t)})}function _r(t){var l=t.getSnapshot;t=t.value;try{var e=l();return!Hl(t,e)}catch{return!0}}function pr(t){var l=pa(t,2);l!==null&&Ml(l,t,2)}function vf(t){var l=Sl();if(typeof t=="function"){var e=t;if(t=e(),Ba){Le(!0);try{e()}finally{Le(!1)}}}return l.memoizedState=l.baseState=t,l.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ue,lastRenderedState:t},l}function jr(t,l,e,a){return t.baseState=e,df(t,_t,typeof a=="function"?a:Ue)}function I1(t,l,e,a,u){if(bi(t))throw Error(d(485));if(t=l.action,t!==null){var n={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){n.listeners.push(i)}};q.T!==null?e(!0):n.isTransition=!1,a(n),e=l.pending,e===null?(n.next=l.pending=n,Ar(l,n)):(n.next=e.next,l.pending=e.next=n)}}function Ar(t,l){var e=l.action,a=l.payload,u=t.state;if(l.isTransition){var n=q.T,i={};i.types=n!==null?n.types:null,q.T=i;try{var c=e(u,a),s=q.S;s!==null&&s(i,c),Or(t,l,c)}catch(y){mf(t,l,y)}finally{n!==null&&i.types!==null&&(n.types=i.types),q.T=n}}else try{n=e(u,a),Or(t,l,n)}catch(y){mf(t,l,y)}}function Or(t,l,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(a){Mr(t,l,a)},function(a){return mf(t,l,a)}):Mr(t,l,e)}function Mr(t,l,e){l.status="fulfilled",l.value=e,Cr(l),t.state=e,l=t.pending,l!==null&&(e=l.next,e===l?t.pending=null:(e=e.next,l.next=e,Ar(t,e)))}function mf(t,l,e){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do l.status="rejected",l.reason=e,Cr(l),l=l.next;while(l!==a)}t.action=null}function Cr(t){t=t.listeners;for(var l=0;l<t.length;l++)(0,t[l])()}function Dr(t,l){return l}function Ur(t,l){if(lt){var e=jt.formState;if(e!==null){t:{var a=W;if(lt){if(Ot){l:{for(var u=Ot,n=$l;u.nodeType!==8;){if(!n){u=null;break l}if(u=Wl(u.nextSibling),u===null){u=null;break l}}n=u.data,u=n==="F!"||n==="F"?u:null}if(u){Ot=Wl(u.nextSibling),a=u.data==="F!";break t}}Je(a)}a=!1}a&&(l=e[0])}}return e=Sl(),e.memoizedState=e.baseState=l,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dr,lastRenderedState:l},e.queue=a,e=Ir.bind(null,W,a),a.dispatch=e,a=vf(!1),n=Ef.bind(null,W,!1,a.queue),a=Sl(),u={state:l,dispatch:null,action:t,pending:null},a.queue=u,e=I1.bind(null,W,u,n,e),u.dispatch=e,a.memoizedState=t,[l,e,!1]}function Rr(t){var l=Gt();return Hr(l,_t,t)}function Hr(t,l,e){if(l=df(t,l,Dr)[0],t=yi(Ue)[0],typeof l=="object"&&l!==null&&typeof l.then=="function")try{var a=cn(l)}catch(i){throw i===cu?ii:i}else a=l;l=Gt();var u=l.queue,n=u.dispatch;return e!==l.memoizedState&&(W.flags|=2048,ru(9,{destroy:void 0},P1.bind(null,u,e),null)),[a,n,t]}function P1(t,l){t.action=l}function qr(t){var l=Gt(),e=_t;if(e!==null)return Hr(l,e,t);Gt(),l=l.memoizedState,e=Gt();var a=e.queue.dispatch;return e.memoizedState=t,[l,a,!1]}function ru(t,l,e,a){return t={tag:t,create:e,deps:a,inst:l,next:null},l=W.updateQueue,l===null&&(l=vi(),W.updateQueue=l),e=l.lastEffect,e===null?l.lastEffect=t.next=t:(a=e.next,e.next=t,t.next=a,l.lastEffect=t),t}function Br(){return Gt().memoizedState}function gi(t,l,e,a){var u=Sl();W.flags|=t,u.memoizedState=ru(1|l,{destroy:void 0},e,a===void 0?null:a)}function Si(t,l,e,a){var u=Gt();a=a===void 0?null:a;var n=u.memoizedState.inst;_t!==null&&a!==null&&nf(a,_t.memoizedState.deps)?u.memoizedState=ru(l,n,e,a):(W.flags|=t,u.memoizedState=ru(1|l,n,e,a))}function Yr(t,l){gi(8390656,8,t,l)}function yf(t,l){Si(2048,8,t,l)}function tv(t){W.flags|=4;var l=W.updateQueue;if(l===null)l=vi(),W.updateQueue=l,l.events=[t];else{var e=l.events;e===null?l.events=[t]:e.push(t)}}function Gr(t){var l=Gt().memoizedState;return tv({ref:l,nextImpl:t}),function(){if((St&2)!==0)throw Error(d(440));return l.impl.apply(void 0,arguments)}}function Xr(t,l){return Si(4,2,t,l)}function Qr(t,l){return Si(4,4,t,l)}function Lr(t,l){if(typeof l=="function"){t=t();var e=l(t);return function(){typeof e=="function"?e():l(null)}}if(l!=null)return t=t(),l.current=t,function(){l.current=null}}function Vr(t,l,e){e=e!=null?e.concat([t]):null,Si(4,4,Lr.bind(null,l,t),e)}function gf(){}function Zr(t,l){var e=Gt();l=l===void 0?null:l;var a=e.memoizedState;return l!==null&&nf(l,a[1])?a[0]:(e.memoizedState=[t,l],t)}function wr(t,l){var e=Gt();l=l===void 0?null:l;var a=e.memoizedState;if(l!==null&&nf(l,a[1]))return a[0];if(a=t(),Ba){Le(!0);try{t()}finally{Le(!1)}}return e.memoizedState=[a,l],a}function Sf(t,l,e){return e===void 0||(De&1073741824)!==0&&(ct&261930)===0?t.memoizedState=l:(t.memoizedState=e,t=l0(),W.lanes|=t,na|=t,e)}function Kr(t,l,e,a){return Hl(e,l)?e:Pe.current!==null?(t=Sf(t,e,a),Hl(t,l)||(wt=!0),t):(De&106)===0||(De&1073741824)!==0&&(ct&261930)===0?(wt=!0,t.memoizedState=e):(t=l0(),W.lanes|=t,na|=t,l)}function Jr(t,l,e,a,u){var n=w.p;w.p=n!==0&&8>n?n:8;var i=q.T,c={};c.types=i!==null?i.types:null,q.T=c,Ef(t,!1,l,e);try{var s=u(),y=q.S;if(y!==null&&y(c,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var T=$1(s,a);fn(t,l,T,Xl(t))}else fn(t,l,a,Xl(t))}catch(N){fn(t,l,{then:function(){},status:"rejected",reason:N},Xl())}finally{w.p=n,i!==null&&c.types!==null&&(i.types=c.types),q.T=i}}function lv(){}function bf(t,l,e,a){if(t.tag!==5)throw Error(d(476));var u=kr(t).queue;Jr(t,u,l,Cl,e===null?lv:function(){return $r(t),e(a)})}function kr(t){var l=t.memoizedState;if(l!==null)return l;l={memoizedState:Cl,baseState:Cl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ue,lastRenderedState:Cl},next:null};var e={};return l.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ue,lastRenderedState:e},next:null},t.memoizedState=l,t=t.alternate,t!==null&&(t.memoizedState=l),l}function $r(t){var l=kr(t);l.next===null&&(l=t.alternate.memoizedState),fn(t,l.next.queue,{},Xl())}function Tf(){return il(Mu)}function Fr(){return Gt().memoizedState}function Wr(){return Gt().memoizedState}function ev(t){for(var l=t.return;l!==null;){switch(l.tag){case 24:case 3:var e=Xl();t=We(e);var a=Ie(l,t,e);a!==null&&(Ml(a,l,e),ln(a,l,e)),l={cache:Jc()},t.payload=l;return}l=l.return}}function av(t,l,e){var a=Xl();e={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},bi(t)?Pr(l,e):(e=Yc(t,l,e,a),e!==null&&(Ml(e,t,a),td(e,l,a)))}function Ir(t,l,e){var a=Xl();fn(t,l,e,a)}function fn(t,l,e,a){var u={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(bi(t))Pr(l,u);else{var n=t.alternate;if(t.lanes===0&&(n===null||n.lanes===0)&&(n=l.lastRenderedReducer,n!==null))try{var i=l.lastRenderedState,c=n(i,e);if(u.hasEagerState=!0,u.eagerState=c,Hl(c,i))return Fn(t,l,u,0),jt===null&&$n(),!1}catch{}if(e=Yc(t,l,u,a),e!==null)return Ml(e,t,a),td(e,l,a),!0}return!1}function Ef(t,l,e,a){if(a={lane:2,revertLane:rs(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},bi(t)){if(l)throw Error(d(479))}else l=Yc(t,e,a,2),l!==null&&Ml(l,t,2)}function bi(t){var l=t.alternate;return t===W||l!==null&&l===W}function Pr(t,l){su=di=!0;var e=t.pending;e===null?l.next=l:(l.next=e.next,e.next=l),t.pending=l}function td(t,l,e){if((e&4194048)!==0){var a=l.lanes;a&=t.pendingLanes,e|=a,l.lanes=e,to(t,e)}}var Ti={readContext:il,use:mi,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt,useEffectEvent:qt},ld={readContext:il,use:mi,useCallback:function(t,l){return Sl().memoizedState=[t,l===void 0?null:l],t},useContext:il,useEffect:Yr,useImperativeHandle:function(t,l,e){e=e!=null?e.concat([t]):null,gi(4194308,4,Lr.bind(null,l,t),e)},useLayoutEffect:function(t,l){return gi(4194308,4,t,l)},useInsertionEffect:function(t,l){gi(4,2,t,l)},useMemo:function(t,l){var e=Sl();l=l===void 0?null:l;var a=t();if(Ba){Le(!0);try{t()}finally{Le(!1)}}return e.memoizedState=[a,l],a},useReducer:function(t,l,e){var a=Sl();if(e!==void 0){var u=e(l);if(Ba){Le(!0);try{e(l)}finally{Le(!1)}}}else u=l;return a.memoizedState=a.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},a.queue=t,t=t.dispatch=av.bind(null,W,t),[a.memoizedState,t]},useRef:function(t){var l=Sl();return t={current:t},l.memoizedState=t},useState:function(t){t=vf(t);var l=t.queue,e=Ir.bind(null,W,l);return l.dispatch=e,[t.memoizedState,e]},useDebugValue:gf,useDeferredValue:function(t,l){var e=Sl();return Sf(e,t,l)},useTransition:function(){var t=vf(!1);return t=Jr.bind(null,W,t.queue,!0,!1),Sl().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,l,e){var a=W,u=Sl();if(lt){if(e===void 0)throw Error(d(407));e=e()}else{if(e=l(),jt===null)throw Error(d(349));(ct&127)!==0||zr(a,l,e)}u.memoizedState=e;var n={value:e,getSnapshot:l};return u.queue=n,Yr(xr.bind(null,a,n,t),[t]),a.flags|=2048,ru(9,{destroy:void 0},Nr.bind(null,a,n,e,l),null),e},useId:function(){var t=Sl(),l=jt.identifierPrefix;if(lt){var e=de,a=re;e=(a&~(1<<32-Ul(a)-1)).toString(32)+e,l="_"+l+"R_"+e,e=hi++,0<e&&(l+="H"+e.toString(32)),l+="_"}else e=F1++,l="_"+l+"r_"+e.toString(32)+"_";return t.memoizedState=l},useHostTransitionStatus:Tf,useFormState:Ur,useActionState:Ur,useOptimistic:function(t){var l=Sl();l.memoizedState=l.baseState=t;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return l.queue=e,l=Ef.bind(null,W,!0,e),e.dispatch=l,[t,l]},useMemoCache:rf,useCacheRefresh:function(){return Sl().memoizedState=ev.bind(null,W)},useEffectEvent:function(t){var l=Sl(),e={impl:t};return l.memoizedState=e,function(){if((St&2)!==0)throw Error(d(440));return e.impl.apply(void 0,arguments)}}},ed={readContext:il,use:mi,useCallback:Zr,useContext:il,useEffect:yf,useImperativeHandle:Vr,useInsertionEffect:Xr,useLayoutEffect:Qr,useMemo:wr,useReducer:yi,useRef:Br,useState:function(){return yi(Ue)},useDebugValue:gf,useDeferredValue:function(t,l){var e=Gt();return Kr(e,_t.memoizedState,t,l)},useTransition:function(){var t=yi(Ue)[0],l=Gt().memoizedState;return[typeof t=="boolean"?t:cn(t),l]},useSyncExternalStore:Er,useId:Fr,useHostTransitionStatus:Tf,useFormState:Rr,useActionState:Rr,useOptimistic:function(t,l){var e=Gt();return jr(e,_t,t,l)},useMemoCache:rf,useCacheRefresh:Wr,useEffectEvent:Gr},uv={readContext:il,use:mi,useCallback:Zr,useContext:il,useEffect:yf,useImperativeHandle:Vr,useInsertionEffect:Xr,useLayoutEffect:Qr,useMemo:wr,useReducer:hf,useRef:Br,useState:function(){return hf(Ue)},useDebugValue:gf,useDeferredValue:function(t,l){var e=Gt();return _t===null?Sf(e,t,l):Kr(e,_t.memoizedState,t,l)},useTransition:function(){var t=hf(Ue)[0],l=Gt().memoizedState;return[typeof t=="boolean"?t:cn(t),l]},useSyncExternalStore:Er,useId:Fr,useHostTransitionStatus:Tf,useFormState:qr,useActionState:qr,useOptimistic:function(t,l){var e=Gt();return _t!==null?jr(e,_t,t,l):(e.baseState=t,[t,e.queue.dispatch])},useMemoCache:rf,useCacheRefresh:Wr,useEffectEvent:Gr};function zf(t,l,e,a){l=t.memoizedState,e=e(a,l),e=e==null?l:tt({},l,e),t.memoizedState=e,t.lanes===0&&(t.updateQueue.baseState=e)}var Nf={enqueueSetState:function(t,l,e){t=t._reactInternals;var a=Xl(),u=We(a);u.payload=l,e!=null&&(u.callback=e),l=Ie(t,u,a),l!==null&&(Ml(l,t,a),ln(l,t,a))},enqueueReplaceState:function(t,l,e){t=t._reactInternals;var a=Xl(),u=We(a);u.tag=1,u.payload=l,e!=null&&(u.callback=e),l=Ie(t,u,a),l!==null&&(Ml(l,t,a),ln(l,t,a))},enqueueForceUpdate:function(t,l){t=t._reactInternals;var e=Xl(),a=We(e);a.tag=2,l!=null&&(a.callback=l),l=Ie(t,a,e),l!==null&&(Ml(l,t,e),ln(l,t,e))}};function ad(t,l,e,a,u,n,i){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,n,i):l.prototype&&l.prototype.isPureReactComponent?!Ju(e,a)||!Ju(u,n):!0}function ud(t,l,e,a){t=l.state,typeof l.componentWillReceiveProps=="function"&&l.componentWillReceiveProps(e,a),typeof l.UNSAFE_componentWillReceiveProps=="function"&&l.UNSAFE_componentWillReceiveProps(e,a),l.state!==t&&Nf.enqueueReplaceState(l,l.state,null)}function Ya(t,l){var e=l;if("ref"in l){e={};for(var a in l)a!=="ref"&&(e[a]=l[a])}if(t=t.defaultProps){e===l&&(e=tt({},e));for(var u in t)e[u]===void 0&&(e[u]=t[u])}return e}function nd(t){kn(t)}function id(t){console.error(t)}function cd(t){kn(t)}function Ei(t,l){try{var e=t.onUncaughtError;e(l.value,{componentStack:l.stack})}catch(a){setTimeout(function(){throw a})}}function fd(t,l,e){try{var a=t.onCaughtError;a(e.value,{componentStack:e.stack,errorBoundary:l.tag===1?l.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function xf(t,l,e){return e=We(e),e.tag=3,e.payload={element:null},e.callback=function(){Ei(t,l)},e}function sd(t){return t=We(t),t.tag=3,t}function od(t,l,e,a){var u=e.type.getDerivedStateFromError;if(typeof u=="function"){var n=a.value;t.payload=function(){return u(n)},t.callback=function(){fd(l,e,a)}}var i=e.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){fd(l,e,a),typeof u!="function"&&(ia===null?ia=new Set([this]):ia.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function nv(t,l,e,a,u){if(e.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(l=e.alternate,l!==null&&Ma(l,e,u,!0),e=cl.current,e!==null){switch(e.tag){case 31:case 13:case 19:return hl===null?Li():e.alternate===null&&Bt===0&&(Bt=3),e.flags&=-257,e.flags|=65536,e.lanes=u,a===ci?e.flags|=16384:(l=e.updateQueue,l===null?e.updateQueue=new Set([a]):l.add(a),fs(t,a,u)),!1;case 22:return e.flags|=65536,a===ci?e.flags|=16384:(l=e.updateQueue,l===null?(l={transitions:null,markerInstances:null,retryQueue:new Set([a])},e.updateQueue=l):(e=l.retryQueue,e===null?l.retryQueue=new Set([a]):e.add(a)),fs(t,a,u)),!1}throw Error(d(435,e.tag))}return fs(t,a,u),Li(),!1}if(lt)return l=cl.current,l!==null?((l.flags&65536)===0&&(l.flags|=256),l.flags|=65536,l.lanes=u,a!==Vc&&(t=Error(d(422),{cause:a}),Fu(Kl(t,e)))):(a!==Vc&&(l=Error(d(423),{cause:a}),Fu(Kl(l,e))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,a=Kl(a,e),u=xf(t.stateNode,a,u),Pc(t,u),Bt!==4&&(Bt=2)),!1;var n=Error(d(520),{cause:a});if(n=Kl(n,e),yn===null?yn=[n]:yn.push(n),Bt!==4&&(Bt=2),l===null)return!0;a=Kl(a,e),e=l;do{switch(e.tag){case 3:return e.flags|=65536,t=u&-u,e.lanes|=t,t=xf(e.stateNode,a,t),Pc(e,t),!1;case 1:if(l=e.type,n=e.stateNode,(e.flags&128)===0&&(typeof l.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(ia===null||!ia.has(n))))return e.flags|=65536,u&=-u,e.lanes|=u,u=sd(u),od(u,t,e,a),Pc(e,u),!1;break;case 22:if(e.memoizedState!==null)return e.flags|=65536,!1}e=e.return}while(e!==null);return!1}var _f=Error(d(461)),wt=!1;function Ft(t,l,e,a){l.child=t===null?vr(l,null,e,a):qa(l,t.child,e,a)}function rd(t,l,e,a,u){e=e.render;var n=l.ref;if("ref"in a){var i={};for(var c in a)c!=="ref"&&(i[c]=a[c])}else i=a;return Ca(l),a=cf(t,l,e,i,n,u),c=ff(),t!==null&&!wt?(sf(t,l,u),Re(t,l,u)):(lt&&c&&ti(l),l.flags|=1,Ft(t,l,a,u),l.child)}function dd(t,l,e,a,u){if(t===null){var n=e.type;return typeof n=="function"&&!Gc(n)&&n.defaultProps===void 0&&e.compare===null?(l.tag=15,l.type=n,hd(t,l,n,a,u)):(t=In(e.type,null,a,l,l.mode,u),t.ref=l.ref,t.return=l,l.child=t)}if(n=t.child,!Uf(t,u)){var i=n.memoizedProps;if(e=e.compare,e=e!==null?e:Ju,e(i,a)&&t.ref===l.ref)return Re(t,l,u)}return l.flags|=1,t=Ae(n,a),t.ref=l.ref,t.return=l,l.child=t}function hd(t,l,e,a,u){if(t!==null){var n=t.memoizedProps;if(Ju(n,a)&&t.ref===l.ref)if(wt=!1,l.pendingProps=a=n,Uf(t,u))(t.flags&131072)!==0&&(wt=!0);else return l.lanes=t.lanes,Re(t,l,u)}return pf(t,l,e,a,u)}function vd(t,l,e,a){var u=a.children,n=t!==null?t.memoizedState:null;if(t===null&&l.stateNode===null&&(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((l.flags&128)!==0){if(n=n!==null?n.baseLanes|e:e,t!==null){for(a=l.child=t.child,u=0;a!==null;)u=u|a.lanes|a.childLanes,a=a.sibling;a=u&~n}else a=0,l.child=null;return md(t,l,n,e,a)}if((e&536870912)!==0)l.memoizedState={baseLanes:0,cachePool:null},t!==null&&ni(l,n!==null?n.cachePool:null),n!==null?gr(l,n):lf(),Sr(l);else return a=l.lanes=536870912,md(t,l,n!==null?n.baseLanes|e:e,e,a)}else n!==null?(ni(l,n.cachePool),gr(l,n),la(),l.memoizedState=null):(t!==null&&ni(l,null),lf(),la());return Ft(t,l,u,e),l.child}function sn(t,l){return t!==null&&t.tag===22||l.stateNode!==null||(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.sibling}function md(t,l,e,a,u){var n=$c();return n=n===null?null:{parent:Vt._currentValue,pool:n},l.memoizedState={baseLanes:e,cachePool:n},t!==null&&ni(l,null),lf(),Sr(l),t!==null&&Ma(t,l,a,!0),l.childLanes=u,null}function zi(t,l){return l=Ni({mode:l.mode,children:l.children},t.mode),l.ref=t.ref,t.child=l,l.return=t,l}function yd(t,l,e){return qa(l,t.child,null,e),t=zi(l,l.pendingProps),t.flags|=2,ql(l),l.memoizedState=null,t}function iv(t,l,e){var a=l.pendingProps,u=(l.flags&128)!==0;if(l.flags&=-129,t===null){if(lt){if(a.mode==="hidden")return t=zi(l,a),l.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},sn(null,t);if(af(l),(t=Ot)?(t=L0(t,$l),t=t!==null&&t.data==="&"?t:null,t!==null&&(l.memoizedState={dehydrated:t,treeContext:we!==null?{id:re,overflow:de}:null,retryLane:536870912,hydrationErrors:null},e=Po(t),e.return=l,l.child=e,ll=l,Ot=null)):t=null,t===null)throw Je(l);return l.lanes=536870912,null}return zi(l,a)}var n=t.memoizedState;if(n!==null){var i=n.dehydrated;if(af(l),u)if(l.flags&256)l.flags&=-257,l=yd(t,l,e);else if(l.memoizedState!==null)l.child=t.child,l.flags|=128,l=null;else throw Error(d(558));else if(wt||Ma(t,l,e,!1),u=(e&t.childLanes)!==0,wt||u){if(Pe.current===null){if(a=jt,a!==null&&(i=lo(a,e),i!==0&&i!==n.retryLane))throw n.retryLane=i,pa(t,i),Ml(a,t,i),_f;Li()}l=yd(t,l,e)}else t=n.treeContext,Ot=Wl(i.nextSibling),ll=l,lt=!0,Ke=null,$l=!1,t!==null&&er(l,t),l=zi(l,a),l.flags|=134221824;return l}return t=Ae(t.child,{mode:a.mode,children:a.children}),t.ref=l.ref,l.child=t,t.return=l,t}function du(t,l){var e=l.ref;if(e===null)t!==null&&t.ref!==null&&(l.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(d(284));(t===null||t.ref!==e)&&(l.flags|=4194816)}}function pf(t,l,e,a,u){return Ca(l),e=cf(t,l,e,a,void 0,u),a=ff(),t!==null&&!wt?(sf(t,l,u),Re(t,l,u)):(lt&&a&&ti(l),l.flags|=1,Ft(t,l,e,u),l.child)}function gd(t,l,e,a,u,n){return Ca(l),l.updateQueue=null,e=Tr(l,a,e,u),br(t),a=ff(),t!==null&&!wt?(sf(t,l,n),Re(t,l,n)):(lt&&a&&ti(l),l.flags|=1,Ft(t,l,e,n),l.child)}function Sd(t,l,e,a,u){if(Ca(l),l.stateNode===null){var n=eu,i=e.contextType;typeof i=="object"&&i!==null&&(n=il(i)),n=new e(a,n),l.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Nf,l.stateNode=n,n._reactInternals=l,n=l.stateNode,n.props=a,n.state=l.memoizedState,n.refs={},Wc(l),i=e.contextType,n.context=typeof i=="object"&&i!==null?il(i):eu,n.state=l.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(zf(l,e,i,a),n.state=l.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(i=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),i!==n.state&&Nf.enqueueReplaceState(n,n.state,null),an(l,a,n,u),en(),n.state=l.memoizedState),typeof n.componentDidMount=="function"&&(l.flags|=4194308),a=!0}else if(t===null){n=l.stateNode;var c=l.memoizedProps,s=Ya(e,c);n.props=s;var y=n.context,T=e.contextType;i=eu,typeof T=="object"&&T!==null&&(i=il(T));var N=e.getDerivedStateFromProps;T=typeof N=="function"||typeof n.getSnapshotBeforeUpdate=="function",c=l.pendingProps!==c,T||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(c||y!==i)&&ud(l,n,a,i),Fe=!1;var h=l.memoizedState;n.state=h,an(l,a,n,u),en(),y=l.memoizedState,c||h!==y||Fe?(typeof N=="function"&&(zf(l,e,N,a),y=l.memoizedState),(s=Fe||ad(l,e,s,a,h,y,i))?(T||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(l.flags|=4194308)):(typeof n.componentDidMount=="function"&&(l.flags|=4194308),l.memoizedProps=a,l.memoizedState=y),n.props=a,n.state=y,n.context=i,a=s):(typeof n.componentDidMount=="function"&&(l.flags|=4194308),a=!1)}else{n=l.stateNode,Ic(t,l),i=l.memoizedProps,T=Ya(e,i),n.props=T,N=l.pendingProps,h=n.context,y=e.contextType,s=eu,typeof y=="object"&&y!==null&&(s=il(y)),c=e.getDerivedStateFromProps,(y=typeof c=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(i!==N||h!==s)&&ud(l,n,a,s),Fe=!1,h=l.memoizedState,n.state=h,an(l,a,n,u),en();var b=l.memoizedState;i!==N||h!==b||Fe||t!==null&&t.dependencies!==null&&ai(t.dependencies)?(typeof c=="function"&&(zf(l,e,c,a),b=l.memoizedState),(T=Fe||ad(l,e,T,a,h,b,s)||t!==null&&t.dependencies!==null&&ai(t.dependencies))?(y||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(a,b,s),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(a,b,s)),typeof n.componentDidUpdate=="function"&&(l.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(l.flags|=1024)):(typeof n.componentDidUpdate!="function"||i===t.memoizedProps&&h===t.memoizedState||(l.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&h===t.memoizedState||(l.flags|=1024),l.memoizedProps=a,l.memoizedState=b),n.props=a,n.state=b,n.context=s,a=T):(typeof n.componentDidUpdate!="function"||i===t.memoizedProps&&h===t.memoizedState||(l.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&h===t.memoizedState||(l.flags|=1024),a=!1)}return n=a,du(t,l),a=(l.flags&128)!==0,n||a?(n=l.stateNode,e=a&&typeof e.getDerivedStateFromError!="function"?null:n.render(),l.flags|=1,t!==null&&a?(l.child=qa(l,t.child,null,u),l.child=qa(l,null,e,u)):Ft(t,l,e,u),l.memoizedState=n.state,t=l.child):t=Re(t,l,u),t}function bd(t,l,e,a){return Aa(),l.flags|=256,Ft(t,l,e,a),l.child}var jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Af(t){return{baseLanes:t,cachePool:fr()}}function Of(t,l,e){return t=t!==null?t.childLanes&~e:0,l&&(t|=Gl),t}function Td(t,l,e){var a=l.pendingProps,u=!1,n=(l.flags&128)!==0,i;if((i=n)||(i=t!==null&&t.memoizedState===null?!1:(fl.current&2)!==0),i&&(u=!0,l.flags&=-129),i=(l.flags&32)!==0,l.flags&=-33,t===null){if(lt){if(u?ta(l):la(),(t=Ot)?(t=L0(t,$l),t=t!==null&&t.data!=="&"?t:null,t!==null&&(l.memoizedState={dehydrated:t,treeContext:we!==null?{id:re,overflow:de}:null,retryLane:536870912,hydrationErrors:null},e=Po(t),e.return=l,l.child=e,ll=l,Ot=null)):t=null,t===null)throw Je(l);return As(t)?l.lanes=32:l.lanes=536870912,null}return n=a.children,a=a.fallback,u?(la(),u=l.mode,n=Ni({mode:"hidden",children:n},u),a=ja(a,u,e,null),n.return=l,a.return=l,n.sibling=a,l.child=n,a=l.child,a.memoizedState=Af(e),a.childLanes=Of(t,i,e),l.memoizedState=jf,sn(null,a)):(ta(l),Mf(l,n))}var c=t.memoizedState;if(c!==null){var s=c.dehydrated;if(s!==null)return cv(t,l,n,i,a,s,c,e)}return u?(la(),u=a.fallback,n=l.mode,c=t.child,s=c.sibling,a=Ae(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,s!==null?u=Ae(s,u):(u=ja(u,n,e,null),u.flags|=2),u.return=l,a.return=l,a.sibling=u,l.child=a,sn(null,a),a=l.child,u=t.child.memoizedState,u===null?u=Af(e):(n=u.cachePool,n!==null?(c=Vt._currentValue,n=n.parent!==c?{parent:c,pool:c}:n):n=fr(),u={baseLanes:u.baseLanes|e,cachePool:n}),a.memoizedState=u,a.childLanes=Of(t,i,e),l.memoizedState=jf,sn(t.child,a)):(ta(l),e=t.child,t=e.sibling,e=Ae(e,{mode:"visible",children:a.children}),e.return=l,e.sibling=null,t!==null&&(i=l.deletions,i===null?(l.deletions=[t],l.flags|=16):i.push(t)),l.child=e,l.memoizedState=null,e)}function Mf(t,l){return l=Ni({mode:"visible",children:l},t.mode),l.return=t,t.child=l}function Ni(t,l){return t=pl(22,t,null,l),t.lanes=0,t}function xi(t,l,e){return qa(l,t.child,null,e),t=Mf(l,l.pendingProps.children),t.flags|=2,l.memoizedState=null,t}function cv(t,l,e,a,u,n,i,c){if(e)return l.flags&256?(ta(l),l.flags&=-257,xi(t,l,c)):l.memoizedState!==null?(la(),l.child=t.child,l.flags|=128,null):(la(),n=u.fallback,i=l.mode,u=Ni({mode:"visible",children:u.children},i),n=ja(n,i,c,null),n.flags|=2,u.return=l,n.return=l,u.sibling=n,l.child=u,qa(l,t.child,null,c),u=l.child,u.memoizedState=Af(c),u.childLanes=Of(t,a,c),l.memoizedState=jf,sn(null,u));if(ta(l),As(n)){if(a=n.nextSibling&&n.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(u=Error(d(419)),u.stack="",u.digest=a,Fu({value:u,source:null,stack:null})),xi(t,l,c)}if(wt||Ma(t,l,c,!1),a=(c&t.childLanes)!==0,wt||a){if(Pe.current!==null)return xi(t,l,c);if(a=jt,a!==null&&(u=lo(a,c),u!==0&&u!==i.retryLane))throw i.retryLane=u,pa(t,u),Ml(a,t,u),_f;return js(n)||Li(),xi(t,l,c)}return js(n)?(l.flags|=192,l.child=t.child,null):(t=i.treeContext,Ot=Wl(n.nextSibling),ll=l,lt=!0,Ke=null,$l=!1,t!==null&&er(l,t),l=Mf(l,u.children),l.flags|=134221824,l)}function Ed(t,l,e){t.lanes|=l;var a=t.alternate;a!==null&&(a.lanes|=l),ei(t.return,l,e)}function zd(t){for(var l=null;t!==null;){var e=t.alternate;e!==null&&ri(e)===null&&(l=t),t=t.sibling}return l}function _i(t,l,e,a,u,n){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:l,rendering:null,renderingStartTime:0,last:a,tail:e,tailMode:u,treeForkCount:n}:(i.isBackwards=l,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=e,i.tailMode=u,i.treeForkCount=n)}function Cf(t){var l=t.child;for(t.child=null;l!==null;){var e=l.sibling;l.sibling=t.child,t.child=l,l=e}}function Df(t,l,e){var a=l.pendingProps,u=a.revealOrder,n=a.tail;a=a.children;var i=fl.current;if(l.flags&128)return un(l,i),null;var c=(i&2)!==0;if(c?(i=i&1|2,l.flags|=128):i&=1,un(l,i),u==="backwards"&&t!==null?(Cf(t),Ft(t,l,a,e),Cf(t)):Ft(t,l,a,e),a=lt?$u:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=l.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ed(t,e,l);else if(t.tag===19)Ed(t,e,l);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break t;for(;t.sibling===null;){if(t.return===null||t.return===l)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":e=zd(l.child),e===null?(u=l.child,l.child=null):(u=e.sibling,e.sibling=null,Cf(l)),_i(l,!0,u,null,n,a);break;case"unstable_legacy-backwards":for(e=null,u=l.child,l.child=null;u!==null;){if(t=u.alternate,t!==null&&ri(t)===null){l.child=u;break}t=u.sibling,u.sibling=e,e=u,u=t}_i(l,!0,e,null,n,a);break;case"together":_i(l,!1,null,null,void 0,a);break;case"independent":l.memoizedState=null;break;default:e=zd(l.child),e===null?(u=l.child,l.child=null):(u=e.sibling,e.sibling=null),_i(l,!1,u,e,n,a)}return l.child}function Nd(t,l,e){var a=l.pendingProps;return ke(l,l.type,a.value),Ft(t,l,a.children,e),l.child}function Re(t,l,e){if(t!==null&&(l.dependencies=t.dependencies),na|=l.lanes,(e&l.childLanes)===0)if(t!==null){if(Ma(t,l,e,!1),(e&l.childLanes)===0)return null}else return null;if(t!==null&&l.child!==t.child)throw Error(d(153));if(l.child!==null){for(t=l.child,e=Ae(t,t.pendingProps),l.child=e,e.return=l;t.sibling!==null;)t=t.sibling,e=e.sibling=Ae(t,t.pendingProps),e.return=l;e.sibling=null}return l.child}function Uf(t,l){return(t.lanes&l)!==0?!0:(t=t.dependencies,!!(t!==null&&ai(t)))}function fv(t,l,e){switch(l.tag){case 3:Xe(l,l.stateNode.containerInfo),ke(l,Vt,t.memoizedState.cache),Aa();break;case 27:case 5:zl(l);break;case 4:Xe(l,l.stateNode.containerInfo);break;case 10:ke(l,l.type,l.memoizedProps.value);break;case 31:if(l.memoizedState!==null)return l.flags|=128,af(l),null;break;case 13:var a=l.memoizedState;if(a!==null){if(a.dehydrated!==null)return ta(l),l.flags|=128,null;a=Ma(t,l,e,!1);var u=l.child.childLanes;return a||(e&u)!==0?Td(t,l,e):(ta(l),t=Re(t,l,e),t!==null?t.sibling:null)}ta(l);break;case 19:if(l.flags&128)return Df(t,l,e);if(u=(t.flags&128)!==0,a=(e&l.childLanes)!==0,a||(Ma(t,l,e,!1),a=(e&l.childLanes)!==0),u){if(a)return Df(t,l,e);l.flags|=128}if(u=l.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),un(l,fl.current),a)break;return null;case 22:return l.lanes=0,vd(t,l,e,l.pendingProps);case 24:ke(l,Vt,t.memoizedState.cache)}return Re(t,l,e)}function xd(t,l,e){if(t!==null)if(t.memoizedProps!==l.pendingProps)wt=!0;else{if(!Uf(t,e)&&(l.flags&128)===0)return wt=!1,fv(t,l,e);wt=(t.flags&131072)!==0}else wt=!1,lt&&(l.flags&1048576)!==0&&lr(l,$u,l.index);switch(l.lanes=0,l.tag){case 16:t:{var a=l.pendingProps;if(t=Ra(l.elementType),l.type=t,typeof t=="function")Gc(t)?(a=Ya(t,a),l.tag=1,l=Sd(null,l,t,a,e)):(l.tag=0,l=pf(null,l,t,a,e));else{if(t!=null){var u=t.$$typeof;if(u===j){l.tag=11,l=rd(null,l,t,a,e);break t}else if(u===gt){l.tag=14,l=dd(null,l,t,a,e);break t}else if(u===Ut){l.tag=10,l.type=t,l=Nd(null,l,e);break t}}throw l=st(t)||t,Error(d(306,l,""))}}return l;case 0:return pf(t,l,l.type,l.pendingProps,e);case 1:return a=l.type,u=Ya(a,l.pendingProps),Sd(t,l,a,u,e);case 3:t:{if(Xe(l,l.stateNode.containerInfo),t===null)throw Error(d(387));a=l.pendingProps;var n=l.memoizedState;u=n.element,Ic(t,l),an(l,a,null,e);var i=l.memoizedState;if(a=i.cache,ke(l,Vt,a),a!==n.cache&&Kc(l,[Vt],e,!0),en(),a=i.element,n.isDehydrated)if(n={element:a,isDehydrated:!1,cache:i.cache},l.updateQueue.baseState=n,l.memoizedState=n,l.flags&256){l=bd(t,l,a,e);break t}else if(a!==u){u=Kl(Error(d(424)),l),Fu(u),l=bd(t,l,a,e);break t}else for(t=l.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ot=Wl(t.firstChild),ll=l,lt=!0,Ke=null,$l=!0,e=vr(l,null,a,e),l.child=e;e;)e.flags=e.flags&-3|134221824,e=e.sibling;else{if(Aa(),a===u){l=Re(t,l,e);break t}Ft(t,l,a,e)}l=l.child}return l;case 26:return du(t,l),t===null?(e=$0(l.type,null,l.pendingProps,null))?l.memoizedState=e:lt||(l.stateNode=A0(l.type,l.pendingProps,Qt.current,l)):l.memoizedState=$0(l.type,t.memoizedProps,l.pendingProps,t.memoizedState),null;case 27:return zl(l),t===null&&lt&&(a=l.stateNode=w0(l.type,l.pendingProps,Qt.current),ll=l,$l=!0,u=Ot,sa(l.type)?(Os=u,Ot=Wl(a.firstChild)):Ot=u),Ft(t,l,l.pendingProps.children,e),du(t,l),t===null&&(l.flags|=4194304),l.child;case 5:return t===null&&lt&&((u=a=Ot)&&(a=em(a,l.type,l.pendingProps,$l),a!==null?(l.stateNode=a,ll=l,Ot=Wl(a.firstChild),$l=!1,u=!0):u=!1),u||Je(l)),zl(l),u=l.type,n=l.pendingProps,i=t!==null?t.memoizedProps:null,a=n.children,Ts(u,n)?a=null:i!==null&&Ts(u,i)&&(l.flags|=32),l.memoizedState!==null&&(u=cf(t,l,W1,null,null,e),Mu._currentValue=u),du(t,l),Ft(t,l,a,e),l.child;case 6:return t===null&&lt&&((t=e=Ot)&&(e=am(e,l.pendingProps,$l),e!==null?(l.stateNode=e,ll=l,Ot=null,t=!0):t=!1),t||Je(l)),null;case 13:return Td(t,l,e);case 4:return Xe(l,l.stateNode.containerInfo),a=l.pendingProps,t===null?l.child=qa(l,null,a,e):Ft(t,l,a,e),l.child;case 11:return rd(t,l,l.type,l.pendingProps,e);case 7:return a=l.pendingProps,du(t,l),Ft(t,l,a,e),l.child;case 8:return Ft(t,l,l.pendingProps.children,e),l.child;case 12:return Ft(t,l,l.pendingProps.children,e),l.child;case 10:return Nd(t,l,e);case 9:return u=l.type._context,a=l.pendingProps.children,Ca(l),u=il(u),a=a(u),l.flags|=1,Ft(t,l,a,e),l.child;case 14:return dd(t,l,l.type,l.pendingProps,e);case 15:return hd(t,l,l.type,l.pendingProps,e);case 19:return Df(t,l,e);case 31:return iv(t,l,e);case 22:return vd(t,l,e,l.pendingProps);case 24:return Ca(l),a=il(Vt),t===null?(u=$c(),u===null&&(u=jt,n=Jc(),u.pooledCache=n,n.refCount++,n!==null&&(u.pooledCacheLanes|=e),u=n),l.memoizedState={parent:a,cache:u},Wc(l),ke(l,Vt,u)):((t.lanes&e)!==0&&(Ic(t,l),an(l,null,null,e),en()),u=t.memoizedState,n=l.memoizedState,u.parent!==a?(u={parent:a,cache:a},l.memoizedState=u,l.lanes===0&&(l.memoizedState=l.updateQueue.baseState=u),ke(l,Vt,a)):(a=n.cache,ke(l,Vt,a),a!==u.cache&&Kc(l,[Vt],e,!0))),Ft(t,l,l.pendingProps.children,e),l.child;case 30:return l.stateNode===null&&(l.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=l.pendingProps,a.name!=null&&a.name!=="auto"?l.flags|=t===null?18882560:18874368:lt&&ti(l),t!==null&&t.memoizedProps.name!==a.name?l.flags|=4194816:du(t,l),Ft(t,l,a.children,e),l.child;case 29:throw l.pendingProps}throw Error(d(156,l.tag))}function He(t){t.flags|=4}function Rf(t,l,e,a,u){var n;if((n=(t.mode&32)!==0)&&(n=e===null?P0(l,a):P0(l,a)&&(a.src!==e.src||a.srcSet!==e.srcSet)),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(n0())t.flags|=8192;else throw Ha=ci,Fc}else t.flags&=-16777217}function _d(t,l){if(l.type!=="stylesheet"||(l.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!th(l))if(n0())t.flags|=8192;else throw Ha=ci,Fc}function pi(t,l){l!==null&&(t.flags|=4),t.flags&16384&&(l=t.tag!==22?Is():536870912,t.lanes|=l,gu|=l)}function on(t,l){if(!lt)switch(t.tailMode){case"visible":break;case"collapsed":for(var e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?l||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null;break;default:for(l=t.tail,e=null;l!==null;)l.alternate!==null&&(e=l),l=l.sibling;e===null?t.tail=null:e.sibling=null}}function Mt(t){var l=t.alternate!==null&&t.alternate.child===t.child,e=0,a=0;if(l)for(var u=t.child;u!==null;)e|=u.lanes|u.childLanes,a|=u.subtreeFlags&1206910976,a|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)e|=u.lanes|u.childLanes,a|=u.subtreeFlags,a|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=a,t.childLanes=e,l}function sv(t,l,e){var a=l.pendingProps;switch(Lc(l),l.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mt(l),null;case 1:return Mt(l),null;case 3:return e=l.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),l.memoizedState.cache!==a&&(l.flags|=2048),Ce(Vt),se(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(t===null||t.child===null)&&(nu(l)?He(l):t===null||t.memoizedState.isDehydrated&&(l.flags&256)===0||(l.flags|=1024,Zc())),Mt(l),null;case 26:var u=l.type,n=l.memoizedState;return t===null?(He(l),n!==null?(Mt(l),_d(l,n)):(Mt(l),Rf(l,u,null,a,e))):n?n!==t.memoizedState?(He(l),Mt(l),_d(l,n)):(Mt(l),l.flags&=-16777217):(t=t.memoizedProps,t!==a&&He(l),Mt(l),Rf(l,u,t,a,e)),null;case 27:if(Nl(l),e=Qt.current,u=l.type,t!==null&&l.stateNode!=null)t.memoizedProps!==a&&He(l);else{if(!a){if(l.stateNode===null)throw Error(d(166));return Mt(l),l.subtreeFlags&=-33554433,null}t=Ll.current,nu(l)?ar(l):(t=w0(u,a,e),l.stateNode=t,He(l))}return Mt(l),l.subtreeFlags&=-33554433,null;case 5:if(Nl(l),u=l.type,t!==null&&l.stateNode!=null)t.memoizedProps!==a&&He(l);else{if(!a){if(l.stateNode===null)throw Error(d(166));return Mt(l),l.subtreeFlags&=-33554433,null}if(n=Ll.current,nu(l))ar(l);else{var i=En(Qt.current);switch(n){case 1:n=i.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:n=i.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":n=i.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":n=i.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":n=i.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?n.multiple=!0:a.size&&(n.size=a.size);break;default:n=typeof a.is=="string"?i.createElement(u,{is:a.is}):i.createElement(u)}}n[nl]=l,n[_l]=a;t:for(i=l.child;i!==null;){if(i.tag===5||i.tag===6)n.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===l)break t;for(;i.sibling===null;){if(i.return===null||i.return===l)break t;i=i.return}i.sibling.return=i.return,i=i.sibling}l.stateNode=n;t:switch(ol(n,u,a),u){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&He(l)}}return Mt(l),l.subtreeFlags&=-33554433,Rf(l,l.type,t===null?null:t.memoizedProps,l.pendingProps,e),null;case 6:if(t&&l.stateNode!=null)t.memoizedProps!==a&&He(l);else{if(typeof a!="string"&&l.stateNode===null)throw Error(d(166));if(t=Qt.current,nu(l)){if(t=l.stateNode,e=l.memoizedProps,a=null,u=ll,u!==null)switch(u.tag){case 27:case 5:a=u.memoizedProps}t[nl]=l,t=!!(t.nodeValue===e||a!==null&&a.suppressHydrationWarning===!0||x0(t.nodeValue,e)),t||Je(l,!0)}else t=En(t).createTextNode(a),t[nl]=l,l.stateNode=t}return Mt(l),null;case 31:if(e=l.memoizedState,t===null||t.memoizedState!==null){if(a=nu(l),e!==null){if(t===null){if(!a)throw Error(d(318));if(t=l.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(557));t[nl]=l}else Aa(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;Mt(l),t=!1}else e=Zc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=e),t=!0;if(!t)return l.flags&256?(ql(l),l):(ql(l),null);if((l.flags&128)!==0)throw Error(d(558))}return Mt(l),null;case 13:if(a=l.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=nu(l),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(d(318));if(u=l.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(d(317));u[nl]=l}else Aa(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;Mt(l),u=!1}else u=Zc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return l.flags&256?(ql(l),l):(ql(l),null)}return ql(l),(l.flags&128)!==0?(l.lanes=e,l):(e=a!==null,t=t!==null&&t.memoizedState!==null,e&&(a=l.child,u=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(u=a.alternate.memoizedState.cachePool.pool),n=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),n!==u&&(a.flags|=2048)),e!==t&&e&&(l.child.flags|=8192),pi(l,l.updateQueue),Mt(l),null);case 4:return se(),t===null&&ms(l.stateNode.containerInfo),l.flags|=67108864,Mt(l),null;case 10:return Ce(l.type),Mt(l),null;case 19:if(uf(l),a=l.memoizedState,a===null)return Mt(l),null;if(u=(l.flags&128)!==0,n=a.rendering,n===null)if(u)on(a,!1);else{if(Bt!==0||t!==null&&(t.flags&128)!==0)for(t=l.child;t!==null;){if(n=ri(t),n!==null){for(l.flags|=128,on(a,!1),t=n.updateQueue,l.updateQueue=t,pi(l,t),l.subtreeFlags=0,t=e,e=l.child;e!==null;)Io(e,t),e=e.sibling;return un(l,fl.current&1|2),lt&&Oe(l,a.treeForkCount),l.child}t=t.sibling}a.tail!==null&&ml()>Yi&&(l.flags|=128,u=!0,on(a,!1),l.lanes=4194304)}else{if(!u)if(t=ri(n),t!==null){if(l.flags|=128,u=!0,t=t.updateQueue,l.updateQueue=t,pi(l,t),on(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!n.alternate&&!lt)return Mt(l),null}else 2*ml()-a.renderingStartTime>Yi&&e!==536870912&&(l.flags|=128,u=!0,on(a,!1),l.lanes=4194304);a.isBackwards?(n.sibling=l.child,l.child=n):(t=a.last,t!==null?t.sibling=n:l.child=n,a.last=n)}if(a.tail!==null){t=a.tail;t:{for(e=t;e!==null;){if(e.alternate!==null){e=!1;break t}e=e.sibling}e=!0}return a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ml(),t.sibling=null,n=fl.current,n=u?n&1|2:n&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!e||lt?un(l,n):(e=n,xt(cl,l),xt(fl,e),hl===null&&(hl=l)),lt&&Oe(l,a.treeForkCount),t}return Mt(l),null;case 22:case 23:return ql(l),ef(),a=l.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(l.flags|=8192):a&&(l.flags|=8192),a?(e&536870912)!==0&&(l.flags&128)===0&&(Mt(l),l.subtreeFlags&6&&(l.flags|=8192)):Mt(l),e=l.updateQueue,e!==null&&pi(l,e.retryQueue),e=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),a=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),a!==e&&(l.flags|=2048),t!==null&&$t(Ua),null;case 24:return e=null,t!==null&&(e=t.memoizedState.cache),l.memoizedState.cache!==e&&(l.flags|=2048),Ce(Vt),Mt(l),null;case 25:return null;case 30:return l.flags|=33554432,Mt(l),null}throw Error(d(156,l.tag))}function ov(t,l){switch(Lc(l),l.tag){case 1:return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 3:return Ce(Vt),se(),t=l.flags,(t&65536)!==0&&(t&128)===0?(l.flags=t&-65537|128,l):null;case 26:case 27:case 5:return Nl(l),null;case 31:if(l.memoizedState!==null){if(ql(l),l.alternate===null)throw Error(d(340));Aa()}return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 13:if(ql(l),t=l.memoizedState,t!==null&&t.dehydrated!==null){if(l.alternate===null)throw Error(d(340));Aa()}return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 19:return uf(l),t=l.flags,t&65536?(l.flags=t&-65537|128,t=l.memoizedState,t!==null&&(t.rendering=null,t.tail=null),l.flags|=4,l):null;case 4:return se(),null;case 10:return Ce(l.type),null;case 22:case 23:return ql(l),ef(),t!==null&&$t(Ua),t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 24:return Ce(Vt),null;case 25:return null;default:return null}}function pd(t,l){switch(Lc(l),l.tag){case 3:Ce(Vt),se();break;case 26:case 27:case 5:Nl(l);break;case 4:se();break;case 31:l.memoizedState!==null&&ql(l);break;case 13:ql(l);break;case 19:uf(l);break;case 10:Ce(l.type);break;case 22:case 23:ql(l),ef(),t!==null&&$t(Ua);break;case 24:Ce(Vt)}}function rn(t,l){try{var e=l.updateQueue,a=e!==null?e.lastEffect:null;if(a!==null){var u=a.next;e=u;do{if((e.tag&t)===t){a=void 0;var n=e.create,i=e.inst;a=n(),i.destroy=a}e=e.next}while(e!==u)}}catch(c){Et(l,l.return,c)}}function ea(t,l,e){try{var a=l.updateQueue,u=a!==null?a.lastEffect:null;if(u!==null){var n=u.next;a=n;do{if((a.tag&t)===t){var i=a.inst,c=i.destroy;if(c!==void 0){i.destroy=void 0,u=l;var s=e,y=c;try{y()}catch(T){Et(u,s,T)}}}a=a.next}while(a!==n)}}catch(T){Et(l,l.return,T)}}function jd(t){var l=t.updateQueue;if(l!==null){var e=t.stateNode;try{yr(l,e)}catch(a){Et(t,t.return,a)}}}function Ad(t,l,e){e.props=Ya(t.type,t.memoizedProps),e.state=t.memoizedState;try{e.componentWillUnmount()}catch(a){Et(t,l,a)}}function he(t,l){try{var e=t.ref;if(e!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:var u=t.stateNode,n=pe(t.memoizedProps,u);(u.ref===null||u.ref.name!==n)&&(u.ref=H0(n)),a=u.ref;break;case 7:if(t.stateNode===null){var i=new Ql(t);E(t.child,!1,tm,i,void 0,void 0),t.stateNode=i}a=t.stateNode;break;default:a=t.stateNode}typeof e=="function"?t.refCleanup=e(a):e.current=a}}catch(c){Et(t,l,c)}}function sl(t,l){var e=t.ref,a=t.refCleanup;if(e!==null)if(typeof a=="function")try{a()}catch(u){Et(t,l,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(u){Et(t,l,u)}else e.current=null}function ji(t,l){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&l!==null)for(var e=0;e<l.length;e++)Q0(t.stateNode,l[e])}function Od(t){for(var l=t.return;l!==null&&(qf(l)&&Q0(t.stateNode,l.stateNode),!Hf(l));)l=l.return}function dn(t){for(var l=t.return;l!==null&&(qf(l)&&lm(t.stateNode,l.stateNode),!Hf(l));)l=l.return}function Hf(t){return t.tag===5||t.tag===3||t.tag===27}function qf(t){return t&&t.tag===7&&t.stateNode!==null}function Bf(t){var l=t.type,e=t.memoizedProps,a=t.stateNode;try{t:switch(l){case"button":case"input":case"select":case"textarea":e.autoFocus&&a.focus();break t;case"img":e.src?a.src=e.src:e.srcSet&&(a.srcset=e.srcSet)}}catch(u){Et(t,t.return,u)}}function Yf(t,l,e){try{var a=t.stateNode;qv(a,t.type,e,l),a[_l]=l}catch(u){Et(t,t.return,u)}}function Md(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&sa(t.type)||t.tag===4}function Gf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Md(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&sa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Xf(t,l,e,a){var u=t.tag;if(u===5||u===6)u=t.stateNode,l?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(u,l):(l=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.appendChild(u),e=e._reactRootContainer,e!=null||l.onclick!==null||(l.onclick=oe)),ji(t,a),yt=!0;else if(u!==4&&(u===27&&(ji(t,a),a=null,sa(t.type)&&(e=t.stateNode,l=null)),t=t.child,t!==null))for(Xf(t,l,e,a),t=t.sibling;t!==null;)Xf(t,l,e,a),t=t.sibling}function Ai(t,l,e,a){var u=t.tag;if(u===5||u===6)u=t.stateNode,l?e.insertBefore(u,l):e.appendChild(u),ji(t,a),yt=!0;else if(u!==4&&(u===27&&(ji(t,a),a=null,sa(t.type)&&(e=t.stateNode)),t=t.child,t!==null))for(Ai(t,l,e,a),t=t.sibling;t!==null;)Ai(t,l,e,a),t=t.sibling}function Cd(t){var l=t.stateNode,e=t.memoizedProps;try{for(var a=t.type,u=l.attributes;u.length;)l.removeAttributeNode(u[0]);ol(l,a,e),l[nl]=t,l[_l]=e}catch(n){Et(t,t.return,n)}}var Oi=!1,Bl=null;function Dd(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Oi=!0)}var ve=null;function Ud(){var t=ve;return ve=null,t}var jl=0;function hu(t,l,e,a,u){return jl=0,Rd(t.child,l,e,a,u)}function Rd(t,l,e,a,u){for(var n=!1;t!==null;){if(t.tag===5){var i=t.stateNode;if(a!==null){var c=Ns(i);a.push(c),c.view&&(n=!0)}else n||Ns(i).view&&(n=!0);Oi=!0,U0(i,jl===0?l:l+"_"+jl,e),jl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Rd(t.child,l,e,a,u)&&(n=!0));t=t.sibling}return n}function me(t,l){for(;t!==null;)t.tag===5?R0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||me(t.child,l)),t=t.sibling}function Mi(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Mi(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var l=t.memoizedProps;if(l.name==null||l.name==="auto")throw Error(d(544));var e=l.name;l=je(l.default,l.share),l!=="none"&&(hu(t,e,l,null,!1)||me(t.child,!1))}t=t.sibling}}function Qf(t,l){if(t.tag===30){var e=t.stateNode,a=t.memoizedProps,u=pe(a,e),n=je(a.default,e.paired?a.share:a.enter);n!=="none"?hu(t,u,n,null,!1)?(Mi(t),e.paired||l||Eu(t,a.onEnter)):me(t.child,!1):Mi(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Qf(t,l),t=t.sibling;else Mi(t)}function Lf(t){if(Bl!==null&&Bl.size!==0){var l=Bl;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.memoizedProps,a=e.name;if(a!=null&&a!=="auto"){var u=l.get(a);if(u!==void 0){var n=je(e.default,e.share);if(n!=="none"&&(hu(t,a,n,null,!1)?(n=t.stateNode,u.paired=n,n.paired=u,Eu(t,e.onShare)):me(t.child,!1)),l.delete(a),l.size===0)break}}}Lf(t)}t=t.sibling}}}function Vf(t){if(t.tag===30){var l=t.memoizedProps,e=pe(l,t.stateNode),a=Bl!==null?Bl.get(e):void 0,u=je(l.default,a!==void 0?l.share:l.exit);u!=="none"&&(hu(t,e,u,null,!1)?a!==void 0?(u=t.stateNode,a.paired=u,u.paired=a,Bl.delete(e),Eu(t,l.onShare)):Eu(t,l.onExit):me(t.child,!1)),Bl!==null&&Lf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Vf(t),t=t.sibling;else Bl!==null&&Lf(t)}function Hd(t){for(t=t.child;t!==null;){if(t.tag===30){var l=t.memoizedProps,e=pe(l,t.stateNode);l=je(l.default,l.update),t.flags&=-5,l!=="none"&&hu(t,e,l,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Hd(t);t=t.sibling}}function Zf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var l=t.stateNode;l.paired!==null&&(l.paired=null,me(t.child,!1))}Zf(t)}t=t.sibling}}function Ci(t){if(t.tag===30)t.stateNode.paired=null,me(t.child,!1),Zf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ci(t),t=t.sibling;else Zf(t)}function qd(t){for(t=t.child;t!==null;)t.tag===30?me(t.child,!1):(t.subtreeFlags&33554432)!==0&&qd(t),t=t.sibling}function wf(t,l,e,a,u,n,i){for(var c=!1;l!==null;){if(l.tag===5){var s=l.stateNode;if(n!==null&&jl<n.length){var y=n[jl],T=Ns(s);(y.view||T.view)&&(c=!0);var N;if(N=(t.flags&4)===0)if(T.clip)N=!0;else{N=y.rect;var h=T.rect;N=N.y!==h.y||N.x!==h.x||N.height!==h.height||N.width!==h.width}N&&(t.flags|=4),T.abs?T=!y.abs:(y=y.rect,T=T.rect,T=y.height!==T.height||y.width!==T.width),T&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&U0(s,jl===0?e:e+"_"+jl,u),c&&(t.flags&4)!==0||(ve===null&&(ve=[]),ve.push(s,jl===0?a:a+"_"+jl,l.memoizedProps)),jl++}else(l.tag!==22||l.memoizedState===null)&&(l.tag===30&&i?t.flags|=l.flags&32:wf(t,l.child,e,a,u,n,i)&&(c=!0));l=l.sibling}return c}function Bd(t,l){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=t.stateNode,u=pe(e,a),n=je(e.default,e.update),i;i=t.memoizedState,t.memoizedState=null,a=t;var c=t.child;jl=0,u=wf(a,c,u,u,n,i,!1),(t.flags&4)!==0&&u&&Eu(t,e.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Bd(t);t=t.sibling}}var el=!1,bt=!1,ye=!1,Kf=!1,Yd=typeof WeakSet=="function"?WeakSet:Set,al=null,ge=!1,hn=!1,Di=!1,Jf=!1;function rv(t,l,e){if(t=t.containerInfo,Ss=Cu,t=Lo(t),Dc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var n=u.anchorOffset,i=u.focusNode;u=u.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break t}var c=0,s=-1,y=-1,T=0,N=0,h=t,b=null;l:for(;;){for(var A;h!==a||n!==0&&h.nodeType!==3||(s=c+n),h!==i||u!==0&&h.nodeType!==3||(y=c+u),h.nodeType===3&&(c+=h.nodeValue.length),(A=h.firstChild)!==null;)b=h,h=A;for(;;){if(h===t)break l;if(b===a&&++T===n&&(s=c),b===i&&++N===u&&(y=c),(A=h.nextSibling)!==null)break;h=b,b=h.parentNode}h=A}a=s===-1||y===-1?null:{start:s,end:y}}else a=null}a=a||{start:0,end:0}}else a=null;for(bs={focusedElem:t,selectionRange:a},Cu=!1,e=(e&335544064)===e,al=l,l=e?9270:1024;al!==null;){if(t=al,e&&(a=t.deletions,a!==null))for(n=0;n<a.length;n++)e&&Vf(a[n]);if(t.alternate===null&&(t.flags&2)!==0)e&&Dd(t),Ui(e);else{if(t.tag===22){if(a=t.alternate,t.memoizedState!==null){a!==null&&a.memoizedState===null&&e&&Vf(a),Ui(e);continue}else if(a!==null&&a.memoizedState!==null){e&&Dd(t),Ui(e);continue}}a=t.child,(t.subtreeFlags&l)!==0&&a!==null?(a.return=t,al=a):(e&&Hd(t),Ui(e))}}Bl=null}function Ui(t){for(;al!==null;){var l=al,e=t,a=l.alternate,u=l.flags;switch(l.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&a!==null){e=void 0,u=a.memoizedProps,a=a.memoizedState;var n=l.stateNode;try{var i=Ya(l.type,u);e=n.getSnapshotBeforeUpdate(i,a),n.__reactInternalSnapshotBeforeUpdate=e}catch(c){Et(l,l.return,c)}}break;case 3:if((u&1024)!==0){if(a=l.stateNode.containerInfo,e=a.nodeType,e===9)ps(a);else if(e===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ps(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:e&&a!==null&&(e=pe(a.memoizedProps,a.stateNode),u=l.memoizedProps,u=je(u.default,u.update),u!=="none"&&hu(a,e,u,a.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(d(163))}if(a=l.sibling,a!==null){a.return=l.return,al=a;break}al=l.return}}function Gd(t,l,e){var a=e.flags;switch(e.tag){case 0:case 11:case 15:Se(t,e),a&4&&rn(5,e);break;case 1:if(Se(t,e),a&4)if(t=e.stateNode,l===null)try{t.componentDidMount()}catch(i){Et(e,e.return,i)}else{var u=Ya(e.type,l.memoizedProps);l=l.memoizedState;try{t.componentDidUpdate(u,l,t.__reactInternalSnapshotBeforeUpdate)}catch(i){Et(e,e.return,i)}}a&64&&jd(e),a&512&&he(e,e.return);break;case 3:if(Se(t,e),a&64&&(t=e.updateQueue,t!==null)){if(l=null,e.child!==null)switch(e.child.tag){case 27:case 5:l=e.child.stateNode;break;case 1:l=e.child.stateNode}try{yr(t,l)}catch(i){Et(e,e.return,i)}}break;case 27:l===null&&a&4&&Cd(e);case 26:case 5:Se(t,e),l===null&&a&4&&Bf(e),a&512&&he(e,e.return);break;case 12:Se(t,e);break;case 31:Se(t,e),a&4&&Vd(t,e);break;case 13:Se(t,e),a&4&&Zd(t,e),a&64&&(t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(e=Nv.bind(null,e),um(t,e))));break;case 22:if(a=e.memoizedState!==null||el,!a){var n=l!==null&&l.memoizedState!==null||bt;l=el,u=bt,el=a,(bt=n)&&!u?(a=2,(e.subtreeFlags&8772)!==0&&(a|=1),ue(t,e,a)):Se(t,e),el=l,bt=u}break;case 30:Se(t,e),a&512&&he(e,e.return);break;case 7:a&512&&he(e,e.return);default:Se(t,e)}}function kf(t,l){for(t=t.child;t!==null;)Xd(t,l),t=t.sibling}function Xd(t,l){switch(t.tag){case 5:case 26:try{var e=t.stateNode;if(l){var a=e.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var u=t.stateNode,n=t.memoizedProps.style,i=n!=null&&n.hasOwnProperty("display")?n.display:null;u.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Et(t,t.return,s)}$f(t,l);break;case 6:try{t.stateNode.nodeValue=l?"":t.memoizedProps,yt=!0}catch(s){Et(t,t.return,s)}break;case 18:try{var c=t.stateNode;l?D0(c,!0):D0(t.stateNode,!1)}catch(s){Et(t,t.return,s)}break;case 22:case 23:t.memoizedState===null&&kf(t,l);break;default:kf(t,l)}}function $f(t,l){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var e=t,a=l;switch(e.tag){case 4:Xd(e,a);break t;case 22:e.memoizedState===null&&$f(e,a);break t;default:$f(e,a)}}t=t.sibling}}function Qd(t){var l=t.alternate;l!==null&&(t.alternate=null,Qd(l)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(l=t.stateNode,l!==null&&Yn(l)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Dt=null,Al=!1;function ee(t,l,e){for(e=e.child;e!==null;)Ld(t,l,e),e=e.sibling}function Ld(t,l,e){if(Dl&&typeof Dl.onCommitFiberUnmount=="function")try{Dl.onCommitFiberUnmount(Ta,e)}catch{}switch(e.tag){case 26:bt||sl(e,l),ee(t,l,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&!bt&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:bt||sl(e,l),dn(e);var a=Dt,u=Al;sa(e.type)&&(Dt=e.stateNode,Al=!1),ee(t,l,e),K0(e.stateNode,e.type,e.memoizedProps),Dt=a,Al=u;break;case 5:bt||sl(e,l),dn(e);case 6:if(e.tag===6&&dn(e),a=Dt,u=Al,Dt=null,ee(t,l,e),Dt=a,Al=u,Dt!==null)if(Al)try{(Dt.nodeType===9?Dt.body:Dt.nodeName==="HTML"?Dt.ownerDocument.body:Dt).removeChild(e.stateNode),yt=!0}catch(n){Et(e,l,n)}else try{Dt.removeChild(e.stateNode),yt=!0}catch(n){Et(e,l,n)}break;case 18:Dt!==null&&(Al?(t=Dt,C0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.stateNode),Du(t)):C0(Dt,e.stateNode));break;case 4:a=Dt,u=Al,Dt=e.stateNode.containerInfo,Al=!0,ee(t,l,e),Dt=a,Al=u;break;case 0:case 11:case 14:case 15:ea(2,e,l),bt||ea(4,e,l),ee(t,l,e);break;case 1:bt||(sl(e,l),a=e.stateNode,typeof a.componentWillUnmount=="function"&&Ad(e,l,a)),ee(t,l,e);break;case 21:ee(t,l,e);break;case 22:bt=(a=bt)||e.memoizedState!==null,ee(t,l,e),bt=a;break;case 30:sl(e,l),ee(t,l,e);break;case 7:bt||sl(e,l),ee(t,l,e);break;default:ee(t,l,e)}}function Vd(t,l){if(l.memoizedState===null&&(t=l.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Du(t)}catch(e){Et(l,l.return,e)}}}function Zd(t,l){if(l.memoizedState===null&&(t=l.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Du(t)}catch(e){Et(l,l.return,e)}}function dv(t){switch(t.tag){case 31:case 13:case 19:var l=t.stateNode;return l===null&&(l=t.stateNode=new Yd),l;case 22:return t=t.stateNode,l=t._retryCache,l===null&&(l=t._retryCache=new Yd),l;default:throw Error(d(435,t.tag))}}function Ri(t,l){var e=dv(t);l.forEach(function(a){if(!e.has(a)){e.add(a);var u=xv.bind(null,t,a);a.then(u,u)}})}function bl(t,l,e){var a=l.deletions;if(a!==null)for(var u=0;u<a.length;u++){var n=a[u],i=t,c=l,s=c;t:for(;s!==null;){switch(s.tag){case 27:if(sa(s.type)){Dt=s.stateNode,Al=!1;break t}break;case 5:Dt=s.stateNode,Al=!1;break t;case 3:case 4:Dt=s.stateNode.containerInfo,Al=!0;break t}s=s.return}if(Dt===null)throw Error(d(160));Ld(i,c,n),Dt=null,Al=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(l.subtreeFlags&13886)for(l=l.child;l!==null;)wd(l,t,e),l=l.sibling}var ae=null;function wd(t,l,e){var a=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(var n=0;n<a.length;n++){var i=a[n];i.ref.impl=i.nextImpl}bl(l,t,e),Tl(t),u&4&&(ea(3,t,t.return),rn(3,t),ea(5,t,t.return));break;case 1:bl(l,t,e),Tl(t),u&512&&(bt||a===null||sl(a,a.return)),u&64&&el&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(e=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=e===null?l:e.concat(l))));break;case 26:if(n=ae,bl(l,t,e),Tl(t),u&512&&(bt||a===null||sl(a,a.return)),u&4)if(u=a!==null?a.memoizedState:null,e=t.memoizedState,a===null)if(e===null)if(t.stateNode===null)if(el)t.stateNode=A0(t.type,t.memoizedProps,l.containerInfo,t);else{t:{l=t.type,e=t.memoizedProps,u=n.ownerDocument||n;l:switch(l){case"title":a=u.getElementsByTagName("title")[0],(!a||a[Yu]||a[nl]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=u.createElement(l),u.head.insertBefore(a,u.querySelector("head > title"))),ol(a,l,e),a[nl]=t,tl(a),l=a;break t;case"link":if(n=I0("link","href",u).get(l+(e.href||""))){for(i=0;i<n.length;i++)if(a=n[i],a.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&a.getAttribute("rel")===(e.rel==null?null:e.rel)&&a.getAttribute("title")===(e.title==null?null:e.title)&&a.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){n.splice(i,1);break l}}a=u.createElement(l),ol(a,l,e),u.head.appendChild(a);break;case"meta":if(n=I0("meta","content",u).get(l+(e.content||""))){for(i=0;i<n.length;i++)if(a=n[i],a.getAttribute("content")===(e.content==null?null:""+e.content)&&a.getAttribute("name")===(e.name==null?null:e.name)&&a.getAttribute("property")===(e.property==null?null:e.property)&&a.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&a.getAttribute("charset")===(e.charSet==null?null:e.charSet)){n.splice(i,1);break l}}a=u.createElement(l),ol(a,l,e),u.head.appendChild(a);break;default:throw Error(d(468,l))}a[nl]=t,tl(a),l=a}t.stateNode=l}else el||Us(n,t.type,t.stateNode);else t.stateNode=W0(n,e,t.memoizedProps);else u!==e?(u===null?(l=a.stateNode,l===null||bt||l.parentNode.removeChild(l)):u.count--,e===null?el||Us(n,t.type,t.stateNode):W0(n,e,t.memoizedProps)):e===null&&t.stateNode!==null&&Yf(t,t.memoizedProps,a.memoizedProps);break;case 27:bl(l,t,e),Tl(t),u&512&&(bt||a===null||sl(a,a.return)),a!==null&&u&4&&Yf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(n=ye,ye=!1,bl(l,t,e),ye=n,Tl(t),u&512&&(bt||a===null||sl(a,a.return)),t.flags&32){l=t.stateNode;try{$a(l,""),yt=!0}catch(T){Et(t,t.return,T)}}u&4&&t.stateNode!=null&&(l=t.memoizedProps,Yf(t,l,a!==null?a.memoizedProps:l)),u&1024&&(Kf=!0);break;case 6:if(bl(l,t,e),Tl(t),u&4){if(t.stateNode===null)throw Error(d(162));l=t.memoizedProps,e=t.stateNode;try{e.nodeValue=l,yt=!0}catch(T){Et(t,t.return,T)}}break;case 3:if(yt=!1,$i=null,n=ae,ae=zn(l.containerInfo),bl(l,t,e),ae=n,Tl(t),u&4&&a!==null&&a.memoizedState.isDehydrated)try{Du(l.containerInfo)}catch(T){Et(t,t.return,T)}Kf&&(Kf=!1,Kd(t)),yt=!1;break;case 4:u=ye,ye=el,a=ro(),n=ae,ae=zn(t.stateNode.containerInfo),bl(l,t,e),Tl(t),ae=n,yt&&hn&&(Di=!0),yt=a,ye=u;break;case 12:bl(l,t,e),Tl(t);break;case 31:bl(l,t,e),Tl(t),u&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Ri(t,l)));break;case 13:bl(l,t,e),Tl(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Bi=ml()),u&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Ri(t,l)));break;case 22:n=t.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var c=el,s=bt,y=ye;el=c||n,ye=y||n,bt=s||i,bl(l,t,e),bt=s,ye=y,el=c,Tl(t),u&8192&&(l=t.stateNode,l._visibility=n?l._visibility&-2:l._visibility|1,!n||a===null||i||el||bt||(l=i||bt,e=el,a=bt,el=n||el,bt=l,aa(t,2),el=e,bt=a),!n&&ye||kf(t,n)),u&4&&(l=t.updateQueue,l!==null&&(e=l.retryQueue,e!==null&&(l.retryQueue=null,Ri(t,e))));break;case 19:bl(l,t,e),Tl(t),u&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Ri(t,l)));break;case 30:u&512&&(bt||a===null||sl(a,a.return)),u=ro(),n=hn,i=(e&335544064)===e,c=t.memoizedProps,hn=i&&je(c.default,c.update)!=="none",bl(l,t,e),Tl(t),i&&a!==null&&yt&&(t.flags|=4),hn=n,yt=u;break;case 21:break;case 7:u&512&&(bt||a===null||sl(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=t);default:bl(l,t,e),Tl(t)}}function Tl(t){var l=t.flags;if(l&2){try{for(var e,a=t.return;a!==null;){if(Md(a)){e=a;break}a=a.return}a=null;for(var u=t.return;u!==null;){if(qf(u)){var n=u.stateNode;a===null?a=[n]:a.push(n)}if(Hf(u))break;u=u.return}var i=a;if(e==null)throw Error(d(160));switch(e.tag){case 27:var c=e.stateNode,s=Gf(t);Ai(t,s,c,i);break;case 5:var y=e.stateNode;e.flags&32&&($a(y,""),e.flags&=-33);var T=Gf(t);Ai(t,T,y,i);break;case 3:case 4:var N=e.stateNode.containerInfo,h=Gf(t);Xf(t,h,N,i);break;default:throw Error(d(161))}}catch(b){Et(t,t.return,b)}t.flags&=-3}l&4096&&(t.flags&=-4097)}function Kd(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var l=t;Kd(l),l.tag===5&&l.flags&1024&&(l=l.stateNode,Cu=!0,l.reset(),Cu=!1),t=t.sibling}}function vu(t,l){if(l.subtreeFlags&9270)for(l=l.child;l!==null;)Jd(l,t),l=l.sibling;else Bd(l)}function Jd(t,l){var e=t.alternate;if(e===null)Qf(t,!1);else switch(t.tag){case 3:if(Jf=ge=!1,Ud(),vu(l,t),!ge&&!Di){if(t=ve,t!==null)for(var a=0;a<t.length;a+=3){e=t[a];var u=t[a+1];R0(e,t[a+2]),e=e.ownerDocument.documentElement,e!==null&&e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=l.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Jf=!0}ve=null;break;case 5:vu(l,t);break;case 4:a=ge,ge=!1,vu(l,t),ge&&(Di=!0),ge=a;break;case 22:t.memoizedState===null&&(e.memoizedState!==null?Qf(t,!1):vu(l,t));break;case 30:a=ge,u=Ud(),ge=!1,vu(l,t),ge&&(t.flags|=4);var n=t.memoizedProps,i=t.stateNode;l=pe(n,i),i=pe(e.memoizedProps,i);var c=je(n.default,n.update);c==="none"?l=!1:(n=e.memoizedState,e.memoizedState=null,e=t.child,jl=0,l=wf(t,e,l,i,c,n,!0),jl!==(n===null?0:n.length)&&(t.flags|=32)),(t.flags&4)!==0&&l?(Eu(t,t.memoizedProps.onUpdate),ve=u):u!==null&&(u.push.apply(u,ve),ve=u),ge=(t.flags&32)!==0?!0:a;break;default:vu(l,t)}}function Se(t,l){if(l.subtreeFlags&8772)for(l=l.child;l!==null;)Gd(t,l.alternate,l),l=l.sibling}function aa(t,l){for(t=t.child;t!==null;){var e=t,a=l;switch(e.tag){case 0:case 11:case 14:case 15:ea(4,e,e.return),aa(e,a);break;case 1:sl(e,e.return);var u=e.stateNode;typeof u.componentWillUnmount=="function"&&Ad(e,e.return,u),aa(e,a);break;case 27:(a&2)!==0&&K0(e.stateNode,e.type,e.memoizedProps);case 5:sl(e,e.return),e.tag!==5&&e.tag!==27||dn(e),aa(e,a);break;case 6:dn(e);break;case 26:sl(e,e.return),u=e.stateNode,e.memoizedState!==null||u===null||bt||u.parentNode.removeChild(u),aa(e,a);break;case 22:e.memoizedState===null&&aa(e,a);break;case 30:sl(e,e.return),aa(e,a);break;case 7:sl(e,e.return);default:aa(e,a)}t=t.sibling}}function ue(t,l,e){for(e=(l.subtreeFlags&8772)!==0?e:e&-2,l=l.child;l!==null;){var a=l.alternate,u=t,n=l,i=n.flags,c=(e&1)!==0;switch(n.tag){case 0:case 11:case 15:ue(u,n,e),rn(4,n);break;case 1:if(ue(u,n,e),a=n,u=a.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(T){Et(a,a.return,T)}if(a=n,u=a.updateQueue,u!==null){var s=a.stateNode;try{var y=u.shared.hiddenCallbacks;if(y!==null)for(u.shared.hiddenCallbacks=null,u=0;u<y.length;u++)mr(y[u],s)}catch(T){Et(a,a.return,T)}}c&&i&64&&jd(n),he(n,n.return);break;case 27:(e&2)!==0&&Cd(n);case 5:n.tag!==5&&n.tag!==27||Od(n),ue(u,n,e),c&&a===null&&i&4&&Bf(n),he(n,n.return);break;case 6:Od(n);break;case 26:s=n.stateNode,n.memoizedState!==null||s===null||el||Us(zn(s.ownerDocument),n.type,s),ue(u,n,e),c&&a===null&&i&4&&Bf(n),he(n,n.return);break;case 12:ue(u,n,e);break;case 31:ue(u,n,e),c&&i&4&&Vd(u,n);break;case 13:ue(u,n,e),c&&i&4&&Zd(u,n);break;case 22:n.memoizedState===null&&ue(u,n,e),he(n,n.return);break;case 30:ue(u,n,e),he(n,n.return);break;case 7:he(n,n.return);default:ue(u,n,e)}l=l.sibling}}function Ff(t,l){var e=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),t=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(t=l.memoizedState.cachePool.pool),t!==e&&(t!=null&&t.refCount++,e!=null&&Wu(e))}function Wf(t,l){t=null,l.alternate!==null&&(t=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==t&&(l.refCount++,t!=null&&Wu(t))}function Fl(t,l,e,a){var u=(e&335544064)===e;if(l.subtreeFlags&(u?10262:10256))for(l=l.child;l!==null;)kd(t,l,e,a),l=l.sibling;else u&&qd(l)}function kd(t,l,e,a){var u=(e&335544064)===e;u&&l.alternate===null&&l.return!==null&&l.return.alternate!==null&&Ci(l);var n=l.flags;switch(l.tag){case 0:case 11:case 15:Fl(t,l,e,a),n&2048&&rn(9,l);break;case 1:Fl(t,l,e,a);break;case 3:Fl(t,l,e,a),u&&Jf&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),n&2048&&(n=null,l.alternate!==null&&(n=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==n&&(l.refCount++,n!=null&&Wu(n)));break;case 12:if(n&2048){Fl(t,l,e,a),n=l.stateNode;try{var i=l.memoizedProps,c=i.id,s=i.onPostCommit;typeof s=="function"&&s(c,l.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(y){Et(l,l.return,y)}}else Fl(t,l,e,a);break;case 31:Fl(t,l,e,a);break;case 13:Fl(t,l,e,a);break;case 23:break;case 22:i=l.stateNode,c=l.alternate,l.memoizedState!==null?(u&&c!==null&&c.memoizedState===null&&Ci(c),i._visibility&2?Fl(t,l,e,a):vn(t,l)):(u&&c!==null&&c.memoizedState!==null&&Ci(l),i._visibility&2?Fl(t,l,e,a):(i._visibility|=2,mu(t,l,e,a,(l.subtreeFlags&10256)!==0||!1))),n&2048&&Ff(c,l);break;case 24:Fl(t,l,e,a),n&2048&&Wf(l.alternate,l);break;case 30:u&&(n=l.alternate,n!==null&&(me(n.child,!0),me(l.child,!0))),Fl(t,l,e,a);break;default:Fl(t,l,e,a)}}function mu(t,l,e,a,u){for(u=u&&((l.subtreeFlags&10256)!==0||!1),l=l.child;l!==null;){var n=t,i=l,c=e,s=a,y=i.flags;switch(i.tag){case 0:case 11:case 15:mu(n,i,c,s,u),rn(8,i);break;case 23:break;case 22:var T=i.stateNode;i.memoizedState!==null?T._visibility&2?mu(n,i,c,s,u):vn(n,i):(T._visibility|=2,mu(n,i,c,s,u)),u&&y&2048&&Ff(i.alternate,i);break;case 24:mu(n,i,c,s,u),u&&y&2048&&Wf(i.alternate,i);break;default:mu(n,i,c,s,u)}l=l.sibling}}function vn(t,l){if(l.subtreeFlags&10256)for(l=l.child;l!==null;){var e=t,a=l,u=a.flags;switch(a.tag){case 22:vn(e,a),u&2048&&Ff(a.alternate,a);break;case 24:vn(e,a),u&2048&&Wf(a.alternate,a);break;default:vn(e,a)}l=l.sibling}}var Ga=8192;function Xa(t,l,e){if(t.subtreeFlags&Ga)for(t=t.child;t!==null;)$d(t,l,e),t=t.sibling}function $d(t,l,e){switch(t.tag){case 26:Xa(t,l,e),t.flags&Ga&&(t.memoizedState!==null?Sm(e,ae,t.memoizedState,t.memoizedProps):(t=t.stateNode,(l&335544128)===l&&eh(e,t)));break;case 5:Xa(t,l,e),t.flags&Ga&&(t=t.stateNode,(l&335544128)===l&&eh(e,t));break;case 3:case 4:var a=ae;ae=zn(t.stateNode.containerInfo),Xa(t,l,e),ae=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=Ga,Ga=16777216,Xa(t,l,e),Ga=a):Xa(t,l,e));break;case 30:if((t.flags&Ga)!==0&&(a=t.memoizedProps.name,a!=null&&a!=="auto")){var u=t.stateNode;u.paired=null,Bl===null&&(Bl=new Map),Bl.set(a,u)}Xa(t,l,e);break;default:Xa(t,l,e)}}function Fd(t){var l=t.alternate;if(l!==null&&(t=l.child,t!==null)){l.child=null;do l=t.sibling,t.sibling=null,t=l;while(t!==null)}}function mn(t){var l=t.deletions;if((t.flags&16)!==0){if(l!==null)for(var e=0;e<l.length;e++){var a=l[e];al=a,Id(a,t)}Fd(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Wd(t),t=t.sibling}function Wd(t){switch(t.tag){case 0:case 11:case 15:mn(t),t.flags&2048&&ea(9,t,t.return);break;case 3:mn(t);break;case 12:mn(t);break;case 22:var l=t.stateNode;t.memoizedState!==null&&l._visibility&2&&(t.return===null||t.return.tag!==13)?(l._visibility&=-3,Hi(t)):mn(t);break;default:mn(t)}}function Hi(t){var l=t.deletions;if((t.flags&16)!==0){if(l!==null)for(var e=0;e<l.length;e++){var a=l[e];al=a,Id(a,t)}Fd(t)}for(t=t.child;t!==null;){switch(l=t,l.tag){case 0:case 11:case 15:ea(8,l,l.return),Hi(l);break;case 22:e=l.stateNode,e._visibility&2&&(e._visibility&=-3,Hi(l));break;default:Hi(l)}t=t.sibling}}function Id(t,l){for(;al!==null;){var e=al;switch(e.tag){case 0:case 11:case 15:ea(8,e,l);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var a=e.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Wu(e.memoizedState.cache)}if(a=e.child,a!==null)a.return=e,al=a;else t:for(e=t;al!==null;){a=al;var u=a.sibling,n=a.return;if(Qd(a),a===e){al=null;break t}if(u!==null){u.return=n,al=u;break t}al=n}}}var hv={getCacheForType:function(t){var l=il(Vt),e=l.data.get(t);return e===void 0&&(e=t(),l.data.set(t,e)),e},cacheSignal:function(){return il(Vt).controller.signal}},vv=typeof WeakMap=="function"?WeakMap:Map,St=0,jt=null,ut=null,ct=0,Tt=0,Yl=null,ua=!1,yu=!1,If=!1,qe=0,Bt=0,na=0,Qa=0,qi=0,Gl=0,gu=0,yn=null,Ol=null,Pf=!1,Bi=0,Pd=0,Yi=1/0,Gi=null,ia=null,Ht=0,ne=null,La=null,be=0,ts=0,ls=null,t0=null,Su=null,bu=null,Tu=null,gn=0,Xi=null;function Xl(){return(St&2)!==0&&ct!==0?ct&-ct:q.T!==null?rs():eo()}function l0(){if(Gl===0)if((ct&536870912)===0||lt){var t=Rn;Rn<<=1,(Rn&3932160)===0&&(Rn=262144),Gl=t}else Gl=536870912;return t=cl.current,t!==null&&(t.flags|=32),Gl}function Eu(t,l){if(l!=null){var e=t.stateNode,a=e.ref;a===null&&(a=e.ref=H0(pe(t.memoizedProps,e))),bu===null&&(bu=[]),bu.push(l.bind(null,a))}}function Ml(t,l,e){(t===jt&&(Tt===2||Tt===9)||t.cancelPendingCommit!==null)&&(zu(t,0),ca(t,ct,Gl,!1)),Bu(t,e),((St&2)===0||t!==jt)&&(t===jt&&((St&2)===0&&(Qa|=e),Bt===4&&ca(t,ct,Gl,!1)),Te(t))}function e0(t,l,e){if((St&6)!==0)throw Error(d(327));var a=!e&&(l&127)===0&&(l&t.expiredLanes)===0||qu(t,l),u=a?gv(t,l):as(t,l,!0),n=a;do{if(u===0){yu&&!a&&ca(t,l,0,!1);break}else{if(e=t.current.alternate,n&&!mv(e)){u=as(t,l,!1),n=!1;continue}if(u===2){if(n=l,t.errorRecoveryDisabledLanes&n)var i=0;else i=t.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){l=i;t:{var c=t;u=yn;var s=c.current.memoizedState.isDehydrated;if(s&&(zu(c,i).flags|=256),i=as(c,i,!1),i!==2&&i!==6){if(If&&!s){c.errorRecoveryDisabledLanes|=n,Qa|=n,u=4;break t}n=Ol,Ol=u,n!==null&&(Ol===null?Ol=n:Ol.push.apply(Ol,n))}u=i}if(n=!1,u!==2)continue}}if(u===1){zu(t,0),ca(t,l,0,!0);break}t:{switch(a=t,n=u,n){case 0:case 1:throw Error(d(345));case 4:if((l&4194048)!==l&&(l&62914560)!==l)break;case 6:ca(a,l,Gl,!ua);break t;case 2:Ol=null;break;case 3:case 5:break;default:throw Error(d(329))}if((l&62914560)===l&&(u=Bi+300-ml(),10<u)){if(ca(a,l,Gl,!ua),qn(a,0,!0)!==0)break t;be=l,a.timeoutHandle=zs(a0.bind(null,a,e,Ol,Gi,Pf,l,Gl,Qa,gu,ua,n,"Throttled",-0,0),u);break t}a0(a,e,Ol,Gi,Pf,l,Gl,Qa,gu,ua,n,null,-0,0)}}break}while(!0);Te(t)}function a0(t,l,e,a,u,n,i,c,s,y,T,N,h,b){t.timeoutHandle=-1;var A=l.subtreeFlags,U=(n&335544064)===n;if(N=null,(U||A&8192||(A&16785408)===16785408)&&(N={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:oe},Bl=null,$d(l,n,N),U&&(A=N,U=t.containerInfo,U=(U.nodeType===9?U:U.ownerDocument).__reactViewTransition,U!=null&&(A.count++,A.waitingForViewTransition=!0,A=_n.bind(A),U.finished.then(A,A))),A=(n&62914560)===n?Bi-ml():(n&4194048)===n?Pd-ml():0,A=bm(N,A),A!==null)){be=n,t.cancelPendingCommit=A(r0.bind(null,t,l,n,e,a,u,i,c,s,y,T,N,null,h,b)),ca(t,n,i,!y);return}r0(t,l,n,e,a,u,i,c,s,y,T,N)}function mv(t){for(var l=t;;){var e=l.tag;if((e===0||e===11||e===15)&&l.flags&16384&&(e=l.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var a=0;a<e.length;a++){var u=e[a],n=u.getSnapshot;u=u.value;try{if(!Hl(n(),u))return!1}catch{return!1}}if(e=l.child,l.subtreeFlags&16384&&e!==null)e.return=l,l=e;else{if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return!0;l=l.return}l.sibling.return=l.return,l=l.sibling}}return!0}function ca(t,l,e,a){l=Ws(t,l),l&=~qi,l&=~Qa,t.suspendedLanes|=l,t.pingedLanes&=~l,a&&(t.warmLanes|=l),a=t.expirationTimes;for(var u=l;0<u;){var n=31-Ul(u),i=1<<n;a[n]=-1,u&=~i}e!==0&&Ps(t,e,l)}function Qi(){return(St&6)===0?(Sn(0),!1):!0}function es(){if(ut!==null){if(Tt===0)var t=ut.return;else t=ut,Me=Oa=null,of(t),fu=null,tn=0,t=ut;for(;t!==null;)pd(t.alternate,t),t=t.return;ut=null}}function zu(t,l){var e=t.timeoutHandle;return e!==-1&&(t.timeoutHandle=-1,Gv(e)),e=t.cancelPendingCommit,e!==null&&(t.cancelPendingCommit=null,e()),be=0,es(),jt=t,ut=e=Ae(t.current,null),ct=l,Tt=0,Yl=null,ua=!1,yu=qu(t,l),If=!1,gu=Gl=qi=Qa=na=Bt=0,Ol=yn=null,Pf=!1,qe=Ws(t,l),$n(),e}function u0(t,l){W=null,q.H=Ti,l===cu||l===ii?(l=rr(),Tt=3):l===Fc?(l=rr(),Tt=4):Tt=l===_f?8:l!==null&&typeof l=="object"&&typeof l.then=="function"?6:1,Yl=l,ut===null&&(Bt=1,Ei(t,Kl(l,t.current)))}function n0(){var t=cl.current;return t===null?!0:(ct&4194048)===ct?hl===null:(ct&62914560)===ct||(ct&536870912)!==0?t===hl:!1}function i0(){var t=q.H;return q.H=Ti,t===null?Ti:t}function c0(){var t=q.A;return q.A=hv,t}function Li(){Bt=4,ua||(ct&4194048)!==ct&&cl.current!==null||(yu=!0),(na&134217727)===0&&(Qa&134217727)===0||jt===null||ca(jt,ct,Gl,!1)}function as(t,l,e){var a=St;St|=2;var u=i0(),n=c0();(jt!==t||ct!==l)&&(Gi=null,zu(t,l)),l=!1;var i=Bt;t:do try{if(Tt!==0&&ut!==null){var c=ut,s=Yl;switch(Tt){case 8:es(),i=6;break t;case 3:case 2:case 9:case 6:cl.current===null&&(l=!0);var y=Tt;if(Tt=0,Yl=null,Nu(t,c,s,y),e&&yu){i=0;break t}break;default:y=Tt,Tt=0,Yl=null,Nu(t,c,s,y)}}yv(),i=Bt;break}catch(T){u0(t,T)}while(!0);return l&&t.shellSuspendCounter++,Me=Oa=null,St=a,q.H=u,q.A=n,ut===null&&(jt=null,ct=0,$n()),i}function yv(){for(;ut!==null;)f0(ut)}function gv(t,l){var e=St;St|=2;var a=i0(),u=c0();jt!==t||ct!==l?(Gi=null,Yi=ml()+500,zu(t,l)):yu=qu(t,l);t:do try{if(Tt!==0&&ut!==null){l=ut;var n=Yl;l:switch(Tt){case 1:Tt=0,Yl=null,Nu(t,l,n,1);break;case 2:case 9:if(sr(n)){Tt=0,Yl=null,s0(l);break}l=function(){Tt!==2&&Tt!==9||jt!==t||(Tt=7),Te(t)},n.then(l,l);break t;case 3:Tt=7;break t;case 4:Tt=5;break t;case 7:sr(n)?(Tt=0,Yl=null,s0(l)):(Tt=0,Yl=null,Nu(t,l,n,7));break;case 5:var i=null;switch(ut.tag){case 26:i=ut.memoizedState;case 5:case 27:var c=ut;if(i?th(i):c.stateNode.complete){Tt=0,Yl=null;var s=c.sibling;if(s!==null)ut=s;else{var y=c.return;y!==null?(ut=y,Vi(y)):ut=null}break l}}Tt=0,Yl=null,Nu(t,l,n,5);break;case 6:Tt=0,Yl=null,Nu(t,l,n,6);break;case 8:es(),Bt=6;break t;default:throw Error(d(462))}}Sv();break}catch(T){u0(t,T)}while(!0);return Me=Oa=null,q.H=a,q.A=u,St=e,ut!==null?0:(jt=null,ct=0,$n(),Bt)}function Sv(){for(;ut!==null&&!oc();)f0(ut)}function f0(t){var l=xd(t.alternate,t,qe);t.memoizedProps=t.pendingProps,l===null?Vi(t):ut=l}function s0(t){var l=t,e=l.alternate;switch(l.tag){case 15:case 0:l=gd(e,l,l.pendingProps,l.type,void 0,ct);break;case 11:l=gd(e,l,l.pendingProps,l.type.render,l.ref,ct);break;case 5:of(l);var a=l;a===ll&&(lt?(li(a),a.tag===5&&a.stateNode!=null&&(Ot=a.stateNode)):(li(a),lt=!0));default:pd(e,l),l=ut=Io(l,qe),l=xd(e,l,qe)}t.memoizedProps=t.pendingProps,l===null?Vi(t):ut=l}function Nu(t,l,e,a){Me=Oa=null,of(l),fu=null,tn=0;var u=l.return;try{if(nv(t,u,l,e,ct)){Bt=1,Ei(t,Kl(e,t.current)),ut=null;return}}catch(n){if(u!==null)throw ut=u,n;Bt=1,Ei(t,Kl(e,t.current)),ut=null;return}l.flags&32768?(lt||a===1?t=!0:yu||(ct&536870912)!==0?t=!1:(ua=t=!0,(a===2||a===9||a===3||a===6)&&(a=cl.current,a!==null&&a.tag===13&&(a.flags|=16384))),o0(l,t)):Vi(l)}function Vi(t){var l=t;do{if((l.flags&32768)!==0){o0(l,ua);return}t=l.return;var e=sv(l.alternate,l,qe);if(e!==null){ut=e;return}if(l=l.sibling,l!==null){ut=l;return}ut=l=t}while(l!==null);Bt===0&&(Bt=5)}function o0(t,l){do{var e=ov(t.alternate,t);if(e!==null){e.flags&=32767,ut=e;return}if(e=t.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!l&&(t=t.sibling,t!==null)){ut=t;return}ut=t=e}while(t!==null);Bt=6,ut=null}function r0(t,l,e,a,u,n,i,c,s,y,T,N){t.cancelPendingCommit=null;do Zi();while(Ht!==0);if((St&6)!==0)throw Error(d(327));if(l!==null){if(l===t.current)throw Error(d(177));t===jt&&(ut=jt=null,ct=0),La=l,ne=t,be=e,ls=u,t0=a,bv(t,l,e,i,c,s,N)}}function bv(t,l,e,a,u,n,i){var c=l.lanes|l.childLanes;if(ts=c,c|=Bc,wh(t,e,c,a,u,n),bu=null,(e&335544064)===e?(Tu=J1(t),a=10262):(Tu=null,a=10256),(l.subtreeFlags&a)!==0||(l.flags&a)!==0?(t.callbackNode=null,t.callbackPriority=0,_v(_,function(){return cs(),null})):(t.callbackNode=null,t.callbackPriority=0),Oi=!1,a=(l.flags&13878)!==0,(l.subtreeFlags&13878)!==0||a){a=q.T,q.T=null,u=w.p,w.p=2,n=St,St|=4;try{rv(t,l,e)}finally{St=n,w.p=u,q.T=a}}Ht=1,Oi?Su=wv(i,t.containerInfo,Tu,us,ns,Ev,is,cs,Tv):(us(),ns(),is())}function Tv(t){if(Ht!==0){var l=ne.onRecoverableError;l(t,{componentStack:null})}}function Ev(){Ht===3&&(Ht=0,Jd(La,ne),Ht=4)}function us(){if(Ht===1){Ht=0;var t=ne,l=La,e=be,a=(l.flags&13878)!==0;if((l.subtreeFlags&13878)!==0||a){a=q.T,q.T=null;var u=w.p;w.p=2;var n=St;St|=4;try{hn=Di=!1,wd(l,t,e),e=bs;var i=Lo(t.containerInfo),c=e.focusedElem,s=e.selectionRange;if(i!==c&&c&&c.ownerDocument&&Qo(c.ownerDocument.documentElement,c)){if(s!==null&&Dc(c)){var y=s.start,T=s.end;if(T===void 0&&(T=y),"selectionStart"in c)c.selectionStart=y,c.selectionEnd=Math.min(T,c.value.length);else{var N=c.ownerDocument||document,h=N&&N.defaultView||window;if(h.getSelection){var b=h.getSelection(),A=c.textContent.length,U=Math.min(s.start,A),I=s.end===void 0?U:Math.min(s.end,A);!b.extend&&U>I&&(i=I,I=U,U=i);var v=Xo(c,U),o=Xo(c,I);if(v&&o&&(b.rangeCount!==1||b.anchorNode!==v.node||b.anchorOffset!==v.offset||b.focusNode!==o.node||b.focusOffset!==o.offset)){var g=N.createRange();g.setStart(v.node,v.offset),b.removeAllRanges(),U>I?(b.addRange(g),b.extend(o.node,o.offset)):(g.setEnd(o.node,o.offset),b.addRange(g))}}}}for(N=[],b=c;b=b.parentNode;)b.nodeType===1&&N.push({element:b,left:b.scrollLeft,top:b.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<N.length;c++){var z=N[c];z.element.scrollLeft=z.left,z.element.scrollTop=z.top}}Cu=!!Ss,bs=Ss=null}finally{St=n,w.p=u,q.T=a}}t.current=l,Ht=2}}function ns(){if(Ht===2){Ht=0;var t=ne,l=La,e=(l.flags&8772)!==0;if((l.subtreeFlags&8772)!==0||e){e=q.T,q.T=null;var a=w.p;w.p=2;var u=St;St|=4;try{Gd(t,l.alternate,l)}finally{St=u,w.p=a,q.T=e}}Ht=3}}function is(){if(Ht===4||Ht===3){Ht=0;var t=Su;Su=null,rc();var l=ne,e=La,a=be,u=t0,n=(a&335544064)===a?10262:10256;if((e.subtreeFlags&n)!==0||(e.flags&n)!==0?Ht=5:(Ht=0,La=ne=null,d0(l,l.pendingLanes)),n=l.pendingLanes,n===0&&(ia=null),vc(a),e=e.stateNode,Dl&&typeof Dl.onCommitFiberRoot=="function")try{Dl.onCommitFiberRoot(Ta,e,void 0,(e.current.flags&128)===128)}catch{}if(u!==null){e=q.T,n=w.p,w.p=2,q.T=null;try{for(var i=l.onRecoverableError,c=0;c<u.length;c++){var s=u[c];i(s.value,{componentStack:s.stack})}}finally{q.T=e,w.p=n}}if(u=bu,i=Tu,Tu=null,u!==null&&(bu=null,i===null&&(i=[]),t!==null))for(s=0;s<u.length;s++)e=(0,u[s])(i),e!==void 0&&t.finished.finally(e);(be&3)!==0&&Zi(),Te(l),n=l.pendingLanes,(a&261930)!==0&&(n&42)!==0?l===Xi?gn++:(gn=0,Xi=l):(gn=0,Xi=null),Sn(0)}}function d0(t,l){(t.pooledCacheLanes&=l)===0&&(l=t.pooledCache,l!=null&&(t.pooledCache=null,Wu(l)))}function Zi(){return Su!==null&&(Su.skipTransition(),Su=null),us(),ns(),is(),cs()}function cs(){if(Ht!==5)return!1;var t=ne,l=ts;ts=0;var e=vc(be),a=q.T,u=w.p;try{w.p=32>e?32:e,q.T=null,e=ls,ls=null;var n=ne,i=be;if(Ht=0,La=ne=null,be=0,(St&6)!==0)throw Error(d(331));var c=St;if(St|=4,Wd(n.current),kd(n,n.current,i,e),St=c,Sn(0,!1),Dl&&typeof Dl.onPostCommitFiberRoot=="function")try{Dl.onPostCommitFiberRoot(Ta,n)}catch{}return!0}finally{w.p=u,q.T=a,d0(t,l)}}function h0(t,l,e){l=Kl(e,l),l=xf(t.stateNode,l,2),t=Ie(t,l,2),t!==null&&(Bu(t,2),Te(t))}function Et(t,l,e){if(t.tag===3)h0(t,t,e);else for(;l!==null;){if(l.tag===3){h0(l,t,e);break}else if(l.tag===1){var a=l.stateNode;if(typeof l.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ia===null||!ia.has(a))){t=Kl(e,t),e=sd(2),a=Ie(l,e,2),a!==null&&(od(e,a,l,t),Bu(a,2),Te(a));break}}l=l.return}}function fs(t,l,e){var a=t.pingCache;if(a===null){a=t.pingCache=new vv;var u=new Set;a.set(l,u)}else u=a.get(l),u===void 0&&(u=new Set,a.set(l,u));u.has(e)||(If=!0,u.add(e),t=zv.bind(null,t,l,e),l.then(t,t))}function zv(t,l,e){var a=t.pingCache;a!==null&&a.delete(l),t.pingedLanes|=t.suspendedLanes&e,t.warmLanes&=~e,jt===t&&(ct&e)===e&&((Bt===4||Bt===3&&(ct&62914560)===ct&&300>ml()-Bi)&&(St&2)===0?zu(t,0):qi|=e,gu===ct&&(gu=0)),Te(t)}function v0(t,l){l===0&&(l=Is()),t=pa(t,l),t!==null&&(Bu(t,l),Te(t))}function Nv(t){var l=t.memoizedState,e=0;l!==null&&(e=l.retryLane),v0(t,e)}function xv(t,l){var e=0;switch(t.tag){case 31:case 13:var a=t.stateNode,u=t.memoizedState;u!==null&&(e=u.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(d(314))}a!==null&&a.delete(l),v0(t,e)}function _v(t,l){return ze(t,l)}var xu=null,_u=null,ss=!1,wi=!1,os=!1,fa=0;function Te(t){t!==_u&&t.next===null&&(_u===null?xu=_u=t:_u=_u.next=t),wi=!0,ss||(ss=!0,jv())}function Sn(t,l){if(!os&&wi){os=!0;do for(var e=!1,a=xu;a!==null;){if(t!==0){var u=a.pendingLanes;if(u===0)var n=0;else{var i=a.suspendedLanes,c=a.pingedLanes;n=(1<<31-Ul(42|t)+1)-1,n&=u&~(i&~c),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(e=!0,S0(a,n))}else n=ct,n=qn(a,a===jt?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(n&3)===0||qu(a,n)||(e=!0,S0(a,n));a=a.next}while(e);os=!1}}function pv(){m0()}function m0(){wi=ss=!1;var t=0;fa!==0&&Yv()&&(t=fa);for(var l=ml(),e=null,a=xu;a!==null;){var u=a.next,n=y0(a,l);n===0?(a.next=null,e===null?xu=u:e.next=u,u===null&&(_u=e)):(e=a,(t!==0||(n&3)!==0)&&(wi=!0)),a=u}Ht!==0&&Ht!==5||Sn(t),fa!==0&&(fa=0)}function y0(t,l){for(var e=t.suspendedLanes,a=t.pingedLanes,u=t.expirationTimes,n=t.pendingLanes&-62914561;0<n;){var i=31-Ul(n),c=1<<i,s=u[i];s===-1?((c&e)===0||(c&a)!==0)&&(u[i]=Zh(c,l)):s<=l&&(t.expiredLanes|=c),n&=~c}if(l=jt,e=ct,e=qn(t,t===l?e:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,e===0||t===l&&(Tt===2||Tt===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&Hu(a),t.callbackNode=null,t.callbackPriority=0;if((e&3)===0||qu(t,e)){if(l=e&-e,l===t.callbackPriority)return l;switch(a!==null&&Hu(a),vc(e)){case 2:case 8:e=S;break;case 32:e=_;break;case 268435456:e=mt;break;default:e=_}return a=g0.bind(null,t),e=ze(e,a),t.callbackPriority=l,t.callbackNode=e,l}return a!==null&&a!==null&&Hu(a),t.callbackPriority=2,t.callbackNode=null,2}function g0(t,l){if(Ht!==0&&Ht!==5)return t.callbackNode=null,t.callbackPriority=0,null;var e=t.callbackNode;if(Zi()&&t.callbackNode!==e)return null;var a=ct;return a=qn(t,t===jt?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(e0(t,a,l),y0(t,ml()),t.callbackNode!=null&&t.callbackNode===e?g0.bind(null,t):null)}function S0(t,l){if(Zi())return null;e0(t,l,!0)}function jv(){Xv(function(){(St&6)!==0?ze(yl,pv):m0()})}function rs(){if(fa===0){var t=Da;t===0&&(t=Un,Un<<=1,(Un&261888)===0&&(Un=256)),fa=t}return fa}function b0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Qn(t)}function Av(t,l,e,a,u){if(l==="submit"&&e&&e.stateNode===u){var n=b0((u[_l]||null).action),i=a.submitter;i&&(l=(l=i[_l]||null)?b0(l.formAction):i.getAttribute("formAction"),l!==null&&(n=l,i=null));var c=new wn("action","action",null,a,u);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(fa!==0){var s=new FormData(u,i);bf(e,{pending:!0,data:s,method:u.method,action:n},null,s)}}else typeof n=="function"&&(c.preventDefault(),s=new FormData(u,i),bf(e,{pending:!0,data:s,method:u.method,action:n},n,s))},currentTarget:u}]})}}for(var ds=0;ds<qc.length;ds++){var hs=qc[ds],Ov=hs.toLowerCase(),Mv=hs[0].toUpperCase()+hs.slice(1);le(Ov,"on"+Mv)}le(wo,"onAnimationEnd"),le(Ko,"onAnimationIteration"),le(Jo,"onAnimationStart"),le("dblclick","onDoubleClick"),le("focusin","onFocus"),le("focusout","onBlur"),le(G1,"onTransitionRun"),le(X1,"onTransitionStart"),le(Q1,"onTransitionCancel"),le(ko,"onTransitionEnd"),Ja("onMouseEnter",["mouseout","mouseover"]),Ja("onMouseLeave",["mouseout","mouseover"]),Ja("onPointerEnter",["pointerout","pointerover"]),Ja("onPointerLeave",["pointerout","pointerover"]),Na("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Na("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Na("onBeforeInput",["compositionend","keypress","textInput","paste"]),Na("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Na("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Na("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Cv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bn));function T0(t,l){l=(l&4)!==0;for(var e=0;e<t.length;e++){var a=t[e],u=a.event;a=a.listeners;t:{var n=void 0;if(l)for(var i=a.length-1;0<=i;i--){var c=a[i],s=c.instance,y=c.currentTarget;if(c=c.listener,s!==n&&u.isPropagationStopped())break t;n=c,u.currentTarget=y;try{n(u)}catch(T){kn(T)}u.currentTarget=null,n=s}else for(i=0;i<a.length;i++){if(c=a[i],s=c.instance,y=c.currentTarget,c=c.listener,s!==n&&u.isPropagationStopped())break t;n=c,u.currentTarget=y;try{n(u)}catch(T){kn(T)}u.currentTarget=null,n=s}}}}function nt(t,l){var e=l[uo];e===void 0&&(e=l[uo]=new Set);var a=t+"__bubble";e.has(a)||(E0(l,t,2,!1),e.add(a))}function vs(t,l,e){var a=0;l&&(a|=4),E0(e,t,a,l)}var Ki="_reactListening"+Math.random().toString(36).slice(2);function ms(t){if(!t[Ki]){t[Ki]=!0,co.forEach(function(e){e!=="selectionchange"&&(Cv.has(e)||vs(e,!1,t),vs(e,!0,t))});var l=t.nodeType===9?t:t.ownerDocument;l===null||l[Ki]||(l[Ki]=!0,vs("selectionchange",!1,l))}}function E0(t,l,e,a){switch(oh(l)){case 2:var u=Nm;break;case 8:u=xm;break;default:u=Hs}e=u.bind(null,l,e,t),u=void 0,!zc||l!=="touchstart"&&l!=="touchmove"&&l!=="wheel"||(u=!0),a?u!==void 0?t.addEventListener(l,e,{capture:!0,passive:u}):t.addEventListener(l,e,!0):u!==void 0?t.addEventListener(l,e,{passive:u}):t.addEventListener(l,e,!1)}function ys(t,l,e,a,u){var n=a;if((l&1)===0&&(l&2)===0&&a!==null)t:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var c=a.stateNode.containerInfo;if(c===u)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===u)return;i=i.return}for(;c!==null;){if(i=za(c),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=n=i;continue t}c=c.parentNode}}a=a.return}Eo(function(){var y=n,T=Tc(e),N=[];t:{var h=$o.get(t);if(h!==void 0){var b=wn,A=t;switch(t){case"keypress":if(Vn(e)===0)break t;case"keydown":case"keyup":b=m1;break;case"focusin":A="focus",b=pc;break;case"focusout":A="blur",b=pc;break;case"beforeblur":case"afterblur":b=pc;break;case"click":if(e.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=xo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=a1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=T1;break;case wo:case Ko:case Jo:b=i1;break;case ko:b=z1;break;case"scroll":case"scrollend":b=l1;break;case"wheel":b=x1;break;case"copy":case"cut":case"paste":b=f1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=po;break;case"submit":b=S1;break;case"toggle":case"beforetoggle":b=p1}var U=(l&4)!==0,I=!U&&(t==="scroll"||t==="scrollend"),v=U?h!==null?h+"Capture":null:h;U=[];for(var o=y,g;o!==null;){var z=o;if(g=z.stateNode,z=z.tag,z!==5&&z!==26&&z!==27||g===null||v===null||(z=Xu(o,v),z!=null&&U.push(Tn(o,z,g))),I)break;o=o.return}0<U.length&&(h=new b(h,A,null,e,T),N.push({event:h,listeners:U}))}}if((l&7)===0){t:{if(b=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",b&&e!==bc&&(A=e.relatedTarget||e.fromElement)&&(za(A)||A[Za]))break t;(h||b)&&(A=T.window===T?T:(b=T.ownerDocument)?b.defaultView||b.parentWindow:window,h?(b=e.relatedTarget||e.toElement,h=y,b=b?za(b):null,b!==null&&(I=K(b),U=b.tag,b!==I||U!==5&&U!==27&&U!==6)&&(b=null)):(h=null,b=y),h!==b&&(U=xo,z="onMouseLeave",v="onMouseEnter",o="mouse",(t==="pointerout"||t==="pointerover")&&(U=po,z="onPointerLeave",v="onPointerEnter",o="pointer"),I=h==null?A:Gu(h),g=b==null?A:Gu(b),A=new U(z,o+"leave",h,e,T),A.target=I,A.relatedTarget=g,z=null,za(T)===y&&(U=new U(v,o+"enter",b,e,T),U.target=g,U.relatedTarget=I,z=U),I=z,U=h&&b?ul(h,b,Dv):null,h!==null&&z0(N,A,h,U,!1),b!==null&&I!==null&&z0(N,I,b,U,!0)))}t:{if(h=y?Gu(y):window,b=h.nodeName&&h.nodeName.toLowerCase(),b==="select"||b==="input"&&h.type==="file")var D=Ro;else if(Do(h))if(Ho)D=q1;else{D=R1;var ft=U1}else b=h.nodeName,!b||b.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?y&&Sc(y.elementType)&&(D=Ro):D=H1;if(D&&(D=D(t,y))){Uo(N,D,e,T);break t}ft&&ft(t,h,y)}switch(ft=y?Gu(y):window,t){case"focusin":(Do(ft)||ft.contentEditable==="true")&&(Pa=ft,Uc=y,ku=null);break;case"focusout":ku=Uc=Pa=null;break;case"mousedown":Rc=!0;break;case"contextmenu":case"mouseup":case"dragend":Rc=!1,Vo(N,e,T);break;case"selectionchange":if(Y1)break;case"keydown":case"keyup":Vo(N,e,T)}var G;if(Ac)t:{switch(t){case"compositionstart":var Z="onCompositionStart";break t;case"compositionend":Z="onCompositionEnd";break t;case"compositionupdate":Z="onCompositionUpdate";break t}Z=void 0}else Ia?Mo(t,e)&&(Z="onCompositionEnd"):t==="keydown"&&e.keyCode===229&&(Z="onCompositionStart");Z&&(jo&&e.locale!=="ko"&&(Ia||Z!=="onCompositionStart"?Z==="onCompositionEnd"&&Ia&&(G=zo()):(Ve=T,Nc="value"in Ve?Ve.value:Ve.textContent,Ia=!0)),ft=Ji(y,Z),0<ft.length&&(Z=new _o(Z,t,null,e,T),N.push({event:Z,listeners:ft}),G?Z.data=G:(G=Co(e),G!==null&&(Z.data=G)))),(G=A1?O1(t,e):M1(t,e))&&(Z=Ji(y,"onBeforeInput"),0<Z.length&&(ft=new _o("onBeforeInput","beforeinput",null,e,T),N.push({event:ft,listeners:Z}),ft.data=G)),Av(N,t,y,e,T)}T0(N,l)})}function Tn(t,l,e){return{instance:t,listener:l,currentTarget:e}}function Ji(t,l){for(var e=l+"Capture",a=[];t!==null;){var u=t,n=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||n===null||(u=Xu(t,e),u!=null&&a.unshift(Tn(t,u,n)),u=Xu(t,l),u!=null&&a.push(Tn(t,u,n))),t.tag===3)return a;t=t.return}return[]}function Dv(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function z0(t,l,e,a,u){for(var n=l._reactName,i=[];e!==null&&e!==a;){var c=e,s=c.alternate,y=c.stateNode;if(c=c.tag,s!==null&&s===a)break;c!==5&&c!==26&&c!==27||y===null||(s=y,u?(y=Xu(e,n),y!=null&&i.unshift(Tn(e,y,s))):u||(y=Xu(e,n),y!=null&&i.push(Tn(e,y,s)))),e=e.return}i.length!==0&&t.push({event:l,listeners:i})}var Uv=/\r\n?/g,Rv=/\u0000|\uFFFD/g;function N0(t){return(typeof t=="string"?t:""+t).replace(Uv,`
`).replace(Rv,"")}function x0(t,l){return l=N0(l),N0(t)===l}function zt(t,l,e,a,u,n){switch(e){case"children":if(typeof a=="string")l==="body"||l==="textarea"&&a===""||$a(t,a);else if(typeof a=="number"||typeof a=="bigint")l!=="body"&&$a(t,""+a);else return;break;case"className":Xn(t,"class",a);break;case"tabIndex":Xn(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Xn(t,e,a);break;case"style":bo(t,a,n);return;case"data":if(l!=="object"){Xn(t,"data",a);break}case"src":case"href":if(a===""&&(l!=="a"||e!=="href")){t.removeAttribute(e);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=Qn(a),t.setAttribute(e,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(e==="formAction"?(l!=="input"&&zt(t,l,"name",u.name,u,null),zt(t,l,"formEncType",u.formEncType,u,null),zt(t,l,"formMethod",u.formMethod,u,null),zt(t,l,"formTarget",u.formTarget,u,null)):(zt(t,l,"encType",u.encType,u,null),zt(t,l,"method",u.method,u,null),zt(t,l,"target",u.target,u,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=Qn(a),t.setAttribute(e,a);break;case"onClick":a!=null&&(t.onclick=oe);return;case"onScroll":a!=null&&nt("scroll",t);return;case"onScrollEnd":a!=null&&nt("scrollend",t);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(e=a.__html,e!=null){if(u.children!=null)throw Error(d(60));n?.__html!==e&&(t.innerHTML=e)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}e=Qn(a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,""):t.removeAttribute(e);break;case"capture":case"download":a===!0?t.setAttribute(e,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(e,a):t.removeAttribute(e);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(e):t.setAttribute(e,a);break;case"popover":nt("beforetoggle",t),nt("toggle",t),Gn(t,"popover",a);break;case"xlinkActuate":xe(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":xe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":xe(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":xe(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":xe(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":xe(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":xe(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":xe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":xe(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Gn(t,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")e=Ph.get(e)||e,Gn(t,e,a);else return}yt=!0}function gs(t,l,e,a,u,n){switch(e){case"style":bo(t,a,n);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(e=a.__html,e!=null){if(u.children!=null)throw Error(d(60));n?.__html!==e&&(t.innerHTML=e)}}break;case"children":if(typeof a=="string")$a(t,a);else if(typeof a=="number"||typeof a=="bigint")$a(t,""+a);else return;break;case"onScroll":a!=null&&nt("scroll",t);return;case"onScrollEnd":a!=null&&nt("scrollend",t);return;case"onClick":a!=null&&(t.onclick=oe);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!fo.hasOwnProperty(e))t:{if(e[0]==="o"&&e[1]==="n"&&(u=e.endsWith("Capture"),n=e.slice(2,u?e.length-7:void 0),l=t[_l]||null,l=l!=null?l[e]:null,typeof l=="function"&&t.removeEventListener(n,l,u),typeof a=="function")){typeof l!="function"&&l!==null&&(e in t?t[e]=null:t.hasAttribute(e)&&t.removeAttribute(e)),t.addEventListener(n,a,u);break t}yt=!0,e in t?t[e]=a:a===!0?t.setAttribute(e,""):Gn(t,e,a)}return}yt=!0}function ol(t,l,e){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":nt("error",t),nt("load",t);var a=!1,u=!1,n;for(n in e)if(e.hasOwnProperty(n)){var i=e[n];if(i!=null)switch(n){case"src":a=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,l));default:zt(t,l,n,i,e,null)}}u&&zt(t,l,"srcSet",e.srcSet,e,null),a&&zt(t,l,"src",e.src,e,null);return;case"input":nt("invalid",t);var c=n=i=u=null,s=null,y=null;for(a in e)if(e.hasOwnProperty(a)){var T=e[a];if(T!=null)switch(a){case"name":u=T;break;case"type":i=T;break;case"checked":s=T;break;case"defaultChecked":y=T;break;case"value":n=T;break;case"defaultValue":c=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(d(137,l));break;default:zt(t,l,a,T,e,null)}}mo(t,n,c,s,y,i,u,!1);return;case"select":nt("invalid",t),a=i=n=null;for(u in e)if(e.hasOwnProperty(u)&&(c=e[u],c!=null))switch(u){case"value":n=c;break;case"defaultValue":i=c;break;case"multiple":a=c;default:zt(t,l,u,c,e,null)}l=n,e=i,t.multiple=!!a,l!=null?ka(t,!!a,l,!1):e!=null&&ka(t,!!a,e,!0);return;case"textarea":nt("invalid",t),n=u=a=null;for(i in e)if(e.hasOwnProperty(i)&&(c=e[i],c!=null))switch(i){case"value":a=c;break;case"defaultValue":u=c;break;case"children":n=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(d(91));break;default:zt(t,l,i,c,e,null)}go(t,a,u,n);return;case"option":for(s in e)e.hasOwnProperty(s)&&(a=e[s],a!=null)&&(s==="selected"?t.selected=a&&typeof a!="function"&&typeof a!="symbol":zt(t,l,s,a,e,null));return;case"dialog":nt("beforetoggle",t),nt("toggle",t),nt("cancel",t),nt("close",t);break;case"iframe":case"object":nt("load",t);break;case"video":case"audio":for(a=0;a<bn.length;a++)nt(bn[a],t);break;case"image":nt("error",t),nt("load",t);break;case"details":nt("toggle",t);break;case"embed":case"source":case"link":nt("error",t),nt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(y in e)if(e.hasOwnProperty(y)&&(a=e[y],a!=null))switch(y){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,l));default:zt(t,l,y,a,e,null)}return;default:if(Sc(l)){for(T in e)e.hasOwnProperty(T)&&(a=e[T],a!==void 0&&gs(t,l,T,a,e,void 0));return}}for(c in e)e.hasOwnProperty(c)&&(a=e[c],a!=null&&zt(t,l,c,a,e,null))}var Hv={};function qv(t,l,e,a){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,n=null,i=null,c=null,s=null,y=null,T=null;for(b in e){var N=e[b];if(e.hasOwnProperty(b)&&N!=null)switch(b){case"checked":break;case"value":break;case"defaultValue":s=N;default:a.hasOwnProperty(b)||zt(t,l,b,null,a,N)}}for(var h in a){var b=a[h];if(N=e[h],a.hasOwnProperty(h)&&(b!=null||N!=null))switch(h){case"type":b!==N&&(yt=!0),n=b;break;case"name":b!==N&&(yt=!0),u=b;break;case"checked":b!==N&&(yt=!0),y=b;break;case"defaultChecked":b!==N&&(yt=!0),T=b;break;case"value":b!==N&&(yt=!0),i=b;break;case"defaultValue":b!==N&&(yt=!0),c=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(d(137,l));break;default:b!==N&&zt(t,l,h,b,a,N)}}yc(t,i,c,s,y,T,n,u);return;case"select":b=i=c=h=null;for(n in e)if(s=e[n],e.hasOwnProperty(n)&&s!=null)switch(n){case"value":break;case"multiple":b=s;default:a.hasOwnProperty(n)||zt(t,l,n,null,a,s)}for(u in a)if(n=a[u],s=e[u],a.hasOwnProperty(u)&&(n!=null||s!=null))switch(u){case"value":n!==s&&(yt=!0),h=n;break;case"defaultValue":n!==s&&(yt=!0),c=n;break;case"multiple":n!==s&&(yt=!0),i=n;default:n!==s&&zt(t,l,u,n,a,s)}l=c,e=i,a=b,h!=null?ka(t,!!e,h,!1):!!a!=!!e&&(l!=null?ka(t,!!e,l,!0):ka(t,!!e,e?[]:"",!1));return;case"textarea":b=h=null;for(c in e)if(u=e[c],e.hasOwnProperty(c)&&u!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:zt(t,l,c,null,a,u)}for(i in a)if(u=a[i],n=e[i],a.hasOwnProperty(i)&&(u!=null||n!=null))switch(i){case"value":u!==n&&(yt=!0),h=u;break;case"defaultValue":u!==n&&(yt=!0),b=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(d(91));break;default:u!==n&&zt(t,l,i,u,a,n)}yo(t,h,b);return;case"option":for(var A in e)h=e[A],e.hasOwnProperty(A)&&h!=null&&!a.hasOwnProperty(A)&&(A==="selected"?t.selected=!1:zt(t,l,A,null,a,h));for(s in a)h=a[s],b=e[s],a.hasOwnProperty(s)&&h!==b&&(h!=null||b!=null)&&(s==="selected"?(h!==b&&(yt=!0),t.selected=h&&typeof h!="function"&&typeof h!="symbol"):zt(t,l,s,h,a,b));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var U in e)h=e[U],e.hasOwnProperty(U)&&h!=null&&!a.hasOwnProperty(U)&&zt(t,l,U,null,a,h);for(y in a)if(h=a[y],b=e[y],a.hasOwnProperty(y)&&h!==b&&(h!=null||b!=null))switch(y){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(d(137,l));break;default:zt(t,l,y,h,a,b)}return;default:if(Sc(l)){for(var I in e)h=e[I],e.hasOwnProperty(I)&&h!==void 0&&!a.hasOwnProperty(I)&&gs(t,l,I,void 0,a,h);for(T in a)h=a[T],b=e[T],!a.hasOwnProperty(T)||h===b||h===void 0&&b===void 0||gs(t,l,T,h,a,b);return}}for(var v in e)h=e[v],e.hasOwnProperty(v)&&h!=null&&!a.hasOwnProperty(v)&&zt(t,l,v,null,a,h);for(N in a)h=a[N],b=e[N],!a.hasOwnProperty(N)||h===b||h==null&&b==null||zt(t,l,N,h,a,b)}function _0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Bv(){if(typeof performance.getEntriesByType=="function"){for(var t=0,l=0,e=performance.getEntriesByType("resource"),a=0;a<e.length;a++){var u=e[a],n=u.transferSize,i=u.initiatorType,c=u.duration;if(n&&c&&_0(i)){for(i=0,c=u.responseEnd,a+=1;a<e.length;a++){var s=e[a],y=s.startTime;if(y>c)break;var T=s.transferSize,N=s.initiatorType;T&&_0(N)&&(s=s.responseEnd,i+=T*(s<c?1:(c-y)/(s-y)))}if(--a,l+=8*(n+i)/(u.duration/1e3),t++,10<t)break}}if(0<t)return l/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ss=null,bs=null;function En(t){return t.nodeType===9?t:t.ownerDocument}function p0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function j0(t,l){if(t===0)switch(l){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&l==="foreignObject"?0:t}function A0(t,l,e,a){return e=En(e).createElement(t),e[nl]=a,e[_l]=l,ol(e,t,l),tl(e),e}function Ts(t,l){return t==="textarea"||t==="noscript"||typeof l.children=="string"||typeof l.children=="number"||typeof l.children=="bigint"||typeof l.dangerouslySetInnerHTML=="object"&&l.dangerouslySetInnerHTML!==null&&l.dangerouslySetInnerHTML.__html!=null}var Es=null;function Yv(){var t=window.event;return t&&t.type==="popstate"?t===Es?!1:(Es=t,!0):(Es=null,!1)}var zs=typeof setTimeout=="function"?setTimeout:void 0,Gv=typeof clearTimeout=="function"?clearTimeout:void 0,O0=typeof Promise=="function"?Promise:void 0,M0=typeof requestAnimationFrame=="function"?requestAnimationFrame:zs,Xv=typeof queueMicrotask=="function"?queueMicrotask:typeof O0<"u"?function(t){return O0.resolve(null).then(t).catch(Qv)}:zs;function Qv(t){setTimeout(function(){throw t})}function sa(t){return t==="head"}function C0(t,l){var e=l,a=0;do{var u=e.nextSibling;if(t.removeChild(e),u&&u.nodeType===8)if(e=u.data,e==="/$"||e==="/&"){if(a===0){t.removeChild(u),Du(l);return}a--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")a++;else if(e==="html")Ms(t.ownerDocument.documentElement);else if(e==="head"){e=t.ownerDocument.head,Ms(e);for(var n=e.firstChild;n;){var i=n.nextSibling,c=n.nodeName;n[Yu]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&n.rel.toLowerCase()==="stylesheet"||e.removeChild(n),n=i}}else e==="body"&&Ms(t.ownerDocument.body);e=u}while(e);Du(l)}function D0(t,l){var e=t;t=0;do{var a=e.nextSibling;if(e.nodeType===1?l?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(l?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),a&&a.nodeType===8)if(e=a.data,e==="/$"){if(t===0)break;t--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||t++;e=a}while(e)}function U0(t,l,e){if(l=CSS.escape(l)!==l?"r-"+btoa(l).replace(/=/g,""):l,t.style.viewTransitionName=l,e!=null&&(t.style.viewTransitionClass=e),e=getComputedStyle(t),e.display==="inline"){if(l=t.getClientRects(),l.length===1)var a=1;else for(var u=a=0;u<l.length;u++){var n=l[u];0<n.width&&0<n.height&&a++}a===1&&(t=t.style,t.display=l.length===1?"inline-block":"block",t.marginTop="-"+e.paddingTop,t.marginBottom="-"+e.paddingBottom)}}function R0(t,l){t=t.style,l=l.style;var e=l!=null?l.hasOwnProperty("viewTransitionName")?l.viewTransitionName:l.hasOwnProperty("view-transition-name")?l["view-transition-name"]:null:null;t.viewTransitionName=e==null||typeof e=="boolean"?"":(""+e).trim(),e=l!=null?l.hasOwnProperty("viewTransitionClass")?l.viewTransitionClass:l.hasOwnProperty("view-transition-class")?l["view-transition-class"]:null:null,t.viewTransitionClass=e==null||typeof e=="boolean"?"":(""+e).trim(),t.display==="inline-block"&&(l==null?t.display=t.margin="":(e=l.display,t.display=e==null||typeof e=="boolean"?"":e,e=l.margin,e!=null?t.margin=e:(e=l.hasOwnProperty("marginTop")?l.marginTop:l["margin-top"],t.marginTop=e==null||typeof e=="boolean"?"":e,l=l.hasOwnProperty("marginBottom")?l.marginBottom:l["margin-bottom"],t.marginBottom=l==null||typeof l=="boolean"?"":l)))}function Lv(t,l,e){return e=e.ownerDocument.defaultView,{rect:t,abs:l.position==="absolute"||l.position==="fixed",clip:l.clipPath!=="none"||l.overflow!=="visible"||l.filter!=="none"||l.mask!=="none"||l.mask!=="none"||l.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=e.innerHeight&&t.left<=e.innerWidth}}function Ns(t){var l=t.getBoundingClientRect(),e=getComputedStyle(t);return Lv(l,e,t)}function Vv(t){return t.documentElement.clientHeight}function Zv(t){this.addEventListener("load",t),this.addEventListener("error",t)}function wv(t,l,e,a,u,n,i,c,s){var y=l.nodeType===9?l:l.ownerDocument;try{var T=y.startViewTransition({update:function(){var h=y.defaultView,b=h.navigation&&h.navigation.transition,A=y.fonts.status;a();var U=[];if(A==="loaded"&&(Vv(y),y.fonts.status==="loading"&&U.push(y.fonts.ready)),A=U.length,t!==null)for(var I=t.suspenseyImages,v=0,o=0;o<I.length;o++){var g=I[o];if(!g.complete){var z=g.getBoundingClientRect();if(0<z.bottom&&0<z.right&&z.top<h.innerHeight&&z.left<h.innerWidth){if(v+=lh(g),v>Fi){U.length=A;break}g=new Promise(Zv.bind(g)),U.push(g)}}}if(0<U.length)return h=Promise.race([Promise.all(U),new Promise(function(D){return setTimeout(D,500)})]).then(u,u),(b?Promise.allSettled([b.finished,h]):h).then(n,n);if(u(),b)return b.finished.then(n,n);n()},types:e});y.__reactViewTransition=T;var N=[];return T.ready.then(function(){for(var h=y.documentElement.getAnimations({subtree:!0}),b=0;b<h.length;b++){var A=h[b],U=A.effect,I=U.pseudoElement;if(I!=null&&I.startsWith("::view-transition")){N.push(A),A=U.getKeyframes();for(var v=I=void 0,o=!0,g=0;g<A.length;g++){var z=A[g],D=z.width;if(I===void 0)I=D;else if(I!==D){o=!1;break}if(D=z.height,v===void 0)v=D;else if(v!==D){o=!1;break}delete z.width,delete z.height,z.transform==="none"&&delete z.transform}o&&I!==void 0&&v!==void 0&&(U.setKeyframes(A),o=getComputedStyle(U.target,U.pseudoElement),o.width!==I||o.height!==v)&&(o=A[0],o.width=I,o.height=v,o=A[A.length-1],o.width=I,o.height=v,U.setKeyframes(A))}}i()},function(h){y.__reactViewTransition===T&&(y.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&s(h)}finally{a(),u(),i()}}),T.finished.finally(function(){for(var h=0;h<N.length;h++)N[h].cancel();y.__reactViewTransition===T&&(y.__reactViewTransition=null),c()}),T}catch{return a(),u(),i(),null}}function Va(t,l){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+l+")"}Va.prototype.animate=function(t,l){return l=typeof l=="number"?{duration:l}:tt({},l),l.pseudoElement=this._selector,this._scope.animate(t,l)},Va.prototype.getAnimations=function(){for(var t=this._scope,l=this._selector,e=t.getAnimations({subtree:!0}),a=[],u=0;u<e.length;u++){var n=e[u].effect;n!==null&&n.target===t&&n.pseudoElement===l&&a.push(e[u])}return a},Va.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function H0(t){return{name:t,group:new Va("group",t),imagePair:new Va("image-pair",t),old:new Va("old",t),new:new Va("new",t)}}function Ql(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ql.prototype.addEventListener=function(t,l,e){var a=null,u=null;if(!(e!=null&&typeof e!="boolean"&&(a=e.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this._eventListeners;if(B0(n,t,l,e)===-1){var i=this,c=l;e!=null&&typeof e!="boolean"&&e.once===!0&&(c=function(s){i.removeEventListener(t,l,e),typeof l=="function"?l.call(this,s):l.handleEvent(s)}),a!==null&&(u=i.removeEventListener.bind(i,t,l,e),a.addEventListener("abort",u,{once:!0}),u=a.removeEventListener.bind(a,"abort",u)),a=pu(e),n.push({type:t,listener:l,optionsOrUseCapture:e,attachedListener:c,cleanup:u}),E(this._fragmentFiber.child,!1,Kv,t,c,a)}this._eventListeners=n}};function Kv(t,l,e,a){return rt(t).addEventListener(l,e,a),!1}Ql.prototype.removeEventListener=function(t,l,e){var a=this._eventListeners;if(a!==null&&(l=B0(a,t,l,e),l!==-1)){var u=a[l];e=u.attachedListener;var n=u.cleanup;u=pu(u.optionsOrUseCapture),E(this._fragmentFiber.child,!1,Jv,t,e,u),a.splice(l,1),n!==null&&n()}};function Jv(t,l,e,a){return rt(t).removeEventListener(l,e,a),!1}function pu(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function q0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function B0(t,l,e,a){if(t.length===0)return-1;a=q0(a);for(var u=0;u<t.length;u++){var n=t[u];if(n.type===l&&n.listener===e&&q0(n.optionsOrUseCapture)===a)return u}return-1}Ql.prototype.dispatchEvent=function(t){var l=B(this._fragmentFiber);if(l===null)return!0;l=rt(l);var e=this._eventListeners;if(e!==null&&0<e.length||!t.bubbles){var a=l.nodeType===9?l.createComment(""):document.createTextNode("");if(e)for(var u=0;u<e.length;u++){var n=e[u];a.addEventListener(n.type,n.attachedListener,pu(n.optionsOrUseCapture))}if(l.appendChild(a),t=a.dispatchEvent(t),e)for(u=0;u<e.length;u++)n=e[u],a.removeEventListener(n.type,n.attachedListener,pu(n.optionsOrUseCapture));return l.removeChild(a),t}return l.dispatchEvent(t)},Ql.prototype.focus=function(t){E(this._fragmentFiber.child,!0,Y0,t,void 0,void 0)};function Y0(t,l){return t.tag===6?!1:(t=rt(t),nm(t,l))}Ql.prototype.focusLast=function(t){var l=[];E(this._fragmentFiber.child,!0,xs,l,void 0,void 0);for(var e=l.length-1;0<=e&&!Y0(l[e],t);e--);};function xs(t,l){return l.push(t),!1}Ql.prototype.blur=function(){var t=B(this._fragmentFiber);t!==null&&(t=rt(t),t=En(t).activeElement,t!==null&&E(this._fragmentFiber.child,!1,kv,t,void 0,void 0))};function kv(t,l){return t.tag===6?!1:(t=rt(t),t===l||t.contains(l)?(l.blur(),!0):!1)}Ql.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),E(this._fragmentFiber.child,!1,$v,t,void 0,void 0)};function $v(t,l){return t.tag===6||(t=rt(t),l.observe(t)),!1}Ql.prototype.unobserveUsing=function(t){var l=this._observers;if(l!==null&&l.has(t)){l.delete(t),E(this._fragmentFiber.child,!1,Fv,t,void 0,void 0);for(var e=l=0;e<ie.length;e++){var a=ie[e];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):ie[l++]=a}ie.length=l}};function Fv(t,l){return t.tag===6||(t=rt(t),l.unobserve(t)),!1}var ie=[],_s=!1;function Wv(t,l,e){ie.push({fragmentInstance:t,observer:l,instance:e}),_s||(_s=!0,im(function(){_s=!1;var a=ie;ie=[];for(var u=0;u<a.length;u++){var n=a[u];n.observer.unobserve(n.instance)}}))}Ql.prototype.getClientRects=function(){var t=[];return E(this._fragmentFiber.child,!1,Iv,t,void 0,void 0),t};function Iv(t,l){if(t.tag===6){t=t.stateNode;var e=t.ownerDocument.createRange();e.selectNodeContents(t),l.push.apply(l,e.getClientRects())}else t=rt(t),l.push.apply(l,t.getClientRects());return!1}Ql.prototype.getRootNode=function(t){var l=B(this._fragmentFiber);return l===null?this:rt(l).getRootNode(t)},Ql.prototype.compareDocumentPosition=function(t){var l=B(this._fragmentFiber);if(l===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var e=[];E(this._fragmentFiber.child,!1,xs,e,void 0,void 0);var a=rt(l);if(e.length===0){if(e=a,et(this._fragmentFiber)){t:{for(l=this._fragmentFiber.return;l!==null;){if(l.tag===4){l=l.stateNode.containerInfo;break t}if(l.tag===3||l.tag===5||l.tag===27)break;l=l.return}l=null}l!=null&&(e=l)}l=this._fragmentFiber;var u=a=e.compareDocumentPosition(t);return e===t?u=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(e=X(l)[1],e===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=rt(e).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}l=rt(e[0]),u=rt(e[e.length-1]);var n=et(this._fragmentFiber)?l.parentElement:a;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=n.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=l.compareDocumentPosition(t),c=u.compareDocumentPosition(t),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&n&&i&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,l=a&&l===t||n&&u===t||s||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&l===t||!n&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,l&Node.DOCUMENT_POSITION_DISCONNECTED||l&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Pv(l,this._fragmentFiber,e[0],e[e.length-1],t)?l:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Pv(t,l,e,a,u){var n=za(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(e=!!n)t:{for(;n!==null;){if(n.tag===7&&(n===l||n.alternate===l)){e=!0;break t}n=n.return}e=!1}return e}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=u.ownerDocument,u===n||u===n.documentElement||u===n.body;t:{for(n=l,l=B(l);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==l&&n.alternate!==l)){n=!0;break t}n=n.return}n=!1}return n}return t&Node.DOCUMENT_POSITION_PRECEDING?((l=!!n)&&!(l=n===e)&&(l=ul(e,n,vl),l===null?l=!1:(E(l,!0,Ct,n,e),n=Jt,Jt=null,l=n!==null)),l):t&Node.DOCUMENT_POSITION_FOLLOWING?((l=!!n)&&!(l=n===a)&&(l=ul(a,n,vl),l===null?l=!1:(E(l,!0,Wt,n,a),n=Jt,$=Jt=null,l=n!==null)),l):!1}function G0(t,l){var e=t.ownerDocument.createRange();e.selectNodeContents(t),t=e.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,l?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ql.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(d(566));var l=[];E(this._fragmentFiber.child,!1,xs,l,void 0,void 0);var e=t!==!1;if(l.length===0){var a=X(this._fragmentFiber);if(a=e?a[1]||a[0]||B(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){t=rt(a),G0(t,e);return}if(a=rt(a),a.nodeType!==9){if(a.nodeType===11){e="host"in a?a.host:null,e!==null&&e.scrollIntoView(t);return}a.scrollIntoView(t)}}for(a=e?l.length-1:0;a!==(e?-1:l.length);){var u=l[a];u.tag===6?(u=rt(u),G0(u,e)):rt(u).scrollIntoView(t),a+=e?-1:1}};function tm(t,l){return t=rt(t),X0(t,l),!1}function X0(t,l){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(l)}function Q0(t,l){var e=l._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var u=e[a];t.addEventListener(u.type,u.attachedListener,pu(u.optionsOrUseCapture))}t.nodeType!==3&&(e=l._observers,e!==null&&e.forEach(function(n){for(var i=0,c=0;c<ie.length;c++){var s=ie[c];(s.fragmentInstance!==l||s.observer!==n||s.instance!==t)&&(ie[i++]=s)}ie.length=i,n.observe(t)}),X0(t,l))}function lm(t,l){var e=l._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var u=e[a];t.removeEventListener(u.type,u.attachedListener,pu(u.optionsOrUseCapture))}t.nodeType!==3&&(e=l._observers,e!==null&&e.forEach(function(n){typeof n.rootMargin=="string"?Wv(l,n,t):n.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(l))}function ps(t){var l=t.firstChild;for(l&&l.nodeType===10&&(l=l.nextSibling);l;){var e=l;switch(l=l.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":ps(e),Yn(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}t.removeChild(e)}}function em(t,l,e,a){for(;t.nodeType===1;){var u=e;if(t.nodeName.toLowerCase()!==l.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[Yu])switch(l){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(n=t.getAttribute("rel"),n==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(n!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(n=t.getAttribute("src"),(n!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&n&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(l==="input"&&t.type==="hidden"){var n=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===n)return t}else return t;if(t=Wl(t.nextSibling),t===null)break}return null}function am(t,l,e){if(l==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Wl(t.nextSibling),t===null))return null;return t}function L0(t,l){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!l||(t=Wl(t.nextSibling),t===null))return null;return t}function js(t){return t.data==="$?"||t.data==="$~"}function As(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function um(t,l){var e=t.ownerDocument;if(t.data==="$~")t._reactRetry=l;else if(t.data!=="$?"||e.readyState!=="loading")l();else{var a=function(){l(),e.removeEventListener("DOMContentLoaded",a)};e.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function Wl(t){for(;t!=null;t=t.nextSibling){var l=t.nodeType;if(l===1||l===3)break;if(l===8){if(l=t.data,l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"||l==="F!"||l==="F")break;if(l==="/$"||l==="/&")return null}}return t}var Os=null;function V0(t){t=t.nextSibling;for(var l=0;t;){if(t.nodeType===8){var e=t.data;if(e==="/$"||e==="/&"){if(l===0)return Wl(t.nextSibling);l--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||l++}t=t.nextSibling}return null}function Z0(t){t=t.previousSibling;for(var l=0;t;){if(t.nodeType===8){var e=t.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(l===0)return t;l--}else e!=="/$"&&e!=="/&"||l++}t=t.previousSibling}return null}function nm(t,l){function e(){a=!0}if(t.ownerDocument.activeElement===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",e,!0),(t.focus||HTMLElement.prototype.focus).call(t,l)}finally{t.ownerDocument.removeEventListener("focus",e,!0)}return a}function im(t){M0(function(){M0(function(l){return t(l)})})}function w0(t,l,e){switch(l=En(e),t){case"html":if(t=l.documentElement,!t)throw Error(d(452));return t;case"head":if(t=l.head,!t)throw Error(d(453));return t;case"body":if(t=l.body,!t)throw Error(d(454));return t;default:throw Error(d(451))}}function K0(t,l,e){for(var a in e){var u=e[a];e.hasOwnProperty(a)&&u!=null&&zt(t,l,a,null,Hv,u)}e.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===oe&&(t.onclick=null),Yn(t)}function Ms(t){for(var l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Yn(t)}var Il=new Map,J0=new Set;function zn(t){if(typeof t.getRootNode=="function"){var l=t.getRootNode();if(l.nodeType===9||l.nodeType===11)return l}return t.nodeType===9?t:t.ownerDocument}var Be=w.d;w.d={f:cm,r:fm,D:sm,C:om,L:rm,m:dm,X:vm,S:hm,M:mm};function cm(){var t=Be.f(),l=Qi();return t||l}function fm(t){var l=wa(t);l!==null&&l.tag===5&&l.type==="form"?$r(l):Be.r(t)}var ju=typeof document>"u"?null:document;function k0(t,l,e){var a=ju;if(a&&typeof l=="string"&&l){var u=Zl(l);u='link[rel="'+t+'"][href="'+u+'"]',typeof e=="string"&&(u+='[crossorigin="'+e+'"]'),J0.has(u)||(J0.add(u),t={rel:t,crossOrigin:e,href:l},a.querySelector(u)===null&&(l=a.createElement("link"),ol(l,"link",t),tl(l),a.head.appendChild(l)))}}function sm(t){Be.D(t),k0("dns-prefetch",t,null)}function om(t,l){Be.C(t,l),k0("preconnect",t,l)}function rm(t,l,e){Be.L(t,l,e);var a=ju;if(a&&t&&l){var u='link[rel="preload"][as="'+Zl(l)+'"]';l==="image"&&e&&e.imageSrcSet?(u+='[imagesrcset="'+Zl(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(u+='[imagesizes="'+Zl(e.imageSizes)+'"]')):u+='[href="'+Zl(t)+'"]';var n=u;switch(l){case"style":n=Au(t);break;case"script":n=Ou(t)}if(!(Il.has(n)||(t=tt({rel:"preload",href:l==="image"&&e&&e.imageSrcSet?void 0:t,as:l},e),Il.set(n,t),a.querySelector(u)!==null||l==="style"&&a.querySelector(Nn(n))||l==="script"&&a.querySelector(xn(n))))){var i=a.createElement("link");ol(i,"link",t),l==="style"&&(i[Bn]=!0,i.onload=i.onerror=function(){io(i)}),tl(i),a.head.appendChild(i)}}}function dm(t,l){Be.m(t,l);var e=ju;if(e&&t){var a=l&&typeof l.as=="string"?l.as:"script",u='link[rel="modulepreload"][as="'+Zl(a)+'"][href="'+Zl(t)+'"]',n=u;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=Ou(t)}if(!Il.has(n)&&(t=tt({rel:"modulepreload",href:t},l),Il.set(n,t),e.querySelector(u)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(xn(n)))return}a=e.createElement("link"),ol(a,"link",t),tl(a),e.head.appendChild(a)}}}function hm(t,l,e){Be.S(t,l,e);var a=ju;if(a&&t){var u=Ka(a).hoistableStyles,n=Au(t);l=l||"default";var i=u.get(n);if(!i){var c={loading:0,preload:null};if(i=a.querySelector(Nn(n)))c.loading=5;else{t=tt({rel:"stylesheet",href:t,"data-precedence":l},e),(e=Il.get(n))&&Cs(t,e);var s=i=a.createElement("link");tl(s),ol(s,"link",t),s._p=new Promise(function(y,T){s.onload=y,s.onerror=T}),s.addEventListener("load",function(){c.loading|=1}),s.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ki(i,l,a)}i={type:"stylesheet",instance:i,count:1,state:c},u.set(n,i)}}}function vm(t,l){Be.X(t,l);var e=ju;if(e&&t){var a=Ka(e).hoistableScripts,u=Ou(t),n=a.get(u);n||(n=e.querySelector(xn(u)),n||(t=tt({src:t,async:!0},l),(l=Il.get(u))&&Ds(t,l),n=e.createElement("script"),tl(n),ol(n,"link",t),e.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(u,n))}}function mm(t,l){Be.M(t,l);var e=ju;if(e&&t){var a=Ka(e).hoistableScripts,u=Ou(t),n=a.get(u);n||(n=e.querySelector(xn(u)),n||(t=tt({src:t,async:!0,type:"module"},l),(l=Il.get(u))&&Ds(t,l),n=e.createElement("script"),tl(n),ol(n,"link",t),e.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(u,n))}}function $0(t,l,e,a){var u=(u=Qt.current)?zn(u):null;if(!u)throw Error(d(446));switch(t){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(e=Au(e.href),l=Ka(u).hoistableStyles,a=l.get(e),a||(a={type:"style",instance:null,count:0,state:null},l.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){t=Au(e.href);var n=Ka(u).hoistableStyles,i=n.get(t);if(i||(u=u.ownerDocument||u,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(t,i),(n=u.querySelector(Nn(t)))?n._p||(i.instance=n,i.state.loading=5):(n=Il.get(t),n||(n={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},Il.set(t,n)),ym(u,t,n,i.state))),l&&a===null)throw Error(d(528,""));return i}if(l&&a!==null)throw Error(d(529,""));return null;case"script":return l=e.async,e=e.src,typeof e=="string"&&l&&typeof l!="function"&&typeof l!="symbol"?(e=Ou(e),l=Ka(u).hoistableScripts,a=l.get(e),a||(a={type:"script",instance:null,count:0,state:null},l.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,t))}}function Au(t){return'href="'+Zl(t)+'"'}function Nn(t){return'link[rel="stylesheet"]['+t+"]"}function F0(t){return tt({},t,{"data-precedence":t.precedence,precedence:null})}function ym(t,l,e,a){if(l=t.querySelector('link[rel="preload"][as="style"]['+l+"]")){if(l[Bn]!==!0){a.loading=1;return}}else l=t.createElement("link"),l[Bn]=!0,l.onload=l.onerror=io.bind(null,l),ol(l,"link",e),tl(l),t.head.appendChild(l);a.preload=l,l.addEventListener("load",function(){return a.loading|=1}),l.addEventListener("error",function(){return a.loading|=2})}function Ou(t){return'[src="'+Zl(t)+'"]'}function xn(t){return"script[async]"+t}function W0(t,l,e){if(l.count++,l.instance===null)switch(l.type){case"style":var a=t.querySelector('style[data-href~="'+Zl(e.href)+'"]');if(a)return l.instance=a,tl(a),a;var u=tt({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),tl(a),ol(a,"style",u),ki(a,e.precedence,t),l.instance=a;case"stylesheet":u=Au(e.href);var n=t.querySelector(Nn(u));if(n)return l.state.loading|=4,l.instance=n,tl(n),n;a=F0(e),(u=Il.get(u))&&Cs(a,u),n=(t.ownerDocument||t).createElement("link"),tl(n);var i=n;return i._p=new Promise(function(c,s){i.onload=c,i.onerror=s}),ol(n,"link",a),l.state.loading|=4,ki(n,e.precedence,t),l.instance=n;case"script":return n=Ou(e.src),(u=t.querySelector(xn(n)))?(l.instance=u,tl(u),u):(a=e,(u=Il.get(n))&&(a=tt({},e),Ds(a,u)),t=t.ownerDocument||t,u=t.createElement("script"),tl(u),ol(u,"link",a),t.head.appendChild(u),l.instance=u);case"void":return null;default:throw Error(d(443,l.type))}else l.type==="stylesheet"&&(l.state.loading&4)===0&&(a=l.instance,l.state.loading|=4,ki(a,e.precedence,t));return l.instance}function ki(t,l,e){for(var a=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=a.length?a[a.length-1]:null,n=u,i=0;i<a.length;i++){var c=a[i];if(c.dataset.precedence===l)n=c;else if(n!==u)break}n?n.parentNode.insertBefore(t,n.nextSibling):(l=e.nodeType===9?e.head:e,l.insertBefore(t,l.firstChild))}function Cs(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.referrerPolicy),t.title==null&&(t.title=l.title)}function Ds(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.referrerPolicy),t.integrity==null&&(t.integrity=l.integrity)}var $i=null;function I0(t,l,e){if($i===null){var a=new Map,u=$i=new Map;u.set(e,a)}else u=$i,a=u.get(e),a||(a=new Map,u.set(e,a));if(a.has(t))return a;for(a.set(t,null),e=e.getElementsByTagName(t),u=0;u<e.length;u++){var n=e[u];if(!(n[Yu]||n[nl]||t==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var i=n.getAttribute(l)||"";i=t+i;var c=a.get(i);c?c.push(n):a.set(i,[n])}}return a}function Us(t,l,e){t=t.ownerDocument||t,t.head.insertBefore(e,l==="title"?t.querySelector("head > title"):null)}function gm(t,l,e){if(e===1||l.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof l.precedence!="string"||typeof l.href!="string"||l.href==="")break;return!0;case"link":if(typeof l.rel!="string"||typeof l.href!="string"||l.href===""||l.onLoad||l.onError)break;return l.rel==="stylesheet"?(t=l.disabled,typeof l.precedence=="string"&&t==null):!0;case"script":if(l.async&&typeof l.async!="function"&&typeof l.async!="symbol"&&!l.onLoad&&!l.onError&&l.src&&typeof l.src=="string")return!0}return!1}function P0(t,l){return t==="img"&&l.src!=null&&l.src!==""&&l.onLoad==null&&l.loading!=="lazy"}function th(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function lh(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function eh(t,l){typeof l.decode=="function"&&(t.imgCount++,l.complete||(t.imgBytes+=lh(l),t.suspenseyImages.push(l)),t=Tm.bind(t),l.decode().then(t,t))}function Sm(t,l,e,a){if(e.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var u=Au(a.href),n=l.querySelector(Nn(u));if(n){l=n._p,l!==null&&typeof l=="object"&&typeof l.then=="function"&&(t.count++,t=_n.bind(t),l.then(t,t)),e.state.loading|=4,e.instance=n,tl(n);return}n=l.ownerDocument||l,a=F0(a),(u=Il.get(u))&&Cs(a,u),n=n.createElement("link"),tl(n);var i=n;i._p=new Promise(function(c,s){i.onload=c,i.onerror=s}),ol(n,"link",a),e.instance=n}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(e,l),(l=e.state.preload)&&(e.state.loading&3)===0&&(t.count++,e=_n.bind(t),l.addEventListener("load",e),l.addEventListener("error",e))}}var Fi=0;function bm(t,l){return t.stylesheets&&t.count===0&&Ii(t,t.stylesheets),0<t.count||0<t.imgCount?function(e){var a=setTimeout(function(){if(t.stylesheets&&Ii(t,t.stylesheets),t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}},6e4+l);0<t.imgBytes&&Fi===0&&(Fi=62500*Bv());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ii(t,t.stylesheets),t.unsuspend)){var n=t.unsuspend;t.unsuspend=null,n()}},(t.imgBytes>Fi?50:800)+l);return t.unsuspend=e,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(u)}}:null}function ah(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ii(t,t.stylesheets);else if(t.unsuspend){var l=t.unsuspend;t.unsuspend=null,l()}}}function _n(){this.count--,ah(this)}function Tm(){this.imgCount--,ah(this)}var Wi=null;function Ii(t,l){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Wi=new Map,l.forEach(Em,t),Wi=null,_n.call(t))}function Em(t,l){if(!(l.state.loading&4)){var e=Wi.get(t);if(e)var a=e.get(null);else{e=new Map,Wi.set(t,e);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<u.length;n++){var i=u[n];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(e.set(i.dataset.precedence,i),a=i)}a&&e.set(null,a)}u=l.instance,i=u.getAttribute("data-precedence"),n=e.get(i)||a,n===a&&e.set(null,u),e.set(i,u),this.count++,a=_n.bind(this),u.addEventListener("load",a),u.addEventListener("error",a),n?n.parentNode.insertBefore(u,n.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),l.state.loading|=4}}var Mu={$$typeof:Ut,Provider:null,Consumer:null,_currentValue:Cl,_currentValue2:Cl,_threadCount:0};function zm(t,l,e,a,u,n,i,c,s){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=dc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=dc(0),this.hiddenUpdates=dc(null),this.identifierPrefix=a,this.onUncaughtError=u,this.onCaughtError=n,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function uh(t,l,e,a,u,n,i,c,s,y,T,N){return t=new zm(t,l,e,i,s,y,T,N,c),l=1,n===!0&&(l|=24),n=pl(3,null,null,l),t.current=n,n.stateNode=t,l=Jc(),l.refCount++,t.pooledCache=l,l.refCount++,n.memoizedState={element:a,isDehydrated:e,cache:l},Wc(n),t}function nh(t){return t?(t=eu,t):eu}function ih(t,l,e,a,u,n){u=nh(u),a.context===null?a.context=u:a.pendingContext=u,a=We(l),a.payload={element:e},n=n===void 0?null:n,n!==null&&(a.callback=n),e=Ie(t,a,l),e!==null&&(Ml(e,t,l),ln(e,t,l))}function ch(t,l){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var e=t.retryLane;t.retryLane=e!==0&&e<l?e:l}}function Rs(t,l){ch(t,l),(t=t.alternate)&&ch(t,l)}function fh(t){if(t.tag===13||t.tag===31){var l=pa(t,67108864);l!==null&&Ml(l,t,67108864),Rs(t,67108864)}}function sh(t){if(t.tag===13||t.tag===31){var l=Xl();l=hc(l);var e=pa(t,l);e!==null&&Ml(e,t,l),Rs(t,l)}}var Cu=!0;function Nm(t,l,e,a){var u=q.T;q.T=null;var n=w.p;try{w.p=2,Hs(t,l,e,a)}finally{w.p=n,q.T=u}}function xm(t,l,e,a){var u=q.T;q.T=null;var n=w.p;try{w.p=8,Hs(t,l,e,a)}finally{w.p=n,q.T=u}}function Hs(t,l,e,a){if(Cu){var u=qs(a);if(u===null)ys(t,l,a,Pi,e),rh(t,a);else if(pm(u,t,l,e,a))a.stopPropagation();else if(rh(t,a),l&4&&-1<_m.indexOf(t)){for(;u!==null;){var n=wa(u);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var i=Ea(n.pendingLanes);if(i!==0){var c=n;for(c.pendingLanes|=2,c.entangledLanes|=2;i;){var s=1<<31-Ul(i);c.entanglements[1]|=s,i&=~s}Te(n),(St&6)===0&&(Yi=ml()+500,Sn(0))}}break;case 31:case 13:c=pa(n,2),c!==null&&Ml(c,n,2),Qi(),Rs(n,2)}if(n=qs(a),n===null&&ys(t,l,a,Pi,e),n===u)break;u=n}u!==null&&a.stopPropagation()}else ys(t,l,a,null,e)}}function qs(t){return t=Tc(t),Bs(t)}var Pi=null;function Bs(t){if(Pi=null,t=za(t),t!==null){var l=K(t);if(l===null)t=null;else{var e=l.tag;if(e===13){if(t=F(l),t!==null)return t;t=null}else if(e===31){if(t=ht(l),t!==null)return t;t=null}else if(e===3){if(l.stateNode.current.memoizedState.isDehydrated)return l.tag===3?l.stateNode.containerInfo:null;t=null}else l!==t&&(t=null)}}return Pi=t,null}function oh(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ba()){case yl:return 2;case S:return 8;case _:case J:return 32;case mt:return 268435456;default:return 32}default:return 32}}var Ys=!1,oa=null,ra=null,da=null,pn=new Map,jn=new Map,ha=[],_m="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function rh(t,l){switch(t){case"focusin":case"focusout":oa=null;break;case"dragenter":case"dragleave":ra=null;break;case"mouseover":case"mouseout":da=null;break;case"pointerover":case"pointerout":pn.delete(l.pointerId);break;case"gotpointercapture":case"lostpointercapture":jn.delete(l.pointerId)}}function An(t,l,e,a,u,n){return t===null||t.nativeEvent!==n?(t={blockedOn:l,domEventName:e,eventSystemFlags:a,nativeEvent:n,targetContainers:[u]},l!==null&&(l=wa(l),l!==null&&fh(l)),t):(t.eventSystemFlags|=a,l=t.targetContainers,u!==null&&l.indexOf(u)===-1&&l.push(u),t)}function pm(t,l,e,a,u){switch(l){case"focusin":return oa=An(oa,t,l,e,a,u),!0;case"dragenter":return ra=An(ra,t,l,e,a,u),!0;case"mouseover":return da=An(da,t,l,e,a,u),!0;case"pointerover":var n=u.pointerId;return pn.set(n,An(pn.get(n)||null,t,l,e,a,u)),!0;case"gotpointercapture":return n=u.pointerId,jn.set(n,An(jn.get(n)||null,t,l,e,a,u)),!0}return!1}function dh(t){var l=za(t.target);if(l!==null){var e=K(l);if(e!==null){if(l=e.tag,l===13){if(l=F(e),l!==null){t.blockedOn=l,ao(t.priority,function(){sh(e)});return}}else if(l===31){if(l=ht(e),l!==null){t.blockedOn=l,ao(t.priority,function(){sh(e)});return}}else if(l===3&&e.stateNode.current.memoizedState.isDehydrated){t.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tc(t){if(t.blockedOn!==null)return!1;for(var l=t.targetContainers;0<l.length;){var e=qs(t.nativeEvent);if(e===null){e=t.nativeEvent;var a=new e.constructor(e.type,e);bc=a,e.target.dispatchEvent(a),bc=null}else return l=wa(e),l!==null&&fh(l),t.blockedOn=e,!1;l.shift()}return!0}function hh(t,l,e){tc(t)&&e.delete(l)}function jm(){Ys=!1,oa!==null&&tc(oa)&&(oa=null),ra!==null&&tc(ra)&&(ra=null),da!==null&&tc(da)&&(da=null),pn.forEach(hh),jn.forEach(hh)}function lc(t,l){t.blockedOn===l&&(t.blockedOn=null,Ys||(Ys=!0,m.unstable_scheduleCallback(m.unstable_NormalPriority,jm)))}var ec=null;function vh(t){ec!==t&&(ec=t,m.unstable_scheduleCallback(m.unstable_NormalPriority,function(){ec===t&&(ec=null);for(var l=0;l<t.length;l+=3){var e=t[l],a=t[l+1],u=t[l+2];if(typeof a!="function"){if(Bs(a||e)===null)continue;break}var n=wa(e);n!==null&&(t.splice(l,3),l-=3,bf(n,{pending:!0,data:u,method:e.method,action:a},a,u))}}))}function Du(t){function l(s){return lc(s,t)}oa!==null&&lc(oa,t),ra!==null&&lc(ra,t),da!==null&&lc(da,t),pn.forEach(l),jn.forEach(l);for(var e=0;e<ha.length;e++){var a=ha[e];a.blockedOn===t&&(a.blockedOn=null)}for(;0<ha.length&&(e=ha[0],e.blockedOn===null);)dh(e),e.blockedOn===null&&ha.shift();if(e=(t.ownerDocument||t).$$reactFormReplay,e!=null)for(a=0;a<e.length;a+=3){var u=e[a],n=e[a+1],i=u[_l]||null;if(typeof n=="function")i||vh(e);else if(i){var c=null;if(n&&n.hasAttribute("formAction")){if(u=n,i=n[_l]||null)c=i.formAction;else if(Bs(u)!==null)continue}else c=i.action;typeof c=="function"?e[a+1]=c:(e.splice(a,3),a-=3),vh(e)}}}function mh(){function t(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(i){return u=i})},focusReset:"manual",scroll:"manual"})}function l(){u!==null&&(u(),u=null),a||setTimeout(e,20)}function e(){if(!a&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",l),navigation.addEventListener("navigateerror",l),setTimeout(e,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",l),navigation.removeEventListener("navigateerror",l),u!==null&&(u(),u=null)}}}function Gs(t){this._internalRoot=t}ac.prototype.render=Gs.prototype.render=function(t){var l=this._internalRoot;if(l===null)throw Error(d(409));var e=l.current,a=Xl();ih(e,a,t,l,null,null)},ac.prototype.unmount=Gs.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var l=t.containerInfo;ih(t.current,2,null,t,null,null),Qi(),l[Za]=null}};function ac(t){this._internalRoot=t}ac.prototype.unstable_scheduleHydration=function(t){if(t){var l=eo();t={blockedOn:null,target:t,priority:l};for(var e=0;e<ha.length&&l!==0&&l<ha[e].priority;e++);ha.splice(e,0,t),e===0&&dh(t)}};var yh=M.version;if(yh!=="19.3.1")throw Error(d(527,yh,"19.3.1"));w.findDOMNode=function(t){var l=t._reactInternals;if(l===void 0)throw typeof t.render=="function"?Error(d(188)):(t=Object.keys(t).join(","),Error(d(268,t)));return t=P(l),t=t!==null?C(t):null,t=t===null?null:t.stateNode,t};var Am={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{Ta=uc.inject(Am),Dl=uc}catch{}}return Mn.createRoot=function(t,l){if(!Q(t))throw Error(d(299));var e=!1,a="",u=nd,n=id,i=cd;return l!=null&&(l.unstable_strictMode===!0&&(e=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(u=l.onUncaughtError),l.onCaughtError!==void 0&&(n=l.onCaughtError),l.onRecoverableError!==void 0&&(i=l.onRecoverableError)),l=uh(t,1,!1,null,null,e,a,null,u,n,i,mh),t[Za]=l.current,ms(t),new Gs(l)},Mn.hydrateRoot=function(t,l,e){if(!Q(t))throw Error(d(299));var a=!1,u="",n=nd,i=id,c=cd,s=null;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(u=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError),e.formState!==void 0&&(s=e.formState)),l=uh(t,1,!0,l,e??null,a,u,s,n,i,c,mh),l.context=nh(null),e=l.current,a=Xl(),a=hc(a),u=We(a),u.callback=null,Ie(e,u,a),e=a,l.current.lanes=e,Bu(l,e),Te(l),t[Za]=l.current,ms(t),new ac(l)},Mn.version="19.3.1",Mn}var ph;function Ym(){if(ph)return Ls.exports;ph=1;function m(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m)}catch(M){console.error(M)}}return m(),Ls.exports=Bm(),Ls.exports}var Gm=Ym();const Hh=(...m)=>m.filter((M,p,d)=>!!M&&M.trim()!==""&&d.indexOf(M)===p).join(" ").trim();const Xm=m=>m.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();const Qm=m=>m.replace(/^([A-Z])|[\s-_]+(\w)/g,(M,p,d)=>d?d.toUpperCase():p.toLowerCase());const jh=m=>{const M=Qm(m);return M.charAt(0).toUpperCase()+M.slice(1)};var Lm={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Vm=m=>{for(const M in m)if(M.startsWith("aria-")||M==="role"||M==="title")return!0;return!1};const Zm=O.forwardRef(({color:m="currentColor",size:M=24,strokeWidth:p=2,absoluteStrokeWidth:d,className:Q="",children:K,iconNode:F,...ht},Y)=>O.createElement("svg",{ref:Y,...Lm,width:M,height:M,stroke:m,strokeWidth:d?Number(p)*24/Number(M):p,className:Hh("lucide",Q),...!K&&!Vm(ht)&&{"aria-hidden":"true"},...ht},[...F.map(([P,C])=>O.createElement(P,C)),...Array.isArray(K)?K:[K]]));const Nt=(m,M)=>{const p=O.forwardRef(({className:d,...Q},K)=>O.createElement(Zm,{ref:K,iconNode:M,className:Hh(`lucide-${Xm(jh(m))}`,`lucide-${m}`,d),...Q}));return p.displayName=jh(m),p};const wm=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Km=Nt("arrow-left",wm);const Jm=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],km=Nt("arrow-right",Jm);const $m=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Fm=Nt("arrow-up-right",$m);const Wm=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Dn=Nt("check",Wm);const Im=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}]],Ah=Nt("clipboard",Im);const Pm=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],ty=Nt("copy",Pm);const ly=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],ey=Nt("ellipsis",ly);const ay=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],uy=Nt("external-link",ay);const ny=[["circle",{cx:"12",cy:"9",r:"1",key:"124mty"}],["circle",{cx:"19",cy:"9",r:"1",key:"1ruzo2"}],["circle",{cx:"5",cy:"9",r:"1",key:"1a8b28"}],["circle",{cx:"12",cy:"15",r:"1",key:"1e56xg"}],["circle",{cx:"19",cy:"15",r:"1",key:"1a92ep"}],["circle",{cx:"5",cy:"15",r:"1",key:"5r1jwy"}]],qh=Nt("grip-horizontal",ny);const iy=[["path",{d:"M10 16h.01",key:"1bzywj"}],["path",{d:"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"18tbho"}],["path",{d:"M21.946 12.013H2.054",key:"zqlbp7"}],["path",{d:"M6 16h.01",key:"1pmjb7"}]],cy=Nt("hard-drive",iy);const fy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],sy=Nt("history",fy);const oy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],ry=Nt("image",oy);const dy=[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]],hy=Nt("keyboard",dy);const vy=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],my=Nt("link-2",vy);const yy=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],gy=Nt("monitor",yy);const Sy=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],by=Nt("moon",Sy);const Ty=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Ey=Nt("pause",Ty);const zy=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],Oh=Nt("pencil",zy);const Ny=[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",key:"1nkz8b"}]],ks=Nt("pin",Ny);const xy=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],_y=Nt("play",xy);const py=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Mh=Nt("plus",py);const jy=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Ch=Nt("search",jy);const Ay=[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]],Bh=Nt("settings-2",Ay);const Oy=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],$s=Nt("shield",Oy);const My=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],Cy=Nt("sliders-horizontal",My);const Dy=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Dh=Nt("sun",Dy);const Uy=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],nc=Nt("trash-2",Uy);const Ry=[["path",{d:"M12 4v16",key:"1654pz"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",key:"e0r10z"}],["path",{d:"M9 20h6",key:"s66wpe"}]],Uh=Nt("type",Ry);const Hy=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Cn=Nt("x",Hy);function Yh(){return f.jsx("span",{className:"brand-mark","aria-hidden":"true",children:f.jsxs("svg",{viewBox:"0 0 32 32",fill:"none",children:[f.jsx("path",{d:"M7 9.5 20 6l5 18-13 3.5z",className:"paper-back"}),f.jsx("path",{d:"M9 5h11l5 5v15H9z",className:"paper-front"}),f.jsx("path",{d:"M20 5v5h5M13 14h8m-8 4h8m-8 4h5"})]})})}const qy={enter:"Enter",return:"Enter",space:"Space",tab:"Tab",escape:"Escape",esc:"Escape",up:"Up",down:"Down",left:"Left",right:"Right",home:"Home",end:"End",pageup:"PageUp",pagedown:"PageDown",insert:"Insert",delete:"Delete",backspace:"Backspace",minus:"-","-":"-",plus:"Plus"};function By(m){const M=m.split("+").map(Q=>Q.trim()).filter(Boolean),p=new Set;let d="";for(const Q of M){const K=Q.toLowerCase(),F={ctrl:"Control",control:"Control",alt:"Alt",shift:"Shift",win:"Super",super:"Super",meta:"Super"}[K];if(F){p.add(F);continue}if(d)throw new Error("快捷键只能包含一个普通按键");if(d=/^[a-z0-9]$/i.test(Q)||/^f([1-9]|1\d|2[0-4])$/i.test(Q)?Q.toUpperCase():qy[K]||"",!d)throw new Error("不支持这个按键，请使用字母、数字、功能键或方向键")}if(!d||!["Control","Alt","Super"].some(Q=>p.has(Q)))throw new Error("请同时按下 Ctrl、Alt 或 Win 与一个普通按键");return[...["Control","Alt","Shift","Super"].filter(Q=>p.has(Q)),d].join("+")}function Yy(m){const M=m.code;if(/^(Control|Alt|Shift|Meta)(Left|Right)$/.test(M))return null;const p=/^Key[A-Z]$/.test(M)?M.slice(3):/^Digit\d$/.test(M)?M.slice(5):/^F\d{1,2}$/.test(M)?M:{Space:"Space",Tab:"Tab",Enter:"Enter",NumpadEnter:"Enter",ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right",Home:"Home",End:"End",PageUp:"PageUp",PageDown:"PageDown",Insert:"Insert",Delete:"Delete",Backspace:"Backspace",Minus:"Minus",Equal:"Plus"}[M];if(!p)throw new Error("没有识别到有效按键，请使用字母、数字或功能键");return By([m.ctrlKey?"Control":"",m.altKey?"Alt":"",m.shiftKey?"Shift":"",m.metaKey?"Super":"",p].filter(Boolean).join("+"))}const Rh=m=>m.replace("Control","Ctrl").replace("Super","Win").replace(/\+/g," + ");function Gy({state:m,saved:M}){const[p,d]=O.useState(!1),[Q,K]=O.useState(!1),[F,ht]=O.useState(""),[Y,P]=O.useState(""),[C,E]=O.useState(!1),B=O.useRef(null),et=O.useRef(!1),X=O.useRef(!0);O.useEffect(()=>()=>{X.current=!1,et.current=!1,window.paste.shortcutRecord(!1).catch(()=>{})},[]),O.useEffect(()=>{!m.shortcut.recording&&et.current&&!Q&&(et.current=!1,d(!1),ht(""))},[m.shortcut.recording]);async function At(){if(!(et.current||Q)){et.current=!0,K(!0),P(""),ht("");try{if(await window.paste.shortcutRecord(!0),!X.current){await window.paste.shortcutRecord(!1);return}d(!0),B.current?.focus()}catch($){et.current=!1,P($ instanceof Error?$.message:String($))}finally{X.current&&K(!1)}}}async function rt(){et.current=!1,d(!1),ht(""),P("");try{await window.paste.shortcutRecord(!1)}catch($){P(String($))}}async function Jt($=F){if(!(!$||C)){E(!0),P("");try{await window.paste.settings({shortcut:$}),et.current=!1,d(!1),ht(""),await M()}catch(Ct){P(Ct instanceof Error?Ct.message:String(Ct))}finally{E(!1)}}}return f.jsxs("div",{className:"shortcut-setting",children:[f.jsxs("div",{className:"setting-row",children:[f.jsxs("div",{children:[f.jsx("strong",{children:"唤起快捷键"}),f.jsx("p",{children:p?"按组合键后点击保存；Esc 取消":"点击更改，按下组合键，再保存"})]}),f.jsxs("div",{className:"shortcut-controls",children:[f.jsx("input",{ref:B,className:`shortcut-recorder ${p?"recording":""}`,"aria-label":"设置唤起快捷键",readOnly:!0,"aria-describedby":"shortcut-help",value:Q?"准备录入…":p?F?Rh(F):"请按新的组合键":Rh(m.settings.shortcut),onFocus:()=>{At()},onClick:()=>{At()},onKeyDown:$=>{if(p){if($.stopPropagation(),$.key==="Escape"){$.preventDefault(),rt();return}if(!($.key==="Tab"&&!$.ctrlKey&&!$.altKey&&!$.metaKey)&&($.preventDefault(),!$.repeat))try{const Ct=Yy($);Ct&&(ht(Ct),P(""))}catch(Ct){P(Ct instanceof Error?Ct.message:String(Ct))}}}}),p?f.jsxs(f.Fragment,{children:[f.jsx("button",{className:"primary-button",disabled:!F||C,onClick:()=>{Jt()},children:"保存快捷键"}),f.jsx("button",{className:"secondary-button",disabled:C,onClick:()=>{rt()},children:"取消"})]}):f.jsx("button",{className:"secondary-button",disabled:Q,onClick:()=>{At()},children:"更改"})]})]}),f.jsxs("div",{id:"shortcut-help",className:`shortcut-status ${m.shortcut.error?"shortcut-error":""}`,role:"status",children:[f.jsx("span",{className:`status-dot ${m.shortcut.registered?"":"pause-dot"}`}),p?"正在录入，原快捷键暂时停用":m.shortcut.registered?"全局快捷键已启用，可从其他应用唤起":m.shortcut.error||"全局快捷键尚未启用",!p&&!m.shortcut.registered&&f.jsx("button",{className:"text-button",disabled:C,onClick:()=>{Jt(m.settings.shortcut)},children:"重新启用"})]}),Y&&f.jsx("p",{className:"form-error shortcut-save-error",role:"alert",children:Y})]})}const Yt=window.paste,fc=["#c77b60","#b19a69","#829078","#789197","#a08b9c","#ae8877"],ic=272,Gh=16,Uu=ic+Gh,Xh={text:"文本",link:"链接",image:"图片"},Qy={Code:"#7b8e96",Chrome:"#8a9475",Notion:"#a28b71",Figma:"#a38a98",WeChat:"#83937b",Safari:"#83959d"};function Ly(m){const M=Math.max(0,(Date.now()-m)/1e3);return M<60?"刚刚":M<3600?`${Math.floor(M/60)} 分钟前`:M<86400?`${Math.floor(M/3600)} 小时前`:`${Math.floor(M/86400)} 天前`}function sc(m){return m<1024**2?`${(m/1024).toFixed(0)} KB`:`${(m/1024**2).toFixed(1)} MB`}function Js(m){try{return new URL(m.trim()).hostname.replace(/^www\./,"")}catch{return"网页链接"}}
import {groups,labels,initialTags,readTags,tagMatches,completeTag} from "../groups.js";
const Groups=groups(O,Yt);
import { createTools, highlighted, clickSelection } from "../tools.js";
import { features } from "../features.js";
const More = features(O, Yt);
function Ks(value) {
  return Motion.usePresence(O, value);
}
import { themeStage } from "../themes.js";
import * as Motion from "../motion.js";
const Tools = createTools(O, Yt);
import {createWorkspace} from "../workspace.js";
const Studio = createWorkspace(O,Yt,Tools.label);
function tagLinks(tags,pick){
  return f.jsx("span",{className:"tag-summary",title:tags.join(" · "),
    children:tags.map(name=>f.jsx("button",{
      title:"#"+name,onClick:e=>{e.stopPropagation();pick("tag",{name})},
      onDoubleClick:e=>e.stopPropagation(),children:"#"+name.split("/").at(-1)
    },name))});
}
function cardExcerpt(item) {
  const body=item.text.slice(0,2048), first=body.trimStart().split(/\r?\n/,1)[0];
  if(item.kind==="clip" && item.title===first.slice(0,100))
    return {heading:first,rest:body.trimStart().slice(first.length).trimStart()};
  return {heading:item.title,rest:body};
}
function keepButton(item,keep) {
  if(item.kind!=="clip")return null;
  const title=(item.saved?"移出常用，保留历史":"加入常用")+" · Ctrl+D";
  return f.jsx("button",{className:"keep-button",title,"aria-label":title,"aria-pressed":item.saved,
    onClick:e=>{e.stopPropagation();keep([item.id],!item.saved)},onDoubleClick:e=>e.stopPropagation(),
    children:f.jsx("svg",{width:16,height:16,viewBox:"0 0 24 24","aria-hidden":true,
      fill:item.saved?"currentColor":"none",stroke:"currentColor",strokeWidth:1.8,strokeLinejoin:"round",
      children:f.jsx("path",{d:"m12 2 3.1 6.4 7.1 1-5.1 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5.1-5 7.1-1Z"})})});
}
function denseItem(S, index, selected, list, use, pick, keep, search) {
  const image = S.thumb && (S.type==="image" || S.kind==="phrase");
  const title = S.title || S.text || S.source;
  const summary = S.matchText || S.note || (S.type==="image" ? S.width+" × "+S.height :
    (S.text.startsWith(title) ? S.text.slice(title.length, title.length+300).trim() : S.text.slice(0,300)));
  const icon = S.kind==="phrase" ? Oh : S.type==="link" ? my : S.kind==="profile" ? qh : Uh;
  const thumb = image ? f.jsx("img", {
    className:"row-thumb", src:Yt.imageUrl(S.thumb), alt:S.kind==="phrase"?"图文":"图片",
    draggable:S.type==="image", title:S.type==="image"?"拖出图片":"模板配图",
    onDragStart:S.type==="image" ? e=>{e.stopPropagation();e.preventDefault();Yt.dragImage(S.id)} : undefined
  }) : f.jsx("span",{className:"source-icon",children:f.jsx(icon,{size:list?13:17})});
  return [
    thumb,
    f.jsxs("div",{className:"row-main",children:[
      f.jsxs("div",{className:"row-line",children:[
        (S.fixed || S.star) ? f.jsx(ks,{size:12,className:"pin-mark"}) : null,
        f.jsx("strong",{title,children:highlighted(O.createElement,list && S.matchText || title.slice(0,160),search)}),
        S.kind!=="clip" && !list && f.jsx("button",{className:"row-action",onClick:e=>{e.stopPropagation();use(S)},children:S.kind==="profile"?"字段":image?"图文":"模板"})
      ]}),
      !list && summary && f.jsx("div",{className:"row-summary",children:highlighted(O.createElement,summary.slice(0,220),search)}),
      !list && f.jsxs("div",{className:"row-meta",children:[
        f.jsx("span",{className:"source-name",children:Tools.label(S).replace(/\.exe$/i,"")}),
        S.saved && S.tags?.length>0 && tagLinks(S.tags,pick),
        f.jsx("span",{className:"card-age",children:Ly(S.copiedAt)})
      ]})
    ]}),
    list && f.jsx("span",{className:"source-name",children:Tools.label(S).replace(/\.exe$/i,"")}),
    keepButton(S,keep),
    f.jsxs("span",{className:"row-num",children:[
      selected && f.jsx(Dn,{size:13,className:"row-check"}),
      index<9?"Ctrl "+(index+1):""
    ]})
  ];
}
function Vy() {
  const [layout,setExpanded]=O.useState(null), [sort,setSort]=O.useState("");
  const [settingsPage,settingsStart]=O.useState("general"), settingsWindowRequested=O.useRef(false);
  const [tool, openTool] = O.useState(null),
    [quickMode, setQuickMode] = O.useState(false),
    [quickSession,startQuick]=O.useReducer(n=>n+1,0);
  const pendingEnter=O.useRef(null),lastKeep=O.useRef(null),selectionAnchor=O.useRef(null);
  const [deletingIds,setDeletingIds]=O.useState([]);
  const [searchFocused,setSearchFocused]=O.useState(false);
  const [tags,setTags]=O.useState([]), [usage,setUsage]=O.useState(""),
    [category, setCategory] = O.useState("");
  const quickRef = O.useRef(false),
    reading = O.useRef(null),
    homePositions = O.useRef(new Map()),
    lastAnchor = O.useRef(null);
  const library = "@library";
  const [m, M] = O.useState(null),
    [p, d] = O.useState([]),
    [Q, K] = O.useState(0),
    [F, ht] = O.useState(""),
    [Y, P] = O.useState(""),
    [C, E] = O.useState(""),
    [B, et] = O.useState(""),
    [X, At] = O.useState(0),
    [rt, Jt] = O.useState(!1),
    [$, Ct] = O.useState([]),
    [Wt, vl] = O.useState(0),
    [ul, tt] = O.useState(0),
    [it, pt] = O.useState(null),
    [El, dl] = O.useState(null),
    [It, ce] = O.useState(null),
    [Xt, Ut] = O.useState(null),
    [j, L] = O.useState(null),
    [V, gt] = O.useState(""),
    [vt, kt] = O.useState(""),
    [Pl, Ee] = O.useState(window.innerHeight < 330),
    [r, x] = O.useState(!1),
    R = O.useRef(null),
    H = O.useRef(null),
    at = O.useRef(0),
    st = O.useRef(void 0),
    ot = O.useRef(!1),
    q = O.useRef(null),
    Cl = Ks(it),
    ma = Ks(rt ? !0 : null),
    fe = Ks(V || null),
    Pt = Cl.value,
    pinTimer = O.useRef(),
    [Ll, Ye] = O.useState(""),
    expanded = layout ?? (m?.workspace===true),
    dock = !expanded && ["right", "edge"].includes(m?.settings.panelPosition),
    side = dock || expanded,
    browseMode = m?.settings.browseMode || "cards",
    dense = browseMode!=="cards",
    [viewport, setViewport] = O.useState({width:window.innerWidth,height:window.innerHeight}),
    cardGap = Math.max(12,Math.min(18,Math.round(viewport.width/38))),
    sideStep = browseMode==="list" ? 42 : dense ? 80 : expanded ? Math.max(172+cardGap, Math.min(236+cardGap,Math.floor((viewport.height+cardGap)/3))) : 182,
    // Number of records per step along the scroll axis.
    rows = expanded && !dense ? Math.max(1,Math.floor((viewport.width+cardGap)/(218+cardGap)))
      : side || !dense ? 1 : Math.max(1,Math.floor(viewport.height/sideStep)),
    gap = dense || m?.settings.theme==="stone" ? 10 : Gh,
    column = !dense ? m?.settings.theme==="stone" ? (viewport.width+gap)/Math.max(1,Math.round((viewport.width+gap)/292)) : Uu : Math.max(180, Math.floor((viewport.width+10)/Math.max(1,Math.floor((viewport.width+10)/276)))),
    stepSize = side ? sideStep : column,
    Qt = p[Wt],
    Ge = O.useRef(""),
    Xe = O.useRef(null),
    se = O.useRef(!1),
    zl = O.useCallback((S) => {
      gt(S), clearTimeout(st.current), (st.current = setTimeout(() => gt(""), 3200));
    }, []),
    Nl = O.useCallback(async (S) => {
      try {
        kt(""), await S();
      } catch (_) {
        kt(_ instanceof Error ? _.message : "操作失败");
      }
    }, []),
    Vl = O.useCallback(async () => {
      try {
        M(await Yt.state());
      } catch (S) {
        kt(String(S));
      }
    }, []),
    inLibrary = F === library,
    filters = O.useMemo(
      () => ({
        type: C, sort,
        source: B,
        since: X ? Date.now() - X * 864e5 : void 0,
        library:inLibrary, tags:inLibrary?tags:[], usage:inLibrary?usage:"",
        untagged:inLibrary && usage==="untagged",
        category,
      }),
      [C, B, X, inLibrary, tags, usage, category, sort],
    ),
    smart=Tools.useSemantic(!quickMode && inLibrary,!!m?.settings.semantic,Y,filters,P,()=>H.current?.focus()),
    ya = O.useCallback(
      () => ({...filters,tags:smart.typedTags || filters.tags,search:smart.search,language:smart.language,semanticIds:smart.ids}),
      [filters,smart.typedTags,smart.search,smart.language,smart.ids],
    ),
    // Query callbacks change when semantic results arrive or a panel remounts.
    // Compare the actual filters instead. Remember only the two unfiltered views.
    scopeKey = JSON.stringify([inLibrary,C,B,X,sort,category,filters.tags,filters.usage,Y,smart.language]),
    home = !sort && !C && !B && !X && !category && !filters.tags.length && !filters.usage && !Y && !smart.language
      ? (inLibrary?"library":"history") : null,
    live = O.useRef({}),
    changes = O.useRef(),
    restoreFocus = O.useRef(false),
    xl = O.useCallback(
      async () => {
        const ticket = ++at.current;
        const query = ya(),
          previous = live.current;
        const same = previous.key === scopeKey;
        const returning = !same && home ? homePositions.current.get(home) : null;
        let target = Math.max(60,same ? previous.p.length : returning?.loaded || 0);
        let spin;
        if (!same) spin = setTimeout(() => x(true), 100);
        try {
          const result = await Yt.query({ ...query, limit: Math.min(target, 120) });
          if (ticket !== at.current) return;
          // New copies can push a deep bookmark past the previously loaded page.
          const prior = same ? reading.current : returning;
          const oldTotal = same ? previous.total : returning?.total;
          if(prior && !prior.top && oldTotal && result.total>oldTotal)
            target+=Math.min(result.total-oldTotal,Math.max(120,target));
          while (result.items.length < Math.min(target, result.total)) {
            const page = await Yt.query({
              ...query,
              offset: result.items.length,
              limit: Math.min(120, target - result.items.length),
            });
            if (ticket !== at.current) return;
            if (!page.items.length) break;
            result.items.push(...page.items);
          }
          const current = live.current,
            list = R.current,
            items = result.items;
          const axis = current.side ? "scrollTop" : "scrollLeft",
            step = current.stepSize;
          const scroll = list?.[axis] || 0;
          const here = Motion.bookmark(current.p,scroll,step,current.rows,current.Wt);
          if(current.home && here)homePositions.current.set(current.home,{...here,total:current.total});
          const mark = same ? here : returning;
          const offset = Motion.readingPosition(mark,items,step,current.rows);
          const first = Math.floor(offset / step)*current.rows;
          let next = mark ? items.findIndex(v=>v.id===mark.selected) : 0;
          if(next<0)next=Math.max(0,Math.min(same?current.Wt:first,items.length-1));
          const updated = new Set(items.map((v) => v.id));
          let retained = same ? current.selected.filter((id) => updated.has(id)) : [];
          if(!same)selectionAnchor.current=null;
          if(retained.length && !retained.includes(items[next]?.id))
            next=items.findIndex(item=>item.id===retained.at(-1));
          // Don't leave Enter targeting an off-screen record after reordering.
          const relative=Math.floor(next/current.rows)*step-offset;
          const span=current.side?list?.clientHeight:list?.clientWidth;
          if(mark && items.length && retained.length<=1 && span && (relative+step<=0 || relative>=span)){
            next=Math.min(first,items.length-1);
            retained=[];
          }
          restoreFocus.current = !!list?.contains(document.activeElement);
          changes.current = { previous: current.p, same, offset, scroll, axis, step, key:scopeKey, home };
          Ge.current = ya;
          d(items);
          K(result.total);
          vl(next);
          Ct(retained.length ? retained : items.length ? [items[next].id] : []);
          tt(Math.max(0, Math.floor(offset / step) - 2)*current.rows);
        } catch (e) {
          if (ticket === at.current) {pendingEnter.current=null;kt(String(e))}
        } finally {
          clearTimeout(spin);
          if (ticket === at.current) x(false);
        }
      },
      [ya,scopeKey,home],
    );
  live.current = { p, Wt, total:Q, selected: $, side, rows, stepSize, key:live.current.key, home:live.current.home };
  O.useLayoutEffect(() => {
    const list = R.current,
      patch = changes.current;
    changes.current = null;
    if (!list) return;
    if (patch) {
      live.current.key=patch.key;
      live.current.home=patch.home;
      list.dataset.result = String(at.current);
      Motion.stopWheel(list);
      list[patch.axis] = patch.offset;
      const actual=list[patch.axis];
      reading.current=Motion.bookmark(p,actual,stepSize,rows,Wt);
      if(patch.home && !p.length)homePositions.current.delete(patch.home);
      tt(Math.max(0,Math.floor(actual/stepSize)-2)*rows);
      if(rows===1 || !patch.same) Motion.layout(list, patch.previous, p, side, patch.step, patch.same,actual-patch.scroll);
    }
    if (restoreFocus.current) {
      restoreFocus.current = false;
      if(document.activeElement?.matches("input,textarea,select"))return;
      list.querySelector('[data-index="' + Wt + '"]')?.focus({ preventScroll: true });
    }
  }, [p, Wt, ul, side]);
  O.useEffect(() => {
    const ticket = ++at.current;
    if(quickMode)return;
    const timer = setTimeout(
      () => {
        if (at.current === ticket) xl();
      },
      Y ? 28 : 0,
    );
    return () => clearTimeout(timer);
  }, [xl,quickMode]),
    O.useEffect(()=>{Vl()},[Vl]),
    O.useEffect(
      () => (
        Yt.onChange((S) => {
          if (S.kind === "panelIdle") document.body.style.opacity = S.message ? "0" : "";
          if (S.kind === "workspace") {
            Motion.stopWheel(R.current);
            clearPeek();
            Ut(null);L(null);Jt(false);
            rl.flushSync(()=>setExpanded(!!S.message));
            if(!document.hidden)Motion.layoutChange(q.current,!!S.message);
          }
          if (S.kind === "settingsWindowClosed") pt(null);
          if (S.kind === "prefs") Vl();
          if (S.kind === "usage" && !quickRef.current && ["recent","frequent"].includes(ya().usage))xl();
          if (S.kind === "memo") {
            clearPeek();
            const { id, note } = S.message;
            if (ya().search && !quickRef.current) xl();
            else d((items) => items.map((c) => (c.id === id ? { ...c, note } : c)));
          }
          if (S.kind === "edgeLeave")
            document.querySelector(".app")?.classList.toggle("edge-leave", S.message === true);
          if (S.kind === "show" || S.kind === "slide")
            document.querySelector(".app")?.classList.remove("edge-leave");
          if (S.kind === "focus" && !document.querySelector(".modal,.tool-layer"))
            (quickRef.current ? document.querySelector(".quick-view input") : H.current)?.focus();
          if (S.kind === "slide") Motion.reveal(true);
          if (S.kind === "edit")
            Yt.get(S.message)
              .then((c) => {
                if (c) {
                  if (c.kind === "clip") Sa(c);
                  else editTool(c);
                }
              })
              .catch((e) => zl(e.message));
          if(S.kind==="show" || S.kind==="mode" || S.kind==="hide")pendingEnter.current=null;
          if (S.kind === "mode") {
            const quick = S.message === "quick";
            if (!quick && quickRef.current) Vl();
            if (quick || quick !== quickRef.current) {
              if (quick && R.current) {
                const s=live.current;
                reading.current=Motion.bookmark(s.p,R.current[s.side?"scrollTop":"scrollLeft"],s.stepSize,s.rows,s.Wt);
              }
              openTool(null);
              pt(null);
              Jt(false);
              gt("");
            }
            quickRef.current = quick;
            rl.flushSync(() => {if(quick)startQuick();setQuickMode(quick)});
          }
          if (
            (S.kind === "data" && !quickRef.current && (clearPeek(), Vl(), xl()),
            S.kind === "status" && (Vl(), S.message ? zl(S.message) : gt("")),
            S.kind === "settings" && (settingsStart("general"),pt("settings")),
            S.kind === "hide" &&
              (Motion.reset(),
              Motion.stopWheel(R.current),
              kt(""),
              clearPeek(),
              Ut(null),
              L(null),
              Jt(false)),
            S.kind === "show")
          ) {
            const J = Number(S.message);
            if (Number.isSafeInteger(J)) {
              Motion.reveal();
              const surface = document.querySelector("main.app");
              const finished = surface?.getAnimations().map((a) => a.finished.catch(() => {})) || [];
              requestAnimationFrame(() =>
                requestAnimationFrame(() => {
                  Yt.panelReady(J, "frame").catch(() => {});
                  Promise.all(finished)
                    .then(() => Yt.panelReady(J, "settled"))
                    .catch(() => {});
                }),
              );
            }
            Ut(null),
              L(null),
              kt(""),
              quickRef.current
                ? document.querySelector(".quick-view input")?.focus()
                : !document.querySelector(".modal") && H.current?.focus();
          }
        })
      ),
      [xl, Vl, zl],
    ),
    O.useEffect(() => {
      const S = () => Ee(window.innerHeight < 330);
      return window.addEventListener("resize", S), () => window.removeEventListener("resize", S);
    }, []),
    O.useEffect(() => {
      const S = matchMedia("(prefers-color-scheme: dark)"),
        _ = () => {
          const J = m?.settings.theme || "system";
          document.documentElement.dataset.theme = J === "system" ? (S.matches ? "dark" : "light") : J;
        };
      return _(), S.addEventListener("change", _), () => S.removeEventListener("change", _);
    }, [m?.settings.theme]),
    O.useEffect(() => {
      if(m && tags.some(t=>!m.tagGroups.some(b=>b.name===t)))
        setTags(old=>old.filter(t=>m.tagGroups.some(b=>b.name===t)));
    }, [m, tags]);
  O.useLayoutEffect(()=>{
    const open=it==="settings";
    if(settingsWindowRequested.current!==open){
      settingsWindowRequested.current=open;
      if(Yt.settingsWindow)Yt.settingsWindow(open).catch(()=>{});
    }
  },[it]);
  O.useLayoutEffect(()=>{
    const el=R.current;
    if(!el)return;
    const observer=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect;
      if(width && height)setViewport({width,height});
    });
    observer.observe(el);
    return ()=>observer.disconnect();
  },[quickMode,side,expanded]);
  O.useLayoutEffect(() => {
    const el = R.current;
    if (!el) return;
    let position = Motion.readingPosition(reading.current,p,stepSize,rows);
    if(reading.current?.selected===p[Wt]?.id && p.length && !quickMode){
      const start=Math.floor(Wt/rows)*stepSize,span=side?el.clientHeight:el.clientWidth;
      if(start<position || start+stepSize>position+span)
        position=Math.max(0,start-Math.max(0,Math.floor(span/stepSize)-1)*stepSize);
    }
    el.scrollTo(side?0:position,side?position:0);
    tt(Math.max(0, Math.floor((side ? el.scrollTop : el.scrollLeft) / stepSize) - 2)*rows);
    const vertical = (e) => Motion.wheel(el, e, true);
    if (side) el.addEventListener("wheel", vertical, { passive: false });
    return () => {
      el.removeEventListener("wheel", vertical);
      Motion.stopWheel(el);
    };
  }, [side, expanded, quickMode, rows, stepSize, browseMode]);
  const ga = O.useCallback(async () => {
      const ticket=at.current, offset=p.length;
      if (offset>=Q || Ge.current!==ya ||
          (Xe.current?.ticket===ticket && Xe.current.offset===offset)) return;
      // Multiple scroll events can see the same page before React commits it.
      // Keep the offset reserved across that gap and reject obsolete responses.
      const request=Xe.current={ticket,offset};
      try {
        const page=await Yt.query({...ya(),offset,limit:60});
        if(at.current!==ticket || Ge.current!==ya || Xe.current!==request)return;
        d(items=>items.length===offset ? [...items,...page.items] : items);
      } catch (error) {
        if (Xe.current===request)Xe.current=null;
        if (at.current===ticket)kt(String(error));
      }
    }, [p.length, Q, ya]),
    Qe = O.useCallback(
      (S) => {
        if (((S = Math.max(0, Math.min(S, p.length - 1))), !p[S])) return;
        selectionAnchor.current=p[S].id;
        vl(S), Ct([p[S].id]);
        const list = R.current;
        if (list) {
          Motion.stopWheel(list);
          const step = stepSize, size = dense ? step - 8 : side ? sideStep - 10 : column-gap;
          const axis = side ? "scrollTop" : "scrollLeft",
            span = side ? list.clientHeight : list.clientWidth;
          const start = Math.floor(S/rows) * step,
            pos = list[axis];
          const pad=side?10:gap;
          const goal =
            start < pos
              ? start
              : start + size + pad > pos + span
                ? Math.max(0, start + size + pad - span)
                : pos;
          restoreFocus.current = !!document.activeElement?.closest(".clip-card");
          if (goal !== pos) {
            list[axis] = goal;
            tt(Math.max(0, Math.floor(goal / step) - 2)*rows);
            if (Math.abs(goal - pos) <= step * 1.1)
              Motion.shift(list.firstElementChild, Math.sign(goal - pos) * 10, side);
          }
        }
        S > p.length - 10 && ga();
      },
      [p, ga, side, rows, stepSize, dense, gap, column],
    ),
    te = O.useCallback(
      async (S, _ = !1, J = !1) => {
        if (S.kind === "phrase" && (S.templateError || Tools.variables(S.text).length)) {
          openTool({ view: "use", clip: S, plain: !!_ });
          return;
        }
        if (!se.current) {
          se.current = !0;
          try {
            await Nl(async () => {
              const Rt = await Yt.paste(S.id, _, J);
              if (Rt.ok) {
                if (J) Motion.confirmCopy(document.querySelector(`[data-clip-id="${S.id}"]`));
                kt("");
                if (J || side) zl(Rt.message);
              } else kt(Rt.message);
            });
          } finally {
            se.current = !1;
          }
        }
      },
      [Nl, zl, side],
    );
  // Enter can arrive before the debounced lookup. Only consume it for that input.
  O.useLayoutEffect(()=>{
    const request=pendingEnter.current;
    if(!request || Ge.current!==ya)return;
    pendingEnter.current=null;
    if(request.text===Y && request.filters===filters && request.language===smart.language &&
      H.current && document.activeElement===H.current && document.hasFocus() && !quickMode && !it && !tool && Qt)
      choose(Qt,request.plain,request.copyOnly);
  },[p,ya]);
  function keep(ids,value) {
    return Nl(async()=>{
      await Yt.keep(ids,value);
      Ye(value);
      lastKeep.current=ids.length===1?ids[0]:null;
      zl(value?(ids.length===1?"已加入常用":"已批量加入常用"):"已移出常用，保留历史");
      clearTimeout(pinTimer.current);
      pinTimer.current=setTimeout(()=>Ye(""),320);
    });
  }
  function editSavedTags(){
    const id=lastKeep.current;
    gt("");
    Nl(async()=>{
      const item=await Yt.get(id);
      if(item?.saved)editTool(item);
      else zl("已移出常用");
    });
  }
  function confirmDelete(){
    if(ze.length){setDeletingIds([...ze]);pt("delete")}
  }
  const Sa = O.useCallback((S) => {
    if (S.kind && S.kind !== "clip") {
      openTool({ view: "use", clip: S });
      return;
    }
    ce(S), pt("preview");
  }, []);
  O.useEffect(() => {
    const S = (_) => {
      if (_.isComposing || ot.current || _.keyCode === 229) return;
      if (_.target.closest?.("select:open")) return;
      if(!tool&&!it&&!quickMode&&_.altKey&&!_.ctrlKey&&["1","2"].includes(_.key)){
        _.preventDefault();changeLayout(_.key==="2");return;
      }
      if (tool) {
        if (_.key === "Escape") closeTool();
        return;
      }
      if (quickMode) return;
      if (rt && !it && !Xt && _.key === "Escape") {
        _.preventDefault();
        Jt(false);
        q.current?.querySelector(".filter-trigger")?.focus({ preventScroll: true });
        return;
      }
      if (Xt && !it && !_.ctrlKey && !_.altKey && !_.metaKey) {
        if (_.key === "Escape") {
          _.preventDefault();
          Ut(null);
          (Xt.trigger?.isConnected ? Xt.trigger : H.current)?.focus({ preventScroll: true });
          return;
        }
        if (["ArrowDown", "ArrowUp", "Home", "End", "Tab"].includes(_.key)) {
          _.preventDefault();
          const items = [...(clipMenu.ref.current?.querySelectorAll("button:enabled") || [])];
          const i = items.indexOf(_.target);
          const back = _.key === "ArrowUp" || (_.key === "Tab" && _.shiftKey);
          const next = _.key === "Home" ? 0 : _.key === "End" ? -1 :
            back ? Math.max(0, i) - 1 : (i + 1) % items.length;
          items.at(next)?.focus();
          return;
        }
      }
      if(_.ctrlKey && _.key.toLowerCase()==="c" && window.getSelection()?.toString() &&
        window.getSelection()?.anchorNode?.parentElement?.closest(".studio-detail"))return;
      pendingEnter.current=null;
      const stale=Ge.current!==ya || (H.current && H.current.value!==Y);
      if(!it && !j && !rt && !Xt && _.target===H.current && _.ctrlKey && !_.shiftKey && !_.altKey &&
          _.key.toLowerCase()==="c" && H.current.selectionStart===H.current.selectionEnd){
        _.preventDefault();
        if(stale)pendingEnter.current={text:H.current.value,filters,language:smart.language,copyOnly:true};
        else if(Qt)choose(Qt,false,true);
        return;
      }
      if(!it && !j && stale && (_.key==="Enter" || (_.key==="Delete" && _.target!==H.current) || (_.ctrlKey && /^[1-9dep]$/i.test(_.key)))){
        _.preventDefault();
        if(_.key==="Enter" && !_.ctrlKey && _.target===H.current)
          pendingEnter.current={text:H.current.value,filters,language:smart.language,plain:_.shiftKey};
        return;
      }
      if(j){
        if (_.key==="Escape") { _.preventDefault(); L(null); j.trigger.focus(); }
        if (_.ctrlKey && _.key.toLowerCase()==="n"){_.preventDefault();L(null);openTool({view:"edit",kind:"phrase"})}
        return;
      }
      if (_.target.closest?.("button") && ["Enter"," "].includes(_.key)) return;
      clearPeek();
      if (!it && _.ctrlKey && !_.altKey) {
        const key = _.key.toLowerCase();
        if (key === "z" && !rt && (!Y || _.target !== H.current || V === "记录已删除")) {
          _.preventDefault();
          if(V==="已移出常用，保留历史" && lastKeep.current)keep([lastKeep.current],true);
          else undo();
          return;
        }
        if (key === "tab") {
          _.preventDefault();
          switchSection(inLibrary?"":"library");
          return;
        }
        if (key === "f" && _.shiftKey) {
          _.preventDefault();
          Jt(true);
          return;
        }
        if (Qt && ["p", "d", "e"].includes(key)) {
          _.preventDefault();
          yl();
          if (key === "p") togglePin(Qt);
          else if (key === "d") Qt.kind==="clip" || ze.length>1 ? keep(ze,ze.length>1||!Qt.saved) : zl("已在常用中");
          else if (Qt.kind !== "clip") editTool(Qt);
          else Sa(Qt);
          return;
        }
      }
      if (!it && _.ctrlKey && _.key.toLowerCase() === "n") {
        _.preventDefault();
        openTool({ view: "edit", kind: "phrase" });
        return;
      }
      if (!it && _.ctrlKey && _.key === "Enter" && $.length > 1) {
        _.preventDefault();
        merge();
        return;
      }
      if (_.key === "Escape") {
        _.preventDefault(),
          Xt || j ? (Ut(null), L(null)) : it ? pt(null) : $.length>1 ? Qe(Wt) : Y ? P("") : Yt.hide();
        return;
      }
      if (it) return;
      if ((_.ctrlKey || _.metaKey) && _.key.toLowerCase() === "f") {
        _.preventDefault(), H.current?.focus(), H.current?.select();
        return;
      }
      if (_.ctrlKey && /^[1-9]$/.test(_.key)) {
        _.preventDefault();
        const Rt = p[Number(_.key) - 1];
        Rt && choose(Rt, _.shiftKey);
        return;
      }
      const J = _.target,
        mt = ["INPUT", "TEXTAREA", "SELECT"].includes(J.tagName) || J.isContentEditable;
      if (!(mt && J !== H.current)) {
        if (J === H.current && (_.key === "ArrowDown" || (_.key === "Tab" && !_.shiftKey)) && Qt) {
          _.preventDefault(), Qe(Wt), document.querySelector(`[data-clip-id="${Qt.id}"]`)?.focus();
          return;
        }
        if (!mt && _.key === "Tab" && _.shiftKey) {
          _.preventDefault(), H.current?.focus();
          return;
        }
        if (_.key === "Enter" && Qt) {
          _.preventDefault(), choose(Qt, _.shiftKey);
          return;
        }
        if (!mt) {
          if (_.key === "End") {
            _.preventDefault();
            Qe(p.length - 1);
            return;
          }
          if (_.key === "F2" && Qt) {
            _.preventDefault();
            openTool({ view: "note", clip: Qt });
            return;
          }
          if (_.key === "F4" && Qt) {
            _.preventDefault();
            Yt.desktop("float", Qt.id)
              .then(() => zl("已悬浮"))
              .catch((e) => zl(e.message));
            return;
          }
          if ((side || dense) && ["ArrowDown", "ArrowUp"].includes(_.key)) {
            _.preventDefault(), Qe(Wt + (_.key === "ArrowDown" ? 1 : -1)*(expanded?rows:1));
            return;
          }
          if (_.key === "ArrowRight" || _.key === "ArrowLeft") {
            _.preventDefault(), Qe(Wt + (_.key === "ArrowRight" ? 1 : -1)*(expanded?1:rows));
            return;
          }
          if (_.key === "Home") {
            _.preventDefault(), Qe(0);
            return;
          }
          if (_.key === " " && Qt) {
            _.preventDefault(), Sa(Qt);
            return;
          }
          if (_.key === "Delete" && $.length) {
            _.preventDefault(), confirmDelete();
            return;
          }
          if (_.ctrlKey && _.key.toLowerCase() === "c" && Qt) {
            _.preventDefault();
            if(Qt.kind==="profile")Sa(Qt);else te(Qt, !1, !0);
            return;
          }
          if (!mt && _.key.length === 1 && !_.ctrlKey && !_.altKey && !_.metaKey && H.current) {
            _.preventDefault();
            H.current.focus();
            P((prev) => prev + _.key);
          }
        }
      }
    };
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, [Wt, p, Qt, $, it, Xt, j, rt, Y, Qe, te, Sa, side, expanded, rows, tool, quickMode, F, m, V, ya]);
  const ze = $.length ? $ : Qt ? [Qt.id] : [];
  const hasSelectedImage=$.length>1 && p.some(c=>(c.type==="image" || c.image) && $.includes(c.id));
  function Hu(S, _, J) {
    const next=clickSelection(p,$,Wt,J,S.ctrlKey || S.metaKey,S.shiftKey,selectionAnchor.current);
    selectionAnchor.current=next.anchor;
    if(next.index!==J)restoreFocus.current=true;
    vl(next.index);
    Ct(next.ids);
  }
  function oc(S, _) {
    S.preventDefault(), S.currentTarget.classList.remove("drop-target");
    const J = S.dataTransfer.getData("application/x-paste-ids");
    if (J)
      try {
        const mt = JSON.parse(J);
        if (!Array.isArray(mt) || mt.some((Rt) => typeof Rt != "string")) throw new Error();
        keep(mt,true);
      } catch {
        zl("请拖入 Flow Paste 中的历史卡片");
      }
  }
  function rc(S) {
    S.preventDefault();
    const _ = S.screenY,
      J = window.innerHeight,
      mt = S.currentTarget;
    mt.setPointerCapture(S.pointerId);
    let pending, height;
    const commit = () => {
      pending = 0;
      Yt.resize(height).catch((e) => zl(e.message));
    };
    const Rt = (Ta) => {
        height = J + _ - Ta.screenY;
        if (!pending) pending = requestAnimationFrame(commit);
      },
      Lt = () => {
        if (pending) {
          cancelAnimationFrame(pending);
          commit();
        }
        mt.removeEventListener("lostpointercapture", Lt);
        mt.removeEventListener("pointermove", Rt), mt.removeEventListener("pointerup", Lt);
      };
    mt.addEventListener("lostpointercapture", Lt),
      mt.addEventListener("pointermove", Rt),
      mt.addEventListener("pointerup", Lt, { once: !0 });
  }
  function merge() {
    if(hasSelectedImage)return;
    openTool({ view: "merge", clips: $.map((id) => p.find((c) => c.id === id)).filter(Boolean) });
  }
  function editTool(clip, kind = clip.kind) {
    openTool({ view: "edit", clip, kind });
    yl();
  }
  async function output(text, copy = false, stay = false) {
    try {
      const used = tool?.clips || [tool?.clip].filter(Boolean);
      let caret = 0;
      if (used.some((c) => c.kind === "phrase") && text.includes("{{光标}}")) {
        const suffix = text
          .slice(text.indexOf("{{光标}}") + 6)
          .replaceAll("{{光标}}", "")
          .replaceAll("\r\n", "\n");
        text = text.replaceAll("{{光标}}", "");
        if (!copy) {
          if (suffix.length > 4096) throw Error("光标后的内容过长");
          caret = Array.from(new Intl.Segmenter().segment(suffix)).length;
        }
      }
      const result = await Yt.output(
        text,
        copy,
        used.map((c) => c.id),
        caret,
        !!tool?.clip?.image && !tool.plain,
      );
      if (result.ok) {
        kt("");
        if (!stay) closeTool();
        if (copy || side) zl(result.message);
      } else kt(result.message);
    } catch (e) {
      kt(e.message);
    }
  }
  const choose = (clip, plain, copyOnly=false) => (clip.kind === "profile" ? Sa(clip) : te(clip, plain, copyOnly));
  const closeTool = () => {
    openTool(null);
  };
  const preview = More.usePreview(m?.settings.hoverPreview && !tool && !it && !rt && !Xt && !j, side);
  const { peek, clearPeek } = preview;
  O.useEffect(() => {
    clearPeek();
    Yt.desktop("interacting", !!(tool || it || rt || Xt || j));
  }, [tool, it, rt, Xt, j]);
  async function togglePin(clip) {
    try {
      const pin = await Yt.desktop("star", clip.id);
      zl(pin ? "已置顶" : "已取消置顶");
    } catch (e) {
      zl(e.message);
    }
  }
  async function undo() {
    try {
      const n = await Yt.desktop("undo");
      zl("已恢复 " + n + " 条记录");
    } catch (e) {
      zl(e.message);
    }
  }

  O.useLayoutEffect(() => {
    if (tool || it) {
      const current = document.activeElement;
      const origin = R.current?.querySelector('article[aria-selected="true"]');
      if (!lastAnchor.current) {
        const trigger = current?.closest("button, input, article");
        lastAnchor.current = quickMode ? document.querySelector(".quick-view input") :
          trigger && !trigger.closest(".modal, .popover") ? trigger : origin || H.current;
      }
      const box = document.querySelector(".modal-backdrop:not(.exiting) .modal");
      if (box && origin && (it === "preview" || tool?.clip)) {
        const r = origin.getBoundingClientRect(),
          b = box.getBoundingClientRect();
        const fraction = (v, len) => Math.min(95, Math.max(5, (v * 100) / Math.max(1, len))) + "%";
        box.style.transformOrigin =
          fraction(r.left + r.width / 2 - b.left, b.width) +
          " " +
          fraction(r.top + r.height / 2 - b.top, b.height);
      }
      if (box) {
        if (!box.contains(current))
          box.querySelector("[autofocus],input:not([disabled]),textarea:not([disabled]),button:not([disabled])")
            ?.focus({ preventScroll: true });
        const layer = box.closest(".modal-backdrop");
        const background = [...layer.parentElement.children].filter(node => node !== layer && !node.inert);
        for (const node of background) node.inert = true;
        return () => { for (const node of background) node.inert = false };
      }
    } else if (lastAnchor.current) {
      const target = lastAnchor.current;
      lastAnchor.current = null;
      if (
        (document.activeElement === document.body || document.activeElement?.closest(".modal"))
      )
        (target.isConnected ? target : H.current)?.focus({ preventScroll: true });
    }
  }, [tool, it, quickMode]);
  const toolState = Ks(tool),
    clipMenu = Ks(Xt);
  const shownTool = toolState.value, menuClip = clipMenu.value?.clip;
  const overlay =
    shownTool &&
    m &&
    f.jsx("div", {
      className: "modal-backdrop tool-layer" + (toolState.exiting ? " exiting" : ""),
      ref: toolState.ref, inert: toolState.exiting,
      onClick: closeTool,
      children: f.jsxs("section", {
        className: "modal tool-dialog",
        role: "dialog",
        "aria-modal": "true",
        onClick: (e) => e.stopPropagation(),
        children: [
          f.jsx("button", {
            className: "modal-close icon-button",
            title: "关闭",
            onClick: closeTool,
            children: f.jsx(Cn, { size: 18 }),
          }),
          shownTool.view === "scan" && f.jsx(More.Scan, { clip: shownTool.clip, output }),
          shownTool.view === "note" &&
            f.jsx(More.Note, {
              clip: shownTool.clip,
              done: (msg) => {
                closeTool();
                zl(msg);
              },
            }),
          shownTool.view === "edit" &&
            f.jsx(Tools.Editor, {
              ...shownTool,
              app: m,
              initial:inLibrary?tags:[],
              close: closeTool,
              done: (msg) => {
                closeTool();
                zl(msg);
              },
            }),
          shownTool.view === "use" &&
            f.jsx(Tools.Use, { clip: shownTool.plain ? {...shownTool.clip,image:""} : shownTool.clip, output, edit: () => editTool(shownTool.clip) }),
          shownTool.view === "merge" && f.jsx(Tools.Merge, { clips: shownTool.clips, output }),
          shownTool.view === "new" &&
            f.jsxs("div", {
              className: "tool-form",
              children: [
                f.jsx("h2", { children: "新建" }),
                Studio.newItem("phrase", "文本或图文模板", () => openTool({ view: "edit", kind: "phrase" })),
                Studio.newItem("profile", "资料卡", () => openTool({ view: "edit", kind: "profile" })),
                Studio.newItem("tag", "标签", () => {
                  closeTool();
                  dl({scope:"tag"});
                  pt("board");
                }),
              ],
            }),
        ],
      }),
    });
  if (quickMode)
    return f.jsxs("main", {
      className: "app quick-shell",
      ref: q,
      children: [
        f.jsx(Tools.Quick, { choose,enabled:!!m?.settings.semantic,tagOptions:m?.stats.tags||[] },quickSession),
        overlay,
        (V || vt) && f.jsx("div", { className: "status-message", children: V || vt }),
      ],
    });
  const ml = p.slice(ul, ul + (Math.ceil((side ? viewport.height : viewport.width) / stepSize) + 5)*rows),
    section=inLibrary?"library":"",
    heading=category || (Y?"搜索结果":"剪贴板历史"),
    yl = () => {
      Ut(null), L(null);
    };
  function pickGroup(scope,b,stay=false,empty=false) {
    ht(scope?library:"");
    if(scope==="tag"){
      if(empty || usage==="untagged")setUsage(empty?"untagged":"");
      if(!b)setTags([]);
      else if(!inLibrary)setTags([b.name]);
      else setTags(prev=>{
        const name=b.name;
        if(prev.includes(name))return prev.filter(t=>t!==name);
        return [...prev.filter(t=>!name.startsWith(t+"/") && !t.startsWith(name+"/")),name];
      });
    }
    if(!stay){L(null);H.current?.focus()}
  }
  function showGroups(e,scope,drag=false){
    if(!m)return;
    Jt(false);Ut(null);
    if(j?.scope===scope){if(!drag)L(null);return}
    const trigger=e.currentTarget;
    const rect=trigger.getBoundingClientRect();
    const width=Math.min(innerWidth-24,side?268:286);
    L({scope,trigger,width,top:Math.round(rect.bottom)+7,
      left:Math.max(12,Math.min(rect.left+rect.width/2-width/2,innerWidth-width-12))});
  }
  function changeLayout(value){
    if(value===expanded)return;
    const list=R.current;
    if(list)reading.current=Motion.bookmark(p,side?list.scrollTop:list.scrollLeft,stepSize,rows,Wt);
    Nl(async()=>{
      await Yt.workspace(value);
      if(document.activeElement?.closest(".studio-layout"))
        (R.current?.querySelector('[data-index="'+Wt+'"]')||H.current)?.focus({preventScroll:true});
    });
  }
  function switchSection(scope) {
    Jt(false);
    Ut(null);
    pickGroup(scope);
  }
  return f.jsxs("main", {
    ref: q,
    className: `app view-${browseMode} ${expanded ? "workspace" : dock && Pt !== "settings" ? "docked" : Pl ? "compact" : ""} ${Pt === "settings" ? "settings-window" : ""} ${(m?.settings.hiddenParts || []).map((part) => "hide-" + part).join(" ")}`,
    onPointerDown: () => {
      yl();
      Jt(false);
    },
    onCompositionStart: () => {
      ot.current = !0;
    },
    onCompositionEnd: () => {
      ot.current = !1;
    },
    children: [
      overlay,
      expanded && Pt !== "settings" && f.jsx(Studio.WindowEdges, {}),
      expanded && Pt !== "settings" && f.jsx(Studio.MoveStrip, {}),
      peek && !tool && !it && !Xt && !rt && f.jsx(More.Pop, { preview }, peek.clip.id),
      f.jsx("div", {
        className: "resize-handle",
        onPointerDown: rc,
        title: "拖动调整高度",
        children: f.jsx(qh, { size: 23 }),
      }),
      f.jsxs("header", {
        className: "toolbar",
        onPointerDown: expanded && Pt !== "settings" ? Studio.toolbarMove : undefined,
        children: [
          f.jsxs("div", {
            className: "brand",
            title: "Flow Paste",
            children: [
              m?.settings.theme==="stone" ? Studio.brand() : f.jsx(Yh, {}),
              f.jsxs("span", {
                className: "brand-name",
                children: ["Flow Paste", f.jsx("span", { className: "brand-caption", children: "随身剪贴簿" })],
              }),
            ],
          }),
          f.jsx("div", { className: "toolbar-divider" }),
          f.jsxs("nav", {
            className: "boards",
            onWheel: (e) => {e.currentTarget.scrollLeft += e.deltaY},
            "aria-label":"内容分类",
            onPointerDown:e=>e.stopPropagation(),
            children:[
              ...["","library"].map((scope,i)=>{
                const active=scope===section;
                return f.jsx("div",{
                  className:"nav-item"+(active?" current":""),
                  children:f.jsxs("button",{
                    type:"button",className:"board-tab"+(!i?" history-tab":"")+(active?" active":"")+(Ll && i===1?" pin-feedback":""),
                    "aria-pressed":active,onClick:()=>switchSection(scope),
                    onDragOver:i?e=>e.preventDefault():undefined,onDrop:i?oc:undefined,
                    children:[f.jsx(Groups.Icon,{name:scope || "history"}),i?"常用":"历史"]
                  })
                },scope||"history");
              })
            ],
          }),
          f.jsx("button", {
            className: "icon-button add-board",
            "aria-haspopup": "dialog",
            title: "新建模板、资料卡或标签 · Ctrl+N",
            "aria-label": "新建",
            onClick: () => openTool({ view: "new" }),
            children: f.jsx(Mh, { size: 18 }),
          }),
          f.jsxs("div", {
            className: `search-box ${Y ? "has-value" : ""}`,
            children: [
              f.jsx(Ch, { size: 16 }),
              f.jsx("input", {
                ref: H,
                "aria-label": "搜索剪贴板",
                placeholder: smart.select && m?.settings.semantic?"输入关键词或描述用途":inLibrary?"搜索常用内容或标签":window.innerWidth<1101?"搜索剪贴板":"搜索复制过的内容",
                value: Y,
                title:inLibrary?"试试「葡语＋催稿」或「#工作 #市场/巴西」":"搜索历史记录",
                maxLength:1000,
                onFocus:()=>setSearchFocused(true),onBlur:()=>setSearchFocused(false),
                onKeyDown:e=>{
                  if(e.nativeEvent.isComposing || e.key!=="Tab" || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey || !inLibrary)return;
                  const first=tagMatches(Y,m?.stats.tags||[])[0];
                  if(first){e.preventDefault();e.stopPropagation();pendingEnter.current=null;P(completeTag(Y,first))}
                },
                onChange: (S) => {pendingEnter.current=null;P(S.target.value)},
              }),
              Y
                ? f.jsx("button", {
                    className: "bare",
                    "aria-label": "清空搜索",
                    onClick: () => {pendingEnter.current=null;P("");H.current?.focus()},
                    children: f.jsx(Cn, { size: 13 }),
                  })
                : !smart.select && f.jsx("kbd", { children: "Ctrl F" }),
            ],
          }),
          f.jsxs("button", {
            className: `icon-button filter-trigger ${rt ? "pressed" : ""}`,
            title: "筛选",
            "aria-expanded": rt,
            "aria-controls": rt ? "history-filters" : undefined,
            "aria-label": "筛选",
            onPointerDown: (e) => {
              e.stopPropagation();
              yl();
            },
            onClick: () => Jt((S) => !S),
            children: [
              f.jsx(Cy, { size: 18 }),
              (C || B || X > 0 || category) && f.jsx("i", { className: "filter-indicator" }),
            ],
          }),
          f.jsx("button", {
            className: `icon-button ${m?.paused ? "paused" : ""}`,
            title: m?.paused ? "继续记录" : "暂停记录",
            "aria-label": m?.paused ? "继续记录" : "暂停记录",
            onClick: () => {
              Nl(() => Yt.pause(!m?.paused));
            },
            children: m?.paused ? f.jsx(_y, { size: 17 }) : f.jsx(Ey, { size: 17 }),
          }),
          Studio.button("palette","主题与外观",()=>{settingsStart("appearance");pt("settings")},"palette-control"),
          f.jsx("button", {
            className: "icon-button",
            title: "设置", "aria-haspopup": "dialog",
            "aria-label": "设置",
            onClick: () => {settingsStart("general");pt("settings")},
            children: f.jsx(Bh, { size: 19 }),
          }),
          f.jsx(Studio.Layout,{expanded,change:changeLayout}),
          dock &&
            f.jsx("button", {
              className: "icon-button dock-pin " + (m.settings.panelPosition === "right" ? "active" : ""),
              title: m.settings.panelPosition === "right" ? "切换为自动隐藏" : "保持置顶",
              onClick: async () => {
                const pin = m.settings.panelPosition === "edge";
                await Yt.settings({ panelPosition: pin ? "right" : "edge" });
                await Vl();
                zl(pin ? "面板已置顶" : "已开启自动隐藏");
              },
              children: f.jsx(ks, { size: 16 }),
            }),
          f.jsx("button", {
            className: "icon-button close-panel",
            title: "关闭面板 · Esc",
            "aria-label": "关闭面板",
            onClick: () => {
              Motion.closeButton(() => Yt.hide());
            },
            children: f.jsx(Cn, { size: 18 }),
          }),
        ],
      }),
      ma.value &&
        f.jsxs("div", {
          ref: ma.ref, inert: ma.exiting,
          id: "history-filters", role: "group", "aria-label": "筛选历史",
          className: `filter-popover popover ${ma.exiting ? "exiting" : ""}`,
          onPointerDown: (S) => S.stopPropagation(),
          children: [
            f.jsxs("div", {
              className: "popover-title",
              children: [
                "筛选历史",
                f.jsx("button", {
                  className: "bare",
                  "aria-label": "关闭筛选",
                  onClick: () => Jt(!1),
                  children: f.jsx(Cn, { size: 15 }),
                }),
              ],
            }),
            f.jsxs("label", {
              children: [
                "自动分类",
                f.jsxs("select", {
                  autoFocus: true,
                  value: category,
                  onChange: (S) => setCategory(S.target.value),
                  children: [
                    f.jsx("option", { value: "", children: "全部分类" }),
                    ["文本", "图片", "链接", "电话", "邮箱", "路径", "代码"].map((v) =>
                      f.jsx("option", { value: v, children: v }, v),
                    ),
                  ],
                }),
              ],
            }),
            f.jsxs("label", {
              children: [
                "内容类型",
                f.jsxs("select", {
                  value: C,
                  onChange: (S) => E(S.target.value),
                  children: [
                    f.jsx("option", { value: "", children: "全部类型" }),
                    f.jsx("option", { value: "text", children: "文本" }),
                    f.jsx("option", { value: "link", children: "链接" }),
                    f.jsx("option", { value: "image", children: "图片" }),
                  ],
                }),
              ],
            }),
            f.jsxs("label", {
              children: [
                "来源应用",
                f.jsxs("select", {
                  value: B,
                  onChange: (S) => et(S.target.value),
                  children: [
                    f.jsx("option", { value: "", children: "全部应用" }),
                    m?.stats.sources.map((S) => f.jsx("option", { children: S }, S)),
                  ],
                }),
              ],
            }),
            f.jsxs("label", {
              children: [
                "复制时间",
                f.jsxs("select", {
                  value: X,
                  onChange: (S) => At(Number(S.target.value)),
                  children: [
                    f.jsx("option", { value: "0", children: "不限时间" }),
                    f.jsx("option", { value: "1", children: "最近 24 小时" }),
                    f.jsx("option", { value: "7", children: "最近 7 天" }),
                    f.jsx("option", { value: "30", children: "最近 30 天" }),
                  ],
                }),
              ],
            }),
            f.jsx("button", {
              className: "text-button",
              onClick: () => {
                E(""), et(""), At(0), setTags([]), setUsage(""), setCategory("");
              },
              children: [Studio.icon("reset", 14), "重置筛选"],
            }),
          ],
        }),
      f.jsxs("section", {
        className: "collection-head",
        children: [
          f.jsxs("div", {
            children: [
              inLibrary && f.jsx("select",{className:"usage-filter",value:usage,"aria-label":"常用视图",
                onKeyDown:e=>e.stopPropagation(),onChange:e=>{setUsage(e.target.value);if(e.target.value==="untagged")setTags([])},
                children:[["","全部常用"],["recent","最近使用"],["frequent","高频使用"],["untagged","无标签"]].map(([value,label])=>f.jsx("option",{value,children:label},value))}),
              inLibrary && f.jsxs("button",{className:"tag-filter",onPointerDown:e=>e.stopPropagation(),
                onClick:e=>showGroups(e,"tag"),"aria-expanded":!!j,title:"多选标签，查找同时符合的内容",
                children:[f.jsx(Groups.Icon,{name:"tag",size:14}),"标签",tags.length ? " "+tags.length : null]}),
              !inLibrary && f.jsx("span", {
                className:"section-label",title:heading,children:heading,
              }),
              f.jsxs("span", {
                className: "result-count",
                children: [smart.info || Q+" 项", $.length > 1 ? ` · 已选择 ${$.length} 项` : ""],
              }),
              r && f.jsx("span", { className: "loading-dot" }),
            ],
          }),
          smart.select,
          f.jsx(Studio.Views,{mode:browseMode,expanded:side,sort,order:setSort,library:inLibrary,step:n=>Qe(Wt+n),
            save:v=>Nl(async()=>{await Yt.settings({browseMode:v});await Vl()})}),
          $.length > 1
            ? hasSelectedImage
              ? f.jsx("span",{className:"merge-reason",children:"取消选图后可合并"})
              : f.jsx("button", { className: "text-button", onClick: merge, children: "合并粘贴" })
            : inLibrary ? f.jsxs("button",{
                className:"text-button quick-link",title:"新建模板 · Ctrl + N",
                onClick:()=>openTool({view:"edit",kind:"phrase"}),
                children:[f.jsx(Mh,{size:14}),"新建"]
              })
            : f.jsx("button", {
                className: "text-button quick-link",
                title: "Ctrl + Alt + Space",
                onClick: () => Yt.quick(),
                children: "快捷搜索",
              }),
          f.jsx("span", {
            className: "collection-hint",
            children: m?.paused
              ? f.jsxs(f.Fragment, {
                  children: [f.jsx("span", { className: "status-dot pause-dot" }), "记录已暂停"],
                })
              : f.jsxs(f.Fragment, { children: [f.jsx("span", { className: "status-dot" }), "本地记录中"] }),
          }),
        ],
      }),
      inLibrary && searchFocused && !j && f.jsx(Groups.SearchTags,{raw:Y,options:m?.stats.tags||[],
        choose:value=>{pendingEnter.current=null;P(value);H.current?.focus()}}),
      inLibrary && tags.length>0 && f.jsxs("div",{className:"selected-tags",children:[
        ...tags.map(t=>f.jsx("button",{title:"移除筛选 #"+t,onClick:()=>pickGroup("tag",{name:t}),children:"#"+t+" ×"},t)),
        f.jsx("button",{className:"clear-tags",onClick:()=>setTags([]),children:"清空筛选"})
      ]}),
      f.jsxs("div", {
        className: "history-body",
        children: [
        expanded && f.jsx(Studio.Filters,{app:m,library:inLibrary,type:C,source:B,category,
          setType:E,setCategory,setSource:et,pick:pickGroup,tags,
          reset:()=>{E("");et("");At(0);setTags([]);setUsage("");setCategory("");smart.reset()}}),
        f.jsx("div", {
        className: "cards-scroll",
        "aria-busy":r || Ge.current!==ya,
        ref: R,
        onWheel: (e) => {
          if (!side) Motion.wheel(R.current, e, false);
        },
        onPointerDown: () => Motion.stopWheel(R.current),
        onScroll: () => {
          const S = R.current;
          if(!S)return;
          reading.current=Motion.bookmark(p,side?S.scrollTop:S.scrollLeft,stepSize,rows,Wt);
          if (side) {
            tt(Math.max(0, Math.floor(S.scrollTop / sideStep) - 2)*rows);
            if (S.scrollTop + S.clientHeight > S.scrollHeight - sideStep * 8) ga();
            return;
          }
          tt(Math.max(0, Math.floor(S.scrollLeft / column) - 2)*rows),
            S.scrollLeft + S.clientWidth > S.scrollWidth - column * 8 && ga();
        },
        children: p.length
          ? f.jsx(
              "div",
              {
                className: "cards-track",
                "data-loaded":p.length,
                role: "listbox",
                "aria-label": "剪贴板记录",
                "aria-multiselectable": "true",
                style: side ? { height: Math.ceil(p.length/rows)*sideStep } : { width: Math.ceil(p.length / rows)*column - gap },
                children: ml.map((S, _) => {
                  const excerpt=!dense && S.type==="text"?cardExcerpt(S):null;
                  const J = ul + _,
                    mt = Qy[S.source] || fc[(S.source.charCodeAt(0) || 0) % fc.length],
                    Rt = $.includes(S.id);
                  return f.jsxs(
                    "article",
                    {
                      tabIndex: J === Wt ? 0 : -1,
                      role: "option",
                      "aria-selected": Rt,
                      "data-clip-id": S.id,
                      "data-just-saved": Ll && lastKeep.current===S.id ? true : undefined,
                      "data-semantic": S.semanticRank || undefined,
                      "data-index": J,
                      "aria-posinset": J + 1,
                      "aria-setsize": Q,
                      className: `clip-card ${Rt ? "selected" : ""} ${S.type}-card`,
                      style: {
                        ...(dense ? {
                          left:side?0:Math.floor(J/rows)*column,top:(side?J:J%rows)*sideStep,
                          width:side?"100%":column-10,height:sideStep-(browseMode==="list"?3:7)
                        } : side
                          ? expanded ? {
                              left:"calc("+J%rows+" * (100% + "+cardGap+"px) / "+rows+")",
                              width:"calc((100% + "+cardGap+"px) / "+rows+" - "+cardGap+"px)",
                              top:Math.floor(J/rows)*sideStep,height:sideStep-cardGap
                            } : { left: 0, top: J * sideStep, height: sideStep - 12, width: "100%" }
                          : { left: J * column, width: column-gap }),
                        "--card-color": mt,
                      },
                      onClick: (Lt) => Hu(Lt, S, J),
                      onDoubleClick: () => choose(S),
                      onPointerDown: clearPeek,
                      onMouseLeave: preview.leave,
                      onMouseEnter: (e) => preview.enter(e, S),
                      onContextMenu: (Lt) => {
                        Lt.preventDefault(),
                          Rt || (selectionAnchor.current=S.id,Ct([S.id]), vl(J)),
                          Ut({ x: Lt.clientX, y: Lt.clientY, clip: S, trigger: Lt.currentTarget });
                      },
                      draggable: !0,
                      onDragEnd: (Lt) => Lt.currentTarget.classList.remove("dragging"),
                      onDragStart: (Lt) => {
                        Lt.currentTarget.classList.add("dragging"),
                          Lt.dataTransfer.setData(
                            "application/x-paste-ids",
                            JSON.stringify(Rt ? [S.id, ...$.filter((id) => id !== S.id)] : [S.id]),
                          );
                        if (S.type !== "image") {
                          Lt.dataTransfer.setData(
                            "text/plain",
                            S.kind === "phrase" ? (S.expanded ?? S.text).replace("{{光标}}", "") : S.text,
                          );
                          if (S.type === "link" && /^https?:\/\//i.test(S.text))
                            Lt.dataTransfer.setData("text/uri-list", S.text);
                        }
                        Lt.dataTransfer.effectAllowed = "copy";
                      },
                      children: dense ? denseItem(S,J,Rt,browseMode==="list",Sa,pickGroup,keep,smart.search) : [
                        f.jsxs("div", {
                          className: "card-top",
                          children: [
                            f.jsx("span", {
                              className: "source-icon",
                              children:m?.settings.theme==="stone"?Studio.badge(S.source):
                                S.type === "image"
                                  ? f.jsx(ry, { size: 14 })
                                  : S.type === "link"
                                    ? f.jsx(my, { size: 14 })
                                    : f.jsx(Uh, { size: 14 }),
                            }),
                            f.jsx("span", {
                              className: "source-name",
                              children: Tools.label(S).replace(/\.exe$/i, ""),
                            }),
                            S.star === 1 &&
                              f.jsx("span", { className: "fixed-mark", children: "置顶" }),
                            keepButton(S,keep),
                            S.kind !== "clip" &&
                              f.jsx("button", {
                                className: "text-button inline-use",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  Sa(S);
                                },
                                children: S.kind === "profile" ? "字段" : "编辑 / 使用",
                              }),
                            S.type === "image" &&
                              f.jsx("button", {
                                className: "text-button inline-use",
                                draggable: true,
                                title: "拖到其他应用",
                                onDragStart: (e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  Yt.dragImage(S.id);
                                },
                                children: "拖出图片",
                              }),
                            !!S.note &&
                              f.jsx("span", { className: "memo-flag", title: S.note, children: "备注" }),
                            m?.settings.frequent &&
                              !!S.uses &&
                              f.jsx("span", { className: "memo-flag", children: S.uses + "次" }),
                            f.jsx("span", { className: "card-age", children: Ly(S.copiedAt) }),
                            (expanded||m?.settings.theme==="stone") && Studio.moreButton(Xt?.clip.id===S.id,e=>{
                              e.stopPropagation();
                              if(e.detail>1)return;
                              const box=e.currentTarget.getBoundingClientRect();
                              if(!Rt){selectionAnchor.current=S.id;Ct([S.id]);vl(J)}
                              Ut({x:box.right,y:box.bottom,clip:S,trigger:e.currentTarget});
                            }),
                          ],
                        }),
                        f.jsx("div", {
                          className: "card-content",
                          children:
                            S.type === "image"
                              ? f.jsxs(f.Fragment, {
                                  children: [
                                    f.jsx("img", {
                                      draggable: !1,
                                      src: Yt.imageUrl(S.thumb),
                                      decoding: "async",
                                      alt: S.title,
                                    }),
                                    (S.matchText || (S.title && S.title !== "图片")) &&
                                      f.jsx("span", {
                                        className: "image-title",
                                        title: S.title,
                                        children: highlighted(O.createElement,S.matchText || S.title,smart.search),
                                      }),
                                    f.jsxs("span", {
                                      className: "image-meta",
                                      children: [S.width, " × ", S.height],
                                    }),
                                  ],
                                })
                              : S.type === "link"
                                ? f.jsxs("div", {
                                    className: "link-content",
                                    children: [
                                      f.jsxs("div", {
                                        className: "link-cover",
                                        children: [
                                          m?.settings.theme==="stone" && Studio.site(S.text),
                                          f.jsx("span", {
                                            className: "link-heading",
                                            title: linkHeading(S),
                                            children: linkHeading(S),
                                          }),
                                          f.jsx(Fm, { size: 23 }),
                                        ],
                                      }),
                                      f.jsx("p", { className: "link-url", title: S.text, children: highlighted(O.createElement,S.matchText || S.text.slice(0, 2048),smart.search) }),
                                      m?.settings.theme!=="stone" && f.jsxs("span", {
                                        className: "domain",
                                        children: [f.jsx("span", { className: "tiny-dot" }), Js(S.text)],
                                      }),
                                    ],
                                  })
                                : f.jsxs(f.Fragment, {
                                    children: [
                                      f.jsxs("h3", { className:excerpt.rest || S.matchText?"":"single-text", children: [S.image && f.jsx("img",{src:Yt.imageUrl(S.thumb),alt:"配图",style:{width:30,height:25,objectFit:"cover",verticalAlign:"middle",marginRight:6,borderRadius:4}}),highlighted(O.createElement,S.matchText?excerpt.heading.slice(0,100):excerpt.heading,smart.search)] }),
                                      (S.matchText || excerpt.rest) && f.jsx("p", {
                                        className: /\b(const |function |import |export |SELECT |def )/.test(
                                          S.text,
                                        )
                                          ? "code-text"
                                          : "",
                                        // Only the clipped card needs an excerpt. Drag, edit and preview use the full record.
                                        children: highlighted(O.createElement,S.matchText || excerpt.rest,smart.search),
                                      }),
                                    ],
                                  }),
                        }),
                        f.jsxs("div", {
                          className: "card-bottom",
                          children: [
                            f.jsxs("span", {
                              children: [
                                S.kind==="phrase" && S.image ? "图文" : S.trigger || S.category || Xh[S.type],
                                S.saved && S.tags?.length
                                  ? tagLinks(S.tags,pickGroup)
                                  : f.jsx("span", {
                                      className: "card-size",
                                      children:
                                        S.type === "image"
                                          ? sc(S.bytes)
                                          : `${S.text.length.toLocaleString()} 字符`,
                                    }),
                              ],
                            }),
                            f.jsx("span", {
                              className: "card-shortcut",
                              children: J < 9 ? `Ctrl ${J + 1}` : f.jsx(ey, { size: 15 }),
                            }),
                          ],
                        }),
                        Rt &&
                          f.jsx("span", {
                            className: "selection-check",
                            children: f.jsx(Dn, { size: 10, strokeWidth: 3 }),
                          }),
                      ],
                    },
                    S.id,
                  );
                }),
              },
              "history",
            )
          : f.jsxs("div", {
              className: "empty-state",
              children: [
                f.jsx("span", {
                  className: "empty-icon",
                  children: Y
                    ? f.jsx(Ch, { size: 28 })
                    : inLibrary
                      ? f.jsx(ks, { size: 28 })
                      : f.jsx(Ah, { size: 30 }),
                }),
                f.jsx("h2", {
                  children: Y ? "没有找到匹配内容" : inLibrary ? (tags.length || usage || category || C || B || X || smart.language ? "暂无符合条件的常用内容" : "收藏你会反复使用的内容") : "复制一下，灵感就留下了",
                }),
                f.jsx("p", {
                  children:Y?"试试其他关键词，或调整筛选条件":inLibrary?"在历史中点 ☆（Ctrl+D）加入常用，再加标签分类。":"复制文本、链接或图片，Flow Paste 会自动帮你记住",
                }),
                inLibrary && !Y && !C && !B && !X && !category && !tags.length && !usage && !smart.language &&
                  f.jsx("button",{className:"text-button",onClick:()=>switchSection(""),children:"前往历史收藏内容"}),
                (Y || C || B || X || category || (inLibrary && (tags.length || usage || smart.language))) ?
                  f.jsx("button", {
                    className: "text-button",
                    onClick: () => {
                      P(""), smart.reset(), E(""), et(""), At(0), setTags([]), setUsage(""), setCategory("");
                    },
                    children: "清除搜索与筛选",
                  }) : null,
              ],
            }),
      }),
        expanded ? f.jsx(Studio.Preview,{clip:Qt,open:Sa,edit:c=>c.kind==="clip"?Sa(c):editTool(c),
          editTags:editTool,pick:pickGroup,paste:choose,multi:$.length>1,busy:r||Ge.current!==ya})
          : themeStage(f, m?.settings.theme, p, Wt, $, Qe, choose, Yt),
        ],
      }),
      f.jsxs("footer", {
        className: "footer",
        children: [
          f.jsxs("div", {
            className: "keyboard-hints",
            children: [
              ...($.length>1
                ? [...(hasSelectedImage?[]:[["Ctrl ↵","合并粘贴"]]),["Ctrl D","批量收藏"],["Esc","取消多选"]]
                : searchFocused && inLibrary && tagMatches(Y,m?.stats.tags||[]).length
                  ? [["Tab","补全标签"],["↵","粘贴"],["Esc","清除搜索"]]
                  : searchFocused && Qt
                    ? [["↵","粘贴"],["Tab","选择记录"],["Ctrl C","复制"],["Esc",Y?"清除搜索":"隐藏面板"]]
                    : Qt
                      ? [["↵","粘贴"],["⇧ ↵","纯文本"],["Space","预览"],[side || dense?"↑ ↓":"← →","切换"],...(Qt.kind==="clip"?[["Ctrl D",Qt.saved?"移出常用":"收藏"]]:[["Ctrl E","编辑"]])]
                      : [["Ctrl F","搜索"],["Ctrl N","新建"],["Ctrl Tab","切换视图"]]
              ).map(([key,label])=>f.jsxs("span",{children:[f.jsx("kbd",{children:key}),label]},key)),
            ],
          }),
          f.jsxs("div", {
            className: "footer-end",
            children: [
              $.length > 1 &&
                f.jsxs("button", {
                  className: "text-button danger",
                  onClick: confirmDelete,
                  children: [f.jsx(nc, { size: 13 }), "删除所选"],
                }),
              f.jsx("span", {
                className: "shortcut-label",
                children:
                  m?.settings.shortcut.replace("Control", "Ctrl").replace(/\+/g, " + ") || "Ctrl + Alt + V",
              }),
              f.jsxs("span", { className: "local-note", children: [f.jsx($s, { size: 12 }), "只在本地"] }),
            ],
          }),
        ],
      }),
      (vt || m?.warning) &&
        !V &&
        f.jsxs("div", {
          className: "status-message error-message",
          role: "alert",
          children: [
            f.jsx("span", { children: vt || m?.warning }),
            f.jsx("button", {
              className: "bare",
              onClick: () => {
                kt(""), M((S) => S && { ...S, warning: "" });
              },
              children: f.jsx(Cn, { size: 14 }),
            }),
          ],
        }),
      !tool && !it && !j && !(vt || m?.warning) &&
        fe.value &&
        f.jsxs("div", {
          ref: fe.ref, inert: fe.exiting, className: `status-message ${fe.exiting ? "exiting" : ""}`,
          role: "status",
          children: [
            f.jsx(Dn, { size: 15 }),
            fe.value,
            fe.value === "已加入常用" && lastKeep.current &&
              f.jsx("button",{className:"undo-action tag-now",onClick:editSavedTags,children:"加标签"}),
            fe.value === "已移出常用，保留历史" && lastKeep.current &&
              f.jsx("button",{className:"undo-action restore-common",onClick:()=>keep([lastKeep.current],true),children:"撤销"}),
            fe.value === "记录已删除" &&
              f.jsx("button", { className: "undo-action", onClick: undo, children: "撤销" }),
          ],
        }),
      clipMenu.value &&
        f.jsxs("div", {
          className: "context-menu popover" + (clipMenu.exiting ? " exiting" : ""),
          role: "group", "aria-label": "更多操作",
          ref: clipMenu.ref, inert: clipMenu.exiting,
          style: {
            "--origin": Motion.menuOrigin(clipMenu.value),
            left: Math.min(clipMenu.value.x, window.innerWidth - 245),
            top: Math.max(25, Math.min(clipMenu.value.y, window.innerHeight - 440)),
          },
          onPointerDown: (S) => S.stopPropagation(),
          children: [
            $.length > 1 && Studio.menuItem("merge", "合并所选内容", () => {
              merge(); yl();
            }, "Ctrl Enter", { disabled: hasSelectedImage, title: hasSelectedImage ? "取消选图后可合并" : undefined }),
            Studio.menuItem("pin", menuClip.star ? "取消置顶" : "置顶", () => {
              togglePin(menuClip); yl();
            }, "Ctrl P"),
            Studio.menuItem("float", "悬浮到桌面", () => {
              Yt.desktop("float", menuClip.id).then(() => zl("已悬浮")).catch(e => zl(e.message));
              yl();
            }, "F4"),
            menuClip.type === "image" && Studio.menuItem("scan", "提取文字 / 框选", () => {
              openTool({ view: "scan", clip: menuClip }); yl();
            }),
            Studio.menuItem("note", menuClip.note ? "编辑备注" : "添加备注", () => {
              openTool({ view: "note", clip: menuClip }); yl();
            }, "F2"),
            Studio.menuItem("tag", menuClip.kind === "clip" ? (menuClip.saved ? "管理标签" : "加标签并存入常用") : "编辑卡片与标签",
              () => editTool(menuClip)),
            menuClip.kind === "clip" && menuClip.type !== "image" &&
              Studio.menuItem("phrase", "转为模板（纯文本）", () => editTool(menuClip, "phrase")),
            f.jsx("div", { className: "menu-line" }),
            Studio.menuItem(Ah, "粘贴", () => { choose(menuClip); yl(); }, "Enter"),
            menuClip.type !== "image" && Studio.menuItem(Uh, "粘贴为纯文本", () => {
              choose(menuClip, true); yl();
            }, "Shift Enter"),
            Studio.menuItem(ty, "复制到剪贴板", () => {
              if (menuClip.kind === "profile") Sa(menuClip);
              else te(menuClip, false, true);
              yl();
            }, "Ctrl C"),
            Studio.menuItem(Oh, "预览与编辑", () => { Sa(menuClip); yl(); }, "Space"),
            (menuClip.kind === "clip" || ze.length > 1) &&
              Studio.menuItem("star", ze.length === 1 && menuClip.saved ? "移出常用" : "加入常用", () => {
                keep(ze, ze.length > 1 || !menuClip.saved); yl();
              }, "Ctrl D"),
            f.jsx("div", { className: "menu-line" }),
            Studio.menuItem(nc, ze.length > 1 ? "删除所选 " + ze.length + " 项" : "删除记录",
              () => { confirmDelete(); yl(); }, "Del", { className: "danger" }),
          ],
        }),
      j && m && f.jsx(Groups.Panel,{
        scope:j.scope,app:m,anchor:j,count:Q,done:()=>{L(null);H.current?.focus()},
        selected:tags,query:ya(),empty:usage==="untagged",
        pick:(b,stay,empty)=>pickGroup("tag",b,!!b,empty),
        edit:b=>{dl(b);pt("board");L(null)}
      },j.scope),
      Pt &&
        f.jsx("div", {
          className: `modal-backdrop ${Cl.exiting ? "exiting" : ""}`,
          ref: Cl.ref, inert: Cl.exiting,
          onClick: () => pt(null),
          children: f.jsxs("section", {
            className: `modal ${Pt === "settings" ? "settings-modal" : Pt === "preview" ? "preview-modal" : ""}`,
            role: "dialog",
            "aria-modal": "true",
            onClick: (S) => S.stopPropagation(),
            children: [
              f.jsx("button", {
                className: "modal-close icon-button",
                "aria-label": "关闭对话框",
                onClick: () => pt(null),
                children: f.jsx(Cn, { size: 18 }),
              }),
              Pt === "settings" && f.jsx(Studio.WindowEdges, {}),
              Pt === "settings" && f.jsx("header",{className:"settings-window-title",onPointerDown:Studio.moveWindow,title:"拖动移动窗口",children:"设置"}),
              Pt === "settings" &&
                m &&
                f.jsx(Ky, {
                  state: m, initial:settingsPage,
                  save: async (S) => {
                    Object.keys(S).length && (await Yt.settings(S)), await Vl(), zl("设置已保存");
                  },
                  clear: async () => {
                    await Yt.clearHistory(), await xl(), await Vl(), zl("已清理普通历史，常用已保留");
                  },
                }),
              Pt === "board" &&
                f.jsx(Zy, {
                  board: El,
                  save: async (S) => {
                    await Yt.boardSave(S);
                    pt(null);
                    const next=await Yt.state();
                    M(next);
                    if(S.from)setTags(prev=>prev.map(t=>t===S.from||t.startsWith(S.from+"/")?S.name+t.slice(S.from.length):t).filter(t=>next.tagGroups.some(b=>b.name===t)));
                    zl(S.deleting?"已移除，记录已保留":"已保存"+labels[S.scope]);
                  },
                }),
              Pt === "preview" &&
                It &&
                f.jsx(wy, {
                  clip: It, tags:m?.stats.tags,
                  save: async (S) => {
                    await Yt.update(It.id, S), zl("记录已更新"), pt(null);
                  },
                  paste: (S) => {
                    te(It, S);
                  },
                }),
              Pt === "delete" &&
                f.jsxs(f.Fragment, {
                  children: [
                    f.jsx("span", { className: "dialog-icon", children: f.jsx(nc, { size: 24 }) }),
                    f.jsxs("h2", { children: ["删除 ", deletingIds.length, " 条记录？"] }),
                    f.jsx("p", {
                      className: "muted",
                      children: "记录会从历史和常用中一并删除，60 秒内可按 Ctrl+Z 恢复。",
                    }),
                    f.jsxs("div", {
                      className: "dialog-actions",
                      children: [
                        f.jsx("button", {
                          className: "secondary-button",
                          onClick: () => pt(null),
                          children: "取消",
                        }),
                        f.jsx("button", {
                          className: "primary-button destructive",
                          onClick: () => {
                            Nl(async () => {
                              await Yt.remove(deletingIds), pt(null), zl("记录已删除");
                            });
                          },
                          children: "删除记录",
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          }),
        }),
    ],
  });
}
function Zy({ board: m, save: M }) {
  const scope="tag", label=labels[scope], deleting=!!m?.deleting;
  const [p, d] = O.useState(m?.name || m?.prefix || ""),
    [Q, K] = O.useState(m?.color || fc[0]),
    [F, ht] = O.useState("");
  return f.jsxs("form", {
    onSubmit: async (Y) => {
      Y.preventDefault();
      try {
        const raw=scope==="tag" && !deleting ? p.trim().replace(/^[#＃]/,"") : p;
        const name=raw.split(/[/／]/).map(s=>s.trim()).join("/");
        await M({id:m?.id, from:m?.from, name, color:Q, scope, deleting});
      } catch (P) {
        ht(P.message.split("Error: ").pop());
      }
    },
    children: [
      f.jsx("h2", { children:(deleting?"移除":m?.from?"编辑":"新建")+label }),
      f.jsx("p", { className:"muted",children:deleting?
        "移除「"+m.name+"」及全部下级，保留所有记录。":
        m?.from?"修改路径即可移动，所有下级会一起更新。":"用 / 分级，保存时自动创建上级。" }),
      !deleting && f.jsxs("label",{className:"form-label",children:[
        label+"路径",f.jsx("input",{autoFocus:true,maxLength:240,placeholder:"例如 工作/项目/跟进",value:p,onChange:e=>d(e.target.value)})
      ]}),
      !deleting && f.jsx(Groups.PathPreview,{value:p}),
      F && f.jsx("p", { className: "form-error", children: F }),
      f.jsx("button", {
        className: "primary-button wide"+(deleting?" destructive":""),
        disabled:!p.trim(), children:deleting?"确认移除并保留记录":m?.from?"保存更改":"创建"+label,
      }),
    ],
  });
}
function linkHeading(clip) {
  const url = clip.text.trim();
  return !clip.title || clip.title === url || clip.title === url.slice(0, 100) ? Js(url) : clip.title;
}
function wy({ clip: m, save: M, paste: p, tags }) {
  const [draft,changeTags]=O.useState(initialTags(m.tags));
  const [d, Q] = O.useState(m.type === "link" ? linkHeading(m) : m.title),
    [K, F] = O.useState(m.text),
    [ht, Y] = O.useState("");
  function changes() {
    const patch = {};
    const current=readTags(draft);
    if(JSON.stringify(current)!==JSON.stringify(m.tags||[])) patch.tags=current;
    const initial = m.type === "link" ? linkHeading(m) : m.title;
    if (K !== m.text) patch.text = K;
    if (d.trim() !== initial)
      patch.title =
        d.trim() || (m.type === "image" ? "图片" : K.trim().split(/\r?\n/)[0].slice(0, 100) || "未命名");
    else if (
      K !== m.text &&
      m.type === "link" &&
      (m.title === m.text.trim().slice(0, 100) || m.title === m.text.trim())
    )
      patch.title = K.trim().split(/\r?\n/)[0].slice(0, 100) || "未命名";
    return patch;
  }
  async function P() {
    try {
      const patch = changes();
      if (Object.keys(patch).length) await M(patch);
      p(!1);
    } catch (C) {
      Y(String(C));
    }
  }
  return f.jsxs(f.Fragment, {
    children: [
      f.jsxs("div", {
        className: "eyebrow",
        children: [Xh[m.type], " · ", m.source, " · ", new Date(m.copiedAt).toLocaleString("zh-CN")],
      }),
      f.jsx("label", { className: "edit-label", htmlFor: "clip-title", children: "卡片标题" }),
      f.jsx("input", {
        id: "clip-title",
        className: "preview-title",
        "aria-label": "记录标题",
        maxLength: 160,
        value: d,
        onChange: (C) => Q(C.target.value),
      }),
      m.type === "image"
        ? f.jsx("div", {
            className: "full-image",
            children: f.jsx("img", { src: Yt.imageUrl(m.image), decoding: "async", alt: m.title }),
          })
        : f.jsxs(f.Fragment, {
            children: [
              f.jsx("label", { className: "edit-label", htmlFor: "clip-text", children: "原始内容" }),
              f.jsx("textarea", {
                id: "clip-text",
                className: "preview-text",
                "aria-label": "记录内容",
                value: K,
                onChange: (C) => F(C.target.value),
              }),
            ],
          }),
      f.jsxs("div", {
        className: "preview-bottom",
        children: [
          f.jsx("span", {
            className: "muted",
            children:
              m.type === "image"
                ? `${m.width} × ${m.height} · ${sc(m.bytes)}`
                : K !== m.text
                  ? "编辑正文后将以纯文本保存"
                  : m.html || m.rtf
                    ? "已保留原始富文本格式"
                    : `${K.length.toLocaleString()} 字符`,
          }),
          m.type === "link" &&
            f.jsxs("button", {
              className: "text-button",
              onClick: () => {
                Yt.openLink(m.text);
              },
              children: [f.jsx(uy, { size: 13 }), "打开链接"],
            }),
        ],
      }),
      f.jsx(Groups.Tags,{value:draft,change:changeTags,options:tags}),
      ht && f.jsx("p", { className: "form-error", children: ht }),
      f.jsxs("div", {
        className: "dialog-actions",
        children: [
          f.jsx("button", {
            className: "secondary-button",
            onClick: async () => {
              try {
                await M(changes());
              } catch (C) {
                Y(String(C));
              }
            },
            children: "保存更改",
          }),
          f.jsx("button", {
            className: "primary-button",
            onClick: () => {
              P();
            },
            children: "粘贴此记录",
          }),
        ],
      }),
    ],
  });
}
function DataTransferPanel() {
  const [busy, setBusy] = O.useState(false),
    [message, setMessage] = O.useState("");
  async function run(action) {
    setBusy(true);
    setMessage(action === "import" ? "正在导入…" : "正在导出…");
    try {
      const result = await Yt.backup(action);
      setMessage(
        !result
          ? ""
          : action === "export"
            ? "已导出 " + result.count + " 条记录（含标签）"
            : "新增 " +
              result.count +
              " 条记录，合并 " +
              result.duplicates +
              " 条重复记录，跳过 " +
              result.expired +
              " 条过期历史",
      );
    } catch (error) {
      setMessage(error.message.split("Error: ").pop());
    } finally {
      setBusy(false);
    }
  }
  return f.jsxs("div", {
    className: "backup-box",
    children: [
      f.jsx("strong", { children: "备份与迁移" }),
      f.jsx("p", { children: "包含历史、常用、图片和标签。备份未加密，请妥善保管。" }),
      f.jsx("button", {
        className: "secondary-button",
        disabled: busy,
        onClick: () => run("export"),
        children: "导出备份",
      }),
      f.jsx("button", {
        className: "secondary-button",
        disabled: busy,
        onClick: () => run("import"),
        children: "导入备份",
      }),
      f.jsx("div", { role: "status", children: message }),
    ],
  });
}
function Ky({ state: m, save: M, clear: p, initial }) {
  const [d, Q] = O.useState(initial),
    [K, F] = O.useState(
      m.settings.excludedApps.join(`
`),
    ),
    [ht, Y] = O.useState(""),
    [P, C] = O.useState(!1),
    [E, B] = O.useState(!1),
    et = async (X) => {
      try {
        Y(""), B(!0), await M(X);
      } catch (At) {
        Y(At instanceof Error ? At.message : String(At));
      } finally {
        B(!1);
      }
    };
  return f.jsxs("div", {
    className: "settings-layout",
    children: [
      f.jsxs("aside", {
        children: [
          f.jsxs("div", {
            className: "settings-logo",
            children: [
              f.jsx(Yh, {}),
              f.jsxs("h2", { children: ["Flow Paste", f.jsx("span", { children: "让复制有记忆" })] }),
            ],
          }),
          [
            { id: "general", label: "通用", icon: Bh },
            { id: "appearance", label: "外观", icon: Dh },
            { id: "storage", label: "历史与存储", icon: cy },
            { id: "privacy", label: "隐私", icon: $s },
          ].map((X) =>
            f.jsxs(
              "button",
              {
                className: d === X.id ? "active" : "",
                "aria-pressed": d === X.id,
                onClick: () => {
                  Q(X.id), Y("");
                },
                children: [f.jsx(X.icon, { size: 16 }), X.label],
              },
              X.id,
            ),
          ),
          f.jsxs("div", {
            className: "settings-about",
            children: ["Flow Paste 1.13.3", f.jsx("br", {}), "Windows"],
          }),
        ],
      }),
      f.jsxs(
        "div",
        {
          className: "settings-content",
          children: [
            f.jsx("h2", {
              children: {
                general: "通用设置",
                appearance: "让它融入你的桌面",
                storage: "留住需要的内容",
                privacy: "你的剪贴板，由你掌控",
              }[d],
            }),
            f.jsx("p", {
              className: "settings-subtitle",
              children: {
                general: "随时唤起，随手粘贴。",
                appearance: "选择剪贴板的主题和显示方式。",
                storage: "常用长期保留，普通历史按你的习惯清理。",
                privacy: "内容保存在本机。检查更新仅访问 GitHub 获取公开版本和安装包。",
              }[d],
            }),
            d === "general" &&
              f.jsxs(f.Fragment, {
                children: [
                  f.jsxs("div", {
                    className: "setting-row",
                    children: [
                      f.jsxs("div", {
                        children: [
                          f.jsx("strong", { children: "面板位置" }),
                          f.jsx("p", { children: "右侧模式在切换应用时保持置顶" }),
                        ],
                      }),
                      f.jsxs("select", {
                        "aria-label": "面板位置",
                        disabled: E,
                        value: m.settings.panelPosition,
                        onChange: (event) => et({ panelPosition: event.target.value }),
                        children: [
                          f.jsx("option", { value: "bottom", children: "屏幕底部" }),
                          f.jsx("option", { value: "right", children: "右侧贴边置顶" }),
                          f.jsx("option", { value: "edge", children: "右侧贴边自动隐藏" }),
                        ],
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "setting-row",
                    children: [
                      f.jsxs("div", {
                        children: [
                          f.jsx("strong", { children: "输入缩写自动展开" }),
                          f.jsx("p", { children: "英文键盘输入 ;dz 后按空格。暂停记录时停用。" }),
                        ],
                      }),
                      f.jsx(Jy, {
                        label: "缩写展开",
                        checked: !!m.settings.expand,
                        disabled: E,
                        onChange: (v) => et({ expand: v }),
                      }),
                    ],
                  }),
                  f.jsx("p", {
                    className: "tool-hint",
                    children: m.quickRegistered
                      ? "快捷搜索 · Ctrl + Alt + Space"
                      : "快捷搜索组合键不可用，可从面板打开",
                  }),
                  f.jsxs("div", {
                    className:"setting-row",
                    children:[
                      f.jsxs("div",{children:[
                        f.jsx("strong",{children:"自动检查更新"}),
                        f.jsx("p",{children:"启动后及每天检查 GitHub 正式版，确认后下载安装。"}),
                        f.jsx("button",{className:"text-button",onClick:()=>Yt.checkUpdates(),children:"检查更新 · 1.13.3"})
                      ]}),
                      f.jsx(Jy,{label:"自动检查更新",checked:!!m.settings.autoUpdate,disabled:E,onChange:(v)=>et({autoUpdate:v})})
                    ]
                  }),
                  f.jsx(Tools.Settings,{enabled:m.settings.semantic}),
                  f.jsx(More.General, { s: m.settings, save: et }),
                  f.jsx(Gy, {
                    state: m,
                    saved: async () => {
                      await M({});
                    },
                  }),
                  f.jsxs("div", {
                    className: "setting-row",
                    children: [
                      f.jsxs("div", {
                        children: [
                          f.jsx("strong", { children: "登录时启动 Flow Paste" }),
                          f.jsx("p", { children: "登录 Windows 后在后台运行" }),
                        ],
                      }),
                      f.jsx(Jy, {
                        label: "登录时启动",
                        checked: m.settings.launchAtLogin,
                        disabled: E,
                        onChange: (X) => {
                          et({ launchAtLogin: X });
                        },
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "info-box",
                    children: [
                      f.jsx(hy, { size: 19 }),
                      f.jsxs("div", {
                        children: [
                          f.jsx("strong", { children: "全键盘操作" }),
                          f.jsxs("p", {
                            children: [
                              "Ctrl+1–9 快速粘贴 · 空格预览",
                              f.jsx("br", {}),
                              "Shift+Enter 纯文本 · Esc 返回原应用",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "service-status",
                    children: [
                      f.jsx("span", { className: `status-dot ${m.bridgeReady ? "" : "pause-dot"}` }),
                      m.bridgeReady ? "Windows 系统服务已连接" : "系统服务恢复中，可先复制后手动粘贴",
                    ],
                  }),
                ],
              }),
            d === "appearance" &&
              f.jsxs(f.Fragment, {
                children: [
                  f.jsx("div", {
                    className: "theme-options",
                    children: [
                      { id: "stone", label: "岩灰" },
                      { id: "light", label: "暖纸", icon: Dh },
                      { id: "dark", label: "夜墨", icon: by },
                      { id: "system", label: "跟随系统", icon: gy },
                      { id: "courier", label: "暴走信使" },
                      { id: "orbit", label: "记忆星轨" },
                    ].map((X) =>
                      f.jsxs(
                        "button",
                        {
                          "aria-pressed": m.settings.theme === X.id,
                          className: `theme-choice ${m.settings.theme === X.id ? "chosen" : ""}`,
                          onClick: () => {
                            et({ theme: X.id });
                          },
                          children: [
                            f.jsxs("div", {
                              className: `theme-preview ${X.id}`,
                              children: [f.jsx("i", {}), f.jsx("i", {}), f.jsx("i", {})],
                            }),
                            f.jsxs("span", {
                              children: [
                                X.icon && f.jsx(X.icon, { size: 14 }),
                                X.label,
                                m.settings.theme === X.id && f.jsx(Dn, { size: 13 }),
                              ],
                            }),
                          ],
                        },
                        X.id,
                      ),
                    ),
                  }),
                  f.jsxs("div",{className:"setting-row browse-picker",children:[
                    f.jsxs("div",{children:[f.jsx("strong",{children:"浏览方式"}),f.jsx("p",{children:"卡片看全貌，紧凑看摘要，列表只看一行。"})]}),
                    f.jsx("div",{role:"group","aria-label":"浏览方式",className:"browse-options",
                      children:[["cards","卡片"],["compact","紧凑"],["list","列表"]].map(([id,label])=>
                        f.jsx("button",{type:"button","aria-pressed":m.settings.browseMode===id,disabled:E,
                          onClick:()=>et({browseMode:id}),children:label},id))})
                  ]}),
                  f.jsx(More.Look, { s: m.settings, save: et }),
                  f.jsxs("div", {
                    className: "info-box",
                    children: [
                      f.jsx(qh, { size: 20 }),
                      f.jsxs("div", {
                        children: [
                          f.jsx("strong", { children: "底部面板高度" }),
                          f.jsxs("p", {
                            children: [
                              "拖动面板上方的把手调整高度。",
                              f.jsx("br", {}),
                              "面板缩小时自动调整排版。动效遵循系统“减少动画”偏好。",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            d === "storage" &&
              f.jsxs(f.Fragment, {
                children: [
                  f.jsx(DataTransferPanel, {}),
                  f.jsxs("div", {
                    className: "storage-card",
                    children: [
                      f.jsx("span", { children: "当前历史占用" }),
                      f.jsxs("strong", {
                        children: [
                          sc(m.stats.bytes),
                          f.jsxs("small", { children: [" / ", sc(m.settings.maxBytes)] }),
                        ],
                      }),
                      f.jsx("div", {
                        className: "storage-bar",
                        children: f.jsx("i", {
                          style: {
                            clipPath: `inset(0 ${100 - Math.max(1, Math.min(100, (m.stats.bytes / m.settings.maxBytes) * 100))}% 0 0 round 3px)`,
                          },
                        }),
                      }),
                      f.jsxs("span", {
                        children: [
                          m.stats.count.toLocaleString(),
                          " 条记录 · ",
                          m.tagGroups.length,
                          " 个标签",
                        ],
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "setting-row",
                    children: [
                      f.jsx("div", { children: f.jsx("strong", { children: "普通历史保留" }) }),
                      f.jsxs("select", {
                        value: m.settings.retentionDays,
                        onChange: (X) => {
                          et({ retentionDays: Number(X.target.value) });
                        },
                        children: [
                          f.jsx("option", { value: "7", children: "7 天" }),
                          f.jsx("option", { value: "30", children: "30 天" }),
                          f.jsx("option", { value: "90", children: "90 天" }),
                          f.jsx("option", { value: "0", children: "永久" }),
                        ],
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "setting-row",
                    children: [
                      f.jsx("div", { children: f.jsx("strong", { children: "存储空间上限" }) }),
                      f.jsx("select", {
                        value: m.settings.maxBytes,
                        onChange: (X) => {
                          et({ maxBytes: Number(X.target.value) });
                        },
                        children: [0.25, 0.5, 1, 2, 5, 10].map((X) =>
                          f.jsxs("option", { value: X * 1024 ** 3, children: [X, " GB"] }, X),
                        ),
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "setting-row",
                    children: [
                      f.jsxs("div", {
                        children: [
                          f.jsx("strong", { children: "清理普通历史" }),
                          f.jsx("p", { children: "保留所有常用内容" }),
                        ],
                      }),
                      f.jsx("button", {
                        className: "text-button danger",
                        onClick: async () => {
                          if (!P) {
                            C(!0);
                            return;
                          }
                          try {
                            await p(), C(!1);
                          } catch (X) {
                            Y(String(X));
                          }
                        },
                        children: P ? "确认清理？" : "清理历史",
                      }),
                    ],
                  }),
                ],
              }),
            d === "privacy" &&
              f.jsxs(f.Fragment, {
                children: [
                  f.jsxs("div", {
                    className: "privacy-banner",
                    children: [
                      f.jsx($s, { size: 24 }),
                      f.jsxs("div", {
                        children: [
                          f.jsx("strong", { children: "复制的内容，留在你手中。" }),
                          f.jsx("p", { children: "没有账号、云同步或内容上传。" }),
                        ],
                      }),
                    ],
                  }),
                  f.jsxs("label", {
                    className: "form-label",
                    children: [
                      "不记录这些应用",
                      f.jsx("textarea", {
                        className: "exclude-editor",
                        "aria-label": "排除应用",
                        value: K,
                        onChange: (X) => F(X.target.value),
                        placeholder: `每行填写一个进程名，例如：
1Password.exe
KeePass.exe`,
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "privacy-actions",
                    children: [
                      f.jsx("p", {
                        className: "muted",
                        children: "按进程名或完整路径匹配。暂停记录可从面板或托盘随时开启。",
                      }),
                      f.jsx("button", {
                        className: "secondary-button",
                        onClick: () => {
                          et({
                            excludedApps: K.split(
                              `
`,
                            )
                              .map((X) => X.trim())
                              .filter(Boolean),
                          });
                        },
                        children: "保存排除列表",
                      }),
                    ],
                  }),
                  f.jsx("p", {
                    className: "privacy-footnote",
                    children:
                      "明确标记不允许历史采集的内容会被跳过；无法保证识别所有密码或敏感内容。数据存于当前 Windows 用户的应用数据目录。",
                  }),
                ],
              }),
            ht && f.jsx("p", { className: "form-error", role: "alert", children: ht }),
          ],
        },
        d,
      ),
    ],
  });
}
function Jy({ checked: m, onChange: M, label: p, disabled: d }) {
  return f.jsx("button", {
    className: `toggle ${m ? "on" : ""}`,
    role: "switch",
    "aria-label": p,
    "aria-checked": m,
    disabled: d,
    onClick: () => M(!m),
    children: f.jsx("i", {}),
  });
}
Gm.createRoot(document.getElementById("root")).render(f.jsx(Vy, {}));
