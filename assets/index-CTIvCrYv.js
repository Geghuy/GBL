var yv=Object.defineProperty;var xv=(t,e,n)=>e in t?yv(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var W=(t,e,n)=>xv(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();function vv(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var DC={exports:{}},Vu={},wC={exports:{}},Ce={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ia=Symbol.for("react.element"),Dv=Symbol.for("react.portal"),wv=Symbol.for("react.fragment"),_v=Symbol.for("react.strict_mode"),bv=Symbol.for("react.profiler"),Tv=Symbol.for("react.provider"),Iv=Symbol.for("react.context"),Sv=Symbol.for("react.forward_ref"),Fv=Symbol.for("react.suspense"),Av=Symbol.for("react.memo"),Rv=Symbol.for("react.lazy"),Rf=Symbol.iterator;function Nv(t){return t===null||typeof t!="object"?null:(t=Rf&&t[Rf]||t["@@iterator"],typeof t=="function"?t:null)}var _C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},bC=Object.assign,TC={};function ks(t,e,n){this.props=t,this.context=e,this.refs=TC,this.updater=n||_C}ks.prototype.isReactComponent={};ks.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ks.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function IC(){}IC.prototype=ks.prototype;function Kh(t,e,n){this.props=t,this.context=e,this.refs=TC,this.updater=n||_C}var Wh=Kh.prototype=new IC;Wh.constructor=Kh;bC(Wh,ks.prototype);Wh.isPureReactComponent=!0;var Nf=Array.isArray,SC=Object.prototype.hasOwnProperty,Qh={current:null},FC={key:!0,ref:!0,__self:!0,__source:!0};function AC(t,e,n){var r,i={},s=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)SC.call(e,r)&&!FC.hasOwnProperty(r)&&(i[r]=e[r]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var c=Array(a),B=0;B<a;B++)c[B]=arguments[B+2];i.children=c}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);return{$$typeof:Ia,type:t,key:s,ref:o,props:i,_owner:Qh.current}}function Pv(t,e){return{$$typeof:Ia,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Yh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ia}function kv(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Pf=/\/+/g;function Gc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?kv(""+t.key):e.toString(36)}function Al(t,e,n,r,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ia:case Dv:o=!0}}if(o)return o=t,i=i(o),t=r===""?"."+Gc(o,0):r,Nf(i)?(n="",t!=null&&(n=t.replace(Pf,"$&/")+"/"),Al(i,e,n,"",function(B){return B})):i!=null&&(Yh(i)&&(i=Pv(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(Pf,"$&/")+"/")+t)),e.push(i)),1;if(o=0,r=r===""?".":r+":",Nf(t))for(var a=0;a<t.length;a++){s=t[a];var c=r+Gc(s,a);o+=Al(s,e,n,c,i)}else if(c=Nv(t),typeof c=="function")for(t=c.call(t),a=0;!(s=t.next()).done;)s=s.value,c=r+Gc(s,a++),o+=Al(s,e,n,c,i);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function nl(t,e,n){if(t==null)return t;var r=[],i=0;return Al(t,r,"","",function(s){return e.call(n,s,i++)}),r}function Lv(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Nt={current:null},Rl={transition:null},Ov={ReactCurrentDispatcher:Nt,ReactCurrentBatchConfig:Rl,ReactCurrentOwner:Qh};function RC(){throw Error("act(...) is not supported in production builds of React.")}Ce.Children={map:nl,forEach:function(t,e,n){nl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return nl(t,function(){e++}),e},toArray:function(t){return nl(t,function(e){return e})||[]},only:function(t){if(!Yh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ce.Component=ks;Ce.Fragment=wv;Ce.Profiler=bv;Ce.PureComponent=Kh;Ce.StrictMode=_v;Ce.Suspense=Fv;Ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ov;Ce.act=RC;Ce.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=bC({},t.props),i=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Qh.current),e.key!==void 0&&(i=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(c in e)SC.call(e,c)&&!FC.hasOwnProperty(c)&&(r[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){a=Array(c);for(var B=0;B<c;B++)a[B]=arguments[B+2];r.children=a}return{$$typeof:Ia,type:t.type,key:i,ref:s,props:r,_owner:o}};Ce.createContext=function(t){return t={$$typeof:Iv,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Tv,_context:t},t.Consumer=t};Ce.createElement=AC;Ce.createFactory=function(t){var e=AC.bind(null,t);return e.type=t,e};Ce.createRef=function(){return{current:null}};Ce.forwardRef=function(t){return{$$typeof:Sv,render:t}};Ce.isValidElement=Yh;Ce.lazy=function(t){return{$$typeof:Rv,_payload:{_status:-1,_result:t},_init:Lv}};Ce.memo=function(t,e){return{$$typeof:Av,type:t,compare:e===void 0?null:e}};Ce.startTransition=function(t){var e=Rl.transition;Rl.transition={};try{t()}finally{Rl.transition=e}};Ce.unstable_act=RC;Ce.useCallback=function(t,e){return Nt.current.useCallback(t,e)};Ce.useContext=function(t){return Nt.current.useContext(t)};Ce.useDebugValue=function(){};Ce.useDeferredValue=function(t){return Nt.current.useDeferredValue(t)};Ce.useEffect=function(t,e){return Nt.current.useEffect(t,e)};Ce.useId=function(){return Nt.current.useId()};Ce.useImperativeHandle=function(t,e,n){return Nt.current.useImperativeHandle(t,e,n)};Ce.useInsertionEffect=function(t,e){return Nt.current.useInsertionEffect(t,e)};Ce.useLayoutEffect=function(t,e){return Nt.current.useLayoutEffect(t,e)};Ce.useMemo=function(t,e){return Nt.current.useMemo(t,e)};Ce.useReducer=function(t,e,n){return Nt.current.useReducer(t,e,n)};Ce.useRef=function(t){return Nt.current.useRef(t)};Ce.useState=function(t){return Nt.current.useState(t)};Ce.useSyncExternalStore=function(t,e,n){return Nt.current.useSyncExternalStore(t,e,n)};Ce.useTransition=function(){return Nt.current.useTransition()};Ce.version="18.3.1";wC.exports=Ce;var ie=wC.exports;const jv=vv(ie);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vv=ie,Mv=Symbol.for("react.element"),Gv=Symbol.for("react.fragment"),Hv=Object.prototype.hasOwnProperty,Uv=Vv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,zv={key:!0,ref:!0,__self:!0,__source:!0};function NC(t,e,n){var r,i={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)Hv.call(e,r)&&!zv.hasOwnProperty(r)&&(i[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)i[r]===void 0&&(i[r]=e[r]);return{$$typeof:Mv,type:t,key:s,ref:o,props:i,_owner:Uv.current}}Vu.Fragment=Gv;Vu.jsx=NC;Vu.jsxs=NC;DC.exports=Vu;var l=DC.exports,SB={},PC={exports:{}},ln={},kC={exports:{}},LC={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(Z,q){var se=Z.length;Z.push(q);e:for(;0<se;){var de=se-1>>>1,_e=Z[de];if(0<i(_e,q))Z[de]=q,Z[se]=_e,se=de;else break e}}function n(Z){return Z.length===0?null:Z[0]}function r(Z){if(Z.length===0)return null;var q=Z[0],se=Z.pop();if(se!==q){Z[0]=se;e:for(var de=0,_e=Z.length,hr=_e>>>1;de<hr;){var Lt=2*(de+1)-1,ii=Z[Lt],yn=Lt+1,dr=Z[yn];if(0>i(ii,se))yn<_e&&0>i(dr,ii)?(Z[de]=dr,Z[yn]=se,de=yn):(Z[de]=ii,Z[Lt]=se,de=Lt);else if(yn<_e&&0>i(dr,se))Z[de]=dr,Z[yn]=se,de=yn;else break e}}return q}function i(Z,q){var se=Z.sortIndex-q.sortIndex;return se!==0?se:Z.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var c=[],B=[],h=1,p=null,g=3,m=!1,D=!1,N=!1,M=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(Z){for(var q=n(B);q!==null;){if(q.callback===null)r(B);else if(q.startTime<=Z)r(B),q.sortIndex=q.expirationTime,e(c,q);else break;q=n(B)}}function G(Z){if(N=!1,A(Z),!D)if(n(c)!==null)D=!0,Fn(J);else{var q=n(B);q!==null&&kt(G,q.startTime-Z)}}function J(Z,q){D=!1,N&&(N=!1,T(E),E=-1),m=!0;var se=g;try{for(A(q),p=n(c);p!==null&&(!(p.expirationTime>q)||Z&&!S());){var de=p.callback;if(typeof de=="function"){p.callback=null,g=p.priorityLevel;var _e=de(p.expirationTime<=q);q=t.unstable_now(),typeof _e=="function"?p.callback=_e:p===n(c)&&r(c),A(q)}else r(c);p=n(c)}if(p!==null)var hr=!0;else{var Lt=n(B);Lt!==null&&kt(G,Lt.startTime-q),hr=!1}return hr}finally{p=null,g=se,m=!1}}var Y=!1,x=null,E=-1,_=5,I=-1;function S(){return!(t.unstable_now()-I<_)}function P(){if(x!==null){var Z=t.unstable_now();I=Z;var q=!0;try{q=x(!0,Z)}finally{q?y():(Y=!1,x=null)}}else Y=!1}var y;if(typeof v=="function")y=function(){v(P)};else if(typeof MessageChannel<"u"){var be=new MessageChannel,Qe=be.port2;be.port1.onmessage=P,y=function(){Qe.postMessage(null)}}else y=function(){M(P,0)};function Fn(Z){x=Z,Y||(Y=!0,y())}function kt(Z,q){E=M(function(){Z(t.unstable_now())},q)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(Z){Z.callback=null},t.unstable_continueExecution=function(){D||m||(D=!0,Fn(J))},t.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_=0<Z?Math.floor(1e3/Z):5},t.unstable_getCurrentPriorityLevel=function(){return g},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(Z){switch(g){case 1:case 2:case 3:var q=3;break;default:q=g}var se=g;g=q;try{return Z()}finally{g=se}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(Z,q){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var se=g;g=Z;try{return q()}finally{g=se}},t.unstable_scheduleCallback=function(Z,q,se){var de=t.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?de+se:de):se=de,Z){case 1:var _e=-1;break;case 2:_e=250;break;case 5:_e=1073741823;break;case 4:_e=1e4;break;default:_e=5e3}return _e=se+_e,Z={id:h++,callback:q,priorityLevel:Z,startTime:se,expirationTime:_e,sortIndex:-1},se>de?(Z.sortIndex=se,e(B,Z),n(c)===null&&Z===n(B)&&(N?(T(E),E=-1):N=!0,kt(G,se-de))):(Z.sortIndex=_e,e(c,Z),D||m||(D=!0,Fn(J))),Z},t.unstable_shouldYield=S,t.unstable_wrapCallback=function(Z){var q=g;return function(){var se=g;g=q;try{return Z.apply(this,arguments)}finally{g=se}}}})(LC);kC.exports=LC;var Jv=kC.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv=ie,an=Jv;function K(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var OC=new Set,zo={};function Pi(t,e){xs(t,e),xs(t+"Capture",e)}function xs(t,e){for(zo[t]=e,t=0;t<e.length;t++)OC.add(e[t])}var ir=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),FB=Object.prototype.hasOwnProperty,Kv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,kf={},Lf={};function Wv(t){return FB.call(Lf,t)?!0:FB.call(kf,t)?!1:Kv.test(t)?Lf[t]=!0:(kf[t]=!0,!1)}function Qv(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Yv(t,e,n,r){if(e===null||typeof e>"u"||Qv(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Pt(t,e,n,r,i,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var mt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){mt[t]=new Pt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];mt[e]=new Pt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){mt[t]=new Pt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){mt[t]=new Pt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){mt[t]=new Pt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){mt[t]=new Pt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){mt[t]=new Pt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){mt[t]=new Pt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){mt[t]=new Pt(t,5,!1,t.toLowerCase(),null,!1,!1)});var $h=/[\-:]([a-z])/g;function Xh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace($h,Xh);mt[e]=new Pt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace($h,Xh);mt[e]=new Pt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace($h,Xh);mt[e]=new Pt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){mt[t]=new Pt(t,1,!1,t.toLowerCase(),null,!1,!1)});mt.xlinkHref=new Pt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){mt[t]=new Pt(t,1,!1,t.toLowerCase(),null,!0,!0)});function Zh(t,e,n,r){var i=mt.hasOwnProperty(e)?mt[e]:null;(i!==null?i.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Yv(e,n,i,r)&&(n=null),r||i===null?Wv(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):i.mustUseProperty?t[i.propertyName]=n===null?i.type===3?!1:"":n:(e=i.attributeName,r=i.attributeNamespace,n===null?t.removeAttribute(e):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var Br=qv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,rl=Symbol.for("react.element"),Zi=Symbol.for("react.portal"),es=Symbol.for("react.fragment"),ed=Symbol.for("react.strict_mode"),AB=Symbol.for("react.profiler"),jC=Symbol.for("react.provider"),VC=Symbol.for("react.context"),td=Symbol.for("react.forward_ref"),RB=Symbol.for("react.suspense"),NB=Symbol.for("react.suspense_list"),nd=Symbol.for("react.memo"),wr=Symbol.for("react.lazy"),MC=Symbol.for("react.offscreen"),Of=Symbol.iterator;function lo(t){return t===null||typeof t!="object"?null:(t=Of&&t[Of]||t["@@iterator"],typeof t=="function"?t:null)}var Je=Object.assign,Hc;function Eo(t){if(Hc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Hc=e&&e[1]||""}return`
`+Hc+t}var Uc=!1;function zc(t,e){if(!t||Uc)return"";Uc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(B){var r=B}Reflect.construct(t,[],e)}else{try{e.call()}catch(B){r=B}t.call(e.prototype)}else{try{throw Error()}catch(B){r=B}t()}}catch(B){if(B&&r&&typeof B.stack=="string"){for(var i=B.stack.split(`
`),s=r.stack.split(`
`),o=i.length-1,a=s.length-1;1<=o&&0<=a&&i[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(i[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||i[o]!==s[a]){var c=`
`+i[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=a);break}}}finally{Uc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Eo(t):""}function $v(t){switch(t.tag){case 5:return Eo(t.type);case 16:return Eo("Lazy");case 13:return Eo("Suspense");case 19:return Eo("SuspenseList");case 0:case 2:case 15:return t=zc(t.type,!1),t;case 11:return t=zc(t.type.render,!1),t;case 1:return t=zc(t.type,!0),t;default:return""}}function PB(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case es:return"Fragment";case Zi:return"Portal";case AB:return"Profiler";case ed:return"StrictMode";case RB:return"Suspense";case NB:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case VC:return(t.displayName||"Context")+".Consumer";case jC:return(t._context.displayName||"Context")+".Provider";case td:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case nd:return e=t.displayName||null,e!==null?e:PB(t.type)||"Memo";case wr:e=t._payload,t=t._init;try{return PB(t(e))}catch{}}return null}function Xv(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return PB(e);case 8:return e===ed?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function zr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function GC(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Zv(t){var e=GC(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function il(t){t._valueTracker||(t._valueTracker=Zv(t))}function HC(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=GC(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Ql(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function kB(t,e){var n=e.checked;return Je({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function jf(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=zr(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function UC(t,e){e=e.checked,e!=null&&Zh(t,"checked",e,!1)}function LB(t,e){UC(t,e);var n=zr(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?OB(t,e.type,n):e.hasOwnProperty("defaultValue")&&OB(t,e.type,zr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Vf(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function OB(t,e,n){(e!=="number"||Ql(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var yo=Array.isArray;function Bs(t,e,n,r){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&r&&(t[n].defaultSelected=!0)}else{for(n=""+zr(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,r&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function jB(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(K(91));return Je({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Mf(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(K(92));if(yo(n)){if(1<n.length)throw Error(K(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:zr(n)}}function zC(t,e){var n=zr(e.value),r=zr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function Gf(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function JC(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function VB(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?JC(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var sl,qC=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,i){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,i)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(sl=sl||document.createElement("div"),sl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=sl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Jo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var To={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},e1=["Webkit","ms","Moz","O"];Object.keys(To).forEach(function(t){e1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),To[e]=To[t]})});function KC(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||To.hasOwnProperty(t)&&To[t]?(""+e).trim():e+"px"}function WC(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=KC(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,i):t[n]=i}}var t1=Je({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function MB(t,e){if(e){if(t1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(K(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(K(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(K(61))}if(e.style!=null&&typeof e.style!="object")throw Error(K(62))}}function GB(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var HB=null;function rd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var UB=null,hs=null,ds=null;function Hf(t){if(t=Aa(t)){if(typeof UB!="function")throw Error(K(280));var e=t.stateNode;e&&(e=zu(e),UB(t.stateNode,t.type,e))}}function QC(t){hs?ds?ds.push(t):ds=[t]:hs=t}function YC(){if(hs){var t=hs,e=ds;if(ds=hs=null,Hf(t),e)for(t=0;t<e.length;t++)Hf(e[t])}}function $C(t,e){return t(e)}function XC(){}var Jc=!1;function ZC(t,e,n){if(Jc)return t(e,n);Jc=!0;try{return $C(t,e,n)}finally{Jc=!1,(hs!==null||ds!==null)&&(XC(),YC())}}function qo(t,e){var n=t.stateNode;if(n===null)return null;var r=zu(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(K(231,e,typeof n));return n}var zB=!1;if(ir)try{var uo={};Object.defineProperty(uo,"passive",{get:function(){zB=!0}}),window.addEventListener("test",uo,uo),window.removeEventListener("test",uo,uo)}catch{zB=!1}function n1(t,e,n,r,i,s,o,a,c){var B=Array.prototype.slice.call(arguments,3);try{e.apply(n,B)}catch(h){this.onError(h)}}var Io=!1,Yl=null,$l=!1,JB=null,r1={onError:function(t){Io=!0,Yl=t}};function i1(t,e,n,r,i,s,o,a,c){Io=!1,Yl=null,n1.apply(r1,arguments)}function s1(t,e,n,r,i,s,o,a,c){if(i1.apply(this,arguments),Io){if(Io){var B=Yl;Io=!1,Yl=null}else throw Error(K(198));$l||($l=!0,JB=B)}}function ki(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function e0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Uf(t){if(ki(t)!==t)throw Error(K(188))}function o1(t){var e=t.alternate;if(!e){if(e=ki(t),e===null)throw Error(K(188));return e!==t?null:t}for(var n=t,r=e;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return Uf(i),t;if(s===r)return Uf(i),e;s=s.sibling}throw Error(K(188))}if(n.return!==r.return)n=i,r=s;else{for(var o=!1,a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o)throw Error(K(189))}}if(n.alternate!==r)throw Error(K(190))}if(n.tag!==3)throw Error(K(188));return n.stateNode.current===n?t:e}function t0(t){return t=o1(t),t!==null?n0(t):null}function n0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=n0(t);if(e!==null)return e;t=t.sibling}return null}var r0=an.unstable_scheduleCallback,zf=an.unstable_cancelCallback,a1=an.unstable_shouldYield,l1=an.unstable_requestPaint,We=an.unstable_now,u1=an.unstable_getCurrentPriorityLevel,id=an.unstable_ImmediatePriority,i0=an.unstable_UserBlockingPriority,Xl=an.unstable_NormalPriority,c1=an.unstable_LowPriority,s0=an.unstable_IdlePriority,Mu=null,Vn=null;function B1(t){if(Vn&&typeof Vn.onCommitFiberRoot=="function")try{Vn.onCommitFiberRoot(Mu,t,void 0,(t.current.flags&128)===128)}catch{}}var bn=Math.clz32?Math.clz32:p1,h1=Math.log,d1=Math.LN2;function p1(t){return t>>>=0,t===0?32:31-(h1(t)/d1|0)|0}var ol=64,al=4194304;function xo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Zl(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~i;a!==0?r=xo(a):(s&=o,s!==0&&(r=xo(s)))}else o=n&~i,o!==0?r=xo(o):s!==0&&(r=xo(s));if(r===0)return 0;if(e!==0&&e!==r&&!(e&i)&&(i=r&-r,s=e&-e,i>=s||i===16&&(s&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-bn(e),i=1<<n,r|=t[n],e&=~i;return r}function f1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function g1(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-bn(s),a=1<<o,c=i[o];c===-1?(!(a&n)||a&r)&&(i[o]=f1(a,e)):c<=e&&(t.expiredLanes|=a),s&=~a}}function qB(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function o0(){var t=ol;return ol<<=1,!(ol&4194240)&&(ol=64),t}function qc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Sa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-bn(e),t[e]=n}function m1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var i=31-bn(n),s=1<<i;e[i]=0,r[i]=-1,t[i]=-1,n&=~s}}function sd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-bn(n),i=1<<r;i&e|t[r]&e&&(t[r]|=e),n&=~i}}var Ie=0;function a0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var l0,od,u0,c0,B0,KB=!1,ll=[],Rr=null,Nr=null,Pr=null,Ko=new Map,Wo=new Map,br=[],C1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jf(t,e){switch(t){case"focusin":case"focusout":Rr=null;break;case"dragenter":case"dragleave":Nr=null;break;case"mouseover":case"mouseout":Pr=null;break;case"pointerover":case"pointerout":Ko.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wo.delete(e.pointerId)}}function co(t,e,n,r,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Aa(e),e!==null&&od(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function E1(t,e,n,r,i){switch(e){case"focusin":return Rr=co(Rr,t,e,n,r,i),!0;case"dragenter":return Nr=co(Nr,t,e,n,r,i),!0;case"mouseover":return Pr=co(Pr,t,e,n,r,i),!0;case"pointerover":var s=i.pointerId;return Ko.set(s,co(Ko.get(s)||null,t,e,n,r,i)),!0;case"gotpointercapture":return s=i.pointerId,Wo.set(s,co(Wo.get(s)||null,t,e,n,r,i)),!0}return!1}function h0(t){var e=fi(t.target);if(e!==null){var n=ki(e);if(n!==null){if(e=n.tag,e===13){if(e=e0(n),e!==null){t.blockedOn=e,B0(t.priority,function(){u0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Nl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=WB(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);HB=r,n.target.dispatchEvent(r),HB=null}else return e=Aa(n),e!==null&&od(e),t.blockedOn=n,!1;e.shift()}return!0}function qf(t,e,n){Nl(t)&&n.delete(e)}function y1(){KB=!1,Rr!==null&&Nl(Rr)&&(Rr=null),Nr!==null&&Nl(Nr)&&(Nr=null),Pr!==null&&Nl(Pr)&&(Pr=null),Ko.forEach(qf),Wo.forEach(qf)}function Bo(t,e){t.blockedOn===e&&(t.blockedOn=null,KB||(KB=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,y1)))}function Qo(t){function e(i){return Bo(i,t)}if(0<ll.length){Bo(ll[0],t);for(var n=1;n<ll.length;n++){var r=ll[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Rr!==null&&Bo(Rr,t),Nr!==null&&Bo(Nr,t),Pr!==null&&Bo(Pr,t),Ko.forEach(e),Wo.forEach(e),n=0;n<br.length;n++)r=br[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<br.length&&(n=br[0],n.blockedOn===null);)h0(n),n.blockedOn===null&&br.shift()}var ps=Br.ReactCurrentBatchConfig,eu=!0;function x1(t,e,n,r){var i=Ie,s=ps.transition;ps.transition=null;try{Ie=1,ad(t,e,n,r)}finally{Ie=i,ps.transition=s}}function v1(t,e,n,r){var i=Ie,s=ps.transition;ps.transition=null;try{Ie=4,ad(t,e,n,r)}finally{Ie=i,ps.transition=s}}function ad(t,e,n,r){if(eu){var i=WB(t,e,n,r);if(i===null)nB(t,e,r,tu,n),Jf(t,r);else if(E1(i,t,e,n,r))r.stopPropagation();else if(Jf(t,r),e&4&&-1<C1.indexOf(t)){for(;i!==null;){var s=Aa(i);if(s!==null&&l0(s),s=WB(t,e,n,r),s===null&&nB(t,e,r,tu,n),s===i)break;i=s}i!==null&&r.stopPropagation()}else nB(t,e,r,null,n)}}var tu=null;function WB(t,e,n,r){if(tu=null,t=rd(r),t=fi(t),t!==null)if(e=ki(t),e===null)t=null;else if(n=e.tag,n===13){if(t=e0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return tu=t,null}function d0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(u1()){case id:return 1;case i0:return 4;case Xl:case c1:return 16;case s0:return 536870912;default:return 16}default:return 16}}var Sr=null,ld=null,Pl=null;function p0(){if(Pl)return Pl;var t,e=ld,n=e.length,r,i="value"in Sr?Sr.value:Sr.textContent,s=i.length;for(t=0;t<n&&e[t]===i[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===i[s-r];r++);return Pl=i.slice(t,1<r?1-r:void 0)}function kl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ul(){return!0}function Kf(){return!1}function un(t){function e(n,r,i,s,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ul:Kf,this.isPropagationStopped=Kf,this}return Je(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ul)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ul)},persist:function(){},isPersistent:ul}),e}var Ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ud=un(Ls),Fa=Je({},Ls,{view:0,detail:0}),D1=un(Fa),Kc,Wc,ho,Gu=Je({},Fa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ho&&(ho&&t.type==="mousemove"?(Kc=t.screenX-ho.screenX,Wc=t.screenY-ho.screenY):Wc=Kc=0,ho=t),Kc)},movementY:function(t){return"movementY"in t?t.movementY:Wc}}),Wf=un(Gu),w1=Je({},Gu,{dataTransfer:0}),_1=un(w1),b1=Je({},Fa,{relatedTarget:0}),Qc=un(b1),T1=Je({},Ls,{animationName:0,elapsedTime:0,pseudoElement:0}),I1=un(T1),S1=Je({},Ls,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),F1=un(S1),A1=Je({},Ls,{data:0}),Qf=un(A1),R1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},N1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},P1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function k1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=P1[t])?!!e[t]:!1}function cd(){return k1}var L1=Je({},Fa,{key:function(t){if(t.key){var e=R1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?N1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cd,charCode:function(t){return t.type==="keypress"?kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),O1=un(L1),j1=Je({},Gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yf=un(j1),V1=Je({},Fa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cd}),M1=un(V1),G1=Je({},Ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),H1=un(G1),U1=Je({},Gu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),z1=un(U1),J1=[9,13,27,32],Bd=ir&&"CompositionEvent"in window,So=null;ir&&"documentMode"in document&&(So=document.documentMode);var q1=ir&&"TextEvent"in window&&!So,f0=ir&&(!Bd||So&&8<So&&11>=So),$f=" ",Xf=!1;function g0(t,e){switch(t){case"keyup":return J1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function m0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ts=!1;function K1(t,e){switch(t){case"compositionend":return m0(e);case"keypress":return e.which!==32?null:(Xf=!0,$f);case"textInput":return t=e.data,t===$f&&Xf?null:t;default:return null}}function W1(t,e){if(ts)return t==="compositionend"||!Bd&&g0(t,e)?(t=p0(),Pl=ld=Sr=null,ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return f0&&e.locale!=="ko"?null:e.data;default:return null}}var Q1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Q1[t.type]:e==="textarea"}function C0(t,e,n,r){QC(r),e=nu(e,"onChange"),0<e.length&&(n=new ud("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var Fo=null,Yo=null;function Y1(t){S0(t,0)}function Hu(t){var e=is(t);if(HC(e))return t}function $1(t,e){if(t==="change")return e}var E0=!1;if(ir){var Yc;if(ir){var $c="oninput"in document;if(!$c){var eg=document.createElement("div");eg.setAttribute("oninput","return;"),$c=typeof eg.oninput=="function"}Yc=$c}else Yc=!1;E0=Yc&&(!document.documentMode||9<document.documentMode)}function tg(){Fo&&(Fo.detachEvent("onpropertychange",y0),Yo=Fo=null)}function y0(t){if(t.propertyName==="value"&&Hu(Yo)){var e=[];C0(e,Yo,t,rd(t)),ZC(Y1,e)}}function X1(t,e,n){t==="focusin"?(tg(),Fo=e,Yo=n,Fo.attachEvent("onpropertychange",y0)):t==="focusout"&&tg()}function Z1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Hu(Yo)}function eD(t,e){if(t==="click")return Hu(e)}function tD(t,e){if(t==="input"||t==="change")return Hu(e)}function nD(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var In=typeof Object.is=="function"?Object.is:nD;function $o(t,e){if(In(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!FB.call(e,i)||!In(t[i],e[i]))return!1}return!0}function ng(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rg(t,e){var n=ng(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ng(n)}}function x0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?x0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function v0(){for(var t=window,e=Ql();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ql(t.document)}return e}function hd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function rD(t){var e=v0(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&x0(n.ownerDocument.documentElement,n)){if(r!==null&&hd(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var i=n.textContent.length,s=Math.min(r.start,i);r=r.end===void 0?s:Math.min(r.end,i),!t.extend&&s>r&&(i=r,r=s,s=i),i=rg(n,s);var o=rg(n,r);i&&o&&(t.rangeCount!==1||t.anchorNode!==i.node||t.anchorOffset!==i.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(i.node,i.offset),t.removeAllRanges(),s>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var iD=ir&&"documentMode"in document&&11>=document.documentMode,ns=null,QB=null,Ao=null,YB=!1;function ig(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;YB||ns==null||ns!==Ql(r)||(r=ns,"selectionStart"in r&&hd(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ao&&$o(Ao,r)||(Ao=r,r=nu(QB,"onSelect"),0<r.length&&(e=new ud("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=ns)))}function cl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var rs={animationend:cl("Animation","AnimationEnd"),animationiteration:cl("Animation","AnimationIteration"),animationstart:cl("Animation","AnimationStart"),transitionend:cl("Transition","TransitionEnd")},Xc={},D0={};ir&&(D0=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function Uu(t){if(Xc[t])return Xc[t];if(!rs[t])return t;var e=rs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in D0)return Xc[t]=e[n];return t}var w0=Uu("animationend"),_0=Uu("animationiteration"),b0=Uu("animationstart"),T0=Uu("transitionend"),I0=new Map,sg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ti(t,e){I0.set(t,e),Pi(e,[t])}for(var Zc=0;Zc<sg.length;Zc++){var eB=sg[Zc],sD=eB.toLowerCase(),oD=eB[0].toUpperCase()+eB.slice(1);ti(sD,"on"+oD)}ti(w0,"onAnimationEnd");ti(_0,"onAnimationIteration");ti(b0,"onAnimationStart");ti("dblclick","onDoubleClick");ti("focusin","onFocus");ti("focusout","onBlur");ti(T0,"onTransitionEnd");xs("onMouseEnter",["mouseout","mouseover"]);xs("onMouseLeave",["mouseout","mouseover"]);xs("onPointerEnter",["pointerout","pointerover"]);xs("onPointerLeave",["pointerout","pointerover"]);Pi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Pi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Pi("onBeforeInput",["compositionend","keypress","textInput","paste"]);Pi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Pi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Pi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aD=new Set("cancel close invalid load scroll toggle".split(" ").concat(vo));function og(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,s1(r,e,void 0,t),t.currentTarget=null}function S0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],i=r.event;r=r.listeners;e:{var s=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],c=a.instance,B=a.currentTarget;if(a=a.listener,c!==s&&i.isPropagationStopped())break e;og(i,a,B),s=c}else for(o=0;o<r.length;o++){if(a=r[o],c=a.instance,B=a.currentTarget,a=a.listener,c!==s&&i.isPropagationStopped())break e;og(i,a,B),s=c}}}if($l)throw t=JB,$l=!1,JB=null,t}function Le(t,e){var n=e[th];n===void 0&&(n=e[th]=new Set);var r=t+"__bubble";n.has(r)||(F0(e,t,2,!1),n.add(r))}function tB(t,e,n){var r=0;e&&(r|=4),F0(n,t,r,e)}var Bl="_reactListening"+Math.random().toString(36).slice(2);function Xo(t){if(!t[Bl]){t[Bl]=!0,OC.forEach(function(n){n!=="selectionchange"&&(aD.has(n)||tB(n,!1,t),tB(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Bl]||(e[Bl]=!0,tB("selectionchange",!1,e))}}function F0(t,e,n,r){switch(d0(e)){case 1:var i=x1;break;case 4:i=v1;break;default:i=ad}n=i.bind(null,e,n,t),i=void 0,!zB||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),r?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function nB(t,e,n,r,i){var s=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;o=o.return}for(;a!==null;){if(o=fi(a),o===null)return;if(c=o.tag,c===5||c===6){r=s=o;continue e}a=a.parentNode}}r=r.return}ZC(function(){var B=s,h=rd(n),p=[];e:{var g=I0.get(t);if(g!==void 0){var m=ud,D=t;switch(t){case"keypress":if(kl(n)===0)break e;case"keydown":case"keyup":m=O1;break;case"focusin":D="focus",m=Qc;break;case"focusout":D="blur",m=Qc;break;case"beforeblur":case"afterblur":m=Qc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Wf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=_1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=M1;break;case w0:case _0:case b0:m=I1;break;case T0:m=H1;break;case"scroll":m=D1;break;case"wheel":m=z1;break;case"copy":case"cut":case"paste":m=F1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Yf}var N=(e&4)!==0,M=!N&&t==="scroll",T=N?g!==null?g+"Capture":null:g;N=[];for(var v=B,A;v!==null;){A=v;var G=A.stateNode;if(A.tag===5&&G!==null&&(A=G,T!==null&&(G=qo(v,T),G!=null&&N.push(Zo(v,G,A)))),M)break;v=v.return}0<N.length&&(g=new m(g,D,null,n,h),p.push({event:g,listeners:N}))}}if(!(e&7)){e:{if(g=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",g&&n!==HB&&(D=n.relatedTarget||n.fromElement)&&(fi(D)||D[sr]))break e;if((m||g)&&(g=h.window===h?h:(g=h.ownerDocument)?g.defaultView||g.parentWindow:window,m?(D=n.relatedTarget||n.toElement,m=B,D=D?fi(D):null,D!==null&&(M=ki(D),D!==M||D.tag!==5&&D.tag!==6)&&(D=null)):(m=null,D=B),m!==D)){if(N=Wf,G="onMouseLeave",T="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(N=Yf,G="onPointerLeave",T="onPointerEnter",v="pointer"),M=m==null?g:is(m),A=D==null?g:is(D),g=new N(G,v+"leave",m,n,h),g.target=M,g.relatedTarget=A,G=null,fi(h)===B&&(N=new N(T,v+"enter",D,n,h),N.target=A,N.relatedTarget=M,G=N),M=G,m&&D)t:{for(N=m,T=D,v=0,A=N;A;A=zi(A))v++;for(A=0,G=T;G;G=zi(G))A++;for(;0<v-A;)N=zi(N),v--;for(;0<A-v;)T=zi(T),A--;for(;v--;){if(N===T||T!==null&&N===T.alternate)break t;N=zi(N),T=zi(T)}N=null}else N=null;m!==null&&ag(p,g,m,N,!1),D!==null&&M!==null&&ag(p,M,D,N,!0)}}e:{if(g=B?is(B):window,m=g.nodeName&&g.nodeName.toLowerCase(),m==="select"||m==="input"&&g.type==="file")var J=$1;else if(Zf(g))if(E0)J=tD;else{J=Z1;var Y=X1}else(m=g.nodeName)&&m.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(J=eD);if(J&&(J=J(t,B))){C0(p,J,n,h);break e}Y&&Y(t,g,B),t==="focusout"&&(Y=g._wrapperState)&&Y.controlled&&g.type==="number"&&OB(g,"number",g.value)}switch(Y=B?is(B):window,t){case"focusin":(Zf(Y)||Y.contentEditable==="true")&&(ns=Y,QB=B,Ao=null);break;case"focusout":Ao=QB=ns=null;break;case"mousedown":YB=!0;break;case"contextmenu":case"mouseup":case"dragend":YB=!1,ig(p,n,h);break;case"selectionchange":if(iD)break;case"keydown":case"keyup":ig(p,n,h)}var x;if(Bd)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else ts?g0(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(f0&&n.locale!=="ko"&&(ts||E!=="onCompositionStart"?E==="onCompositionEnd"&&ts&&(x=p0()):(Sr=h,ld="value"in Sr?Sr.value:Sr.textContent,ts=!0)),Y=nu(B,E),0<Y.length&&(E=new Qf(E,t,null,n,h),p.push({event:E,listeners:Y}),x?E.data=x:(x=m0(n),x!==null&&(E.data=x)))),(x=q1?K1(t,n):W1(t,n))&&(B=nu(B,"onBeforeInput"),0<B.length&&(h=new Qf("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:B}),h.data=x))}S0(p,e)})}function Zo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function nu(t,e){for(var n=e+"Capture",r=[];t!==null;){var i=t,s=i.stateNode;i.tag===5&&s!==null&&(i=s,s=qo(t,n),s!=null&&r.unshift(Zo(t,s,i)),s=qo(t,e),s!=null&&r.push(Zo(t,s,i))),t=t.return}return r}function zi(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ag(t,e,n,r,i){for(var s=e._reactName,o=[];n!==null&&n!==r;){var a=n,c=a.alternate,B=a.stateNode;if(c!==null&&c===r)break;a.tag===5&&B!==null&&(a=B,i?(c=qo(n,s),c!=null&&o.unshift(Zo(n,c,a))):i||(c=qo(n,s),c!=null&&o.push(Zo(n,c,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var lD=/\r\n?/g,uD=/\u0000|\uFFFD/g;function lg(t){return(typeof t=="string"?t:""+t).replace(lD,`
`).replace(uD,"")}function hl(t,e,n){if(e=lg(e),lg(t)!==e&&n)throw Error(K(425))}function ru(){}var $B=null,XB=null;function ZB(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var eh=typeof setTimeout=="function"?setTimeout:void 0,cD=typeof clearTimeout=="function"?clearTimeout:void 0,ug=typeof Promise=="function"?Promise:void 0,BD=typeof queueMicrotask=="function"?queueMicrotask:typeof ug<"u"?function(t){return ug.resolve(null).then(t).catch(hD)}:eh;function hD(t){setTimeout(function(){throw t})}function rB(t,e){var n=e,r=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){t.removeChild(i),Qo(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Qo(e)}function kr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function cg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Os=Math.random().toString(36).slice(2),Ln="__reactFiber$"+Os,ea="__reactProps$"+Os,sr="__reactContainer$"+Os,th="__reactEvents$"+Os,dD="__reactListeners$"+Os,pD="__reactHandles$"+Os;function fi(t){var e=t[Ln];if(e)return e;for(var n=t.parentNode;n;){if(e=n[sr]||n[Ln]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=cg(t);t!==null;){if(n=t[Ln])return n;t=cg(t)}return e}t=n,n=t.parentNode}return null}function Aa(t){return t=t[Ln]||t[sr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function is(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(K(33))}function zu(t){return t[ea]||null}var nh=[],ss=-1;function ni(t){return{current:t}}function Ve(t){0>ss||(t.current=nh[ss],nh[ss]=null,ss--)}function Pe(t,e){ss++,nh[ss]=t.current,t.current=e}var Jr={},bt=ni(Jr),zt=ni(!1),Ti=Jr;function vs(t,e){var n=t.type.contextTypes;if(!n)return Jr;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var i={},s;for(s in n)i[s]=e[s];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=i),i}function Jt(t){return t=t.childContextTypes,t!=null}function iu(){Ve(zt),Ve(bt)}function Bg(t,e,n){if(bt.current!==Jr)throw Error(K(168));Pe(bt,e),Pe(zt,n)}function A0(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in e))throw Error(K(108,Xv(t)||"Unknown",i));return Je({},n,r)}function su(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Jr,Ti=bt.current,Pe(bt,t),Pe(zt,zt.current),!0}function hg(t,e,n){var r=t.stateNode;if(!r)throw Error(K(169));n?(t=A0(t,e,Ti),r.__reactInternalMemoizedMergedChildContext=t,Ve(zt),Ve(bt),Pe(bt,t)):Ve(zt),Pe(zt,n)}var Qn=null,Ju=!1,iB=!1;function R0(t){Qn===null?Qn=[t]:Qn.push(t)}function fD(t){Ju=!0,R0(t)}function ri(){if(!iB&&Qn!==null){iB=!0;var t=0,e=Ie;try{var n=Qn;for(Ie=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Qn=null,Ju=!1}catch(i){throw Qn!==null&&(Qn=Qn.slice(t+1)),r0(id,ri),i}finally{Ie=e,iB=!1}}return null}var os=[],as=0,ou=null,au=0,hn=[],dn=0,Ii=null,$n=1,Xn="";function ci(t,e){os[as++]=au,os[as++]=ou,ou=t,au=e}function N0(t,e,n){hn[dn++]=$n,hn[dn++]=Xn,hn[dn++]=Ii,Ii=t;var r=$n;t=Xn;var i=32-bn(r)-1;r&=~(1<<i),n+=1;var s=32-bn(e)+i;if(30<s){var o=i-i%5;s=(r&(1<<o)-1).toString(32),r>>=o,i-=o,$n=1<<32-bn(e)+i|n<<i|r,Xn=s+t}else $n=1<<s|n<<i|r,Xn=t}function dd(t){t.return!==null&&(ci(t,1),N0(t,1,0))}function pd(t){for(;t===ou;)ou=os[--as],os[as]=null,au=os[--as],os[as]=null;for(;t===Ii;)Ii=hn[--dn],hn[dn]=null,Xn=hn[--dn],hn[dn]=null,$n=hn[--dn],hn[dn]=null}var sn=null,nn=null,Me=!1,wn=null;function P0(t,e){var n=fn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function dg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,sn=t,nn=kr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,sn=t,nn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ii!==null?{id:$n,overflow:Xn}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=fn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,sn=t,nn=null,!0):!1;default:return!1}}function rh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ih(t){if(Me){var e=nn;if(e){var n=e;if(!dg(t,e)){if(rh(t))throw Error(K(418));e=kr(n.nextSibling);var r=sn;e&&dg(t,e)?P0(r,n):(t.flags=t.flags&-4097|2,Me=!1,sn=t)}}else{if(rh(t))throw Error(K(418));t.flags=t.flags&-4097|2,Me=!1,sn=t}}}function pg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;sn=t}function dl(t){if(t!==sn)return!1;if(!Me)return pg(t),Me=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ZB(t.type,t.memoizedProps)),e&&(e=nn)){if(rh(t))throw k0(),Error(K(418));for(;e;)P0(t,e),e=kr(e.nextSibling)}if(pg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(K(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){nn=kr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}nn=null}}else nn=sn?kr(t.stateNode.nextSibling):null;return!0}function k0(){for(var t=nn;t;)t=kr(t.nextSibling)}function Ds(){nn=sn=null,Me=!1}function fd(t){wn===null?wn=[t]:wn.push(t)}var gD=Br.ReactCurrentBatchConfig;function po(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(K(309));var r=n.stateNode}if(!r)throw Error(K(147,t));var i=r,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=i.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(K(284));if(!n._owner)throw Error(K(290,t))}return t}function pl(t,e){throw t=Object.prototype.toString.call(e),Error(K(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function fg(t){var e=t._init;return e(t._payload)}function L0(t){function e(T,v){if(t){var A=T.deletions;A===null?(T.deletions=[v],T.flags|=16):A.push(v)}}function n(T,v){if(!t)return null;for(;v!==null;)e(T,v),v=v.sibling;return null}function r(T,v){for(T=new Map;v!==null;)v.key!==null?T.set(v.key,v):T.set(v.index,v),v=v.sibling;return T}function i(T,v){return T=Vr(T,v),T.index=0,T.sibling=null,T}function s(T,v,A){return T.index=A,t?(A=T.alternate,A!==null?(A=A.index,A<v?(T.flags|=2,v):A):(T.flags|=2,v)):(T.flags|=1048576,v)}function o(T){return t&&T.alternate===null&&(T.flags|=2),T}function a(T,v,A,G){return v===null||v.tag!==6?(v=BB(A,T.mode,G),v.return=T,v):(v=i(v,A),v.return=T,v)}function c(T,v,A,G){var J=A.type;return J===es?h(T,v,A.props.children,G,A.key):v!==null&&(v.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===wr&&fg(J)===v.type)?(G=i(v,A.props),G.ref=po(T,v,A),G.return=T,G):(G=Hl(A.type,A.key,A.props,null,T.mode,G),G.ref=po(T,v,A),G.return=T,G)}function B(T,v,A,G){return v===null||v.tag!==4||v.stateNode.containerInfo!==A.containerInfo||v.stateNode.implementation!==A.implementation?(v=hB(A,T.mode,G),v.return=T,v):(v=i(v,A.children||[]),v.return=T,v)}function h(T,v,A,G,J){return v===null||v.tag!==7?(v=vi(A,T.mode,G,J),v.return=T,v):(v=i(v,A),v.return=T,v)}function p(T,v,A){if(typeof v=="string"&&v!==""||typeof v=="number")return v=BB(""+v,T.mode,A),v.return=T,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case rl:return A=Hl(v.type,v.key,v.props,null,T.mode,A),A.ref=po(T,null,v),A.return=T,A;case Zi:return v=hB(v,T.mode,A),v.return=T,v;case wr:var G=v._init;return p(T,G(v._payload),A)}if(yo(v)||lo(v))return v=vi(v,T.mode,A,null),v.return=T,v;pl(T,v)}return null}function g(T,v,A,G){var J=v!==null?v.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return J!==null?null:a(T,v,""+A,G);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case rl:return A.key===J?c(T,v,A,G):null;case Zi:return A.key===J?B(T,v,A,G):null;case wr:return J=A._init,g(T,v,J(A._payload),G)}if(yo(A)||lo(A))return J!==null?null:h(T,v,A,G,null);pl(T,A)}return null}function m(T,v,A,G,J){if(typeof G=="string"&&G!==""||typeof G=="number")return T=T.get(A)||null,a(v,T,""+G,J);if(typeof G=="object"&&G!==null){switch(G.$$typeof){case rl:return T=T.get(G.key===null?A:G.key)||null,c(v,T,G,J);case Zi:return T=T.get(G.key===null?A:G.key)||null,B(v,T,G,J);case wr:var Y=G._init;return m(T,v,A,Y(G._payload),J)}if(yo(G)||lo(G))return T=T.get(A)||null,h(v,T,G,J,null);pl(v,G)}return null}function D(T,v,A,G){for(var J=null,Y=null,x=v,E=v=0,_=null;x!==null&&E<A.length;E++){x.index>E?(_=x,x=null):_=x.sibling;var I=g(T,x,A[E],G);if(I===null){x===null&&(x=_);break}t&&x&&I.alternate===null&&e(T,x),v=s(I,v,E),Y===null?J=I:Y.sibling=I,Y=I,x=_}if(E===A.length)return n(T,x),Me&&ci(T,E),J;if(x===null){for(;E<A.length;E++)x=p(T,A[E],G),x!==null&&(v=s(x,v,E),Y===null?J=x:Y.sibling=x,Y=x);return Me&&ci(T,E),J}for(x=r(T,x);E<A.length;E++)_=m(x,T,E,A[E],G),_!==null&&(t&&_.alternate!==null&&x.delete(_.key===null?E:_.key),v=s(_,v,E),Y===null?J=_:Y.sibling=_,Y=_);return t&&x.forEach(function(S){return e(T,S)}),Me&&ci(T,E),J}function N(T,v,A,G){var J=lo(A);if(typeof J!="function")throw Error(K(150));if(A=J.call(A),A==null)throw Error(K(151));for(var Y=J=null,x=v,E=v=0,_=null,I=A.next();x!==null&&!I.done;E++,I=A.next()){x.index>E?(_=x,x=null):_=x.sibling;var S=g(T,x,I.value,G);if(S===null){x===null&&(x=_);break}t&&x&&S.alternate===null&&e(T,x),v=s(S,v,E),Y===null?J=S:Y.sibling=S,Y=S,x=_}if(I.done)return n(T,x),Me&&ci(T,E),J;if(x===null){for(;!I.done;E++,I=A.next())I=p(T,I.value,G),I!==null&&(v=s(I,v,E),Y===null?J=I:Y.sibling=I,Y=I);return Me&&ci(T,E),J}for(x=r(T,x);!I.done;E++,I=A.next())I=m(x,T,E,I.value,G),I!==null&&(t&&I.alternate!==null&&x.delete(I.key===null?E:I.key),v=s(I,v,E),Y===null?J=I:Y.sibling=I,Y=I);return t&&x.forEach(function(P){return e(T,P)}),Me&&ci(T,E),J}function M(T,v,A,G){if(typeof A=="object"&&A!==null&&A.type===es&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case rl:e:{for(var J=A.key,Y=v;Y!==null;){if(Y.key===J){if(J=A.type,J===es){if(Y.tag===7){n(T,Y.sibling),v=i(Y,A.props.children),v.return=T,T=v;break e}}else if(Y.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===wr&&fg(J)===Y.type){n(T,Y.sibling),v=i(Y,A.props),v.ref=po(T,Y,A),v.return=T,T=v;break e}n(T,Y);break}else e(T,Y);Y=Y.sibling}A.type===es?(v=vi(A.props.children,T.mode,G,A.key),v.return=T,T=v):(G=Hl(A.type,A.key,A.props,null,T.mode,G),G.ref=po(T,v,A),G.return=T,T=G)}return o(T);case Zi:e:{for(Y=A.key;v!==null;){if(v.key===Y)if(v.tag===4&&v.stateNode.containerInfo===A.containerInfo&&v.stateNode.implementation===A.implementation){n(T,v.sibling),v=i(v,A.children||[]),v.return=T,T=v;break e}else{n(T,v);break}else e(T,v);v=v.sibling}v=hB(A,T.mode,G),v.return=T,T=v}return o(T);case wr:return Y=A._init,M(T,v,Y(A._payload),G)}if(yo(A))return D(T,v,A,G);if(lo(A))return N(T,v,A,G);pl(T,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,v!==null&&v.tag===6?(n(T,v.sibling),v=i(v,A),v.return=T,T=v):(n(T,v),v=BB(A,T.mode,G),v.return=T,T=v),o(T)):n(T,v)}return M}var ws=L0(!0),O0=L0(!1),lu=ni(null),uu=null,ls=null,gd=null;function md(){gd=ls=uu=null}function Cd(t){var e=lu.current;Ve(lu),t._currentValue=e}function sh(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function fs(t,e){uu=t,gd=ls=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Ht=!0),t.firstContext=null)}function mn(t){var e=t._currentValue;if(gd!==t)if(t={context:t,memoizedValue:e,next:null},ls===null){if(uu===null)throw Error(K(308));ls=t,uu.dependencies={lanes:0,firstContext:t}}else ls=ls.next=t;return e}var gi=null;function Ed(t){gi===null?gi=[t]:gi.push(t)}function j0(t,e,n,r){var i=e.interleaved;return i===null?(n.next=n,Ed(e)):(n.next=i.next,i.next=n),e.interleaved=n,or(t,r)}function or(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var _r=!1;function yd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function V0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function tr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Lr(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,we&2){var i=r.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),r.pending=e,or(t,n)}return i=r.interleaved,i===null?(e.next=e,Ed(r)):(e.next=i.next,i.next=e),r.interleaved=e,or(t,n)}function Ll(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,sd(t,n)}}function gg(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?i=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?i=s=e:s=s.next=e}else i=s=e;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function cu(t,e,n,r){var i=t.updateQueue;_r=!1;var s=i.firstBaseUpdate,o=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var c=a,B=c.next;c.next=null,o===null?s=B:o.next=B,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=B:a.next=B,h.lastBaseUpdate=c))}if(s!==null){var p=i.baseState;o=0,h=B=c=null,a=s;do{var g=a.lane,m=a.eventTime;if((r&g)===g){h!==null&&(h=h.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var D=t,N=a;switch(g=e,m=n,N.tag){case 1:if(D=N.payload,typeof D=="function"){p=D.call(m,p,g);break e}p=D;break e;case 3:D.flags=D.flags&-65537|128;case 0:if(D=N.payload,g=typeof D=="function"?D.call(m,p,g):D,g==null)break e;p=Je({},p,g);break e;case 2:_r=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,g=i.effects,g===null?i.effects=[a]:g.push(a))}else m={eventTime:m,lane:g,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(B=h=m,c=p):h=h.next=m,o|=g;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;g=a,a=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(h===null&&(c=p),i.baseState=c,i.firstBaseUpdate=B,i.lastBaseUpdate=h,e=i.shared.interleaved,e!==null){i=e;do o|=i.lane,i=i.next;while(i!==e)}else s===null&&(i.shared.lanes=0);Fi|=o,t.lanes=o,t.memoizedState=p}}function mg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(K(191,i));i.call(r)}}}var Ra={},Mn=ni(Ra),ta=ni(Ra),na=ni(Ra);function mi(t){if(t===Ra)throw Error(K(174));return t}function xd(t,e){switch(Pe(na,e),Pe(ta,t),Pe(Mn,Ra),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:VB(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=VB(e,t)}Ve(Mn),Pe(Mn,e)}function _s(){Ve(Mn),Ve(ta),Ve(na)}function M0(t){mi(na.current);var e=mi(Mn.current),n=VB(e,t.type);e!==n&&(Pe(ta,t),Pe(Mn,n))}function vd(t){ta.current===t&&(Ve(Mn),Ve(ta))}var Ue=ni(0);function Bu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sB=[];function Dd(){for(var t=0;t<sB.length;t++)sB[t]._workInProgressVersionPrimary=null;sB.length=0}var Ol=Br.ReactCurrentDispatcher,oB=Br.ReactCurrentBatchConfig,Si=0,ze=null,it=null,Bt=null,hu=!1,Ro=!1,ra=0,mD=0;function yt(){throw Error(K(321))}function wd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!In(t[n],e[n]))return!1;return!0}function _d(t,e,n,r,i,s){if(Si=s,ze=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ol.current=t===null||t.memoizedState===null?xD:vD,t=n(r,i),Ro){s=0;do{if(Ro=!1,ra=0,25<=s)throw Error(K(301));s+=1,Bt=it=null,e.updateQueue=null,Ol.current=DD,t=n(r,i)}while(Ro)}if(Ol.current=du,e=it!==null&&it.next!==null,Si=0,Bt=it=ze=null,hu=!1,e)throw Error(K(300));return t}function bd(){var t=ra!==0;return ra=0,t}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?ze.memoizedState=Bt=t:Bt=Bt.next=t,Bt}function Cn(){if(it===null){var t=ze.alternate;t=t!==null?t.memoizedState:null}else t=it.next;var e=Bt===null?ze.memoizedState:Bt.next;if(e!==null)Bt=e,it=t;else{if(t===null)throw Error(K(310));it=t,t={memoizedState:it.memoizedState,baseState:it.baseState,baseQueue:it.baseQueue,queue:it.queue,next:null},Bt===null?ze.memoizedState=Bt=t:Bt=Bt.next=t}return Bt}function ia(t,e){return typeof e=="function"?e(t):e}function aB(t){var e=Cn(),n=e.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=t;var r=it,i=r.baseQueue,s=n.pending;if(s!==null){if(i!==null){var o=i.next;i.next=s.next,s.next=o}r.baseQueue=i=s,n.pending=null}if(i!==null){s=i.next,r=r.baseState;var a=o=null,c=null,B=s;do{var h=B.lane;if((Si&h)===h)c!==null&&(c=c.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),r=B.hasEagerState?B.eagerState:t(r,B.action);else{var p={lane:h,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};c===null?(a=c=p,o=r):c=c.next=p,ze.lanes|=h,Fi|=h}B=B.next}while(B!==null&&B!==s);c===null?o=r:c.next=a,In(r,e.memoizedState)||(Ht=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=c,n.lastRenderedState=r}if(t=n.interleaved,t!==null){i=t;do s=i.lane,ze.lanes|=s,Fi|=s,i=i.next;while(i!==t)}else i===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function lB(t){var e=Cn(),n=e.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=t;var r=n.dispatch,i=n.pending,s=e.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do s=t(s,o.action),o=o.next;while(o!==i);In(s,e.memoizedState)||(Ht=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,r]}function G0(){}function H0(t,e){var n=ze,r=Cn(),i=e(),s=!In(r.memoizedState,i);if(s&&(r.memoizedState=i,Ht=!0),r=r.queue,Td(J0.bind(null,n,r,t),[t]),r.getSnapshot!==e||s||Bt!==null&&Bt.memoizedState.tag&1){if(n.flags|=2048,sa(9,z0.bind(null,n,r,i,e),void 0,null),dt===null)throw Error(K(349));Si&30||U0(n,e,i)}return i}function U0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ze.updateQueue,e===null?(e={lastEffect:null,stores:null},ze.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function z0(t,e,n,r){e.value=n,e.getSnapshot=r,q0(e)&&K0(t)}function J0(t,e,n){return n(function(){q0(e)&&K0(t)})}function q0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!In(t,n)}catch{return!0}}function K0(t){var e=or(t,1);e!==null&&Tn(e,t,1,-1)}function Cg(t){var e=Pn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:t},e.queue=t,t=t.dispatch=yD.bind(null,ze,t),[e.memoizedState,t]}function sa(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=ze.updateQueue,e===null?(e={lastEffect:null,stores:null},ze.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function W0(){return Cn().memoizedState}function jl(t,e,n,r){var i=Pn();ze.flags|=t,i.memoizedState=sa(1|e,n,void 0,r===void 0?null:r)}function qu(t,e,n,r){var i=Cn();r=r===void 0?null:r;var s=void 0;if(it!==null){var o=it.memoizedState;if(s=o.destroy,r!==null&&wd(r,o.deps)){i.memoizedState=sa(e,n,s,r);return}}ze.flags|=t,i.memoizedState=sa(1|e,n,s,r)}function Eg(t,e){return jl(8390656,8,t,e)}function Td(t,e){return qu(2048,8,t,e)}function Q0(t,e){return qu(4,2,t,e)}function Y0(t,e){return qu(4,4,t,e)}function $0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function X0(t,e,n){return n=n!=null?n.concat([t]):null,qu(4,4,$0.bind(null,e,t),n)}function Id(){}function Z0(t,e){var n=Cn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&wd(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function eE(t,e){var n=Cn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&wd(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function tE(t,e,n){return Si&21?(In(n,e)||(n=o0(),ze.lanes|=n,Fi|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Ht=!0),t.memoizedState=n)}function CD(t,e){var n=Ie;Ie=n!==0&&4>n?n:4,t(!0);var r=oB.transition;oB.transition={};try{t(!1),e()}finally{Ie=n,oB.transition=r}}function nE(){return Cn().memoizedState}function ED(t,e,n){var r=jr(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},rE(t))iE(e,n);else if(n=j0(t,e,n,r),n!==null){var i=Rt();Tn(n,t,r,i),sE(n,e,r)}}function yD(t,e,n){var r=jr(t),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(rE(t))iE(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(i.hasEagerState=!0,i.eagerState=a,In(a,o)){var c=e.interleaved;c===null?(i.next=i,Ed(e)):(i.next=c.next,c.next=i),e.interleaved=i;return}}catch{}finally{}n=j0(t,e,i,r),n!==null&&(i=Rt(),Tn(n,t,r,i),sE(n,e,r))}}function rE(t){var e=t.alternate;return t===ze||e!==null&&e===ze}function iE(t,e){Ro=hu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function sE(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,sd(t,n)}}var du={readContext:mn,useCallback:yt,useContext:yt,useEffect:yt,useImperativeHandle:yt,useInsertionEffect:yt,useLayoutEffect:yt,useMemo:yt,useReducer:yt,useRef:yt,useState:yt,useDebugValue:yt,useDeferredValue:yt,useTransition:yt,useMutableSource:yt,useSyncExternalStore:yt,useId:yt,unstable_isNewReconciler:!1},xD={readContext:mn,useCallback:function(t,e){return Pn().memoizedState=[t,e===void 0?null:e],t},useContext:mn,useEffect:Eg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,jl(4194308,4,$0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return jl(4194308,4,t,e)},useInsertionEffect:function(t,e){return jl(4,2,t,e)},useMemo:function(t,e){var n=Pn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Pn();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=ED.bind(null,ze,t),[r.memoizedState,t]},useRef:function(t){var e=Pn();return t={current:t},e.memoizedState=t},useState:Cg,useDebugValue:Id,useDeferredValue:function(t){return Pn().memoizedState=t},useTransition:function(){var t=Cg(!1),e=t[0];return t=CD.bind(null,t[1]),Pn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=ze,i=Pn();if(Me){if(n===void 0)throw Error(K(407));n=n()}else{if(n=e(),dt===null)throw Error(K(349));Si&30||U0(r,e,n)}i.memoizedState=n;var s={value:n,getSnapshot:e};return i.queue=s,Eg(J0.bind(null,r,s,t),[t]),r.flags|=2048,sa(9,z0.bind(null,r,s,n,e),void 0,null),n},useId:function(){var t=Pn(),e=dt.identifierPrefix;if(Me){var n=Xn,r=$n;n=(r&~(1<<32-bn(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=ra++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=mD++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},vD={readContext:mn,useCallback:Z0,useContext:mn,useEffect:Td,useImperativeHandle:X0,useInsertionEffect:Q0,useLayoutEffect:Y0,useMemo:eE,useReducer:aB,useRef:W0,useState:function(){return aB(ia)},useDebugValue:Id,useDeferredValue:function(t){var e=Cn();return tE(e,it.memoizedState,t)},useTransition:function(){var t=aB(ia)[0],e=Cn().memoizedState;return[t,e]},useMutableSource:G0,useSyncExternalStore:H0,useId:nE,unstable_isNewReconciler:!1},DD={readContext:mn,useCallback:Z0,useContext:mn,useEffect:Td,useImperativeHandle:X0,useInsertionEffect:Q0,useLayoutEffect:Y0,useMemo:eE,useReducer:lB,useRef:W0,useState:function(){return lB(ia)},useDebugValue:Id,useDeferredValue:function(t){var e=Cn();return it===null?e.memoizedState=t:tE(e,it.memoizedState,t)},useTransition:function(){var t=lB(ia)[0],e=Cn().memoizedState;return[t,e]},useMutableSource:G0,useSyncExternalStore:H0,useId:nE,unstable_isNewReconciler:!1};function vn(t,e){if(t&&t.defaultProps){e=Je({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function oh(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:Je({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ku={isMounted:function(t){return(t=t._reactInternals)?ki(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=Rt(),i=jr(t),s=tr(r,i);s.payload=e,n!=null&&(s.callback=n),e=Lr(t,s,i),e!==null&&(Tn(e,t,i,r),Ll(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=Rt(),i=jr(t),s=tr(r,i);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Lr(t,s,i),e!==null&&(Tn(e,t,i,r),Ll(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Rt(),r=jr(t),i=tr(n,r);i.tag=2,e!=null&&(i.callback=e),e=Lr(t,i,r),e!==null&&(Tn(e,t,r,n),Ll(e,t,r))}};function yg(t,e,n,r,i,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,s,o):e.prototype&&e.prototype.isPureReactComponent?!$o(n,r)||!$o(i,s):!0}function oE(t,e,n){var r=!1,i=Jr,s=e.contextType;return typeof s=="object"&&s!==null?s=mn(s):(i=Jt(e)?Ti:bt.current,r=e.contextTypes,s=(r=r!=null)?vs(t,i):Jr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ku,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=s),e}function xg(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Ku.enqueueReplaceState(e,e.state,null)}function ah(t,e,n,r){var i=t.stateNode;i.props=n,i.state=t.memoizedState,i.refs={},yd(t);var s=e.contextType;typeof s=="object"&&s!==null?i.context=mn(s):(s=Jt(e)?Ti:bt.current,i.context=vs(t,s)),i.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(oh(t,e,s,n),i.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(e=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),e!==i.state&&Ku.enqueueReplaceState(i,i.state,null),cu(t,n,i,r),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308)}function bs(t,e){try{var n="",r=e;do n+=$v(r),r=r.return;while(r);var i=n}catch(s){i=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:i,digest:null}}function uB(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function lh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var wD=typeof WeakMap=="function"?WeakMap:Map;function aE(t,e,n){n=tr(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){fu||(fu=!0,Ch=r),lh(t,e)},n}function lE(t,e,n){n=tr(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=e.value;n.payload=function(){return r(i)},n.callback=function(){lh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){lh(t,e),typeof r!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function vg(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new wD;var i=new Set;r.set(e,i)}else i=r.get(e),i===void 0&&(i=new Set,r.set(e,i));i.has(n)||(i.add(n),t=jD.bind(null,t,e,n),e.then(t,t))}function Dg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function wg(t,e,n,r,i){return t.mode&1?(t.flags|=65536,t.lanes=i,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=tr(-1,1),e.tag=2,Lr(n,e,1))),n.lanes|=1),t)}var _D=Br.ReactCurrentOwner,Ht=!1;function Ft(t,e,n,r){e.child=t===null?O0(e,null,n,r):ws(e,t.child,n,r)}function _g(t,e,n,r,i){n=n.render;var s=e.ref;return fs(e,i),r=_d(t,e,n,r,s,i),n=bd(),t!==null&&!Ht?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,ar(t,e,i)):(Me&&n&&dd(e),e.flags|=1,Ft(t,e,r,i),e.child)}function bg(t,e,n,r,i){if(t===null){var s=n.type;return typeof s=="function"&&!Ld(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,uE(t,e,s,r,i)):(t=Hl(n.type,null,r,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&i)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:$o,n(o,r)&&t.ref===e.ref)return ar(t,e,i)}return e.flags|=1,t=Vr(s,r),t.ref=e.ref,t.return=e,e.child=t}function uE(t,e,n,r,i){if(t!==null){var s=t.memoizedProps;if($o(s,r)&&t.ref===e.ref)if(Ht=!1,e.pendingProps=r=s,(t.lanes&i)!==0)t.flags&131072&&(Ht=!0);else return e.lanes=t.lanes,ar(t,e,i)}return uh(t,e,n,r,i)}function cE(t,e,n){var r=e.pendingProps,i=r.children,s=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pe(cs,en),en|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Pe(cs,en),en|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,Pe(cs,en),en|=r}else s!==null?(r=s.baseLanes|n,e.memoizedState=null):r=n,Pe(cs,en),en|=r;return Ft(t,e,i,n),e.child}function BE(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function uh(t,e,n,r,i){var s=Jt(n)?Ti:bt.current;return s=vs(e,s),fs(e,i),n=_d(t,e,n,r,s,i),r=bd(),t!==null&&!Ht?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,ar(t,e,i)):(Me&&r&&dd(e),e.flags|=1,Ft(t,e,n,i),e.child)}function Tg(t,e,n,r,i){if(Jt(n)){var s=!0;su(e)}else s=!1;if(fs(e,i),e.stateNode===null)Vl(t,e),oE(e,n,r),ah(e,n,r,i),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,B=n.contextType;typeof B=="object"&&B!==null?B=mn(B):(B=Jt(n)?Ti:bt.current,B=vs(e,B));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||c!==B)&&xg(e,o,r,B),_r=!1;var g=e.memoizedState;o.state=g,cu(e,r,o,i),c=e.memoizedState,a!==r||g!==c||zt.current||_r?(typeof h=="function"&&(oh(e,n,h,r),c=e.memoizedState),(a=_r||yg(e,n,a,r,g,c,B))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=c),o.props=r,o.state=c,o.context=B,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,V0(t,e),a=e.memoizedProps,B=e.type===e.elementType?a:vn(e.type,a),o.props=B,p=e.pendingProps,g=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=mn(c):(c=Jt(n)?Ti:bt.current,c=vs(e,c));var m=n.getDerivedStateFromProps;(h=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||g!==c)&&xg(e,o,r,c),_r=!1,g=e.memoizedState,o.state=g,cu(e,r,o,i);var D=e.memoizedState;a!==p||g!==D||zt.current||_r?(typeof m=="function"&&(oh(e,n,m,r),D=e.memoizedState),(B=_r||yg(e,n,B,r,g,D,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,D,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,D,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=D),o.props=r,o.state=D,o.context=c,r=B):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),r=!1)}return ch(t,e,n,r,s,i)}function ch(t,e,n,r,i,s){BE(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return i&&hg(e,n,!1),ar(t,e,s);r=e.stateNode,_D.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=ws(e,t.child,null,s),e.child=ws(e,null,a,s)):Ft(t,e,a,s),e.memoizedState=r.state,i&&hg(e,n,!0),e.child}function hE(t){var e=t.stateNode;e.pendingContext?Bg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Bg(t,e.context,!1),xd(t,e.containerInfo)}function Ig(t,e,n,r,i){return Ds(),fd(i),e.flags|=256,Ft(t,e,n,r),e.child}var Bh={dehydrated:null,treeContext:null,retryLane:0};function hh(t){return{baseLanes:t,cachePool:null,transitions:null}}function dE(t,e,n){var r=e.pendingProps,i=Ue.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(i&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(i|=1),Pe(Ue,i&1),t===null)return ih(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,s?(r=e.mode,s=e.child,o={mode:"hidden",children:o},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Yu(o,r,0,null),t=vi(t,r,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=hh(n),e.memoizedState=Bh,t):Sd(e,o));if(i=t.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return bD(t,e,o,r,a,i,n);if(s){s=r.fallback,o=e.mode,i=t.child,a=i.sibling;var c={mode:"hidden",children:r.children};return!(o&1)&&e.child!==i?(r=e.child,r.childLanes=0,r.pendingProps=c,e.deletions=null):(r=Vr(i,c),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?s=Vr(a,s):(s=vi(s,o,n,null),s.flags|=2),s.return=e,r.return=e,r.sibling=s,e.child=r,r=s,s=e.child,o=t.child.memoizedState,o=o===null?hh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Bh,r}return s=t.child,t=s.sibling,r=Vr(s,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Sd(t,e){return e=Yu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function fl(t,e,n,r){return r!==null&&fd(r),ws(e,t.child,null,n),t=Sd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function bD(t,e,n,r,i,s,o){if(n)return e.flags&256?(e.flags&=-257,r=uB(Error(K(422))),fl(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=r.fallback,i=e.mode,r=Yu({mode:"visible",children:r.children},i,0,null),s=vi(s,i,o,null),s.flags|=2,r.return=e,s.return=e,r.sibling=s,e.child=r,e.mode&1&&ws(e,t.child,null,o),e.child.memoizedState=hh(o),e.memoizedState=Bh,s);if(!(e.mode&1))return fl(t,e,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,s=Error(K(419)),r=uB(s,r,void 0),fl(t,e,o,r)}if(a=(o&t.childLanes)!==0,Ht||a){if(r=dt,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==s.retryLane&&(s.retryLane=i,or(t,i),Tn(r,t,i,-1))}return kd(),r=uB(Error(K(421))),fl(t,e,o,r)}return i.data==="$?"?(e.flags|=128,e.child=t.child,e=VD.bind(null,t),i._reactRetry=e,null):(t=s.treeContext,nn=kr(i.nextSibling),sn=e,Me=!0,wn=null,t!==null&&(hn[dn++]=$n,hn[dn++]=Xn,hn[dn++]=Ii,$n=t.id,Xn=t.overflow,Ii=e),e=Sd(e,r.children),e.flags|=4096,e)}function Sg(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),sh(t.return,e,n)}function cB(t,e,n,r,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=i)}function pE(t,e,n){var r=e.pendingProps,i=r.revealOrder,s=r.tail;if(Ft(t,e,r.children,n),r=Ue.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Sg(t,n,e);else if(t.tag===19)Sg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Pe(Ue,r),!(e.mode&1))e.memoizedState=null;else switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&Bu(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),cB(e,!1,i,n,s);break;case"backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Bu(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}cB(e,!0,n,null,s);break;case"together":cB(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Vl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ar(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Fi|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(K(153));if(e.child!==null){for(t=e.child,n=Vr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Vr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function TD(t,e,n){switch(e.tag){case 3:hE(e),Ds();break;case 5:M0(e);break;case 1:Jt(e.type)&&su(e);break;case 4:xd(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,i=e.memoizedProps.value;Pe(lu,r._currentValue),r._currentValue=i;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Pe(Ue,Ue.current&1),e.flags|=128,null):n&e.child.childLanes?dE(t,e,n):(Pe(Ue,Ue.current&1),t=ar(t,e,n),t!==null?t.sibling:null);Pe(Ue,Ue.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return pE(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Pe(Ue,Ue.current),r)break;return null;case 22:case 23:return e.lanes=0,cE(t,e,n)}return ar(t,e,n)}var fE,dh,gE,mE;fE=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};dh=function(){};gE=function(t,e,n,r){var i=t.memoizedProps;if(i!==r){t=e.stateNode,mi(Mn.current);var s=null;switch(n){case"input":i=kB(t,i),r=kB(t,r),s=[];break;case"select":i=Je({},i,{value:void 0}),r=Je({},r,{value:void 0}),s=[];break;case"textarea":i=jB(t,i),r=jB(t,r),s=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=ru)}MB(n,r);var o;n=null;for(B in i)if(!r.hasOwnProperty(B)&&i.hasOwnProperty(B)&&i[B]!=null)if(B==="style"){var a=i[B];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(zo.hasOwnProperty(B)?s||(s=[]):(s=s||[]).push(B,null));for(B in r){var c=r[B];if(a=i!=null?i[B]:void 0,r.hasOwnProperty(B)&&c!==a&&(c!=null||a!=null))if(B==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(s||(s=[]),s.push(B,n)),n=c;else B==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(s=s||[]).push(B,c)):B==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(B,""+c):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(zo.hasOwnProperty(B)?(c!=null&&B==="onScroll"&&Le("scroll",t),s||a===c||(s=[])):(s=s||[]).push(B,c))}n&&(s=s||[]).push("style",n);var B=s;(e.updateQueue=B)&&(e.flags|=4)}};mE=function(t,e,n,r){n!==r&&(e.flags|=4)};function fo(t,e){if(!Me)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function xt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function ID(t,e,n){var r=e.pendingProps;switch(pd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xt(e),null;case 1:return Jt(e.type)&&iu(),xt(e),null;case 3:return r=e.stateNode,_s(),Ve(zt),Ve(bt),Dd(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(dl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,wn!==null&&(xh(wn),wn=null))),dh(t,e),xt(e),null;case 5:vd(e);var i=mi(na.current);if(n=e.type,t!==null&&e.stateNode!=null)gE(t,e,n,r,i),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(K(166));return xt(e),null}if(t=mi(Mn.current),dl(e)){r=e.stateNode,n=e.type;var s=e.memoizedProps;switch(r[Ln]=e,r[ea]=s,t=(e.mode&1)!==0,n){case"dialog":Le("cancel",r),Le("close",r);break;case"iframe":case"object":case"embed":Le("load",r);break;case"video":case"audio":for(i=0;i<vo.length;i++)Le(vo[i],r);break;case"source":Le("error",r);break;case"img":case"image":case"link":Le("error",r),Le("load",r);break;case"details":Le("toggle",r);break;case"input":jf(r,s),Le("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},Le("invalid",r);break;case"textarea":Mf(r,s),Le("invalid",r)}MB(n,s),i=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?r.textContent!==a&&(s.suppressHydrationWarning!==!0&&hl(r.textContent,a,t),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&hl(r.textContent,a,t),i=["children",""+a]):zo.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Le("scroll",r)}switch(n){case"input":il(r),Vf(r,s,!0);break;case"textarea":il(r),Gf(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=ru)}r=i,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=JC(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Ln]=e,t[ea]=r,fE(t,e,!1,!1),e.stateNode=t;e:{switch(o=GB(n,r),n){case"dialog":Le("cancel",t),Le("close",t),i=r;break;case"iframe":case"object":case"embed":Le("load",t),i=r;break;case"video":case"audio":for(i=0;i<vo.length;i++)Le(vo[i],t);i=r;break;case"source":Le("error",t),i=r;break;case"img":case"image":case"link":Le("error",t),Le("load",t),i=r;break;case"details":Le("toggle",t),i=r;break;case"input":jf(t,r),i=kB(t,r),Le("invalid",t);break;case"option":i=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},i=Je({},r,{value:void 0}),Le("invalid",t);break;case"textarea":Mf(t,r),i=jB(t,r),Le("invalid",t);break;default:i=r}MB(n,i),a=i;for(s in a)if(a.hasOwnProperty(s)){var c=a[s];s==="style"?WC(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&qC(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Jo(t,c):typeof c=="number"&&Jo(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(zo.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Le("scroll",t):c!=null&&Zh(t,s,c,o))}switch(n){case"input":il(t),Vf(t,r,!1);break;case"textarea":il(t),Gf(t);break;case"option":r.value!=null&&t.setAttribute("value",""+zr(r.value));break;case"select":t.multiple=!!r.multiple,s=r.value,s!=null?Bs(t,!!r.multiple,s,!1):r.defaultValue!=null&&Bs(t,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(t.onclick=ru)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return xt(e),null;case 6:if(t&&e.stateNode!=null)mE(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(K(166));if(n=mi(na.current),mi(Mn.current),dl(e)){if(r=e.stateNode,n=e.memoizedProps,r[Ln]=e,(s=r.nodeValue!==n)&&(t=sn,t!==null))switch(t.tag){case 3:hl(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&hl(r.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ln]=e,e.stateNode=r}return xt(e),null;case 13:if(Ve(Ue),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Me&&nn!==null&&e.mode&1&&!(e.flags&128))k0(),Ds(),e.flags|=98560,s=!1;else if(s=dl(e),r!==null&&r.dehydrated!==null){if(t===null){if(!s)throw Error(K(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(K(317));s[Ln]=e}else Ds(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;xt(e),s=!1}else wn!==null&&(xh(wn),wn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||Ue.current&1?at===0&&(at=3):kd())),e.updateQueue!==null&&(e.flags|=4),xt(e),null);case 4:return _s(),dh(t,e),t===null&&Xo(e.stateNode.containerInfo),xt(e),null;case 10:return Cd(e.type._context),xt(e),null;case 17:return Jt(e.type)&&iu(),xt(e),null;case 19:if(Ve(Ue),s=e.memoizedState,s===null)return xt(e),null;if(r=(e.flags&128)!==0,o=s.rendering,o===null)if(r)fo(s,!1);else{if(at!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Bu(t),o!==null){for(e.flags|=128,fo(s,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)s=n,t=r,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Pe(Ue,Ue.current&1|2),e.child}t=t.sibling}s.tail!==null&&We()>Ts&&(e.flags|=128,r=!0,fo(s,!1),e.lanes=4194304)}else{if(!r)if(t=Bu(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),fo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Me)return xt(e),null}else 2*We()-s.renderingStartTime>Ts&&n!==1073741824&&(e.flags|=128,r=!0,fo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=We(),e.sibling=null,n=Ue.current,Pe(Ue,r?n&1|2:n&1),e):(xt(e),null);case 22:case 23:return Pd(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?en&1073741824&&(xt(e),e.subtreeFlags&6&&(e.flags|=8192)):xt(e),null;case 24:return null;case 25:return null}throw Error(K(156,e.tag))}function SD(t,e){switch(pd(e),e.tag){case 1:return Jt(e.type)&&iu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return _s(),Ve(zt),Ve(bt),Dd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return vd(e),null;case 13:if(Ve(Ue),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(K(340));Ds()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ve(Ue),null;case 4:return _s(),null;case 10:return Cd(e.type._context),null;case 22:case 23:return Pd(),null;case 24:return null;default:return null}}var gl=!1,wt=!1,FD=typeof WeakSet=="function"?WeakSet:Set,ne=null;function us(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ke(t,e,r)}else n.current=null}function ph(t,e,n){try{n()}catch(r){Ke(t,e,r)}}var Fg=!1;function AD(t,e){if($B=eu,t=v0(),hd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,c=-1,B=0,h=0,p=t,g=null;t:for(;;){for(var m;p!==n||i!==0&&p.nodeType!==3||(a=o+i),p!==s||r!==0&&p.nodeType!==3||(c=o+r),p.nodeType===3&&(o+=p.nodeValue.length),(m=p.firstChild)!==null;)g=p,p=m;for(;;){if(p===t)break t;if(g===n&&++B===i&&(a=o),g===s&&++h===r&&(c=o),(m=p.nextSibling)!==null)break;p=g,g=p.parentNode}p=m}n=a===-1||c===-1?null:{start:a,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(XB={focusedElem:t,selectionRange:n},eu=!1,ne=e;ne!==null;)if(e=ne,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ne=t;else for(;ne!==null;){e=ne;try{var D=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(D!==null){var N=D.memoizedProps,M=D.memoizedState,T=e.stateNode,v=T.getSnapshotBeforeUpdate(e.elementType===e.type?N:vn(e.type,N),M);T.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var A=e.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(K(163))}}catch(G){Ke(e,e.return,G)}if(t=e.sibling,t!==null){t.return=e.return,ne=t;break}ne=e.return}return D=Fg,Fg=!1,D}function No(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&t)===t){var s=i.destroy;i.destroy=void 0,s!==void 0&&ph(e,n,s)}i=i.next}while(i!==r)}}function Wu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function fh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function CE(t){var e=t.alternate;e!==null&&(t.alternate=null,CE(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ln],delete e[ea],delete e[th],delete e[dD],delete e[pD])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function EE(t){return t.tag===5||t.tag===3||t.tag===4}function Ag(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||EE(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ru));else if(r!==4&&(t=t.child,t!==null))for(gh(t,e,n),t=t.sibling;t!==null;)gh(t,e,n),t=t.sibling}function mh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(mh(t,e,n),t=t.sibling;t!==null;)mh(t,e,n),t=t.sibling}var pt=null,Dn=!1;function yr(t,e,n){for(n=n.child;n!==null;)yE(t,e,n),n=n.sibling}function yE(t,e,n){if(Vn&&typeof Vn.onCommitFiberUnmount=="function")try{Vn.onCommitFiberUnmount(Mu,n)}catch{}switch(n.tag){case 5:wt||us(n,e);case 6:var r=pt,i=Dn;pt=null,yr(t,e,n),pt=r,Dn=i,pt!==null&&(Dn?(t=pt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):pt.removeChild(n.stateNode));break;case 18:pt!==null&&(Dn?(t=pt,n=n.stateNode,t.nodeType===8?rB(t.parentNode,n):t.nodeType===1&&rB(t,n),Qo(t)):rB(pt,n.stateNode));break;case 4:r=pt,i=Dn,pt=n.stateNode.containerInfo,Dn=!0,yr(t,e,n),pt=r,Dn=i;break;case 0:case 11:case 14:case 15:if(!wt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var s=i,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&ph(n,e,o),i=i.next}while(i!==r)}yr(t,e,n);break;case 1:if(!wt&&(us(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){Ke(n,e,a)}yr(t,e,n);break;case 21:yr(t,e,n);break;case 22:n.mode&1?(wt=(r=wt)||n.memoizedState!==null,yr(t,e,n),wt=r):yr(t,e,n);break;default:yr(t,e,n)}}function Rg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new FD),e.forEach(function(r){var i=MD.bind(null,t,r);n.has(r)||(n.add(r),r.then(i,i))})}}function xn(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:pt=a.stateNode,Dn=!1;break e;case 3:pt=a.stateNode.containerInfo,Dn=!0;break e;case 4:pt=a.stateNode.containerInfo,Dn=!0;break e}a=a.return}if(pt===null)throw Error(K(160));yE(s,o,i),pt=null,Dn=!1;var c=i.alternate;c!==null&&(c.return=null),i.return=null}catch(B){Ke(i,e,B)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)xE(e,t),e=e.sibling}function xE(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(xn(e,t),Nn(t),r&4){try{No(3,t,t.return),Wu(3,t)}catch(N){Ke(t,t.return,N)}try{No(5,t,t.return)}catch(N){Ke(t,t.return,N)}}break;case 1:xn(e,t),Nn(t),r&512&&n!==null&&us(n,n.return);break;case 5:if(xn(e,t),Nn(t),r&512&&n!==null&&us(n,n.return),t.flags&32){var i=t.stateNode;try{Jo(i,"")}catch(N){Ke(t,t.return,N)}}if(r&4&&(i=t.stateNode,i!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&UC(i,s),GB(a,o);var B=GB(a,s);for(o=0;o<c.length;o+=2){var h=c[o],p=c[o+1];h==="style"?WC(i,p):h==="dangerouslySetInnerHTML"?qC(i,p):h==="children"?Jo(i,p):Zh(i,h,p,B)}switch(a){case"input":LB(i,s);break;case"textarea":zC(i,s);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Bs(i,!!s.multiple,m,!1):g!==!!s.multiple&&(s.defaultValue!=null?Bs(i,!!s.multiple,s.defaultValue,!0):Bs(i,!!s.multiple,s.multiple?[]:"",!1))}i[ea]=s}catch(N){Ke(t,t.return,N)}}break;case 6:if(xn(e,t),Nn(t),r&4){if(t.stateNode===null)throw Error(K(162));i=t.stateNode,s=t.memoizedProps;try{i.nodeValue=s}catch(N){Ke(t,t.return,N)}}break;case 3:if(xn(e,t),Nn(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Qo(e.containerInfo)}catch(N){Ke(t,t.return,N)}break;case 4:xn(e,t),Nn(t);break;case 13:xn(e,t),Nn(t),i=t.child,i.flags&8192&&(s=i.memoizedState!==null,i.stateNode.isHidden=s,!s||i.alternate!==null&&i.alternate.memoizedState!==null||(Rd=We())),r&4&&Rg(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(wt=(B=wt)||h,xn(e,t),wt=B):xn(e,t),Nn(t),r&8192){if(B=t.memoizedState!==null,(t.stateNode.isHidden=B)&&!h&&t.mode&1)for(ne=t,h=t.child;h!==null;){for(p=ne=h;ne!==null;){switch(g=ne,m=g.child,g.tag){case 0:case 11:case 14:case 15:No(4,g,g.return);break;case 1:us(g,g.return);var D=g.stateNode;if(typeof D.componentWillUnmount=="function"){r=g,n=g.return;try{e=r,D.props=e.memoizedProps,D.state=e.memoizedState,D.componentWillUnmount()}catch(N){Ke(r,n,N)}}break;case 5:us(g,g.return);break;case 22:if(g.memoizedState!==null){Pg(p);continue}}m!==null?(m.return=g,ne=m):Pg(p)}h=h.sibling}e:for(h=null,p=t;;){if(p.tag===5){if(h===null){h=p;try{i=p.stateNode,B?(s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,c=p.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=KC("display",o))}catch(N){Ke(t,t.return,N)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=B?"":p.memoizedProps}catch(N){Ke(t,t.return,N)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:xn(e,t),Nn(t),r&4&&Rg(t);break;case 21:break;default:xn(e,t),Nn(t)}}function Nn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(EE(n)){var r=n;break e}n=n.return}throw Error(K(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Jo(i,""),r.flags&=-33);var s=Ag(t);mh(t,s,i);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Ag(t);gh(t,a,o);break;default:throw Error(K(161))}}catch(c){Ke(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function RD(t,e,n){ne=t,vE(t)}function vE(t,e,n){for(var r=(t.mode&1)!==0;ne!==null;){var i=ne,s=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||gl;if(!o){var a=i.alternate,c=a!==null&&a.memoizedState!==null||wt;a=gl;var B=wt;if(gl=o,(wt=c)&&!B)for(ne=i;ne!==null;)o=ne,c=o.child,o.tag===22&&o.memoizedState!==null?kg(i):c!==null?(c.return=o,ne=c):kg(i);for(;s!==null;)ne=s,vE(s),s=s.sibling;ne=i,gl=a,wt=B}Ng(t)}else i.subtreeFlags&8772&&s!==null?(s.return=i,ne=s):Ng(t)}}function Ng(t){for(;ne!==null;){var e=ne;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:wt||Wu(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!wt)if(n===null)r.componentDidMount();else{var i=e.elementType===e.type?n.memoizedProps:vn(e.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&mg(e,s,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}mg(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var B=e.alternate;if(B!==null){var h=B.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&Qo(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(K(163))}wt||e.flags&512&&fh(e)}catch(g){Ke(e,e.return,g)}}if(e===t){ne=null;break}if(n=e.sibling,n!==null){n.return=e.return,ne=n;break}ne=e.return}}function Pg(t){for(;ne!==null;){var e=ne;if(e===t){ne=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ne=n;break}ne=e.return}}function kg(t){for(;ne!==null;){var e=ne;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Wu(4,e)}catch(c){Ke(e,n,c)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var i=e.return;try{r.componentDidMount()}catch(c){Ke(e,i,c)}}var s=e.return;try{fh(e)}catch(c){Ke(e,s,c)}break;case 5:var o=e.return;try{fh(e)}catch(c){Ke(e,o,c)}}}catch(c){Ke(e,e.return,c)}if(e===t){ne=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ne=a;break}ne=e.return}}var ND=Math.ceil,pu=Br.ReactCurrentDispatcher,Fd=Br.ReactCurrentOwner,gn=Br.ReactCurrentBatchConfig,we=0,dt=null,Xe=null,gt=0,en=0,cs=ni(0),at=0,oa=null,Fi=0,Qu=0,Ad=0,Po=null,Mt=null,Rd=0,Ts=1/0,Wn=null,fu=!1,Ch=null,Or=null,ml=!1,Fr=null,gu=0,ko=0,Eh=null,Ml=-1,Gl=0;function Rt(){return we&6?We():Ml!==-1?Ml:Ml=We()}function jr(t){return t.mode&1?we&2&&gt!==0?gt&-gt:gD.transition!==null?(Gl===0&&(Gl=o0()),Gl):(t=Ie,t!==0||(t=window.event,t=t===void 0?16:d0(t.type)),t):1}function Tn(t,e,n,r){if(50<ko)throw ko=0,Eh=null,Error(K(185));Sa(t,n,r),(!(we&2)||t!==dt)&&(t===dt&&(!(we&2)&&(Qu|=n),at===4&&Tr(t,gt)),qt(t,r),n===1&&we===0&&!(e.mode&1)&&(Ts=We()+500,Ju&&ri()))}function qt(t,e){var n=t.callbackNode;g1(t,e);var r=Zl(t,t===dt?gt:0);if(r===0)n!==null&&zf(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&zf(n),e===1)t.tag===0?fD(Lg.bind(null,t)):R0(Lg.bind(null,t)),BD(function(){!(we&6)&&ri()}),n=null;else{switch(a0(r)){case 1:n=id;break;case 4:n=i0;break;case 16:n=Xl;break;case 536870912:n=s0;break;default:n=Xl}n=FE(n,DE.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function DE(t,e){if(Ml=-1,Gl=0,we&6)throw Error(K(327));var n=t.callbackNode;if(gs()&&t.callbackNode!==n)return null;var r=Zl(t,t===dt?gt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=mu(t,r);else{e=r;var i=we;we|=2;var s=_E();(dt!==t||gt!==e)&&(Wn=null,Ts=We()+500,xi(t,e));do try{LD();break}catch(a){wE(t,a)}while(!0);md(),pu.current=s,we=i,Xe!==null?e=0:(dt=null,gt=0,e=at)}if(e!==0){if(e===2&&(i=qB(t),i!==0&&(r=i,e=yh(t,i))),e===1)throw n=oa,xi(t,0),Tr(t,r),qt(t,We()),n;if(e===6)Tr(t,r);else{if(i=t.current.alternate,!(r&30)&&!PD(i)&&(e=mu(t,r),e===2&&(s=qB(t),s!==0&&(r=s,e=yh(t,s))),e===1))throw n=oa,xi(t,0),Tr(t,r),qt(t,We()),n;switch(t.finishedWork=i,t.finishedLanes=r,e){case 0:case 1:throw Error(K(345));case 2:Bi(t,Mt,Wn);break;case 3:if(Tr(t,r),(r&130023424)===r&&(e=Rd+500-We(),10<e)){if(Zl(t,0)!==0)break;if(i=t.suspendedLanes,(i&r)!==r){Rt(),t.pingedLanes|=t.suspendedLanes&i;break}t.timeoutHandle=eh(Bi.bind(null,t,Mt,Wn),e);break}Bi(t,Mt,Wn);break;case 4:if(Tr(t,r),(r&4194240)===r)break;for(e=t.eventTimes,i=-1;0<r;){var o=31-bn(r);s=1<<o,o=e[o],o>i&&(i=o),r&=~s}if(r=i,r=We()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*ND(r/1960))-r,10<r){t.timeoutHandle=eh(Bi.bind(null,t,Mt,Wn),r);break}Bi(t,Mt,Wn);break;case 5:Bi(t,Mt,Wn);break;default:throw Error(K(329))}}}return qt(t,We()),t.callbackNode===n?DE.bind(null,t):null}function yh(t,e){var n=Po;return t.current.memoizedState.isDehydrated&&(xi(t,e).flags|=256),t=mu(t,e),t!==2&&(e=Mt,Mt=n,e!==null&&xh(e)),t}function xh(t){Mt===null?Mt=t:Mt.push.apply(Mt,t)}function PD(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],s=i.getSnapshot;i=i.value;try{if(!In(s(),i))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tr(t,e){for(e&=~Ad,e&=~Qu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-bn(e),r=1<<n;t[n]=-1,e&=~r}}function Lg(t){if(we&6)throw Error(K(327));gs();var e=Zl(t,0);if(!(e&1))return qt(t,We()),null;var n=mu(t,e);if(t.tag!==0&&n===2){var r=qB(t);r!==0&&(e=r,n=yh(t,r))}if(n===1)throw n=oa,xi(t,0),Tr(t,e),qt(t,We()),n;if(n===6)throw Error(K(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Bi(t,Mt,Wn),qt(t,We()),null}function Nd(t,e){var n=we;we|=1;try{return t(e)}finally{we=n,we===0&&(Ts=We()+500,Ju&&ri())}}function Ai(t){Fr!==null&&Fr.tag===0&&!(we&6)&&gs();var e=we;we|=1;var n=gn.transition,r=Ie;try{if(gn.transition=null,Ie=1,t)return t()}finally{Ie=r,gn.transition=n,we=e,!(we&6)&&ri()}}function Pd(){en=cs.current,Ve(cs)}function xi(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,cD(n)),Xe!==null)for(n=Xe.return;n!==null;){var r=n;switch(pd(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&iu();break;case 3:_s(),Ve(zt),Ve(bt),Dd();break;case 5:vd(r);break;case 4:_s();break;case 13:Ve(Ue);break;case 19:Ve(Ue);break;case 10:Cd(r.type._context);break;case 22:case 23:Pd()}n=n.return}if(dt=t,Xe=t=Vr(t.current,null),gt=en=e,at=0,oa=null,Ad=Qu=Fi=0,Mt=Po=null,gi!==null){for(e=0;e<gi.length;e++)if(n=gi[e],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,s=n.pending;if(s!==null){var o=s.next;s.next=i,r.next=o}n.pending=r}gi=null}return t}function wE(t,e){do{var n=Xe;try{if(md(),Ol.current=du,hu){for(var r=ze.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}hu=!1}if(Si=0,Bt=it=ze=null,Ro=!1,ra=0,Fd.current=null,n===null||n.return===null){at=1,oa=e,Xe=null;break}e:{var s=t,o=n.return,a=n,c=e;if(e=gt,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var B=c,h=a,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var g=h.alternate;g?(h.updateQueue=g.updateQueue,h.memoizedState=g.memoizedState,h.lanes=g.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=Dg(o);if(m!==null){m.flags&=-257,wg(m,o,a,s,e),m.mode&1&&vg(s,B,e),e=m,c=B;var D=e.updateQueue;if(D===null){var N=new Set;N.add(c),e.updateQueue=N}else D.add(c);break e}else{if(!(e&1)){vg(s,B,e),kd();break e}c=Error(K(426))}}else if(Me&&a.mode&1){var M=Dg(o);if(M!==null){!(M.flags&65536)&&(M.flags|=256),wg(M,o,a,s,e),fd(bs(c,a));break e}}s=c=bs(c,a),at!==4&&(at=2),Po===null?Po=[s]:Po.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var T=aE(s,c,e);gg(s,T);break e;case 1:a=c;var v=s.type,A=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(Or===null||!Or.has(A)))){s.flags|=65536,e&=-e,s.lanes|=e;var G=lE(s,a,e);gg(s,G);break e}}s=s.return}while(s!==null)}TE(n)}catch(J){e=J,Xe===n&&n!==null&&(Xe=n=n.return);continue}break}while(!0)}function _E(){var t=pu.current;return pu.current=du,t===null?du:t}function kd(){(at===0||at===3||at===2)&&(at=4),dt===null||!(Fi&268435455)&&!(Qu&268435455)||Tr(dt,gt)}function mu(t,e){var n=we;we|=2;var r=_E();(dt!==t||gt!==e)&&(Wn=null,xi(t,e));do try{kD();break}catch(i){wE(t,i)}while(!0);if(md(),we=n,pu.current=r,Xe!==null)throw Error(K(261));return dt=null,gt=0,at}function kD(){for(;Xe!==null;)bE(Xe)}function LD(){for(;Xe!==null&&!a1();)bE(Xe)}function bE(t){var e=SE(t.alternate,t,en);t.memoizedProps=t.pendingProps,e===null?TE(t):Xe=e,Fd.current=null}function TE(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=SD(n,e),n!==null){n.flags&=32767,Xe=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{at=6,Xe=null;return}}else if(n=ID(n,e,en),n!==null){Xe=n;return}if(e=e.sibling,e!==null){Xe=e;return}Xe=e=t}while(e!==null);at===0&&(at=5)}function Bi(t,e,n){var r=Ie,i=gn.transition;try{gn.transition=null,Ie=1,OD(t,e,n,r)}finally{gn.transition=i,Ie=r}return null}function OD(t,e,n,r){do gs();while(Fr!==null);if(we&6)throw Error(K(327));n=t.finishedWork;var i=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(K(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(m1(t,s),t===dt&&(Xe=dt=null,gt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ml||(ml=!0,FE(Xl,function(){return gs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=gn.transition,gn.transition=null;var o=Ie;Ie=1;var a=we;we|=4,Fd.current=null,AD(t,n),xE(n,t),rD(XB),eu=!!$B,XB=$B=null,t.current=n,RD(n),l1(),we=a,Ie=o,gn.transition=s}else t.current=n;if(ml&&(ml=!1,Fr=t,gu=i),s=t.pendingLanes,s===0&&(Or=null),B1(n.stateNode),qt(t,We()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)i=e[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(fu)throw fu=!1,t=Ch,Ch=null,t;return gu&1&&t.tag!==0&&gs(),s=t.pendingLanes,s&1?t===Eh?ko++:(ko=0,Eh=t):ko=0,ri(),null}function gs(){if(Fr!==null){var t=a0(gu),e=gn.transition,n=Ie;try{if(gn.transition=null,Ie=16>t?16:t,Fr===null)var r=!1;else{if(t=Fr,Fr=null,gu=0,we&6)throw Error(K(331));var i=we;for(we|=4,ne=t.current;ne!==null;){var s=ne,o=s.child;if(ne.flags&16){var a=s.deletions;if(a!==null){for(var c=0;c<a.length;c++){var B=a[c];for(ne=B;ne!==null;){var h=ne;switch(h.tag){case 0:case 11:case 15:No(8,h,s)}var p=h.child;if(p!==null)p.return=h,ne=p;else for(;ne!==null;){h=ne;var g=h.sibling,m=h.return;if(CE(h),h===B){ne=null;break}if(g!==null){g.return=m,ne=g;break}ne=m}}}var D=s.alternate;if(D!==null){var N=D.child;if(N!==null){D.child=null;do{var M=N.sibling;N.sibling=null,N=M}while(N!==null)}}ne=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ne=o;else e:for(;ne!==null;){if(s=ne,s.flags&2048)switch(s.tag){case 0:case 11:case 15:No(9,s,s.return)}var T=s.sibling;if(T!==null){T.return=s.return,ne=T;break e}ne=s.return}}var v=t.current;for(ne=v;ne!==null;){o=ne;var A=o.child;if(o.subtreeFlags&2064&&A!==null)A.return=o,ne=A;else e:for(o=v;ne!==null;){if(a=ne,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Wu(9,a)}}catch(J){Ke(a,a.return,J)}if(a===o){ne=null;break e}var G=a.sibling;if(G!==null){G.return=a.return,ne=G;break e}ne=a.return}}if(we=i,ri(),Vn&&typeof Vn.onPostCommitFiberRoot=="function")try{Vn.onPostCommitFiberRoot(Mu,t)}catch{}r=!0}return r}finally{Ie=n,gn.transition=e}}return!1}function Og(t,e,n){e=bs(n,e),e=aE(t,e,1),t=Lr(t,e,1),e=Rt(),t!==null&&(Sa(t,1,e),qt(t,e))}function Ke(t,e,n){if(t.tag===3)Og(t,t,n);else for(;e!==null;){if(e.tag===3){Og(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Or===null||!Or.has(r))){t=bs(n,t),t=lE(e,t,1),e=Lr(e,t,1),t=Rt(),e!==null&&(Sa(e,1,t),qt(e,t));break}}e=e.return}}function jD(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=Rt(),t.pingedLanes|=t.suspendedLanes&n,dt===t&&(gt&n)===n&&(at===4||at===3&&(gt&130023424)===gt&&500>We()-Rd?xi(t,0):Ad|=n),qt(t,e)}function IE(t,e){e===0&&(t.mode&1?(e=al,al<<=1,!(al&130023424)&&(al=4194304)):e=1);var n=Rt();t=or(t,e),t!==null&&(Sa(t,e,n),qt(t,n))}function VD(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),IE(t,n)}function MD(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(K(314))}r!==null&&r.delete(e),IE(t,n)}var SE;SE=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||zt.current)Ht=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Ht=!1,TD(t,e,n);Ht=!!(t.flags&131072)}else Ht=!1,Me&&e.flags&1048576&&N0(e,au,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Vl(t,e),t=e.pendingProps;var i=vs(e,bt.current);fs(e,n),i=_d(null,e,r,t,i,n);var s=bd();return e.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Jt(r)?(s=!0,su(e)):s=!1,e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,yd(e),i.updater=Ku,e.stateNode=i,i._reactInternals=e,ah(e,r,t,n),e=ch(null,e,r,!0,s,n)):(e.tag=0,Me&&s&&dd(e),Ft(null,e,i,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Vl(t,e),t=e.pendingProps,i=r._init,r=i(r._payload),e.type=r,i=e.tag=HD(r),t=vn(r,t),i){case 0:e=uh(null,e,r,t,n);break e;case 1:e=Tg(null,e,r,t,n);break e;case 11:e=_g(null,e,r,t,n);break e;case 14:e=bg(null,e,r,vn(r.type,t),n);break e}throw Error(K(306,r,""))}return e;case 0:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:vn(r,i),uh(t,e,r,i,n);case 1:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:vn(r,i),Tg(t,e,r,i,n);case 3:e:{if(hE(e),t===null)throw Error(K(387));r=e.pendingProps,s=e.memoizedState,i=s.element,V0(t,e),cu(e,r,null,n);var o=e.memoizedState;if(r=o.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){i=bs(Error(K(423)),e),e=Ig(t,e,r,n,i);break e}else if(r!==i){i=bs(Error(K(424)),e),e=Ig(t,e,r,n,i);break e}else for(nn=kr(e.stateNode.containerInfo.firstChild),sn=e,Me=!0,wn=null,n=O0(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ds(),r===i){e=ar(t,e,n);break e}Ft(t,e,r,n)}e=e.child}return e;case 5:return M0(e),t===null&&ih(e),r=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,o=i.children,ZB(r,i)?o=null:s!==null&&ZB(r,s)&&(e.flags|=32),BE(t,e),Ft(t,e,o,n),e.child;case 6:return t===null&&ih(e),null;case 13:return dE(t,e,n);case 4:return xd(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=ws(e,null,r,n):Ft(t,e,r,n),e.child;case 11:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:vn(r,i),_g(t,e,r,i,n);case 7:return Ft(t,e,e.pendingProps,n),e.child;case 8:return Ft(t,e,e.pendingProps.children,n),e.child;case 12:return Ft(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,i=e.pendingProps,s=e.memoizedProps,o=i.value,Pe(lu,r._currentValue),r._currentValue=o,s!==null)if(In(s.value,o)){if(s.children===i.children&&!zt.current){e=ar(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var c=a.firstContext;c!==null;){if(c.context===r){if(s.tag===1){c=tr(-1,n&-n),c.tag=2;var B=s.updateQueue;if(B!==null){B=B.shared;var h=B.pending;h===null?c.next=c:(c.next=h.next,h.next=c),B.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),sh(s.return,n,e),a.lanes|=n;break}c=c.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(K(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),sh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Ft(t,e,i.children,n),e=e.child}return e;case 9:return i=e.type,r=e.pendingProps.children,fs(e,n),i=mn(i),r=r(i),e.flags|=1,Ft(t,e,r,n),e.child;case 14:return r=e.type,i=vn(r,e.pendingProps),i=vn(r.type,i),bg(t,e,r,i,n);case 15:return uE(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:vn(r,i),Vl(t,e),e.tag=1,Jt(r)?(t=!0,su(e)):t=!1,fs(e,n),oE(e,r,i),ah(e,r,i,n),ch(null,e,r,!0,t,n);case 19:return pE(t,e,n);case 22:return cE(t,e,n)}throw Error(K(156,e.tag))};function FE(t,e){return r0(t,e)}function GD(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fn(t,e,n,r){return new GD(t,e,n,r)}function Ld(t){return t=t.prototype,!(!t||!t.isReactComponent)}function HD(t){if(typeof t=="function")return Ld(t)?1:0;if(t!=null){if(t=t.$$typeof,t===td)return 11;if(t===nd)return 14}return 2}function Vr(t,e){var n=t.alternate;return n===null?(n=fn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Hl(t,e,n,r,i,s){var o=2;if(r=t,typeof t=="function")Ld(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case es:return vi(n.children,i,s,e);case ed:o=8,i|=8;break;case AB:return t=fn(12,n,e,i|2),t.elementType=AB,t.lanes=s,t;case RB:return t=fn(13,n,e,i),t.elementType=RB,t.lanes=s,t;case NB:return t=fn(19,n,e,i),t.elementType=NB,t.lanes=s,t;case MC:return Yu(n,i,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case jC:o=10;break e;case VC:o=9;break e;case td:o=11;break e;case nd:o=14;break e;case wr:o=16,r=null;break e}throw Error(K(130,t==null?t:typeof t,""))}return e=fn(o,n,e,i),e.elementType=t,e.type=r,e.lanes=s,e}function vi(t,e,n,r){return t=fn(7,t,r,e),t.lanes=n,t}function Yu(t,e,n,r){return t=fn(22,t,r,e),t.elementType=MC,t.lanes=n,t.stateNode={isHidden:!1},t}function BB(t,e,n){return t=fn(6,t,null,e),t.lanes=n,t}function hB(t,e,n){return e=fn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function UD(t,e,n,r,i){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qc(0),this.expirationTimes=qc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qc(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Od(t,e,n,r,i,s,o,a,c){return t=new UD(t,e,n,a,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=fn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},yd(s),t}function zD(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zi,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function AE(t){if(!t)return Jr;t=t._reactInternals;e:{if(ki(t)!==t||t.tag!==1)throw Error(K(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Jt(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(K(171))}if(t.tag===1){var n=t.type;if(Jt(n))return A0(t,n,e)}return e}function RE(t,e,n,r,i,s,o,a,c){return t=Od(n,r,!0,t,i,s,o,a,c),t.context=AE(null),n=t.current,r=Rt(),i=jr(n),s=tr(r,i),s.callback=e??null,Lr(n,s,i),t.current.lanes=i,Sa(t,i,r),qt(t,r),t}function $u(t,e,n,r){var i=e.current,s=Rt(),o=jr(i);return n=AE(n),e.context===null?e.context=n:e.pendingContext=n,e=tr(s,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Lr(i,e,o),t!==null&&(Tn(t,i,o,s),Ll(t,i,o)),o}function Cu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function jg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function jd(t,e){jg(t,e),(t=t.alternate)&&jg(t,e)}function JD(){return null}var NE=typeof reportError=="function"?reportError:function(t){console.error(t)};function Vd(t){this._internalRoot=t}Xu.prototype.render=Vd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(K(409));$u(t,e,null,null)};Xu.prototype.unmount=Vd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ai(function(){$u(null,t,null,null)}),e[sr]=null}};function Xu(t){this._internalRoot=t}Xu.prototype.unstable_scheduleHydration=function(t){if(t){var e=c0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<br.length&&e!==0&&e<br[n].priority;n++);br.splice(n,0,t),n===0&&h0(t)}};function Md(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Zu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Vg(){}function qD(t,e,n,r,i){if(i){if(typeof r=="function"){var s=r;r=function(){var B=Cu(o);s.call(B)}}var o=RE(e,r,t,0,null,!1,!1,"",Vg);return t._reactRootContainer=o,t[sr]=o.current,Xo(t.nodeType===8?t.parentNode:t),Ai(),o}for(;i=t.lastChild;)t.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var B=Cu(c);a.call(B)}}var c=Od(t,0,!1,null,null,!1,!1,"",Vg);return t._reactRootContainer=c,t[sr]=c.current,Xo(t.nodeType===8?t.parentNode:t),Ai(function(){$u(e,c,n,r)}),c}function ec(t,e,n,r,i){var s=n._reactRootContainer;if(s){var o=s;if(typeof i=="function"){var a=i;i=function(){var c=Cu(o);a.call(c)}}$u(e,o,t,i)}else o=qD(n,e,t,i,r);return Cu(o)}l0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=xo(e.pendingLanes);n!==0&&(sd(e,n|1),qt(e,We()),!(we&6)&&(Ts=We()+500,ri()))}break;case 13:Ai(function(){var r=or(t,1);if(r!==null){var i=Rt();Tn(r,t,1,i)}}),jd(t,1)}};od=function(t){if(t.tag===13){var e=or(t,134217728);if(e!==null){var n=Rt();Tn(e,t,134217728,n)}jd(t,134217728)}};u0=function(t){if(t.tag===13){var e=jr(t),n=or(t,e);if(n!==null){var r=Rt();Tn(n,t,e,r)}jd(t,e)}};c0=function(){return Ie};B0=function(t,e){var n=Ie;try{return Ie=t,e()}finally{Ie=n}};UB=function(t,e,n){switch(e){case"input":if(LB(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var i=zu(r);if(!i)throw Error(K(90));HC(r),LB(r,i)}}}break;case"textarea":zC(t,n);break;case"select":e=n.value,e!=null&&Bs(t,!!n.multiple,e,!1)}};$C=Nd;XC=Ai;var KD={usingClientEntryPoint:!1,Events:[Aa,is,zu,QC,YC,Nd]},go={findFiberByHostInstance:fi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},WD={bundleType:go.bundleType,version:go.version,rendererPackageName:go.rendererPackageName,rendererConfig:go.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Br.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=t0(t),t===null?null:t.stateNode},findFiberByHostInstance:go.findFiberByHostInstance||JD,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cl.isDisabled&&Cl.supportsFiber)try{Mu=Cl.inject(WD),Vn=Cl}catch{}}ln.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=KD;ln.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Md(e))throw Error(K(200));return zD(t,e,null,n)};ln.createRoot=function(t,e){if(!Md(t))throw Error(K(299));var n=!1,r="",i=NE;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=Od(t,1,!1,null,null,n,!1,r,i),t[sr]=e.current,Xo(t.nodeType===8?t.parentNode:t),new Vd(e)};ln.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(K(188)):(t=Object.keys(t).join(","),Error(K(268,t)));return t=t0(e),t=t===null?null:t.stateNode,t};ln.flushSync=function(t){return Ai(t)};ln.hydrate=function(t,e,n){if(!Zu(e))throw Error(K(200));return ec(null,t,e,!0,n)};ln.hydrateRoot=function(t,e,n){if(!Md(t))throw Error(K(405));var r=n!=null&&n.hydratedSources||null,i=!1,s="",o=NE;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=RE(e,null,t,1,n??null,i,!1,s,o),t[sr]=e.current,Xo(t),r)for(t=0;t<r.length;t++)n=r[t],i=n._getVersion,i=i(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,i]:e.mutableSourceEagerHydrationData.push(n,i);return new Xu(e)};ln.render=function(t,e,n){if(!Zu(e))throw Error(K(200));return ec(null,t,e,!1,n)};ln.unmountComponentAtNode=function(t){if(!Zu(t))throw Error(K(40));return t._reactRootContainer?(Ai(function(){ec(null,null,t,!1,function(){t._reactRootContainer=null,t[sr]=null})}),!0):!1};ln.unstable_batchedUpdates=Nd;ln.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!Zu(n))throw Error(K(200));if(t==null||t._reactInternals===void 0)throw Error(K(38));return ec(t,e,n,!1,r)};ln.version="18.3.1-next-f1338f8080-20240426";function PE(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(PE)}catch(t){console.error(t)}}PE(),PC.exports=ln;var QD=PC.exports,Mg=QD;SB.createRoot=Mg.createRoot,SB.hydrateRoot=Mg.hydrateRoot;const YD=()=>{};var Gg={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kE=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},$D=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const i=t[n++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=t[n++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=t[n++],o=t[n++],a=t[n++],c=((i&7)<<18|(s&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const s=t[n++],o=t[n++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},LE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<t.length;i+=3){const s=t[i],o=i+1<t.length,a=o?t[i+1]:0,c=i+2<t.length,B=c?t[i+2]:0,h=s>>2,p=(s&3)<<4|a>>4;let g=(a&15)<<2|B>>6,m=B&63;c||(m=64,o||(g=64)),r.push(n[h],n[p],n[g],n[m])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(kE(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):$D(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<t.length;){const s=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const B=i<t.length?n[t.charAt(i)]:64;++i;const p=i<t.length?n[t.charAt(i)]:64;if(++i,s==null||a==null||B==null||p==null)throw new XD;const g=s<<2|a>>4;if(r.push(g),B!==64){const m=a<<4&240|B>>2;if(r.push(m),p!==64){const D=B<<6&192|p;r.push(D)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class XD extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const ZD=function(t){const e=kE(t);return LE.encodeByteArray(e,!0)},Eu=function(t){return ZD(t).replace(/\./g,"")},ew=function(t){try{return LE.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tw(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nw=()=>tw().__FIREBASE_DEFAULTS__,rw=()=>{if(typeof process>"u"||typeof Gg>"u")return;const t=Gg.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},iw=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&ew(t[1]);return e&&JSON.parse(e)},Gd=()=>{try{return YD()||nw()||rw()||iw()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},sw=t=>{var e,n;return(n=(e=Gd())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},ow=t=>{const e=sw(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},OE=()=>{var t;return(t=Gd())==null?void 0:t.config};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aw{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lw(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",i=t.iat||0,s=t.sub||t.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...t};return[Eu(JSON.stringify(n)),Eu(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uw(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function cw(){var e;const t=(e=Gd())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Bw(){return!cw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function hw(){try{return typeof indexedDB=="object"}catch{return!1}}function dw(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var s;e(((s=i.error)==null?void 0:s.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pw="FirebaseError";class js extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=pw,Object.setPrototypeOf(this,js.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,jE.prototype.create)}}class jE{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?fw(s,r):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new js(i,a,r)}}function fw(t,e){try{let n=0,r="";for(;n<t.length;){const i=t.indexOf("{$",n);if(i===-1){r+=t.substring(n);break}const s=t.indexOf("}",i+2);if(s===-1){r+=t.substring(n);break}const o=t.substring(i+2,s),a=e[o];r+=t.substring(n,i)+(a!=null?String(a):`<${o}?>`),n=s+1}return r}catch{return t}}function yu(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const i of n){if(!r.includes(i))return!1;const s=t[i],o=e[i];if(Hg(s)&&Hg(o)){if(!yu(s,o))return!1}else if(s!==o)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function Hg(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aa(t){return t&&t._delegate?t._delegate:t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VE(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function gw(t){return(await fetch(t,{credentials:"include"})).ok}class la{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hi="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mw{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new aw;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Ew(e))try{this.getOrInitializeService({instanceIdentifier:hi})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=hi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=hi){return this.instances.has(e)}getOptions(e=hi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[s,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(s);r===a&&o.resolve(i)}return i}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);const s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Cw(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=hi){return this.component?this.component.multipleInstances?e:hi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Cw(t){return t===hi?void 0:t}function Ew(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yw{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new mw(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ve;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(ve||(ve={}));const xw={debug:ve.DEBUG,verbose:ve.VERBOSE,info:ve.INFO,warn:ve.WARN,error:ve.ERROR,silent:ve.SILENT},vw=ve.INFO,Dw={[ve.DEBUG]:"log",[ve.VERBOSE]:"log",[ve.INFO]:"info",[ve.WARN]:"warn",[ve.ERROR]:"error"},ww=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),i=Dw[e];if(i)console[i](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ME{constructor(e){this.name=e,this._logLevel=vw,this._logHandler=ww,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ve))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?xw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ve.DEBUG,...e),this._logHandler(this,ve.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ve.VERBOSE,...e),this._logHandler(this,ve.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ve.INFO,...e),this._logHandler(this,ve.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ve.WARN,...e),this._logHandler(this,ve.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ve.ERROR,...e),this._logHandler(this,ve.ERROR,...e)}}const _w=(t,e)=>e.some(n=>t instanceof n);let Ug,zg;function bw(){return Ug||(Ug=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Tw(){return zg||(zg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const GE=new WeakMap,vh=new WeakMap,HE=new WeakMap,dB=new WeakMap,Hd=new WeakMap;function Iw(t){const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("success",s),t.removeEventListener("error",o)},s=()=>{n(Mr(t.result)),i()},o=()=>{r(t.error),i()};t.addEventListener("success",s),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&GE.set(n,t)}).catch(()=>{}),Hd.set(e,t),e}function Sw(t){if(vh.has(t))return;const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("complete",s),t.removeEventListener("error",o),t.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",s),t.addEventListener("error",o),t.addEventListener("abort",o)});vh.set(t,e)}let Dh={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return vh.get(t);if(e==="objectStoreNames")return t.objectStoreNames||HE.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Mr(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Fw(t){Dh=t(Dh)}function Aw(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(pB(this),e,...n);return HE.set(r,e.sort?e.sort():[e]),Mr(r)}:Tw().includes(t)?function(...e){return t.apply(pB(this),e),Mr(GE.get(this))}:function(...e){return Mr(t.apply(pB(this),e))}}function Rw(t){return typeof t=="function"?Aw(t):(t instanceof IDBTransaction&&Sw(t),_w(t,bw())?new Proxy(t,Dh):t)}function Mr(t){if(t instanceof IDBRequest)return Iw(t);if(dB.has(t))return dB.get(t);const e=Rw(t);return e!==t&&(dB.set(t,e),Hd.set(e,t)),e}const pB=t=>Hd.get(t);function Nw(t,e,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){const o=indexedDB.open(t,e),a=Mr(o);return r&&o.addEventListener("upgradeneeded",c=>{r(Mr(o.result),c.oldVersion,c.newVersion,Mr(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",B=>i(B.oldVersion,B.newVersion,B))}).catch(()=>{}),a}const Pw=["get","getKey","getAll","getAllKeys","count"],kw=["put","add","delete","clear"],fB=new Map;function Jg(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(fB.get(e))return fB.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,i=kw.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Pw.includes(n)))return;const s=async function(o,...a){const c=this.transaction(o,i?"readwrite":"readonly");let B=c.store;return r&&(B=B.index(a.shift())),(await Promise.all([B[n](...a),i&&c.done]))[0]};return fB.set(e,s),s}Fw(t=>({...t,get:(e,n,r)=>Jg(e,n)||t.get(e,n,r),has:(e,n)=>!!Jg(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Ow(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function Ow(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const wh="@firebase/app",qg="0.16.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lr=new ME("@firebase/app"),jw="@firebase/app-compat",Vw="@firebase/analytics-compat",Mw="@firebase/analytics",Gw="@firebase/app-check-compat",Hw="@firebase/app-check",Uw="@firebase/auth",zw="@firebase/auth-compat",Jw="@firebase/database",qw="@firebase/data-connect",Kw="@firebase/database-compat",Ww="@firebase/functions",Qw="@firebase/functions-compat",Yw="@firebase/installations",$w="@firebase/installations-compat",Xw="@firebase/messaging",Zw="@firebase/messaging-compat",e_="@firebase/performance",t_="@firebase/performance-compat",n_="@firebase/remote-config",r_="@firebase/remote-config-compat",i_="@firebase/storage",s_="@firebase/storage-compat",o_="@firebase/firestore",a_="@firebase/ai",l_="@firebase/firestore-compat",u_="firebase",c_="12.19.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _h="[DEFAULT]",B_={[wh]:"fire-core",[jw]:"fire-core-compat",[Mw]:"fire-analytics",[Vw]:"fire-analytics-compat",[Hw]:"fire-app-check",[Gw]:"fire-app-check-compat",[Uw]:"fire-auth",[zw]:"fire-auth-compat",[Jw]:"fire-rtdb",[qw]:"fire-data-connect",[Kw]:"fire-rtdb-compat",[Ww]:"fire-fn",[Qw]:"fire-fn-compat",[Yw]:"fire-iid",[$w]:"fire-iid-compat",[Xw]:"fire-fcm",[Zw]:"fire-fcm-compat",[e_]:"fire-perf",[t_]:"fire-perf-compat",[n_]:"fire-rc",[r_]:"fire-rc-compat",[i_]:"fire-gcs",[s_]:"fire-gcs-compat",[o_]:"fire-fst",[l_]:"fire-fst-compat",[a_]:"fire-vertex","fire-js":"fire-js",[u_]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xu=new Map,h_=new Map,bh=new Map;function Kg(t,e){try{t.container.addComponent(e)}catch(n){lr.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function vu(t){const e=t.name;if(bh.has(e))return lr.debug(`There were multiple attempts to register component ${e}.`),!1;bh.set(e,t);for(const n of xu.values())Kg(n,t);for(const n of h_.values())Kg(n,t);return!0}function d_(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function p_(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const f_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Zn=new jE("app","Firebase",f_);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class g_{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new la("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Zn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const m_=c_;function UE(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:_h,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw Zn.create("bad-app-name",{appName:String(i)});if(n||(n=OE()),!n)throw Zn.create("no-options");const s=xu.get(i);if(s)if(yu(n,s.options)){if(yu(r,s.config))return s;throw Zn.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(s.config),newValue:JSON.stringify(r)})}else throw Zn.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(s.options),newValue:JSON.stringify(n)});const o=new yw(i);for(const c of bh.values())o.addComponent(c);const a=new g_(n,r,o);return xu.set(i,a),a}function C_(t=_h){const e=xu.get(t);if(!e&&t===_h&&OE())return UE();if(!e)throw Zn.create("no-app",{appName:t});return e}function ms(t,e,n){let r=B_[t]??t;n&&(r+=`-${n}`);const i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){const o=[`Unable to register library "${r}" with version "${e}":`];i&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&o.push("and"),s&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),lr.warn(o.join(" "));return}vu(new la(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E_="firebase-heartbeat-database",y_=1,ua="firebase-heartbeat-store";let gB=null;function zE(){return gB||(gB=Nw(E_,y_,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ua)}catch(n){console.warn(n)}}}}).catch(t=>{throw Zn.create("idb-open",{originalErrorMessage:t.message})})),gB}async function x_(t){try{const n=(await zE()).transaction(ua),r=await n.objectStore(ua).get(JE(t));return await n.done,r}catch(e){if(e instanceof js)lr.warn(e.message);else{const n=Zn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});lr.warn(n.message)}}}async function Wg(t,e){try{const r=(await zE()).transaction(ua,"readwrite");await r.objectStore(ua).put(e,JE(t)),await r.done}catch(n){if(n instanceof js)lr.warn(n.message);else{const r=Zn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});lr.warn(r.message)}}}function JE(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const v_=1024,D_=30;class w_{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new b_(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Qg();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>D_){const o=T_(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){lr.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Qg(),{heartbeatsToSend:r,unsentEntries:i}=__(this._heartbeatsCache.heartbeats),s=Eu(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(n){return lr.warn(n),""}}}function Qg(){return new Date().toISOString().substring(0,10)}function __(t,e=v_){const n=[];let r=t.slice();for(const i of t){const s=n.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Yg(n)>e){s.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Yg(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class b_{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return hw()?dw().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await x_(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Wg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Wg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Yg(t){return Eu(JSON.stringify({version:2,heartbeats:t})).length}function T_(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I_(t){vu(new la("platform-logger",e=>new Lw(e),"PRIVATE")),vu(new la("heartbeat",e=>new w_(e),"PRIVATE")),ms(wh,qg,t),ms(wh,qg,"esm2020"),ms("fire-js","")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */I_("");var S_="firebase",F_="12.19.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ms(S_,F_,"app");var $g=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Gr,qE;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(x,E){function _(){}_.prototype=E.prototype,x.F=E.prototype,x.prototype=new _,x.prototype.constructor=x,x.D=function(I,S,P){for(var y=Array(arguments.length-2),be=2;be<arguments.length;be++)y[be-2]=arguments[be];return E.prototype[S].apply(I,y)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(x,E,_){_||(_=0);const I=Array(16);if(typeof E=="string")for(var S=0;S<16;++S)I[S]=E.charCodeAt(_++)|E.charCodeAt(_++)<<8|E.charCodeAt(_++)<<16|E.charCodeAt(_++)<<24;else for(S=0;S<16;++S)I[S]=E[_++]|E[_++]<<8|E[_++]<<16|E[_++]<<24;E=x.g[0],_=x.g[1],S=x.g[2];let P=x.g[3],y;y=E+(P^_&(S^P))+I[0]+3614090360&4294967295,E=_+(y<<7&4294967295|y>>>25),y=P+(S^E&(_^S))+I[1]+3905402710&4294967295,P=E+(y<<12&4294967295|y>>>20),y=S+(_^P&(E^_))+I[2]+606105819&4294967295,S=P+(y<<17&4294967295|y>>>15),y=_+(E^S&(P^E))+I[3]+3250441966&4294967295,_=S+(y<<22&4294967295|y>>>10),y=E+(P^_&(S^P))+I[4]+4118548399&4294967295,E=_+(y<<7&4294967295|y>>>25),y=P+(S^E&(_^S))+I[5]+1200080426&4294967295,P=E+(y<<12&4294967295|y>>>20),y=S+(_^P&(E^_))+I[6]+2821735955&4294967295,S=P+(y<<17&4294967295|y>>>15),y=_+(E^S&(P^E))+I[7]+4249261313&4294967295,_=S+(y<<22&4294967295|y>>>10),y=E+(P^_&(S^P))+I[8]+1770035416&4294967295,E=_+(y<<7&4294967295|y>>>25),y=P+(S^E&(_^S))+I[9]+2336552879&4294967295,P=E+(y<<12&4294967295|y>>>20),y=S+(_^P&(E^_))+I[10]+4294925233&4294967295,S=P+(y<<17&4294967295|y>>>15),y=_+(E^S&(P^E))+I[11]+2304563134&4294967295,_=S+(y<<22&4294967295|y>>>10),y=E+(P^_&(S^P))+I[12]+1804603682&4294967295,E=_+(y<<7&4294967295|y>>>25),y=P+(S^E&(_^S))+I[13]+4254626195&4294967295,P=E+(y<<12&4294967295|y>>>20),y=S+(_^P&(E^_))+I[14]+2792965006&4294967295,S=P+(y<<17&4294967295|y>>>15),y=_+(E^S&(P^E))+I[15]+1236535329&4294967295,_=S+(y<<22&4294967295|y>>>10),y=E+(S^P&(_^S))+I[1]+4129170786&4294967295,E=_+(y<<5&4294967295|y>>>27),y=P+(_^S&(E^_))+I[6]+3225465664&4294967295,P=E+(y<<9&4294967295|y>>>23),y=S+(E^_&(P^E))+I[11]+643717713&4294967295,S=P+(y<<14&4294967295|y>>>18),y=_+(P^E&(S^P))+I[0]+3921069994&4294967295,_=S+(y<<20&4294967295|y>>>12),y=E+(S^P&(_^S))+I[5]+3593408605&4294967295,E=_+(y<<5&4294967295|y>>>27),y=P+(_^S&(E^_))+I[10]+38016083&4294967295,P=E+(y<<9&4294967295|y>>>23),y=S+(E^_&(P^E))+I[15]+3634488961&4294967295,S=P+(y<<14&4294967295|y>>>18),y=_+(P^E&(S^P))+I[4]+3889429448&4294967295,_=S+(y<<20&4294967295|y>>>12),y=E+(S^P&(_^S))+I[9]+568446438&4294967295,E=_+(y<<5&4294967295|y>>>27),y=P+(_^S&(E^_))+I[14]+3275163606&4294967295,P=E+(y<<9&4294967295|y>>>23),y=S+(E^_&(P^E))+I[3]+4107603335&4294967295,S=P+(y<<14&4294967295|y>>>18),y=_+(P^E&(S^P))+I[8]+1163531501&4294967295,_=S+(y<<20&4294967295|y>>>12),y=E+(S^P&(_^S))+I[13]+2850285829&4294967295,E=_+(y<<5&4294967295|y>>>27),y=P+(_^S&(E^_))+I[2]+4243563512&4294967295,P=E+(y<<9&4294967295|y>>>23),y=S+(E^_&(P^E))+I[7]+1735328473&4294967295,S=P+(y<<14&4294967295|y>>>18),y=_+(P^E&(S^P))+I[12]+2368359562&4294967295,_=S+(y<<20&4294967295|y>>>12),y=E+(_^S^P)+I[5]+4294588738&4294967295,E=_+(y<<4&4294967295|y>>>28),y=P+(E^_^S)+I[8]+2272392833&4294967295,P=E+(y<<11&4294967295|y>>>21),y=S+(P^E^_)+I[11]+1839030562&4294967295,S=P+(y<<16&4294967295|y>>>16),y=_+(S^P^E)+I[14]+4259657740&4294967295,_=S+(y<<23&4294967295|y>>>9),y=E+(_^S^P)+I[1]+2763975236&4294967295,E=_+(y<<4&4294967295|y>>>28),y=P+(E^_^S)+I[4]+1272893353&4294967295,P=E+(y<<11&4294967295|y>>>21),y=S+(P^E^_)+I[7]+4139469664&4294967295,S=P+(y<<16&4294967295|y>>>16),y=_+(S^P^E)+I[10]+3200236656&4294967295,_=S+(y<<23&4294967295|y>>>9),y=E+(_^S^P)+I[13]+681279174&4294967295,E=_+(y<<4&4294967295|y>>>28),y=P+(E^_^S)+I[0]+3936430074&4294967295,P=E+(y<<11&4294967295|y>>>21),y=S+(P^E^_)+I[3]+3572445317&4294967295,S=P+(y<<16&4294967295|y>>>16),y=_+(S^P^E)+I[6]+76029189&4294967295,_=S+(y<<23&4294967295|y>>>9),y=E+(_^S^P)+I[9]+3654602809&4294967295,E=_+(y<<4&4294967295|y>>>28),y=P+(E^_^S)+I[12]+3873151461&4294967295,P=E+(y<<11&4294967295|y>>>21),y=S+(P^E^_)+I[15]+530742520&4294967295,S=P+(y<<16&4294967295|y>>>16),y=_+(S^P^E)+I[2]+3299628645&4294967295,_=S+(y<<23&4294967295|y>>>9),y=E+(S^(_|~P))+I[0]+4096336452&4294967295,E=_+(y<<6&4294967295|y>>>26),y=P+(_^(E|~S))+I[7]+1126891415&4294967295,P=E+(y<<10&4294967295|y>>>22),y=S+(E^(P|~_))+I[14]+2878612391&4294967295,S=P+(y<<15&4294967295|y>>>17),y=_+(P^(S|~E))+I[5]+4237533241&4294967295,_=S+(y<<21&4294967295|y>>>11),y=E+(S^(_|~P))+I[12]+1700485571&4294967295,E=_+(y<<6&4294967295|y>>>26),y=P+(_^(E|~S))+I[3]+2399980690&4294967295,P=E+(y<<10&4294967295|y>>>22),y=S+(E^(P|~_))+I[10]+4293915773&4294967295,S=P+(y<<15&4294967295|y>>>17),y=_+(P^(S|~E))+I[1]+2240044497&4294967295,_=S+(y<<21&4294967295|y>>>11),y=E+(S^(_|~P))+I[8]+1873313359&4294967295,E=_+(y<<6&4294967295|y>>>26),y=P+(_^(E|~S))+I[15]+4264355552&4294967295,P=E+(y<<10&4294967295|y>>>22),y=S+(E^(P|~_))+I[6]+2734768916&4294967295,S=P+(y<<15&4294967295|y>>>17),y=_+(P^(S|~E))+I[13]+1309151649&4294967295,_=S+(y<<21&4294967295|y>>>11),y=E+(S^(_|~P))+I[4]+4149444226&4294967295,E=_+(y<<6&4294967295|y>>>26),y=P+(_^(E|~S))+I[11]+3174756917&4294967295,P=E+(y<<10&4294967295|y>>>22),y=S+(E^(P|~_))+I[2]+718787259&4294967295,S=P+(y<<15&4294967295|y>>>17),y=_+(P^(S|~E))+I[9]+3951481745&4294967295,x.g[0]=x.g[0]+E&4294967295,x.g[1]=x.g[1]+(S+(y<<21&4294967295|y>>>11))&4294967295,x.g[2]=x.g[2]+S&4294967295,x.g[3]=x.g[3]+P&4294967295}r.prototype.v=function(x,E){E===void 0&&(E=x.length);const _=E-this.blockSize,I=this.C;let S=this.h,P=0;for(;P<E;){if(S==0)for(;P<=_;)i(this,x,P),P+=this.blockSize;if(typeof x=="string"){for(;P<E;)if(I[S++]=x.charCodeAt(P++),S==this.blockSize){i(this,I),S=0;break}}else for(;P<E;)if(I[S++]=x[P++],S==this.blockSize){i(this,I),S=0;break}}this.h=S,this.o+=E},r.prototype.A=function(){var x=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);x[0]=128;for(var E=1;E<x.length-8;++E)x[E]=0;E=this.o*8;for(var _=x.length-8;_<x.length;++_)x[_]=E&255,E/=256;for(this.v(x),x=Array(16),E=0,_=0;_<4;++_)for(let I=0;I<32;I+=8)x[E++]=this.g[_]>>>I&255;return x};function s(x,E){var _=a;return Object.prototype.hasOwnProperty.call(_,x)?_[x]:_[x]=E(x)}function o(x,E){this.h=E;const _=[];let I=!0;for(let S=x.length-1;S>=0;S--){const P=x[S]|0;I&&P==E||(_[S]=P,I=!1)}this.g=_}var a={};function c(x){return-128<=x&&x<128?s(x,function(E){return new o([E|0],E<0?-1:0)}):new o([x|0],x<0?-1:0)}function B(x){if(isNaN(x)||!isFinite(x))return p;if(x<0)return M(B(-x));const E=[];let _=1;for(let I=0;x>=_;I++)E[I]=x/_|0,_*=4294967296;return new o(E,0)}function h(x,E){if(x.length==0)throw Error("number format error: empty string");if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(x.charAt(0)=="-")return M(h(x.substring(1),E));if(x.indexOf("-")>=0)throw Error('number format error: interior "-" character');const _=B(Math.pow(E,8));let I=p;for(let P=0;P<x.length;P+=8){var S=Math.min(8,x.length-P);const y=parseInt(x.substring(P,P+S),E);S<8?(S=B(Math.pow(E,S)),I=I.j(S).add(B(y))):(I=I.j(_),I=I.add(B(y)))}return I}var p=c(0),g=c(1),m=c(16777216);t=o.prototype,t.m=function(){if(N(this))return-M(this).m();let x=0,E=1;for(let _=0;_<this.g.length;_++){const I=this.i(_);x+=(I>=0?I:4294967296+I)*E,E*=4294967296}return x},t.toString=function(x){if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(D(this))return"0";if(N(this))return"-"+M(this).toString(x);const E=B(Math.pow(x,6));var _=this;let I="";for(;;){const S=G(_,E).g;_=T(_,S.j(E));let P=((_.g.length>0?_.g[0]:_.h)>>>0).toString(x);if(_=S,D(_))return P+I;for(;P.length<6;)P="0"+P;I=P+I}},t.i=function(x){return x<0?0:x<this.g.length?this.g[x]:this.h};function D(x){if(x.h!=0)return!1;for(let E=0;E<x.g.length;E++)if(x.g[E]!=0)return!1;return!0}function N(x){return x.h==-1}t.l=function(x){return x=T(this,x),N(x)?-1:D(x)?0:1};function M(x){const E=x.g.length,_=[];for(let I=0;I<E;I++)_[I]=~x.g[I];return new o(_,~x.h).add(g)}t.abs=function(){return N(this)?M(this):this},t.add=function(x){const E=Math.max(this.g.length,x.g.length),_=[];let I=0;for(let S=0;S<=E;S++){let P=I+(this.i(S)&65535)+(x.i(S)&65535),y=(P>>>16)+(this.i(S)>>>16)+(x.i(S)>>>16);I=y>>>16,P&=65535,y&=65535,_[S]=y<<16|P}return new o(_,_[_.length-1]&-2147483648?-1:0)};function T(x,E){return x.add(M(E))}t.j=function(x){if(D(this)||D(x))return p;if(N(this))return N(x)?M(this).j(M(x)):M(M(this).j(x));if(N(x))return M(this.j(M(x)));if(this.l(m)<0&&x.l(m)<0)return B(this.m()*x.m());const E=this.g.length+x.g.length,_=[];for(var I=0;I<2*E;I++)_[I]=0;for(I=0;I<this.g.length;I++)for(let S=0;S<x.g.length;S++){const P=this.i(I)>>>16,y=this.i(I)&65535,be=x.i(S)>>>16,Qe=x.i(S)&65535;_[2*I+2*S]+=y*Qe,v(_,2*I+2*S),_[2*I+2*S+1]+=P*Qe,v(_,2*I+2*S+1),_[2*I+2*S+1]+=y*be,v(_,2*I+2*S+1),_[2*I+2*S+2]+=P*be,v(_,2*I+2*S+2)}for(x=0;x<E;x++)_[x]=_[2*x+1]<<16|_[2*x];for(x=E;x<2*E;x++)_[x]=0;return new o(_,0)};function v(x,E){for(;(x[E]&65535)!=x[E];)x[E+1]+=x[E]>>>16,x[E]&=65535,E++}function A(x,E){this.g=x,this.h=E}function G(x,E){if(D(E))throw Error("division by zero");if(D(x))return new A(p,p);if(N(x))return E=G(M(x),E),new A(M(E.g),M(E.h));if(N(E))return E=G(x,M(E)),new A(M(E.g),E.h);if(x.g.length>30){if(N(x)||N(E))throw Error("slowDivide_ only works with positive integers.");for(var _=g,I=E;I.l(x)<=0;)_=J(_),I=J(I);var S=Y(_,1),P=Y(I,1);for(I=Y(I,2),_=Y(_,2);!D(I);){var y=P.add(I);y.l(x)<=0&&(S=S.add(_),P=y),I=Y(I,1),_=Y(_,1)}return E=T(x,S.j(E)),new A(S,E)}for(S=p;x.l(E)>=0;){for(_=Math.max(1,Math.floor(x.m()/E.m())),I=Math.ceil(Math.log(_)/Math.LN2),I=I<=48?1:Math.pow(2,I-48),P=B(_),y=P.j(E);N(y)||y.l(x)>0;)_-=I,P=B(_),y=P.j(E);D(P)&&(P=g),S=S.add(P),x=T(x,y)}return new A(S,x)}t.B=function(x){return G(this,x).h},t.and=function(x){const E=Math.max(this.g.length,x.g.length),_=[];for(let I=0;I<E;I++)_[I]=this.i(I)&x.i(I);return new o(_,this.h&x.h)},t.or=function(x){const E=Math.max(this.g.length,x.g.length),_=[];for(let I=0;I<E;I++)_[I]=this.i(I)|x.i(I);return new o(_,this.h|x.h)},t.xor=function(x){const E=Math.max(this.g.length,x.g.length),_=[];for(let I=0;I<E;I++)_[I]=this.i(I)^x.i(I);return new o(_,this.h^x.h)};function J(x){const E=x.g.length+1,_=[];for(let I=0;I<E;I++)_[I]=x.i(I)<<1|x.i(I-1)>>>31;return new o(_,x.h)}function Y(x,E){const _=E>>5;E%=32;const I=x.g.length-_,S=[];for(let P=0;P<I;P++)S[P]=E>0?x.i(P+_)>>>E|x.i(P+_+1)<<32-E:x.i(P+_);return new o(S,x.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,qE=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=B,o.fromString=h,Gr=o}).apply(typeof $g<"u"?$g:typeof self<"u"?self:typeof window<"u"?window:{});var El=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var KE,Do,WE,Ul,Th,QE,YE,$E;(function(){var t,e=Object.defineProperty;function n(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof El=="object"&&El];for(var d=0;d<u.length;++d){var f=u[d];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=n(this);function i(u,d){if(d)e:{var f=r;u=u.split(".");for(var C=0;C<u.length-1;C++){var k=u[C];if(!(k in f))break e;f=f[k]}u=u[u.length-1],C=f[u],d=d(C),d!=C&&d!=null&&e(f,u,{configurable:!0,writable:!0,value:d})}}i("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(u){return u||function(d){var f=[],C;for(C in d)Object.prototype.hasOwnProperty.call(d,C)&&f.push([C,d[C]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},o=this||self;function a(u){var d=typeof u;return d=="object"&&u!=null||d=="function"}function c(u,d,f){return u.call.apply(u.bind,arguments)}function B(u,d,f){return B=c,B.apply(null,arguments)}function h(u,d){var f=Array.prototype.slice.call(arguments,1);return function(){var C=f.slice();return C.push.apply(C,arguments),u.apply(this,C)}}function p(u,d){function f(){}f.prototype=d.prototype,u.Z=d.prototype,u.prototype=new f,u.prototype.constructor=u,u.Ob=function(C,k,L){for(var X=Array(arguments.length-2),fe=2;fe<arguments.length;fe++)X[fe-2]=arguments[fe];return d.prototype[k].apply(C,X)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function m(u){const d=u.length;if(d>0){const f=Array(d);for(let C=0;C<d;C++)f[C]=u[C];return f}return[]}function D(u,d){for(let C=1;C<arguments.length;C++){const k=arguments[C];var f=typeof k;if(f=f!="object"?f:k?Array.isArray(k)?"array":f:"null",f=="array"||f=="object"&&typeof k.length=="number"){f=u.length||0;const L=k.length||0;u.length=f+L;for(let X=0;X<L;X++)u[f+X]=k[X]}else u.push(k)}}class N{constructor(d,f){this.i=d,this.j=f,this.h=0,this.g=null}get(){let d;return this.h>0?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function M(u){o.setTimeout(()=>{throw u},0)}function T(){var u=x;let d=null;return u.g&&(d=u.g,u.g=u.g.next,u.g||(u.h=null),d.next=null),d}class v{constructor(){this.h=this.g=null}add(d,f){const C=A.get();C.set(d,f),this.h?this.h.next=C:this.g=C,this.h=C}}var A=new N(()=>new G,u=>u.reset());class G{constructor(){this.next=this.g=this.h=null}set(d,f){this.h=d,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let J,Y=!1,x=new v,E=()=>{const u=Promise.resolve(void 0);J=()=>{u.then(_)}};function _(){for(var u;u=T();){try{u.h.call(u.g)}catch(f){M(f)}var d=A;d.j(u),d.h<100&&(d.h++,u.next=d.g,d.g=u)}Y=!1}function I(){this.u=this.u,this.C=this.C}I.prototype.u=!1,I.prototype.dispose=function(){this.u||(this.u=!0,this.N())},I.prototype[Symbol.dispose]=function(){this.dispose()},I.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function S(u,d){this.type=u,this.g=this.target=d,this.defaultPrevented=!1}S.prototype.h=function(){this.defaultPrevented=!0};var P=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var u=!1,d=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const f=()=>{};o.addEventListener("test",f,d),o.removeEventListener("test",f,d)}catch{}return u}();function y(u){return/^[\s\xa0]*$/.test(u)}function be(u,d){S.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,d)}p(be,S),be.prototype.init=function(u,d){const f=this.type=u.type,C=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=d,d=u.relatedTarget,d||(f=="mouseover"?d=u.fromElement:f=="mouseout"&&(d=u.toElement)),this.relatedTarget=d,C?(this.clientX=C.clientX!==void 0?C.clientX:C.pageX,this.clientY=C.clientY!==void 0?C.clientY:C.pageY,this.screenX=C.screenX||0,this.screenY=C.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&be.Z.h.call(this)},be.prototype.h=function(){be.Z.h.call(this);const u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Qe="closure_listenable_"+(Math.random()*1e6|0),Fn=0;function kt(u,d,f,C,k){this.listener=u,this.proxy=null,this.src=d,this.type=f,this.capture=!!C,this.ha=k,this.key=++Fn,this.da=this.fa=!1}function Z(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function q(u,d,f){for(const C in u)d.call(f,u[C],C,u)}function se(u,d){for(const f in u)d.call(void 0,u[f],f,u)}function de(u){const d={};for(const f in u)d[f]=u[f];return d}const _e="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function hr(u,d){let f,C;for(let k=1;k<arguments.length;k++){C=arguments[k];for(f in C)u[f]=C[f];for(let L=0;L<_e.length;L++)f=_e[L],Object.prototype.hasOwnProperty.call(C,f)&&(u[f]=C[f])}}function Lt(u){this.src=u,this.g={},this.h=0}Lt.prototype.add=function(u,d,f,C,k){const L=u.toString();u=this.g[L],u||(u=this.g[L]=[],this.h++);const X=yn(u,d,C,k);return X>-1?(d=u[X],f||(d.fa=!1)):(d=new kt(d,this.src,L,!!C,k),d.fa=f,u.push(d)),d};function ii(u,d){const f=d.type;if(f in u.g){var C=u.g[f],k=Array.prototype.indexOf.call(C,d,void 0),L;(L=k>=0)&&Array.prototype.splice.call(C,k,1),L&&(Z(d),u.g[f].length==0&&(delete u.g[f],u.h--))}}function yn(u,d,f,C){for(let k=0;k<u.length;++k){const L=u[k];if(!L.da&&L.listener==d&&L.capture==!!f&&L.ha==C)return k}return-1}var dr="closure_lm_"+(Math.random()*1e6|0),yc={};function Np(u,d,f,C,k){if(Array.isArray(d)){for(let L=0;L<d.length;L++)Np(u,d[L],f,C,k);return null}return f=Lp(f),u&&u[Qe]?u.J(d,f,a(C)?!!C.capture:!1,k):Jx(u,d,f,!1,C,k)}function Jx(u,d,f,C,k,L){if(!d)throw Error("Invalid event type");const X=a(k)?!!k.capture:!!k;let fe=vc(u);if(fe||(u[dr]=fe=new Lt(u)),f=fe.add(d,f,C,X,L),f.proxy)return f;if(C=qx(),f.proxy=C,C.src=u,C.listener=f,u.addEventListener)P||(k=X),k===void 0&&(k=!1),u.addEventListener(d.toString(),C,k);else if(u.attachEvent)u.attachEvent(kp(d.toString()),C);else if(u.addListener&&u.removeListener)u.addListener(C);else throw Error("addEventListener and attachEvent are unavailable.");return f}function qx(){function u(f){return d.call(u.src,u.listener,f)}const d=Kx;return u}function Pp(u,d,f,C,k){if(Array.isArray(d))for(var L=0;L<d.length;L++)Pp(u,d[L],f,C,k);else C=a(C)?!!C.capture:!!C,f=Lp(f),u&&u[Qe]?(u=u.i,L=String(d).toString(),L in u.g&&(d=u.g[L],f=yn(d,f,C,k),f>-1&&(Z(d[f]),Array.prototype.splice.call(d,f,1),d.length==0&&(delete u.g[L],u.h--)))):u&&(u=vc(u))&&(d=u.g[d.toString()],u=-1,d&&(u=yn(d,f,C,k)),(f=u>-1?d[u]:null)&&xc(f))}function xc(u){if(typeof u!="number"&&u&&!u.da){var d=u.src;if(d&&d[Qe])ii(d.i,u);else{var f=u.type,C=u.proxy;d.removeEventListener?d.removeEventListener(f,C,u.capture):d.detachEvent?d.detachEvent(kp(f),C):d.addListener&&d.removeListener&&d.removeListener(C),(f=vc(d))?(ii(f,u),f.h==0&&(f.src=null,d[dr]=null)):Z(u)}}}function kp(u){return u in yc?yc[u]:yc[u]="on"+u}function Kx(u,d){if(u.da)u=!0;else{d=new be(d,this);const f=u.listener,C=u.ha||u.src;u.fa&&xc(u),u=f.call(C,d)}return u}function vc(u){return u=u[dr],u instanceof Lt?u:null}var Dc="__closure_events_fn_"+(Math.random()*1e9>>>0);function Lp(u){return typeof u=="function"?u:(u[Dc]||(u[Dc]=function(d){return u.handleEvent(d)}),u[Dc])}function Et(){I.call(this),this.i=new Lt(this),this.M=this,this.G=null}p(Et,I),Et.prototype[Qe]=!0,Et.prototype.removeEventListener=function(u,d,f,C){Pp(this,u,d,f,C)};function It(u,d){var f,C=u.G;if(C)for(f=[];C;C=C.G)f.push(C);if(u=u.M,C=d.type||d,typeof d=="string")d=new S(d,u);else if(d instanceof S)d.target=d.target||u;else{var k=d;d=new S(C,u),hr(d,k)}k=!0;let L,X;if(f)for(X=f.length-1;X>=0;X--)L=d.g=f[X],k=za(L,C,!0,d)&&k;if(L=d.g=u,k=za(L,C,!0,d)&&k,k=za(L,C,!1,d)&&k,f)for(X=0;X<f.length;X++)L=d.g=f[X],k=za(L,C,!1,d)&&k}Et.prototype.N=function(){if(Et.Z.N.call(this),this.i){var u=this.i;for(const d in u.g){const f=u.g[d];for(let C=0;C<f.length;C++)Z(f[C]);delete u.g[d],u.h--}}this.G=null},Et.prototype.J=function(u,d,f,C){return this.i.add(String(u),d,!1,f,C)},Et.prototype.K=function(u,d,f,C){return this.i.add(String(u),d,!0,f,C)};function za(u,d,f,C){if(d=u.i.g[String(d)],!d)return!0;d=d.concat();let k=!0;for(let L=0;L<d.length;++L){const X=d[L];if(X&&!X.da&&X.capture==f){const fe=X.listener,rt=X.ha||X.src;X.fa&&ii(u.i,X),k=fe.call(rt,C)!==!1&&k}}return k&&!C.defaultPrevented}function Wx(u,d){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=B(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(d)>2147483647?-1:o.setTimeout(u,d||0)}function Op(u){u.g=Wx(()=>{u.g=null,u.i&&(u.i=!1,Op(u))},u.l);const d=u.h;u.h=null,u.m.apply(null,d)}class Qx extends I{constructor(d,f){super(),this.m=d,this.l=f,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:Op(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function qs(u){I.call(this),this.h=u,this.g={}}p(qs,I);var jp=[];function Vp(u){q(u.g,function(d,f){this.g.hasOwnProperty(f)&&xc(d)},u),u.g={}}qs.prototype.N=function(){qs.Z.N.call(this),Vp(this)},qs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var wc=o.JSON.stringify,Yx=o.JSON.parse,$x=class{stringify(u){return o.JSON.stringify(u,void 0)}parse(u){return o.JSON.parse(u,void 0)}};function Mp(){}function Gp(){}var Ks={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function _c(){S.call(this,"d")}p(_c,S);function bc(){S.call(this,"c")}p(bc,S);var si={},Hp=null;function Ja(){return Hp=Hp||new Et}si.Ia="serverreachability";function Up(u){S.call(this,si.Ia,u)}p(Up,S);function Ws(u){const d=Ja();It(d,new Up(d))}si.STAT_EVENT="statevent";function zp(u,d){S.call(this,si.STAT_EVENT,u),this.stat=d}p(zp,S);function St(u){const d=Ja();It(d,new zp(d,u))}si.Ja="timingevent";function Jp(u,d){S.call(this,si.Ja,u),this.size=d}p(Jp,S);function Qs(u,d){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){u()},d)}function Ys(){this.g=!0}Ys.prototype.ua=function(){this.g=!1};function Xx(u,d,f,C,k,L){u.info(function(){if(u.g)if(L){var X="",fe=L.split("&");for(let Fe=0;Fe<fe.length;Fe++){var rt=fe[Fe].split("=");if(rt.length>1){const ut=rt[0];rt=rt[1];const Rn=ut.split("_");X=Rn.length>=2&&Rn[1]=="type"?X+(ut+"="+rt+"&"):X+(ut+"=redacted&")}}}else X=null;else X=L;return"XMLHTTP REQ ("+C+") [attempt "+k+"]: "+d+`
`+f+`
`+X})}function Zx(u,d,f,C,k,L,X){u.info(function(){return"XMLHTTP RESP ("+C+") [ attempt "+k+"]: "+d+`
`+f+`
`+L+" "+X})}function Gi(u,d,f,C){u.info(function(){return"XMLHTTP TEXT ("+d+"): "+tv(u,f)+(C?" "+C:"")})}function ev(u,d){u.info(function(){return"TIMEOUT: "+d})}Ys.prototype.info=function(){};function tv(u,d){if(!u.g)return d;if(!d)return null;try{const L=JSON.parse(d);if(L){for(u=0;u<L.length;u++)if(Array.isArray(L[u])){var f=L[u];if(!(f.length<2)){var C=f[1];if(Array.isArray(C)&&!(C.length<1)){var k=C[0];if(k!="noop"&&k!="stop"&&k!="close")for(let X=1;X<C.length;X++)C[X]=""}}}}return wc(L)}catch{return d}}var qa={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},qp={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Kp;function Tc(){}p(Tc,Mp),Tc.prototype.g=function(){return new XMLHttpRequest},Kp=new Tc;function $s(u){return encodeURIComponent(String(u))}function nv(u){var d=1;u=u.split(":");const f=[];for(;d>0&&u.length;)f.push(u.shift()),d--;return u.length&&f.push(u.join(":")),f}function pr(u,d,f,C){this.j=u,this.i=d,this.l=f,this.S=C||1,this.V=new qs(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Wp}function Wp(){this.i=null,this.g="",this.h=!1}var Qp={},Ic={};function Sc(u,d,f){u.M=1,u.A=Wa(An(d)),u.u=f,u.R=!0,Yp(u,null)}function Yp(u,d){u.F=Date.now(),Ka(u),u.B=An(u.A);var f=u.B,C=u.S;Array.isArray(C)||(C=[String(C)]),cf(f.i,"t",C),u.C=0,f=u.j.L,u.h=new Wp,u.g=If(u.j,f?d:null,!u.u),u.P>0&&(u.O=new Qx(B(u.Y,u,u.g),u.P)),d=u.V,f=u.g,C=u.ba;var k="readystatechange";Array.isArray(k)||(k&&(jp[0]=k.toString()),k=jp);for(let L=0;L<k.length;L++){const X=Np(f,k[L],C||d.handleEvent,!1,d.h||d);if(!X)break;d.g[X.key]=X}d=u.J?de(u.J):{},u.u?(u.v||(u.v="POST"),d["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,d)):(u.v="GET",u.g.ea(u.B,u.v,null,d)),Ws(),Xx(u.i,u.v,u.B,u.l,u.S,u.u)}pr.prototype.ba=function(u){u=u.target;const d=this.O;d&&mr(u)==3?d.j():this.Y(u)},pr.prototype.Y=function(u){try{if(u==this.g)e:{const fe=mr(this.g),rt=this.g.ya(),Fe=this.g.ca();if(!(fe<3)&&(fe!=3||this.g&&(this.h.h||this.g.la()||mf(this.g)))){this.K||fe!=4||rt==7||(rt==8||Fe<=0?Ws(3):Ws(2)),Fc(this);var d=this.g.ca();this.X=d;var f=rv(this);if(this.o=d==200,Zx(this.i,this.v,this.B,this.l,this.S,fe,d),this.o){if(this.U&&!this.L){t:{if(this.g){var C,k=this.g;if((C=k.g?k.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!y(C)){var L=C;break t}}L=null}if(u=L)Gi(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Ac(this,u);else{this.o=!1,this.m=3,St(12),oi(this),Xs(this);break e}}if(this.R){u=!0;let ut;for(;!this.K&&this.C<f.length;)if(ut=iv(this,f),ut==Ic){fe==4&&(this.m=4,St(14),u=!1),Gi(this.i,this.l,null,"[Incomplete Response]");break}else if(ut==Qp){this.m=4,St(15),Gi(this.i,this.l,f,"[Invalid Chunk]"),u=!1;break}else Gi(this.i,this.l,ut,null),Ac(this,ut);if($p(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),fe!=4||f.length!=0||this.h.h||(this.m=1,St(16),u=!1),this.o=this.o&&u,!u)Gi(this.i,this.l,f,"[Invalid Chunked Response]"),oi(this),Xs(this);else if(f.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Vc(X),X.P=!0,St(11))}}else Gi(this.i,this.l,f,null),Ac(this,f);fe==4&&oi(this),this.o&&!this.K&&(fe==4?wf(this.j,this):(this.o=!1,Ka(this)))}else Cv(this.g),d==400&&f.indexOf("Unknown SID")>0?(this.m=3,St(12)):(this.m=0,St(13)),oi(this),Xs(this)}}}catch{}finally{}};function rv(u){if(!$p(u))return u.g.la();const d=mf(u.g);if(d==="")return"";let f="";const C=d.length,k=mr(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return oi(u),Xs(u),"";u.h.i=new o.TextDecoder}for(let L=0;L<C;L++)u.h.h=!0,f+=u.h.i.decode(d[L],{stream:!(k&&L==C-1)});return d.length=0,u.h.g+=f,u.C=0,u.h.g}function $p(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function iv(u,d){var f=u.C,C=d.indexOf(`
`,f);return C==-1?Ic:(f=Number(d.substring(f,C)),isNaN(f)?Qp:(C+=1,C+f>d.length?Ic:(d=d.slice(C,C+f),u.C=C+f,d)))}pr.prototype.cancel=function(){this.K=!0,oi(this)};function Ka(u){u.T=Date.now()+u.H,Xp(u,u.H)}function Xp(u,d){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Qs(B(u.aa,u),d)}function Fc(u){u.D&&(o.clearTimeout(u.D),u.D=null)}pr.prototype.aa=function(){this.D=null;const u=Date.now();u-this.T>=0?(ev(this.i,this.B),this.M!=2&&(Ws(),St(17)),oi(this),this.m=2,Xs(this)):Xp(this,this.T-u)};function Xs(u){u.j.I==0||u.K||wf(u.j,u)}function oi(u){Fc(u);var d=u.O;d&&typeof d.dispose=="function"&&d.dispose(),u.O=null,Vp(u.V),u.g&&(d=u.g,u.g=null,d.abort(),d.dispose())}function Ac(u,d){try{var f=u.j;if(f.I!=0&&(f.g==u||Rc(f.h,u))){if(!u.L&&Rc(f.h,u)&&f.I==3){try{var C=f.Ba.g.parse(d)}catch{C=null}if(Array.isArray(C)&&C.length==3){var k=C;if(k[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<u.F)Za(f),$a(f);else break e;jc(f),St(18)}}else f.xa=k[1],0<f.xa-f.K&&k[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Qs(B(f.Va,f),6e3));tf(f.h)<=1&&f.ta&&(f.ta=void 0)}else li(f,11)}else if((u.L||f.g==u)&&Za(f),!y(d))for(k=f.Ba.g.parse(d),d=0;d<k.length;d++){let Fe=k[d];const ut=Fe[0];if(!(ut<=f.K))if(f.K=ut,Fe=Fe[1],f.I==2)if(Fe[0]=="c"){f.M=Fe[1],f.ba=Fe[2];const Rn=Fe[3];Rn!=null&&(f.ka=Rn,f.j.info("VER="+f.ka));const ui=Fe[4];ui!=null&&(f.za=ui,f.j.info("SVER="+f.za));const Cr=Fe[5];Cr!=null&&typeof Cr=="number"&&Cr>0&&(C=1.5*Cr,f.O=C,f.j.info("backChannelRequestTimeoutMs_="+C)),C=f;const Er=u.g;if(Er){const tl=Er.g?Er.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(tl){var L=C.h;L.g||tl.indexOf("spdy")==-1&&tl.indexOf("quic")==-1&&tl.indexOf("h2")==-1||(L.j=L.l,L.g=new Set,L.h&&(Nc(L,L.h),L.h=null))}if(C.G){const Mc=Er.g?Er.g.getResponseHeader("X-HTTP-Session-Id"):null;Mc&&(C.wa=Mc,ke(C.J,C.G,Mc))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-u.F,f.j.info("Handshake RTT: "+f.T+"ms")),C=f;var X=u;if(C.na=Tf(C,C.L?C.ba:null,C.W),X.L){nf(C.h,X);var fe=X,rt=C.O;rt&&(fe.H=rt),fe.D&&(Fc(fe),Ka(fe)),C.g=X}else vf(C);f.i.length>0&&Xa(f)}else Fe[0]!="stop"&&Fe[0]!="close"||li(f,7);else f.I==3&&(Fe[0]=="stop"||Fe[0]=="close"?Fe[0]=="stop"?li(f,7):Oc(f):Fe[0]!="noop"&&f.l&&f.l.qa(Fe),f.A=0)}}Ws(4)}catch{}}var sv=class{constructor(u,d){this.g=u,this.map=d}};function Zp(u){this.l=u||10,o.PerformanceNavigationTiming?(u=o.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function ef(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function tf(u){return u.h?1:u.g?u.g.size:0}function Rc(u,d){return u.h?u.h==d:u.g?u.g.has(d):!1}function Nc(u,d){u.g?u.g.add(d):u.h=d}function nf(u,d){u.h&&u.h==d?u.h=null:u.g&&u.g.has(d)&&u.g.delete(d)}Zp.prototype.cancel=function(){if(this.i=rf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function rf(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let d=u.i;for(const f of u.g.values())d=d.concat(f.G);return d}return m(u.i)}var sf=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function ov(u,d){if(u){u=u.split("&");for(let f=0;f<u.length;f++){const C=u[f].indexOf("=");let k,L=null;C>=0?(k=u[f].substring(0,C),L=u[f].substring(C+1)):k=u[f],d(k,L?decodeURIComponent(L.replace(/\+/g," ")):"")}}}function fr(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let d;u instanceof fr?(this.l=u.l,Zs(this,u.j),this.o=u.o,this.g=u.g,eo(this,u.u),this.h=u.h,Pc(this,Bf(u.i)),this.m=u.m):u&&(d=String(u).match(sf))?(this.l=!1,Zs(this,d[1]||"",!0),this.o=to(d[2]||""),this.g=to(d[3]||"",!0),eo(this,d[4]),this.h=to(d[5]||"",!0),Pc(this,d[6]||"",!0),this.m=to(d[7]||"")):(this.l=!1,this.i=new ro(null,this.l))}fr.prototype.toString=function(){const u=[];var d=this.j;d&&u.push(no(d,of,!0),":");var f=this.g;return(f||d=="file")&&(u.push("//"),(d=this.o)&&u.push(no(d,of,!0),"@"),u.push($s(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&u.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&u.push("/"),u.push(no(f,f.charAt(0)=="/"?uv:lv,!0))),(f=this.i.toString())&&u.push("?",f),(f=this.m)&&u.push("#",no(f,Bv)),u.join("")},fr.prototype.resolve=function(u){const d=An(this);let f=!!u.j;f?Zs(d,u.j):f=!!u.o,f?d.o=u.o:f=!!u.g,f?d.g=u.g:f=u.u!=null;var C=u.h;if(f)eo(d,u.u);else if(f=!!u.h){if(C.charAt(0)!="/")if(this.g&&!this.h)C="/"+C;else{var k=d.h.lastIndexOf("/");k!=-1&&(C=d.h.slice(0,k+1)+C)}if(k=C,k==".."||k==".")C="";else if(k.indexOf("./")!=-1||k.indexOf("/.")!=-1){C=k.lastIndexOf("/",0)==0,k=k.split("/");const L=[];for(let X=0;X<k.length;){const fe=k[X++];fe=="."?C&&X==k.length&&L.push(""):fe==".."?((L.length>1||L.length==1&&L[0]!="")&&L.pop(),C&&X==k.length&&L.push("")):(L.push(fe),C=!0)}C=L.join("/")}else C=k}return f?d.h=C:f=u.i.toString()!=="",f?Pc(d,Bf(u.i)):f=!!u.m,f&&(d.m=u.m),d};function An(u){return new fr(u)}function Zs(u,d,f){u.j=f?to(d,!0):d,u.j&&(u.j=u.j.replace(/:$/,""))}function eo(u,d){if(d){if(d=Number(d),isNaN(d)||d<0)throw Error("Bad port number "+d);u.u=d}else u.u=null}function Pc(u,d,f){d instanceof ro?(u.i=d,hv(u.i,u.l)):(f||(d=no(d,cv)),u.i=new ro(d,u.l))}function ke(u,d,f){u.i.set(d,f)}function Wa(u){return ke(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function to(u,d){return u?d?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function no(u,d,f){return typeof u=="string"?(u=encodeURI(u).replace(d,av),f&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function av(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var of=/[#\/\?@]/g,lv=/[#\?:]/g,uv=/[#\?]/g,cv=/[#\?@]/g,Bv=/#/g;function ro(u,d){this.h=this.g=null,this.i=u||null,this.j=!!d}function ai(u){u.g||(u.g=new Map,u.h=0,u.i&&ov(u.i,function(d,f){u.add(decodeURIComponent(d.replace(/\+/g," ")),f)}))}t=ro.prototype,t.add=function(u,d){ai(this),this.i=null,u=Hi(this,u);let f=this.g.get(u);return f||this.g.set(u,f=[]),f.push(d),this.h+=1,this};function af(u,d){ai(u),d=Hi(u,d),u.g.has(d)&&(u.i=null,u.h-=u.g.get(d).length,u.g.delete(d))}function lf(u,d){return ai(u),d=Hi(u,d),u.g.has(d)}t.forEach=function(u,d){ai(this),this.g.forEach(function(f,C){f.forEach(function(k){u.call(d,k,C,this)},this)},this)};function uf(u,d){ai(u);let f=[];if(typeof d=="string")lf(u,d)&&(f=f.concat(u.g.get(Hi(u,d))));else for(u=Array.from(u.g.values()),d=0;d<u.length;d++)f=f.concat(u[d]);return f}t.set=function(u,d){return ai(this),this.i=null,u=Hi(this,u),lf(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[d]),this.h+=1,this},t.get=function(u,d){return u?(u=uf(this,u),u.length>0?String(u[0]):d):d};function cf(u,d,f){af(u,d),f.length>0&&(u.i=null,u.g.set(Hi(u,d),m(f)),u.h+=f.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],d=Array.from(this.g.keys());for(let C=0;C<d.length;C++){var f=d[C];const k=$s(f);f=uf(this,f);for(let L=0;L<f.length;L++){let X=k;f[L]!==""&&(X+="="+$s(f[L])),u.push(X)}}return this.i=u.join("&")};function Bf(u){const d=new ro;return d.i=u.i,u.g&&(d.g=new Map(u.g),d.h=u.h),d}function Hi(u,d){return d=String(d),u.j&&(d=d.toLowerCase()),d}function hv(u,d){d&&!u.j&&(ai(u),u.i=null,u.g.forEach(function(f,C){const k=C.toLowerCase();C!=k&&(af(this,C),cf(this,k,f))},u)),u.j=d}function dv(u,d){const f=new Ys;if(o.Image){const C=new Image;C.onload=h(gr,f,"TestLoadImage: loaded",!0,d,C),C.onerror=h(gr,f,"TestLoadImage: error",!1,d,C),C.onabort=h(gr,f,"TestLoadImage: abort",!1,d,C),C.ontimeout=h(gr,f,"TestLoadImage: timeout",!1,d,C),o.setTimeout(function(){C.ontimeout&&C.ontimeout()},1e4),C.src=u}else d(!1)}function pv(u,d){const f=new Ys,C=new AbortController,k=setTimeout(()=>{C.abort(),gr(f,"TestPingServer: timeout",!1,d)},1e4);fetch(u,{signal:C.signal}).then(L=>{clearTimeout(k),L.ok?gr(f,"TestPingServer: ok",!0,d):gr(f,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(k),gr(f,"TestPingServer: error",!1,d)})}function gr(u,d,f,C,k){try{k&&(k.onload=null,k.onerror=null,k.onabort=null,k.ontimeout=null),C(f)}catch{}}function fv(){this.g=new $x}function kc(u){this.i=u.Sb||null,this.h=u.ab||!1}p(kc,Mp),kc.prototype.g=function(){return new Qa(this.i,this.h)};function Qa(u,d){Et.call(this),this.H=u,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}p(Qa,Et),t=Qa.prototype,t.open=function(u,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=d,this.readyState=1,so(this)},t.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const d={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(d.body=u),(this.H||o).fetch(new Request(this.D,d)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,io(this)),this.readyState=0},t.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,so(this)),this.g&&(this.readyState=3,so(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;hf(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function hf(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}t.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var d=u.value?u.value:new Uint8Array(0);(d=this.B.decode(d,{stream:!u.done}))&&(this.response=this.responseText+=d)}u.done?io(this):so(this),this.readyState==3&&hf(this)}},t.Oa=function(u){this.g&&(this.response=this.responseText=u,io(this))},t.Na=function(u){this.g&&(this.response=u,io(this))},t.ga=function(){this.g&&io(this)};function io(u){u.readyState=4,u.l=null,u.j=null,u.B=null,so(u)}t.setRequestHeader=function(u,d){this.A.append(u,d)},t.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],d=this.h.entries();for(var f=d.next();!f.done;)f=f.value,u.push(f[0]+": "+f[1]),f=d.next();return u.join(`\r
`)};function so(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Qa.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function df(u){let d="";return q(u,function(f,C){d+=C,d+=":",d+=f,d+=`\r
`}),d}function Lc(u,d,f){e:{for(C in f){var C=!1;break e}C=!0}C||(f=df(f),typeof u=="string"?f!=null&&$s(f):ke(u,d,f))}function qe(u){Et.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}p(qe,Et);var gv=/^https?$/i,mv=["POST","PUT"];t=qe.prototype,t.Fa=function(u){this.H=u},t.ea=function(u,d,f,C){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);d=d?d.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Kp.g(),this.g.onreadystatechange=g(B(this.Ca,this));try{this.B=!0,this.g.open(d,String(u),!0),this.B=!1}catch(L){pf(this,L);return}if(u=f||"",f=new Map(this.headers),C)if(Object.getPrototypeOf(C)===Object.prototype)for(var k in C)f.set(k,C[k]);else if(typeof C.keys=="function"&&typeof C.get=="function")for(const L of C.keys())f.set(L,C.get(L));else throw Error("Unknown input type for opt_headers: "+String(C));C=Array.from(f.keys()).find(L=>L.toLowerCase()=="content-type"),k=o.FormData&&u instanceof o.FormData,!(Array.prototype.indexOf.call(mv,d,void 0)>=0)||C||k||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[L,X]of f)this.g.setRequestHeader(L,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(L){pf(this,L)}};function pf(u,d){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=d,u.o=5,ff(u),Ya(u)}function ff(u){u.A||(u.A=!0,It(u,"complete"),It(u,"error"))}t.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,It(this,"complete"),It(this,"abort"),Ya(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ya(this,!0)),qe.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?gf(this):this.Xa())},t.Xa=function(){gf(this)};function gf(u){if(u.h&&typeof s<"u"){if(u.v&&mr(u)==4)setTimeout(u.Ca.bind(u),0);else if(It(u,"readystatechange"),mr(u)==4){u.h=!1;try{const L=u.ca();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var f;if(!(f=d)){var C;if(C=L===0){let X=String(u.D).match(sf)[1]||null;!X&&o.self&&o.self.location&&(X=o.self.location.protocol.slice(0,-1)),C=!gv.test(X?X.toLowerCase():"")}f=C}if(f)It(u,"complete"),It(u,"success");else{u.o=6;try{var k=mr(u)>2?u.g.statusText:""}catch{k=""}u.l=k+" ["+u.ca()+"]",ff(u)}}finally{Ya(u)}}}}function Ya(u,d){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);const f=u.g;u.g=null,d||It(u,"ready");try{f.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function mr(u){return u.g?u.g.readyState:0}t.ca=function(){try{return mr(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(u){if(this.g){var d=this.g.responseText;return u&&d.indexOf(u)==0&&(d=d.substring(u.length)),Yx(d)}};function mf(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function Cv(u){const d={};u=(u.g&&mr(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let C=0;C<u.length;C++){if(y(u[C]))continue;var f=nv(u[C]);const k=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const L=d[k]||[];d[k]=L,L.push(f)}se(d,function(C){return C.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function oo(u,d,f){return f&&f.internalChannelParams&&f.internalChannelParams[u]||d}function Cf(u){this.za=0,this.i=[],this.j=new Ys,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=oo("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=oo("baseRetryDelayMs",5e3,u),this.Za=oo("retryDelaySeedMs",1e4,u),this.Ta=oo("forwardChannelMaxRetries",2,u),this.va=oo("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new Zp(u&&u.concurrentRequestLimit),this.Ba=new fv,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=Cf.prototype,t.ka=8,t.I=1,t.connect=function(u,d,f,C){St(0),this.W=u,this.H=d||{},f&&C!==void 0&&(this.H.OSID=f,this.H.OAID=C),this.F=this.X,this.J=Tf(this,null,this.W),Xa(this)};function Oc(u){if(Ef(u),u.I==3){var d=u.V++,f=An(u.J);if(ke(f,"SID",u.M),ke(f,"RID",d),ke(f,"TYPE","terminate"),ao(u,f),d=new pr(u,u.j,d),d.M=2,d.A=Wa(An(f)),f=!1,o.navigator&&o.navigator.sendBeacon)try{f=o.navigator.sendBeacon(d.A.toString(),"")}catch{}!f&&o.Image&&(new Image().src=d.A,f=!0),f||(d.g=If(d.j,null),d.g.ea(d.A)),d.F=Date.now(),Ka(d)}bf(u)}function $a(u){u.g&&(Vc(u),u.g.cancel(),u.g=null)}function Ef(u){$a(u),u.v&&(o.clearTimeout(u.v),u.v=null),Za(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&o.clearTimeout(u.m),u.m=null)}function Xa(u){if(!ef(u.h)&&!u.m){u.m=!0;var d=u.Ea;J||E(),Y||(J(),Y=!0),x.add(d,u),u.D=0}}function Ev(u,d){return tf(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=d.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Qs(B(u.Ea,u,d),_f(u,u.D)),u.D++,!0)}t.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;const k=new pr(this,this.j,u);let L=this.o;if(this.U&&(L?(L=de(L),hr(L,this.U)):L=this.U),this.u!==null||this.R||(k.J=L,L=null),this.S)e:{for(var d=0,f=0;f<this.i.length;f++){t:{var C=this.i[f];if("__data__"in C.map&&(C=C.map.__data__,typeof C=="string")){C=C.length;break t}C=void 0}if(C===void 0)break;if(d+=C,d>4096){d=f;break e}if(d===4096||f===this.i.length-1){d=f+1;break e}}d=1e3}else d=1e3;d=xf(this,k,d),f=An(this.J),ke(f,"RID",u),ke(f,"CVER",22),this.G&&ke(f,"X-HTTP-Session-Id",this.G),ao(this,f),L&&(this.R?d="headers="+$s(df(L))+"&"+d:this.u&&Lc(f,this.u,L)),Nc(this.h,k),this.Ra&&ke(f,"TYPE","init"),this.S?(ke(f,"$req",d),ke(f,"SID","null"),k.U=!0,Sc(k,f,null)):Sc(k,f,d),this.I=2}}else this.I==3&&(u?yf(this,u):this.i.length==0||ef(this.h)||yf(this))};function yf(u,d){var f;d?f=d.l:f=u.V++;const C=An(u.J);ke(C,"SID",u.M),ke(C,"RID",f),ke(C,"AID",u.K),ao(u,C),u.u&&u.o&&Lc(C,u.u,u.o),f=new pr(u,u.j,f,u.D+1),u.u===null&&(f.J=u.o),d&&(u.i=d.G.concat(u.i)),d=xf(u,f,1e3),f.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),Nc(u.h,f),Sc(f,C,d)}function ao(u,d){u.H&&q(u.H,function(f,C){ke(d,C,f)}),u.l&&q({},function(f,C){ke(d,C,f)})}function xf(u,d,f){f=Math.min(u.i.length,f);const C=u.l?B(u.l.Ka,u.l,u):null;e:{var k=u.i;let fe=-1;for(;;){const rt=["count="+f];fe==-1?f>0?(fe=k[0].g,rt.push("ofs="+fe)):fe=0:rt.push("ofs="+fe);let Fe=!0;for(let ut=0;ut<f;ut++){var L=k[ut].g;const Rn=k[ut].map;if(L-=fe,L<0)fe=Math.max(0,k[ut].g-100),Fe=!1;else try{L="req"+L+"_"||"";try{var X=Rn instanceof Map?Rn:Object.entries(Rn);for(const[ui,Cr]of X){let Er=Cr;a(Cr)&&(Er=wc(Cr)),rt.push(L+ui+"="+encodeURIComponent(Er))}}catch(ui){throw rt.push(L+"type="+encodeURIComponent("_badmap")),ui}}catch{C&&C(Rn)}}if(Fe){X=rt.join("&");break e}}X=void 0}return u=u.i.splice(0,f),d.G=u,X}function vf(u){if(!u.g&&!u.v){u.Y=1;var d=u.Da;J||E(),Y||(J(),Y=!0),x.add(d,u),u.A=0}}function jc(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Qs(B(u.Da,u),_f(u,u.A)),u.A++,!0)}t.Da=function(){if(this.v=null,Df(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Qs(B(this.Wa,this),u)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,St(10),$a(this),Df(this))};function Vc(u){u.B!=null&&(o.clearTimeout(u.B),u.B=null)}function Df(u){u.g=new pr(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var d=An(u.na);ke(d,"RID","rpc"),ke(d,"SID",u.M),ke(d,"AID",u.K),ke(d,"CI",u.F?"0":"1"),!u.F&&u.ia&&ke(d,"TO",u.ia),ke(d,"TYPE","xmlhttp"),ao(u,d),u.u&&u.o&&Lc(d,u.u,u.o),u.O&&(u.g.H=u.O);var f=u.g;u=u.ba,f.M=1,f.A=Wa(An(d)),f.u=null,f.R=!0,Yp(f,u)}t.Va=function(){this.C!=null&&(this.C=null,$a(this),jc(this),St(19))};function Za(u){u.C!=null&&(o.clearTimeout(u.C),u.C=null)}function wf(u,d){var f=null;if(u.g==d){Za(u),Vc(u),u.g=null;var C=2}else if(Rc(u.h,d))f=d.G,nf(u.h,d),C=1;else return;if(u.I!=0){if(d.o)if(C==1){f=d.u?d.u.length:0,d=Date.now()-d.F;var k=u.D;C=Ja(),It(C,new Jp(C,f)),Xa(u)}else vf(u);else if(k=d.m,k==3||k==0&&d.X>0||!(C==1&&Ev(u,d)||C==2&&jc(u)))switch(f&&f.length>0&&(d=u.h,d.i=d.i.concat(f)),k){case 1:li(u,5);break;case 4:li(u,10);break;case 3:li(u,6);break;default:li(u,2)}}}function _f(u,d){let f=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(f*=2),f*d}function li(u,d){if(u.j.info("Error code "+d),d==2){var f=B(u.bb,u),C=u.Ua;const k=!C;C=new fr(C||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Zs(C,"https"),Wa(C),k?dv(C.toString(),f):pv(C.toString(),f)}else St(2);u.I=0,u.l&&u.l.pa(d),bf(u),Ef(u)}t.bb=function(u){u?(this.j.info("Successfully pinged google.com"),St(2)):(this.j.info("Failed to ping google.com"),St(1))};function bf(u){if(u.I=0,u.ja=[],u.l){const d=rf(u.h);(d.length!=0||u.i.length!=0)&&(D(u.ja,d),D(u.ja,u.i),u.h.i.length=0,m(u.i),u.i.length=0),u.l.oa()}}function Tf(u,d,f){var C=f instanceof fr?An(f):new fr(f);if(C.g!="")d&&(C.g=d+"."+C.g),eo(C,C.u);else{var k=o.location;C=k.protocol,d=d?d+"."+k.hostname:k.hostname,k=+k.port;const L=new fr(null);C&&Zs(L,C),d&&(L.g=d),k&&eo(L,k),f&&(L.h=f),C=L}return f=u.G,d=u.wa,f&&d&&ke(C,f,d),ke(C,"VER",u.ka),ao(u,C),C}function If(u,d,f){if(d&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return d=u.Aa&&!u.ma?new qe(new kc({ab:f})):new qe(u.ma),d.Fa(u.L),d}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function Sf(){}t=Sf.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function el(){}el.prototype.g=function(u,d){return new $t(u,d)};function $t(u,d){Et.call(this),this.g=new Cf(d),this.l=u,this.h=d&&d.messageUrlParams||null,u=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(u?u["X-WebChannel-Content-Type"]=d.messageContentType:u={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.sa&&(u?u["X-WebChannel-Client-Profile"]=d.sa:u={"X-WebChannel-Client-Profile":d.sa}),this.g.U=u,(u=d&&d.Qb)&&!y(u)&&(this.g.u=u),this.A=d&&d.supportsCrossDomainXhr||!1,this.v=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!y(d)&&(this.g.G=d,u=this.h,u!==null&&d in u&&(u=this.h,d in u&&delete u[d])),this.j=new Ui(this)}p($t,Et),$t.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},$t.prototype.close=function(){Oc(this.g)},$t.prototype.o=function(u){var d=this.g;if(typeof u=="string"){var f={};f.__data__=u,u=f}else this.v&&(f={},f.__data__=wc(u),u=f);d.i.push(new sv(d.Ya++,u)),d.I==3&&Xa(d)},$t.prototype.N=function(){this.g.l=null,delete this.j,Oc(this.g),delete this.g,$t.Z.N.call(this)};function Ff(u){_c.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var d=u.__sm__;if(d){e:{for(const f in d){u=f;break e}u=void 0}(this.i=u)&&(u=this.i,d=d!==null&&u in d?d[u]:void 0),this.data=d}else this.data=u}p(Ff,_c);function Af(){bc.call(this),this.status=1}p(Af,bc);function Ui(u){this.g=u}p(Ui,Sf),Ui.prototype.ra=function(){It(this.g,"a")},Ui.prototype.qa=function(u){It(this.g,new Ff(u))},Ui.prototype.pa=function(u){It(this.g,new Af)},Ui.prototype.oa=function(){It(this.g,"b")},el.prototype.createWebChannel=el.prototype.g,$t.prototype.send=$t.prototype.o,$t.prototype.open=$t.prototype.m,$t.prototype.close=$t.prototype.close,$E=function(){return new el},YE=function(){return Ja()},QE=si,Th={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},qa.NO_ERROR=0,qa.TIMEOUT=8,qa.HTTP_ERROR=6,Ul=qa,qp.COMPLETE="complete",WE=qp,Gp.EventType=Ks,Ks.OPEN="a",Ks.CLOSE="b",Ks.ERROR="c",Ks.MESSAGE="d",Et.prototype.listen=Et.prototype.J,Do=Gp,qe.prototype.listenOnce=qe.prototype.K,qe.prototype.getLastError=qe.prototype.Ha,qe.prototype.getLastErrorCode=qe.prototype.ya,qe.prototype.getStatus=qe.prototype.ca,qe.prototype.getResponseJson=qe.prototype.La,qe.prototype.getResponseText=qe.prototype.la,qe.prototype.send=qe.prototype.ea,qe.prototype.setWithCredentials=qe.prototype.Fa,KE=qe}).apply(typeof El<"u"?El:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.8.6
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository github:le0pard/re2js
* @license MIT
*/var Ae,U=(Ae=class{},W(Ae,"FOLD_CASE",1),W(Ae,"LITERAL",2),W(Ae,"CLASS_NL",4),W(Ae,"DOT_NL",8),W(Ae,"ONE_LINE",16),W(Ae,"NON_GREEDY",32),W(Ae,"PERL_X",64),W(Ae,"UNICODE_GROUPS",128),W(Ae,"WAS_DOLLAR",256),W(Ae,"LOOKBEHIND",512),W(Ae,"MATCH_NL",Ae.CLASS_NL|Ae.DOT_NL),W(Ae,"PERL",Ae.CLASS_NL|Ae.ONE_LINE|Ae.PERL_X|Ae.UNICODE_GROUPS),W(Ae,"POSIX",0),W(Ae,"UNANCHORED",0),W(Ae,"ANCHOR_START",1),W(Ae,"ANCHOR_BOTH",2),Ae);const Ji={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},ca=128,Ih=new Int32Array(ca),Sh=new Int32Array(ca),yl=65535;for(let t=0;t<ca;t++)t>=97&&t<=122?Ih[t]=t-32:Ih[t]=t,t>=65&&t<=90?Sh[t]=t+32:Sh[t]=t;var IB,O=(IB=class{static toUpperCase(t){if(t<ca)return Ih[t];const e=String.fromCodePoint(t).toUpperCase(),n=e.codePointAt(0)>yl?2:1;if(e.length>n)return t;const r=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),i=r.codePointAt(0)>yl?2:1;return r.length>i||r.codePointAt(0)!==t?t:e.codePointAt(0)}static toLowerCase(t){if(t<ca)return Sh[t];const e=String.fromCodePoint(t).toLowerCase(),n=e.codePointAt(0)>yl?2:1;if(e.length>n)return t;const r=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),i=r.codePointAt(0)>yl?2:1;return r.length>i||r.codePointAt(0)!==t?t:e.codePointAt(0)}},W(IB,"CODES",new Map([["\x07",7],["\b",8],["	",9],[`
`,10],["\v",11],["\f",12],["\r",13],[" ",32],['"',34],["$",36],["&",38],["'",39],["(",40],[")",41],["*",42],["+",43],["-",45],[".",46],["0",48],["1",49],["2",50],["3",51],["4",52],["5",53],["6",54],["7",55],["8",56],["9",57],[":",58],["<",60],[">",62],["?",63],["A",65],["B",66],["C",67],["F",70],["P",80],["Q",81],["U",85],["Z",90],["[",91],["\\",92],["]",93],["^",94],["_",95],["`",96],["a",97],["b",98],["f",102],["i",105],["m",109],["n",110],["r",114],["s",115],["t",116],["v",118],["x",120],["z",122],["{",123],["|",124],["}",125]])),IB),w=class{constructor(t,e=!1){this.data=t,this.isStride1=e,this.SIZE=e?2:3}getLo(t){return this.data[t*this.SIZE]}getHi(t){return this.data[t*this.SIZE+1]}getStride(t){return this.isStride1?1:this.data[t*this.SIZE+2]}get length(){return this.data.length/this.SIZE}};const XE=new Uint8Array(256);for(let t=0,e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-";t<64;t++)XE[e.charCodeAt(t)]=t;const ZE=t=>{const e=[];let n=0,r=0;for(let i=0;i<t.length;i++){let s=XE[t.charCodeAt(i)];n|=(s&31)<<r,s&32?r+=5:(e.push(n),n=0,r=0)}return e},b=(t,e)=>{const n=ZE(t),r=e?n.length/2:n.length/3,i=new Uint32Array(r*3);let s=0,o=0;for(let a=0;a<r;a++)s+=n[o++],i[a*3]=s,s+=n[o++],i[a*3+1]=s,i[a*3+2]=e?1:n[o++];return i},A_=t=>{const e=ZE(t),n=new Map;let r=0;for(let i=0;i<e.length;i+=2){r+=e[i];const s=e[i+1],o=s>>>1^-(s&1);n.set(r,r+o)}return n};var xl=class{constructor(t){this.initializer=t,this.cache=new Map}has(t){return t in this.initializer}get(t){if(this.cache.has(t))return this.cache.get(t);const e=this.initializer[t],n=e?e():null;return this.cache.set(t,n),n}},vr,jt=(vr=class{static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=A_("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static get Print(){return this._Print||(this._Print=new w(b("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static get Upper(){return this.CATEGORIES.get("Lu")}},W(vr,"_CASE_ORBIT",null),W(vr,"_Print",null),W(vr,"CATEGORIES",new xl({C:()=>new w(b("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new w(b("AfgDgB",!0)),Cf:()=>new w(b("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new w(b("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new w(b("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new w(b("gg2B--B",!0)),L:()=>new w(b("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new w(b("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new w(b("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new w(b("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new w(b("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new w(b("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new w(b("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new w(b("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new w(b("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new w(b("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new w(b("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new w(b("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new w(b("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new w(b("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new w(b("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new w(b("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new w(b("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new w(b("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new w(b("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new w(b("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new w(b("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new w(b("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new w(b("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new w(b("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new w(b("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new w(b("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new w(b("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new w(b("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new w(b("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new w(b("ohIA",!0)),Zp:()=>new w(b("phIA",!0)),Zs:()=>new w(b("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new w(b("wBJIFbF",!0)),Alphabetic:()=>new w(b("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new w(b("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new w(b("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new w(b("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new w(b("7-8DE",!0)),Emoji_Modifier_Base:()=>new w(b("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new w(b("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new w(b("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new w(b("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new w(b("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new w(b("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new w(b("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new w(b("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new w(b("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new w(b("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))})),W(vr,"SCRIPTS",new xl({Adlam:()=>new w(b("go6DrCFJFB",!0)),Ahom:()=>new w(b("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new w(b("ggxCmS",!0)),Arabic:()=>new w(b("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new w(b("xpBlBDxBDCks9BE",!0)),Avestan:()=>new w(b("g4iC1BEG",!0)),Balinese:()=>new w(b("g4GsCCxB",!0)),Bamum:()=>new w(b("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new w(b("w26CdDF",!0)),Batak:()=>new w(b("g+GzBJD",!0)),Bengali:()=>new w(b("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new w(b("g17CYDY",!0)),Bhaiksuki:()=>new w(b("ggnCICsBCNLc",!0)),Bopomofo:()=>new w(b("qXB6wLqBxDf",!0)),Brahmi:()=>new w(b("ggkCtCFjBKA",!0)),Braille:()=>new w(b("ggK-H",!0)),Buginese:()=>new w(b("gwGbDB",!0)),Buhid:()=>new w(b("g6FT",!0)),Canadian_Aboriginal:()=>new w(b("ggF-TxRlC7tgCP",!0)),Carian:()=>new w(b("g1gCwB",!0)),Caucasian_Albanian:()=>new w(b("wphCzBMA",!0)),Chakma:()=>new w(b("gokC0BCR",!0)),Cham:()=>new w(b("gwqB2BKNDJDD",!0)),Cherokee:()=>new w(b("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new w(b("w9jCb",!0)),Common:()=>new w(b("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new w(b("ifNxkKzDGG",!0)),Cuneiform:()=>new w(b("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new w(b("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new w(b("w8rCiD",!0)),Cyrillic:()=>new w(b("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new w(b("gghCvC",!0)),Devanagari:()=>new w(b("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new w(b("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new w(b("ggmC7B",!0)),Duployan:()=>new w(b("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new w(b("ggsC1iBL68D",!0)),Elbasan:()=>new w(b("gohCnB",!0)),Elymaic:()=>new w(b("g-jCW",!0)),Ethiopic:()=>new w(b("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new w(b("gqjClBEcJB",!0)),Georgian:()=>new w(b("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new w(b("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new w(b("w5gCa",!0)),Grantha:()=>new w(b("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new w(b("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new w(b("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new w(b("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new w(b("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new w(b("go4C5B",!0)),Han:()=>new w(b("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new w(b("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new w(b("gojCnBJJ",!0)),Hanunoo:()=>new w(b("g5FU",!0)),Hatran:()=>new w(b("gniCSCBGE",!0)),Hebrew:()=>new w(b("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new w(b("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new w(b("giiCVCI",!0)),Inherited:()=>new w(b("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new w(b("g7iCSGH",!0)),Inscriptional_Parthian:()=>new w(b("g6iCVDH",!0)),Javanese:()=>new w(b("gsqBtCDJFB",!0)),Kaithi:()=>new w(b("gkkCiCLA",!0)),Kannada:()=>new w(b("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new w(b("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new w(b("g4nCQCoBEc",!0)),Kayah_Li:()=>new w(b("goqBtBCA",!0)),Kharoshthi:()=>new w(b("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new w(b("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new w(b("g8F9CDJHJnPf",!0)),Khojki:()=>new w(b("gwkCRCuB",!0)),Khudawadi:()=>new w(b("w1kC6BGJ",!0)),Kirat_Rai:()=>new w(b("gq7C5B",!0)),Lao:()=>new w(b("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new w(b("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new w(b("ggH3BEOEC",!0)),Limbu:()=>new w(b("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new w(b("gwhC2JKVLH",!0)),Linear_B:()=>new w(b("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new w(b("wmpBvBx1eA",!0)),Lycian:()=>new w(b("g0gCc",!0)),Lydian:()=>new w(b("gpiCZGA",!0)),Mahajani:()=>new w(b("wqkCmB",!0)),Makasar:()=>new w(b("g3nCY",!0)),Malayalam:()=>new w(b("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new w(b("giCbDA",!0)),Manichaean:()=>new w(b("g2iCmBFL",!0)),Marchen:()=>new w(b("wjnCfDVCN",!0)),Masaram_Gondi:()=>new w(b("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new w(b("gy7C6C",!0)),Meetei_Mayek:()=>new w(b("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new w(b("gg6DkGDP",!0)),Meroitic_Cursive:()=>new w(b("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new w(b("gsiCf",!0)),Miao:()=>new w(b("g47CqCF4BIQ",!0)),Modi:()=>new w(b("gwlCkCMJ",!0)),Mongolian:()=>new w(b("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new w(b("gy6CeCJFB",!0)),Multani:()=>new w(b("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new w(b("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new w(b("gkiCeJI",!0)),Nag_Mundari:()=>new w(b("wm5DpB",!0)),Nandinagari:()=>new w(b("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new w(b("gsGrBFZHKEB",!0)),Newa:()=>new w(b("gglC7CCE",!0)),Nko:()=>new w(b("g+B6BDC",!0)),Nushu:()=>new w(b("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new w(b("go4DsBENDJFB",!0)),Ogham:()=>new w(b("g0Fc",!0)),Ol_Chiki:()=>new w(b("wiHvB",!0)),Ol_Onal:()=>new w(b("wu5DqBFA",!0)),Old_Hungarian:()=>new w(b("gkjCyBOyBIF",!0)),Old_Italic:()=>new w(b("g4gCjBKC",!0)),Old_North_Arabian:()=>new w(b("g0iCf",!0)),Old_Permic:()=>new w(b("w6gCqB",!0)),Old_Persian:()=>new w(b("g9gCjBFN",!0)),Old_Sogdian:()=>new w(b("g4jCnB",!0)),Old_South_Arabian:()=>new w(b("gziCf",!0)),Old_Turkic:()=>new w(b("ggjCoC",!0)),Old_Uyghur:()=>new w(b("w7jCZ",!0)),Oriya:()=>new w(b("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new w(b("wlhCjBFjB",!0)),Osmanya:()=>new w(b("gkhCdDJ",!0)),Pahawh_Hmong:()=>new w(b("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new w(b("gjiCf",!0)),Pau_Cin_Hau:()=>new w(b("g2mC4B",!0)),Phags_Pa:()=>new w(b("giqB3B",!0)),Phoenician:()=>new w(b("goiCbEA",!0)),Psalter_Pahlavi:()=>new w(b("g8iCRIDNG",!0)),Rejang:()=>new w(b("wpqBjBMA",!0)),Runic:()=>new w(b("g1FqCEK",!0)),Samaritan:()=>new w(b("ggCtBDO",!0)),Saurashtra:()=>new w(b("gkqBlCJL",!0)),Sharada:()=>new w(b("gskC-ChsCH",!0)),Shavian:()=>new w(b("wihCvB",!0)),Siddham:()=>new w(b("gslC1BDlB",!0)),Sidetic:()=>new w(b("gqiCZ",!0)),SignWriting:()=>new w(b("gg2DrUQECO",!0)),Sinhala:()=>new w(b("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new w(b("w5jCpB",!0)),Sora_Sompeng:()=>new w(b("wmkCYIJ",!0)),Soyombo:()=>new w(b("wymCyC",!0)),Sundanese:()=>new w(b("g8G-BhIH",!0)),Sunuwar:()=>new w(b("g+mChBPJ",!0)),Syloti_Nagri:()=>new w(b("ggqBsB",!0)),Syriac:()=>new w(b("g4BNC7BDCxIK",!0)),Tagalog:()=>new w(b("g4FVKA",!0)),Tagbanwa:()=>new w(b("g7FMCCCB",!0)),Tai_Le:()=>new w(b("wqGdDE",!0)),Tai_Tham:()=>new w(b("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new w(b("g0qBiCZE",!0)),Tai_Yo:()=>new w(b("g25DeCVJB",!0)),Takri:()=>new w(b("g0lC5BHJ",!0)),Tamil:()=>new w(b("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new w(b("wz6CuCCJ",!0)),Tangut:()=>new w(b("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new w(b("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new w(b("g8BxB",!0)),Thai:()=>new w(b("hwD5BGb",!0)),Tibetan:()=>new w(b("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new w(b("wpL3BIBPA",!0)),Tirhuta:()=>new w(b("gklCnCJJ",!0)),Todhri:()=>new w(b("guhCzB",!0)),Tolong_Siki:()=>new w(b("wtnCrBFJ",!0)),Toto:()=>new w(b("w04De",!0)),Tulu_Tigalari:()=>new w(b("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new w(b("g8gCdCA",!0)),Unknown:()=>new w(b("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new w(b("gopBrJ",!0)),Vithkuqi:()=>new w(b("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new w(b("g24D5BGA",!0)),Warang_Citi:()=>new w(b("glmCyCNA",!0)),Yezidi:()=>new w(b("g0jCpBCCDB",!0)),Yi:()=>new w(b("ggoBskBE2B",!0)),Zanabazar_Square:()=>new w(b("gwmCnC",!0))})),W(vr,"FOLD_CATEGORIES",new xl({L:()=>new w(b("laA",!0)),LC:()=>new w(b("laA",!0)),Ll:()=>new w(b("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new w(b("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new w(b("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new w(b("5cgBgBlgHAB",!1)),Mn:()=>new w(b("5cgBgBlgHAB",!1)),Emoji:()=>new w(b("8mJA",!0)),Extended_Pictographic:()=>new w(b("8mJA",!0)),Lowercase:()=>new w(b("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new w(b("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new w(b("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))})),W(vr,"FOLD_SCRIPT",new xl({Common:()=>new w(b("8cgBgB",!1)),Greek:()=>new w(b("1FwUwU",!1)),Inherited:()=>new w(b("5cgBgBlgHAB",!1))})),vr),Re,te=(Re=class{static is32(e,n){let r=0,i=e.length;for(;r<i;){const s=r+Math.floor((i-r)/2),o=e.getLo(s),a=e.getHi(s);if(o<=n&&n<=a){const c=e.getStride(s);return(n-o)%c===0}n<o?i=s:r=s+1}return!1}static is(e,n){if(n<=Re.MAX_LATIN1){for(let r=0;r<e.length;r++){if(n>e.getHi(r))continue;const i=e.getLo(r);if(n<i)return!1;const s=e.getStride(r);return(n-i)%s===0}return!1}return e.length>0&&n>=e.getLo(0)&&Re.is32(e,n)}static isUpper(e){if(e<=Re.MAX_LATIN1){const n=String.fromCodePoint(e);return n.toUpperCase()===n&&n.toLowerCase()!==n}return Re.is(jt.Upper,e)}static isPrint(e){return e<=Re.MAX_LATIN1?e>=32&&e<Re.MAX_ASCII||e>=161&&e!==173:Re.is(jt.Print,e)}static simpleFold(e){if(jt.CASE_ORBIT.has(e))return jt.CASE_ORBIT.get(e);const n=O.toLowerCase(e);return n!==e?n:O.toUpperCase(e)}static equalsIgnoreCase(e,n){if(e===n)return!0;if(e<0||n<0)return!1;if(e<=Re.MAX_ASCII&&n<=Re.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=n&&n<=90&&(n|=32),e===n;for(let r=Re.simpleFold(e);r!==e;r=Re.simpleFold(r))if(r===n)return!0;return!1}},W(Re,"MAX_RUNE",1114111),W(Re,"MAX_ASCII",127),W(Re,"MAX_LATIN1",255),W(Re,"MAX_BMP",65535),W(Re,"MIN_FOLD",65),W(Re,"MAX_FOLD",125251),W(Re,"MIN_HIGH_SURROGATE",55296),W(Re,"MAX_HIGH_SURROGATE",56319),W(Re,"MIN_LOW_SURROGATE",56320),W(Re,"MAX_LOW_SURROGATE",57343),W(Re,"MIN_SUPPLEMENTARY_CODE_POINT",65536),Re);const Ud=256,ey=new Uint8Array(Ud);for(let t=0;t<Ud;t++)ey[t]=97<=t&&t<=122||65<=t&&t<=90||48<=t&&t<=57||t===95?1:0;let mB=null,CB=null;var je,ae=(je=class{static emptyInts(){return[]}static isByteArray(e){return Array.isArray(e)||e instanceof Uint8Array}static isalnum(e){return O.CODES.get("0")<=e&&e<=O.CODES.get("9")||O.CODES.get("a")<=e&&e<=O.CODES.get("z")||O.CODES.get("A")<=e&&e<=O.CODES.get("Z")}static unhex(e){return O.CODES.get("0")<=e&&e<=O.CODES.get("9")?e-O.CODES.get("0"):O.CODES.get("a")<=e&&e<=O.CODES.get("f")?e-O.CODES.get("a")+10:O.CODES.get("A")<=e&&e<=O.CODES.get("F")?e-O.CODES.get("A")+10:-1}static escapeRune(e){let n="";if(te.isPrint(e))je.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(n+="\\"),n+=String.fromCodePoint(e);else switch(e){case O.CODES.get('"'):n+='\\"';break;case O.CODES.get("\\"):n+="\\\\";break;case O.CODES.get("	"):n+="\\t";break;case O.CODES.get(`
`):n+="\\n";break;case O.CODES.get("\r"):n+="\\r";break;case O.CODES.get("\b"):n+="\\b";break;case O.CODES.get("\f"):n+="\\f";break;default:{let r=e.toString(16);e<256?(n+="\\x",r.length===1&&(n+="0"),n+=r):n+=`\\x{${r}}`;break}}return n}static stringToRunes(e){const n=String(e),r=[];let i=0;for(;i<n.length;){const s=n.codePointAt(i);r.push(s),i+=s>te.MAX_BMP?2:1}return r}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Ud?ey[e]===1:!1}static emptyOpContext(e,n){let r=0;return e<0&&(r|=je.EMPTY_BEGIN_TEXT|je.EMPTY_BEGIN_LINE),e===10&&(r|=je.EMPTY_BEGIN_LINE),n<0&&(r|=je.EMPTY_END_TEXT|je.EMPTY_END_LINE),n===10&&(r|=je.EMPTY_END_LINE),je.isWordRune(e)!==je.isWordRune(n)?r|=je.EMPTY_WORD_BOUNDARY:r|=je.EMPTY_NO_WORD_BOUNDARY,r}static quoteMeta(e){return e.split("").map(n=>je.METACHARACTERS.indexOf(n)>=0?`\\${n}`:n).join("")}static charCount(e){return e>te.MAX_BMP?2:1}static toArray(e){const n=e.length,r=new Array(n);for(let i=0;i<n;i++)r[i]=e[i];return r}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return mB||(mB=new TextEncoder),mB.encode(e);{let n=[],r=0;for(let i=0;i<e.length;i++){let s=e.charCodeAt(i);s<128?n[r++]=s:s<2048?(n[r++]=s>>6|192,n[r++]=s&63|128):(s&64512)===te.MIN_HIGH_SURROGATE&&i+1<e.length&&(e.charCodeAt(i+1)&64512)===te.MIN_LOW_SURROGATE?(s=te.MIN_SUPPLEMENTARY_CODE_POINT+((s&1023)<<10)+(e.charCodeAt(++i)&1023),n[r++]=s>>18|240,n[r++]=s>>12&63|128,n[r++]=s>>6&63|128,n[r++]=s&63|128):(n[r++]=s>>12|224,n[r++]=s>>6&63|128,n[r++]=s&63|128)}return n}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){CB||(CB=new TextDecoder("utf-8"));const n=e instanceof Uint8Array?e:new Uint8Array(e);return CB.decode(n)}else{let n=[],r=0,i=0;for(;r<e.length;){let s=e[r++];if(s<128)n[i++]=String.fromCharCode(s);else if(s>191&&s<224){let o=e[r++];n[i++]=String.fromCharCode((s&31)<<6|o&63)}else if(s>239&&s<365){let o=e[r++],a=e[r++],c=e[r++],B=((s&7)<<18|(o&63)<<12|(a&63)<<6|c&63)-te.MIN_SUPPLEMENTARY_CODE_POINT;n[i++]=String.fromCharCode(te.MIN_HIGH_SURROGATE+(B>>10)),n[i++]=String.fromCharCode(te.MIN_LOW_SURROGATE+(B&1023))}else{let o=e[r++],a=e[r++];n[i++]=String.fromCharCode((s&15)<<12|(o&63)<<6|a&63)}}return n.join("")}}},W(je,"METACHARACTERS","\\.+*?()|[]{}^$"),W(je,"EMPTY_BEGIN_LINE",1),W(je,"EMPTY_END_LINE",2),W(je,"EMPTY_BEGIN_TEXT",4),W(je,"EMPTY_END_TEXT",8),W(je,"EMPTY_WORD_BOUNDARY",16),W(je,"EMPTY_NO_WORD_BOUNDARY",32),W(je,"EMPTY_ALL",-1),je);const ty=(t=[],e=0)=>{const n=Object.create(null);for(let r=0;r<t.length;r++){const i=t[r],s=e+r;n[i]=s,n[s]=i}return Object.freeze(n)};var Ar,Ri=(Ar=class{getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Ar.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Ar.Encoding.UTF_16}},W(Ar,"Encoding",ty(["UTF_16","UTF_8"])),Ar),Xg=class extends Ri{constructor(t=null){super(),this.bytes=t}getEncoding(){return Ri.Encoding.UTF_8}asCharSequence(){return ae.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},R_=class extends Ri{constructor(t=null){super(),this.charSequence=t}getEncoding(){return Ri.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return ae.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Ci=class{static utf16(t){return new R_(t)}static utf8(t){return ae.isByteArray(t)?new Xg(t):new Xg(ae.stringToUtf8ByteArray(t))}},At=class{static EOF(){return-8}constructor(){this.end=0}canCheckPrefix(){return!0}endPos(){return this.end}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},N_=class extends At{constructor(t,e=0,n=t.length){super(),this.bytes=t,this.start=e,this.end=n}hasString(t,e){const n=t.bytes;if(n.length===0)return!0;const r=this.indexOf(this.bytes,n,this.start+e);return r!==-1&&r<=this.end-n.length}hasAnyString(t,e){return t.ac8?t.ac8.searchUTF8(this.bytes,this.start+e,this.end):!1}step(t){if(t+=this.start,t>=this.end)return At.EOF();const e=this.bytes[t]&255;if(e<128)return e<<3|1;if(e>=194&&e<=223&&t+1<this.end){const n=this.bytes[t+1]&255;return(n&192)!==128?e<<3|1:((e&31)<<6|n&63)<<3|2}else if(e>=224&&e<=239&&t+2<this.end){const n=this.bytes[t+1]&255;if((n&192)!==128)return e<<3|1;const r=this.bytes[t+2]&255;return(r&192)!==128?e<<3|1:((e&15)<<12|(n&63)<<6|r&63)<<3|3}else if(e>=240&&e<=244&&t+3<this.end){const n=this.bytes[t+1]&255;if((n&192)!==128)return e<<3|1;const r=this.bytes[t+2]&255;if((r&192)!==128)return e<<3|1;const i=this.bytes[t+3]&255;return(i&192)!==128?e<<3|1:((e&7)<<18|(n&63)<<12|(r&63)<<6|i&63)<<3|4}else return e<<3|1}index(t,e){e+=this.start;const n=this.indexOf(this.bytes,t.prefixUTF8,e);return n<0?n:n-e}context(t){t+=this.start;let e=-1;if(t>this.start&&t<=this.end){let r=t-1;if(e=this.bytes[r--],e>=128){let i=t-4;for(i<this.start&&(i=this.start);r>=i&&(this.bytes[r]&192)===128;)r--;r<this.start&&(r=this.start),e=this.step(r-this.start)>>3}}const n=t<this.end?this.step(t-this.start)>>3:-1;return ae.emptyOpContext(e,n)}indexOf(t,e,n=0){let r=e.length;if(r===0)return n<=this.end?n:-1;const i=e[0];let s=this.end-r;const o=typeof t.indexOf=="function";let a=n;for(;a<=s;){if(o){if(a=t.indexOf(i,a),a===-1||a>s)return-1}else{for(;a<=s&&t[a]!==i;)a++;if(a>s)return-1}let c=!0;for(let B=1;B<r;B++)if(t[a+B]!==e[B]){c=!1;break}if(c)return a;a++}return-1}prefixLength(t){return t.prefixUTF8.length}},P_=class extends At{constructor(t,e=0,n=t.length){super(),this.charSequence=t,this.start=e,this.end=n}hasString(t,e){const n=this.charSequence.indexOf(t.str,this.start+e);return n!==-1&&n<=this.end-t.str.length}hasAnyString(t,e){return t.ac16?t.ac16.searchUTF16(this.charSequence,this.start+e,this.end):!1}step(t){if(t+=this.start,t>=this.end)return At.EOF();const e=this.charSequence.charCodeAt(t);if(e<te.MIN_HIGH_SURROGATE||e>te.MAX_HIGH_SURROGATE||t+1>=this.end)return e<<3|1;const n=this.charSequence.charCodeAt(t+1);return n>=te.MIN_LOW_SURROGATE&&n<=te.MAX_LOW_SURROGATE?(e-te.MIN_HIGH_SURROGATE)*1024+(n-te.MIN_LOW_SURROGATE)+te.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(t,e){e+=this.start;const n=this.charSequence.indexOf(t.prefix,e);return n<0||n>this.end-t.prefix.length?-1:n-e}context(t){t+=this.start;const e=t>this.start&&t<=this.end?this.charSequence.charCodeAt(t-1):-1,n=t<this.end?this.charSequence.charCodeAt(t):-1;return ae.emptyOpContext(e,n)}prefixLength(t){return t.prefix.length}},Oe=class{static fromUTF8(t,e=0,n=t.length){return new N_(t,e,n)}static fromUTF16(t,e=0,n=t.length){return new P_(t,e,n)}},Na=class extends Error{constructor(t){super(t),this.name="RE2JSException"}},Ne=class extends Na{constructor(t,e=null){let n=`error parsing regexp: ${t}`;e&&(n+=`: \`${e}\``),super(n),this.name="RE2JSSyntaxException",this.message=n,this.error=t,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},k_=class extends Na{constructor(t){super(t),this.name="RE2JSCompileException"}},Ot=class extends Na{constructor(t){super(t),this.name="RE2JSGroupException"}},L_=class extends Na{constructor(t){super(t),this.name="RE2JSFlagsException"}},Lo=class extends Na{constructor(t){super(t),this.name="RE2JSInternalException"}},yi,Zg=(yi=class{static quoteReplacement(e,n=!1){return n?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(r=>{const i=r.codePointAt(0);return i===O.CODES.get("\\")||i===O.CODES.get("$")?`\\${r}`:r}).join(""):e.indexOf("$")<0?e:e.split("").map(r=>r.codePointAt(0)===O.CODES.get("$")?"$$":r).join("")}constructor(e,n){if(e===null)throw new Error("pattern is null");this.patternInput=e;const r=this.patternInput.re2();this.patternGroupCount=r.numberOfCapturingGroups(),this.groups=[],this.namedGroups=r.namedGroups,this.numberOfInstructions=r.numberOfInstructions(),n instanceof Ri?this.resetMatcherInput(n):ae.isByteArray(n)?this.resetMatcherInput(Ci.utf8(n)):this.resetMatcherInput(Ci.utf16(n))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Ri||(ae.isByteArray(e)?e=Ci.utf8(e):e=Ci.utf16(e)),this.matcherInput=e,this.reset(),this}start(e=0){if(typeof e=="string"){const n=this.namedGroups[e];if(!Number.isFinite(n))throw new Ot(`group '${e}' not found`);e=n}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){const n=this.namedGroups[e];if(!Number.isFinite(n))throw new Ot(`group '${e}' not found`);e=n}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){const i=this.namedGroups[e];if(!Number.isFinite(i))throw new Ot(`group '${e}' not found`);e=i}const n=this.start(e),r=this.end(e);return n<0&&r<0?null:this.substring(n,r)}getNamedGroups(){if(!this.hasMatch)throw new Ot("perhaps no match attempted");const e=Object.create(null);for(const n of Object.keys(this.namedGroups))e[n]=this.group(n);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(e<0||e>this.patternGroupCount)throw new Ot(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new Ot("perhaps no match attempted");if(e===0||this.hasGroups)return;const n=this.matcherInputLength,r=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],n,this.anchorFlag,1+this.patternGroupCount);if(!r[0])throw new Ot("inconsistency in matching group data");this.groups=r[1],this.hasGroups=!0}matches(){return this.genMatch(0,U.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,U.ANCHOR_START)}find(e=null){if(e!==null){if(e<0||e>this.matcherInputLength)throw new Ot(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){const n=(this.matcherInput.isUTF16Encoding()?Oe.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Oe.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);n<0?e++:e+=n&7}return this.genMatch(e,U.UNANCHORED)}genMatch(e,n){const r=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,n,1);return r[0]?(this.groups=r[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=n,!0):(this.hasMatch=!1,!1)}substring(e,n){return this.matcherInput.isUTF8Encoding()?ae.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,n)):this.matcherInput.asCharSequence().substring(e,n).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,n=!1){let r="";const i=this.start(),s=this.end();return this.appendPos<i&&(r+=this.substring(this.appendPos,i)),this.appendPos=s,r+=n?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),r}appendReplacementInternalJava(e){let n="",r=0;const i=e.length;let s=0;for(;s<i;){const o=e.codePointAt(s);if(o===O.CODES.get("\\")){if(r<s&&(n+=e.substring(r,s)),s++,s>=i)throw new Ot("character to be escaped is missing");r=s,s++;continue}if(o===O.CODES.get("$")){if(r<s&&(n+=e.substring(r,s)),s+1>=i)throw new Ot("Illegal group reference: group index is missing");const a=e.codePointAt(s+1);if(O.CODES.get("0")<=a&&a<=O.CODES.get("9")){let c=a-O.CODES.get("0"),B=s+2;for(;B<i;B++){const p=e.codePointAt(B);if(p<O.CODES.get("0")||p>O.CODES.get("9")||c*10+p-O.CODES.get("0")>this.patternGroupCount)break;c=c*10+p-O.CODES.get("0")}if(c>this.patternGroupCount)throw new Ot(`n > number of groups: ${c}`);const h=this.group(c);h!==null&&(n+=h),s=B,r=s}else if(a===O.CODES.get("{")){let c=s+2;for(;c<i&&e.codePointAt(c)!==O.CODES.get("}");)c++;if(c>=i)throw new Ot("named capture group is missing trailing '}'");const B=e.substring(s+2,c),h=this.group(B);h!==null&&(n+=h),s=c+1,r=s}else throw new Ot("Illegal group reference");continue}s++}return r<i&&(n+=e.substring(r,i)),n}appendReplacementInternalJs(e){let n="",r=0;const i=e.length;for(let s=0;s<i-1;s++)if(e.codePointAt(s)===O.CODES.get("$")){let o=e.codePointAt(s+1);if(O.CODES.get("$")===o){r<s&&(n+=e.substring(r,s)),n+="$",s++,r=s+1;continue}else if(O.CODES.get("&")===o){r<s&&(n+=e.substring(r,s));const a=this.group(0);a!==null?n+=a:n+="$&",s++,r=s+1;continue}else if(O.CODES.get("`")===o){r<s&&(n+=e.substring(r,s)),n+=this.substring(0,this.start(0)),s++,r=s+1;continue}else if(O.CODES.get("'")===o){r<s&&(n+=e.substring(r,s)),n+=this.substring(this.end(0),this.matcherInputLength),s++,r=s+1;continue}else if(O.CODES.get("1")<=o&&o<=O.CODES.get("9")){let a=o-O.CODES.get("0");for(r<s&&(n+=e.substring(r,s)),s+=2;s<i&&(o=e.codePointAt(s),!(o<O.CODES.get("0")||o>O.CODES.get("9")||a*10+o-O.CODES.get("0")>this.patternGroupCount));s++)a=a*10+o-O.CODES.get("0");if(a>this.patternGroupCount){n+=`$${a}`,r=s,s--;continue}const c=this.group(a);c!==null&&(n+=c),r=s,s--;continue}else if(o===O.CODES.get("<")){r<s&&(n+=e.substring(r,s)),s++;let a=s+1;for(;a<e.length&&e.codePointAt(a)!==O.CODES.get(">")&&e.codePointAt(a)!==O.CODES.get(" ");)a++;if(a===e.length||e.codePointAt(a)!==O.CODES.get(">")){n+=e.substring(s-1,a+1),r=a+1,s=a;continue}const c=e.substring(s+1,a);if(Object.prototype.hasOwnProperty.call(this.namedGroups,c)){const B=this.group(c);B!==null&&(n+=B)}else n+=`$<${c}>`;r=a+1,s=a;continue}}return r<i&&(n+=e.substring(r,i)),n}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,n=!1){return this.replace(e,!0,n)}replaceFirst(e,n=!1){return this.replace(e,!1,n)}replace(e,n=!0,r=!1){let i="";this.reset();const s=typeof e=="function",o=Object.keys(this.namedGroups).length>0;let a=null;if(s){if(this.groupCount()>=yi.MAX_REPLACER_ARGS)throw new Ot("Too many capture groups to safely invoke replacer function");a=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(i+=s?this.appendReplacementFunc(e,o,a):this.appendReplacement(e,r),!!n););return i+=this.appendTail(),i}appendReplacementFunc(e,n,r){let i="";const s=this.start(),o=this.end();this.appendPos<s&&(i+=this.substring(this.appendPos,s)),this.appendPos=o;const a=this.buildReplacerArgs(s,n,r);return i+=String(e(...a)),i}buildReplacerArgs(e,n,r){const i=[this.group(0)],s=this.groupCount();for(let o=1;o<=s;o++){const a=this.start(o);a<0?i.push(void 0):i.push(this.substring(a,this.end(o)))}if(i.push(e),i.push(r),n){const o=this.getNamedGroups();for(const a in o)o[a]===null&&(o[a]=void 0);i.push(o)}return i}},W(yi,"MAX_REPLACER_ARGS",65535),yi),Ee,j=(Ee=class{static isRuneOp(e){return Ee.RUNE<=e&&e<=Ee.RUNE_ANY_NOT_NL}static escapeRunes(e){let n='"';for(let r of e)n+=ae.escapeRune(r);return n+='"',n}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=[],this.next=null}matchRune(e){if(this.runes.length===1){const o=this.runes[0];return this.arg&U.FOLD_CASE?te.equalsIgnoreCase(o,e):e===o}const n=this.runes.length;if(n===0)return!1;if(n===2||n===4||n===6||n===8){for(let o=0;o<n;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let r=0,i=n>>1;for(;i>1;){const o=i>>1;r+=this.runes[r+o<<1]<=e?o:0,i-=o}r+=this.runes[r<<1]<=e?1:0;const s=r-1;return s>=0&&e<=this.runes[s<<1|1]}matchRunePos(e){if(this.runes.length===1){const o=this.runes[0];return this.arg&U.FOLD_CASE?te.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}const n=this.runes.length;if(n===0)return-1;if(n===2||n===4||n===6||n===8){for(let o=0;o<n;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let r=0,i=n>>1;for(;i>1;){const o=i>>1;r+=this.runes[r+o<<1]<=e?o:0,i-=o}r+=this.runes[r<<1]<=e?1:0;const s=r-1;return s>=0&&e<=this.runes[s<<1|1]?s:-1}toString(){switch(this.op){case Ee.ALT:return`alt -> ${this.out}, ${this.arg}`;case Ee.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case Ee.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case Ee.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case Ee.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case Ee.FAIL:return"fail";case Ee.NOP:return`nop -> ${this.out}`;case Ee.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case Ee.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case Ee.RUNE:return this.runes===null?"rune <null>":["rune ",Ee.escapeRunes(this.runes),this.arg&U.FOLD_CASE?"/i":""," -> ",this.out].join("");case Ee.RUNE1:return`rune1 ${Ee.escapeRunes(this.runes)} -> ${this.out}`;case Ee.RUNE_ANY:return`any -> ${this.out}`;case Ee.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},W(Ee,"ALT",1),W(Ee,"ALT_MATCH",2),W(Ee,"CAPTURE",3),W(Ee,"EMPTY_WIDTH",4),W(Ee,"FAIL",5),W(Ee,"MATCH",6),W(Ee,"NOP",7),W(Ee,"RUNE",8),W(Ee,"RUNE1",9),W(Ee,"RUNE_ANY",10),W(Ee,"RUNE_ANY_NOT_NL",11),W(Ee,"LB_WRITE",12),W(Ee,"LB_CHECK",13),Ee),em=class{constructor(t){this.sparse=new Int32Array(t),this.densePcs=new Int32Array(t),this.denseCaps=null,this.size=0,this.ncap=0}init(t){this.ncap=t;const e=this.densePcs.length*t;(!this.denseCaps||this.denseCaps.length<e)&&(this.denseCaps=new Int32Array(e))}contains(t){const e=this.sparse[t];return e<this.size&&this.densePcs[e]===t}isEmpty(){return this.size===0}add(t){const e=this.size++;return this.sparse[t]=e,this.densePcs[e]=t,e}clear(){this.size=0}toString(){let t="{";for(let e=0;e<this.size;e++)e!==0&&(t+=", "),t+=this.densePcs[e];return t+="}",t}},O_=class Fh{static fromRE2(e){const n=new Fh;return n.prog=e.prog,n.re2=e,n.q0=new em(n.prog.numInst()),n.q1=new em(n.prog.numInst()),n.matched=!1,n.matchcap=new Int32Array(n.prog.numCap<2?2:n.prog.numCap),n.ncap=0,n}static fromMachine(e){return Fh.fromRE2(e.re2)}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?ae.emptyInts():ae.toArray(this.matchcap.subarray(0,this.ncap))}match(e,n,r){const i=this.re2.cond;if(i===ae.EMPTY_ALL||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let s=this.prog.numLb>0?0:n,o=n,a=this.q0,c=this.q1,B=e.step(s),h=B>>3,p=B&7,g=-1,m=0;B!==At.EOF()&&(B=e.step(s+p),g=B>>3,m=B&7);let D;for(s===0?D=ae.emptyOpContext(-1,h):D=e.context(s);;){if(a.isEmpty()){if(i&ae.EMPTY_BEGIN_TEXT&&s!==0||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&s!==0||this.matched)break;if(this.prog.numLb===0&&this.re2.prefix.length!==0&&g!==this.re2.prefixRune&&e.canCheckPrefix()){const T=e.index(this.re2,s);if(T<0)break;s+=T,B=e.step(s),h=B>>3,p=B&7,B=e.step(s+p),g=B>>3,m=B&7,D=e.context(s)}}if(s===0&&this.prog.numLb>0)for(let T=0;T<this.prog.lbStarts.length;T++)this.add(a,this.prog.lbStarts[T],s,this.matchcap,0,D);!this.matched&&(s===0||r===U.UNANCHORED)&&s>=o&&(this.ncap>0&&(this.matchcap[0]=s),this.add(a,this.prog.start,s,this.matchcap,0,D));const N=s+p;if(D=e.context(N),this.step(a,c,s,N,h,D,r,s===e.endPos()),p===0||this.ncap===0&&this.matched)break;s+=p,h=g,p=m,h!==-1&&(B=e.step(s+p),g=B>>3,m=B&7);const M=a;a=c,c=M}return c.clear(),this.matched}matchSet(e,n,r){const i=this.re2.cond;if(i===ae.EMPTY_ALL)return[];if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return[];let s=this.prog.numLb>0?0:n,o=n,a=this.q0,c=this.q1,B=e.step(s),h=B>>3,p=B&7,g=-1,m=0;B!==At.EOF()&&(B=e.step(s+p),g=B>>3,m=B&7);let D=s===0?ae.emptyOpContext(-1,h):e.context(s);const N=new Set;for(;!(a.isEmpty()&&(i&ae.EMPTY_BEGIN_TEXT&&s!==0||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&s!==0));){if(s===0&&this.prog.numLb>0)for(let v=0;v<this.prog.lbStarts.length;v++)this.add(a,this.prog.lbStarts[v],s,this.matchcap,0,D);(s===0||r===U.UNANCHORED)&&s>=o&&this.add(a,this.prog.start,s,this.matchcap,0,D);const M=s+p;D=e.context(M);for(let v=0;v<a.size;v++){const A=a.densePcs[v],G=this.prog.inst[A],J=v*this.ncap;let Y=!1;switch(G.op){case j.MATCH:if(r===U.ANCHOR_BOTH&&s!==e.endPos())break;N.add(G.arg);break;case j.RUNE:Y=G.matchRune(h);break;case j.RUNE1:Y=h===G.runes[0];break;case j.RUNE_ANY:Y=!0;break;case j.RUNE_ANY_NOT_NL:Y=h!==10;break;default:continue}Y&&this.add(c,G.out,M,a.denseCaps,J,D)}if(a.clear(),p===0)break;s+=p,h=g,p=m,h!==-1&&(B=e.step(s+p),g=B>>3,m=B&7);const T=a;a=c,c=T}return c.clear(),Array.from(N).sort((M,T)=>M-T)}step(e,n,r,i,s,o,a,c){const B=this.re2.longest;for(let h=0;h<e.size;h++){const p=e.densePcs[h],g=h*this.ncap;if(B&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[g])continue;const m=this.prog.inst[p];let D=!1;switch(m.op){case j.MATCH:if(a===U.ANCHOR_BOTH&&!c)break;if(this.ncap>0&&(!B||!this.matched||this.matchcap[1]<r)){e.denseCaps[g+1]=r;for(let N=0;N<this.ncap;N++)this.matchcap[N]=e.denseCaps[g+N]}B||(e.size=0),this.matched=!0;break;case j.RUNE:D=m.matchRune(s);break;case j.RUNE1:D=s===m.runes[0];break;case j.RUNE_ANY:D=!0;break;case j.RUNE_ANY_NOT_NL:D=s!==10;break;default:continue}D&&this.add(n,m.out,i,e.denseCaps,g,o)}e.clear()}add(e,n,r,i,s,o){for(;;){if(n===0||e.contains(n))return;const a=e.add(n),c=this.prog.inst[n];switch(c.op){case j.FAIL:return;case j.ALT:case j.ALT_MATCH:this.add(e,c.out,r,i,s,o),n=c.arg;continue;case j.EMPTY_WIDTH:if(!(c.arg&~o)){n=c.out;continue}return;case j.NOP:n=c.out;continue;case j.CAPTURE:if(c.arg<this.ncap){const B=i[s+c.arg];i[s+c.arg]=r,this.add(e,c.out,r,i,s,o),i[s+c.arg]=B;return}else{n=c.out;continue}case j.LB_WRITE:this.lbTable[Math.abs(c.arg)]=r,n=c.out;continue;case j.LB_CHECK:if(c.arg>0){if(this.lbTable[c.arg]===r){n=c.out;continue}}else if(this.lbTable[-c.arg]!==r){n=c.out;continue}return;case j.MATCH:case j.RUNE:case j.RUNE1:case j.RUNE_ANY:case j.RUNE_ANY_NOT_NL:if(this.ncap>0){const B=a*this.ncap;for(let h=0;h<this.ncap;h++)e.denseCaps[B+h]=i[s+h]}return;default:throw new Lo("unhandled")}}}};const tm=t=>{let e=-2128831035;for(let n=0;n<t.length;n++)e^=t[n],e=Math.imul(e,16777619);return e},j_=(t,e)=>{if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0};var V_=class{constructor(t,e,n=[]){this.nfaStates=t,this.isMatch=e,this.matchIDs=n,this.nextLatin1=new Array(te.MAX_LATIN1+1).fill(null),this.nextLatin1Anchored=new Array(te.MAX_LATIN1+1).fill(null),this.transKeys=[],this.transVals=[],this.lastSeen=0}},Yn,M_=(Yn=class{constructor(e,n=8388608){this.prog=e,this.stateCache=new Map,this.stateCount=0,this.startState=null,this.stateLimit=Math.max(1,Math.floor(n/Yn.STATE_MEMORY_ESTIMATE)),this.cacheClears=0,this.failed=!1,this.clock=0}computeClosure(e){const n=new Set,r=[...e];let i=!1;const s=[];for(;r.length>0;){const a=r.pop();if(n.has(a))continue;n.add(a);const c=this.prog.getInst(a);switch(c.op){case j.MATCH:i=!0,s.includes(c.arg)||s.push(c.arg);break;case j.ALT:case j.ALT_MATCH:r.push(c.out),r.push(c.arg);break;case j.NOP:case j.CAPTURE:r.push(c.out);break;case j.EMPTY_WIDTH:case j.LB_WRITE:case j.LB_CHECK:return null}}const o=Int32Array.from(n).sort();return s.sort((a,c)=>a-c),{pcs:o,isMatch:i,matchIDs:s}}getState(e){const n=this.computeClosure(e);if(!n)return null;const r=n.pcs,i=tm(r);let s=this.stateCache.get(i);if(s)for(let a=0;a<s.length;a++){const c=s[a];if(j_(c.nfaStates,r))return c.lastSeen=++this.clock,c}else s=[],this.stateCache.set(i,s);if(this.failed)return null;if(this.stateCount>=this.stateLimit){if(this.cacheClears++,this.cacheClears>=Yn.MAX_CACHE_CLEARS)return this.failed=!0,this.stateCache.clear(),this.stateCount=0,this.startState=null,null;this.evictCache(),s=this.stateCache.get(i),s||(s=[],this.stateCache.set(i,s))}const o=new V_(r,n.isMatch,n.matchIDs);return o.lastSeen=++this.clock,s.push(o),this.stateCount++,o}evictCache(){const e=[];for(const o of this.stateCache.values())for(let a=0;a<o.length;a++)e.push(o[a]);e.sort((o,a)=>o.lastSeen-a.lastSeen);const n=Math.max(1,Math.floor(this.stateLimit/2)),r=e.length-n,i=e.slice(r),s=new Set(i);this.stateCache.clear(),this.stateCount=0;for(let o=0;o<i.length;o++){const a=i[o];a.nextLatin1.fill(null),a.nextLatin1Anchored.fill(null),a.transKeys.length=0,a.transVals.length=0;const c=tm(a.nfaStates);let B=this.stateCache.get(c);B||(B=[],this.stateCache.set(c,B)),B.push(a),this.stateCount++}this.startState&&!s.has(this.startState)&&(this.startState=null)}step(e,n,r){if(n<=te.MAX_LATIN1)if(r===U.UNANCHORED){const o=e.nextLatin1[n];if(o!==null)return o}else{const o=e.nextLatin1Anchored[n];if(o!==null)return o}else{const o=n+(r===U.UNANCHORED?0:te.MAX_RUNE+1),a=e.transKeys,c=a.length;for(let B=0;B<c;B++)if(a[B]===o)return e.transVals[B]}const i=[];for(let o=0;o<e.nfaStates.length;o++){const a=e.nfaStates[o],c=this.prog.getInst(a);j.isRuneOp(c.op)&&c.matchRune(n)&&i.push(c.out)}r===U.UNANCHORED&&i.push(this.prog.start);const s=this.getState(i);if(n<=te.MAX_LATIN1)r===U.UNANCHORED?e.nextLatin1[n]=s:e.nextLatin1Anchored[n]=s;else{const o=n+(r===U.UNANCHORED?0:te.MAX_RUNE+1);e.transKeys.push(o),e.transVals.push(s)}return s}match(e,n,r){if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return!1;if(!this.startState&&(this.startState=this.getState([this.prog.start]),!this.startState))return null;let i=e.endPos(),s=this.startState;if(s.isMatch)if(r===U.ANCHOR_BOTH){if(n===i)return!0}else return!0;let o=n;for(;o<i;){const a=e.step(o),c=a>>3,B=a&7;if(B===0)break;if(s=r===U.UNANCHORED&&c<=te.MAX_LATIN1&&s.nextLatin1[c]||this.step(s,c,r),s===null)return null;if(s.lastSeen=++this.clock,s.isMatch)if(r===U.ANCHOR_BOTH){if(o+B===i)return!0}else return!0;if(s.nfaStates.length===0&&r!==U.UNANCHORED)return!1;o+=B}return!1}matchSet(e,n,r){if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return[];if(!this.startState&&(this.startState=this.getState([this.prog.start]),!this.startState))return null;let i=e.endPos(),s=this.startState;const o=new Set,a=(B,h)=>{B.isMatch&&(r===U.ANCHOR_BOTH?h===i&&B.matchIDs.forEach(p=>o.add(p)):B.matchIDs.forEach(p=>o.add(p)))};a(s,n);let c=n;for(;c<i;){const B=e.step(c),h=B>>3,p=B&7;if(p===0)break;if(s=r===U.UNANCHORED&&h<=te.MAX_LATIN1&&s.nextLatin1[h]||this.step(s,h,r),s===null)return null;if(s.lastSeen=++this.clock,c+=p,a(s,c),s.nfaStates.length===0&&r!==U.UNANCHORED)break}return Array.from(o).sort((B,h)=>B-h)}},W(Yn,"MAX_CACHE_CLEARS",5),W(Yn,"STATE_MEMORY_ESTIMATE",838),Yn);const G_=32,H_=500,EB=256,U_=256*1024;var z_=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(EB),this.jobArg=new Uint8Array(EB),this.jobPos=new Int32Array(EB),this.jobLen=0,this.visited=new Uint32Array(0)}reset(t,e,n){this.end=e,this.jobLen=0,this.ncap=n;const r=t.numInst()*(e+1)+G_-1>>>5;this.visited.length<r?this.visited=new Uint32Array(r):this.visited.fill(0,0,r),this.cap.length<n?this.cap=new Int32Array(n).fill(-1):this.cap.fill(-1,0,n),this.matchcap.length<n?this.matchcap=new Int32Array(n).fill(-1):this.matchcap.fill(-1,0,n)}shouldVisit(t,e){const n=t*(this.end+1)+e,r=n>>>5,i=1<<(n&31);return this.visited[r]&i?!1:(this.visited[r]|=i,!0)}push(t,e,n,r){if(t.prog.getInst(e).op!==j.FAIL&&(r||this.shouldVisit(e,n))){if(this.jobLen>=this.jobPc.length){const i=this.jobPc.length*2,s=new Int32Array(i);s.set(this.jobPc),this.jobPc=s;const o=new Uint8Array(i);o.set(this.jobArg),this.jobArg=o;const a=new Int32Array(i);a.set(this.jobPos),this.jobPos=a}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=r?1:0,this.jobPos[this.jobLen]=n,this.jobLen++}}tryBacktrack(t,e,n,r,i){const s=t.longest;for(this.push(t,n,r,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],a=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],B=!0;for(;!(!B&&!this.shouldVisit(o,c));){B=!1;const h=t.prog.getInst(o);switch(h.op){case j.FAIL:throw new Lo("unexpected InstFail");case j.ALT:if(a){a=!1,o=h.arg;continue}else{this.push(t,o,c,!0),o=h.out;continue}case j.ALT_MATCH:{const p=t.prog.getInst(h.out);if(j.isRuneOp(p.op)){this.push(t,h.arg,c,!1),o=h.arg,c=this.end;continue}this.push(t,h.out,this.end,!1),o=h.out;continue}case j.RUNE:{const p=e.step(c);if(p===At.EOF()||!h.matchRune(p>>3))break;c+=p&7,o=h.out;continue}case j.RUNE1:{const p=e.step(c);if(p===At.EOF()||p>>3!==h.runes[0])break;c+=p&7,o=h.out;continue}case j.RUNE_ANY_NOT_NL:{const p=e.step(c);if(p===At.EOF()||p>>3===10)break;c+=p&7,o=h.out;continue}case j.RUNE_ANY:{const p=e.step(c);if(p===At.EOF())break;c+=p&7,o=h.out;continue}case j.CAPTURE:if(a){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(t,o,this.cap[h.arg],!0),this.cap[h.arg]=c),o=h.out;continue}case j.EMPTY_WIDTH:{const p=e.context(c);if(h.arg&~p)break;o=h.out;continue}case j.NOP:o=h.out;continue;case j.MATCH:{if(i===U.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);const p=this.matchcap[1];if((p===-1||s&&c>0&&c>p)&&this.matchcap.set(this.cap),!s||c===this.end)return!0;break}case j.LB_WRITE:case j.LB_CHECK:throw new Lo("Backtracker cannot evaluate Lookbehind instructions");default:throw new Lo("bad inst")}break}}return s&&this.matchcap.length>1&&this.matchcap[1]>=0}};const vl=[];var Dl=class ny{static shouldBacktrack(e){return e.numInst()<=H_}static maxBitStateLen(e){return ny.shouldBacktrack(e)?Math.floor(U_/e.numInst()):0}static execute(e,n,r,i,s){const o=e.cond;if(o===ae.EMPTY_ALL||(i===U.ANCHOR_START||i===U.ANCHOR_BOTH)&&r!==0||o&ae.EMPTY_BEGIN_TEXT&&r!==0)return null;const a=vl.length>0?vl.pop():new z_,c=n.endPos();a.reset(e.prog,c,s);let B=!1;if(o&ae.EMPTY_BEGIN_TEXT||i===U.ANCHOR_START||i===U.ANCHOR_BOTH)a.ncap>0&&(a.cap[0]=r),a.tryBacktrack(e,n,e.prog.start,r,i)&&(B=!0);else{let p=-1;for(;r<=c&&p!==0;r+=p){if(e.prefix.length>0){const m=n.index(e,r);if(m<0)break;r+=m}if(a.ncap>0&&(a.cap[0]=r),a.tryBacktrack(e,n,e.prog.start,r,i)){B=!0;break}const g=n.step(r);p=g===At.EOF()?0:g&7}}if(!B)return vl.push(a),null;const h=s===0?[]:ae.toArray(a.matchcap.subarray(0,s));return vl.push(a),h}},nm=class{constructor(t){this.sparse=new Uint32Array(t),this.dense=new Uint32Array(t),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(t){return t<this.sparse.length&&this.sparse[t]<this.size&&this.dense[this.sparse[t]]===t}insert(t){this.contains(t)||this.insertNew(t)}insertNew(t){t>=this.sparse.length||(this.sparse[t]=this.size,this.dense[this.size]=t,this.size++)}};const J_=(t,e,n,r)=>{const i=t.length,s=e.length;let o=0,a=0;const c=[],B=[];let h=!0,p=-1;const g=m=>{const D=m?t:e,N=m?o:a,M=m?n:r;return p>0&&D[N]<=c[p]?!1:(c.push(D[N],D[N+1]),m?o+=2:a+=2,p+=2,B.push(M),!0)};for(;o<i||a<s;)if(a>=s?h=g(!0):o>=i||e[a]<t[o]?h=g(!1):h=g(!0),!h)return null;return{merged:c,next:B}};var q_=class{constructor(t){this.start=t.start,this.numCap=t.numCap,this.inst=new Array(t.inst.length);for(let e=0;e<t.inst.length;e++){const n=t.inst[e],r=new j(n.op);r.out=n.out,r.arg=n.arg,r.runes=n.runes?n.runes.slice():[],r.next=null,this.inst[e]=r}}};const K_=t=>{const e=new q_(t);for(let n=0;n<e.inst.length;n++){const r=e.inst[n];if(r.op!==j.ALT&&r.op!==j.ALT_MATCH)continue;let i="out",s="arg",o=e.inst[r[s]];if(o.op!==j.ALT&&o.op!==j.ALT_MATCH&&(i="arg",s="out",o=e.inst[r[s]],o.op!==j.ALT&&o.op!==j.ALT_MATCH))continue;const a=e.inst[r[i]];if(a.op===j.ALT||a.op===j.ALT_MATCH)continue;let c="out",B="arg",h=!1;o.out===n?h=!0:o.arg===n&&(h=!0,c="arg",B="out"),h&&(o[c]=r[i]),r[i]===o[c]&&(r[s]=o[B])}return e},W_=t=>{if(t.inst.length>=1e3)return null;const e=new nm(t.inst.length),n=new nm(t.inst.length),r=new Array(t.inst.length),i=new Array(t.inst.length).fill(!1),s=o=>{let a=!0;const c=t.inst[o];if(n.contains(o))return!0;switch(n.insert(o),c.op){case j.ALT:case j.ALT_MATCH:{a=s(c.out)&&s(c.arg);let B=i[c.out],h=i[c.arg];if(B&&h)return!1;if(h){const D=c.out;c.out=c.arg,c.arg=D;const N=B;B=h,h=N}B&&(i[o]=!0,c.op=j.ALT_MATCH);const p=r[c.out]||[],g=r[c.arg]||[],m=J_(p,g,c.out,c.arg);if(!m)return!1;r[o]=m.merged,c.next=new Uint32Array(m.next);break}case j.CAPTURE:case j.EMPTY_WIDTH:case j.NOP:a=s(c.out),i[o]=i[c.out],r[o]=r[c.out]?r[c.out].slice():[],c.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(c.out);break;case j.MATCH:case j.FAIL:i[o]=c.op===j.MATCH;break;case j.RUNE:{if(i[o]=!1,c.next&&c.next.length>0)break;if(e.insert(c.out),!c.runes||c.runes.length===0){r[o]=[],c.next=new Uint32Array([c.out]);break}let B=[];if(c.runes.length===1&&c.arg&U.FOLD_CASE){const h=c.runes[0];B.push(h,h);for(let p=te.simpleFold(h);p!==h;p=te.simpleFold(p))B.push(p,p);B.sort((p,g)=>p-g)}else for(let h=0;h<c.runes.length;h++)B.push(c.runes[h]);r[o]=B,c.next=new Uint32Array(Math.floor(B.length/2)+1).fill(c.out),c.op=j.RUNE;break}case j.RUNE1:{if(i[o]=!1,c.next&&c.next.length>0)break;e.insert(c.out);let B=[];if(c.arg&U.FOLD_CASE){const h=c.runes[0];B.push(h,h);for(let p=te.simpleFold(h);p!==h;p=te.simpleFold(p))B.push(p,p);B.sort((p,g)=>p-g)}else B.push(c.runes[0],c.runes[0]);r[o]=B,c.next=new Uint32Array(Math.floor(B.length/2)+1).fill(c.out),c.op=j.RUNE;break}case j.RUNE_ANY:if(i[o]=!1,c.next&&c.next.length>0)break;e.insert(c.out),r[o]=[0,te.MAX_RUNE],c.next=new Uint32Array([c.out]);break;case j.RUNE_ANY_NOT_NL:if(i[o]=!1,c.next&&c.next.length>0)break;e.insert(c.out),r[o]=[0,9,11,te.MAX_RUNE],c.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(c.out);break}return a};for(e.clear(),e.insert(t.start);!e.empty();)if(n.clear(),!s(e.next()))return null;for(let o=0;o<t.inst.length;o++)r[o]&&(t.inst[o].runes=r[o]);return t},Q_=(t,e)=>{for(let n=0;n<e.inst.length;n++){const r=e.inst[n];switch(r.op){case j.ALT:case j.ALT_MATCH:case j.RUNE:break;case j.CAPTURE:case j.EMPTY_WIDTH:case j.NOP:case j.MATCH:case j.FAIL:t.inst[n].next=null;break;case j.RUNE1:case j.RUNE_ANY:case j.RUNE_ANY_NOT_NL:t.inst[n].next=null,t.inst[n].op=r.op,t.inst[n].runes=r.runes?r.runes.slice():[];break}}};var rm=class ry{static compile(e){if(e.start===0||e.numLb>0)return null;const n=e.inst[e.start];if(n.op!==j.EMPTY_WIDTH||!(n.arg&ae.EMPTY_BEGIN_TEXT))return null;let r=!1;for(let s=0;s<e.inst.length;s++)if(e.inst[s].op===j.ALT||e.inst[s].op===j.ALT_MATCH){r=!0;break}for(let s=0;s<e.inst.length;s++){const o=e.inst[s],a=e.inst[o.out].op;switch(o.op){case j.ALT:case j.ALT_MATCH:if(a===j.MATCH||e.inst[o.arg].op===j.MATCH)return null;break;case j.EMPTY_WIDTH:if(a===j.MATCH){if((o.arg&ae.EMPTY_END_TEXT)===ae.EMPTY_END_TEXT)continue;return null}break;default:if(a===j.MATCH&&r)return null;break}}let i=K_(e);return i=W_(i),i!==null&&Q_(i,e),i}static next(e,n){const r=e.matchRunePos(n);return r>=0?e.next[r]:e.op===j.ALT_MATCH?e.out:0}static execute(e,n,r,i,s){const o=e.onepass;if(!o)return null;const a=new Int32Array(s).fill(-1);let c=!1,B=n.step(r),h=B>>3,p=B&7,g=At.EOF(),m=-1,D=0;B!==At.EOF()&&(g=n.step(r+p),g!==At.EOF()&&(m=g>>3,D=g&7));let N=r===0?ae.emptyOpContext(-1,h):n.context(r),M=o.start,T;for(;;){switch(T=o.inst[M],M=T.out,T.op){case j.MATCH:return i===U.ANCHOR_BOTH&&r!==n.endPos()?null:(c=!0,a.length>0&&(a[0]=0,a[1]=r),s===0?[]:ae.toArray(a));case j.RUNE:if(!T.matchRune(h))return null;break;case j.RUNE1:if(h!==T.runes[0])return null;break;case j.RUNE_ANY:break;case j.RUNE_ANY_NOT_NL:if(h===10)return null;break;case j.ALT:case j.ALT_MATCH:M=ry.next(T,h);continue;case j.FAIL:return null;case j.NOP:continue;case j.EMPTY_WIDTH:if(T.arg&~N)return null;continue;case j.CAPTURE:T.arg<a.length&&(a[T.arg]=r);continue;default:throw new Lo("bad inst")}if(p===0)break;N=ae.emptyOpContext(h,m),r+=p,h=m,p=D,h!==-1&&(g=n.step(r+p),g!==At.EOF()?(m=g>>3,D=g&7):(m=-1,D=0))}return c?s===0?[]:ae.toArray(a):null}},le,R=(le=class{static isPseudoOp(e){return e>=le.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===O.CODES.get("-")?"\\":""}static fromRegexp(e){const n=new le(e.op);return n.flags=e.flags,n.subs=e.subs,n.runes=e.runes,n.cap=e.cap,n.min=e.min,n.max=e.max,n.name=e.name,n.namedGroups=e.namedGroups,n.lb=e.lb,n}constructor(e){this.op=e,this.flags=0,this.subs=le.emptySubs(),this.runes=[],this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=le.emptySubs(),this.runes=[],this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case le.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case le.Op.EMPTY_MATCH:e+="(?:)";break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:case le.Op.REPEAT:{const n=this.subs[0];switch(n.op>le.Op.CAPTURE||n.op===le.Op.LITERAL&&n.runes.length>1?e+=`(?:${n.appendTo()})`:e+=n.appendTo(),this.op){case le.Op.STAR:e+="*";break;case le.Op.PLUS:e+="+";break;case le.Op.QUEST:e+="?";break;case le.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}";break}this.flags&U.NON_GREEDY&&(e+="?");break}case le.Op.CONCAT:for(let n of this.subs)n.op===le.Op.ALTERNATE?e+=`(?:${n.appendTo()})`:e+=n.appendTo();break;case le.Op.ALTERNATE:{let n="";for(let r of this.subs)e+=n,n="|",e+=r.appendTo();break}case le.Op.LITERAL:this.flags&U.FOLD_CASE&&(e+="(?i:");for(let n of this.runes)e+=ae.escapeRune(n);this.flags&U.FOLD_CASE&&(e+=")");break;case le.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case le.Op.ANY_CHAR:e+="(?s:.)";break;case le.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case le.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case le.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==le.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case le.Op.BEGIN_TEXT:e+="\\A";break;case le.Op.END_TEXT:this.flags&U.WAS_DOLLAR?e+="(?-m:$)":e+="\\z";break;case le.Op.BEGIN_LINE:e+="^";break;case le.Op.END_LINE:e+="$";break;case le.Op.WORD_BOUNDARY:e+="\\b";break;case le.Op.NO_WORD_BOUNDARY:e+="\\B";break;case le.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===te.MAX_RUNE){e+="^";for(let n=1;n<this.runes.length-1;n+=2){const r=this.runes[n]+1,i=this.runes[n+1]-1;e+=le.quoteIfHyphen(r),e+=ae.escapeRune(r),r!==i&&(e+="-",e+=le.quoteIfHyphen(i),e+=ae.escapeRune(i))}}else for(let n=0;n<this.runes.length;n+=2){const r=this.runes[n],i=this.runes[n+1];e+=le.quoteIfHyphen(r),e+=ae.escapeRune(r),r!==i&&(e+="-",e+=le.quoteIfHyphen(i),e+=ae.escapeRune(i))}e+="]";break;default:e+=this.op;break}return e}maxCap(){let e=0;if(this.op===le.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let n of this.subs){const r=n.maxCap();e<r&&(e=r)}return e}equals(e){if(!(e!==null&&e instanceof le)||this.op!==e.op)return!1;switch(this.op){case le.Op.END_TEXT:if((this.flags&U.WAS_DOLLAR)!==(e.flags&U.WAS_DOLLAR))return!1;break;case le.Op.LITERAL:case le.Op.CHAR_CLASS:if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let n=0;n<this.runes.length;n++)if(this.runes[n]!==e.runes[n])return!1;break;case le.Op.ALTERNATE:case le.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let n=0;n<this.subs.length;++n)if(!this.subs[n].equals(e.subs[n]))return!1;break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:if((this.flags&U.NON_GREEDY)!==(e.flags&U.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case le.Op.REPEAT:if((this.flags&U.NON_GREEDY)!==(e.flags&U.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case le.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case le.Op.PLB:case le.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1;break}return!0}},W(le,"Op",ty(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"])),le),im=class{constructor(t){this.next=[Object.create(null)],this.fail=[0],this.match=[!1];for(const n of t){let r=0;for(let i=0;i<n.length;i++){const s=n[i];s in this.next[r]||(this.next.push(Object.create(null)),this.fail.push(0),this.match.push(!1),this.next[r][s]=this.next.length-1),r=this.next[r][s]}this.match[r]=!0}const e=[];for(const n in this.next[0])if(Object.prototype.hasOwnProperty.call(this.next[0],n)){const r=this.next[0][n];this.fail[r]=0,e.push(r)}for(;e.length>0;){const n=e.shift();for(const r in this.next[n])if(Object.prototype.hasOwnProperty.call(this.next[n],r)){const i=this.next[n][r];let s=this.fail[n];for(;s!==0&&!(r in this.next[s]);)s=this.fail[s];r in this.next[s]?this.fail[i]=this.next[s][r]:this.fail[i]=0,this.match[i]=this.match[i]||this.match[this.fail[i]],e.push(i)}}}searchUTF16(t,e,n){let r=0;for(let i=e;i<n;i++){const s=t.charCodeAt(i);for(;r!==0&&!(s in this.next[r]);)r=this.fail[r];if(s in this.next[r]&&(r=this.next[r][s]),this.match[r])return!0}return!1}searchUTF8(t,e,n){let r=0;for(let i=e;i<n;i++){const s=t[i];for(;r!==0&&!(s in this.next[r]);)r=this.fail[r];if(s in this.next[r]&&(r=this.next[r][s]),this.match[r])return!0}return!1}},jn,De=(jn=class{constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.ac16=null,this.ac8=null}eval(e,n){switch(this.type){case jn.Type.NONE:return!0;case jn.Type.EXACT:return e.hasString(this,n);case jn.Type.AND:for(let r=0;r<this.subs.length;r++)if(!this.subs[r].eval(e,n))return!1;return!0;case jn.Type.OR:if(this.ac16&&this.ac8)return e.hasAnyString(this,n);for(let r=0;r<this.subs.length;r++)if(this.subs[r].eval(e,n))return!0;return!1;default:return!0}}},W(jn,"Type",{NONE:0,EXACT:1,AND:2,OR:3}),jn),Y_=class Kn{static build(e){const n=Kn.fromRegexp(e);return Kn.simplify(n)}static fromRegexp(e){if(!e)return new De(De.Type.NONE);switch(e.op){case R.Op.PLB:case R.Op.NLB:case R.Op.NO_MATCH:case R.Op.EMPTY_MATCH:case R.Op.BEGIN_LINE:case R.Op.END_LINE:case R.Op.BEGIN_TEXT:case R.Op.END_TEXT:case R.Op.WORD_BOUNDARY:case R.Op.NO_WORD_BOUNDARY:case R.Op.CHAR_CLASS:case R.Op.ANY_CHAR_NOT_NL:case R.Op.ANY_CHAR:return new De(De.Type.NONE);case R.Op.LITERAL:{if(e.runes.length===0||e.flags&U.FOLD_CASE)return new De(De.Type.NONE);const n=new De(De.Type.EXACT);let r="";for(let i=0;i<e.runes.length;i++)r+=String.fromCodePoint(e.runes[i]);return n.str=r,n.bytes=ae.stringToUtf8ByteArray(n.str),n}case R.Op.CAPTURE:case R.Op.PLUS:return Kn.fromRegexp(e.subs[0]);case R.Op.REPEAT:return e.min>=1?Kn.fromRegexp(e.subs[0]):new De(De.Type.NONE);case R.Op.CONCAT:{const n=new De(De.Type.AND);for(const r of e.subs)n.subs.push(Kn.fromRegexp(r));return n}case R.Op.ALTERNATE:{const n=new De(De.Type.OR);for(const r of e.subs)n.subs.push(Kn.fromRegexp(r));return n}default:return new De(De.Type.NONE)}}static simplify(e){if(e.type===De.Type.EXACT||e.type===De.Type.NONE)return e;if(e.type===De.Type.AND){const n=[];for(const r of e.subs){const i=Kn.simplify(r);if(i.type!==De.Type.NONE)if(i.type===De.Type.AND)for(let s=0;s<i.subs.length;s++)n.push(i.subs[s]);else n.push(i)}return n.length===0?new De(De.Type.NONE):n.length===1?n[0]:(e.subs=n,e)}if(e.type===De.Type.OR){const n=[];for(const o of e.subs){const a=Kn.simplify(o);if(a.type===De.Type.NONE)return new De(De.Type.NONE);if(a.type===De.Type.OR)for(let c=0;c<a.subs.length;c++)n.push(a.subs[c]);else n.push(a)}if(n.length===0)return new De(De.Type.NONE);if(n.length===1)return n[0];const r=new Set,i=[];for(const o of n)o.type===De.Type.EXACT?r.has(o.str)||(r.add(o.str),i.push(o)):i.push(o);e.subs=i;let s=!0;for(const o of i)if(o.type!==De.Type.EXACT){s=!1;break}return s&&i.length>1&&(e.ac16=new im(i.map(o=>{const a=[];for(let c=0;c<o.str.length;c++)a.push(o.str.charCodeAt(c));return a})),e.ac8=new im(i.map(o=>o.bytes))),e}return e}},Bn=class{constructor(t=0,e=0){this.head=t,this.tail=e}},$_=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0}getInst(t){return this.inst[t]}numInst(){return this.inst.length}addInst(t){this.inst.push(new j(t))}skipNop(t){let e=this.inst[t];for(;e.op===j.NOP||e.op===j.CAPTURE;)e=this.inst[t],t=e.out;return e}prefix(){let t="",e=this.skipNop(this.start);if(!j.isRuneOp(e.op)||e.runes.length!==1)return[e.op===j.MATCH,t];for(;j.isRuneOp(e.op)&&e.runes.length===1&&!(e.arg&U.FOLD_CASE);)t+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===j.MATCH,t]}startCond(){let t=0,e=this.start;e:for(;;){const n=this.inst[e];switch(n.op){case j.EMPTY_WIDTH:t|=n.arg;break;case j.FAIL:return-1;case j.CAPTURE:case j.NOP:break;default:break e}e=n.out}return t}patch(t,e){let n=t.head;for(;n!==0;){const r=this.inst[n>>1];n&1?(n=r.arg,r.arg=e):(n=r.out,r.out=e)}}append(t,e){if(t.head===0)return e;if(e.head===0)return t;const n=this.inst[t.tail>>1];return t.tail&1?n.arg=e.head:n.out=e.head,new Bn(t.head,e.tail)}toString(){let t="";for(let e=0;e<this.inst.length;e++){const n=t.length;t+=e,e===this.start&&(t+="*"),t+="        ".substring(t.length-n),t+=this.inst[e],t+=`
`}return t}},wl=class{constructor(t=0,e=new Bn,n=!1){this.i=t,this.out=e,this.nullable=n}},X_=class qi{static ANY_RUNE_NOT_NL(){return[0,O.CODES.get(`
`)-1,O.CODES.get(`
`)+1,te.MAX_RUNE]}static ANY_RUNE(){return[0,te.MAX_RUNE]}static compileRegexp(e){const n=new qi,r=n.compile(e);return n.prog.patch(r.out,n.newInst(j.MATCH).i),n.prog.start=r.i,n.prog}static compileSet(e){const n=new qi;if(e.length===0)return n.prog.start=n.newInst(j.FAIL).i,n.prog;let r=[];for(let s=0;s<e.length;s++){const o=n.compile(e[s]),a=n.newInst(j.MATCH);n.prog.getInst(a.i).arg=s,n.prog.patch(o.out,a.i),r.push(o.i)}let i=r[0];for(let s=1;s<r.length;s++){const o=n.newInst(j.ALT),a=n.prog.getInst(o.i);a.out=i,a.arg=r[s],i=o.i}return n.prog.start=i,n.prog}constructor(){this.prog=new $_,this.newInst(j.FAIL)}newInst(e){return this.prog.addInst(e),new wl(this.prog.numInst()-1,new Bn,!0)}nop(){const e=this.newInst(j.NOP);return e.out=new Bn(e.i<<1,e.i<<1),e}fail(){return new wl}cap(e){const n=this.newInst(j.CAPTURE);return n.out=new Bn(n.i<<1,n.i<<1),this.prog.getInst(n.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),n}cat(e,n){return e.i===0||n.i===0?this.fail():(this.prog.patch(e.out,n.i),new wl(e.i,n.out,e.nullable&&n.nullable))}alt(e,n){if(e.i===0)return n;if(n.i===0)return e;const r=this.newInst(j.ALT),i=this.prog.getInst(r.i);return i.out=e.i,i.arg=n.i,r.out=this.prog.append(e.out,n.out),r.nullable=e.nullable||n.nullable,r}loop(e,n){const r=this.newInst(j.ALT),i=this.prog.getInst(r.i);return n?(i.arg=e.i,r.out=new Bn(r.i<<1,r.i<<1)):(i.out=e.i,r.out=new Bn(r.i<<1|1,r.i<<1|1)),this.prog.patch(e.out,r.i),r}quest(e,n){const r=this.newInst(j.ALT),i=this.prog.getInst(r.i);return n?(i.arg=e.i,r.out=new Bn(r.i<<1,r.i<<1)):(i.out=e.i,r.out=new Bn(r.i<<1|1,r.i<<1|1)),r.out=this.prog.append(r.out,e.out),r}star(e,n){return e.nullable?this.quest(this.plus(e,n),n):this.loop(e,n)}plus(e,n){return new wl(e.i,this.loop(e,n).out,e.nullable)}empty(e){const n=this.newInst(j.EMPTY_WIDTH);return this.prog.getInst(n.i).arg=e,n.out=new Bn(n.i<<1,n.i<<1),n}rune(e,n){const r=this.newInst(j.RUNE);r.nullable=!1;const i=this.prog.getInst(r.i);return i.runes=e,n&=U.FOLD_CASE,(e.length!==1||te.simpleFold(e[0])===e[0])&&(n&=-2),i.arg=n,r.out=new Bn(r.i<<1,r.i<<1),!(n&U.FOLD_CASE)&&e.length===1||e.length===2&&e[0]===e[1]?i.op=j.RUNE1:e.length===2&&e[0]===0&&e[1]===te.MAX_RUNE?i.op=j.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===O.CODES.get(`
`)-1&&e[2]===O.CODES.get(`
`)+1&&e[3]===te.MAX_RUNE&&(i.op=j.RUNE_ANY_NOT_NL),r}lookBehind(e,n){const r=this.newInst(j.LB_WRITE);this.prog.getInst(r.i).arg=n;const i=this.rune(qi.ANY_RUNE(),0),s=this.star(i,!0),o=this.cat(s,e);this.prog.patch(o.out,r.i);const a=this.newInst(j.LB_CHECK);return this.prog.getInst(a.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),a.out=new Bn(a.i<<1,a.i<<1),a}compile(e){switch(e.op){case R.Op.NO_MATCH:return this.fail();case R.Op.EMPTY_MATCH:return this.nop();case R.Op.LITERAL:if(e.runes.length===0)return this.nop();{let n=null;for(let r of e.runes){const i=this.rune([r],e.flags);n=n===null?i:this.cat(n,i)}return n}case R.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case R.Op.ANY_CHAR_NOT_NL:return this.rune(qi.ANY_RUNE_NOT_NL(),0);case R.Op.ANY_CHAR:return this.rune(qi.ANY_RUNE(),0);case R.Op.BEGIN_LINE:return this.empty(ae.EMPTY_BEGIN_LINE);case R.Op.END_LINE:return this.empty(ae.EMPTY_END_LINE);case R.Op.BEGIN_TEXT:return this.empty(ae.EMPTY_BEGIN_TEXT);case R.Op.END_TEXT:return this.empty(ae.EMPTY_END_TEXT);case R.Op.WORD_BOUNDARY:return this.empty(ae.EMPTY_WORD_BOUNDARY);case R.Op.NO_WORD_BOUNDARY:return this.empty(ae.EMPTY_NO_WORD_BOUNDARY);case R.Op.PLB:case R.Op.NLB:return this.lookBehind(this.compile(e.subs[0]),e.lb);case R.Op.CAPTURE:{const n=this.cap(e.cap<<1),r=this.compile(e.subs[0]),i=this.cap(e.cap<<1|1);return this.cat(this.cat(n,r),i)}case R.Op.STAR:return this.star(this.compile(e.subs[0]),(e.flags&U.NON_GREEDY)!==0);case R.Op.PLUS:return this.plus(this.compile(e.subs[0]),(e.flags&U.NON_GREEDY)!==0);case R.Op.QUEST:return this.quest(this.compile(e.subs[0]),(e.flags&U.NON_GREEDY)!==0);case R.Op.CONCAT:if(e.subs.length===0)return this.nop();{let n=null;for(let r of e.subs){const i=this.compile(r);n=n===null?i:this.cat(n,i)}return n}case R.Op.ALTERNATE:if(e.subs.length===0)return this.nop();{let n=null;for(let r of e.subs){const i=this.compile(r);n=n===null?i:this.alt(n,i)}return n}default:throw new k_("regexp: unhandled case in compile")}}},Z_=class Xt{static simplify(e){if(e===null)return null;switch(e.op){case R.Op.PLB:case R.Op.NLB:case R.Op.CAPTURE:{const n=Xt.simplify(e.subs[0]);if(n!==e.subs[0]){const r=R.fromRegexp(e);return r.runes=[],r.subs=[n],r}return e}case R.Op.CONCAT:case R.Op.ALTERNATE:{const n=[];let r=!1;for(let i=0;i<e.subs.length;i++){const s=e.subs[i],o=Xt.simplify(s);if(o!==s&&(r=!0),e.op===R.Op.CONCAT){if(o.op===R.Op.NO_MATCH)return new R(R.Op.NO_MATCH);if(o.op===R.Op.EMPTY_MATCH){r=!0;continue}if(o.op===R.Op.CONCAT){r=!0;for(let a=0;a<o.subs.length;a++)n.push(o.subs[a]);continue}}else if(e.op===R.Op.ALTERNATE){if(o.op===R.Op.NO_MATCH){r=!0;continue}if(o.op===R.Op.ALTERNATE){r=!0;for(let a=0;a<o.subs.length;a++)n.push(o.subs[a]);continue}}n.push(o)}if(r){if(n.length===0)return new R(e.op===R.Op.CONCAT?R.Op.EMPTY_MATCH:R.Op.NO_MATCH);if(n.length===1)return n[0];const i=R.fromRegexp(e);return i.runes=[],i.subs=n,i}return e}case R.Op.CHAR_CLASS:return e.runes===null?e:e.runes.length===0?new R(R.Op.NO_MATCH):e.runes.length===2&&e.runes[0]===0&&e.runes[1]===te.MAX_RUNE?new R(R.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===O.CODES.get(`
`)-1&&e.runes[2]===O.CODES.get(`
`)+1&&e.runes[3]===te.MAX_RUNE?new R(R.Op.ANY_CHAR_NOT_NL):e;case R.Op.STAR:case R.Op.PLUS:case R.Op.QUEST:{const n=Xt.simplify(e.subs[0]);return Xt.simplify1(e.op,e.flags,n,e)}case R.Op.REPEAT:{if(e.min===0&&e.max===0)return new R(R.Op.EMPTY_MATCH);const n=Xt.simplify(e.subs[0]);if(e.max===-1){if(e.min===0)return Xt.simplify1(R.Op.STAR,e.flags,n,null);if(e.min===1)return Xt.simplify1(R.Op.PLUS,e.flags,n,null);const i=new R(R.Op.CONCAT),s=[];for(let o=0;o<e.min-1;o++)s.push(n);return s.push(Xt.simplify1(R.Op.PLUS,e.flags,n,null)),i.subs=s.slice(0),Xt.simplify(i)}if(e.min===1&&e.max===1)return n;let r=null;if(e.min>0){r=[];for(let i=0;i<e.min;i++)r.push(n)}if(e.max>e.min){let i=Xt.simplify1(R.Op.QUEST,e.flags,n,null);for(let s=e.min+1;s<e.max;s++){const o=new R(R.Op.CONCAT);o.subs=[n,i],i=Xt.simplify1(R.Op.QUEST,e.flags,o,null)}if(r===null)return i;r.push(i)}if(r!==null){const i=new R(R.Op.CONCAT);return i.subs=r.slice(0),Xt.simplify(i)}return new R(R.Op.NO_MATCH)}}return e}static simplify1(e,n,r,i){if(r.op===R.Op.EMPTY_MATCH)return r;if(r.op===R.Op.NO_MATCH)return e===R.Op.PLUS?r:new R(R.Op.EMPTY_MATCH);if(e===r.op&&(n&U.NON_GREEDY)===(r.flags&U.NON_GREEDY))return r;if(i!==null&&i.op===e&&(i.flags&U.NON_GREEDY)===(n&U.NON_GREEDY)&&r===i.subs[0])return i;const s=new R(e);return s.flags=n,s.subs=[r],s}},xe=class{constructor(t,e){this.sign=t,this.cls=e}};const sm=[48,57],om=[9,10,12,13,32,32],am=[48,57,65,90,95,95,97,122],lm=new Map([["\\d",new xe(1,sm)],["\\D",new xe(-1,sm)],["\\s",new xe(1,om)],["\\S",new xe(-1,om)],["\\w",new xe(1,am)],["\\W",new xe(-1,am)]]),um=[48,57,65,90,97,122],cm=[65,90,97,122],Bm=[0,127],hm=[9,9,32,32],dm=[0,31,127,127],pm=[48,57],fm=[33,126],gm=[97,122],mm=[32,126],Cm=[33,47,58,64,91,96,123,126],Em=[9,13,32,32],ym=[65,90],xm=[48,57,65,90,95,95,97,122],vm=[48,57,65,70,97,102],Dm=new Map([["[:alnum:]",new xe(1,um)],["[:^alnum:]",new xe(-1,um)],["[:alpha:]",new xe(1,cm)],["[:^alpha:]",new xe(-1,cm)],["[:ascii:]",new xe(1,Bm)],["[:^ascii:]",new xe(-1,Bm)],["[:blank:]",new xe(1,hm)],["[:^blank:]",new xe(-1,hm)],["[:cntrl:]",new xe(1,dm)],["[:^cntrl:]",new xe(-1,dm)],["[:digit:]",new xe(1,pm)],["[:^digit:]",new xe(-1,pm)],["[:graph:]",new xe(1,fm)],["[:^graph:]",new xe(-1,fm)],["[:lower:]",new xe(1,gm)],["[:^lower:]",new xe(-1,gm)],["[:print:]",new xe(1,mm)],["[:^print:]",new xe(-1,mm)],["[:punct:]",new xe(1,Cm)],["[:^punct:]",new xe(-1,Cm)],["[:space:]",new xe(1,Em)],["[:^space:]",new xe(-1,Em)],["[:upper:]",new xe(1,ym)],["[:^upper:]",new xe(-1,ym)],["[:word:]",new xe(1,xm)],["[:^word:]",new xe(-1,xm)],["[:xdigit:]",new xe(1,vm)],["[:^xdigit:]",new xe(-1,vm)]]);var xr=class Dr{static charClassToString(e,n){let r="[";for(let i=0;i<n;i+=2){i>0&&(r+=" ");const s=e[i],o=e[i+1];s===o?r+=`0x${s.toString(16)}`:r+=`0x${s.toString(16)}-0x${o.toString(16)}`}return r+="]",r}static cmp(e,n,r,i){const s=e[n]-r;return s!==0?s:i-e[n+1]}static qsortIntPair(e,n,r){const i=((n+r)/2|0)&-2,s=e[i],o=e[i+1];let a=n,c=r;for(;a<=c;){for(;a<r&&Dr.cmp(e,a,s,o)<0;)a+=2;for(;c>n&&Dr.cmp(e,c,s,o)>0;)c-=2;if(a<=c){if(a!==c){let B=e[a];e[a]=e[c],e[c]=B,B=e[a+1],e[a+1]=e[c+1],e[c+1]=B}a+=2,c-=2}}n<c&&Dr.qsortIntPair(e,n,c),a<r&&Dr.qsortIntPair(e,a,r)}constructor(e=ae.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.len===this.r.length?this.r:this.r.slice(0,this.len)}cleanClass(){if(this.len<4)return this;Dr.qsortIntPair(this.r,0,this.len-2);let e=2;for(let n=2;n<this.len;n+=2){const r=this.r[n],i=this.r[n+1];if(r<=this.r[e-1]+1){i>this.r[e-1]&&(this.r[e-1]=i);continue}this.r[e]=r,this.r[e+1]=i,e+=2}return this.len=e,this}appendLiteral(e,n){return n&U.FOLD_CASE?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,n){if(this.len>0){for(let r=2;r<=4;r+=2)if(this.len>=r){const i=this.r[this.len-r],s=this.r[this.len-r+1];if(e<=s+1&&i<=n+1)return e<i&&(this.r[this.len-r]=e),n>s&&(this.r[this.len-r+1]=n),this}}return this.r[this.len++]=e,this.r[this.len++]=n,this}appendFoldedRange(e,n){if(e<=te.MIN_FOLD&&n>=te.MAX_FOLD)return this.appendRange(e,n);if(n<te.MIN_FOLD||e>te.MAX_FOLD)return this.appendRange(e,n);e<te.MIN_FOLD&&(this.appendRange(e,te.MIN_FOLD-1),e=te.MIN_FOLD),n>te.MAX_FOLD&&(this.appendRange(te.MAX_FOLD+1,n),n=te.MAX_FOLD);for(let r=e;r<=n;r++){this.appendRange(r,r);for(let i=te.simpleFold(r);i!==r;i=te.simpleFold(i))this.appendRange(i,i)}return this}appendClass(e){for(let n=0;n<e.length;n+=2)this.appendRange(e[n],e[n+1]);return this}appendFoldedClass(e){for(let n=0;n<e.length;n+=2)this.appendFoldedRange(e[n],e[n+1]);return this}appendNegatedClass(e){let n=0;for(let r=0;r<e.length;r+=2){const i=e[r],s=e[r+1];n<=i-1&&this.appendRange(n,i-1),n=s+1}return n<=te.MAX_RUNE&&this.appendRange(n,te.MAX_RUNE),this}appendTable(e){for(let n=0;n<e.length;++n){const r=e.getLo(n),i=e.getHi(n),s=e.getStride(n);if(s===1){this.appendRange(r,i);continue}for(let o=r;o<=i;o+=s)this.appendRange(o,o)}return this}appendNegatedTable(e){let n=0;for(let r=0;r<e.length;++r){const i=e.getLo(r),s=e.getHi(r),o=e.getStride(r);if(o===1){n<=i-1&&this.appendRange(n,i-1),n=s+1;continue}for(let a=i;a<=s;a+=o)n<=a-1&&this.appendRange(n,a-1),n=a+1}return n<=te.MAX_RUNE&&this.appendRange(n,te.MAX_RUNE),this}appendTableWithSign(e,n){return n<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,n=0;for(let r=0;r<this.len;r+=2){const i=this.r[r],s=this.r[r+1];e<=i-1&&(this.r[n]=e,this.r[n+1]=i-1,n+=2),e=s+1}return this.len=n,e<=te.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=te.MAX_RUNE),this}appendClassWithSign(e,n){return n<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,n){let r=e.cls;return n&&(r=new Dr().appendFoldedClass(r).cleanClass().toArray()),this.appendClassWithSign(r,e.sign)}toString(){return Dr.charClassToString(this.r,this.len)}},eb=class{constructor(t){this.str=t,this.position=0}pos(){return this.position}rewindTo(t){this.position=t}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(t){this.position+=t}skipString(t){this.position+=t.length}pop(){const t=this.str.codePointAt(this.position);return this.position+=ae.charCount(t),t}lookingAt(t){return this.str.startsWith(t,this.position)}rest(){return this.str.substring(this.position)}from(t){return this.str.substring(t,this.position)}toString(){return this.rest()}},Q,tb=(Q=class{static unicodeTable(e){return e==="Any"?{tab:Q.ANY_TABLE,fold:Q.ANY_TABLE,sign:1}:e==="Ascii"?{tab:Q.ASCII_TABLE,fold:Q.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:jt.CATEGORIES.get("Cn"),fold:jt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:jt.CATEGORIES.get("LC"),fold:jt.FOLD_CATEGORIES.get("LC"),sign:1}:jt.CATEGORIES.has(e)?{tab:jt.CATEGORIES.get(e),fold:jt.FOLD_CATEGORIES.get(e),sign:1}:jt.SCRIPTS.has(e)?{tab:jt.SCRIPTS.get(e),fold:jt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<te.MIN_FOLD||e>te.MAX_FOLD)return e;let n=e;const r=e;for(e=te.simpleFold(e);e!==r;e=te.simpleFold(e))n>e&&(n=e);return n}static leadingRegexp(e){if(e.op===R.Op.EMPTY_MATCH)return null;if(e.op===R.Op.CONCAT&&e.subs.length>0){const n=e.subs[0];return n.op===R.Op.EMPTY_MATCH?null:n}return e}static literalRegexp(e,n){const r=new R(R.Op.LITERAL);return r.flags=n,r.runes=ae.stringToRunes(e),r}static parse(e,n){return new Q(e,n).parseInternal()}static parseRepeat(e){const n=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);const r=Q.parseInt(e);if(r===-1||!e.more())return-1;let i;if(!e.lookingAt(","))i=r;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))i=-1;else if((i=Q.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),r<0||r>1e3||i===-2||i>1e3||i>=0&&r>i)throw new Ne(Q.ERR_INVALID_REPEAT_SIZE,e.from(n));return r<<16|i&te.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let n=0;n<e.length;n++){const r=e.codePointAt(n);if(r!==O.CODES.get("_")&&!ae.isalnum(r))return!1}return!0}static parseInt(e){const n=e.pos();for(;e.more()&&e.peek()>=O.CODES.get("0")&&e.peek()<=O.CODES.get("9");)e.skip(1);const r=e.from(n);return r.length===0||r.length>1&&r.codePointAt(0)===O.CODES.get("0")?-1:r.length>8?-2:parseInt(r,10)}static isCharClass(e){return e.op===R.Op.LITERAL&&e.runes.length===1||e.op===R.Op.CHAR_CLASS||e.op===R.Op.ANY_CHAR_NOT_NL||e.op===R.Op.ANY_CHAR}static matchRune(e,n){switch(e.op){case R.Op.LITERAL:return e.runes.length===1&&e.runes[0]===n;case R.Op.CHAR_CLASS:for(let r=0;r<e.runes.length;r+=2)if(e.runes[r]<=n&&n<=e.runes[r+1])return!0;return!1;case R.Op.ANY_CHAR_NOT_NL:return n!==O.CODES.get(`
`);case R.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,n){switch(e.op){case R.Op.ANY_CHAR:break;case R.Op.ANY_CHAR_NOT_NL:Q.matchRune(n,O.CODES.get(`
`))&&(e.op=R.Op.ANY_CHAR);break;case R.Op.CHAR_CLASS:n.op===R.Op.LITERAL?e.runes=new xr(e.runes).appendLiteral(n.runes[0],n.flags).toArray():e.runes=new xr(e.runes).appendClass(n.runes).toArray();break;case R.Op.LITERAL:if(n.runes[0]===e.runes[0]&&n.flags===e.flags)break;e.op=R.Op.CHAR_CLASS,e.runes=new xr().appendLiteral(e.runes[0],e.flags).appendLiteral(n.runes[0],n.flags).toArray();break}}static parseEscape(e){const n=e.pos();if(e.skip(1),!e.more())throw new Ne(Q.ERR_TRAILING_BACKSLASH);let r=e.pop();e:switch(r){case O.CODES.get("1"):case O.CODES.get("2"):case O.CODES.get("3"):case O.CODES.get("4"):case O.CODES.get("5"):case O.CODES.get("6"):case O.CODES.get("7"):if(!e.more()||e.peek()<O.CODES.get("0")||e.peek()>O.CODES.get("7"))break;case O.CODES.get("0"):{let i=r-O.CODES.get("0");for(let s=1;s<3&&!(!e.more()||e.peek()<O.CODES.get("0")||e.peek()>O.CODES.get("7"));s++)i=i*8+e.peek()-O.CODES.get("0"),e.skip(1);return i}case O.CODES.get("x"):{if(!e.more())break;if(r=e.pop(),r===O.CODES.get("{")){let o=0,a=0;for(;;){if(!e.more())break e;if(r=e.pop(),r===O.CODES.get("}"))break;const c=ae.unhex(r);if(c<0||(a=a*16+c,a>te.MAX_RUNE))break e;o++}if(o===0)break e;return a}const i=ae.unhex(r);if(!e.more())break;r=e.pop();const s=ae.unhex(r);if(i<0||s<0)break;return i*16+s}case O.CODES.get("a"):return O.CODES.get("\x07");case O.CODES.get("f"):return O.CODES.get("\f");case O.CODES.get("n"):return O.CODES.get(`
`);case O.CODES.get("r"):return O.CODES.get("\r");case O.CODES.get("t"):return O.CODES.get("	");case O.CODES.get("v"):return O.CODES.get("\v");default:if(r<=te.MAX_ASCII&&!ae.isalnum(r))return r;break}throw new Ne(Q.ERR_INVALID_ESCAPE,e.from(n))}static parseClassChar(e,n){if(!e.more())throw new Ne(Q.ERR_MISSING_BRACKET,e.from(n));return e.lookingAt("\\")?Q.parseEscape(e):e.pop()}static concatRunes(e,n){for(let r=0;r<n.length;r++)e.push(n[r]);return e}static hasCapture(e){if(e===null)return!1;if(e.op===R.Op.CAPTURE)return!0;if(e.subs){for(let n of e.subs)if(Q.hasCapture(n))return!0}return!1}constructor(e,n=0){this.wholeRegexp=e,this.flags=n,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let n=this.free;return n!==null&&n.subs!==null&&n.subs.length>0?(this.free=n.subs[0],n.reinit(),n.op=e):(n=new R(e),this.numRegexp+=1),n}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>Q.MAX_RUNES)throw new Ne(Q.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===R.Op.REPEAT){let n=e.max;n===-1&&(n=e.min),n<=0&&(n=1),n>Math.floor(Q.MAX_SIZE/this.repeats)?this.repeats=Q.MAX_SIZE:this.repeats*=n}if(this.numRegexp<Math.floor(Q.MAX_SIZE/this.repeats))return;this.size=new Map;for(let n of this.stack)this.checkSize(n)}if(this.calcSize(e,!0)>Q.MAX_SIZE)throw new Ne(Q.ERR_LARGE)}calcSize(e,n=!1){if(!n&&this.size!==null&&this.size.has(e))return this.size.get(e);let r=0;switch(e.op){case R.Op.LITERAL:r=e.runes.length;break;case R.Op.PLB:case R.Op.NLB:case R.Op.CAPTURE:case R.Op.STAR:r=2+this.calcSize(e.subs[0]);break;case R.Op.PLUS:case R.Op.QUEST:r=1+this.calcSize(e.subs[0]);break;case R.Op.CONCAT:for(let i of e.subs)r=r+this.calcSize(i);break;case R.Op.ALTERNATE:for(let i of e.subs)r=r+this.calcSize(i);e.subs.length>1&&(r=r+e.subs.length-1);break;case R.Op.REPEAT:{let i=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?r=2+i:r=1+e.min*i;break}r=e.max*i+(e.max-e.min);break}}return r=Math.max(1,r),this.size===null&&(this.size=new Map),this.size.set(e,r),r}checkHeight(e){if(!(this.numRegexp<Q.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let n of this.stack)this.checkHeight(n)}if(this.calcHeight(e,!0)>Q.MAX_HEIGHT)throw new Ne(Q.ERR_NESTING_DEPTH)}}calcHeight(e,n=!1){if(!n&&this.height!==null&&this.height.has(e))return this.height.get(e);let r=1;for(let i of e.subs){const s=this.calcHeight(i);r<1+s&&(r=1+s)}return this.height===null&&(this.height=new Map),this.height.set(e,r),r}pop(){return this.stack.pop()}popToPseudo(){const e=this.stack.length;let n=e;for(;n>0&&!R.isPseudoOp(this.stack[n-1].op);)n--;const r=this.stack.slice(n,e);return this.stack=this.stack.slice(0,n),r}push(e){if(this.numRunes+=e.runes.length,e.op===R.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&-2))return null;e.op=R.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&-2}else if(e.op===R.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&te.simpleFold(e.runes[0])===e.runes[2]&&te.simpleFold(e.runes[2])===e.runes[0]||e.op===R.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&te.simpleFold(e.runes[0])===e.runes[1]&&te.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|U.FOLD_CASE))return null;e.op=R.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|U.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,n){const r=this.stack.length;if(r<2)return!1;const i=this.stack[r-1],s=this.stack[r-2];return i.op!==R.Op.LITERAL||s.op!==R.Op.LITERAL||(i.flags&U.FOLD_CASE)!==(s.flags&U.FOLD_CASE)?!1:(s.runes=Q.concatRunes(s.runes,i.runes),e>=0?(i.runes=[e],i.flags=n,!0):(this.pop(),this.reuse(i),!1))}newLiteral(e,n){const r=this.newRegexp(R.Op.LITERAL);return r.flags=n,n&U.FOLD_CASE&&(e=Q.minFoldRune(e)),r.runes=[e],r}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){const n=this.newRegexp(e);return n.flags=this.flags,this.push(n)}repeat(e,n,r,i,s,o){let a=this.flags;if(a&U.PERL_X&&(s.more()&&s.lookingAt("?")&&(s.skip(1),a^=U.NON_GREEDY),o!==-1))throw new Ne(Q.ERR_INVALID_REPEAT_OP,s.from(o));const c=this.stack.length;if(c===0)throw new Ne(Q.ERR_MISSING_REPEAT_ARGUMENT,s.from(i));const B=this.stack[c-1];if(R.isPseudoOp(B.op))throw new Ne(Q.ERR_MISSING_REPEAT_ARGUMENT,s.from(i));const h=this.newRegexp(e);if(h.min=n,h.max=r,h.flags=a,h.subs=[B],this.stack[c-1]=h,this.checkLimits(h),e===R.Op.REPEAT&&(n>=2||r>=2)&&!this.repeatIsValid(h,1e3))throw new Ne(Q.ERR_INVALID_REPEAT_SIZE,s.from(i))}repeatIsValid(e,n){if(e.op===R.Op.REPEAT){let r=e.max;if(r===0)return!0;if(r<0&&(r=e.min),r>n)return!1;r>0&&(n=Math.trunc(n/r))}for(let r of e.subs)if(!this.repeatIsValid(r,n))return!1;return!0}concat(){this.maybeConcat(-1,0);const e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(R.Op.EMPTY_MATCH)):this.push(this.collapse(e,R.Op.CONCAT))}alternate(){const e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(R.Op.NO_MATCH)):this.push(this.collapse(e,R.Op.ALTERNATE))}cleanAlt(e){e.op===R.Op.CHAR_CLASS&&(e.runes=new xr(e.runes).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===te.MAX_RUNE?(e.runes=[],e.op=R.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===O.CODES.get(`
`)-1&&e.runes[2]===O.CODES.get(`
`)+1&&e.runes[3]===te.MAX_RUNE&&(e.runes=[],e.op=R.Op.ANY_CHAR_NOT_NL))}collapse(e,n){if(e.length===1)return e[0];let r=0;for(let a of e)r+=a.op===n?a.subs.length:1;let i=new Array(r).fill(null),s=0;for(let a of e)if(a.op===n){for(let c=0;c<a.subs.length;c++)i[s++]=a.subs[c];this.reuse(a)}else i[s++]=a;let o=this.newRegexp(n);if(o.subs=i,n===R.Op.ALTERNATE&&(o.subs=this.factor(o.subs),o.subs.length===1)){const a=o;o=o.subs[0],this.reuse(a)}return o}factor(e){if(e.length<2)return e;let n=0,r=e.length,i=0,s=null,o=0,a=0,c=0;for(let h=0;h<=r;h++){let p=null,g=0,m=0;if(h<r){let D=e[n+h];if(D.op===R.Op.CONCAT&&D.subs.length>0&&(D=D.subs[0]),D.op===R.Op.LITERAL&&(p=D.runes,g=D.runes.length,m=D.flags&U.FOLD_CASE),m===a){let N=0;for(;N<o&&N<g&&s[N]===p[N];)N++;if(N>0){o=N;continue}}}if(h!==c)if(h===c+1)e[i++]=e[n+c];else{const D=this.newRegexp(R.Op.LITERAL);D.flags=a,D.runes=s.slice(0,o);for(let T=c;T<h;T++)e[n+T]=this.removeLeadingString(e[n+T],o),this.checkLimits(e[n+T]);const N=this.collapse(e.slice(n+c,n+h),R.Op.ALTERNATE),M=this.newRegexp(R.Op.CONCAT);M.subs=[D,N],e[i++]=M}c=h,s=p,o=g,a=m}r=i,n=0,c=0,i=0;let B=null;for(let h=0;h<=r;h++){let p=null;if(!(h<r&&(p=Q.leadingRegexp(e[n+h]),B!==null&&B.equals(p)&&(Q.isCharClass(B)||B.op===R.Op.REPEAT&&B.min===B.max&&Q.isCharClass(B.subs[0]))))){if(h!==c)if(h===c+1)e[i++]=e[n+c];else{const g=B;for(let N=c;N<h;N++){const M=N!==c;e[n+N]=this.removeLeadingRegexp(e[n+N],M),this.checkLimits(e[n+N])}const m=this.collapse(e.slice(n+c,n+h),R.Op.ALTERNATE),D=this.newRegexp(R.Op.CONCAT);D.subs=[g,m],e[i++]=D}c=h,B=p}}r=i,n=0,c=0,i=0;for(let h=0;h<=r;h++)if(!(h<r&&Q.isCharClass(e[n+h]))){if(h!==c)if(h===c+1)e[i++]=e[n+c];else{let p=c;for(let m=c+1;m<h;m++){const D=e[n+p],N=e[n+m];(D.op<N.op||D.op===N.op&&(D.runes!==null?D.runes.length:0)<(N.runes!==null?N.runes.length:0))&&(p=m)}const g=e[n+c];e[n+c]=e[n+p],e[n+p]=g;for(let m=c+1;m<h;m++)Q.mergeCharClass(e[n+c],e[n+m]),this.reuse(e[n+m]);this.cleanAlt(e[n+c]),e[i++]=e[n+c]}h<r&&(e[i++]=e[n+h]),c=h+1}r=i,n=0,c=0,i=0;for(let h=0;h<r;++h)h+1<r&&e[n+h].op===R.Op.EMPTY_MATCH&&e[n+h+1].op===R.Op.EMPTY_MATCH||(e[i++]=e[n+h]);return r=i,n=0,e.slice(n,r)}removeLeadingString(e,n){if(e.op===R.Op.CONCAT&&e.subs.length>0){const r=this.removeLeadingString(e.subs[0],n);if(e.subs[0]=r,r.op===R.Op.EMPTY_MATCH)switch(this.reuse(r),e.subs.length){case 0:case 1:e.op=R.Op.EMPTY_MATCH,e.subs=R.emptySubs();break;case 2:{const i=e;e=e.subs[1],this.reuse(i);break}default:e.subs=e.subs.slice(1,e.subs.length);break}return e}return e.op===R.Op.LITERAL&&(e.runes=e.runes.slice(n,e.runes.length),e.runes.length===0&&(e.op=R.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,n){if(e.op===R.Op.CONCAT&&e.subs.length>0){switch(n&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=R.Op.EMPTY_MATCH,e.subs=R.emptySubs();break;case 1:{const r=e;e=e.subs[0],this.reuse(r);break}}return e}return n&&this.reuse(e),this.newRegexp(R.Op.EMPTY_MATCH)}parseInternal(){if(this.flags&U.LITERAL)return Q.literalRegexp(this.wholeRegexp,this.flags);let e=-1,n=-1,r=-1;const i=new eb(this.wholeRegexp);for(;i.more();){let s=-1;e:switch(i.peek()){case O.CODES.get("("):if(this.flags&U.LOOKBEHIND){if(i.lookingAt("(?<=")){this.parsePosLookBehind(),i.skip(4);break}if(i.lookingAt("(?<!")){this.parseNegLookBehind(),i.skip(4);break}}if(this.flags&U.PERL_X&&i.lookingAt("(?")){this.parsePerlFlags(i);break}this.op(R.Op.LEFT_PAREN).cap=++this.numCap,i.skip(1);break;case O.CODES.get("|"):this.parseVerticalBar(),i.skip(1);break;case O.CODES.get(")"):this.parseRightParen(),i.skip(1);break;case O.CODES.get("^"):this.flags&U.ONE_LINE?this.op(R.Op.BEGIN_TEXT):this.op(R.Op.BEGIN_LINE),i.skip(1);break;case O.CODES.get("$"):this.flags&U.ONE_LINE?this.op(R.Op.END_TEXT).flags|=U.WAS_DOLLAR:this.op(R.Op.END_LINE),i.skip(1);break;case O.CODES.get("."):this.flags&U.DOT_NL?this.op(R.Op.ANY_CHAR):this.op(R.Op.ANY_CHAR_NOT_NL),i.skip(1);break;case O.CODES.get("["):this.parseClass(i);break;case O.CODES.get("*"):case O.CODES.get("+"):case O.CODES.get("?"):{s=i.pos();let o=null;switch(i.pop()){case O.CODES.get("*"):o=R.Op.STAR;break;case O.CODES.get("+"):o=R.Op.PLUS;break;case O.CODES.get("?"):o=R.Op.QUEST;break}this.repeat(o,n,r,s,i,e);break}case O.CODES.get("{"):{s=i.pos();const o=Q.parseRepeat(i);if(o<0){i.rewindTo(s),this.literal(i.pop());break}n=o>>16,r=(o&te.MAX_BMP)<<16>>16,this.repeat(R.Op.REPEAT,n,r,s,i,e);break}case O.CODES.get("\\"):{const o=i.pos();if(i.skip(1),this.flags&U.PERL_X&&i.more())switch(i.pop()){case O.CODES.get("A"):this.op(R.Op.BEGIN_TEXT);break e;case O.CODES.get("b"):this.op(R.Op.WORD_BOUNDARY);break e;case O.CODES.get("B"):this.op(R.Op.NO_WORD_BOUNDARY);break e;case O.CODES.get("C"):throw new Ne(Q.ERR_INVALID_ESCAPE,"\\C");case O.CODES.get("Q"):{let B=i.rest();const h=B.indexOf("\\E");h>=0?(B=B.substring(0,h),i.skipString(B),i.skipString("\\E")):i.skipString(B);let p=0;for(;p<B.length;){const g=B.codePointAt(p);this.literal(g),p+=ae.charCount(g)}break e}case O.CODES.get("z"):this.op(R.Op.END_TEXT);break e;default:i.rewindTo(o);break}else i.rewindTo(o);const a=this.newRegexp(R.Op.CHAR_CLASS);if(a.flags=this.flags,i.lookingAt("\\p")||i.lookingAt("\\P")){const B=new xr;if(this.parseUnicodeClass(i,B)){a.runes=B.toArray(),this.push(a);break e}}const c=new xr;if(this.parsePerlClassEscape(i,c)){a.runes=c.toArray(),this.push(a);break e}i.rewindTo(o),this.reuse(a),this.literal(Q.parseEscape(i));break}default:this.literal(i.pop());break}e=s}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Ne(Q.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){const n=e.pos(),r=e.rest();if(r.startsWith("(?P<")||r.startsWith("(?<")){const a=r.charAt(2)==="P"?4:3,c=r.indexOf(">");if(c<0)throw new Ne(Q.ERR_INVALID_NAMED_CAPTURE,r);const B=r.substring(a,c);if(e.skipString(B),e.skip(a+1),!Q.isValidCaptureName(B))throw new Ne(Q.ERR_INVALID_NAMED_CAPTURE,r.substring(0,c+1));const h=this.op(R.Op.LEFT_PAREN);if(h.cap=++this.numCap,this.namedGroups[B])throw new Ne(Q.ERR_DUPLICATE_NAMED_CAPTURE,B);this.namedGroups[B]=this.numCap,h.name=B;return}e.skip(2);let i=this.flags,s=1,o=!1;e:for(;e.more();){const a=e.pop();switch(a){case O.CODES.get("i"):i|=U.FOLD_CASE,o=!0;break;case O.CODES.get("m"):i&=-17,o=!0;break;case O.CODES.get("s"):i|=U.DOT_NL,o=!0;break;case O.CODES.get("U"):i|=U.NON_GREEDY,o=!0;break;case O.CODES.get("-"):if(s<0)break e;s=-1,i=~i,o=!1;break;case O.CODES.get(":"):case O.CODES.get(")"):if(s<0){if(!o)break e;i=~i}a===O.CODES.get(":")&&this.op(R.Op.LEFT_PAREN),this.flags=i;return;default:break e}}throw new Ne(Q.ERR_INVALID_PERL_OP,e.from(n))}parsePosLookBehind(){const e=this.newRegexp(R.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){const e=this.newRegexp(R.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(R.Op.VERTICAL_BAR)}swapVerticalBar(){const e=this.stack.length;if(e>=3&&this.stack[e-2].op===R.Op.VERTICAL_BAR&&Q.isCharClass(this.stack[e-1])&&Q.isCharClass(this.stack[e-3])){let n=this.stack[e-1],r=this.stack[e-3];if(n.op>r.op){const i=r;r=n,n=i,this.stack[e-3]=r}return Q.mergeCharClass(r,n),this.reuse(n),this.pop(),!0}if(e>=2){const n=this.stack[e-1],r=this.stack[e-2];if(r.op===R.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=n,this.stack[e-1]=r,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Ne(Q.ERR_UNEXPECTED_PAREN,this.wholeRegexp);const e=this.pop(),n=this.pop();if(n.op!==R.Op.LEFT_PAREN)throw new Ne(Q.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=n.flags,n.lb!==0){if(Q.hasCapture(e))throw new Ne(Q.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);n.lb>0?n.op=R.Op.PLB:n.op=R.Op.NLB,n.subs=[e],this.push(n);return}n.cap===0?this.push(e):(n.op=R.Op.CAPTURE,n.subs=[e],this.push(n))}parsePerlClassEscape(e,n){const r=e.pos();if(!(this.flags&U.PERL_X)||!e.more()||e.pop()!==O.CODES.get("\\")||!e.more())return!1;e.pop();const i=e.from(r),s=lm.has(i)?lm.get(i):null;return s===null?!1:(n.appendGroup(s,(this.flags&U.FOLD_CASE)!==0),!0)}parseNamedClass(e,n){const r=e.rest(),i=r.indexOf(":]");if(i<0)return!1;const s=r.substring(0,i+2);e.skipString(s);const o=Dm.has(s)?Dm.get(s):null;if(o===null)throw new Ne(Q.ERR_INVALID_CHAR_RANGE,s);return n.appendGroup(o,(this.flags&U.FOLD_CASE)!==0),!0}parseUnicodeClass(e,n){const r=e.pos();if(!(this.flags&U.UNICODE_GROUPS)||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let i=1,s=e.pop();if(s===O.CODES.get("P")&&(i=-1),!e.more())throw e.rewindTo(r),new Ne(Q.ERR_INVALID_CHAR_RANGE,e.rest());s=e.pop();let o;if(s!==O.CODES.get("{"))o=ae.runeToString(s);else{const h=e.rest(),p=h.indexOf("}");if(p<0)throw e.rewindTo(r),new Ne(Q.ERR_INVALID_CHAR_RANGE,e.rest());o=h.substring(0,p),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===O.CODES.get("^")&&(i=0-i,o=o.substring(1));const a=Q.unicodeTable(o);if(a===null)throw new Ne(Q.ERR_INVALID_CHAR_RANGE,e.from(r));a.sign<0&&(i=0-i);const c=a.tab,B=a.fold;if(!(this.flags&U.FOLD_CASE)||B===null)n.appendTableWithSign(c,i);else{const h=new xr().appendTable(c).appendTable(B).cleanClass().toArray();n.appendClassWithSign(h,i)}return!0}parseClass(e){const n=e.pos();e.skip(1);const r=this.newRegexp(R.Op.CHAR_CLASS);r.flags=this.flags;const i=new xr;let s=1;e.more()&&e.lookingAt("^")&&(s=-1,e.skip(1),this.flags&U.CLASS_NL||i.appendRange(O.CODES.get(`
`),O.CODES.get(`
`)));let o=!0;for(;!e.more()||e.peek()!==O.CODES.get("]")||o;){if(e.more()&&e.lookingAt("-")&&!(this.flags&U.PERL_X)&&!o){const h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(n),new Ne(Q.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;const a=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,i))continue;e.rewindTo(a)}if(this.parseUnicodeClass(e,i)||this.parsePerlClassEscape(e,i))continue;e.rewindTo(a);const c=Q.parseClassChar(e,n);let B=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(B=Q.parseClassChar(e,n),B<c)throw new Ne(Q.ERR_INVALID_CHAR_RANGE,e.from(a))}this.flags&U.FOLD_CASE?i.appendFoldedRange(c,B):i.appendRange(c,B)}e.skip(1),i.cleanClass(),s<0&&i.negateClass(),r.runes=i.toArray(),this.push(r)}},W(Q,"ERR_INTERNAL_ERROR","regexp/syntax: internal error"),W(Q,"ERR_INVALID_CHAR_RANGE","invalid character class range"),W(Q,"ERR_INVALID_ESCAPE","invalid escape sequence"),W(Q,"ERR_INVALID_NAMED_CAPTURE","invalid named capture"),W(Q,"ERR_INVALID_PERL_OP","invalid or unsupported Perl syntax"),W(Q,"ERR_INVALID_REPEAT_OP","invalid nested repetition operator"),W(Q,"ERR_INVALID_REPEAT_SIZE","invalid repeat count"),W(Q,"ERR_MISSING_BRACKET","missing closing ]"),W(Q,"ERR_MISSING_PAREN","missing closing )"),W(Q,"ERR_MISSING_REPEAT_ARGUMENT","missing argument to repetition operator"),W(Q,"ERR_TRAILING_BACKSLASH","trailing backslash at end of expression"),W(Q,"ERR_DUPLICATE_NAMED_CAPTURE","duplicate capture group name"),W(Q,"ERR_UNEXPECTED_PAREN","unexpected )"),W(Q,"ERR_NESTING_DEPTH","expression nests too deeply"),W(Q,"ERR_LARGE","expression too large"),W(Q,"ERR_INVALID_CAPTURE_IN_LOOKBEHIND","invalid capture in lookbehind"),W(Q,"MAX_HEIGHT",1e3),W(Q,"MAX_SIZE",3355443),W(Q,"MAX_RUNES",33554432),W(Q,"ANY_TABLE",new w(new Uint32Array([0,te.MAX_RUNE,1]))),W(Q,"ASCII_TABLE",new w(new Uint32Array([0,127,1]))),W(Q,"ASCII_FOLD_TABLE",new w(new Uint32Array([0,127,1,383,383,1,8490,8490,1]))),Q),nb=class di{static initTest(e){const n=di.compile(e),r=new di(n.expr,n.prog,n.numSubexp,n.longest);return r.cond=n.cond,r.prefix=n.prefix,r.prefixUTF8=n.prefixUTF8,r.prefixComplete=n.prefixComplete,r.prefixRune=n.prefixRune,r.prefilter=n.prefilter,r}static compile(e){return di.compileImpl(e,U.PERL,!1)}static compilePOSIX(e){return di.compileImpl(e,U.POSIX,!0)}static compileImpl(e,n,r){let i=tb.parse(e,n);const s=i.maxCap();i=Z_.simplify(i);const o=Y_.build(i),a=X_.compileRegexp(i),c=new di(e,a,s,r);c.prefilter=o.type===De.Type.NONE?null:o;const[B,h]=a.prefix();return c.prefixComplete=B,c.prefix=h,c.prefixUTF8=ae.stringToUtf8ByteArray(c.prefix),c.prefix.length>0&&(c.prefixRune=c.prefix.codePointAt(0)),c.namedGroups=i.namedGroups,c}static match(e,n){return di.compile(e).match(n)}constructor(e,n,r=0,i=0){this.expr=e,this.prog=n,this.numSubexp=r,this.longest=i,this.cond=n.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.machinePool=[],this.dfa=new M_(this.prog),this.onepass=rm.compile(this.prog),this.prefilter=null}matchPrefixComplete(e,n,r,i){if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return null;let s=-1,o=-1;const a=e.prefixLength(this);if(r===U.UNANCHORED){const c=e.index(this,n);if(c<0)return null;s=n+c,o=s+a}else if(r===U.ANCHOR_BOTH){if(e.endPos()!==a||e.index(this,0)!==0)return null;s=0,o=a}else if(r===U.ANCHOR_START){if(e.index(this,0)!==0)return null;s=0,o=a}if(s<0)return null;if(i>0){const c=new Int32Array(i).fill(-1);return c[0]=s,c[1]=o,Array.from(c)}return[]}executeEngine(e,n,r,i){if(this.prefixComplete&&(i===0||this.numSubexp===0))return this.matchPrefixComplete(e,n,r,i);if(this.prefilter!==null&&r===U.UNANCHORED&&!this.prefilter.eval(e,n))return null;if(this.onepass!==null)return rm.execute(this,e,n,r,i);if(i>0)return this.prog.numLb===0&&e.endPos()<=Dl.maxBitStateLen(this.prog)?Dl.execute(this,e,n,r,i):this.doExecuteNFA(e,n,r,i);if(this.prog.numLb===0){const s=this.dfa.match(e,n,r);if(s!==null)return s?[]:null;if(e.endPos()<=Dl.maxBitStateLen(this.prog))return Dl.execute(this,e,n,r,i)}return this.doExecuteNFA(e,n,r,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,n,r,i){let s=this.get();s||(s=O_.fromRE2(this)),s.init(i);const o=s.match(e,n,r)?s.submatches():null;return this.put(s),o}match(e){return this.executeEngine(Oe.fromUTF16(e),0,U.UNANCHORED,0)!==null}matchWithGroup(e,n,r,i,s){return e instanceof Ri||(ae.isByteArray(e)?e=Ci.utf8(e):e=Ci.utf16(e)),this.matchMachineInput(e,n,r,i,s)}matchMachineInput(e,n,r,i,s){if(n>r)return[!1,null];const o=e.isUTF16Encoding()?Oe.fromUTF16(e.asCharSequence(),0,r):Oe.fromUTF8(e.asBytes(),0,r),a=this.executeEngine(o,n,i,2*s);return a===null?[!1,null]:[!0,a]}matchUTF8(e){return this.executeEngine(Oe.fromUTF8(e),0,U.UNANCHORED,0)!==null}replaceAll(e,n){return this.replaceAllFunc(e,()=>n,2*e.length+1)}replaceFirst(e,n){return this.replaceAllFunc(e,()=>n,1)}replaceAllFunc(e,n,r){let i=0,s=0,o="";const a=Oe.fromUTF16(e);let c=0;for(;s<=e.length;){const B=this.executeEngine(a,s,U.UNANCHORED,2);if(B===null||B.length===0)break;o+=e.substring(i,B[0]),(B[1]>i||B[0]===0)&&(o+=n(e.substring(B[0],B[1])),c++),i=B[1];const h=a.step(s)&7;if(s+h>B[1]?s+=h:s+1>B[1]?s++:s=B[1],c>=r)break}return o+=e.substring(i),o}pad(e){if(e===null)return null;let n=(1+this.numSubexp)*2;if(e.length<n){let r=new Array(n).fill(-1);for(let i=0;i<e.length;i++)r[i]=e[i];e=r}return e}allMatches(e,n,r=i=>i){let i=[];const s=e.endPos();n<0&&(n=s+1);let o=0,a=0,c=-1;for(;a<n&&o<=s;){const B=this.executeEngine(e,o,U.UNANCHORED,this.prog.numCap);if(B===null||B.length===0)break;let h=!0;if(B[1]===o){B[0]===c&&(h=!1);const p=e.step(o);p<0?o=s+1:o+=p&7}else o=B[1];c=B[1],h&&(i.push(r(this.pad(B))),a++)}return i}findUTF8(e){const n=this.executeEngine(Oe.fromUTF8(e),0,U.UNANCHORED,2);return n===null?null:e.slice(n[0],n[1])}findUTF8Index(e){const n=this.executeEngine(Oe.fromUTF8(e),0,U.UNANCHORED,2);return n===null?null:n.slice(0,2)}find(e){const n=this.executeEngine(Oe.fromUTF16(e),0,U.UNANCHORED,2);return n===null?"":e.substring(n[0],n[1])}findIndex(e){return this.executeEngine(Oe.fromUTF16(e),0,U.UNANCHORED,2)}findUTF8Submatch(e){const n=this.executeEngine(Oe.fromUTF8(e),0,U.UNANCHORED,this.prog.numCap);if(n===null)return null;const r=new Array(1+this.numSubexp).fill(null);for(let i=0;i<r.length;i++)2*i<n.length&&n[2*i]>=0&&(r[i]=e.slice(n[2*i],n[2*i+1]));return r}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Oe.fromUTF8(e),0,U.UNANCHORED,this.prog.numCap))}findSubmatch(e){const n=this.executeEngine(Oe.fromUTF16(e),0,U.UNANCHORED,this.prog.numCap);if(n===null)return null;const r=new Array(1+this.numSubexp).fill(null);for(let i=0;i<r.length;i++)2*i<n.length&&n[2*i]>=0&&(r[i]=e.substring(n[2*i],n[2*i+1]));return r}findSubmatchIndex(e){return this.pad(this.executeEngine(Oe.fromUTF16(e),0,U.UNANCHORED,this.prog.numCap))}findAllUTF8(e,n){const r=this.allMatches(Oe.fromUTF8(e),n,i=>e.slice(i[0],i[1]));return r.length===0?null:r}findAllUTF8Index(e,n){const r=this.allMatches(Oe.fromUTF8(e),n,i=>i.slice(0,2));return r.length===0?null:r}findAll(e,n){const r=this.allMatches(Oe.fromUTF16(e),n,i=>e.substring(i[0],i[1]));return r.length===0?null:r}findAllIndex(e,n){const r=this.allMatches(Oe.fromUTF16(e),n,i=>i.slice(0,2));return r.length===0?null:r}findAllUTF8Submatch(e,n){const r=this.allMatches(Oe.fromUTF8(e),n,i=>{let s=new Array(i.length/2|0).fill(null);for(let o=0;o<s.length;o++)i[2*o]>=0&&(s[o]=e.slice(i[2*o],i[2*o+1]));return s});return r.length===0?null:r}findAllUTF8SubmatchIndex(e,n){const r=this.allMatches(Oe.fromUTF8(e),n);return r.length===0?null:r}findAllSubmatch(e,n){const r=this.allMatches(Oe.fromUTF16(e),n,i=>{let s=new Array(i.length/2|0).fill(null);for(let o=0;o<s.length;o++)i[2*o]>=0&&(s[o]=e.substring(i[2*o],i[2*o+1]));return s});return r.length===0?null:r}findAllSubmatchIndex(e,n){const r=this.allMatches(Oe.fromUTF16(e),n);return r.length===0?null:r}},rb=class Ki{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static translate(e){let n="";if(e instanceof RegExp&&(e.ignoreCase&&(n+="i"),e.multiline&&(n+="m"),e.dotAll&&(n+="s"),e=e.source),typeof e!="string")return e;let r="",i=!1,s=e.length;s===0&&(r="(?:)",i=!0);let o=!1,a=0;for(;a<s;){let B=e[a];if(B==="\\"){if(a+1<s)switch(B=e[a+1],B){case"\\":r+="\\\\",a+=2;continue;case"c":if(a+2<s){let g=e[a+2].charCodeAt(0);if(g>=65&&g<=90||g>=97&&g<=122){let m=g%32;r+="\\x",r+=(m>>4).toString(16).toUpperCase(),r+=(m&15).toString(16).toUpperCase(),a+=3,i=!0;continue}}r+="c",a+=2,i=!0;continue;case"u":if(a+2<s){if(e[a+2]==="{"){let g=a+3,m=!1,D=!1;for(;g<s;){const N=e[g];if(N==="}"){D=!0;break}if(!Ki.isHexadecimal(N))break;m=!0,g++}if(D&&m){r+="\\x",a+=2,i=!0;continue}}else if(a+5<s){let g=!0;for(let m=0;m<4;m++)if(!Ki.isHexadecimal(e[a+2+m])){g=!1;break}if(g){r+="\\x{"+e.substring(a+2,a+6)+"}",a+=6,i=!0;continue}}}r+="u",a+=2,i=!0;continue;case"x":{let g=!1;if(a+2<s&&e[a+2]==="{"){let m=a+3,D=!1,N=!1;for(;m<s;){const M=e[m];if(M==="}"){N=!0;break}if(!Ki.isHexadecimal(M))break;D=!0,m++}N&&D&&(g=!0)}else a+3<s&&Ki.isHexadecimal(e[a+2])&&Ki.isHexadecimal(e[a+3])&&(g=!0);g?(r+="\\x",a+=2):(r+="x",a+=2,i=!0);continue}case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"s":case"S":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":r+="\\"+B,a+=2;continue;default:{let g=e.codePointAt(a+1);if(g>=48&&g<=57||g>=65&&g<=90||g>=97&&g<=122){let m=ae.charCount(g);r+=e.substring(a+1,a+1+m),a+=m+1,i=!0}else{r+="\\";let m=ae.charCount(g);r+=e.substring(a+1,a+1+m),a+=m+1}continue}}}else if(B==="/"){r+="\\/",a+=1,i=!0;continue}else if(B==="[")o=!0;else if(B==="]")o=!1;else if(!o&&B==="("&&a+2<s&&e[a+1]==="?"&&e[a+2]==="<"&&a+3<s&&!"=!>)".includes(e[a+3])){r+="(?P<",a+=3,i=!0;continue}let h=e.codePointAt(a),p=ae.charCount(h);r+=e.substring(a,a+p),a+=p}const c=i?r:e;return n.length>0?`(?${n})${c}`:c}},$e,zd=($e=class{static quote(e){return ae.quoteMeta(e)}static quoteReplacement(e,n=!1){return Zg.quoteReplacement(e,n)}static translateRegExp(e){return rb.translate(e)}static compile(e,n=0){let r=e;if(n&$e.CASE_INSENSITIVE&&(r=`(?i)${r}`),n&$e.DOTALL&&(r=`(?s)${r}`),n&$e.MULTILINE&&(r=`(?m)${r}`),n&-544)throw new L_("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS");let i=U.PERL;n&$e.DISABLE_UNICODE_GROUPS&&(i&=-129),n&$e.LOOKBEHINDS&&(i|=U.LOOKBEHIND);const s=new $e(e,n);return s.re2Input=nb.compileImpl(r,i,(n&$e.LONGEST_MATCH)!==0),s}static matches(e,n){return $e.compile(e).testExact(n)}static initTest(e,n,r){if(e==null)throw new Error("pattern is null");if(r==null)throw new Error("re2 is null");const i=new $e(e,n);return i.re2Input=r,i}constructor(e,n){this.patternInput=e,this.flagsInput=n,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return ae.isByteArray(e)&&(e=Ci.utf8(e)),new Zg(this,e)}test(e){return ae.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){const n=ae.isByteArray(e)?Oe.fromUTF8(e):Oe.fromUTF16(e);return this.re2Input.executeEngine(n,0,U.ANCHOR_BOTH,0)!==null}exec(e){const n=this.matcher(e);if(!n.find())return null;const r=[n.group(0)];for(let s=1;s<=n.groupCount();s++){const o=n.group(s);r.push(o===null?void 0:o)}r.index=n.start(0),r.input=e;const i=this.namedGroups();if(Object.keys(i).length>0){const s=n.getNamedGroups();for(const o in s)s[o]===null&&(s[o]=void 0);r.groups=s}else r.groups=void 0;return r}split(e,n=0){const r=this.matcher(e),i=[];let s=0,o=0;for(;r.find();){if(o===0&&r.end()===0){o=r.end();continue}if(n>0&&i.length===n-1)break;if(o===r.start()){if(n===0){s+=1,o=r.end();continue}}else for(;s>0;)i.push(""),s-=1;i.push(r.substring(o,r.start())),o=r.end()}if(n===0&&o!==r.inputLength()){for(;s>0;)i.push(""),s-=1;i.push(r.substring(o,r.inputLength()))}return(n!==0||i.length===0&&!(o===r.inputLength()&&o>0))&&i.push(r.substring(o,r.inputLength())),i}*matchAll(e){const n=this.matcher(e);for(;n.find();){const r=[n.group(0)];for(let s=1;s<=n.groupCount();s++){const o=n.group(s);r.push(o===null?void 0:o)}r.index=n.start(0),r.input=e;const i=this.namedGroups();if(Object.keys(i).length>0){const s=n.getNamedGroups();for(const o in s)s[o]===null&&(s[o]=void 0);r.groups=s}else r.groups=void 0;yield r}}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}},W($e,"CASE_INSENSITIVE",Ji.CASE_INSENSITIVE),W($e,"DOTALL",Ji.DOTALL),W($e,"MULTILINE",Ji.MULTILINE),W($e,"DISABLE_UNICODE_GROUPS",Ji.DISABLE_UNICODE_GROUPS),W($e,"LONGEST_MATCH",Ji.LONGEST_MATCH),W($e,"LOOKBEHINDS",Ji.LOOKBEHINDS),$e);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Vs="12.19.0";function ib(t){Vs=t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ni=new ME("@firebase/firestore");function Wi(){return Ni.logLevel}function ee(t,...e){if(Ni.logLevel<=ve.DEBUG){const n=e.map(Jd);Ni.debug(`Firestore (${Vs}): ${t}`,...n)}}function ur(t,...e){if(Ni.logLevel<=ve.ERROR){const n=e.map(Jd);Ni.error(`Firestore (${Vs}): ${t}`,...n)}}function Sn(t,...e){if(Ni.logLevel<=ve.WARN){const n=e.map(Jd);Ni.warn(`Firestore (${Vs}): ${t}`,...n)}}function Jd(t){if(typeof t=="string")return t;try{return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ue(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,iy(t,r,n)}function iy(t,e,n){let r=`FIRESTORE (${Vs}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw ur(r),new Error(r)}function oe(t,e,n,r){let i="Unexpected state";typeof n=="string"?i=n:r=n,t||iy(e,i,r)}function pe(t,e){return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sb(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qd{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=sb(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<n&&(r+=e.charAt(i[s]%62))}return r}}function me(t,e){return t<e?-1:t>e?1:0}function Ah(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const i=t.charAt(r),s=e.charAt(r);if(i!==s)return yB(i)===yB(s)?me(i,s):yB(i)?1:-1}return me(t.length,e.length)}const ob=55296,ab=57343;function yB(t){const e=t.charCodeAt(0);return e>=ob&&e<=ab}function Is(t,e,n){return t.length===e.length&&t.every((r,i)=>n(r,e[i]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ge{constructor(e,n){this.comparator=e,this.root=n||ft.EMPTY}insert(e,n){return new Ge(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,ft.BLACK,null,null))}remove(e){return new Ge(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ft.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return n+r.left.size;i<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new _l(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new _l(this.root,e,this.comparator,!1)}getReverseIterator(){return new _l(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new _l(this.root,e,this.comparator,!0)}}class _l{constructor(e,n,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=n?r(e.key,n):1,n&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class ft{constructor(e,n,r,i,s){this.key=e,this.value=n,this.color=r??ft.RED,this.left=i??ft.EMPTY,this.right=s??ft.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,i,s){return new ft(e??this.key,n??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,n,r),null):s===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(e,n,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return ft.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,i=this;if(n(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(e,i.key)===0){if(i.right.isEmpty())return ft.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,ft.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,ft.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ue(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ue(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ue(27949);return e+(this.isRed()?0:1)}}ft.EMPTY=null,ft.RED=!0,ft.BLACK=!1;ft.EMPTY=new class{constructor(){this.size=0}get key(){throw ue(57766)}get value(){throw ue(16141)}get color(){throw ue(16727)}get left(){throw ue(29726)}get right(){throw ue(36894)}copy(e,n,r,i,s){return this}insert(e,n,r){return new ft(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class et{constructor(e){this.comparator=e,this.data=new Ge(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;n(i.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new wm(this.data.getIterator())}getIteratorFrom(e){return new wm(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof et)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new et(this.comparator);return n.data=e,n}}class wm{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class re extends js{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ss="__name__";class kn{constructor(e,n,r){n===void 0?n=0:n>e.length&&ue(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ue(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return kn.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof kn?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let i=0;i<r;i++){const s=kn.compareSegments(e.get(i),n.get(i));if(s!==0)return s}return me(e.length,n.length)}static compareSegments(e,n){const r=kn.isNumericId(e),i=kn.isNumericId(n);return r&&!i?-1:!r&&i?1:r&&i?kn.extractNumericId(e).compare(kn.extractNumericId(n)):Ah(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Gr.fromString(e.substring(4,e.length-2))}}class Se extends kn{construct(e,n,r){return new Se(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new re(z.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(i=>i.length>0))}return new Se(n)}static emptyPath(){return new Se([])}}const lb=/^[_a-zA-Z][_a-zA-Z0-9]*$/;let on=class Qi extends kn{construct(e,n,r){return new Qi(e,n,r)}static isValidIdentifier(e){return lb.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Qi.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Ss}static keyField(){return new Qi([Ss])}static fromServerFormat(e){const n=[];let r="",i=0;const s=()=>{if(r.length===0)throw new re(z.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;i<e.length;){const a=e[i];if(a==="\\"){if(i+1===e.length)throw new re(z.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new re(z.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,i+=2}else a==="`"?(o=!o,i++):a!=="."||o?(r+=a,i++):(s(),i++)}if(s(),o)throw new re(z.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Qi(n)}static emptyPath(){return new Qi([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _n{constructor(e){this.fields=e,e.sort(on.comparator)}static empty(){return new _n([])}unionWith(e){let n=new et(on.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new _n(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Is(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Du(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Li(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function ub(t,e){const n=[];for(const r in t)Object.prototype.hasOwnProperty.call(t,r)&&n.push(e(t[r],r,t));return n}function sy(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ce{constructor(e){this.path=e}static fromPath(e){return new ce(Se.fromString(e))}static fromName(e){return new ce(Se.fromString(e).popFirst(5))}static empty(){return new ce(Se.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Se.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Se.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ce(new Se(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cb(t,e,n){if(!n)throw new re(z.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function Bb(t,e,n,r){if(e===!0&&r===!0)throw new re(z.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function _m(t){if(!ce.isDocumentKey(t))throw new re(z.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Pa(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Kd(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ue(12329,{type:typeof t})}function Cs(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new re(z.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Kd(t);throw new re(z.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ze(t,e){const n={typeString:t};return e&&(n.value=e),n}function ka(t,e){if(!Pa(t))throw new re(z.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(i&&typeof o!==i){n=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){n=`Expected '${r}' field to equal '${s.value}'`;break}}if(n)throw new re(z.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bm=-62135596800,Tm=1e6;class Te{static now(){return Te.fromMillis(Date.now())}static fromDate(e){return Te.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*Tm);return new Te(n,r)}static fromInstant(e){if(!e||typeof e.t!="bigint")throw new re(z.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return Te._fromEpochNanoseconds(e.t)}static _fromEpochNanoseconds(e){let n,r;if(e>=0n)n=Number(e/1000000000n),r=Number(e%1000000000n);else{const i=e%1000000000n;i===0n?(n=Number(e/1000000000n),r=0):(n=Number(e/1000000000n-1n),r=Number(i+1000000000n))}return new Te(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new re(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new re(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<bm)throw new re(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new re(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Tm}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new re(z.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");const e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?me(this.nanoseconds,e.nanoseconds):me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Te._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ka(e,Te._jsonSchema))return new Te(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-bm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Te._jsonSchemaVersion="firestore/timestamp/1.0",Te._jsonSchema={type:Ze("string",Te._jsonSchemaVersion),seconds:Ze("number"),nanoseconds:Ze("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oy extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new oy("Invalid base64 string: "+s):s}}(e);return new tt(n)}static fromUint8Array(e){const n=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new tt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}tt.EMPTY_BYTE_STRING=new tt("");const hb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function qr(t){if(oe(!!t,39018),typeof t=="string"){let e=0;const n=hb.exec(t);if(oe(!!n,46558,{timestamp:t}),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:He(t.seconds),nanos:He(t.nanos)}}function He(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function Kr(t){return typeof t=="string"?tt.fromBase64String(t):tt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ay="server_timestamp",ly="__type__",uy="__previous_value__",cy="__local_write_time__";function tc(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[ly])==null?void 0:r.stringValue)===ay}function La(t){const e=t.mapValue.fields[uy];return tc(e)?La(e):e}function Fs(t){const e=qr(t.mapValue.fields[cy].timestampValue);return new Te(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class db{constructor(e,n,r,i,s,o,a,c,B,h,p,g,m){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=B,this.isUsingEmulator=h,this.apiKey=p,this._customHeaders=g,this.grpcFlowControlWindow=m}}const wu="(default)";class Ba{constructor(e,n){this.projectId=e,this.database=n||wu}static empty(){return new Ba("","")}get isDefaultDatabase(){return this.database===wu}isEqual(e){return e instanceof Ba&&e.projectId===this.projectId&&e.database===this.database}}function pb(t,e){if(!Object.prototype.hasOwnProperty.apply(t.options,["projectId"]))throw new re(z.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ba(t.options.projectId,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wd=-1;function nc(t){return t==null}function ha(t){return t===0&&1/t==-1/0}function fb(t){return typeof t=="number"&&Number.isInteger(t)&&!ha(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}function gb(t){return typeof t=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const By="__type__",mb="__max__",bl={mapValue:{}},hy="__vector__",da="value",As={nullValue:"NULL_VALUE"},Wt={booleanValue:!0},ht={booleanValue:!1};function nt(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?tc(t)?4:Cb(t)?9007199254740991:_u(t)?10:11:ue(28295,{value:t})}function En(t,e,n){if(t===e)return!0;const r=nt(t);if(r!==nt(e))return!1;switch(r){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Fs(t).isEqual(Fs(e));case 3:return function(s,o){if(typeof s.timestampValue=="string"&&typeof o.timestampValue=="string"&&s.timestampValue.length===o.timestampValue.length)return s.timestampValue===o.timestampValue;const a=qr(s.timestampValue),c=qr(o.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,o){return Kr(s.bytesValue).isEqual(Kr(o.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,o){return He(s.geoPointValue.latitude)===He(o.geoPointValue.latitude)&&He(s.geoPointValue.longitude)===He(o.geoPointValue.longitude)}(t,e);case 2:return function(s,o,a){if("integerValue"in s&&"integerValue"in o)return He(s.integerValue)===He(o.integerValue);let c,B;if("doubleValue"in s&&"doubleValue"in o)c=He(s.doubleValue),B=He(o.doubleValue);else{if(!(a!=null&&a.i))return!1;c=He(s.integerValue??s.doubleValue),B=He(o.integerValue??o.doubleValue)}return c===B?!!(a!=null&&a.o)||ha(c)===ha(B):!!(a===void 0||a.u)&&isNaN(c)&&isNaN(B)}(t,e,n);case 9:return Is(t.arrayValue.values||[],e.arrayValue.values||[],(i,s)=>En(i,s,n));case 10:case 11:return function(s,o,a){const c=s.mapValue.fields||{},B=o.mapValue.fields||{};if(Du(c)!==Du(B))return!1;for(const h in c)if(c.hasOwnProperty(h)&&(B[h]===void 0||!En(c[h],B[h],a)))return!1;return!0}(t,e,n);default:return ue(52216,{left:t})}}function pa(t,e){return(t.values||[]).find(n=>En(n,e))!==void 0}function Qt(t,e){if(t===e)return 0;const n=nt(t),r=nt(e);if(n!==r)return me(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return me(t.booleanValue,e.booleanValue);case 2:return function(s,o){const a=He(s.integerValue||s.doubleValue),c=He(o.integerValue||o.doubleValue);return a<c?-1:a>c?1:a===c?0:isNaN(a)?isNaN(c)?0:-1:1}(t,e);case 3:return Im(t.timestampValue,e.timestampValue);case 4:return Im(Fs(t),Fs(e));case 5:return Ah(t.stringValue,e.stringValue);case 6:return function(s,o){const a=Kr(s),c=Kr(o);return a.compareTo(c)}(t.bytesValue,e.bytesValue);case 7:return function(s,o){const a=s.split("/"),c=o.split("/");for(let B=0;B<a.length&&B<c.length;B++){const h=me(a[B],c[B]);if(h!==0)return h}return me(a.length,c.length)}(t.referenceValue,e.referenceValue);case 8:return function(s,o){const a=me(He(s.latitude),He(o.latitude));return a!==0?a:me(He(s.longitude),He(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Sm(t.arrayValue,e.arrayValue);case 10:return function(s,o){var g,m,D,N;const a=s.fields||{},c=o.fields||{},B=(g=a[da])==null?void 0:g.arrayValue,h=(m=c[da])==null?void 0:m.arrayValue,p=me(((D=B==null?void 0:B.values)==null?void 0:D.length)||0,((N=h==null?void 0:h.values)==null?void 0:N.length)||0);return p!==0?p:Sm(B,h)}(t.mapValue,e.mapValue);case 11:return function(s,o){if(s===bl.mapValue&&o===bl.mapValue)return 0;if(s===bl.mapValue)return 1;if(o===bl.mapValue)return-1;const a=s.fields||{},c=Object.keys(a),B=o.fields||{},h=Object.keys(B);c.sort(),h.sort();for(let p=0;p<c.length&&p<h.length;++p){const g=Ah(c[p],h[p]);if(g!==0)return g;const m=Qt(a[c[p]],B[h[p]]);if(m!==0)return m}return me(c.length,h.length)}(t.mapValue,e.mapValue);default:throw ue(23264,{l:n})}}function Im(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return me(t,e);const n=qr(t),r=qr(e),i=me(n.seconds,r.seconds);return i!==0?i:me(n.nanos,r.nanos)}function Sm(t,e){const n=t.values||[],r=e.values||[];for(let i=0;i<n.length&&i<r.length;++i){const s=Qt(n[i],r[i]);if(s!==void 0&&s!==0)return s}return me(n.length,r.length)}function Rs(t){return Rh(t)}function Rh(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=qr(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return Kr(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ce.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",i=!0;for(const s of n.values||[])i?i=!1:r+=",",r+=Rh(s);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let i="{",s=!0;for(const o of r)s?s=!1:i+=",",i+=`${o}:${Rh(n.fields[o])}`;return i+"}"}(t.mapValue):ue(61005,{value:t})}function zl(t){switch(nt(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=La(t);return e?16+zl(e):16;case 5:return 2*t.stringValue.length;case 6:return Kr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,s)=>i+zl(s),0)}(t.arrayValue);case 10:case 11:return function(r){let i=0;return Li(r.fields,(s,o)=>{i+=s.length+zl(o)}),i}(t.mapValue);default:throw ue(13486,{value:t})}}function On(t){return!!t&&"integerValue"in t}function Ei(t){return!!t&&"doubleValue"in t}function Wr(t){return On(t)||Ei(t)}function Ns(t){return!!t&&"arrayValue"in t}function rn(t){return!!t&&"nullValue"in t}function Yt(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Di(t){return!!t&&"mapValue"in t}function _u(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[By])==null?void 0:r.stringValue)===hy}function Nh(t){var e,n;return(n=(((e=t==null?void 0:t.mapValue)==null?void 0:e.fields)||{})[da])==null?void 0:n.arrayValue}function Oo(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return Li(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Oo(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Oo(t.arrayValue.values[n]);return e}return{...t}}function Cb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===mb}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tn{constructor(e){this.value=e}static empty(){return new tn({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Di(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Oo(n)}setAll(e){let n=on.emptyPath(),r={},i=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,r,i),r={},i=[],n=a.popLast()}o?r[a.lastSegment()]=Oo(o):i.push(a.lastSegment())});const s=this.getFieldsMap(n);this.applyChanges(s,r,i)}delete(e){const n=this.field(e.popLast());Di(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return En(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=n.mapValue.fields[e.get(r)];Di(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=i),n=i}return n.mapValue.fields}applyChanges(e,n,r){Li(n,(i,s)=>e[i]=s);for(const i of r)delete e[i]}clone(){return new tn(Oo(this.value))}}function dy(t){const e=[];return Li(t.fields,(n,r)=>{const i=new on([n]);if(Di(r)){const s=dy(r.mapValue).fields;if(s.length===0)e.push(i);else for(const o of s)e.push(i.child(o))}else e.push(i)}),new _n(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rc(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ha(e)?"-0":e}}function Qd(t){return{integerValue:""+t}}function Yd(t,e,n){return fb(e)?Qd(e):rc(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ic{constructor(){this._=void 0}}function Eb(t,e,n){return t instanceof bu?function(i,s){const o={fields:{[ly]:{stringValue:ay},[cy]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&tc(s)&&(s=La(s)),s&&(o.fields[uy]=s),{mapValue:o}}(n,e):t instanceof fa?fy(t,e):t instanceof ga?gy(t,e):t instanceof ma?function(i,s){const o=py(i,s),a=Su(o)+Su(i.h);return On(o)&&On(i.h)?Qd(a):rc(i.serializer,a)}(t,e):t instanceof Tu?function(i,s){return Fm(i,s,Math.min)}(t,e):t instanceof Iu?function(i,s){return Fm(i,s,Math.max)}(t,e):void 0}function yb(t,e,n){return t instanceof fa?fy(t,e):t instanceof ga?gy(t,e):n}function py(t,e){return t instanceof ma?Wr(e)?e:{integerValue:0}:null}class bu extends ic{}class fa extends ic{constructor(e){super(),this.elements=e}}function fy(t,e){const n=my(e);for(const r of t.elements)n.some(i=>En(i,r))||n.push(r);return{arrayValue:{values:n}}}class ga extends ic{constructor(e){super(),this.elements=e}}function gy(t,e){let n=my(e);for(const r of t.elements)n=n.filter(i=>!En(i,r));return{arrayValue:{values:n}}}class $d extends ic{constructor(e,n){super(),this.serializer=e,this.h=n}}class ma extends $d{}class Tu extends $d{}class Iu extends $d{}function Fm(t,e,n){if(!Wr(e))return t.h;const r=n(Su(e),Su(t.h));return On(e)&&On(t.h)?Qd(r):rc(t.serializer,r)}function Su(t){return He(t.integerValue||t.doubleValue)}function my(t){return Ns(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}function xb(t,e){return t.field.isEqual(e.field)&&function(r,i){return r instanceof fa&&i instanceof fa||r instanceof ga&&i instanceof ga?Is(r.elements,i.elements,En):r instanceof ma&&i instanceof ma||r instanceof Tu&&i instanceof Tu||r instanceof Iu&&i instanceof Iu?En(r.h,i.h):r instanceof bu&&i instanceof bu}(t.transform,e.transform)}class vb{constructor(e,n){this.version=e,this.transformResults=n}}class nr{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new nr}static exists(e){return new nr(void 0,e)}static updateTime(e){return new nr(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Jl(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class sc{}function Cy(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new yy(t.key,nr.none()):new Oa(t.key,t.data,nr.none());{const n=t.data,r=tn.empty();let i=new et(on.comparator);for(let s of e.fields)if(!i.has(s)){let o=n.field(s);o===null&&s.length>1&&(s=s.popLast(),o=n.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new Oi(t.key,r,new _n(i.toArray()),nr.none())}}function Db(t,e,n){t instanceof Oa?function(i,s,o){const a=i.value.clone(),c=Rm(i.fieldTransforms,s,o.transformResults);a.setAll(c),s.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof Oi?function(i,s,o){if(!Jl(i.precondition,s))return void s.convertToUnknownDocument(o.version);const a=Rm(i.fieldTransforms,s,o.transformResults),c=s.data;c.setAll(Ey(i)),c.setAll(a),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function jo(t,e,n,r){return t instanceof Oa?function(s,o,a,c){if(!Jl(s.precondition,o))return a;const B=s.value.clone(),h=Nm(s.fieldTransforms,c,o);return B.setAll(h),o.convertToFoundDocument(o.version,B).setHasLocalMutations(),null}(t,e,n,r):t instanceof Oi?function(s,o,a,c){if(!Jl(s.precondition,o))return a;const B=Nm(s.fieldTransforms,c,o),h=o.data;return h.setAll(Ey(s)),h.setAll(B),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(p=>p.field))}(t,e,n,r):function(s,o,a){return Jl(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function wb(t,e){let n=null;for(const r of t.fieldTransforms){const i=e.data.field(r.field),s=py(r.transform,i||null);s!=null&&(n===null&&(n=tn.empty()),n.set(r.field,s))}return n||null}function Am(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Is(r,i,(s,o)=>xb(s,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Oa extends sc{constructor(e,n,r,i=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Oi extends sc{constructor(e,n,r,i,s=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function Ey(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function Rm(t,e,n){const r=new Map;oe(t.length===n.length,32656,{T:n.length,P:t.length});for(let i=0;i<n.length;i++){const s=t[i],o=s.transform,a=e.data.field(s.field);r.set(s.field,yb(o,a,n[i]))}return r}function Nm(t,e,n){const r=new Map;for(const i of t){const s=i.transform,o=n.data.field(i.field);r.set(i.field,Eb(s,o,e))}return r}class yy extends sc{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class _b extends sc{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fu{constructor(e,n){this.position=e,this.inclusive=n}}function Pm(t,e,n){let r=0;for(let i=0;i<t.position.length;i++){const s=e[i],o=t.position[i];if(s.field.isKeyField()?r=ce.comparator(ce.fromName(o.referenceValue),n.key):r=Qt(o,n.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function km(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!En(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xy{}class st extends xy{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new Tb(e,n,r):n==="array-contains"?new Fb(e,r):n==="in"?new Ab(e,r):n==="not-in"?new Rb(e,r):n==="array-contains-any"?new Nb(e,r):new st(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new Ib(e,r):new Sb(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(Qt(n,this.value)):n!==null&&nt(this.value)===nt(n)&&this.matchesComparison(Qt(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ue(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class zn extends xy{constructor(e,n){super(),this.filters=e,this.op=n,this.I=null}static create(e,n){return new zn(e,n)}matches(e){return vy(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.I!==null||(this.I=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.I}getFilters(){return Object.assign([],this.filters)}}function vy(t){return t.op==="and"}function Dy(t){return bb(t)&&vy(t)}function bb(t){for(const e of t.filters)if(e instanceof zn)return!1;return!0}function Ph(t){if(t instanceof st)return t.field.canonicalString()+t.op.toString()+Rs(t.value);if(Dy(t))return t.filters.map(e=>Ph(e)).join(",");{const e=t.filters.map(n=>Ph(n)).join(",");return`${t.op}(${e})`}}function wy(t,e){return t instanceof st?function(r,i){return i instanceof st&&r.op===i.op&&r.field.isEqual(i.field)&&En(r.value,i.value)}(t,e):t instanceof zn?function(r,i){return i instanceof zn&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,a)=>s&&wy(o,i.filters[a]),!0):!1}(t,e):void ue(19439)}function _y(t){return t instanceof st?function(n){return`${n.field.canonicalString()} ${n.op} ${Rs(n.value)}`}(t):t instanceof zn?function(n){return n.op.toString()+" {"+n.getFilters().map(_y).join(" ,")+"}"}(t):"Filter"}class Tb extends st{constructor(e,n,r){super(e,n,r),this.key=ce.fromName(r.referenceValue)}matches(e){const n=ce.comparator(e.key,this.key);return this.matchesComparison(n)}}class Ib extends st{constructor(e,n){super(e,"in",n),this.keys=by("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class Sb extends st{constructor(e,n){super(e,"not-in",n),this.keys=by("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function by(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ce.fromName(r.referenceValue))}class Fb extends st{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Ns(n)&&pa(n.arrayValue,this.value)}}class Ab extends st{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&pa(this.value.arrayValue,n)}}class Rb extends st{constructor(e,n){super(e,"not-in",n)}matches(e){if(pa(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!pa(this.value.arrayValue,n)}}class Nb extends st{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Ns(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>pa(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Au{constructor(e,n="asc"){this.field=e,this.dir=n}}function Pb(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class he{static fromTimestamp(e){return new he(e)}static min(){return new he(new Te(0,0))}static max(){return new he(new Te(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _t{constructor(e,n,r,i,s,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=a}static newInvalidDocument(e){return new _t(e,0,he.min(),he.min(),he.min(),tn.empty(),0)}static newFoundDocument(e,n,r,i){return new _t(e,1,n,he.min(),r,i,0)}static newNoDocument(e,n){return new _t(e,2,n,he.min(),he.min(),tn.empty(),0)}static newUnknownDocument(e,n){return new _t(e,3,n,he.min(),he.min(),tn.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(he.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=tn.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=tn.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=he.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof _t&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new _t(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ca=-1;function kb(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,i=he.fromTimestamp(r===1e9?new Te(n+1,0):new Te(n,r));return new Qr(i,ce.empty(),e)}function Lb(t){return new Qr(t.readTime,t.key,Ca)}class Qr{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Qr(he.min(),ce.empty(),Ca)}static max(){return new Qr(he.max(),ce.empty(),Ca)}}function Ob(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ce.comparator(t.documentKey,e.documentKey),n!==0?n:me(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jb{constructor(e,n=null,r=[],i=[],s=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=a,this.R=null}}function Lm(t,e=null,n=[],r=[],i=null,s=null,o=null){return new jb(t,e,n,r,i,s,o)}function Ty(t){const e=pe(t);if(e.R===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Ph(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),nc(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Rs(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Rs(r)).join(",")),e.R=n}return e.R}function Iy(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!Pb(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!wy(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!km(t.startAt,e.startAt)&&km(t.endAt,e.endAt)}function pi(t){return!!t.isCorePipeline}function Sy(t){return!!t.path&&ce.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oc{constructor(e,n=null,r=[],i=[],s=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=a,this.endAt=c,this.A=null,this.V=null,this.m=null,this.startAt,this.endAt}}function Vb(t,e,n,r,i,s,o,a){return new oc(t,e,n,r,i,s,o,a)}function Xd(t){return new oc(t)}function Om(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function Mb(t){return ce.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function Gb(t){return t.collectionGroup!==null}function Vo(t){const e=pe(t);if(e.A===null){e.A=[];const n=new Set;for(const s of e.explicitOrderBy)e.A.push(s),n.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new et(on.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(B=>{B.isInequality()&&(a=a.add(B.field))})}),a})(e).forEach(s=>{n.has(s.canonicalString())||s.isKeyField()||e.A.push(new Au(s,r))}),n.has(on.keyField().canonicalString())||e.A.push(new Au(on.keyField(),r))}return e.A}function Gn(t){const e=pe(t);return e.V||(e.V=Hb(e,Vo(t))),e.V}function Hb(t,e){if(t.limitType==="F")return Lm(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(i=>{const s=i.dir==="desc"?"asc":"desc";return new Au(i.field,s)});const n=t.endAt?new Fu(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Fu(t.startAt.position,t.startAt.inclusive):null;return Lm(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function kh(t,e,n){return new oc(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Ub(t,e){return Iy(Gn(t),Gn(e))&&t.limitType===e.limitType}function Mo(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(i=>_y(i)).join(", ")}]`),nc(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(i=>Rs(i)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(i=>Rs(i)).join(",")),`Target(${r})`}(Gn(t))}; limitType=${t.limitType})`}function ac(t,e){return e.isFoundDocument()&&function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ce.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(t,e)&&function(r,i){for(const s of Vo(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(t,e)&&function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0}(t,e)&&function(r,i){return!(r.startAt&&!function(o,a,c){const B=Pm(o,a,c);return o.inclusive?B<=0:B<0}(r.startAt,Vo(r),i)||r.endAt&&!function(o,a,c){const B=Pm(o,a,c);return o.inclusive?B>=0:B>0}(r.endAt,Vo(r),i))}(t,e)}function Zd(t){return(e,n)=>{let r=!1;for(const i of Vo(t)){const s=zb(i,e,n);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function zb(t,e,n){const r=t.field.isKeyField()?ce.comparator(e.key,n.key):function(s,o,a){const c=o.data.field(s),B=a.data.field(s);return c!==null&&B!==null?Qt(c,B):ue(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ue(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jb{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ye,ye;function qb(t){switch(t){case z.OK:return ue(64938);case z.CANCELLED:case z.UNKNOWN:case z.DEADLINE_EXCEEDED:case z.RESOURCE_EXHAUSTED:case z.INTERNAL:case z.UNAVAILABLE:case z.UNAUTHENTICATED:return!1;case z.INVALID_ARGUMENT:case z.NOT_FOUND:case z.ALREADY_EXISTS:case z.PERMISSION_DENIED:case z.FAILED_PRECONDITION:case z.ABORTED:case z.OUT_OF_RANGE:case z.UNIMPLEMENTED:case z.DATA_LOSS:return!0;default:return ue(15467,{code:t})}}function Fy(t){if(t===void 0)return ur("GRPC error has no .code"),z.UNKNOWN;switch(t){case Ye.OK:return z.OK;case Ye.CANCELLED:return z.CANCELLED;case Ye.UNKNOWN:return z.UNKNOWN;case Ye.DEADLINE_EXCEEDED:return z.DEADLINE_EXCEEDED;case Ye.RESOURCE_EXHAUSTED:return z.RESOURCE_EXHAUSTED;case Ye.INTERNAL:return z.INTERNAL;case Ye.UNAVAILABLE:return z.UNAVAILABLE;case Ye.UNAUTHENTICATED:return z.UNAUTHENTICATED;case Ye.INVALID_ARGUMENT:return z.INVALID_ARGUMENT;case Ye.NOT_FOUND:return z.NOT_FOUND;case Ye.ALREADY_EXISTS:return z.ALREADY_EXISTS;case Ye.PERMISSION_DENIED:return z.PERMISSION_DENIED;case Ye.FAILED_PRECONDITION:return z.FAILED_PRECONDITION;case Ye.ABORTED:return z.ABORTED;case Ye.OUT_OF_RANGE:return z.OUT_OF_RANGE;case Ye.UNIMPLEMENTED:return z.UNIMPLEMENTED;case Ye.DATA_LOSS:return z.DATA_LOSS;default:return ue(39323,{code:t})}}(ye=Ye||(Ye={}))[ye.OK=0]="OK",ye[ye.CANCELLED=1]="CANCELLED",ye[ye.UNKNOWN=2]="UNKNOWN",ye[ye.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ye[ye.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ye[ye.NOT_FOUND=5]="NOT_FOUND",ye[ye.ALREADY_EXISTS=6]="ALREADY_EXISTS",ye[ye.PERMISSION_DENIED=7]="PERMISSION_DENIED",ye[ye.UNAUTHENTICATED=16]="UNAUTHENTICATED",ye[ye.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ye[ye.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ye[ye.ABORTED=10]="ABORTED",ye[ye.OUT_OF_RANGE=11]="OUT_OF_RANGE",ye[ye.UNIMPLEMENTED=12]="UNIMPLEMENTED",ye[ye.INTERNAL=13]="INTERNAL",ye[ye.UNAVAILABLE=14]="UNAVAILABLE",ye[ye.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ji{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,n]);i.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[n]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Li(this.inner,(n,r)=>{for(const[i,s]of r)e(i,s)})}isEmpty(){return sy(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kb=new Ge(ce.comparator);function Ut(){return Kb}const Ay=new Ge(ce.comparator);function Yi(...t){let e=Ay;for(const n of t)e=e.insert(n.key,n);return e}function Ry(t){let e=Ay;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Ir(){return Go()}function Ny(){return Go()}function Go(){return new ji(t=>t.toString(),(t,e)=>t.isEqual(e))}const Wb=new Ge(ce.comparator),Qb=new et(ce.comparator);function ge(...t){let e=Qb;for(const n of t)e=e.add(n);return e}const Yb=new et(me);function $b(){return Yb}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xb(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zb=new Gr([4294967295,4294967295],0);function jm(t){const e=Xb().encode(t),n=new qE;return n.update(e),new Uint8Array(n.digest())}function Vm(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Gr([n,r],0),new Gr([i,s],0)]}class ep{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new wo(`Invalid padding: ${n}`);if(r<0)throw new wo(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new wo(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new wo(`Invalid padding when bitmap length is 0: ${n}`);this.p=8*e.length-n,this.S=Gr.fromNumber(this.p)}v(e,n,r){let i=e.add(n.multiply(Gr.fromNumber(r)));return i.compare(Zb)===1&&(i=new Gr([i.getBits(0),i.getBits(1)],0)),i.modulo(this.S).toNumber()}D(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.p===0)return!1;const n=jm(e),[r,i]=Vm(n);for(let s=0;s<this.hashCount;s++){const o=this.v(r,i,s);if(!this.D(o))return!1}return!0}static create(e,n,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new ep(s,i,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.p===0)return;const n=jm(e),[r,i]=Vm(n);for(let s=0;s<this.hashCount;s++){const o=this.v(r,i,s);this.C(o)}}C(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class wo extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ja{constructor(e,n,r,i,s,o){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=i,this.augmentedDocumentUpdates=s,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const i=new Map;return i.set(e,Va.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new ja(he.min(),i,new Ge(me),Ut(),Ut(),ge())}}class Va{constructor(e,n,r,i,s){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Va(r,n,ge(),ge(),ge())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ql{constructor(e,n,r,i){this.F=e,this.removedTargetIds=n,this.key=r,this.O=i}}class Py{constructor(e,n){this.targetId=e,this.M=n}}class ky{constructor(e,n,r=tt.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=i}}class Mm{constructor(e){this.targetId=e,this.N=0,this.L=Gm(),this.B=tt.EMPTY_BYTE_STRING,this.U=!1,this.k=!0}get current(){return this.U}get resumeToken(){return this.B}get q(){return this.N!==0}get $(){return this.k}K(e){e.approximateByteSize()>0&&(this.k=!0,this.B=e)}W(){let e=ge(),n=ge(),r=ge();return this.L.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:n=n.add(i);break;case 1:r=r.add(i);break;default:ue(38017,{changeType:s})}}),new Va(this.B,this.U,e,n,r)}G(){this.k=!1,this.L=Gm()}j(e,n){this.k=!0,this.L=this.L.insert(e,n)}H(e){this.k=!0,this.L=this.L.remove(e)}J(){this.N+=1}Y(){this.N-=1,oe(this.N>=0,3241,{N:this.N,targetId:this.targetId})}Z(){this.k=!0,this.U=!0}}const mo="WatchChangeAggregator";class e2{constructor(e){this.X=e,this.ee=new Map,this.te=Ut(),this.ne=Tl(),this.re=Ut(),this.ie=Tl(),this.se=new Ge(me)}_e(e){for(const n of e.F)e.O&&e.O.isFoundDocument()?this.oe(n,e.O):this.ae(n,e.key,e.O);for(const n of e.removedTargetIds)this.ae(n,e.key,e.O)}ue(e){this.forEachTarget(e,n=>{const r=this.ee.get(n);if(r)switch(e.state){case 0:this.ce(n)&&r.K(e.resumeToken);break;case 1:r.Y(),r.q||r.G(),r.K(e.resumeToken);break;case 2:r.Y(),r.q||this.removeTarget(n);break;case 3:this.ce(n)&&(r.Z(),r.K(e.resumeToken));break;case 4:this.ce(n)&&(this.le(n),r.K(e.resumeToken));break;default:ue(56790,{state:e.state})}else ee(mo,`handleTargetChange received targetChange for untracked target ID (${n}) with state (${e.state})`)})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ee.forEach((r,i)=>{this.ce(i)&&n(i)})}Ee(e){var n;return pi(e)?e.getPipelineSourceType()==="documents"&&((n=e.getPipelineDocuments())==null?void 0:n.length)===1:Sy(e)}he(e){const n=e.targetId,r=e.M.count,i=this.Te(n);if(i){const s=i.target;if(this.Ee(s))if(r===0){const o=new ce(pi(s)?Se.fromString(s.getPipelineDocuments()[0]):s.path);this.ae(n,o,_t.newNoDocument(o,he.min()))}else oe(r===1,20013,"Single document existence filter with count: "+r);else{const o=this.Pe(n);if(o!==r){const a=this.Ie(e),c=a?this.Re(a,e,o):1;if(c!==0){this.le(n);const B=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.se=this.se.insert(n,B)}}}}}Ie(e){const n=e.M.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=n;let o,a;try{o=Kr(r).toUint8Array()}catch(c){if(c instanceof oy)return Sn("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{a=new ep(o,i,s)}catch(c){return Sn(c instanceof wo?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return a.p===0?null:a}Re(e,n,r){return n.M.count===r-this.de(e,n.targetId)?0:2}de(e,n){const r=this.X.getRemoteKeysForTarget(n);let i=0;return r.forEach(s=>{const o=this.X.Ve(),a=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(a)||(this.ae(n,s,null),i++)}),i}fe(e){const n=new Map;this.ee.forEach((s,o)=>{const a=this.Te(o);if(a){if(s.current&&this.Ee(a.target)){const c=pi(a.target)?Se.fromString(a.target.getPipelineDocuments()[0]):a.target.path,B=new ce(c);this.me(B).has(o)||this.pe(o,B)||this.ae(o,B,_t.newNoDocument(B,e))}s.$&&(n.set(o,s.W()),s.G())}});let r=ge();this.ie.forEach((s,o)=>{let a=!0;o.forEachWhile(c=>{const B=this.Te(c);return!B||B.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(s))}),this.te.forEach((s,o)=>o.setReadTime(e)),this.re.forEach((s,o)=>o.setReadTime(e));const i=new ja(e,n,this.se,this.te,this.re,r);return this.te=Ut(),this.ne=Tl(),this.re=Ut(),this.ie=Tl(),this.se=new Ge(me),i}oe(e,n){const r=this.ee.get(e);if(!r||!this.ce(e))return void ee(mo,`addDocumentToTarget received document for unknown inactive target (${e})`);const i=this.pe(e,n.key)?2:0;r.j(n.key,i),pi(this.Te(e).target)&&this.Te(e).target.getPipelineFlavor()!=="exact"?this.re=this.re.insert(n.key,n):this.te=this.te.insert(n.key,n),this.ne=this.ne.insert(n.key,this.me(n.key).add(e)),this.ie=this.ie.insert(n.key,this.ge(n.key).add(e))}ae(e,n,r){const i=this.ee.get(e);i&&this.ce(e)?(this.pe(e,n)?i.j(n,1):i.H(n),this.ie=this.ie.insert(n,this.ge(n).delete(e)),this.ie=this.ie.insert(n,this.ge(n).add(e)),r&&(pi(this.Te(e).target)&&this.Te(e).target.getPipelineFlavor()!=="exact"?this.re=this.re.insert(n,r):this.te=this.te.insert(n,r))):ee(mo,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ee.delete(e)}Pe(e){const n=this.ee.get(e);if(!n)return 0;const r=n.W();return this.X.getRemoteKeysForTarget(e).size+r.addedDocuments.size-r.removedDocuments.size}J(e){let n=this.ee.get(e);n||(ee(mo,`recordPendingTargetRequest set up tracking for target ID ${e}`),n=new Mm(e),this.ee.set(e,n)),n.J()}ge(e){let n=this.ie.get(e);return n||(n=new et(me),this.ie=this.ie.insert(e,n)),n}me(e){let n=this.ne.get(e);return n||(n=new et(me),this.ne=this.ne.insert(e,n)),n}ce(e){const n=this.Te(e)!==null;return n||ee(mo,"Detected inactive target",e),n}Te(e){const n=this.ee.get(e);return n===void 0||n.q?null:this.X.ye(e)}le(e){this.ee.set(e,new Mm(e)),this.X.getRemoteKeysForTarget(e).forEach(n=>{this.ae(e,n,null)})}pe(e,n){return this.X.getRemoteKeysForTarget(e).has(n)}}function Tl(){return new Ge(ce.comparator)}function Gm(){return new Ge(ce.comparator)}const t2={asc:"ASCENDING",desc:"DESCENDING"},n2={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},r2={and:"AND",or:"OR"};class i2{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function Lh(t,e){return t.useProto3Json||nc(e)?e:{value:e}}function Ho(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function tp(t){const e=qr(t);return new Te(e.seconds,e.nanos)}function Ly(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function Kl(t,e){return Ho(t,e.toTimestamp())}function Hn(t){return oe(!!t,49232),he.fromTimestamp(tp(t))}function np(t,e){return Oh(t,e).canonicalString()}function Oh(t,e){const n=function(i){return new Se(["projects",i.projectId,"databases",i.database])}(t).child("documents");return e===void 0?n:n.child(e)}function Oy(t){const e=Se.fromString(t);return oe(Hy(e),10190,{key:e.toString()}),e}function Ru(t,e){return np(t.databaseId,e.path)}function xB(t,e){const n=Oy(e);if(n.get(1)!==t.databaseId.projectId)throw new re(z.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new re(z.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ce(Vy(n))}function jy(t,e){return np(t.databaseId,e)}function s2(t){const e=Oy(t);return e.length===4?Se.emptyPath():Vy(e)}function jh(t){return new Se(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function Vy(t){return oe(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function Hm(t,e,n){return{name:Ru(t,e),fields:n.value.mapValue.fields}}function o2(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(B){return B==="NO_CHANGE"?0:B==="ADD"?1:B==="REMOVE"?2:B==="CURRENT"?3:B==="RESET"?4:ue(39313,{state:B})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(B,h){return B.useProto3Json?(oe(h===void 0||typeof h=="string",58123),tt.fromBase64String(h||"")):(oe(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),tt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(B){const h=B.code===void 0?z.UNKNOWN:Fy(B.code);return new re(h,B.message||"")}(o);n=new ky(r,i,s,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=xB(t,r.document.name),s=Hn(r.document.updateTime),o=r.document.createTime?Hn(r.document.createTime):he.min(),a=new tn({mapValue:{fields:r.document.fields}}),c=_t.newFoundDocument(i,s,o,a),B=r.targetIds||[],h=r.removedTargetIds||[];n=new ql(B,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=xB(t,r.document),s=r.readTime?Hn(r.readTime):he.min(),o=_t.newNoDocument(i,s),a=r.removedTargetIds||[];n=new ql([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=xB(t,r.document),s=r.removedTargetIds||[];n=new ql([],s,i,null)}else{if(!("filter"in e))return ue(11601,{we:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,o=new Jb(i,s),a=r.targetId;n=new Py(a,o)}}return n}function a2(t,e){let n;if(e instanceof Oa)n={update:Hm(t,e.key,e.value)};else if(e instanceof yy)n={delete:Ru(t,e.key)};else if(e instanceof Oi)n={update:Hm(t,e.key,e.data),updateMask:m2(e.fieldMask)};else{if(!(e instanceof _b))return ue(16599,{be:e.type});n={verify:Ru(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(s,o){const a=o.transform;if(a instanceof bu)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof fa)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof ga)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof ma)return{fieldPath:o.field.canonicalString(),increment:a.h};if(a instanceof Tu)return{fieldPath:o.field.canonicalString(),minimum:a.h};if(a instanceof Iu)return{fieldPath:o.field.canonicalString(),maximum:a.h};throw ue(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:Kl(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ue(27497)}(t,e.precondition)),n}function l2(t,e){return t&&t.length>0?(oe(e!==void 0,14353),t.map(n=>function(i,s){let o=i.updateTime?Hn(i.updateTime):Hn(s);return o.isEqual(he.min())&&(o=Hn(s)),new vb(o,i.transformResults||[])}(n,e))):[]}function u2(t,e){return{documents:[jy(t,e.path)]}}function c2(t,e){const n={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=jy(t,i);const s=function(B){if(B.length!==0)return Gy(zn.create(B,"and"))}(e.filters);s&&(n.structuredQuery.where=s);const o=function(B){if(B.length!==0)return B.map(h=>function(g){return{field:$i(g.field),direction:p2(g.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=Lh(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(B){return{before:B.inclusive,values:B.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(B){return{before:!B.inclusive,values:B.position}}(e.endAt)),{Se:n,parent:i}}function B2(t){let e=s2(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let i=null;if(r>0){oe(r===1,65062);const h=n.from[0];h.allDescendants?i=h.collectionId:e=e.child(h.collectionId)}let s=[];n.where&&(s=function(p){const g=My(p);return g instanceof zn&&Dy(g)?g.getFilters():[g]}(n.where));let o=[];n.orderBy&&(o=function(p){return p.map(g=>function(D){return new Au(Xi(D.field),function(M){switch(M){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(D.direction))}(g))}(n.orderBy));let a=null;n.limit&&(a=function(p){let g;return g=typeof p=="object"?p.value:p,nc(g)?null:g}(n.limit));let c=null;n.startAt&&(c=function(p){const g=!!p.before,m=p.values||[];return new Fu(m,g)}(n.startAt));let B=null;return n.endAt&&(B=function(p){const g=!p.before,m=p.values||[];return new Fu(m,g)}(n.endAt)),Vb(e,i,o,s,a,"F",c,B)}function h2(t,e){const n=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ue(28987,{purpose:i})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function d2(t,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(n=>n._toProto(t))}}}}function My(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Xi(n.unaryFilter.field);return st.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Xi(n.unaryFilter.field);return st.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Xi(n.unaryFilter.field);return st.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Xi(n.unaryFilter.field);return st.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ue(61313);default:return ue(60726)}}(t):t.fieldFilter!==void 0?function(n){return st.create(Xi(n.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ue(58110);default:return ue(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return zn.create(n.compositeFilter.filters.map(r=>My(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ue(1026)}}(n.compositeFilter.op))}(t):ue(30097,{filter:t})}function p2(t){return t2[t]}function f2(t){return n2[t]}function g2(t){return r2[t]}function $i(t){return{fieldPath:t.canonicalString()}}function Xi(t){return on.fromServerFormat(t.fieldPath)}function Gy(t){return t instanceof st?function(n){if(n.op==="=="){if(Yt(n.value))return{unaryFilter:{field:$i(n.field),op:"IS_NAN"}};if(rn(n.value))return{unaryFilter:{field:$i(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(Yt(n.value))return{unaryFilter:{field:$i(n.field),op:"IS_NOT_NAN"}};if(rn(n.value))return{unaryFilter:{field:$i(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:$i(n.field),op:f2(n.op),value:n.value}}}(t):t instanceof zn?function(n){const r=n.getFilters().map(i=>Gy(i));return r.length===1?r[0]:{compositeFilter:{op:g2(n.op),filters:r}}}(t):ue(54877,{filter:t})}function m2(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function Hy(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}function Uy(t){return!!t&&typeof t._toProto=="function"&&t._protoValueType==="ProtoValue"}function Ea(t,e){const n={fields:{}};return e.forEach((r,i)=>{if(typeof i!="string")throw new Error(`Cannot encode map with non-string key: ${i}`);n.fields[i]=r._toProto(t)}),{mapValue:n}}function zy(t){return{stringValue:t}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lc(t){return new i2(t,!0)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new pn(tt.fromBase64String(e))}catch(n){throw new re(z.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new pn(tt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:pn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ka(e,pn._jsonSchema))return pn.fromBase64String(e.bytes)}}pn._jsonSchemaVersion="firestore/bytes/1.0",pn._jsonSchema={type:Ze("string",pn._jsonSchemaVersion),bytes:Ze("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rp{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new re(z.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new on(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function C2(){return new rp(Ss)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jy{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Un{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new re(z.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new re(z.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return me(this._lat,e._lat)||me(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Un._jsonSchemaVersion}}static fromJSON(e){if(ka(e,Un._jsonSchema))return new Un(e.latitude,e.longitude)}}Un._jsonSchemaVersion="firestore/geoPoint/1.0",Un._jsonSchema={type:Ze("string",Un._jsonSchemaVersion),latitude:Ze("number"),longitude:Ze("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Dt.UNAUTHENTICATED=new Dt(null),Dt.GOOGLE_CREDENTIALS=new Dt("google-credentials-uid"),Dt.FIRST_PARTY=new Dt("first-party-uid"),Dt.MOCK_USER=new Dt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wi{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qy{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class E2{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Dt.UNAUTHENTICATED))}shutdown(){}}class y2{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class x2{constructor(e){this.De=e,this.currentUser=Dt.UNAUTHENTICATED,this.xe=0,this.forceRefresh=!1,this.auth=null}start(e,n){oe(this.Ce===void 0,42304);let r=this.xe;const i=c=>this.xe!==r?(r=this.xe,n(c)):Promise.resolve();let s=new wi;this.Ce=()=>{this.xe++,this.currentUser=this.Fe(),s.resolve(),s=new wi,e.enqueueRetryable(()=>i(this.currentUser))};const o=()=>{const c=s;e.enqueueRetryable(async()=>{await c.promise,await i(this.currentUser)})},a=c=>{ee("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Ce&&(this.auth.addAuthTokenListener(this.Ce),o())};this.De.onInit(c=>a(c)),setTimeout(()=>{if(!this.auth){const c=this.De.getImmediate({optional:!0});c?a(c):(ee("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new wi)}},0),o()}getToken(){const e=this.xe,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.xe!==e?(ee("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(oe(typeof r.accessToken=="string",31837,{Oe:r}),new qy(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Ce&&this.auth.removeAuthTokenListener(this.Ce),this.Ce=void 0}Fe(){const e=this.auth&&this.auth.getUid();return oe(e===null||typeof e=="string",2055,{Me:e}),new Dt(e)}}class v2{constructor(e,n,r){this.Ne=e,this.Le=n,this.Be=r,this.type="FirstParty",this.user=Dt.FIRST_PARTY,this.Ue=new Map}ke(){return this.Be?this.Be():null}get headers(){this.Ue.set("X-Goog-AuthUser",this.Ne);const e=this.ke();return e&&this.Ue.set("Authorization",e),this.Le&&this.Ue.set("X-Goog-Iam-Authorization-Token",this.Le),this.Ue}}class D2{constructor(e,n,r){this.Ne=e,this.Le=n,this.Be=r}getToken(){return Promise.resolve(new v2(this.Ne,this.Le,this.Be))}start(e,n){e.enqueueRetryable(()=>n(Dt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Um{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class w2{constructor(e,n){this.qe=n,this.forceRefresh=!1,this.appCheck=null,this.$e=null,this.Ke=null,p_(e)&&e.settings.appCheckToken&&(this.Ke=e.settings.appCheckToken)}start(e,n){oe(this.Ce===void 0,3512);const r=s=>{s.error!=null&&ee("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const o=s.token!==this.$e;return this.$e=s.token,ee("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(s.token):Promise.resolve()};this.Ce=s=>{e.enqueueRetryable(()=>r(s))};const i=s=>{ee("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.Ce&&this.appCheck.addTokenListener(this.Ce)};this.qe.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){const s=this.qe.getImmediate({optional:!0});s?i(s):ee("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.Ke)return Promise.resolve(new Um(this.Ke));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(oe(typeof n.token=="string",44558,{tokenResult:n}),this.$e=n.token,new Um(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Ce&&this.appCheck.removeTokenListener(this.Ce),this.Ce=void 0}}function Ky(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _2{Qe(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zm="ConnectivityMonitor";class Jm{constructor(){this.We=()=>this.Ge(),this.ze=()=>this.je(),this.He=[],this.Je()}Qe(e){this.He.push(e)}shutdown(){window.removeEventListener("online",this.We),window.removeEventListener("offline",this.ze)}Je(){window.addEventListener("online",this.We),window.addEventListener("offline",this.ze)}Ge(){ee(zm,"Network connectivity changed: AVAILABLE");for(const e of this.He)e(0)}je(){ee(zm,"Network connectivity changed: UNAVAILABLE");for(const e of this.He)e(1)}static Ye(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Il=null;function Vh(){return Il===null?Il=function(){return 268435456+Math.round(2147483648*Math.random())}():Il++,"0x"+Il.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vB="RestConnection",b2={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class T2{get Ze(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Xe=n+"://"+e.host,this.et=`projects/${r}/databases/${i}`,this.tt=this.databaseId.database===wu?`project_id=${r}`:`project_id=${r}&database_id=${i}`}nt(e,n,r,i,s){const o=Vh(),a=this.rt(e,n.toUriEncodedString());ee(vB,`Sending RPC '${e}' ${o}:`,a,r);const c={"google-cloud-resource-prefix":this.et,"x-goog-request-params":this.tt};this.it(c,i,s);const{host:B}=new URL(a),h=VE(B);return this.st(e,a,c,r,h).then(p=>(ee(vB,`Received RPC '${e}' ${o}: `,p),p),p=>{throw Sn(vB,`RPC '${e}' ${o} failed with error: `,p,"url: ",a,"request:",r),p})}_t(e,n,r,i,s,o){return this.nt(e,n,r,i,s)}it(e,n,r){if(e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Vs}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((i,s)=>e[s]=i),r&&r.headers.forEach((i,s)=>e[s]=i),this.databaseInfo._customHeaders)for(const i of Object.keys(this.databaseInfo._customHeaders))e[i]=this.databaseInfo._customHeaders[i]}rt(e,n){const r=b2[e];let i=`${this.Xe}/v1/${n}:${r}`;return this.databaseInfo.apiKey&&(i=`${i}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),i}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class I2{constructor(e){this.ot=e.ot,this.ut=e.ut}ct(e){this.lt=e}Et(e){this.ht=e}Tt(e){this.Pt=e}onMessage(e){this.It=e}close(){this.ut()}send(e){this.ot(e)}Rt(){this.lt()}At(){this.ht()}Vt(e){this.Pt(e)}dt(e){this.It(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vt="WebChannelConnection",Co=(t,e,n)=>{t.listen(e,r=>{try{n(r)}catch(i){setTimeout(()=>{throw i},0)}})};class Es extends T2{constructor(e){super(e),this.ft=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static gt(){if(!Es.yt){const e=YE();Co(e,QE.STAT_EVENT,n=>{n.stat===Th.PROXY?ee(vt,"STAT_EVENT: detected buffering proxy"):n.stat===Th.NOPROXY&&ee(vt,"STAT_EVENT: detected no buffering proxy")}),Es.yt=!0}}st(e,n,r,i,s){const o=Vh();return new Promise((a,c)=>{const B=new KE;B.setWithCredentials(!0),B.listenOnce(WE.COMPLETE,()=>{try{switch(B.getLastErrorCode()){case Ul.NO_ERROR:const p=B.getResponseJson();ee(vt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(p)),a(p);break;case Ul.TIMEOUT:ee(vt,`RPC '${e}' ${o} timed out`),c(new re(z.DEADLINE_EXCEEDED,"Request time out"));break;case Ul.HTTP_ERROR:const g=B.getStatus();if(ee(vt,`RPC '${e}' ${o} failed with status:`,g,"response text:",B.getResponseText()),g>0){let m=B.getResponseJson();Array.isArray(m)&&(m=m[0]);const D=m==null?void 0:m.error;if(D&&D.status&&D.message){const N=function(T){const v=T.toLowerCase().replace(/_/g,"-");return Object.values(z).indexOf(v)>=0?v:z.UNKNOWN}(D.status);c(new re(N,D.message))}else c(new re(z.UNKNOWN,"Server responded with status "+B.getStatus()))}else c(new re(z.UNAVAILABLE,"Connection failed."));break;default:ue(9055,{wt:e,streamId:o,bt:B.getLastErrorCode(),St:B.getLastError()})}}finally{ee(vt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(i);ee(vt,`RPC '${e}' ${o} sending request:`,i),B.send(n,"POST",h,r,15)})}vt(e,n,r){const i=Vh(),s=[this.Xe,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),a={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(a.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(a.useFetchStreams=!0),this.it(a.initMessageHeaders,n,r),a.encodeInitMessageHeaders=!0;const B=s.join("");ee(vt,`Creating RPC '${e}' stream ${i}: ${B}`,a);const h=o.createWebChannel(B,a);this.Dt(h);let p=!1,g=!1;const m=new I2({ot:D=>{g?ee(vt,`Not sending because RPC '${e}' stream ${i} is closed:`,D):(p||(ee(vt,`Opening RPC '${e}' stream ${i} transport.`),h.open(),p=!0),ee(vt,`RPC '${e}' stream ${i} sending:`,D),h.send(D))},ut:()=>h.close()});return Co(h,Do.EventType.OPEN,()=>{g||(ee(vt,`RPC '${e}' stream ${i} transport opened.`),m.Rt())}),Co(h,Do.EventType.CLOSE,()=>{g||(g=!0,ee(vt,`RPC '${e}' stream ${i} transport closed`),m.Vt(),this.xt(h))}),Co(h,Do.EventType.ERROR,D=>{g||(g=!0,Sn(vt,`RPC '${e}' stream ${i} transport errored. Name:`,D.name,"Message:",D.message),m.Vt(new re(z.UNAVAILABLE,"The operation could not be completed")))}),Co(h,Do.EventType.MESSAGE,D=>{var N;if(!g){const M=D.data[0];oe(!!M,16349);const T=M,v=(T==null?void 0:T.error)||((N=T[0])==null?void 0:N.error);if(v){ee(vt,`RPC '${e}' stream ${i} received error:`,v);const A=v.status;let G=function(x){const E=Ye[x];if(E!==void 0)return Fy(E)}(A),J=v.message;A==="NOT_FOUND"&&J.includes("database")&&J.includes("does not exist")&&J.includes(this.databaseId.database)&&Sn(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),G===void 0&&(G=z.INTERNAL,J="Unknown error status: "+A+" with message "+v.message),g=!0,m.Vt(new re(G,J)),h.close()}else ee(vt,`RPC '${e}' stream ${i} received:`,M),m.dt(M)}}),Es.gt(),setTimeout(()=>{m.At()},0),m}terminate(){this.ft.forEach(e=>e.close()),this.ft=[]}Dt(e){this.ft.push(e)}xt(e){this.ft=this.ft.filter(n=>n===e)}it(e,n,r){super.it(e,n,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return $E()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function S2(t){return new Es(t)}Es.yt=!1;class Wy{constructor(e,n,r=1e3,i=1.5,s=6e4){this.Ct=e,this.timerId=n,this.Ft=r,this.Ot=i,this.Mt=s,this.Nt=0,this.Lt=null,this.Bt=Date.now(),this.reset()}reset(){this.Nt=0}Ut(){this.Nt=this.Mt}kt(e){this.cancel();const n=Math.floor(this.Nt+this.qt()),r=Math.max(0,Date.now()-this.Bt),i=Math.max(0,n-r);i>0&&ee("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Nt} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.Lt=this.Ct.enqueueAfterDelay(this.timerId,i,()=>(this.Bt=Date.now(),e())),this.Nt*=this.Ot,this.Nt<this.Ft&&(this.Nt=this.Ft),this.Nt>this.Mt&&(this.Nt=this.Mt)}$t(){this.Lt!==null&&(this.Lt.skipDelay(),this.Lt=null)}cancel(){this.Lt!==null&&(this.Lt.cancel(),this.Lt=null)}qt(){return(Math.random()-.5)*this.Nt}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qm="PersistentStream";class Qy{constructor(e,n,r,i,s,o,a,c){this.Ct=e,this.Kt=r,this.Qt=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=c,this.state=0,this.Wt=0,this.Gt=null,this.zt=null,this.stream=null,this.jt=0,this.Ht=new Wy(e,n)}Jt(){return this.state===1||this.state===5||this.Yt()}Yt(){return this.state===2||this.state===3}start(){this.jt=0,this.state!==4?this.auth():this.Zt()}async stop(){this.Jt()&&await this.close(0)}Xt(){this.state=0,this.Ht.reset()}en(){this.Yt()&&this.Gt===null&&(this.Gt=this.Ct.enqueueAfterDelay(this.Kt,6e4,()=>this.tn()))}nn(e){this.rn(),this.stream.send(e)}async tn(){if(this.Yt())return this.close(0)}rn(){this.Gt&&(this.Gt.cancel(),this.Gt=null)}sn(){this.zt&&(this.zt.cancel(),this.zt=null)}async close(e,n){this.rn(),this.sn(),this.Ht.cancel(),this.Wt++,e!==4?this.Ht.reset():n&&n.code===z.RESOURCE_EXHAUSTED?(ur(n.toString()),ur("Using maximum backoff delay to prevent overloading the backend."),this.Ht.Ut()):n&&n.code===z.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this._n(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Tt(n)}_n(){}auth(){this.state=1;const e=this.an(this.Wt),n=this.Wt;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Wt===n&&this.un(r,i)},r=>{e(()=>{const i=new re(z.UNKNOWN,"Fetching auth token failed: "+r.message);return this.cn(i)})})}un(e,n){const r=this.an(this.Wt);this.stream=this.En(e,n),this.stream.ct(()=>{r(()=>this.listener.ct())}),this.stream.Et(()=>{r(()=>(this.state=2,this.zt=this.Ct.enqueueAfterDelay(this.Qt,1e4,()=>(this.Yt()&&(this.state=3),Promise.resolve())),this.listener.Et()))}),this.stream.Tt(i=>{r(()=>this.cn(i))}),this.stream.onMessage(i=>{r(()=>++this.jt==1?this.hn(i):this.onNext(i))})}Zt(){this.state=5,this.Ht.kt(async()=>{this.state=0,this.start()})}cn(e){return ee(qm,`close with error: ${e}`),this.stream=null,this.close(4,e)}an(e){return n=>{this.Ct.enqueueAndForget(()=>this.Wt===e?n():(ee(qm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class F2 extends Qy{constructor(e,n,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}En(e,n){return this.connection.vt("Listen",e,n)}hn(e){return this.onNext(e)}onNext(e){this.Ht.reset();const n=o2(this.serializer,e),r=function(s){if(!("targetChange"in s))return he.min();const o=s.targetChange;return o.targetIds&&o.targetIds.length?he.min():o.readTime?Hn(o.readTime):he.min()}(e);return this.listener.Tn(n,r)}Pn(e){const n={};n.database=jh(this.serializer),n.addTarget=function(s,o){let a;const c=o.target;if(a=pi(c)?{pipelineQuery:d2(s,c)}:Sy(c)?{documents:u2(s,c)}:{query:c2(s,c).Se},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=Ly(s,o.resumeToken);const B=Lh(s,o.expectedCount);B!==null&&(a.expectedCount=B)}else if(o.snapshotVersion.compareTo(he.min())>0){a.readTime=Ho(s,o.snapshotVersion.toTimestamp());const B=Lh(s,o.expectedCount);B!==null&&(a.expectedCount=B)}return a}(this.serializer,e);const r=h2(this.serializer,e);r&&(n.labels=r),this.nn(n)}In(e){const n={};n.database=jh(this.serializer),n.removeTarget=e,this.nn(n)}}class A2 extends Qy{constructor(e,n,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}get Rn(){return this.jt>0}start(){this.lastStreamToken=void 0,super.start()}_n(){this.Rn&&this.An([])}En(e,n){return this.connection.vt("Write",e,n)}hn(e){return oe(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,oe(!e.writeResults||e.writeResults.length===0,55816),this.listener.Vn()}onNext(e){oe(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.Ht.reset();const n=l2(e.writeResults,e.commitTime),r=Hn(e.commitTime);return this.listener.dn(r,n)}fn(){const e={};e.database=jh(this.serializer),this.nn(e)}An(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>a2(this.serializer,r))};this.nn(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R2{}class N2 extends R2{constructor(e,n,r,i){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=i,this.mn=!1}pn(){if(this.mn)throw new re(z.FAILED_PRECONDITION,"The client has already been terminated.")}nt(e,n,r,i){return this.pn(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.nt(e,Oh(n,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new re(z.UNKNOWN,s.toString())})}_t(e,n,r,i,s){return this.pn(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection._t(e,Oh(n,r),i,o,a,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new re(z.UNKNOWN,o.toString())})}terminate(){this.mn=!0,this.connection.terminate()}}function P2(t,e,n,r){return new N2(t,e,n,r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const k2="ComponentProvider",Km=new Map;function L2(t,e,n,r,i){return new db(t,e,n,i.host,i.ssl,i.experimentalForceLongPolling,i.experimentalAutoDetectLongPolling,Ky(i.experimentalLongPollingOptions),i.useFetchStreams,i.isUsingEmulator,r,i._customHeaders,i.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wm={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Yy=41943040;class Vt{static withCacheSize(e){return new Vt(e,Vt.DEFAULT_COLLECTION_PERCENTILE,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}Vt.DEFAULT_COLLECTION_PERCENTILE=10,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Vt.DEFAULT=new Vt(Yy,Vt.DEFAULT_COLLECTION_PERCENTILE,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Vt.DISABLED=new Vt(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uc{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.gn(r),this.yn=r=>n.writeSequenceNumber(r))}gn(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.yn&&this.yn(e),e}}uc.wn=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O2="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class j2{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ms(t){if(t.code!==z.FAILED_PRECONDITION||t.message!==O2)throw t;ee("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ue(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new H((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(n,s).next(r,i)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof H?n:H.resolve(n)}catch(n){return H.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):H.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):H.reject(n)}static resolve(e){return new H((n,r)=>{n(e)})}static reject(e){return new H((n,r)=>{r(e)})}static waitFor(e){return new H((n,r)=>{let i=0,s=0,o=!1;e.forEach(a=>{++i,a.next(()=>{++s,o&&s===i&&n()},c=>r(c))}),o=!0,s===i&&n()})}static or(e){let n=H.resolve(!1);for(const r of e)n=n.next(i=>i?H.resolve(i):r());return n}static forEach(e,n){const r=[];return e.forEach((i,s)=>{r.push(n.call(this,i,s))}),this.waitFor(r)}static mapArray(e,n){return new H((r,i)=>{const s=e.length,o=new Array(s);let a=0;for(let c=0;c<s;c++){const B=c;n(e[B]).next(h=>{o[B]=h,++a,a===s&&r(o)},h=>i(h))}})}static doWhile(e,n){return new H((r,i)=>{const s=()=>{e()===!0?n().next(()=>{s()},i):r()};s()})}}function V2(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function Gs(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qm="LruGarbageCollector",M2=1048576;function Ym([t,e],[n,r]){const i=me(t,n);return i===0?me(e,r):i}class G2{constructor(e){this.Yn=e,this.buffer=new et(Ym),this.Zn=0}Xn(){return++this.Zn}er(e){const n=[e,this.Xn()];if(this.buffer.size<this.Yn)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();Ym(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class H2{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.tr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.nr(6e4)}stop(){this.tr&&(this.tr.cancel(),this.tr=null)}get started(){return this.tr!==null}nr(e){ee(Qm,`Garbage collection scheduled in ${e}ms`),this.tr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.tr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Gs(n)?ee(Qm,"Ignoring IndexedDB error during garbage collection: ",n):await Ms(n)}await this.nr(3e5)})}}class U2{constructor(e,n){this.rr=e,this.params=n}calculateTargetCount(e,n){return this.rr.ir(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return H.resolve(uc.wn);const r=new G2(n);return this.rr.forEachTarget(e,i=>r.er(i.sequenceNumber)).next(()=>this.rr.sr(e,i=>r.er(i))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.rr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.rr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(ee("LruGarbageCollector","Garbage collection skipped; disabled"),H.resolve(Wm)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(ee("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Wm):this._r(e,n))}getCacheSize(e){return this.rr.getCacheSize(e)}_r(e,n){let r,i,s,o,a,c,B;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(p=>(p>this.params.maximumSequenceNumbersToCollect?(ee("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),i=this.params.maximumSequenceNumbersToCollect):i=p,o=Date.now(),this.nthSequenceNumber(e,i))).next(p=>(r=p,a=Date.now(),this.removeTargets(e,r,n))).next(p=>(s=p,c=Date.now(),this.removeOrphanedDocuments(e,r))).next(p=>(B=Date.now(),Wi()<=ve.DEBUG&&ee("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${i} in `+(a-o)+`ms
	Removed ${s} targets in `+(c-a)+`ms
	Removed ${p} documents in `+(B-c)+`ms
Total Duration: ${B-h}ms`),H.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:p})))}}function z2(t,e){return new U2(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $y="firestore.googleapis.com",$m=!0;class Xm{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new re(z.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=$y,this.ssl=$m}else this.host=e.host,this.ssl=e.ssl??$m;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=Yy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<M2)throw new re(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(Bb("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ky(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new re(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new re(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new re(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new re(z.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&function(r,i){if(r===i)return!0;if(!r||!i)return!1;const s=Object.keys(r),o=Object.keys(i);if(s.length!==o.length)return!1;for(const a of s)if(r[a]!==i[a])return!1;return!0}(this._customHeaders,e._customHeaders)}}let ip=class{constructor(e,n,r,i){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Xm({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new re(z.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new re(z.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Xm(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new E2;switch(r.type){case"firstParty":return new D2(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new re(z.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=Km.get(n);r&&(ee(k2,"Removing Datastore"),Km.delete(n),r.terminate())}(this),Promise.resolve()}};function J2(t,e,n,r={}){var B;t=Cs(t,ip);const i=VE(e),s=t._getSettings(),o={...s,emulatorOptions:t._getEmulatorOptions()},a=`${e}:${n}`;i&&gw(`https://${a}`),s.host!==$y&&s.host!==a&&Sn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const c={...s,host:a,ssl:i,emulatorOptions:r};if(!yu(c,o)&&(t._setSettings(c),r.mockUserToken)){let h,p;if(typeof r.mockUserToken=="string")h=r.mockUserToken,p=Dt.MOCK_USER;else{h=lw(r.mockUserToken,(B=t._app)==null?void 0:B.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new re(z.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new Dt(g)}t._authCredentials=new y2(new qy(h,p))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cc{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new cc(this.firestore,e,this._query)}}class lt{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ya(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new lt(this.firestore,e,this._key)}toJSON(){return{type:lt._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(ka(n,lt._jsonSchema))return new lt(e,r||null,new ce(Se.fromString(n.referencePath)))}}lt._jsonSchemaVersion="firestore/documentReference/1.0",lt._jsonSchema={type:Ze("string",lt._jsonSchemaVersion),referencePath:Ze("string")};class ya extends cc{constructor(e,n,r){super(e,n,Xd(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new lt(this.firestore,null,new ce(e))}withConverter(e){return new ya(this.firestore,e,this._path)}}function Zm(t,e,...n){if(t=aa(t),arguments.length===1&&(e=qd.newId()),cb("doc","path",e),t instanceof ip){const r=Se.fromString(e,...n);return _m(r),new lt(t,null,new ce(r))}{if(!(t instanceof lt||t instanceof ya))throw new re(z.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Se.fromString(e,...n));return _m(r),new lt(t.firestore,t instanceof ya?t.converter:null,new ce(r))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kt{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Kt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ka(e,Kt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Kt(e.vectorValues);throw new re(z.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Kt._jsonSchemaVersion="firestore/vectorValue/1.0",Kt._jsonSchema={type:Ze("string",Kt._jsonSchemaVersion),vectorValues:Ze("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q2=/^__.*__$/;class K2{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new Oi(e,this.data,this.fieldMask,n,this.fieldTransforms):new Oa(e,this.data,n,this.fieldTransforms)}}function Xy(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ue(40011,{dataSource:t})}}class sp{constructor(e,n,r,i,s,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.validatePath(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new sp({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){var i;const n=(i=this.path)==null?void 0:i.child(e),r=this.contextWith({path:n,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){var i;const n=(i=this.path)==null?void 0:i.child(e),r=this.contextWith({path:n,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Nu(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(Xy(this.dataSource)&&q2.test(e))throw this.createError('Document fields cannot begin and end with "__"')}}class W2{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||lc(e)}createContext(e,n,r,i=!1){return new sp({dataSource:e,methodName:n,targetDoc:r,path:on.emptyPath(),arrayElement:!1,hasConverter:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Q2(t){const e=t._freezeSettings(),n=lc(t._databaseId);return new W2(t._databaseId,!!e.ignoreUndefinedProperties,n)}function Y2(t,e,n,r,i,s={}){const o=t.createContext(s.merge||s.mergeFields?2:0,e,n,i);nx("Data must be an object, but it was:",o,r);const a=Zy(r,o);let c,B;if(s.merge)c=new _n(o.fieldMask),B=o.fieldTransforms;else if(s.mergeFields){const h=[];for(const p of s.mergeFields){const g=Bc(e,p,n);if(!o.contains(g))throw new re(z.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);Z2(h,g)||h.push(g)}c=new _n(h),B=o.fieldTransforms.filter(p=>c.covers(p.field))}else c=null,B=o.fieldTransforms;return new K2(new tn(a),c,B)}function xa(t,e,n){if(tx(t=aa(t)))return nx("Unsupported field value:",e,t),Zy(t,e);if(t instanceof Jy)return function(i,s){if(!Xy(s.dataSource))throw s.createError(`${i._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${i._methodName}() is not currently supported inside arrays`);const o=i._toFieldTransform(s);o&&s.fieldTransforms.push(o)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return function(i,s){const o=[];let a=0;for(const c of i){let B=xa(c,s.childContextForArray(a));B==null&&(B={nullValue:"NULL_VALUE"}),o.push(B),a++}return{arrayValue:{values:o}}}(t,e)}return function(i,s,o){if((i=aa(i))===null)return{nullValue:"NULL_VALUE"};if(typeof i=="number")return Yd(s.serializer,i);if(typeof i=="boolean")return{booleanValue:i};if(typeof i=="string")return{stringValue:i};if(i instanceof Date){const a=Te.fromDate(i);return{timestampValue:Ho(s.serializer,a)}}if(i instanceof Te){const a=new Te(i.seconds,1e3*Math.floor(i.nanoseconds/1e3));return{timestampValue:Ho(s.serializer,a)}}if(ex(i)){const a=Te.fromInstant(i),c=new Te(a.seconds,1e3*Math.floor(a.nanoseconds/1e3));return{timestampValue:Ho(s.serializer,c)}}if(i instanceof Un)return{geoPointValue:{latitude:i.latitude,longitude:i.longitude}};if(i instanceof pn)return{bytesValue:Ly(s.serializer,i._byteString)};if(i instanceof lt){const a=s.databaseId,c=i.firestore._databaseId;if(!c.isEqual(a))throw s.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:np(i.firestore._databaseId||s.databaseId,i._key.path)}}if(i instanceof Kt)return function(c,B){const h=c instanceof Kt?c.toArray():c;return{mapValue:{fields:{[By]:{stringValue:hy},[da]:{arrayValue:{values:h.map(g=>{if(typeof g!="number")throw B.createError("VectorValues must only contain numeric values.");return rc(B.serializer,g)})}}}}}}(i,s);if(Uy(i))return i._toProto(s.serializer);throw s.createError(`Unsupported field value: ${Kd(i)}`)}(t,e)}function Zy(t,e){const n={};return sy(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Li(t,(r,i)=>{const s=xa(i,e.childContextForField(r));s!=null&&(n[r]=s)}),{mapValue:{fields:n}}}function ex(t){if(typeof t!="object"||t===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&t instanceof Temporal.Instant)return!0;const e=t;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.t=="bigint"}function tx(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Te||t instanceof Un||t instanceof pn||t instanceof lt||t instanceof Jy||t instanceof Kt||ex(t)||Uy(t))}function nx(t,e,n){if(!tx(n)||!Pa(n)){const r=Kd(n);throw r==="an object"?e.createError(t+" a custom object"):e.createError(t+" "+r)}}function Bc(t,e,n){if((e=aa(e))instanceof rp)return e._internalPath;if(typeof e=="string")return X2(t,e);throw Nu("Field path arguments must be of type string or ",t,!1,void 0,n)}const $2=new RegExp("[~\\*/\\[\\]]");function X2(t,e,n){if(e.search($2)>=0)throw Nu(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new rp(...e.split("."))._internalPath}catch{throw Nu(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Nu(t,e,n,r,i){const s=r&&!r.isEmpty(),o=i!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(s||o)&&(c+=" (found",s&&(c+=` in field ${r}`),o&&(c+=` in document ${i}`),c+=")"),new re(z.INVALID_ARGUMENT,a+t+c)}function Z2(t,e){return t.some(n=>n.isEqual(e))}function eT(t){return typeof t._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tt{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,n){const r=tn.empty();for(const i in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(i)){const s=this.optionDefinitions[i];if(i in e){const o=e[i];let a;s.nestedOptions&&Pa(o)?a={mapValue:{fields:new Tt(s.nestedOptions).getOptionsProto(n,o)}}:o&&(a=xa(o,n)??void 0),a&&r.set(on.fromServerFormat(s.serverName),a)}}return r}getOptionsProto(e,n,r){const i=this._getKnownOptions(n,e);if(r){const s=new Map(ub(r,(o,a)=>[on.fromServerFormat(a),o!==void 0?xa(o,e):null]));i.setAll(s)}return i.value.mapValue.fields??{}}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tT(t){return typeof t=="object"&&t!==null&&!!("nullValue"in t&&(t.nullValue===null||t.nullValue==="NULL_VALUE")||"booleanValue"in t&&(t.booleanValue===null||typeof t.booleanValue=="boolean")||"integerValue"in t&&(t.integerValue===null||typeof t.integerValue=="number"||typeof t.integerValue=="string")||"doubleValue"in t&&(t.doubleValue===null||typeof t.doubleValue=="number")||"timestampValue"in t&&(t.timestampValue===null||function(n){return typeof n=="object"&&n!==null&&"seconds"in n&&(n.seconds===null||typeof n.seconds=="number"||typeof n.seconds=="string")&&"nanos"in n&&(n.nanos===null||typeof n.nanos=="number")}(t.timestampValue))||"stringValue"in t&&(t.stringValue===null||typeof t.stringValue=="string")||"bytesValue"in t&&(t.bytesValue===null||t.bytesValue instanceof Uint8Array)||"referenceValue"in t&&(t.referenceValue===null||typeof t.referenceValue=="string")||"geoPointValue"in t&&(t.geoPointValue===null||function(n){return typeof n=="object"&&n!==null&&"latitude"in n&&(n.latitude===null||typeof n.latitude=="number")&&"longitude"in n&&(n.longitude===null||typeof n.longitude=="number")}(t.geoPointValue))||"arrayValue"in t&&(t.arrayValue===null||function(n){return typeof n=="object"&&n!==null&&!(!("values"in n)||n.values!==null&&!Array.isArray(n.values))}(t.arrayValue))||"mapValue"in t&&(t.mapValue===null||function(n){return typeof n=="object"&&n!==null&&!(!("fields"in n)||n.fields!==null&&!Pa(n.fields))}(t.mapValue))||"fieldReferenceValue"in t&&(t.fieldReferenceValue===null||typeof t.fieldReferenceValue=="string")||"functionValue"in t&&(t.functionValue===null||function(n){return typeof n=="object"&&n!==null&&!(!("name"in n)||n.name!==null&&typeof n.name!="string"||!("args"in n)||n.args!==null&&!Array.isArray(n.args))}(t.functionValue))||"pipelineValue"in t&&(t.pipelineValue===null||function(n){return typeof n=="object"&&n!==null&&!(!("stages"in n)||n.stages!==null&&!Array.isArray(n.stages))}(t.pipelineValue)))}function nT(t){return new Kt(t)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $(t){let e;return t instanceof Vi?t:(e=Pa(t)?lT(t):t instanceof Array?uT(t):rx(t,void 0),e)}function DB(t){if(t instanceof Vi)return t;if(t instanceof Kt)return va(t);if(Array.isArray(t))return va(nT(t));throw new Error("Unsupported value: "+typeof t)}function op(t){return gb(t)?sT(t):$(t)}class Vi{constructor(){this._protoValueType="ProtoValue"}add(e){return new V("add",[this,$(e)],"add")}asBoolean(){if(this instanceof Yr)return this;if(this instanceof Hs)return new sx(this);if(this instanceof Ma)return new aT(this);if(this instanceof V)return new ix(this);throw new re("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new V("subtract",[this,$(e)],"subtract")}multiply(e){return new V("multiply",[this,$(e)],"multiply")}divide(e){return new V("divide",[this,$(e)],"divide")}mod(e){return new V("mod",[this,$(e)],"mod")}equal(e){return new V("equal",[this,$(e)],"equal").asBoolean()}notEqual(e){return new V("not_equal",[this,$(e)],"notEqual").asBoolean()}lessThan(e){return new V("less_than",[this,$(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new V("less_than_or_equal",[this,$(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new V("greater_than",[this,$(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new V("greater_than_or_equal",[this,$(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...n){const r=[e,...n].map(i=>$(i));return new V("array_concat",[this,...r],"arrayConcat")}arrayContains(e){return new V("array_contains",[this,$(e)],"arrayContains").asBoolean()}arrayContainsAll(e){const n=Array.isArray(e)?new _o(e.map($),"arrayContainsAll"):e;return new V("array_contains_all",[this,n],"arrayContainsAll").asBoolean()}arrayContainsAny(e){const n=Array.isArray(e)?new _o(e.map($),"arrayContainsAny"):e;return new V("array_contains_any",[this,n],"arrayContainsAny").asBoolean()}arrayReverse(){return new V("array_reverse",[this])}arrayLength(){return new V("array_length",[this],"arrayLength")}equalAny(e){const n=Array.isArray(e)?new _o(e.map($),"equalAny"):e;return new V("equal_any",[this,n],"equalAny").asBoolean()}notEqualAny(e){const n=Array.isArray(e)?new _o(e.map($),"notEqualAny"):e;return new V("not_equal_any",[this,n],"notEqualAny").asBoolean()}exists(){return new V("exists",[this],"exists").asBoolean()}charLength(){return new V("char_length",[this],"charLength")}like(e){return new V("like",[this,$(e)],"like").asBoolean()}regexContains(e){return new V("regex_contains",[this,$(e)],"regexContains").asBoolean()}regexFind(e){return new V("regex_find",[this,$(e)],"regexFind")}regexFindAll(e){return new V("regex_find_all",[this,$(e)],"regexFindAll")}regexMatch(e){return new V("regex_match",[this,$(e)],"regexMatch").asBoolean()}stringContains(e){return new V("string_contains",[this,$(e)],"stringContains").asBoolean()}startsWith(e){return new V("starts_with",[this,$(e)],"startsWith").asBoolean()}endsWith(e){return new V("ends_with",[this,$(e)],"endsWith").asBoolean()}toLower(){return new V("to_lower",[this],"toLower")}toUpper(){return new V("to_upper",[this],"toUpper")}trim(e){const n=[this];return e&&n.push($(e)),new V("trim",n,"trim")}ltrim(e){const n=[this];return e&&n.push($(e)),new V("ltrim",n,"ltrim")}rtrim(e){const n=[this];return e&&n.push($(e)),new V("rtrim",n,"rtrim")}type(){return new V("type",[this])}isType(e){return new V("is_type",[this,va(e)],"isType").asBoolean()}stringConcat(e,...n){const r=[e,...n].map($);return new V("string_concat",[this,...r],"stringConcat")}stringIndexOf(e){return new V("string_index_of",[this,$(e)],"stringIndexOf")}stringRepeat(e){return new V("string_repeat",[this,$(e)],"stringRepeat")}stringReplaceAll(e,n){return new V("string_replace_all",[this,$(e),$(n)],"stringReplaceAll")}stringReplaceOne(e,n){return new V("string_replace_one",[this,$(e),$(n)],"stringReplaceOne")}concat(e,...n){const r=[e,...n].map($);return new V("concat",[this,...r],"concat")}reverse(){return new V("reverse",[this],"reverse")}arrayFilter(e,n){return new V("array_filter",[this,$(e),n],"arrayFilter")}arrayTransform(e,n){return new V("array_transform",[this,$(e),n],"arrayTransform")}arrayTransformWithIndex(e,n,r){return new V("array_transform",[this,$(e),$(n),r],"arrayTransformWithIndex")}arraySlice(e,n){const r=[this,$(e)];return n!==void 0&&r.push($(n)),new V("array_slice",r,"arraySlice")}arrayFirst(){return new V("array_first",[this],"arrayFirst")}arrayFirstN(e){return new V("array_first_n",[this,$(e)],"arrayFirstN")}arrayLast(){return new V("array_last",[this],"arrayLast")}arrayLastN(e){return new V("array_last_n",[this,$(e)],"arrayLastN")}arrayMaximum(){return new V("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new V("maximum_n",[this,$(e)],"arrayMaximumN")}arrayMinimum(){return new V("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new V("minimum_n",[this,$(e)],"arrayMinimumN")}arrayIndexOf(e){return new V("array_index_of",[this,$(e),$("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new V("array_index_of",[this,$(e),$("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new V("array_index_of_all",[this,$(e)],"arrayIndexOfAll")}byteLength(){return new V("byte_length",[this],"byteLength")}ceil(){return new V("ceil",[this])}floor(){return new V("floor",[this])}abs(){return new V("abs",[this])}exp(){return new V("exp",[this])}mapGet(e){return new V("map_get",[this,va(e)],"mapGet")}mapSet(e,n,...r){const i=[this,$(e),$(n),...r.map($)];return new V("map_set",i,"mapSet")}mapKeys(){return new V("map_keys",[this],"mapKeys")}mapValues(){return new V("map_values",[this],"mapValues")}mapEntries(){return new V("map_entries",[this],"mapEntries")}getField(e){return new V("get_field",[this,$(e)],"get_field")}count(){return Zt._create("count",[this],"count")}sum(){return Zt._create("sum",[this],"sum")}average(){return Zt._create("average",[this],"average")}minimum(){return Zt._create("minimum",[this],"minimum")}maximum(){return Zt._create("maximum",[this],"maximum")}first(){return Zt._create("first",[this],"first")}last(){return Zt._create("last",[this],"last")}arrayAgg(){return Zt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Zt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Zt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...n){const r=[e,...n];return new V("maximum",[this,...r.map($)],"logicalMaximum")}logicalMinimum(e,...n){const r=[e,...n];return new V("minimum",[this,...r.map($)],"minimum")}vectorLength(){return new V("vector_length",[this],"vectorLength")}cosineDistance(e){return new V("cosine_distance",[this,DB(e)],"cosineDistance")}dotProduct(e){return new V("dot_product",[this,DB(e)],"dotProduct")}euclideanDistance(e){return new V("euclidean_distance",[this,DB(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new V("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new V("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new V("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new V("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new V("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new V("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,n){return new V("timestamp_add",[this,$(e),$(n)],"timestampAdd")}timestampSubtract(e,n){return new V("timestamp_subtract",[this,$(e),$(n)],"timestampSubtract")}timestampDiff(e,n){return new V("timestamp_diff",[this,op(e),$(n)],"timestampDiff")}timestampExtract(e,n){const r=[this,$(e)];return n&&r.push($(n)),new V("timestamp_extract",r,"timestampExtract")}documentId(){return new V("document_id",[this],"documentId")}parent(){return new V("parent",[this],"parent")}substring(e,n){const r=$(e);return new V("substring",n===void 0?[this,r]:[this,r,$(n)],"substring")}arrayGet(e){return new V("array_get",[this,$(e)],"arrayGet")}isError(){return new V("is_error",[this],"isError").asBoolean()}ifError(e){const n=new V("if_error",[this,$(e)],"ifError");return e instanceof Yr?n.asBoolean():n}isAbsent(){return new V("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new V("map_remove",[this,$(e)],"mapRemove")}mapMerge(e,...n){const r=$(e),i=n.map($);return new V("map_merge",[this,r,...i],"mapMerge")}pow(e){return new V("pow",[this,$(e)])}trunc(e){return e===void 0?new V("trunc",[this]):new V("trunc",[this,$(e)],"trunc")}round(e){return e===void 0?new V("round",[this]):new V("round",[this,$(e)],"round")}collectionId(){return new V("collection_id",[this])}length(){return new V("length",[this])}ln(){return new V("ln",[this])}sqrt(){return new V("sqrt",[this])}stringReverse(){return new V("string_reverse",[this])}ifAbsent(e){return new V("if_absent",[this,$(e)],"ifAbsent")}ifNull(e){return new V("if_null",[this,$(e)],"ifNull")}coalesce(e,...n){return new V("coalesce",[this,$(e),...n.map($)],"coalesce")}join(e){return new V("join",[this,$(e)],"join")}log10(){return new V("log10",[this])}arraySum(){return new V("sum",[this])}split(e){return new V("split",[this,$(e)])}timestampTruncate(e,n){const r=[this,$(e)];return n&&r.push($(n)),new V("timestamp_trunc",r)}ascending(){return cT(this)}descending(){return BT(this)}as(e){return new iT(this,e,"as")}}class Zt{constructor(e,n){this.name=e,this.params=n,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,n,r){const i=new Zt(e,n);return i._methodName=r,i}as(e){return new rT(this,e,"as")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(n=>n._readUserData(e))}}class rT{constructor(e,n,r){this.aggregate=e,this.alias=n,this._methodName=r}_readUserData(e){this.aggregate._readUserData(e)}}class iT{constructor(e,n,r){this.expr=e,this.alias=n,this._methodName=r,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}}class _o extends Vi{constructor(e,n){super(),this.cr=e,this._methodName=n,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.cr.map(n=>n._toProto(e))}}}_readUserData(e){this.cr.forEach(n=>n._readUserData(e))}}class Ma extends Vi{constructor(e,n){super(),this.fieldPath=e,this._methodName=n,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new V("geo_distance",[this,$(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}}function sT(t){return oT(t,"field")}function oT(t,e){return new Ma(typeof t=="string"?Ss===t?C2()._internalPath:Bc("field",t):t._internalPath,e)}class Hs extends Vi{constructor(e,n){super(),this.value=e,this._methodName=n,this.expressionType="Constant"}static _fromProto(e){const n=new Hs(e,void 0);return n._protoValue=e,n}_toProto(e){return oe(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,tT(this._protoValue)||(this._protoValue=xa(this.value,e))}}function va(t,e){return rx(t,"constant")}function rx(t,e){const n=new Hs(t,e);return typeof t=="boolean"?new sx(n):n}class V extends Vi{constructor(e,n,r,i){super(),this.name=e,this.params=n,this.expressionType="Function",this._optionsProto=void 0,r!==void 0&&(this._methodName=r),i!==void 0&&(this._options=i)}get _optionsUtil(){return new Tt({})}_toProto(e){const n={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this._optionsProto&&(n.functionValue.options=this._optionsProto),n}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(n=>n._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}}class Yr extends Vi{get _methodName(){return this._expr._methodName}countIf(){return Zt._create("count_if",[this],"countIf")}not(){return new V("not",[this],"not").asBoolean()}conditional(e,n){return new V("conditional",[this,e,n],"conditional")}ifError(e){const n=$(e),r=new V("if_error",[this,n],"ifError");return n instanceof Yr?r.asBoolean():r}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}}class ix extends Yr{constructor(e){super(),this._expr=e,this.expressionType="Function"}}class sx extends Yr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}}class aT extends Yr{constructor(e){super(),this._expr=e,this.expressionType="Field"}}function lT(t,e){const n=[];for(const r in t)if(Object.prototype.hasOwnProperty.call(t,r)){const i=t[r];n.push(va(r)),n.push($(i))}return new V("map",n,"map")}function uT(t){return function(n,r){return new V("array",n.map(i=>$(i)),r)}(t,"array")}function cT(t){return new ox(op(t),"ascending","ascending")}function BT(t){return new ox(op(t),"descending","descending")}class ox{constructor(e,n,r){this.expr=e,this.direction=n,this._methodName=r,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:zy(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cn{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}}class ax extends cn{get _name(){return"add_fields"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.fields)]}}_readUserData(e){super._readUserData(e),$r(this.fields,e)}}class lx extends cn{get _name(){return"aggregate"}get _optionsUtil(){return new Tt({})}constructor(e,n,r){super(r),this.groups=e,this.accumulators=n}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.accumulators),Ea(e,this.groups)]}}_readUserData(e){super._readUserData(e),$r(this.groups,e),$r(this.accumulators,e)}}class ux extends cn{get _name(){return"distinct"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.groups)]}}_readUserData(e){super._readUserData(e),$r(this.groups,e)}}class hc extends cn{get _name(){return"collection"}get _optionsUtil(){return new Tt({forceIndex:{serverName:"force_index"}})}constructor(e,n){super(n),this.hr=e.startsWith("/")?e:"/"+e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.hr}]}}_readUserData(e){super._readUserData(e)}}class dc extends cn{get _name(){return"collection_group"}get _optionsUtil(){return new Tt({forceIndex:{serverName:"force_index"}})}constructor(e,n){super(n),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}}class ap extends cn{get _name(){return"database"}get _optionsUtil(){return new Tt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}}class lp extends cn{get _name(){return"documents"}get _optionsUtil(){return new Tt({})}constructor(e,n){if(super(n),!e||e.length===0)throw new re(z.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");const r=e.map(s=>s.startsWith("/")?s:"/"+s),i=new Set(r);if(i.size!==r.length)throw new re(z.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.Tr=r,this.Pr=i}_toProto(e){return{...super._toProto(e),args:this.Tr.map(n=>({referenceValue:n}))}}_readUserData(e){super._readUserData(e)}}class up extends cn{get _name(){return"where"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),$r(this.condition,e)}}class Da extends cn{get _name(){return"limit"}get _optionsUtil(){return new Tt({})}constructor(e,n){oe(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(n),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Yd(e,this.limit)]}}}class eC extends cn{get _name(){return"offset"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Yd(e,this.offset)]}}}class hT extends cn{get _name(){return"select"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.selections)]}}_readUserData(e){super._readUserData(e),$r(this.selections,e)}}class cp extends cn{get _name(){return"sort"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(n=>n._toProto(e))}}_readUserData(e){super._readUserData(e),$r(this.orderings,e)}}class Bp extends cn{get _name(){return"replace_with"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),zy(Bp.Ir)]}}_readUserData(e){super._readUserData(e),$r(this.map,e)}}Bp.Ir="full_replace";function $r(t,e){return eT(t)?t._readUserData(e):Array.isArray(t)?t.forEach(n=>n._readUserData(e)):t instanceof Map?t.forEach(n=>n._readUserData(e)):Object.values(t).forEach(n=>n._readUserData(e)),t}// Copyright 2024 Google LLC* @license
class Gt{constructor(e,n,r){this.serializer=e,this.stages=n,this.listenOptions=r,this.isCorePipeline=!0}getPipelineCollection(){return pc(this)}getPipelineCollectionGroup(){return hp(this)}getPipelineCollectionId(){return dT(this)}getPipelineDocuments(){return Mh(this)}getPipelineFlavor(){return function(n){let r="exact";return n.stages.forEach((i,s)=>{i._name!==ux.name&&i._name!==lx.name||(r="keyless"),i._name===hT.name&&r==="exact"&&(r="augmented"),i._name===ax.name&&s<n.stages.length-1&&r==="exact"&&(r="augmented")}),r}(this)}getPipelineSourceType(){return Hr(this)}}function Hr(t){const e=t.stages[0];return e instanceof hc||e instanceof dc||e instanceof ap||e instanceof lp?e._name:"unknown"}function pc(t){if(Hr(t)==="collection")return t.stages[0].hr}function hp(t){if(Hr(t)==="collection_group")return t.stages[0].collectionId}function dT(t){switch(Hr(t)){case"collection":return Se.fromString(pc(t)).lastSegment();case"collection_group":return hp(t);default:return}}function Mh(t){if(Hr(t)==="documents")return t.stages[0].Tr}class F{constructor(e,n){this.type=e,this.value=n}static mr(){return new F("ERROR",void 0)}static pr(){return new F("UNSET",void 0)}static gr(){return new F("NULL",As)}static newValue(e){return rn(e)?new F("NULL",As):function(r){return!!r&&"booleanValue"in r}(e)?new F("BOOLEAN",e):On(e)?new F("INT",e):Ei(e)?new F("DOUBLE",e):function(r){return!!r&&"timestampValue"in r&&!!r.timestampValue}(e)?new F("TIMESTAMP",e):function(r){return!!r&&"stringValue"in r}(e)?new F("STRING",e):function(r){return!!r&&"bytesValue"in r}(e)?new F("BYTES",e):e.referenceValue?new F("REFERENCE",e):e.geoPointValue?new F("GEO_POINT",e):Ns(e)?new F("ARRAY",e):_u(e)?new F("VECTOR",e):Di(e)?new F("MAP",e):new F("ERROR",void 0)}yr(){return this.type==="ERROR"||this.type==="UNSET"}wr(){return this.type==="NULL"}}function Uo(t){if(!t.yr())return t.value}function cx(t){return t instanceof Yr?t._expr:t}function Be(t){if((t=cx(t))instanceof Ma)return new pT(t);if(t instanceof Hs)return new fT(t);if(t instanceof _o)return new gT(t);if(t instanceof V){if(t.name==="add")return new ET(t);if(t.name==="subtract")return new yT(t);if(t.name==="multiply")return new xT(t);if(t.name==="divide")return new vT(t);if(t.name==="mod")return new DT(t);if(t.name==="and")return new wT(t);if(t.name==="equal")return new LT(t);if(t.name==="not_equal")return new OT(t);if(t.name==="less_than")return new jT(t);if(t.name==="less_than_or_equal")return new VT(t);if(t.name==="greater_than")return new MT(t);if(t.name==="greater_than_or_equal")return new GT(t);if(t.name==="array_concat")return new HT(t);if(t.name==="array_reverse")return new UT(t);if(t.name==="array_contains")return new zT(t);if(t.name==="array_contains_all")return new JT(t);if(t.name==="array_contains_any")return new qT(t);if(t.name==="array_length")return new KT(t);if(t.name==="array_element")return new WT(t);if(t.name==="equal_any")return new Bx(t);if(t.name==="not_equal_any")return new bT(t);if(t.name==="is_nan")return new TT(t);if(t.name==="is_not_nan")return new IT(t);if(t.name==="is_null")return new ST(t);if(t.name==="is_not_null")return new FT(t);if(t.name==="is_error")return new AT(t);if(t.name==="exists")return new RT(t);if(t.name==="not")return new fc(t);if(t.name==="or")return new _T(t);if(t.name==="xor")return new dp(t);if(t.name==="conditional")return new NT(t);if(t.name==="maximum")return new PT(t);if(t.name==="minimum")return new kT(t);if(t.name==="reverse")return new QT(t);if(t.name==="replace_first")return new YT(t);if(t.name==="replace_all")return new $T(t);if(t.name==="char_length")return new XT(t);if(t.name==="byte_length")return new ZT(t);if(t.name==="like")return new eI(t);if(t.name==="regex_contains")return new tI(t);if(t.name==="regex_match")return new nI(t);if(t.name==="string_contains")return new rI(t);if(t.name==="starts_with")return new iI(t);if(t.name==="ends_with")return new sI(t);if(t.name==="to_lower")return new oI(t);if(t.name==="to_upper")return new aI(t);if(t.name==="trim")return new lI(t);if(t.name==="string_concat")return new uI(t);if(t.name==="map_get")return new cI(t);if(t.name==="cosine_distance")return new BI(t);if(t.name==="dot_product")return new hI(t);if(t.name==="euclidean_distance")return new dI(t);if(t.name==="vector_length")return new pI(t);if(t.name==="unix_micros_to_timestamp")return new EI(t);if(t.name==="timestamp_to_unix_micros")return new vI(t);if(t.name==="unix_millis_to_timestamp")return new yI(t);if(t.name==="timestamp_to_unix_millis")return new DI(t);if(t.name==="unix_seconds_to_timestamp")return new xI(t);if(t.name==="timestamp_to_unix_seconds")return new wI(t);if(t.name==="timestamp_add")return new _I(t);if(t.name==="timestamp_subtract")return new bI(t)}throw new Error(`Unknown Expr : ${t}`)}class pT{constructor(e){this.expr=e}evaluate(e,n){if(this.expr.fieldName===Ss)return F.newValue({referenceValue:Ru(e.serializer,n.key)});if(this.expr.fieldName==="__update_time__")return F.newValue({timestampValue:Kl(e.serializer,n.version)});if(this.expr.fieldName==="__create_time__")return F.newValue({timestampValue:Kl(e.serializer,n.createTime)});const r=n.data.field(this.expr._fieldPath);return r?tc(r)?F.newValue(function(s,o){if(s.serverTimestampBehavior==="estimate")return{timestampValue:Kl(s.serializer,he.fromTimestamp(Fs(o)))};if(s.serverTimestampBehavior==="previous"){const a=La(o);if(a)return a}return{nullValue:"NULL_VALUE"}}(e,r)):F.newValue(r):F.pr()}}class fT{constructor(e){this.expr=e}evaluate(e,n){return F.newValue(this.expr._getValue())}}class gT{constructor(e){this.expr=e}evaluate(e,n){const r=this.expr.cr.map(i=>Be(i).evaluate(e,n));return r.some(i=>i.yr())?F.mr():F.newValue({arrayValue:{values:r.map(i=>i.value)}})}}function Ct(t){return Ei(t)?Number(t.doubleValue):Number(t.integerValue)}function Jn(t){return BigInt(t.integerValue)}const mT=BigInt("0x7fffffffffffffff"),CT=-BigInt("0x8000000000000000");class Ga{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length>=2,24778);const r=Be(this.expr.params[0]).evaluate(e,n),i=Be(this.expr.params[1]).evaluate(e,n);let s=this.br(r,i);for(const o of this.expr.params.slice(2)){const a=Be(o).evaluate(e,n);s=this.br(s,a)}return s}br(e,n){if(e.yr()||n.yr())return F.mr();if(e.wr()||n.wr())return F.gr();const r=e.value,i=n.value;if(!Ei(r)&&!On(r)||!Ei(i)&&!On(i))return F.mr();if(Ei(r)||Ei(i)){const s=this.Sr(r,i);return s?F.newValue(s):F.mr()}if(On(r)&&On(i)){const s=this.vr(r,i);return s===void 0?F.mr():typeof s=="number"?F.newValue({doubleValue:s}):s<CT||s>mT?F.mr():F.newValue({integerValue:`${s}`})}return F.mr()}}function cr(t,e){return nt(t)!==nt(e)?"TYPE_MISMATCH":Yt(t)||Yt(e)?"NOT_EQ":rn(t)&&rn(e)?"EQ":rn(t)||rn(e)?"NULL":Ns(t)&&Ns(e)?function(r,i){var o,a,c;if(((o=r.values)==null?void 0:o.length)!==((a=i.values)==null?void 0:a.length))return"NOT_EQ";let s=!1;for(let B=0;B<(((c=r.values)==null?void 0:c.length)??0);B++){const h=r.values[B],p=i.values[B];switch(cr(h,p)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":s=!0;break;default:ue(44609,{Dr:h,Cr:p})}}return s?"NULL":"EQ"}(t.arrayValue,e.arrayValue):_u(t)&&_u(e)||Di(t)&&Di(e)?function(r,i){const s=r.fields||{},o=i.fields||{};if(Du(s)!==Du(o))return"NOT_EQ";let a=!1;for(const c in s)if(s.hasOwnProperty(c)){if(o[c]===void 0)return"NOT_EQ";switch(cr(s[c],o[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":a=!0}}return a?"NULL":"EQ"}(t.mapValue,e.mapValue):function(r,i){return En(r,i,{u:!1,i:!0,o:!0})}(t,e)?"EQ":"NOT_EQ"}class ET extends Ga{vr(e,n){return Jn(e)+Jn(n)}Sr(e,n){return{doubleValue:Ct(e)+Ct(n)}}}class yT extends Ga{constructor(e){super(e),this.expr=e}vr(e,n){return Jn(e)-Jn(n)}Sr(e,n){return{doubleValue:Ct(e)-Ct(n)}}}class xT extends Ga{constructor(e){super(e),this.expr=e}vr(e,n){return Jn(e)*Jn(n)}Sr(e,n){return{doubleValue:Ct(e)*Ct(n)}}}class vT extends Ga{constructor(e){super(e),this.expr=e}vr(e,n){const r=Jn(n);if(r!==BigInt(0))return Jn(e)/r}Sr(e,n){const r=Ct(n);return r===0?{doubleValue:ha(r)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:Ct(e)/r}}}class DT extends Ga{constructor(e){super(e),this.expr=e}vr(e,n){const r=Jn(n);if(r!==BigInt(0))return Jn(e)%r}Sr(e,n){const r=Ct(n);if(r!==0)return{doubleValue:Ct(e)%r}}}class wT{constructor(e){this.expr=e}evaluate(e,n){var s;let r=!1,i=!1;for(const o of this.expr.params){const a=Be(o).evaluate(e,n);switch(a.type){case"BOOLEAN":if(!((s=a.value)!=null&&s.booleanValue))return F.newValue(ht);break;case"NULL":i=!0;break;default:r=!0}}return r?F.mr():i?F.gr():F.newValue(Wt)}}class fc{constructor(e){this.expr=e}evaluate(e,n){var i;oe(this.expr.params.length===1,9634);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"BOOLEAN":return F.newValue({booleanValue:!((i=r.value)!=null&&i.booleanValue)});case"NULL":return F.gr();default:return F.mr()}}}class _T{constructor(e){this.expr=e}evaluate(e,n){var s;let r=!1,i=!1;for(const o of this.expr.params){const a=Be(o).evaluate(e,n);switch(a.type){case"BOOLEAN":if((s=a.value)!=null&&s.booleanValue)return F.newValue(Wt);break;case"NULL":i=!0;break;default:r=!0}}return r?F.mr():i?F.gr():F.newValue(ht)}}class dp{constructor(e){this.expr=e}evaluate(e,n){var s;let r=!1,i=!1;for(const o of this.expr.params){const a=Be(o).evaluate(e,n);switch(a.type){case"BOOLEAN":r=dp.xor(r,!!((s=a.value)!=null&&s.booleanValue));break;case"NULL":i=!0;break;default:return F.mr()}}return i?F.gr():F.newValue({booleanValue:r})}static xor(e,n){return(e||n)&&!(e&&n)}}class Bx{constructor(e){this.expr=e}evaluate(e,n){var o,a;oe(this.expr.params.length===2,55094);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"NULL":r=!0;break;case"ERROR":case"UNSET":return F.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return F.mr()}if(r)return F.gr();for(const c of((a=(o=s.value)==null?void 0:o.arrayValue)==null?void 0:a.values)??[])switch(rn(i.value)&&rn(c)?"EQ":cr(i.value,c)){case"EQ":return F.newValue(Wt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:ue(44608,{value:i.value,candidate:c})}return r?F.gr():F.newValue(ht)}}class bT{constructor(e){this.expr=e}evaluate(e,n){return new fc(new V("not",[new V("equal_any",this.expr.params)])).evaluate(e,n)}}class TT{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===1,23322);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"INT":return F.newValue(ht);case"DOUBLE":return F.newValue({booleanValue:isNaN(Ct(r.value))});case"NULL":return F.gr();default:return F.mr()}}}class IT{constructor(e){this.expr=e}evaluate(e,n){return oe(this.expr.params.length===1,50406),new fc(new V("not",[new V("is_nan",this.expr.params)])).evaluate(e,n)}}class ST{constructor(e){this.expr=e}evaluate(e,n){switch(oe(this.expr.params.length===1,23123),Be(this.expr.params[0]).evaluate(e,n).type){case"NULL":return F.newValue(Wt);case"UNSET":case"ERROR":return F.mr();default:return F.newValue(ht)}}}class FT{constructor(e){this.expr=e}evaluate(e,n){return oe(this.expr.params.length===1,23167),new fc(new V("not",[new V("is_null",this.expr.params)])).evaluate(e,n)}}class AT{constructor(e){this.expr=e}evaluate(e,n){return oe(this.expr.params.length===1,5228),Be(this.expr.params[0]).evaluate(e,n).type==="ERROR"?F.newValue(Wt):F.newValue(ht)}}class RT{constructor(e){this.expr=e}evaluate(e,n){switch(oe(this.expr.params.length===1,6877),Be(this.expr.params[0]).evaluate(e,n).type){case"ERROR":return F.mr();case"UNSET":return F.newValue(ht);default:return F.newValue(Wt)}}}class NT{constructor(e){this.expr=e}evaluate(e,n){var i;oe(this.expr.params.length===3,11706);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"BOOLEAN":return(i=r.value)!=null&&i.booleanValue?Be(this.expr.params[1]).evaluate(e,n):Be(this.expr.params[2]).evaluate(e,n);case"NULL":return Be(this.expr.params[2]).evaluate(e,n);default:return F.mr()}}}class PT{constructor(e){this.expr=e}evaluate(e,n){const r=this.expr.params.map(s=>Be(s).evaluate(e,n));let i;for(const s of r)switch(s.type){case"ERROR":case"UNSET":case"NULL":continue;default:i=i===void 0||Qt(s.value,i.value)>0?s:i}return i===void 0?F.gr():i}}class kT{constructor(e){this.expr=e}evaluate(e,n){const r=this.expr.params.map(s=>Be(s).evaluate(e,n));let i;for(const s of r)switch(s.type){case"ERROR":case"UNSET":case"NULL":continue;default:i=i===void 0||Qt(s.value,i.value)<0?s:i}return i===void 0?F.gr():i}}class Us{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"ERROR":case"UNSET":return F.mr()}const i=Be(this.expr.params[1]).evaluate(e,n);switch(i.type){case"ERROR":case"UNSET":return F.mr()}return this.Fr(r,i)}}class LT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){if(e.wr()&&n.wr())return F.newValue(Wt);if(e.wr()||n.wr()||Yt(e.value)||Yt(n.value)||nt(e.value)!==nt(n.value))return F.newValue(ht);switch(cr(e.value,n.value)){case"EQ":return F.newValue(Wt);case"NOT_EQ":return F.newValue(ht);case"NULL":return F.gr();default:ue(44615,{left:e,right:n})}}}class OT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){switch(cr(e.value,n.value)){case"EQ":return F.newValue(ht);case"NOT_EQ":case"TYPE_MISMATCH":return F.newValue(Wt);case"NULL":return F.gr();default:ue(44614,{left:e,right:n})}}}class jT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){return nt(e.value)!==nt(n.value)||Yt(e.value)||Yt(n.value)?F.newValue(ht):F.newValue({booleanValue:Qt(e.value,n.value)<0})}}class VT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){return nt(e.value)!==nt(n.value)||Yt(e.value)||Yt(n.value)?F.newValue(ht):cr(e.value,n.value)==="EQ"?F.newValue(Wt):F.newValue({booleanValue:Qt(e.value,n.value)<0})}}class MT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){return nt(e.value)!==nt(n.value)||Yt(e.value)||Yt(n.value)?F.newValue(ht):F.newValue({booleanValue:Qt(e.value,n.value)>0})}}class GT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){return nt(e.value)!==nt(n.value)||Yt(e.value)||Yt(n.value)?F.newValue(ht):cr(e.value,n.value)==="EQ"?F.newValue(Wt):F.newValue({booleanValue:Qt(e.value,n.value)>0})}}class HT{constructor(e){this.expr=e}evaluate(e,n){throw new Error("Unimplemented")}}class UT{constructor(e){this.expr=e}evaluate(e,n){var i;oe(this.expr.params.length===1,216);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"NULL":return F.gr();case"ARRAY":{const s=((i=r.value.arrayValue)==null?void 0:i.values)??[];return F.newValue({arrayValue:{values:[...s].reverse()}})}default:return F.mr()}}}class zT{constructor(e){this.expr=e}evaluate(e,n){return oe(this.expr.params.length===2,52884),new Bx(new V("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,n)}}class JT{constructor(e){this.expr=e}evaluate(e,n){var c,B,h,p;oe(this.expr.params.length===2,1392);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return F.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return F.mr()}if(r)return F.gr();const o=((B=(c=s.value)==null?void 0:c.arrayValue)==null?void 0:B.values)??[],a=((p=(h=i.value)==null?void 0:h.arrayValue)==null?void 0:p.values)??[];for(const g of o){let m=!1;r=!1;for(const D of a){switch(rn(g)&&rn(D)?"EQ":cr(g,D)){case"EQ":m=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:ue(44613,{value:D,search:g})}if(m)break}if(!m)return F.newValue(ht)}return F.newValue(Wt)}}class qT{constructor(e){this.expr=e}evaluate(e,n){var c,B,h,p;oe(this.expr.params.length===2,2680);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return F.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return F.mr()}if(r)return F.gr();const o=((B=(c=s.value)==null?void 0:c.arrayValue)==null?void 0:B.values)??[],a=((p=(h=i.value)==null?void 0:h.arrayValue)==null?void 0:p.values)??[];for(const g of a)for(const m of o)switch(rn(g)&&rn(m)?"EQ":cr(g,m)){case"EQ":return F.newValue(Wt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:ue(60403,{value:g,search:m})}return r?F.gr():F.newValue(ht)}}class KT{constructor(e){this.expr=e}evaluate(e,n){var i,s,o;oe(this.expr.params.length===1,38605);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"NULL":return F.gr();case"ARRAY":return F.newValue({integerValue:`${((o=(s=(i=r.value)==null?void 0:i.arrayValue)==null?void 0:s.values)==null?void 0:o.length)??0}`});default:return F.mr()}}}class WT{constructor(e){this.expr=e}evaluate(e,n){throw new Error("Unimplemented")}}class QT{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,1508);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"NULL":return F.gr();case"BYTES":{const o=(i=r.value)==null?void 0:i.bytesValue;if(typeof o=="string"){const a=tt.fromBase64String(o).toUint8Array();return a.reverse(),F.newValue({bytesValue:tt.fromUint8Array(a).toBase64()})}return F.newValue({bytesValue:new Uint8Array(o).reverse()})}case"STRING":{const o=(s=r.value)==null?void 0:s.stringValue,a=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(o),c=Array.from(a,B=>B.segment).reverse();return F.newValue({stringValue:c.join("")})}default:return F.mr()}}}class YT{constructor(e){this.expr=e}evaluate(e,n){throw new Error("Unimplemented")}}class $T{constructor(e){this.expr=e}evaluate(e,n){throw new Error("Unimplemented")}}class XT{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===1,19400);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"NULL":return F.gr();case"STRING":{const i=function(o){let a=0;for(let c=0;c<o.length;c++){const B=o.codePointAt(c);if(B===void 0)return;if(B<=65535)if(B>=55296&&B<=57343)if(B<=56319){const h=o.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(a+=1,c++):a+=1}else a+=1;else a+=1;else{if(!(B<=1114111))return;a+=1,c++}}return a}(r.value.stringValue);return i===void 0?F.mr():F.newValue({integerValue:i})}default:return F.mr()}}}class ZT{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,8486);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"BYTES":{const o=(i=r.value)==null?void 0:i.bytesValue;return typeof o=="string"?F.newValue({integerValue:tt.fromBase64String(o).toUint8Array().length}):F.newValue({integerValue:new Uint8Array(o).length})}case"STRING":{const o=function(c){let B=0;for(let h=0;h<c.length;h++){const p=c.codePointAt(h);if(p===void 0)return;if(p>=55296&&p<=57343){if(!(p<=56319))return;{const g=c.codePointAt(h+1);if(g===void 0||!(g>=56320&&g<=57343))return;B+=4,h++}}else if(p<=127)B+=1;else if(p<=2047)B+=2;else if(p<=65535)B+=3;else{if(!(p<=1114111))return;B+=4,h++}}return B}((s=r.value)==null?void 0:s.stringValue);return o===void 0?F.mr():F.newValue({integerValue:o})}case"NULL":return F.gr();default:return F.mr()}}}class zs{constructor(e){this.expr=e}evaluate(e,n){var o,a;oe(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"STRING":break;case"NULL":r=!0;break;default:return F.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"STRING":break;case"NULL":r=!0;break;default:return F.mr()}return r?F.gr():this.Or((o=i.value)==null?void 0:o.stringValue,(a=s.value)==null?void 0:a.stringValue)}}class eI extends zs{Or(e,n){try{const r=function(o){let a="";for(let c=0;c<o.length;c++){const B=o.charAt(c);switch(B){case"_":a+=".";break;case"%":a+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":a+="\\"+B;break;default:a+=B}}return"^"+a+"$"}(n),i=zd.compile(r);return F.newValue({booleanValue:i.matches(e)})}catch(r){return Sn(`Invalid LIKE pattern converted to regex: ${n}, returning error. Error: ${r}`),F.mr()}}}class tI extends zs{Or(e,n){try{const r=zd.compile(n);return F.newValue({booleanValue:r.test(e)})}catch{return Sn(`Invalid regex pattern found in regex_contains: ${n}, returning error`),F.mr()}}}class nI extends zs{Or(e,n){try{return F.newValue({booleanValue:zd.compile(n).matches(e)})}catch{return Sn(`Invalid regex pattern found in regex_match: ${n}, returning error`),F.mr()}}}class rI extends zs{Or(e,n){return F.newValue({booleanValue:e.includes(n)})}}class iI extends zs{Or(e,n){return F.newValue({booleanValue:e.startsWith(n)})}}class sI extends zs{Or(e,n){return F.newValue({booleanValue:e.endsWith(n)})}}class oI{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,29079);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"STRING":return F.newValue({stringValue:(s=(i=r.value)==null?void 0:i.stringValue)==null?void 0:s.toLowerCase()});case"NULL":return F.gr();default:return F.mr()}}}class aI{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,60487);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"STRING":return F.newValue({stringValue:(s=(i=r.value)==null?void 0:i.stringValue)==null?void 0:s.toUpperCase()});case"NULL":return F.gr();default:return F.mr()}}}class lI{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,28544);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"STRING":return F.newValue({stringValue:(s=(i=r.value)==null?void 0:i.stringValue)==null?void 0:s.trim()});case"NULL":return F.gr();default:return F.mr()}}}class uI{constructor(e){this.expr=e}evaluate(e,n){const r=this.expr.params.map(o=>Be(o).evaluate(e,n));let i="",s=!1;for(const o of r)switch(o.type){case"STRING":i+=o.value.stringValue;break;case"NULL":s=!0;break;default:return F.mr()}return s?F.gr():F.newValue({stringValue:i})}}class cI{constructor(e){this.expr=e}evaluate(e,n){var o,a,c,B;oe(this.expr.params.length===2,4483);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"UNSET":return F.pr();case"MAP":break;default:return F.mr()}const i=Be(this.expr.params[1]).evaluate(e,n);if(i.type!=="STRING")return F.mr();const s=(B=(a=(o=r.value)==null?void 0:o.mapValue)==null?void 0:a.fields)==null?void 0:B[(c=i.value)==null?void 0:c.stringValue];return s===void 0?F.pr():F.newValue(s)}}class pp{constructor(e){this.expr=e}evaluate(e,n){var B,h;oe(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"VECTOR":break;case"NULL":r=!0;break;default:return F.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"VECTOR":break;case"NULL":r=!0;break;default:return F.mr()}if(r)return F.gr();const o=Nh(i.value),a=Nh(s.value);if(o===void 0||a===void 0||((B=o.values)==null?void 0:B.length)!==((h=a.values)==null?void 0:h.length))return F.mr();const c=this.Mr(o,a);return c===void 0||isNaN(c)?F.mr():F.newValue({doubleValue:c})}}class BI extends pp{Mr(e,n){const r=(e==null?void 0:e.values)??[],i=(n==null?void 0:n.values)??[];if(r.length===0)return;let s=0,o=0,a=0;for(let B=0;B<r.length;B++){if(!Wr(r[B])||!Wr(i[B]))return;const h=Ct(r[B]),p=Ct(i[B]);s+=h*p,o+=h*h,a+=p*p}const c=Math.sqrt(o)*Math.sqrt(a);if(c!==0)return 1-Math.max(-1,Math.min(1,s/c))}}class hI extends pp{Mr(e,n){const r=(e==null?void 0:e.values)??[],i=(n==null?void 0:n.values)??[];if(r.length===0)return 0;let s=0;for(let o=0;o<r.length;o++){if(!Wr(r[o])||!Wr(i[o]))return;s+=Ct(r[o])*Ct(i[o])}return s}}class dI extends pp{Mr(e,n){const r=(e==null?void 0:e.values)??[],i=(n==null?void 0:n.values)??[];if(r.length===0)return 0;let s=0;for(let o=0;o<r.length;o++){if(!Wr(r[o])||!Wr(i[o]))return;const a=Ct(r[o]),c=Ct(i[o]);s+=Math.pow(a-c,2)}return Math.sqrt(s)}}class pI{constructor(e){this.expr=e}evaluate(e,n){var i;oe(this.expr.params.length===1,39044);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"VECTOR":{const s=Nh(r.value);return F.newValue({integerValue:((i=s==null?void 0:s.values)==null?void 0:i.length)??0})}case"NULL":return F.gr();default:return F.mr()}}}const wa=BigInt(-62135596800),_a=BigInt(253402300799),Pu=BigInt(1e3),Ur=BigInt(1e6),fI=wa*Pu,gI=_a*Pu+BigInt(999),mI=wa*Ur,CI=_a*Ur+BigInt(999999);function fp(t){return t>=mI&&t<=CI}function hx(t){return t>=wa&&t<=_a}function ba(t,e){const n=BigInt(t);return!(n<wa||n>_a)&&!(e<0||e>=1e9)&&(n!==wa||e===0)&&!(n===_a&&e>999999999)}function dx(t,e){return e<0?{seconds:t-1,nanos:e+1e9}:{seconds:t,nanos:e}}function gp(t){return BigInt(t.seconds)*Ur+BigInt(Math.trunc(t.nanoseconds/1e3))}class mp{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"INT":return this.toTimestamp(BigInt(r.value.integerValue));case"NULL":return F.gr();default:return F.mr()}}}class EI extends mp{toTimestamp(e){if(!fp(e))return F.mr();let n=Number(e/Ur),r=Number(e%Ur*BigInt(1e3));const i=dx(n,r);return n=i.seconds,r=i.nanos,ba(n,r)?F.newValue({timestampValue:{seconds:n,nanos:r}}):F.mr()}}class yI extends mp{toTimestamp(e){if(!function(o){return o>=fI&&o<=gI}(e))return F.mr();let n=Number(e/Pu),r=Number(e%Pu*BigInt(1e6));const i=dx(n,r);return n=i.seconds,r=i.nanos,ba(n,r)?F.newValue({timestampValue:{seconds:n,nanos:r}}):F.mr()}}class xI extends mp{toTimestamp(e){if(!hx(e))return F.mr();const n=Number(e);return F.newValue({timestampValue:{seconds:n,nanos:0}})}}class Cp{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"TIMESTAMP":break;case"NULL":return F.gr();default:return F.mr()}const i=tp(r.value.timestampValue);return ba(i.seconds,i.nanoseconds)?this.Nr(i):F.mr()}}class vI extends Cp{Nr(e){const n=gp(e);return fp(n)?F.newValue({integerValue:`${n.toString()}`}):F.mr()}}class DI extends Cp{Nr(e){const n=gp(e),r=n/BigInt(1e3),i=n%BigInt(1e3);return r>BigInt(0)||i===BigInt(0)?F.newValue({integerValue:r.toString()}):F.newValue({integerValue:(r-BigInt(1)).toString()})}}class wI extends Cp{Nr(e){const n=BigInt(e.seconds);return hx(n)?F.newValue({integerValue:n.toString()}):F.mr()}}class px{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"TIMESTAMP":break;case"NULL":r=!0;break;default:return F.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);let o;switch(s.type){case"STRING":if(o=function(v){switch(v){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}}(s.value.stringValue),o===void 0)return F.mr();break;case"NULL":r=!0;break;default:return F.mr()}const a=Be(this.expr.params[2]).evaluate(e,n);switch(a.type){case"INT":break;case"NULL":r=!0;break;default:return F.mr()}if(r)return F.gr();const c=BigInt(a.value.integerValue);let B;try{switch(o){case"microsecond":B=c;break;case"millisecond":B=c*BigInt(1e3);break;case"second":B=c*BigInt(1e6);break;case"minute":B=c*BigInt(6e7);break;case"hour":B=c*BigInt(36e8);break;case"day":B=c*BigInt(864e8);break;default:return F.mr()}if(o!=="microsecond"&&c!==BigInt(0)&&B/c!==BigInt(this.Lr(o)))return F.mr()}catch(T){return Sn(`Error during timestamp arithmetic: ${T}`),F.mr()}const h=tp(i.value.timestampValue);if(!ba(h.seconds,h.nanoseconds))return F.mr();const p=gp(h),g=this.Br(p,B);if(!fp(g))return F.mr();const m=Number(g/Ur),D=g%Ur,N=Number((D<0?D+Ur:D)*BigInt(1e3)),M=D<0?m-1:m;return ba(M,N)?F.newValue({timestampValue:{seconds:M,nanos:N}}):F.mr()}Lr(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}}class _I extends px{Br(e,n){return e+n}}class bI extends px{Br(e,n){return e-n}}function Ta(t){if((t=cx(t))instanceof Ma)return`fld(${t.fieldName})`;if(t instanceof Hs)return`cst(${function(n){return n===null?"null":typeof n=="number"?n.toString():typeof n=="string"?`"${n}"`:n instanceof lt?`ref(${n.path})`:n instanceof Kt?`vec(${JSON.stringify(n)})`:JSON.stringify(n)}(t.value)})`;if(t instanceof V)return`fn(${t.name},[${t.params.map(Ta).join(",")}])`;if(t.expressionType==="ListOfExpressions")return`list([${t.cr.map(Ta).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(t,null,2)}`)}function TI(t){if(t instanceof ax)return`${t._name}(${Sl(t.fields)})`;if(t instanceof lx){let e=`${t._name}(${Sl(t.accumulators)})`;return t.groups.size>0&&(e+=`grouping(${Sl(t.groups)})`),e}if(t instanceof ux)return`${t._name}(${Sl(t.groups)})`;if(t instanceof hc)return`${t._name}(${t.hr})`;if(t instanceof dc)return`${t._name}(${t.collectionId})`;if(t instanceof ap)return`${t._name}()`;if(t instanceof lp)return`${t._name}(${t.Tr.sort()})`;if(t instanceof up)return`${t._name}(${Ta(t.condition)})`;if(t instanceof Da)return`${t._name}(${t.limit})`;if(t instanceof cp)return`${t._name}(${function(n){return n.map(r=>`${Ta(r.expr)}${r.direction}`).join(",")}(t.orderings)})`;throw new Error(`Unrecognized stage ${t._name}`)}function Sl(t){return`${Array.from(t.entries()).sort().map(([e,n])=>`${e}=${Ta(n)}`).join(",")}`}function rr(t){return t.stages.map(e=>TI(e)).join("|")}function fx(t,e){return rr(t)===rr(e)}function ot(t){return t instanceof Gt}function tC(t){return ot(t)?rr(t):Mo(t)}function gx(t){return ot(t)?rr(t):function(n){return`${Ty(Gn(n))}|lt:${n.limitType}`}(t)}function gc(t,e){return t instanceof Gt&&e instanceof Gt?fx(t,e):!(t instanceof Gt&&!(e instanceof Gt)||!(t instanceof Gt)&&e instanceof Gt)&&Ub(t,e)}function mx(t){return pi(t)?rr(t):Ty(t)}function Cx(t,e){return t instanceof Gt&&e instanceof Gt?fx(t,e):!(t instanceof Gt&&!(e instanceof Gt)||!(t instanceof Gt)&&e instanceof Gt)&&Iy(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class II{constructor(e,n,r,i){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&Db(s,e,r[i])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=jo(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=jo(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=Ny();return this.mutations.forEach(i=>{const s=e.get(i.key),o=s.overlayedDocument;let a=this.applyToLocalView(o,s.mutatedFields);a=n.has(i.key)?null:a;const c=Cy(o,a);c!==null&&r.set(i.key,c),o.isValidDocument()||o.convertToNoDocument(he.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),ge())}isEqual(e){return this.batchId===e.batchId&&Is(this.mutations,e.mutations,(n,r)=>Am(n,r))&&Is(this.baseMutations,e.baseMutations,(n,r)=>Am(n,r))}}class Ep{constructor(e,n,r,i){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=i}static from(e,n,r){oe(e.mutations.length===r.length,58842,{Ur:e.mutations.length,kr:r.length});let i=function(){return Wb}();const s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new Ep(e,n,r,i)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ex="";function SI(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=nC(e)),e=FI(t.get(n),e);return nC(e)}function FI(t,e){let n=e;const r=t.length;for(let i=0;i<r;i++){const s=t.charAt(i);switch(s){case"\0":n+="";break;case Ex:n+="";break;default:n+=s}}return n}function nC(t){return t+Ex+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AI{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class er{constructor(e,n,r,i,s=he.min(),o=he.min(),a=tt.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=c}withSequenceNumber(e){return new er(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new er(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new er(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new er(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RI{constructor(e){this.$r=e}}function NI(t){const e=B2({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?kh(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PI{constructor(){this.Zi=new kI}addToCollectionParentIndex(e,n){return this.Zi.add(n),H.resolve()}getCollectionParents(e,n){return H.resolve(this.Zi.getEntries(n))}addFieldIndex(e,n){return H.resolve()}deleteFieldIndex(e,n){return H.resolve()}deleteAllFieldIndexes(e){return H.resolve()}createTargetIndexes(e,n){return H.resolve()}getDocumentsMatchingTarget(e,n){return H.resolve(null)}getIndexType(e,n){return H.resolve(0)}getFieldIndexes(e,n){return H.resolve([])}getNextCollectionGroupToUpdate(e){return H.resolve(null)}getMinOffset(e,n){return H.resolve(Qr.min())}getMinOffsetFromCollectionGroup(e,n){return H.resolve(Qr.min())}updateCollectionGroup(e,n,r){return H.resolve()}updateIndexEntries(e,n){return H.resolve()}}class kI{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n]||new et(Se.comparator),s=!i.has(r);return this.index[n]=i.add(r),s}has(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n];return i&&i.has(r)}getEntries(e){return(this.index[e]||new et(Se.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xr{constructor(e){this.ys=e}next(){return this.ys+=2,this.ys}static ws(){return new Xr(0)}static bs(){return new Xr(-1)}}// Copyright 2024 Google LLC* @license
function yx(t,e){var r;let n=e;for(const i of t.stages)n=OI({serializer:t.serializer,serverTimestampBehavior:(r=t.listenOptions)==null?void 0:r.serverTimestampBehavior},i,n);return n}function mc(t,e){return yx(t,[e]).length>0}function LI(t,e){return ot(t)?mc(t,e):ac(t,e)}function OI(t,e,n){if(e instanceof hc)return function(i,s,o){return o.filter(a=>a.isFoundDocument()&&`/${a.key.getCollectionPath().canonicalString()}`===s.hr)}(0,e,n);if(e instanceof up)return function(i,s,o){return o.filter(a=>{const c=Uo(Be(s.condition).evaluate(i,a));return c!==void 0&&En(c,Wt)})}(t,e,n);if(e instanceof dc)return function(i,s,o){return o.filter(a=>a.isFoundDocument()&&a.key.getCollectionPath().lastSegment()===s.collectionId)}(0,e,n);if(e instanceof ap)return function(i,s,o){return o.filter(a=>a.isFoundDocument())}(0,0,n);if(e instanceof lp)return function(i,s,o){return o.filter(a=>a.isFoundDocument()&&s.Pr.has(a.key.path.toStringWithLeadingSlash()))}(0,e,n);if(e instanceof Da)return function(i,s,o){return o.slice(0,s.limit)}(0,e,n);if(e instanceof cp)return function(i,s,o){const a=s.orderings.map(c=>({Ms:Be(c.expr),direction:c.direction}));return[...o].sort((c,B)=>{for(const{Ms:h,direction:p}of a){const g=Uo(h.evaluate(i,c)),m=Uo(h.evaluate(i,B)),D=Qt(g??As,m??As);if(D!==0)return p==="ascending"?D:-D}return 0})}(t,e,n);throw new Error(`Unknown stage: ${e._name}`)}function Gh(t){const e=function(r){for(let i=r.stages.length-1;i>=0;i--){const s=r.stages[i];if(s instanceof cp)return s.orderings}throw new Error("Pipeline must contain at least one Sort stage")}(t);return(n,r)=>{for(const i of e){const s=Uo(Be(i.expr).evaluate({serializer:t.serializer},n)),o=Uo(Be(i.expr).evaluate({serializer:t.serializer},r)),a=Qt(s||As,o||As);if(a!==0)return i.direction==="ascending"?a:-a}return 0}}function wB(t){for(let e=t.stages.length-1;e>=0;e--){const n=t.stages[e];if(n instanceof Da)return{limit:n.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jI{constructor(){this.changes=new ji(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,_t.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?H.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VI{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MI{constructor(e,n,r,i){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,n))).next(i=>(r!==null&&jo(r.mutation,i,_n.empty(),Te.now()),i))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,ge()).next(()=>r))}getLocalViewOfDocuments(e,n,r=ge()){const i=Ir();return this.populateOverlays(e,i,n).next(()=>this.computeViews(e,n,i,r).next(s=>{let o=Yi();return s.forEach((a,c)=>{o=o.insert(a,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Ir();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,ge()))}populateOverlays(e,n,r){const i=[];return r.forEach(s=>{n.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,i){let s=Ut();const o=Go(),a=function(){return Go()}();return n.forEach((c,B)=>{const h=r.get(B.key);i.has(B.key)&&(h===void 0||h.mutation instanceof Oi)?s=s.insert(B.key,B):h!==void 0?(o.set(B.key,h.mutation.getFieldMask()),jo(h.mutation,B,h.mutation.getFieldMask(),Te.now())):o.set(B.key,_n.empty())}),this.recalculateAndSaveOverlays(e,s).next(c=>(c.forEach((B,h)=>o.set(B,h)),n.forEach((B,h)=>a.set(B,new VI(h,o.get(B)??null))),a))}recalculateAndSaveOverlays(e,n){const r=Go();let i=new Ge((o,a)=>o-a),s=ge();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(c=>{const B=n.get(c);if(B===null)return;let h=r.get(c)||_n.empty();h=a.applyToLocalView(B,h),r.set(c,h);const p=(i.get(a.batchId)||ge()).add(c);i=i.insert(a.batchId,p)})}).next(()=>{const o=[],a=i.getReverseIterator();for(;a.hasNext();){const c=a.getNext(),B=c.key,h=c.value,p=Ny();h.forEach(g=>{if(!s.has(g)){const m=Cy(n.get(g),r.get(g));m!==null&&p.set(g,m),s=s.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,B,p))}return H.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,i){return ot(n)?this.getDocumentsMatchingPipeline(e,n,r,i):Mb(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):Gb(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,i):this.getDocumentsMatchingCollectionQuery(e,n,r,i)}getNextDocuments(e,n,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,i).next(s=>{const o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,i-s.size):H.resolve(Ir());let a=Ca,c=s;return o.next(B=>H.forEach(B,(h,p)=>(a<p.largestBatchId&&(a=p.largestBatchId),s.get(h)?H.resolve():this.remoteDocumentCache.getEntry(e,h).next(g=>{c=c.insert(h,g)}))).next(()=>this.populateOverlays(e,B,s)).next(()=>this.computeViews(e,c,B,ge())).next(h=>({batchId:a,changes:Ry(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ce(n)).next(r=>{let i=Yi();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,n,r,i){const s=n.collectionGroup;let o=Yi();return this.indexManager.getCollectionParents(e,s).next(a=>H.forEach(a,c=>{const B=function(p,g){return new oc(g,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)}(n,c.child(s));return this.getDocumentsMatchingCollectionQuery(e,B,r,i).next(h=>{h.forEach((p,g)=>{o=o.insert(p,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,s,i))).next(o=>this.retrieveMatchingLocalDocuments(s,o,a=>ac(n,a)))}getDocumentsMatchingPipeline(e,n,r,i){if(Hr(n)==="collection_group"){const s=hp(n);let o=Yi();return this.indexManager.getCollectionParents(e,s).next(a=>H.forEach(a,c=>{const B=function(p,g){const m=p.stages.map(D=>D instanceof dc?new hc(g.canonicalString(),{}):D);return new Gt(p.serializer,m)}(n,c.child(s));return this.getDocumentsMatchingPipeline(e,B,r,i).next(h=>{h.forEach((p,g)=>{o=o.insert(p,g)})})}).next(()=>o))}{let s;return this.getOverlaysForPipeline(e,n,r.largestBatchId).next(o=>{switch(s=o,Hr(n)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,s,i);case"documents":let a=ge();for(const c of Mh(n))a=a.add(ce.fromPath(c));return this.remoteDocumentCache.getEntries(e,a);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new re("invalid-argument",`Invalid pipeline source to execute offline: ${rr(n)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(s,o,a=>mc(n,a)))}}retrieveMatchingLocalDocuments(e,n,r){e.forEach((s,o)=>{const a=o.getKey();n.get(a)===null&&(n=n.insert(a,_t.newInvalidDocument(a)))});let i=Yi();return n.forEach((s,o)=>{const a=e.get(s);a!==void 0&&jo(a.mutation,o,_n.empty(),Te.now()),r(o)&&(i=i.insert(s,o))}),i}getOverlaysForPipeline(e,n,r){switch(Hr(n)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Se.fromString(pc(n)),r);case"collection_group":throw new re("invalid-argument",`Unexpected collection group pipeline: ${rr(n)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Mh(n).map(i=>ce.fromPath(i)));case"database":return this.documentOverlayCache.getAllOverlays(e,r);default:throw new re("invalid-argument",`Failed to get overlays for pipeline: ${rr(n)}`)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GI{constructor(e){this.serializer=e,this.Qs=new Map,this.Ws=new Map}getBundleMetadata(e,n){return H.resolve(this.Qs.get(n))}saveBundleMetadata(e,n){return this.Qs.set(n.id,function(i){return{id:i.id,version:i.version,createTime:Hn(i.createTime)}}(n)),H.resolve()}getNamedQuery(e,n){return H.resolve(this.Ws.get(n))}saveNamedQuery(e,n){return this.Ws.set(n.name,function(i){return{name:i.name,query:NI(i.bundledQuery),readTime:Hn(i.readTime)}}(n)),H.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HI{constructor(){this.overlays=new Ge(ce.comparator),this.Gs=new Map}getOverlay(e,n){return H.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Ir();return H.forEach(n,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}getAllOverlays(e,n){const r=Ir();return this.overlays.forEach((i,s)=>{s.largestBatchId>n&&r.set(i,s)}),H.resolve(r)}saveOverlays(e,n,r){return r.forEach((i,s)=>{this.Zr(e,n,s)}),H.resolve()}removeOverlaysForBatchId(e,n,r){const i=this.Gs.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.Gs.delete(r)),H.resolve()}getOverlaysForCollection(e,n,r){const i=Ir(),s=n.length+1,o=new ce(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const c=a.getNext().value,B=c.getKey();if(!n.isPrefixOf(B.path))break;B.path.length===s&&c.largestBatchId>r&&i.set(c.getKey(),c)}return H.resolve(i)}getOverlaysForCollectionGroup(e,n,r,i){let s=new Ge((B,h)=>B-h);const o=this.overlays.getIterator();for(;o.hasNext();){const B=o.getNext().value;if(B.getKey().getCollectionGroup()===n&&B.largestBatchId>r){let h=s.get(B.largestBatchId);h===null&&(h=Ir(),s=s.insert(B.largestBatchId,h)),h.set(B.getKey(),B)}}const a=Ir(),c=s.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((B,h)=>a.set(B,h)),!(a.size()>=i)););return H.resolve(a)}Zr(e,n,r){const i=this.overlays.get(r.key);if(i!==null){const o=this.Gs.get(i.largestBatchId).delete(r.key);this.Gs.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new AI(n,r));let s=this.Gs.get(n);s===void 0&&(s=ge(),this.Gs.set(n,s)),this.Gs.set(n,s.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UI{constructor(){this.sessionToken=tt.EMPTY_BYTE_STRING}getSessionToken(e){return H.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,H.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yp{constructor(){this.zs=new et(ct.js),this.Hs=new et(ct.Js)}isEmpty(){return this.zs.isEmpty()}addReference(e,n){const r=new ct(e,n);this.zs=this.zs.add(r),this.Hs=this.Hs.add(r)}Ys(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Zs(new ct(e,n))}Xs(e,n){e.forEach(r=>this.removeReference(r,n))}e_(e){const n=new ce(new Se([])),r=new ct(n,e),i=new ct(n,e+1),s=[];return this.Hs.forEachInRange([r,i],o=>{this.Zs(o),s.push(o.key)}),s}t_(){this.zs.forEach(e=>this.Zs(e))}Zs(e){this.zs=this.zs.delete(e),this.Hs=this.Hs.delete(e)}n_(e){const n=new ce(new Se([])),r=new ct(n,e),i=new ct(n,e+1);let s=ge();return this.Hs.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){const n=new ct(e,0),r=this.zs.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class ct{constructor(e,n){this.key=e,this.r_=n}static js(e,n){return ce.comparator(e.key,n.key)||me(e.r_,n.r_)}static Js(e,n){return me(e.r_,n.r_)||ce.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zI{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.Gr=1,this.i_=new et(ct.js)}checkEmpty(e){return H.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,i){const s=this.Gr;this.Gr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new II(s,n,r,i);this.mutationQueue.push(o);for(const a of i)this.i_=this.i_.add(new ct(a.key,s)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return H.resolve(o)}lookupMutationBatch(e,n){return H.resolve(this.s_(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,i=this.__(r),s=i<0?0:i;return H.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return H.resolve(this.mutationQueue.length===0?Wd:this.Gr-1)}getAllMutationBatches(e){return H.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new ct(n,0),i=new ct(n,Number.POSITIVE_INFINITY),s=[];return this.i_.forEachInRange([r,i],o=>{const a=this.s_(o.r_);s.push(a)}),H.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new et(me);return n.forEach(i=>{const s=new ct(i,0),o=new ct(i,Number.POSITIVE_INFINITY);this.i_.forEachInRange([s,o],a=>{r=r.add(a.r_)})}),H.resolve(this.o_(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,i=r.length+1;let s=r;ce.isDocumentKey(s)||(s=s.child(""));const o=new ct(new ce(s),0);let a=new et(me);return this.i_.forEachWhile(c=>{const B=c.key.path;return!!r.isPrefixOf(B)&&(B.length===i&&(a=a.add(c.r_)),!0)},o),H.resolve(this.o_(a))}o_(e){const n=[];return e.forEach(r=>{const i=this.s_(r);i!==null&&n.push(i)}),n}removeMutationBatch(e,n){oe(this.a_(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.i_;return H.forEach(n.mutations,i=>{const s=new ct(i.key,n.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.i_=r})}Hr(e){}containsKey(e,n){const r=new ct(n,0),i=this.i_.firstAfterOrEqual(r);return H.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,H.resolve()}a_(e,n){return this.__(e)}__(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}s_(e){const n=this.__(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JI{constructor(e){this.u_=e,this.docs=function(){return new Ge(ce.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,i=this.docs.get(r),s=i?i.size:0,o=this.u_(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return H.resolve(r?r.document.mutableCopy():_t.newInvalidDocument(n))}getEntries(e,n){let r=Ut();return n.forEach(i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():_t.newInvalidDocument(i))}),H.resolve(r)}getAllEntries(e){let n=Ut();return this.docs.forEach((r,i)=>{n=n.insert(r,i.document)}),H.resolve(n)}getDocumentsMatchingQuery(e,n,r,i){let s,o;ot(n)?(s=Se.fromString(pc(n)),o=h=>mc(n,h)):(s=n.path,o=h=>ac(n,h));let a=Ut();const c=new ce(s.child("__id-9223372036854775808__")),B=this.docs.getIteratorFrom(c);for(;B.hasNext();){const{key:h,value:{document:p}}=B.getNext();if(!s.isPrefixOf(h.path))break;h.path.length>s.length+1||Ob(Lb(p),r)<=0||(i.has(p.key)||o(p))&&(a=a.insert(p.key,p.mutableCopy()))}return H.resolve(a)}getAllFromCollectionGroup(e,n,r,i){ue(9500)}c_(e,n){return H.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new qI(this)}getSize(e){return H.resolve(this.size)}}class qI extends jI{constructor(e){super(),this.$s=e}applyChanges(e){const n=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?n.push(this.$s.addEntry(e,i)):this.$s.removeEntry(r)}),H.waitFor(n)}getFromCache(e,n){return this.$s.getEntry(e,n)}getAllFromCache(e,n){return this.$s.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KI{constructor(e){this.persistence=e,this.l_=new ji(n=>mx(n),Cx),this.lastRemoteSnapshotVersion=he.min(),this.highestTargetId=0,this.E_=0,this.h_=new yp,this.targetCount=0,this.T_=Xr.ws()}forEachTarget(e,n){return this.l_.forEach((r,i)=>n(i)),H.resolve()}getLastRemoteSnapshotVersion(e){return H.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return H.resolve(this.E_)}allocateTargetId(e){return this.highestTargetId=this.T_.next(),H.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.E_&&(this.E_=n),H.resolve()}Ds(e){this.l_.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.T_=new Xr(n),this.highestTargetId=n),e.sequenceNumber>this.E_&&(this.E_=e.sequenceNumber)}addTargetData(e,n){return this.Ds(n),this.targetCount+=1,H.resolve()}updateTargetData(e,n){return this.Ds(n),H.resolve()}removeTargetData(e,n){return this.l_.delete(n.target),this.h_.e_(n.targetId),this.targetCount-=1,H.resolve()}removeTargets(e,n,r){let i=0;const s=[];return this.l_.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.l_.delete(o),s.push(this.removeMatchingKeysForTargetId(e,a.targetId)),i++)}),H.waitFor(s).next(()=>i)}getTargetCount(e){return H.resolve(this.targetCount)}getTargetData(e,n){const r=this.l_.get(n)||null;return H.resolve(r)}addMatchingKeys(e,n,r){return this.h_.Ys(n,r),H.resolve()}removeMatchingKeys(e,n,r){this.h_.Xs(n,r);const i=this.persistence.referenceDelegate,s=[];return i&&n.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),H.waitFor(s)}removeMatchingKeysForTargetId(e,n){return this.h_.e_(n),H.resolve()}getMatchingKeysForTargetId(e,n){const r=this.h_.n_(n);return H.resolve(r)}containsKey(e,n){return H.resolve(this.h_.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xx{constructor(e,n){this.P_={},this.overlays={},this.I_=new uc(0),this.R_=!1,this.R_=!0,this.A_=new UI,this.referenceDelegate=e(this),this.V_=new KI(this),this.indexManager=new PI,this.remoteDocumentCache=function(i){return new JI(i)}(r=>this.referenceDelegate.d_(r)),this.serializer=new RI(n),this.f_=new GI(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.R_=!1,Promise.resolve()}get started(){return this.R_}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new HI,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.P_[e.toKey()];return r||(r=new zI(n,this.referenceDelegate),this.P_[e.toKey()]=r),r}getGlobalsCache(){return this.A_}getTargetCache(){return this.V_}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.f_}runTransaction(e,n,r){ee("MemoryPersistence","Starting transaction:",e);const i=new WI(this.I_.next());return this.referenceDelegate.m_(),r(i).next(s=>this.referenceDelegate.p_(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}g_(e,n){return H.or(Object.values(this.P_).map(r=>()=>r.containsKey(e,n)))}}class WI extends j2{constructor(e){super(),this.currentSequenceNumber=e}}class xp{constructor(e){this.persistence=e,this.y_=new yp,this.w_=null}static b_(e){return new xp(e)}get S_(){if(this.w_)return this.w_;throw ue(60996)}addReference(e,n,r){return this.y_.addReference(r,n),this.S_.delete(r.toString()),H.resolve()}removeReference(e,n,r){return this.y_.removeReference(r,n),this.S_.add(r.toString()),H.resolve()}markPotentiallyOrphaned(e,n){return this.S_.add(n.toString()),H.resolve()}removeTarget(e,n){this.y_.e_(n.targetId).forEach(i=>this.S_.add(i.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(i=>{i.forEach(s=>this.S_.add(s.toString()))}).next(()=>r.removeTargetData(e,n))}m_(){this.w_=new Set}p_(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return H.forEach(this.S_,r=>{const i=ce.fromPath(r);return this.v_(e,i).next(s=>{s||n.removeEntry(i,he.min())})}).next(()=>(this.w_=null,n.apply(e)))}updateLimboDocument(e,n){return this.v_(e,n).next(r=>{r?this.S_.delete(n.toString()):this.S_.add(n.toString())})}d_(e){return 0}v_(e,n){return H.or([()=>H.resolve(this.y_.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.g_(e,n)])}}class ku{constructor(e,n){this.persistence=e,this.D_=new ji(r=>SI(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=z2(this,n)}static b_(e,n){return new ku(e,n)}m_(){}p_(e){return H.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}ir(e){const n=this.Cs(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(i=>r+i))}Cs(e){let n=0;return this.sr(e,r=>{n++}).next(()=>n)}sr(e,n){return H.forEach(this.D_,(r,i)=>this.Os(e,r,i).next(s=>s?H.resolve():n(i)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.c_(e,o=>this.Os(e,o,n).next(a=>{a||(r++,s.removeEntry(o,he.min()))})).next(()=>s.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.D_.set(n,e.currentSequenceNumber),H.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.D_.set(r,e.currentSequenceNumber),H.resolve()}removeReference(e,n,r){return this.D_.set(r,e.currentSequenceNumber),H.resolve()}updateLimboDocument(e,n){return this.D_.set(n,e.currentSequenceNumber),H.resolve()}d_(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=zl(e.data.value)),n}Os(e,n,r){return H.or([()=>this.persistence.g_(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const i=this.D_.get(n);return H.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vp{constructor(e,n,r,i){this.targetId=e,this.fromCache=n,this.Vo=r,this.fo=i}static mo(e,n){let r=ge(),i=ge();for(const s of n.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new vp(e,n.fromCache,r,i)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QI(t,e){return ce.comparator(t.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YI{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $I{constructor(){this.po=!1,this.yo=!1,this.wo=100,this.bo=function(){return Bw()?8:V2(uw())>0?6:4}()}initialize(e,n){this.So=e,this.indexManager=n,this.po=!0}getDocumentsMatchingQuery(e,n,r,i){const s={result:null};return this.vo(e,n).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.Do(e,n,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;const o=new YI;return this.xo(e,n,o).next(a=>{if(s.result=a,this.yo)return this.Co(e,n,o,a.size)})}).next(()=>s.result)}Co(e,n,r,i){return ot(n)?H.resolve():r.documentReadCount<this.wo?(Wi()<=ve.DEBUG&&ee("QueryEngine","SDK will not create cache indexes for query:",Mo(n),"since it only creates cache indexes for collection contains","more than or equal to",this.wo,"documents"),H.resolve()):(Wi()<=ve.DEBUG&&ee("QueryEngine","Query:",Mo(n),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.bo*i?(Wi()<=ve.DEBUG&&ee("QueryEngine","The SDK decides to create cache indexes for query:",Mo(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Gn(n))):H.resolve())}vo(e,n){if(ot(n))return H.resolve(null);let r=n;if(Om(r))return H.resolve(null);let i=Gn(r);return this.indexManager.getIndexType(e,i).next(s=>s===0?null:(r.limit!==null&&s===1&&(r=kh(r,null,"F"),i=Gn(r)),this.indexManager.getDocumentsMatchingTarget(e,i).next(o=>{const a=ge(...o);return this.So.getDocuments(e,a).next(c=>this.indexManager.getMinOffset(e,i).next(B=>{const h=this.Fo(r,c);return this.Oo(r,h,a,B.readTime)?this.vo(e,kh(r,null,"F")):this.Mo(e,h,r,B)}))})))}Do(e,n,r,i){return(ot(n)?function(o){for(const a of o.stages){if(a instanceof Da||a instanceof eC)return!1;if(a instanceof up){if(a.condition instanceof ix&&a.condition._expr.name==="exists"&&a.condition._expr.params[0]instanceof Ma&&a.condition._expr.params[0].fieldName===Ss)continue;return!1}}return!0}(n):Om(n))||i.isEqual(he.min())?H.resolve(null):this.So.getDocuments(e,r).next(s=>{const o=this.Fo(n,s);return this.Oo(n,o,r,i)?H.resolve(null):(Wi()<=ve.DEBUG&&ee("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),tC(n)),this.Mo(e,o,n,kb(i,Ca)).next(a=>a))})}Fo(e,n){let r,i;return ot(e)?(r=new et(QI),i=s=>mc(e,s)):(r=new et(Zd(e)),i=s=>ac(e,s)),n.forEach((s,o)=>{i(o)&&(r=r.add(o))}),r}Oo(e,n,r,i){if(ot(e))return function(a){return a.stages.some(c=>c instanceof Da||c instanceof eC)}(e);if(e.limit===null)return!1;if(r.size!==n.size)return!0;const s=e.limitType==="F"?n.last():n.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}xo(e,n,r){return Wi()<=ve.DEBUG&&ee("QueryEngine","Using full collection scan to execute query:",tC(n)),this.So.getDocumentsMatchingQuery(e,n,Qr.min(),r)}Mo(e,n,r,i){return this.So.getDocumentsMatchingQuery(e,r,i).next(s=>(n.forEach(o=>{s=s.insert(o.key,o)}),s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dp="LocalStore",XI=3e8;class ZI{constructor(e,n,r,i){this.persistence=e,this.No=n,this.serializer=i,this.Lo=new Ge(me),this.Bo=new ji(s=>mx(s),Cx),this.Uo=new Map,this.ko=e.getRemoteDocumentCache(),this.V_=e.getTargetCache(),this.f_=e.getBundleCache(),this.qo(r)}qo(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new MI(this.ko,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.ko.setIndexManager(this.indexManager),this.No.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Lo))}}function eS(t,e,n,r){return new ZI(t,e,n,r)}async function vx(t,e){const n=pe(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let i;return n.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,n.qo(e),n.mutationQueue.getAllMutationBatches(r))).next(s=>{const o=[],a=[];let c=ge();for(const B of i){o.push(B.batchId);for(const h of B.mutations)c=c.add(h.key)}for(const B of s){a.push(B.batchId);for(const h of B.mutations)c=c.add(h.key)}return n.localDocuments.getDocuments(r,c).next(B=>({$o:B,removedBatchIds:o,addedBatchIds:a}))})})}function tS(t,e){const n=pe(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const i=e.batch.keys(),s=n.ko.newChangeBuffer({trackRemovals:!0});return function(a,c,B,h){const p=B.batch,g=p.keys();let m=H.resolve();return g.forEach(D=>{m=m.next(()=>h.getEntry(c,D)).next(N=>{const M=B.docVersions.get(D);oe(M!==null,48541),N.version.compareTo(M)<0&&(p.applyToRemoteDocument(N,B),N.isValidDocument()&&(N.setReadTime(B.commitVersion),h.addEntry(N)))})}),m.next(()=>a.mutationQueue.removeMutationBatch(c,p))}(n,r,e,s).next(()=>s.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let c=ge();for(let B=0;B<a.mutationResults.length;++B)a.mutationResults[B].transformResults.length>0&&(c=c.add(a.batch.mutations[B].key));return c}(e))).next(()=>n.localDocuments.getDocuments(r,i))})}function Dx(t){const e=pe(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.V_.getLastRemoteSnapshotVersion(n))}function nS(t,e){const n=pe(t),r=e.snapshotVersion;let i=n.Lo;return n.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{const o=n.ko.newChangeBuffer({trackRemovals:!0});i=n.Lo;const a=[];e.targetChanges.forEach((h,p)=>{const g=i.get(p);if(!g)return;a.push(n.V_.removeMatchingKeys(s,h.removedDocuments,p).next(()=>n.V_.addMatchingKeys(s,h.addedDocuments,p)));let m=g.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(p)!==null?m=m.withResumeToken(tt.EMPTY_BYTE_STRING,he.min()).withLastLimboFreeSnapshotVersion(he.min()):h.resumeToken.approximateByteSize()>0&&(m=m.withResumeToken(h.resumeToken,r)),i=i.insert(p,m),function(N,M,T){return N.resumeToken.approximateByteSize()===0||M.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=XI?!0:T.addedDocuments.size+T.modifiedDocuments.size+T.removedDocuments.size>0}(g,m,h)&&a.push(n.V_.updateTargetData(s,m))});let c=Ut(),B=ge();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(s,h))}),a.push(rS(s,o,e.documentUpdates).next(h=>{c=h.Ko,B=h.Qo})),!r.isEqual(he.min())){const h=n.V_.getLastRemoteSnapshotVersion(s).next(p=>n.V_.setTargetsMetadata(s,s.currentSequenceNumber,r));a.push(h)}return H.waitFor(a).next(()=>o.apply(s)).next(()=>n.localDocuments.getLocalViewOfDocuments(s,c,B)).next(()=>c)}).then(s=>(n.Lo=i,s))}function rS(t,e,n){let r=ge(),i=ge();return n.forEach(s=>r=r.add(s)),e.getEntries(t,r).next(s=>{let o=Ut();return n.forEach((a,c)=>{const B=s.get(a);c.isFoundDocument()!==B.isFoundDocument()&&(i=i.add(a)),c.isNoDocument()&&c.version.isEqual(he.min())?(e.removeEntry(a,c.readTime),o=o.insert(a,c)):!B.isValidDocument()||c.version.compareTo(B.version)>0||c.version.compareTo(B.version)===0&&B.hasPendingWrites?(e.addEntry(c),o=o.insert(a,c)):ee(Dp,"Ignoring outdated watch update for ",a,". Current version:",B.version," Watch version:",c.version)}),{Ko:o,Qo:i}})}function iS(t,e){const n=pe(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=Wd),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function sS(t,e){const n=pe(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return n.V_.getTargetData(r,e).next(s=>s?(i=s,H.resolve(i)):n.V_.allocateTargetId(r).next(o=>(i=new er(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.V_.addTargetData(r,i).next(()=>i))))}).then(r=>{const i=n.Lo.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(n.Lo=n.Lo.insert(r.targetId,r),n.Bo.set(e,r.targetId)),r})}async function Hh(t,e,n){const r=pe(t),i=r.Lo.get(e),s=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!Gs(o))throw o;ee(Dp,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Lo=r.Lo.remove(e),r.Bo.delete(i.target)}function rC(t,e,n){const r=pe(t);let i=he.min(),s=ge();return r.persistence.runTransaction("Execute query","readwrite",o=>function(c,B,h){const p=pe(c),g=p.Bo.get(h);return g!==void 0?H.resolve(p.Lo.get(g)):p.V_.getTargetData(B,h)}(r,o,ot(e)?e:Gn(e)).next(a=>{if(a)return i=a.lastLimboFreeSnapshotVersion,r.V_.getMatchingKeysForTargetId(o,a.targetId).next(c=>{s=c})}).next(()=>r.No.getDocumentsMatchingQuery(o,e,n?i:he.min(),n?s:ge())).next(a=>(oS(r,a),{documents:a,Wo:s})))}function oS(t,e){e.forEach((n,r)=>{const i=r.key.getCollectionGroup(),s=t.Uo.get(i)||he.min();r.readTime.compareTo(s)>0&&t.Uo.set(i,r.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aS{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.Yo=0,this.Zo=null,this.Xo=!0}ea(){this.Yo===0&&(this.ta("Unknown"),this.Zo=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Zo=null,this.na("Backend didn't respond within 10 seconds."),this.ta("Offline"),Promise.resolve())))}ra(e){this.state==="Online"?this.ta("Unknown"):(this.Yo++,this.Yo>=1&&(this.ia(),this.na(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ta("Offline")))}set(e){this.ia(),this.Yo=0,e==="Online"&&(this.Xo=!1),this.ta(e)}ta(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}na(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Xo?(ur(n),this.Xo=!1):ee("OnlineStateTracker",n)}ia(){this.Zo!==null&&(this.Zo.cancel(),this.Zo=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qn="RemoteStore";class lS{constructor(e,n,r,i,s){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.sa=[],this._a=new Map,this.oa=new Map,this.aa=new Map,this.ua=new Xr(1e3),this.ca=new Xr(1001),this.la=new Set,this.Ea=[],this.ha=s,this.ha.Qe(o=>{r.enqueueAndForget(async()=>{Mi(this)&&(ee(qn,"Restarting streams for network reachability change."),await async function(c){const B=pe(c);B.la.add(4),await Ha(B),B.Ta.set("Unknown"),B.la.delete(4),await Cc(B)}(this))})}),this.Ta=new aS(r,i)}}async function Cc(t){if(Mi(t))for(const e of t.Ea)await e(!0)}async function Ha(t){for(const e of t.Ea)await e(!1)}function Uh(t,e){return t.oa.get(e)||void 0}function wx(t,e){const n=pe(t),r=Uh(n,e.targetId);if(r!==void 0&&n._a.has(r))return;const i=function(a,c){const B=Uh(a,c);B!==void 0&&a.aa.delete(B);const h=function(g,m){return m%2!=0?g.ca.next():g.ua.next()}(a,c);return a.oa.set(c,h),a.aa.set(h,c),h}(n,e.targetId);ee(qn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,i);const s=new er(e.target,i,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);n._a.set(i,s),Tp(n)?bp(n):Js(n).Yt()&&_p(n,s)}function wp(t,e){const n=pe(t),r=Js(n),i=Uh(n,e);ee(qn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,i),n._a.delete(i),n.oa.delete(e),n.aa.delete(i),r.Yt()&&_x(n,i),n._a.size===0&&(r.Yt()?r.en():Mi(n)&&n.Ta.set("Unknown"))}function _p(t,e){if(t.Pa.J(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(he.min())>0){const n=t.aa.get(e.targetId);if(n===void 0)return void ee(qn,"SDK target ID not found for remote ID: "+e.targetId);const r=t.remoteSyncer.getRemoteKeysForTarget(n).size;e=e.withExpectedCount(r)}Js(t).Pn(e)}function _x(t,e){t.Pa.J(e),Js(t).In(e)}function bp(t){t.Pa=new e2({getRemoteKeysForTarget:e=>{const n=t.aa.get(e);return n!==void 0?t.remoteSyncer.getRemoteKeysForTarget(n):ge()},ye:e=>t._a.get(e)||null,Ve:()=>t.datastore.serializer.databaseId}),Js(t).start(),t.Ta.ea()}function Tp(t){return Mi(t)&&!Js(t).Jt()&&t._a.size>0}function Mi(t){return pe(t).la.size===0}function bx(t){t.Pa=void 0}async function uS(t){t.Ta.set("Online")}async function cS(t){t._a.forEach((e,n)=>{_p(t,e)})}async function BS(t,e){bx(t),Tp(t)?(t.Ta.ra(e),bp(t)):t.Ta.set("Unknown")}async function hS(t,e,n){if(t.Ta.set("Online"),e instanceof ky&&e.state===2&&e.cause)try{await async function(i,s){const o=s.cause;for(const a of s.targetIds){if(i._a.has(a)){const c=i.aa.get(a);c!==void 0&&(await i.remoteSyncer.rejectListen(c,o),i.oa.delete(c),i.aa.delete(a)),i._a.delete(a)}i.Pa.removeTarget(a)}}(t,e)}catch(r){ee(qn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Lu(t,r)}else if(e instanceof ql?t.Pa._e(e):e instanceof Py?t.Pa.he(e):t.Pa.ue(e),!n.isEqual(he.min()))try{const r=await Dx(t.localStore);n.compareTo(r)>=0&&await function(s,o){const a=s.Pa.fe(o);a.targetChanges.forEach((B,h)=>{if(B.resumeToken.approximateByteSize()>0){const p=s._a.get(h);p&&s._a.set(h,p.withResumeToken(B.resumeToken,o))}}),a.targetMismatches.forEach((B,h)=>{const p=s._a.get(B);if(!p)return;s._a.set(B,p.withResumeToken(tt.EMPTY_BYTE_STRING,p.snapshotVersion)),_x(s,B);const g=new er(p.target,B,h,p.sequenceNumber);_p(s,g)});const c=function(h,p){const g=new Map;p.targetChanges.forEach((D,N)=>{const M=h.aa.get(N);M!==void 0&&g.set(M,D)});let m=new Ge(me);return p.targetMismatches.forEach((D,N)=>{const M=h.aa.get(D);M!==void 0&&(m=m.insert(M,N))}),new ja(p.snapshotVersion,g,m,p.documentUpdates,p.augmentedDocumentUpdates,p.resolvedLimboDocuments)}(s,a);return s.remoteSyncer.applyRemoteEvent(c)}(t,n)}catch(r){ee(qn,"Failed to raise snapshot:",r),await Lu(t,r)}}async function Lu(t,e,n){if(!Gs(e))throw e;t.la.add(1),await Ha(t),t.Ta.set("Offline"),n||(n=()=>Dx(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{ee(qn,"Retrying IndexedDB access"),await n(),t.la.delete(1),await Cc(t)})}function Tx(t,e){return e().catch(n=>Lu(t,n,e))}async function Ec(t){const e=pe(t),n=Zr(e);let r=e.sa.length>0?e.sa[e.sa.length-1].batchId:Wd;for(;dS(e);)try{const i=await iS(e.localStore,r);if(i===null){e.sa.length===0&&n.en();break}r=i.batchId,pS(e,i)}catch(i){await Lu(e,i)}Ix(e)&&Sx(e)}function dS(t){return Mi(t)&&t.sa.length<10}function pS(t,e){t.sa.push(e);const n=Zr(t);n.Yt()&&n.Rn&&n.An(e.mutations)}function Ix(t){return Mi(t)&&!Zr(t).Jt()&&t.sa.length>0}function Sx(t){Zr(t).start()}async function fS(t){Zr(t).fn()}async function gS(t){const e=Zr(t);for(const n of t.sa)e.An(n.mutations)}async function mS(t,e,n){const r=t.sa.shift(),i=Ep.from(r,e,n);await Tx(t,()=>t.remoteSyncer.applySuccessfulWrite(i)),await Ec(t)}async function CS(t,e){e&&Zr(t).Rn&&await async function(r,i){if(function(o){return qb(o)&&o!==z.ABORTED}(i.code)){const s=r.sa.shift();Zr(r).Xt(),await Tx(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Ec(r)}}(t,e),Ix(t)&&Sx(t)}async function iC(t,e){const n=pe(t);n.asyncQueue.verifyOperationInProgress(),ee(qn,"RemoteStore received new credentials");const r=Mi(n);n.la.add(3),await Ha(n),r&&n.Ta.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.la.delete(3),await Cc(n)}async function ES(t,e){const n=pe(t);e?(n.la.delete(2),await Cc(n)):e||(n.la.add(2),await Ha(n),n.Ta.set("Unknown"))}function Js(t){return t.Ia||(t.Ia=function(n,r,i){const s=pe(n);return s.pn(),new F2(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{ct:uS.bind(null,t),Et:cS.bind(null,t),Tt:BS.bind(null,t),Tn:hS.bind(null,t)}),t.Ea.push(async e=>{e?(t.Ia.Xt(),Tp(t)?bp(t):t.Ta.set("Unknown")):(await t.Ia.stop(),bx(t))})),t.Ia}function Zr(t){return t.Ra||(t.Ra=function(n,r,i){const s=pe(n);return s.pn(),new A2(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{ct:()=>Promise.resolve(),Et:fS.bind(null,t),Tt:CS.bind(null,t),Vn:gS.bind(null,t),dn:mS.bind(null,t)}),t.Ea.push(async e=>{e?(t.Ra.Xt(),await Ec(t)):(await t.Ra.stop(),t.sa.length>0&&(ee(qn,`Stopping write stream with ${t.sa.length} pending writes`),t.sa=[]))})),t.Ra}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yS{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Aa(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Aa(this.observer.error,e):ur("Uncaught Error in snapshot listener:",e.toString()))}Va(){this.muted=!0}Aa(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ip{constructor(e,n,r,i,s){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new wi,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,i,s){const o=Date.now()+r,a=new Ip(e,n,o,i,s);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new re(z.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Sp(t,e){if(ur("AsyncQueue",`${e}: ${t}`),Gs(t))return new re(z.UNAVAILABLE,`${e}: ${t}`);throw t}class sC{constructor(){this.activeTargetIds=$b()}Ba(e){this.activeTargetIds=this.activeTargetIds.add(e)}Ua(e){this.activeTargetIds=this.activeTargetIds.delete(e)}La(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class xS{constructor(){this.fu=new sC,this.mu={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.fu.Ba(e),this.mu[e]||"not-current"}updateQueryState(e,n,r){this.mu[e]=n}removeLocalQueryTarget(e){this.fu.Ua(e)}isLocalQueryTarget(e){return this.fu.activeTargetIds.has(e)}clearQueryState(e){delete this.mu[e]}getAllActiveQueryTargets(){return this.fu.activeTargetIds}isActiveQueryTarget(e){return this.fu.activeTargetIds.has(e)}start(){return this.fu=new sC,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}function _B(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _i{static emptySet(e){return new _i(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ce.comparator(n.key,r.key):(n,r)=>ce.comparator(n.key,r.key),this.keyedMap=Yi(),this.sortedSet=new Ge(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof _i)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new _i;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oC{constructor(){this.pu=new Ge(ce.comparator)}track(e){const n=e.doc.key,r=this.pu.get(n);r?e.type!==0&&r.type===3?this.pu=this.pu.insert(n,e):e.type===3&&r.type!==1?this.pu=this.pu.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.pu=this.pu.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.pu=this.pu.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.pu=this.pu.remove(n):e.type===1&&r.type===2?this.pu=this.pu.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.pu=this.pu.insert(n,{type:2,doc:e.doc}):ue(63341,{we:e,gu:r}):this.pu=this.pu.insert(n,e)}yu(){const e=[];return this.pu.inorderTraversal((n,r)=>{e.push(r)}),e}}class Ps{constructor(e,n,r,i,s,o,a,c,B){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=c,this.hasCachedResults=B}static fromInitialDocuments(e,n,r,i,s){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new Ps(e,n,_i.emptySet(n),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&gc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let i=0;i<n.length;i++)if(n[i].type!==r[i].type||!n[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vS{constructor(){this.wu=void 0,this.bu=[]}Su(){return this.bu.some(e=>e.vu())}}class DS{constructor(){this.queries=aC(),this.onlineState="Unknown",this.Du=new Set}terminate(){(function(n,r){const i=pe(n),s=i.queries;i.queries=aC(),s.forEach((o,a)=>{for(const c of a.bu)c.onError(r)})})(this,new re(z.ABORTED,"Firestore shutting down"))}}function aC(){return new ji(t=>gx(t),gc)}async function wS(t,e){const n=pe(t);let r=3;const i=e.query;let s=n.queries.get(i);s?!s.Su()&&e.vu()&&(r=2):(s=new vS,r=e.vu()?0:1);try{switch(r){case 0:s.wu=await n.onListen(i,!0);break;case 1:s.wu=await n.onListen(i,!1);break;case 2:await n.onFirstRemoteStoreListen(i)}}catch(o){const a=Sp(o,`Initialization of query '${ot(e.query)?rr(e.query):Mo(e.query)}' failed`);return void e.onError(a)}n.queries.set(i,s),s.bu.push(e),e.xu(n.onlineState),s.wu&&e.Cu(s.wu)&&Fp(n)}async function _S(t,e){const n=pe(t),r=e.query;let i=3;const s=n.queries.get(r);if(s){const o=s.bu.indexOf(e);o>=0&&(s.bu.splice(o,1),s.bu.length===0?i=e.vu()?0:1:!s.Su()&&e.vu()&&(i=2))}switch(i){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function bS(t,e){const n=pe(t);let r=!1;for(const i of e){const s=i.query,o=n.queries.get(s);if(o){for(const a of o.bu)a.Cu(i)&&(r=!0);o.wu=i}}r&&Fp(n)}function TS(t,e,n){const r=pe(t),i=r.queries.get(e);if(i)for(const s of i.bu)s.onError(n);r.queries.delete(e)}function Fp(t){t.Du.forEach(e=>{e.next()})}var zh;(function(t){t.Default="default",t.Cache="cache"})(zh||(zh={}));class IS{constructor(e,n,r){this.query=e,this.Fu=n,this.Ou=!1,this.Mu=null,this.onlineState="Unknown",this.options=r||{}}Cu(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new Ps(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Ou?this.Nu(e)&&(this.Fu.next(e),n=!0):this.Lu(e,this.onlineState)&&(this.Bu(e),n=!0),this.Mu=e,n}onError(e){this.Fu.error(e)}xu(e){this.onlineState=e;let n=!1;return this.Mu&&!this.Ou&&this.Lu(this.Mu,e)&&(this.Bu(this.Mu),n=!0),n}Lu(e,n){if(!e.fromCache||!this.vu())return!0;const r=n!=="Offline";return(!this.options.waitForSyncWhenOnline||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Nu(e){if(e.docChanges.length>0)return!0;const n=this.Mu&&this.Mu.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}Bu(e){e=Ps.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Ou=!0,this.Fu.next(e)}vu(){return this.options.source!==zh.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fx{constructor(e){this.key=e}}class Ax{constructor(e){this.key=e}}class SS{constructor(e,n){this.query=e,this.zu=n,this.ju=null,this.hasCachedResults=!1,this.current=!1,this.Hu=ge(),this.mutatedKeys=ge(),this.Ju=ot(e)?Gh(e):Zd(e),this.Yu=new _i(this.Ju)}get Zu(){return this.zu}Xu(e,n){const r=n?n.ec:new oC,i=n?n.Yu:this.Yu;let s=n?n.mutatedKeys:this.mutatedKeys,o=i,a=!1;const[c,B]=this.tc(this.query,i);e.inorderTraversal((p,g)=>{const m=i.get(p),D=LI(this.query,g)?g:null,N=!!m&&this.mutatedKeys.has(m.key),M=!!D&&(D.hasLocalMutations||this.mutatedKeys.has(D.key)&&D.hasCommittedMutations);let T=!1;m&&D?m.data.isEqual(D.data)?N!==M&&(r.track({type:3,doc:D}),T=!0):this.nc(m,D)||(r.track({type:2,doc:D}),T=!0,(c&&this.Ju(D,c)>0||B&&this.Ju(D,B)<0)&&(a=!0)):!m&&D?(r.track({type:0,doc:D}),T=!0):m&&!D&&(r.track({type:1,doc:m}),T=!0,(c||B)&&(a=!0)),T&&(D?(o=o.add(D),s=M?s.add(p):s.delete(p)):(o=o.delete(p),s=s.delete(p)))});const h=this.rc(this.query);if(h)if(ot(this.query)){const p=[];o.forEach(D=>p.push(D));const g=yx(this.query,p);let m=new _i(Gh(this.query));for(const D of g)m=m.add(D);o.forEach(D=>{m.has(D.key)||(s=s.delete(D.key),r.track({type:1,doc:D}))}),o=m}else{const p=this.sc(this.query);for(;o.size>h;){const g=p==="F"?o.last():o.first();o=o.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}}return{Yu:o,ec:r,Oo:a,mutatedKeys:s}}rc(e){var n;return ot(e)?(n=wB(e))==null?void 0:n.limit:e.limit||void 0}sc(e){if(ot(e)){const n=wB(e);return n&&n.limit<0?"L":"F"}return e.limitType}tc(e,n){var r;if(ot(e)){const i=(r=wB(e))==null?void 0:r.limit;return[n.size===i?n.last():null,null]}return[e.limitType==="F"&&n.size===this.rc(this.query)?n.last():null,e.limitType==="L"&&n.size===this.rc(this.query)?n.first():null]}nc(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,i){const s=this.Yu;this.Yu=e.Yu,this.mutatedKeys=e.mutatedKeys;const o=e.ec.yu();o.sort((h,p)=>function(m,D){const N=M=>{switch(M){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ue(20277,{we:M})}};return N(m)-N(D)}(h.type,p.type)||this.Ju(h.doc,p.doc)),this._c(r),i=i??!1;const a=n&&!i?this.oc():[],c=this.Hu.size===0&&this.current&&!i?1:0,B=c!==this.ju;return this.ju=c,o.length!==0||B?{snapshot:new Ps(this.query,e.Yu,s,o,e.mutatedKeys,c===0,B,!1,!!r&&r.resumeToken.approximateByteSize()>0),ac:a}:{ac:a}}xu(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Yu:this.Yu,ec:new oC,mutatedKeys:this.mutatedKeys,Oo:!1},!1)):{ac:[]}}uc(e){return!this.zu.has(e)&&!!this.Yu.has(e)&&!this.Yu.get(e).hasLocalMutations}_c(e){e&&(e.addedDocuments.forEach(n=>this.zu=this.zu.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.zu=this.zu.delete(n)),this.current=e.current)}oc(){if(!this.current)return[];const e=this.Hu;this.Hu=ge(),this.Yu.forEach(r=>{this.uc(r.key)&&(this.Hu=this.Hu.add(r.key))});const n=[];return e.forEach(r=>{this.Hu.has(r)||n.push(new Ax(r))}),this.Hu.forEach(r=>{e.has(r)||n.push(new Fx(r))}),n}cc(e){this.zu=e.Wo,this.Hu=ge();const n=this.Xu(e.documents);return this.applyChanges(n,!0)}lc(){return Ps.fromInitialDocuments(this.query,this.Yu,this.mutatedKeys,this.ju===0,this.hasCachedResults)}}const Ap="SyncEngine";class FS{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class AS{constructor(e){this.key=e,this.Ec=!1}}class RS{constructor(e,n,r,i,s,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hc={},this.Tc=new ji(a=>gx(a),gc),this.Pc=new Map,this.Ic=new Set,this.Rc=new Ge(ce.comparator),this.Ac=new Map,this.Vc=new yp,this.dc={},this.fc=new Map,this.mc=Xr.bs(),this.onlineState="Unknown",this.gc=void 0}get isPrimaryClient(){return this.gc===!0}}async function NS(t,e,n=!0){const r=Ox(t);let i;const s=r.Tc.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lc()):i=await Rx(r,e,n,!0),i}async function PS(t,e){const n=Ox(t);await Rx(n,e,!0,!1)}async function Rx(t,e,n,r){const i=await sS(t.localStore,ot(e)?e:Gn(e)),s=i.targetId,o=t.sharedClientState.addLocalQueryTarget(s,n);let a;return r&&(a=await kS(t,e,s,o==="current",i.resumeToken)),t.isPrimaryClient&&n&&wx(t.remoteStore,i),a}async function kS(t,e,n,r,i){t.yc=(p,g,m)=>async function(N,M,T,v){let A=M.view.Xu(T);A.Oo&&(A=await rC(N.localStore,M.query,!1).then(({documents:x})=>M.view.Xu(x,A)));const G=v&&v.targetChanges.get(M.targetId),J=v&&v.targetMismatches.get(M.targetId)!=null,Y=M.view.applyChanges(A,N.isPrimaryClient,G,J);return uC(N,M.targetId,Y.ac),Y.snapshot}(t,p,g,m);const s=await rC(t.localStore,e,!0),o=new SS(e,s.Wo),a=o.Xu(s.documents),c=Va.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",i),B=o.applyChanges(a,t.isPrimaryClient,c);uC(t,n,B.ac);const h=new FS(e,n,o);return t.Tc.set(e,h),t.Pc.has(n)?t.Pc.get(n).push(e):t.Pc.set(n,[e]),B.snapshot}async function LS(t,e,n){const r=pe(t),i=r.Tc.get(e),s=r.Pc.get(i.targetId);if(s.length>1)return r.Pc.set(i.targetId,s.filter(o=>!gc(o,e))),void r.Tc.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Hh(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),n&&wp(r.remoteStore,i.targetId),Jh(r,i.targetId)}).catch(Ms)):(Jh(r,i.targetId),await Hh(r.localStore,i.targetId,!0))}async function OS(t,e){const n=pe(t),r=n.Tc.get(e),i=n.Pc.get(r.targetId);n.isPrimaryClient&&i.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),wp(n.remoteStore,r.targetId))}async function jS(t,e,n){const r=JS(t);try{const i=await function(o,a){const c=pe(o),B=Te.now(),h=a.reduce((m,D)=>m.add(D.key),ge());let p,g;return c.persistence.runTransaction("Locally write mutations","readwrite",m=>{let D=Ut(),N=ge();return c.ko.getEntries(m,h).next(M=>{D=M,D.forEach((T,v)=>{v.isValidDocument()||(N=N.add(T))})}).next(()=>c.localDocuments.getOverlayedDocuments(m,D)).next(M=>{p=M;const T=[];for(const v of a){const A=wb(v,p.get(v.key).overlayedDocument);A!=null&&T.push(new Oi(v.key,A,dy(A.value.mapValue),nr.exists(!0)))}return c.mutationQueue.addMutationBatch(m,B,T,a)}).next(M=>{g=M;const T=M.applyToLocalDocumentSet(p,N);return c.documentOverlayCache.saveOverlays(m,M.batchId,T)})}).then(()=>({batchId:g.batchId,changes:Ry(p)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,a,c){let B=o.dc[o.currentUser.toKey()];B||(B=new Ge(me)),B=B.insert(a,c),o.dc[o.currentUser.toKey()]=B}(r,i.batchId,n),await Ua(r,i.changes),await Ec(r.remoteStore)}catch(i){const s=Sp(i,"Failed to persist write");n.reject(s)}}async function Nx(t,e){const n=pe(t);try{const r=await nS(n.localStore,e);e.targetChanges.forEach((i,s)=>{const o=n.Ac.get(s);o&&(oe(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.Ec=!0:i.modifiedDocuments.size>0?oe(o.Ec,14607):i.removedDocuments.size>0&&(oe(o.Ec,42227),o.Ec=!1))}),await Ua(n,r,e)}catch(r){await Ms(r)}}function lC(t,e,n){const r=pe(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const i=[];r.Tc.forEach((s,o)=>{const a=o.view.xu(e);a.snapshot&&i.push(a.snapshot)}),function(o,a){const c=pe(o);c.onlineState=a;let B=!1;c.queries.forEach((h,p)=>{for(const g of p.bu)g.xu(a)&&(B=!0)}),B&&Fp(c)}(r.eventManager,e),i.length&&r.hc.Tn(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function VS(t,e,n){const r=pe(t);r.sharedClientState.updateQueryState(e,"rejected",n);const i=r.Ac.get(e),s=i&&i.key;if(s){let o=new Ge(ce.comparator);o=o.insert(s,_t.newNoDocument(s,he.min()));const a=ge().add(s),c=new ja(he.min(),new Map,new Ge(me),o,Ut(),a);await Nx(r,c),r.Rc=r.Rc.remove(s),r.Ac.delete(e),Rp(r)}else await Hh(r.localStore,e,!1).then(()=>Jh(r,e,n)).catch(Ms)}async function MS(t,e){const n=pe(t),r=e.batch.batchId;try{const i=await tS(n.localStore,e);kx(n,r,null),Px(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ua(n,i)}catch(i){await Ms(i)}}async function GS(t,e,n){const r=pe(t);try{const i=await function(o,a){const c=pe(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",B=>{let h;return c.mutationQueue.lookupMutationBatch(B,a).next(p=>(oe(p!==null,37113),h=p.keys(),c.mutationQueue.removeMutationBatch(B,p))).next(()=>c.mutationQueue.performConsistencyCheck(B)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(B,h,a)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(B,h)).next(()=>c.localDocuments.getDocuments(B,h))})}(r.localStore,e);kx(r,e,n),Px(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Ua(r,i)}catch(i){await Ms(i)}}function Px(t,e){(t.fc.get(e)||[]).forEach(n=>{n.resolve()}),t.fc.delete(e)}function kx(t,e,n){const r=pe(t);let i=r.dc[r.currentUser.toKey()];if(i){const s=i.get(e);s&&(n?s.reject(n):s.resolve(),i=i.remove(e)),r.dc[r.currentUser.toKey()]=i}}function Jh(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Pc.get(e))t.Tc.delete(r),n&&t.hc.wc(r,n);t.Pc.delete(e),t.isPrimaryClient&&t.Vc.e_(e).forEach(r=>{t.Vc.containsKey(r)||Lx(t,r)})}function Lx(t,e){t.Ic.delete(e.path.canonicalString());const n=t.Rc.get(e);n!==null&&(wp(t.remoteStore,n),t.Rc=t.Rc.remove(e),t.Ac.delete(n),Rp(t))}function uC(t,e,n){for(const r of n)r instanceof Fx?(t.Vc.addReference(r.key,e),HS(t,r)):r instanceof Ax?(ee(Ap,"Document no longer in limbo: "+r.key),t.Vc.removeReference(r.key,e),t.Vc.containsKey(r.key)||Lx(t,r.key)):ue(19791,{bc:r})}function HS(t,e){const n=e.key,r=n.path.canonicalString();t.Rc.get(n)||t.Ic.has(r)||(ee(Ap,"New document in limbo: "+n),t.Ic.add(r),Rp(t))}function Rp(t){for(;t.Ic.size>0&&t.Rc.size<t.maxConcurrentLimboResolutions;){const e=t.Ic.values().next().value;t.Ic.delete(e);const n=new ce(Se.fromString(e)),r=t.mc.next();t.Ac.set(r,new AS(n)),t.Rc=t.Rc.insert(n,r),wx(t.remoteStore,new er(Gn(Xd(n.path)),r,"TargetPurposeLimboResolution",uc.wn))}}async function Ua(t,e,n){const r=pe(t),i=[],s=[],o=[];r.Tc.isEmpty()||(r.Tc.forEach((a,c)=>{o.push(r.yc(c,e,n).then(B=>{var h;if((B||n)&&r.isPrimaryClient){const p=B?!B.fromCache:(h=n==null?void 0:n.targetChanges.get(c.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(c.targetId,p?"current":"not-current")}if(B){i.push(B);const p=vp.mo(c.targetId,B);s.push(p)}}))}),await Promise.all(o),r.hc.Tn(i),await async function(c,B){const h=pe(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",p=>H.forEach(B,g=>H.forEach(g.Vo,m=>h.persistence.referenceDelegate.addReference(p,g.targetId,m)).next(()=>H.forEach(g.fo,m=>h.persistence.referenceDelegate.removeReference(p,g.targetId,m)))))}catch(p){if(!Gs(p))throw p;ee(Dp,"Failed to update sequence numbers: "+p)}for(const p of B){const g=p.targetId;if(!p.fromCache){const m=h.Lo.get(g),D=m.snapshotVersion,N=m.withLastLimboFreeSnapshotVersion(D);h.Lo=h.Lo.insert(g,N)}}}(r.localStore,s))}async function US(t,e){const n=pe(t);if(!n.currentUser.isEqual(e)){ee(Ap,"User change. New user:",e.toKey());const r=await vx(n.localStore,e);n.currentUser=e,function(s,o){s.fc.forEach(a=>{a.forEach(c=>{c.reject(new re(z.CANCELLED,o))})}),s.fc.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ua(n,r.$o)}}function zS(t,e){const n=pe(t),r=n.Ac.get(e);if(r&&r.Ec)return ge().add(r.key);{let i=ge();const s=n.Pc.get(e);if(!s)return i;for(const o of s??[]){const a=n.Tc.get(o);i=i.unionWith(a.view.Zu)}return i}}function Ox(t){const e=pe(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=Nx.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=zS.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=VS.bind(null,e),e.hc.Tn=bS.bind(null,e.eventManager),e.hc.wc=TS.bind(null,e.eventManager),e}function JS(t){const e=pe(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=MS.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=GS.bind(null,e),e}class Ou{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=lc(e.databaseInfo.databaseId),this.sharedClientState=this.vc(e),this.persistence=this.Dc(e),await this.persistence.start(),this.localStore=this.xc(e),this.gcScheduler=this.Cc(e,this.localStore),this.indexBackfillerScheduler=this.Fc(e,this.localStore)}Cc(e,n){return null}Fc(e,n){return null}xc(e){return eS(this.persistence,new $I,e.initialUser,this.serializer)}Dc(e){return new xx(xp.b_,this.serializer)}vc(e){return new xS}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ou.provider={build:()=>new Ou};class qS extends Ou{constructor(e){super(),this.cacheSizeBytes=e}Cc(e,n){oe(this.persistence.referenceDelegate instanceof ku,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new H2(r,e.asyncQueue,n)}Dc(e){const n=this.cacheSizeBytes!==void 0?Vt.withCacheSize(this.cacheSizeBytes):Vt.DEFAULT;return new xx(r=>ku.b_(r,n),this.serializer)}}class qh{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>lC(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=US.bind(null,this.syncEngine),await ES(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new DS}()}createDatastore(e){const n=lc(e.databaseInfo.databaseId),r=S2(e.databaseInfo);return P2(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,i,s,o,a){return new lS(r,i,s,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>lC(this.syncEngine,n,0),function(){return Jm.Ye()?new Jm:new _2}())}createSyncEngine(e,n){return function(i,s,o,a,c,B,h){const p=new RS(i,s,o,a,c,B);return h&&(p.gc=!0),p}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(i){const s=pe(i);ee(qn,"RemoteStore shutting down."),s.la.add(5),await Ha(s),s.ha.shutdown(),s.Ta.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}qh.provider={build:()=>new qh};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ei="FirestoreClient";class KS{constructor(e,n,r,i,s){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this._databaseInfo=i,this.user=Dt.UNAUTHENTICATED,this.clientId=qd.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{ee(ei,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(ee(ei,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new wi;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Sp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function bB(t,e){t.asyncQueue.verifyOperationInProgress(),ee(ei,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async i=>{r.isEqual(i)||(await vx(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function cC(t,e){t.asyncQueue.verifyOperationInProgress();const n=await WS(t);ee(ei,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>iC(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,i)=>iC(e.remoteStore,i)),t._onlineComponents=e}async function WS(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){ee(ei,"Using user provided OfflineComponentProvider");try{await bB(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(i){return i.name==="FirebaseError"?i.code===z.FAILED_PRECONDITION||i.code===z.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(n))throw n;Sn("Error using user provided cache. Falling back to memory cache: "+n),await bB(t,new Ou)}}else ee(ei,"Using default OfflineComponentProvider"),await bB(t,new qS(void 0));return t._offlineComponents}async function jx(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(ee(ei,"Using user provided OnlineComponentProvider"),await cC(t,t._uninitializedComponentsProvider._online)):(ee(ei,"Using default OnlineComponentProvider"),await cC(t,new qh))),t._onlineComponents}function QS(t){return jx(t).then(e=>e.syncEngine)}async function BC(t){const e=await jx(t),n=e.eventManager;return n.onListen=NS.bind(null,e.syncEngine),n.onUnlisten=LS.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=PS.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=OS.bind(null,e.syncEngine),n}function YS(t,e,n,r){const i=new yS(r),s=new IS(e,i,n);return t.asyncQueue.enqueueAndForget(async()=>wS(await BC(t),s)),()=>{i.Va(),t.asyncQueue.enqueueAndForget(async()=>_S(await BC(t),s))}}function $S(t,e){const n=new wi;return t.asyncQueue.enqueueAndForget(async()=>jS(await QS(t),e,n)),n.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Vx=class{constructor(e,n,r,i,s){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new lt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new XS(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){var e;return((e=this._document)==null?void 0:e.data.clone().value.mapValue.fields)??void 0}get(e){if(this._document){const n=this._document.data.field(Bc("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}},XS=class extends Vx{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZS{convertValue(e,n="none"){switch(nt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return He(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(Kr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ue(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Li(e,(i,s)=>{r[i]=this.convertValue(s,n)}),r}convertVectorValue(e){var r,i,s;const n=(s=(i=(r=e.fields)==null?void 0:r[da].arrayValue)==null?void 0:i.values)==null?void 0:s.map(o=>He(o.doubleValue));return new Kt(n)}convertGeoPoint(e){return new Un(He(e.latitude),He(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=La(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(Fs(e));default:return null}}convertTimestamp(e){const n=qr(e);return new Te(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Se.fromString(e);oe(Hy(r),9688,{name:e});const i=new Ba(r.get(1),r.get(3)),s=new ce(r.popFirst(5));return i.isEqual(n)||ur(`A document reference to ${s} refers to a different database (${i.projectId}/${i.database}), which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eF(t,e,n){let r;return r=t?t.toFirestore(e):e,r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hC="AsyncQueue";class dC{constructor(e=Promise.resolve()){this.$c=[],this.Kc=!1,this.Qc=[],this.Wc=null,this.Gc=!1,this.zc=!1,this.jc=[],this.Ht=new Wy(this,"async_queue_retry"),this.Hc=()=>{const r=_B();r&&ee(hC,"Visibility state changed to "+r.visibilityState),this.Ht.$t()},this.Jc=e;const n=_B();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.Hc)}get isShuttingDown(){return this.Kc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Yc(),this.Zc(e)}enterRestrictedMode(e){if(!this.Kc){this.Kc=!0,this.zc=e||!1;const n=_B();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Hc)}}enqueue(e){if(this.Yc(),this.Kc)return new Promise(()=>{});const n=new wi;return this.Zc(()=>this.Kc&&this.zc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.$c.push(e),this.Xc()))}async Xc(){if(this.$c.length!==0){try{await this.$c[0](),this.$c.shift(),this.Ht.reset()}catch(e){if(!Gs(e))throw e;ee(hC,"Operation failed with retryable error: "+e)}this.$c.length>0&&this.Ht.kt(()=>this.Xc())}}Zc(e){const n=this.Jc.then(()=>(this.Gc=!0,e().catch(r=>{throw this.Wc=r,this.Gc=!1,ur("INTERNAL UNHANDLED ERROR: ",pC(r)),r}).then(r=>(this.Gc=!1,r))));return this.Jc=n,n}enqueueAfterDelay(e,n,r){this.Yc(),this.jc.indexOf(e)>-1&&(n=0);const i=Ip.createAndSchedule(this,e,n,r,s=>this.el(s));return this.Qc.push(i),i}Yc(){this.Wc&&ue(47125,{tl:pC(this.Wc)})}verifyOperationInProgress(){}async nl(){let e;do e=this.Jc,await e;while(e!==this.Jc)}rl(e){for(const n of this.Qc)if(n.timerId===e)return!0;return!1}il(e){return this.nl().then(()=>{this.Qc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.Qc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.nl()})}sl(e){this.jc.push(e)}el(e){const n=this.Qc.indexOf(e);this.Qc.splice(n,1)}}function pC(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}class ju extends ip{constructor(e,n,r,i){super(e,n,r,i),this.type="firestore",this._queue=new dC,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new dC(e),this._firestoreClient=void 0,await e}}}function tF(t,e){const n=typeof t=="object"?t:C_(),r=typeof t=="string"?t:wu,i=d_(n,"firestore").getImmediate({identifier:r});if(!i._initialized){const s=ow("firestore");s&&J2(i,...s)}return i}function Mx(t){if(t._terminated)throw new re(z.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||nF(t),t._firestoreClient}function nF(t){var r,i,s,o;const e=t._freezeSettings(),n=L2(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,(i=t._app)==null?void 0:i.options.apiKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((o=e.localCache)!=null&&o._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new KS(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(c){const B=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(B),_online:B}}(t._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gx extends ZS{constructor(e){super(),this.firestore=e}convertBytes(e){return new pn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new lt(this.firestore,null,n)}}class bo{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class bi extends Vx{constructor(e,n,r,i,s,o){super(e,n,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Wl(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(Bc("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new re(z.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=bi._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}bi._jsonSchemaVersion="firestore/documentSnapshot/1.0",bi._jsonSchema={type:Ze("string",bi._jsonSchemaVersion),bundleSource:Ze("string","DocumentSnapshot"),bundleName:Ze("string"),bundle:Ze("string")};class Wl extends bi{data(e={}){return super.data(e)}}class ys{constructor(e,n,r,i){this._firestore=e,this._userDataWriter=n,this._snapshot=i,this.metadata=new bo(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new Wl(this._firestore,this._userDataWriter,r.key,r,new bo(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new re(z.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(a=>{ot(i._snapshot.query)?Gh(i._snapshot.query):Zd(i.query._query);const c=new Wl(i._firestore,i._userDataWriter,a.doc.key,a.doc,new bo(i._snapshot.mutatedKeys.has(a.doc.key),i._snapshot.fromCache),i.query.converter);return a.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(a=>s||a.type!==3).map(a=>{const c=new Wl(i._firestore,i._userDataWriter,a.doc.key,a.doc,new bo(i._snapshot.mutatedKeys.has(a.doc.key),i._snapshot.fromCache),i.query.converter);let B=-1,h=-1;return a.type!==0&&(B=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:rF(a.type),doc:c,oldIndex:B,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new re(z.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=ys._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=qd.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(n.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function rF(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ue(61501,{type:t})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ys._jsonSchemaVersion="firestore/querySnapshot/1.0",ys._jsonSchema={type:Ze("string",ys._jsonSchemaVersion),bundleSource:Ze("string","QuerySnapshot"),bundleName:Ze("string"),bundle:Ze("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iF(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new re(z.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fC(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const i=n;for(const s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(t,["next","error","complete"])}function gC(t,e,n){t=Cs(t,lt);const r=Cs(t.firestore,ju),i=eF(t.converter,e),s=Q2(r);return oF(r,[Y2(s,"setDoc",t._key,i,t.converter!==null,n).toMutation(t._key,nr.none())])}function sF(t,...e){var B,h,p;t=aa(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||fC(e[r])||(n=e[r++]);const i={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(fC(e[r])){const g=e[r];e[r]=(B=g.next)==null?void 0:B.bind(g),e[r+1]=(h=g.error)==null?void 0:h.bind(g),e[r+2]=(p=g.complete)==null?void 0:p.bind(g)}let s,o,a;if(t instanceof lt)o=Cs(t.firestore,ju),a=Xd(t._key.path),s={next:g=>{e[r]&&e[r](aF(o,t,g))},error:e[r+1],complete:e[r+2]};else{const g=Cs(t,cc);o=Cs(g.firestore,ju),a=g._query;const m=new Gx(o);s={next:D=>{e[r]&&e[r](new ys(o,m,g,D))},error:e[r+1],complete:e[r+2]},iF(t._query)}const c=Mx(o);return YS(c,a,i,s)}function oF(t,e){const n=Mx(t);return $S(n,e)}function aF(t,e,n){const r=n.docs.get(e._key),i=new Gx(t);return new bi(t,i,e._key,r,new bo(n.hasPendingWrites,n.fromCache),e.converter)}const mC="@firebase/firestore",CC="4.17.2";(function(e,n=!0){ib(m_),vu(new la("firestore",(r,{instanceIdentifier:i,options:s})=>{const o=r.getProvider("app").getImmediate(),a=new ju(new x2(r.getProvider("auth-internal")),new w2(o,r.getProvider("app-check-internal")),pb(o,i),o);return s={useFetchStreams:n,...s},a._setSettings(s),a},"PUBLIC").setMultipleInstances(!0)),ms(mC,CC,e),ms(mC,CC,"esm2020")})();const lF={apiKey:"AIzaSyDlXBhC0qgiX9S-F8x-JKWwqi1rGUDlTwU",authDomain:"global-assets-48957.firebaseapp.com",projectId:"global-assets-48957",storageBucket:"global-assets-48957.firebasestorage.app",messagingSenderId:"23276983280",appId:"1:23276983280:web:2a579e2d7c7c5466a28335"},uF=UE(lF),EC=tF(uF),Hx="/GBL/assets/GBL-My3HzYoo.png";function cF({openModal:t,setCurrentPage:e,currentLang:n,setCurrentLang:r}){const[i,s]=ie.useState(!1),[o,a]=ie.useState(!1);ie.useEffect(()=>{if(!window.googleTranslateElementInit){window.googleTranslateElementInit=()=>{new window.google.translate.TranslateElement({pageLanguage:"en",includedLanguages:"en,th",autoDisplay:!1},"google_translate_element")};const h=document.createElement("script");h.src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit",h.async=!0,document.body.appendChild(h)}},[]);const c=(h,p)=>{r&&r(p),s(!1);const g=window.location.hostname;document.cookie=`googtrans=/en/${h}; path=/; domain=${g}`,document.cookie=`googtrans=/en/${h}; path=/;`;const m=()=>{const M=document.querySelector(".goog-te-combo");if(M){M.value=h,M.dispatchEvent(new Event("change",{bubbles:!0})),M.dispatchEvent(new Event("input",{bubbles:!0}));const T=document.querySelector("iframe.goog-te-banner-frame");if(T&&T.contentDocument){const v=T.contentDocument.querySelector(".goog-te-combo");v&&(v.value=h,v.dispatchEvent(new Event("change",{bubbles:!0})))}return!0}return!1};m();let D=0;const N=setInterval(()=>{D++,m(),D>=5&&clearInterval(N)},100)},B=(h,p)=>{e&&e(h),a(!1),p?setTimeout(()=>{let g=document.getElementById(p);!g&&p==="projects"&&(g=document.getElementById("projectsCarousel")),g&&g.scrollIntoView({behavior:"smooth",block:"start"})},120):window.scrollTo({top:0,behavior:"smooth"})};return l.jsxs(l.Fragment,{children:[l.jsxs("nav",{className:"nav notranslate",id:"nav",translate:"no",children:[l.jsx("div",{id:"google_translate_element",style:{display:"none"}}),l.jsx("a",{className:"brand",href:"#home",onClick:h=>{h.preventDefault(),B("home","home")},style:{display:"flex",alignItems:"center",marginLeft:"12px"},children:l.jsx("img",{src:Hx,alt:"GLOBAL ASSETS",className:"brand-logo",style:{height:"35px",maxHeight:"none",width:"auto",display:"block",objectFit:"contain",padding:"1px 5px"}})}),l.jsxs("div",{className:"links desktop-links",children:[l.jsx("a",{href:"#about",onClick:h=>{h.preventDefault(),B("home","about")},children:"About"}),l.jsx("a",{href:"#thailand",onClick:h=>{h.preventDefault(),B("thailand")},children:"Thailand Visa"}),l.jsx("a",{href:"#property",onClick:h=>{h.preventDefault(),B("property")},children:"International Real Estate"}),l.jsx("a",{href:"#advisory",onClick:h=>{h.preventDefault(),B("home","advisory")},children:"Residency & Citizenship"}),l.jsx("a",{href:"#events",onClick:h=>{h.preventDefault(),B("events")},children:"Events"})]}),l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",flexShrink:0,marginRight:"8px"},children:[l.jsxs("div",{className:"lang-selector desktop-only",children:[l.jsxs("button",{type:"button",className:"lang-btn",onClick:()=>s(!i),style:{padding:"5px 12px",fontSize:"9px"},children:[l.jsx("span",{children:n||"EN"})," ▾"]}),i&&l.jsxs("div",{className:"lang-dropdown show",children:[l.jsx("a",{href:"#en",onClick:h=>{h.preventDefault(),c("en","EN")},children:"English"}),l.jsx("a",{href:"#th",onClick:h=>{h.preventDefault(),c("th","TH")},children:"ไทย"})]})]}),l.jsx("button",{className:"pill-cta",onClick:h=>{h.preventDefault(),B("home","contact")},style:{whiteSpace:"nowrap",padding:"7px 16px",fontSize:"9px",cursor:"pointer"},children:"CONTACT ↗"}),l.jsx("button",{className:`hamburger-btn ${o?"open":""}`,onClick:()=>a(!o),"aria-label":"Toggle Navigation",style:{position:"relative",zIndex:10001},children:l.jsx("span",{style:{display:"block",lineHeight:1},children:o?"✕":"☰"})})]})]}),o&&l.jsxs("div",{className:"mobile-menu-overlay notranslate",translate:"no",onClick:()=>a(!1),children:[l.jsx("button",{onClick:()=>a(!1),style:{position:"absolute",top:"20px",right:"20px",background:"transparent",border:"1px solid rgba(255, 255, 255, 0.3)",color:"#FFFFFF",width:"36px",height:"36px",borderRadius:"50%",fontSize:"18px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:10002},children:"✕"}),l.jsxs("div",{className:"mobile-menu-content",onClick:h=>h.stopPropagation(),children:[l.jsx("a",{href:"#about",onClick:h=>{h.preventDefault(),B("home","about")},children:"About"}),l.jsx("a",{href:"#thailand",onClick:h=>{h.preventDefault(),B("thailand")},children:"Thailand"}),l.jsx("a",{href:"#property",onClick:h=>{h.preventDefault(),B("property")},children:"International & Real Estate"}),l.jsx("a",{href:"#match",onClick:h=>{h.preventDefault(),B("home","match")},children:"Finder"}),l.jsx("a",{href:"#advisory",onClick:h=>{h.preventDefault(),B("home","advisory")},children:"Residency & Citizenship"}),l.jsx("a",{href:"#events",onClick:h=>{h.preventDefault(),B("events")},children:"Events"}),l.jsx("a",{href:"#contact",onClick:h=>{h.preventDefault(),B("home","contact")},children:"Contact"}),l.jsxs("div",{style:{marginTop:"20px",display:"flex",gap:"12px",justifyContent:"center",width:"100%"},children:[l.jsx("button",{onClick:()=>c("en","EN"),style:{padding:"8px 24px",borderRadius:"100px",background:n==="EN"?"#FE6E46":"rgba(255,255,255,0.1)",color:"#FFF",border:"1px solid rgba(255,255,255,0.2)",fontSize:"11px",fontWeight:600,cursor:"pointer"},children:"EN"}),l.jsx("button",{onClick:()=>c("th","TH"),style:{padding:"8px 24px",borderRadius:"100px",background:n==="TH"?"#FE6E46":"rgba(255,255,255,0.1)",color:"#FFF",border:"1px solid rgba(255,255,255,0.2)",fontSize:"11px",fontWeight:600,cursor:"pointer"},children:"TH"})]})]})]}),l.jsx("style",{children:`
        .goog-te-banner-frame, .skiptranslate, .goog-te-balloon-frame, #goog-gt-tt { display: none !important; }
        body { top: 0px !important; position: static !important; }
        font { background-color: transparent !important; box-shadow: none !important; }

        .nav {
          box-sizing: border-box !important;
          max-width: calc(100vw - 32px) !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          padding: 8px 20px !important;
          top: 12px !important;
          min-height: 48px !important;
          z-index: 1000 !important;
        }

        .desktop-links {
          display: flex !important;
          align-items: center !important;
          gap: 24px !important;
          margin-left: auto !important;
          margin-right: 20px !important;
        }

        .desktop-links a {
          font-size: 9px !important;
          text-transform: uppercase !important;
          letter-spacing: .14em !important;
          font-weight: 600 !important;
          color: inherit !important;
          opacity: 0.8 !important;
          transition: color 0.2s, opacity 0.2s;
          -webkit-font-smoothing: antialiased !important;
          -moz-osx-font-smoothing: grayscale !important;
          white-space: nowrap;
        }

        .desktop-links a:hover {
          color: #FE6E46 !important;
          opacity: 1 !important;
        }

        .hamburger-btn {
          display: none;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: #FFF;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          font-size: 14px;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer;
          flex-shrink: 0;
          padding: 0 !important;
          margin: 0 !important;
          line-height: 1 !important;
        }

        .hamburger-btn.open {
          border-color: #FE6E46 !important;
          color: #FE6E46 !important;
        }

        .mobile-menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 15, 46, 0.96);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          z-index: 9999;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 24px !important;
          box-sizing: border-box !important;
        }

        .mobile-menu-content {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 12px !important;
          width: 100% !important;
          max-width: 320px !important;
          margin: 0 auto !important;
          text-align: center !important;
          box-sizing: border-box !important;
        }

        .mobile-menu-content a {
          color: #FFFFFF;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          width: 100%;
          display: block;
          text-align: center !important;
          box-sizing: border-box !important;
        }

        .mobile-menu-content a:hover {
          color: #FE6E46;
        }

        @media (max-width: 900px) {
          .desktop-links, .desktop-only {
            display: none !important;
          }

          .hamburger-btn {
            display: flex !important;
          }

          .nav {
            padding: 6px 14px !important;
            top: 10px !important;
            min-height: 46px !important;
          }

          .brand {
            margin-left: 0px !important;
          }

          .brand-logo {
            height: 28px !important;
          }

          .pill-cta {
            padding: 6px 12px !important;
            font-size: 8.5px !important;
          }
        }
      `})]})}function BF({setCurrentPage:t}){const e="https://lin.ee/YcqOqt1",n=(r,i)=>{t&&t(r),i?setTimeout(()=>{let s=document.getElementById(i);!s&&(i==="projects"||i==="projectsCarousel")&&(s=document.getElementById("projectsCarousel")||document.getElementById("projects")),s&&s.scrollIntoView({behavior:"smooth",block:"start"})},150):window.scrollTo({top:0,behavior:"smooth"})};return l.jsxs("footer",{className:"gbl-clean-footer",children:[l.jsxs("div",{className:"foot gbl-foot-grid",children:[l.jsxs("div",{className:"gbl-foot-col brand-col",children:[l.jsx("a",{className:"brand notranslate",translate:"no",href:"#home",onClick:r=>{r.preventDefault(),n("home","home")},children:l.jsx("img",{src:Hx,alt:"GLOBAL ASSETS",className:"brand-logo"})}),l.jsx("p",{className:"gbl-foot-desc",children:"General information only. Not legal, tax, financial, immigration or investment advice. Please consult your own professional advisors for advice specific to your situation."})]}),l.jsxs("div",{className:"gbl-foot-col",children:[l.jsx("h4",{className:"gbl-foot-heading notranslate",translate:"no",children:"NAVIGATION"}),l.jsxs("ul",{className:"gbl-foot-list",children:[l.jsx("li",{children:l.jsx("a",{href:"#about",onClick:r=>{r.preventDefault(),n("home","about")},children:"About"})}),l.jsx("li",{children:l.jsx("a",{href:"#thailand",onClick:r=>{r.preventDefault(),n("thailand")},children:"Thailand"})}),l.jsx("li",{children:l.jsx("a",{href:"#property",onClick:r=>{r.preventDefault(),n("property")},children:"International Real Estate"})}),l.jsx("li",{children:l.jsx("a",{href:"#advisory",onClick:r=>{r.preventDefault(),n("home","advisory")},children:"Residency & Citizenship"})}),l.jsx("li",{children:l.jsx("a",{href:"#events",onClick:r=>{r.preventDefault(),n("events")},children:"Events"})}),l.jsx("li",{children:l.jsx("a",{href:"#contact",onClick:r=>{r.preventDefault(),n("home","contact")},style:{color:"#FE6E46",fontWeight:600},children:"Contact ↗︎"})})]})]}),l.jsxs("div",{className:"gbl-foot-col notranslate",translate:"no",children:[l.jsx("h4",{className:"gbl-foot-heading",children:"CONTACT"}),l.jsxs("ul",{className:"gbl-foot-list contact-list",children:[l.jsxs("li",{children:[l.jsx("span",{className:"c-label",children:"Email:"})," ",l.jsx("a",{href:"mailto:hello@gblassets.com",children:"hello@gblassets.com"})]}),l.jsxs("li",{children:[l.jsx("span",{className:"c-label",children:"Tel:"})," ",l.jsx("a",{href:"tel:0882556666",children:"088-255-6666"})]}),l.jsxs("li",{children:[l.jsx("span",{className:"c-label",children:"Website:"})," ",l.jsx("a",{href:"https://www.gblassets.com",target:"_blank",rel:"noopener noreferrer",children:"www.gblassets.com"})]}),l.jsxs("li",{children:[l.jsx("span",{className:"c-label",children:"Line:"})," ",l.jsx("a",{href:e,target:"_blank",rel:"noopener noreferrer",children:"@globalassets"})]}),l.jsxs("li",{children:[l.jsx("span",{className:"c-label",children:"Facebook & Instagram:"})," ",l.jsx("a",{href:"https://www.instagram.com/globalassets.thailand",target:"_blank",rel:"noopener noreferrer",children:"globalassets.thailand"})]})]})]})]}),l.jsx("div",{className:"gbl-foot-bottom notranslate",translate:"no",children:l.jsxs("span",{children:["© ",new Date().getFullYear()," GLOBAL ASSETS. All rights reserved."]})}),l.jsx("style",{children:`
        .gbl-clean-footer .gbl-foot-grid {
          display: grid !important;
          grid-template-columns: 1.4fr 0.8fr 1fr;
          gap: 48px;
          align-items: start;
        }

        .gbl-foot-col.brand-col {
          max-width: 380px;
        }

        .gbl-foot-desc {
          margin-top: 16px;
          font-size: 12px;
          line-height: 1.7;
          opacity: 0.7;
        }

        .gbl-foot-heading {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #C09E5D;
          margin: 0 0 16px 0;
        }

        .gbl-foot-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .gbl-foot-list li {
          font-size: 12.5px;
          line-height: 1.5;
        }

        .gbl-foot-list a {
          color: inherit;
          text-decoration: none;
          opacity: 0.82;
          transition: color 0.2s ease, opacity 0.2s ease;
        }

        .gbl-foot-list a:hover {
          color: #FE6E46;
          opacity: 1;
        }

        .contact-list .c-label {
          opacity: 0.6;
          margin-right: 4px;
        }

        .gbl-foot-bottom {
          max-width: 1280px;
          margin: 40px auto 0;
          padding: 20px 24px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 11px;
          opacity: 0.55;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        @media (max-width: 900px) {
          .gbl-clean-footer .gbl-foot-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }

          .gbl-foot-bottom {
            margin-top: 28px;
            padding: 16px 0 0;
          }
        }
      `})]})}function hF(){const[t,e]=ie.useState(!1),[n,r]=ie.useState([{id:1,text:"Welcome. What are you exploring today?",sender:"bot"}]),[i,s]=ie.useState(""),o="https://lin.ee/YcqOqt1",a=()=>{e(h=>!h)},c=()=>{if(!i.trim())return;const h={id:Date.now(),text:i,sender:"user"};r(p=>[...p,h]),s(""),setTimeout(()=>{const p={id:Date.now()+1,text:"Thank you for reaching out. For immediate private advisor access, connect directly with our team on LINE Official.",sender:"bot",isAction:!0};r(g=>[...g,p])},800)},B=h=>{h.key==="Enter"&&c()};return l.jsxs(l.Fragment,{children:[l.jsx("button",{className:"chatBtn",onClick:a,"aria-label":"Toggle Chat",style:{display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:t?l.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),l.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}):l.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:l.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}),l.jsxs("div",{className:`chat ${t?"active":""}`,id:"chat",children:[l.jsxs("div",{className:"chatHead",children:[l.jsx("b",{children:"Global Assets Concierge"}),l.jsx("button",{style:{background:"none",border:0,color:"#fff",fontSize:"20px",cursor:"pointer"},onClick:a,children:"×"})]}),l.jsx("div",{className:"msgs",id:"msgs",children:n.map(h=>l.jsxs("div",{className:`msg ${h.sender==="user"?"user-msg":""}`,style:{alignSelf:h.sender==="user"?"flex-end":"flex-start",background:h.sender==="user"?"rgba(255,255,255,0.15)":void 0},children:[h.text,h.isAction&&l.jsx("button",{onClick:()=>window.open(o,"_blank"),style:{display:"block",marginTop:"10px",padding:"8px 14px",background:"#FE6E46",color:"#0F0F2E",border:"none",borderRadius:"100px",fontSize:"11px",fontWeight:"700",cursor:"pointer"},children:"Connect LINE Advisory ↗"})]},h.id))}),l.jsxs("div",{className:"chatInput",children:[l.jsx("input",{id:"ci",value:i,onChange:h=>s(h.target.value),onKeyDown:B,placeholder:"Ask the concierge…"}),l.jsx("button",{onClick:c,children:"↗"})]})]})]})}function dF(){const[t,e]=ie.useState({x:-100,y:-100}),[n,r]=ie.useState(!1),[i,s]=ie.useState(!0);return ie.useEffect(()=>{const o=setTimeout(()=>{s(!1)},1800),a=B=>{e({x:B.clientX,y:B.clientY})},c=B=>{B.target.tagName==="BUTTON"||B.target.tagName==="A"||B.target.closest("button")||B.target.closest(".pill")||B.target.closest(".project-slide-card")?r(!0):r(!1)};return window.addEventListener("mousemove",a),window.addEventListener("mouseover",c),()=>{clearTimeout(o),window.removeEventListener("mousemove",a),window.removeEventListener("mouseover",c)}},[]),l.jsxs(l.Fragment,{children:[i&&l.jsx("div",{className:"page-loader-screen",children:l.jsxs("div",{className:"lm",children:[l.jsx("i",{}),l.jsx("span",{className:"notranslate",translate:"no",children:"GLOBAL ASSETS"})]})}),l.jsx("div",{style:{position:"fixed",top:t.y,left:t.x,width:n?"36px":"12px",height:n?"36px":"12px",backgroundColor:n?"rgba(254, 110, 70, 0.3)":"#FE6E46",border:n?"1px solid #FE6E46":"none",borderRadius:"50%",pointerEvents:"none",transform:"translate(-50%, -50%)",transition:"width 0.2s, height 0.2s, background-color 0.2s",zIndex:9999999}}),l.jsx("style",{children:`
        .page-loader-screen {
          position: fixed;
          z-index: 9999998;
          inset: 0;
          background: #0F0F2E;
          display: grid;
          place-items: center;
          animation: fadeOutLoader 0.6s 1.3s forwards;
        }

        .lm {
          text-align: center;
          color: #FFFFFF;
          font-size: 10px;
          letter-spacing: 0.3em;
          font-weight: 600;
        }

        .lm i {
          display: block;
          width: 48px;
          height: 48px;
          border: 1px solid #C09E5D;
          border-radius: 50%;
          margin: 0 auto 18px;
          position: relative;
          animation: spinLoader 1.4s linear infinite;
        }

        .lm i:after {
          content: "";
          position: absolute;
          width: 10px;
          height: 10px;
          background: #FE6E46;
          border-radius: 50%;
          left: 19px;
          top: 19px;
        }

        @keyframes spinLoader {
          to { transform: rotate(360deg); }
        }

        @keyframes fadeOutLoader {
          to {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
          }
        }
      `})]})}function pF({openModal:t}){return l.jsxs("header",{className:"hero",id:"home",children:[l.jsx("div",{className:"bg",id:"bg"}),l.jsx("div",{className:"glow"}),l.jsxs("div",{className:"hc",children:[l.jsx("div",{className:"ey",children:"Boutique International Advisory · Real Estate · Residency · Citizenship"}),l.jsxs("h1",{className:"notranslate",translate:"no",children:[l.jsx("div",{children:l.jsx("span",{children:"GLOBAL"})}),l.jsx("div",{children:l.jsx("span",{children:"ASSETS"})})]}),l.jsx("div",{className:"heroFoot",children:l.jsx("p",{children:"Strategic international solutions for private clients and families seeking greater mobility, investment opportunity and long-term security — curated with discretion."})})]}),l.jsxs("div",{className:"heroBottom",children:[l.jsx("span",{children:"Build a global life"}),l.jsx("span",{className:"scroll"}),l.jsx("span",{className:"notranslate",translate:"no",children:"Bangkok · London · Global"})]})]})}function fF(){const t=["BUILD A GLOBAL LIFE","GLOBAL MOBILITY","PRIVATE OPPORTUNITIES","FAMILY LEGACY"],e=[...t,...t];return l.jsxs("div",{className:"marquee notranslate",translate:"no",style:{overflow:"hidden",display:"flex"},children:[l.jsxs("div",{className:"track",style:{display:"flex",width:"max-content",animation:"seamlessMarquee 28s linear infinite"},children:[l.jsx("div",{style:{display:"flex",flexShrink:0},children:e.map((n,r)=>l.jsxs("span",{children:[n," "]},`g1-${r}`))}),l.jsx("div",{"aria-hidden":"true",style:{display:"flex",flexShrink:0},children:e.map((n,r)=>l.jsxs("span",{children:[n," "]},`g2-${r}`))})]}),l.jsx("style",{children:`
        @keyframes seamlessMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      `})]})}function gF(){return l.jsx("section",{id:"about",children:l.jsxs("div",{className:"wrap reveal",children:[l.jsx("div",{className:"ey",children:"About Us"}),l.jsxs("div",{className:"about",children:[l.jsx("div",{children:l.jsxs("h2",{className:"title",children:["One strategy.",l.jsx("br",{}),l.jsx("em",{children:"Many horizons."})]})}),l.jsx("div",{children:l.jsx("p",{children:"Global Assets is a boutique international advisory house connecting private clients and families with carefully selected property, investment migration and long-term residency opportunities."})})]}),l.jsxs("div",{className:"stats",children:[l.jsxs("div",{className:"stat",children:[l.jsx("b",{children:"£100M+"}),l.jsx("small",{children:"Real Estate Advised"})]}),l.jsxs("div",{className:"stat",children:[l.jsx("b",{children:"10+"}),l.jsx("small",{children:"Years Experience"})]}),l.jsxs("div",{className:"stat",children:[l.jsx("b",{children:"20+"}),l.jsx("small",{children:"Programs Available"})]})]})]})})}function mF({openModal:t,slides:e=[]}){const[n,r]=ie.useState(0),i="https://lin.ee/YcqOqt1";return ie.useEffect(()=>{if(!e||e.length===0)return;const s=setInterval(()=>{r(o=>(o+1)%e.length)},5e3);return()=>clearInterval(s)},[e]),!e||e.length===0?null:l.jsxs("section",{className:"ivory-accordion-section",id:"eventCarousel",children:[l.jsx("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}),l.jsx("link",{href:"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&family=Noto+Sans+Thai:wght@300;400;500&display=swap",rel:"stylesheet"}),l.jsxs("div",{className:"ivory-accordion-container",children:[l.jsxs("header",{className:"accordion-header",children:[l.jsxs("div",{className:"header-titles",children:[l.jsx("span",{className:"accordion-eyebrow",children:"Programs"}),l.jsxs("h2",{className:"accordion-main-title",children:["Signature ",l.jsx("span",{className:"italic",children:"Programs"})]})]}),l.jsx("span",{className:"header-subtitle",children:"EXCLUSIVE SELECTION"})]}),l.jsx("div",{className:"accordion-grid",children:e.map((s,o)=>{const a=o===n,c=String(o+1).padStart(2,"0");return a?l.jsxs("article",{className:"accordion-card active",children:[l.jsx("div",{className:"card-media-side",children:l.jsx("div",{className:"card-img-frame",children:l.jsx("img",{src:s.image,alt:s.titleLine1||s.title||"Highlight",className:"card-img"})})}),l.jsxs("div",{className:"card-info-side",children:[l.jsx("span",{className:"card-num-roman",children:c}),l.jsxs("h3",{className:"card-title",children:[s.titleLine1||s.title,s.titleLine2&&` ${s.titleLine2}`]}),l.jsx("p",{className:"card-desc",children:s.description}),l.jsxs("a",{href:i,target:"_blank",rel:"noopener noreferrer",className:"card-discover-btn",onClick:B=>{t&&(B.preventDefault(),t())},children:["Discover",l.jsx("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:l.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})]})]})]},o):l.jsxs("div",{className:"accordion-strip",onClick:()=>r(o),title:s.titleLine1||s.title,children:[l.jsx("span",{className:"strip-num",children:c}),l.jsx("span",{className:"strip-title-vertical",children:s.titleLine1||s.title}),l.jsx("span",{className:"strip-plus-icon",children:l.jsx("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:l.jsx("path",{d:"M12 5v14M5 12h14"})})})]},o)})})]}),l.jsx("style",{children:`
        .ivory-accordion-section {
          box-sizing: border-box;
          width: 100%;
          background: #F5F2EB !important;
          color: #0F0F2E;
          font-family: 'Noto Sans Thai', sans-serif;
          font-weight: 300;
          padding: 100px 24px 80px 24px;
        }

        .ivory-accordion-container {
          max-width: 1140px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        /* Header Bar */
        .accordion-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
        }

        .header-titles {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .accordion-eyebrow {
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #FE6E46;
          font-weight: 700;
        }

        .accordion-main-title {
          margin: 0;
          font-family: 'Cormorant Garamond', 'Playfair Display', serif;
          font-size: clamp(32px, 4vw, 52px);
          line-height: 1.1;
          font-weight: 400;
          color: #0F0F2E;
        }

        .accordion-main-title .italic {
          font-style: italic;
          color: #FE6E46;
        }

        .header-subtitle {
          font-size: 0.8rem;
          letter-spacing: 0.18em;
          color: #C09E5D;
          font-weight: 700;
        }

        /* 🎯 ล็อกไม่ให้หลุดบรรทัด (nowrap) */
        .accordion-grid {
          display: flex;
          flex-wrap: nowrap;
          gap: 12px;
          align-items: stretch;
          min-height: 480px;
          width: 100%;
        }

        /* 🌟 บานขยาย: การ์ดสีขาวสะอาดตัดขอบครีมอ่อน */
        .accordion-card.active {
          flex: 1 1 auto;
          min-width: 0;
          box-sizing: border-box;
          background: #FFFFFF;
          border: 1px solid rgba(15, 15, 46, 0.08);
          border-radius: 16px;
          padding: 28px;
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 28px;
          align-items: center;
          box-shadow: 0 20px 40px -15px rgba(15, 15, 46, 0.08);
          transition: all 0.4s ease;
        }

        .card-media-side {
          width: 100%;
          height: 100%;
        }

        .card-img-frame {
          width: 100%;
          height: 100%;
          min-height: 340px;
          max-height: 400px;
          background: #EDE8DC;
          border-radius: 12px;
          overflow: hidden;
        }

        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .card-info-side {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-start;
          overflow: hidden;
        }

        .card-num-roman {
          font-family: 'Cormorant Garamond', 'Playfair Display', serif;
          font-style: italic;
          font-size: 22px;
          color: #FE6E46;
          font-weight: 600;
        }

        .card-title {
          margin: 0;
          font-family: 'Cormorant Garamond', 'Playfair Display', serif;
          font-size: clamp(22px, 2.2vw, 32px);
          line-height: 1.2;
          font-weight: 500;
          color: #0F0F2E;
        }

        .card-desc {
          margin: 0;
          font-size: 0.88rem;
          line-height: 1.65;
          color: rgba(15, 15, 46, 0.75);
        }

        .card-discover-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #FE6E46;
          font-weight: 700;
          text-decoration: none;
          border-bottom: 1.5px solid #FE6E46;
          padding-bottom: 2px;
          transition: all 0.25s ease;
        }

        .card-discover-btn:hover {
          color: #0F0F2E;
          border-color: #0F0F2E;
        }

        /* 📑 แถบพับ: สีขาวนวลเข้าชุดกับพื้นหลัง Ivory */
        .accordion-strip {
          flex: 0 0 54px;
          width: 54px;
          box-sizing: border-box;
          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(15, 15, 46, 0.1);
          border-radius: 16px;
          color: #0F0F2E;
          padding: 20px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .accordion-strip:hover {
          background: #FFFFFF;
          border-color: #FE6E46;
          box-shadow: 0 8px 20px rgba(15, 15, 46, 0.06);
        }

        .strip-num {
          font-family: 'Cormorant Garamond', 'Playfair Display', serif;
          font-style: italic;
          font-size: 16px;
          color: #FE6E46;
          font-weight: 600;
        }

        .strip-title-vertical {
          writing-mode: vertical-rl;
          font-family: 'Cormorant Garamond', 'Playfair Display', serif;
          font-size: 16px;
          letter-spacing: 0.05em;
          white-space: nowrap;
          transform: rotate(180deg);
          color: #0F0F2E;
          font-weight: 500;
          max-height: 240px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .strip-plus-icon {
          color: #FE6E46;
          display: flex;
        }

        /* 📱 RESPONSIVE สำหรับหน้าจอมือถือ/แท็บเล็ต */
        @media (max-width: 850px) {
          .ivory-accordion-section {
            padding: 80px 16px 50px 16px;
          }

          .accordion-grid {
            flex-direction: column;
            min-height: auto;
          }

          .accordion-card.active {
            grid-template-columns: 1fr;
            padding: 20px;
            gap: 16px;
          }

          .card-img-frame {
            min-height: 220px;
            max-height: 260px;
          }

          .accordion-strip {
            flex: 0 0 54px;
            width: 100%;
            min-height: 54px;
            flex-direction: row;
            padding: 0 20px;
          }

          .strip-title-vertical {
            writing-mode: horizontal-tb;
            transform: none;
            max-height: none;
            font-size: 14px;
          }
        }
      `})]})}function CF({openModal:t,setCurrentPage:e}){return l.jsx("section",{className:"dark",id:"advisory",children:l.jsxs("div",{className:"wrap reveal",children:[l.jsx("div",{className:"ey",children:"Services"}),l.jsxs("h2",{className:"title",children:["OUR",l.jsx("br",{}),l.jsx("em",{children:"Services"})]}),l.jsxs("div",{className:"services-horizontal",children:[l.jsxs("div",{className:"service-h-card",onClick:()=>e==null?void 0:e("property"),children:[l.jsx("div",{className:"service-img-box",style:{backgroundImage:"url('https://cdn.confident-group.com/wp-content/uploads/2024/12/27103036/types-of-real-estate-overview-scaled.jpg')"},children:l.jsx("span",{className:"service-num",children:"01"})}),l.jsxs("div",{className:"service-info",children:[l.jsx("h3",{className:"notranslate",translate:"no",children:"International Real Estate"}),l.jsx("p",{children:"Prime residences, income-producing assets and selected opportunities across strategic global markets."}),l.jsxs("div",{className:"service-link",children:[l.jsx("span",{children:"Explore route"}),l.jsx("b",{className:"arrow",children:"↗"})]})]})]}),l.jsxs("div",{className:"service-h-card",onClick:()=>e==null?void 0:e("citizenship"),children:[l.jsx("div",{className:"service-img-box",style:{backgroundImage:"url('https://static.wixstatic.com/media/550c15_d11feddde6734db2967824d384dab44f~mv2.jpg/v1/fill/w_568,h_320,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/550c15_d11feddde6734db2967824d384dab44f~mv2.jpg')"},children:l.jsx("span",{className:"service-num",children:"02"})}),l.jsxs("div",{className:"service-info",children:[l.jsx("h3",{className:"notranslate",translate:"no",children:"Citizenship by Investment"}),l.jsx("p",{children:"Government-approved investment migration routes for eligible investors and families."}),l.jsxs("div",{className:"service-link",children:[l.jsx("span",{children:"Explore route"}),l.jsx("b",{className:"arrow",children:"↗"})]})]})]}),l.jsxs("div",{className:"service-h-card",onClick:()=>e==null?void 0:e("residency"),children:[l.jsx("div",{className:"service-img-box",style:{backgroundImage:"url('https://cdn.prod.website-files.com/6aa7021d0e3fe1c64ba36fdb/6ac5533ce822bcc8ab9317a4_3381101aa59346d4972213ce2596da80-Large.jpeg')"},children:l.jsx("span",{className:"service-num",children:"03"})}),l.jsxs("div",{className:"service-info",children:[l.jsx("h3",{className:"notranslate",translate:"no",children:"Residency by Investment"}),l.jsx("p",{children:"Residency strategies aligned to lifestyle, education, business and legacy objectives."}),l.jsxs("div",{className:"service-link",children:[l.jsx("span",{children:"Explore route"}),l.jsx("b",{className:"arrow",children:"↗"})]})]})]})]})]})})}function EF(){const t=[{num:"01",title:"Boutique, Personalized Service",desc:"Every client journey begins with a private consultation to understand objectives, family structure, risk appetite, and long-term goals."},{num:"02",title:"Integrated Solutions",desc:"We combine real estate, citizenship, and residency planning under one advisory platform for more strategic international decisions."},{num:"03",title:"Global Expertise",desc:"UK and international experience supported by trusted legal, property, and program partners across key jurisdictions."},{num:"04",title:"Strict Confidentiality",desc:"All client information is handled with the highest level of discretion from consultation through completion."},{num:"05",title:"Exclusive Access",desc:"Selected property opportunities, government-approved programs, and trusted international partners."},{num:"06",title:"Proven Track Record",desc:"Over £100 million in real estate investment advised and successful citizenship, residency, and property journeys supported."}];return l.jsxs("section",{id:"intelligence",children:[l.jsxs("div",{className:"wrap reveal",children:[l.jsx("div",{className:"ey",children:"Why Choose Us"}),l.jsxs("div",{className:"projectHead",children:[l.jsxs("h3",{className:"title",style:{fontSize:"60px"},children:["What Sets",l.jsx("br",{}),l.jsx("em",{children:"Us Apart."})]}),l.jsx("p",{className:"muted",children:"Delivering bespoke global property and asset solutions backed by international expertise, absolute discretion, and end-to-end strategic advisory."})]}),l.jsx("div",{className:"insights",children:t.map(e=>l.jsxs("article",{className:"insight",style:{cursor:"default",padding:"18px 20px"},children:[l.jsxs("small",{style:{fontSize:"7.5px",letterSpacing:"0.18em",color:"#FE6E46",fontWeight:700},children:[e.num," · OUR ADVANTAGE"]}),l.jsx("h3",{style:{fontSize:"19px",margin:"8px 0 6px",fontWeight:500,lineHeight:"1.3"},children:e.title}),l.jsx("p",{style:{fontSize:"11.5px",lineHeight:"1.5",opacity:.75,margin:0},children:e.desc})]},e.num))})]}),l.jsx("style",{children:`
        @media (max-width: 900px) {
          #intelligence .insights {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }

          #intelligence .insight {
            padding: 16px 14px !important;
          }

          #intelligence .insight h3 {
            font-size: 17px !important;
            margin: 6px 0 4px !important;
          }

          #intelligence .insight p {
            font-size: 15px !important;
          }
        }
      `})]})}function yF({openModal:t}){const[e,n]=ie.useState(!1),[r,i]=ie.useState({name:"",email:"",phone:"",message:""}),[s,o]=ie.useState(!1),a={line:"https://lin.ee/YcqOqt1",facebook:"https://www.facebook.com/globalassets.thailand/?locale=th_TH",instagram:"https://www.instagram.com/globalassets.thailand?utm_source=ig_web_button_share_sheet&psln=ZDNlZDc0MzIxNw=="},c=p=>{window.open(p,"_blank","noopener,noreferrer")},B=p=>{const{name:g,value:m}=p.target;i(D=>({...D,[g]:m}))},h=p=>{p.preventDefault(),console.log("Submitted Inquiry Data:",r),o(!0),t&&t("contact")};return l.jsxs("section",{className:"statement",id:"contact",children:[l.jsxs("div",{className:"wrap reveal",children:[l.jsx("div",{className:"ey",children:"Contact Us"}),l.jsxs("h2",{className:"title",children:["Your next chapter",l.jsx("br",{}),"can be ",l.jsx("em",{children:"global."})]}),l.jsx("p",{children:"Tell us where you want to go, what you want to protect and what you want your capital to achieve. Choose your preferred channel to start the conversation."}),l.jsxs("div",{className:"statement-contact-actions",children:[l.jsx("button",{type:"button",className:"pill contact-channel-btn",onClick:()=>c(a.line),children:l.jsx("span",{children:"LINE Official ↗"})}),l.jsx("button",{type:"button",className:`pill contact-channel-btn ${e?"active":""}`,onClick:()=>{n(!e),o(!1)},children:l.jsx("span",{children:e?"✕ Close Form":"Send Inquiry Form ↗"})}),l.jsx("button",{type:"button",className:"pill contact-channel-btn",onClick:()=>c(a.facebook),children:l.jsx("span",{children:"Facebook ↗"})}),l.jsx("button",{type:"button",className:"pill contact-channel-btn",onClick:()=>c(a.instagram),children:l.jsx("span",{children:"Instagram ↗"})})]}),e&&l.jsx("div",{className:"inquiry-form-wrapper",children:s?l.jsxs("div",{className:"form-success-message",children:[l.jsx("span",{className:"success-icon",children:"✦"}),l.jsx("h3",{children:"Thank You for Reaching Out"}),l.jsx("p",{children:"Your inquiry has been submitted successfully. Our advisory team will contact you shortly."})]}):l.jsxs("form",{className:"inquiry-form",onSubmit:h,children:[l.jsx("h3",{className:"form-heading",children:"Private Advisory Inquiry"}),l.jsx("p",{className:"form-subheading",children:"Please fill out your details below and our advisors will respond within 24 hours."}),l.jsxs("div",{className:"form-grid",children:[l.jsxs("div",{className:"form-group",children:[l.jsx("label",{children:"Full Name *"}),l.jsx("input",{type:"text",name:"name",required:!0,placeholder:"e.g. John Doe",value:r.name,onChange:B})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{children:"Email Address *"}),l.jsx("input",{type:"email",name:"email",required:!0,placeholder:"john@example.com",value:r.email,onChange:B})]})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{children:"Phone Number (Optional)"}),l.jsx("input",{type:"tel",name:"phone",placeholder:"+66 81 234 5678",value:r.phone,onChange:B})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{children:"Your Message / Preferred Destination *"}),l.jsx("textarea",{name:"message",rows:"4",required:!0,placeholder:"Tell us about your investment or residency goals...",value:r.message,onChange:B})]}),l.jsx("button",{type:"submit",className:"pill submit-btn",children:l.jsx("span",{children:"SUBMIT INQUIRY ↗"})})]})})]}),l.jsx("style",{children:`
        .statement-contact-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-top: 32px;
        }

        /* ดีไซน์มาตรฐานสำหรับทุกปุ่มในส่วน Contact ให้เหมือนกันเป๊ะ */
        .statement-contact-actions .contact-channel-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 12px 26px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          border-radius: 100px;
          background: rgba(255, 255, 255, 0.05);
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
        }

        .statement-contact-actions .contact-channel-btn:hover {
          background: #FE6E46;
          border-color: #FE6E46;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(254, 110, 70, 0.35);
        }

        /* สไตล์เมื่อเปิดฟอร์มค้างไว้ */
        .statement-contact-actions .contact-channel-btn.active {
          background: #FE6E46;
          border-color: #FE6E46;
          color: #FFFFFF;
        }

        /* 📝 INQUIRY FORM STYLES */
        .inquiry-form-wrapper {
          margin-top: 36px;
          background: rgba(15, 15, 46, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          padding: 36px;
          text-align: left;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          max-width: 640px;
          margin-left: auto;
          margin-right: auto;
          animation: fadeIn 0.4s ease-out;
        }

        .form-heading {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 24px;
          color: #FFFFFF;
          margin: 0 0 6px 0;
          font-weight: 500;
        }

        .form-subheading {
          font-size: 13px;
          color: rgba(244, 241, 232, 0.7);
          margin: 0 0 24px 0;
          line-height: 1.5;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 16px;
        }

        .form-group label {
          font-size: 10.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #FE6E46;
          font-weight: 600;
        }

        .form-group input,
        .form-group textarea {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 8px;
          padding: 12px 16px;
          color: #FFFFFF;
          font-size: 13.5px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.25s;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: #FE6E46;
          background: rgba(255, 255, 255, 0.08);
        }

        .submit-btn {
          width: 100%;
          justify-content: center;
          background: #FE6E46;
          color: #FFFFFF;
          border: 1px solid #FE6E46;
          padding: 14px 0;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.18em;
          margin-top: 8px;
          border-radius: 100px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .submit-btn:hover {
          background: #FFFFFF;
          color: #0F0F2E;
          border-color: #FFFFFF;
        }

        .form-success-message {
          text-align: center;
          padding: 24px 12px;
        }

        .success-icon {
          font-size: 32px;
          color: #FE6E46;
          display: block;
          margin-bottom: 12px;
        }

        .form-success-message h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 22px;
          color: #FFFFFF;
          margin: 0 0 8px 0;
        }

        .form-success-message p {
          font-size: 13.5px;
          color: rgba(244, 241, 232, 0.8);
          margin: 0;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 600px) {
          .statement-contact-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .statement-contact-actions .contact-channel-btn {
            width: 100%;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .inquiry-form-wrapper {
            padding: 24px 20px;
          }
        }
      `})]})}function xF(){const[t,e]=ie.useState(0),n=[{num:"01",phase:"DISCOVERY",title:"Private Consultation",subtitle:"Personalized Advisory Session",desc:"We begin with a personalized consultation to understand your goals, nationality, family requirements, timeline, budget, and destination preferences to identify the path that best suits your needs.",highlight:"Bespoke Advisory & Needs Assessment"},{num:"02",phase:"SELECTION",title:"Strategic Selection & Assessment",subtitle:"Comparing & Filtering Options",desc:"We analyze and compare suitable investment options, property choices, or residency/citizenship pathways to recommend the most efficient and beneficial route for you.",highlight:"Curated Options & Optimal Pathways"},{num:"03",phase:"VERIFICATION",title:"Pre-Screening & Due Diligence",subtitle:"Eligibility & Legal Verification",desc:"Our team conducts a thorough pre-screening to evaluate eligibility, review document requirements, and verify the source of funds in coordination with qualified legal and compliance partners.",highlight:"Compliance & Legal Due Diligence"},{num:"04",phase:"COMMITMENT",title:"Reservation & Formal Commitment",subtitle:"Securing Rights & Agreements",desc:"We assist you in securing your selected unit or program slot with convenient and secure payment options, followed by the legal review and execution of purchase or service agreements.",highlight:"Secure Reservation & Agreement"},{num:"05",phase:"PROCESSING",title:"Processing & Payment Schedule",subtitle:"Application Progress & Installments",desc:"We handle the application processing or property development milestones, ensuring all interim payments and required documentation are completed on schedule.",highlight:"Milestone Tracking & Execution"},{num:"06",phase:"COMPLETION",title:"Approval, Completion & Handover",subtitle:"Official Grants & Asset Transfers",desc:"Upon official approval or project completion, we guide you through the final fund transfers, document checks, property inspection, and the final issuance of title deeds, residence permits, or citizenship documents.",highlight:"Final Grant & Official Handover"},{num:"07",phase:"AFTERCARE",title:"Ongoing Client Care & Management",subtitle:"Long-term Support & Management",desc:"Our service continues well beyond completion. We provide ongoing support for property management, rental management, document renewals, future investments, and long-term family planning.",highlight:"Long-term Partnership & Support"}];return l.jsxs("section",{id:"how-it-works",className:"editorial-journey-section",children:[l.jsxs("div",{className:"wrap",style:{maxWidth:"1040px"},children:[l.jsxs("div",{className:"editorial-head",children:[l.jsx("span",{className:"ey",children:"The Strategic Advisory Journey"}),l.jsxs("h2",{className:"title",children:["CLIENT ",l.jsx("em",{children:"JOURNEY"})]}),l.jsx("p",{className:"muted",children:"A seamless journey from initial consultation to global asset acquisition and citizenship solutions."})]}),l.jsxs("div",{className:"journey-book",children:[l.jsxs("div",{className:"book-index-side",children:[l.jsx("div",{className:"index-title",children:"OUR PROCESS"}),l.jsx("div",{className:"timeline-list",children:n.map((r,i)=>{const s=t===i,o=i<t,a=i===n.length-1;return l.jsxs("div",{className:`timeline-row ${s?"active":""}`,onClick:()=>e(i),children:[l.jsxs("div",{className:"timeline-track",children:[l.jsx("span",{className:`timeline-dot ${s?"active":""} ${o?"passed":""}`}),!a&&l.jsx("span",{className:`timeline-line ${o?"passed":""}`})]}),l.jsxs("div",{className:`index-item ${s?"active":""}`,children:[l.jsx("span",{className:"idx-num",children:r.num}),l.jsxs("div",{className:"idx-text",children:[l.jsxs("span",{className:"idx-phase",children:["PHASE ",r.num," · ",r.phase]}),l.jsx("h4",{className:"idx-title",children:r.title})]}),l.jsx("span",{className:"idx-arrow",children:"→"})]})]},r.num)})})]}),l.jsxs("div",{className:"book-content-side",children:[l.jsxs("div",{children:[l.jsxs("div",{className:"chapter-badge",children:["PHASE ",n[t].num," · ",n[t].phase]}),l.jsx("h3",{className:"chapter-title",children:n[t].title}),l.jsx("div",{className:"chapter-subtitle",children:n[t].subtitle}),l.jsx("p",{className:"chapter-desc",children:n[t].desc})]}),l.jsxs("div",{className:"chapter-footer",children:[l.jsxs("span",{className:"highlight-tag",children:["✦ ",n[t].highlight]}),l.jsxs("div",{className:"step-nav-buttons",children:[l.jsx("button",{disabled:t===0,onClick:()=>e(r=>r-1),className:"book-nav-btn",children:"←"}),l.jsxs("span",{children:[t+1," / ",n.length]}),l.jsx("button",{disabled:t===n.length-1,onClick:()=>e(r=>r+1),className:"book-nav-btn",children:"→"})]})]})]})]})]}),l.jsx("style",{children:`
        .editorial-journey-section {
          background: var(--b, #8FC6D8) !important;
          color: var(--n, #161640);
          padding: 65px 0 !important;
        }

        .editorial-head {
          text-align: center;
          max-width: 580px;
          margin: 0 auto 32px;
        }

        .editorial-head .ey {
          letter-spacing: 0.2em;
          color: var(--n, #161640);
          font-size: 0.75rem;
          font-weight: 700;
          display: block;
          margin-bottom: 8px;
          opacity: 0.8;
        }

        .editorial-head .title {
          font-size: clamp(1.8rem, 3vw, 2.3rem) !important;
          margin: 0 0 10px;
          color: var(--n, #161640);
          line-height: 1.2;
        }

        .editorial-head .title em {
          font-family: var(--font-serif, 'Playfair Display', serif);
          font-style: italic;
          color: var(--c, #FE6E46);
        }

        .editorial-head .muted {
          color: var(--n, #161640);
          opacity: 0.8;
          font-size: 0.85rem;
          line-height: 1.5;
        }

        /* Compact 2-Column Book Layout */
        .journey-book {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          background: rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(22, 22, 64, 0.15);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 15px 30px -10px rgba(15, 15, 46, 0.1);
        }

        /* Left Side (Timeline Index) */
        .book-index-side {
          padding: 24px 28px;
          border-right: 1px solid rgba(22, 22, 64, 0.12);
          background: rgba(255, 255, 255, 0.25);
        }

        .index-title {
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          color: var(--c, #FE6E46);
          font-weight: 700;
          margin-bottom: 16px;
        }

        .timeline-list {
          display: flex;
          flex-direction: column;
        }

        .timeline-row {
          display: flex;
          align-items: stretch;
          gap: 12px;
          cursor: pointer;
        }

        /* คอลัมน์จุดและเส้น Timeline */
        .timeline-track {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 18px;
          flex-shrink: 0;
          padding-top: 17px; /* จัดจุดให้ตรงกึ่งกลางของแต่ละแถว */
        }

        .timeline-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          border: 2px solid rgba(22, 22, 64, 0.35);
          box-sizing: border-box;
          z-index: 2;
          transition: all 0.25s ease;
          flex-shrink: 0;
        }

        .timeline-dot.passed {
          background: var(--c, #FE6E46);
          border-color: var(--c, #FE6E46);
        }

        .timeline-dot.active {
          width: 12px;
          height: 12px;
          background: var(--c, #FE6E46);
          border-color: var(--d, #0F0F2E);
          box-shadow: 0 0 0 4px rgba(254, 110, 70, 0.25);
        }

        .timeline-line {
          width: 2px;
          flex: 1;
          min-height: 16px;
          background: rgba(22, 22, 64, 0.18);
          margin: 2px 0 -17px 0; /* ต่อเส้นเชื่อมลงไปยังจุดถัดไปแบบไร้รอยต่อ */
          transition: background 0.3s ease;
        }

        .timeline-line.passed {
          background: var(--c, #FE6E46);
        }

        .index-item {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 12px;
          margin-bottom: 6px;
          border-radius: 8px;
          border: 1px solid transparent;
          transition: all 0.25s ease;
        }

        .timeline-row:last-child .index-item {
          margin-bottom: 0;
        }

        .timeline-row:hover .index-item:not(.active) {
          background: rgba(255, 255, 255, 0.45);
          border-color: rgba(22, 22, 64, 0.1);
        }

        .index-item.active {
          background: var(--d, #0F0F2E);
          border-color: var(--d, #0F0F2E);
          box-shadow: 0 6px 16px rgba(15, 15, 46, 0.12);
        }

        .idx-num {
          font-family: var(--font-serif, 'Playfair Display', serif);
          font-size: 0.95rem;
          color: rgba(22, 22, 64, 0.4);
          font-weight: 600;
        }

        .index-item.active .idx-num {
          color: var(--c, #FE6E46);
        }

        .idx-text {
          flex: 1;
        }

        .idx-phase {
          font-size: 0.58rem;
          letter-spacing: 0.12em;
          color: rgba(22, 22, 64, 0.6);
          display: block;
          margin-bottom: 1px;
          font-weight: 600;
        }

        .index-item.active .idx-phase {
          color: rgba(255, 255, 255, 0.6);
        }

        .idx-title {
          font-size: 0.8rem;
          margin: 0;
          color: var(--n, #161640);
          font-weight: 500;
        }

        .index-item.active .idx-title {
          color: #ffffff;
        }

        .idx-arrow {
          font-size: 0.8rem;
          opacity: 0;
          transform: translateX(-4px);
          transition: all 0.25s ease;
          color: var(--c, #FE6E46);
        }

        .index-item.active .idx-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        /* Right Side (Content Compact) */
        .book-content-side {
          padding: 32px 36px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.45);
        }

        .chapter-badge {
          font-size: 0.68rem;
          letter-spacing: 0.18em;
          color: var(--c, #FE6E46);
          font-weight: 700;
        }

        .chapter-title {
          font-family: var(--font-serif, 'Playfair Display', serif);
          font-size: 1.5rem;
          color: var(--n, #161640);
          margin: 10px 0 4px;
          line-height: 1.25;
        }

        .chapter-subtitle {
          font-size: 0.85rem;
          color: rgba(22, 22, 64, 0.7);
          margin-bottom: 16px;
          font-weight: 500;
        }

        .chapter-desc {
          font-size: 0.88rem;
          line-height: 1.65;
          color: var(--n, #161640);
          opacity: 0.85;
          margin-bottom: 24px;
        }

        .chapter-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
          border-top: 1px solid rgba(22, 22, 64, 0.12);
        }

        .highlight-tag {
          font-size: 0.75rem;
          color: var(--c, #FE6E46);
          font-weight: 600;
        }

        .step-nav-buttons {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.75rem;
          color: var(--n, #161640);
          font-weight: 600;
        }

        .book-nav-btn {
          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(22, 22, 64, 0.2);
          color: var(--n, #161640);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          transition: all 0.25s ease;
        }

        .book-nav-btn:hover:not(:disabled) {
          border-color: var(--d, #0F0F2E);
          color: #ffffff;
          background: var(--d, #0F0F2E);
        }

        .book-nav-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        @media (max-width: 900px) {
          .journey-book {
            grid-template-columns: 1fr;
          }
          .book-index-side {
            border-right: none;
            border-bottom: 1px solid rgba(22, 22, 64, 0.12);
            padding: 20px;
          }
          .book-content-side {
            padding: 24px 20px;
          }
        }
      `})]})}const vF="/GBL/assets/Poster%20Event-KMHEfsUw.jpg";function DF({openModal:t,setCurrentPage:e}){const[n,r]=ie.useState(!1),i={badge:"✦ RBSC EXCLUSIVE · UPCOMING EVENT",titleLine1:"62nd Family Day",titleLine2:"Carnival 2027",date:"SATURDAY 9TH JANUARY 2027",time:"3:30 PM – 10:00 PM",venue:"RBSC Sports Field (The Royal Bangkok Sports Club)",description:"Join Global Assets at the 62nd RBSC Family Day Carnival! Enjoy a vibrant evening filled with live concerts by Ice Sarunyu & Atom, carnival festivities, and exclusive privileges at our booth.",tickets:["Table Ticket: THB 7,000 (Per Table / 10 Seats)","Members (RBSC & Polo Club / Registered Nanny): THB 300","Guests (Family Non-Members & Children of Guests): THB 900"],perks:"Tickets available online starting December 1, 2026 • Info: 02-028-7272 ext. 1150-1154 or LINE: @RBSC",image:vF};ie.useEffect(()=>{const c=setTimeout(()=>{r(!0)},800);return()=>clearTimeout(c)},[]);const s=()=>r(!1),o=()=>{r(!1),t&&t()},a=()=>{r(!1),e&&e("events")};return n?l.jsxs("div",{className:"gbl-popup-overlay",onClick:s,children:[l.jsxs("div",{className:"gbl-popup-card",onClick:c=>c.stopPropagation(),children:[l.jsx("button",{className:"gbl-popup-close",onClick:s,"aria-label":"Close Popup",children:"✕"}),l.jsxs("div",{className:"gbl-popup-grid",children:[l.jsx("div",{className:"gbl-popup-media",children:l.jsx("img",{src:i.image,alt:i.titleLine1})}),l.jsxs("div",{className:"gbl-popup-content",children:[l.jsxs("div",{children:[l.jsx("span",{className:"gbl-popup-eyebrow",children:i.badge}),l.jsxs("h2",{className:"gbl-popup-title",children:[i.titleLine1,l.jsx("br",{}),l.jsx("em",{children:i.titleLine2})]}),l.jsxs("div",{className:"gbl-popup-meta",children:[l.jsxs("div",{children:["📅 ",l.jsx("strong",{children:"Date:"})," ",i.date]}),l.jsxs("div",{children:["🕒 ",l.jsx("strong",{children:"Time:"})," ",i.time]}),l.jsxs("div",{children:["📍 ",l.jsx("strong",{children:"Venue:"})," ",i.venue]}),l.jsxs("div",{children:["🎤 ",l.jsx("strong",{children:"Live Performers:"})," Ice Sarunyu & Atom"]})]}),l.jsx("p",{className:"gbl-popup-desc",children:i.description}),l.jsxs("div",{className:"gbl-popup-tickets",children:[l.jsx("div",{className:"gbl-ticket-heading",children:"TICKET INFORMATION"}),l.jsx("ul",{children:i.tickets.map((c,B)=>l.jsxs("li",{children:["• ",c]},B))})]}),l.jsxs("div",{className:"gbl-popup-perks",children:["✦ ",i.perks]})]}),l.jsxs("div",{className:"gbl-popup-actions",children:[l.jsx("button",{className:"gbl-popup-btn primary",onClick:o,children:"INQUIRE WITH GLOBAL ASSETS ↗"}),l.jsx("button",{className:"gbl-popup-btn secondary",onClick:a,children:"VIEW ALL EVENTS"})]})]})]})]}),l.jsx("style",{children:`
        .gbl-popup-overlay {
          position: fixed;
          inset: 0;
          background: rgba(8, 8, 26, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: gblFadeIn 0.35s ease-out;
        }

        .gbl-popup-card {
          position: relative;
          width: 100%;
          max-width: 860px;
          max-height: 92vh;
          overflow-y: auto;
          background: linear-gradient(145deg, #121238 0%, #0B0B24 100%);
          border: 1px solid rgba(192, 158, 93, 0.4);
          border-radius: 24px;
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.75);
          color: #F4F1E8;
          animation: gblSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gbl-popup-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(13, 13, 43, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #FFFFFF;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: all 0.25s ease;
        }

        .gbl-popup-close:hover {
          background: #FE6E46;
          border-color: #FE6E46;
          transform: rotate(90deg);
        }

        .gbl-popup-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.15fr;
          align-items: stretch;
        }

        .gbl-popup-media {
          position: relative;
          background: #07071A;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }

        .gbl-popup-media img {
          width: 100%;
          height: 100%;
          max-height: 520px;
          object-fit: contain;
          border-radius: 12px;
          display: block;
        }

        .gbl-popup-content {
          padding: 32px 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
        }

        .gbl-popup-eyebrow {
          display: block;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #FE6E46;
          margin-bottom: 8px;
        }

        .gbl-popup-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(24px, 2.5vw, 32px);
          font-weight: 500;
          line-height: 1.18;
          color: #FFFFFF;
          margin: 0 0 12px 0;
        }

        .gbl-popup-title em {
          font-style: italic;
          color: #C09E5D;
        }

        .gbl-popup-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 12px;
          color: rgba(244, 241, 232, 0.92);
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .gbl-popup-desc {
          font-size: 12.5px;
          line-height: 1.6;
          color: rgba(244, 241, 232, 0.82);
          margin: 0 0 12px 0;
        }

        .gbl-popup-tickets {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 10px 14px;
          margin-bottom: 10px;
        }

        .gbl-ticket-heading {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: #FE6E46;
          margin-bottom: 6px;
        }

        .gbl-popup-tickets ul {
          list-style: none;
          margin: 0;
          padding: 0;
          font-size: 11.5px;
          line-height: 1.55;
          color: rgba(244, 241, 232, 0.9);
        }

        .gbl-popup-perks {
          font-size: 10.5px;
          color: #C09E5D;
          background: rgba(192, 158, 93, 0.12);
          border: 1px solid rgba(192, 158, 93, 0.25);
          padding: 8px 12px;
          border-radius: 10px;
          line-height: 1.45;
        }

        .gbl-popup-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 4px;
        }

        .gbl-popup-btn {
          width: 100%;
          padding: 12px 20px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          cursor: pointer;
          transition: all 0.25s ease;
          text-transform: uppercase;
        }

        .gbl-popup-btn.primary {
          background: #FE6E46;
          color: #FFFFFF;
          border: 1px solid #FE6E46;
          box-shadow: 0 6px 20px rgba(254, 110, 70, 0.35);
        }

        .gbl-popup-btn.primary:hover {
          background: #FFFFFF;
          color: #0D0D2B;
          border-color: #FFFFFF;
        }

        .gbl-popup-btn.secondary {
          background: transparent;
          color: rgba(244, 241, 232, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .gbl-popup-btn.secondary:hover {
          border-color: #C09E5D;
          color: #C09E5D;
        }

        @keyframes gblFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes gblSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (max-width: 768px) {
          .gbl-popup-grid {
            grid-template-columns: 1fr;
          }

          .gbl-popup-media img {
            max-height: 280px;
          }

          .gbl-popup-content {
            padding: 22px 18px;
          }
        }
      `})]}):null}const wF="/GBL/assets/Londonmap-CTT_fUbS.png";function _F(){const[t,e]=ie.useState(null),n={north:{boroughs:["Barnet","Enfield","Haringey"]},west:{boroughs:["Hammersmith and Fulham","Ealing","Hounslow","Brent","Richmond upon Thames"]},central:{boroughs:["Westminster","Camden","City of London","Southwark","Kensington and Chelsea","Islington"]},east:{boroughs:["Tower Hamlets","Hackney","Newham","Barking and Dagenham","Redbridge","Havering","Waltham Forest"]},south:{col1:["Southwark","Lambeth","Wandsworth","Croydon","Lewisham"],col2:["Greenwich","Bromley","Merton","Sutton"]},outer:{col1:["Ascot","Richmond","Surrey"],col2:["Beaconsfield","Oxfordshire","Kew Gardens"]}};return l.jsxs("section",{className:"london-map-section",children:[l.jsxs("div",{className:"london-map-wrap",children:[l.jsx("div",{className:"london-map-header",children:l.jsxs("h2",{children:["Where will your next",l.jsx("br",{}),"investment be in London?"]})}),l.jsxs("div",{className:"london-map-container",children:[l.jsxs("div",{className:"london-image-wrapper",children:[l.jsx("img",{src:wF,alt:"London Investment Map",className:"london-map-img"}),l.jsxs("div",{className:"zone-text-overlay",children:[l.jsx("span",{className:`zone-label label-north ${t==="north"?"active":""}`,onMouseEnter:()=>e("north"),onMouseLeave:()=>e(null),children:"North"}),l.jsx("span",{className:`zone-label label-west ${t==="west"?"active":""}`,onMouseEnter:()=>e("west"),onMouseLeave:()=>e(null),children:"West"}),l.jsx("span",{className:`zone-label label-central ${t==="central"?"active":""}`,onMouseEnter:()=>e("central"),onMouseLeave:()=>e(null),children:"Central"}),l.jsx("span",{className:`zone-label label-east ${t==="east"?"active":""}`,onMouseEnter:()=>e("east"),onMouseLeave:()=>e(null),children:"East"}),l.jsx("span",{className:`zone-label label-south ${t==="south"?"active":""}`,onMouseEnter:()=>e("south"),onMouseLeave:()=>e(null),children:"South"})]}),l.jsxs("svg",{viewBox:"0 0 1000 650",className:"pointer-lines-svg",children:[l.jsxs("g",{className:`pointer-group ${t==="north"?"active":""}`,children:[l.jsx("polyline",{points:"150,140 330,140 390,160",className:"pointer-line"}),l.jsx("circle",{cx:"390",cy:"160",r:"4",className:"pointer-node"})]}),l.jsxs("g",{className:`pointer-group ${t==="west"?"active":""}`,children:[l.jsx("polyline",{points:"150,290 230,290",className:"pointer-line"}),l.jsx("circle",{cx:"230",cy:"290",r:"4",className:"pointer-node"})]}),l.jsxs("g",{className:`pointer-group ${t==="east"?"active":""}`,children:[l.jsx("polyline",{points:"780,150 640,150 630,240",className:"pointer-line"}),l.jsx("circle",{cx:"630",cy:"240",r:"4",className:"pointer-node"})]}),l.jsxs("g",{className:`pointer-group ${t==="central"?"active":""}`,children:[l.jsx("polyline",{points:"740,410 520,410 500,350",className:"pointer-line"}),l.jsx("circle",{cx:"500",cy:"350",r:"4",className:"pointer-node"})]}),l.jsxs("g",{className:`pointer-group ${t==="south"?"active":""}`,children:[l.jsx("polyline",{points:"710,510 590,510",className:"pointer-line"}),l.jsx("circle",{cx:"590",cy:"510",r:"4",className:"pointer-node"})]})]}),l.jsx("div",{className:`borough-list pos-north ${t==="north"?"highlight":""}`,onMouseEnter:()=>e("north"),onMouseLeave:()=>e(null),children:l.jsx("ul",{children:n.north.boroughs.map((r,i)=>l.jsxs("li",{children:["• ",r]},i))})}),l.jsx("div",{className:`borough-list pos-west ${t==="west"?"highlight":""}`,onMouseEnter:()=>e("west"),onMouseLeave:()=>e(null),children:l.jsx("ul",{children:n.west.boroughs.map((r,i)=>l.jsxs("li",{children:["• ",r]},i))})}),l.jsx("div",{className:`borough-list pos-east ${t==="east"?"highlight":""}`,onMouseEnter:()=>e("east"),onMouseLeave:()=>e(null),children:l.jsx("ul",{children:n.east.boroughs.map((r,i)=>l.jsxs("li",{children:["• ",r]},i))})}),l.jsx("div",{className:`borough-list pos-central ${t==="central"?"highlight":""}`,onMouseEnter:()=>e("central"),onMouseLeave:()=>e(null),children:l.jsx("ul",{children:n.central.boroughs.map((r,i)=>l.jsxs("li",{children:["• ",r]},i))})}),l.jsx("div",{className:`borough-list pos-south ${t==="south"?"highlight":""}`,onMouseEnter:()=>e("south"),onMouseLeave:()=>e(null),children:l.jsxs("div",{className:"two-cols",children:[l.jsx("ul",{children:n.south.col1.map((r,i)=>l.jsxs("li",{children:["• ",r]},i))}),l.jsx("ul",{children:n.south.col2.map((r,i)=>l.jsxs("li",{children:["• ",r]},i))})]})})]}),l.jsxs("div",{className:"outer-london-block",children:[l.jsx("h3",{children:"Outer London"}),l.jsxs("div",{className:"two-cols",children:[l.jsx("ul",{children:n.outer.col1.map((r,i)=>l.jsxs("li",{children:["• ",r]},i))}),l.jsx("ul",{children:n.outer.col2.map((r,i)=>l.jsxs("li",{children:["• ",r]},i))})]})]})]})]}),l.jsx("style",{children:`
        .london-map-section {
          color: #F4F1E8;
          padding: 80px 24px;
          position: relative;
        }

        .london-map-wrap {
          max-width: 1200px;
          margin: 0 auto;
        }

        .london-map-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .london-map-header h2 {
          font: 500 clamp(28px, 4vw, 48px)/1.15 var(--font-serif, Georgia, serif);
          color: #FFFFFF;
          margin: 0;
          letter-spacing: -0.01em;
        }

        .london-map-container {
          position: relative;
          width: 100%;
        }

        .london-image-wrapper {
          position: relative;
          width: 100%;
          max-width: 920px;
          margin: 0 auto;
          aspect-ratio: 1.54 / 1;
        }

        /* แปลงภาพลอนดอนจากสีดำให้เป็นสีขาวสว่าง */
        .london-map-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          filter: brightness(0) invert(1);
          opacity: 0.88;
        }

        /* 📍 Pointer Lines Overlay Controls */
        .pointer-lines-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .pointer-line {
          fill: none;
          stroke: rgba(255, 255, 255, 0.35);
          stroke-width: 1.2;
          transition: all 0.3s ease;
        }

        .pointer-node {
          fill: #FFFFFF;
          transition: all 0.3s ease;
        }

        /* 🎯 เส้นชี้และจุดเปลี่ยนเป็นสีส้มเมื่อ Hover */
        .pointer-group.active .pointer-line {
          stroke: #FE6E46;
          stroke-width: 2;
          filter: drop-shadow(0 0 8px rgba(254, 110, 70, 0.8));
        }

        .pointer-group.active .pointer-node {
          fill: #FE6E46;
          r: 5.5;
          filter: drop-shadow(0 0 10px #FE6E46);
        }

        /* 🏷️ LABELS & OVERLAYS */
        .zone-text-overlay {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        /* 🟠 หัวข้อใหญ่เป็นสีส้มตลอดเวลา */
        .zone-label {
          position: absolute;
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(20px, 3vw, 32px);
          font-weight: 500;
          color: #FE6E46;
          cursor: pointer;
          pointer-events: auto;
          transition: all 0.3s ease;
          transform: translate(-50%, -50%);
        }

        /* 🎯 เมื่อเลื่อนเมาส์ชี้ เพิ่มความสว่างและแสง Glow ให้สว่างวาบยิ่งขึ้น */
        .zone-label:hover,
        .zone-label.active {
          color: #FF8F6B;
          text-shadow: 0 0 16px rgba(254, 110, 70, 0.9), 0 0 30px rgba(254, 110, 70, 0.6);
          transform: translate(-50%, -52%) scale(1.08);
        }

        /* พิกัดตำแหน่งข้อความบนภาพ */
        .label-north { top: 26%; left: 45%; }
        .label-west { top: 48%; left: 30%; }
        .label-central { top: 45%; left: 46%; font-size: clamp(22px, 2.2vw, 24px); }
        .label-east { top: 42%; left: 61%; }
        .label-south { top: 73%; left: 52%; }

        /* Borough Lists (เริ่มต้นสีขาว) */
        .borough-list {
          position: absolute;
          font-size: 11px;
          color: rgba(244, 241, 232, 0.75);
          line-height: 1.6;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        /* 🎯 รายชื่อ Boroughs เปลี่ยนเป็นสีส้มเมื่อ Hover */
        .borough-list.highlight {
          color: #FE6E46;
          text-shadow: 0 0 8px rgba(254, 110, 70, 0.4);
          transform: translateY(-2px);
        }

        .borough-list ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .two-cols {
          display: flex;
          gap: 24px;
        }

        /* พิกัดรายการข้อความด้านข้าง */
        .pos-north { top: 18%; left: 7%; }
        .pos-west { top: 38%; left: 0%; }
        .pos-east { top: 8%; right: 2%; }
        .pos-central { top: 52%; right: 4%; }
        .pos-south { bottom: 12%; right: 8%; }

        /* Outer London Block */
        .outer-london-block {
          position: absolute;
          bottom: 0;
          left: 2%;
        }

        .outer-london-block h3 {
          font: 500 24px var(--font-serif, Georgia, serif);
          color: #FFFFFF;
          margin: 0 0 10px 0;
        }

        .outer-london-block ul {
          list-style: none;
          padding: 0;
          margin: 0;
          font-size: 11px;
          color: rgba(244, 241, 232, 0.75);
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .london-map-section {
            padding: 50px 16px;
          }

          .borough-list, .outer-london-block {
            position: static;
            margin-top: 20px;
          }

          .pointer-lines-svg {
            display: none;
          }

          .outer-london-block {
            margin-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding-top: 20px;
          }
        }
      `})]})}const Fl=[{id:1,eyebrow:"01 · FEATURED DEVELOPMENT",titleLine1:"White City Living",titleLine2:"London W12 (Zone 2)",description:"Adjacent to White City & Wood Lane stations. Next to Westfield London and Imperial College campus. 8 acres of landscaped gardens.",image:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=90",fullData:{title:"White City Living",location:"54 Wood Lane, London W12 7RQ",highlights:["Adjacent to two Zone 2 Tube stations – White City & Wood Lane (Holland Park 5 mins, Bond Street)","Westfield London shopping centre with over 300 stores","Imperial College London University campus","8 acres (20 rai) of landscaped gardens including a new 5 acre park"],tenure:"999 year leasehold (from Jan 2019)",facilities:"The Club 39,000 sq ft Home Club with concierge, swimming pool with sun terrace, therapeutic hydropool, gym, treatment and massage rooms, dining room, private kitchen, cinemas, business lounge, meeting rooms & café",pricing:["1 Bed - Starting from 36MB (55 sqm)","2 Bed - Starting from 53MB (75 sqm)","3 Bed - Starting from 102MB (128 sqm)"],serviceCharge:"Estimated £5.50 / ft² / Annum",parking:"Secure car parking from £55k",phases:"Westmont (184 homes, 10 floors), Cascade 1 (102 units), Cascade 2 (102 units)",completion:"Westmont: Q2 2024 - Q1 2025 | Cascade 1: Q1/Q2 2024 | Cascade 2: Sep 2024 - June 2025"}},{id:2,eyebrow:"02 · WATERFRONT ESTATE",titleLine1:"Fulham Reach",titleLine2:"London W6 (Hammersmith)",description:"North bank of the River Thames. 4-min walk to Hammersmith Underground Station offering 4 tube lines. Tamesis Club spa & private cinema.",image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=90",fullData:{title:"Fulham Reach",location:"Distillery Wharf, Parr’s Way, London, W6 9GD",highlights:["Located on the North bank of the River Thames","4 minute walk to Hammersmith Underground Station connecting 4 lines"],tenure:"999 year lease from 2011",facilities:"24-hour concierge, Spa at Tamesis Club (sauna, steam room), Virtual golf, Snooker room, Swimming pool, Wine cellar & Private cinema",pricing:["1 Bed - Starting from 43MB (66 sqm)","2 Bed - Starting from 66MB (96 sqm)","3 Bed - Starting from 98MB (115 sqm)"],serviceCharge:"Holland House £5.55 / Court £6.65 / Palmer House £7.72 psf pa",completion:"Holland House & Court: Completed | Palmer House: Q1 – Q2 2026"}},{id:3,eyebrow:"03 · SOUTH FULHAM REGENERATION",titleLine1:"King’s Road Park",titleLine2:"Fulham SW6 (Zone 2)",description:"Zone 2 location 10 mins walk from Underground & Overground. 25m swimming pool, vitality pool, virtual golf & two cinema rooms.",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90",fullData:{title:"King’s Road Park",location:"Fulham SW6 2FP (Zone 2)",highlights:["750m to Fulham Broadway station, 450m to Imperial Wharf station","Last project of its scale in South Fulham Riverside Regeneration Area"],tenure:"999 years leasehold",facilities:"24-Hour Concierge, Residents Lounge, 2,270 sqm podium gardens, Bar, Private Meeting Rooms, 25m Pool, Vitality Pool, Sauna/Steam Room, Gym, Games Room & Virtual Golf",pricing:["1 Bed - Starting from 36MB (48 sqm)","2 Bed - Starting from 78MB (81 sqm)","3 Bed - Starting from 90MB (94.3 sqm)"],serviceCharge:"Est £5.00 per sqft/annum",parking:"Permit on selected 2-3 bed apartments at £50,000 premium",completion:"The Wren/Windsor/Beaumont: Completed | The Charlton: Q3/Q4 2026"}},{id:4,eyebrow:"04 · ZONE 1 FINANCIAL DISTRICT",titleLine1:"250 City Road",titleLine2:"London EC1V (Zone 1)",description:"Heart of London walking distance to Old Street, Angel and City financial district. Level 7 sky lounge, rooftop terrace & 20m indoor pool.",image:"https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1800&q=90",fullData:{title:"250 City Road",location:"City Road, London, EC1V 2QQ (Zone 1)",highlights:["850m to Old Street train/underground station, 800m to Angel station","224 Homes in heart of London financial district"],tenure:"999 years leasehold (starting 2019)",facilities:"Level 7 gym, residents lounge, games room, yoga studio, private screening/karaoke room, rooftop terrace, 20m pool & spa",pricing:["1 Bed - Starting from 39MB (50 sqm)","2 Bed - Starting from 56MB (75 sqm)","3 Bed - Starting from 79MB"],serviceCharge:"Est £6.30 per sqft/annum",parking:"Right to park permit £50,000 on selected apartments",completion:"Valencia Tower & Siena House: Completed | Vermont House: Launching soon"}},{id:5,eyebrow:"05 · HS2 CONNECTED HUB",titleLine1:"Glass Water Lock",titleLine2:"Birmingham B4",description:"Located in Birmingham Learning Quarter near new Curzon Street station HS2. 155m canal-side frontage and Canal-Side Club.",image:"https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1800&q=90",fullData:{title:"Glass Water Lock",location:"Belmont Row, Birmingham B4 7RQ",highlights:["Heart of Birmingham’s Learning Quarter","Direct connection to HS2 Curzon Street station","155 metres of canal-side frontage"],tenure:"250-year lease",facilities:"The Canal-Side Club, courtyard gardens, 24-hour concierge, residents lounge, co-working area, cinema room, gym & games room",pricing:["1 Bed - Starting from 12MB (45 sqm)","2 Bed - Starting from 18MB (63 sqm)"],serviceCharge:"Est £3.90 psf (Wharf Buildings)",parking:"Underground parking permit £30,000 (£550/yr SC)",completion:"Ashted & Belmont Wharf: Q1–Q2 2025 | Cardigan & Curzon Wharf: Q3–Q4 2025"}},{id:6,eyebrow:"06 · ICONIC GLOBAL LANDMARK",titleLine1:"Battersea Power Station",titleLine2:"London SW11 (Zone 1)",description:"Only 254 homes inside this world-famous landmark. Private Sky Lounge, sunset bar, luxury cinema, gym, and Roof Gardens.",image:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1800&q=90",fullData:{title:"Battersea Power Station",location:"Circus Rd W, Nine Elms, London SW11 8DD (Zone 1)",highlights:["Only 254 homes inside this world-famous landmark","Rail links to Victoria & Waterloo within 5 minutes"],tenure:"997 Years lease",facilities:"Private Sky Lounge, sunset bar, workspaces, cinema room, gym, Roof Gardens with sun lawns, BBQs & picnic areas",pricing:["1 Bed - Starting from 39MB (36 sqm)","2 Bed - Starting from 58MB (50 sqm)"],serviceCharge:"Est £9.78 per sqft/annum",parking:"Phase 3B £85,000 per space (selected units)",completion:"All apartments completed"}}];function bF({openModal:t}){const[e,n]=ie.useState(0),[r,i]=ie.useState(null),s="https://lin.ee/YcqOqt1",o=h=>{h.stopPropagation(),n(p=>p===0?Fl.length-1:p-1)},a=h=>{h.stopPropagation(),n(p=>(p+1)%Fl.length)},c=h=>{i(h)},B=h=>{h.stopPropagation(),window.open(s,"_blank","noopener,noreferrer"),t&&t("project")};return l.jsxs(l.Fragment,{children:[l.jsx("section",{className:"projects-navy-carousel",id:"projectsCarousel",style:{background:"#0D0D2B",padding:"80px 0 100px",color:"#F4F1E8",position:"relative",overflow:"hidden"},children:l.jsxs("div",{className:"wrap",style:{maxWidth:"1300px",margin:"0 auto",padding:"0 24px"},children:[l.jsxs("div",{style:{marginBottom:"40px"},children:[l.jsx("span",{style:{fontSize:"10px",color:"#FE6E46",letterSpacing:"0.25em",textTransform:"uppercase",fontWeight:700},children:"RECOMMENDED PORTFOLIO"}),l.jsxs("h2",{style:{font:"500 42px var(--font-serif)",color:"#FFFFFF",marginTop:"6px",lineHeight:1.15},children:["UK ",l.jsx("span",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Property"})]})]}),l.jsxs("div",{style:{position:"relative",minHeight:"480px"},children:[l.jsx("button",{onClick:o,"aria-label":"Previous Project",className:"glass-nav-btn glass-nav-left",children:"←"}),l.jsx("button",{onClick:a,"aria-label":"Next Project",className:"glass-nav-btn glass-nav-right",children:"→"}),Fl.map((h,p)=>{const g=p===e;return l.jsxs("div",{onClick:()=>c(h),style:{display:g?"grid":"none"},className:"project-slide-card",children:[l.jsxs("div",{className:"project-slide-img-box",children:[l.jsx("img",{src:h.image,alt:h.titleLine1,style:{width:"100%",height:"100%",objectFit:"cover"}}),l.jsx("span",{style:{position:"absolute",top:"16px",left:"16px",background:"rgba(13, 13, 43, 0.85)",backdropFilter:"blur(8px)",color:"#F4F1E8",border:"1px solid rgba(192, 158, 93, 0.4)",padding:"6px 14px",borderRadius:"100px",fontSize:"9px",fontWeight:700,letterSpacing:"0.1em"},children:"CLICK TO VIEW SPECS"})]}),l.jsxs("div",{className:"project-slide-info-box",children:[l.jsxs("div",{children:[l.jsx("span",{style:{fontSize:"10px",color:"#C09E5D",letterSpacing:"0.2em",fontWeight:700},children:h.eyebrow}),l.jsxs("h3",{className:"notranslate",translate:"no",style:{font:"500 36px var(--font-serif)",color:"#FFFFFF",margin:"8px 0 16px",lineHeight:1.2},children:[h.titleLine1,l.jsx("br",{}),l.jsx("span",{style:{color:"#FE6E46",fontStyle:"italic"},children:h.titleLine2})]}),l.jsx("p",{style:{fontSize:"14px",color:"rgba(244, 241, 232, 0.78)",lineHeight:1.6,marginBottom:"24px"},children:h.description})]}),l.jsxs("div",{className:"project-slide-actions",children:[l.jsx("button",{className:"pill",style:{background:"#FE6E46",color:"#FFF",padding:"12px 24px",fontSize:"11px",borderRadius:"100px",border:"none",fontWeight:700},children:"View Full Factsheet ↗"}),l.jsx("button",{className:"pill",onClick:B,style:{background:"transparent",color:"#F4F1E8",padding:"12px 24px",fontSize:"11px",borderRadius:"100px",border:"1px solid rgba(255, 255, 255, 0.25)",fontWeight:700},children:"Enquire LINE OA ↗"})]})]})]},h.id)})]}),l.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"10px",marginTop:"30px"},children:Fl.map((h,p)=>l.jsx("span",{onClick:()=>n(p),style:{width:p===e?"32px":"10px",height:"10px",borderRadius:"100px",background:p===e?"#FE6E46":"rgba(255, 255, 255, 0.25)",cursor:"pointer",transition:"all 0.3s ease"}},p))})]})}),r&&l.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(8, 8, 26, 0.85)",backdropFilter:"blur(8px)",zIndex:999999,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"},onClick:()=>i(null),children:l.jsxs("div",{style:{background:"#121238",border:"1px solid rgba(192, 158, 93, 0.35)",borderRadius:"24px",maxWidth:"700px",width:"100%",padding:"36px",color:"#F4F1E8",maxHeight:"85vh",overflowY:"auto",position:"relative",boxShadow:"0 30px 60px rgba(0,0,0,0.6)",margin:"auto"},onClick:h=>h.stopPropagation(),children:[l.jsx("button",{onClick:()=>i(null),style:{position:"absolute",right:"24px",top:"24px",background:"none",border:"none",color:"#F4F1E8",fontSize:"28px",cursor:"pointer"},children:"×"}),l.jsx("span",{style:{fontSize:"10px",color:"#FE6E46",letterSpacing:"0.2em",fontWeight:700},children:"RECOMMENDED PROJECT SPECIFICATION"}),l.jsx("h2",{className:"notranslate",translate:"no",style:{font:"500 34px var(--font-serif)",color:"#FFFFFF",margin:"8px 0 4px"},children:r.fullData.title}),l.jsxs("p",{style:{fontSize:"13px",color:"#C09E5D",marginBottom:"24px",fontWeight:600},children:["📍 ",r.fullData.location]}),l.jsxs("div",{style:{display:"grid",gap:"20px",fontSize:"13px",lineHeight:1.6,color:"rgba(244, 241, 232, 0.85)"},children:[l.jsxs("div",{children:[l.jsx("strong",{style:{color:"#FFFFFF",display:"block",fontSize:"11px",letterSpacing:"0.1em",textTransform:"uppercase"},children:"LOCATION & TRANSPORT HIGHLIGHTS"}),l.jsx("ul",{style:{paddingLeft:"18px",margin:"6px 0 0"},children:r.fullData.highlights.map((h,p)=>l.jsx("li",{children:h},p))})]}),l.jsxs("div",{children:[l.jsx("strong",{style:{color:"#FFFFFF",display:"block",fontSize:"11px",letterSpacing:"0.1em",textTransform:"uppercase"},children:"PRICING INDICATIVE"}),l.jsx("ul",{style:{paddingLeft:"18px",margin:"6px 0 0",color:"#FE6E46",fontWeight:700},children:r.fullData.pricing.map((h,p)=>l.jsx("li",{children:h},p))})]}),l.jsxs("div",{children:[l.jsx("strong",{style:{color:"#FFFFFF",display:"block",fontSize:"11px",letterSpacing:"0.1em",textTransform:"uppercase"},children:"RESIDENTS FACILITIES"}),l.jsx("p",{style:{margin:"4px 0 0"},children:r.fullData.facilities})]}),l.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px",background:"rgba(255, 255, 255, 0.04)",padding:"20px",borderRadius:"16px",border:"1px solid rgba(255, 255, 255, 0.1)"},children:[l.jsxs("div",{children:[l.jsx("span",{style:{fontSize:"10px",color:"rgba(244, 241, 232, 0.55)",display:"block"},children:"TENURE"}),l.jsx("span",{style:{fontSize:"12px",fontWeight:600,color:"#FFFFFF"},children:r.fullData.tenure})]}),l.jsxs("div",{children:[l.jsx("span",{style:{fontSize:"10px",color:"rgba(244, 241, 232, 0.55)",display:"block"},children:"SERVICE CHARGE"}),l.jsx("span",{style:{fontSize:"12px",fontWeight:600,color:"#FFFFFF"},children:r.fullData.serviceCharge})]}),r.fullData.parking&&l.jsxs("div",{style:{gridColumn:"span 2"},children:[l.jsx("span",{style:{fontSize:"10px",color:"rgba(244, 241, 232, 0.55)",display:"block"},children:"PARKING"}),l.jsx("span",{style:{fontSize:"12px",fontWeight:600,color:"#FFFFFF"},children:r.fullData.parking})]}),r.fullData.completion&&l.jsxs("div",{style:{gridColumn:"span 2"},children:[l.jsx("span",{style:{fontSize:"10px",color:"rgba(244, 241, 232, 0.55)",display:"block"},children:"ESTIMATED COMPLETION"}),l.jsx("span",{style:{fontSize:"12px",color:"#4ADE80",fontWeight:700},children:r.fullData.completion})]})]})]}),l.jsx("div",{style:{display:"flex",gap:"12px",marginTop:"28px",paddingTop:"20px",borderTop:"1px solid rgba(255, 255, 255, 0.12)"},children:l.jsx("button",{onClick:B,style:{flex:1,padding:"16px 0",fontSize:"11px",borderRadius:"100px",background:"#FE6E46",color:"#FFF",border:"none",fontWeight:700,cursor:"pointer"},children:"REQUEST BROCHURE & PRICE LIST ↗"})})]})}),l.jsx("style",{children:`
        .project-slide-card {
          grid-template-columns: 1.1fr 1fr;
          gap: 40px;
          align-items: center;
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-radius: 24px;
          padding: 32px;
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.12);
          cursor: pointer;
          transition: all 0.4s ease;
        }

        .project-slide-card:hover {
          border-color: rgba(192, 158, 93, 0.45);
        }

        .project-slide-img-box {
          height: 380px;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
        }

        .project-slide-info-box {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          padding: 10px 0;
        }

        .project-slide-actions {
          display: flex;
          gap: 12px;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .glass-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(13, 13, 43, 0.75);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.25);
          font-size: 22px;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .glass-nav-left { left: 16px; }
        .glass-nav-right { right: 16px; }

        .glass-nav-btn:hover {
          background: #FE6E46 !important;
          color: #FFFFFF !important;
          border-color: #FE6E46 !important;
          transform: translateY(-50%) scale(1.1) !important;
          box-shadow: 0 12px 28px rgba(254, 110, 70, 0.45) !important;
        }

        /* 📱 Mobile Adjustments */
        @media (max-width: 768px) {
          .project-slide-card {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
            padding: 20px !important;
          }

          .project-slide-img-box {
            height: 220px !important;
          }

          .glass-nav-btn {
            width: 42px !important;
            height: 42px !important;
            font-size: 18px !important;
          }

          .glass-nav-left { left: 8px !important; }
          .glass-nav-right { right: 8px !important; }

          .project-slide-actions {
            flex-direction: column !important;
            align-items: stretch !important;
          }

          .project-slide-actions button {
            width: 100% !important;
            text-align: center !important;
          }
        }
      `})]})}function TF({setCurrentPage:t,openModal:e}){const[n,r]=ie.useState("london"),s=[{id:"london",city:"London",country:"UNITED KINGDOM",tag:"PRIME RESIDENTIAL",image:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=90",description:"London remains one of the world's most established and resilient property markets, offering long-term value, international demand, strong rental appeal, and global prestige.",highlights:["Access to selected new-build & off-market prime opportunities","High-growth central and prime London locations","Strong capital appreciation & stable currency hedging","Ideal for education, family residence & portfolio growth"],metrics:{yield:"4.5% – 6.0%",horizon:"Long-Term Growth",holding:"Freehold / Leasehold"}},{id:"dubai",city:"Dubai",country:"UNITED ARAB EMIRATES",tag:"TAX-EFFICIENT YIELD",image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=90",description:"Dubai offers a dynamic property market with attractive rental yields, tax-efficient ownership, world-class infrastructure, and growing demand from international investors.",highlights:["High rental yields with 0% personal income & property tax","Qualifies for UAE 10-Year Golden Visa residency route","Trusted tier-1 developers & prime waterfront districts","Strong capital gains in rapid-expansion zones"],metrics:{yield:"6.5% – 9.0%",horizon:"High Yield & Growth",holding:"Freehold"}},{id:"japan",city:"Tokyo",country:"JAPAN",tag:"STABLE CURRENCY ENTRY",image:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=90",description:"Japan offers a unique and compelling property investment market — combining stable long-term values, strong rental demand in key cities, and a weaker yen creating attractive entry points for international investors.",highlights:["Selected residential assets across Tokyo & high-growth hubs","Attractive currency entry point with historical stability","Consistently high tenant occupancy rates in prime urban hubs","Transparent ownership rights for international buyers"],metrics:{yield:"4.8% – 6.5%",horizon:"Capital Preservation",holding:"Freehold"}},{id:"uk-commercial",city:"UK Commercial & Bulk",country:"UNITED KINGDOM",tag:"INSTITUTIONAL ASSETS",image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=90",description:"For qualified investors, Global Assets can source larger-scale residential blocks and commercial property opportunities across London and major UK regional cities — designed for income generation, capital growth, and long-term portfolio diversification.",highlights:["Bulk residential blocks & multi-family units","Income-generating commercial & logistics assets","Strategic allocation in major UK regional growth cities","Tailored structuring for private wealth & family offices"],metrics:{yield:"7.0% – 10.5%",horizon:"Income & Scale",holding:"Freehold / Long Lease"}}].filter(o=>o.id===n);return l.jsxs("div",{style:{background:"#0F0F2E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:[l.jsxs("div",{className:"wrap",style:{maxWidth:"1280px",margin:"0 auto",padding:"0 24px"},children:[l.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em"},children:"← BACK TO OVERVIEW"}),l.jsxs("div",{className:"page-hero-grid",children:[l.jsxs("div",{children:[l.jsx("div",{className:"ey",style:{color:"#C09E5D",letterSpacing:"0.25em",marginBottom:"16px",fontWeight:700},children:"01 — BOUTIQUE ADVISORY"}),l.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.5vw, 84px)",color:"#FFFFFF",margin:0,lineHeight:"0.92"},children:["International",l.jsx("br",{}),l.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Real Estate."})]})]}),l.jsx("div",{children:l.jsxs("p",{style:{color:"rgba(244,241,232,0.85)",fontSize:"15px",lineHeight:"1.8",margin:0,fontWeight:300},children:[l.jsx("span",{className:"notranslate",translate:"no",children:"Global Assets"})," specialises in premium international real estate, with a strong focus on the ",l.jsx("span",{className:"notranslate",translate:"no",children:"UK"})," and ",l.jsx("span",{className:"notranslate",translate:"no",children:"UAE"}),". We support clients seeking lifestyle residences, rental income, capital appreciation, and long-term portfolio diversification."]})})]}),l.jsxs("div",{className:"stats-highlight-grid",children:[l.jsxs("div",{children:[l.jsx("span",{style:{display:"block",fontSize:"9px",letterSpacing:"0.2em",color:"#FE6E46",fontWeight:700},children:"CORE MARKETS"}),l.jsx("b",{className:"notranslate",translate:"no",style:{font:"500 24px/1.3 var(--font-serif)",color:"#FFFFFF"},children:"UK, UAE & Japan"})]}),l.jsxs("div",{children:[l.jsx("span",{style:{display:"block",fontSize:"9px",letterSpacing:"0.2em",color:"#C09E5D",fontWeight:700},children:"STRATEGIC FOCUS"}),l.jsx("b",{style:{font:"500 24px/1.3 var(--font-serif)",color:"#FFFFFF"},children:"Prime & Off-Market"})]}),l.jsxs("div",{children:[l.jsx("span",{style:{display:"block",fontSize:"9px",letterSpacing:"0.2em",color:"#FE6E46",fontWeight:700},children:"TARGET RETURNS"}),l.jsx("b",{style:{font:"500 24px/1.3 var(--font-serif)",color:"#FFFFFF"},children:"4.5% – 10.5% Yield"})]}),l.jsxs("div",{children:[l.jsx("span",{style:{display:"block",fontSize:"9px",letterSpacing:"0.2em",color:"#C09E5D",fontWeight:700},children:"SERVICE SCOPE"}),l.jsx("b",{style:{font:"500 24px/1.3 var(--font-serif)",color:"#FFFFFF"},children:"End-to-End Advisory"})]})]}),l.jsxs("div",{className:"market-tabs-wrapper",children:[l.jsx("button",{className:`market-tab-btn ${n==="london"?"active":""}`,onClick:()=>r("london"),children:"LONDON (UK)"}),l.jsx("button",{className:`market-tab-btn ${n==="uk-commercial"?"active":""}`,onClick:()=>r("uk-commercial"),children:"UK COMMERCIAL & BULK"}),l.jsx("button",{className:`market-tab-btn ${n==="dubai"?"active":""}`,onClick:()=>r("dubai"),children:"DUBAI (UAE)"}),l.jsx("button",{className:`market-tab-btn ${n==="japan"?"active":""}`,onClick:()=>r("japan"),children:"TOKYO (JAPAN)"})]}),n==="london"&&l.jsxs(l.Fragment,{children:[l.jsx("div",{style:{marginBottom:"60px"},children:l.jsx(_F,{})}),l.jsx("div",{style:{marginBottom:"60px",borderRadius:"24px",overflow:"hidden"},children:l.jsx(bF,{openModal:e})})]}),l.jsx("div",{className:"property-markets-grid",children:s.map(o=>l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.02)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"24px",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"space-between",backdropFilter:"blur(12px)",boxShadow:"0 20px 50px rgba(0,0,0,0.35)"},className:"service-h-card",children:[l.jsxs("div",{children:[l.jsxs("div",{style:{height:"240px",width:"100%",backgroundImage:`linear-gradient(to bottom, rgba(15,15,46,0.2), rgba(15,15,46,0.9)), url(${o.image})`,backgroundSize:"cover",backgroundPosition:"center",padding:"20px",display:"flex",flexDirection:"column",justifyContent:"space-between",boxSizing:"border-box"},children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[l.jsx("span",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",background:"rgba(15, 15, 46, 0.85)",backdropFilter:"blur(10px)",padding:"6px 14px",borderRadius:"100px",fontWeight:700,border:"1px solid rgba(254, 110, 70, 0.3)",textTransform:"uppercase"},children:o.tag}),l.jsx("span",{className:"notranslate",translate:"no",style:{fontSize:"9px",fontWeight:700,letterSpacing:"0.15em",color:"#FFFFFF",background:"rgba(192, 158, 93, 0.85)",backdropFilter:"blur(8px)",padding:"5px 12px",borderRadius:"100px"},children:o.country})]}),l.jsx("h2",{className:"notranslate",translate:"no",style:{font:"500 32px/1 var(--font-serif)",color:"#FFFFFF",margin:0},children:o.city})]}),l.jsxs("div",{style:{padding:"24px 20px 16px"},children:[l.jsx("p",{style:{fontSize:"13px",lineHeight:"1.7",color:"rgba(244, 241, 232, 0.75)",marginBottom:"24px"},children:o.description}),l.jsxs("div",{style:{marginBottom:"24px",background:"rgba(255,255,255,0.025)",padding:"16px",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.05)"},children:[l.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Key Strategic Advantages"}),l.jsx("ul",{style:{paddingLeft:"0",margin:0,fontSize:"12px",color:"#F4F1E8",lineHeight:"1.7",listStyle:"none"},children:o.highlights.map((a,c)=>l.jsxs("li",{style:{marginBottom:"6px",display:"flex",gap:"8px",alignItems:"flex-start"},children:[l.jsx("span",{style:{color:"#FE6E46",fontSize:"10px"},children:"✦"}),l.jsx("span",{style:{color:"rgba(244,241,232,0.9)"},children:a})]},c))})]}),l.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"8px",padding:"14px 0",borderTop:"1px solid rgba(255,255,255,0.08)",marginBottom:"16px"},children:[l.jsxs("div",{children:[l.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"#C09E5D",textTransform:"uppercase"},children:"EST. YIELD"}),l.jsx("b",{style:{fontSize:"11px",color:"#FFFFFF",fontWeight:600},children:o.metrics.yield})]}),l.jsxs("div",{children:[l.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"#C09E5D",textTransform:"uppercase"},children:"HORIZON"}),l.jsx("b",{style:{fontSize:"11px",color:"#FFFFFF",fontWeight:600},children:o.metrics.horizon})]}),l.jsxs("div",{children:[l.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"#C09E5D",textTransform:"uppercase"},children:"TENURE"}),l.jsx("b",{className:"notranslate",translate:"no",style:{fontSize:"11px",color:"#FFFFFF",fontWeight:600},children:o.metrics.holding})]})]})]})]}),l.jsx("div",{style:{padding:"0 20px 24px"},children:l.jsx("button",{onClick:()=>e&&e("contact"),className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",letterSpacing:"0.2em",borderRadius:"100px",textAlign:"center",fontWeight:"700"},children:"ENQUIRE OPPORTUNITIES ↗"})})]},o.id))})]}),l.jsx("style",{children:`
        .page-hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: end;
          margin-bottom: 50px;
        }

        .stats-highlight-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 24px 0;
          border-top: 1px solid rgba(255,255,255,0.1);
          border-bottom: 1px solid rgba(255,255,255,0.1);
          margin-bottom: 40px;
        }

        /* 🎯 Market Navigation Tabs Styling */
        .market-tabs-wrapper {
          display: flex;
          gap: 12px;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          margin-bottom: 50px;
        }

        .market-tab-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: rgba(244, 241, 232, 0.7);
          padding: 10px 22px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .market-tab-btn:hover {
          color: #FFFFFF;
          border-color: rgba(254, 110, 70, 0.5);
          background: rgba(254, 110, 70, 0.1);
        }

        .market-tab-btn.active {
          background: #FE6E46;
          border-color: #FE6E46;
          color: #FFFFFF;
          box-shadow: 0 6px 20px rgba(254, 110, 70, 0.35);
        }

        .property-markets-grid {
          display: grid;
          grid-template-columns: 1fr;
          max-width: 800px;
          margin: 0 auto;
        }

        @media (max-width: 900px) {
          .page-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
            margin-bottom: 36px !important;
          }

          .stats-highlight-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 20px !important;
            margin-bottom: 30px !important;
          }

          .market-tabs-wrapper {
            gap: 8px !important;
            margin-bottom: 36px !important;
          }

          .market-tab-btn {
            padding: 8px 16px !important;
            font-size: 9px !important;
          }
        }

        @media (max-width: 500px) {
          .stats-highlight-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `})]})}const Ux="/GBL/assets/worldmap-D2Lwl1SK.png";function IF(){const[t,e]=ie.useState("caribbean"),n=[{id:"caribbean",title:"CARIBBEAN REGION",top:"50%",left:"28%",description:"5 High-Value Passport Routes with zero physical stay.",list:["St. Kitts & Nevis","Dominica","Grenada","St. Lucia","Antigua & Barbuda"]},{id:"turkey",title:"TURKEY",top:"41%",left:"56%",description:"Eurasian Transcontinental Capital Gateway.",list:["Real Estate Equity (USD 400K)","Resalable after 3 years"]},{id:"sao-tome",title:"SÃO TOMÉ & PRÍNCIPE",top:"65%",left:"50%",description:"Discreet Sub-100K Entry Threshold.",list:["Accelerated 60-Day Path","Full Dual Citizenship"]},{id:"nauru",title:"NAURU",top:"56%",left:"91%",description:"Pacific Sovereign Route.",list:["Direct Citizenship Route"]},{id:"vanuatu",title:"VANUATU",top:"67%",left:"91%",description:"Fastest Global Processing Time.",list:["30–60 Day Approval","0% Personal Tax Burden"]}];return l.jsxs("div",{style:{background:"transparent",paddingTop:"20px",paddingBottom:"20px",marginBottom:"20px",color:"#F4F1E8",position:"relative"},children:[l.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:"850px",margin:"0 auto",aspectRatio:"1.6 / 1",minHeight:"240px"},children:[l.jsx("img",{src:Ux,alt:"World Map",style:{width:"100%",height:"100%",objectFit:"contain",display:"block",filter:"brightness(0) invert(1)",opacity:.95}}),l.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none"},children:n.map(r=>{const i=t===r.id;return l.jsxs("div",{onClick:()=>e(r.id),onMouseEnter:()=>e(r.id),style:{position:"absolute",top:r.top,left:r.left,transform:"translate(-50%, -50%)",zIndex:i?60:20,cursor:"pointer",pointerEvents:"auto",display:"flex",flexDirection:"column",alignItems:"center"},children:[l.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center",justifyContent:"center"},children:[l.jsx("div",{className:`map-pin-pulse-sm ${i?"active":""}`}),l.jsxs("svg",{width:i?"16":"12",height:i?"20":"15",viewBox:"0 0 24 32",fill:"none",style:{filter:i?"drop-shadow(0px 0px 8px #FE6E46)":"drop-shadow(0px 2px 4px rgba(0,0,0,0.8))",transition:"all 0.2s ease",transform:i?"scale(1.2)":"scale(1)"},children:[l.jsx("path",{d:"M12 0C5.37 0 0 5.37 0 12C0 21 12 32 12 32C12 32 24 21 24 12C24 5.37 18.63 0 12 0Z",fill:"#FE6E46"}),l.jsx("circle",{cx:"12",cy:"12",r:"4",fill:"#FFFFFF"})]})]}),l.jsx("div",{style:{marginTop:"2px",textAlign:"center",whiteSpace:"nowrap"},children:l.jsx("span",{style:{fontSize:"7px",fontWeight:"800",color:i?"#0F0F2E":"#FFFFFF",letterSpacing:"0.05em",background:i?"#FFFFFF":"#FE6E46",padding:"2px 5px",borderRadius:"100px",boxShadow:"0 2px 8px rgba(0,0,0,0.6)",border:"1px solid #FE6E46",transition:"all 0.2s ease",display:"inline-block"},children:r.title})}),i&&l.jsxs("div",{style:{position:"absolute",bottom:"120%",left:"50%",transform:"translateX(-50%)",width:"190px",background:"#0F0F2E",border:"1px solid #FE6E46",borderRadius:"12px",padding:"10px 12px",color:"#F4F1E8",boxShadow:"0 12px 28px rgba(0,0,0,0.85)",zIndex:99,pointerEvents:"auto",animation:"fadeInUp 0.2s ease-out"},children:[l.jsx("div",{style:{fontSize:"10px",fontWeight:"800",color:"#FE6E46",marginBottom:"3px",textTransform:"uppercase"},children:r.title}),l.jsx("p",{style:{fontSize:"9.5px",color:"rgba(244,241,232,0.85)",margin:"0 0 5px 0",lineHeight:"1.35"},children:r.description}),l.jsx("ul",{style:{paddingLeft:"10px",margin:0,fontSize:"9px",color:"#C09E5D",lineHeight:"1.4"},children:r.list.map((s,o)=>l.jsx("li",{children:s},o))})]})]},r.id)})})]}),l.jsx("style",{children:`
        .map-pin-pulse-sm {
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(254, 110, 70, 0.6);
          animation: mapPulseRing 2s infinite ease-in-out;
        }

        @keyframes mapPulseRing {
          0% { transform: scale(0.6); opacity: 0.9; }
          100% { transform: scale(2.2); opacity: 0; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translate(-50%, 4px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `})]})}const SF=[{id:"antigua",country:"Antigua & Barbuda",type:"Citizenship",minBudget:23e4,region:"Caribbean",timeline:"6–12 Months",access:"145+ destinations",features:"Best for large families · 5 days stay in 5 years",tag:"FAMILY FAVORITE",goals:["Mobility","Education","Plan B"],investLabel:"USD 230,000"},{id:"st-kitts",country:"St. Kitts & Nevis",type:"Citizenship",minBudget:25e4,region:"Caribbean",timeline:"6–8 Months",access:"148+ destinations",features:"Longest-established CBI · Platinum standard mobility",tag:"MOST REPUTABLE",goals:["Mobility","Tax","Plan B"],investLabel:"USD 250,000"},{id:"grenada",country:"Grenada",type:"Citizenship",minBudget:235e3,region:"Caribbean",timeline:"9–12 Months",access:"141+ destinations & USA E-2 Route",features:"USA E-2 Treaty access · China visa-free",tag:"US GATEWAY",goals:["Mobility","Education","Plan B"],investLabel:"USD 235,000"},{id:"dominica",country:"Dominica",type:"Citizenship",minBudget:2e5,region:"Caribbean",timeline:"6–9 Months",access:"136+ destinations",features:"Cost-effective single applicant route · Zero stay",tag:"BEST VALUE",goals:["Plan B","Tax"],investLabel:"USD 200,000"},{id:"vanuatu",country:"Vanuatu",type:"Citizenship",minBudget:13e4,region:"Pacific",timeline:"2–3 Months",access:"94+ destinations",features:"Fastest processing globally · Zero tax burden",tag:"FASTEST APPROVAL",goals:["Plan B","Tax"],investLabel:"USD 130,000"},{id:"turkey",country:"Turkey",type:"Citizenship",minBudget:4e5,region:"Pacific",timeline:"3–6 Months",access:"110+ destinations & EU Trade",features:"Real Estate Equity · Resalable after 3 years",tag:"ASSET BACKED",goals:["Plan B","Education","Tax"],investLabel:"USD 400,000"},{id:"greece-golden",country:"Greece Golden Visa",type:"Residency",minBudget:25e4,region:"Europe",timeline:"3–6 Months",access:"Schengen Area Freedom",features:"European Real Estate ownership · No stay required",tag:"BEST EU ENTRY",goals:["Mobility","Plan B","Education"],investLabel:"EUR 250,000 (~USD 270k)"},{id:"portugal-golden",country:"Portugal Golden Visa",type:"Residency",minBudget:5e5,region:"Europe",timeline:"18–24 Months",access:"Schengen Area Visa-Free",features:"Pathway to EU Citizenship after 5 years · 7 days stay/yr",tag:"EU CITIZENSHIP PATH",goals:["Mobility","Education","Plan B"],investLabel:"EUR 500,000 (~USD 540k)"},{id:"uae-golden",country:"UAE Golden Visa (Dubai)",type:"Residency",minBudget:545e3,region:"Africa",timeline:"1–2 Months",access:"10-Year Renewable Residency",features:"0% Income & Capital Tax · World-class luxury lifestyle",tag:"TAX HAVEN LUXURY",goals:["Tax","Plan B","Education"],investLabel:"USD 545,000 (Property)"},{id:"egypt",country:"Egypt",type:"Citizenship",minBudget:25e4,region:"Africa",timeline:"9–12 Months",access:"60+ destinations including Hong Kong",features:"Law No. 140 of 2019 · Dual Nationality & Historic Prestige",tag:"NORTH AFRICA GATEWAY",goals:["Plan B","Tax"],investLabel:"USD 250,000"},{id:"sao-tome",country:"São Tomé & Príncipe",type:"Citizenship",minBudget:9e4,region:"Africa",timeline:"~2 Months",access:"70+ destinations",features:"Lowest entry threshold globally · Accelerated path",tag:"BUDGET ENTRY",goals:["Plan B","Tax"],investLabel:"USD 90,000"}];function zx({openModal:t}){var T,v,A,G,J,Y,x,E,_,I,S,P,y,be,Qe,Fn,kt,Z;const[e,n]=ie.useState(!1),[r,i]=ie.useState("form"),[s,o]=ie.useState(3e5),[a,c]=ie.useState("Mobility"),[B,h]=ie.useState("Caribbean"),[p,g]=ie.useState(["Spouse","Children"]),[m,D]=ie.useState([]),N=q=>{p.includes(q)?g(p.filter(se=>se!==q)):g([...p,q])},M=()=>{const q=SF.map(se=>{let de=30;B==="Open"?de+=30:se.region===B?de+=40:de-=25,se.goals.includes(a)&&(de+=25),s>=se.minBudget?(de+=20,s-se.minBudget<=15e4&&(de+=10)):de-=40,p.length>=3&&(se.id==="antigua"||se.id==="grenada"||se.id==="portugal-golden")&&(de+=10);const _e=Math.min(98,Math.max(42,de));return{...se,matchScore:_e}});q.sort((se,de)=>de.matchScore-se.matchScore),D(q.slice(0,3)),i("result")};return l.jsxs("div",{style:{margin:"32px 0 48px 0",width:"100%",boxSizing:"border-box"},children:[!e&&l.jsxs("div",{onClick:()=>n(!0),style:{background:"radial-gradient(ellipse at center, rgba(254, 110, 70, 0.08) 0%, rgba(13, 13, 43, 0.6) 70%)",border:"1px solid rgba(192, 158, 93, 0.35)",borderRadius:"24px",padding:"36px 24px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",cursor:"pointer",transition:"all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",backdropFilter:"blur(16px)",boxShadow:"0 16px 40px rgba(0, 0, 0, 0.35)",boxSizing:"border-box",width:"100%"},onMouseEnter:q=>{q.currentTarget.style.transform="translateY(-2px)",q.currentTarget.style.borderColor="#FE6E46",q.currentTarget.style.boxShadow="0 20px 50px rgba(254, 110, 70, 0.2)"},onMouseLeave:q=>{q.currentTarget.style.transform="translateY(0)",q.currentTarget.style.borderColor="rgba(192, 158, 93, 0.35)",q.currentTarget.style.boxShadow="0 16px 40px rgba(0, 0, 0, 0.35)"},children:[l.jsx("div",{style:{color:"#FE6E46",fontSize:"10px",letterSpacing:"0.24em",fontWeight:"700",textTransform:"uppercase",marginBottom:"8px"},children:"✦ PROGRAM FINDER TOOL ✦"}),l.jsx("h3",{style:{color:"#FFFFFF",margin:"0 0 10px 0",fontFamily:"var(--font-serif, Georgia, serif)",fontSize:"clamp(20px, 3vw, 28px)",fontWeight:"500",lineHeight:"1.3",maxWidth:"680px"},children:"Discover which Global Investment Program suits you best"}),l.jsx("p",{style:{color:"rgba(244, 241, 232, 0.7)",fontSize:"13px",margin:"0 0 22px 0",maxWidth:"520px",lineHeight:"1.5"},children:"Customized matching based on your budget, family size, and global legacy goals."}),l.jsx("div",{children:l.jsx("button",{style:{background:"#FE6E46",color:"#FFFFFF",border:"none",borderRadius:"100px",padding:"12px 32px",fontSize:"11px",fontWeight:"700",letterSpacing:"0.14em",textTransform:"uppercase",cursor:"pointer",boxShadow:"0 4px 18px rgba(254, 110, 70, 0.45)",transition:"all 0.25s ease"},children:"Let's Try ↗"})})]}),e&&l.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,width:"100vw",height:"100vh",background:"rgba(11, 11, 38, 0.92)",backdropFilter:"blur(16px)",zIndex:99999,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",boxSizing:"border-box"},children:l.jsxs("div",{style:{background:"#0F0F2E",border:"1px solid rgba(192, 158, 93, 0.35)",borderRadius:"24px",width:"100%",maxWidth:"780px",maxHeight:"88vh",overflowY:"auto",padding:"32px 28px",position:"relative",boxShadow:"0 30px 80px rgba(0, 0, 0, 0.9)",color:"#F4F1E8",boxSizing:"border-box",margin:"auto"},children:[l.jsx("button",{onClick:()=>n(!1),style:{position:"absolute",top:"20px",right:"20px",background:"rgba(255, 255, 255, 0.08)",border:"none",color:"#FFFFFF",width:"32px",height:"32px",borderRadius:"50%",cursor:"pointer",fontSize:"16px",display:"flex",alignItems:"center",justifyContent:"center",zIndex:10},children:"✕"}),r==="form"&&l.jsxs("div",{style:{boxSizing:"border-box"},children:[l.jsxs("div",{style:{marginBottom:"28px",textAlign:"center"},children:[l.jsx("div",{style:{color:"#FE6E46",fontSize:"9px",letterSpacing:"0.22em",fontWeight:700,textTransform:"uppercase",marginBottom:"4px"},children:"INTERACTIVE MATCHING"}),l.jsx("h3",{style:{color:"#FFFFFF",font:"500 clamp(22px, 3vw, 28px) var(--font-serif)",margin:0},children:"Customize Your Investment Profile"})]}),l.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:"16px",marginBottom:"28px"},children:[l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",boxSizing:"border-box"},children:[l.jsx("div",{style:{color:"#C09E5D",fontSize:"9px",letterSpacing:"0.15em",fontWeight:700,marginBottom:"6px"},children:"01 · BUDGET"}),l.jsx("div",{style:{color:"#FFFFFF",fontSize:"13px",fontWeight:600,marginBottom:"8px"},children:"Prepared Investment"}),l.jsxs("div",{style:{color:"#FE6E46",fontSize:"20px",fontWeight:700,marginBottom:"10px",fontStyle:"italic"},children:["USD ",Number(s).toLocaleString()]}),l.jsx("input",{type:"range",min:"100000",max:"1000000",step:"25000",value:s,onChange:q=>o(Number(q.target.value)),style:{width:"100%",accentColor:"#FE6E46"}})]}),l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",boxSizing:"border-box"},children:[l.jsx("div",{style:{color:"#C09E5D",fontSize:"9px",letterSpacing:"0.15em",fontWeight:700,marginBottom:"6px"},children:"02 · FAMILY"}),l.jsx("div",{style:{color:"#FFFFFF",fontSize:"13px",fontWeight:600,marginBottom:"12px"},children:"Included Applicants"}),l.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px"},children:["Spouse","Children","Parents"].map(q=>l.jsx("button",{type:"button",onClick:()=>N(q),style:{padding:"8px 16px",borderRadius:"100px",fontSize:"11px",fontWeight:"600",border:p.includes(q)?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.12)",background:p.includes(q)?"#FE6E46":"rgba(255,255,255,0.04)",color:p.includes(q)?"#FFFFFF":"#F4F1E8",cursor:"pointer",transition:"all 0.2s ease"},children:q},q))})]}),l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",boxSizing:"border-box",gridColumn:"1 / -1"},children:[l.jsx("div",{style:{color:"#C09E5D",fontSize:"9px",letterSpacing:"0.15em",fontWeight:700,marginBottom:"10px"},children:"03 · PRIMARY GOAL"}),l.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(130px, 1fr))",gap:"8px"},children:[{id:"Mobility",title:"Global Mobility"},{id:"Plan B",title:"Plan B Security"},{id:"Tax",title:"Tax Efficiency"},{id:"Education",title:"Family Legacy"}].map(q=>l.jsx("button",{onClick:()=>c(q.id),style:{padding:"12px 10px",borderRadius:"12px",border:a===q.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.08)",background:a===q.id?"rgba(254, 110, 70, 0.15)":"rgba(255,255,255,0.02)",color:a===q.id?"#FE6E46":"#F4F1E8",fontSize:"11px",fontWeight:"600",cursor:"pointer",textAlign:"center",transition:"all 0.2s ease"},children:q.title},q.id))})]}),l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",boxSizing:"border-box",gridColumn:"1 / -1"},children:[l.jsx("div",{style:{color:"#C09E5D",fontSize:"9px",letterSpacing:"0.15em",fontWeight:700,marginBottom:"10px"},children:"04 · PREFERRED REGION"}),l.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",justifyContent:"flex-start"},children:["Caribbean","Europe","Pacific","Africa","Open"].map(q=>l.jsx("button",{type:"button",onClick:()=>h(q),style:{padding:"8px 18px",borderRadius:"100px",fontSize:"11px",fontWeight:"600",border:B===q?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.12)",background:B===q?"#FE6E46":"rgba(255,255,255,0.04)",color:B===q?"#FFFFFF":"#F4F1E8",cursor:"pointer",transition:"all 0.2s ease"},children:q},q))})]})]}),l.jsx("button",{onClick:M,style:{width:"100%",padding:"16px",borderRadius:"100px",background:"#FE6E46",color:"#FFFFFF",border:"none",fontWeight:700,fontSize:"12px",letterSpacing:"0.1em",cursor:"pointer",boxShadow:"0 4px 16px rgba(254, 110, 70, 0.4)"},children:"Analyze & Show Recommendations ✦"})]}),r==="result"&&m.length>0&&l.jsxs("div",{style:{boxSizing:"border-box"},children:[l.jsxs("div",{style:{marginBottom:"24px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"12px"},children:[l.jsxs("div",{children:[l.jsx("span",{style:{color:"#FE6E46",fontSize:"9px",fontWeight:700,letterSpacing:"0.15em"},children:"MATCH RESULTS"}),l.jsx("h3",{style:{color:"#FFFFFF",font:"500 24px var(--font-serif)",margin:"2px 0 0 0"},children:"Top Recommended Routes"})]}),l.jsx("button",{onClick:()=>i("form"),style:{background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#F4F1E8",padding:"8px 16px",borderRadius:"100px",fontSize:"10px",cursor:"pointer"},children:"← Edit Filters"})]}),l.jsx("div",{style:{display:"grid",gap:"12px",marginBottom:"24px"},children:m.map((q,se)=>l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:se===0?"1.5px solid #FE6E46":"1px solid rgba(255,255,255,0.08)",borderRadius:"16px",padding:"16px 20px",display:"grid",gridTemplateColumns:"1fr 90px",alignItems:"center",gap:"16px",boxSizing:"border-box"},children:[l.jsxs("div",{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px",flexWrap:"wrap"},children:[l.jsx("span",{style:{color:"#FFFFFF",fontSize:"17px",fontWeight:"500",fontFamily:"var(--font-serif)",lineHeight:"1.2"},children:q.country}),l.jsxs("span",{style:{color:"#FE6E46",fontSize:"10px",fontWeight:"700",letterSpacing:"0.05em"},children:["(",q.type,")"]})]}),l.jsxs("div",{style:{color:"rgba(244,241,232,0.7)",fontSize:"12px",lineHeight:"1.4"},children:[q.investLabel," · ",q.access]})]}),l.jsxs("div",{style:{background:se===0?"rgba(254, 110, 70, 0.15)":"rgba(192, 158, 93, 0.1)",border:se===0?"1px solid rgba(254, 110, 70, 0.4)":"1px solid rgba(192, 158, 93, 0.3)",borderRadius:"12px",padding:"8px 10px",textAlign:"center",width:"100%",boxSizing:"border-box"},children:[l.jsxs("span",{style:{color:se===0?"#FE6E46":"#C09E5D",fontSize:"20px",fontWeight:"700",fontFamily:"var(--font-serif)",lineHeight:"1",display:"block"},children:[q.matchScore,"%"]}),l.jsx("span",{style:{fontSize:"8px",fontWeight:"700",letterSpacing:"0.1em",color:"rgba(244,241,232,0.5)",textTransform:"uppercase",marginTop:"3px",display:"block"},children:"MATCH"})]})]},q.id))}),l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.02)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",marginBottom:"24px",boxSizing:"border-box"},children:[l.jsx("h4",{style:{color:"#FFFFFF",font:"500 18px var(--font-serif)",margin:"0 0 16px 0"},children:"Side-by-Side Comparison"}),l.jsx("div",{style:{overflowX:"auto"},children:l.jsxs("table",{style:{width:"100%",color:"#F4F1E8",borderCollapse:"collapse",fontSize:"12px",minWidth:"480px"},children:[l.jsx("thead",{children:l.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.1)"},children:[l.jsx("th",{style:{padding:"10px",textAlign:"left",color:"#C09E5D",width:"25%"},children:"CRITERION"}),l.jsxs("th",{style:{padding:"10px",textAlign:"left",color:"#FE6E46",width:"25%"},children:[(T=m[0])==null?void 0:T.country," (Top 1)"]}),l.jsxs("th",{style:{padding:"10px",textAlign:"left",color:"#FFFFFF",width:"25%"},children:[(v=m[1])==null?void 0:v.country," (Top 2)"]}),l.jsxs("th",{style:{padding:"10px",textAlign:"left",color:"#FFFFFF",width:"25%"},children:[(A=m[2])==null?void 0:A.country," (Top 3)"]})]})}),l.jsxs("tbody",{children:[l.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.05)"},children:[l.jsx("td",{style:{padding:"10px",opacity:.6},children:"PROGRAM TYPE"}),l.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(G=m[0])==null?void 0:G.type}),l.jsx("td",{style:{padding:"10px"},children:(J=m[1])==null?void 0:J.type}),l.jsx("td",{style:{padding:"10px"},children:(Y=m[2])==null?void 0:Y.type})]}),l.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.05)"},children:[l.jsx("td",{style:{padding:"10px",opacity:.6},children:"MIN. INVESTMENT"}),l.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(x=m[0])==null?void 0:x.investLabel}),l.jsx("td",{style:{padding:"10px"},children:(E=m[1])==null?void 0:E.investLabel}),l.jsx("td",{style:{padding:"10px"},children:(_=m[2])==null?void 0:_.investLabel})]}),l.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.05)"},children:[l.jsx("td",{style:{padding:"10px",opacity:.6},children:"EST. TIMELINE"}),l.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(I=m[0])==null?void 0:I.timeline}),l.jsx("td",{style:{padding:"10px"},children:(S=m[1])==null?void 0:S.timeline}),l.jsx("td",{style:{padding:"10px"},children:(P=m[2])==null?void 0:P.timeline})]}),l.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.05)"},children:[l.jsx("td",{style:{padding:"10px",opacity:.6},children:"GLOBAL ACCESS"}),l.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(y=m[0])==null?void 0:y.access}),l.jsx("td",{style:{padding:"10px"},children:(be=m[1])==null?void 0:be.access}),l.jsx("td",{style:{padding:"10px"},children:(Qe=m[2])==null?void 0:Qe.access})]}),l.jsxs("tr",{children:[l.jsx("td",{style:{padding:"10px",opacity:.6},children:"PRIMARY ADVANTAGE"}),l.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(Fn=m[0])==null?void 0:Fn.features}),l.jsx("td",{style:{padding:"10px"},children:(kt=m[1])==null?void 0:kt.features}),l.jsx("td",{style:{padding:"10px"},children:(Z=m[2])==null?void 0:Z.features})]})]})]})})]}),l.jsxs("div",{style:{display:"flex",gap:"12px"},children:[l.jsx("button",{onClick:()=>n(!1),style:{flex:1,padding:"14px",borderRadius:"100px",background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#F4F1E8",fontSize:"12px",cursor:"pointer"},children:"Close"}),l.jsx("button",{onClick:()=>{window.open("https://lin.ee/YcqOqt1","_blank"),t&&t("contact")},style:{flex:2,padding:"14px",borderRadius:"100px",background:"#FE6E46",color:"#FFFFFF",border:"none",fontWeight:700,fontSize:"12px",cursor:"pointer"},children:"Request Private Consultation ↗"})]})]})]})})]})}function FF({setCurrentPage:t,openModal:e}){const[n,r]=ie.useState("all"),i=[{id:"st-kitts",region:"caribbean",country:"St. Kitts & Nevis",timeline:"6–8 Months",minInvestment:"USD 250,000",tag:"Most Reputable",image:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=90",summary:"Home to the world's longest-standing Citizenship by Investment program (est. 1984). Unmatched global stability and heritage.",highlights:["Visa-free/on-arrival to 148+ countries (UK, Schengen, HK)","Full family inclusion: spouse, kids <25, parents 55+","Complete tax neutrality (No wealth, gift, or capital gains tax)"],investments:[{label:"Island Contribution (SISC)",price:"USD 250,000"},{label:"Approved Real Estate",price:"USD 325,000"}]},{id:"dominica",region:"caribbean",country:"Dominica",timeline:"6–9 Months",minInvestment:"USD 200,000",tag:"Best Value Single",image:"https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=90",summary:"One of the most efficient and cost-effective Caribbean routes. Straightforward processing with zero stay requirements.",highlights:["Visa-free access to 136+ destinations including Schengen & China","Lowest entry threshold for single applicants","Zero physical residency or visit requirements"],investments:[{label:"Government Donation",price:"USD 200,000"},{label:"Approved Real Estate Equity",price:"USD 200,000"}]},{id:"grenada",region:"caribbean",country:"Grenada",timeline:"9–12 Months",minInvestment:"USD 235,000",tag:"USA E-2 Treaty Route",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",summary:"A strategic gateway citizenship offering direct access to China and eligibility for the United States E-2 Investor Visa.",highlights:["Unlocks USA E-2 Investor Visa pathway after 3 years","Visa-free access to China, UK & Schengen Area","Broad family inclusion including unmarried siblings"],investments:[{label:"National Transformation Fund",price:"USD 235,000"},{label:"Approved Resort Real Estate",price:"USD 270,000"}]},{id:"st-lucia",region:"caribbean",country:"St. Lucia",timeline:"6–9 Months",minInvestment:"USD 240,000",tag:"Government Bond Option",image:"https://images.unsplash.com/photo-1548574505-5e238690323f?auto=format&fit=crop&w=1200&q=90",summary:"A modern, flexible Caribbean jurisdiction providing government bond options alongside property and donation routes.",highlights:["Visa-free access to 141+ global destinations","Includes government bonds with capital return after 5 years","Favourable tax regime with zero residency required"],investments:[{label:"National Economic Fund",price:"USD 240,000"},{label:"National Government Bonds",price:"USD 300,000"}]},{id:"antigua",region:"caribbean",country:"Antigua & Barbuda",timeline:"6–12 Months",minInvestment:"USD 230,000",tag:"Best for Large Families",image:"https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1200&q=90",summary:"The ultimate family-centric passport. Exceptional value for large families with broad dependent inclusions.",highlights:["Visa-free to 145+ destinations (UK, Schengen, Singapore)","Unmatched capital efficiency for families of 6+ members","Minimal physical presence (only 5 days in first 5 years)"],investments:[{label:"National Development Donation",price:"USD 230,000"},{label:"UWI Fund (Families of 6+)",price:"USD 260,000"}]},{id:"vanuatu",region:"pacific",country:"Vanuatu",timeline:"2–3 Months",minInvestment:"USD 130,000",tag:"Fastest Processing",image:"https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=90",summary:"The fastest citizenship-by-investment route globally. Perfect for clients prioritizing immediate execution and privacy.",highlights:["Full citizenship approval in as fast as 30–60 days","Visa-free travel to Hong Kong, Singapore & Malaysia","Zero income, wealth, inheritance, or capital gains tax"],investments:[{label:"Development Support Program (DSP)",price:"USD 130,000"},{label:"Capital Investment Plan (CIIP)",price:"USD 165,000"}]},{id:"turkey",region:"pacific",country:"Turkey",timeline:"3–6 Months",minInvestment:"USD 400,000",tag:"Real Estate Equity",image:"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=90",summary:"Eurasian citizenship combining prime real estate asset ownership in Istanbul with direct EU market trade privileges.",highlights:["Full asset recovery — Property resalable after 3 years","Strategic bridge between European & Asian commercial markets","Direct EU market privileges via Customs Union"],investments:[{label:"Real Estate Asset (3-Year Hold)",price:"USD 400,000"},{label:"Fixed Bank Deposit (3-Year Hold)",price:"USD 500,000"}]},{id:"egypt",region:"africa",country:"Egypt",timeline:"9–12 Months",minInvestment:"USD 250,000",tag:"Transcontinental Gateway",image:"https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=90",summary:"Established under Parliament Law No. 140 of 2019. Offers a streamlined path to dual nationality in a country of historic significance.",highlights:["Visa-free or visa-on-arrival to 60+ countries including Hong Kong","Full family inclusion: spouse & dependent children under 21","Zero residency requirement & full dual citizenship permitted"],investments:[{label:"Government Donation",price:"USD 250,000"},{label:"Real Estate Investment (5-Year Hold)",price:"USD 300,000"},{label:"Bank Deposit (3-Year Hold)",price:"USD 500,000"}]},{id:"sierra-leone",region:"africa",country:"Sierra Leone",timeline:"3–4 Months",minInvestment:"USD 140,000",tag:"ECOWAS Regional Access",image:"https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=90",summary:"A fast-track African citizenship option with no residency requirements. Benefits from ECOWAS regional travel privileges across West Africa.",highlights:["Visa-free/on-arrival to 66+ countries (Singapore, Malaysia & ECOWAS)","Includes spouse, dependent children, and parents","Fast-track application process with full dual citizenship"],investments:[{label:"National Development Donation",price:"USD 140,000"}]},{id:"sao-tome",region:"africa",country:"São Tomé & Príncipe",timeline:"~2 Months",minInvestment:"USD 90,000",tag:"Budget Accessible",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",summary:"An emerging, highly discreet African sovereignty route offering unparalleled speed and low entry capital thresholds.",highlights:["Lowest barrier to entry globally (Sub-100K USD)","Accelerated approval process (~60 days)","Full dual citizenship permitted with zero stay required"],investments:[{label:"National Fund (Single Applicant)",price:"USD 90,000"},{label:"National Fund (Family of 4)",price:"USD 95,000"}]}],s=n==="all"?i:i.filter(o=>o.region===n);return l.jsxs("div",{style:{background:"#0F0F2E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:[l.jsxs("div",{className:"wrap",style:{maxWidth:"1280px",margin:"0 auto",padding:"0 24px"},children:[l.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em"},children:"← BACK TO OVERVIEW"}),l.jsxs("div",{className:"page-hero-grid",children:[l.jsxs("div",{children:[l.jsx("div",{className:"ey",style:{color:"#C09E5D",letterSpacing:"0.25em",marginBottom:"16px",fontWeight:700},children:"02 — OFFICIAL ADVISORY ROUTES"}),l.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.5vw, 84px)",color:"#FFFFFF",margin:0,lineHeight:"0.92"},children:["Citizenship by",l.jsx("br",{}),l.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Investment."})]})]}),l.jsx("div",{children:l.jsx("p",{style:{color:"rgba(244,241,232,0.7)",fontSize:"15px",lineHeight:"1.8",margin:0},children:"Curated government-approved investment migration pathways designed for sovereign asset protection, expanded mobility, and multi-generational security."})})]}),l.jsx(IF,{}),l.jsx(zx,{openModal:e}),l.jsx("div",{className:"filter-tabs-container",children:[{id:"all",label:`All Global Routes (${i.length})`},{id:"caribbean",label:"Caribbean Region"},{id:"pacific",label:"Pacific & Asia"},{id:"africa",label:"Africa & Middle East"}].map(o=>l.jsx("button",{onClick:()=>r(o.id),style:{padding:"12px 24px",fontSize:"11px",letterSpacing:"0.12em",textTransform:"uppercase",borderRadius:"100px",background:n===o.id?"#FE6E46":"rgba(255, 255, 255, 0.03)",color:n===o.id?"#0F0F2E":"#F4F1E8",border:n===o.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.1)",fontWeight:"700",cursor:"pointer",transition:"all 0.3s ease",whiteSpace:"nowrap"},children:o.label},o.id))}),l.jsx("div",{className:"programs-cards-grid",children:s.map(o=>l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.02)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"24px",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"space-between",backdropFilter:"blur(12px)",boxShadow:"0 20px 50px rgba(0,0,0,0.3)"},className:"service-h-card",children:[l.jsxs("div",{children:[l.jsxs("div",{style:{height:"220px",width:"100%",backgroundImage:`linear-gradient(to bottom, rgba(15,15,46,0.15), rgba(15,15,46,0.92)), url(${o.image})`,backgroundSize:"cover",backgroundPosition:"center",padding:"20px",display:"flex",flexDirection:"column",justifyContent:"space-between",boxSizing:"border-box"},children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[l.jsx("span",{className:"notranslate",translate:"no",style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",background:"rgba(15, 15, 46, 0.85)",backdropFilter:"blur(10px)",padding:"6px 14px",borderRadius:"100px",fontWeight:700,border:"1px solid rgba(254, 110, 70, 0.3)",textTransform:"uppercase"},children:o.tag}),l.jsxs("span",{style:{fontSize:"9px",fontWeight:700,letterSpacing:"0.1em",color:"#FFFFFF",background:"rgba(192, 158, 93, 0.9)",backdropFilter:"blur(8px)",padding:"5px 12px",borderRadius:"100px"},children:["⏱ ",o.timeline]})]}),l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"10px"},children:[l.jsx("h2",{className:"notranslate",translate:"no",style:{font:"500 28px/1 var(--font-serif)",color:"#FFFFFF",margin:0},children:o.country}),l.jsxs("div",{style:{textAlign:"right"},children:[l.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"rgba(255,255,255,0.6)",textTransform:"uppercase"},children:"FROM"}),l.jsx("span",{style:{fontSize:"18px",font:"500 18px var(--font-serif)",color:"#C09E5D",fontWeight:600},children:o.minInvestment})]})]})]}),l.jsxs("div",{style:{padding:"24px 20px 16px"},children:[l.jsx("p",{style:{fontSize:"13px",lineHeight:"1.7",color:"rgba(244, 241, 232, 0.7)",marginBottom:"24px"},children:o.summary}),l.jsxs("div",{style:{marginBottom:"24px",background:"rgba(255,255,255,0.025)",padding:"16px",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.05)"},children:[l.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Key Strategic Highlights"}),l.jsx("ul",{style:{paddingLeft:"0",margin:0,fontSize:"12px",color:"#F4F1E8",lineHeight:"1.7",listStyle:"none"},children:o.highlights.map((a,c)=>l.jsxs("li",{style:{marginBottom:"6px",display:"flex",gap:"8px",alignItems:"flex-start"},children:[l.jsx("span",{style:{color:"#FE6E46",fontSize:"10px"},children:"✦"}),l.jsx("span",{style:{color:"rgba(244,241,232,0.9)"},children:a})]},c))})]}),l.jsxs("div",{style:{marginBottom:"24px"},children:[l.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#C09E5D",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Investment Routes"}),o.investments.map((a,c)=>l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.06)",fontSize:"12px",gap:"10px"},children:[l.jsx("span",{style:{color:"rgba(244,241,232,0.7)"},children:a.label}),l.jsx("span",{style:{color:"#FFFFFF",fontWeight:"600",whiteSpace:"nowrap"},children:a.price})]},c))]})]})]}),l.jsx("div",{style:{padding:"0 20px 24px"},children:l.jsx("button",{onClick:()=>e&&e("contact"),className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",letterSpacing:"0.2em",borderRadius:"100px",textAlign:"center",fontWeight:"700"},children:"REQUEST PRIVATE DOSSIER ↗"})})]},o.id))})]}),l.jsx("style",{children:`
        .page-hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 60px; align-items: end; margin-bottom: 50px; }
        .filter-tabs-container { display: flex; gap: 12px; padding-bottom: 16px; margin-bottom: 40px; border-bottom: 1px solid rgba(255,255,255,0.08); overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .filter-tabs-container::-webkit-scrollbar { display: none; }
        .programs-cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 32px; }
        @media (max-width: 900px) {
          .page-hero-grid { display: grid; grid-template-columns: 1fr !important; gap: 24px !important; margin-bottom: 36px !important; }
          .questions-onepage-grid { grid-template-columns: 1fr !important; }
          .ed-form-card { grid-column: span 1 !important; }
          .editorial-grid { grid-template-columns: 1fr 1fr !important; }
          .programs-cards-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `})]})}function AF(){const[t,e]=ie.useState(null),n=[{id:"portugal",title:"PORTUGAL",top:"35%",left:"44.5%",labelPos:"top",description:"EU Golden Visa & 5-Year Citizenship Path.",list:["Cultural Donation (EUR 250K)","7-Day Annual Residency Rule"]},{id:"spain",title:"SPAIN",top:"41%",left:"47.5%",labelPos:"bottom",description:"European Residency Gateway.",list:["Schengen Area Mobility","Prime Real Estate Routes"]},{id:"italy",title:"ITALY",top:"31%",left:"50%",labelPos:"top",description:"Investor Visa for European Lifestyle.",list:["Fast 2-3 Month Approval","Startup & Corporate Equity Routes"]},{id:"malta",title:"MALTA",top:"44%",left:"52%",labelPos:"bottom",description:"Permanent Residency Status in the EU.",list:["Lifetime Permanent Residency","Includes Up to 4 Generations"]},{id:"greece",title:"GREECE",top:"35%",left:"54.5%",labelPos:"top",description:"Most Popular EU Golden Visa Program.",list:["EUR 250K Entry Threshold","Zero Physical Stay Requirement"]},{id:"latvia",title:"LATVIA",top:"24%",left:"55%",labelPos:"top",description:"Baltic Schengen Residency Hub.",list:["Fast European Access","Flexible Investment Requirements"]},{id:"uae",title:"UNITED ARAB EMIRATES",top:"52%",left:"61%",labelPos:"bottom",description:"10-Year Renewable Golden Visa.",list:["0% Income & Capital Tax","Freehold Real Estate (AED 2M)"]},{id:"mauritius",title:"MAURITIUS",top:"74%",left:"64%",labelPos:"bottom",description:"Tax-Efficient Tropical Island Haven.",list:["Favourable Tax Structure","Approved Property Routes (USD 375K)"]},{id:"thailand",title:"THAILAND",top:"50%",left:"75%",labelPos:"top",description:"Long-Term Thailand Privilege Residency.",list:["5 to 20-Year Multi-Entry Residency","VIP Concierge & Fast-Track Perks"]},{id:"malaysia",title:"MALAYSIA",top:"61%",left:"75.7%",labelPos:"bottom",description:"Southeast Asian Retirement & Business Hub.",list:["PVIP & MM2H Routes","World-Class Healthcare & Living"]}];return l.jsxs("div",{style:{background:"transparent",paddingTop:"20px",paddingBottom:"20px",marginBottom:"20px",color:"#F4F1E8",position:"relative"},children:[l.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:"850px",margin:"0 auto",aspectRatio:"1.6 / 1",minHeight:"240px"},children:[l.jsx("img",{src:Ux,alt:"World Map",style:{width:"100%",height:"100%",objectFit:"contain",display:"block",filter:"brightness(0) invert(1)",opacity:.92}}),l.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none"},children:n.map(r=>{const i=t===r.id,s=r.labelPos==="top";return l.jsxs("div",{onClick:()=>e(i?null:r.id),onMouseEnter:()=>e(r.id),onMouseLeave:()=>e(null),style:{position:"absolute",top:r.top,left:r.left,transform:"translate(-50%, -50%)",zIndex:i?60:20,cursor:"pointer",pointerEvents:"auto",display:"flex",flexDirection:s?"column-reverse":"column",alignItems:"center"},children:[l.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center",justifyContent:"center"},children:[l.jsx("div",{className:`map-pin-pulse-sm ${i?"active":""}`}),l.jsxs("svg",{width:i?"16":"12",height:i?"20":"15",viewBox:"0 0 24 32",fill:"none",style:{filter:i?"drop-shadow(0px 0px 8px #FE6E46)":"drop-shadow(0px 2px 4px rgba(0,0,0,0.8))",transition:"all 0.2s ease",transform:i?"scale(1.2)":"scale(1)"},children:[l.jsx("path",{d:"M12 0C5.37 0 0 5.37 0 12C0 21 12 32 12 32C12 32 24 21 24 12C24 5.37 18.63 0 12 0Z",fill:"#FE6E46"}),l.jsx("circle",{cx:"12",cy:"12",r:"4",fill:"#FFFFFF"})]})]}),l.jsx("div",{style:{marginTop:s?"0":"2px",marginBottom:s?"2px":"0",textAlign:"center",whiteSpace:"nowrap"},children:l.jsx("span",{style:{fontSize:"7px",fontWeight:"800",color:i?"#0F0F2E":"#FFFFFF",letterSpacing:"0.05em",background:i?"#FFFFFF":"#FE6E46",padding:"2px 5px",borderRadius:"100px",boxShadow:"0 2px 8px rgba(0,0,0,0.6)",border:"1px solid #FE6E46",transition:"all 0.2s ease",display:"inline-block"},children:r.title})}),i&&l.jsxs("div",{style:{position:"absolute",bottom:s?"auto":"125%",top:s?"125%":"auto",left:"50%",transform:"translateX(-50%)",width:"180px",background:"#0F0F2E",border:"1px solid #FE6E46",borderRadius:"12px",padding:"10px 12px",color:"#F4F1E8",boxShadow:"0 12px 28px rgba(0,0,0,0.9)",zIndex:99,pointerEvents:"none",animation:"fadeInUp 0.2s ease-out",textAlign:"left"},children:[l.jsx("div",{style:{fontSize:"10px",fontWeight:"800",color:"#FE6E46",marginBottom:"3px",textTransform:"uppercase",letterSpacing:"0.05em"},children:r.title}),l.jsx("p",{style:{fontSize:"9px",color:"rgba(244,241,232,0.85)",margin:"0 0 5px 0",lineHeight:"1.35"},children:r.description}),l.jsx("ul",{style:{paddingLeft:"12px",margin:0,fontSize:"8.5px",color:"#C09E5D",lineHeight:"1.4"},children:r.list.map((o,a)=>l.jsx("li",{children:o},a))})]})]},r.id)})})]}),l.jsx("style",{children:`
        .map-pin-pulse-sm {
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(254, 110, 70, 0.6);
          animation: mapPulseRing 2s infinite ease-in-out;
        }

        @keyframes mapPulseRing {
          0% { transform: scale(0.6); opacity: 0.9; }
          100% { transform: scale(2.2); opacity: 0; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translate(-50%, 6px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `})]})}function RF({setCurrentPage:t,openModal:e}){const[n,r]=ie.useState("all"),i=[{id:"greece",region:"europe",country:"Greece Golden Visa",timeline:"6–9 Months",minInvestment:"EUR 250,000",tag:"Schengen Access",image:"https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1200&q=90",summary:"One of Europe's most attractive Residency by Investment programs, offering Schengen access through real estate investment with no minimum stay requirement.",highlights:["Unrestricted travel across the Europe Schengen Area","Zero physical presence or stay requirements","Full family inclusion: spouse, children & parents of both spouses","Indefinitely renewable as long as the investment is held"],investments:[{label:"Conversion/Restoration Real Estate",price:"EUR 250,000"},{label:"Regional Property Investment",price:"EUR 400,000"},{label:"Prime Locations (Athens/Mykonos)",price:"EUR 500,000–800,000"}]},{id:"portugal",region:"europe",country:"Portugal Golden Visa",timeline:"12–24 Months",minInvestment:"EUR 250,000",tag:"Citizenship Pathway",image:"https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=90",summary:"Flexible residency with a clear pathway to EU citizenship after 5 years, subject to eligibility, with minimal physical stay requirements.",highlights:["Schengen Area travel privileges & EU citizenship route after 5 years","Ultra-low physical stay requirement (only 7 days per year)","Comprehensive family inclusion available across all dependents"],investments:[{label:"Cultural & Heritage Donation",price:"EUR 250,000"},{label:"Qualified Regulated Investment Funds",price:"EUR 500,000"}]},{id:"malta",region:"europe",country:"Malta Permanent Residency",timeline:"6–12 Months",minInvestment:"EUR 300,000+",tag:"Permanent Residency",image:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=90",summary:"A secure permanent residency route in an English-speaking EU and Schengen jurisdiction with no ongoing stay requirement.",highlights:["Immediate lifetime permanent residency status in the EU","Full access to Schengen zone without minimum stay rules","Includes 4 generations: spouse, children, parents & grandparents"],investments:[{label:"Property Leasing / Purchase Route",price:"From EUR 300,000"},{label:"Government Contribution & Charity",price:"Varies by route"}]},{id:"italy",region:"europe",country:"Italy Investor Visa",timeline:"2–3 Months",minInvestment:"EUR 250,000",tag:"Fast-Track Europe",image:"https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1200&q=90",summary:"A prestigious European residency route for investors seeking a strategic base in one of the world's most culturally rich economies.",highlights:["Fast 2-3 month approval timeframe with Schengen travel access","Right to live and conduct business across Italy","No initial Italian language proficiency requirements"],investments:[{label:"Innovative Startup Equity",price:"EUR 250,000"},{label:"Italian Corporate Equity",price:"EUR 500,000"},{label:"Italian Government Bonds",price:"EUR 2,000,000"}]},{id:"uae",region:"middle-east",country:"UAE Golden Visa",timeline:"1–3 Months",minInvestment:"AED 2,000,000",tag:"Zero Personal Tax",image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=90",summary:"Long-term 10-year renewable residency in one of the world's leading business, lifestyle, and tax-neutral financial hubs.",highlights:["0% Personal Income, Capital Gains & Wealth Tax for residents","10-Year renewable residency with 100% foreign business ownership","Includes spouse, dependent children of any age & parents"],investments:[{label:"Freehold Real Estate Asset",price:"AED 2,000,000"},{label:"Fixed Capital Deposit / Financial Route",price:"AED 2,000,000"}]},{id:"thailand",region:"asia",country:"Thailand Elite Visa",timeline:"1–3 Months",minInvestment:"THB 650,000",tag:"Lifestyle & Mobility",image:"https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=90",summary:"Offers 5 to 20 years of long-term residency with premium concierge perks, ideal for digital nomads, retirees, and global professionals.",highlights:["5 to 20-Year multi-entry residency with zero stay requirements","VIP airport fast-tracking, luxury concierge & health privileges","Covers spouse, children, step-children & parents"],investments:[{label:"Bronze Card (5-Year Residency)",price:"THB 650,000"},{label:"Gold Card (5-Year Residency)",price:"THB 900,000"},{label:"Platinum Card (10-Year Residency)",price:"THB 1,500,000"},{label:"Diamond Card (15-Year Residency)",price:"THB 2,500,000"},{label:"Reserve Card (20-Year Invitation Only)",price:"THB 5,000,000"}]},{id:"malaysia",region:"asia",country:"Malaysia (PVIP / MM2H)",timeline:"~3 Months",minInvestment:"USD 150,000+",tag:"Tropical Base",image:"https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=90",summary:"Long-term multi-year residency for families seeking an affordable, safe, and modern Southeast Asian hub with world-class healthcare.",highlights:["Flexible long-term stay with zero physical stay rules (PVIP)","English-speaking business environment & premier healthcare","Includes spouse, unmarried children up to 21 & parents"],investments:[{label:"MM2H Route (Deposit + Real Estate)",price:"USD 150,000 + RM 600K"},{label:"PVIP Premium Visa (Bank Deposit)",price:"RM 1,000,000"}]},{id:"mauritius",region:"africa",country:"Mauritius Residency",timeline:"1–2 Months",minInvestment:"USD 375,000",tag:"Tax-Efficient Island",image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=90",summary:"Residency through approved property acquisition in a safe, tax-efficient tropical island nation with modern business infrastructure.",highlights:["Favourable corporate & personal tax ecosystem","Safe, politically stable, and English/French speaking jurisdiction","Covers spouse, children up to age 24 & dependent parents"],investments:[{label:"Approved Real Estate Schemes (IRS/RES/PDS)",price:"USD 375,000"}]},{id:"new-zealand",region:"pacific",country:"New Zealand Active Investor",timeline:"3 Years Route",minInvestment:"NZD 5,000,000",tag:"Sovereign Haven",image:"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=90",summary:"The Active Investor Plus Visa offers residency in one of the world's safest, most stable nations paired with high-growth direct investment.",highlights:["Fast-track route to permanent residency & potential citizenship after 5 years","Ultra-flexible physical stay rule (only 21 days over 3 years)","Access to top-tier global education & lifestyle safety"],investments:[{label:"Growth Category (Direct / Managed Funds)",price:"NZD 5,000,000"},{label:"Balanced Category (Equities / Property Dev)",price:"NZD 10,000,000"}]}],s=n==="all"?i:i.filter(o=>o.region===n);return l.jsxs("div",{style:{background:"#0F0F2E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:[l.jsxs("div",{className:"wrap",style:{maxWidth:"1280px",margin:"0 auto",padding:"0 24px"},children:[l.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em"},children:"← BACK TO OVERVIEW"}),l.jsxs("div",{className:"page-hero-grid",children:[l.jsxs("div",{children:[l.jsx("div",{className:"ey",style:{color:"#C09E5D",letterSpacing:"0.25em",marginBottom:"16px",fontWeight:700},children:"03 — OFFICIAL ADVISORY ROUTES"}),l.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.5vw, 84px)",color:"#FFFFFF",margin:0,lineHeight:"0.92"},children:["Long-Term",l.jsx("br",{}),l.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Residency."})]})]}),l.jsx("div",{children:l.jsx("p",{style:{color:"rgba(244,241,232,0.7)",fontSize:"15px",lineHeight:"1.8",margin:0},children:"Curated strategic residency options offering global freedom of movement, personal tax optimization, and long-term security across Europe, Asia, the Middle East, and beyond."})})]}),l.jsx(AF,{}),l.jsx(zx,{openModal:e}),l.jsx("div",{className:"filter-tabs-container",children:[{id:"all",label:`All Global Routes (${i.length})`},{id:"europe",label:"European Union"},{id:"middle-east",label:"Middle East & Africa"},{id:"asia",label:"Asia"},{id:"pacific",label:"Pacific & Oceania"}].map(o=>l.jsx("button",{onClick:()=>r(o.id),style:{padding:"12px 24px",fontSize:"11px",letterSpacing:"0.12em",textTransform:"uppercase",borderRadius:"100px",background:n===o.id?"#FE6E46":"rgba(255, 255, 255, 0.03)",color:n===o.id?"#0F0F2E":"#F4F1E8",border:n===o.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.1)",fontWeight:"700",cursor:"pointer",transition:"all 0.3s ease",whiteSpace:"nowrap"},children:o.label},o.id))}),l.jsx("div",{className:"programs-cards-grid",children:s.map(o=>l.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.02)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"24px",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"space-between",backdropFilter:"blur(12px)",boxShadow:"0 20px 50px rgba(0,0,0,0.3)"},className:"service-h-card",children:[l.jsxs("div",{children:[l.jsxs("div",{style:{height:"220px",width:"100%",backgroundImage:`linear-gradient(to bottom, rgba(15,15,46,0.15), rgba(15,15,46,0.92)), url(${o.image})`,backgroundSize:"cover",backgroundPosition:"center",padding:"20px",display:"flex",flexDirection:"column",justifyContent:"space-between",boxSizing:"border-box"},children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[l.jsx("span",{className:"notranslate",translate:"no",style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",background:"rgba(15, 15, 46, 0.85)",backdropFilter:"blur(10px)",padding:"6px 14px",borderRadius:"100px",fontWeight:700,border:"1px solid rgba(254, 110, 70, 0.3)",textTransform:"uppercase"},children:o.tag}),l.jsxs("span",{style:{fontSize:"9px",fontWeight:700,letterSpacing:"0.1em",color:"#FFFFFF",background:"rgba(192, 158, 93, 0.9)",backdropFilter:"blur(8px)",padding:"5px 12px",borderRadius:"100px"},children:["⏱ ",o.timeline]})]}),l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"10px"},children:[l.jsx("h2",{className:"notranslate",translate:"no",style:{font:"500 28px/1 var(--font-serif)",color:"#FFFFFF",margin:0},children:o.country}),l.jsxs("div",{style:{textAlign:"right"},children:[l.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"rgba(255,255,255,0.6)",textTransform:"uppercase"},children:"FROM"}),l.jsx("span",{style:{fontSize:"18px",font:"500 18px var(--font-serif)",color:"#C09E5D",fontWeight:600},children:o.minInvestment})]})]})]}),l.jsxs("div",{style:{padding:"24px 20px 16px"},children:[l.jsx("p",{style:{fontSize:"13px",lineHeight:"1.7",color:"rgba(244, 241, 232, 0.7)",marginBottom:"24px"},children:o.summary}),l.jsxs("div",{style:{marginBottom:"24px",background:"rgba(255,255,255,0.025)",padding:"16px",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.05)"},children:[l.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Key Strategic Benefits"}),l.jsx("ul",{style:{paddingLeft:"0",margin:0,fontSize:"12px",color:"#F4F1E8",lineHeight:"1.7",listStyle:"none"},children:o.highlights.map((a,c)=>l.jsxs("li",{style:{marginBottom:"6px",display:"flex",gap:"8px",alignItems:"flex-start"},children:[l.jsx("span",{style:{color:"#FE6E46",fontSize:"10px"},children:"✦"}),l.jsx("span",{style:{color:"rgba(244,241,232,0.9)"},children:a})]},c))})]}),l.jsxs("div",{style:{marginBottom:"24px"},children:[l.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#C09E5D",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Investment Routes"}),o.investments.map((a,c)=>l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.06)",fontSize:"12px",gap:"10px"},children:[l.jsx("span",{style:{color:"rgba(244,241,232,0.7)"},children:a.label}),l.jsx("span",{style:{color:"#FFFFFF",fontWeight:"600",whiteSpace:"nowrap"},children:a.price})]},c))]})]})]}),l.jsx("div",{style:{padding:"0 20px 24px"},children:l.jsx("button",{onClick:()=>e&&e("contact"),className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",letterSpacing:"0.2em",borderRadius:"100px",textAlign:"center",fontWeight:"700"},children:"REQUEST PRIVATE DOSSIER ↗"})})]},o.id))})]}),l.jsx("style",{children:`
        .page-hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 60px; align-items: end; margin-bottom: 50px; }
        .filter-tabs-container { display: flex; gap: 12px; padding-bottom: 16px; margin-bottom: 40px; border-bottom: 1px solid rgba(255,255,255,0.08); overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .filter-tabs-container::-webkit-scrollbar { display: none; }
        .programs-cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 32px; }
        @media (max-width: 900px) {
          .page-hero-grid { display: grid; grid-template-columns: 1fr !important; gap: 24px !important; margin-bottom: 36px !important; }
          .programs-cards-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `})]})}function NF({setCurrentPage:t,openModal:e}){const[n,r]=ie.useState("ltr-realestate"),i=[{id:"ltr-realestate",tabLabel:"LTR · REAL ESTATE",eyebrow:"01 — THAILAND LONG-TERM RESIDENT VISA",title:"Long-Term Residency",titleItalic:"by Real Estate.",overview:"Thailand’s Long-Term Resident (LTR) Visa program provides eligible investors and high-potential foreigners with a premier 10-year residency option. Designed for exceptional long-term living and investment flexibility, the program offers a fast-track pathway to reside in Thailand, accompanied by attractive privileges, streamlined reporting, and enhanced operational efficiency.",quickStats:[{label:"VISA VALIDITY",value:"10-Year Renewable (Multiple Entry)"},{label:"FAMILY INCLUSION",value:"Up to 4 Dependents"},{label:"TIMELINE TO RESIDENCY",value:"1 – 3 Months"},{label:"MIN. INVESTMENT",value:"USD 1M Assets (Min. USD 500k Thai Property)"}],familyDetails:["Spouse (No Age Limit)","Legally married same-sex spouses are eligible","Children until 20 years of age"],investmentSummary:{headline:"Real Estate Investment: USD 1,000,000 Total Assets (At Least USD 500,000 in Thai Real Estate)",subNote:"Plus One of the Following:",options:[{title:"Health Insurance",detail:"Minimum coverage of USD 50,000 for each applicant"},{title:"Bank Deposit / Savings",detail:"Minimum USD 100,000 maintained for 12+ months"}]},benefits:[{title:"INVESTMENT REQUIREMENTS",desc:"Total personal assets min. USD 1,000,000. Minimum Thai Real Estate investment of USD 500,000."},{title:"VISA VALIDITY",desc:"10 years (split into two 5-year periods). Multiple re-entry permit. Renewal extensions available."},{title:"VIP SERVICE",desc:"Fast-track airport clearance provided directly without requiring advanced booking."},{title:"REPORTING",desc:"Extended 1-year immigration reporting (instead of the standard 90-day report)."},{title:"DEPENDENTS",desc:"Allows up to 4 dependents (No age limit of spouse & children under 20). Legally registered same-gender marriage accepted."},{title:"WORK PERMIT & EMPLOYMENT",desc:"Digital work permit granted. Exempt from the 4 Thais to 1 foreigner employment ratio."},{title:"FOREIGN INCOME TAX",desc:"Tax exemption on foreign-sourced income brought into Thailand."},{title:"HEALTH INSURANCE",desc:"Requires minimum health insurance coverage of USD 50,000 for each applicant."}],fees:[{label:"GOVERNMENT FEE (10 Years)",value:"THB 50,000 per applicant (~USD 1,490)"},{label:"SERVICE FEE (First 5 Years)",value:"THB 80,000 main applicant (~USD 2,380) | THB 20,000 per dependent (~USD 600)"},{label:"SERVICE FEE (Renewal after 5 Years)",value:"THB 25,000 main applicant (~USD 750) | THB 15,000 per dependent (~USD 500)"}],documentSubtitle:"Mandatory personal identification & property investment verification documents required for Thailand applications.",docCategories:[{heading:"Personal Information & Insurance / Savings",items:["Passport Copy: Double-page colored scan (all pages including blank pages), without damage or water stain, valid > 6 months with > 3 empty pages.","Digital Photo File: 2x2 inches, white background, showing shoulders clearly.","Health Insurance: Covering USD 50,000 (Full policy document, coverage summary, insurance card, official payment receipt, and policy handbook/T&Cs).","Alternative Savings Proof: Bank statement showing a cash balance of at least USD 100,000 for the past 12 months (Savings account only, Thai or overseas banks; investment accounts cannot be used)."]},{heading:"Thai Asset Documents (Min. USD 500,000)",items:["House: Official Building Purchase Agreement issued by Land Authority (For Building), Official 30-Year Land Lease Agreement (For Land), Official Title Deeds, and Payment Slips/Receipts.","Condo: Official Building Purchase Agreement issued by Land Authority, Official Title Deeds, and Payment Slips/Receipts.","Villa: Copy of construction agreement indicating purchase value, construction permit issued by Department of Land, and Payment Slips/Receipts.","Thai Government Bonds: Official Confirmation of Bond.","Thai Company Shares: DBD, BOJ.5, and Audited Financial Statement (for the previous year)."]},{heading:"Overseas Asset Documents (To fulfill USD 1,000,000 total)",items:["Real Estate / Property: Building Purchase Agreement, Title Deeds, and utility bills or public service payment receipts for the previous year.","Bank Deposit / Savings: The latest bank statement showing the ending balance of the asset.","Investment Portfolio: The latest investment statement showing the ending balance of the asset."]}],processSteps:[{step:"Step 1",title:"Submit Documents & Register on Official Website",detail:"Compile all personal and asset documentation and submit online through the official BOI LTR portal."},{step:"Step 2",title:"Document Verification (20 Working Days)",detail:"20 days waiting period for official review and qualification screening by BOI and relevant agencies."},{step:"Step 3",title:"Receive Endorsement Letter & Collect Visa",detail:"Pay government fee to Gov’s bank and collect the LTR Visa within 60 days at Thailand Investment and Expat Services Center (Bangkok) or Thai Embassies/Consulates overseas."},{step:"Step 4 (Optional)",title:"Collect Digital Work Permit (D-WP)",detail:"Apply and collect your Digital Work Permit at the One Stop Service Center if employment in Thailand is required."}]},{id:"ltr-retirement",tabLabel:"LTR · RETIREMENT",eyebrow:"02 — WEALTHY PENSIONER CATEGORY",title:"Long-Term Residency",titleItalic:"by Retirement.",overview:"Thailand’s Long-Term Resident (LTR) Visa program provides eligible retirees aged 50+ with a premier 10-year residency option. Designed for exceptional long-term living and financial flexibility, the program offers a fast-track pathway to reside in Thailand with VIP airport privileges, annual reporting, and tax exemption on foreign-sourced income.",quickStats:[{label:"VISA VALIDITY",value:"10-Year Renewable (Multiple Entry)"},{label:"FAMILY INCLUSION",value:"Up to 4 Dependents"},{label:"TIMELINE TO RESIDENCY",value:"1 – 3 Months"},{label:"AGE REQUIREMENT",value:"50+ Years Old"}],familyDetails:["Spouse (No Age Limit)","Legally married same-sex spouses are eligible","Children until 20 years of age"],investmentSummary:{headline:"Choose One Income Path Under Your Name:",subNote:"Plus Health Insurance (USD 50,000+ for 10+ months) OR Bank Deposit (USD 100,000+ maintained for 12+ months):",options:[{title:"Option 1: Passive Income Only",detail:"USD 80,000+ personal unearned/passive income per year"},{title:"Option 2: Passive Income + Thai Assets",detail:"USD 40,000+ passive income per year PLUS USD 250,000+ invested in Thai real estate, gov bonds, or FDI"}]},benefits:[{title:"INVESTMENT & INCOME REQUIREMENTS",desc:"Age 50+ with personal unearned income ≥ USD 80,000/yr OR ≥ USD 40,000/yr + Thai assets ≥ USD 250,000."},{title:"VISA VALIDITY",desc:"10 years (split into two 5-year periods). Multiple re-entry permit. Extensions available if qualifications are met."},{title:"VIP SERVICE",desc:"Fast-track airport clearance provided directly without requiring advanced booking."},{title:"REPORTING",desc:"Extended 1-year immigration reporting (instead of the standard 90-day report)."},{title:"DEPENDENTS",desc:"Allows up to 4 dependents (No age limit of spouse & children under 20). Legally registered same-gender marriage accepted."},{title:"WORK PERMIT & EMPLOYMENT",desc:"Digital work permit granted. Exempt from the 4 Thais to 1 foreigner employment ratio."},{title:"FOREIGN INCOME TAX",desc:"Tax exemption on foreign-sourced income brought into Thailand."},{title:"HEALTH INSURANCE & BEST SUITED FOR",desc:"Min. USD 50,000 health insurance (or USD 100k bank deposit). Ideal for retirees seeking a comfortable long-term home base in Thailand."}],fees:[{label:"GOVERNMENT FEE (10 Years)",value:"THB 50,000 per applicant (~USD 1,490)"},{label:"SERVICE FEE (First 5 Years)",value:"THB 80,000 main applicant (~USD 2,380) | THB 20,000 per dependent (~USD 600)"},{label:"SERVICE FEE (Renewal after 5 Years)",value:"THB 25,000 main applicant (~USD 750) | THB 15,000 per dependent (~USD 500)"}],documentSubtitle:"Official Compliance Verification Standard | Thailand Non-Immigrant LTR Retirement Category.",docCategories:[{heading:"Section 01 — Personal Documents",items:["Passport Copy: Valid for not less than 6 months, with at least 2 blank pages.","Photograph: Dimension 2x2 inches (may be taken with a mobile phone; ensure a straight shot with both ears visible on a white background).","Thailand Digital Arrival Card (TDAC): Electronic arrival card record.","Verification / Police Clearance: A letter of verification / Thai police certificate (if any).","Insurance or Bank Statement: Bank statement showing savings USD 100,000+ in the past 12 months (if any) OR health insurance policy of USD 50,000+ coverage is required."]},{heading:"Section 02 — Evidence of Passive Income",items:["Individual Income Tax Return: Official tax filings such as PND 90/91, BIR 60, Form 1040, SA100, T1 General, etc.","Other Passive / Unearned Income Proof: Only unearned or passive income is accepted — such as interests, dividends, royalties, pension, or rental income. (Salaries, directors’ fees, allowances, or employment benefits are NOT accepted).","Translation Standard: If original documents are not in English or Thai, a certified or notarized translation in English or Thai only is required."]}],processSteps:[{step:"Step 1",title:"Submit Documents & Register on Official Website",detail:"Upload personal documents, passive income tax returns, and insurance/savings proof via the BOI online system."},{step:"Step 2",title:"Document Verification (20 Working Days)",detail:"20 days waiting period for official document screening and qualification endorsement."},{step:"Step 3",title:"Receive Endorsement Letter & Collect Visa",detail:"Pay government fee to Gov’s bank and collect the LTR Visa within 60 days at Thailand Investment and Expat Services Center (Bangkok) or Thai Embassies/Consulates overseas."},{step:"Step 4 (Optional)",title:"Collect Digital Work Permit (D-WP)",detail:"Optional issuance of Digital Work Permit if required."}]},{id:"tpc",tabLabel:"THAILAND PRIVILEGE CARD",eyebrow:"03 — THAILAND ELITE MEMBERSHIP",title:"Thailand",titleItalic:"Privilege Card.",overview:"The Thailand Elite Visa offers 5–20 years of residency with no minimum stay requirements. Combining an affordable cost of living with top-tier healthcare, rich culture, and beautiful landscapes, Thailand is an ideal destination for a comfortable, modern, and high-quality long-term lifestyle.",quickStats:[{label:"VISA VALIDITY",value:"5 – 20 Years Long-Term Visa"},{label:"RESIDENCY REQUIREMENT",value:"No Minimum Stay Required"},{label:"FAMILY INCLUSION",value:"No Limit on Dependents"},{label:"TIMELINE TO RESIDENCY",value:"2 – 3 Months"}],familyDetails:["Parents (No age limit)","Spouse (Legally married same-sex marriages are eligible)","Children / Step-Children until 20 years of age"],tpcPackages:[{tier:"Bronze Card",duration:"5 Years",primaryFee:"THB 650,000 (~USD 19,300)",suppFee:"—",remarks:"Available until 31 December 2026"},{tier:"Gold Card",duration:"5 Years",primaryFee:"THB 900,000 (~USD 26,670)",suppFee:"—",remarks:"Receive 20 Privilege Points per year"},{tier:"Platinum Card",duration:"10 Years",primaryFee:"THB 1,500,000 (~USD 44,460)",suppFee:"THB 1,000,000 (~USD 29,550)",remarks:"Receive 35 Privilege Points per year"},{tier:"Diamond Card",duration:"15 Years",primaryFee:"THB 2,500,000 (~USD 74,100)",suppFee:"THB 1,500,000 (~USD 44,326)",remarks:"Receive 55 Privilege Points per year"},{tier:"Reserve Card",duration:"20 Years+",primaryFee:"THB 5,000,000 (~USD 148,170)",suppFee:"THB 2,000,000 (~USD 59,101)",remarks:"By Invitation Only"}],benefits:[{title:"INVESTMENT REQUIREMENTS",desc:"No minimum investment or income requirements to qualify — straightforward one-time membership fee."},{title:"VISA VALIDITY",desc:"5 to 20 years depending on program. Multiple-entry visa without annual renewals during membership."},{title:"VIP SERVICE",desc:"Fast-track immigration clearance at airport with advanced booking via dedicated 24/7 Member Contact Center."},{title:"REPORTING",desc:"Dedicated Elite Personal Liaison staff provides 90-day immigration report handling on member’s behalf."},{title:"DEPENDENTS",desc:"No limits. Covers spouses, children, stepchildren, parents, and legally married same-gender partners."},{title:"WORK PERMIT & EMPLOYMENT",desc:"Not allowed under standard card. Requires additional min. investment of USD 1M (Flexible Plus Program). No route to Permanent Residency."},{title:"HEALTH INSURANCE",desc:"Not mandatory. Members can redeem annual Privilege Points for annual health check-ups, dental cleanings, and luxury spa treatments."},{title:"BEST SUITED FOR",desc:"High-net-worth individuals and families seeking exclusivity, effortless entry, privilege, and prestige in Thailand."}],fees:[{label:"BRONZE (5 Yrs)",value:"THB 650,000 Primary"},{label:"GOLD (5 Yrs)",value:"THB 900,000 Primary"},{label:"PLATINUM (10 Yrs)",value:"THB 1,500,000 Primary | THB 1,000,000 Supplementary"},{label:"DIAMOND (15 Yrs)",value:"THB 2,500,000 Primary | THB 1,500,000 Supplementary"},{label:"RESERVE (20 Yrs+)",value:"THB 5,000,000 Primary | THB 2,000,000 Supplementary (By Invitation)"}],documentSubtitle:"Document requirements vary depending on the applicant’s nationality status.",docCategories:[{heading:"Applicant with One Nationality",items:["Passport Copy: Clear, color-scanned copy — readable, not too small, and not blurry or unclear.","Passport Requirements: At least 3 blank pages (not including the observation page), more than 1-year remaining validity, and bearer signature page must be included.","Application Form & High-Resolution Color Photo."]},{heading:"Applicant with Multiple Nationalities (Additional Requirements)",items:["Passport(s) of Original Nationality: Clear color-scanned copy of all passports (at least 3 blank pages, > 1-year validity, bearer signature page), including any previous passport(s) where name/surname was changed.","Renouncement Document (if applicable): Official document(s) showing renouncement of the original nationality.","Proof of Income & Source of Funds: Documents verifying income and the source of funds used for the membership application.","Proof of Permanent Residence: Covering the past 6 months, in Thailand or abroad."]}],processSteps:[{step:"Step 1",title:"Private Consultation & Package Selection",detail:"Select the ideal membership tier (Bronze, Gold, Platinum, Diamond, or Reserve) tailored to your stay horizon."},{step:"Step 2",title:"Provide Required Documents & Background Check",detail:"Submit passport scans and application forms for immigration background verification."},{step:"Step 3",title:"Make Membership Payment",detail:"Upon approval letter issuance, complete the one-time membership fee transfer directly to Thailand Privilege Card Co., Ltd."},{step:"Step 4",title:"Membership Activation & Visa Affixation",detail:"Receive Member ID and schedule airport arrival or Bangkok Chaengwattana immigration appointment to affix your 5-year multiple-entry visa."}]},{id:"long-term-stay",tabLabel:"LONG-TERM STAY (THB 3M)",eyebrow:"04 — NON-IMMIGRANT B (INVESTMENT)",title:"Long-Term Stay",titleItalic:"Property Investor.",overview:'A 1-year renewable long-term residency visa for foreign real estate investors under the Non-Immigrant "B" (Investment) category. Granted strictly for private residential use, offering an accessible entry threshold of THB 3,000,000 with unlimited family dependents.',quickStats:[{label:"RESIDENCY TYPE",value:"1-Year Renewable Annually"},{label:"MIN. PROPERTY VALUE",value:"THB 3,000,000 (Paid Upfront)"},{label:"FAMILY INCLUSION",value:"No Limits (Spouse, Children, Parents)"},{label:"TIMELINE TO RESIDENCY",value:"2 – 3 Months"}],familyDetails:["Spouse (Same-sex marriages are eligible)","Children / Step-Children until 20 years of age","Parents / Step-Parents (Must be at least 50 years of age)"],investmentSummary:{headline:"Minimum Investment Value: THB 3,000,000 (Complete Total Amount Payment in Advance)",subNote:"Eligible Property Ownership Structures (Registered on or after 1 October 2025 at Department of Lands):",options:[{title:"Freehold / Leasehold (> 3 Years)",detail:"Residential condominium or property registered at Department of Lands on or after 1 Oct 2025"},{title:"Right over Property (Sap-Ing-Sith > 3 Years)",detail:"Registered Sap-Ing-Sith certificate (Green Garuda) exceeding 3 years"}]},benefits:[{title:"INVESTMENT REQUIREMENTS",desc:"Invest THB 3M in Residential Property (Freehold, Leasehold > 3 yrs, or Right over Property). Must be fully paid upfront (no installments)."},{title:"VISA VALIDITY",desc:"1-Year renewable annually (initial 90-day stay permit). Maintained as long as property ownership/lease is held."},{title:"VIP SERVICE",desc:"Includes 2x Suvarnabhumi Airport Fast-Track transfers, medical privileges (discounts) at Thonburi Bamrungmuang Hospital, and 90-day reporting assistance."},{title:"REPORTING",desc:"Mandatory 90-day reporting and TM.30. Can be handled personally or assisted by a designated agent."},{title:"DEPENDENTS",desc:"No limits. Covers legal spouse, children (< 20 yrs), and parents (50+ yrs). Apply immediately after principal approval."},{title:"WORK PERMIT & EMPLOYMENT",desc:"Not allowed. Strictly a residential permit. Prohibits employment or commercial activities. No route to Permanent Residency."},{title:"HEALTH INSURANCE",desc:"Not mandatory for application or renewal."}],fees:[{label:"MINIMUM INVESTMENT",value:"THB 3,000,000 (100% Upfront Payment — No Installments)"},{label:"REGISTRATION DATE RULE",value:"Must be registered on or after 1 October 2025 at Department of Lands"}],documentSubtitle:"Required property title deeds, financial proof of lump-sum payment, and occupancy verification.",docCategories:[{heading:"Personal & Property Ownership Documents",items:["Passport Copy: Clear, color-scanned readable copy (at least 3 blank pages excl. observation page, > 1-year validity, bearer signature page) + high-res scan of all stamped pages (> 6 months validity).","Application Form & Photos: Completed official forms and compliant ID photographs.","Property Contract (≥ THB 3M): Color copy of Sale & Purchase Agreement (SPA), Lease (> 3 yrs), or Sap-Ing-Sith Agreement issued/registered by Department of Lands.","Title Deed / Ownership Proof: Color copy of Title Deed (Chanote), Lease Certificate, or Sap-Ing-Sith Certificate (Green Garuda).","Department of Lands Receipt: Color copy of official tax/transfer fee receipt (Blue Receipt)."]},{heading:"Financial & Occupancy Proof",items:["Financial Proof of Payment: Bank statement showing lump-sum transfer to seller/lessor OR official receipt from Developer.","House Registration (Tabien Baan): Color copy of property’s House Registration Book.","Occupancy Photographs: Properly dressed photos at (1) Project facade, (2) Door with unit number, and (3) Two interior room views (no selfies).","Supporting Documents: Project location map (e.g., Google Maps) and Foreigner Residence Notification (TM.30)."]},{heading:"Additional Documents for Family Dependents",items:["Spouse: Official Marriage Certificate or Certificate of Marriage Registration.","Children (under 20 years of age): Official Birth Certificate or legal Decree of Adoption Registration.","Parents (aged 50+): Official Birth Certificate of the principal applicant to verify legal parental lineage.","Legalization Note: All foreign-issued relationship documents must be legalized in the issuing country, translated into Thai, and certified by Thailand’s Ministry of Foreign Affairs (MFA)."]}],processSteps:[{step:"Step 1",title:"Eligibility Assessment (5–7 Business Days)",detail:"Verify property registration date (on/after 1 Oct 2025), lump-sum payment proof, and current visa validity (must have ≥ 15 days remaining)."},{step:"Step 2",title:"Membership Registration (1–3 Business Days)",detail:"Register applicant profile and prepare Department of Lands certified property dossier."},{step:"Step 3",title:"Comprehensive Review (7–10 Business Days)",detail:"Full legal and compliance audit of physical original documents."},{step:"Step 4",title:"Immigration Appointment Scheduling (3–7 Business Days)",detail:"Book official submission slot at Immigration Bureau."},{step:"Step 5",title:"Visa Endorsement (Varies by Location)",detail:"Bangkok: Initial 90-day permit approved and endorsed same-day. Upcountry Provinces (Phuket, Pattaya, Chiang Mai): Takes 15–20 days; requires second in-person visit."},{step:"Step 6",title:"Final Extension (Within the 90-Day Period)",detail:"Upgrade initial 90-day permit into full 1-Year Non-Immigrant B Investment residency stamp. (Note: Physical original documents are mandatory at appointment)."}]},{id:"retirement-non-o",tabLabel:"RETIREMENT VISA (NON-O)",eyebrow:"05 — NON-IMMIGRANT O (50+ RETIREMENT)",title:"Retirement Visa",titleItalic:"(Non-O) 50+.",overview:"A long-stay visa designated for foreign nationals aged 50 and above who wish to reside in Thailand after retirement without taking up employment, offering a flexible, lower-cost residency option without compulsory health insurance requirements.",quickStats:[{label:"VISA VALIDITY",value:"1-Year Renewable Annually"},{label:"BANK DEPOSIT",value:"THB 800,000 (Held ≥ 2 Months)"},{label:"AGE REQUIREMENT",value:"50 Years Old or Older"},{label:"TIMELINE TO RESIDENCY",value:"2 – 3 Months"}],familyDetails:["Spouse (Even under the age of 50; same-sex marriages are eligible)","Children / Step-Children until 20 years of age"],investmentSummary:{headline:"Financial Requirement: THB 800,000 Minimum Thai Bank Deposit",subNote:"Post-Approval Balance Maintenance Rules:",options:[{title:"Before & 3 Months After Application",detail:"Maintain ≥ THB 800,000 for at least 2 months prior to application and 3 months after approval"},{title:"Months 4–9 & Next Renewal",detail:"Maintain minimum THB 400,000 for the next 6 months, and replenish back to THB 800,000 at least 3 months before renewal"}]},benefits:[{title:"FINANCIAL REQUIREMENTS",desc:"Minimum deposit of THB 800,000 in a Thai bank account required for at least 2 months prior to application."},{title:"VISA VALIDITY",desc:"1-Year renewable annually (initial 90-day stay permit). Note: If passport expires in < 1 year, visa expires on passport expiration date."},{title:"VIP & CONCIERGE SERVICE",desc:"Airport Fast-Track at Suvarnabhumi (BKK) for arrivals & departures, dedicated Golf Cart buggy service at arrival gate, and in-person Immigration Escort at Bangkok Immigration."},{title:"REPORTING & COMPLIANCE",desc:"Includes multiple re-entries and mandatory 90-day residence reporting (including TM.30)."},{title:"DEPENDENTS",desc:"Applied sequentially after principal approval; covers legal spouse and unmarried children (< 20 yrs)."},{title:"WORK PERMIT & EMPLOYMENT",desc:"Not allowed. Strictly a residential permit. No route to Permanent Residency."},{title:"HEALTH INSURANCE",desc:"Not mandatory for application or renewal."},{title:"BEST SUITED FOR",desc:"Foreign nationals aged 50+ looking to retire or stay long-term in Thailand with a flexible, lower-cost option without compulsory health insurance."}],fees:[{label:"THAI BANK DEPOSIT",value:"THB 800,000 (Seasoned ≥ 2 months before filing)"},{label:"HEALTH INSURANCE",value:"Not Compulsory for Application or Renewal"}],documentSubtitle:"Required financial seasoning verification, Thai residential proof, and legalized family documents.",docCategories:[{heading:"Personal & Financial Documents",items:["Passport & Photos: Valid passport + 3 Two-Inch ID photos.","Thai Bank Book & Bank Letter: Updated Thai passbook on the day of application proving ≥ THB 800,000 deposit for at least 2 months prior, plus an official bank confirmation letter issued not more than 7 days before application date.","Proof of Official Address: Copy of rental contract, owner’s ID card, property House Registration (Tabien Baan), or condominium title deed."]},{heading:"Additional Documents for Family Dependents",items:["Spouse: Official Marriage Certificate or Certificate of Marriage Registration.","Children (under 20 years of age): Official Birth Certificate or legal Decree of Adoption Registration.","Legalization Note: All foreign-issued relationship documents must be legalized in the issuing country, translated into Thai, and certified by Thailand’s Ministry of Foreign Affairs (MFA)."]}],processSteps:[{step:"Step 1",title:"Membership Registration & Eligibility Verification (1–3 Business Days)",detail:"Profile setup and initial document screening to confirm applicant eligibility and bank seasoning timeline."},{step:"Step 2",title:"Non-O Visa Conversion (15–30 Business Days)",detail:"Convert 60-day visa exemption stamp or Tourist Visa into a 90-Day Non-O Visa (1st Bangkok Immigration Visit)."},{step:"Step 3",title:"1-Year Retirement Extension (Approx. 45 Business Days)",detail:"Upgrade from Non-O status to the full 1-Year Retirement Visa after holding the Non-O visa for the required period (2nd Bangkok Immigration Visit)."}]}],s=i.find(o=>o.id===n)||i[0];return l.jsxs("div",{style:{background:"#0F0F2E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:[l.jsxs("div",{className:"wrap",style:{maxWidth:"1280px",margin:"0 auto",padding:"0 24px"},children:[l.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em"},children:"← BACK TO OVERVIEW"}),l.jsxs("div",{className:"th-hero-grid",children:[l.jsxs("div",{children:[l.jsx("div",{className:"ey",style:{color:"#C09E5D",letterSpacing:"0.25em",marginBottom:"16px",fontWeight:700},children:"KINGDOM OF THAILAND · RESIDENCY SOLUTIONS"}),l.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.2vw, 76px)",color:"#FFFFFF",margin:0,lineHeight:"0.96"},children:["Thailand",l.jsx("br",{}),l.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Long-Term Visas."})]})]}),l.jsx("div",{children:l.jsxs("p",{style:{color:"rgba(244,241,232,0.85)",fontSize:"15px",lineHeight:"1.8",margin:0,fontWeight:300},children:["Comprehensive residency advisory across Thailand’s premier long-stay pathways — from the 10-year ",l.jsx("strong",{style:{color:"#FFFFFF"},children:"LTR Visa"})," and ",l.jsx("strong",{style:{color:"#FFFFFF"},children:"Thailand Privilege Card"})," to ",l.jsx("strong",{style:{color:"#FFFFFF"},children:"Property Investment"})," and ",l.jsx("strong",{style:{color:"#FFFFFF"},children:"Retirement"})," visas."]})})]}),l.jsx("div",{className:"th-tabs-bar",children:i.map(o=>l.jsx("button",{className:`th-tab-btn ${n===o.id?"active":""}`,onClick:()=>r(o.id),children:o.tabLabel},o.id))}),l.jsxs("div",{className:"th-program-banner",children:[l.jsxs("div",{className:"th-program-banner-top",children:[l.jsxs("div",{children:[l.jsx("span",{className:"th-eyebrow",children:s.eyebrow}),l.jsxs("h2",{className:"th-program-title",children:[s.title," ",l.jsx("em",{children:s.titleItalic})]}),l.jsx("p",{className:"th-program-overview",children:s.overview})]}),l.jsx("div",{className:"th-cta-box",children:l.jsx("button",{onClick:()=>e&&e("contact"),className:"hero-reveal-btn",style:{padding:"16px 28px",fontSize:"10px",letterSpacing:"0.2em",borderRadius:"100px",fontWeight:700,whiteSpace:"nowrap"},children:"APPLY / CONSULT ↗"})})]}),l.jsx("div",{className:"th-quick-stats",children:s.quickStats.map((o,a)=>l.jsxs("div",{className:"th-stat-cell",children:[l.jsx("span",{className:"th-stat-label",children:o.label}),l.jsx("b",{className:"th-stat-value",children:o.value})]},a))}),l.jsxs("div",{className:"th-criteria-grid",children:[l.jsxs("div",{className:"th-box-card",children:[l.jsx("div",{className:"th-box-heading",children:"FAMILY INCLUSION & DEPENDENTS"}),l.jsx("ul",{className:"th-bullet-list",children:s.familyDetails.map((o,a)=>l.jsxs("li",{children:[l.jsx("span",{className:"th-star",children:"✦"}),l.jsx("span",{children:o})]},a))})]}),s.investmentSummary&&l.jsxs("div",{className:"th-box-card",children:[l.jsx("div",{className:"th-box-heading",children:"INVESTMENT & QUALIFICATION CRITERIA"}),l.jsx("p",{className:"th-criteria-headline",children:s.investmentSummary.headline}),l.jsx("p",{className:"th-criteria-sub",children:s.investmentSummary.subNote}),l.jsx("div",{className:"th-options-split",children:s.investmentSummary.options.map((o,a)=>l.jsxs("div",{className:"th-option-pill-box",children:[l.jsx("strong",{children:o.title}),l.jsx("span",{children:o.detail})]},a))})]}),s.tpcPackages&&l.jsxs("div",{className:"th-box-card",children:[l.jsx("div",{className:"th-box-heading",children:"TPC MEMBERSHIP PACKAGES"}),l.jsx("div",{style:{overflowX:"auto"},children:l.jsxs("table",{className:"th-mini-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Package"}),l.jsx("th",{children:"Duration"}),l.jsx("th",{children:"Primary Fee"}),l.jsx("th",{children:"Supplementary"}),l.jsx("th",{children:"Remarks"})]})}),l.jsx("tbody",{children:s.tpcPackages.map((o,a)=>l.jsxs("tr",{children:[l.jsx("td",{children:l.jsx("strong",{children:o.tier})}),l.jsx("td",{children:o.duration}),l.jsx("td",{style:{color:"#FE6E46",fontWeight:700},children:o.primaryFee}),l.jsx("td",{children:o.suppFee}),l.jsx("td",{style:{color:"#C09E5D"},children:o.remarks})]},a))})]})})]})]})]}),l.jsxs("div",{className:"th-section-block",children:[l.jsxs("div",{className:"th-section-header",children:[l.jsx("span",{className:"th-eyebrow",children:"PROGRAM PRIVILEGES"}),l.jsxs("h3",{children:["Key Benefits & ",l.jsx("em",{children:"Program Features"})]})]}),l.jsx("div",{className:"th-benefits-grid",children:s.benefits.map((o,a)=>l.jsxs("div",{className:"th-benefit-card",children:[l.jsxs("span",{className:"th-benefit-num",children:["0",a+1]}),l.jsx("h4",{children:o.title}),l.jsx("p",{children:o.desc})]},a))}),s.fees&&l.jsx("div",{className:"th-fee-strip",children:s.fees.map((o,a)=>l.jsxs("div",{className:"th-fee-item",children:[l.jsx("span",{children:o.label}),l.jsx("strong",{children:o.value})]},a))})]}),l.jsxs("div",{className:"th-section-block",children:[l.jsxs("div",{className:"th-section-header",children:[l.jsx("span",{className:"th-eyebrow",children:"COMPLIANCE CHECKLIST"}),l.jsxs("h3",{children:["Required ",l.jsx("em",{children:"Documents"})]}),l.jsx("p",{className:"th-section-sub",children:s.documentSubtitle})]}),l.jsx("div",{className:"th-docs-grid",children:s.docCategories.map((o,a)=>l.jsxs("div",{className:"th-doc-card",children:[l.jsx("h4",{children:o.heading}),l.jsx("ul",{className:"th-bullet-list",children:o.items.map((c,B)=>l.jsxs("li",{children:[l.jsx("span",{className:"th-star",children:"•"}),l.jsx("span",{children:c})]},B))})]},a))})]}),l.jsxs("div",{className:"th-section-block",children:[l.jsxs("div",{className:"th-section-header",children:[l.jsx("span",{className:"th-eyebrow",children:"STEP-BY-STEP ROADMAP"}),l.jsxs("h3",{children:["Application ",l.jsx("em",{children:"Process"})]})]}),l.jsx("div",{className:"th-process-grid",children:s.processSteps.map((o,a)=>l.jsxs("div",{className:"th-process-card",children:[l.jsx("span",{className:"th-step-badge",children:o.step}),l.jsx("h4",{children:o.title}),l.jsx("p",{children:o.detail})]},a))})]}),l.jsxs("div",{className:"th-section-block",style:{marginTop:"70px"},children:[l.jsxs("div",{className:"th-section-header",children:[l.jsx("span",{className:"th-eyebrow",children:"OFFICIAL SCHEDULE OF FEES (THB)"}),l.jsxs("h3",{children:["Government, Service & ",l.jsx("em",{children:"Referral Fee Summary"})]})]}),l.jsxs("div",{className:"th-tables-two-col",children:[l.jsxs("div",{className:"th-table-card",children:[l.jsx("div",{className:"th-table-title",children:"Long-Term Resident (LTR) Visa"}),l.jsx("div",{style:{overflowX:"auto"},children:l.jsxs("table",{className:"th-fee-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Applicant Category"}),l.jsx("th",{children:"Program Fee"}),l.jsx("th",{children:"Service Fee (Exc VAT)"}),l.jsx("th",{children:"Referral Fee"})]})}),l.jsxs("tbody",{children:[l.jsxs("tr",{children:[l.jsxs("td",{children:[l.jsx("strong",{children:"Main Applicant"})," (First 5 yrs)"]}),l.jsx("td",{children:"฿50,000"}),l.jsx("td",{children:"฿80,000"}),l.jsx("td",{style:{color:"#FE6E46",fontWeight:700},children:"฿10,000"})]}),l.jsxs("tr",{children:[l.jsxs("td",{children:[l.jsx("strong",{children:"Dependent"})," (First 5 yrs)"]}),l.jsx("td",{children:"฿50,000"}),l.jsx("td",{children:"฿20,000"}),l.jsx("td",{children:"฿0"})]})]})]})}),l.jsx("p",{className:"th-table-remark",children:"* Remarks: The referral fee will be paid net of Withholding Tax (WHT) in accordance with Thai Law."})]}),l.jsxs("div",{className:"th-table-card",children:[l.jsx("div",{className:"th-table-title",children:"Thailand Privilege Card (TPC)"}),l.jsx("div",{style:{overflowX:"auto"},children:l.jsxs("table",{className:"th-fee-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Membership Tier"}),l.jsx("th",{children:"Program Fee"}),l.jsx("th",{children:"Service Fee (Exc VAT)"}),l.jsx("th",{children:"Referral Fee"})]})}),l.jsxs("tbody",{children:[l.jsxs("tr",{children:[l.jsxs("td",{children:[l.jsx("strong",{children:"Bronze"})," · Main Applicant"]}),l.jsx("td",{children:"฿650,000"}),l.jsx("td",{children:"฿0"}),l.jsx("td",{style:{color:"#FE6E46",fontWeight:700},children:"฿27,535"})]}),l.jsxs("tr",{children:[l.jsxs("td",{children:[l.jsx("strong",{children:"Gold"})," · Main Applicant"]}),l.jsx("td",{children:"฿900,000"}),l.jsx("td",{children:"฿0"}),l.jsx("td",{style:{color:"#FE6E46",fontWeight:700},children:"฿38,125"})]}),l.jsxs("tr",{children:[l.jsxs("td",{children:[l.jsx("strong",{children:"Platinum"})," · Main Applicant"]}),l.jsx("td",{children:"฿1,500,000"}),l.jsx("td",{children:"฿0"}),l.jsx("td",{style:{color:"#FE6E46",fontWeight:700},children:"฿63,542"})]}),l.jsxs("tr",{children:[l.jsxs("td",{children:[l.jsx("strong",{children:"Diamond"})," · Main Applicant"]}),l.jsx("td",{children:"฿2,500,000"}),l.jsx("td",{children:"฿0"}),l.jsx("td",{style:{color:"#FE6E46",fontWeight:700},children:"฿105,904"})]}),l.jsxs("tr",{children:[l.jsxs("td",{children:[l.jsx("strong",{children:"Reserve"})," · Main Applicant"]}),l.jsx("td",{children:"฿5,000,000"}),l.jsx("td",{children:"฿0"}),l.jsx("td",{style:{color:"#FE6E46",fontWeight:700},children:"฿211,808"})]})]})]})}),l.jsx("p",{className:"th-table-remark",children:"* Remarks: The referral fee will be paid net of Withholding Tax (WHT) in accordance with Thai Law."})]})]})]})]}),l.jsx("style",{children:`
        .th-hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 50px;
          align-items: end;
          margin-bottom: 44px;
        }

        .th-tabs-bar {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 36px;
          padding-bottom: 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .th-tab-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: rgba(244, 241, 232, 0.75);
          padding: 11px 20px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .th-tab-btn:hover {
          border-color: rgba(254, 110, 70, 0.6);
          color: #FFFFFF;
        }

        .th-tab-btn.active {
          background: #FE6E46;
          border-color: #FE6E46;
          color: #FFFFFF;
          box-shadow: 0 6px 20px rgba(254, 110, 70, 0.35);
        }

        .th-program-banner {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          padding: 36px;
          margin-bottom: 48px;
        }

        .th-program-banner-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 32px;
          margin-bottom: 28px;
        }

        .th-eyebrow {
          display: block;
          font-size: 10px;
          letter-spacing: 0.22em;
          color: #FE6E46;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .th-program-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 500;
          color: #FFFFFF;
          margin: 0 0 14px 0;
          line-height: 1.15;
        }

        .th-program-title em {
          font-style: italic;
          color: #C09E5D;
        }

        .th-program-overview {
          font-size: 14px;
          line-height: 1.75;
          color: rgba(244, 241, 232, 0.85);
          max-width: 820px;
          margin: 0;
        }

        .th-quick-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          padding: 20px;
          background: rgba(13, 13, 43, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          margin-bottom: 24px;
        }

        .th-stat-label {
          display: block;
          font-size: 9px;
          letter-spacing: 0.18em;
          color: #C09E5D;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .th-stat-value {
          font-size: 13px;
          color: #FFFFFF;
          font-weight: 600;
        }

        .th-criteria-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 20px;
        }

        .th-box-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 22px;
        }

        .th-box-heading {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #FE6E46;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .th-criteria-headline {
          font-size: 13.5px;
          font-weight: 600;
          color: #FFFFFF;
          margin: 0 0 6px 0;
        }

        .th-criteria-sub {
          font-size: 11.5px;
          color: #C09E5D;
          margin: 0 0 12px 0;
        }

        .th-options-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .th-option-pill-box {
          background: rgba(254, 110, 70, 0.08);
          border: 1px solid rgba(254, 110, 70, 0.25);
          border-radius: 10px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .th-option-pill-box strong {
          font-size: 11.5px;
          color: #FE6E46;
        }

        .th-option-pill-box span {
          font-size: 11.5px;
          color: rgba(244, 241, 232, 0.9);
          line-height: 1.45;
        }

        .th-bullet-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
          font-size: 12.5px;
          line-height: 1.6;
          color: rgba(244, 241, 232, 0.88);
        }

        .th-bullet-list li {
          display: flex;
          gap: 9px;
          align-items: flex-start;
        }

        .th-star {
          color: #FE6E46;
          font-weight: 700;
          flex-shrink: 0;
        }

        .th-mini-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 11.5px;
          text-align: left;
        }

        .th-mini-table th {
          padding: 8px 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.15);
          color: #C09E5D;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .th-mini-table td {
          padding: 9px 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .th-section-block {
          margin-bottom: 52px;
        }

        .th-section-header {
          margin-bottom: 24px;
        }

        .th-section-header h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 500;
          color: #FFFFFF;
          margin: 0;
        }

        .th-section-header h3 em {
          font-style: italic;
          color: #FE6E46;
        }

        .th-section-sub {
          font-size: 13px;
          color: rgba(244, 241, 232, 0.7);
          margin: 8px 0 0 0;
        }

        .th-benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .th-benefit-card {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 20px;
          transition: border-color 0.25s ease;
        }

        .th-benefit-card:hover {
          border-color: rgba(254, 110, 70, 0.45);
        }

        .th-benefit-num {
          font-size: 10px;
          font-weight: 700;
          color: #FE6E46;
          letter-spacing: 0.18em;
          display: block;
          margin-bottom: 8px;
        }

        .th-benefit-card h4 {
          font-size: 12px;
          letter-spacing: 0.08em;
          color: #FFFFFF;
          margin: 0 0 8px 0;
        }

        .th-benefit-card p {
          font-size: 12px;
          line-height: 1.6;
          color: rgba(244, 241, 232, 0.78);
          margin: 0;
        }

        .th-fee-strip {
          margin-top: 18px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 12px;
          background: rgba(192, 158, 93, 0.1);
          border: 1px solid rgba(192, 158, 93, 0.3);
          border-radius: 14px;
          padding: 18px 22px;
        }

        .th-fee-item span {
          display: block;
          font-size: 9.5px;
          letter-spacing: 0.16em;
          color: #C09E5D;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .th-fee-item strong {
          font-size: 12.5px;
          color: #FFFFFF;
        }

        .th-docs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 20px;
        }

        .th-doc-card {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 24px;
        }

        .th-doc-card h4 {
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #C09E5D;
          margin: 0 0 14px 0;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .th-process-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 16px;
        }

        .th-process-card {
          background: rgba(13, 13, 43, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 22px;
        }

        .th-step-badge {
          display: inline-block;
          background: rgba(254, 110, 70, 0.16);
          border: 1px solid #FE6E46;
          color: #FE6E46;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          padding: 4px 12px;
          border-radius: 100px;
          margin-bottom: 12px;
          text-transform: uppercase;
        }

        .th-process-card h4 {
          font-size: 14px;
          color: #FFFFFF;
          margin: 0 0 8px 0;
          line-height: 1.4;
        }

        .th-process-card p {
          font-size: 12px;
          line-height: 1.6;
          color: rgba(244, 241, 232, 0.78);
          margin: 0;
        }

        .th-tables-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .th-table-card {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 24px;
        }

        .th-table-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 20px;
          color: #FFFFFF;
          margin-bottom: 16px;
        }

        .th-fee-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
          text-align: left;
        }

        .th-fee-table th {
          padding: 10px 12px;
          background: rgba(254, 110, 70, 0.12);
          color: #FE6E46;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border-bottom: 1px solid rgba(254, 110, 70, 0.3);
        }

        .th-fee-table td {
          padding: 11px 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          color: rgba(244, 241, 232, 0.9);
        }

        .th-table-remark {
          font-size: 11px;
          color: #C09E5D;
          margin: 12px 0 0 0;
          font-style: italic;
        }

        @media (max-width: 960px) {
          .th-hero-grid,
          .th-criteria-grid,
          .th-tables-two-col {
            grid-template-columns: 1fr;
          }

          .th-program-banner-top {
            flex-direction: column;
          }

          .th-quick-stats,
          .th-benefits-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .th-program-banner {
            padding: 22px 18px;
          }

          .th-quick-stats,
          .th-benefits-grid,
          .th-options-split {
            grid-template-columns: 1fr;
          }
        }
      `})]})}const yC="/GBL/assets/Building%20a%20global%20legacy-DEVzX_oU.png",xC="/GBL/assets/shrew-C1dZUOa5.jpg",vC="/GBL/assets/Speaker-BC_W0kdC.png",PF="/GBL/assets/bath1-K65w7ufZ.jpg",kF="/GBL/assets/bath2-B4zs6qAs.jpg",LF="/GBL/assets/bath3-DKhq1gHI.jpg",OF="/GBL/assets/bath4-BOhGJK_X.jpg",jF="/GBL/assets/bath5-BdgJfi51.jpg",VF="/GBL/assets/Shrewsbury1-BMA63qeU.jpg",MF="/GBL/assets/Shrewsbury2-CZ7ujJ3V.jpg",GF="/GBL/assets/Shrewsbury3-CJ1wNpHt.jpg",HF="/GBL/assets/Shrewsbury4-b9zUaOgb.jpg",UF="/GBL/assets/Shrewsbury5-M2scMIqg.jpg",zF="/GBL/assets/dr1-BYyTGljx.jpg",JF="/GBL/assets/dr2-D5_Y_lkD.jpg",qF="/GBL/assets/dr3-BfuIy9ZT.jpg",KF="/GBL/assets/dr4-D3Wyaxn8.jpg",WF="/GBL/assets/dr5-cGq3PG1G.jpg";function QF({setCurrentPage:t,openModal:e}){const[n,r]=ie.useState("ALL"),[i,s]=ie.useState(null),[o,a]=ie.useState(null),[c,B]=ie.useState(null),h=[{id:1,filterKey:"SEMINAR",category:"EXCLUSIVE PROPERTY & CITIZENSHIP SEMINAR",titleLine1:"Beyond Borders: Bath Property Investment",titleLine2:"& Global Citizenship",date:"10 JUL 2026",time:"Session 1: 12:00 – 14:00 | Session 2: 15:00 – 17:00",location:"Lily's Restaurant, The Ritz-Carlton Hotel",description:'Unlock prime riverside living with exclusive investment opportunities at One Waterside, Bath, alongside insightful discussions on "Securing Your Legacy" and global citizenship pathways presented in collaboration with Henley & Partners.',subCaption:"Strictly limited to 30 guests (15 per session) • Exclusive Private 1-on-1 Consultation included",image:yC,album:[yC,PF,kF,LF,OF,jF],agenda:["12:00 / 15:00 | Registration & Welcome Coffee Networking","12:30 / 15:30 | Opening Keynote by GBL: The Bath Opportunity & Prime Living at One Waterside","13:00 / 16:00 | Global Residences & Citizenships by Investment by Henley & Partners","13:30 / 16:30 | Interactive Q&A & Advisory Discussion","17:00 – 18:00 | Exclusive 1-on-1 Private Consultation Sessions"]},{id:2,filterKey:"LIFESTYLE",category:"ALUMNI REUNION & LIFESTYLE EXHIBITION",titleLine1:"Shrewsbury Alumni Homecoming",titleLine2:"& Reunion 2026",date:"28 AUG 2026",time:"18:30 – 22:00",location:"Shrewsbury International School Bangkok Riverside",description:"An exclusive alumni gathering in an elevated Club Lounge and Cocktail Party atmosphere. Guests enjoyed interactive activities including GBL Spin the Globe, lucky prize draws, and an exclusive live performance by Scrubb.",subCaption:"Attended by over 250 distinguished alumni • Sponsored by GBL Booth & Grand Lucky Draw",image:xC,album:[xC,VF,MF,GF,HF,UF],agenda:["18:30 | Guest Registration & Passport Stamp Collection Kick-off","19:00 | Club Lounge & Business Networking Zone Open","19:30 | Interactive Engagement: Spin the Globe by GBL & Quick Quiz Challenge","20:30 | Exclusive Live Concert by Scrubb Band","21:30 | Grand Lucky Draw Ceremony (Signature Luggage with GBL Strap & Travel Vouchers)"]},{id:3,filterKey:"WEALTH",category:"EXCLUSIVE UK WEALTH INVITATION",titleLine1:"How a UK Home Becomes",titleLine2:"a Multi-Generational Legacy",date:"23 – 26 SEP 2026",time:"Seminar: 23 Sep (14:00 – 17:00) | 1:1 Sessions: 24–26 Sep",location:"The St. Regis Bangkok Hotel",description:"Transforming prime UK properties into enduring multi-generational legacies. An exclusive masterclass addressing inheritance tax architecture, wealth succession planning, and premier estate previews featuring Dr. Wit Sittivaekin.",subCaption:"Privilege reserved for GBL private clients • In-depth 30-minute private 1-on-1 consultations",image:vC,album:[vC,zF,JF,qF,KF,WF],agenda:["23 SEP (14:00 - 17:00) | Exclusive Keynote Seminar by Dr. Wit Sittivaekin (Single Session Only)","Keynote Insights | UK Real Estate Dynamics & Cross-Border Inheritance Tax Architecture","24 - 26 SEP (10:00 - 17:00) | Private 1-on-1 Advisory Sessions (30 mins per client)"]}],p=n==="ALL"?h:h.filter(m=>m.filterKey===n),g=(m,D=0)=>{a(m),B(m.album[D]||m.album[0])};return l.jsxs("div",{className:"ep-page-root",children:[l.jsxs("div",{className:"ep-container",children:[l.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em"},children:"← BACK TO OVERVIEW"}),l.jsxs("div",{className:"ep-hero-grid",children:[l.jsxs("div",{children:[l.jsx("div",{className:"ey",style:{color:"#C09E5D",letterSpacing:"0.25em",marginBottom:"16px",fontWeight:700},children:"OUR CURATED MEMORIES · ARCHIVE & SHOWCASES"}),l.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.2vw, 76px)",color:"#FFFFFF",margin:0,lineHeight:"0.96"},children:["Events &",l.jsx("br",{}),l.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Exclusive Gallery."})]})]}),l.jsx("div",{children:l.jsx("p",{style:{color:"rgba(244,241,232,0.85)",fontSize:"15px",lineHeight:"1.8",margin:0,fontWeight:300},children:"Explore our curated portfolio of private wealth seminars, international property showcases, and exclusive client gatherings hosted across Bangkok’s premier five-star venues."})})]}),l.jsxs("div",{className:"ep-stats-bar",children:[l.jsxs("div",{children:[l.jsx("span",{children:"CURATED GATHERINGS"}),l.jsx("b",{children:"Private VIP Forums"})]}),l.jsxs("div",{children:[l.jsx("span",{children:"SIGNATURE VENUES"}),l.jsx("b",{children:"The Ritz-Carlton & St. Regis"})]}),l.jsxs("div",{children:[l.jsx("span",{children:"ADVISORY FORMAT"}),l.jsx("b",{children:"Keynotes & 1-on-1 Sessions"})]}),l.jsxs("div",{children:[l.jsx("span",{children:"NEXT INVITATION"}),l.jsx("b",{style:{color:"#FE6E46"},children:"Private Registration Open"})]})]}),l.jsx("div",{className:"ep-filter-bar",children:[{key:"ALL",label:"ALL EVENTS (03)"},{key:"SEMINAR",label:"PROPERTY & CITIZENSHIP"},{key:"WEALTH",label:"UK WEALTH MASTERCLASS"},{key:"LIFESTYLE",label:"ALUMNI & LIFESTYLE"}].map(m=>l.jsx("button",{className:`ep-filter-btn ${n===m.key?"active":""}`,onClick:()=>r(m.key),children:m.label},m.key))}),l.jsx("div",{className:"ep-events-stack",children:p.map((m,D)=>{const N=String(m.id).padStart(2,"0"),M=D%2===1;return l.jsxs("article",{className:`ep-showcase-card ${M?"reversed":""}`,children:[l.jsxs("div",{className:"ep-card-media",onClick:()=>g(m,0),children:[l.jsx("img",{src:m.image,alt:m.titleLine1}),l.jsx("div",{className:"ep-card-num-badge",children:N}),l.jsxs("div",{className:"ep-album-pill",children:["📷 View Full Gallery (",m.album.length," Photos)"]})]}),l.jsxs("div",{className:"ep-card-body",children:[l.jsxs("div",{children:[l.jsx("span",{className:"ep-category-tag",children:m.category}),l.jsxs("h2",{className:"ep-card-title",children:[m.titleLine1,l.jsx("br",{}),l.jsx("em",{children:m.titleLine2})]}),l.jsxs("div",{className:"ep-meta-box",children:[l.jsxs("div",{children:["📅 ",l.jsx("strong",{children:"Date & Time:"})," ",m.date," (",m.time,")"]}),l.jsxs("div",{children:["📍 ",l.jsx("strong",{children:"Venue:"})," ",m.location]})]}),l.jsx("p",{className:"ep-card-desc",children:m.description}),l.jsxs("p",{className:"ep-card-subcap",children:["✦ ",m.subCaption]}),l.jsxs("div",{className:"ep-gallery-strip",children:[l.jsxs("div",{className:"ep-gallery-head",children:[l.jsx("span",{children:"Event Atmosphere Highlights"}),l.jsxs("button",{type:"button",onClick:()=>g(m,0),children:["Open Lightbox (",m.album.length,") ↗"]})]}),l.jsx("div",{className:"ep-thumbs-row",children:m.album.slice(0,5).map((T,v)=>l.jsxs("div",{className:"ep-thumb-item",onClick:()=>g(m,v),children:[l.jsx("img",{src:T,alt:`${m.titleLine1} ${v+1}`}),v===4&&m.album.length>5&&l.jsxs("div",{className:"ep-thumb-more",children:["+",m.album.length-4]})]},v))})]})]}),l.jsxs("div",{className:"ep-card-actions",children:[l.jsx("button",{className:"ep-btn primary",onClick:()=>s(m),children:"VIEW AGENDA & DETAILS ↗"}),l.jsx("button",{className:"ep-btn secondary",onClick:()=>g(m,0),children:"EVENT ALBUM 📷"})]})]})]},m.id)})}),l.jsxs("div",{className:"ep-cta-banner",children:[l.jsxs("div",{children:[l.jsx("span",{className:"ep-category-tag",children:"VIP ACCESS LIST"}),l.jsx("h3",{children:"Register Interest for Upcoming Private Events"}),l.jsx("p",{children:"Receive priority invitations to our upcoming Bangkok & London wealth briefings, off-market property previews, and 1-on-1 advisory sessions."})]}),l.jsx("button",{className:"hero-reveal-btn",onClick:()=>e&&e(),style:{padding:"16px 32px",fontSize:"10px",letterSpacing:"0.2em",borderRadius:"100px",fontWeight:700,whiteSpace:"nowrap"},children:"JOIN VIP GUEST LIST ↗"})]})]}),i&&l.jsx("div",{className:"ep-modal-overlay",onClick:()=>s(null),children:l.jsxs("div",{className:"ep-modal-card",onClick:m=>m.stopPropagation(),children:[l.jsx("button",{className:"ep-modal-close",onClick:()=>s(null),children:"✕"}),l.jsxs("div",{className:"ep-modal-header",children:[l.jsx("span",{className:"ep-category-tag",children:i.category}),l.jsxs("h3",{children:[i.titleLine1," ",i.titleLine2]})]}),l.jsxs("div",{className:"ep-modal-body",children:[l.jsx("div",{className:"ep-modal-img-wrapper",children:l.jsx("img",{src:i.image,alt:i.titleLine1})}),l.jsxs("div",{className:"ep-modal-grid",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"📅 Date & Time:"}),l.jsxs("p",{children:[i.date," (",i.time,")"]})]}),l.jsxs("div",{children:[l.jsx("strong",{children:"📍 Venue:"}),l.jsx("p",{children:i.location})]})]}),l.jsxs("div",{className:"ep-modal-desc",children:[l.jsx("strong",{children:"Event Overview:"}),l.jsx("p",{children:i.description})]}),i.agenda&&l.jsxs("div",{className:"ep-modal-agenda",children:[l.jsx("strong",{children:"Key Agenda:"}),l.jsx("ul",{children:i.agenda.map((m,D)=>l.jsx("li",{children:m},D))})]}),l.jsxs("div",{className:"ep-modal-notice",children:["✦ ",i.subCaption]})]})]})}),o&&l.jsx("div",{className:"ep-modal-overlay",onClick:()=>a(null),children:l.jsxs("div",{className:"ep-album-card",onClick:m=>m.stopPropagation(),children:[l.jsx("button",{className:"ep-modal-close",onClick:()=>a(null),children:"✕"}),l.jsxs("div",{className:"ep-album-header",children:[l.jsx("span",{className:"ep-category-tag",children:"CURATED ATMOSPHERE & MEMORIES"}),l.jsxs("h3",{children:[o.titleLine1," ",o.titleLine2]}),l.jsxs("p",{children:["📍 ",o.location," • 📅 ",o.date]})]}),l.jsx("div",{className:"ep-album-viewer",children:l.jsx("img",{src:c||o.album[0],alt:"Active View"})}),l.jsx("div",{className:"ep-album-grid",children:o.album.map((m,D)=>l.jsx("div",{className:`ep-album-grid-item ${c===m?"selected":""}`,onClick:()=>B(m),children:l.jsx("img",{src:m,alt:`Photo ${D+1}`})},D))})]})}),l.jsx("style",{children:`
        .ep-page-root {
          background: #0D0D2B;
          color: #F4F1E8;
          min-height: 100vh;
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .ep-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .ep-hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 50px;
          align-items: end;
          margin-bottom: 44px;
        }

        .ep-stats-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 22px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          margin-bottom: 40px;
        }

        .ep-stats-bar span {
          display: block;
          font-size: 9px;
          letter-spacing: 0.2em;
          color: #C09E5D;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .ep-stats-bar b {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 20px;
          font-weight: 500;
          color: #FFFFFF;
        }

        /* Filter Bar */
        .ep-filter-bar {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 48px;
        }

        .ep-filter-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: rgba(244, 241, 232, 0.75);
          padding: 10px 22px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .ep-filter-btn:hover {
          border-color: rgba(254, 110, 70, 0.6);
          color: #FFFFFF;
        }

        .ep-filter-btn.active {
          background: #FE6E46;
          border-color: #FE6E46;
          color: #FFFFFF;
          box-shadow: 0 6px 20px rgba(254, 110, 70, 0.35);
        }

        /* Full-Page Showcase Cards */
        .ep-events-stack {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .ep-showcase-card {
          display: grid;
          grid-template-columns: 0.95fr 1.15fr;
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
          transition: border-color 0.3s ease;
        }

        .ep-showcase-card:hover {
          border-color: rgba(192, 158, 93, 0.4);
        }

        .ep-showcase-card.reversed .ep-card-media {
          order: 2;
        }

        .ep-showcase-card.reversed .ep-card-body {
          order: 1;
        }

        .ep-card-media {
          position: relative;
          min-height: 480px;
          background: #07071A;
          overflow: hidden;
          cursor: pointer;
        }

        .ep-card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .ep-card-media:hover img {
          transform: scale(1.04);
        }

        .ep-card-num-badge {
          position: absolute;
          top: 20px;
          left: 20px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(13, 13, 43, 0.85);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(192, 158, 93, 0.5);
          color: #C09E5D;
          font-family: var(--font-serif, Georgia, serif);
          font-size: 15px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ep-album-pill {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background: rgba(13, 13, 43, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid #FE6E46;
          color: #FFFFFF;
          padding: 8px 16px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 600;
          transition: all 0.25s ease;
        }

        .ep-card-media:hover .ep-album-pill {
          background: #FE6E46;
        }

        .ep-card-body {
          padding: 38px 42px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
        }

        .ep-category-tag {
          display: block;
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #FE6E46;
          text-transform: uppercase;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .ep-card-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(24px, 2.5vw, 34px);
          font-weight: 500;
          color: #FFFFFF;
          line-height: 1.2;
          margin: 0 0 14px 0;
        }

        .ep-card-title em {
          font-style: italic;
          color: #C09E5D;
        }

        .ep-meta-box {
          display: flex;
          flex-direction: column;
          gap: 5px;
          font-size: 12.5px;
          color: rgba(244, 241, 232, 0.9);
          padding-bottom: 14px;
          margin-bottom: 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .ep-card-desc {
          font-size: 13.5px;
          line-height: 1.65;
          color: rgba(244, 241, 232, 0.82);
          margin: 0 0 10px 0;
        }

        .ep-card-subcap {
          font-size: 11.5px;
          color: #C09E5D;
          margin: 0 0 18px 0;
        }

        /* Photo Strip */
        .ep-gallery-strip {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 12px 14px;
        }

        .ep-gallery-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
          font-size: 11px;
        }

        .ep-gallery-head span {
          color: #C09E5D;
          font-weight: 600;
        }

        .ep-gallery-head button {
          background: none;
          border: none;
          color: #FE6E46;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .ep-thumbs-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
        }

        .ep-thumb-item {
          position: relative;
          aspect-ratio: 16 / 10;
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: all 0.2s ease;
        }

        .ep-thumb-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .ep-thumb-item:hover {
          border-color: #FE6E46;
          transform: translateY(-2px);
        }

        .ep-thumb-more {
          position: absolute;
          inset: 0;
          background: rgba(13, 13, 43, 0.78);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 700;
        }

        .ep-card-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .ep-btn {
          padding: 12px 24px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .ep-btn.primary {
          background: #FE6E46;
          border: 1px solid #FE6E46;
          color: #FFFFFF;
        }

        .ep-btn.primary:hover {
          background: #FFFFFF;
          border-color: #FFFFFF;
          color: #0D0D2B;
        }

        .ep-btn.secondary {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #FFFFFF;
        }

        .ep-btn.secondary:hover {
          border-color: #C09E5D;
          color: #C09E5D;
        }

        /* Bottom VIP CTA Banner */
        .ep-cta-banner {
          margin-top: 64px;
          background: linear-gradient(135deg, rgba(254, 110, 70, 0.12) 0%, rgba(192, 158, 93, 0.1) 100%);
          border: 1px solid rgba(192, 158, 93, 0.35);
          border-radius: 24px;
          padding: 36px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 32px;
        }

        .ep-cta-banner h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 28px;
          font-weight: 500;
          color: #FFFFFF;
          margin: 0 0 8px 0;
        }

        .ep-cta-banner p {
          font-size: 13.5px;
          color: rgba(244, 241, 232, 0.8);
          margin: 0;
          max-width: 640px;
          line-height: 1.6;
        }

        /* Modals */
        .ep-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(8, 8, 26, 0.88);
          backdrop-filter: blur(12px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .ep-modal-card {
          background: #0D0D2B;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 20px;
          width: 100%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          padding: 30px;
          color: #FFFFFF;
        }

        .ep-album-card {
          background: #0D0D2B;
          border: 1px solid rgba(254, 110, 70, 0.35);
          border-radius: 24px;
          width: 100%;
          max-width: 820px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          padding: 32px;
          color: #FFFFFF;
        }

        .ep-modal-close {
          position: absolute;
          top: 18px;
          right: 18px;
          background: rgba(255, 255, 255, 0.08);
          border: none;
          color: #FFF;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          cursor: pointer;
        }

        .ep-modal-close:hover {
          background: #FE6E46;
        }

        .ep-modal-header h3,
        .ep-album-header h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 24px;
          font-weight: 500;
          margin: 4px 0 12px 0;
        }

        .ep-album-header p {
          font-size: 12px;
          color: rgba(244, 241, 232, 0.65);
          margin: 0 0 16px 0;
        }

        .ep-modal-img-wrapper {
          width: 100%;
          height: 240px;
          border-radius: 12px;
          overflow: hidden;
          background: #060616;
          margin-bottom: 16px;
        }

        .ep-modal-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .ep-modal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          background: rgba(255, 255, 255, 0.03);
          padding: 14px;
          border-radius: 10px;
          margin-bottom: 16px;
          font-size: 12.5px;
        }

        .ep-modal-desc {
          font-size: 13px;
          line-height: 1.65;
          margin-bottom: 16px;
        }

        .ep-modal-agenda {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 16px;
          font-size: 12.5px;
        }

        .ep-modal-agenda ul {
          margin: 8px 0 0 0;
          padding-left: 18px;
          line-height: 1.7;
        }

        .ep-modal-notice {
          font-size: 11.5px;
          color: #C09E5D;
          background: rgba(192, 158, 93, 0.12);
          padding: 10px 16px;
          border-radius: 100px;
        }

        .ep-album-viewer {
          width: 100%;
          height: 400px;
          background: #050515;
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 16px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .ep-album-viewer img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .ep-album-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 10px;
        }

        .ep-album-grid-item {
          aspect-ratio: 16 / 10;
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          border: 2px solid transparent;
          background: #050515;
        }

        .ep-album-grid-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ep-album-grid-item.selected {
          border-color: #FE6E46;
        }

        @media (max-width: 960px) {
          .ep-hero-grid,
          .ep-showcase-card,
          .ep-cta-banner {
            grid-template-columns: 1fr;
            flex-direction: column;
            align-items: flex-start;
          }

          .ep-showcase-card.reversed .ep-card-media,
          .ep-showcase-card.reversed .ep-card-body {
            order: unset;
          }

          .ep-stats-bar {
            grid-template-columns: 1fr 1fr;
          }

          .ep-card-media {
            min-height: 300px;
          }

          .ep-card-body {
            padding: 24px 20px;
          }

          .ep-thumbs-row {
            grid-template-columns: repeat(3, 1fr);
          }

          .ep-album-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .ep-album-viewer {
            height: 250px;
          }
        }
      `})]})}function YF({setCurrentPage:t,events:e,setEvents:n}){const[r,i]=ie.useState("events"),[s,o]=ie.useState({eyebrow:"Highlight event",titleLine1:"",titleLine2:"",description:"",image:""}),[a,c]=ie.useState(null),[B,h]=ie.useState("upload"),[p]=ie.useState([{id:1,source:"LINE",user:"คุณสมชาย (LINE OA)",text:"สนใจโครงการ London Prime Residences ครับ",time:"10:14 AM"},{id:2,source:"Web",user:"Guest #8042 (Web Chat)",text:"ขอสอบถามรายละเอียดเงื่อนไข Golden Visa กรีซครับ",time:"10:28 AM"},{id:3,source:"FB",user:"Sarah Jenkins (Facebook)",text:"Is the Dubai Waterfront project still available?",time:"11:05 AM"},{id:4,source:"IG",user:"Alex_HNW (Instagram)",text:"Direct message regarding UK commercial blocks.",time:"11:40 AM"}]),[g,m]=ie.useState(p[0]),[D,N]=ie.useState(""),[M,T]=ie.useState([{id:1,keyword:"ราคา / Price / Cost",response:"ราคาเริ่มต้นโครงการในสหราชอาณาจักรเริ่มที่ 19 MB และโปรแกรมสัญชาติเริ่มต้นที่ 90,000 USD ครับ"},{id:2,keyword:"วีซ่า / Visa / Golden Visa",response:"ทีมงานบริการให้คำปรึกษา Golden Visa ทั้ง UAE, Greece และ Portugal ครบวงจรครับ"}]),[v,A]=ie.useState(""),[G,J]=ie.useState(""),Y=y=>{const be=y.target.files[0];if(be){const Qe=new FileReader;Qe.onload=Fn=>{const kt=new Image;kt.onload=()=>{const Z=document.createElement("canvas"),q=1200,se=800;let de=kt.width,_e=kt.height;de>_e?de>q&&(_e*=q/de,de=q):_e>se&&(de*=se/_e,_e=se),Z.width=de,Z.height=_e,Z.getContext("2d").drawImage(kt,0,0,de,_e);const Lt=Z.toDataURL("image/jpeg",.75);o({...s,image:Lt})},kt.src=Fn.target.result},Qe.readAsDataURL(be)}},x=y=>{c(y.id),o({eyebrow:y.eyebrow||"Highlight event",titleLine1:y.titleLine1||y.title||"",titleLine2:y.titleLine2||"",description:y.description||"",image:y.image||""}),window.scrollTo({top:150,behavior:"smooth"})},E=()=>{c(null),o({eyebrow:"Highlight event",titleLine1:"",titleLine2:"",description:"",image:""})},_=y=>{if(y.preventDefault(),!s.titleLine1||!s.image){alert("กรุณากรอกข้อมูล Title และอัปโหลดรูปภาพ ให้ครบถ้วน");return}try{let be;a?(be=(e||[]).map(Qe=>Qe.id===a?{...s,id:a}:Qe),alert("แก้ไข Event Carousel เรียบร้อยแล้ว!")):(be=[...e||[],{...s,id:Date.now()}],alert("บันทึกเพิ่ม Event Carousel เรียบร้อยแล้ว!")),n(be),E()}catch{alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล")}},I=y=>{if(window.confirm("คุณต้องการลบสไลด์นี้ใช่หรือไม่?")){const be=e.filter(Qe=>Qe.id!==y);n(be),a===y&&E()}},S=y=>{y.preventDefault(),D.trim()&&(alert(`ส่งข้อความตอบกลับไปยัง ${g.user} (${g.source}) เรียบร้อยแล้ว`),N(""))},P=y=>{y.preventDefault(),!(!v||!G)&&(T([...M,{id:Date.now(),keyword:v,response:G}]),A(""),J(""))};return l.jsx("div",{style:{background:"#08081E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:l.jsxs("div",{className:"wrap",style:{maxWidth:"1400px",margin:"0 auto",padding:"0 24px"},children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"40px",borderBottom:"1px solid rgba(255,255,255,0.1)",paddingBottom:"24px"},children:[l.jsxs("div",{children:[l.jsx("span",{style:{fontSize:"10px",color:"#FE6E46",letterSpacing:"0.25em",fontWeight:"700"},className:"notranslate",translate:"no",children:"GLOBAL ASSETS OS"}),l.jsx("h1",{style:{font:"500 36px var(--font-serif)",color:"#FFFFFF",margin:"4px 0 0"},children:"Executive Operating System"})]}),l.jsx("button",{className:"pill-back-btn",onClick:()=>{window.location.hash="",t&&t("home")},style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",padding:"10px 24px",fontSize:"10px"},children:"← EXIT TO FRONTEND"})]}),l.jsx("div",{style:{display:"flex",gap:"12px",marginBottom:"40px",overflowX:"auto",paddingBottom:"8px"},children:[{id:"overview",label:"📊 Executive Overview"},{id:"events",label:"🎠 Highlight Event Carousel Manager"},{id:"chat",label:"💬 Omnichannel Live Chat Center"},{id:"bot",label:"🤖 Chatbot Keyword Training"}].map(y=>l.jsx("button",{onClick:()=>i(y.id),style:{padding:"14px 24px",fontSize:"11px",borderRadius:"100px",background:r===y.id?"#FE6E46":"rgba(255, 255, 255, 0.03)",color:r===y.id?"#0F0F2E":"#F4F1E8",border:r===y.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.1)",fontWeight:"700",cursor:"pointer",whiteSpace:"nowrap"},children:y.label},y.id))}),r==="overview"&&l.jsx("div",{children:l.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"20px",marginBottom:"40px"},children:[l.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",padding:"24px",borderRadius:"16px"},children:[l.jsx("span",{style:{fontSize:"9px",color:"#C09E5D",letterSpacing:"0.2em"},children:"TOTAL LEADS (THIS MONTH)"}),l.jsx("b",{style:{display:"block",fontSize:"38px",color:"#FFFFFF",margin:"8px 0 0"},children:"142"})]}),l.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",padding:"24px",borderRadius:"16px"},children:[l.jsx("span",{style:{fontSize:"9px",color:"#FE6E46",letterSpacing:"0.2em"},children:"ACTIVE MATCHING QUERIES"}),l.jsx("b",{style:{display:"block",fontSize:"38px",color:"#FFFFFF",margin:"8px 0 0"},children:"89"})]}),l.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",padding:"24px",borderRadius:"16px"},children:[l.jsx("span",{style:{fontSize:"9px",color:"#C09E5D",letterSpacing:"0.2em"},children:"LINE OA ENGAGEMENT"}),l.jsx("b",{style:{display:"block",fontSize:"38px",color:"#FFFFFF",margin:"8px 0 0"},children:"94%"})]}),l.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",padding:"24px",borderRadius:"16px"},children:[l.jsx("span",{style:{fontSize:"9px",color:"#FE6E46",letterSpacing:"0.2em"},children:"TOP DEMAND REGION"}),l.jsx("b",{style:{display:"block",fontSize:"28px",color:"#FFFFFF",margin:"14px 0 0"},children:"UK & Dubai"})]})]})}),r==="events"&&l.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:"40px"},children:[l.jsxs("div",{style:{background:"rgba(255,255,255,0.02)",border:a?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.08)",padding:"32px",borderRadius:"20px",transition:"all 0.3s ease"},children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"},children:[l.jsx("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:0},children:a?"✏️ Edit Event Slide":"Add New Event Slide"}),a&&l.jsx("button",{type:"button",onClick:E,style:{background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#FFF",padding:"4px 12px",borderRadius:"100px",fontSize:"10px",cursor:"pointer"},children:"✕ Cancel Edit"})]}),l.jsxs("form",{onSubmit:_,children:[l.jsxs("div",{style:{marginBottom:"16px"},children:[l.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"EYEBROW BADGE"}),l.jsx("input",{type:"text",value:s.eyebrow,onChange:y=>o({...s,eyebrow:y.target.value}),style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),l.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"16px"},children:[l.jsxs("div",{children:[l.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"TITLE LINE 1"}),l.jsx("input",{type:"text",placeholder:"Global",value:s.titleLine1,onChange:y=>o({...s,titleLine1:y.target.value}),required:!0,style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),l.jsxs("div",{children:[l.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"TITLE LINE 2 (ITALIC)"}),l.jsx("input",{type:"text",placeholder:"Investment Night.",value:s.titleLine2,onChange:y=>o({...s,titleLine2:y.target.value}),style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]})]}),l.jsxs("div",{style:{marginBottom:"16px"},children:[l.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"DESCRIPTION"}),l.jsx("textarea",{rows:"3",value:s.description,onChange:y=>o({...s,description:y.target.value}),style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),l.jsxs("div",{style:{marginBottom:"24px"},children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"},children:[l.jsx("label",{style:{fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em"},children:"IMAGE SELECTION"}),l.jsxs("div",{style:{display:"flex",gap:"8px"},children:[l.jsx("button",{type:"button",onClick:()=>h("upload"),style:{background:B==="upload"?"#FE6E46":"transparent",color:B==="upload"?"#0F0F2E":"#FFF",border:"1px solid #FE6E46",padding:"4px 10px",borderRadius:"100px",fontSize:"9px",fontWeight:"bold",cursor:"pointer"},children:"📁 อัปโหลดไฟล์"}),l.jsx("button",{type:"button",onClick:()=>h("url"),style:{background:B==="url"?"#FE6E46":"transparent",color:B==="url"?"#0F0F2E":"#FFF",border:"1px solid #FE6E46",padding:"4px 10px",borderRadius:"100px",fontSize:"9px",fontWeight:"bold",cursor:"pointer"},children:"🔗 Image URL"})]})]}),B==="upload"?l.jsxs("div",{style:{border:"2px dashed rgba(255,255,255,0.2)",padding:"20px",borderRadius:"12px",textAlign:"center",background:"rgba(255,255,255,0.02)"},children:[l.jsx("input",{type:"file",accept:"image/*",id:"eventFileInput",onChange:Y,style:{display:"none"}}),l.jsxs("label",{htmlFor:"eventFileInput",style:{cursor:"pointer",display:"block"},children:[l.jsx("span",{style:{fontSize:"24px",display:"block",marginBottom:"8px"},children:"📸"}),l.jsx("span",{style:{fontSize:"12px",color:"#8FC6D8",fontWeight:"bold"},children:"คลิกเพื่อเลือกไฟล์รูปภาพจากเครื่อง"}),l.jsx("p",{style:{fontSize:"10px",color:"rgba(255,255,255,0.4)",margin:"4px 0 0"},children:"รองรับไฟล์ PNG, JPG, WEBP"})]})]}):l.jsx("input",{type:"url",placeholder:"https://images.unsplash.com/...",value:s.image,onChange:y=>o({...s,image:y.target.value}),style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}}),s.image&&l.jsxs("div",{style:{marginTop:"12px",textAlign:"center"},children:[l.jsx("span",{style:{fontSize:"9px",color:"rgba(255,255,255,0.5)",display:"block",marginBottom:"6px"},children:"IMAGE PREVIEW"}),l.jsx("img",{src:s.image,alt:"Preview",style:{width:"100%",height:"140px",objectFit:"cover",borderRadius:"8px",border:"1px solid rgba(255,255,255,0.2)"}})]})]}),l.jsx("button",{type:"submit",className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",borderRadius:"100px"},children:a?"UPDATE EVENT SLIDE ↗":"PUBLISH TO HOME CAROUSEL ↗"})]})]}),l.jsxs("div",{children:[l.jsxs("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:"0 0 20px"},children:["Active Carousel Events (",(e==null?void 0:e.length)||0,")"]}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:e&&e.map(y=>l.jsxs("div",{style:{display:"flex",gap:"16px",background:a===y.id?"rgba(254, 110, 70, 0.1)":"rgba(255,255,255,0.02)",border:a===y.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.08)",padding:"16px",borderRadius:"16px",alignItems:"center"},children:[l.jsx("img",{src:y.image,alt:"Event",style:{width:"100px",height:"80px",objectFit:"cover",borderRadius:"12px"}}),l.jsxs("div",{style:{flex:1},children:[l.jsx("span",{style:{fontSize:"9px",color:"#FE6E46",letterSpacing:"0.15em"},children:y.eyebrow}),l.jsxs("h4",{style:{font:"500 18px var(--font-serif)",margin:"4px 0",color:"#FFF"},children:[y.titleLine1||y.title," ",y.titleLine2||""]}),l.jsx("p",{style:{fontSize:"12px",color:"rgba(244,241,232,0.6)",margin:0,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"},children:y.description})]}),l.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[l.jsx("button",{type:"button",onClick:()=>x(y),style:{background:"rgba(255, 255, 255, 0.1)",border:"1px solid rgba(255, 255, 255, 0.2)",color:"#FFF",padding:"6px 14px",borderRadius:"100px",fontSize:"10px",cursor:"pointer"},children:"Edit"}),l.jsx("button",{type:"button",onClick:()=>I(y.id),style:{background:"rgba(254, 110, 70, 0.2)",border:"1px solid #FE6E46",color:"#FE6E46",padding:"6px 14px",borderRadius:"100px",fontSize:"10px",cursor:"pointer"},children:"Delete"})]})]},y.id))})]})]}),r==="chat"&&l.jsxs("div",{style:{display:"grid",gridTemplateColumns:"320px 1fr",gap:"24px",height:"600px",background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"20px",overflow:"hidden"},children:[l.jsxs("div",{style:{borderRight:"1px solid rgba(255,255,255,0.08)",padding:"20px"},children:[l.jsx("div",{style:{fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"16px",fontWeight:700},children:"INCOMING CHATS"}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:p.map(y=>l.jsxs("div",{onClick:()=>m(y),style:{padding:"14px",borderRadius:"12px",background:g.id===y.id?"rgba(254, 110, 70, 0.15)":"rgba(255,255,255,0.03)",border:g.id===y.id?"1px solid #FE6E46":"1px solid transparent",cursor:"pointer"},children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"4px"},children:[l.jsx("span",{style:{fontSize:"12px",fontWeight:700,color:"#FFF"},children:y.user}),l.jsx("span",{style:{fontSize:"9px",color:"#8FC6D8"},children:y.source})]}),l.jsx("p",{style:{fontSize:"11px",color:"rgba(244,241,232,0.6)",margin:0,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:y.text})]},y.id))})]}),l.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"24px"},children:[l.jsxs("div",{children:[l.jsxs("div",{style:{borderBottom:"1px solid rgba(255,255,255,0.08)",paddingBottom:"12px",marginBottom:"20px",display:"flex",justifyContent:"space-between"},children:[l.jsx("b",{style:{color:"#FFF",fontSize:"16px"},children:g.user}),l.jsxs("span",{style:{background:"#FE6E46",color:"#0F0F2E",padding:"4px 12px",borderRadius:"100px",fontSize:"10px",fontWeight:700},children:["CHANNEL: ",g.source]})]}),l.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",padding:"16px",borderRadius:"12px",maxWidth:"70%",marginBottom:"12px"},children:[l.jsx("p",{style:{fontSize:"13px",margin:0,color:"#FFF"},children:g.text}),l.jsx("span",{style:{fontSize:"9px",color:"rgba(255,255,255,0.4)",display:"block",marginTop:"6px"},children:g.time})]})]}),l.jsxs("form",{onSubmit:S,style:{display:"flex",gap:"12px"},children:[l.jsx("input",{type:"text",placeholder:`Reply back to ${g.user} via ${g.source}...`,value:D,onChange:y=>N(y.target.value),style:{flex:1,padding:"14px 20px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"100px",color:"#FFF",fontSize:"12px"}}),l.jsx("button",{type:"submit",className:"hero-reveal-btn",style:{padding:"0 32px",fontSize:"10px",borderRadius:"100px"},children:"SEND ↗"})]})]})]}),r==="bot"&&l.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:"40px"},children:[l.jsxs("div",{style:{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.08)",padding:"32px",borderRadius:"20px"},children:[l.jsx("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:"0 0 20px"},children:"Train New Chatbot Trigger"}),l.jsxs("form",{onSubmit:P,children:[l.jsxs("div",{style:{marginBottom:"16px"},children:[l.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"KEYWORDS (COMMA SEPARATED)"}),l.jsx("input",{type:"text",placeholder:"วีซ่า / Visa / Residency",value:v,onChange:y=>A(y.target.value),required:!0,style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),l.jsxs("div",{style:{marginBottom:"24px"},children:[l.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"AUTOMATED RESPONSE"}),l.jsx("textarea",{rows:"4",placeholder:"ข้อความตอบกลับอัตโนมัติเมื่อตรวจพบคำค้น...",value:G,onChange:y=>J(y.target.value),required:!0,style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),l.jsx("button",{type:"submit",className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",borderRadius:"100px"},children:"SAVE BOT RULE ↗"})]})]}),l.jsxs("div",{children:[l.jsxs("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:"0 0 20px"},children:["Active Keyword Rules (",M.length,")"]}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:M.map(y=>l.jsxs("div",{style:{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.08)",padding:"20px",borderRadius:"16px"},children:[l.jsxs("span",{style:{fontSize:"10px",color:"#FE6E46",fontWeight:700,letterSpacing:"0.15em",display:"block",marginBottom:"6px"},children:["KEYWORD: ",y.keyword]}),l.jsx("p",{style:{fontSize:"13px",color:"rgba(244,241,232,0.8)",margin:0},children:y.response})]},y.id))})]})]})]})})}async function $F(t,e){if(!t||t.length===0||e==="EN")return t;try{return(await(await fetch("https://gbl-translation-api.vercel.app/api/translate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({texts:t,targetLang:e})})).json()).translations||t}catch(n){return console.error("Translation failed:",n),t}}const TB=[{id:1,eyebrow:"Highlight event",titleLine1:"Global",titleLine2:"Investment Night.",description:"A private evening for clients exploring international property, residency and investment migration opportunities.",image:"https://images.unsplash.com/photo-1507679799987-c7379587ccf?auto=format&fit=crop&w=1800&q=90"},{id:2,eyebrow:"Highlight event",titleLine1:"London Prime",titleLine2:"Private Showcase.",description:"Exclusive off-market residential developments in Central London, curated for high-net-worth investors.",image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=90"},{id:3,eyebrow:"Highlight event",titleLine1:"Dubai Golden Visa",titleLine2:"Executive Forum.",description:"Direct consultation with legal & tax specialists on UAE strategic residency and wealth structuring.",image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=90"}];function XF(){const[t,e]=ie.useState("home"),[n,r]=ie.useState("EN"),[i,s]=ie.useState(!1),[o,a]=ie.useState(!1),[c,B]=ie.useState(""),[h,p]=ie.useState(""),[g,m]=ie.useState(TB),[D,N]=ie.useState(TB),M="https://lin.ee/YcqOqt1",T="12345";ie.useEffect(()=>{const x=Zm(EC,"global_assets","event_carousel"),E=sF(x,_=>{_.exists()&&_.data().slides?m(_.data().slides):gC(x,{slides:TB})},_=>{console.error("Firebase Sync Error: ",_)});return()=>E()},[]),ie.useEffect(()=>{(async()=>{if(n==="EN"){N(g);return}const E=g.flatMap(P=>[P.eyebrow,P.titleLine1,P.titleLine2,P.description]),_=await $F(E,n);let I=0;const S=g.map(P=>({...P,eyebrow:_[I++]||P.eyebrow,titleLine1:_[I++]||P.titleLine1,titleLine2:_[I++]||P.titleLine2,description:_[I++]||P.description}));N(S)})()},[n,g]);const v=async x=>{m(x);try{const E=Zm(EC,"global_assets","event_carousel");await gC(E,{slides:x})}catch(E){console.error("Failed to update Firebase: ",E)}};ie.useEffect(()=>{const x=()=>{window.location.hash==="#admin"&&(i?e("admin"):a(!0))};return x(),window.addEventListener("hashchange",x),()=>window.removeEventListener("hashchange",x)},[i]),ie.useEffect(()=>{const x=E=>{E.ctrlKey&&E.shiftKey&&(E.key==="A"||E.key==="a")&&(E.preventDefault(),i?e("admin"):a(!0))};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[i]);const A=x=>{x.preventDefault(),c===T?(s(!0),a(!1),B(""),p(""),e("admin")):p("รหัสผ่านไม่ถูกต้อง เฉพาะบุคลากรภายในองค์กรเท่านั้น")},G=()=>{a(!1),!i&&t==="home"&&(window.location.hash="")},J=()=>{window.open(M,"_blank","noopener,noreferrer")};ie.useEffect(()=>{window.scrollTo({top:0,behavior:"smooth"})},[t]);const Y=()=>{switch(t){case"admin":return i?l.jsx(YF,{setCurrentPage:x=>{x==="home"&&(window.location.hash=""),e(x)},events:g,setEvents:v}):l.jsxs("div",{style:{textAlign:"center",padding:"120px 20px",color:"#FFF"},children:[l.jsx("h2",{children:"Unauthorized Access"}),l.jsx("button",{className:"pill",onClick:()=>{window.location.hash="",e("home")},children:"Return to Home"})]});case"events":return l.jsx(QF,{setCurrentPage:e,openModal:J,currentLang:n});case"thailand":return l.jsx(NF,{setCurrentPage:e,openModal:J,currentLang:n});case"property":return l.jsx(TF,{setCurrentPage:e,openModal:J,currentLang:n});case"citizenship":return l.jsx(FF,{setCurrentPage:e,openModal:J,currentLang:n});case"residency":return l.jsx(RF,{setCurrentPage:e,openModal:J,currentLang:n});default:return l.jsxs(l.Fragment,{children:[l.jsx(pF,{openModal:J,currentLang:n}),l.jsx(fF,{currentLang:n}),l.jsx(gF,{currentLang:n}),l.jsx(CF,{openModal:J,setCurrentPage:e,currentLang:n}),l.jsx(mF,{openModal:J,slides:D,currentLang:n}),l.jsx(xF,{openModal:J,currentLang:n}),l.jsx(EF,{openModal:J,currentLang:n}),l.jsx(yF,{openModal:J,currentLang:n})]})}};return l.jsxs("div",{className:"app-root",children:[l.jsx(dF,{}),t!=="admin"&&l.jsx(DF,{eventData:D[0],openModal:J,setCurrentPage:e}),t!=="admin"&&l.jsx(cF,{openModal:J,setCurrentPage:e,currentLang:n,setCurrentLang:r}),Y(),t!=="admin"&&l.jsxs(l.Fragment,{children:[l.jsx(BF,{setCurrentPage:e,currentLang:n}),l.jsx(hF,{currentLang:n})]}),o&&l.jsx("div",{className:"modal open",style:{display:"grid",zIndex:99999},onClick:G,children:l.jsxs("div",{className:"modalCard",style:{background:"#0F0F2E",color:"#FFFFFF",maxWidth:"420px",borderRadius:"20px",padding:"32px",border:"1px solid rgba(255,255,255,0.15)"},onClick:x=>x.stopPropagation(),children:[l.jsx("button",{className:"close",style:{color:"#FFF"},onClick:G,children:"×"}),l.jsx("div",{style:{fontSize:"9px",color:"#FE6E46",letterSpacing:"0.2em",fontWeight:700,marginBottom:"8px"},className:"notranslate",translate:"no",children:"GLOBAL ASSETS INTERNAL"}),l.jsx("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:"0 0 8px"},children:"Executive Access"}),l.jsx("p",{style:{fontSize:"12px",color:"rgba(244,241,232,0.6)",marginBottom:"20px"},children:"กรุณากรอกรหัสผ่านเพื่อยืนยันสิทธิ์การเข้าถึงระบบปฏิบัติการสำหรับเจ้าหน้าที่ภายในองค์กร"}),l.jsxs("form",{onSubmit:A,children:[l.jsx("input",{type:"password",placeholder:"Enter Security Access Key",value:c,onChange:x=>B(x.target.value),required:!0,style:{width:"100%",padding:"14px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:"10px",color:"#FFF",fontSize:"13px",marginBottom:"12px",outline:"none"}}),h&&l.jsx("p",{style:{fontSize:"11px",color:"#FE6E46",marginTop:"0",marginBottom:"12px"},children:h}),l.jsx("button",{type:"submit",className:"hero-reveal-btn",style:{width:"100%",padding:"14px 0",fontSize:"10px",borderRadius:"100px"},children:"VERIFY ACCESS ↗"})]})]})})]})}SB.createRoot(document.getElementById("root")).render(l.jsx(jv.StrictMode,{children:l.jsx(XF,{})}));
