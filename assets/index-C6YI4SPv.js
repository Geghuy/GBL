var _v=Object.defineProperty;var Tv=(t,e,n)=>e in t?_v(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var W=(t,e,n)=>Tv(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();function Iv(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var _C={exports:{}},Mc={},TC={exports:{}},Ce={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ia=Symbol.for("react.element"),Sv=Symbol.for("react.portal"),Fv=Symbol.for("react.fragment"),Av=Symbol.for("react.strict_mode"),Nv=Symbol.for("react.profiler"),Rv=Symbol.for("react.provider"),kv=Symbol.for("react.context"),Pv=Symbol.for("react.forward_ref"),Lv=Symbol.for("react.suspense"),Ov=Symbol.for("react.memo"),jv=Symbol.for("react.lazy"),Pf=Symbol.iterator;function Vv(t){return t===null||typeof t!="object"?null:(t=Pf&&t[Pf]||t["@@iterator"],typeof t=="function"?t:null)}var IC={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},SC=Object.assign,FC={};function Ps(t,e,n){this.props=t,this.context=e,this.refs=FC,this.updater=n||IC}Ps.prototype.isReactComponent={};Ps.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ps.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function AC(){}AC.prototype=Ps.prototype;function Yh(t,e,n){this.props=t,this.context=e,this.refs=FC,this.updater=n||IC}var $h=Yh.prototype=new AC;$h.constructor=Yh;SC($h,Ps.prototype);$h.isPureReactComponent=!0;var Lf=Array.isArray,NC=Object.prototype.hasOwnProperty,Xh={current:null},RC={key:!0,ref:!0,__self:!0,__source:!0};function kC(t,e,n){var r,i={},s=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)NC.call(e,r)&&!RC.hasOwnProperty(r)&&(i[r]=e[r]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var u=Array(l),B=0;B<l;B++)u[B]=arguments[B+2];i.children=u}if(t&&t.defaultProps)for(r in l=t.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return{$$typeof:Ia,type:t,key:s,ref:o,props:i,_owner:Xh.current}}function Mv(t,e){return{$$typeof:Ia,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Zh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ia}function Gv(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Of=/\/+/g;function Hu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Gv(""+t.key):e.toString(36)}function Nl(t,e,n,r,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ia:case Sv:o=!0}}if(o)return o=t,i=i(o),t=r===""?"."+Hu(o,0):r,Lf(i)?(n="",t!=null&&(n=t.replace(Of,"$&/")+"/"),Nl(i,e,n,"",function(B){return B})):i!=null&&(Zh(i)&&(i=Mv(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(Of,"$&/")+"/")+t)),e.push(i)),1;if(o=0,r=r===""?".":r+":",Lf(t))for(var l=0;l<t.length;l++){s=t[l];var u=r+Hu(s,l);o+=Nl(s,e,n,u,i)}else if(u=Vv(t),typeof u=="function")for(t=u.call(t),l=0;!(s=t.next()).done;)s=s.value,u=r+Hu(s,l++),o+=Nl(s,e,n,u,i);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function nl(t,e,n){if(t==null)return t;var r=[],i=0;return Nl(t,r,"","",function(s){return e.call(n,s,i++)}),r}function Hv(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Rt={current:null},Rl={transition:null},Uv={ReactCurrentDispatcher:Rt,ReactCurrentBatchConfig:Rl,ReactCurrentOwner:Xh};function PC(){throw Error("act(...) is not supported in production builds of React.")}Ce.Children={map:nl,forEach:function(t,e,n){nl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return nl(t,function(){e++}),e},toArray:function(t){return nl(t,function(e){return e})||[]},only:function(t){if(!Zh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ce.Component=Ps;Ce.Fragment=Fv;Ce.Profiler=Nv;Ce.PureComponent=Yh;Ce.StrictMode=Av;Ce.Suspense=Lv;Ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Uv;Ce.act=PC;Ce.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=SC({},t.props),i=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Xh.current),e.key!==void 0&&(i=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(u in e)NC.call(e,u)&&!RC.hasOwnProperty(u)&&(r[u]=e[u]===void 0&&l!==void 0?l[u]:e[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){l=Array(u);for(var B=0;B<u;B++)l[B]=arguments[B+2];r.children=l}return{$$typeof:Ia,type:t.type,key:i,ref:s,props:r,_owner:o}};Ce.createContext=function(t){return t={$$typeof:kv,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Rv,_context:t},t.Consumer=t};Ce.createElement=kC;Ce.createFactory=function(t){var e=kC.bind(null,t);return e.type=t,e};Ce.createRef=function(){return{current:null}};Ce.forwardRef=function(t){return{$$typeof:Pv,render:t}};Ce.isValidElement=Zh;Ce.lazy=function(t){return{$$typeof:jv,_payload:{_status:-1,_result:t},_init:Hv}};Ce.memo=function(t,e){return{$$typeof:Ov,type:t,compare:e===void 0?null:e}};Ce.startTransition=function(t){var e=Rl.transition;Rl.transition={};try{t()}finally{Rl.transition=e}};Ce.unstable_act=PC;Ce.useCallback=function(t,e){return Rt.current.useCallback(t,e)};Ce.useContext=function(t){return Rt.current.useContext(t)};Ce.useDebugValue=function(){};Ce.useDeferredValue=function(t){return Rt.current.useDeferredValue(t)};Ce.useEffect=function(t,e){return Rt.current.useEffect(t,e)};Ce.useId=function(){return Rt.current.useId()};Ce.useImperativeHandle=function(t,e,n){return Rt.current.useImperativeHandle(t,e,n)};Ce.useInsertionEffect=function(t,e){return Rt.current.useInsertionEffect(t,e)};Ce.useLayoutEffect=function(t,e){return Rt.current.useLayoutEffect(t,e)};Ce.useMemo=function(t,e){return Rt.current.useMemo(t,e)};Ce.useReducer=function(t,e,n){return Rt.current.useReducer(t,e,n)};Ce.useRef=function(t){return Rt.current.useRef(t)};Ce.useState=function(t){return Rt.current.useState(t)};Ce.useSyncExternalStore=function(t,e,n){return Rt.current.useSyncExternalStore(t,e,n)};Ce.useTransition=function(){return Rt.current.useTransition()};Ce.version="18.3.1";TC.exports=Ce;var Z=TC.exports;const zv=Iv(Z);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv=Z,qv=Symbol.for("react.element"),Kv=Symbol.for("react.fragment"),Wv=Object.prototype.hasOwnProperty,Qv=Jv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Yv={key:!0,ref:!0,__self:!0,__source:!0};function LC(t,e,n){var r,i={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)Wv.call(e,r)&&!Yv.hasOwnProperty(r)&&(i[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)i[r]===void 0&&(i[r]=e[r]);return{$$typeof:qv,type:t,key:s,ref:o,props:i,_owner:Qv.current}}Mc.Fragment=Kv;Mc.jsx=LC;Mc.jsxs=LC;_C.exports=Mc;var a=_C.exports,NB={},OC={exports:{}},ln={},jC={exports:{}},VC={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(ee,J){var se=ee.length;ee.push(J);e:for(;0<se;){var de=se-1>>>1,Te=ee[de];if(0<i(Te,J))ee[de]=J,ee[se]=Te,se=de;else break e}}function n(ee){return ee.length===0?null:ee[0]}function r(ee){if(ee.length===0)return null;var J=ee[0],se=ee.pop();if(se!==J){ee[0]=se;e:for(var de=0,Te=ee.length,hr=Te>>>1;de<hr;){var Lt=2*(de+1)-1,ii=ee[Lt],yn=Lt+1,dr=ee[yn];if(0>i(ii,se))yn<Te&&0>i(dr,ii)?(ee[de]=dr,ee[yn]=se,de=yn):(ee[de]=ii,ee[Lt]=se,de=Lt);else if(yn<Te&&0>i(dr,se))ee[de]=dr,ee[yn]=se,de=yn;else break e}}return J}function i(ee,J){var se=ee.sortIndex-J.sortIndex;return se!==0?se:ee.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var u=[],B=[],h=1,p=null,g=3,m=!1,v=!1,F=!1,j=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(ee){for(var J=n(B);J!==null;){if(J.callback===null)r(B);else if(J.startTime<=ee)r(B),J.sortIndex=J.expirationTime,e(u,J);else break;J=n(B)}}function O(ee){if(F=!1,A(ee),!v)if(n(u)!==null)v=!0,Fn(K);else{var J=n(B);J!==null&&Pt(O,J.startTime-ee)}}function K(ee,J){v=!1,F&&(F=!1,x(E),E=-1),m=!0;var se=g;try{for(A(J),p=n(u);p!==null&&(!(p.expirationTime>J)||ee&&!S());){var de=p.callback;if(typeof de=="function"){p.callback=null,g=p.priorityLevel;var Te=de(p.expirationTime<=J);J=t.unstable_now(),typeof Te=="function"?p.callback=Te:p===n(u)&&r(u),A(J)}else r(u);p=n(u)}if(p!==null)var hr=!0;else{var Lt=n(B);Lt!==null&&Pt(O,Lt.startTime-J),hr=!1}return hr}finally{p=null,g=se,m=!1}}var Y=!1,b=null,E=-1,I=5,T=-1;function S(){return!(t.unstable_now()-T<I)}function k(){if(b!==null){var ee=t.unstable_now();T=ee;var J=!0;try{J=b(!0,ee)}finally{J?y():(Y=!1,b=null)}}else Y=!1}var y;if(typeof D=="function")y=function(){D(k)};else if(typeof MessageChannel<"u"){var be=new MessageChannel,_e=be.port2;be.port1.onmessage=k,y=function(){_e.postMessage(null)}}else y=function(){j(k,0)};function Fn(ee){b=ee,Y||(Y=!0,y())}function Pt(ee,J){E=j(function(){ee(t.unstable_now())},J)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(ee){ee.callback=null},t.unstable_continueExecution=function(){v||m||(v=!0,Fn(K))},t.unstable_forceFrameRate=function(ee){0>ee||125<ee?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<ee?Math.floor(1e3/ee):5},t.unstable_getCurrentPriorityLevel=function(){return g},t.unstable_getFirstCallbackNode=function(){return n(u)},t.unstable_next=function(ee){switch(g){case 1:case 2:case 3:var J=3;break;default:J=g}var se=g;g=J;try{return ee()}finally{g=se}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(ee,J){switch(ee){case 1:case 2:case 3:case 4:case 5:break;default:ee=3}var se=g;g=ee;try{return J()}finally{g=se}},t.unstable_scheduleCallback=function(ee,J,se){var de=t.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?de+se:de):se=de,ee){case 1:var Te=-1;break;case 2:Te=250;break;case 5:Te=1073741823;break;case 4:Te=1e4;break;default:Te=5e3}return Te=se+Te,ee={id:h++,callback:J,priorityLevel:ee,startTime:se,expirationTime:Te,sortIndex:-1},se>de?(ee.sortIndex=se,e(B,ee),n(u)===null&&ee===n(B)&&(F?(x(E),E=-1):F=!0,Pt(O,se-de))):(ee.sortIndex=Te,e(u,ee),v||m||(v=!0,Fn(K))),ee},t.unstable_shouldYield=S,t.unstable_wrapCallback=function(ee){var J=g;return function(){var se=g;g=J;try{return ee.apply(this,arguments)}finally{g=se}}}})(VC);jC.exports=VC;var $v=jC.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xv=Z,an=$v;function q(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var MC=new Set,zo={};function ki(t,e){xs(t,e),xs(t+"Capture",e)}function xs(t,e){for(zo[t]=e,t=0;t<e.length;t++)MC.add(e[t])}var ir=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),RB=Object.prototype.hasOwnProperty,Zv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,jf={},Vf={};function e1(t){return RB.call(Vf,t)?!0:RB.call(jf,t)?!1:Zv.test(t)?Vf[t]=!0:(jf[t]=!0,!1)}function t1(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function n1(t,e,n,r){if(e===null||typeof e>"u"||t1(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function kt(t,e,n,r,i,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var mt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){mt[t]=new kt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];mt[e]=new kt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){mt[t]=new kt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){mt[t]=new kt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){mt[t]=new kt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){mt[t]=new kt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){mt[t]=new kt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){mt[t]=new kt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){mt[t]=new kt(t,5,!1,t.toLowerCase(),null,!1,!1)});var ed=/[\-:]([a-z])/g;function td(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(ed,td);mt[e]=new kt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(ed,td);mt[e]=new kt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(ed,td);mt[e]=new kt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){mt[t]=new kt(t,1,!1,t.toLowerCase(),null,!1,!1)});mt.xlinkHref=new kt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){mt[t]=new kt(t,1,!1,t.toLowerCase(),null,!0,!0)});function nd(t,e,n,r){var i=mt.hasOwnProperty(e)?mt[e]:null;(i!==null?i.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(n1(e,n,i,r)&&(n=null),r||i===null?e1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):i.mustUseProperty?t[i.propertyName]=n===null?i.type===3?!1:"":n:(e=i.attributeName,r=i.attributeNamespace,n===null?t.removeAttribute(e):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var Br=Xv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,rl=Symbol.for("react.element"),Zi=Symbol.for("react.portal"),es=Symbol.for("react.fragment"),rd=Symbol.for("react.strict_mode"),kB=Symbol.for("react.profiler"),GC=Symbol.for("react.provider"),HC=Symbol.for("react.context"),id=Symbol.for("react.forward_ref"),PB=Symbol.for("react.suspense"),LB=Symbol.for("react.suspense_list"),sd=Symbol.for("react.memo"),wr=Symbol.for("react.lazy"),UC=Symbol.for("react.offscreen"),Mf=Symbol.iterator;function lo(t){return t===null||typeof t!="object"?null:(t=Mf&&t[Mf]||t["@@iterator"],typeof t=="function"?t:null)}var qe=Object.assign,Uu;function Eo(t){if(Uu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Uu=e&&e[1]||""}return`
`+Uu+t}var zu=!1;function Ju(t,e){if(!t||zu)return"";zu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(B){var r=B}Reflect.construct(t,[],e)}else{try{e.call()}catch(B){r=B}t.call(e.prototype)}else{try{throw Error()}catch(B){r=B}t()}}catch(B){if(B&&r&&typeof B.stack=="string"){for(var i=B.stack.split(`
`),s=r.stack.split(`
`),o=i.length-1,l=s.length-1;1<=o&&0<=l&&i[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(i[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||i[o]!==s[l]){var u=`
`+i[o].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=o&&0<=l);break}}}finally{zu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Eo(t):""}function r1(t){switch(t.tag){case 5:return Eo(t.type);case 16:return Eo("Lazy");case 13:return Eo("Suspense");case 19:return Eo("SuspenseList");case 0:case 2:case 15:return t=Ju(t.type,!1),t;case 11:return t=Ju(t.type.render,!1),t;case 1:return t=Ju(t.type,!0),t;default:return""}}function OB(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case es:return"Fragment";case Zi:return"Portal";case kB:return"Profiler";case rd:return"StrictMode";case PB:return"Suspense";case LB:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case HC:return(t.displayName||"Context")+".Consumer";case GC:return(t._context.displayName||"Context")+".Provider";case id:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case sd:return e=t.displayName||null,e!==null?e:OB(t.type)||"Memo";case wr:e=t._payload,t=t._init;try{return OB(t(e))}catch{}}return null}function i1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return OB(e);case 8:return e===rd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function zr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zC(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function s1(t){var e=zC(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function il(t){t._valueTracker||(t._valueTracker=s1(t))}function JC(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=zC(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Yl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function jB(t,e){var n=e.checked;return qe({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Gf(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=zr(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function qC(t,e){e=e.checked,e!=null&&nd(t,"checked",e,!1)}function VB(t,e){qC(t,e);var n=zr(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?MB(t,e.type,n):e.hasOwnProperty("defaultValue")&&MB(t,e.type,zr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Hf(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function MB(t,e,n){(e!=="number"||Yl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var yo=Array.isArray;function Bs(t,e,n,r){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&r&&(t[n].defaultSelected=!0)}else{for(n=""+zr(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,r&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function GB(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(q(91));return qe({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Uf(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(q(92));if(yo(n)){if(1<n.length)throw Error(q(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:zr(n)}}function KC(t,e){var n=zr(e.value),r=zr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function zf(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function WC(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function HB(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?WC(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var sl,QC=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,i){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,i)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(sl=sl||document.createElement("div"),sl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=sl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Jo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var To={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},o1=["Webkit","ms","Moz","O"];Object.keys(To).forEach(function(t){o1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),To[e]=To[t]})});function YC(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||To.hasOwnProperty(t)&&To[t]?(""+e).trim():e+"px"}function $C(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=YC(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,i):t[n]=i}}var a1=qe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function UB(t,e){if(e){if(a1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(q(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(q(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(q(61))}if(e.style!=null&&typeof e.style!="object")throw Error(q(62))}}function zB(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var JB=null;function od(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var qB=null,hs=null,ds=null;function Jf(t){if(t=Aa(t)){if(typeof qB!="function")throw Error(q(280));var e=t.stateNode;e&&(e=Jc(e),qB(t.stateNode,t.type,e))}}function XC(t){hs?ds?ds.push(t):ds=[t]:hs=t}function ZC(){if(hs){var t=hs,e=ds;if(ds=hs=null,Jf(t),e)for(t=0;t<e.length;t++)Jf(e[t])}}function e0(t,e){return t(e)}function t0(){}var qu=!1;function n0(t,e,n){if(qu)return t(e,n);qu=!0;try{return e0(t,e,n)}finally{qu=!1,(hs!==null||ds!==null)&&(t0(),ZC())}}function qo(t,e){var n=t.stateNode;if(n===null)return null;var r=Jc(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(q(231,e,typeof n));return n}var KB=!1;if(ir)try{var co={};Object.defineProperty(co,"passive",{get:function(){KB=!0}}),window.addEventListener("test",co,co),window.removeEventListener("test",co,co)}catch{KB=!1}function l1(t,e,n,r,i,s,o,l,u){var B=Array.prototype.slice.call(arguments,3);try{e.apply(n,B)}catch(h){this.onError(h)}}var Io=!1,$l=null,Xl=!1,WB=null,c1={onError:function(t){Io=!0,$l=t}};function u1(t,e,n,r,i,s,o,l,u){Io=!1,$l=null,l1.apply(c1,arguments)}function B1(t,e,n,r,i,s,o,l,u){if(u1.apply(this,arguments),Io){if(Io){var B=$l;Io=!1,$l=null}else throw Error(q(198));Xl||(Xl=!0,WB=B)}}function Pi(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function r0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function qf(t){if(Pi(t)!==t)throw Error(q(188))}function h1(t){var e=t.alternate;if(!e){if(e=Pi(t),e===null)throw Error(q(188));return e!==t?null:t}for(var n=t,r=e;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return qf(i),t;if(s===r)return qf(i),e;s=s.sibling}throw Error(q(188))}if(n.return!==r.return)n=i,r=s;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,r=s;break}if(l===r){o=!0,r=i,n=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===n){o=!0,n=s,r=i;break}if(l===r){o=!0,r=s,n=i;break}l=l.sibling}if(!o)throw Error(q(189))}}if(n.alternate!==r)throw Error(q(190))}if(n.tag!==3)throw Error(q(188));return n.stateNode.current===n?t:e}function i0(t){return t=h1(t),t!==null?s0(t):null}function s0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=s0(t);if(e!==null)return e;t=t.sibling}return null}var o0=an.unstable_scheduleCallback,Kf=an.unstable_cancelCallback,d1=an.unstable_shouldYield,p1=an.unstable_requestPaint,Qe=an.unstable_now,f1=an.unstable_getCurrentPriorityLevel,ad=an.unstable_ImmediatePriority,a0=an.unstable_UserBlockingPriority,Zl=an.unstable_NormalPriority,g1=an.unstable_LowPriority,l0=an.unstable_IdlePriority,Gc=null,Vn=null;function m1(t){if(Vn&&typeof Vn.onCommitFiberRoot=="function")try{Vn.onCommitFiberRoot(Gc,t,void 0,(t.current.flags&128)===128)}catch{}}var _n=Math.clz32?Math.clz32:y1,C1=Math.log,E1=Math.LN2;function y1(t){return t>>>=0,t===0?32:31-(C1(t)/E1|0)|0}var ol=64,al=4194304;function xo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function ec(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~i;l!==0?r=xo(l):(s&=o,s!==0&&(r=xo(s)))}else o=n&~i,o!==0?r=xo(o):s!==0&&(r=xo(s));if(r===0)return 0;if(e!==0&&e!==r&&!(e&i)&&(i=r&-r,s=e&-e,i>=s||i===16&&(s&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-_n(e),i=1<<n,r|=t[n],e&=~i;return r}function x1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function v1(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-_n(s),l=1<<o,u=i[o];u===-1?(!(l&n)||l&r)&&(i[o]=x1(l,e)):u<=e&&(t.expiredLanes|=l),s&=~l}}function QB(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function c0(){var t=ol;return ol<<=1,!(ol&4194240)&&(ol=64),t}function Ku(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Sa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-_n(e),t[e]=n}function D1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var i=31-_n(n),s=1<<i;e[i]=0,r[i]=-1,t[i]=-1,n&=~s}}function ld(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-_n(n),i=1<<r;i&e|t[r]&e&&(t[r]|=e),n&=~i}}var Se=0;function u0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var B0,cd,h0,d0,p0,YB=!1,ll=[],Nr=null,Rr=null,kr=null,Ko=new Map,Wo=new Map,_r=[],w1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wf(t,e){switch(t){case"focusin":case"focusout":Nr=null;break;case"dragenter":case"dragleave":Rr=null;break;case"mouseover":case"mouseout":kr=null;break;case"pointerover":case"pointerout":Ko.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wo.delete(e.pointerId)}}function uo(t,e,n,r,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Aa(e),e!==null&&cd(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function b1(t,e,n,r,i){switch(e){case"focusin":return Nr=uo(Nr,t,e,n,r,i),!0;case"dragenter":return Rr=uo(Rr,t,e,n,r,i),!0;case"mouseover":return kr=uo(kr,t,e,n,r,i),!0;case"pointerover":var s=i.pointerId;return Ko.set(s,uo(Ko.get(s)||null,t,e,n,r,i)),!0;case"gotpointercapture":return s=i.pointerId,Wo.set(s,uo(Wo.get(s)||null,t,e,n,r,i)),!0}return!1}function f0(t){var e=fi(t.target);if(e!==null){var n=Pi(e);if(n!==null){if(e=n.tag,e===13){if(e=r0(n),e!==null){t.blockedOn=e,p0(t.priority,function(){h0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=$B(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);JB=r,n.target.dispatchEvent(r),JB=null}else return e=Aa(n),e!==null&&cd(e),t.blockedOn=n,!1;e.shift()}return!0}function Qf(t,e,n){kl(t)&&n.delete(e)}function _1(){YB=!1,Nr!==null&&kl(Nr)&&(Nr=null),Rr!==null&&kl(Rr)&&(Rr=null),kr!==null&&kl(kr)&&(kr=null),Ko.forEach(Qf),Wo.forEach(Qf)}function Bo(t,e){t.blockedOn===e&&(t.blockedOn=null,YB||(YB=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,_1)))}function Qo(t){function e(i){return Bo(i,t)}if(0<ll.length){Bo(ll[0],t);for(var n=1;n<ll.length;n++){var r=ll[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Nr!==null&&Bo(Nr,t),Rr!==null&&Bo(Rr,t),kr!==null&&Bo(kr,t),Ko.forEach(e),Wo.forEach(e),n=0;n<_r.length;n++)r=_r[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<_r.length&&(n=_r[0],n.blockedOn===null);)f0(n),n.blockedOn===null&&_r.shift()}var ps=Br.ReactCurrentBatchConfig,tc=!0;function T1(t,e,n,r){var i=Se,s=ps.transition;ps.transition=null;try{Se=1,ud(t,e,n,r)}finally{Se=i,ps.transition=s}}function I1(t,e,n,r){var i=Se,s=ps.transition;ps.transition=null;try{Se=4,ud(t,e,n,r)}finally{Se=i,ps.transition=s}}function ud(t,e,n,r){if(tc){var i=$B(t,e,n,r);if(i===null)rB(t,e,r,nc,n),Wf(t,r);else if(b1(i,t,e,n,r))r.stopPropagation();else if(Wf(t,r),e&4&&-1<w1.indexOf(t)){for(;i!==null;){var s=Aa(i);if(s!==null&&B0(s),s=$B(t,e,n,r),s===null&&rB(t,e,r,nc,n),s===i)break;i=s}i!==null&&r.stopPropagation()}else rB(t,e,r,null,n)}}var nc=null;function $B(t,e,n,r){if(nc=null,t=od(r),t=fi(t),t!==null)if(e=Pi(t),e===null)t=null;else if(n=e.tag,n===13){if(t=r0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return nc=t,null}function g0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(f1()){case ad:return 1;case a0:return 4;case Zl:case g1:return 16;case l0:return 536870912;default:return 16}default:return 16}}var Sr=null,Bd=null,Pl=null;function m0(){if(Pl)return Pl;var t,e=Bd,n=e.length,r,i="value"in Sr?Sr.value:Sr.textContent,s=i.length;for(t=0;t<n&&e[t]===i[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===i[s-r];r++);return Pl=i.slice(t,1<r?1-r:void 0)}function Ll(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function cl(){return!0}function Yf(){return!1}function cn(t){function e(n,r,i,s,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?cl:Yf,this.isPropagationStopped=Yf,this}return qe(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),e}var Ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hd=cn(Ls),Fa=qe({},Ls,{view:0,detail:0}),S1=cn(Fa),Wu,Qu,ho,Hc=qe({},Fa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ho&&(ho&&t.type==="mousemove"?(Wu=t.screenX-ho.screenX,Qu=t.screenY-ho.screenY):Qu=Wu=0,ho=t),Wu)},movementY:function(t){return"movementY"in t?t.movementY:Qu}}),$f=cn(Hc),F1=qe({},Hc,{dataTransfer:0}),A1=cn(F1),N1=qe({},Fa,{relatedTarget:0}),Yu=cn(N1),R1=qe({},Ls,{animationName:0,elapsedTime:0,pseudoElement:0}),k1=cn(R1),P1=qe({},Ls,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),L1=cn(P1),O1=qe({},Ls,{data:0}),Xf=cn(O1),j1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},V1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},M1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function G1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=M1[t])?!!e[t]:!1}function dd(){return G1}var H1=qe({},Fa,{key:function(t){if(t.key){var e=j1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?V1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dd,charCode:function(t){return t.type==="keypress"?Ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),U1=cn(H1),z1=qe({},Hc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zf=cn(z1),J1=qe({},Fa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dd}),q1=cn(J1),K1=qe({},Ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),W1=cn(K1),Q1=qe({},Hc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Y1=cn(Q1),$1=[9,13,27,32],pd=ir&&"CompositionEvent"in window,So=null;ir&&"documentMode"in document&&(So=document.documentMode);var X1=ir&&"TextEvent"in window&&!So,C0=ir&&(!pd||So&&8<So&&11>=So),eg=" ",tg=!1;function E0(t,e){switch(t){case"keyup":return $1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function y0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ts=!1;function Z1(t,e){switch(t){case"compositionend":return y0(e);case"keypress":return e.which!==32?null:(tg=!0,eg);case"textInput":return t=e.data,t===eg&&tg?null:t;default:return null}}function eD(t,e){if(ts)return t==="compositionend"||!pd&&E0(t,e)?(t=m0(),Pl=Bd=Sr=null,ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return C0&&e.locale!=="ko"?null:e.data;default:return null}}var tD={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ng(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!tD[t.type]:e==="textarea"}function x0(t,e,n,r){XC(r),e=rc(e,"onChange"),0<e.length&&(n=new hd("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var Fo=null,Yo=null;function nD(t){N0(t,0)}function Uc(t){var e=is(t);if(JC(e))return t}function rD(t,e){if(t==="change")return e}var v0=!1;if(ir){var $u;if(ir){var Xu="oninput"in document;if(!Xu){var rg=document.createElement("div");rg.setAttribute("oninput","return;"),Xu=typeof rg.oninput=="function"}$u=Xu}else $u=!1;v0=$u&&(!document.documentMode||9<document.documentMode)}function ig(){Fo&&(Fo.detachEvent("onpropertychange",D0),Yo=Fo=null)}function D0(t){if(t.propertyName==="value"&&Uc(Yo)){var e=[];x0(e,Yo,t,od(t)),n0(nD,e)}}function iD(t,e,n){t==="focusin"?(ig(),Fo=e,Yo=n,Fo.attachEvent("onpropertychange",D0)):t==="focusout"&&ig()}function sD(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Uc(Yo)}function oD(t,e){if(t==="click")return Uc(e)}function aD(t,e){if(t==="input"||t==="change")return Uc(e)}function lD(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var In=typeof Object.is=="function"?Object.is:lD;function $o(t,e){if(In(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!RB.call(e,i)||!In(t[i],e[i]))return!1}return!0}function sg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function og(t,e){var n=sg(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=sg(n)}}function w0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?w0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function b0(){for(var t=window,e=Yl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Yl(t.document)}return e}function fd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function cD(t){var e=b0(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&w0(n.ownerDocument.documentElement,n)){if(r!==null&&fd(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var i=n.textContent.length,s=Math.min(r.start,i);r=r.end===void 0?s:Math.min(r.end,i),!t.extend&&s>r&&(i=r,r=s,s=i),i=og(n,s);var o=og(n,r);i&&o&&(t.rangeCount!==1||t.anchorNode!==i.node||t.anchorOffset!==i.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(i.node,i.offset),t.removeAllRanges(),s>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var uD=ir&&"documentMode"in document&&11>=document.documentMode,ns=null,XB=null,Ao=null,ZB=!1;function ag(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ZB||ns==null||ns!==Yl(r)||(r=ns,"selectionStart"in r&&fd(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ao&&$o(Ao,r)||(Ao=r,r=rc(XB,"onSelect"),0<r.length&&(e=new hd("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=ns)))}function ul(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var rs={animationend:ul("Animation","AnimationEnd"),animationiteration:ul("Animation","AnimationIteration"),animationstart:ul("Animation","AnimationStart"),transitionend:ul("Transition","TransitionEnd")},Zu={},_0={};ir&&(_0=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function zc(t){if(Zu[t])return Zu[t];if(!rs[t])return t;var e=rs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in _0)return Zu[t]=e[n];return t}var T0=zc("animationend"),I0=zc("animationiteration"),S0=zc("animationstart"),F0=zc("transitionend"),A0=new Map,lg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ti(t,e){A0.set(t,e),ki(e,[t])}for(var eB=0;eB<lg.length;eB++){var tB=lg[eB],BD=tB.toLowerCase(),hD=tB[0].toUpperCase()+tB.slice(1);ti(BD,"on"+hD)}ti(T0,"onAnimationEnd");ti(I0,"onAnimationIteration");ti(S0,"onAnimationStart");ti("dblclick","onDoubleClick");ti("focusin","onFocus");ti("focusout","onBlur");ti(F0,"onTransitionEnd");xs("onMouseEnter",["mouseout","mouseover"]);xs("onMouseLeave",["mouseout","mouseover"]);xs("onPointerEnter",["pointerout","pointerover"]);xs("onPointerLeave",["pointerout","pointerover"]);ki("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ki("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ki("onBeforeInput",["compositionend","keypress","textInput","paste"]);ki("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ki("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ki("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dD=new Set("cancel close invalid load scroll toggle".split(" ").concat(vo));function cg(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,B1(r,e,void 0,t),t.currentTarget=null}function N0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],i=r.event;r=r.listeners;e:{var s=void 0;if(e)for(var o=r.length-1;0<=o;o--){var l=r[o],u=l.instance,B=l.currentTarget;if(l=l.listener,u!==s&&i.isPropagationStopped())break e;cg(i,l,B),s=u}else for(o=0;o<r.length;o++){if(l=r[o],u=l.instance,B=l.currentTarget,l=l.listener,u!==s&&i.isPropagationStopped())break e;cg(i,l,B),s=u}}}if(Xl)throw t=WB,Xl=!1,WB=null,t}function Oe(t,e){var n=e[ih];n===void 0&&(n=e[ih]=new Set);var r=t+"__bubble";n.has(r)||(R0(e,t,2,!1),n.add(r))}function nB(t,e,n){var r=0;e&&(r|=4),R0(n,t,r,e)}var Bl="_reactListening"+Math.random().toString(36).slice(2);function Xo(t){if(!t[Bl]){t[Bl]=!0,MC.forEach(function(n){n!=="selectionchange"&&(dD.has(n)||nB(n,!1,t),nB(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Bl]||(e[Bl]=!0,nB("selectionchange",!1,e))}}function R0(t,e,n,r){switch(g0(e)){case 1:var i=T1;break;case 4:i=I1;break;default:i=ud}n=i.bind(null,e,n,t),i=void 0,!KB||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),r?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function rB(t,e,n,r,i){var s=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===i||l.nodeType===8&&l.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;o=o.return}for(;l!==null;){if(o=fi(l),o===null)return;if(u=o.tag,u===5||u===6){r=s=o;continue e}l=l.parentNode}}r=r.return}n0(function(){var B=s,h=od(n),p=[];e:{var g=A0.get(t);if(g!==void 0){var m=hd,v=t;switch(t){case"keypress":if(Ll(n)===0)break e;case"keydown":case"keyup":m=U1;break;case"focusin":v="focus",m=Yu;break;case"focusout":v="blur",m=Yu;break;case"beforeblur":case"afterblur":m=Yu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=$f;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=A1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=q1;break;case T0:case I0:case S0:m=k1;break;case F0:m=W1;break;case"scroll":m=S1;break;case"wheel":m=Y1;break;case"copy":case"cut":case"paste":m=L1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Zf}var F=(e&4)!==0,j=!F&&t==="scroll",x=F?g!==null?g+"Capture":null:g;F=[];for(var D=B,A;D!==null;){A=D;var O=A.stateNode;if(A.tag===5&&O!==null&&(A=O,x!==null&&(O=qo(D,x),O!=null&&F.push(Zo(D,O,A)))),j)break;D=D.return}0<F.length&&(g=new m(g,v,null,n,h),p.push({event:g,listeners:F}))}}if(!(e&7)){e:{if(g=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",g&&n!==JB&&(v=n.relatedTarget||n.fromElement)&&(fi(v)||v[sr]))break e;if((m||g)&&(g=h.window===h?h:(g=h.ownerDocument)?g.defaultView||g.parentWindow:window,m?(v=n.relatedTarget||n.toElement,m=B,v=v?fi(v):null,v!==null&&(j=Pi(v),v!==j||v.tag!==5&&v.tag!==6)&&(v=null)):(m=null,v=B),m!==v)){if(F=$f,O="onMouseLeave",x="onMouseEnter",D="mouse",(t==="pointerout"||t==="pointerover")&&(F=Zf,O="onPointerLeave",x="onPointerEnter",D="pointer"),j=m==null?g:is(m),A=v==null?g:is(v),g=new F(O,D+"leave",m,n,h),g.target=j,g.relatedTarget=A,O=null,fi(h)===B&&(F=new F(x,D+"enter",v,n,h),F.target=A,F.relatedTarget=j,O=F),j=O,m&&v)t:{for(F=m,x=v,D=0,A=F;A;A=zi(A))D++;for(A=0,O=x;O;O=zi(O))A++;for(;0<D-A;)F=zi(F),D--;for(;0<A-D;)x=zi(x),A--;for(;D--;){if(F===x||x!==null&&F===x.alternate)break t;F=zi(F),x=zi(x)}F=null}else F=null;m!==null&&ug(p,g,m,F,!1),v!==null&&j!==null&&ug(p,j,v,F,!0)}}e:{if(g=B?is(B):window,m=g.nodeName&&g.nodeName.toLowerCase(),m==="select"||m==="input"&&g.type==="file")var K=rD;else if(ng(g))if(v0)K=aD;else{K=sD;var Y=iD}else(m=g.nodeName)&&m.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(K=oD);if(K&&(K=K(t,B))){x0(p,K,n,h);break e}Y&&Y(t,g,B),t==="focusout"&&(Y=g._wrapperState)&&Y.controlled&&g.type==="number"&&MB(g,"number",g.value)}switch(Y=B?is(B):window,t){case"focusin":(ng(Y)||Y.contentEditable==="true")&&(ns=Y,XB=B,Ao=null);break;case"focusout":Ao=XB=ns=null;break;case"mousedown":ZB=!0;break;case"contextmenu":case"mouseup":case"dragend":ZB=!1,ag(p,n,h);break;case"selectionchange":if(uD)break;case"keydown":case"keyup":ag(p,n,h)}var b;if(pd)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else ts?E0(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(C0&&n.locale!=="ko"&&(ts||E!=="onCompositionStart"?E==="onCompositionEnd"&&ts&&(b=m0()):(Sr=h,Bd="value"in Sr?Sr.value:Sr.textContent,ts=!0)),Y=rc(B,E),0<Y.length&&(E=new Xf(E,t,null,n,h),p.push({event:E,listeners:Y}),b?E.data=b:(b=y0(n),b!==null&&(E.data=b)))),(b=X1?Z1(t,n):eD(t,n))&&(B=rc(B,"onBeforeInput"),0<B.length&&(h=new Xf("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:B}),h.data=b))}N0(p,e)})}function Zo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function rc(t,e){for(var n=e+"Capture",r=[];t!==null;){var i=t,s=i.stateNode;i.tag===5&&s!==null&&(i=s,s=qo(t,n),s!=null&&r.unshift(Zo(t,s,i)),s=qo(t,e),s!=null&&r.push(Zo(t,s,i))),t=t.return}return r}function zi(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ug(t,e,n,r,i){for(var s=e._reactName,o=[];n!==null&&n!==r;){var l=n,u=l.alternate,B=l.stateNode;if(u!==null&&u===r)break;l.tag===5&&B!==null&&(l=B,i?(u=qo(n,s),u!=null&&o.unshift(Zo(n,u,l))):i||(u=qo(n,s),u!=null&&o.push(Zo(n,u,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var pD=/\r\n?/g,fD=/\u0000|\uFFFD/g;function Bg(t){return(typeof t=="string"?t:""+t).replace(pD,`
`).replace(fD,"")}function hl(t,e,n){if(e=Bg(e),Bg(t)!==e&&n)throw Error(q(425))}function ic(){}var eh=null,th=null;function nh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var rh=typeof setTimeout=="function"?setTimeout:void 0,gD=typeof clearTimeout=="function"?clearTimeout:void 0,hg=typeof Promise=="function"?Promise:void 0,mD=typeof queueMicrotask=="function"?queueMicrotask:typeof hg<"u"?function(t){return hg.resolve(null).then(t).catch(CD)}:rh;function CD(t){setTimeout(function(){throw t})}function iB(t,e){var n=e,r=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){t.removeChild(i),Qo(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Qo(e)}function Pr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function dg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Os=Math.random().toString(36).slice(2),Ln="__reactFiber$"+Os,ea="__reactProps$"+Os,sr="__reactContainer$"+Os,ih="__reactEvents$"+Os,ED="__reactListeners$"+Os,yD="__reactHandles$"+Os;function fi(t){var e=t[Ln];if(e)return e;for(var n=t.parentNode;n;){if(e=n[sr]||n[Ln]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=dg(t);t!==null;){if(n=t[Ln])return n;t=dg(t)}return e}t=n,n=t.parentNode}return null}function Aa(t){return t=t[Ln]||t[sr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function is(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(q(33))}function Jc(t){return t[ea]||null}var sh=[],ss=-1;function ni(t){return{current:t}}function Me(t){0>ss||(t.current=sh[ss],sh[ss]=null,ss--)}function Pe(t,e){ss++,sh[ss]=t.current,t.current=e}var Jr={},_t=ni(Jr),zt=ni(!1),Ti=Jr;function vs(t,e){var n=t.type.contextTypes;if(!n)return Jr;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var i={},s;for(s in n)i[s]=e[s];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=i),i}function Jt(t){return t=t.childContextTypes,t!=null}function sc(){Me(zt),Me(_t)}function pg(t,e,n){if(_t.current!==Jr)throw Error(q(168));Pe(_t,e),Pe(zt,n)}function k0(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in e))throw Error(q(108,i1(t)||"Unknown",i));return qe({},n,r)}function oc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Jr,Ti=_t.current,Pe(_t,t),Pe(zt,zt.current),!0}function fg(t,e,n){var r=t.stateNode;if(!r)throw Error(q(169));n?(t=k0(t,e,Ti),r.__reactInternalMemoizedMergedChildContext=t,Me(zt),Me(_t),Pe(_t,t)):Me(zt),Pe(zt,n)}var Qn=null,qc=!1,sB=!1;function P0(t){Qn===null?Qn=[t]:Qn.push(t)}function xD(t){qc=!0,P0(t)}function ri(){if(!sB&&Qn!==null){sB=!0;var t=0,e=Se;try{var n=Qn;for(Se=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Qn=null,qc=!1}catch(i){throw Qn!==null&&(Qn=Qn.slice(t+1)),o0(ad,ri),i}finally{Se=e,sB=!1}}return null}var os=[],as=0,ac=null,lc=0,hn=[],dn=0,Ii=null,$n=1,Xn="";function ui(t,e){os[as++]=lc,os[as++]=ac,ac=t,lc=e}function L0(t,e,n){hn[dn++]=$n,hn[dn++]=Xn,hn[dn++]=Ii,Ii=t;var r=$n;t=Xn;var i=32-_n(r)-1;r&=~(1<<i),n+=1;var s=32-_n(e)+i;if(30<s){var o=i-i%5;s=(r&(1<<o)-1).toString(32),r>>=o,i-=o,$n=1<<32-_n(e)+i|n<<i|r,Xn=s+t}else $n=1<<s|n<<i|r,Xn=t}function gd(t){t.return!==null&&(ui(t,1),L0(t,1,0))}function md(t){for(;t===ac;)ac=os[--as],os[as]=null,lc=os[--as],os[as]=null;for(;t===Ii;)Ii=hn[--dn],hn[dn]=null,Xn=hn[--dn],hn[dn]=null,$n=hn[--dn],hn[dn]=null}var sn=null,nn=null,Ge=!1,wn=null;function O0(t,e){var n=fn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function gg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,sn=t,nn=Pr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,sn=t,nn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ii!==null?{id:$n,overflow:Xn}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=fn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,sn=t,nn=null,!0):!1;default:return!1}}function oh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ah(t){if(Ge){var e=nn;if(e){var n=e;if(!gg(t,e)){if(oh(t))throw Error(q(418));e=Pr(n.nextSibling);var r=sn;e&&gg(t,e)?O0(r,n):(t.flags=t.flags&-4097|2,Ge=!1,sn=t)}}else{if(oh(t))throw Error(q(418));t.flags=t.flags&-4097|2,Ge=!1,sn=t}}}function mg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;sn=t}function dl(t){if(t!==sn)return!1;if(!Ge)return mg(t),Ge=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!nh(t.type,t.memoizedProps)),e&&(e=nn)){if(oh(t))throw j0(),Error(q(418));for(;e;)O0(t,e),e=Pr(e.nextSibling)}if(mg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(q(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){nn=Pr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}nn=null}}else nn=sn?Pr(t.stateNode.nextSibling):null;return!0}function j0(){for(var t=nn;t;)t=Pr(t.nextSibling)}function Ds(){nn=sn=null,Ge=!1}function Cd(t){wn===null?wn=[t]:wn.push(t)}var vD=Br.ReactCurrentBatchConfig;function po(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(q(309));var r=n.stateNode}if(!r)throw Error(q(147,t));var i=r,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var l=i.refs;o===null?delete l[s]:l[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(q(284));if(!n._owner)throw Error(q(290,t))}return t}function pl(t,e){throw t=Object.prototype.toString.call(e),Error(q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Cg(t){var e=t._init;return e(t._payload)}function V0(t){function e(x,D){if(t){var A=x.deletions;A===null?(x.deletions=[D],x.flags|=16):A.push(D)}}function n(x,D){if(!t)return null;for(;D!==null;)e(x,D),D=D.sibling;return null}function r(x,D){for(x=new Map;D!==null;)D.key!==null?x.set(D.key,D):x.set(D.index,D),D=D.sibling;return x}function i(x,D){return x=Vr(x,D),x.index=0,x.sibling=null,x}function s(x,D,A){return x.index=A,t?(A=x.alternate,A!==null?(A=A.index,A<D?(x.flags|=2,D):A):(x.flags|=2,D)):(x.flags|=1048576,D)}function o(x){return t&&x.alternate===null&&(x.flags|=2),x}function l(x,D,A,O){return D===null||D.tag!==6?(D=hB(A,x.mode,O),D.return=x,D):(D=i(D,A),D.return=x,D)}function u(x,D,A,O){var K=A.type;return K===es?h(x,D,A.props.children,O,A.key):D!==null&&(D.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===wr&&Cg(K)===D.type)?(O=i(D,A.props),O.ref=po(x,D,A),O.return=x,O):(O=Ul(A.type,A.key,A.props,null,x.mode,O),O.ref=po(x,D,A),O.return=x,O)}function B(x,D,A,O){return D===null||D.tag!==4||D.stateNode.containerInfo!==A.containerInfo||D.stateNode.implementation!==A.implementation?(D=dB(A,x.mode,O),D.return=x,D):(D=i(D,A.children||[]),D.return=x,D)}function h(x,D,A,O,K){return D===null||D.tag!==7?(D=vi(A,x.mode,O,K),D.return=x,D):(D=i(D,A),D.return=x,D)}function p(x,D,A){if(typeof D=="string"&&D!==""||typeof D=="number")return D=hB(""+D,x.mode,A),D.return=x,D;if(typeof D=="object"&&D!==null){switch(D.$$typeof){case rl:return A=Ul(D.type,D.key,D.props,null,x.mode,A),A.ref=po(x,null,D),A.return=x,A;case Zi:return D=dB(D,x.mode,A),D.return=x,D;case wr:var O=D._init;return p(x,O(D._payload),A)}if(yo(D)||lo(D))return D=vi(D,x.mode,A,null),D.return=x,D;pl(x,D)}return null}function g(x,D,A,O){var K=D!==null?D.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return K!==null?null:l(x,D,""+A,O);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case rl:return A.key===K?u(x,D,A,O):null;case Zi:return A.key===K?B(x,D,A,O):null;case wr:return K=A._init,g(x,D,K(A._payload),O)}if(yo(A)||lo(A))return K!==null?null:h(x,D,A,O,null);pl(x,A)}return null}function m(x,D,A,O,K){if(typeof O=="string"&&O!==""||typeof O=="number")return x=x.get(A)||null,l(D,x,""+O,K);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case rl:return x=x.get(O.key===null?A:O.key)||null,u(D,x,O,K);case Zi:return x=x.get(O.key===null?A:O.key)||null,B(D,x,O,K);case wr:var Y=O._init;return m(x,D,A,Y(O._payload),K)}if(yo(O)||lo(O))return x=x.get(A)||null,h(D,x,O,K,null);pl(D,O)}return null}function v(x,D,A,O){for(var K=null,Y=null,b=D,E=D=0,I=null;b!==null&&E<A.length;E++){b.index>E?(I=b,b=null):I=b.sibling;var T=g(x,b,A[E],O);if(T===null){b===null&&(b=I);break}t&&b&&T.alternate===null&&e(x,b),D=s(T,D,E),Y===null?K=T:Y.sibling=T,Y=T,b=I}if(E===A.length)return n(x,b),Ge&&ui(x,E),K;if(b===null){for(;E<A.length;E++)b=p(x,A[E],O),b!==null&&(D=s(b,D,E),Y===null?K=b:Y.sibling=b,Y=b);return Ge&&ui(x,E),K}for(b=r(x,b);E<A.length;E++)I=m(b,x,E,A[E],O),I!==null&&(t&&I.alternate!==null&&b.delete(I.key===null?E:I.key),D=s(I,D,E),Y===null?K=I:Y.sibling=I,Y=I);return t&&b.forEach(function(S){return e(x,S)}),Ge&&ui(x,E),K}function F(x,D,A,O){var K=lo(A);if(typeof K!="function")throw Error(q(150));if(A=K.call(A),A==null)throw Error(q(151));for(var Y=K=null,b=D,E=D=0,I=null,T=A.next();b!==null&&!T.done;E++,T=A.next()){b.index>E?(I=b,b=null):I=b.sibling;var S=g(x,b,T.value,O);if(S===null){b===null&&(b=I);break}t&&b&&S.alternate===null&&e(x,b),D=s(S,D,E),Y===null?K=S:Y.sibling=S,Y=S,b=I}if(T.done)return n(x,b),Ge&&ui(x,E),K;if(b===null){for(;!T.done;E++,T=A.next())T=p(x,T.value,O),T!==null&&(D=s(T,D,E),Y===null?K=T:Y.sibling=T,Y=T);return Ge&&ui(x,E),K}for(b=r(x,b);!T.done;E++,T=A.next())T=m(b,x,E,T.value,O),T!==null&&(t&&T.alternate!==null&&b.delete(T.key===null?E:T.key),D=s(T,D,E),Y===null?K=T:Y.sibling=T,Y=T);return t&&b.forEach(function(k){return e(x,k)}),Ge&&ui(x,E),K}function j(x,D,A,O){if(typeof A=="object"&&A!==null&&A.type===es&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case rl:e:{for(var K=A.key,Y=D;Y!==null;){if(Y.key===K){if(K=A.type,K===es){if(Y.tag===7){n(x,Y.sibling),D=i(Y,A.props.children),D.return=x,x=D;break e}}else if(Y.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===wr&&Cg(K)===Y.type){n(x,Y.sibling),D=i(Y,A.props),D.ref=po(x,Y,A),D.return=x,x=D;break e}n(x,Y);break}else e(x,Y);Y=Y.sibling}A.type===es?(D=vi(A.props.children,x.mode,O,A.key),D.return=x,x=D):(O=Ul(A.type,A.key,A.props,null,x.mode,O),O.ref=po(x,D,A),O.return=x,x=O)}return o(x);case Zi:e:{for(Y=A.key;D!==null;){if(D.key===Y)if(D.tag===4&&D.stateNode.containerInfo===A.containerInfo&&D.stateNode.implementation===A.implementation){n(x,D.sibling),D=i(D,A.children||[]),D.return=x,x=D;break e}else{n(x,D);break}else e(x,D);D=D.sibling}D=dB(A,x.mode,O),D.return=x,x=D}return o(x);case wr:return Y=A._init,j(x,D,Y(A._payload),O)}if(yo(A))return v(x,D,A,O);if(lo(A))return F(x,D,A,O);pl(x,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,D!==null&&D.tag===6?(n(x,D.sibling),D=i(D,A),D.return=x,x=D):(n(x,D),D=hB(A,x.mode,O),D.return=x,x=D),o(x)):n(x,D)}return j}var ws=V0(!0),M0=V0(!1),cc=ni(null),uc=null,ls=null,Ed=null;function yd(){Ed=ls=uc=null}function xd(t){var e=cc.current;Me(cc),t._currentValue=e}function lh(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function fs(t,e){uc=t,Ed=ls=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Ht=!0),t.firstContext=null)}function mn(t){var e=t._currentValue;if(Ed!==t)if(t={context:t,memoizedValue:e,next:null},ls===null){if(uc===null)throw Error(q(308));ls=t,uc.dependencies={lanes:0,firstContext:t}}else ls=ls.next=t;return e}var gi=null;function vd(t){gi===null?gi=[t]:gi.push(t)}function G0(t,e,n,r){var i=e.interleaved;return i===null?(n.next=n,vd(e)):(n.next=i.next,i.next=n),e.interleaved=n,or(t,r)}function or(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var br=!1;function Dd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function H0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function tr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Lr(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,we&2){var i=r.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),r.pending=e,or(t,n)}return i=r.interleaved,i===null?(e.next=e,vd(r)):(e.next=i.next,i.next=e),r.interleaved=e,or(t,n)}function Ol(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,ld(t,n)}}function Eg(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?i=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?i=s=e:s=s.next=e}else i=s=e;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Bc(t,e,n,r){var i=t.updateQueue;br=!1;var s=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var u=l,B=u.next;u.next=null,o===null?s=B:o.next=B,o=u;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==o&&(l===null?h.firstBaseUpdate=B:l.next=B,h.lastBaseUpdate=u))}if(s!==null){var p=i.baseState;o=0,h=B=u=null,l=s;do{var g=l.lane,m=l.eventTime;if((r&g)===g){h!==null&&(h=h.next={eventTime:m,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var v=t,F=l;switch(g=e,m=n,F.tag){case 1:if(v=F.payload,typeof v=="function"){p=v.call(m,p,g);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=F.payload,g=typeof v=="function"?v.call(m,p,g):v,g==null)break e;p=qe({},p,g);break e;case 2:br=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,g=i.effects,g===null?i.effects=[l]:g.push(l))}else m={eventTime:m,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(B=h=m,u=p):h=h.next=m,o|=g;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;g=l,l=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(h===null&&(u=p),i.baseState=u,i.firstBaseUpdate=B,i.lastBaseUpdate=h,e=i.shared.interleaved,e!==null){i=e;do o|=i.lane,i=i.next;while(i!==e)}else s===null&&(i.shared.lanes=0);Fi|=o,t.lanes=o,t.memoizedState=p}}function yg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(q(191,i));i.call(r)}}}var Na={},Mn=ni(Na),ta=ni(Na),na=ni(Na);function mi(t){if(t===Na)throw Error(q(174));return t}function wd(t,e){switch(Pe(na,e),Pe(ta,t),Pe(Mn,Na),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:HB(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=HB(e,t)}Me(Mn),Pe(Mn,e)}function bs(){Me(Mn),Me(ta),Me(na)}function U0(t){mi(na.current);var e=mi(Mn.current),n=HB(e,t.type);e!==n&&(Pe(ta,t),Pe(Mn,n))}function bd(t){ta.current===t&&(Me(Mn),Me(ta))}var ze=ni(0);function hc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var oB=[];function _d(){for(var t=0;t<oB.length;t++)oB[t]._workInProgressVersionPrimary=null;oB.length=0}var jl=Br.ReactCurrentDispatcher,aB=Br.ReactCurrentBatchConfig,Si=0,Je=null,it=null,Bt=null,dc=!1,No=!1,ra=0,DD=0;function yt(){throw Error(q(321))}function Td(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!In(t[n],e[n]))return!1;return!0}function Id(t,e,n,r,i,s){if(Si=s,Je=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,jl.current=t===null||t.memoizedState===null?TD:ID,t=n(r,i),No){s=0;do{if(No=!1,ra=0,25<=s)throw Error(q(301));s+=1,Bt=it=null,e.updateQueue=null,jl.current=SD,t=n(r,i)}while(No)}if(jl.current=pc,e=it!==null&&it.next!==null,Si=0,Bt=it=Je=null,dc=!1,e)throw Error(q(300));return t}function Sd(){var t=ra!==0;return ra=0,t}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?Je.memoizedState=Bt=t:Bt=Bt.next=t,Bt}function Cn(){if(it===null){var t=Je.alternate;t=t!==null?t.memoizedState:null}else t=it.next;var e=Bt===null?Je.memoizedState:Bt.next;if(e!==null)Bt=e,it=t;else{if(t===null)throw Error(q(310));it=t,t={memoizedState:it.memoizedState,baseState:it.baseState,baseQueue:it.baseQueue,queue:it.queue,next:null},Bt===null?Je.memoizedState=Bt=t:Bt=Bt.next=t}return Bt}function ia(t,e){return typeof e=="function"?e(t):e}function lB(t){var e=Cn(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=it,i=r.baseQueue,s=n.pending;if(s!==null){if(i!==null){var o=i.next;i.next=s.next,s.next=o}r.baseQueue=i=s,n.pending=null}if(i!==null){s=i.next,r=r.baseState;var l=o=null,u=null,B=s;do{var h=B.lane;if((Si&h)===h)u!==null&&(u=u.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),r=B.hasEagerState?B.eagerState:t(r,B.action);else{var p={lane:h,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};u===null?(l=u=p,o=r):u=u.next=p,Je.lanes|=h,Fi|=h}B=B.next}while(B!==null&&B!==s);u===null?o=r:u.next=l,In(r,e.memoizedState)||(Ht=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=u,n.lastRenderedState=r}if(t=n.interleaved,t!==null){i=t;do s=i.lane,Je.lanes|=s,Fi|=s,i=i.next;while(i!==t)}else i===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function cB(t){var e=Cn(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=n.dispatch,i=n.pending,s=e.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do s=t(s,o.action),o=o.next;while(o!==i);In(s,e.memoizedState)||(Ht=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,r]}function z0(){}function J0(t,e){var n=Je,r=Cn(),i=e(),s=!In(r.memoizedState,i);if(s&&(r.memoizedState=i,Ht=!0),r=r.queue,Fd(W0.bind(null,n,r,t),[t]),r.getSnapshot!==e||s||Bt!==null&&Bt.memoizedState.tag&1){if(n.flags|=2048,sa(9,K0.bind(null,n,r,i,e),void 0,null),dt===null)throw Error(q(349));Si&30||q0(n,e,i)}return i}function q0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Je.updateQueue,e===null?(e={lastEffect:null,stores:null},Je.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function K0(t,e,n,r){e.value=n,e.getSnapshot=r,Q0(e)&&Y0(t)}function W0(t,e,n){return n(function(){Q0(e)&&Y0(t)})}function Q0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!In(t,n)}catch{return!0}}function Y0(t){var e=or(t,1);e!==null&&Tn(e,t,1,-1)}function xg(t){var e=kn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:t},e.queue=t,t=t.dispatch=_D.bind(null,Je,t),[e.memoizedState,t]}function sa(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=Je.updateQueue,e===null?(e={lastEffect:null,stores:null},Je.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function $0(){return Cn().memoizedState}function Vl(t,e,n,r){var i=kn();Je.flags|=t,i.memoizedState=sa(1|e,n,void 0,r===void 0?null:r)}function Kc(t,e,n,r){var i=Cn();r=r===void 0?null:r;var s=void 0;if(it!==null){var o=it.memoizedState;if(s=o.destroy,r!==null&&Td(r,o.deps)){i.memoizedState=sa(e,n,s,r);return}}Je.flags|=t,i.memoizedState=sa(1|e,n,s,r)}function vg(t,e){return Vl(8390656,8,t,e)}function Fd(t,e){return Kc(2048,8,t,e)}function X0(t,e){return Kc(4,2,t,e)}function Z0(t,e){return Kc(4,4,t,e)}function eE(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function tE(t,e,n){return n=n!=null?n.concat([t]):null,Kc(4,4,eE.bind(null,e,t),n)}function Ad(){}function nE(t,e){var n=Cn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Td(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function rE(t,e){var n=Cn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Td(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function iE(t,e,n){return Si&21?(In(n,e)||(n=c0(),Je.lanes|=n,Fi|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Ht=!0),t.memoizedState=n)}function wD(t,e){var n=Se;Se=n!==0&&4>n?n:4,t(!0);var r=aB.transition;aB.transition={};try{t(!1),e()}finally{Se=n,aB.transition=r}}function sE(){return Cn().memoizedState}function bD(t,e,n){var r=jr(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},oE(t))aE(e,n);else if(n=G0(t,e,n,r),n!==null){var i=Nt();Tn(n,t,r,i),lE(n,e,r)}}function _D(t,e,n){var r=jr(t),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(oE(t))aE(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,l=s(o,n);if(i.hasEagerState=!0,i.eagerState=l,In(l,o)){var u=e.interleaved;u===null?(i.next=i,vd(e)):(i.next=u.next,u.next=i),e.interleaved=i;return}}catch{}finally{}n=G0(t,e,i,r),n!==null&&(i=Nt(),Tn(n,t,r,i),lE(n,e,r))}}function oE(t){var e=t.alternate;return t===Je||e!==null&&e===Je}function aE(t,e){No=dc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function lE(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,ld(t,n)}}var pc={readContext:mn,useCallback:yt,useContext:yt,useEffect:yt,useImperativeHandle:yt,useInsertionEffect:yt,useLayoutEffect:yt,useMemo:yt,useReducer:yt,useRef:yt,useState:yt,useDebugValue:yt,useDeferredValue:yt,useTransition:yt,useMutableSource:yt,useSyncExternalStore:yt,useId:yt,unstable_isNewReconciler:!1},TD={readContext:mn,useCallback:function(t,e){return kn().memoizedState=[t,e===void 0?null:e],t},useContext:mn,useEffect:vg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Vl(4194308,4,eE.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Vl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Vl(4,2,t,e)},useMemo:function(t,e){var n=kn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=kn();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=bD.bind(null,Je,t),[r.memoizedState,t]},useRef:function(t){var e=kn();return t={current:t},e.memoizedState=t},useState:xg,useDebugValue:Ad,useDeferredValue:function(t){return kn().memoizedState=t},useTransition:function(){var t=xg(!1),e=t[0];return t=wD.bind(null,t[1]),kn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=Je,i=kn();if(Ge){if(n===void 0)throw Error(q(407));n=n()}else{if(n=e(),dt===null)throw Error(q(349));Si&30||q0(r,e,n)}i.memoizedState=n;var s={value:n,getSnapshot:e};return i.queue=s,vg(W0.bind(null,r,s,t),[t]),r.flags|=2048,sa(9,K0.bind(null,r,s,n,e),void 0,null),n},useId:function(){var t=kn(),e=dt.identifierPrefix;if(Ge){var n=Xn,r=$n;n=(r&~(1<<32-_n(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=ra++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=DD++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},ID={readContext:mn,useCallback:nE,useContext:mn,useEffect:Fd,useImperativeHandle:tE,useInsertionEffect:X0,useLayoutEffect:Z0,useMemo:rE,useReducer:lB,useRef:$0,useState:function(){return lB(ia)},useDebugValue:Ad,useDeferredValue:function(t){var e=Cn();return iE(e,it.memoizedState,t)},useTransition:function(){var t=lB(ia)[0],e=Cn().memoizedState;return[t,e]},useMutableSource:z0,useSyncExternalStore:J0,useId:sE,unstable_isNewReconciler:!1},SD={readContext:mn,useCallback:nE,useContext:mn,useEffect:Fd,useImperativeHandle:tE,useInsertionEffect:X0,useLayoutEffect:Z0,useMemo:rE,useReducer:cB,useRef:$0,useState:function(){return cB(ia)},useDebugValue:Ad,useDeferredValue:function(t){var e=Cn();return it===null?e.memoizedState=t:iE(e,it.memoizedState,t)},useTransition:function(){var t=cB(ia)[0],e=Cn().memoizedState;return[t,e]},useMutableSource:z0,useSyncExternalStore:J0,useId:sE,unstable_isNewReconciler:!1};function vn(t,e){if(t&&t.defaultProps){e=qe({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function ch(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:qe({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Wc={isMounted:function(t){return(t=t._reactInternals)?Pi(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=Nt(),i=jr(t),s=tr(r,i);s.payload=e,n!=null&&(s.callback=n),e=Lr(t,s,i),e!==null&&(Tn(e,t,i,r),Ol(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=Nt(),i=jr(t),s=tr(r,i);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Lr(t,s,i),e!==null&&(Tn(e,t,i,r),Ol(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Nt(),r=jr(t),i=tr(n,r);i.tag=2,e!=null&&(i.callback=e),e=Lr(t,i,r),e!==null&&(Tn(e,t,r,n),Ol(e,t,r))}};function Dg(t,e,n,r,i,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,s,o):e.prototype&&e.prototype.isPureReactComponent?!$o(n,r)||!$o(i,s):!0}function cE(t,e,n){var r=!1,i=Jr,s=e.contextType;return typeof s=="object"&&s!==null?s=mn(s):(i=Jt(e)?Ti:_t.current,r=e.contextTypes,s=(r=r!=null)?vs(t,i):Jr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Wc,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=s),e}function wg(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Wc.enqueueReplaceState(e,e.state,null)}function uh(t,e,n,r){var i=t.stateNode;i.props=n,i.state=t.memoizedState,i.refs={},Dd(t);var s=e.contextType;typeof s=="object"&&s!==null?i.context=mn(s):(s=Jt(e)?Ti:_t.current,i.context=vs(t,s)),i.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(ch(t,e,s,n),i.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(e=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),e!==i.state&&Wc.enqueueReplaceState(i,i.state,null),Bc(t,n,i,r),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308)}function _s(t,e){try{var n="",r=e;do n+=r1(r),r=r.return;while(r);var i=n}catch(s){i=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:i,digest:null}}function uB(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Bh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var FD=typeof WeakMap=="function"?WeakMap:Map;function uE(t,e,n){n=tr(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){gc||(gc=!0,xh=r),Bh(t,e)},n}function BE(t,e,n){n=tr(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=e.value;n.payload=function(){return r(i)},n.callback=function(){Bh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Bh(t,e),typeof r!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function bg(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new FD;var i=new Set;r.set(e,i)}else i=r.get(e),i===void 0&&(i=new Set,r.set(e,i));i.has(n)||(i.add(n),t=zD.bind(null,t,e,n),e.then(t,t))}function _g(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Tg(t,e,n,r,i){return t.mode&1?(t.flags|=65536,t.lanes=i,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=tr(-1,1),e.tag=2,Lr(n,e,1))),n.lanes|=1),t)}var AD=Br.ReactCurrentOwner,Ht=!1;function Ft(t,e,n,r){e.child=t===null?M0(e,null,n,r):ws(e,t.child,n,r)}function Ig(t,e,n,r,i){n=n.render;var s=e.ref;return fs(e,i),r=Id(t,e,n,r,s,i),n=Sd(),t!==null&&!Ht?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,ar(t,e,i)):(Ge&&n&&gd(e),e.flags|=1,Ft(t,e,r,i),e.child)}function Sg(t,e,n,r,i){if(t===null){var s=n.type;return typeof s=="function"&&!Vd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,hE(t,e,s,r,i)):(t=Ul(n.type,null,r,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&i)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:$o,n(o,r)&&t.ref===e.ref)return ar(t,e,i)}return e.flags|=1,t=Vr(s,r),t.ref=e.ref,t.return=e,e.child=t}function hE(t,e,n,r,i){if(t!==null){var s=t.memoizedProps;if($o(s,r)&&t.ref===e.ref)if(Ht=!1,e.pendingProps=r=s,(t.lanes&i)!==0)t.flags&131072&&(Ht=!0);else return e.lanes=t.lanes,ar(t,e,i)}return hh(t,e,n,r,i)}function dE(t,e,n){var r=e.pendingProps,i=r.children,s=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pe(us,en),en|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Pe(us,en),en|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,Pe(us,en),en|=r}else s!==null?(r=s.baseLanes|n,e.memoizedState=null):r=n,Pe(us,en),en|=r;return Ft(t,e,i,n),e.child}function pE(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function hh(t,e,n,r,i){var s=Jt(n)?Ti:_t.current;return s=vs(e,s),fs(e,i),n=Id(t,e,n,r,s,i),r=Sd(),t!==null&&!Ht?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,ar(t,e,i)):(Ge&&r&&gd(e),e.flags|=1,Ft(t,e,n,i),e.child)}function Fg(t,e,n,r,i){if(Jt(n)){var s=!0;oc(e)}else s=!1;if(fs(e,i),e.stateNode===null)Ml(t,e),cE(e,n,r),uh(e,n,r,i),r=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var u=o.context,B=n.contextType;typeof B=="object"&&B!==null?B=mn(B):(B=Jt(n)?Ti:_t.current,B=vs(e,B));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||u!==B)&&wg(e,o,r,B),br=!1;var g=e.memoizedState;o.state=g,Bc(e,r,o,i),u=e.memoizedState,l!==r||g!==u||zt.current||br?(typeof h=="function"&&(ch(e,n,h,r),u=e.memoizedState),(l=br||Dg(e,n,l,r,g,u,B))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=u),o.props=r,o.state=u,o.context=B,r=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,H0(t,e),l=e.memoizedProps,B=e.type===e.elementType?l:vn(e.type,l),o.props=B,p=e.pendingProps,g=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=mn(u):(u=Jt(n)?Ti:_t.current,u=vs(e,u));var m=n.getDerivedStateFromProps;(h=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==p||g!==u)&&wg(e,o,r,u),br=!1,g=e.memoizedState,o.state=g,Bc(e,r,o,i);var v=e.memoizedState;l!==p||g!==v||zt.current||br?(typeof m=="function"&&(ch(e,n,m,r),v=e.memoizedState),(B=br||Dg(e,n,B,r,g,v,u)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,v,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,v,u)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=v),o.props=r,o.state=v,o.context=u,r=B):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),r=!1)}return dh(t,e,n,r,s,i)}function dh(t,e,n,r,i,s){pE(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return i&&fg(e,n,!1),ar(t,e,s);r=e.stateNode,AD.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=ws(e,t.child,null,s),e.child=ws(e,null,l,s)):Ft(t,e,l,s),e.memoizedState=r.state,i&&fg(e,n,!0),e.child}function fE(t){var e=t.stateNode;e.pendingContext?pg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&pg(t,e.context,!1),wd(t,e.containerInfo)}function Ag(t,e,n,r,i){return Ds(),Cd(i),e.flags|=256,Ft(t,e,n,r),e.child}var ph={dehydrated:null,treeContext:null,retryLane:0};function fh(t){return{baseLanes:t,cachePool:null,transitions:null}}function gE(t,e,n){var r=e.pendingProps,i=ze.current,s=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(i&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(i|=1),Pe(ze,i&1),t===null)return ah(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,s?(r=e.mode,s=e.child,o={mode:"hidden",children:o},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=$c(o,r,0,null),t=vi(t,r,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=fh(n),e.memoizedState=ph,t):Nd(e,o));if(i=t.memoizedState,i!==null&&(l=i.dehydrated,l!==null))return ND(t,e,o,r,l,i,n);if(s){s=r.fallback,o=e.mode,i=t.child,l=i.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&e.child!==i?(r=e.child,r.childLanes=0,r.pendingProps=u,e.deletions=null):(r=Vr(i,u),r.subtreeFlags=i.subtreeFlags&14680064),l!==null?s=Vr(l,s):(s=vi(s,o,n,null),s.flags|=2),s.return=e,r.return=e,r.sibling=s,e.child=r,r=s,s=e.child,o=t.child.memoizedState,o=o===null?fh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=ph,r}return s=t.child,t=s.sibling,r=Vr(s,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Nd(t,e){return e=$c({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function fl(t,e,n,r){return r!==null&&Cd(r),ws(e,t.child,null,n),t=Nd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function ND(t,e,n,r,i,s,o){if(n)return e.flags&256?(e.flags&=-257,r=uB(Error(q(422))),fl(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=r.fallback,i=e.mode,r=$c({mode:"visible",children:r.children},i,0,null),s=vi(s,i,o,null),s.flags|=2,r.return=e,s.return=e,r.sibling=s,e.child=r,e.mode&1&&ws(e,t.child,null,o),e.child.memoizedState=fh(o),e.memoizedState=ph,s);if(!(e.mode&1))return fl(t,e,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var l=r.dgst;return r=l,s=Error(q(419)),r=uB(s,r,void 0),fl(t,e,o,r)}if(l=(o&t.childLanes)!==0,Ht||l){if(r=dt,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==s.retryLane&&(s.retryLane=i,or(t,i),Tn(r,t,i,-1))}return jd(),r=uB(Error(q(421))),fl(t,e,o,r)}return i.data==="$?"?(e.flags|=128,e.child=t.child,e=JD.bind(null,t),i._reactRetry=e,null):(t=s.treeContext,nn=Pr(i.nextSibling),sn=e,Ge=!0,wn=null,t!==null&&(hn[dn++]=$n,hn[dn++]=Xn,hn[dn++]=Ii,$n=t.id,Xn=t.overflow,Ii=e),e=Nd(e,r.children),e.flags|=4096,e)}function Ng(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),lh(t.return,e,n)}function BB(t,e,n,r,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=i)}function mE(t,e,n){var r=e.pendingProps,i=r.revealOrder,s=r.tail;if(Ft(t,e,r.children,n),r=ze.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ng(t,n,e);else if(t.tag===19)Ng(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Pe(ze,r),!(e.mode&1))e.memoizedState=null;else switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&hc(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),BB(e,!1,i,n,s);break;case"backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&hc(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}BB(e,!0,n,null,s);break;case"together":BB(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ml(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ar(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Fi|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(q(153));if(e.child!==null){for(t=e.child,n=Vr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Vr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function RD(t,e,n){switch(e.tag){case 3:fE(e),Ds();break;case 5:U0(e);break;case 1:Jt(e.type)&&oc(e);break;case 4:wd(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,i=e.memoizedProps.value;Pe(cc,r._currentValue),r._currentValue=i;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Pe(ze,ze.current&1),e.flags|=128,null):n&e.child.childLanes?gE(t,e,n):(Pe(ze,ze.current&1),t=ar(t,e,n),t!==null?t.sibling:null);Pe(ze,ze.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return mE(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Pe(ze,ze.current),r)break;return null;case 22:case 23:return e.lanes=0,dE(t,e,n)}return ar(t,e,n)}var CE,gh,EE,yE;CE=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};gh=function(){};EE=function(t,e,n,r){var i=t.memoizedProps;if(i!==r){t=e.stateNode,mi(Mn.current);var s=null;switch(n){case"input":i=jB(t,i),r=jB(t,r),s=[];break;case"select":i=qe({},i,{value:void 0}),r=qe({},r,{value:void 0}),s=[];break;case"textarea":i=GB(t,i),r=GB(t,r),s=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=ic)}UB(n,r);var o;n=null;for(B in i)if(!r.hasOwnProperty(B)&&i.hasOwnProperty(B)&&i[B]!=null)if(B==="style"){var l=i[B];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(zo.hasOwnProperty(B)?s||(s=[]):(s=s||[]).push(B,null));for(B in r){var u=r[B];if(l=i!=null?i[B]:void 0,r.hasOwnProperty(B)&&u!==l&&(u!=null||l!=null))if(B==="style")if(l){for(o in l)!l.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&l[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(s||(s=[]),s.push(B,n)),n=u;else B==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(s=s||[]).push(B,u)):B==="children"?typeof u!="string"&&typeof u!="number"||(s=s||[]).push(B,""+u):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(zo.hasOwnProperty(B)?(u!=null&&B==="onScroll"&&Oe("scroll",t),s||l===u||(s=[])):(s=s||[]).push(B,u))}n&&(s=s||[]).push("style",n);var B=s;(e.updateQueue=B)&&(e.flags|=4)}};yE=function(t,e,n,r){n!==r&&(e.flags|=4)};function fo(t,e){if(!Ge)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function xt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function kD(t,e,n){var r=e.pendingProps;switch(md(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xt(e),null;case 1:return Jt(e.type)&&sc(),xt(e),null;case 3:return r=e.stateNode,bs(),Me(zt),Me(_t),_d(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(dl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,wn!==null&&(wh(wn),wn=null))),gh(t,e),xt(e),null;case 5:bd(e);var i=mi(na.current);if(n=e.type,t!==null&&e.stateNode!=null)EE(t,e,n,r,i),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(q(166));return xt(e),null}if(t=mi(Mn.current),dl(e)){r=e.stateNode,n=e.type;var s=e.memoizedProps;switch(r[Ln]=e,r[ea]=s,t=(e.mode&1)!==0,n){case"dialog":Oe("cancel",r),Oe("close",r);break;case"iframe":case"object":case"embed":Oe("load",r);break;case"video":case"audio":for(i=0;i<vo.length;i++)Oe(vo[i],r);break;case"source":Oe("error",r);break;case"img":case"image":case"link":Oe("error",r),Oe("load",r);break;case"details":Oe("toggle",r);break;case"input":Gf(r,s),Oe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},Oe("invalid",r);break;case"textarea":Uf(r,s),Oe("invalid",r)}UB(n,s),i=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?r.textContent!==l&&(s.suppressHydrationWarning!==!0&&hl(r.textContent,l,t),i=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&hl(r.textContent,l,t),i=["children",""+l]):zo.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&Oe("scroll",r)}switch(n){case"input":il(r),Hf(r,s,!0);break;case"textarea":il(r),zf(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=ic)}r=i,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=WC(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Ln]=e,t[ea]=r,CE(t,e,!1,!1),e.stateNode=t;e:{switch(o=zB(n,r),n){case"dialog":Oe("cancel",t),Oe("close",t),i=r;break;case"iframe":case"object":case"embed":Oe("load",t),i=r;break;case"video":case"audio":for(i=0;i<vo.length;i++)Oe(vo[i],t);i=r;break;case"source":Oe("error",t),i=r;break;case"img":case"image":case"link":Oe("error",t),Oe("load",t),i=r;break;case"details":Oe("toggle",t),i=r;break;case"input":Gf(t,r),i=jB(t,r),Oe("invalid",t);break;case"option":i=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},i=qe({},r,{value:void 0}),Oe("invalid",t);break;case"textarea":Uf(t,r),i=GB(t,r),Oe("invalid",t);break;default:i=r}UB(n,i),l=i;for(s in l)if(l.hasOwnProperty(s)){var u=l[s];s==="style"?$C(t,u):s==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&QC(t,u)):s==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Jo(t,u):typeof u=="number"&&Jo(t,""+u):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(zo.hasOwnProperty(s)?u!=null&&s==="onScroll"&&Oe("scroll",t):u!=null&&nd(t,s,u,o))}switch(n){case"input":il(t),Hf(t,r,!1);break;case"textarea":il(t),zf(t);break;case"option":r.value!=null&&t.setAttribute("value",""+zr(r.value));break;case"select":t.multiple=!!r.multiple,s=r.value,s!=null?Bs(t,!!r.multiple,s,!1):r.defaultValue!=null&&Bs(t,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(t.onclick=ic)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return xt(e),null;case 6:if(t&&e.stateNode!=null)yE(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(q(166));if(n=mi(na.current),mi(Mn.current),dl(e)){if(r=e.stateNode,n=e.memoizedProps,r[Ln]=e,(s=r.nodeValue!==n)&&(t=sn,t!==null))switch(t.tag){case 3:hl(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&hl(r.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ln]=e,e.stateNode=r}return xt(e),null;case 13:if(Me(ze),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ge&&nn!==null&&e.mode&1&&!(e.flags&128))j0(),Ds(),e.flags|=98560,s=!1;else if(s=dl(e),r!==null&&r.dehydrated!==null){if(t===null){if(!s)throw Error(q(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(q(317));s[Ln]=e}else Ds(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;xt(e),s=!1}else wn!==null&&(wh(wn),wn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||ze.current&1?at===0&&(at=3):jd())),e.updateQueue!==null&&(e.flags|=4),xt(e),null);case 4:return bs(),gh(t,e),t===null&&Xo(e.stateNode.containerInfo),xt(e),null;case 10:return xd(e.type._context),xt(e),null;case 17:return Jt(e.type)&&sc(),xt(e),null;case 19:if(Me(ze),s=e.memoizedState,s===null)return xt(e),null;if(r=(e.flags&128)!==0,o=s.rendering,o===null)if(r)fo(s,!1);else{if(at!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=hc(t),o!==null){for(e.flags|=128,fo(s,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)s=n,t=r,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Pe(ze,ze.current&1|2),e.child}t=t.sibling}s.tail!==null&&Qe()>Ts&&(e.flags|=128,r=!0,fo(s,!1),e.lanes=4194304)}else{if(!r)if(t=hc(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),fo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ge)return xt(e),null}else 2*Qe()-s.renderingStartTime>Ts&&n!==1073741824&&(e.flags|=128,r=!0,fo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Qe(),e.sibling=null,n=ze.current,Pe(ze,r?n&1|2:n&1),e):(xt(e),null);case 22:case 23:return Od(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?en&1073741824&&(xt(e),e.subtreeFlags&6&&(e.flags|=8192)):xt(e),null;case 24:return null;case 25:return null}throw Error(q(156,e.tag))}function PD(t,e){switch(md(e),e.tag){case 1:return Jt(e.type)&&sc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return bs(),Me(zt),Me(_t),_d(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return bd(e),null;case 13:if(Me(ze),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(q(340));Ds()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Me(ze),null;case 4:return bs(),null;case 10:return xd(e.type._context),null;case 22:case 23:return Od(),null;case 24:return null;default:return null}}var gl=!1,wt=!1,LD=typeof WeakSet=="function"?WeakSet:Set,re=null;function cs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){We(t,e,r)}else n.current=null}function mh(t,e,n){try{n()}catch(r){We(t,e,r)}}var Rg=!1;function OD(t,e){if(eh=tc,t=b0(),fd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,B=0,h=0,p=t,g=null;t:for(;;){for(var m;p!==n||i!==0&&p.nodeType!==3||(l=o+i),p!==s||r!==0&&p.nodeType!==3||(u=o+r),p.nodeType===3&&(o+=p.nodeValue.length),(m=p.firstChild)!==null;)g=p,p=m;for(;;){if(p===t)break t;if(g===n&&++B===i&&(l=o),g===s&&++h===r&&(u=o),(m=p.nextSibling)!==null)break;p=g,g=p.parentNode}p=m}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(th={focusedElem:t,selectionRange:n},tc=!1,re=e;re!==null;)if(e=re,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,re=t;else for(;re!==null;){e=re;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var F=v.memoizedProps,j=v.memoizedState,x=e.stateNode,D=x.getSnapshotBeforeUpdate(e.elementType===e.type?F:vn(e.type,F),j);x.__reactInternalSnapshotBeforeUpdate=D}break;case 3:var A=e.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(q(163))}}catch(O){We(e,e.return,O)}if(t=e.sibling,t!==null){t.return=e.return,re=t;break}re=e.return}return v=Rg,Rg=!1,v}function Ro(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&t)===t){var s=i.destroy;i.destroy=void 0,s!==void 0&&mh(e,n,s)}i=i.next}while(i!==r)}}function Qc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Ch(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function xE(t){var e=t.alternate;e!==null&&(t.alternate=null,xE(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ln],delete e[ea],delete e[ih],delete e[ED],delete e[yD])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function vE(t){return t.tag===5||t.tag===3||t.tag===4}function kg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||vE(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Eh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ic));else if(r!==4&&(t=t.child,t!==null))for(Eh(t,e,n),t=t.sibling;t!==null;)Eh(t,e,n),t=t.sibling}function yh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(yh(t,e,n),t=t.sibling;t!==null;)yh(t,e,n),t=t.sibling}var pt=null,Dn=!1;function yr(t,e,n){for(n=n.child;n!==null;)DE(t,e,n),n=n.sibling}function DE(t,e,n){if(Vn&&typeof Vn.onCommitFiberUnmount=="function")try{Vn.onCommitFiberUnmount(Gc,n)}catch{}switch(n.tag){case 5:wt||cs(n,e);case 6:var r=pt,i=Dn;pt=null,yr(t,e,n),pt=r,Dn=i,pt!==null&&(Dn?(t=pt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):pt.removeChild(n.stateNode));break;case 18:pt!==null&&(Dn?(t=pt,n=n.stateNode,t.nodeType===8?iB(t.parentNode,n):t.nodeType===1&&iB(t,n),Qo(t)):iB(pt,n.stateNode));break;case 4:r=pt,i=Dn,pt=n.stateNode.containerInfo,Dn=!0,yr(t,e,n),pt=r,Dn=i;break;case 0:case 11:case 14:case 15:if(!wt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var s=i,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&mh(n,e,o),i=i.next}while(i!==r)}yr(t,e,n);break;case 1:if(!wt&&(cs(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){We(n,e,l)}yr(t,e,n);break;case 21:yr(t,e,n);break;case 22:n.mode&1?(wt=(r=wt)||n.memoizedState!==null,yr(t,e,n),wt=r):yr(t,e,n);break;default:yr(t,e,n)}}function Pg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new LD),e.forEach(function(r){var i=qD.bind(null,t,r);n.has(r)||(n.add(r),r.then(i,i))})}}function xn(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var s=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:pt=l.stateNode,Dn=!1;break e;case 3:pt=l.stateNode.containerInfo,Dn=!0;break e;case 4:pt=l.stateNode.containerInfo,Dn=!0;break e}l=l.return}if(pt===null)throw Error(q(160));DE(s,o,i),pt=null,Dn=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(B){We(i,e,B)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)wE(e,t),e=e.sibling}function wE(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(xn(e,t),Rn(t),r&4){try{Ro(3,t,t.return),Qc(3,t)}catch(F){We(t,t.return,F)}try{Ro(5,t,t.return)}catch(F){We(t,t.return,F)}}break;case 1:xn(e,t),Rn(t),r&512&&n!==null&&cs(n,n.return);break;case 5:if(xn(e,t),Rn(t),r&512&&n!==null&&cs(n,n.return),t.flags&32){var i=t.stateNode;try{Jo(i,"")}catch(F){We(t,t.return,F)}}if(r&4&&(i=t.stateNode,i!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,l=t.type,u=t.updateQueue;if(t.updateQueue=null,u!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&qC(i,s),zB(l,o);var B=zB(l,s);for(o=0;o<u.length;o+=2){var h=u[o],p=u[o+1];h==="style"?$C(i,p):h==="dangerouslySetInnerHTML"?QC(i,p):h==="children"?Jo(i,p):nd(i,h,p,B)}switch(l){case"input":VB(i,s);break;case"textarea":KC(i,s);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Bs(i,!!s.multiple,m,!1):g!==!!s.multiple&&(s.defaultValue!=null?Bs(i,!!s.multiple,s.defaultValue,!0):Bs(i,!!s.multiple,s.multiple?[]:"",!1))}i[ea]=s}catch(F){We(t,t.return,F)}}break;case 6:if(xn(e,t),Rn(t),r&4){if(t.stateNode===null)throw Error(q(162));i=t.stateNode,s=t.memoizedProps;try{i.nodeValue=s}catch(F){We(t,t.return,F)}}break;case 3:if(xn(e,t),Rn(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Qo(e.containerInfo)}catch(F){We(t,t.return,F)}break;case 4:xn(e,t),Rn(t);break;case 13:xn(e,t),Rn(t),i=t.child,i.flags&8192&&(s=i.memoizedState!==null,i.stateNode.isHidden=s,!s||i.alternate!==null&&i.alternate.memoizedState!==null||(Pd=Qe())),r&4&&Pg(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(wt=(B=wt)||h,xn(e,t),wt=B):xn(e,t),Rn(t),r&8192){if(B=t.memoizedState!==null,(t.stateNode.isHidden=B)&&!h&&t.mode&1)for(re=t,h=t.child;h!==null;){for(p=re=h;re!==null;){switch(g=re,m=g.child,g.tag){case 0:case 11:case 14:case 15:Ro(4,g,g.return);break;case 1:cs(g,g.return);var v=g.stateNode;if(typeof v.componentWillUnmount=="function"){r=g,n=g.return;try{e=r,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(F){We(r,n,F)}}break;case 5:cs(g,g.return);break;case 22:if(g.memoizedState!==null){Og(p);continue}}m!==null?(m.return=g,re=m):Og(p)}h=h.sibling}e:for(h=null,p=t;;){if(p.tag===5){if(h===null){h=p;try{i=p.stateNode,B?(s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=p.stateNode,u=p.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,l.style.display=YC("display",o))}catch(F){We(t,t.return,F)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=B?"":p.memoizedProps}catch(F){We(t,t.return,F)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:xn(e,t),Rn(t),r&4&&Pg(t);break;case 21:break;default:xn(e,t),Rn(t)}}function Rn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(vE(n)){var r=n;break e}n=n.return}throw Error(q(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Jo(i,""),r.flags&=-33);var s=kg(t);yh(t,s,i);break;case 3:case 4:var o=r.stateNode.containerInfo,l=kg(t);Eh(t,l,o);break;default:throw Error(q(161))}}catch(u){We(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function jD(t,e,n){re=t,bE(t)}function bE(t,e,n){for(var r=(t.mode&1)!==0;re!==null;){var i=re,s=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||gl;if(!o){var l=i.alternate,u=l!==null&&l.memoizedState!==null||wt;l=gl;var B=wt;if(gl=o,(wt=u)&&!B)for(re=i;re!==null;)o=re,u=o.child,o.tag===22&&o.memoizedState!==null?jg(i):u!==null?(u.return=o,re=u):jg(i);for(;s!==null;)re=s,bE(s),s=s.sibling;re=i,gl=l,wt=B}Lg(t)}else i.subtreeFlags&8772&&s!==null?(s.return=i,re=s):Lg(t)}}function Lg(t){for(;re!==null;){var e=re;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:wt||Qc(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!wt)if(n===null)r.componentDidMount();else{var i=e.elementType===e.type?n.memoizedProps:vn(e.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&yg(e,s,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}yg(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var B=e.alternate;if(B!==null){var h=B.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&Qo(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(q(163))}wt||e.flags&512&&Ch(e)}catch(g){We(e,e.return,g)}}if(e===t){re=null;break}if(n=e.sibling,n!==null){n.return=e.return,re=n;break}re=e.return}}function Og(t){for(;re!==null;){var e=re;if(e===t){re=null;break}var n=e.sibling;if(n!==null){n.return=e.return,re=n;break}re=e.return}}function jg(t){for(;re!==null;){var e=re;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Qc(4,e)}catch(u){We(e,n,u)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var i=e.return;try{r.componentDidMount()}catch(u){We(e,i,u)}}var s=e.return;try{Ch(e)}catch(u){We(e,s,u)}break;case 5:var o=e.return;try{Ch(e)}catch(u){We(e,o,u)}}}catch(u){We(e,e.return,u)}if(e===t){re=null;break}var l=e.sibling;if(l!==null){l.return=e.return,re=l;break}re=e.return}}var VD=Math.ceil,fc=Br.ReactCurrentDispatcher,Rd=Br.ReactCurrentOwner,gn=Br.ReactCurrentBatchConfig,we=0,dt=null,Xe=null,gt=0,en=0,us=ni(0),at=0,oa=null,Fi=0,Yc=0,kd=0,ko=null,Mt=null,Pd=0,Ts=1/0,Wn=null,gc=!1,xh=null,Or=null,ml=!1,Fr=null,mc=0,Po=0,vh=null,Gl=-1,Hl=0;function Nt(){return we&6?Qe():Gl!==-1?Gl:Gl=Qe()}function jr(t){return t.mode&1?we&2&&gt!==0?gt&-gt:vD.transition!==null?(Hl===0&&(Hl=c0()),Hl):(t=Se,t!==0||(t=window.event,t=t===void 0?16:g0(t.type)),t):1}function Tn(t,e,n,r){if(50<Po)throw Po=0,vh=null,Error(q(185));Sa(t,n,r),(!(we&2)||t!==dt)&&(t===dt&&(!(we&2)&&(Yc|=n),at===4&&Tr(t,gt)),qt(t,r),n===1&&we===0&&!(e.mode&1)&&(Ts=Qe()+500,qc&&ri()))}function qt(t,e){var n=t.callbackNode;v1(t,e);var r=ec(t,t===dt?gt:0);if(r===0)n!==null&&Kf(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&Kf(n),e===1)t.tag===0?xD(Vg.bind(null,t)):P0(Vg.bind(null,t)),mD(function(){!(we&6)&&ri()}),n=null;else{switch(u0(r)){case 1:n=ad;break;case 4:n=a0;break;case 16:n=Zl;break;case 536870912:n=l0;break;default:n=Zl}n=RE(n,_E.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function _E(t,e){if(Gl=-1,Hl=0,we&6)throw Error(q(327));var n=t.callbackNode;if(gs()&&t.callbackNode!==n)return null;var r=ec(t,t===dt?gt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=Cc(t,r);else{e=r;var i=we;we|=2;var s=IE();(dt!==t||gt!==e)&&(Wn=null,Ts=Qe()+500,xi(t,e));do try{HD();break}catch(l){TE(t,l)}while(!0);yd(),fc.current=s,we=i,Xe!==null?e=0:(dt=null,gt=0,e=at)}if(e!==0){if(e===2&&(i=QB(t),i!==0&&(r=i,e=Dh(t,i))),e===1)throw n=oa,xi(t,0),Tr(t,r),qt(t,Qe()),n;if(e===6)Tr(t,r);else{if(i=t.current.alternate,!(r&30)&&!MD(i)&&(e=Cc(t,r),e===2&&(s=QB(t),s!==0&&(r=s,e=Dh(t,s))),e===1))throw n=oa,xi(t,0),Tr(t,r),qt(t,Qe()),n;switch(t.finishedWork=i,t.finishedLanes=r,e){case 0:case 1:throw Error(q(345));case 2:Bi(t,Mt,Wn);break;case 3:if(Tr(t,r),(r&130023424)===r&&(e=Pd+500-Qe(),10<e)){if(ec(t,0)!==0)break;if(i=t.suspendedLanes,(i&r)!==r){Nt(),t.pingedLanes|=t.suspendedLanes&i;break}t.timeoutHandle=rh(Bi.bind(null,t,Mt,Wn),e);break}Bi(t,Mt,Wn);break;case 4:if(Tr(t,r),(r&4194240)===r)break;for(e=t.eventTimes,i=-1;0<r;){var o=31-_n(r);s=1<<o,o=e[o],o>i&&(i=o),r&=~s}if(r=i,r=Qe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*VD(r/1960))-r,10<r){t.timeoutHandle=rh(Bi.bind(null,t,Mt,Wn),r);break}Bi(t,Mt,Wn);break;case 5:Bi(t,Mt,Wn);break;default:throw Error(q(329))}}}return qt(t,Qe()),t.callbackNode===n?_E.bind(null,t):null}function Dh(t,e){var n=ko;return t.current.memoizedState.isDehydrated&&(xi(t,e).flags|=256),t=Cc(t,e),t!==2&&(e=Mt,Mt=n,e!==null&&wh(e)),t}function wh(t){Mt===null?Mt=t:Mt.push.apply(Mt,t)}function MD(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],s=i.getSnapshot;i=i.value;try{if(!In(s(),i))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tr(t,e){for(e&=~kd,e&=~Yc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-_n(e),r=1<<n;t[n]=-1,e&=~r}}function Vg(t){if(we&6)throw Error(q(327));gs();var e=ec(t,0);if(!(e&1))return qt(t,Qe()),null;var n=Cc(t,e);if(t.tag!==0&&n===2){var r=QB(t);r!==0&&(e=r,n=Dh(t,r))}if(n===1)throw n=oa,xi(t,0),Tr(t,e),qt(t,Qe()),n;if(n===6)throw Error(q(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Bi(t,Mt,Wn),qt(t,Qe()),null}function Ld(t,e){var n=we;we|=1;try{return t(e)}finally{we=n,we===0&&(Ts=Qe()+500,qc&&ri())}}function Ai(t){Fr!==null&&Fr.tag===0&&!(we&6)&&gs();var e=we;we|=1;var n=gn.transition,r=Se;try{if(gn.transition=null,Se=1,t)return t()}finally{Se=r,gn.transition=n,we=e,!(we&6)&&ri()}}function Od(){en=us.current,Me(us)}function xi(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,gD(n)),Xe!==null)for(n=Xe.return;n!==null;){var r=n;switch(md(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&sc();break;case 3:bs(),Me(zt),Me(_t),_d();break;case 5:bd(r);break;case 4:bs();break;case 13:Me(ze);break;case 19:Me(ze);break;case 10:xd(r.type._context);break;case 22:case 23:Od()}n=n.return}if(dt=t,Xe=t=Vr(t.current,null),gt=en=e,at=0,oa=null,kd=Yc=Fi=0,Mt=ko=null,gi!==null){for(e=0;e<gi.length;e++)if(n=gi[e],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,s=n.pending;if(s!==null){var o=s.next;s.next=i,r.next=o}n.pending=r}gi=null}return t}function TE(t,e){do{var n=Xe;try{if(yd(),jl.current=pc,dc){for(var r=Je.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}dc=!1}if(Si=0,Bt=it=Je=null,No=!1,ra=0,Rd.current=null,n===null||n.return===null){at=1,oa=e,Xe=null;break}e:{var s=t,o=n.return,l=n,u=e;if(e=gt,l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var B=u,h=l,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var g=h.alternate;g?(h.updateQueue=g.updateQueue,h.memoizedState=g.memoizedState,h.lanes=g.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=_g(o);if(m!==null){m.flags&=-257,Tg(m,o,l,s,e),m.mode&1&&bg(s,B,e),e=m,u=B;var v=e.updateQueue;if(v===null){var F=new Set;F.add(u),e.updateQueue=F}else v.add(u);break e}else{if(!(e&1)){bg(s,B,e),jd();break e}u=Error(q(426))}}else if(Ge&&l.mode&1){var j=_g(o);if(j!==null){!(j.flags&65536)&&(j.flags|=256),Tg(j,o,l,s,e),Cd(_s(u,l));break e}}s=u=_s(u,l),at!==4&&(at=2),ko===null?ko=[s]:ko.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var x=uE(s,u,e);Eg(s,x);break e;case 1:l=u;var D=s.type,A=s.stateNode;if(!(s.flags&128)&&(typeof D.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(Or===null||!Or.has(A)))){s.flags|=65536,e&=-e,s.lanes|=e;var O=BE(s,l,e);Eg(s,O);break e}}s=s.return}while(s!==null)}FE(n)}catch(K){e=K,Xe===n&&n!==null&&(Xe=n=n.return);continue}break}while(!0)}function IE(){var t=fc.current;return fc.current=pc,t===null?pc:t}function jd(){(at===0||at===3||at===2)&&(at=4),dt===null||!(Fi&268435455)&&!(Yc&268435455)||Tr(dt,gt)}function Cc(t,e){var n=we;we|=2;var r=IE();(dt!==t||gt!==e)&&(Wn=null,xi(t,e));do try{GD();break}catch(i){TE(t,i)}while(!0);if(yd(),we=n,fc.current=r,Xe!==null)throw Error(q(261));return dt=null,gt=0,at}function GD(){for(;Xe!==null;)SE(Xe)}function HD(){for(;Xe!==null&&!d1();)SE(Xe)}function SE(t){var e=NE(t.alternate,t,en);t.memoizedProps=t.pendingProps,e===null?FE(t):Xe=e,Rd.current=null}function FE(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=PD(n,e),n!==null){n.flags&=32767,Xe=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{at=6,Xe=null;return}}else if(n=kD(n,e,en),n!==null){Xe=n;return}if(e=e.sibling,e!==null){Xe=e;return}Xe=e=t}while(e!==null);at===0&&(at=5)}function Bi(t,e,n){var r=Se,i=gn.transition;try{gn.transition=null,Se=1,UD(t,e,n,r)}finally{gn.transition=i,Se=r}return null}function UD(t,e,n,r){do gs();while(Fr!==null);if(we&6)throw Error(q(327));n=t.finishedWork;var i=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(q(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(D1(t,s),t===dt&&(Xe=dt=null,gt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ml||(ml=!0,RE(Zl,function(){return gs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=gn.transition,gn.transition=null;var o=Se;Se=1;var l=we;we|=4,Rd.current=null,OD(t,n),wE(n,t),cD(th),tc=!!eh,th=eh=null,t.current=n,jD(n),p1(),we=l,Se=o,gn.transition=s}else t.current=n;if(ml&&(ml=!1,Fr=t,mc=i),s=t.pendingLanes,s===0&&(Or=null),m1(n.stateNode),qt(t,Qe()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)i=e[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(gc)throw gc=!1,t=xh,xh=null,t;return mc&1&&t.tag!==0&&gs(),s=t.pendingLanes,s&1?t===vh?Po++:(Po=0,vh=t):Po=0,ri(),null}function gs(){if(Fr!==null){var t=u0(mc),e=gn.transition,n=Se;try{if(gn.transition=null,Se=16>t?16:t,Fr===null)var r=!1;else{if(t=Fr,Fr=null,mc=0,we&6)throw Error(q(331));var i=we;for(we|=4,re=t.current;re!==null;){var s=re,o=s.child;if(re.flags&16){var l=s.deletions;if(l!==null){for(var u=0;u<l.length;u++){var B=l[u];for(re=B;re!==null;){var h=re;switch(h.tag){case 0:case 11:case 15:Ro(8,h,s)}var p=h.child;if(p!==null)p.return=h,re=p;else for(;re!==null;){h=re;var g=h.sibling,m=h.return;if(xE(h),h===B){re=null;break}if(g!==null){g.return=m,re=g;break}re=m}}}var v=s.alternate;if(v!==null){var F=v.child;if(F!==null){v.child=null;do{var j=F.sibling;F.sibling=null,F=j}while(F!==null)}}re=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,re=o;else e:for(;re!==null;){if(s=re,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ro(9,s,s.return)}var x=s.sibling;if(x!==null){x.return=s.return,re=x;break e}re=s.return}}var D=t.current;for(re=D;re!==null;){o=re;var A=o.child;if(o.subtreeFlags&2064&&A!==null)A.return=o,re=A;else e:for(o=D;re!==null;){if(l=re,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:Qc(9,l)}}catch(K){We(l,l.return,K)}if(l===o){re=null;break e}var O=l.sibling;if(O!==null){O.return=l.return,re=O;break e}re=l.return}}if(we=i,ri(),Vn&&typeof Vn.onPostCommitFiberRoot=="function")try{Vn.onPostCommitFiberRoot(Gc,t)}catch{}r=!0}return r}finally{Se=n,gn.transition=e}}return!1}function Mg(t,e,n){e=_s(n,e),e=uE(t,e,1),t=Lr(t,e,1),e=Nt(),t!==null&&(Sa(t,1,e),qt(t,e))}function We(t,e,n){if(t.tag===3)Mg(t,t,n);else for(;e!==null;){if(e.tag===3){Mg(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Or===null||!Or.has(r))){t=_s(n,t),t=BE(e,t,1),e=Lr(e,t,1),t=Nt(),e!==null&&(Sa(e,1,t),qt(e,t));break}}e=e.return}}function zD(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=Nt(),t.pingedLanes|=t.suspendedLanes&n,dt===t&&(gt&n)===n&&(at===4||at===3&&(gt&130023424)===gt&&500>Qe()-Pd?xi(t,0):kd|=n),qt(t,e)}function AE(t,e){e===0&&(t.mode&1?(e=al,al<<=1,!(al&130023424)&&(al=4194304)):e=1);var n=Nt();t=or(t,e),t!==null&&(Sa(t,e,n),qt(t,n))}function JD(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),AE(t,n)}function qD(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(q(314))}r!==null&&r.delete(e),AE(t,n)}var NE;NE=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||zt.current)Ht=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Ht=!1,RD(t,e,n);Ht=!!(t.flags&131072)}else Ht=!1,Ge&&e.flags&1048576&&L0(e,lc,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Ml(t,e),t=e.pendingProps;var i=vs(e,_t.current);fs(e,n),i=Id(null,e,r,t,i,n);var s=Sd();return e.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Jt(r)?(s=!0,oc(e)):s=!1,e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Dd(e),i.updater=Wc,e.stateNode=i,i._reactInternals=e,uh(e,r,t,n),e=dh(null,e,r,!0,s,n)):(e.tag=0,Ge&&s&&gd(e),Ft(null,e,i,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Ml(t,e),t=e.pendingProps,i=r._init,r=i(r._payload),e.type=r,i=e.tag=WD(r),t=vn(r,t),i){case 0:e=hh(null,e,r,t,n);break e;case 1:e=Fg(null,e,r,t,n);break e;case 11:e=Ig(null,e,r,t,n);break e;case 14:e=Sg(null,e,r,vn(r.type,t),n);break e}throw Error(q(306,r,""))}return e;case 0:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:vn(r,i),hh(t,e,r,i,n);case 1:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:vn(r,i),Fg(t,e,r,i,n);case 3:e:{if(fE(e),t===null)throw Error(q(387));r=e.pendingProps,s=e.memoizedState,i=s.element,H0(t,e),Bc(e,r,null,n);var o=e.memoizedState;if(r=o.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){i=_s(Error(q(423)),e),e=Ag(t,e,r,n,i);break e}else if(r!==i){i=_s(Error(q(424)),e),e=Ag(t,e,r,n,i);break e}else for(nn=Pr(e.stateNode.containerInfo.firstChild),sn=e,Ge=!0,wn=null,n=M0(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ds(),r===i){e=ar(t,e,n);break e}Ft(t,e,r,n)}e=e.child}return e;case 5:return U0(e),t===null&&ah(e),r=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,o=i.children,nh(r,i)?o=null:s!==null&&nh(r,s)&&(e.flags|=32),pE(t,e),Ft(t,e,o,n),e.child;case 6:return t===null&&ah(e),null;case 13:return gE(t,e,n);case 4:return wd(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=ws(e,null,r,n):Ft(t,e,r,n),e.child;case 11:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:vn(r,i),Ig(t,e,r,i,n);case 7:return Ft(t,e,e.pendingProps,n),e.child;case 8:return Ft(t,e,e.pendingProps.children,n),e.child;case 12:return Ft(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,i=e.pendingProps,s=e.memoizedProps,o=i.value,Pe(cc,r._currentValue),r._currentValue=o,s!==null)if(In(s.value,o)){if(s.children===i.children&&!zt.current){e=ar(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var u=l.firstContext;u!==null;){if(u.context===r){if(s.tag===1){u=tr(-1,n&-n),u.tag=2;var B=s.updateQueue;if(B!==null){B=B.shared;var h=B.pending;h===null?u.next=u:(u.next=h.next,h.next=u),B.pending=u}}s.lanes|=n,u=s.alternate,u!==null&&(u.lanes|=n),lh(s.return,n,e),l.lanes|=n;break}u=u.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(q(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),lh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Ft(t,e,i.children,n),e=e.child}return e;case 9:return i=e.type,r=e.pendingProps.children,fs(e,n),i=mn(i),r=r(i),e.flags|=1,Ft(t,e,r,n),e.child;case 14:return r=e.type,i=vn(r,e.pendingProps),i=vn(r.type,i),Sg(t,e,r,i,n);case 15:return hE(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:vn(r,i),Ml(t,e),e.tag=1,Jt(r)?(t=!0,oc(e)):t=!1,fs(e,n),cE(e,r,i),uh(e,r,i,n),dh(null,e,r,!0,t,n);case 19:return mE(t,e,n);case 22:return dE(t,e,n)}throw Error(q(156,e.tag))};function RE(t,e){return o0(t,e)}function KD(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fn(t,e,n,r){return new KD(t,e,n,r)}function Vd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function WD(t){if(typeof t=="function")return Vd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===id)return 11;if(t===sd)return 14}return 2}function Vr(t,e){var n=t.alternate;return n===null?(n=fn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Ul(t,e,n,r,i,s){var o=2;if(r=t,typeof t=="function")Vd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case es:return vi(n.children,i,s,e);case rd:o=8,i|=8;break;case kB:return t=fn(12,n,e,i|2),t.elementType=kB,t.lanes=s,t;case PB:return t=fn(13,n,e,i),t.elementType=PB,t.lanes=s,t;case LB:return t=fn(19,n,e,i),t.elementType=LB,t.lanes=s,t;case UC:return $c(n,i,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case GC:o=10;break e;case HC:o=9;break e;case id:o=11;break e;case sd:o=14;break e;case wr:o=16,r=null;break e}throw Error(q(130,t==null?t:typeof t,""))}return e=fn(o,n,e,i),e.elementType=t,e.type=r,e.lanes=s,e}function vi(t,e,n,r){return t=fn(7,t,r,e),t.lanes=n,t}function $c(t,e,n,r){return t=fn(22,t,r,e),t.elementType=UC,t.lanes=n,t.stateNode={isHidden:!1},t}function hB(t,e,n){return t=fn(6,t,null,e),t.lanes=n,t}function dB(t,e,n){return e=fn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function QD(t,e,n,r,i){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ku(0),this.expirationTimes=Ku(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ku(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Md(t,e,n,r,i,s,o,l,u){return t=new QD(t,e,n,l,u),e===1?(e=1,s===!0&&(e|=8)):e=0,s=fn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dd(s),t}function YD(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zi,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function kE(t){if(!t)return Jr;t=t._reactInternals;e:{if(Pi(t)!==t||t.tag!==1)throw Error(q(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Jt(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(q(171))}if(t.tag===1){var n=t.type;if(Jt(n))return k0(t,n,e)}return e}function PE(t,e,n,r,i,s,o,l,u){return t=Md(n,r,!0,t,i,s,o,l,u),t.context=kE(null),n=t.current,r=Nt(),i=jr(n),s=tr(r,i),s.callback=e??null,Lr(n,s,i),t.current.lanes=i,Sa(t,i,r),qt(t,r),t}function Xc(t,e,n,r){var i=e.current,s=Nt(),o=jr(i);return n=kE(n),e.context===null?e.context=n:e.pendingContext=n,e=tr(s,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Lr(i,e,o),t!==null&&(Tn(t,i,o,s),Ol(t,i,o)),o}function Ec(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Gg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Gd(t,e){Gg(t,e),(t=t.alternate)&&Gg(t,e)}function $D(){return null}var LE=typeof reportError=="function"?reportError:function(t){console.error(t)};function Hd(t){this._internalRoot=t}Zc.prototype.render=Hd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(q(409));Xc(t,e,null,null)};Zc.prototype.unmount=Hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ai(function(){Xc(null,t,null,null)}),e[sr]=null}};function Zc(t){this._internalRoot=t}Zc.prototype.unstable_scheduleHydration=function(t){if(t){var e=d0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<_r.length&&e!==0&&e<_r[n].priority;n++);_r.splice(n,0,t),n===0&&f0(t)}};function Ud(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function eu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Hg(){}function XD(t,e,n,r,i){if(i){if(typeof r=="function"){var s=r;r=function(){var B=Ec(o);s.call(B)}}var o=PE(e,r,t,0,null,!1,!1,"",Hg);return t._reactRootContainer=o,t[sr]=o.current,Xo(t.nodeType===8?t.parentNode:t),Ai(),o}for(;i=t.lastChild;)t.removeChild(i);if(typeof r=="function"){var l=r;r=function(){var B=Ec(u);l.call(B)}}var u=Md(t,0,!1,null,null,!1,!1,"",Hg);return t._reactRootContainer=u,t[sr]=u.current,Xo(t.nodeType===8?t.parentNode:t),Ai(function(){Xc(e,u,n,r)}),u}function tu(t,e,n,r,i){var s=n._reactRootContainer;if(s){var o=s;if(typeof i=="function"){var l=i;i=function(){var u=Ec(o);l.call(u)}}Xc(e,o,t,i)}else o=XD(n,e,t,i,r);return Ec(o)}B0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=xo(e.pendingLanes);n!==0&&(ld(e,n|1),qt(e,Qe()),!(we&6)&&(Ts=Qe()+500,ri()))}break;case 13:Ai(function(){var r=or(t,1);if(r!==null){var i=Nt();Tn(r,t,1,i)}}),Gd(t,1)}};cd=function(t){if(t.tag===13){var e=or(t,134217728);if(e!==null){var n=Nt();Tn(e,t,134217728,n)}Gd(t,134217728)}};h0=function(t){if(t.tag===13){var e=jr(t),n=or(t,e);if(n!==null){var r=Nt();Tn(n,t,e,r)}Gd(t,e)}};d0=function(){return Se};p0=function(t,e){var n=Se;try{return Se=t,e()}finally{Se=n}};qB=function(t,e,n){switch(e){case"input":if(VB(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var i=Jc(r);if(!i)throw Error(q(90));JC(r),VB(r,i)}}}break;case"textarea":KC(t,n);break;case"select":e=n.value,e!=null&&Bs(t,!!n.multiple,e,!1)}};e0=Ld;t0=Ai;var ZD={usingClientEntryPoint:!1,Events:[Aa,is,Jc,XC,ZC,Ld]},go={findFiberByHostInstance:fi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ew={bundleType:go.bundleType,version:go.version,rendererPackageName:go.rendererPackageName,rendererConfig:go.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Br.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=i0(t),t===null?null:t.stateNode},findFiberByHostInstance:go.findFiberByHostInstance||$D,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cl.isDisabled&&Cl.supportsFiber)try{Gc=Cl.inject(ew),Vn=Cl}catch{}}ln.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ZD;ln.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ud(e))throw Error(q(200));return YD(t,e,null,n)};ln.createRoot=function(t,e){if(!Ud(t))throw Error(q(299));var n=!1,r="",i=LE;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=Md(t,1,!1,null,null,n,!1,r,i),t[sr]=e.current,Xo(t.nodeType===8?t.parentNode:t),new Hd(e)};ln.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(q(188)):(t=Object.keys(t).join(","),Error(q(268,t)));return t=i0(e),t=t===null?null:t.stateNode,t};ln.flushSync=function(t){return Ai(t)};ln.hydrate=function(t,e,n){if(!eu(e))throw Error(q(200));return tu(null,t,e,!0,n)};ln.hydrateRoot=function(t,e,n){if(!Ud(t))throw Error(q(405));var r=n!=null&&n.hydratedSources||null,i=!1,s="",o=LE;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=PE(e,null,t,1,n??null,i,!1,s,o),t[sr]=e.current,Xo(t),r)for(t=0;t<r.length;t++)n=r[t],i=n._getVersion,i=i(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,i]:e.mutableSourceEagerHydrationData.push(n,i);return new Zc(e)};ln.render=function(t,e,n){if(!eu(e))throw Error(q(200));return tu(null,t,e,!1,n)};ln.unmountComponentAtNode=function(t){if(!eu(t))throw Error(q(40));return t._reactRootContainer?(Ai(function(){tu(null,null,t,!1,function(){t._reactRootContainer=null,t[sr]=null})}),!0):!1};ln.unstable_batchedUpdates=Ld;ln.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!eu(n))throw Error(q(200));if(t==null||t._reactInternals===void 0)throw Error(q(38));return tu(t,e,n,!1,r)};ln.version="18.3.1-next-f1338f8080-20240426";function OE(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(OE)}catch(t){console.error(t)}}OE(),OC.exports=ln;var tw=OC.exports,Ug=tw;NB.createRoot=Ug.createRoot,NB.hydrateRoot=Ug.hydrateRoot;const nw=()=>{};var zg={};/**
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
 */const jE=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},rw=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const i=t[n++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=t[n++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=t[n++],o=t[n++],l=t[n++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{const s=t[n++],o=t[n++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},VE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<t.length;i+=3){const s=t[i],o=i+1<t.length,l=o?t[i+1]:0,u=i+2<t.length,B=u?t[i+2]:0,h=s>>2,p=(s&3)<<4|l>>4;let g=(l&15)<<2|B>>6,m=B&63;u||(m=64,o||(g=64)),r.push(n[h],n[p],n[g],n[m])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(jE(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):rw(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<t.length;){const s=n[t.charAt(i++)],l=i<t.length?n[t.charAt(i)]:0;++i;const B=i<t.length?n[t.charAt(i)]:64;++i;const p=i<t.length?n[t.charAt(i)]:64;if(++i,s==null||l==null||B==null||p==null)throw new iw;const g=s<<2|l>>4;if(r.push(g),B!==64){const m=l<<4&240|B>>2;if(r.push(m),p!==64){const v=B<<6&192|p;r.push(v)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class iw extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const sw=function(t){const e=jE(t);return VE.encodeByteArray(e,!0)},yc=function(t){return sw(t).replace(/\./g,"")},ow=function(t){try{return VE.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function aw(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const lw=()=>aw().__FIREBASE_DEFAULTS__,cw=()=>{if(typeof process>"u"||typeof zg>"u")return;const t=zg.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},uw=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&ow(t[1]);return e&&JSON.parse(e)},zd=()=>{try{return nw()||lw()||cw()||uw()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Bw=t=>{var e,n;return(n=(e=zd())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},hw=t=>{const e=Bw(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},ME=()=>{var t;return(t=zd())==null?void 0:t.config};/**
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
 */class dw{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function pw(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",i=t.iat||0,s=t.sub||t.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...t};return[yc(JSON.stringify(n)),yc(JSON.stringify(o)),""].join(".")}/**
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
 */function fw(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function gw(){var e;const t=(e=zd())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function mw(){return!gw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Cw(){try{return typeof indexedDB=="object"}catch{return!1}}function Ew(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var s;e(((s=i.error)==null?void 0:s.message)||"")}}catch(n){e(n)}})}/**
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
 */const yw="FirebaseError";class js extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=yw,Object.setPrototypeOf(this,js.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,GE.prototype.create)}}class GE{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?xw(s,r):"Error",l=`${this.serviceName}: ${o} (${i}).`;return new js(i,l,r)}}function xw(t,e){try{let n=0,r="";for(;n<t.length;){const i=t.indexOf("{$",n);if(i===-1){r+=t.substring(n);break}const s=t.indexOf("}",i+2);if(s===-1){r+=t.substring(n);break}const o=t.substring(i+2,s),l=e[o];r+=t.substring(n,i)+(l!=null?String(l):`<${o}?>`),n=s+1}return r}catch{return t}}function xc(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const i of n){if(!r.includes(i))return!1;const s=t[i],o=e[i];if(Jg(s)&&Jg(o)){if(!xc(s,o))return!1}else if(s!==o)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function Jg(t){return t!==null&&typeof t=="object"}/**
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
 */function HE(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function vw(t){return(await fetch(t,{credentials:"include"})).ok}class la{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */class Dw{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new dw;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(bw(e))try{this.getOrInitializeService({instanceIdentifier:hi})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=hi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=hi){return this.instances.has(e)}getOptions(e=hi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[s,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);r===l&&o.resolve(i)}return i}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);const s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ww(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=hi){return this.component?this.component.multipleInstances?e:hi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ww(t){return t===hi?void 0:t}function bw(t){return t.instantiationMode==="EAGER"}/**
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
 */class _w{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new Dw(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var ve;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(ve||(ve={}));const Tw={debug:ve.DEBUG,verbose:ve.VERBOSE,info:ve.INFO,warn:ve.WARN,error:ve.ERROR,silent:ve.SILENT},Iw=ve.INFO,Sw={[ve.DEBUG]:"log",[ve.VERBOSE]:"log",[ve.INFO]:"info",[ve.WARN]:"warn",[ve.ERROR]:"error"},Fw=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),i=Sw[e];if(i)console[i](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class UE{constructor(e){this.name=e,this._logLevel=Iw,this._logHandler=Fw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ve))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Tw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ve.DEBUG,...e),this._logHandler(this,ve.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ve.VERBOSE,...e),this._logHandler(this,ve.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ve.INFO,...e),this._logHandler(this,ve.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ve.WARN,...e),this._logHandler(this,ve.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ve.ERROR,...e),this._logHandler(this,ve.ERROR,...e)}}const Aw=(t,e)=>e.some(n=>t instanceof n);let qg,Kg;function Nw(){return qg||(qg=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Rw(){return Kg||(Kg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const zE=new WeakMap,bh=new WeakMap,JE=new WeakMap,pB=new WeakMap,Jd=new WeakMap;function kw(t){const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("success",s),t.removeEventListener("error",o)},s=()=>{n(Mr(t.result)),i()},o=()=>{r(t.error),i()};t.addEventListener("success",s),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&zE.set(n,t)}).catch(()=>{}),Jd.set(e,t),e}function Pw(t){if(bh.has(t))return;const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("complete",s),t.removeEventListener("error",o),t.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",s),t.addEventListener("error",o),t.addEventListener("abort",o)});bh.set(t,e)}let _h={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return bh.get(t);if(e==="objectStoreNames")return t.objectStoreNames||JE.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Mr(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Lw(t){_h=t(_h)}function Ow(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(fB(this),e,...n);return JE.set(r,e.sort?e.sort():[e]),Mr(r)}:Rw().includes(t)?function(...e){return t.apply(fB(this),e),Mr(zE.get(this))}:function(...e){return Mr(t.apply(fB(this),e))}}function jw(t){return typeof t=="function"?Ow(t):(t instanceof IDBTransaction&&Pw(t),Aw(t,Nw())?new Proxy(t,_h):t)}function Mr(t){if(t instanceof IDBRequest)return kw(t);if(pB.has(t))return pB.get(t);const e=jw(t);return e!==t&&(pB.set(t,e),Jd.set(e,t)),e}const fB=t=>Jd.get(t);function Vw(t,e,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){const o=indexedDB.open(t,e),l=Mr(o);return r&&o.addEventListener("upgradeneeded",u=>{r(Mr(o.result),u.oldVersion,u.newVersion,Mr(o.transaction),u)}),n&&o.addEventListener("blocked",u=>n(u.oldVersion,u.newVersion,u)),l.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",B=>i(B.oldVersion,B.newVersion,B))}).catch(()=>{}),l}const Mw=["get","getKey","getAll","getAllKeys","count"],Gw=["put","add","delete","clear"],gB=new Map;function Wg(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(gB.get(e))return gB.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,i=Gw.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Mw.includes(n)))return;const s=async function(o,...l){const u=this.transaction(o,i?"readwrite":"readonly");let B=u.store;return r&&(B=B.index(l.shift())),(await Promise.all([B[n](...l),i&&u.done]))[0]};return gB.set(e,s),s}Lw(t=>({...t,get:(e,n,r)=>Wg(e,n)||t.get(e,n,r),has:(e,n)=>!!Wg(e,n)||t.has(e,n)}));/**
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
 */class Hw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Uw(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function Uw(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Th="@firebase/app",Qg="0.16.2";/**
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
 */const lr=new UE("@firebase/app"),zw="@firebase/app-compat",Jw="@firebase/analytics-compat",qw="@firebase/analytics",Kw="@firebase/app-check-compat",Ww="@firebase/app-check",Qw="@firebase/auth",Yw="@firebase/auth-compat",$w="@firebase/database",Xw="@firebase/data-connect",Zw="@firebase/database-compat",eb="@firebase/functions",tb="@firebase/functions-compat",nb="@firebase/installations",rb="@firebase/installations-compat",ib="@firebase/messaging",sb="@firebase/messaging-compat",ob="@firebase/performance",ab="@firebase/performance-compat",lb="@firebase/remote-config",cb="@firebase/remote-config-compat",ub="@firebase/storage",Bb="@firebase/storage-compat",hb="@firebase/firestore",db="@firebase/ai",pb="@firebase/firestore-compat",fb="firebase",gb="12.19.0";/**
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
 */const Ih="[DEFAULT]",mb={[Th]:"fire-core",[zw]:"fire-core-compat",[qw]:"fire-analytics",[Jw]:"fire-analytics-compat",[Ww]:"fire-app-check",[Kw]:"fire-app-check-compat",[Qw]:"fire-auth",[Yw]:"fire-auth-compat",[$w]:"fire-rtdb",[Xw]:"fire-data-connect",[Zw]:"fire-rtdb-compat",[eb]:"fire-fn",[tb]:"fire-fn-compat",[nb]:"fire-iid",[rb]:"fire-iid-compat",[ib]:"fire-fcm",[sb]:"fire-fcm-compat",[ob]:"fire-perf",[ab]:"fire-perf-compat",[lb]:"fire-rc",[cb]:"fire-rc-compat",[ub]:"fire-gcs",[Bb]:"fire-gcs-compat",[hb]:"fire-fst",[pb]:"fire-fst-compat",[db]:"fire-vertex","fire-js":"fire-js",[fb]:"fire-js-all"};/**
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
 */const vc=new Map,Cb=new Map,Sh=new Map;function Yg(t,e){try{t.container.addComponent(e)}catch(n){lr.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Dc(t){const e=t.name;if(Sh.has(e))return lr.debug(`There were multiple attempts to register component ${e}.`),!1;Sh.set(e,t);for(const n of vc.values())Yg(n,t);for(const n of Cb.values())Yg(n,t);return!0}function Eb(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function yb(t){return t==null?!1:t.settings!==void 0}/**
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
 */const xb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Zn=new GE("app","Firebase",xb);/**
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
 */class vb{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new la("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Zn.create("app-deleted",{appName:this._name})}}/**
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
 */const Db=gb;function qE(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:Ih,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw Zn.create("bad-app-name",{appName:String(i)});if(n||(n=ME()),!n)throw Zn.create("no-options");const s=vc.get(i);if(s)if(xc(n,s.options)){if(xc(r,s.config))return s;throw Zn.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(s.config),newValue:JSON.stringify(r)})}else throw Zn.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(s.options),newValue:JSON.stringify(n)});const o=new _w(i);for(const u of Sh.values())o.addComponent(u);const l=new vb(n,r,o);return vc.set(i,l),l}function wb(t=Ih){const e=vc.get(t);if(!e&&t===Ih&&ME())return qE();if(!e)throw Zn.create("no-app",{appName:t});return e}function ms(t,e,n){let r=mb[t]??t;n&&(r+=`-${n}`);const i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){const o=[`Unable to register library "${r}" with version "${e}":`];i&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&o.push("and"),s&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),lr.warn(o.join(" "));return}Dc(new la(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const bb="firebase-heartbeat-database",_b=1,ca="firebase-heartbeat-store";let mB=null;function KE(){return mB||(mB=Vw(bb,_b,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ca)}catch(n){console.warn(n)}}}}).catch(t=>{throw Zn.create("idb-open",{originalErrorMessage:t.message})})),mB}async function Tb(t){try{const n=(await KE()).transaction(ca),r=await n.objectStore(ca).get(WE(t));return await n.done,r}catch(e){if(e instanceof js)lr.warn(e.message);else{const n=Zn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});lr.warn(n.message)}}}async function $g(t,e){try{const r=(await KE()).transaction(ca,"readwrite");await r.objectStore(ca).put(e,WE(t)),await r.done}catch(n){if(n instanceof js)lr.warn(n.message);else{const r=Zn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});lr.warn(r.message)}}}function WE(t){return`${t.name}!${t.options.appId}`}/**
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
 */const Ib=1024,Sb=30;class Fb{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Nb(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Xg();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>Sb){const o=Rb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){lr.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Xg(),{heartbeatsToSend:r,unsentEntries:i}=Ab(this._heartbeatsCache.heartbeats),s=yc(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(n){return lr.warn(n),""}}}function Xg(){return new Date().toISOString().substring(0,10)}function Ab(t,e=Ib){const n=[];let r=t.slice();for(const i of t){const s=n.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Zg(n)>e){s.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Zg(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class Nb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Cw()?Ew().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Tb(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return $g(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return $g(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Zg(t){return yc(JSON.stringify({version:2,heartbeats:t})).length}function Rb(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function kb(t){Dc(new la("platform-logger",e=>new Hw(e),"PRIVATE")),Dc(new la("heartbeat",e=>new Fb(e),"PRIVATE")),ms(Th,Qg,t),ms(Th,Qg,"esm2020"),ms("fire-js","")}/**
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
 */kb("");var Pb="firebase",Lb="12.19.0";/**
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
 */ms(Pb,Lb,"app");var em=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Gr,QE;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,E){function I(){}I.prototype=E.prototype,b.F=E.prototype,b.prototype=new I,b.prototype.constructor=b,b.D=function(T,S,k){for(var y=Array(arguments.length-2),be=2;be<arguments.length;be++)y[be-2]=arguments[be];return E.prototype[S].apply(T,y)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(b,E,I){I||(I=0);const T=Array(16);if(typeof E=="string")for(var S=0;S<16;++S)T[S]=E.charCodeAt(I++)|E.charCodeAt(I++)<<8|E.charCodeAt(I++)<<16|E.charCodeAt(I++)<<24;else for(S=0;S<16;++S)T[S]=E[I++]|E[I++]<<8|E[I++]<<16|E[I++]<<24;E=b.g[0],I=b.g[1],S=b.g[2];let k=b.g[3],y;y=E+(k^I&(S^k))+T[0]+3614090360&4294967295,E=I+(y<<7&4294967295|y>>>25),y=k+(S^E&(I^S))+T[1]+3905402710&4294967295,k=E+(y<<12&4294967295|y>>>20),y=S+(I^k&(E^I))+T[2]+606105819&4294967295,S=k+(y<<17&4294967295|y>>>15),y=I+(E^S&(k^E))+T[3]+3250441966&4294967295,I=S+(y<<22&4294967295|y>>>10),y=E+(k^I&(S^k))+T[4]+4118548399&4294967295,E=I+(y<<7&4294967295|y>>>25),y=k+(S^E&(I^S))+T[5]+1200080426&4294967295,k=E+(y<<12&4294967295|y>>>20),y=S+(I^k&(E^I))+T[6]+2821735955&4294967295,S=k+(y<<17&4294967295|y>>>15),y=I+(E^S&(k^E))+T[7]+4249261313&4294967295,I=S+(y<<22&4294967295|y>>>10),y=E+(k^I&(S^k))+T[8]+1770035416&4294967295,E=I+(y<<7&4294967295|y>>>25),y=k+(S^E&(I^S))+T[9]+2336552879&4294967295,k=E+(y<<12&4294967295|y>>>20),y=S+(I^k&(E^I))+T[10]+4294925233&4294967295,S=k+(y<<17&4294967295|y>>>15),y=I+(E^S&(k^E))+T[11]+2304563134&4294967295,I=S+(y<<22&4294967295|y>>>10),y=E+(k^I&(S^k))+T[12]+1804603682&4294967295,E=I+(y<<7&4294967295|y>>>25),y=k+(S^E&(I^S))+T[13]+4254626195&4294967295,k=E+(y<<12&4294967295|y>>>20),y=S+(I^k&(E^I))+T[14]+2792965006&4294967295,S=k+(y<<17&4294967295|y>>>15),y=I+(E^S&(k^E))+T[15]+1236535329&4294967295,I=S+(y<<22&4294967295|y>>>10),y=E+(S^k&(I^S))+T[1]+4129170786&4294967295,E=I+(y<<5&4294967295|y>>>27),y=k+(I^S&(E^I))+T[6]+3225465664&4294967295,k=E+(y<<9&4294967295|y>>>23),y=S+(E^I&(k^E))+T[11]+643717713&4294967295,S=k+(y<<14&4294967295|y>>>18),y=I+(k^E&(S^k))+T[0]+3921069994&4294967295,I=S+(y<<20&4294967295|y>>>12),y=E+(S^k&(I^S))+T[5]+3593408605&4294967295,E=I+(y<<5&4294967295|y>>>27),y=k+(I^S&(E^I))+T[10]+38016083&4294967295,k=E+(y<<9&4294967295|y>>>23),y=S+(E^I&(k^E))+T[15]+3634488961&4294967295,S=k+(y<<14&4294967295|y>>>18),y=I+(k^E&(S^k))+T[4]+3889429448&4294967295,I=S+(y<<20&4294967295|y>>>12),y=E+(S^k&(I^S))+T[9]+568446438&4294967295,E=I+(y<<5&4294967295|y>>>27),y=k+(I^S&(E^I))+T[14]+3275163606&4294967295,k=E+(y<<9&4294967295|y>>>23),y=S+(E^I&(k^E))+T[3]+4107603335&4294967295,S=k+(y<<14&4294967295|y>>>18),y=I+(k^E&(S^k))+T[8]+1163531501&4294967295,I=S+(y<<20&4294967295|y>>>12),y=E+(S^k&(I^S))+T[13]+2850285829&4294967295,E=I+(y<<5&4294967295|y>>>27),y=k+(I^S&(E^I))+T[2]+4243563512&4294967295,k=E+(y<<9&4294967295|y>>>23),y=S+(E^I&(k^E))+T[7]+1735328473&4294967295,S=k+(y<<14&4294967295|y>>>18),y=I+(k^E&(S^k))+T[12]+2368359562&4294967295,I=S+(y<<20&4294967295|y>>>12),y=E+(I^S^k)+T[5]+4294588738&4294967295,E=I+(y<<4&4294967295|y>>>28),y=k+(E^I^S)+T[8]+2272392833&4294967295,k=E+(y<<11&4294967295|y>>>21),y=S+(k^E^I)+T[11]+1839030562&4294967295,S=k+(y<<16&4294967295|y>>>16),y=I+(S^k^E)+T[14]+4259657740&4294967295,I=S+(y<<23&4294967295|y>>>9),y=E+(I^S^k)+T[1]+2763975236&4294967295,E=I+(y<<4&4294967295|y>>>28),y=k+(E^I^S)+T[4]+1272893353&4294967295,k=E+(y<<11&4294967295|y>>>21),y=S+(k^E^I)+T[7]+4139469664&4294967295,S=k+(y<<16&4294967295|y>>>16),y=I+(S^k^E)+T[10]+3200236656&4294967295,I=S+(y<<23&4294967295|y>>>9),y=E+(I^S^k)+T[13]+681279174&4294967295,E=I+(y<<4&4294967295|y>>>28),y=k+(E^I^S)+T[0]+3936430074&4294967295,k=E+(y<<11&4294967295|y>>>21),y=S+(k^E^I)+T[3]+3572445317&4294967295,S=k+(y<<16&4294967295|y>>>16),y=I+(S^k^E)+T[6]+76029189&4294967295,I=S+(y<<23&4294967295|y>>>9),y=E+(I^S^k)+T[9]+3654602809&4294967295,E=I+(y<<4&4294967295|y>>>28),y=k+(E^I^S)+T[12]+3873151461&4294967295,k=E+(y<<11&4294967295|y>>>21),y=S+(k^E^I)+T[15]+530742520&4294967295,S=k+(y<<16&4294967295|y>>>16),y=I+(S^k^E)+T[2]+3299628645&4294967295,I=S+(y<<23&4294967295|y>>>9),y=E+(S^(I|~k))+T[0]+4096336452&4294967295,E=I+(y<<6&4294967295|y>>>26),y=k+(I^(E|~S))+T[7]+1126891415&4294967295,k=E+(y<<10&4294967295|y>>>22),y=S+(E^(k|~I))+T[14]+2878612391&4294967295,S=k+(y<<15&4294967295|y>>>17),y=I+(k^(S|~E))+T[5]+4237533241&4294967295,I=S+(y<<21&4294967295|y>>>11),y=E+(S^(I|~k))+T[12]+1700485571&4294967295,E=I+(y<<6&4294967295|y>>>26),y=k+(I^(E|~S))+T[3]+2399980690&4294967295,k=E+(y<<10&4294967295|y>>>22),y=S+(E^(k|~I))+T[10]+4293915773&4294967295,S=k+(y<<15&4294967295|y>>>17),y=I+(k^(S|~E))+T[1]+2240044497&4294967295,I=S+(y<<21&4294967295|y>>>11),y=E+(S^(I|~k))+T[8]+1873313359&4294967295,E=I+(y<<6&4294967295|y>>>26),y=k+(I^(E|~S))+T[15]+4264355552&4294967295,k=E+(y<<10&4294967295|y>>>22),y=S+(E^(k|~I))+T[6]+2734768916&4294967295,S=k+(y<<15&4294967295|y>>>17),y=I+(k^(S|~E))+T[13]+1309151649&4294967295,I=S+(y<<21&4294967295|y>>>11),y=E+(S^(I|~k))+T[4]+4149444226&4294967295,E=I+(y<<6&4294967295|y>>>26),y=k+(I^(E|~S))+T[11]+3174756917&4294967295,k=E+(y<<10&4294967295|y>>>22),y=S+(E^(k|~I))+T[2]+718787259&4294967295,S=k+(y<<15&4294967295|y>>>17),y=I+(k^(S|~E))+T[9]+3951481745&4294967295,b.g[0]=b.g[0]+E&4294967295,b.g[1]=b.g[1]+(S+(y<<21&4294967295|y>>>11))&4294967295,b.g[2]=b.g[2]+S&4294967295,b.g[3]=b.g[3]+k&4294967295}r.prototype.v=function(b,E){E===void 0&&(E=b.length);const I=E-this.blockSize,T=this.C;let S=this.h,k=0;for(;k<E;){if(S==0)for(;k<=I;)i(this,b,k),k+=this.blockSize;if(typeof b=="string"){for(;k<E;)if(T[S++]=b.charCodeAt(k++),S==this.blockSize){i(this,T),S=0;break}}else for(;k<E;)if(T[S++]=b[k++],S==this.blockSize){i(this,T),S=0;break}}this.h=S,this.o+=E},r.prototype.A=function(){var b=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);b[0]=128;for(var E=1;E<b.length-8;++E)b[E]=0;E=this.o*8;for(var I=b.length-8;I<b.length;++I)b[I]=E&255,E/=256;for(this.v(b),b=Array(16),E=0,I=0;I<4;++I)for(let T=0;T<32;T+=8)b[E++]=this.g[I]>>>T&255;return b};function s(b,E){var I=l;return Object.prototype.hasOwnProperty.call(I,b)?I[b]:I[b]=E(b)}function o(b,E){this.h=E;const I=[];let T=!0;for(let S=b.length-1;S>=0;S--){const k=b[S]|0;T&&k==E||(I[S]=k,T=!1)}this.g=I}var l={};function u(b){return-128<=b&&b<128?s(b,function(E){return new o([E|0],E<0?-1:0)}):new o([b|0],b<0?-1:0)}function B(b){if(isNaN(b)||!isFinite(b))return p;if(b<0)return j(B(-b));const E=[];let I=1;for(let T=0;b>=I;T++)E[T]=b/I|0,I*=4294967296;return new o(E,0)}function h(b,E){if(b.length==0)throw Error("number format error: empty string");if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(b.charAt(0)=="-")return j(h(b.substring(1),E));if(b.indexOf("-")>=0)throw Error('number format error: interior "-" character');const I=B(Math.pow(E,8));let T=p;for(let k=0;k<b.length;k+=8){var S=Math.min(8,b.length-k);const y=parseInt(b.substring(k,k+S),E);S<8?(S=B(Math.pow(E,S)),T=T.j(S).add(B(y))):(T=T.j(I),T=T.add(B(y)))}return T}var p=u(0),g=u(1),m=u(16777216);t=o.prototype,t.m=function(){if(F(this))return-j(this).m();let b=0,E=1;for(let I=0;I<this.g.length;I++){const T=this.i(I);b+=(T>=0?T:4294967296+T)*E,E*=4294967296}return b},t.toString=function(b){if(b=b||10,b<2||36<b)throw Error("radix out of range: "+b);if(v(this))return"0";if(F(this))return"-"+j(this).toString(b);const E=B(Math.pow(b,6));var I=this;let T="";for(;;){const S=O(I,E).g;I=x(I,S.j(E));let k=((I.g.length>0?I.g[0]:I.h)>>>0).toString(b);if(I=S,v(I))return k+T;for(;k.length<6;)k="0"+k;T=k+T}},t.i=function(b){return b<0?0:b<this.g.length?this.g[b]:this.h};function v(b){if(b.h!=0)return!1;for(let E=0;E<b.g.length;E++)if(b.g[E]!=0)return!1;return!0}function F(b){return b.h==-1}t.l=function(b){return b=x(this,b),F(b)?-1:v(b)?0:1};function j(b){const E=b.g.length,I=[];for(let T=0;T<E;T++)I[T]=~b.g[T];return new o(I,~b.h).add(g)}t.abs=function(){return F(this)?j(this):this},t.add=function(b){const E=Math.max(this.g.length,b.g.length),I=[];let T=0;for(let S=0;S<=E;S++){let k=T+(this.i(S)&65535)+(b.i(S)&65535),y=(k>>>16)+(this.i(S)>>>16)+(b.i(S)>>>16);T=y>>>16,k&=65535,y&=65535,I[S]=y<<16|k}return new o(I,I[I.length-1]&-2147483648?-1:0)};function x(b,E){return b.add(j(E))}t.j=function(b){if(v(this)||v(b))return p;if(F(this))return F(b)?j(this).j(j(b)):j(j(this).j(b));if(F(b))return j(this.j(j(b)));if(this.l(m)<0&&b.l(m)<0)return B(this.m()*b.m());const E=this.g.length+b.g.length,I=[];for(var T=0;T<2*E;T++)I[T]=0;for(T=0;T<this.g.length;T++)for(let S=0;S<b.g.length;S++){const k=this.i(T)>>>16,y=this.i(T)&65535,be=b.i(S)>>>16,_e=b.i(S)&65535;I[2*T+2*S]+=y*_e,D(I,2*T+2*S),I[2*T+2*S+1]+=k*_e,D(I,2*T+2*S+1),I[2*T+2*S+1]+=y*be,D(I,2*T+2*S+1),I[2*T+2*S+2]+=k*be,D(I,2*T+2*S+2)}for(b=0;b<E;b++)I[b]=I[2*b+1]<<16|I[2*b];for(b=E;b<2*E;b++)I[b]=0;return new o(I,0)};function D(b,E){for(;(b[E]&65535)!=b[E];)b[E+1]+=b[E]>>>16,b[E]&=65535,E++}function A(b,E){this.g=b,this.h=E}function O(b,E){if(v(E))throw Error("division by zero");if(v(b))return new A(p,p);if(F(b))return E=O(j(b),E),new A(j(E.g),j(E.h));if(F(E))return E=O(b,j(E)),new A(j(E.g),E.h);if(b.g.length>30){if(F(b)||F(E))throw Error("slowDivide_ only works with positive integers.");for(var I=g,T=E;T.l(b)<=0;)I=K(I),T=K(T);var S=Y(I,1),k=Y(T,1);for(T=Y(T,2),I=Y(I,2);!v(T);){var y=k.add(T);y.l(b)<=0&&(S=S.add(I),k=y),T=Y(T,1),I=Y(I,1)}return E=x(b,S.j(E)),new A(S,E)}for(S=p;b.l(E)>=0;){for(I=Math.max(1,Math.floor(b.m()/E.m())),T=Math.ceil(Math.log(I)/Math.LN2),T=T<=48?1:Math.pow(2,T-48),k=B(I),y=k.j(E);F(y)||y.l(b)>0;)I-=T,k=B(I),y=k.j(E);v(k)&&(k=g),S=S.add(k),b=x(b,y)}return new A(S,b)}t.B=function(b){return O(this,b).h},t.and=function(b){const E=Math.max(this.g.length,b.g.length),I=[];for(let T=0;T<E;T++)I[T]=this.i(T)&b.i(T);return new o(I,this.h&b.h)},t.or=function(b){const E=Math.max(this.g.length,b.g.length),I=[];for(let T=0;T<E;T++)I[T]=this.i(T)|b.i(T);return new o(I,this.h|b.h)},t.xor=function(b){const E=Math.max(this.g.length,b.g.length),I=[];for(let T=0;T<E;T++)I[T]=this.i(T)^b.i(T);return new o(I,this.h^b.h)};function K(b){const E=b.g.length+1,I=[];for(let T=0;T<E;T++)I[T]=b.i(T)<<1|b.i(T-1)>>>31;return new o(I,b.h)}function Y(b,E){const I=E>>5;E%=32;const T=b.g.length-I,S=[];for(let k=0;k<T;k++)S[k]=E>0?b.i(k+I)>>>E|b.i(k+I+1)<<32-E:b.i(k+I);return new o(S,b.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,QE=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=B,o.fromString=h,Gr=o}).apply(typeof em<"u"?em:typeof self<"u"?self:typeof window<"u"?window:{});var El=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var YE,Do,$E,zl,Fh,XE,ZE,ey;(function(){var t,e=Object.defineProperty;function n(c){c=[typeof globalThis=="object"&&globalThis,c,typeof window=="object"&&window,typeof self=="object"&&self,typeof El=="object"&&El];for(var d=0;d<c.length;++d){var f=c[d];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=n(this);function i(c,d){if(d)e:{var f=r;c=c.split(".");for(var C=0;C<c.length-1;C++){var P=c[C];if(!(P in f))break e;f=f[P]}c=c[c.length-1],C=f[c],d=d(C),d!=C&&d!=null&&e(f,c,{configurable:!0,writable:!0,value:d})}}i("Symbol.dispose",function(c){return c||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(c){return c||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(c){return c||function(d){var f=[],C;for(C in d)Object.prototype.hasOwnProperty.call(d,C)&&f.push([C,d[C]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},o=this||self;function l(c){var d=typeof c;return d=="object"&&c!=null||d=="function"}function u(c,d,f){return c.call.apply(c.bind,arguments)}function B(c,d,f){return B=u,B.apply(null,arguments)}function h(c,d){var f=Array.prototype.slice.call(arguments,1);return function(){var C=f.slice();return C.push.apply(C,arguments),c.apply(this,C)}}function p(c,d){function f(){}f.prototype=d.prototype,c.Z=d.prototype,c.prototype=new f,c.prototype.constructor=c,c.Ob=function(C,P,L){for(var X=Array(arguments.length-2),fe=2;fe<arguments.length;fe++)X[fe-2]=arguments[fe];return d.prototype[P].apply(C,X)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?c=>c&&AsyncContext.Snapshot.wrap(c):c=>c;function m(c){const d=c.length;if(d>0){const f=Array(d);for(let C=0;C<d;C++)f[C]=c[C];return f}return[]}function v(c,d){for(let C=1;C<arguments.length;C++){const P=arguments[C];var f=typeof P;if(f=f!="object"?f:P?Array.isArray(P)?"array":f:"null",f=="array"||f=="object"&&typeof P.length=="number"){f=c.length||0;const L=P.length||0;c.length=f+L;for(let X=0;X<L;X++)c[f+X]=P[X]}else c.push(P)}}class F{constructor(d,f){this.i=d,this.j=f,this.h=0,this.g=null}get(){let d;return this.h>0?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function j(c){o.setTimeout(()=>{throw c},0)}function x(){var c=b;let d=null;return c.g&&(d=c.g,c.g=c.g.next,c.g||(c.h=null),d.next=null),d}class D{constructor(){this.h=this.g=null}add(d,f){const C=A.get();C.set(d,f),this.h?this.h.next=C:this.g=C,this.h=C}}var A=new F(()=>new O,c=>c.reset());class O{constructor(){this.next=this.g=this.h=null}set(d,f){this.h=d,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let K,Y=!1,b=new D,E=()=>{const c=Promise.resolve(void 0);K=()=>{c.then(I)}};function I(){for(var c;c=x();){try{c.h.call(c.g)}catch(f){j(f)}var d=A;d.j(c),d.h<100&&(d.h++,c.next=d.g,d.g=c)}Y=!1}function T(){this.u=this.u,this.C=this.C}T.prototype.u=!1,T.prototype.dispose=function(){this.u||(this.u=!0,this.N())},T.prototype[Symbol.dispose]=function(){this.dispose()},T.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function S(c,d){this.type=c,this.g=this.target=d,this.defaultPrevented=!1}S.prototype.h=function(){this.defaultPrevented=!0};var k=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var c=!1,d=Object.defineProperty({},"passive",{get:function(){c=!0}});try{const f=()=>{};o.addEventListener("test",f,d),o.removeEventListener("test",f,d)}catch{}return c}();function y(c){return/^[\s\xa0]*$/.test(c)}function be(c,d){S.call(this,c?c.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,c&&this.init(c,d)}p(be,S),be.prototype.init=function(c,d){const f=this.type=c.type,C=c.changedTouches&&c.changedTouches.length?c.changedTouches[0]:null;this.target=c.target||c.srcElement,this.g=d,d=c.relatedTarget,d||(f=="mouseover"?d=c.fromElement:f=="mouseout"&&(d=c.toElement)),this.relatedTarget=d,C?(this.clientX=C.clientX!==void 0?C.clientX:C.pageX,this.clientY=C.clientY!==void 0?C.clientY:C.pageY,this.screenX=C.screenX||0,this.screenY=C.screenY||0):(this.clientX=c.clientX!==void 0?c.clientX:c.pageX,this.clientY=c.clientY!==void 0?c.clientY:c.pageY,this.screenX=c.screenX||0,this.screenY=c.screenY||0),this.button=c.button,this.key=c.key||"",this.ctrlKey=c.ctrlKey,this.altKey=c.altKey,this.shiftKey=c.shiftKey,this.metaKey=c.metaKey,this.pointerId=c.pointerId||0,this.pointerType=c.pointerType,this.state=c.state,this.i=c,c.defaultPrevented&&be.Z.h.call(this)},be.prototype.h=function(){be.Z.h.call(this);const c=this.i;c.preventDefault?c.preventDefault():c.returnValue=!1};var _e="closure_listenable_"+(Math.random()*1e6|0),Fn=0;function Pt(c,d,f,C,P){this.listener=c,this.proxy=null,this.src=d,this.type=f,this.capture=!!C,this.ha=P,this.key=++Fn,this.da=this.fa=!1}function ee(c){c.da=!0,c.listener=null,c.proxy=null,c.src=null,c.ha=null}function J(c,d,f){for(const C in c)d.call(f,c[C],C,c)}function se(c,d){for(const f in c)d.call(void 0,c[f],f,c)}function de(c){const d={};for(const f in c)d[f]=c[f];return d}const Te="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function hr(c,d){let f,C;for(let P=1;P<arguments.length;P++){C=arguments[P];for(f in C)c[f]=C[f];for(let L=0;L<Te.length;L++)f=Te[L],Object.prototype.hasOwnProperty.call(C,f)&&(c[f]=C[f])}}function Lt(c){this.src=c,this.g={},this.h=0}Lt.prototype.add=function(c,d,f,C,P){const L=c.toString();c=this.g[L],c||(c=this.g[L]=[],this.h++);const X=yn(c,d,C,P);return X>-1?(d=c[X],f||(d.fa=!1)):(d=new Pt(d,this.src,L,!!C,P),d.fa=f,c.push(d)),d};function ii(c,d){const f=d.type;if(f in c.g){var C=c.g[f],P=Array.prototype.indexOf.call(C,d,void 0),L;(L=P>=0)&&Array.prototype.splice.call(C,P,1),L&&(ee(d),c.g[f].length==0&&(delete c.g[f],c.h--))}}function yn(c,d,f,C){for(let P=0;P<c.length;++P){const L=c[P];if(!L.da&&L.listener==d&&L.capture==!!f&&L.ha==C)return P}return-1}var dr="closure_lm_"+(Math.random()*1e6|0),xu={};function Lp(c,d,f,C,P){if(Array.isArray(d)){for(let L=0;L<d.length;L++)Lp(c,d[L],f,C,P);return null}return f=Vp(f),c&&c[_e]?c.J(d,f,l(C)?!!C.capture:!1,P):$x(c,d,f,!1,C,P)}function $x(c,d,f,C,P,L){if(!d)throw Error("Invalid event type");const X=l(P)?!!P.capture:!!P;let fe=Du(c);if(fe||(c[dr]=fe=new Lt(c)),f=fe.add(d,f,C,X,L),f.proxy)return f;if(C=Xx(),f.proxy=C,C.src=c,C.listener=f,c.addEventListener)k||(P=X),P===void 0&&(P=!1),c.addEventListener(d.toString(),C,P);else if(c.attachEvent)c.attachEvent(jp(d.toString()),C);else if(c.addListener&&c.removeListener)c.addListener(C);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Xx(){function c(f){return d.call(c.src,c.listener,f)}const d=Zx;return c}function Op(c,d,f,C,P){if(Array.isArray(d))for(var L=0;L<d.length;L++)Op(c,d[L],f,C,P);else C=l(C)?!!C.capture:!!C,f=Vp(f),c&&c[_e]?(c=c.i,L=String(d).toString(),L in c.g&&(d=c.g[L],f=yn(d,f,C,P),f>-1&&(ee(d[f]),Array.prototype.splice.call(d,f,1),d.length==0&&(delete c.g[L],c.h--)))):c&&(c=Du(c))&&(d=c.g[d.toString()],c=-1,d&&(c=yn(d,f,C,P)),(f=c>-1?d[c]:null)&&vu(f))}function vu(c){if(typeof c!="number"&&c&&!c.da){var d=c.src;if(d&&d[_e])ii(d.i,c);else{var f=c.type,C=c.proxy;d.removeEventListener?d.removeEventListener(f,C,c.capture):d.detachEvent?d.detachEvent(jp(f),C):d.addListener&&d.removeListener&&d.removeListener(C),(f=Du(d))?(ii(f,c),f.h==0&&(f.src=null,d[dr]=null)):ee(c)}}}function jp(c){return c in xu?xu[c]:xu[c]="on"+c}function Zx(c,d){if(c.da)c=!0;else{d=new be(d,this);const f=c.listener,C=c.ha||c.src;c.fa&&vu(c),c=f.call(C,d)}return c}function Du(c){return c=c[dr],c instanceof Lt?c:null}var wu="__closure_events_fn_"+(Math.random()*1e9>>>0);function Vp(c){return typeof c=="function"?c:(c[wu]||(c[wu]=function(d){return c.handleEvent(d)}),c[wu])}function Et(){T.call(this),this.i=new Lt(this),this.M=this,this.G=null}p(Et,T),Et.prototype[_e]=!0,Et.prototype.removeEventListener=function(c,d,f,C){Op(this,c,d,f,C)};function It(c,d){var f,C=c.G;if(C)for(f=[];C;C=C.G)f.push(C);if(c=c.M,C=d.type||d,typeof d=="string")d=new S(d,c);else if(d instanceof S)d.target=d.target||c;else{var P=d;d=new S(C,c),hr(d,P)}P=!0;let L,X;if(f)for(X=f.length-1;X>=0;X--)L=d.g=f[X],P=za(L,C,!0,d)&&P;if(L=d.g=c,P=za(L,C,!0,d)&&P,P=za(L,C,!1,d)&&P,f)for(X=0;X<f.length;X++)L=d.g=f[X],P=za(L,C,!1,d)&&P}Et.prototype.N=function(){if(Et.Z.N.call(this),this.i){var c=this.i;for(const d in c.g){const f=c.g[d];for(let C=0;C<f.length;C++)ee(f[C]);delete c.g[d],c.h--}}this.G=null},Et.prototype.J=function(c,d,f,C){return this.i.add(String(c),d,!1,f,C)},Et.prototype.K=function(c,d,f,C){return this.i.add(String(c),d,!0,f,C)};function za(c,d,f,C){if(d=c.i.g[String(d)],!d)return!0;d=d.concat();let P=!0;for(let L=0;L<d.length;++L){const X=d[L];if(X&&!X.da&&X.capture==f){const fe=X.listener,rt=X.ha||X.src;X.fa&&ii(c.i,X),P=fe.call(rt,C)!==!1&&P}}return P&&!C.defaultPrevented}function ev(c,d){if(typeof c!="function")if(c&&typeof c.handleEvent=="function")c=B(c.handleEvent,c);else throw Error("Invalid listener argument");return Number(d)>2147483647?-1:o.setTimeout(c,d||0)}function Mp(c){c.g=ev(()=>{c.g=null,c.i&&(c.i=!1,Mp(c))},c.l);const d=c.h;c.h=null,c.m.apply(null,d)}class tv extends T{constructor(d,f){super(),this.m=d,this.l=f,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:Mp(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function qs(c){T.call(this),this.h=c,this.g={}}p(qs,T);var Gp=[];function Hp(c){J(c.g,function(d,f){this.g.hasOwnProperty(f)&&vu(d)},c),c.g={}}qs.prototype.N=function(){qs.Z.N.call(this),Hp(this)},qs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var bu=o.JSON.stringify,nv=o.JSON.parse,rv=class{stringify(c){return o.JSON.stringify(c,void 0)}parse(c){return o.JSON.parse(c,void 0)}};function Up(){}function zp(){}var Ks={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function _u(){S.call(this,"d")}p(_u,S);function Tu(){S.call(this,"c")}p(Tu,S);var si={},Jp=null;function Ja(){return Jp=Jp||new Et}si.Ia="serverreachability";function qp(c){S.call(this,si.Ia,c)}p(qp,S);function Ws(c){const d=Ja();It(d,new qp(d))}si.STAT_EVENT="statevent";function Kp(c,d){S.call(this,si.STAT_EVENT,c),this.stat=d}p(Kp,S);function St(c){const d=Ja();It(d,new Kp(d,c))}si.Ja="timingevent";function Wp(c,d){S.call(this,si.Ja,c),this.size=d}p(Wp,S);function Qs(c,d){if(typeof c!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){c()},d)}function Ys(){this.g=!0}Ys.prototype.ua=function(){this.g=!1};function iv(c,d,f,C,P,L){c.info(function(){if(c.g)if(L){var X="",fe=L.split("&");for(let Ae=0;Ae<fe.length;Ae++){var rt=fe[Ae].split("=");if(rt.length>1){const ct=rt[0];rt=rt[1];const Nn=ct.split("_");X=Nn.length>=2&&Nn[1]=="type"?X+(ct+"="+rt+"&"):X+(ct+"=redacted&")}}}else X=null;else X=L;return"XMLHTTP REQ ("+C+") [attempt "+P+"]: "+d+`
`+f+`
`+X})}function sv(c,d,f,C,P,L,X){c.info(function(){return"XMLHTTP RESP ("+C+") [ attempt "+P+"]: "+d+`
`+f+`
`+L+" "+X})}function Gi(c,d,f,C){c.info(function(){return"XMLHTTP TEXT ("+d+"): "+av(c,f)+(C?" "+C:"")})}function ov(c,d){c.info(function(){return"TIMEOUT: "+d})}Ys.prototype.info=function(){};function av(c,d){if(!c.g)return d;if(!d)return null;try{const L=JSON.parse(d);if(L){for(c=0;c<L.length;c++)if(Array.isArray(L[c])){var f=L[c];if(!(f.length<2)){var C=f[1];if(Array.isArray(C)&&!(C.length<1)){var P=C[0];if(P!="noop"&&P!="stop"&&P!="close")for(let X=1;X<C.length;X++)C[X]=""}}}}return bu(L)}catch{return d}}var qa={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Qp={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Yp;function Iu(){}p(Iu,Up),Iu.prototype.g=function(){return new XMLHttpRequest},Yp=new Iu;function $s(c){return encodeURIComponent(String(c))}function lv(c){var d=1;c=c.split(":");const f=[];for(;d>0&&c.length;)f.push(c.shift()),d--;return c.length&&f.push(c.join(":")),f}function pr(c,d,f,C){this.j=c,this.i=d,this.l=f,this.S=C||1,this.V=new qs(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new $p}function $p(){this.i=null,this.g="",this.h=!1}var Xp={},Su={};function Fu(c,d,f){c.M=1,c.A=Wa(An(d)),c.u=f,c.R=!0,Zp(c,null)}function Zp(c,d){c.F=Date.now(),Ka(c),c.B=An(c.A);var f=c.B,C=c.S;Array.isArray(C)||(C=[String(C)]),df(f.i,"t",C),c.C=0,f=c.j.L,c.h=new $p,c.g=Af(c.j,f?d:null,!c.u),c.P>0&&(c.O=new tv(B(c.Y,c,c.g),c.P)),d=c.V,f=c.g,C=c.ba;var P="readystatechange";Array.isArray(P)||(P&&(Gp[0]=P.toString()),P=Gp);for(let L=0;L<P.length;L++){const X=Lp(f,P[L],C||d.handleEvent,!1,d.h||d);if(!X)break;d.g[X.key]=X}d=c.J?de(c.J):{},c.u?(c.v||(c.v="POST"),d["Content-Type"]="application/x-www-form-urlencoded",c.g.ea(c.B,c.v,c.u,d)):(c.v="GET",c.g.ea(c.B,c.v,null,d)),Ws(),iv(c.i,c.v,c.B,c.l,c.S,c.u)}pr.prototype.ba=function(c){c=c.target;const d=this.O;d&&mr(c)==3?d.j():this.Y(c)},pr.prototype.Y=function(c){try{if(c==this.g)e:{const fe=mr(this.g),rt=this.g.ya(),Ae=this.g.ca();if(!(fe<3)&&(fe!=3||this.g&&(this.h.h||this.g.la()||yf(this.g)))){this.K||fe!=4||rt==7||(rt==8||Ae<=0?Ws(3):Ws(2)),Au(this);var d=this.g.ca();this.X=d;var f=cv(this);if(this.o=d==200,sv(this.i,this.v,this.B,this.l,this.S,fe,d),this.o){if(this.U&&!this.L){t:{if(this.g){var C,P=this.g;if((C=P.g?P.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!y(C)){var L=C;break t}}L=null}if(c=L)Gi(this.i,this.l,c,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Nu(this,c);else{this.o=!1,this.m=3,St(12),oi(this),Xs(this);break e}}if(this.R){c=!0;let ct;for(;!this.K&&this.C<f.length;)if(ct=uv(this,f),ct==Su){fe==4&&(this.m=4,St(14),c=!1),Gi(this.i,this.l,null,"[Incomplete Response]");break}else if(ct==Xp){this.m=4,St(15),Gi(this.i,this.l,f,"[Invalid Chunk]"),c=!1;break}else Gi(this.i,this.l,ct,null),Nu(this,ct);if(ef(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),fe!=4||f.length!=0||this.h.h||(this.m=1,St(16),c=!1),this.o=this.o&&c,!c)Gi(this.i,this.l,f,"[Invalid Chunked Response]"),oi(this),Xs(this);else if(f.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Mu(X),X.P=!0,St(11))}}else Gi(this.i,this.l,f,null),Nu(this,f);fe==4&&oi(this),this.o&&!this.K&&(fe==4?Tf(this.j,this):(this.o=!1,Ka(this)))}else wv(this.g),d==400&&f.indexOf("Unknown SID")>0?(this.m=3,St(12)):(this.m=0,St(13)),oi(this),Xs(this)}}}catch{}finally{}};function cv(c){if(!ef(c))return c.g.la();const d=yf(c.g);if(d==="")return"";let f="";const C=d.length,P=mr(c.g)==4;if(!c.h.i){if(typeof TextDecoder>"u")return oi(c),Xs(c),"";c.h.i=new o.TextDecoder}for(let L=0;L<C;L++)c.h.h=!0,f+=c.h.i.decode(d[L],{stream:!(P&&L==C-1)});return d.length=0,c.h.g+=f,c.C=0,c.h.g}function ef(c){return c.g?c.v=="GET"&&c.M!=2&&c.j.Aa:!1}function uv(c,d){var f=c.C,C=d.indexOf(`
`,f);return C==-1?Su:(f=Number(d.substring(f,C)),isNaN(f)?Xp:(C+=1,C+f>d.length?Su:(d=d.slice(C,C+f),c.C=C+f,d)))}pr.prototype.cancel=function(){this.K=!0,oi(this)};function Ka(c){c.T=Date.now()+c.H,tf(c,c.H)}function tf(c,d){if(c.D!=null)throw Error("WatchDog timer not null");c.D=Qs(B(c.aa,c),d)}function Au(c){c.D&&(o.clearTimeout(c.D),c.D=null)}pr.prototype.aa=function(){this.D=null;const c=Date.now();c-this.T>=0?(ov(this.i,this.B),this.M!=2&&(Ws(),St(17)),oi(this),this.m=2,Xs(this)):tf(this,this.T-c)};function Xs(c){c.j.I==0||c.K||Tf(c.j,c)}function oi(c){Au(c);var d=c.O;d&&typeof d.dispose=="function"&&d.dispose(),c.O=null,Hp(c.V),c.g&&(d=c.g,c.g=null,d.abort(),d.dispose())}function Nu(c,d){try{var f=c.j;if(f.I!=0&&(f.g==c||Ru(f.h,c))){if(!c.L&&Ru(f.h,c)&&f.I==3){try{var C=f.Ba.g.parse(d)}catch{C=null}if(Array.isArray(C)&&C.length==3){var P=C;if(P[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<c.F)Za(f),$a(f);else break e;Vu(f),St(18)}}else f.xa=P[1],0<f.xa-f.K&&P[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Qs(B(f.Va,f),6e3));sf(f.h)<=1&&f.ta&&(f.ta=void 0)}else li(f,11)}else if((c.L||f.g==c)&&Za(f),!y(d))for(P=f.Ba.g.parse(d),d=0;d<P.length;d++){let Ae=P[d];const ct=Ae[0];if(!(ct<=f.K))if(f.K=ct,Ae=Ae[1],f.I==2)if(Ae[0]=="c"){f.M=Ae[1],f.ba=Ae[2];const Nn=Ae[3];Nn!=null&&(f.ka=Nn,f.j.info("VER="+f.ka));const ci=Ae[4];ci!=null&&(f.za=ci,f.j.info("SVER="+f.za));const Cr=Ae[5];Cr!=null&&typeof Cr=="number"&&Cr>0&&(C=1.5*Cr,f.O=C,f.j.info("backChannelRequestTimeoutMs_="+C)),C=f;const Er=c.g;if(Er){const tl=Er.g?Er.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(tl){var L=C.h;L.g||tl.indexOf("spdy")==-1&&tl.indexOf("quic")==-1&&tl.indexOf("h2")==-1||(L.j=L.l,L.g=new Set,L.h&&(ku(L,L.h),L.h=null))}if(C.G){const Gu=Er.g?Er.g.getResponseHeader("X-HTTP-Session-Id"):null;Gu&&(C.wa=Gu,Le(C.J,C.G,Gu))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-c.F,f.j.info("Handshake RTT: "+f.T+"ms")),C=f;var X=c;if(C.na=Ff(C,C.L?C.ba:null,C.W),X.L){of(C.h,X);var fe=X,rt=C.O;rt&&(fe.H=rt),fe.D&&(Au(fe),Ka(fe)),C.g=X}else bf(C);f.i.length>0&&Xa(f)}else Ae[0]!="stop"&&Ae[0]!="close"||li(f,7);else f.I==3&&(Ae[0]=="stop"||Ae[0]=="close"?Ae[0]=="stop"?li(f,7):ju(f):Ae[0]!="noop"&&f.l&&f.l.qa(Ae),f.A=0)}}Ws(4)}catch{}}var Bv=class{constructor(c,d){this.g=c,this.map=d}};function nf(c){this.l=c||10,o.PerformanceNavigationTiming?(c=o.performance.getEntriesByType("navigation"),c=c.length>0&&(c[0].nextHopProtocol=="hq"||c[0].nextHopProtocol=="h2")):c=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=c?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function rf(c){return c.h?!0:c.g?c.g.size>=c.j:!1}function sf(c){return c.h?1:c.g?c.g.size:0}function Ru(c,d){return c.h?c.h==d:c.g?c.g.has(d):!1}function ku(c,d){c.g?c.g.add(d):c.h=d}function of(c,d){c.h&&c.h==d?c.h=null:c.g&&c.g.has(d)&&c.g.delete(d)}nf.prototype.cancel=function(){if(this.i=af(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const c of this.g.values())c.cancel();this.g.clear()}};function af(c){if(c.h!=null)return c.i.concat(c.h.G);if(c.g!=null&&c.g.size!==0){let d=c.i;for(const f of c.g.values())d=d.concat(f.G);return d}return m(c.i)}var lf=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function hv(c,d){if(c){c=c.split("&");for(let f=0;f<c.length;f++){const C=c[f].indexOf("=");let P,L=null;C>=0?(P=c[f].substring(0,C),L=c[f].substring(C+1)):P=c[f],d(P,L?decodeURIComponent(L.replace(/\+/g," ")):"")}}}function fr(c){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let d;c instanceof fr?(this.l=c.l,Zs(this,c.j),this.o=c.o,this.g=c.g,eo(this,c.u),this.h=c.h,Pu(this,pf(c.i)),this.m=c.m):c&&(d=String(c).match(lf))?(this.l=!1,Zs(this,d[1]||"",!0),this.o=to(d[2]||""),this.g=to(d[3]||"",!0),eo(this,d[4]),this.h=to(d[5]||"",!0),Pu(this,d[6]||"",!0),this.m=to(d[7]||"")):(this.l=!1,this.i=new ro(null,this.l))}fr.prototype.toString=function(){const c=[];var d=this.j;d&&c.push(no(d,cf,!0),":");var f=this.g;return(f||d=="file")&&(c.push("//"),(d=this.o)&&c.push(no(d,cf,!0),"@"),c.push($s(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&c.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&c.push("/"),c.push(no(f,f.charAt(0)=="/"?fv:pv,!0))),(f=this.i.toString())&&c.push("?",f),(f=this.m)&&c.push("#",no(f,mv)),c.join("")},fr.prototype.resolve=function(c){const d=An(this);let f=!!c.j;f?Zs(d,c.j):f=!!c.o,f?d.o=c.o:f=!!c.g,f?d.g=c.g:f=c.u!=null;var C=c.h;if(f)eo(d,c.u);else if(f=!!c.h){if(C.charAt(0)!="/")if(this.g&&!this.h)C="/"+C;else{var P=d.h.lastIndexOf("/");P!=-1&&(C=d.h.slice(0,P+1)+C)}if(P=C,P==".."||P==".")C="";else if(P.indexOf("./")!=-1||P.indexOf("/.")!=-1){C=P.lastIndexOf("/",0)==0,P=P.split("/");const L=[];for(let X=0;X<P.length;){const fe=P[X++];fe=="."?C&&X==P.length&&L.push(""):fe==".."?((L.length>1||L.length==1&&L[0]!="")&&L.pop(),C&&X==P.length&&L.push("")):(L.push(fe),C=!0)}C=L.join("/")}else C=P}return f?d.h=C:f=c.i.toString()!=="",f?Pu(d,pf(c.i)):f=!!c.m,f&&(d.m=c.m),d};function An(c){return new fr(c)}function Zs(c,d,f){c.j=f?to(d,!0):d,c.j&&(c.j=c.j.replace(/:$/,""))}function eo(c,d){if(d){if(d=Number(d),isNaN(d)||d<0)throw Error("Bad port number "+d);c.u=d}else c.u=null}function Pu(c,d,f){d instanceof ro?(c.i=d,Cv(c.i,c.l)):(f||(d=no(d,gv)),c.i=new ro(d,c.l))}function Le(c,d,f){c.i.set(d,f)}function Wa(c){return Le(c,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),c}function to(c,d){return c?d?decodeURI(c.replace(/%25/g,"%2525")):decodeURIComponent(c):""}function no(c,d,f){return typeof c=="string"?(c=encodeURI(c).replace(d,dv),f&&(c=c.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),c):null}function dv(c){return c=c.charCodeAt(0),"%"+(c>>4&15).toString(16)+(c&15).toString(16)}var cf=/[#\/\?@]/g,pv=/[#\?:]/g,fv=/[#\?]/g,gv=/[#\?@]/g,mv=/#/g;function ro(c,d){this.h=this.g=null,this.i=c||null,this.j=!!d}function ai(c){c.g||(c.g=new Map,c.h=0,c.i&&hv(c.i,function(d,f){c.add(decodeURIComponent(d.replace(/\+/g," ")),f)}))}t=ro.prototype,t.add=function(c,d){ai(this),this.i=null,c=Hi(this,c);let f=this.g.get(c);return f||this.g.set(c,f=[]),f.push(d),this.h+=1,this};function uf(c,d){ai(c),d=Hi(c,d),c.g.has(d)&&(c.i=null,c.h-=c.g.get(d).length,c.g.delete(d))}function Bf(c,d){return ai(c),d=Hi(c,d),c.g.has(d)}t.forEach=function(c,d){ai(this),this.g.forEach(function(f,C){f.forEach(function(P){c.call(d,P,C,this)},this)},this)};function hf(c,d){ai(c);let f=[];if(typeof d=="string")Bf(c,d)&&(f=f.concat(c.g.get(Hi(c,d))));else for(c=Array.from(c.g.values()),d=0;d<c.length;d++)f=f.concat(c[d]);return f}t.set=function(c,d){return ai(this),this.i=null,c=Hi(this,c),Bf(this,c)&&(this.h-=this.g.get(c).length),this.g.set(c,[d]),this.h+=1,this},t.get=function(c,d){return c?(c=hf(this,c),c.length>0?String(c[0]):d):d};function df(c,d,f){uf(c,d),f.length>0&&(c.i=null,c.g.set(Hi(c,d),m(f)),c.h+=f.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const c=[],d=Array.from(this.g.keys());for(let C=0;C<d.length;C++){var f=d[C];const P=$s(f);f=hf(this,f);for(let L=0;L<f.length;L++){let X=P;f[L]!==""&&(X+="="+$s(f[L])),c.push(X)}}return this.i=c.join("&")};function pf(c){const d=new ro;return d.i=c.i,c.g&&(d.g=new Map(c.g),d.h=c.h),d}function Hi(c,d){return d=String(d),c.j&&(d=d.toLowerCase()),d}function Cv(c,d){d&&!c.j&&(ai(c),c.i=null,c.g.forEach(function(f,C){const P=C.toLowerCase();C!=P&&(uf(this,C),df(this,P,f))},c)),c.j=d}function Ev(c,d){const f=new Ys;if(o.Image){const C=new Image;C.onload=h(gr,f,"TestLoadImage: loaded",!0,d,C),C.onerror=h(gr,f,"TestLoadImage: error",!1,d,C),C.onabort=h(gr,f,"TestLoadImage: abort",!1,d,C),C.ontimeout=h(gr,f,"TestLoadImage: timeout",!1,d,C),o.setTimeout(function(){C.ontimeout&&C.ontimeout()},1e4),C.src=c}else d(!1)}function yv(c,d){const f=new Ys,C=new AbortController,P=setTimeout(()=>{C.abort(),gr(f,"TestPingServer: timeout",!1,d)},1e4);fetch(c,{signal:C.signal}).then(L=>{clearTimeout(P),L.ok?gr(f,"TestPingServer: ok",!0,d):gr(f,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(P),gr(f,"TestPingServer: error",!1,d)})}function gr(c,d,f,C,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),C(f)}catch{}}function xv(){this.g=new rv}function Lu(c){this.i=c.Sb||null,this.h=c.ab||!1}p(Lu,Up),Lu.prototype.g=function(){return new Qa(this.i,this.h)};function Qa(c,d){Et.call(this),this.H=c,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}p(Qa,Et),t=Qa.prototype,t.open=function(c,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=c,this.D=d,this.readyState=1,so(this)},t.send=function(c){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const d={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};c&&(d.body=c),(this.H||o).fetch(new Request(this.D,d)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,io(this)),this.readyState=0},t.Pa=function(c){if(this.g&&(this.l=c,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=c.headers,this.readyState=2,so(this)),this.g&&(this.readyState=3,so(this),this.g)))if(this.responseType==="arraybuffer")c.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in c){if(this.j=c.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;ff(this)}else c.text().then(this.Oa.bind(this),this.ga.bind(this))};function ff(c){c.j.read().then(c.Ma.bind(c)).catch(c.ga.bind(c))}t.Ma=function(c){if(this.g){if(this.o&&c.value)this.response.push(c.value);else if(!this.o){var d=c.value?c.value:new Uint8Array(0);(d=this.B.decode(d,{stream:!c.done}))&&(this.response=this.responseText+=d)}c.done?io(this):so(this),this.readyState==3&&ff(this)}},t.Oa=function(c){this.g&&(this.response=this.responseText=c,io(this))},t.Na=function(c){this.g&&(this.response=c,io(this))},t.ga=function(){this.g&&io(this)};function io(c){c.readyState=4,c.l=null,c.j=null,c.B=null,so(c)}t.setRequestHeader=function(c,d){this.A.append(c,d)},t.getResponseHeader=function(c){return this.h&&this.h.get(c.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const c=[],d=this.h.entries();for(var f=d.next();!f.done;)f=f.value,c.push(f[0]+": "+f[1]),f=d.next();return c.join(`\r
`)};function so(c){c.onreadystatechange&&c.onreadystatechange.call(c)}Object.defineProperty(Qa.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(c){this.m=c?"include":"same-origin"}});function gf(c){let d="";return J(c,function(f,C){d+=C,d+=":",d+=f,d+=`\r
`}),d}function Ou(c,d,f){e:{for(C in f){var C=!1;break e}C=!0}C||(f=gf(f),typeof c=="string"?f!=null&&$s(f):Le(c,d,f))}function Ke(c){Et.call(this),this.headers=new Map,this.L=c||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}p(Ke,Et);var vv=/^https?$/i,Dv=["POST","PUT"];t=Ke.prototype,t.Fa=function(c){this.H=c},t.ea=function(c,d,f,C){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+c);d=d?d.toUpperCase():"GET",this.D=c,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Yp.g(),this.g.onreadystatechange=g(B(this.Ca,this));try{this.B=!0,this.g.open(d,String(c),!0),this.B=!1}catch(L){mf(this,L);return}if(c=f||"",f=new Map(this.headers),C)if(Object.getPrototypeOf(C)===Object.prototype)for(var P in C)f.set(P,C[P]);else if(typeof C.keys=="function"&&typeof C.get=="function")for(const L of C.keys())f.set(L,C.get(L));else throw Error("Unknown input type for opt_headers: "+String(C));C=Array.from(f.keys()).find(L=>L.toLowerCase()=="content-type"),P=o.FormData&&c instanceof o.FormData,!(Array.prototype.indexOf.call(Dv,d,void 0)>=0)||C||P||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[L,X]of f)this.g.setRequestHeader(L,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(c),this.v=!1}catch(L){mf(this,L)}};function mf(c,d){c.h=!1,c.g&&(c.j=!0,c.g.abort(),c.j=!1),c.l=d,c.o=5,Cf(c),Ya(c)}function Cf(c){c.A||(c.A=!0,It(c,"complete"),It(c,"error"))}t.abort=function(c){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=c||7,It(this,"complete"),It(this,"abort"),Ya(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ya(this,!0)),Ke.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?Ef(this):this.Xa())},t.Xa=function(){Ef(this)};function Ef(c){if(c.h&&typeof s<"u"){if(c.v&&mr(c)==4)setTimeout(c.Ca.bind(c),0);else if(It(c,"readystatechange"),mr(c)==4){c.h=!1;try{const L=c.ca();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var f;if(!(f=d)){var C;if(C=L===0){let X=String(c.D).match(lf)[1]||null;!X&&o.self&&o.self.location&&(X=o.self.location.protocol.slice(0,-1)),C=!vv.test(X?X.toLowerCase():"")}f=C}if(f)It(c,"complete"),It(c,"success");else{c.o=6;try{var P=mr(c)>2?c.g.statusText:""}catch{P=""}c.l=P+" ["+c.ca()+"]",Cf(c)}}finally{Ya(c)}}}}function Ya(c,d){if(c.g){c.m&&(clearTimeout(c.m),c.m=null);const f=c.g;c.g=null,d||It(c,"ready");try{f.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function mr(c){return c.g?c.g.readyState:0}t.ca=function(){try{return mr(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(c){if(this.g){var d=this.g.responseText;return c&&d.indexOf(c)==0&&(d=d.substring(c.length)),nv(d)}};function yf(c){try{if(!c.g)return null;if("response"in c.g)return c.g.response;switch(c.F){case"":case"text":return c.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in c.g)return c.g.mozResponseArrayBuffer}return null}catch{return null}}function wv(c){const d={};c=(c.g&&mr(c)>=2&&c.g.getAllResponseHeaders()||"").split(`\r
`);for(let C=0;C<c.length;C++){if(y(c[C]))continue;var f=lv(c[C]);const P=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const L=d[P]||[];d[P]=L,L.push(f)}se(d,function(C){return C.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function oo(c,d,f){return f&&f.internalChannelParams&&f.internalChannelParams[c]||d}function xf(c){this.za=0,this.i=[],this.j=new Ys,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=oo("failFast",!1,c),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=oo("baseRetryDelayMs",5e3,c),this.Za=oo("retryDelaySeedMs",1e4,c),this.Ta=oo("forwardChannelMaxRetries",2,c),this.va=oo("forwardChannelRequestTimeoutMs",2e4,c),this.ma=c&&c.xmlHttpFactory||void 0,this.Ua=c&&c.Rb||void 0,this.Aa=c&&c.useFetchStreams||!1,this.O=void 0,this.L=c&&c.supportsCrossDomainXhr||!1,this.M="",this.h=new nf(c&&c.concurrentRequestLimit),this.Ba=new xv,this.S=c&&c.fastHandshake||!1,this.R=c&&c.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=c&&c.Pb||!1,c&&c.ua&&this.j.ua(),c&&c.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&c&&c.detectBufferingProxy||!1,this.ia=void 0,c&&c.longPollingTimeout&&c.longPollingTimeout>0&&(this.ia=c.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=xf.prototype,t.ka=8,t.I=1,t.connect=function(c,d,f,C){St(0),this.W=c,this.H=d||{},f&&C!==void 0&&(this.H.OSID=f,this.H.OAID=C),this.F=this.X,this.J=Ff(this,null,this.W),Xa(this)};function ju(c){if(vf(c),c.I==3){var d=c.V++,f=An(c.J);if(Le(f,"SID",c.M),Le(f,"RID",d),Le(f,"TYPE","terminate"),ao(c,f),d=new pr(c,c.j,d),d.M=2,d.A=Wa(An(f)),f=!1,o.navigator&&o.navigator.sendBeacon)try{f=o.navigator.sendBeacon(d.A.toString(),"")}catch{}!f&&o.Image&&(new Image().src=d.A,f=!0),f||(d.g=Af(d.j,null),d.g.ea(d.A)),d.F=Date.now(),Ka(d)}Sf(c)}function $a(c){c.g&&(Mu(c),c.g.cancel(),c.g=null)}function vf(c){$a(c),c.v&&(o.clearTimeout(c.v),c.v=null),Za(c),c.h.cancel(),c.m&&(typeof c.m=="number"&&o.clearTimeout(c.m),c.m=null)}function Xa(c){if(!rf(c.h)&&!c.m){c.m=!0;var d=c.Ea;K||E(),Y||(K(),Y=!0),b.add(d,c),c.D=0}}function bv(c,d){return sf(c.h)>=c.h.j-(c.m?1:0)?!1:c.m?(c.i=d.G.concat(c.i),!0):c.I==1||c.I==2||c.D>=(c.Sa?0:c.Ta)?!1:(c.m=Qs(B(c.Ea,c,d),If(c,c.D)),c.D++,!0)}t.Ea=function(c){if(this.m)if(this.m=null,this.I==1){if(!c){this.V=Math.floor(Math.random()*1e5),c=this.V++;const P=new pr(this,this.j,c);let L=this.o;if(this.U&&(L?(L=de(L),hr(L,this.U)):L=this.U),this.u!==null||this.R||(P.J=L,L=null),this.S)e:{for(var d=0,f=0;f<this.i.length;f++){t:{var C=this.i[f];if("__data__"in C.map&&(C=C.map.__data__,typeof C=="string")){C=C.length;break t}C=void 0}if(C===void 0)break;if(d+=C,d>4096){d=f;break e}if(d===4096||f===this.i.length-1){d=f+1;break e}}d=1e3}else d=1e3;d=wf(this,P,d),f=An(this.J),Le(f,"RID",c),Le(f,"CVER",22),this.G&&Le(f,"X-HTTP-Session-Id",this.G),ao(this,f),L&&(this.R?d="headers="+$s(gf(L))+"&"+d:this.u&&Ou(f,this.u,L)),ku(this.h,P),this.Ra&&Le(f,"TYPE","init"),this.S?(Le(f,"$req",d),Le(f,"SID","null"),P.U=!0,Fu(P,f,null)):Fu(P,f,d),this.I=2}}else this.I==3&&(c?Df(this,c):this.i.length==0||rf(this.h)||Df(this))};function Df(c,d){var f;d?f=d.l:f=c.V++;const C=An(c.J);Le(C,"SID",c.M),Le(C,"RID",f),Le(C,"AID",c.K),ao(c,C),c.u&&c.o&&Ou(C,c.u,c.o),f=new pr(c,c.j,f,c.D+1),c.u===null&&(f.J=c.o),d&&(c.i=d.G.concat(c.i)),d=wf(c,f,1e3),f.H=Math.round(c.va*.5)+Math.round(c.va*.5*Math.random()),ku(c.h,f),Fu(f,C,d)}function ao(c,d){c.H&&J(c.H,function(f,C){Le(d,C,f)}),c.l&&J({},function(f,C){Le(d,C,f)})}function wf(c,d,f){f=Math.min(c.i.length,f);const C=c.l?B(c.l.Ka,c.l,c):null;e:{var P=c.i;let fe=-1;for(;;){const rt=["count="+f];fe==-1?f>0?(fe=P[0].g,rt.push("ofs="+fe)):fe=0:rt.push("ofs="+fe);let Ae=!0;for(let ct=0;ct<f;ct++){var L=P[ct].g;const Nn=P[ct].map;if(L-=fe,L<0)fe=Math.max(0,P[ct].g-100),Ae=!1;else try{L="req"+L+"_"||"";try{var X=Nn instanceof Map?Nn:Object.entries(Nn);for(const[ci,Cr]of X){let Er=Cr;l(Cr)&&(Er=bu(Cr)),rt.push(L+ci+"="+encodeURIComponent(Er))}}catch(ci){throw rt.push(L+"type="+encodeURIComponent("_badmap")),ci}}catch{C&&C(Nn)}}if(Ae){X=rt.join("&");break e}}X=void 0}return c=c.i.splice(0,f),d.G=c,X}function bf(c){if(!c.g&&!c.v){c.Y=1;var d=c.Da;K||E(),Y||(K(),Y=!0),b.add(d,c),c.A=0}}function Vu(c){return c.g||c.v||c.A>=3?!1:(c.Y++,c.v=Qs(B(c.Da,c),If(c,c.A)),c.A++,!0)}t.Da=function(){if(this.v=null,_f(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var c=4*this.T;this.j.info("BP detection timer enabled: "+c),this.B=Qs(B(this.Wa,this),c)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,St(10),$a(this),_f(this))};function Mu(c){c.B!=null&&(o.clearTimeout(c.B),c.B=null)}function _f(c){c.g=new pr(c,c.j,"rpc",c.Y),c.u===null&&(c.g.J=c.o),c.g.P=0;var d=An(c.na);Le(d,"RID","rpc"),Le(d,"SID",c.M),Le(d,"AID",c.K),Le(d,"CI",c.F?"0":"1"),!c.F&&c.ia&&Le(d,"TO",c.ia),Le(d,"TYPE","xmlhttp"),ao(c,d),c.u&&c.o&&Ou(d,c.u,c.o),c.O&&(c.g.H=c.O);var f=c.g;c=c.ba,f.M=1,f.A=Wa(An(d)),f.u=null,f.R=!0,Zp(f,c)}t.Va=function(){this.C!=null&&(this.C=null,$a(this),Vu(this),St(19))};function Za(c){c.C!=null&&(o.clearTimeout(c.C),c.C=null)}function Tf(c,d){var f=null;if(c.g==d){Za(c),Mu(c),c.g=null;var C=2}else if(Ru(c.h,d))f=d.G,of(c.h,d),C=1;else return;if(c.I!=0){if(d.o)if(C==1){f=d.u?d.u.length:0,d=Date.now()-d.F;var P=c.D;C=Ja(),It(C,new Wp(C,f)),Xa(c)}else bf(c);else if(P=d.m,P==3||P==0&&d.X>0||!(C==1&&bv(c,d)||C==2&&Vu(c)))switch(f&&f.length>0&&(d=c.h,d.i=d.i.concat(f)),P){case 1:li(c,5);break;case 4:li(c,10);break;case 3:li(c,6);break;default:li(c,2)}}}function If(c,d){let f=c.Qa+Math.floor(Math.random()*c.Za);return c.isActive()||(f*=2),f*d}function li(c,d){if(c.j.info("Error code "+d),d==2){var f=B(c.bb,c),C=c.Ua;const P=!C;C=new fr(C||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Zs(C,"https"),Wa(C),P?Ev(C.toString(),f):yv(C.toString(),f)}else St(2);c.I=0,c.l&&c.l.pa(d),Sf(c),vf(c)}t.bb=function(c){c?(this.j.info("Successfully pinged google.com"),St(2)):(this.j.info("Failed to ping google.com"),St(1))};function Sf(c){if(c.I=0,c.ja=[],c.l){const d=af(c.h);(d.length!=0||c.i.length!=0)&&(v(c.ja,d),v(c.ja,c.i),c.h.i.length=0,m(c.i),c.i.length=0),c.l.oa()}}function Ff(c,d,f){var C=f instanceof fr?An(f):new fr(f);if(C.g!="")d&&(C.g=d+"."+C.g),eo(C,C.u);else{var P=o.location;C=P.protocol,d=d?d+"."+P.hostname:P.hostname,P=+P.port;const L=new fr(null);C&&Zs(L,C),d&&(L.g=d),P&&eo(L,P),f&&(L.h=f),C=L}return f=c.G,d=c.wa,f&&d&&Le(C,f,d),Le(C,"VER",c.ka),ao(c,C),C}function Af(c,d,f){if(d&&!c.L)throw Error("Can't create secondary domain capable XhrIo object.");return d=c.Aa&&!c.ma?new Ke(new Lu({ab:f})):new Ke(c.ma),d.Fa(c.L),d}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function Nf(){}t=Nf.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function el(){}el.prototype.g=function(c,d){return new $t(c,d)};function $t(c,d){Et.call(this),this.g=new xf(d),this.l=c,this.h=d&&d.messageUrlParams||null,c=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(c?c["X-Client-Protocol"]="webchannel":c={"X-Client-Protocol":"webchannel"}),this.g.o=c,c=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(c?c["X-WebChannel-Content-Type"]=d.messageContentType:c={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.sa&&(c?c["X-WebChannel-Client-Profile"]=d.sa:c={"X-WebChannel-Client-Profile":d.sa}),this.g.U=c,(c=d&&d.Qb)&&!y(c)&&(this.g.u=c),this.A=d&&d.supportsCrossDomainXhr||!1,this.v=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!y(d)&&(this.g.G=d,c=this.h,c!==null&&d in c&&(c=this.h,d in c&&delete c[d])),this.j=new Ui(this)}p($t,Et),$t.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},$t.prototype.close=function(){ju(this.g)},$t.prototype.o=function(c){var d=this.g;if(typeof c=="string"){var f={};f.__data__=c,c=f}else this.v&&(f={},f.__data__=bu(c),c=f);d.i.push(new Bv(d.Ya++,c)),d.I==3&&Xa(d)},$t.prototype.N=function(){this.g.l=null,delete this.j,ju(this.g),delete this.g,$t.Z.N.call(this)};function Rf(c){_u.call(this),c.__headers__&&(this.headers=c.__headers__,this.statusCode=c.__status__,delete c.__headers__,delete c.__status__);var d=c.__sm__;if(d){e:{for(const f in d){c=f;break e}c=void 0}(this.i=c)&&(c=this.i,d=d!==null&&c in d?d[c]:void 0),this.data=d}else this.data=c}p(Rf,_u);function kf(){Tu.call(this),this.status=1}p(kf,Tu);function Ui(c){this.g=c}p(Ui,Nf),Ui.prototype.ra=function(){It(this.g,"a")},Ui.prototype.qa=function(c){It(this.g,new Rf(c))},Ui.prototype.pa=function(c){It(this.g,new kf)},Ui.prototype.oa=function(){It(this.g,"b")},el.prototype.createWebChannel=el.prototype.g,$t.prototype.send=$t.prototype.o,$t.prototype.open=$t.prototype.m,$t.prototype.close=$t.prototype.close,ey=function(){return new el},ZE=function(){return Ja()},XE=si,Fh={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},qa.NO_ERROR=0,qa.TIMEOUT=8,qa.HTTP_ERROR=6,zl=qa,Qp.COMPLETE="complete",$E=Qp,zp.EventType=Ks,Ks.OPEN="a",Ks.CLOSE="b",Ks.ERROR="c",Ks.MESSAGE="d",Et.prototype.listen=Et.prototype.J,Do=zp,Ke.prototype.listenOnce=Ke.prototype.K,Ke.prototype.getLastError=Ke.prototype.Ha,Ke.prototype.getLastErrorCode=Ke.prototype.ya,Ke.prototype.getStatus=Ke.prototype.ca,Ke.prototype.getResponseJson=Ke.prototype.La,Ke.prototype.getResponseText=Ke.prototype.la,Ke.prototype.send=Ke.prototype.ea,Ke.prototype.setWithCredentials=Ke.prototype.Fa,YE=Ke}).apply(typeof El<"u"?El:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.8.6
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository github:le0pard/re2js
* @license MIT
*/var Ne,U=(Ne=class{},W(Ne,"FOLD_CASE",1),W(Ne,"LITERAL",2),W(Ne,"CLASS_NL",4),W(Ne,"DOT_NL",8),W(Ne,"ONE_LINE",16),W(Ne,"NON_GREEDY",32),W(Ne,"PERL_X",64),W(Ne,"UNICODE_GROUPS",128),W(Ne,"WAS_DOLLAR",256),W(Ne,"LOOKBEHIND",512),W(Ne,"MATCH_NL",Ne.CLASS_NL|Ne.DOT_NL),W(Ne,"PERL",Ne.CLASS_NL|Ne.ONE_LINE|Ne.PERL_X|Ne.UNICODE_GROUPS),W(Ne,"POSIX",0),W(Ne,"UNANCHORED",0),W(Ne,"ANCHOR_START",1),W(Ne,"ANCHOR_BOTH",2),Ne);const Ji={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},ua=128,Ah=new Int32Array(ua),Nh=new Int32Array(ua),yl=65535;for(let t=0;t<ua;t++)t>=97&&t<=122?Ah[t]=t-32:Ah[t]=t,t>=65&&t<=90?Nh[t]=t+32:Nh[t]=t;var AB,V=(AB=class{static toUpperCase(t){if(t<ua)return Ah[t];const e=String.fromCodePoint(t).toUpperCase(),n=e.codePointAt(0)>yl?2:1;if(e.length>n)return t;const r=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),i=r.codePointAt(0)>yl?2:1;return r.length>i||r.codePointAt(0)!==t?t:e.codePointAt(0)}static toLowerCase(t){if(t<ua)return Nh[t];const e=String.fromCodePoint(t).toLowerCase(),n=e.codePointAt(0)>yl?2:1;if(e.length>n)return t;const r=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),i=r.codePointAt(0)>yl?2:1;return r.length>i||r.codePointAt(0)!==t?t:e.codePointAt(0)}},W(AB,"CODES",new Map([["\x07",7],["\b",8],["	",9],[`
`,10],["\v",11],["\f",12],["\r",13],[" ",32],['"',34],["$",36],["&",38],["'",39],["(",40],[")",41],["*",42],["+",43],["-",45],[".",46],["0",48],["1",49],["2",50],["3",51],["4",52],["5",53],["6",54],["7",55],["8",56],["9",57],[":",58],["<",60],[">",62],["?",63],["A",65],["B",66],["C",67],["F",70],["P",80],["Q",81],["U",85],["Z",90],["[",91],["\\",92],["]",93],["^",94],["_",95],["`",96],["a",97],["b",98],["f",102],["i",105],["m",109],["n",110],["r",114],["s",115],["t",116],["v",118],["x",120],["z",122],["{",123],["|",124],["}",125]])),AB),w=class{constructor(t,e=!1){this.data=t,this.isStride1=e,this.SIZE=e?2:3}getLo(t){return this.data[t*this.SIZE]}getHi(t){return this.data[t*this.SIZE+1]}getStride(t){return this.isStride1?1:this.data[t*this.SIZE+2]}get length(){return this.data.length/this.SIZE}};const ty=new Uint8Array(256);for(let t=0,e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-";t<64;t++)ty[e.charCodeAt(t)]=t;const ny=t=>{const e=[];let n=0,r=0;for(let i=0;i<t.length;i++){let s=ty[t.charCodeAt(i)];n|=(s&31)<<r,s&32?r+=5:(e.push(n),n=0,r=0)}return e},_=(t,e)=>{const n=ny(t),r=e?n.length/2:n.length/3,i=new Uint32Array(r*3);let s=0,o=0;for(let l=0;l<r;l++)s+=n[o++],i[l*3]=s,s+=n[o++],i[l*3+1]=s,i[l*3+2]=e?1:n[o++];return i},Ob=t=>{const e=ny(t),n=new Map;let r=0;for(let i=0;i<e.length;i+=2){r+=e[i];const s=e[i+1],o=s>>>1^-(s&1);n.set(r,r+o)}return n};var xl=class{constructor(t){this.initializer=t,this.cache=new Map}has(t){return t in this.initializer}get(t){if(this.cache.has(t))return this.cache.get(t);const e=this.initializer[t],n=e?e():null;return this.cache.set(t,n),n}},vr,jt=(vr=class{static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=Ob("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static get Print(){return this._Print||(this._Print=new w(_("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static get Upper(){return this.CATEGORIES.get("Lu")}},W(vr,"_CASE_ORBIT",null),W(vr,"_Print",null),W(vr,"CATEGORIES",new xl({C:()=>new w(_("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new w(_("AfgDgB",!0)),Cf:()=>new w(_("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new w(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new w(_("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new w(_("gg2B--B",!0)),L:()=>new w(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new w(_("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new w(_("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new w(_("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new w(_("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new w(_("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new w(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new w(_("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new w(_("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new w(_("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new w(_("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new w(_("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new w(_("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new w(_("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new w(_("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new w(_("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new w(_("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new w(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new w(_("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new w(_("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new w(_("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new w(_("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new w(_("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new w(_("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new w(_("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new w(_("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new w(_("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new w(_("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new w(_("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new w(_("ohIA",!0)),Zp:()=>new w(_("phIA",!0)),Zs:()=>new w(_("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new w(_("wBJIFbF",!0)),Alphabetic:()=>new w(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new w(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new w(_("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new w(_("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new w(_("7-8DE",!0)),Emoji_Modifier_Base:()=>new w(_("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new w(_("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new w(_("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new w(_("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new w(_("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new w(_("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new w(_("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new w(_("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new w(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new w(_("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))})),W(vr,"SCRIPTS",new xl({Adlam:()=>new w(_("go6DrCFJFB",!0)),Ahom:()=>new w(_("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new w(_("ggxCmS",!0)),Arabic:()=>new w(_("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new w(_("xpBlBDxBDCks9BE",!0)),Avestan:()=>new w(_("g4iC1BEG",!0)),Balinese:()=>new w(_("g4GsCCxB",!0)),Bamum:()=>new w(_("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new w(_("w26CdDF",!0)),Batak:()=>new w(_("g+GzBJD",!0)),Bengali:()=>new w(_("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new w(_("g17CYDY",!0)),Bhaiksuki:()=>new w(_("ggnCICsBCNLc",!0)),Bopomofo:()=>new w(_("qXB6wLqBxDf",!0)),Brahmi:()=>new w(_("ggkCtCFjBKA",!0)),Braille:()=>new w(_("ggK-H",!0)),Buginese:()=>new w(_("gwGbDB",!0)),Buhid:()=>new w(_("g6FT",!0)),Canadian_Aboriginal:()=>new w(_("ggF-TxRlC7tgCP",!0)),Carian:()=>new w(_("g1gCwB",!0)),Caucasian_Albanian:()=>new w(_("wphCzBMA",!0)),Chakma:()=>new w(_("gokC0BCR",!0)),Cham:()=>new w(_("gwqB2BKNDJDD",!0)),Cherokee:()=>new w(_("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new w(_("w9jCb",!0)),Common:()=>new w(_("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new w(_("ifNxkKzDGG",!0)),Cuneiform:()=>new w(_("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new w(_("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new w(_("w8rCiD",!0)),Cyrillic:()=>new w(_("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new w(_("gghCvC",!0)),Devanagari:()=>new w(_("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new w(_("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new w(_("ggmC7B",!0)),Duployan:()=>new w(_("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new w(_("ggsC1iBL68D",!0)),Elbasan:()=>new w(_("gohCnB",!0)),Elymaic:()=>new w(_("g-jCW",!0)),Ethiopic:()=>new w(_("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new w(_("gqjClBEcJB",!0)),Georgian:()=>new w(_("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new w(_("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new w(_("w5gCa",!0)),Grantha:()=>new w(_("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new w(_("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new w(_("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new w(_("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new w(_("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new w(_("go4C5B",!0)),Han:()=>new w(_("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new w(_("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new w(_("gojCnBJJ",!0)),Hanunoo:()=>new w(_("g5FU",!0)),Hatran:()=>new w(_("gniCSCBGE",!0)),Hebrew:()=>new w(_("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new w(_("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new w(_("giiCVCI",!0)),Inherited:()=>new w(_("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new w(_("g7iCSGH",!0)),Inscriptional_Parthian:()=>new w(_("g6iCVDH",!0)),Javanese:()=>new w(_("gsqBtCDJFB",!0)),Kaithi:()=>new w(_("gkkCiCLA",!0)),Kannada:()=>new w(_("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new w(_("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new w(_("g4nCQCoBEc",!0)),Kayah_Li:()=>new w(_("goqBtBCA",!0)),Kharoshthi:()=>new w(_("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new w(_("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new w(_("g8F9CDJHJnPf",!0)),Khojki:()=>new w(_("gwkCRCuB",!0)),Khudawadi:()=>new w(_("w1kC6BGJ",!0)),Kirat_Rai:()=>new w(_("gq7C5B",!0)),Lao:()=>new w(_("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new w(_("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new w(_("ggH3BEOEC",!0)),Limbu:()=>new w(_("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new w(_("gwhC2JKVLH",!0)),Linear_B:()=>new w(_("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new w(_("wmpBvBx1eA",!0)),Lycian:()=>new w(_("g0gCc",!0)),Lydian:()=>new w(_("gpiCZGA",!0)),Mahajani:()=>new w(_("wqkCmB",!0)),Makasar:()=>new w(_("g3nCY",!0)),Malayalam:()=>new w(_("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new w(_("giCbDA",!0)),Manichaean:()=>new w(_("g2iCmBFL",!0)),Marchen:()=>new w(_("wjnCfDVCN",!0)),Masaram_Gondi:()=>new w(_("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new w(_("gy7C6C",!0)),Meetei_Mayek:()=>new w(_("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new w(_("gg6DkGDP",!0)),Meroitic_Cursive:()=>new w(_("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new w(_("gsiCf",!0)),Miao:()=>new w(_("g47CqCF4BIQ",!0)),Modi:()=>new w(_("gwlCkCMJ",!0)),Mongolian:()=>new w(_("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new w(_("gy6CeCJFB",!0)),Multani:()=>new w(_("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new w(_("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new w(_("gkiCeJI",!0)),Nag_Mundari:()=>new w(_("wm5DpB",!0)),Nandinagari:()=>new w(_("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new w(_("gsGrBFZHKEB",!0)),Newa:()=>new w(_("gglC7CCE",!0)),Nko:()=>new w(_("g+B6BDC",!0)),Nushu:()=>new w(_("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new w(_("go4DsBENDJFB",!0)),Ogham:()=>new w(_("g0Fc",!0)),Ol_Chiki:()=>new w(_("wiHvB",!0)),Ol_Onal:()=>new w(_("wu5DqBFA",!0)),Old_Hungarian:()=>new w(_("gkjCyBOyBIF",!0)),Old_Italic:()=>new w(_("g4gCjBKC",!0)),Old_North_Arabian:()=>new w(_("g0iCf",!0)),Old_Permic:()=>new w(_("w6gCqB",!0)),Old_Persian:()=>new w(_("g9gCjBFN",!0)),Old_Sogdian:()=>new w(_("g4jCnB",!0)),Old_South_Arabian:()=>new w(_("gziCf",!0)),Old_Turkic:()=>new w(_("ggjCoC",!0)),Old_Uyghur:()=>new w(_("w7jCZ",!0)),Oriya:()=>new w(_("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new w(_("wlhCjBFjB",!0)),Osmanya:()=>new w(_("gkhCdDJ",!0)),Pahawh_Hmong:()=>new w(_("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new w(_("gjiCf",!0)),Pau_Cin_Hau:()=>new w(_("g2mC4B",!0)),Phags_Pa:()=>new w(_("giqB3B",!0)),Phoenician:()=>new w(_("goiCbEA",!0)),Psalter_Pahlavi:()=>new w(_("g8iCRIDNG",!0)),Rejang:()=>new w(_("wpqBjBMA",!0)),Runic:()=>new w(_("g1FqCEK",!0)),Samaritan:()=>new w(_("ggCtBDO",!0)),Saurashtra:()=>new w(_("gkqBlCJL",!0)),Sharada:()=>new w(_("gskC-ChsCH",!0)),Shavian:()=>new w(_("wihCvB",!0)),Siddham:()=>new w(_("gslC1BDlB",!0)),Sidetic:()=>new w(_("gqiCZ",!0)),SignWriting:()=>new w(_("gg2DrUQECO",!0)),Sinhala:()=>new w(_("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new w(_("w5jCpB",!0)),Sora_Sompeng:()=>new w(_("wmkCYIJ",!0)),Soyombo:()=>new w(_("wymCyC",!0)),Sundanese:()=>new w(_("g8G-BhIH",!0)),Sunuwar:()=>new w(_("g+mChBPJ",!0)),Syloti_Nagri:()=>new w(_("ggqBsB",!0)),Syriac:()=>new w(_("g4BNC7BDCxIK",!0)),Tagalog:()=>new w(_("g4FVKA",!0)),Tagbanwa:()=>new w(_("g7FMCCCB",!0)),Tai_Le:()=>new w(_("wqGdDE",!0)),Tai_Tham:()=>new w(_("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new w(_("g0qBiCZE",!0)),Tai_Yo:()=>new w(_("g25DeCVJB",!0)),Takri:()=>new w(_("g0lC5BHJ",!0)),Tamil:()=>new w(_("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new w(_("wz6CuCCJ",!0)),Tangut:()=>new w(_("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new w(_("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new w(_("g8BxB",!0)),Thai:()=>new w(_("hwD5BGb",!0)),Tibetan:()=>new w(_("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new w(_("wpL3BIBPA",!0)),Tirhuta:()=>new w(_("gklCnCJJ",!0)),Todhri:()=>new w(_("guhCzB",!0)),Tolong_Siki:()=>new w(_("wtnCrBFJ",!0)),Toto:()=>new w(_("w04De",!0)),Tulu_Tigalari:()=>new w(_("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new w(_("g8gCdCA",!0)),Unknown:()=>new w(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new w(_("gopBrJ",!0)),Vithkuqi:()=>new w(_("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new w(_("g24D5BGA",!0)),Warang_Citi:()=>new w(_("glmCyCNA",!0)),Yezidi:()=>new w(_("g0jCpBCCDB",!0)),Yi:()=>new w(_("ggoBskBE2B",!0)),Zanabazar_Square:()=>new w(_("gwmCnC",!0))})),W(vr,"FOLD_CATEGORIES",new xl({L:()=>new w(_("laA",!0)),LC:()=>new w(_("laA",!0)),Ll:()=>new w(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new w(_("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new w(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new w(_("5cgBgBlgHAB",!1)),Mn:()=>new w(_("5cgBgBlgHAB",!1)),Emoji:()=>new w(_("8mJA",!0)),Extended_Pictographic:()=>new w(_("8mJA",!0)),Lowercase:()=>new w(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new w(_("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new w(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))})),W(vr,"FOLD_SCRIPT",new xl({Common:()=>new w(_("8cgBgB",!1)),Greek:()=>new w(_("1FwUwU",!1)),Inherited:()=>new w(_("5cgBgBlgHAB",!1))})),vr),Re,ne=(Re=class{static is32(e,n){let r=0,i=e.length;for(;r<i;){const s=r+Math.floor((i-r)/2),o=e.getLo(s),l=e.getHi(s);if(o<=n&&n<=l){const u=e.getStride(s);return(n-o)%u===0}n<o?i=s:r=s+1}return!1}static is(e,n){if(n<=Re.MAX_LATIN1){for(let r=0;r<e.length;r++){if(n>e.getHi(r))continue;const i=e.getLo(r);if(n<i)return!1;const s=e.getStride(r);return(n-i)%s===0}return!1}return e.length>0&&n>=e.getLo(0)&&Re.is32(e,n)}static isUpper(e){if(e<=Re.MAX_LATIN1){const n=String.fromCodePoint(e);return n.toUpperCase()===n&&n.toLowerCase()!==n}return Re.is(jt.Upper,e)}static isPrint(e){return e<=Re.MAX_LATIN1?e>=32&&e<Re.MAX_ASCII||e>=161&&e!==173:Re.is(jt.Print,e)}static simpleFold(e){if(jt.CASE_ORBIT.has(e))return jt.CASE_ORBIT.get(e);const n=V.toLowerCase(e);return n!==e?n:V.toUpperCase(e)}static equalsIgnoreCase(e,n){if(e===n)return!0;if(e<0||n<0)return!1;if(e<=Re.MAX_ASCII&&n<=Re.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=n&&n<=90&&(n|=32),e===n;for(let r=Re.simpleFold(e);r!==e;r=Re.simpleFold(r))if(r===n)return!0;return!1}},W(Re,"MAX_RUNE",1114111),W(Re,"MAX_ASCII",127),W(Re,"MAX_LATIN1",255),W(Re,"MAX_BMP",65535),W(Re,"MIN_FOLD",65),W(Re,"MAX_FOLD",125251),W(Re,"MIN_HIGH_SURROGATE",55296),W(Re,"MAX_HIGH_SURROGATE",56319),W(Re,"MIN_LOW_SURROGATE",56320),W(Re,"MAX_LOW_SURROGATE",57343),W(Re,"MIN_SUPPLEMENTARY_CODE_POINT",65536),Re);const qd=256,ry=new Uint8Array(qd);for(let t=0;t<qd;t++)ry[t]=97<=t&&t<=122||65<=t&&t<=90||48<=t&&t<=57||t===95?1:0;let CB=null,EB=null;var Ve,ae=(Ve=class{static emptyInts(){return[]}static isByteArray(e){return Array.isArray(e)||e instanceof Uint8Array}static isalnum(e){return V.CODES.get("0")<=e&&e<=V.CODES.get("9")||V.CODES.get("a")<=e&&e<=V.CODES.get("z")||V.CODES.get("A")<=e&&e<=V.CODES.get("Z")}static unhex(e){return V.CODES.get("0")<=e&&e<=V.CODES.get("9")?e-V.CODES.get("0"):V.CODES.get("a")<=e&&e<=V.CODES.get("f")?e-V.CODES.get("a")+10:V.CODES.get("A")<=e&&e<=V.CODES.get("F")?e-V.CODES.get("A")+10:-1}static escapeRune(e){let n="";if(ne.isPrint(e))Ve.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(n+="\\"),n+=String.fromCodePoint(e);else switch(e){case V.CODES.get('"'):n+='\\"';break;case V.CODES.get("\\"):n+="\\\\";break;case V.CODES.get("	"):n+="\\t";break;case V.CODES.get(`
`):n+="\\n";break;case V.CODES.get("\r"):n+="\\r";break;case V.CODES.get("\b"):n+="\\b";break;case V.CODES.get("\f"):n+="\\f";break;default:{let r=e.toString(16);e<256?(n+="\\x",r.length===1&&(n+="0"),n+=r):n+=`\\x{${r}}`;break}}return n}static stringToRunes(e){const n=String(e),r=[];let i=0;for(;i<n.length;){const s=n.codePointAt(i);r.push(s),i+=s>ne.MAX_BMP?2:1}return r}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<qd?ry[e]===1:!1}static emptyOpContext(e,n){let r=0;return e<0&&(r|=Ve.EMPTY_BEGIN_TEXT|Ve.EMPTY_BEGIN_LINE),e===10&&(r|=Ve.EMPTY_BEGIN_LINE),n<0&&(r|=Ve.EMPTY_END_TEXT|Ve.EMPTY_END_LINE),n===10&&(r|=Ve.EMPTY_END_LINE),Ve.isWordRune(e)!==Ve.isWordRune(n)?r|=Ve.EMPTY_WORD_BOUNDARY:r|=Ve.EMPTY_NO_WORD_BOUNDARY,r}static quoteMeta(e){return e.split("").map(n=>Ve.METACHARACTERS.indexOf(n)>=0?`\\${n}`:n).join("")}static charCount(e){return e>ne.MAX_BMP?2:1}static toArray(e){const n=e.length,r=new Array(n);for(let i=0;i<n;i++)r[i]=e[i];return r}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return CB||(CB=new TextEncoder),CB.encode(e);{let n=[],r=0;for(let i=0;i<e.length;i++){let s=e.charCodeAt(i);s<128?n[r++]=s:s<2048?(n[r++]=s>>6|192,n[r++]=s&63|128):(s&64512)===ne.MIN_HIGH_SURROGATE&&i+1<e.length&&(e.charCodeAt(i+1)&64512)===ne.MIN_LOW_SURROGATE?(s=ne.MIN_SUPPLEMENTARY_CODE_POINT+((s&1023)<<10)+(e.charCodeAt(++i)&1023),n[r++]=s>>18|240,n[r++]=s>>12&63|128,n[r++]=s>>6&63|128,n[r++]=s&63|128):(n[r++]=s>>12|224,n[r++]=s>>6&63|128,n[r++]=s&63|128)}return n}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){EB||(EB=new TextDecoder("utf-8"));const n=e instanceof Uint8Array?e:new Uint8Array(e);return EB.decode(n)}else{let n=[],r=0,i=0;for(;r<e.length;){let s=e[r++];if(s<128)n[i++]=String.fromCharCode(s);else if(s>191&&s<224){let o=e[r++];n[i++]=String.fromCharCode((s&31)<<6|o&63)}else if(s>239&&s<365){let o=e[r++],l=e[r++],u=e[r++],B=((s&7)<<18|(o&63)<<12|(l&63)<<6|u&63)-ne.MIN_SUPPLEMENTARY_CODE_POINT;n[i++]=String.fromCharCode(ne.MIN_HIGH_SURROGATE+(B>>10)),n[i++]=String.fromCharCode(ne.MIN_LOW_SURROGATE+(B&1023))}else{let o=e[r++],l=e[r++];n[i++]=String.fromCharCode((s&15)<<12|(o&63)<<6|l&63)}}return n.join("")}}},W(Ve,"METACHARACTERS","\\.+*?()|[]{}^$"),W(Ve,"EMPTY_BEGIN_LINE",1),W(Ve,"EMPTY_END_LINE",2),W(Ve,"EMPTY_BEGIN_TEXT",4),W(Ve,"EMPTY_END_TEXT",8),W(Ve,"EMPTY_WORD_BOUNDARY",16),W(Ve,"EMPTY_NO_WORD_BOUNDARY",32),W(Ve,"EMPTY_ALL",-1),Ve);const iy=(t=[],e=0)=>{const n=Object.create(null);for(let r=0;r<t.length;r++){const i=t[r],s=e+r;n[i]=s,n[s]=i}return Object.freeze(n)};var Ar,Ni=(Ar=class{getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Ar.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Ar.Encoding.UTF_16}},W(Ar,"Encoding",iy(["UTF_16","UTF_8"])),Ar),tm=class extends Ni{constructor(t=null){super(),this.bytes=t}getEncoding(){return Ni.Encoding.UTF_8}asCharSequence(){return ae.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},jb=class extends Ni{constructor(t=null){super(),this.charSequence=t}getEncoding(){return Ni.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return ae.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Ci=class{static utf16(t){return new jb(t)}static utf8(t){return ae.isByteArray(t)?new tm(t):new tm(ae.stringToUtf8ByteArray(t))}},At=class{static EOF(){return-8}constructor(){this.end=0}canCheckPrefix(){return!0}endPos(){return this.end}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},Vb=class extends At{constructor(t,e=0,n=t.length){super(),this.bytes=t,this.start=e,this.end=n}hasString(t,e){const n=t.bytes;if(n.length===0)return!0;const r=this.indexOf(this.bytes,n,this.start+e);return r!==-1&&r<=this.end-n.length}hasAnyString(t,e){return t.ac8?t.ac8.searchUTF8(this.bytes,this.start+e,this.end):!1}step(t){if(t+=this.start,t>=this.end)return At.EOF();const e=this.bytes[t]&255;if(e<128)return e<<3|1;if(e>=194&&e<=223&&t+1<this.end){const n=this.bytes[t+1]&255;return(n&192)!==128?e<<3|1:((e&31)<<6|n&63)<<3|2}else if(e>=224&&e<=239&&t+2<this.end){const n=this.bytes[t+1]&255;if((n&192)!==128)return e<<3|1;const r=this.bytes[t+2]&255;return(r&192)!==128?e<<3|1:((e&15)<<12|(n&63)<<6|r&63)<<3|3}else if(e>=240&&e<=244&&t+3<this.end){const n=this.bytes[t+1]&255;if((n&192)!==128)return e<<3|1;const r=this.bytes[t+2]&255;if((r&192)!==128)return e<<3|1;const i=this.bytes[t+3]&255;return(i&192)!==128?e<<3|1:((e&7)<<18|(n&63)<<12|(r&63)<<6|i&63)<<3|4}else return e<<3|1}index(t,e){e+=this.start;const n=this.indexOf(this.bytes,t.prefixUTF8,e);return n<0?n:n-e}context(t){t+=this.start;let e=-1;if(t>this.start&&t<=this.end){let r=t-1;if(e=this.bytes[r--],e>=128){let i=t-4;for(i<this.start&&(i=this.start);r>=i&&(this.bytes[r]&192)===128;)r--;r<this.start&&(r=this.start),e=this.step(r-this.start)>>3}}const n=t<this.end?this.step(t-this.start)>>3:-1;return ae.emptyOpContext(e,n)}indexOf(t,e,n=0){let r=e.length;if(r===0)return n<=this.end?n:-1;const i=e[0];let s=this.end-r;const o=typeof t.indexOf=="function";let l=n;for(;l<=s;){if(o){if(l=t.indexOf(i,l),l===-1||l>s)return-1}else{for(;l<=s&&t[l]!==i;)l++;if(l>s)return-1}let u=!0;for(let B=1;B<r;B++)if(t[l+B]!==e[B]){u=!1;break}if(u)return l;l++}return-1}prefixLength(t){return t.prefixUTF8.length}},Mb=class extends At{constructor(t,e=0,n=t.length){super(),this.charSequence=t,this.start=e,this.end=n}hasString(t,e){const n=this.charSequence.indexOf(t.str,this.start+e);return n!==-1&&n<=this.end-t.str.length}hasAnyString(t,e){return t.ac16?t.ac16.searchUTF16(this.charSequence,this.start+e,this.end):!1}step(t){if(t+=this.start,t>=this.end)return At.EOF();const e=this.charSequence.charCodeAt(t);if(e<ne.MIN_HIGH_SURROGATE||e>ne.MAX_HIGH_SURROGATE||t+1>=this.end)return e<<3|1;const n=this.charSequence.charCodeAt(t+1);return n>=ne.MIN_LOW_SURROGATE&&n<=ne.MAX_LOW_SURROGATE?(e-ne.MIN_HIGH_SURROGATE)*1024+(n-ne.MIN_LOW_SURROGATE)+ne.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(t,e){e+=this.start;const n=this.charSequence.indexOf(t.prefix,e);return n<0||n>this.end-t.prefix.length?-1:n-e}context(t){t+=this.start;const e=t>this.start&&t<=this.end?this.charSequence.charCodeAt(t-1):-1,n=t<this.end?this.charSequence.charCodeAt(t):-1;return ae.emptyOpContext(e,n)}prefixLength(t){return t.prefix.length}},je=class{static fromUTF8(t,e=0,n=t.length){return new Vb(t,e,n)}static fromUTF16(t,e=0,n=t.length){return new Mb(t,e,n)}},Ra=class extends Error{constructor(t){super(t),this.name="RE2JSException"}},ke=class extends Ra{constructor(t,e=null){let n=`error parsing regexp: ${t}`;e&&(n+=`: \`${e}\``),super(n),this.name="RE2JSSyntaxException",this.message=n,this.error=t,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Gb=class extends Ra{constructor(t){super(t),this.name="RE2JSCompileException"}},Ot=class extends Ra{constructor(t){super(t),this.name="RE2JSGroupException"}},Hb=class extends Ra{constructor(t){super(t),this.name="RE2JSFlagsException"}},Lo=class extends Ra{constructor(t){super(t),this.name="RE2JSInternalException"}},yi,nm=(yi=class{static quoteReplacement(e,n=!1){return n?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(r=>{const i=r.codePointAt(0);return i===V.CODES.get("\\")||i===V.CODES.get("$")?`\\${r}`:r}).join(""):e.indexOf("$")<0?e:e.split("").map(r=>r.codePointAt(0)===V.CODES.get("$")?"$$":r).join("")}constructor(e,n){if(e===null)throw new Error("pattern is null");this.patternInput=e;const r=this.patternInput.re2();this.patternGroupCount=r.numberOfCapturingGroups(),this.groups=[],this.namedGroups=r.namedGroups,this.numberOfInstructions=r.numberOfInstructions(),n instanceof Ni?this.resetMatcherInput(n):ae.isByteArray(n)?this.resetMatcherInput(Ci.utf8(n)):this.resetMatcherInput(Ci.utf16(n))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Ni||(ae.isByteArray(e)?e=Ci.utf8(e):e=Ci.utf16(e)),this.matcherInput=e,this.reset(),this}start(e=0){if(typeof e=="string"){const n=this.namedGroups[e];if(!Number.isFinite(n))throw new Ot(`group '${e}' not found`);e=n}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){const n=this.namedGroups[e];if(!Number.isFinite(n))throw new Ot(`group '${e}' not found`);e=n}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){const i=this.namedGroups[e];if(!Number.isFinite(i))throw new Ot(`group '${e}' not found`);e=i}const n=this.start(e),r=this.end(e);return n<0&&r<0?null:this.substring(n,r)}getNamedGroups(){if(!this.hasMatch)throw new Ot("perhaps no match attempted");const e=Object.create(null);for(const n of Object.keys(this.namedGroups))e[n]=this.group(n);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(e<0||e>this.patternGroupCount)throw new Ot(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new Ot("perhaps no match attempted");if(e===0||this.hasGroups)return;const n=this.matcherInputLength,r=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],n,this.anchorFlag,1+this.patternGroupCount);if(!r[0])throw new Ot("inconsistency in matching group data");this.groups=r[1],this.hasGroups=!0}matches(){return this.genMatch(0,U.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,U.ANCHOR_START)}find(e=null){if(e!==null){if(e<0||e>this.matcherInputLength)throw new Ot(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){const n=(this.matcherInput.isUTF16Encoding()?je.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):je.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);n<0?e++:e+=n&7}return this.genMatch(e,U.UNANCHORED)}genMatch(e,n){const r=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,n,1);return r[0]?(this.groups=r[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=n,!0):(this.hasMatch=!1,!1)}substring(e,n){return this.matcherInput.isUTF8Encoding()?ae.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,n)):this.matcherInput.asCharSequence().substring(e,n).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,n=!1){let r="";const i=this.start(),s=this.end();return this.appendPos<i&&(r+=this.substring(this.appendPos,i)),this.appendPos=s,r+=n?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),r}appendReplacementInternalJava(e){let n="",r=0;const i=e.length;let s=0;for(;s<i;){const o=e.codePointAt(s);if(o===V.CODES.get("\\")){if(r<s&&(n+=e.substring(r,s)),s++,s>=i)throw new Ot("character to be escaped is missing");r=s,s++;continue}if(o===V.CODES.get("$")){if(r<s&&(n+=e.substring(r,s)),s+1>=i)throw new Ot("Illegal group reference: group index is missing");const l=e.codePointAt(s+1);if(V.CODES.get("0")<=l&&l<=V.CODES.get("9")){let u=l-V.CODES.get("0"),B=s+2;for(;B<i;B++){const p=e.codePointAt(B);if(p<V.CODES.get("0")||p>V.CODES.get("9")||u*10+p-V.CODES.get("0")>this.patternGroupCount)break;u=u*10+p-V.CODES.get("0")}if(u>this.patternGroupCount)throw new Ot(`n > number of groups: ${u}`);const h=this.group(u);h!==null&&(n+=h),s=B,r=s}else if(l===V.CODES.get("{")){let u=s+2;for(;u<i&&e.codePointAt(u)!==V.CODES.get("}");)u++;if(u>=i)throw new Ot("named capture group is missing trailing '}'");const B=e.substring(s+2,u),h=this.group(B);h!==null&&(n+=h),s=u+1,r=s}else throw new Ot("Illegal group reference");continue}s++}return r<i&&(n+=e.substring(r,i)),n}appendReplacementInternalJs(e){let n="",r=0;const i=e.length;for(let s=0;s<i-1;s++)if(e.codePointAt(s)===V.CODES.get("$")){let o=e.codePointAt(s+1);if(V.CODES.get("$")===o){r<s&&(n+=e.substring(r,s)),n+="$",s++,r=s+1;continue}else if(V.CODES.get("&")===o){r<s&&(n+=e.substring(r,s));const l=this.group(0);l!==null?n+=l:n+="$&",s++,r=s+1;continue}else if(V.CODES.get("`")===o){r<s&&(n+=e.substring(r,s)),n+=this.substring(0,this.start(0)),s++,r=s+1;continue}else if(V.CODES.get("'")===o){r<s&&(n+=e.substring(r,s)),n+=this.substring(this.end(0),this.matcherInputLength),s++,r=s+1;continue}else if(V.CODES.get("1")<=o&&o<=V.CODES.get("9")){let l=o-V.CODES.get("0");for(r<s&&(n+=e.substring(r,s)),s+=2;s<i&&(o=e.codePointAt(s),!(o<V.CODES.get("0")||o>V.CODES.get("9")||l*10+o-V.CODES.get("0")>this.patternGroupCount));s++)l=l*10+o-V.CODES.get("0");if(l>this.patternGroupCount){n+=`$${l}`,r=s,s--;continue}const u=this.group(l);u!==null&&(n+=u),r=s,s--;continue}else if(o===V.CODES.get("<")){r<s&&(n+=e.substring(r,s)),s++;let l=s+1;for(;l<e.length&&e.codePointAt(l)!==V.CODES.get(">")&&e.codePointAt(l)!==V.CODES.get(" ");)l++;if(l===e.length||e.codePointAt(l)!==V.CODES.get(">")){n+=e.substring(s-1,l+1),r=l+1,s=l;continue}const u=e.substring(s+1,l);if(Object.prototype.hasOwnProperty.call(this.namedGroups,u)){const B=this.group(u);B!==null&&(n+=B)}else n+=`$<${u}>`;r=l+1,s=l;continue}}return r<i&&(n+=e.substring(r,i)),n}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,n=!1){return this.replace(e,!0,n)}replaceFirst(e,n=!1){return this.replace(e,!1,n)}replace(e,n=!0,r=!1){let i="";this.reset();const s=typeof e=="function",o=Object.keys(this.namedGroups).length>0;let l=null;if(s){if(this.groupCount()>=yi.MAX_REPLACER_ARGS)throw new Ot("Too many capture groups to safely invoke replacer function");l=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(i+=s?this.appendReplacementFunc(e,o,l):this.appendReplacement(e,r),!!n););return i+=this.appendTail(),i}appendReplacementFunc(e,n,r){let i="";const s=this.start(),o=this.end();this.appendPos<s&&(i+=this.substring(this.appendPos,s)),this.appendPos=o;const l=this.buildReplacerArgs(s,n,r);return i+=String(e(...l)),i}buildReplacerArgs(e,n,r){const i=[this.group(0)],s=this.groupCount();for(let o=1;o<=s;o++){const l=this.start(o);l<0?i.push(void 0):i.push(this.substring(l,this.end(o)))}if(i.push(e),i.push(r),n){const o=this.getNamedGroups();for(const l in o)o[l]===null&&(o[l]=void 0);i.push(o)}return i}},W(yi,"MAX_REPLACER_ARGS",65535),yi),Ee,M=(Ee=class{static isRuneOp(e){return Ee.RUNE<=e&&e<=Ee.RUNE_ANY_NOT_NL}static escapeRunes(e){let n='"';for(let r of e)n+=ae.escapeRune(r);return n+='"',n}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=[],this.next=null}matchRune(e){if(this.runes.length===1){const o=this.runes[0];return this.arg&U.FOLD_CASE?ne.equalsIgnoreCase(o,e):e===o}const n=this.runes.length;if(n===0)return!1;if(n===2||n===4||n===6||n===8){for(let o=0;o<n;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let r=0,i=n>>1;for(;i>1;){const o=i>>1;r+=this.runes[r+o<<1]<=e?o:0,i-=o}r+=this.runes[r<<1]<=e?1:0;const s=r-1;return s>=0&&e<=this.runes[s<<1|1]}matchRunePos(e){if(this.runes.length===1){const o=this.runes[0];return this.arg&U.FOLD_CASE?ne.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}const n=this.runes.length;if(n===0)return-1;if(n===2||n===4||n===6||n===8){for(let o=0;o<n;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let r=0,i=n>>1;for(;i>1;){const o=i>>1;r+=this.runes[r+o<<1]<=e?o:0,i-=o}r+=this.runes[r<<1]<=e?1:0;const s=r-1;return s>=0&&e<=this.runes[s<<1|1]?s:-1}toString(){switch(this.op){case Ee.ALT:return`alt -> ${this.out}, ${this.arg}`;case Ee.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case Ee.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case Ee.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case Ee.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case Ee.FAIL:return"fail";case Ee.NOP:return`nop -> ${this.out}`;case Ee.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case Ee.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case Ee.RUNE:return this.runes===null?"rune <null>":["rune ",Ee.escapeRunes(this.runes),this.arg&U.FOLD_CASE?"/i":""," -> ",this.out].join("");case Ee.RUNE1:return`rune1 ${Ee.escapeRunes(this.runes)} -> ${this.out}`;case Ee.RUNE_ANY:return`any -> ${this.out}`;case Ee.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},W(Ee,"ALT",1),W(Ee,"ALT_MATCH",2),W(Ee,"CAPTURE",3),W(Ee,"EMPTY_WIDTH",4),W(Ee,"FAIL",5),W(Ee,"MATCH",6),W(Ee,"NOP",7),W(Ee,"RUNE",8),W(Ee,"RUNE1",9),W(Ee,"RUNE_ANY",10),W(Ee,"RUNE_ANY_NOT_NL",11),W(Ee,"LB_WRITE",12),W(Ee,"LB_CHECK",13),Ee),rm=class{constructor(t){this.sparse=new Int32Array(t),this.densePcs=new Int32Array(t),this.denseCaps=null,this.size=0,this.ncap=0}init(t){this.ncap=t;const e=this.densePcs.length*t;(!this.denseCaps||this.denseCaps.length<e)&&(this.denseCaps=new Int32Array(e))}contains(t){const e=this.sparse[t];return e<this.size&&this.densePcs[e]===t}isEmpty(){return this.size===0}add(t){const e=this.size++;return this.sparse[t]=e,this.densePcs[e]=t,e}clear(){this.size=0}toString(){let t="{";for(let e=0;e<this.size;e++)e!==0&&(t+=", "),t+=this.densePcs[e];return t+="}",t}},Ub=class Rh{static fromRE2(e){const n=new Rh;return n.prog=e.prog,n.re2=e,n.q0=new rm(n.prog.numInst()),n.q1=new rm(n.prog.numInst()),n.matched=!1,n.matchcap=new Int32Array(n.prog.numCap<2?2:n.prog.numCap),n.ncap=0,n}static fromMachine(e){return Rh.fromRE2(e.re2)}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?ae.emptyInts():ae.toArray(this.matchcap.subarray(0,this.ncap))}match(e,n,r){const i=this.re2.cond;if(i===ae.EMPTY_ALL||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let s=this.prog.numLb>0?0:n,o=n,l=this.q0,u=this.q1,B=e.step(s),h=B>>3,p=B&7,g=-1,m=0;B!==At.EOF()&&(B=e.step(s+p),g=B>>3,m=B&7);let v;for(s===0?v=ae.emptyOpContext(-1,h):v=e.context(s);;){if(l.isEmpty()){if(i&ae.EMPTY_BEGIN_TEXT&&s!==0||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&s!==0||this.matched)break;if(this.prog.numLb===0&&this.re2.prefix.length!==0&&g!==this.re2.prefixRune&&e.canCheckPrefix()){const x=e.index(this.re2,s);if(x<0)break;s+=x,B=e.step(s),h=B>>3,p=B&7,B=e.step(s+p),g=B>>3,m=B&7,v=e.context(s)}}if(s===0&&this.prog.numLb>0)for(let x=0;x<this.prog.lbStarts.length;x++)this.add(l,this.prog.lbStarts[x],s,this.matchcap,0,v);!this.matched&&(s===0||r===U.UNANCHORED)&&s>=o&&(this.ncap>0&&(this.matchcap[0]=s),this.add(l,this.prog.start,s,this.matchcap,0,v));const F=s+p;if(v=e.context(F),this.step(l,u,s,F,h,v,r,s===e.endPos()),p===0||this.ncap===0&&this.matched)break;s+=p,h=g,p=m,h!==-1&&(B=e.step(s+p),g=B>>3,m=B&7);const j=l;l=u,u=j}return u.clear(),this.matched}matchSet(e,n,r){const i=this.re2.cond;if(i===ae.EMPTY_ALL)return[];if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return[];let s=this.prog.numLb>0?0:n,o=n,l=this.q0,u=this.q1,B=e.step(s),h=B>>3,p=B&7,g=-1,m=0;B!==At.EOF()&&(B=e.step(s+p),g=B>>3,m=B&7);let v=s===0?ae.emptyOpContext(-1,h):e.context(s);const F=new Set;for(;!(l.isEmpty()&&(i&ae.EMPTY_BEGIN_TEXT&&s!==0||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&s!==0));){if(s===0&&this.prog.numLb>0)for(let D=0;D<this.prog.lbStarts.length;D++)this.add(l,this.prog.lbStarts[D],s,this.matchcap,0,v);(s===0||r===U.UNANCHORED)&&s>=o&&this.add(l,this.prog.start,s,this.matchcap,0,v);const j=s+p;v=e.context(j);for(let D=0;D<l.size;D++){const A=l.densePcs[D],O=this.prog.inst[A],K=D*this.ncap;let Y=!1;switch(O.op){case M.MATCH:if(r===U.ANCHOR_BOTH&&s!==e.endPos())break;F.add(O.arg);break;case M.RUNE:Y=O.matchRune(h);break;case M.RUNE1:Y=h===O.runes[0];break;case M.RUNE_ANY:Y=!0;break;case M.RUNE_ANY_NOT_NL:Y=h!==10;break;default:continue}Y&&this.add(u,O.out,j,l.denseCaps,K,v)}if(l.clear(),p===0)break;s+=p,h=g,p=m,h!==-1&&(B=e.step(s+p),g=B>>3,m=B&7);const x=l;l=u,u=x}return u.clear(),Array.from(F).sort((j,x)=>j-x)}step(e,n,r,i,s,o,l,u){const B=this.re2.longest;for(let h=0;h<e.size;h++){const p=e.densePcs[h],g=h*this.ncap;if(B&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[g])continue;const m=this.prog.inst[p];let v=!1;switch(m.op){case M.MATCH:if(l===U.ANCHOR_BOTH&&!u)break;if(this.ncap>0&&(!B||!this.matched||this.matchcap[1]<r)){e.denseCaps[g+1]=r;for(let F=0;F<this.ncap;F++)this.matchcap[F]=e.denseCaps[g+F]}B||(e.size=0),this.matched=!0;break;case M.RUNE:v=m.matchRune(s);break;case M.RUNE1:v=s===m.runes[0];break;case M.RUNE_ANY:v=!0;break;case M.RUNE_ANY_NOT_NL:v=s!==10;break;default:continue}v&&this.add(n,m.out,i,e.denseCaps,g,o)}e.clear()}add(e,n,r,i,s,o){for(;;){if(n===0||e.contains(n))return;const l=e.add(n),u=this.prog.inst[n];switch(u.op){case M.FAIL:return;case M.ALT:case M.ALT_MATCH:this.add(e,u.out,r,i,s,o),n=u.arg;continue;case M.EMPTY_WIDTH:if(!(u.arg&~o)){n=u.out;continue}return;case M.NOP:n=u.out;continue;case M.CAPTURE:if(u.arg<this.ncap){const B=i[s+u.arg];i[s+u.arg]=r,this.add(e,u.out,r,i,s,o),i[s+u.arg]=B;return}else{n=u.out;continue}case M.LB_WRITE:this.lbTable[Math.abs(u.arg)]=r,n=u.out;continue;case M.LB_CHECK:if(u.arg>0){if(this.lbTable[u.arg]===r){n=u.out;continue}}else if(this.lbTable[-u.arg]!==r){n=u.out;continue}return;case M.MATCH:case M.RUNE:case M.RUNE1:case M.RUNE_ANY:case M.RUNE_ANY_NOT_NL:if(this.ncap>0){const B=l*this.ncap;for(let h=0;h<this.ncap;h++)e.denseCaps[B+h]=i[s+h]}return;default:throw new Lo("unhandled")}}}};const im=t=>{let e=-2128831035;for(let n=0;n<t.length;n++)e^=t[n],e=Math.imul(e,16777619);return e},zb=(t,e)=>{if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0};var Jb=class{constructor(t,e,n=[]){this.nfaStates=t,this.isMatch=e,this.matchIDs=n,this.nextLatin1=new Array(ne.MAX_LATIN1+1).fill(null),this.nextLatin1Anchored=new Array(ne.MAX_LATIN1+1).fill(null),this.transKeys=[],this.transVals=[],this.lastSeen=0}},Yn,qb=(Yn=class{constructor(e,n=8388608){this.prog=e,this.stateCache=new Map,this.stateCount=0,this.startState=null,this.stateLimit=Math.max(1,Math.floor(n/Yn.STATE_MEMORY_ESTIMATE)),this.cacheClears=0,this.failed=!1,this.clock=0}computeClosure(e){const n=new Set,r=[...e];let i=!1;const s=[];for(;r.length>0;){const l=r.pop();if(n.has(l))continue;n.add(l);const u=this.prog.getInst(l);switch(u.op){case M.MATCH:i=!0,s.includes(u.arg)||s.push(u.arg);break;case M.ALT:case M.ALT_MATCH:r.push(u.out),r.push(u.arg);break;case M.NOP:case M.CAPTURE:r.push(u.out);break;case M.EMPTY_WIDTH:case M.LB_WRITE:case M.LB_CHECK:return null}}const o=Int32Array.from(n).sort();return s.sort((l,u)=>l-u),{pcs:o,isMatch:i,matchIDs:s}}getState(e){const n=this.computeClosure(e);if(!n)return null;const r=n.pcs,i=im(r);let s=this.stateCache.get(i);if(s)for(let l=0;l<s.length;l++){const u=s[l];if(zb(u.nfaStates,r))return u.lastSeen=++this.clock,u}else s=[],this.stateCache.set(i,s);if(this.failed)return null;if(this.stateCount>=this.stateLimit){if(this.cacheClears++,this.cacheClears>=Yn.MAX_CACHE_CLEARS)return this.failed=!0,this.stateCache.clear(),this.stateCount=0,this.startState=null,null;this.evictCache(),s=this.stateCache.get(i),s||(s=[],this.stateCache.set(i,s))}const o=new Jb(r,n.isMatch,n.matchIDs);return o.lastSeen=++this.clock,s.push(o),this.stateCount++,o}evictCache(){const e=[];for(const o of this.stateCache.values())for(let l=0;l<o.length;l++)e.push(o[l]);e.sort((o,l)=>o.lastSeen-l.lastSeen);const n=Math.max(1,Math.floor(this.stateLimit/2)),r=e.length-n,i=e.slice(r),s=new Set(i);this.stateCache.clear(),this.stateCount=0;for(let o=0;o<i.length;o++){const l=i[o];l.nextLatin1.fill(null),l.nextLatin1Anchored.fill(null),l.transKeys.length=0,l.transVals.length=0;const u=im(l.nfaStates);let B=this.stateCache.get(u);B||(B=[],this.stateCache.set(u,B)),B.push(l),this.stateCount++}this.startState&&!s.has(this.startState)&&(this.startState=null)}step(e,n,r){if(n<=ne.MAX_LATIN1)if(r===U.UNANCHORED){const o=e.nextLatin1[n];if(o!==null)return o}else{const o=e.nextLatin1Anchored[n];if(o!==null)return o}else{const o=n+(r===U.UNANCHORED?0:ne.MAX_RUNE+1),l=e.transKeys,u=l.length;for(let B=0;B<u;B++)if(l[B]===o)return e.transVals[B]}const i=[];for(let o=0;o<e.nfaStates.length;o++){const l=e.nfaStates[o],u=this.prog.getInst(l);M.isRuneOp(u.op)&&u.matchRune(n)&&i.push(u.out)}r===U.UNANCHORED&&i.push(this.prog.start);const s=this.getState(i);if(n<=ne.MAX_LATIN1)r===U.UNANCHORED?e.nextLatin1[n]=s:e.nextLatin1Anchored[n]=s;else{const o=n+(r===U.UNANCHORED?0:ne.MAX_RUNE+1);e.transKeys.push(o),e.transVals.push(s)}return s}match(e,n,r){if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return!1;if(!this.startState&&(this.startState=this.getState([this.prog.start]),!this.startState))return null;let i=e.endPos(),s=this.startState;if(s.isMatch)if(r===U.ANCHOR_BOTH){if(n===i)return!0}else return!0;let o=n;for(;o<i;){const l=e.step(o),u=l>>3,B=l&7;if(B===0)break;if(s=r===U.UNANCHORED&&u<=ne.MAX_LATIN1&&s.nextLatin1[u]||this.step(s,u,r),s===null)return null;if(s.lastSeen=++this.clock,s.isMatch)if(r===U.ANCHOR_BOTH){if(o+B===i)return!0}else return!0;if(s.nfaStates.length===0&&r!==U.UNANCHORED)return!1;o+=B}return!1}matchSet(e,n,r){if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return[];if(!this.startState&&(this.startState=this.getState([this.prog.start]),!this.startState))return null;let i=e.endPos(),s=this.startState;const o=new Set,l=(B,h)=>{B.isMatch&&(r===U.ANCHOR_BOTH?h===i&&B.matchIDs.forEach(p=>o.add(p)):B.matchIDs.forEach(p=>o.add(p)))};l(s,n);let u=n;for(;u<i;){const B=e.step(u),h=B>>3,p=B&7;if(p===0)break;if(s=r===U.UNANCHORED&&h<=ne.MAX_LATIN1&&s.nextLatin1[h]||this.step(s,h,r),s===null)return null;if(s.lastSeen=++this.clock,u+=p,l(s,u),s.nfaStates.length===0&&r!==U.UNANCHORED)break}return Array.from(o).sort((B,h)=>B-h)}},W(Yn,"MAX_CACHE_CLEARS",5),W(Yn,"STATE_MEMORY_ESTIMATE",838),Yn);const Kb=32,Wb=500,yB=256,Qb=256*1024;var Yb=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(yB),this.jobArg=new Uint8Array(yB),this.jobPos=new Int32Array(yB),this.jobLen=0,this.visited=new Uint32Array(0)}reset(t,e,n){this.end=e,this.jobLen=0,this.ncap=n;const r=t.numInst()*(e+1)+Kb-1>>>5;this.visited.length<r?this.visited=new Uint32Array(r):this.visited.fill(0,0,r),this.cap.length<n?this.cap=new Int32Array(n).fill(-1):this.cap.fill(-1,0,n),this.matchcap.length<n?this.matchcap=new Int32Array(n).fill(-1):this.matchcap.fill(-1,0,n)}shouldVisit(t,e){const n=t*(this.end+1)+e,r=n>>>5,i=1<<(n&31);return this.visited[r]&i?!1:(this.visited[r]|=i,!0)}push(t,e,n,r){if(t.prog.getInst(e).op!==M.FAIL&&(r||this.shouldVisit(e,n))){if(this.jobLen>=this.jobPc.length){const i=this.jobPc.length*2,s=new Int32Array(i);s.set(this.jobPc),this.jobPc=s;const o=new Uint8Array(i);o.set(this.jobArg),this.jobArg=o;const l=new Int32Array(i);l.set(this.jobPos),this.jobPos=l}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=r?1:0,this.jobPos[this.jobLen]=n,this.jobLen++}}tryBacktrack(t,e,n,r,i){const s=t.longest;for(this.push(t,n,r,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],l=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],B=!0;for(;!(!B&&!this.shouldVisit(o,u));){B=!1;const h=t.prog.getInst(o);switch(h.op){case M.FAIL:throw new Lo("unexpected InstFail");case M.ALT:if(l){l=!1,o=h.arg;continue}else{this.push(t,o,u,!0),o=h.out;continue}case M.ALT_MATCH:{const p=t.prog.getInst(h.out);if(M.isRuneOp(p.op)){this.push(t,h.arg,u,!1),o=h.arg,u=this.end;continue}this.push(t,h.out,this.end,!1),o=h.out;continue}case M.RUNE:{const p=e.step(u);if(p===At.EOF()||!h.matchRune(p>>3))break;u+=p&7,o=h.out;continue}case M.RUNE1:{const p=e.step(u);if(p===At.EOF()||p>>3!==h.runes[0])break;u+=p&7,o=h.out;continue}case M.RUNE_ANY_NOT_NL:{const p=e.step(u);if(p===At.EOF()||p>>3===10)break;u+=p&7,o=h.out;continue}case M.RUNE_ANY:{const p=e.step(u);if(p===At.EOF())break;u+=p&7,o=h.out;continue}case M.CAPTURE:if(l){this.cap[h.arg]=u;break}else{h.arg<this.ncap&&(this.push(t,o,this.cap[h.arg],!0),this.cap[h.arg]=u),o=h.out;continue}case M.EMPTY_WIDTH:{const p=e.context(u);if(h.arg&~p)break;o=h.out;continue}case M.NOP:o=h.out;continue;case M.MATCH:{if(i===U.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);const p=this.matchcap[1];if((p===-1||s&&u>0&&u>p)&&this.matchcap.set(this.cap),!s||u===this.end)return!0;break}case M.LB_WRITE:case M.LB_CHECK:throw new Lo("Backtracker cannot evaluate Lookbehind instructions");default:throw new Lo("bad inst")}break}}return s&&this.matchcap.length>1&&this.matchcap[1]>=0}};const vl=[];var Dl=class sy{static shouldBacktrack(e){return e.numInst()<=Wb}static maxBitStateLen(e){return sy.shouldBacktrack(e)?Math.floor(Qb/e.numInst()):0}static execute(e,n,r,i,s){const o=e.cond;if(o===ae.EMPTY_ALL||(i===U.ANCHOR_START||i===U.ANCHOR_BOTH)&&r!==0||o&ae.EMPTY_BEGIN_TEXT&&r!==0)return null;const l=vl.length>0?vl.pop():new Yb,u=n.endPos();l.reset(e.prog,u,s);let B=!1;if(o&ae.EMPTY_BEGIN_TEXT||i===U.ANCHOR_START||i===U.ANCHOR_BOTH)l.ncap>0&&(l.cap[0]=r),l.tryBacktrack(e,n,e.prog.start,r,i)&&(B=!0);else{let p=-1;for(;r<=u&&p!==0;r+=p){if(e.prefix.length>0){const m=n.index(e,r);if(m<0)break;r+=m}if(l.ncap>0&&(l.cap[0]=r),l.tryBacktrack(e,n,e.prog.start,r,i)){B=!0;break}const g=n.step(r);p=g===At.EOF()?0:g&7}}if(!B)return vl.push(l),null;const h=s===0?[]:ae.toArray(l.matchcap.subarray(0,s));return vl.push(l),h}},sm=class{constructor(t){this.sparse=new Uint32Array(t),this.dense=new Uint32Array(t),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(t){return t<this.sparse.length&&this.sparse[t]<this.size&&this.dense[this.sparse[t]]===t}insert(t){this.contains(t)||this.insertNew(t)}insertNew(t){t>=this.sparse.length||(this.sparse[t]=this.size,this.dense[this.size]=t,this.size++)}};const $b=(t,e,n,r)=>{const i=t.length,s=e.length;let o=0,l=0;const u=[],B=[];let h=!0,p=-1;const g=m=>{const v=m?t:e,F=m?o:l,j=m?n:r;return p>0&&v[F]<=u[p]?!1:(u.push(v[F],v[F+1]),m?o+=2:l+=2,p+=2,B.push(j),!0)};for(;o<i||l<s;)if(l>=s?h=g(!0):o>=i||e[l]<t[o]?h=g(!1):h=g(!0),!h)return null;return{merged:u,next:B}};var Xb=class{constructor(t){this.start=t.start,this.numCap=t.numCap,this.inst=new Array(t.inst.length);for(let e=0;e<t.inst.length;e++){const n=t.inst[e],r=new M(n.op);r.out=n.out,r.arg=n.arg,r.runes=n.runes?n.runes.slice():[],r.next=null,this.inst[e]=r}}};const Zb=t=>{const e=new Xb(t);for(let n=0;n<e.inst.length;n++){const r=e.inst[n];if(r.op!==M.ALT&&r.op!==M.ALT_MATCH)continue;let i="out",s="arg",o=e.inst[r[s]];if(o.op!==M.ALT&&o.op!==M.ALT_MATCH&&(i="arg",s="out",o=e.inst[r[s]],o.op!==M.ALT&&o.op!==M.ALT_MATCH))continue;const l=e.inst[r[i]];if(l.op===M.ALT||l.op===M.ALT_MATCH)continue;let u="out",B="arg",h=!1;o.out===n?h=!0:o.arg===n&&(h=!0,u="arg",B="out"),h&&(o[u]=r[i]),r[i]===o[u]&&(r[s]=o[B])}return e},e_=t=>{if(t.inst.length>=1e3)return null;const e=new sm(t.inst.length),n=new sm(t.inst.length),r=new Array(t.inst.length),i=new Array(t.inst.length).fill(!1),s=o=>{let l=!0;const u=t.inst[o];if(n.contains(o))return!0;switch(n.insert(o),u.op){case M.ALT:case M.ALT_MATCH:{l=s(u.out)&&s(u.arg);let B=i[u.out],h=i[u.arg];if(B&&h)return!1;if(h){const v=u.out;u.out=u.arg,u.arg=v;const F=B;B=h,h=F}B&&(i[o]=!0,u.op=M.ALT_MATCH);const p=r[u.out]||[],g=r[u.arg]||[],m=$b(p,g,u.out,u.arg);if(!m)return!1;r[o]=m.merged,u.next=new Uint32Array(m.next);break}case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:l=s(u.out),i[o]=i[u.out],r[o]=r[u.out]?r[u.out].slice():[],u.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(u.out);break;case M.MATCH:case M.FAIL:i[o]=u.op===M.MATCH;break;case M.RUNE:{if(i[o]=!1,u.next&&u.next.length>0)break;if(e.insert(u.out),!u.runes||u.runes.length===0){r[o]=[],u.next=new Uint32Array([u.out]);break}let B=[];if(u.runes.length===1&&u.arg&U.FOLD_CASE){const h=u.runes[0];B.push(h,h);for(let p=ne.simpleFold(h);p!==h;p=ne.simpleFold(p))B.push(p,p);B.sort((p,g)=>p-g)}else for(let h=0;h<u.runes.length;h++)B.push(u.runes[h]);r[o]=B,u.next=new Uint32Array(Math.floor(B.length/2)+1).fill(u.out),u.op=M.RUNE;break}case M.RUNE1:{if(i[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out);let B=[];if(u.arg&U.FOLD_CASE){const h=u.runes[0];B.push(h,h);for(let p=ne.simpleFold(h);p!==h;p=ne.simpleFold(p))B.push(p,p);B.sort((p,g)=>p-g)}else B.push(u.runes[0],u.runes[0]);r[o]=B,u.next=new Uint32Array(Math.floor(B.length/2)+1).fill(u.out),u.op=M.RUNE;break}case M.RUNE_ANY:if(i[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),r[o]=[0,ne.MAX_RUNE],u.next=new Uint32Array([u.out]);break;case M.RUNE_ANY_NOT_NL:if(i[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),r[o]=[0,9,11,ne.MAX_RUNE],u.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(u.out);break}return l};for(e.clear(),e.insert(t.start);!e.empty();)if(n.clear(),!s(e.next()))return null;for(let o=0;o<t.inst.length;o++)r[o]&&(t.inst[o].runes=r[o]);return t},t_=(t,e)=>{for(let n=0;n<e.inst.length;n++){const r=e.inst[n];switch(r.op){case M.ALT:case M.ALT_MATCH:case M.RUNE:break;case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:case M.MATCH:case M.FAIL:t.inst[n].next=null;break;case M.RUNE1:case M.RUNE_ANY:case M.RUNE_ANY_NOT_NL:t.inst[n].next=null,t.inst[n].op=r.op,t.inst[n].runes=r.runes?r.runes.slice():[];break}}};var om=class oy{static compile(e){if(e.start===0||e.numLb>0)return null;const n=e.inst[e.start];if(n.op!==M.EMPTY_WIDTH||!(n.arg&ae.EMPTY_BEGIN_TEXT))return null;let r=!1;for(let s=0;s<e.inst.length;s++)if(e.inst[s].op===M.ALT||e.inst[s].op===M.ALT_MATCH){r=!0;break}for(let s=0;s<e.inst.length;s++){const o=e.inst[s],l=e.inst[o.out].op;switch(o.op){case M.ALT:case M.ALT_MATCH:if(l===M.MATCH||e.inst[o.arg].op===M.MATCH)return null;break;case M.EMPTY_WIDTH:if(l===M.MATCH){if((o.arg&ae.EMPTY_END_TEXT)===ae.EMPTY_END_TEXT)continue;return null}break;default:if(l===M.MATCH&&r)return null;break}}let i=Zb(e);return i=e_(i),i!==null&&t_(i,e),i}static next(e,n){const r=e.matchRunePos(n);return r>=0?e.next[r]:e.op===M.ALT_MATCH?e.out:0}static execute(e,n,r,i,s){const o=e.onepass;if(!o)return null;const l=new Int32Array(s).fill(-1);let u=!1,B=n.step(r),h=B>>3,p=B&7,g=At.EOF(),m=-1,v=0;B!==At.EOF()&&(g=n.step(r+p),g!==At.EOF()&&(m=g>>3,v=g&7));let F=r===0?ae.emptyOpContext(-1,h):n.context(r),j=o.start,x;for(;;){switch(x=o.inst[j],j=x.out,x.op){case M.MATCH:return i===U.ANCHOR_BOTH&&r!==n.endPos()?null:(u=!0,l.length>0&&(l[0]=0,l[1]=r),s===0?[]:ae.toArray(l));case M.RUNE:if(!x.matchRune(h))return null;break;case M.RUNE1:if(h!==x.runes[0])return null;break;case M.RUNE_ANY:break;case M.RUNE_ANY_NOT_NL:if(h===10)return null;break;case M.ALT:case M.ALT_MATCH:j=oy.next(x,h);continue;case M.FAIL:return null;case M.NOP:continue;case M.EMPTY_WIDTH:if(x.arg&~F)return null;continue;case M.CAPTURE:x.arg<l.length&&(l[x.arg]=r);continue;default:throw new Lo("bad inst")}if(p===0)break;F=ae.emptyOpContext(h,m),r+=p,h=m,p=v,h!==-1&&(g=n.step(r+p),g!==At.EOF()?(m=g>>3,v=g&7):(m=-1,v=0))}return u?s===0?[]:ae.toArray(l):null}},le,R=(le=class{static isPseudoOp(e){return e>=le.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===V.CODES.get("-")?"\\":""}static fromRegexp(e){const n=new le(e.op);return n.flags=e.flags,n.subs=e.subs,n.runes=e.runes,n.cap=e.cap,n.min=e.min,n.max=e.max,n.name=e.name,n.namedGroups=e.namedGroups,n.lb=e.lb,n}constructor(e){this.op=e,this.flags=0,this.subs=le.emptySubs(),this.runes=[],this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=le.emptySubs(),this.runes=[],this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case le.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case le.Op.EMPTY_MATCH:e+="(?:)";break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:case le.Op.REPEAT:{const n=this.subs[0];switch(n.op>le.Op.CAPTURE||n.op===le.Op.LITERAL&&n.runes.length>1?e+=`(?:${n.appendTo()})`:e+=n.appendTo(),this.op){case le.Op.STAR:e+="*";break;case le.Op.PLUS:e+="+";break;case le.Op.QUEST:e+="?";break;case le.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}";break}this.flags&U.NON_GREEDY&&(e+="?");break}case le.Op.CONCAT:for(let n of this.subs)n.op===le.Op.ALTERNATE?e+=`(?:${n.appendTo()})`:e+=n.appendTo();break;case le.Op.ALTERNATE:{let n="";for(let r of this.subs)e+=n,n="|",e+=r.appendTo();break}case le.Op.LITERAL:this.flags&U.FOLD_CASE&&(e+="(?i:");for(let n of this.runes)e+=ae.escapeRune(n);this.flags&U.FOLD_CASE&&(e+=")");break;case le.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case le.Op.ANY_CHAR:e+="(?s:.)";break;case le.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case le.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case le.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==le.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case le.Op.BEGIN_TEXT:e+="\\A";break;case le.Op.END_TEXT:this.flags&U.WAS_DOLLAR?e+="(?-m:$)":e+="\\z";break;case le.Op.BEGIN_LINE:e+="^";break;case le.Op.END_LINE:e+="$";break;case le.Op.WORD_BOUNDARY:e+="\\b";break;case le.Op.NO_WORD_BOUNDARY:e+="\\B";break;case le.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===ne.MAX_RUNE){e+="^";for(let n=1;n<this.runes.length-1;n+=2){const r=this.runes[n]+1,i=this.runes[n+1]-1;e+=le.quoteIfHyphen(r),e+=ae.escapeRune(r),r!==i&&(e+="-",e+=le.quoteIfHyphen(i),e+=ae.escapeRune(i))}}else for(let n=0;n<this.runes.length;n+=2){const r=this.runes[n],i=this.runes[n+1];e+=le.quoteIfHyphen(r),e+=ae.escapeRune(r),r!==i&&(e+="-",e+=le.quoteIfHyphen(i),e+=ae.escapeRune(i))}e+="]";break;default:e+=this.op;break}return e}maxCap(){let e=0;if(this.op===le.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let n of this.subs){const r=n.maxCap();e<r&&(e=r)}return e}equals(e){if(!(e!==null&&e instanceof le)||this.op!==e.op)return!1;switch(this.op){case le.Op.END_TEXT:if((this.flags&U.WAS_DOLLAR)!==(e.flags&U.WAS_DOLLAR))return!1;break;case le.Op.LITERAL:case le.Op.CHAR_CLASS:if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let n=0;n<this.runes.length;n++)if(this.runes[n]!==e.runes[n])return!1;break;case le.Op.ALTERNATE:case le.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let n=0;n<this.subs.length;++n)if(!this.subs[n].equals(e.subs[n]))return!1;break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:if((this.flags&U.NON_GREEDY)!==(e.flags&U.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case le.Op.REPEAT:if((this.flags&U.NON_GREEDY)!==(e.flags&U.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case le.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case le.Op.PLB:case le.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1;break}return!0}},W(le,"Op",iy(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"])),le),am=class{constructor(t){this.next=[Object.create(null)],this.fail=[0],this.match=[!1];for(const n of t){let r=0;for(let i=0;i<n.length;i++){const s=n[i];s in this.next[r]||(this.next.push(Object.create(null)),this.fail.push(0),this.match.push(!1),this.next[r][s]=this.next.length-1),r=this.next[r][s]}this.match[r]=!0}const e=[];for(const n in this.next[0])if(Object.prototype.hasOwnProperty.call(this.next[0],n)){const r=this.next[0][n];this.fail[r]=0,e.push(r)}for(;e.length>0;){const n=e.shift();for(const r in this.next[n])if(Object.prototype.hasOwnProperty.call(this.next[n],r)){const i=this.next[n][r];let s=this.fail[n];for(;s!==0&&!(r in this.next[s]);)s=this.fail[s];r in this.next[s]?this.fail[i]=this.next[s][r]:this.fail[i]=0,this.match[i]=this.match[i]||this.match[this.fail[i]],e.push(i)}}}searchUTF16(t,e,n){let r=0;for(let i=e;i<n;i++){const s=t.charCodeAt(i);for(;r!==0&&!(s in this.next[r]);)r=this.fail[r];if(s in this.next[r]&&(r=this.next[r][s]),this.match[r])return!0}return!1}searchUTF8(t,e,n){let r=0;for(let i=e;i<n;i++){const s=t[i];for(;r!==0&&!(s in this.next[r]);)r=this.fail[r];if(s in this.next[r]&&(r=this.next[r][s]),this.match[r])return!0}return!1}},jn,De=(jn=class{constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.ac16=null,this.ac8=null}eval(e,n){switch(this.type){case jn.Type.NONE:return!0;case jn.Type.EXACT:return e.hasString(this,n);case jn.Type.AND:for(let r=0;r<this.subs.length;r++)if(!this.subs[r].eval(e,n))return!1;return!0;case jn.Type.OR:if(this.ac16&&this.ac8)return e.hasAnyString(this,n);for(let r=0;r<this.subs.length;r++)if(this.subs[r].eval(e,n))return!0;return!1;default:return!0}}},W(jn,"Type",{NONE:0,EXACT:1,AND:2,OR:3}),jn),n_=class Kn{static build(e){const n=Kn.fromRegexp(e);return Kn.simplify(n)}static fromRegexp(e){if(!e)return new De(De.Type.NONE);switch(e.op){case R.Op.PLB:case R.Op.NLB:case R.Op.NO_MATCH:case R.Op.EMPTY_MATCH:case R.Op.BEGIN_LINE:case R.Op.END_LINE:case R.Op.BEGIN_TEXT:case R.Op.END_TEXT:case R.Op.WORD_BOUNDARY:case R.Op.NO_WORD_BOUNDARY:case R.Op.CHAR_CLASS:case R.Op.ANY_CHAR_NOT_NL:case R.Op.ANY_CHAR:return new De(De.Type.NONE);case R.Op.LITERAL:{if(e.runes.length===0||e.flags&U.FOLD_CASE)return new De(De.Type.NONE);const n=new De(De.Type.EXACT);let r="";for(let i=0;i<e.runes.length;i++)r+=String.fromCodePoint(e.runes[i]);return n.str=r,n.bytes=ae.stringToUtf8ByteArray(n.str),n}case R.Op.CAPTURE:case R.Op.PLUS:return Kn.fromRegexp(e.subs[0]);case R.Op.REPEAT:return e.min>=1?Kn.fromRegexp(e.subs[0]):new De(De.Type.NONE);case R.Op.CONCAT:{const n=new De(De.Type.AND);for(const r of e.subs)n.subs.push(Kn.fromRegexp(r));return n}case R.Op.ALTERNATE:{const n=new De(De.Type.OR);for(const r of e.subs)n.subs.push(Kn.fromRegexp(r));return n}default:return new De(De.Type.NONE)}}static simplify(e){if(e.type===De.Type.EXACT||e.type===De.Type.NONE)return e;if(e.type===De.Type.AND){const n=[];for(const r of e.subs){const i=Kn.simplify(r);if(i.type!==De.Type.NONE)if(i.type===De.Type.AND)for(let s=0;s<i.subs.length;s++)n.push(i.subs[s]);else n.push(i)}return n.length===0?new De(De.Type.NONE):n.length===1?n[0]:(e.subs=n,e)}if(e.type===De.Type.OR){const n=[];for(const o of e.subs){const l=Kn.simplify(o);if(l.type===De.Type.NONE)return new De(De.Type.NONE);if(l.type===De.Type.OR)for(let u=0;u<l.subs.length;u++)n.push(l.subs[u]);else n.push(l)}if(n.length===0)return new De(De.Type.NONE);if(n.length===1)return n[0];const r=new Set,i=[];for(const o of n)o.type===De.Type.EXACT?r.has(o.str)||(r.add(o.str),i.push(o)):i.push(o);e.subs=i;let s=!0;for(const o of i)if(o.type!==De.Type.EXACT){s=!1;break}return s&&i.length>1&&(e.ac16=new am(i.map(o=>{const l=[];for(let u=0;u<o.str.length;u++)l.push(o.str.charCodeAt(u));return l})),e.ac8=new am(i.map(o=>o.bytes))),e}return e}},Bn=class{constructor(t=0,e=0){this.head=t,this.tail=e}},r_=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0}getInst(t){return this.inst[t]}numInst(){return this.inst.length}addInst(t){this.inst.push(new M(t))}skipNop(t){let e=this.inst[t];for(;e.op===M.NOP||e.op===M.CAPTURE;)e=this.inst[t],t=e.out;return e}prefix(){let t="",e=this.skipNop(this.start);if(!M.isRuneOp(e.op)||e.runes.length!==1)return[e.op===M.MATCH,t];for(;M.isRuneOp(e.op)&&e.runes.length===1&&!(e.arg&U.FOLD_CASE);)t+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===M.MATCH,t]}startCond(){let t=0,e=this.start;e:for(;;){const n=this.inst[e];switch(n.op){case M.EMPTY_WIDTH:t|=n.arg;break;case M.FAIL:return-1;case M.CAPTURE:case M.NOP:break;default:break e}e=n.out}return t}patch(t,e){let n=t.head;for(;n!==0;){const r=this.inst[n>>1];n&1?(n=r.arg,r.arg=e):(n=r.out,r.out=e)}}append(t,e){if(t.head===0)return e;if(e.head===0)return t;const n=this.inst[t.tail>>1];return t.tail&1?n.arg=e.head:n.out=e.head,new Bn(t.head,e.tail)}toString(){let t="";for(let e=0;e<this.inst.length;e++){const n=t.length;t+=e,e===this.start&&(t+="*"),t+="        ".substring(t.length-n),t+=this.inst[e],t+=`
`}return t}},wl=class{constructor(t=0,e=new Bn,n=!1){this.i=t,this.out=e,this.nullable=n}},i_=class qi{static ANY_RUNE_NOT_NL(){return[0,V.CODES.get(`
`)-1,V.CODES.get(`
`)+1,ne.MAX_RUNE]}static ANY_RUNE(){return[0,ne.MAX_RUNE]}static compileRegexp(e){const n=new qi,r=n.compile(e);return n.prog.patch(r.out,n.newInst(M.MATCH).i),n.prog.start=r.i,n.prog}static compileSet(e){const n=new qi;if(e.length===0)return n.prog.start=n.newInst(M.FAIL).i,n.prog;let r=[];for(let s=0;s<e.length;s++){const o=n.compile(e[s]),l=n.newInst(M.MATCH);n.prog.getInst(l.i).arg=s,n.prog.patch(o.out,l.i),r.push(o.i)}let i=r[0];for(let s=1;s<r.length;s++){const o=n.newInst(M.ALT),l=n.prog.getInst(o.i);l.out=i,l.arg=r[s],i=o.i}return n.prog.start=i,n.prog}constructor(){this.prog=new r_,this.newInst(M.FAIL)}newInst(e){return this.prog.addInst(e),new wl(this.prog.numInst()-1,new Bn,!0)}nop(){const e=this.newInst(M.NOP);return e.out=new Bn(e.i<<1,e.i<<1),e}fail(){return new wl}cap(e){const n=this.newInst(M.CAPTURE);return n.out=new Bn(n.i<<1,n.i<<1),this.prog.getInst(n.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),n}cat(e,n){return e.i===0||n.i===0?this.fail():(this.prog.patch(e.out,n.i),new wl(e.i,n.out,e.nullable&&n.nullable))}alt(e,n){if(e.i===0)return n;if(n.i===0)return e;const r=this.newInst(M.ALT),i=this.prog.getInst(r.i);return i.out=e.i,i.arg=n.i,r.out=this.prog.append(e.out,n.out),r.nullable=e.nullable||n.nullable,r}loop(e,n){const r=this.newInst(M.ALT),i=this.prog.getInst(r.i);return n?(i.arg=e.i,r.out=new Bn(r.i<<1,r.i<<1)):(i.out=e.i,r.out=new Bn(r.i<<1|1,r.i<<1|1)),this.prog.patch(e.out,r.i),r}quest(e,n){const r=this.newInst(M.ALT),i=this.prog.getInst(r.i);return n?(i.arg=e.i,r.out=new Bn(r.i<<1,r.i<<1)):(i.out=e.i,r.out=new Bn(r.i<<1|1,r.i<<1|1)),r.out=this.prog.append(r.out,e.out),r}star(e,n){return e.nullable?this.quest(this.plus(e,n),n):this.loop(e,n)}plus(e,n){return new wl(e.i,this.loop(e,n).out,e.nullable)}empty(e){const n=this.newInst(M.EMPTY_WIDTH);return this.prog.getInst(n.i).arg=e,n.out=new Bn(n.i<<1,n.i<<1),n}rune(e,n){const r=this.newInst(M.RUNE);r.nullable=!1;const i=this.prog.getInst(r.i);return i.runes=e,n&=U.FOLD_CASE,(e.length!==1||ne.simpleFold(e[0])===e[0])&&(n&=-2),i.arg=n,r.out=new Bn(r.i<<1,r.i<<1),!(n&U.FOLD_CASE)&&e.length===1||e.length===2&&e[0]===e[1]?i.op=M.RUNE1:e.length===2&&e[0]===0&&e[1]===ne.MAX_RUNE?i.op=M.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===V.CODES.get(`
`)-1&&e[2]===V.CODES.get(`
`)+1&&e[3]===ne.MAX_RUNE&&(i.op=M.RUNE_ANY_NOT_NL),r}lookBehind(e,n){const r=this.newInst(M.LB_WRITE);this.prog.getInst(r.i).arg=n;const i=this.rune(qi.ANY_RUNE(),0),s=this.star(i,!0),o=this.cat(s,e);this.prog.patch(o.out,r.i);const l=this.newInst(M.LB_CHECK);return this.prog.getInst(l.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),l.out=new Bn(l.i<<1,l.i<<1),l}compile(e){switch(e.op){case R.Op.NO_MATCH:return this.fail();case R.Op.EMPTY_MATCH:return this.nop();case R.Op.LITERAL:if(e.runes.length===0)return this.nop();{let n=null;for(let r of e.runes){const i=this.rune([r],e.flags);n=n===null?i:this.cat(n,i)}return n}case R.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case R.Op.ANY_CHAR_NOT_NL:return this.rune(qi.ANY_RUNE_NOT_NL(),0);case R.Op.ANY_CHAR:return this.rune(qi.ANY_RUNE(),0);case R.Op.BEGIN_LINE:return this.empty(ae.EMPTY_BEGIN_LINE);case R.Op.END_LINE:return this.empty(ae.EMPTY_END_LINE);case R.Op.BEGIN_TEXT:return this.empty(ae.EMPTY_BEGIN_TEXT);case R.Op.END_TEXT:return this.empty(ae.EMPTY_END_TEXT);case R.Op.WORD_BOUNDARY:return this.empty(ae.EMPTY_WORD_BOUNDARY);case R.Op.NO_WORD_BOUNDARY:return this.empty(ae.EMPTY_NO_WORD_BOUNDARY);case R.Op.PLB:case R.Op.NLB:return this.lookBehind(this.compile(e.subs[0]),e.lb);case R.Op.CAPTURE:{const n=this.cap(e.cap<<1),r=this.compile(e.subs[0]),i=this.cap(e.cap<<1|1);return this.cat(this.cat(n,r),i)}case R.Op.STAR:return this.star(this.compile(e.subs[0]),(e.flags&U.NON_GREEDY)!==0);case R.Op.PLUS:return this.plus(this.compile(e.subs[0]),(e.flags&U.NON_GREEDY)!==0);case R.Op.QUEST:return this.quest(this.compile(e.subs[0]),(e.flags&U.NON_GREEDY)!==0);case R.Op.CONCAT:if(e.subs.length===0)return this.nop();{let n=null;for(let r of e.subs){const i=this.compile(r);n=n===null?i:this.cat(n,i)}return n}case R.Op.ALTERNATE:if(e.subs.length===0)return this.nop();{let n=null;for(let r of e.subs){const i=this.compile(r);n=n===null?i:this.alt(n,i)}return n}default:throw new Gb("regexp: unhandled case in compile")}}},s_=class Xt{static simplify(e){if(e===null)return null;switch(e.op){case R.Op.PLB:case R.Op.NLB:case R.Op.CAPTURE:{const n=Xt.simplify(e.subs[0]);if(n!==e.subs[0]){const r=R.fromRegexp(e);return r.runes=[],r.subs=[n],r}return e}case R.Op.CONCAT:case R.Op.ALTERNATE:{const n=[];let r=!1;for(let i=0;i<e.subs.length;i++){const s=e.subs[i],o=Xt.simplify(s);if(o!==s&&(r=!0),e.op===R.Op.CONCAT){if(o.op===R.Op.NO_MATCH)return new R(R.Op.NO_MATCH);if(o.op===R.Op.EMPTY_MATCH){r=!0;continue}if(o.op===R.Op.CONCAT){r=!0;for(let l=0;l<o.subs.length;l++)n.push(o.subs[l]);continue}}else if(e.op===R.Op.ALTERNATE){if(o.op===R.Op.NO_MATCH){r=!0;continue}if(o.op===R.Op.ALTERNATE){r=!0;for(let l=0;l<o.subs.length;l++)n.push(o.subs[l]);continue}}n.push(o)}if(r){if(n.length===0)return new R(e.op===R.Op.CONCAT?R.Op.EMPTY_MATCH:R.Op.NO_MATCH);if(n.length===1)return n[0];const i=R.fromRegexp(e);return i.runes=[],i.subs=n,i}return e}case R.Op.CHAR_CLASS:return e.runes===null?e:e.runes.length===0?new R(R.Op.NO_MATCH):e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ne.MAX_RUNE?new R(R.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===V.CODES.get(`
`)-1&&e.runes[2]===V.CODES.get(`
`)+1&&e.runes[3]===ne.MAX_RUNE?new R(R.Op.ANY_CHAR_NOT_NL):e;case R.Op.STAR:case R.Op.PLUS:case R.Op.QUEST:{const n=Xt.simplify(e.subs[0]);return Xt.simplify1(e.op,e.flags,n,e)}case R.Op.REPEAT:{if(e.min===0&&e.max===0)return new R(R.Op.EMPTY_MATCH);const n=Xt.simplify(e.subs[0]);if(e.max===-1){if(e.min===0)return Xt.simplify1(R.Op.STAR,e.flags,n,null);if(e.min===1)return Xt.simplify1(R.Op.PLUS,e.flags,n,null);const i=new R(R.Op.CONCAT),s=[];for(let o=0;o<e.min-1;o++)s.push(n);return s.push(Xt.simplify1(R.Op.PLUS,e.flags,n,null)),i.subs=s.slice(0),Xt.simplify(i)}if(e.min===1&&e.max===1)return n;let r=null;if(e.min>0){r=[];for(let i=0;i<e.min;i++)r.push(n)}if(e.max>e.min){let i=Xt.simplify1(R.Op.QUEST,e.flags,n,null);for(let s=e.min+1;s<e.max;s++){const o=new R(R.Op.CONCAT);o.subs=[n,i],i=Xt.simplify1(R.Op.QUEST,e.flags,o,null)}if(r===null)return i;r.push(i)}if(r!==null){const i=new R(R.Op.CONCAT);return i.subs=r.slice(0),Xt.simplify(i)}return new R(R.Op.NO_MATCH)}}return e}static simplify1(e,n,r,i){if(r.op===R.Op.EMPTY_MATCH)return r;if(r.op===R.Op.NO_MATCH)return e===R.Op.PLUS?r:new R(R.Op.EMPTY_MATCH);if(e===r.op&&(n&U.NON_GREEDY)===(r.flags&U.NON_GREEDY))return r;if(i!==null&&i.op===e&&(i.flags&U.NON_GREEDY)===(n&U.NON_GREEDY)&&r===i.subs[0])return i;const s=new R(e);return s.flags=n,s.subs=[r],s}},xe=class{constructor(t,e){this.sign=t,this.cls=e}};const lm=[48,57],cm=[9,10,12,13,32,32],um=[48,57,65,90,95,95,97,122],Bm=new Map([["\\d",new xe(1,lm)],["\\D",new xe(-1,lm)],["\\s",new xe(1,cm)],["\\S",new xe(-1,cm)],["\\w",new xe(1,um)],["\\W",new xe(-1,um)]]),hm=[48,57,65,90,97,122],dm=[65,90,97,122],pm=[0,127],fm=[9,9,32,32],gm=[0,31,127,127],mm=[48,57],Cm=[33,126],Em=[97,122],ym=[32,126],xm=[33,47,58,64,91,96,123,126],vm=[9,13,32,32],Dm=[65,90],wm=[48,57,65,90,95,95,97,122],bm=[48,57,65,70,97,102],_m=new Map([["[:alnum:]",new xe(1,hm)],["[:^alnum:]",new xe(-1,hm)],["[:alpha:]",new xe(1,dm)],["[:^alpha:]",new xe(-1,dm)],["[:ascii:]",new xe(1,pm)],["[:^ascii:]",new xe(-1,pm)],["[:blank:]",new xe(1,fm)],["[:^blank:]",new xe(-1,fm)],["[:cntrl:]",new xe(1,gm)],["[:^cntrl:]",new xe(-1,gm)],["[:digit:]",new xe(1,mm)],["[:^digit:]",new xe(-1,mm)],["[:graph:]",new xe(1,Cm)],["[:^graph:]",new xe(-1,Cm)],["[:lower:]",new xe(1,Em)],["[:^lower:]",new xe(-1,Em)],["[:print:]",new xe(1,ym)],["[:^print:]",new xe(-1,ym)],["[:punct:]",new xe(1,xm)],["[:^punct:]",new xe(-1,xm)],["[:space:]",new xe(1,vm)],["[:^space:]",new xe(-1,vm)],["[:upper:]",new xe(1,Dm)],["[:^upper:]",new xe(-1,Dm)],["[:word:]",new xe(1,wm)],["[:^word:]",new xe(-1,wm)],["[:xdigit:]",new xe(1,bm)],["[:^xdigit:]",new xe(-1,bm)]]);var xr=class Dr{static charClassToString(e,n){let r="[";for(let i=0;i<n;i+=2){i>0&&(r+=" ");const s=e[i],o=e[i+1];s===o?r+=`0x${s.toString(16)}`:r+=`0x${s.toString(16)}-0x${o.toString(16)}`}return r+="]",r}static cmp(e,n,r,i){const s=e[n]-r;return s!==0?s:i-e[n+1]}static qsortIntPair(e,n,r){const i=((n+r)/2|0)&-2,s=e[i],o=e[i+1];let l=n,u=r;for(;l<=u;){for(;l<r&&Dr.cmp(e,l,s,o)<0;)l+=2;for(;u>n&&Dr.cmp(e,u,s,o)>0;)u-=2;if(l<=u){if(l!==u){let B=e[l];e[l]=e[u],e[u]=B,B=e[l+1],e[l+1]=e[u+1],e[u+1]=B}l+=2,u-=2}}n<u&&Dr.qsortIntPair(e,n,u),l<r&&Dr.qsortIntPair(e,l,r)}constructor(e=ae.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.len===this.r.length?this.r:this.r.slice(0,this.len)}cleanClass(){if(this.len<4)return this;Dr.qsortIntPair(this.r,0,this.len-2);let e=2;for(let n=2;n<this.len;n+=2){const r=this.r[n],i=this.r[n+1];if(r<=this.r[e-1]+1){i>this.r[e-1]&&(this.r[e-1]=i);continue}this.r[e]=r,this.r[e+1]=i,e+=2}return this.len=e,this}appendLiteral(e,n){return n&U.FOLD_CASE?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,n){if(this.len>0){for(let r=2;r<=4;r+=2)if(this.len>=r){const i=this.r[this.len-r],s=this.r[this.len-r+1];if(e<=s+1&&i<=n+1)return e<i&&(this.r[this.len-r]=e),n>s&&(this.r[this.len-r+1]=n),this}}return this.r[this.len++]=e,this.r[this.len++]=n,this}appendFoldedRange(e,n){if(e<=ne.MIN_FOLD&&n>=ne.MAX_FOLD)return this.appendRange(e,n);if(n<ne.MIN_FOLD||e>ne.MAX_FOLD)return this.appendRange(e,n);e<ne.MIN_FOLD&&(this.appendRange(e,ne.MIN_FOLD-1),e=ne.MIN_FOLD),n>ne.MAX_FOLD&&(this.appendRange(ne.MAX_FOLD+1,n),n=ne.MAX_FOLD);for(let r=e;r<=n;r++){this.appendRange(r,r);for(let i=ne.simpleFold(r);i!==r;i=ne.simpleFold(i))this.appendRange(i,i)}return this}appendClass(e){for(let n=0;n<e.length;n+=2)this.appendRange(e[n],e[n+1]);return this}appendFoldedClass(e){for(let n=0;n<e.length;n+=2)this.appendFoldedRange(e[n],e[n+1]);return this}appendNegatedClass(e){let n=0;for(let r=0;r<e.length;r+=2){const i=e[r],s=e[r+1];n<=i-1&&this.appendRange(n,i-1),n=s+1}return n<=ne.MAX_RUNE&&this.appendRange(n,ne.MAX_RUNE),this}appendTable(e){for(let n=0;n<e.length;++n){const r=e.getLo(n),i=e.getHi(n),s=e.getStride(n);if(s===1){this.appendRange(r,i);continue}for(let o=r;o<=i;o+=s)this.appendRange(o,o)}return this}appendNegatedTable(e){let n=0;for(let r=0;r<e.length;++r){const i=e.getLo(r),s=e.getHi(r),o=e.getStride(r);if(o===1){n<=i-1&&this.appendRange(n,i-1),n=s+1;continue}for(let l=i;l<=s;l+=o)n<=l-1&&this.appendRange(n,l-1),n=l+1}return n<=ne.MAX_RUNE&&this.appendRange(n,ne.MAX_RUNE),this}appendTableWithSign(e,n){return n<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,n=0;for(let r=0;r<this.len;r+=2){const i=this.r[r],s=this.r[r+1];e<=i-1&&(this.r[n]=e,this.r[n+1]=i-1,n+=2),e=s+1}return this.len=n,e<=ne.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=ne.MAX_RUNE),this}appendClassWithSign(e,n){return n<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,n){let r=e.cls;return n&&(r=new Dr().appendFoldedClass(r).cleanClass().toArray()),this.appendClassWithSign(r,e.sign)}toString(){return Dr.charClassToString(this.r,this.len)}},o_=class{constructor(t){this.str=t,this.position=0}pos(){return this.position}rewindTo(t){this.position=t}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(t){this.position+=t}skipString(t){this.position+=t.length}pop(){const t=this.str.codePointAt(this.position);return this.position+=ae.charCount(t),t}lookingAt(t){return this.str.startsWith(t,this.position)}rest(){return this.str.substring(this.position)}from(t){return this.str.substring(t,this.position)}toString(){return this.rest()}},Q,a_=(Q=class{static unicodeTable(e){return e==="Any"?{tab:Q.ANY_TABLE,fold:Q.ANY_TABLE,sign:1}:e==="Ascii"?{tab:Q.ASCII_TABLE,fold:Q.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:jt.CATEGORIES.get("Cn"),fold:jt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:jt.CATEGORIES.get("LC"),fold:jt.FOLD_CATEGORIES.get("LC"),sign:1}:jt.CATEGORIES.has(e)?{tab:jt.CATEGORIES.get(e),fold:jt.FOLD_CATEGORIES.get(e),sign:1}:jt.SCRIPTS.has(e)?{tab:jt.SCRIPTS.get(e),fold:jt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<ne.MIN_FOLD||e>ne.MAX_FOLD)return e;let n=e;const r=e;for(e=ne.simpleFold(e);e!==r;e=ne.simpleFold(e))n>e&&(n=e);return n}static leadingRegexp(e){if(e.op===R.Op.EMPTY_MATCH)return null;if(e.op===R.Op.CONCAT&&e.subs.length>0){const n=e.subs[0];return n.op===R.Op.EMPTY_MATCH?null:n}return e}static literalRegexp(e,n){const r=new R(R.Op.LITERAL);return r.flags=n,r.runes=ae.stringToRunes(e),r}static parse(e,n){return new Q(e,n).parseInternal()}static parseRepeat(e){const n=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);const r=Q.parseInt(e);if(r===-1||!e.more())return-1;let i;if(!e.lookingAt(","))i=r;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))i=-1;else if((i=Q.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),r<0||r>1e3||i===-2||i>1e3||i>=0&&r>i)throw new ke(Q.ERR_INVALID_REPEAT_SIZE,e.from(n));return r<<16|i&ne.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let n=0;n<e.length;n++){const r=e.codePointAt(n);if(r!==V.CODES.get("_")&&!ae.isalnum(r))return!1}return!0}static parseInt(e){const n=e.pos();for(;e.more()&&e.peek()>=V.CODES.get("0")&&e.peek()<=V.CODES.get("9");)e.skip(1);const r=e.from(n);return r.length===0||r.length>1&&r.codePointAt(0)===V.CODES.get("0")?-1:r.length>8?-2:parseInt(r,10)}static isCharClass(e){return e.op===R.Op.LITERAL&&e.runes.length===1||e.op===R.Op.CHAR_CLASS||e.op===R.Op.ANY_CHAR_NOT_NL||e.op===R.Op.ANY_CHAR}static matchRune(e,n){switch(e.op){case R.Op.LITERAL:return e.runes.length===1&&e.runes[0]===n;case R.Op.CHAR_CLASS:for(let r=0;r<e.runes.length;r+=2)if(e.runes[r]<=n&&n<=e.runes[r+1])return!0;return!1;case R.Op.ANY_CHAR_NOT_NL:return n!==V.CODES.get(`
`);case R.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,n){switch(e.op){case R.Op.ANY_CHAR:break;case R.Op.ANY_CHAR_NOT_NL:Q.matchRune(n,V.CODES.get(`
`))&&(e.op=R.Op.ANY_CHAR);break;case R.Op.CHAR_CLASS:n.op===R.Op.LITERAL?e.runes=new xr(e.runes).appendLiteral(n.runes[0],n.flags).toArray():e.runes=new xr(e.runes).appendClass(n.runes).toArray();break;case R.Op.LITERAL:if(n.runes[0]===e.runes[0]&&n.flags===e.flags)break;e.op=R.Op.CHAR_CLASS,e.runes=new xr().appendLiteral(e.runes[0],e.flags).appendLiteral(n.runes[0],n.flags).toArray();break}}static parseEscape(e){const n=e.pos();if(e.skip(1),!e.more())throw new ke(Q.ERR_TRAILING_BACKSLASH);let r=e.pop();e:switch(r){case V.CODES.get("1"):case V.CODES.get("2"):case V.CODES.get("3"):case V.CODES.get("4"):case V.CODES.get("5"):case V.CODES.get("6"):case V.CODES.get("7"):if(!e.more()||e.peek()<V.CODES.get("0")||e.peek()>V.CODES.get("7"))break;case V.CODES.get("0"):{let i=r-V.CODES.get("0");for(let s=1;s<3&&!(!e.more()||e.peek()<V.CODES.get("0")||e.peek()>V.CODES.get("7"));s++)i=i*8+e.peek()-V.CODES.get("0"),e.skip(1);return i}case V.CODES.get("x"):{if(!e.more())break;if(r=e.pop(),r===V.CODES.get("{")){let o=0,l=0;for(;;){if(!e.more())break e;if(r=e.pop(),r===V.CODES.get("}"))break;const u=ae.unhex(r);if(u<0||(l=l*16+u,l>ne.MAX_RUNE))break e;o++}if(o===0)break e;return l}const i=ae.unhex(r);if(!e.more())break;r=e.pop();const s=ae.unhex(r);if(i<0||s<0)break;return i*16+s}case V.CODES.get("a"):return V.CODES.get("\x07");case V.CODES.get("f"):return V.CODES.get("\f");case V.CODES.get("n"):return V.CODES.get(`
`);case V.CODES.get("r"):return V.CODES.get("\r");case V.CODES.get("t"):return V.CODES.get("	");case V.CODES.get("v"):return V.CODES.get("\v");default:if(r<=ne.MAX_ASCII&&!ae.isalnum(r))return r;break}throw new ke(Q.ERR_INVALID_ESCAPE,e.from(n))}static parseClassChar(e,n){if(!e.more())throw new ke(Q.ERR_MISSING_BRACKET,e.from(n));return e.lookingAt("\\")?Q.parseEscape(e):e.pop()}static concatRunes(e,n){for(let r=0;r<n.length;r++)e.push(n[r]);return e}static hasCapture(e){if(e===null)return!1;if(e.op===R.Op.CAPTURE)return!0;if(e.subs){for(let n of e.subs)if(Q.hasCapture(n))return!0}return!1}constructor(e,n=0){this.wholeRegexp=e,this.flags=n,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let n=this.free;return n!==null&&n.subs!==null&&n.subs.length>0?(this.free=n.subs[0],n.reinit(),n.op=e):(n=new R(e),this.numRegexp+=1),n}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>Q.MAX_RUNES)throw new ke(Q.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===R.Op.REPEAT){let n=e.max;n===-1&&(n=e.min),n<=0&&(n=1),n>Math.floor(Q.MAX_SIZE/this.repeats)?this.repeats=Q.MAX_SIZE:this.repeats*=n}if(this.numRegexp<Math.floor(Q.MAX_SIZE/this.repeats))return;this.size=new Map;for(let n of this.stack)this.checkSize(n)}if(this.calcSize(e,!0)>Q.MAX_SIZE)throw new ke(Q.ERR_LARGE)}calcSize(e,n=!1){if(!n&&this.size!==null&&this.size.has(e))return this.size.get(e);let r=0;switch(e.op){case R.Op.LITERAL:r=e.runes.length;break;case R.Op.PLB:case R.Op.NLB:case R.Op.CAPTURE:case R.Op.STAR:r=2+this.calcSize(e.subs[0]);break;case R.Op.PLUS:case R.Op.QUEST:r=1+this.calcSize(e.subs[0]);break;case R.Op.CONCAT:for(let i of e.subs)r=r+this.calcSize(i);break;case R.Op.ALTERNATE:for(let i of e.subs)r=r+this.calcSize(i);e.subs.length>1&&(r=r+e.subs.length-1);break;case R.Op.REPEAT:{let i=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?r=2+i:r=1+e.min*i;break}r=e.max*i+(e.max-e.min);break}}return r=Math.max(1,r),this.size===null&&(this.size=new Map),this.size.set(e,r),r}checkHeight(e){if(!(this.numRegexp<Q.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let n of this.stack)this.checkHeight(n)}if(this.calcHeight(e,!0)>Q.MAX_HEIGHT)throw new ke(Q.ERR_NESTING_DEPTH)}}calcHeight(e,n=!1){if(!n&&this.height!==null&&this.height.has(e))return this.height.get(e);let r=1;for(let i of e.subs){const s=this.calcHeight(i);r<1+s&&(r=1+s)}return this.height===null&&(this.height=new Map),this.height.set(e,r),r}pop(){return this.stack.pop()}popToPseudo(){const e=this.stack.length;let n=e;for(;n>0&&!R.isPseudoOp(this.stack[n-1].op);)n--;const r=this.stack.slice(n,e);return this.stack=this.stack.slice(0,n),r}push(e){if(this.numRunes+=e.runes.length,e.op===R.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&-2))return null;e.op=R.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&-2}else if(e.op===R.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&ne.simpleFold(e.runes[0])===e.runes[2]&&ne.simpleFold(e.runes[2])===e.runes[0]||e.op===R.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&ne.simpleFold(e.runes[0])===e.runes[1]&&ne.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|U.FOLD_CASE))return null;e.op=R.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|U.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,n){const r=this.stack.length;if(r<2)return!1;const i=this.stack[r-1],s=this.stack[r-2];return i.op!==R.Op.LITERAL||s.op!==R.Op.LITERAL||(i.flags&U.FOLD_CASE)!==(s.flags&U.FOLD_CASE)?!1:(s.runes=Q.concatRunes(s.runes,i.runes),e>=0?(i.runes=[e],i.flags=n,!0):(this.pop(),this.reuse(i),!1))}newLiteral(e,n){const r=this.newRegexp(R.Op.LITERAL);return r.flags=n,n&U.FOLD_CASE&&(e=Q.minFoldRune(e)),r.runes=[e],r}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){const n=this.newRegexp(e);return n.flags=this.flags,this.push(n)}repeat(e,n,r,i,s,o){let l=this.flags;if(l&U.PERL_X&&(s.more()&&s.lookingAt("?")&&(s.skip(1),l^=U.NON_GREEDY),o!==-1))throw new ke(Q.ERR_INVALID_REPEAT_OP,s.from(o));const u=this.stack.length;if(u===0)throw new ke(Q.ERR_MISSING_REPEAT_ARGUMENT,s.from(i));const B=this.stack[u-1];if(R.isPseudoOp(B.op))throw new ke(Q.ERR_MISSING_REPEAT_ARGUMENT,s.from(i));const h=this.newRegexp(e);if(h.min=n,h.max=r,h.flags=l,h.subs=[B],this.stack[u-1]=h,this.checkLimits(h),e===R.Op.REPEAT&&(n>=2||r>=2)&&!this.repeatIsValid(h,1e3))throw new ke(Q.ERR_INVALID_REPEAT_SIZE,s.from(i))}repeatIsValid(e,n){if(e.op===R.Op.REPEAT){let r=e.max;if(r===0)return!0;if(r<0&&(r=e.min),r>n)return!1;r>0&&(n=Math.trunc(n/r))}for(let r of e.subs)if(!this.repeatIsValid(r,n))return!1;return!0}concat(){this.maybeConcat(-1,0);const e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(R.Op.EMPTY_MATCH)):this.push(this.collapse(e,R.Op.CONCAT))}alternate(){const e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(R.Op.NO_MATCH)):this.push(this.collapse(e,R.Op.ALTERNATE))}cleanAlt(e){e.op===R.Op.CHAR_CLASS&&(e.runes=new xr(e.runes).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ne.MAX_RUNE?(e.runes=[],e.op=R.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===V.CODES.get(`
`)-1&&e.runes[2]===V.CODES.get(`
`)+1&&e.runes[3]===ne.MAX_RUNE&&(e.runes=[],e.op=R.Op.ANY_CHAR_NOT_NL))}collapse(e,n){if(e.length===1)return e[0];let r=0;for(let l of e)r+=l.op===n?l.subs.length:1;let i=new Array(r).fill(null),s=0;for(let l of e)if(l.op===n){for(let u=0;u<l.subs.length;u++)i[s++]=l.subs[u];this.reuse(l)}else i[s++]=l;let o=this.newRegexp(n);if(o.subs=i,n===R.Op.ALTERNATE&&(o.subs=this.factor(o.subs),o.subs.length===1)){const l=o;o=o.subs[0],this.reuse(l)}return o}factor(e){if(e.length<2)return e;let n=0,r=e.length,i=0,s=null,o=0,l=0,u=0;for(let h=0;h<=r;h++){let p=null,g=0,m=0;if(h<r){let v=e[n+h];if(v.op===R.Op.CONCAT&&v.subs.length>0&&(v=v.subs[0]),v.op===R.Op.LITERAL&&(p=v.runes,g=v.runes.length,m=v.flags&U.FOLD_CASE),m===l){let F=0;for(;F<o&&F<g&&s[F]===p[F];)F++;if(F>0){o=F;continue}}}if(h!==u)if(h===u+1)e[i++]=e[n+u];else{const v=this.newRegexp(R.Op.LITERAL);v.flags=l,v.runes=s.slice(0,o);for(let x=u;x<h;x++)e[n+x]=this.removeLeadingString(e[n+x],o),this.checkLimits(e[n+x]);const F=this.collapse(e.slice(n+u,n+h),R.Op.ALTERNATE),j=this.newRegexp(R.Op.CONCAT);j.subs=[v,F],e[i++]=j}u=h,s=p,o=g,l=m}r=i,n=0,u=0,i=0;let B=null;for(let h=0;h<=r;h++){let p=null;if(!(h<r&&(p=Q.leadingRegexp(e[n+h]),B!==null&&B.equals(p)&&(Q.isCharClass(B)||B.op===R.Op.REPEAT&&B.min===B.max&&Q.isCharClass(B.subs[0]))))){if(h!==u)if(h===u+1)e[i++]=e[n+u];else{const g=B;for(let F=u;F<h;F++){const j=F!==u;e[n+F]=this.removeLeadingRegexp(e[n+F],j),this.checkLimits(e[n+F])}const m=this.collapse(e.slice(n+u,n+h),R.Op.ALTERNATE),v=this.newRegexp(R.Op.CONCAT);v.subs=[g,m],e[i++]=v}u=h,B=p}}r=i,n=0,u=0,i=0;for(let h=0;h<=r;h++)if(!(h<r&&Q.isCharClass(e[n+h]))){if(h!==u)if(h===u+1)e[i++]=e[n+u];else{let p=u;for(let m=u+1;m<h;m++){const v=e[n+p],F=e[n+m];(v.op<F.op||v.op===F.op&&(v.runes!==null?v.runes.length:0)<(F.runes!==null?F.runes.length:0))&&(p=m)}const g=e[n+u];e[n+u]=e[n+p],e[n+p]=g;for(let m=u+1;m<h;m++)Q.mergeCharClass(e[n+u],e[n+m]),this.reuse(e[n+m]);this.cleanAlt(e[n+u]),e[i++]=e[n+u]}h<r&&(e[i++]=e[n+h]),u=h+1}r=i,n=0,u=0,i=0;for(let h=0;h<r;++h)h+1<r&&e[n+h].op===R.Op.EMPTY_MATCH&&e[n+h+1].op===R.Op.EMPTY_MATCH||(e[i++]=e[n+h]);return r=i,n=0,e.slice(n,r)}removeLeadingString(e,n){if(e.op===R.Op.CONCAT&&e.subs.length>0){const r=this.removeLeadingString(e.subs[0],n);if(e.subs[0]=r,r.op===R.Op.EMPTY_MATCH)switch(this.reuse(r),e.subs.length){case 0:case 1:e.op=R.Op.EMPTY_MATCH,e.subs=R.emptySubs();break;case 2:{const i=e;e=e.subs[1],this.reuse(i);break}default:e.subs=e.subs.slice(1,e.subs.length);break}return e}return e.op===R.Op.LITERAL&&(e.runes=e.runes.slice(n,e.runes.length),e.runes.length===0&&(e.op=R.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,n){if(e.op===R.Op.CONCAT&&e.subs.length>0){switch(n&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=R.Op.EMPTY_MATCH,e.subs=R.emptySubs();break;case 1:{const r=e;e=e.subs[0],this.reuse(r);break}}return e}return n&&this.reuse(e),this.newRegexp(R.Op.EMPTY_MATCH)}parseInternal(){if(this.flags&U.LITERAL)return Q.literalRegexp(this.wholeRegexp,this.flags);let e=-1,n=-1,r=-1;const i=new o_(this.wholeRegexp);for(;i.more();){let s=-1;e:switch(i.peek()){case V.CODES.get("("):if(this.flags&U.LOOKBEHIND){if(i.lookingAt("(?<=")){this.parsePosLookBehind(),i.skip(4);break}if(i.lookingAt("(?<!")){this.parseNegLookBehind(),i.skip(4);break}}if(this.flags&U.PERL_X&&i.lookingAt("(?")){this.parsePerlFlags(i);break}this.op(R.Op.LEFT_PAREN).cap=++this.numCap,i.skip(1);break;case V.CODES.get("|"):this.parseVerticalBar(),i.skip(1);break;case V.CODES.get(")"):this.parseRightParen(),i.skip(1);break;case V.CODES.get("^"):this.flags&U.ONE_LINE?this.op(R.Op.BEGIN_TEXT):this.op(R.Op.BEGIN_LINE),i.skip(1);break;case V.CODES.get("$"):this.flags&U.ONE_LINE?this.op(R.Op.END_TEXT).flags|=U.WAS_DOLLAR:this.op(R.Op.END_LINE),i.skip(1);break;case V.CODES.get("."):this.flags&U.DOT_NL?this.op(R.Op.ANY_CHAR):this.op(R.Op.ANY_CHAR_NOT_NL),i.skip(1);break;case V.CODES.get("["):this.parseClass(i);break;case V.CODES.get("*"):case V.CODES.get("+"):case V.CODES.get("?"):{s=i.pos();let o=null;switch(i.pop()){case V.CODES.get("*"):o=R.Op.STAR;break;case V.CODES.get("+"):o=R.Op.PLUS;break;case V.CODES.get("?"):o=R.Op.QUEST;break}this.repeat(o,n,r,s,i,e);break}case V.CODES.get("{"):{s=i.pos();const o=Q.parseRepeat(i);if(o<0){i.rewindTo(s),this.literal(i.pop());break}n=o>>16,r=(o&ne.MAX_BMP)<<16>>16,this.repeat(R.Op.REPEAT,n,r,s,i,e);break}case V.CODES.get("\\"):{const o=i.pos();if(i.skip(1),this.flags&U.PERL_X&&i.more())switch(i.pop()){case V.CODES.get("A"):this.op(R.Op.BEGIN_TEXT);break e;case V.CODES.get("b"):this.op(R.Op.WORD_BOUNDARY);break e;case V.CODES.get("B"):this.op(R.Op.NO_WORD_BOUNDARY);break e;case V.CODES.get("C"):throw new ke(Q.ERR_INVALID_ESCAPE,"\\C");case V.CODES.get("Q"):{let B=i.rest();const h=B.indexOf("\\E");h>=0?(B=B.substring(0,h),i.skipString(B),i.skipString("\\E")):i.skipString(B);let p=0;for(;p<B.length;){const g=B.codePointAt(p);this.literal(g),p+=ae.charCount(g)}break e}case V.CODES.get("z"):this.op(R.Op.END_TEXT);break e;default:i.rewindTo(o);break}else i.rewindTo(o);const l=this.newRegexp(R.Op.CHAR_CLASS);if(l.flags=this.flags,i.lookingAt("\\p")||i.lookingAt("\\P")){const B=new xr;if(this.parseUnicodeClass(i,B)){l.runes=B.toArray(),this.push(l);break e}}const u=new xr;if(this.parsePerlClassEscape(i,u)){l.runes=u.toArray(),this.push(l);break e}i.rewindTo(o),this.reuse(l),this.literal(Q.parseEscape(i));break}default:this.literal(i.pop());break}e=s}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new ke(Q.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){const n=e.pos(),r=e.rest();if(r.startsWith("(?P<")||r.startsWith("(?<")){const l=r.charAt(2)==="P"?4:3,u=r.indexOf(">");if(u<0)throw new ke(Q.ERR_INVALID_NAMED_CAPTURE,r);const B=r.substring(l,u);if(e.skipString(B),e.skip(l+1),!Q.isValidCaptureName(B))throw new ke(Q.ERR_INVALID_NAMED_CAPTURE,r.substring(0,u+1));const h=this.op(R.Op.LEFT_PAREN);if(h.cap=++this.numCap,this.namedGroups[B])throw new ke(Q.ERR_DUPLICATE_NAMED_CAPTURE,B);this.namedGroups[B]=this.numCap,h.name=B;return}e.skip(2);let i=this.flags,s=1,o=!1;e:for(;e.more();){const l=e.pop();switch(l){case V.CODES.get("i"):i|=U.FOLD_CASE,o=!0;break;case V.CODES.get("m"):i&=-17,o=!0;break;case V.CODES.get("s"):i|=U.DOT_NL,o=!0;break;case V.CODES.get("U"):i|=U.NON_GREEDY,o=!0;break;case V.CODES.get("-"):if(s<0)break e;s=-1,i=~i,o=!1;break;case V.CODES.get(":"):case V.CODES.get(")"):if(s<0){if(!o)break e;i=~i}l===V.CODES.get(":")&&this.op(R.Op.LEFT_PAREN),this.flags=i;return;default:break e}}throw new ke(Q.ERR_INVALID_PERL_OP,e.from(n))}parsePosLookBehind(){const e=this.newRegexp(R.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){const e=this.newRegexp(R.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(R.Op.VERTICAL_BAR)}swapVerticalBar(){const e=this.stack.length;if(e>=3&&this.stack[e-2].op===R.Op.VERTICAL_BAR&&Q.isCharClass(this.stack[e-1])&&Q.isCharClass(this.stack[e-3])){let n=this.stack[e-1],r=this.stack[e-3];if(n.op>r.op){const i=r;r=n,n=i,this.stack[e-3]=r}return Q.mergeCharClass(r,n),this.reuse(n),this.pop(),!0}if(e>=2){const n=this.stack[e-1],r=this.stack[e-2];if(r.op===R.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=n,this.stack[e-1]=r,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new ke(Q.ERR_UNEXPECTED_PAREN,this.wholeRegexp);const e=this.pop(),n=this.pop();if(n.op!==R.Op.LEFT_PAREN)throw new ke(Q.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=n.flags,n.lb!==0){if(Q.hasCapture(e))throw new ke(Q.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);n.lb>0?n.op=R.Op.PLB:n.op=R.Op.NLB,n.subs=[e],this.push(n);return}n.cap===0?this.push(e):(n.op=R.Op.CAPTURE,n.subs=[e],this.push(n))}parsePerlClassEscape(e,n){const r=e.pos();if(!(this.flags&U.PERL_X)||!e.more()||e.pop()!==V.CODES.get("\\")||!e.more())return!1;e.pop();const i=e.from(r),s=Bm.has(i)?Bm.get(i):null;return s===null?!1:(n.appendGroup(s,(this.flags&U.FOLD_CASE)!==0),!0)}parseNamedClass(e,n){const r=e.rest(),i=r.indexOf(":]");if(i<0)return!1;const s=r.substring(0,i+2);e.skipString(s);const o=_m.has(s)?_m.get(s):null;if(o===null)throw new ke(Q.ERR_INVALID_CHAR_RANGE,s);return n.appendGroup(o,(this.flags&U.FOLD_CASE)!==0),!0}parseUnicodeClass(e,n){const r=e.pos();if(!(this.flags&U.UNICODE_GROUPS)||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let i=1,s=e.pop();if(s===V.CODES.get("P")&&(i=-1),!e.more())throw e.rewindTo(r),new ke(Q.ERR_INVALID_CHAR_RANGE,e.rest());s=e.pop();let o;if(s!==V.CODES.get("{"))o=ae.runeToString(s);else{const h=e.rest(),p=h.indexOf("}");if(p<0)throw e.rewindTo(r),new ke(Q.ERR_INVALID_CHAR_RANGE,e.rest());o=h.substring(0,p),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===V.CODES.get("^")&&(i=0-i,o=o.substring(1));const l=Q.unicodeTable(o);if(l===null)throw new ke(Q.ERR_INVALID_CHAR_RANGE,e.from(r));l.sign<0&&(i=0-i);const u=l.tab,B=l.fold;if(!(this.flags&U.FOLD_CASE)||B===null)n.appendTableWithSign(u,i);else{const h=new xr().appendTable(u).appendTable(B).cleanClass().toArray();n.appendClassWithSign(h,i)}return!0}parseClass(e){const n=e.pos();e.skip(1);const r=this.newRegexp(R.Op.CHAR_CLASS);r.flags=this.flags;const i=new xr;let s=1;e.more()&&e.lookingAt("^")&&(s=-1,e.skip(1),this.flags&U.CLASS_NL||i.appendRange(V.CODES.get(`
`),V.CODES.get(`
`)));let o=!0;for(;!e.more()||e.peek()!==V.CODES.get("]")||o;){if(e.more()&&e.lookingAt("-")&&!(this.flags&U.PERL_X)&&!o){const h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(n),new ke(Q.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;const l=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,i))continue;e.rewindTo(l)}if(this.parseUnicodeClass(e,i)||this.parsePerlClassEscape(e,i))continue;e.rewindTo(l);const u=Q.parseClassChar(e,n);let B=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(B=Q.parseClassChar(e,n),B<u)throw new ke(Q.ERR_INVALID_CHAR_RANGE,e.from(l))}this.flags&U.FOLD_CASE?i.appendFoldedRange(u,B):i.appendRange(u,B)}e.skip(1),i.cleanClass(),s<0&&i.negateClass(),r.runes=i.toArray(),this.push(r)}},W(Q,"ERR_INTERNAL_ERROR","regexp/syntax: internal error"),W(Q,"ERR_INVALID_CHAR_RANGE","invalid character class range"),W(Q,"ERR_INVALID_ESCAPE","invalid escape sequence"),W(Q,"ERR_INVALID_NAMED_CAPTURE","invalid named capture"),W(Q,"ERR_INVALID_PERL_OP","invalid or unsupported Perl syntax"),W(Q,"ERR_INVALID_REPEAT_OP","invalid nested repetition operator"),W(Q,"ERR_INVALID_REPEAT_SIZE","invalid repeat count"),W(Q,"ERR_MISSING_BRACKET","missing closing ]"),W(Q,"ERR_MISSING_PAREN","missing closing )"),W(Q,"ERR_MISSING_REPEAT_ARGUMENT","missing argument to repetition operator"),W(Q,"ERR_TRAILING_BACKSLASH","trailing backslash at end of expression"),W(Q,"ERR_DUPLICATE_NAMED_CAPTURE","duplicate capture group name"),W(Q,"ERR_UNEXPECTED_PAREN","unexpected )"),W(Q,"ERR_NESTING_DEPTH","expression nests too deeply"),W(Q,"ERR_LARGE","expression too large"),W(Q,"ERR_INVALID_CAPTURE_IN_LOOKBEHIND","invalid capture in lookbehind"),W(Q,"MAX_HEIGHT",1e3),W(Q,"MAX_SIZE",3355443),W(Q,"MAX_RUNES",33554432),W(Q,"ANY_TABLE",new w(new Uint32Array([0,ne.MAX_RUNE,1]))),W(Q,"ASCII_TABLE",new w(new Uint32Array([0,127,1]))),W(Q,"ASCII_FOLD_TABLE",new w(new Uint32Array([0,127,1,383,383,1,8490,8490,1]))),Q),l_=class di{static initTest(e){const n=di.compile(e),r=new di(n.expr,n.prog,n.numSubexp,n.longest);return r.cond=n.cond,r.prefix=n.prefix,r.prefixUTF8=n.prefixUTF8,r.prefixComplete=n.prefixComplete,r.prefixRune=n.prefixRune,r.prefilter=n.prefilter,r}static compile(e){return di.compileImpl(e,U.PERL,!1)}static compilePOSIX(e){return di.compileImpl(e,U.POSIX,!0)}static compileImpl(e,n,r){let i=a_.parse(e,n);const s=i.maxCap();i=s_.simplify(i);const o=n_.build(i),l=i_.compileRegexp(i),u=new di(e,l,s,r);u.prefilter=o.type===De.Type.NONE?null:o;const[B,h]=l.prefix();return u.prefixComplete=B,u.prefix=h,u.prefixUTF8=ae.stringToUtf8ByteArray(u.prefix),u.prefix.length>0&&(u.prefixRune=u.prefix.codePointAt(0)),u.namedGroups=i.namedGroups,u}static match(e,n){return di.compile(e).match(n)}constructor(e,n,r=0,i=0){this.expr=e,this.prog=n,this.numSubexp=r,this.longest=i,this.cond=n.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.machinePool=[],this.dfa=new qb(this.prog),this.onepass=om.compile(this.prog),this.prefilter=null}matchPrefixComplete(e,n,r,i){if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&n!==0)return null;let s=-1,o=-1;const l=e.prefixLength(this);if(r===U.UNANCHORED){const u=e.index(this,n);if(u<0)return null;s=n+u,o=s+l}else if(r===U.ANCHOR_BOTH){if(e.endPos()!==l||e.index(this,0)!==0)return null;s=0,o=l}else if(r===U.ANCHOR_START){if(e.index(this,0)!==0)return null;s=0,o=l}if(s<0)return null;if(i>0){const u=new Int32Array(i).fill(-1);return u[0]=s,u[1]=o,Array.from(u)}return[]}executeEngine(e,n,r,i){if(this.prefixComplete&&(i===0||this.numSubexp===0))return this.matchPrefixComplete(e,n,r,i);if(this.prefilter!==null&&r===U.UNANCHORED&&!this.prefilter.eval(e,n))return null;if(this.onepass!==null)return om.execute(this,e,n,r,i);if(i>0)return this.prog.numLb===0&&e.endPos()<=Dl.maxBitStateLen(this.prog)?Dl.execute(this,e,n,r,i):this.doExecuteNFA(e,n,r,i);if(this.prog.numLb===0){const s=this.dfa.match(e,n,r);if(s!==null)return s?[]:null;if(e.endPos()<=Dl.maxBitStateLen(this.prog))return Dl.execute(this,e,n,r,i)}return this.doExecuteNFA(e,n,r,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,n,r,i){let s=this.get();s||(s=Ub.fromRE2(this)),s.init(i);const o=s.match(e,n,r)?s.submatches():null;return this.put(s),o}match(e){return this.executeEngine(je.fromUTF16(e),0,U.UNANCHORED,0)!==null}matchWithGroup(e,n,r,i,s){return e instanceof Ni||(ae.isByteArray(e)?e=Ci.utf8(e):e=Ci.utf16(e)),this.matchMachineInput(e,n,r,i,s)}matchMachineInput(e,n,r,i,s){if(n>r)return[!1,null];const o=e.isUTF16Encoding()?je.fromUTF16(e.asCharSequence(),0,r):je.fromUTF8(e.asBytes(),0,r),l=this.executeEngine(o,n,i,2*s);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(je.fromUTF8(e),0,U.UNANCHORED,0)!==null}replaceAll(e,n){return this.replaceAllFunc(e,()=>n,2*e.length+1)}replaceFirst(e,n){return this.replaceAllFunc(e,()=>n,1)}replaceAllFunc(e,n,r){let i=0,s=0,o="";const l=je.fromUTF16(e);let u=0;for(;s<=e.length;){const B=this.executeEngine(l,s,U.UNANCHORED,2);if(B===null||B.length===0)break;o+=e.substring(i,B[0]),(B[1]>i||B[0]===0)&&(o+=n(e.substring(B[0],B[1])),u++),i=B[1];const h=l.step(s)&7;if(s+h>B[1]?s+=h:s+1>B[1]?s++:s=B[1],u>=r)break}return o+=e.substring(i),o}pad(e){if(e===null)return null;let n=(1+this.numSubexp)*2;if(e.length<n){let r=new Array(n).fill(-1);for(let i=0;i<e.length;i++)r[i]=e[i];e=r}return e}allMatches(e,n,r=i=>i){let i=[];const s=e.endPos();n<0&&(n=s+1);let o=0,l=0,u=-1;for(;l<n&&o<=s;){const B=this.executeEngine(e,o,U.UNANCHORED,this.prog.numCap);if(B===null||B.length===0)break;let h=!0;if(B[1]===o){B[0]===u&&(h=!1);const p=e.step(o);p<0?o=s+1:o+=p&7}else o=B[1];u=B[1],h&&(i.push(r(this.pad(B))),l++)}return i}findUTF8(e){const n=this.executeEngine(je.fromUTF8(e),0,U.UNANCHORED,2);return n===null?null:e.slice(n[0],n[1])}findUTF8Index(e){const n=this.executeEngine(je.fromUTF8(e),0,U.UNANCHORED,2);return n===null?null:n.slice(0,2)}find(e){const n=this.executeEngine(je.fromUTF16(e),0,U.UNANCHORED,2);return n===null?"":e.substring(n[0],n[1])}findIndex(e){return this.executeEngine(je.fromUTF16(e),0,U.UNANCHORED,2)}findUTF8Submatch(e){const n=this.executeEngine(je.fromUTF8(e),0,U.UNANCHORED,this.prog.numCap);if(n===null)return null;const r=new Array(1+this.numSubexp).fill(null);for(let i=0;i<r.length;i++)2*i<n.length&&n[2*i]>=0&&(r[i]=e.slice(n[2*i],n[2*i+1]));return r}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(je.fromUTF8(e),0,U.UNANCHORED,this.prog.numCap))}findSubmatch(e){const n=this.executeEngine(je.fromUTF16(e),0,U.UNANCHORED,this.prog.numCap);if(n===null)return null;const r=new Array(1+this.numSubexp).fill(null);for(let i=0;i<r.length;i++)2*i<n.length&&n[2*i]>=0&&(r[i]=e.substring(n[2*i],n[2*i+1]));return r}findSubmatchIndex(e){return this.pad(this.executeEngine(je.fromUTF16(e),0,U.UNANCHORED,this.prog.numCap))}findAllUTF8(e,n){const r=this.allMatches(je.fromUTF8(e),n,i=>e.slice(i[0],i[1]));return r.length===0?null:r}findAllUTF8Index(e,n){const r=this.allMatches(je.fromUTF8(e),n,i=>i.slice(0,2));return r.length===0?null:r}findAll(e,n){const r=this.allMatches(je.fromUTF16(e),n,i=>e.substring(i[0],i[1]));return r.length===0?null:r}findAllIndex(e,n){const r=this.allMatches(je.fromUTF16(e),n,i=>i.slice(0,2));return r.length===0?null:r}findAllUTF8Submatch(e,n){const r=this.allMatches(je.fromUTF8(e),n,i=>{let s=new Array(i.length/2|0).fill(null);for(let o=0;o<s.length;o++)i[2*o]>=0&&(s[o]=e.slice(i[2*o],i[2*o+1]));return s});return r.length===0?null:r}findAllUTF8SubmatchIndex(e,n){const r=this.allMatches(je.fromUTF8(e),n);return r.length===0?null:r}findAllSubmatch(e,n){const r=this.allMatches(je.fromUTF16(e),n,i=>{let s=new Array(i.length/2|0).fill(null);for(let o=0;o<s.length;o++)i[2*o]>=0&&(s[o]=e.substring(i[2*o],i[2*o+1]));return s});return r.length===0?null:r}findAllSubmatchIndex(e,n){const r=this.allMatches(je.fromUTF16(e),n);return r.length===0?null:r}},c_=class Ki{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static translate(e){let n="";if(e instanceof RegExp&&(e.ignoreCase&&(n+="i"),e.multiline&&(n+="m"),e.dotAll&&(n+="s"),e=e.source),typeof e!="string")return e;let r="",i=!1,s=e.length;s===0&&(r="(?:)",i=!0);let o=!1,l=0;for(;l<s;){let B=e[l];if(B==="\\"){if(l+1<s)switch(B=e[l+1],B){case"\\":r+="\\\\",l+=2;continue;case"c":if(l+2<s){let g=e[l+2].charCodeAt(0);if(g>=65&&g<=90||g>=97&&g<=122){let m=g%32;r+="\\x",r+=(m>>4).toString(16).toUpperCase(),r+=(m&15).toString(16).toUpperCase(),l+=3,i=!0;continue}}r+="c",l+=2,i=!0;continue;case"u":if(l+2<s){if(e[l+2]==="{"){let g=l+3,m=!1,v=!1;for(;g<s;){const F=e[g];if(F==="}"){v=!0;break}if(!Ki.isHexadecimal(F))break;m=!0,g++}if(v&&m){r+="\\x",l+=2,i=!0;continue}}else if(l+5<s){let g=!0;for(let m=0;m<4;m++)if(!Ki.isHexadecimal(e[l+2+m])){g=!1;break}if(g){r+="\\x{"+e.substring(l+2,l+6)+"}",l+=6,i=!0;continue}}}r+="u",l+=2,i=!0;continue;case"x":{let g=!1;if(l+2<s&&e[l+2]==="{"){let m=l+3,v=!1,F=!1;for(;m<s;){const j=e[m];if(j==="}"){F=!0;break}if(!Ki.isHexadecimal(j))break;v=!0,m++}F&&v&&(g=!0)}else l+3<s&&Ki.isHexadecimal(e[l+2])&&Ki.isHexadecimal(e[l+3])&&(g=!0);g?(r+="\\x",l+=2):(r+="x",l+=2,i=!0);continue}case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"s":case"S":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":r+="\\"+B,l+=2;continue;default:{let g=e.codePointAt(l+1);if(g>=48&&g<=57||g>=65&&g<=90||g>=97&&g<=122){let m=ae.charCount(g);r+=e.substring(l+1,l+1+m),l+=m+1,i=!0}else{r+="\\";let m=ae.charCount(g);r+=e.substring(l+1,l+1+m),l+=m+1}continue}}}else if(B==="/"){r+="\\/",l+=1,i=!0;continue}else if(B==="[")o=!0;else if(B==="]")o=!1;else if(!o&&B==="("&&l+2<s&&e[l+1]==="?"&&e[l+2]==="<"&&l+3<s&&!"=!>)".includes(e[l+3])){r+="(?P<",l+=3,i=!0;continue}let h=e.codePointAt(l),p=ae.charCount(h);r+=e.substring(l,l+p),l+=p}const u=i?r:e;return n.length>0?`(?${n})${u}`:u}},$e,Kd=($e=class{static quote(e){return ae.quoteMeta(e)}static quoteReplacement(e,n=!1){return nm.quoteReplacement(e,n)}static translateRegExp(e){return c_.translate(e)}static compile(e,n=0){let r=e;if(n&$e.CASE_INSENSITIVE&&(r=`(?i)${r}`),n&$e.DOTALL&&(r=`(?s)${r}`),n&$e.MULTILINE&&(r=`(?m)${r}`),n&-544)throw new Hb("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS");let i=U.PERL;n&$e.DISABLE_UNICODE_GROUPS&&(i&=-129),n&$e.LOOKBEHINDS&&(i|=U.LOOKBEHIND);const s=new $e(e,n);return s.re2Input=l_.compileImpl(r,i,(n&$e.LONGEST_MATCH)!==0),s}static matches(e,n){return $e.compile(e).testExact(n)}static initTest(e,n,r){if(e==null)throw new Error("pattern is null");if(r==null)throw new Error("re2 is null");const i=new $e(e,n);return i.re2Input=r,i}constructor(e,n){this.patternInput=e,this.flagsInput=n,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return ae.isByteArray(e)&&(e=Ci.utf8(e)),new nm(this,e)}test(e){return ae.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){const n=ae.isByteArray(e)?je.fromUTF8(e):je.fromUTF16(e);return this.re2Input.executeEngine(n,0,U.ANCHOR_BOTH,0)!==null}exec(e){const n=this.matcher(e);if(!n.find())return null;const r=[n.group(0)];for(let s=1;s<=n.groupCount();s++){const o=n.group(s);r.push(o===null?void 0:o)}r.index=n.start(0),r.input=e;const i=this.namedGroups();if(Object.keys(i).length>0){const s=n.getNamedGroups();for(const o in s)s[o]===null&&(s[o]=void 0);r.groups=s}else r.groups=void 0;return r}split(e,n=0){const r=this.matcher(e),i=[];let s=0,o=0;for(;r.find();){if(o===0&&r.end()===0){o=r.end();continue}if(n>0&&i.length===n-1)break;if(o===r.start()){if(n===0){s+=1,o=r.end();continue}}else for(;s>0;)i.push(""),s-=1;i.push(r.substring(o,r.start())),o=r.end()}if(n===0&&o!==r.inputLength()){for(;s>0;)i.push(""),s-=1;i.push(r.substring(o,r.inputLength()))}return(n!==0||i.length===0&&!(o===r.inputLength()&&o>0))&&i.push(r.substring(o,r.inputLength())),i}*matchAll(e){const n=this.matcher(e);for(;n.find();){const r=[n.group(0)];for(let s=1;s<=n.groupCount();s++){const o=n.group(s);r.push(o===null?void 0:o)}r.index=n.start(0),r.input=e;const i=this.namedGroups();if(Object.keys(i).length>0){const s=n.getNamedGroups();for(const o in s)s[o]===null&&(s[o]=void 0);r.groups=s}else r.groups=void 0;yield r}}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}},W($e,"CASE_INSENSITIVE",Ji.CASE_INSENSITIVE),W($e,"DOTALL",Ji.DOTALL),W($e,"MULTILINE",Ji.MULTILINE),W($e,"DISABLE_UNICODE_GROUPS",Ji.DISABLE_UNICODE_GROUPS),W($e,"LONGEST_MATCH",Ji.LONGEST_MATCH),W($e,"LOOKBEHINDS",Ji.LOOKBEHINDS),$e);/**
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
 */let Vs="12.19.0";function u_(t){Vs=t}/**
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
 */const Ri=new UE("@firebase/firestore");function Wi(){return Ri.logLevel}function te(t,...e){if(Ri.logLevel<=ve.DEBUG){const n=e.map(Wd);Ri.debug(`Firestore (${Vs}): ${t}`,...n)}}function cr(t,...e){if(Ri.logLevel<=ve.ERROR){const n=e.map(Wd);Ri.error(`Firestore (${Vs}): ${t}`,...n)}}function Sn(t,...e){if(Ri.logLevel<=ve.WARN){const n=e.map(Wd);Ri.warn(`Firestore (${Vs}): ${t}`,...n)}}function Wd(t){if(typeof t=="string")return t;try{return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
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
 */function ce(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,ay(t,r,n)}function ay(t,e,n){let r=`FIRESTORE (${Vs}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw cr(r),new Error(r)}function oe(t,e,n,r){let i="Unexpected state";typeof n=="string"?i=n:r=n,t||ay(e,i,r)}function pe(t,e){return t}/**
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
 */function B_(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */class Qd{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=B_(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<n&&(r+=e.charAt(i[s]%62))}return r}}function me(t,e){return t<e?-1:t>e?1:0}function kh(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const i=t.charAt(r),s=e.charAt(r);if(i!==s)return xB(i)===xB(s)?me(i,s):xB(i)?1:-1}return me(t.length,e.length)}const h_=55296,d_=57343;function xB(t){const e=t.charCodeAt(0);return e>=h_&&e<=d_}function Is(t,e,n){return t.length===e.length&&t.every((r,i)=>n(r,e[i]))}/**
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
 */class He{constructor(e,n){this.comparator=e,this.root=n||ft.EMPTY}insert(e,n){return new He(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,ft.BLACK,null,null))}remove(e){return new He(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ft.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return n+r.left.size;i<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new bl(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new bl(this.root,e,this.comparator,!1)}getReverseIterator(){return new bl(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new bl(this.root,e,this.comparator,!0)}}class bl{constructor(e,n,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=n?r(e.key,n):1,n&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class ft{constructor(e,n,r,i,s){this.key=e,this.value=n,this.color=r??ft.RED,this.left=i??ft.EMPTY,this.right=s??ft.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,i,s){return new ft(e??this.key,n??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,n,r),null):s===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(e,n,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return ft.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,i=this;if(n(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(e,i.key)===0){if(i.right.isEmpty())return ft.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,ft.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,ft.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ce(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ce(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ce(27949);return e+(this.isRed()?0:1)}}ft.EMPTY=null,ft.RED=!0,ft.BLACK=!1;ft.EMPTY=new class{constructor(){this.size=0}get key(){throw ce(57766)}get value(){throw ce(16141)}get color(){throw ce(16727)}get left(){throw ce(29726)}get right(){throw ce(36894)}copy(e,n,r,i,s){return this}insert(e,n,r){return new ft(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class et{constructor(e){this.comparator=e,this.data=new He(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;n(i.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new Tm(this.data.getIterator())}getIteratorFrom(e){return new Tm(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof et)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new et(this.comparator);return n.data=e,n}}class Tm{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */const z={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class ie extends js{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */const Ss="__name__";class Pn{constructor(e,n,r){n===void 0?n=0:n>e.length&&ce(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ce(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Pn.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Pn?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let i=0;i<r;i++){const s=Pn.compareSegments(e.get(i),n.get(i));if(s!==0)return s}return me(e.length,n.length)}static compareSegments(e,n){const r=Pn.isNumericId(e),i=Pn.isNumericId(n);return r&&!i?-1:!r&&i?1:r&&i?Pn.extractNumericId(e).compare(Pn.extractNumericId(n)):kh(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Gr.fromString(e.substring(4,e.length-2))}}class Fe extends Pn{construct(e,n,r){return new Fe(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new ie(z.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(i=>i.length>0))}return new Fe(n)}static emptyPath(){return new Fe([])}}const p_=/^[_a-zA-Z][_a-zA-Z0-9]*$/;let on=class Qi extends Pn{construct(e,n,r){return new Qi(e,n,r)}static isValidIdentifier(e){return p_.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Qi.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Ss}static keyField(){return new Qi([Ss])}static fromServerFormat(e){const n=[];let r="",i=0;const s=()=>{if(r.length===0)throw new ie(z.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new ie(z.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new ie(z.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else l==="`"?(o=!o,i++):l!=="."||o?(r+=l,i++):(s(),i++)}if(s(),o)throw new ie(z.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Qi(n)}static emptyPath(){return new Qi([])}};/**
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
 */class bn{constructor(e){this.fields=e,e.sort(on.comparator)}static empty(){return new bn([])}unionWith(e){let n=new et(on.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new bn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Is(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */function wc(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Li(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function f_(t,e){const n=[];for(const r in t)Object.prototype.hasOwnProperty.call(t,r)&&n.push(e(t[r],r,t));return n}function ly(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */class ue{constructor(e){this.path=e}static fromPath(e){return new ue(Fe.fromString(e))}static fromName(e){return new ue(Fe.fromString(e).popFirst(5))}static empty(){return new ue(Fe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Fe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Fe.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ue(new Fe(e.slice()))}}/**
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
 */function g_(t,e,n){if(!n)throw new ie(z.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function m_(t,e,n,r){if(e===!0&&r===!0)throw new ie(z.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Im(t){if(!ue.isDocumentKey(t))throw new ie(z.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function ka(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Yd(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ce(12329,{type:typeof t})}function Cs(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new ie(z.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Yd(t);throw new ie(z.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function Ze(t,e){const n={typeString:t};return e&&(n.value=e),n}function Pa(t,e){if(!ka(t))throw new ie(z.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(i&&typeof o!==i){n=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){n=`Expected '${r}' field to equal '${s.value}'`;break}}if(n)throw new ie(z.INVALID_ARGUMENT,n);return!0}/**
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
 */const Sm=-62135596800,Fm=1e6;class Ie{static now(){return Ie.fromMillis(Date.now())}static fromDate(e){return Ie.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*Fm);return new Ie(n,r)}static fromInstant(e){if(!e||typeof e.t!="bigint")throw new ie(z.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return Ie._fromEpochNanoseconds(e.t)}static _fromEpochNanoseconds(e){let n,r;if(e>=0n)n=Number(e/1000000000n),r=Number(e%1000000000n);else{const i=e%1000000000n;i===0n?(n=Number(e/1000000000n),r=0):(n=Number(e/1000000000n-1n),r=Number(i+1000000000n))}return new Ie(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new ie(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new ie(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<Sm)throw new ie(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new ie(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Fm}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new ie(z.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");const e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?me(this.nanoseconds,e.nanoseconds):me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ie._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Pa(e,Ie._jsonSchema))return new Ie(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Sm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ie._jsonSchemaVersion="firestore/timestamp/1.0",Ie._jsonSchema={type:Ze("string",Ie._jsonSchemaVersion),seconds:Ze("number"),nanoseconds:Ze("number")};/**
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
 */class cy extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class tt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new cy("Invalid base64 string: "+s):s}}(e);return new tt(n)}static fromUint8Array(e){const n=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new tt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}tt.EMPTY_BYTE_STRING=new tt("");const C_=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function qr(t){if(oe(!!t,39018),typeof t=="string"){let e=0;const n=C_.exec(t);if(oe(!!n,46558,{timestamp:t}),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ue(t.seconds),nanos:Ue(t.nanos)}}function Ue(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function Kr(t){return typeof t=="string"?tt.fromBase64String(t):tt.fromUint8Array(t)}/**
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
 */const uy="server_timestamp",By="__type__",hy="__previous_value__",dy="__local_write_time__";function nu(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[By])==null?void 0:r.stringValue)===uy}function La(t){const e=t.mapValue.fields[hy];return nu(e)?La(e):e}function Fs(t){const e=qr(t.mapValue.fields[dy].timestampValue);return new Ie(e.seconds,e.nanos)}/**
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
 */class E_{constructor(e,n,r,i,s,o,l,u,B,h,p,g,m){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=B,this.isUsingEmulator=h,this.apiKey=p,this._customHeaders=g,this.grpcFlowControlWindow=m}}const bc="(default)";class Ba{constructor(e,n){this.projectId=e,this.database=n||bc}static empty(){return new Ba("","")}get isDefaultDatabase(){return this.database===bc}isEqual(e){return e instanceof Ba&&e.projectId===this.projectId&&e.database===this.database}}function y_(t,e){if(!Object.prototype.hasOwnProperty.apply(t.options,["projectId"]))throw new ie(z.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ba(t.options.projectId,e)}/**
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
 */const $d=-1;function ru(t){return t==null}function ha(t){return t===0&&1/t==-1/0}function x_(t){return typeof t=="number"&&Number.isInteger(t)&&!ha(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}function v_(t){return typeof t=="string"}/**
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
 */const py="__type__",D_="__max__",_l={mapValue:{}},fy="__vector__",da="value",As={nullValue:"NULL_VALUE"},Wt={booleanValue:!0},ht={booleanValue:!1};function nt(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?nu(t)?4:w_(t)?9007199254740991:_c(t)?10:11:ce(28295,{value:t})}function En(t,e,n){if(t===e)return!0;const r=nt(t);if(r!==nt(e))return!1;switch(r){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Fs(t).isEqual(Fs(e));case 3:return function(s,o){if(typeof s.timestampValue=="string"&&typeof o.timestampValue=="string"&&s.timestampValue.length===o.timestampValue.length)return s.timestampValue===o.timestampValue;const l=qr(s.timestampValue),u=qr(o.timestampValue);return l.seconds===u.seconds&&l.nanos===u.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,o){return Kr(s.bytesValue).isEqual(Kr(o.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,o){return Ue(s.geoPointValue.latitude)===Ue(o.geoPointValue.latitude)&&Ue(s.geoPointValue.longitude)===Ue(o.geoPointValue.longitude)}(t,e);case 2:return function(s,o,l){if("integerValue"in s&&"integerValue"in o)return Ue(s.integerValue)===Ue(o.integerValue);let u,B;if("doubleValue"in s&&"doubleValue"in o)u=Ue(s.doubleValue),B=Ue(o.doubleValue);else{if(!(l!=null&&l.i))return!1;u=Ue(s.integerValue??s.doubleValue),B=Ue(o.integerValue??o.doubleValue)}return u===B?!!(l!=null&&l.o)||ha(u)===ha(B):!!(l===void 0||l.u)&&isNaN(u)&&isNaN(B)}(t,e,n);case 9:return Is(t.arrayValue.values||[],e.arrayValue.values||[],(i,s)=>En(i,s,n));case 10:case 11:return function(s,o,l){const u=s.mapValue.fields||{},B=o.mapValue.fields||{};if(wc(u)!==wc(B))return!1;for(const h in u)if(u.hasOwnProperty(h)&&(B[h]===void 0||!En(u[h],B[h],l)))return!1;return!0}(t,e,n);default:return ce(52216,{left:t})}}function pa(t,e){return(t.values||[]).find(n=>En(n,e))!==void 0}function Qt(t,e){if(t===e)return 0;const n=nt(t),r=nt(e);if(n!==r)return me(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return me(t.booleanValue,e.booleanValue);case 2:return function(s,o){const l=Ue(s.integerValue||s.doubleValue),u=Ue(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1}(t,e);case 3:return Am(t.timestampValue,e.timestampValue);case 4:return Am(Fs(t),Fs(e));case 5:return kh(t.stringValue,e.stringValue);case 6:return function(s,o){const l=Kr(s),u=Kr(o);return l.compareTo(u)}(t.bytesValue,e.bytesValue);case 7:return function(s,o){const l=s.split("/"),u=o.split("/");for(let B=0;B<l.length&&B<u.length;B++){const h=me(l[B],u[B]);if(h!==0)return h}return me(l.length,u.length)}(t.referenceValue,e.referenceValue);case 8:return function(s,o){const l=me(Ue(s.latitude),Ue(o.latitude));return l!==0?l:me(Ue(s.longitude),Ue(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Nm(t.arrayValue,e.arrayValue);case 10:return function(s,o){var g,m,v,F;const l=s.fields||{},u=o.fields||{},B=(g=l[da])==null?void 0:g.arrayValue,h=(m=u[da])==null?void 0:m.arrayValue,p=me(((v=B==null?void 0:B.values)==null?void 0:v.length)||0,((F=h==null?void 0:h.values)==null?void 0:F.length)||0);return p!==0?p:Nm(B,h)}(t.mapValue,e.mapValue);case 11:return function(s,o){if(s===_l.mapValue&&o===_l.mapValue)return 0;if(s===_l.mapValue)return 1;if(o===_l.mapValue)return-1;const l=s.fields||{},u=Object.keys(l),B=o.fields||{},h=Object.keys(B);u.sort(),h.sort();for(let p=0;p<u.length&&p<h.length;++p){const g=kh(u[p],h[p]);if(g!==0)return g;const m=Qt(l[u[p]],B[h[p]]);if(m!==0)return m}return me(u.length,h.length)}(t.mapValue,e.mapValue);default:throw ce(23264,{l:n})}}function Am(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return me(t,e);const n=qr(t),r=qr(e),i=me(n.seconds,r.seconds);return i!==0?i:me(n.nanos,r.nanos)}function Nm(t,e){const n=t.values||[],r=e.values||[];for(let i=0;i<n.length&&i<r.length;++i){const s=Qt(n[i],r[i]);if(s!==void 0&&s!==0)return s}return me(n.length,r.length)}function Ns(t){return Ph(t)}function Ph(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=qr(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return Kr(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ue.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",i=!0;for(const s of n.values||[])i?i=!1:r+=",",r+=Ph(s);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let i="{",s=!0;for(const o of r)s?s=!1:i+=",",i+=`${o}:${Ph(n.fields[o])}`;return i+"}"}(t.mapValue):ce(61005,{value:t})}function Jl(t){switch(nt(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=La(t);return e?16+Jl(e):16;case 5:return 2*t.stringValue.length;case 6:return Kr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,s)=>i+Jl(s),0)}(t.arrayValue);case 10:case 11:return function(r){let i=0;return Li(r.fields,(s,o)=>{i+=s.length+Jl(o)}),i}(t.mapValue);default:throw ce(13486,{value:t})}}function On(t){return!!t&&"integerValue"in t}function Ei(t){return!!t&&"doubleValue"in t}function Wr(t){return On(t)||Ei(t)}function Rs(t){return!!t&&"arrayValue"in t}function rn(t){return!!t&&"nullValue"in t}function Yt(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Di(t){return!!t&&"mapValue"in t}function _c(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[py])==null?void 0:r.stringValue)===fy}function Lh(t){var e,n;return(n=(((e=t==null?void 0:t.mapValue)==null?void 0:e.fields)||{})[da])==null?void 0:n.arrayValue}function Oo(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return Li(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Oo(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Oo(t.arrayValue.values[n]);return e}return{...t}}function w_(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===D_}/**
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
 */class tn{constructor(e){this.value=e}static empty(){return new tn({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Di(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Oo(n)}setAll(e){let n=on.emptyPath(),r={},i=[];e.forEach((o,l)=>{if(!n.isImmediateParentOf(l)){const u=this.getFieldsMap(n);this.applyChanges(u,r,i),r={},i=[],n=l.popLast()}o?r[l.lastSegment()]=Oo(o):i.push(l.lastSegment())});const s=this.getFieldsMap(n);this.applyChanges(s,r,i)}delete(e){const n=this.field(e.popLast());Di(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return En(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=n.mapValue.fields[e.get(r)];Di(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=i),n=i}return n.mapValue.fields}applyChanges(e,n,r){Li(n,(i,s)=>e[i]=s);for(const i of r)delete e[i]}clone(){return new tn(Oo(this.value))}}function gy(t){const e=[];return Li(t.fields,(n,r)=>{const i=new on([n]);if(Di(r)){const s=gy(r.mapValue).fields;if(s.length===0)e.push(i);else for(const o of s)e.push(i.child(o))}else e.push(i)}),new bn(e)}/**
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
 */function iu(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ha(e)?"-0":e}}function Xd(t){return{integerValue:""+t}}function Zd(t,e,n){return x_(e)?Xd(e):iu(t,e)}/**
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
 */class su{constructor(){this._=void 0}}function b_(t,e,n){return t instanceof Tc?function(i,s){const o={fields:{[By]:{stringValue:uy},[dy]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&nu(s)&&(s=La(s)),s&&(o.fields[hy]=s),{mapValue:o}}(n,e):t instanceof fa?Cy(t,e):t instanceof ga?Ey(t,e):t instanceof ma?function(i,s){const o=my(i,s),l=Fc(o)+Fc(i.h);return On(o)&&On(i.h)?Xd(l):iu(i.serializer,l)}(t,e):t instanceof Ic?function(i,s){return Rm(i,s,Math.min)}(t,e):t instanceof Sc?function(i,s){return Rm(i,s,Math.max)}(t,e):void 0}function __(t,e,n){return t instanceof fa?Cy(t,e):t instanceof ga?Ey(t,e):n}function my(t,e){return t instanceof ma?Wr(e)?e:{integerValue:0}:null}class Tc extends su{}class fa extends su{constructor(e){super(),this.elements=e}}function Cy(t,e){const n=yy(e);for(const r of t.elements)n.some(i=>En(i,r))||n.push(r);return{arrayValue:{values:n}}}class ga extends su{constructor(e){super(),this.elements=e}}function Ey(t,e){let n=yy(e);for(const r of t.elements)n=n.filter(i=>!En(i,r));return{arrayValue:{values:n}}}class ep extends su{constructor(e,n){super(),this.serializer=e,this.h=n}}class ma extends ep{}class Ic extends ep{}class Sc extends ep{}function Rm(t,e,n){if(!Wr(e))return t.h;const r=n(Fc(e),Fc(t.h));return On(e)&&On(t.h)?Xd(r):iu(t.serializer,r)}function Fc(t){return Ue(t.integerValue||t.doubleValue)}function yy(t){return Rs(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}function T_(t,e){return t.field.isEqual(e.field)&&function(r,i){return r instanceof fa&&i instanceof fa||r instanceof ga&&i instanceof ga?Is(r.elements,i.elements,En):r instanceof ma&&i instanceof ma||r instanceof Ic&&i instanceof Ic||r instanceof Sc&&i instanceof Sc?En(r.h,i.h):r instanceof Tc&&i instanceof Tc}(t.transform,e.transform)}class I_{constructor(e,n){this.version=e,this.transformResults=n}}class nr{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new nr}static exists(e){return new nr(void 0,e)}static updateTime(e){return new nr(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function ql(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class ou{}function xy(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Dy(t.key,nr.none()):new Oa(t.key,t.data,nr.none());{const n=t.data,r=tn.empty();let i=new et(on.comparator);for(let s of e.fields)if(!i.has(s)){let o=n.field(s);o===null&&s.length>1&&(s=s.popLast(),o=n.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new Oi(t.key,r,new bn(i.toArray()),nr.none())}}function S_(t,e,n){t instanceof Oa?function(i,s,o){const l=i.value.clone(),u=Pm(i.fieldTransforms,s,o.transformResults);l.setAll(u),s.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):t instanceof Oi?function(i,s,o){if(!ql(i.precondition,s))return void s.convertToUnknownDocument(o.version);const l=Pm(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(vy(i)),u.setAll(l),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(t,e,n):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function jo(t,e,n,r){return t instanceof Oa?function(s,o,l,u){if(!ql(s.precondition,o))return l;const B=s.value.clone(),h=Lm(s.fieldTransforms,u,o);return B.setAll(h),o.convertToFoundDocument(o.version,B).setHasLocalMutations(),null}(t,e,n,r):t instanceof Oi?function(s,o,l,u){if(!ql(s.precondition,o))return l;const B=Lm(s.fieldTransforms,u,o),h=o.data;return h.setAll(vy(s)),h.setAll(B),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(p=>p.field))}(t,e,n,r):function(s,o,l){return ql(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l}(t,e,n)}function F_(t,e){let n=null;for(const r of t.fieldTransforms){const i=e.data.field(r.field),s=my(r.transform,i||null);s!=null&&(n===null&&(n=tn.empty()),n.set(r.field,s))}return n||null}function km(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Is(r,i,(s,o)=>T_(s,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Oa extends ou{constructor(e,n,r,i=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Oi extends ou{constructor(e,n,r,i,s=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function vy(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function Pm(t,e,n){const r=new Map;oe(t.length===n.length,32656,{T:n.length,P:t.length});for(let i=0;i<n.length;i++){const s=t[i],o=s.transform,l=e.data.field(s.field);r.set(s.field,__(o,l,n[i]))}return r}function Lm(t,e,n){const r=new Map;for(const i of t){const s=i.transform,o=n.data.field(i.field);r.set(i.field,b_(s,o,e))}return r}class Dy extends ou{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class A_ extends ou{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Ac{constructor(e,n){this.position=e,this.inclusive=n}}function Om(t,e,n){let r=0;for(let i=0;i<t.position.length;i++){const s=e[i],o=t.position[i];if(s.field.isKeyField()?r=ue.comparator(ue.fromName(o.referenceValue),n.key):r=Qt(o,n.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function jm(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!En(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class wy{}class st extends wy{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new R_(e,n,r):n==="array-contains"?new L_(e,r):n==="in"?new O_(e,r):n==="not-in"?new j_(e,r):n==="array-contains-any"?new V_(e,r):new st(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new k_(e,r):new P_(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(Qt(n,this.value)):n!==null&&nt(this.value)===nt(n)&&this.matchesComparison(Qt(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ce(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class zn extends wy{constructor(e,n){super(),this.filters=e,this.op=n,this.I=null}static create(e,n){return new zn(e,n)}matches(e){return by(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.I!==null||(this.I=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.I}getFilters(){return Object.assign([],this.filters)}}function by(t){return t.op==="and"}function _y(t){return N_(t)&&by(t)}function N_(t){for(const e of t.filters)if(e instanceof zn)return!1;return!0}function Oh(t){if(t instanceof st)return t.field.canonicalString()+t.op.toString()+Ns(t.value);if(_y(t))return t.filters.map(e=>Oh(e)).join(",");{const e=t.filters.map(n=>Oh(n)).join(",");return`${t.op}(${e})`}}function Ty(t,e){return t instanceof st?function(r,i){return i instanceof st&&r.op===i.op&&r.field.isEqual(i.field)&&En(r.value,i.value)}(t,e):t instanceof zn?function(r,i){return i instanceof zn&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,l)=>s&&Ty(o,i.filters[l]),!0):!1}(t,e):void ce(19439)}function Iy(t){return t instanceof st?function(n){return`${n.field.canonicalString()} ${n.op} ${Ns(n.value)}`}(t):t instanceof zn?function(n){return n.op.toString()+" {"+n.getFilters().map(Iy).join(" ,")+"}"}(t):"Filter"}class R_ extends st{constructor(e,n,r){super(e,n,r),this.key=ue.fromName(r.referenceValue)}matches(e){const n=ue.comparator(e.key,this.key);return this.matchesComparison(n)}}class k_ extends st{constructor(e,n){super(e,"in",n),this.keys=Sy("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class P_ extends st{constructor(e,n){super(e,"not-in",n),this.keys=Sy("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function Sy(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ue.fromName(r.referenceValue))}class L_ extends st{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Rs(n)&&pa(n.arrayValue,this.value)}}class O_ extends st{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&pa(this.value.arrayValue,n)}}class j_ extends st{constructor(e,n){super(e,"not-in",n)}matches(e){if(pa(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!pa(this.value.arrayValue,n)}}class V_ extends st{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Rs(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>pa(this.value.arrayValue,r))}}/**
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
 */class Nc{constructor(e,n="asc"){this.field=e,this.dir=n}}function M_(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class he{static fromTimestamp(e){return new he(e)}static min(){return new he(new Ie(0,0))}static max(){return new he(new Ie(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class bt{constructor(e,n,r,i,s,o,l){this.key=e,this.documentType=n,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=l}static newInvalidDocument(e){return new bt(e,0,he.min(),he.min(),he.min(),tn.empty(),0)}static newFoundDocument(e,n,r,i){return new bt(e,1,n,he.min(),r,i,0)}static newNoDocument(e,n){return new bt(e,2,n,he.min(),he.min(),tn.empty(),0)}static newUnknownDocument(e,n){return new bt(e,3,n,he.min(),he.min(),tn.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(he.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=tn.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=tn.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=he.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof bt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new bt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */const Ca=-1;function G_(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,i=he.fromTimestamp(r===1e9?new Ie(n+1,0):new Ie(n,r));return new Qr(i,ue.empty(),e)}function H_(t){return new Qr(t.readTime,t.key,Ca)}class Qr{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Qr(he.min(),ue.empty(),Ca)}static max(){return new Qr(he.max(),ue.empty(),Ca)}}function U_(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ue.comparator(t.documentKey,e.documentKey),n!==0?n:me(t.largestBatchId,e.largestBatchId))}/**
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
 */class z_{constructor(e,n=null,r=[],i=[],s=null,o=null,l=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=l,this.R=null}}function Vm(t,e=null,n=[],r=[],i=null,s=null,o=null){return new z_(t,e,n,r,i,s,o)}function Fy(t){const e=pe(t);if(e.R===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Oh(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),ru(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ns(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ns(r)).join(",")),e.R=n}return e.R}function Ay(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!M_(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Ty(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!jm(t.startAt,e.startAt)&&jm(t.endAt,e.endAt)}function pi(t){return!!t.isCorePipeline}function Ny(t){return!!t.path&&ue.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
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
 */class au{constructor(e,n=null,r=[],i=[],s=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=l,this.endAt=u,this.A=null,this.V=null,this.m=null,this.startAt,this.endAt}}function J_(t,e,n,r,i,s,o,l){return new au(t,e,n,r,i,s,o,l)}function tp(t){return new au(t)}function Mm(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function q_(t){return ue.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function K_(t){return t.collectionGroup!==null}function Vo(t){const e=pe(t);if(e.A===null){e.A=[];const n=new Set;for(const s of e.explicitOrderBy)e.A.push(s),n.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new et(on.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(B=>{B.isInequality()&&(l=l.add(B.field))})}),l})(e).forEach(s=>{n.has(s.canonicalString())||s.isKeyField()||e.A.push(new Nc(s,r))}),n.has(on.keyField().canonicalString())||e.A.push(new Nc(on.keyField(),r))}return e.A}function Gn(t){const e=pe(t);return e.V||(e.V=W_(e,Vo(t))),e.V}function W_(t,e){if(t.limitType==="F")return Vm(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(i=>{const s=i.dir==="desc"?"asc":"desc";return new Nc(i.field,s)});const n=t.endAt?new Ac(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Ac(t.startAt.position,t.startAt.inclusive):null;return Vm(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function jh(t,e,n){return new au(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Q_(t,e){return Ay(Gn(t),Gn(e))&&t.limitType===e.limitType}function Mo(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(i=>Iy(i)).join(", ")}]`),ru(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(i=>Ns(i)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(i=>Ns(i)).join(",")),`Target(${r})`}(Gn(t))}; limitType=${t.limitType})`}function lu(t,e){return e.isFoundDocument()&&function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ue.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(t,e)&&function(r,i){for(const s of Vo(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(t,e)&&function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0}(t,e)&&function(r,i){return!(r.startAt&&!function(o,l,u){const B=Om(o,l,u);return o.inclusive?B<=0:B<0}(r.startAt,Vo(r),i)||r.endAt&&!function(o,l,u){const B=Om(o,l,u);return o.inclusive?B>=0:B>0}(r.endAt,Vo(r),i))}(t,e)}function np(t){return(e,n)=>{let r=!1;for(const i of Vo(t)){const s=Y_(i,e,n);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function Y_(t,e,n){const r=t.field.isKeyField()?ue.comparator(e.key,n.key):function(s,o,l){const u=o.data.field(s),B=l.data.field(s);return u!==null&&B!==null?Qt(u,B):ce(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ce(19790,{direction:t.dir})}}/**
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
 */class $_{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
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
 */var Ye,ye;function X_(t){switch(t){case z.OK:return ce(64938);case z.CANCELLED:case z.UNKNOWN:case z.DEADLINE_EXCEEDED:case z.RESOURCE_EXHAUSTED:case z.INTERNAL:case z.UNAVAILABLE:case z.UNAUTHENTICATED:return!1;case z.INVALID_ARGUMENT:case z.NOT_FOUND:case z.ALREADY_EXISTS:case z.PERMISSION_DENIED:case z.FAILED_PRECONDITION:case z.ABORTED:case z.OUT_OF_RANGE:case z.UNIMPLEMENTED:case z.DATA_LOSS:return!0;default:return ce(15467,{code:t})}}function Ry(t){if(t===void 0)return cr("GRPC error has no .code"),z.UNKNOWN;switch(t){case Ye.OK:return z.OK;case Ye.CANCELLED:return z.CANCELLED;case Ye.UNKNOWN:return z.UNKNOWN;case Ye.DEADLINE_EXCEEDED:return z.DEADLINE_EXCEEDED;case Ye.RESOURCE_EXHAUSTED:return z.RESOURCE_EXHAUSTED;case Ye.INTERNAL:return z.INTERNAL;case Ye.UNAVAILABLE:return z.UNAVAILABLE;case Ye.UNAUTHENTICATED:return z.UNAUTHENTICATED;case Ye.INVALID_ARGUMENT:return z.INVALID_ARGUMENT;case Ye.NOT_FOUND:return z.NOT_FOUND;case Ye.ALREADY_EXISTS:return z.ALREADY_EXISTS;case Ye.PERMISSION_DENIED:return z.PERMISSION_DENIED;case Ye.FAILED_PRECONDITION:return z.FAILED_PRECONDITION;case Ye.ABORTED:return z.ABORTED;case Ye.OUT_OF_RANGE:return z.OUT_OF_RANGE;case Ye.UNIMPLEMENTED:return z.UNIMPLEMENTED;case Ye.DATA_LOSS:return z.DATA_LOSS;default:return ce(39323,{code:t})}}(ye=Ye||(Ye={}))[ye.OK=0]="OK",ye[ye.CANCELLED=1]="CANCELLED",ye[ye.UNKNOWN=2]="UNKNOWN",ye[ye.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ye[ye.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ye[ye.NOT_FOUND=5]="NOT_FOUND",ye[ye.ALREADY_EXISTS=6]="ALREADY_EXISTS",ye[ye.PERMISSION_DENIED=7]="PERMISSION_DENIED",ye[ye.UNAUTHENTICATED=16]="UNAUTHENTICATED",ye[ye.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ye[ye.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ye[ye.ABORTED=10]="ABORTED",ye[ye.OUT_OF_RANGE=11]="OUT_OF_RANGE",ye[ye.UNIMPLEMENTED=12]="UNIMPLEMENTED",ye[ye.INTERNAL=13]="INTERNAL",ye[ye.UNAVAILABLE=14]="UNAVAILABLE",ye[ye.DATA_LOSS=15]="DATA_LOSS";/**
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
 */class ji{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,n]);i.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[n]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Li(this.inner,(n,r)=>{for(const[i,s]of r)e(i,s)})}isEmpty(){return ly(this.inner)}size(){return this.innerSize}}/**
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
 */const Z_=new He(ue.comparator);function Ut(){return Z_}const ky=new He(ue.comparator);function Yi(...t){let e=ky;for(const n of t)e=e.insert(n.key,n);return e}function Py(t){let e=ky;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Ir(){return Go()}function Ly(){return Go()}function Go(){return new ji(t=>t.toString(),(t,e)=>t.isEqual(e))}const e2=new He(ue.comparator),t2=new et(ue.comparator);function ge(...t){let e=t2;for(const n of t)e=e.add(n);return e}const n2=new et(me);function r2(){return n2}/**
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
 */function i2(){return new TextEncoder}/**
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
 */const s2=new Gr([4294967295,4294967295],0);function Gm(t){const e=i2().encode(t),n=new QE;return n.update(e),new Uint8Array(n.digest())}function Hm(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Gr([n,r],0),new Gr([i,s],0)]}class rp{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new wo(`Invalid padding: ${n}`);if(r<0)throw new wo(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new wo(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new wo(`Invalid padding when bitmap length is 0: ${n}`);this.p=8*e.length-n,this.S=Gr.fromNumber(this.p)}v(e,n,r){let i=e.add(n.multiply(Gr.fromNumber(r)));return i.compare(s2)===1&&(i=new Gr([i.getBits(0),i.getBits(1)],0)),i.modulo(this.S).toNumber()}D(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.p===0)return!1;const n=Gm(e),[r,i]=Hm(n);for(let s=0;s<this.hashCount;s++){const o=this.v(r,i,s);if(!this.D(o))return!1}return!0}static create(e,n,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new rp(s,i,n);return r.forEach(l=>o.insert(l)),o}insert(e){if(this.p===0)return;const n=Gm(e),[r,i]=Hm(n);for(let s=0;s<this.hashCount;s++){const o=this.v(r,i,s);this.C(o)}}C(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class wo extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class ja{constructor(e,n,r,i,s,o){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=i,this.augmentedDocumentUpdates=s,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const i=new Map;return i.set(e,Va.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new ja(he.min(),i,new He(me),Ut(),Ut(),ge())}}class Va{constructor(e,n,r,i,s){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Va(r,n,ge(),ge(),ge())}}/**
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
 */class Kl{constructor(e,n,r,i){this.F=e,this.removedTargetIds=n,this.key=r,this.O=i}}class Oy{constructor(e,n){this.targetId=e,this.M=n}}class jy{constructor(e,n,r=tt.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=i}}class Um{constructor(e){this.targetId=e,this.N=0,this.L=zm(),this.B=tt.EMPTY_BYTE_STRING,this.U=!1,this.k=!0}get current(){return this.U}get resumeToken(){return this.B}get q(){return this.N!==0}get $(){return this.k}K(e){e.approximateByteSize()>0&&(this.k=!0,this.B=e)}W(){let e=ge(),n=ge(),r=ge();return this.L.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:n=n.add(i);break;case 1:r=r.add(i);break;default:ce(38017,{changeType:s})}}),new Va(this.B,this.U,e,n,r)}G(){this.k=!1,this.L=zm()}j(e,n){this.k=!0,this.L=this.L.insert(e,n)}H(e){this.k=!0,this.L=this.L.remove(e)}J(){this.N+=1}Y(){this.N-=1,oe(this.N>=0,3241,{N:this.N,targetId:this.targetId})}Z(){this.k=!0,this.U=!0}}const mo="WatchChangeAggregator";class o2{constructor(e){this.X=e,this.ee=new Map,this.te=Ut(),this.ne=Tl(),this.re=Ut(),this.ie=Tl(),this.se=new He(me)}_e(e){for(const n of e.F)e.O&&e.O.isFoundDocument()?this.oe(n,e.O):this.ae(n,e.key,e.O);for(const n of e.removedTargetIds)this.ae(n,e.key,e.O)}ue(e){this.forEachTarget(e,n=>{const r=this.ee.get(n);if(r)switch(e.state){case 0:this.ce(n)&&r.K(e.resumeToken);break;case 1:r.Y(),r.q||r.G(),r.K(e.resumeToken);break;case 2:r.Y(),r.q||this.removeTarget(n);break;case 3:this.ce(n)&&(r.Z(),r.K(e.resumeToken));break;case 4:this.ce(n)&&(this.le(n),r.K(e.resumeToken));break;default:ce(56790,{state:e.state})}else te(mo,`handleTargetChange received targetChange for untracked target ID (${n}) with state (${e.state})`)})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ee.forEach((r,i)=>{this.ce(i)&&n(i)})}Ee(e){var n;return pi(e)?e.getPipelineSourceType()==="documents"&&((n=e.getPipelineDocuments())==null?void 0:n.length)===1:Ny(e)}he(e){const n=e.targetId,r=e.M.count,i=this.Te(n);if(i){const s=i.target;if(this.Ee(s))if(r===0){const o=new ue(pi(s)?Fe.fromString(s.getPipelineDocuments()[0]):s.path);this.ae(n,o,bt.newNoDocument(o,he.min()))}else oe(r===1,20013,"Single document existence filter with count: "+r);else{const o=this.Pe(n);if(o!==r){const l=this.Ie(e),u=l?this.Re(l,e,o):1;if(u!==0){this.le(n);const B=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.se=this.se.insert(n,B)}}}}}Ie(e){const n=e.M.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=n;let o,l;try{o=Kr(r).toUint8Array()}catch(u){if(u instanceof cy)return Sn("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new rp(o,i,s)}catch(u){return Sn(u instanceof wo?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.p===0?null:l}Re(e,n,r){return n.M.count===r-this.de(e,n.targetId)?0:2}de(e,n){const r=this.X.getRemoteKeysForTarget(n);let i=0;return r.forEach(s=>{const o=this.X.Ve(),l=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.ae(n,s,null),i++)}),i}fe(e){const n=new Map;this.ee.forEach((s,o)=>{const l=this.Te(o);if(l){if(s.current&&this.Ee(l.target)){const u=pi(l.target)?Fe.fromString(l.target.getPipelineDocuments()[0]):l.target.path,B=new ue(u);this.me(B).has(o)||this.pe(o,B)||this.ae(o,B,bt.newNoDocument(B,e))}s.$&&(n.set(o,s.W()),s.G())}});let r=ge();this.ie.forEach((s,o)=>{let l=!0;o.forEachWhile(u=>{const B=this.Te(u);return!B||B.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(s))}),this.te.forEach((s,o)=>o.setReadTime(e)),this.re.forEach((s,o)=>o.setReadTime(e));const i=new ja(e,n,this.se,this.te,this.re,r);return this.te=Ut(),this.ne=Tl(),this.re=Ut(),this.ie=Tl(),this.se=new He(me),i}oe(e,n){const r=this.ee.get(e);if(!r||!this.ce(e))return void te(mo,`addDocumentToTarget received document for unknown inactive target (${e})`);const i=this.pe(e,n.key)?2:0;r.j(n.key,i),pi(this.Te(e).target)&&this.Te(e).target.getPipelineFlavor()!=="exact"?this.re=this.re.insert(n.key,n):this.te=this.te.insert(n.key,n),this.ne=this.ne.insert(n.key,this.me(n.key).add(e)),this.ie=this.ie.insert(n.key,this.ge(n.key).add(e))}ae(e,n,r){const i=this.ee.get(e);i&&this.ce(e)?(this.pe(e,n)?i.j(n,1):i.H(n),this.ie=this.ie.insert(n,this.ge(n).delete(e)),this.ie=this.ie.insert(n,this.ge(n).add(e)),r&&(pi(this.Te(e).target)&&this.Te(e).target.getPipelineFlavor()!=="exact"?this.re=this.re.insert(n,r):this.te=this.te.insert(n,r))):te(mo,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ee.delete(e)}Pe(e){const n=this.ee.get(e);if(!n)return 0;const r=n.W();return this.X.getRemoteKeysForTarget(e).size+r.addedDocuments.size-r.removedDocuments.size}J(e){let n=this.ee.get(e);n||(te(mo,`recordPendingTargetRequest set up tracking for target ID ${e}`),n=new Um(e),this.ee.set(e,n)),n.J()}ge(e){let n=this.ie.get(e);return n||(n=new et(me),this.ie=this.ie.insert(e,n)),n}me(e){let n=this.ne.get(e);return n||(n=new et(me),this.ne=this.ne.insert(e,n)),n}ce(e){const n=this.Te(e)!==null;return n||te(mo,"Detected inactive target",e),n}Te(e){const n=this.ee.get(e);return n===void 0||n.q?null:this.X.ye(e)}le(e){this.ee.set(e,new Um(e)),this.X.getRemoteKeysForTarget(e).forEach(n=>{this.ae(e,n,null)})}pe(e,n){return this.X.getRemoteKeysForTarget(e).has(n)}}function Tl(){return new He(ue.comparator)}function zm(){return new He(ue.comparator)}const a2={asc:"ASCENDING",desc:"DESCENDING"},l2={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},c2={and:"AND",or:"OR"};class u2{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function Vh(t,e){return t.useProto3Json||ru(e)?e:{value:e}}function Ho(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function ip(t){const e=qr(t);return new Ie(e.seconds,e.nanos)}function Vy(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function Wl(t,e){return Ho(t,e.toTimestamp())}function Hn(t){return oe(!!t,49232),he.fromTimestamp(ip(t))}function sp(t,e){return Mh(t,e).canonicalString()}function Mh(t,e){const n=function(i){return new Fe(["projects",i.projectId,"databases",i.database])}(t).child("documents");return e===void 0?n:n.child(e)}function My(t){const e=Fe.fromString(t);return oe(Jy(e),10190,{key:e.toString()}),e}function Rc(t,e){return sp(t.databaseId,e.path)}function vB(t,e){const n=My(e);if(n.get(1)!==t.databaseId.projectId)throw new ie(z.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new ie(z.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ue(Hy(n))}function Gy(t,e){return sp(t.databaseId,e)}function B2(t){const e=My(t);return e.length===4?Fe.emptyPath():Hy(e)}function Gh(t){return new Fe(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function Hy(t){return oe(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function Jm(t,e,n){return{name:Rc(t,e),fields:n.value.mapValue.fields}}function h2(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(B){return B==="NO_CHANGE"?0:B==="ADD"?1:B==="REMOVE"?2:B==="CURRENT"?3:B==="RESET"?4:ce(39313,{state:B})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(B,h){return B.useProto3Json?(oe(h===void 0||typeof h=="string",58123),tt.fromBase64String(h||"")):(oe(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),tt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&function(B){const h=B.code===void 0?z.UNKNOWN:Ry(B.code);return new ie(h,B.message||"")}(o);n=new jy(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=vB(t,r.document.name),s=Hn(r.document.updateTime),o=r.document.createTime?Hn(r.document.createTime):he.min(),l=new tn({mapValue:{fields:r.document.fields}}),u=bt.newFoundDocument(i,s,o,l),B=r.targetIds||[],h=r.removedTargetIds||[];n=new Kl(B,h,u.key,u)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=vB(t,r.document),s=r.readTime?Hn(r.readTime):he.min(),o=bt.newNoDocument(i,s),l=r.removedTargetIds||[];n=new Kl([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=vB(t,r.document),s=r.removedTargetIds||[];n=new Kl([],s,i,null)}else{if(!("filter"in e))return ce(11601,{we:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,o=new $_(i,s),l=r.targetId;n=new Oy(l,o)}}return n}function d2(t,e){let n;if(e instanceof Oa)n={update:Jm(t,e.key,e.value)};else if(e instanceof Dy)n={delete:Rc(t,e.key)};else if(e instanceof Oi)n={update:Jm(t,e.key,e.data),updateMask:D2(e.fieldMask)};else{if(!(e instanceof A_))return ce(16599,{be:e.type});n={verify:Rc(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(s,o){const l=o.transform;if(l instanceof Tc)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof fa)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof ga)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof ma)return{fieldPath:o.field.canonicalString(),increment:l.h};if(l instanceof Ic)return{fieldPath:o.field.canonicalString(),minimum:l.h};if(l instanceof Sc)return{fieldPath:o.field.canonicalString(),maximum:l.h};throw ce(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:Wl(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ce(27497)}(t,e.precondition)),n}function p2(t,e){return t&&t.length>0?(oe(e!==void 0,14353),t.map(n=>function(i,s){let o=i.updateTime?Hn(i.updateTime):Hn(s);return o.isEqual(he.min())&&(o=Hn(s)),new I_(o,i.transformResults||[])}(n,e))):[]}function f2(t,e){return{documents:[Gy(t,e.path)]}}function g2(t,e){const n={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=Gy(t,i);const s=function(B){if(B.length!==0)return zy(zn.create(B,"and"))}(e.filters);s&&(n.structuredQuery.where=s);const o=function(B){if(B.length!==0)return B.map(h=>function(g){return{field:$i(g.field),direction:y2(g.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const l=Vh(t,e.limit);return l!==null&&(n.structuredQuery.limit=l),e.startAt&&(n.structuredQuery.startAt=function(B){return{before:B.inclusive,values:B.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(B){return{before:!B.inclusive,values:B.position}}(e.endAt)),{Se:n,parent:i}}function m2(t){let e=B2(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let i=null;if(r>0){oe(r===1,65062);const h=n.from[0];h.allDescendants?i=h.collectionId:e=e.child(h.collectionId)}let s=[];n.where&&(s=function(p){const g=Uy(p);return g instanceof zn&&_y(g)?g.getFilters():[g]}(n.where));let o=[];n.orderBy&&(o=function(p){return p.map(g=>function(v){return new Nc(Xi(v.field),function(j){switch(j){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(v.direction))}(g))}(n.orderBy));let l=null;n.limit&&(l=function(p){let g;return g=typeof p=="object"?p.value:p,ru(g)?null:g}(n.limit));let u=null;n.startAt&&(u=function(p){const g=!!p.before,m=p.values||[];return new Ac(m,g)}(n.startAt));let B=null;return n.endAt&&(B=function(p){const g=!p.before,m=p.values||[];return new Ac(m,g)}(n.endAt)),J_(e,i,o,s,l,"F",u,B)}function C2(t,e){const n=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ce(28987,{purpose:i})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function E2(t,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(n=>n._toProto(t))}}}}function Uy(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Xi(n.unaryFilter.field);return st.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Xi(n.unaryFilter.field);return st.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Xi(n.unaryFilter.field);return st.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Xi(n.unaryFilter.field);return st.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ce(61313);default:return ce(60726)}}(t):t.fieldFilter!==void 0?function(n){return st.create(Xi(n.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ce(58110);default:return ce(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return zn.create(n.compositeFilter.filters.map(r=>Uy(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ce(1026)}}(n.compositeFilter.op))}(t):ce(30097,{filter:t})}function y2(t){return a2[t]}function x2(t){return l2[t]}function v2(t){return c2[t]}function $i(t){return{fieldPath:t.canonicalString()}}function Xi(t){return on.fromServerFormat(t.fieldPath)}function zy(t){return t instanceof st?function(n){if(n.op==="=="){if(Yt(n.value))return{unaryFilter:{field:$i(n.field),op:"IS_NAN"}};if(rn(n.value))return{unaryFilter:{field:$i(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(Yt(n.value))return{unaryFilter:{field:$i(n.field),op:"IS_NOT_NAN"}};if(rn(n.value))return{unaryFilter:{field:$i(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:$i(n.field),op:x2(n.op),value:n.value}}}(t):t instanceof zn?function(n){const r=n.getFilters().map(i=>zy(i));return r.length===1?r[0]:{compositeFilter:{op:v2(n.op),filters:r}}}(t):ce(54877,{filter:t})}function D2(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function Jy(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}function qy(t){return!!t&&typeof t._toProto=="function"&&t._protoValueType==="ProtoValue"}function Ea(t,e){const n={fields:{}};return e.forEach((r,i)=>{if(typeof i!="string")throw new Error(`Cannot encode map with non-string key: ${i}`);n.fields[i]=r._toProto(t)}),{mapValue:n}}function Ky(t){return{stringValue:t}}/**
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
 */function cu(t){return new u2(t,!0)}/**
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
 */class pn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new pn(tt.fromBase64String(e))}catch(n){throw new ie(z.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new pn(tt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:pn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Pa(e,pn._jsonSchema))return pn.fromBase64String(e.bytes)}}pn._jsonSchemaVersion="firestore/bytes/1.0",pn._jsonSchema={type:Ze("string",pn._jsonSchemaVersion),bytes:Ze("string")};/**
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
 */class op{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new ie(z.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new on(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function w2(){return new op(Ss)}/**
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
 */class Wy{constructor(e){this._methodName=e}}/**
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
 */class Un{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new ie(z.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new ie(z.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return me(this._lat,e._lat)||me(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Un._jsonSchemaVersion}}static fromJSON(e){if(Pa(e,Un._jsonSchema))return new Un(e.latitude,e.longitude)}}Un._jsonSchemaVersion="firestore/geoPoint/1.0",Un._jsonSchema={type:Ze("string",Un._jsonSchemaVersion),latitude:Ze("number"),longitude:Ze("number")};/**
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
 */class Qy{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class b2{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Dt.UNAUTHENTICATED))}shutdown(){}}class _2{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class T2{constructor(e){this.De=e,this.currentUser=Dt.UNAUTHENTICATED,this.xe=0,this.forceRefresh=!1,this.auth=null}start(e,n){oe(this.Ce===void 0,42304);let r=this.xe;const i=u=>this.xe!==r?(r=this.xe,n(u)):Promise.resolve();let s=new wi;this.Ce=()=>{this.xe++,this.currentUser=this.Fe(),s.resolve(),s=new wi,e.enqueueRetryable(()=>i(this.currentUser))};const o=()=>{const u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},l=u=>{te("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Ce&&(this.auth.addAuthTokenListener(this.Ce),o())};this.De.onInit(u=>l(u)),setTimeout(()=>{if(!this.auth){const u=this.De.getImmediate({optional:!0});u?l(u):(te("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new wi)}},0),o()}getToken(){const e=this.xe,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.xe!==e?(te("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(oe(typeof r.accessToken=="string",31837,{Oe:r}),new Qy(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Ce&&this.auth.removeAuthTokenListener(this.Ce),this.Ce=void 0}Fe(){const e=this.auth&&this.auth.getUid();return oe(e===null||typeof e=="string",2055,{Me:e}),new Dt(e)}}class I2{constructor(e,n,r){this.Ne=e,this.Le=n,this.Be=r,this.type="FirstParty",this.user=Dt.FIRST_PARTY,this.Ue=new Map}ke(){return this.Be?this.Be():null}get headers(){this.Ue.set("X-Goog-AuthUser",this.Ne);const e=this.ke();return e&&this.Ue.set("Authorization",e),this.Le&&this.Ue.set("X-Goog-Iam-Authorization-Token",this.Le),this.Ue}}class S2{constructor(e,n,r){this.Ne=e,this.Le=n,this.Be=r}getToken(){return Promise.resolve(new I2(this.Ne,this.Le,this.Be))}start(e,n){e.enqueueRetryable(()=>n(Dt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class qm{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class F2{constructor(e,n){this.qe=n,this.forceRefresh=!1,this.appCheck=null,this.$e=null,this.Ke=null,yb(e)&&e.settings.appCheckToken&&(this.Ke=e.settings.appCheckToken)}start(e,n){oe(this.Ce===void 0,3512);const r=s=>{s.error!=null&&te("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const o=s.token!==this.$e;return this.$e=s.token,te("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(s.token):Promise.resolve()};this.Ce=s=>{e.enqueueRetryable(()=>r(s))};const i=s=>{te("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.Ce&&this.appCheck.addTokenListener(this.Ce)};this.qe.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){const s=this.qe.getImmediate({optional:!0});s?i(s):te("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.Ke)return Promise.resolve(new qm(this.Ke));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(oe(typeof n.token=="string",44558,{tokenResult:n}),this.$e=n.token,new qm(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Ce&&this.appCheck.removeTokenListener(this.Ce),this.Ce=void 0}}function Yy(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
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
 */class A2{Qe(e){}shutdown(){}}/**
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
 */const Km="ConnectivityMonitor";class Wm{constructor(){this.We=()=>this.Ge(),this.ze=()=>this.je(),this.He=[],this.Je()}Qe(e){this.He.push(e)}shutdown(){window.removeEventListener("online",this.We),window.removeEventListener("offline",this.ze)}Je(){window.addEventListener("online",this.We),window.addEventListener("offline",this.ze)}Ge(){te(Km,"Network connectivity changed: AVAILABLE");for(const e of this.He)e(0)}je(){te(Km,"Network connectivity changed: UNAVAILABLE");for(const e of this.He)e(1)}static Ye(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Il=null;function Hh(){return Il===null?Il=function(){return 268435456+Math.round(2147483648*Math.random())}():Il++,"0x"+Il.toString(16)}/**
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
 */const DB="RestConnection",N2={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class R2{get Ze(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Xe=n+"://"+e.host,this.et=`projects/${r}/databases/${i}`,this.tt=this.databaseId.database===bc?`project_id=${r}`:`project_id=${r}&database_id=${i}`}nt(e,n,r,i,s){const o=Hh(),l=this.rt(e,n.toUriEncodedString());te(DB,`Sending RPC '${e}' ${o}:`,l,r);const u={"google-cloud-resource-prefix":this.et,"x-goog-request-params":this.tt};this.it(u,i,s);const{host:B}=new URL(l),h=HE(B);return this.st(e,l,u,r,h).then(p=>(te(DB,`Received RPC '${e}' ${o}: `,p),p),p=>{throw Sn(DB,`RPC '${e}' ${o} failed with error: `,p,"url: ",l,"request:",r),p})}_t(e,n,r,i,s,o){return this.nt(e,n,r,i,s)}it(e,n,r){if(e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Vs}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((i,s)=>e[s]=i),r&&r.headers.forEach((i,s)=>e[s]=i),this.databaseInfo._customHeaders)for(const i of Object.keys(this.databaseInfo._customHeaders))e[i]=this.databaseInfo._customHeaders[i]}rt(e,n){const r=N2[e];let i=`${this.Xe}/v1/${n}:${r}`;return this.databaseInfo.apiKey&&(i=`${i}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),i}terminate(){}}/**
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
 */class k2{constructor(e){this.ot=e.ot,this.ut=e.ut}ct(e){this.lt=e}Et(e){this.ht=e}Tt(e){this.Pt=e}onMessage(e){this.It=e}close(){this.ut()}send(e){this.ot(e)}Rt(){this.lt()}At(){this.ht()}Vt(e){this.Pt(e)}dt(e){this.It(e)}}/**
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
 */const vt="WebChannelConnection",Co=(t,e,n)=>{t.listen(e,r=>{try{n(r)}catch(i){setTimeout(()=>{throw i},0)}})};class Es extends R2{constructor(e){super(e),this.ft=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static gt(){if(!Es.yt){const e=ZE();Co(e,XE.STAT_EVENT,n=>{n.stat===Fh.PROXY?te(vt,"STAT_EVENT: detected buffering proxy"):n.stat===Fh.NOPROXY&&te(vt,"STAT_EVENT: detected no buffering proxy")}),Es.yt=!0}}st(e,n,r,i,s){const o=Hh();return new Promise((l,u)=>{const B=new YE;B.setWithCredentials(!0),B.listenOnce($E.COMPLETE,()=>{try{switch(B.getLastErrorCode()){case zl.NO_ERROR:const p=B.getResponseJson();te(vt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(p)),l(p);break;case zl.TIMEOUT:te(vt,`RPC '${e}' ${o} timed out`),u(new ie(z.DEADLINE_EXCEEDED,"Request time out"));break;case zl.HTTP_ERROR:const g=B.getStatus();if(te(vt,`RPC '${e}' ${o} failed with status:`,g,"response text:",B.getResponseText()),g>0){let m=B.getResponseJson();Array.isArray(m)&&(m=m[0]);const v=m==null?void 0:m.error;if(v&&v.status&&v.message){const F=function(x){const D=x.toLowerCase().replace(/_/g,"-");return Object.values(z).indexOf(D)>=0?D:z.UNKNOWN}(v.status);u(new ie(F,v.message))}else u(new ie(z.UNKNOWN,"Server responded with status "+B.getStatus()))}else u(new ie(z.UNAVAILABLE,"Connection failed."));break;default:ce(9055,{wt:e,streamId:o,bt:B.getLastErrorCode(),St:B.getLastError()})}}finally{te(vt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(i);te(vt,`RPC '${e}' ${o} sending request:`,i),B.send(n,"POST",h,r,15)})}vt(e,n,r){const i=Hh(),s=[this.Xe,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.it(l.initMessageHeaders,n,r),l.encodeInitMessageHeaders=!0;const B=s.join("");te(vt,`Creating RPC '${e}' stream ${i}: ${B}`,l);const h=o.createWebChannel(B,l);this.Dt(h);let p=!1,g=!1;const m=new k2({ot:v=>{g?te(vt,`Not sending because RPC '${e}' stream ${i} is closed:`,v):(p||(te(vt,`Opening RPC '${e}' stream ${i} transport.`),h.open(),p=!0),te(vt,`RPC '${e}' stream ${i} sending:`,v),h.send(v))},ut:()=>h.close()});return Co(h,Do.EventType.OPEN,()=>{g||(te(vt,`RPC '${e}' stream ${i} transport opened.`),m.Rt())}),Co(h,Do.EventType.CLOSE,()=>{g||(g=!0,te(vt,`RPC '${e}' stream ${i} transport closed`),m.Vt(),this.xt(h))}),Co(h,Do.EventType.ERROR,v=>{g||(g=!0,Sn(vt,`RPC '${e}' stream ${i} transport errored. Name:`,v.name,"Message:",v.message),m.Vt(new ie(z.UNAVAILABLE,"The operation could not be completed")))}),Co(h,Do.EventType.MESSAGE,v=>{var F;if(!g){const j=v.data[0];oe(!!j,16349);const x=j,D=(x==null?void 0:x.error)||((F=x[0])==null?void 0:F.error);if(D){te(vt,`RPC '${e}' stream ${i} received error:`,D);const A=D.status;let O=function(b){const E=Ye[b];if(E!==void 0)return Ry(E)}(A),K=D.message;A==="NOT_FOUND"&&K.includes("database")&&K.includes("does not exist")&&K.includes(this.databaseId.database)&&Sn(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),O===void 0&&(O=z.INTERNAL,K="Unknown error status: "+A+" with message "+D.message),g=!0,m.Vt(new ie(O,K)),h.close()}else te(vt,`RPC '${e}' stream ${i} received:`,j),m.dt(j)}}),Es.gt(),setTimeout(()=>{m.At()},0),m}terminate(){this.ft.forEach(e=>e.close()),this.ft=[]}Dt(e){this.ft.push(e)}xt(e){this.ft=this.ft.filter(n=>n===e)}it(e,n,r){super.it(e,n,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return ey()}}/**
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
 */function P2(t){return new Es(t)}Es.yt=!1;class $y{constructor(e,n,r=1e3,i=1.5,s=6e4){this.Ct=e,this.timerId=n,this.Ft=r,this.Ot=i,this.Mt=s,this.Nt=0,this.Lt=null,this.Bt=Date.now(),this.reset()}reset(){this.Nt=0}Ut(){this.Nt=this.Mt}kt(e){this.cancel();const n=Math.floor(this.Nt+this.qt()),r=Math.max(0,Date.now()-this.Bt),i=Math.max(0,n-r);i>0&&te("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Nt} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.Lt=this.Ct.enqueueAfterDelay(this.timerId,i,()=>(this.Bt=Date.now(),e())),this.Nt*=this.Ot,this.Nt<this.Ft&&(this.Nt=this.Ft),this.Nt>this.Mt&&(this.Nt=this.Mt)}$t(){this.Lt!==null&&(this.Lt.skipDelay(),this.Lt=null)}cancel(){this.Lt!==null&&(this.Lt.cancel(),this.Lt=null)}qt(){return(Math.random()-.5)*this.Nt}}/**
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
 */const Qm="PersistentStream";class Xy{constructor(e,n,r,i,s,o,l,u){this.Ct=e,this.Kt=r,this.Qt=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.Wt=0,this.Gt=null,this.zt=null,this.stream=null,this.jt=0,this.Ht=new $y(e,n)}Jt(){return this.state===1||this.state===5||this.Yt()}Yt(){return this.state===2||this.state===3}start(){this.jt=0,this.state!==4?this.auth():this.Zt()}async stop(){this.Jt()&&await this.close(0)}Xt(){this.state=0,this.Ht.reset()}en(){this.Yt()&&this.Gt===null&&(this.Gt=this.Ct.enqueueAfterDelay(this.Kt,6e4,()=>this.tn()))}nn(e){this.rn(),this.stream.send(e)}async tn(){if(this.Yt())return this.close(0)}rn(){this.Gt&&(this.Gt.cancel(),this.Gt=null)}sn(){this.zt&&(this.zt.cancel(),this.zt=null)}async close(e,n){this.rn(),this.sn(),this.Ht.cancel(),this.Wt++,e!==4?this.Ht.reset():n&&n.code===z.RESOURCE_EXHAUSTED?(cr(n.toString()),cr("Using maximum backoff delay to prevent overloading the backend."),this.Ht.Ut()):n&&n.code===z.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this._n(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Tt(n)}_n(){}auth(){this.state=1;const e=this.an(this.Wt),n=this.Wt;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Wt===n&&this.un(r,i)},r=>{e(()=>{const i=new ie(z.UNKNOWN,"Fetching auth token failed: "+r.message);return this.cn(i)})})}un(e,n){const r=this.an(this.Wt);this.stream=this.En(e,n),this.stream.ct(()=>{r(()=>this.listener.ct())}),this.stream.Et(()=>{r(()=>(this.state=2,this.zt=this.Ct.enqueueAfterDelay(this.Qt,1e4,()=>(this.Yt()&&(this.state=3),Promise.resolve())),this.listener.Et()))}),this.stream.Tt(i=>{r(()=>this.cn(i))}),this.stream.onMessage(i=>{r(()=>++this.jt==1?this.hn(i):this.onNext(i))})}Zt(){this.state=5,this.Ht.kt(async()=>{this.state=0,this.start()})}cn(e){return te(Qm,`close with error: ${e}`),this.stream=null,this.close(4,e)}an(e){return n=>{this.Ct.enqueueAndForget(()=>this.Wt===e?n():(te(Qm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class L2 extends Xy{constructor(e,n,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}En(e,n){return this.connection.vt("Listen",e,n)}hn(e){return this.onNext(e)}onNext(e){this.Ht.reset();const n=h2(this.serializer,e),r=function(s){if(!("targetChange"in s))return he.min();const o=s.targetChange;return o.targetIds&&o.targetIds.length?he.min():o.readTime?Hn(o.readTime):he.min()}(e);return this.listener.Tn(n,r)}Pn(e){const n={};n.database=Gh(this.serializer),n.addTarget=function(s,o){let l;const u=o.target;if(l=pi(u)?{pipelineQuery:E2(s,u)}:Ny(u)?{documents:f2(s,u)}:{query:g2(s,u).Se},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=Vy(s,o.resumeToken);const B=Vh(s,o.expectedCount);B!==null&&(l.expectedCount=B)}else if(o.snapshotVersion.compareTo(he.min())>0){l.readTime=Ho(s,o.snapshotVersion.toTimestamp());const B=Vh(s,o.expectedCount);B!==null&&(l.expectedCount=B)}return l}(this.serializer,e);const r=C2(this.serializer,e);r&&(n.labels=r),this.nn(n)}In(e){const n={};n.database=Gh(this.serializer),n.removeTarget=e,this.nn(n)}}class O2 extends Xy{constructor(e,n,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}get Rn(){return this.jt>0}start(){this.lastStreamToken=void 0,super.start()}_n(){this.Rn&&this.An([])}En(e,n){return this.connection.vt("Write",e,n)}hn(e){return oe(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,oe(!e.writeResults||e.writeResults.length===0,55816),this.listener.Vn()}onNext(e){oe(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.Ht.reset();const n=p2(e.writeResults,e.commitTime),r=Hn(e.commitTime);return this.listener.dn(r,n)}fn(){const e={};e.database=Gh(this.serializer),this.nn(e)}An(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>d2(this.serializer,r))};this.nn(n)}}/**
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
 */class j2{}class V2 extends j2{constructor(e,n,r,i){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=i,this.mn=!1}pn(){if(this.mn)throw new ie(z.FAILED_PRECONDITION,"The client has already been terminated.")}nt(e,n,r,i){return this.pn(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.nt(e,Mh(n,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new ie(z.UNKNOWN,s.toString())})}_t(e,n,r,i,s){return this.pn(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,l])=>this.connection._t(e,Mh(n,r),i,o,l,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new ie(z.UNKNOWN,o.toString())})}terminate(){this.mn=!0,this.connection.terminate()}}function M2(t,e,n,r){return new V2(t,e,n,r)}/**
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
 */const G2="ComponentProvider",Ym=new Map;function H2(t,e,n,r,i){return new E_(t,e,n,i.host,i.ssl,i.experimentalForceLongPolling,i.experimentalAutoDetectLongPolling,Yy(i.experimentalLongPollingOptions),i.useFetchStreams,i.isUsingEmulator,r,i._customHeaders,i.grpcFlowControlWindow)}/**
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
 */const $m={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Zy=41943040;class Vt{static withCacheSize(e){return new Vt(e,Vt.DEFAULT_COLLECTION_PERCENTILE,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}Vt.DEFAULT_COLLECTION_PERCENTILE=10,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Vt.DEFAULT=new Vt(Zy,Vt.DEFAULT_COLLECTION_PERCENTILE,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Vt.DISABLED=new Vt(-1,0,0);/**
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
 */class uu{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.gn(r),this.yn=r=>n.writeSequenceNumber(r))}gn(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.yn&&this.yn(e),e}}uu.wn=-1;/**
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
 */const U2="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class z2{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function Ms(t){if(t.code!==z.FAILED_PRECONDITION||t.message!==U2)throw t;te("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class H{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ce(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new H((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(n,s).next(r,i)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof H?n:H.resolve(n)}catch(n){return H.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):H.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):H.reject(n)}static resolve(e){return new H((n,r)=>{n(e)})}static reject(e){return new H((n,r)=>{r(e)})}static waitFor(e){return new H((n,r)=>{let i=0,s=0,o=!1;e.forEach(l=>{++i,l.next(()=>{++s,o&&s===i&&n()},u=>r(u))}),o=!0,s===i&&n()})}static or(e){let n=H.resolve(!1);for(const r of e)n=n.next(i=>i?H.resolve(i):r());return n}static forEach(e,n){const r=[];return e.forEach((i,s)=>{r.push(n.call(this,i,s))}),this.waitFor(r)}static mapArray(e,n){return new H((r,i)=>{const s=e.length,o=new Array(s);let l=0;for(let u=0;u<s;u++){const B=u;n(e[B]).next(h=>{o[B]=h,++l,l===s&&r(o)},h=>i(h))}})}static doWhile(e,n){return new H((r,i)=>{const s=()=>{e()===!0?n().next(()=>{s()},i):r()};s()})}}function J2(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function Gs(t){return t.name==="IndexedDbTransactionError"}/**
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
 */const Xm="LruGarbageCollector",q2=1048576;function Zm([t,e],[n,r]){const i=me(t,n);return i===0?me(e,r):i}class K2{constructor(e){this.Yn=e,this.buffer=new et(Zm),this.Zn=0}Xn(){return++this.Zn}er(e){const n=[e,this.Xn()];if(this.buffer.size<this.Yn)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();Zm(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class W2{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.tr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.nr(6e4)}stop(){this.tr&&(this.tr.cancel(),this.tr=null)}get started(){return this.tr!==null}nr(e){te(Xm,`Garbage collection scheduled in ${e}ms`),this.tr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.tr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Gs(n)?te(Xm,"Ignoring IndexedDB error during garbage collection: ",n):await Ms(n)}await this.nr(3e5)})}}class Q2{constructor(e,n){this.rr=e,this.params=n}calculateTargetCount(e,n){return this.rr.ir(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return H.resolve(uu.wn);const r=new K2(n);return this.rr.forEachTarget(e,i=>r.er(i.sequenceNumber)).next(()=>this.rr.sr(e,i=>r.er(i))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.rr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.rr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(te("LruGarbageCollector","Garbage collection skipped; disabled"),H.resolve($m)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(te("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),$m):this._r(e,n))}getCacheSize(e){return this.rr.getCacheSize(e)}_r(e,n){let r,i,s,o,l,u,B;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(p=>(p>this.params.maximumSequenceNumbersToCollect?(te("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),i=this.params.maximumSequenceNumbersToCollect):i=p,o=Date.now(),this.nthSequenceNumber(e,i))).next(p=>(r=p,l=Date.now(),this.removeTargets(e,r,n))).next(p=>(s=p,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(p=>(B=Date.now(),Wi()<=ve.DEBUG&&te("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${i} in `+(l-o)+`ms
	Removed ${s} targets in `+(u-l)+`ms
	Removed ${p} documents in `+(B-u)+`ms
Total Duration: ${B-h}ms`),H.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:p})))}}function Y2(t,e){return new Q2(t,e)}/**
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
 */const ex="firestore.googleapis.com",eC=!0;class tC{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new ie(z.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=ex,this.ssl=eC}else this.host=e.host,this.ssl=e.ssl??eC;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=Zy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<q2)throw new ie(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(m_("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Yy(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new ie(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new ie(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new ie(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new ie(z.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&function(r,i){if(r===i)return!0;if(!r||!i)return!1;const s=Object.keys(r),o=Object.keys(i);if(s.length!==o.length)return!1;for(const l of s)if(r[l]!==i[l])return!1;return!0}(this._customHeaders,e._customHeaders)}}let ap=class{constructor(e,n,r,i){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new tC({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new ie(z.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new ie(z.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new tC(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new b2;switch(r.type){case"firstParty":return new S2(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new ie(z.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=Ym.get(n);r&&(te(G2,"Removing Datastore"),Ym.delete(n),r.terminate())}(this),Promise.resolve()}};function $2(t,e,n,r={}){var B;t=Cs(t,ap);const i=HE(e),s=t._getSettings(),o={...s,emulatorOptions:t._getEmulatorOptions()},l=`${e}:${n}`;i&&vw(`https://${l}`),s.host!==ex&&s.host!==l&&Sn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u={...s,host:l,ssl:i,emulatorOptions:r};if(!xc(u,o)&&(t._setSettings(u),r.mockUserToken)){let h,p;if(typeof r.mockUserToken=="string")h=r.mockUserToken,p=Dt.MOCK_USER;else{h=pw(r.mockUserToken,(B=t._app)==null?void 0:B.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new ie(z.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new Dt(g)}t._authCredentials=new _2(new Qy(h,p))}}/**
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
 */class Bu{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Bu(this.firestore,e,this._query)}}class lt{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ya(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new lt(this.firestore,e,this._key)}toJSON(){return{type:lt._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Pa(n,lt._jsonSchema))return new lt(e,r||null,new ue(Fe.fromString(n.referencePath)))}}lt._jsonSchemaVersion="firestore/documentReference/1.0",lt._jsonSchema={type:Ze("string",lt._jsonSchemaVersion),referencePath:Ze("string")};class ya extends Bu{constructor(e,n,r){super(e,n,tp(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new lt(this.firestore,null,new ue(e))}withConverter(e){return new ya(this.firestore,e,this._path)}}function nC(t,e,...n){if(t=aa(t),arguments.length===1&&(e=Qd.newId()),g_("doc","path",e),t instanceof ap){const r=Fe.fromString(e,...n);return Im(r),new lt(t,null,new ue(r))}{if(!(t instanceof lt||t instanceof ya))throw new ie(z.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Fe.fromString(e,...n));return Im(r),new lt(t.firestore,t instanceof ya?t.converter:null,new ue(r))}}/**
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
 */class Kt{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Kt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Pa(e,Kt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Kt(e.vectorValues);throw new ie(z.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Kt._jsonSchemaVersion="firestore/vectorValue/1.0",Kt._jsonSchema={type:Ze("string",Kt._jsonSchemaVersion),vectorValues:Ze("object")};/**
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
 */const X2=/^__.*__$/;class Z2{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new Oi(e,this.data,this.fieldMask,n,this.fieldTransforms):new Oa(e,this.data,n,this.fieldTransforms)}}function tx(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ce(40011,{dataSource:t})}}class lp{constructor(e,n,r,i,s,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.validatePath(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new lp({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){var i;const n=(i=this.path)==null?void 0:i.child(e),r=this.contextWith({path:n,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){var i;const n=(i=this.path)==null?void 0:i.child(e),r=this.contextWith({path:n,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return kc(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(tx(this.dataSource)&&X2.test(e))throw this.createError('Document fields cannot begin and end with "__"')}}class eT{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||cu(e)}createContext(e,n,r,i=!1){return new lp({dataSource:e,methodName:n,targetDoc:r,path:on.emptyPath(),arrayElement:!1,hasConverter:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function tT(t){const e=t._freezeSettings(),n=cu(t._databaseId);return new eT(t._databaseId,!!e.ignoreUndefinedProperties,n)}function nT(t,e,n,r,i,s={}){const o=t.createContext(s.merge||s.mergeFields?2:0,e,n,i);sx("Data must be an object, but it was:",o,r);const l=nx(r,o);let u,B;if(s.merge)u=new bn(o.fieldMask),B=o.fieldTransforms;else if(s.mergeFields){const h=[];for(const p of s.mergeFields){const g=hu(e,p,n);if(!o.contains(g))throw new ie(z.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);sT(h,g)||h.push(g)}u=new bn(h),B=o.fieldTransforms.filter(p=>u.covers(p.field))}else u=null,B=o.fieldTransforms;return new Z2(new tn(l),u,B)}function xa(t,e,n){if(ix(t=aa(t)))return sx("Unsupported field value:",e,t),nx(t,e);if(t instanceof Wy)return function(i,s){if(!tx(s.dataSource))throw s.createError(`${i._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${i._methodName}() is not currently supported inside arrays`);const o=i._toFieldTransform(s);o&&s.fieldTransforms.push(o)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return function(i,s){const o=[];let l=0;for(const u of i){let B=xa(u,s.childContextForArray(l));B==null&&(B={nullValue:"NULL_VALUE"}),o.push(B),l++}return{arrayValue:{values:o}}}(t,e)}return function(i,s,o){if((i=aa(i))===null)return{nullValue:"NULL_VALUE"};if(typeof i=="number")return Zd(s.serializer,i);if(typeof i=="boolean")return{booleanValue:i};if(typeof i=="string")return{stringValue:i};if(i instanceof Date){const l=Ie.fromDate(i);return{timestampValue:Ho(s.serializer,l)}}if(i instanceof Ie){const l=new Ie(i.seconds,1e3*Math.floor(i.nanoseconds/1e3));return{timestampValue:Ho(s.serializer,l)}}if(rx(i)){const l=Ie.fromInstant(i),u=new Ie(l.seconds,1e3*Math.floor(l.nanoseconds/1e3));return{timestampValue:Ho(s.serializer,u)}}if(i instanceof Un)return{geoPointValue:{latitude:i.latitude,longitude:i.longitude}};if(i instanceof pn)return{bytesValue:Vy(s.serializer,i._byteString)};if(i instanceof lt){const l=s.databaseId,u=i.firestore._databaseId;if(!u.isEqual(l))throw s.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${l.projectId}/${l.database}`);return{referenceValue:sp(i.firestore._databaseId||s.databaseId,i._key.path)}}if(i instanceof Kt)return function(u,B){const h=u instanceof Kt?u.toArray():u;return{mapValue:{fields:{[py]:{stringValue:fy},[da]:{arrayValue:{values:h.map(g=>{if(typeof g!="number")throw B.createError("VectorValues must only contain numeric values.");return iu(B.serializer,g)})}}}}}}(i,s);if(qy(i))return i._toProto(s.serializer);throw s.createError(`Unsupported field value: ${Yd(i)}`)}(t,e)}function nx(t,e){const n={};return ly(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Li(t,(r,i)=>{const s=xa(i,e.childContextForField(r));s!=null&&(n[r]=s)}),{mapValue:{fields:n}}}function rx(t){if(typeof t!="object"||t===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&t instanceof Temporal.Instant)return!0;const e=t;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.t=="bigint"}function ix(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Ie||t instanceof Un||t instanceof pn||t instanceof lt||t instanceof Wy||t instanceof Kt||rx(t)||qy(t))}function sx(t,e,n){if(!ix(n)||!ka(n)){const r=Yd(n);throw r==="an object"?e.createError(t+" a custom object"):e.createError(t+" "+r)}}function hu(t,e,n){if((e=aa(e))instanceof op)return e._internalPath;if(typeof e=="string")return iT(t,e);throw kc("Field path arguments must be of type string or ",t,!1,void 0,n)}const rT=new RegExp("[~\\*/\\[\\]]");function iT(t,e,n){if(e.search(rT)>=0)throw kc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new op(...e.split("."))._internalPath}catch{throw kc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function kc(t,e,n,r,i){const s=r&&!r.isEmpty(),o=i!==void 0;let l=`Function ${e}() called with invalid data`;n&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${r}`),o&&(u+=` in document ${i}`),u+=")"),new ie(z.INVALID_ARGUMENT,l+t+u)}function sT(t,e){return t.some(n=>n.isEqual(e))}function oT(t){return typeof t._readUserData=="function"}/**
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
 */class Tt{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,n){const r=tn.empty();for(const i in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(i)){const s=this.optionDefinitions[i];if(i in e){const o=e[i];let l;s.nestedOptions&&ka(o)?l={mapValue:{fields:new Tt(s.nestedOptions).getOptionsProto(n,o)}}:o&&(l=xa(o,n)??void 0),l&&r.set(on.fromServerFormat(s.serverName),l)}}return r}getOptionsProto(e,n,r){const i=this._getKnownOptions(n,e);if(r){const s=new Map(f_(r,(o,l)=>[on.fromServerFormat(l),o!==void 0?xa(o,e):null]));i.setAll(s)}return i.value.mapValue.fields??{}}}/**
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
 */function aT(t){return typeof t=="object"&&t!==null&&!!("nullValue"in t&&(t.nullValue===null||t.nullValue==="NULL_VALUE")||"booleanValue"in t&&(t.booleanValue===null||typeof t.booleanValue=="boolean")||"integerValue"in t&&(t.integerValue===null||typeof t.integerValue=="number"||typeof t.integerValue=="string")||"doubleValue"in t&&(t.doubleValue===null||typeof t.doubleValue=="number")||"timestampValue"in t&&(t.timestampValue===null||function(n){return typeof n=="object"&&n!==null&&"seconds"in n&&(n.seconds===null||typeof n.seconds=="number"||typeof n.seconds=="string")&&"nanos"in n&&(n.nanos===null||typeof n.nanos=="number")}(t.timestampValue))||"stringValue"in t&&(t.stringValue===null||typeof t.stringValue=="string")||"bytesValue"in t&&(t.bytesValue===null||t.bytesValue instanceof Uint8Array)||"referenceValue"in t&&(t.referenceValue===null||typeof t.referenceValue=="string")||"geoPointValue"in t&&(t.geoPointValue===null||function(n){return typeof n=="object"&&n!==null&&"latitude"in n&&(n.latitude===null||typeof n.latitude=="number")&&"longitude"in n&&(n.longitude===null||typeof n.longitude=="number")}(t.geoPointValue))||"arrayValue"in t&&(t.arrayValue===null||function(n){return typeof n=="object"&&n!==null&&!(!("values"in n)||n.values!==null&&!Array.isArray(n.values))}(t.arrayValue))||"mapValue"in t&&(t.mapValue===null||function(n){return typeof n=="object"&&n!==null&&!(!("fields"in n)||n.fields!==null&&!ka(n.fields))}(t.mapValue))||"fieldReferenceValue"in t&&(t.fieldReferenceValue===null||typeof t.fieldReferenceValue=="string")||"functionValue"in t&&(t.functionValue===null||function(n){return typeof n=="object"&&n!==null&&!(!("name"in n)||n.name!==null&&typeof n.name!="string"||!("args"in n)||n.args!==null&&!Array.isArray(n.args))}(t.functionValue))||"pipelineValue"in t&&(t.pipelineValue===null||function(n){return typeof n=="object"&&n!==null&&!(!("stages"in n)||n.stages!==null&&!Array.isArray(n.stages))}(t.pipelineValue)))}function lT(t){return new Kt(t)}/**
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
 */function $(t){let e;return t instanceof Vi?t:(e=ka(t)?pT(t):t instanceof Array?fT(t):ox(t,void 0),e)}function wB(t){if(t instanceof Vi)return t;if(t instanceof Kt)return va(t);if(Array.isArray(t))return va(lT(t));throw new Error("Unsupported value: "+typeof t)}function cp(t){return v_(t)?BT(t):$(t)}class Vi{constructor(){this._protoValueType="ProtoValue"}add(e){return new G("add",[this,$(e)],"add")}asBoolean(){if(this instanceof Yr)return this;if(this instanceof Hs)return new lx(this);if(this instanceof Ma)return new dT(this);if(this instanceof G)return new ax(this);throw new ie("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new G("subtract",[this,$(e)],"subtract")}multiply(e){return new G("multiply",[this,$(e)],"multiply")}divide(e){return new G("divide",[this,$(e)],"divide")}mod(e){return new G("mod",[this,$(e)],"mod")}equal(e){return new G("equal",[this,$(e)],"equal").asBoolean()}notEqual(e){return new G("not_equal",[this,$(e)],"notEqual").asBoolean()}lessThan(e){return new G("less_than",[this,$(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new G("less_than_or_equal",[this,$(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new G("greater_than",[this,$(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new G("greater_than_or_equal",[this,$(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...n){const r=[e,...n].map(i=>$(i));return new G("array_concat",[this,...r],"arrayConcat")}arrayContains(e){return new G("array_contains",[this,$(e)],"arrayContains").asBoolean()}arrayContainsAll(e){const n=Array.isArray(e)?new bo(e.map($),"arrayContainsAll"):e;return new G("array_contains_all",[this,n],"arrayContainsAll").asBoolean()}arrayContainsAny(e){const n=Array.isArray(e)?new bo(e.map($),"arrayContainsAny"):e;return new G("array_contains_any",[this,n],"arrayContainsAny").asBoolean()}arrayReverse(){return new G("array_reverse",[this])}arrayLength(){return new G("array_length",[this],"arrayLength")}equalAny(e){const n=Array.isArray(e)?new bo(e.map($),"equalAny"):e;return new G("equal_any",[this,n],"equalAny").asBoolean()}notEqualAny(e){const n=Array.isArray(e)?new bo(e.map($),"notEqualAny"):e;return new G("not_equal_any",[this,n],"notEqualAny").asBoolean()}exists(){return new G("exists",[this],"exists").asBoolean()}charLength(){return new G("char_length",[this],"charLength")}like(e){return new G("like",[this,$(e)],"like").asBoolean()}regexContains(e){return new G("regex_contains",[this,$(e)],"regexContains").asBoolean()}regexFind(e){return new G("regex_find",[this,$(e)],"regexFind")}regexFindAll(e){return new G("regex_find_all",[this,$(e)],"regexFindAll")}regexMatch(e){return new G("regex_match",[this,$(e)],"regexMatch").asBoolean()}stringContains(e){return new G("string_contains",[this,$(e)],"stringContains").asBoolean()}startsWith(e){return new G("starts_with",[this,$(e)],"startsWith").asBoolean()}endsWith(e){return new G("ends_with",[this,$(e)],"endsWith").asBoolean()}toLower(){return new G("to_lower",[this],"toLower")}toUpper(){return new G("to_upper",[this],"toUpper")}trim(e){const n=[this];return e&&n.push($(e)),new G("trim",n,"trim")}ltrim(e){const n=[this];return e&&n.push($(e)),new G("ltrim",n,"ltrim")}rtrim(e){const n=[this];return e&&n.push($(e)),new G("rtrim",n,"rtrim")}type(){return new G("type",[this])}isType(e){return new G("is_type",[this,va(e)],"isType").asBoolean()}stringConcat(e,...n){const r=[e,...n].map($);return new G("string_concat",[this,...r],"stringConcat")}stringIndexOf(e){return new G("string_index_of",[this,$(e)],"stringIndexOf")}stringRepeat(e){return new G("string_repeat",[this,$(e)],"stringRepeat")}stringReplaceAll(e,n){return new G("string_replace_all",[this,$(e),$(n)],"stringReplaceAll")}stringReplaceOne(e,n){return new G("string_replace_one",[this,$(e),$(n)],"stringReplaceOne")}concat(e,...n){const r=[e,...n].map($);return new G("concat",[this,...r],"concat")}reverse(){return new G("reverse",[this],"reverse")}arrayFilter(e,n){return new G("array_filter",[this,$(e),n],"arrayFilter")}arrayTransform(e,n){return new G("array_transform",[this,$(e),n],"arrayTransform")}arrayTransformWithIndex(e,n,r){return new G("array_transform",[this,$(e),$(n),r],"arrayTransformWithIndex")}arraySlice(e,n){const r=[this,$(e)];return n!==void 0&&r.push($(n)),new G("array_slice",r,"arraySlice")}arrayFirst(){return new G("array_first",[this],"arrayFirst")}arrayFirstN(e){return new G("array_first_n",[this,$(e)],"arrayFirstN")}arrayLast(){return new G("array_last",[this],"arrayLast")}arrayLastN(e){return new G("array_last_n",[this,$(e)],"arrayLastN")}arrayMaximum(){return new G("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new G("maximum_n",[this,$(e)],"arrayMaximumN")}arrayMinimum(){return new G("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new G("minimum_n",[this,$(e)],"arrayMinimumN")}arrayIndexOf(e){return new G("array_index_of",[this,$(e),$("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new G("array_index_of",[this,$(e),$("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new G("array_index_of_all",[this,$(e)],"arrayIndexOfAll")}byteLength(){return new G("byte_length",[this],"byteLength")}ceil(){return new G("ceil",[this])}floor(){return new G("floor",[this])}abs(){return new G("abs",[this])}exp(){return new G("exp",[this])}mapGet(e){return new G("map_get",[this,va(e)],"mapGet")}mapSet(e,n,...r){const i=[this,$(e),$(n),...r.map($)];return new G("map_set",i,"mapSet")}mapKeys(){return new G("map_keys",[this],"mapKeys")}mapValues(){return new G("map_values",[this],"mapValues")}mapEntries(){return new G("map_entries",[this],"mapEntries")}getField(e){return new G("get_field",[this,$(e)],"get_field")}count(){return Zt._create("count",[this],"count")}sum(){return Zt._create("sum",[this],"sum")}average(){return Zt._create("average",[this],"average")}minimum(){return Zt._create("minimum",[this],"minimum")}maximum(){return Zt._create("maximum",[this],"maximum")}first(){return Zt._create("first",[this],"first")}last(){return Zt._create("last",[this],"last")}arrayAgg(){return Zt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Zt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Zt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...n){const r=[e,...n];return new G("maximum",[this,...r.map($)],"logicalMaximum")}logicalMinimum(e,...n){const r=[e,...n];return new G("minimum",[this,...r.map($)],"minimum")}vectorLength(){return new G("vector_length",[this],"vectorLength")}cosineDistance(e){return new G("cosine_distance",[this,wB(e)],"cosineDistance")}dotProduct(e){return new G("dot_product",[this,wB(e)],"dotProduct")}euclideanDistance(e){return new G("euclidean_distance",[this,wB(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new G("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new G("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new G("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new G("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new G("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new G("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,n){return new G("timestamp_add",[this,$(e),$(n)],"timestampAdd")}timestampSubtract(e,n){return new G("timestamp_subtract",[this,$(e),$(n)],"timestampSubtract")}timestampDiff(e,n){return new G("timestamp_diff",[this,cp(e),$(n)],"timestampDiff")}timestampExtract(e,n){const r=[this,$(e)];return n&&r.push($(n)),new G("timestamp_extract",r,"timestampExtract")}documentId(){return new G("document_id",[this],"documentId")}parent(){return new G("parent",[this],"parent")}substring(e,n){const r=$(e);return new G("substring",n===void 0?[this,r]:[this,r,$(n)],"substring")}arrayGet(e){return new G("array_get",[this,$(e)],"arrayGet")}isError(){return new G("is_error",[this],"isError").asBoolean()}ifError(e){const n=new G("if_error",[this,$(e)],"ifError");return e instanceof Yr?n.asBoolean():n}isAbsent(){return new G("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new G("map_remove",[this,$(e)],"mapRemove")}mapMerge(e,...n){const r=$(e),i=n.map($);return new G("map_merge",[this,r,...i],"mapMerge")}pow(e){return new G("pow",[this,$(e)])}trunc(e){return e===void 0?new G("trunc",[this]):new G("trunc",[this,$(e)],"trunc")}round(e){return e===void 0?new G("round",[this]):new G("round",[this,$(e)],"round")}collectionId(){return new G("collection_id",[this])}length(){return new G("length",[this])}ln(){return new G("ln",[this])}sqrt(){return new G("sqrt",[this])}stringReverse(){return new G("string_reverse",[this])}ifAbsent(e){return new G("if_absent",[this,$(e)],"ifAbsent")}ifNull(e){return new G("if_null",[this,$(e)],"ifNull")}coalesce(e,...n){return new G("coalesce",[this,$(e),...n.map($)],"coalesce")}join(e){return new G("join",[this,$(e)],"join")}log10(){return new G("log10",[this])}arraySum(){return new G("sum",[this])}split(e){return new G("split",[this,$(e)])}timestampTruncate(e,n){const r=[this,$(e)];return n&&r.push($(n)),new G("timestamp_trunc",r)}ascending(){return gT(this)}descending(){return mT(this)}as(e){return new uT(this,e,"as")}}class Zt{constructor(e,n){this.name=e,this.params=n,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,n,r){const i=new Zt(e,n);return i._methodName=r,i}as(e){return new cT(this,e,"as")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(n=>n._readUserData(e))}}class cT{constructor(e,n,r){this.aggregate=e,this.alias=n,this._methodName=r}_readUserData(e){this.aggregate._readUserData(e)}}class uT{constructor(e,n,r){this.expr=e,this.alias=n,this._methodName=r,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}}class bo extends Vi{constructor(e,n){super(),this.cr=e,this._methodName=n,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.cr.map(n=>n._toProto(e))}}}_readUserData(e){this.cr.forEach(n=>n._readUserData(e))}}class Ma extends Vi{constructor(e,n){super(),this.fieldPath=e,this._methodName=n,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new G("geo_distance",[this,$(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}}function BT(t){return hT(t,"field")}function hT(t,e){return new Ma(typeof t=="string"?Ss===t?w2()._internalPath:hu("field",t):t._internalPath,e)}class Hs extends Vi{constructor(e,n){super(),this.value=e,this._methodName=n,this.expressionType="Constant"}static _fromProto(e){const n=new Hs(e,void 0);return n._protoValue=e,n}_toProto(e){return oe(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,aT(this._protoValue)||(this._protoValue=xa(this.value,e))}}function va(t,e){return ox(t,"constant")}function ox(t,e){const n=new Hs(t,e);return typeof t=="boolean"?new lx(n):n}class G extends Vi{constructor(e,n,r,i){super(),this.name=e,this.params=n,this.expressionType="Function",this._optionsProto=void 0,r!==void 0&&(this._methodName=r),i!==void 0&&(this._options=i)}get _optionsUtil(){return new Tt({})}_toProto(e){const n={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this._optionsProto&&(n.functionValue.options=this._optionsProto),n}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(n=>n._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}}class Yr extends Vi{get _methodName(){return this._expr._methodName}countIf(){return Zt._create("count_if",[this],"countIf")}not(){return new G("not",[this],"not").asBoolean()}conditional(e,n){return new G("conditional",[this,e,n],"conditional")}ifError(e){const n=$(e),r=new G("if_error",[this,n],"ifError");return n instanceof Yr?r.asBoolean():r}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}}class ax extends Yr{constructor(e){super(),this._expr=e,this.expressionType="Function"}}class lx extends Yr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}}class dT extends Yr{constructor(e){super(),this._expr=e,this.expressionType="Field"}}function pT(t,e){const n=[];for(const r in t)if(Object.prototype.hasOwnProperty.call(t,r)){const i=t[r];n.push(va(r)),n.push($(i))}return new G("map",n,"map")}function fT(t){return function(n,r){return new G("array",n.map(i=>$(i)),r)}(t,"array")}function gT(t){return new cx(cp(t),"ascending","ascending")}function mT(t){return new cx(cp(t),"descending","descending")}class cx{constructor(e,n,r){this.expr=e,this.direction=n,this._methodName=r,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Ky(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}}/**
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
 */class un{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}}class ux extends un{get _name(){return"add_fields"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.fields)]}}_readUserData(e){super._readUserData(e),$r(this.fields,e)}}class Bx extends un{get _name(){return"aggregate"}get _optionsUtil(){return new Tt({})}constructor(e,n,r){super(r),this.groups=e,this.accumulators=n}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.accumulators),Ea(e,this.groups)]}}_readUserData(e){super._readUserData(e),$r(this.groups,e),$r(this.accumulators,e)}}class hx extends un{get _name(){return"distinct"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.groups)]}}_readUserData(e){super._readUserData(e),$r(this.groups,e)}}class du extends un{get _name(){return"collection"}get _optionsUtil(){return new Tt({forceIndex:{serverName:"force_index"}})}constructor(e,n){super(n),this.hr=e.startsWith("/")?e:"/"+e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.hr}]}}_readUserData(e){super._readUserData(e)}}class pu extends un{get _name(){return"collection_group"}get _optionsUtil(){return new Tt({forceIndex:{serverName:"force_index"}})}constructor(e,n){super(n),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}}class up extends un{get _name(){return"database"}get _optionsUtil(){return new Tt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}}class Bp extends un{get _name(){return"documents"}get _optionsUtil(){return new Tt({})}constructor(e,n){if(super(n),!e||e.length===0)throw new ie(z.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");const r=e.map(s=>s.startsWith("/")?s:"/"+s),i=new Set(r);if(i.size!==r.length)throw new ie(z.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.Tr=r,this.Pr=i}_toProto(e){return{...super._toProto(e),args:this.Tr.map(n=>({referenceValue:n}))}}_readUserData(e){super._readUserData(e)}}class hp extends un{get _name(){return"where"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),$r(this.condition,e)}}class Da extends un{get _name(){return"limit"}get _optionsUtil(){return new Tt({})}constructor(e,n){oe(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(n),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Zd(e,this.limit)]}}}class rC extends un{get _name(){return"offset"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Zd(e,this.offset)]}}}class CT extends un{get _name(){return"select"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.selections)]}}_readUserData(e){super._readUserData(e),$r(this.selections,e)}}class dp extends un{get _name(){return"sort"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(n=>n._toProto(e))}}_readUserData(e){super._readUserData(e),$r(this.orderings,e)}}class pp extends un{get _name(){return"replace_with"}get _optionsUtil(){return new Tt({})}constructor(e,n){super(n),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Ky(pp.Ir)]}}_readUserData(e){super._readUserData(e),$r(this.map,e)}}pp.Ir="full_replace";function $r(t,e){return oT(t)?t._readUserData(e):Array.isArray(t)?t.forEach(n=>n._readUserData(e)):t instanceof Map?t.forEach(n=>n._readUserData(e)):Object.values(t).forEach(n=>n._readUserData(e)),t}// Copyright 2024 Google LLC* @license
class Gt{constructor(e,n,r){this.serializer=e,this.stages=n,this.listenOptions=r,this.isCorePipeline=!0}getPipelineCollection(){return fu(this)}getPipelineCollectionGroup(){return fp(this)}getPipelineCollectionId(){return ET(this)}getPipelineDocuments(){return Uh(this)}getPipelineFlavor(){return function(n){let r="exact";return n.stages.forEach((i,s)=>{i._name!==hx.name&&i._name!==Bx.name||(r="keyless"),i._name===CT.name&&r==="exact"&&(r="augmented"),i._name===ux.name&&s<n.stages.length-1&&r==="exact"&&(r="augmented")}),r}(this)}getPipelineSourceType(){return Hr(this)}}function Hr(t){const e=t.stages[0];return e instanceof du||e instanceof pu||e instanceof up||e instanceof Bp?e._name:"unknown"}function fu(t){if(Hr(t)==="collection")return t.stages[0].hr}function fp(t){if(Hr(t)==="collection_group")return t.stages[0].collectionId}function ET(t){switch(Hr(t)){case"collection":return Fe.fromString(fu(t)).lastSegment();case"collection_group":return fp(t);default:return}}function Uh(t){if(Hr(t)==="documents")return t.stages[0].Tr}class N{constructor(e,n){this.type=e,this.value=n}static mr(){return new N("ERROR",void 0)}static pr(){return new N("UNSET",void 0)}static gr(){return new N("NULL",As)}static newValue(e){return rn(e)?new N("NULL",As):function(r){return!!r&&"booleanValue"in r}(e)?new N("BOOLEAN",e):On(e)?new N("INT",e):Ei(e)?new N("DOUBLE",e):function(r){return!!r&&"timestampValue"in r&&!!r.timestampValue}(e)?new N("TIMESTAMP",e):function(r){return!!r&&"stringValue"in r}(e)?new N("STRING",e):function(r){return!!r&&"bytesValue"in r}(e)?new N("BYTES",e):e.referenceValue?new N("REFERENCE",e):e.geoPointValue?new N("GEO_POINT",e):Rs(e)?new N("ARRAY",e):_c(e)?new N("VECTOR",e):Di(e)?new N("MAP",e):new N("ERROR",void 0)}yr(){return this.type==="ERROR"||this.type==="UNSET"}wr(){return this.type==="NULL"}}function Uo(t){if(!t.yr())return t.value}function dx(t){return t instanceof Yr?t._expr:t}function Be(t){if((t=dx(t))instanceof Ma)return new yT(t);if(t instanceof Hs)return new xT(t);if(t instanceof bo)return new vT(t);if(t instanceof G){if(t.name==="add")return new bT(t);if(t.name==="subtract")return new _T(t);if(t.name==="multiply")return new TT(t);if(t.name==="divide")return new IT(t);if(t.name==="mod")return new ST(t);if(t.name==="and")return new FT(t);if(t.name==="equal")return new HT(t);if(t.name==="not_equal")return new UT(t);if(t.name==="less_than")return new zT(t);if(t.name==="less_than_or_equal")return new JT(t);if(t.name==="greater_than")return new qT(t);if(t.name==="greater_than_or_equal")return new KT(t);if(t.name==="array_concat")return new WT(t);if(t.name==="array_reverse")return new QT(t);if(t.name==="array_contains")return new YT(t);if(t.name==="array_contains_all")return new $T(t);if(t.name==="array_contains_any")return new XT(t);if(t.name==="array_length")return new ZT(t);if(t.name==="array_element")return new eI(t);if(t.name==="equal_any")return new px(t);if(t.name==="not_equal_any")return new NT(t);if(t.name==="is_nan")return new RT(t);if(t.name==="is_not_nan")return new kT(t);if(t.name==="is_null")return new PT(t);if(t.name==="is_not_null")return new LT(t);if(t.name==="is_error")return new OT(t);if(t.name==="exists")return new jT(t);if(t.name==="not")return new gu(t);if(t.name==="or")return new AT(t);if(t.name==="xor")return new gp(t);if(t.name==="conditional")return new VT(t);if(t.name==="maximum")return new MT(t);if(t.name==="minimum")return new GT(t);if(t.name==="reverse")return new tI(t);if(t.name==="replace_first")return new nI(t);if(t.name==="replace_all")return new rI(t);if(t.name==="char_length")return new iI(t);if(t.name==="byte_length")return new sI(t);if(t.name==="like")return new oI(t);if(t.name==="regex_contains")return new aI(t);if(t.name==="regex_match")return new lI(t);if(t.name==="string_contains")return new cI(t);if(t.name==="starts_with")return new uI(t);if(t.name==="ends_with")return new BI(t);if(t.name==="to_lower")return new hI(t);if(t.name==="to_upper")return new dI(t);if(t.name==="trim")return new pI(t);if(t.name==="string_concat")return new fI(t);if(t.name==="map_get")return new gI(t);if(t.name==="cosine_distance")return new mI(t);if(t.name==="dot_product")return new CI(t);if(t.name==="euclidean_distance")return new EI(t);if(t.name==="vector_length")return new yI(t);if(t.name==="unix_micros_to_timestamp")return new bI(t);if(t.name==="timestamp_to_unix_micros")return new II(t);if(t.name==="unix_millis_to_timestamp")return new _I(t);if(t.name==="timestamp_to_unix_millis")return new SI(t);if(t.name==="unix_seconds_to_timestamp")return new TI(t);if(t.name==="timestamp_to_unix_seconds")return new FI(t);if(t.name==="timestamp_add")return new AI(t);if(t.name==="timestamp_subtract")return new NI(t)}throw new Error(`Unknown Expr : ${t}`)}class yT{constructor(e){this.expr=e}evaluate(e,n){if(this.expr.fieldName===Ss)return N.newValue({referenceValue:Rc(e.serializer,n.key)});if(this.expr.fieldName==="__update_time__")return N.newValue({timestampValue:Wl(e.serializer,n.version)});if(this.expr.fieldName==="__create_time__")return N.newValue({timestampValue:Wl(e.serializer,n.createTime)});const r=n.data.field(this.expr._fieldPath);return r?nu(r)?N.newValue(function(s,o){if(s.serverTimestampBehavior==="estimate")return{timestampValue:Wl(s.serializer,he.fromTimestamp(Fs(o)))};if(s.serverTimestampBehavior==="previous"){const l=La(o);if(l)return l}return{nullValue:"NULL_VALUE"}}(e,r)):N.newValue(r):N.pr()}}class xT{constructor(e){this.expr=e}evaluate(e,n){return N.newValue(this.expr._getValue())}}class vT{constructor(e){this.expr=e}evaluate(e,n){const r=this.expr.cr.map(i=>Be(i).evaluate(e,n));return r.some(i=>i.yr())?N.mr():N.newValue({arrayValue:{values:r.map(i=>i.value)}})}}function Ct(t){return Ei(t)?Number(t.doubleValue):Number(t.integerValue)}function Jn(t){return BigInt(t.integerValue)}const DT=BigInt("0x7fffffffffffffff"),wT=-BigInt("0x8000000000000000");class Ga{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length>=2,24778);const r=Be(this.expr.params[0]).evaluate(e,n),i=Be(this.expr.params[1]).evaluate(e,n);let s=this.br(r,i);for(const o of this.expr.params.slice(2)){const l=Be(o).evaluate(e,n);s=this.br(s,l)}return s}br(e,n){if(e.yr()||n.yr())return N.mr();if(e.wr()||n.wr())return N.gr();const r=e.value,i=n.value;if(!Ei(r)&&!On(r)||!Ei(i)&&!On(i))return N.mr();if(Ei(r)||Ei(i)){const s=this.Sr(r,i);return s?N.newValue(s):N.mr()}if(On(r)&&On(i)){const s=this.vr(r,i);return s===void 0?N.mr():typeof s=="number"?N.newValue({doubleValue:s}):s<wT||s>DT?N.mr():N.newValue({integerValue:`${s}`})}return N.mr()}}function ur(t,e){return nt(t)!==nt(e)?"TYPE_MISMATCH":Yt(t)||Yt(e)?"NOT_EQ":rn(t)&&rn(e)?"EQ":rn(t)||rn(e)?"NULL":Rs(t)&&Rs(e)?function(r,i){var o,l,u;if(((o=r.values)==null?void 0:o.length)!==((l=i.values)==null?void 0:l.length))return"NOT_EQ";let s=!1;for(let B=0;B<(((u=r.values)==null?void 0:u.length)??0);B++){const h=r.values[B],p=i.values[B];switch(ur(h,p)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":s=!0;break;default:ce(44609,{Dr:h,Cr:p})}}return s?"NULL":"EQ"}(t.arrayValue,e.arrayValue):_c(t)&&_c(e)||Di(t)&&Di(e)?function(r,i){const s=r.fields||{},o=i.fields||{};if(wc(s)!==wc(o))return"NOT_EQ";let l=!1;for(const u in s)if(s.hasOwnProperty(u)){if(o[u]===void 0)return"NOT_EQ";switch(ur(s[u],o[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":l=!0}}return l?"NULL":"EQ"}(t.mapValue,e.mapValue):function(r,i){return En(r,i,{u:!1,i:!0,o:!0})}(t,e)?"EQ":"NOT_EQ"}class bT extends Ga{vr(e,n){return Jn(e)+Jn(n)}Sr(e,n){return{doubleValue:Ct(e)+Ct(n)}}}class _T extends Ga{constructor(e){super(e),this.expr=e}vr(e,n){return Jn(e)-Jn(n)}Sr(e,n){return{doubleValue:Ct(e)-Ct(n)}}}class TT extends Ga{constructor(e){super(e),this.expr=e}vr(e,n){return Jn(e)*Jn(n)}Sr(e,n){return{doubleValue:Ct(e)*Ct(n)}}}class IT extends Ga{constructor(e){super(e),this.expr=e}vr(e,n){const r=Jn(n);if(r!==BigInt(0))return Jn(e)/r}Sr(e,n){const r=Ct(n);return r===0?{doubleValue:ha(r)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:Ct(e)/r}}}class ST extends Ga{constructor(e){super(e),this.expr=e}vr(e,n){const r=Jn(n);if(r!==BigInt(0))return Jn(e)%r}Sr(e,n){const r=Ct(n);if(r!==0)return{doubleValue:Ct(e)%r}}}class FT{constructor(e){this.expr=e}evaluate(e,n){var s;let r=!1,i=!1;for(const o of this.expr.params){const l=Be(o).evaluate(e,n);switch(l.type){case"BOOLEAN":if(!((s=l.value)!=null&&s.booleanValue))return N.newValue(ht);break;case"NULL":i=!0;break;default:r=!0}}return r?N.mr():i?N.gr():N.newValue(Wt)}}class gu{constructor(e){this.expr=e}evaluate(e,n){var i;oe(this.expr.params.length===1,9634);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"BOOLEAN":return N.newValue({booleanValue:!((i=r.value)!=null&&i.booleanValue)});case"NULL":return N.gr();default:return N.mr()}}}class AT{constructor(e){this.expr=e}evaluate(e,n){var s;let r=!1,i=!1;for(const o of this.expr.params){const l=Be(o).evaluate(e,n);switch(l.type){case"BOOLEAN":if((s=l.value)!=null&&s.booleanValue)return N.newValue(Wt);break;case"NULL":i=!0;break;default:r=!0}}return r?N.mr():i?N.gr():N.newValue(ht)}}class gp{constructor(e){this.expr=e}evaluate(e,n){var s;let r=!1,i=!1;for(const o of this.expr.params){const l=Be(o).evaluate(e,n);switch(l.type){case"BOOLEAN":r=gp.xor(r,!!((s=l.value)!=null&&s.booleanValue));break;case"NULL":i=!0;break;default:return N.mr()}}return i?N.gr():N.newValue({booleanValue:r})}static xor(e,n){return(e||n)&&!(e&&n)}}class px{constructor(e){this.expr=e}evaluate(e,n){var o,l;oe(this.expr.params.length===2,55094);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"NULL":r=!0;break;case"ERROR":case"UNSET":return N.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return N.mr()}if(r)return N.gr();for(const u of((l=(o=s.value)==null?void 0:o.arrayValue)==null?void 0:l.values)??[])switch(rn(i.value)&&rn(u)?"EQ":ur(i.value,u)){case"EQ":return N.newValue(Wt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:ce(44608,{value:i.value,candidate:u})}return r?N.gr():N.newValue(ht)}}class NT{constructor(e){this.expr=e}evaluate(e,n){return new gu(new G("not",[new G("equal_any",this.expr.params)])).evaluate(e,n)}}class RT{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===1,23322);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"INT":return N.newValue(ht);case"DOUBLE":return N.newValue({booleanValue:isNaN(Ct(r.value))});case"NULL":return N.gr();default:return N.mr()}}}class kT{constructor(e){this.expr=e}evaluate(e,n){return oe(this.expr.params.length===1,50406),new gu(new G("not",[new G("is_nan",this.expr.params)])).evaluate(e,n)}}class PT{constructor(e){this.expr=e}evaluate(e,n){switch(oe(this.expr.params.length===1,23123),Be(this.expr.params[0]).evaluate(e,n).type){case"NULL":return N.newValue(Wt);case"UNSET":case"ERROR":return N.mr();default:return N.newValue(ht)}}}class LT{constructor(e){this.expr=e}evaluate(e,n){return oe(this.expr.params.length===1,23167),new gu(new G("not",[new G("is_null",this.expr.params)])).evaluate(e,n)}}class OT{constructor(e){this.expr=e}evaluate(e,n){return oe(this.expr.params.length===1,5228),Be(this.expr.params[0]).evaluate(e,n).type==="ERROR"?N.newValue(Wt):N.newValue(ht)}}class jT{constructor(e){this.expr=e}evaluate(e,n){switch(oe(this.expr.params.length===1,6877),Be(this.expr.params[0]).evaluate(e,n).type){case"ERROR":return N.mr();case"UNSET":return N.newValue(ht);default:return N.newValue(Wt)}}}class VT{constructor(e){this.expr=e}evaluate(e,n){var i;oe(this.expr.params.length===3,11706);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"BOOLEAN":return(i=r.value)!=null&&i.booleanValue?Be(this.expr.params[1]).evaluate(e,n):Be(this.expr.params[2]).evaluate(e,n);case"NULL":return Be(this.expr.params[2]).evaluate(e,n);default:return N.mr()}}}class MT{constructor(e){this.expr=e}evaluate(e,n){const r=this.expr.params.map(s=>Be(s).evaluate(e,n));let i;for(const s of r)switch(s.type){case"ERROR":case"UNSET":case"NULL":continue;default:i=i===void 0||Qt(s.value,i.value)>0?s:i}return i===void 0?N.gr():i}}class GT{constructor(e){this.expr=e}evaluate(e,n){const r=this.expr.params.map(s=>Be(s).evaluate(e,n));let i;for(const s of r)switch(s.type){case"ERROR":case"UNSET":case"NULL":continue;default:i=i===void 0||Qt(s.value,i.value)<0?s:i}return i===void 0?N.gr():i}}class Us{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"ERROR":case"UNSET":return N.mr()}const i=Be(this.expr.params[1]).evaluate(e,n);switch(i.type){case"ERROR":case"UNSET":return N.mr()}return this.Fr(r,i)}}class HT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){if(e.wr()&&n.wr())return N.newValue(Wt);if(e.wr()||n.wr()||Yt(e.value)||Yt(n.value)||nt(e.value)!==nt(n.value))return N.newValue(ht);switch(ur(e.value,n.value)){case"EQ":return N.newValue(Wt);case"NOT_EQ":return N.newValue(ht);case"NULL":return N.gr();default:ce(44615,{left:e,right:n})}}}class UT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){switch(ur(e.value,n.value)){case"EQ":return N.newValue(ht);case"NOT_EQ":case"TYPE_MISMATCH":return N.newValue(Wt);case"NULL":return N.gr();default:ce(44614,{left:e,right:n})}}}class zT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){return nt(e.value)!==nt(n.value)||Yt(e.value)||Yt(n.value)?N.newValue(ht):N.newValue({booleanValue:Qt(e.value,n.value)<0})}}class JT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){return nt(e.value)!==nt(n.value)||Yt(e.value)||Yt(n.value)?N.newValue(ht):ur(e.value,n.value)==="EQ"?N.newValue(Wt):N.newValue({booleanValue:Qt(e.value,n.value)<0})}}class qT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){return nt(e.value)!==nt(n.value)||Yt(e.value)||Yt(n.value)?N.newValue(ht):N.newValue({booleanValue:Qt(e.value,n.value)>0})}}class KT extends Us{constructor(e){super(e),this.expr=e}Fr(e,n){return nt(e.value)!==nt(n.value)||Yt(e.value)||Yt(n.value)?N.newValue(ht):ur(e.value,n.value)==="EQ"?N.newValue(Wt):N.newValue({booleanValue:Qt(e.value,n.value)>0})}}class WT{constructor(e){this.expr=e}evaluate(e,n){throw new Error("Unimplemented")}}class QT{constructor(e){this.expr=e}evaluate(e,n){var i;oe(this.expr.params.length===1,216);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"NULL":return N.gr();case"ARRAY":{const s=((i=r.value.arrayValue)==null?void 0:i.values)??[];return N.newValue({arrayValue:{values:[...s].reverse()}})}default:return N.mr()}}}class YT{constructor(e){this.expr=e}evaluate(e,n){return oe(this.expr.params.length===2,52884),new px(new G("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,n)}}class $T{constructor(e){this.expr=e}evaluate(e,n){var u,B,h,p;oe(this.expr.params.length===2,1392);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return N.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return N.mr()}if(r)return N.gr();const o=((B=(u=s.value)==null?void 0:u.arrayValue)==null?void 0:B.values)??[],l=((p=(h=i.value)==null?void 0:h.arrayValue)==null?void 0:p.values)??[];for(const g of o){let m=!1;r=!1;for(const v of l){switch(rn(g)&&rn(v)?"EQ":ur(g,v)){case"EQ":m=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:ce(44613,{value:v,search:g})}if(m)break}if(!m)return N.newValue(ht)}return N.newValue(Wt)}}class XT{constructor(e){this.expr=e}evaluate(e,n){var u,B,h,p;oe(this.expr.params.length===2,2680);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return N.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return N.mr()}if(r)return N.gr();const o=((B=(u=s.value)==null?void 0:u.arrayValue)==null?void 0:B.values)??[],l=((p=(h=i.value)==null?void 0:h.arrayValue)==null?void 0:p.values)??[];for(const g of l)for(const m of o)switch(rn(g)&&rn(m)?"EQ":ur(g,m)){case"EQ":return N.newValue(Wt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:ce(60403,{value:g,search:m})}return r?N.gr():N.newValue(ht)}}class ZT{constructor(e){this.expr=e}evaluate(e,n){var i,s,o;oe(this.expr.params.length===1,38605);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"NULL":return N.gr();case"ARRAY":return N.newValue({integerValue:`${((o=(s=(i=r.value)==null?void 0:i.arrayValue)==null?void 0:s.values)==null?void 0:o.length)??0}`});default:return N.mr()}}}class eI{constructor(e){this.expr=e}evaluate(e,n){throw new Error("Unimplemented")}}class tI{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,1508);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"NULL":return N.gr();case"BYTES":{const o=(i=r.value)==null?void 0:i.bytesValue;if(typeof o=="string"){const l=tt.fromBase64String(o).toUint8Array();return l.reverse(),N.newValue({bytesValue:tt.fromUint8Array(l).toBase64()})}return N.newValue({bytesValue:new Uint8Array(o).reverse()})}case"STRING":{const o=(s=r.value)==null?void 0:s.stringValue,l=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(o),u=Array.from(l,B=>B.segment).reverse();return N.newValue({stringValue:u.join("")})}default:return N.mr()}}}class nI{constructor(e){this.expr=e}evaluate(e,n){throw new Error("Unimplemented")}}class rI{constructor(e){this.expr=e}evaluate(e,n){throw new Error("Unimplemented")}}class iI{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===1,19400);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"NULL":return N.gr();case"STRING":{const i=function(o){let l=0;for(let u=0;u<o.length;u++){const B=o.codePointAt(u);if(B===void 0)return;if(B<=65535)if(B>=55296&&B<=57343)if(B<=56319){const h=o.codePointAt(u+1);h!==void 0&&h>=56320&&h<=57343?(l+=1,u++):l+=1}else l+=1;else l+=1;else{if(!(B<=1114111))return;l+=1,u++}}return l}(r.value.stringValue);return i===void 0?N.mr():N.newValue({integerValue:i})}default:return N.mr()}}}class sI{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,8486);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"BYTES":{const o=(i=r.value)==null?void 0:i.bytesValue;return typeof o=="string"?N.newValue({integerValue:tt.fromBase64String(o).toUint8Array().length}):N.newValue({integerValue:new Uint8Array(o).length})}case"STRING":{const o=function(u){let B=0;for(let h=0;h<u.length;h++){const p=u.codePointAt(h);if(p===void 0)return;if(p>=55296&&p<=57343){if(!(p<=56319))return;{const g=u.codePointAt(h+1);if(g===void 0||!(g>=56320&&g<=57343))return;B+=4,h++}}else if(p<=127)B+=1;else if(p<=2047)B+=2;else if(p<=65535)B+=3;else{if(!(p<=1114111))return;B+=4,h++}}return B}((s=r.value)==null?void 0:s.stringValue);return o===void 0?N.mr():N.newValue({integerValue:o})}case"NULL":return N.gr();default:return N.mr()}}}class zs{constructor(e){this.expr=e}evaluate(e,n){var o,l;oe(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"STRING":break;case"NULL":r=!0;break;default:return N.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"STRING":break;case"NULL":r=!0;break;default:return N.mr()}return r?N.gr():this.Or((o=i.value)==null?void 0:o.stringValue,(l=s.value)==null?void 0:l.stringValue)}}class oI extends zs{Or(e,n){try{const r=function(o){let l="";for(let u=0;u<o.length;u++){const B=o.charAt(u);switch(B){case"_":l+=".";break;case"%":l+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":l+="\\"+B;break;default:l+=B}}return"^"+l+"$"}(n),i=Kd.compile(r);return N.newValue({booleanValue:i.matches(e)})}catch(r){return Sn(`Invalid LIKE pattern converted to regex: ${n}, returning error. Error: ${r}`),N.mr()}}}class aI extends zs{Or(e,n){try{const r=Kd.compile(n);return N.newValue({booleanValue:r.test(e)})}catch{return Sn(`Invalid regex pattern found in regex_contains: ${n}, returning error`),N.mr()}}}class lI extends zs{Or(e,n){try{return N.newValue({booleanValue:Kd.compile(n).matches(e)})}catch{return Sn(`Invalid regex pattern found in regex_match: ${n}, returning error`),N.mr()}}}class cI extends zs{Or(e,n){return N.newValue({booleanValue:e.includes(n)})}}class uI extends zs{Or(e,n){return N.newValue({booleanValue:e.startsWith(n)})}}class BI extends zs{Or(e,n){return N.newValue({booleanValue:e.endsWith(n)})}}class hI{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,29079);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"STRING":return N.newValue({stringValue:(s=(i=r.value)==null?void 0:i.stringValue)==null?void 0:s.toLowerCase()});case"NULL":return N.gr();default:return N.mr()}}}class dI{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,60487);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"STRING":return N.newValue({stringValue:(s=(i=r.value)==null?void 0:i.stringValue)==null?void 0:s.toUpperCase()});case"NULL":return N.gr();default:return N.mr()}}}class pI{constructor(e){this.expr=e}evaluate(e,n){var i,s;oe(this.expr.params.length===1,28544);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"STRING":return N.newValue({stringValue:(s=(i=r.value)==null?void 0:i.stringValue)==null?void 0:s.trim()});case"NULL":return N.gr();default:return N.mr()}}}class fI{constructor(e){this.expr=e}evaluate(e,n){const r=this.expr.params.map(o=>Be(o).evaluate(e,n));let i="",s=!1;for(const o of r)switch(o.type){case"STRING":i+=o.value.stringValue;break;case"NULL":s=!0;break;default:return N.mr()}return s?N.gr():N.newValue({stringValue:i})}}class gI{constructor(e){this.expr=e}evaluate(e,n){var o,l,u,B;oe(this.expr.params.length===2,4483);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"UNSET":return N.pr();case"MAP":break;default:return N.mr()}const i=Be(this.expr.params[1]).evaluate(e,n);if(i.type!=="STRING")return N.mr();const s=(B=(l=(o=r.value)==null?void 0:o.mapValue)==null?void 0:l.fields)==null?void 0:B[(u=i.value)==null?void 0:u.stringValue];return s===void 0?N.pr():N.newValue(s)}}class mp{constructor(e){this.expr=e}evaluate(e,n){var B,h;oe(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"VECTOR":break;case"NULL":r=!0;break;default:return N.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);switch(s.type){case"VECTOR":break;case"NULL":r=!0;break;default:return N.mr()}if(r)return N.gr();const o=Lh(i.value),l=Lh(s.value);if(o===void 0||l===void 0||((B=o.values)==null?void 0:B.length)!==((h=l.values)==null?void 0:h.length))return N.mr();const u=this.Mr(o,l);return u===void 0||isNaN(u)?N.mr():N.newValue({doubleValue:u})}}class mI extends mp{Mr(e,n){const r=(e==null?void 0:e.values)??[],i=(n==null?void 0:n.values)??[];if(r.length===0)return;let s=0,o=0,l=0;for(let B=0;B<r.length;B++){if(!Wr(r[B])||!Wr(i[B]))return;const h=Ct(r[B]),p=Ct(i[B]);s+=h*p,o+=h*h,l+=p*p}const u=Math.sqrt(o)*Math.sqrt(l);if(u!==0)return 1-Math.max(-1,Math.min(1,s/u))}}class CI extends mp{Mr(e,n){const r=(e==null?void 0:e.values)??[],i=(n==null?void 0:n.values)??[];if(r.length===0)return 0;let s=0;for(let o=0;o<r.length;o++){if(!Wr(r[o])||!Wr(i[o]))return;s+=Ct(r[o])*Ct(i[o])}return s}}class EI extends mp{Mr(e,n){const r=(e==null?void 0:e.values)??[],i=(n==null?void 0:n.values)??[];if(r.length===0)return 0;let s=0;for(let o=0;o<r.length;o++){if(!Wr(r[o])||!Wr(i[o]))return;const l=Ct(r[o]),u=Ct(i[o]);s+=Math.pow(l-u,2)}return Math.sqrt(s)}}class yI{constructor(e){this.expr=e}evaluate(e,n){var i;oe(this.expr.params.length===1,39044);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"VECTOR":{const s=Lh(r.value);return N.newValue({integerValue:((i=s==null?void 0:s.values)==null?void 0:i.length)??0})}case"NULL":return N.gr();default:return N.mr()}}}const wa=BigInt(-62135596800),ba=BigInt(253402300799),Pc=BigInt(1e3),Ur=BigInt(1e6),xI=wa*Pc,vI=ba*Pc+BigInt(999),DI=wa*Ur,wI=ba*Ur+BigInt(999999);function Cp(t){return t>=DI&&t<=wI}function fx(t){return t>=wa&&t<=ba}function _a(t,e){const n=BigInt(t);return!(n<wa||n>ba)&&!(e<0||e>=1e9)&&(n!==wa||e===0)&&!(n===ba&&e>999999999)}function gx(t,e){return e<0?{seconds:t-1,nanos:e+1e9}:{seconds:t,nanos:e}}function Ep(t){return BigInt(t.seconds)*Ur+BigInt(Math.trunc(t.nanoseconds/1e3))}class yp{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"INT":return this.toTimestamp(BigInt(r.value.integerValue));case"NULL":return N.gr();default:return N.mr()}}}class bI extends yp{toTimestamp(e){if(!Cp(e))return N.mr();let n=Number(e/Ur),r=Number(e%Ur*BigInt(1e3));const i=gx(n,r);return n=i.seconds,r=i.nanos,_a(n,r)?N.newValue({timestampValue:{seconds:n,nanos:r}}):N.mr()}}class _I extends yp{toTimestamp(e){if(!function(o){return o>=xI&&o<=vI}(e))return N.mr();let n=Number(e/Pc),r=Number(e%Pc*BigInt(1e6));const i=gx(n,r);return n=i.seconds,r=i.nanos,_a(n,r)?N.newValue({timestampValue:{seconds:n,nanos:r}}):N.mr()}}class TI extends yp{toTimestamp(e){if(!fx(e))return N.mr();const n=Number(e);return N.newValue({timestampValue:{seconds:n,nanos:0}})}}class xp{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);const r=Be(this.expr.params[0]).evaluate(e,n);switch(r.type){case"TIMESTAMP":break;case"NULL":return N.gr();default:return N.mr()}const i=ip(r.value.timestampValue);return _a(i.seconds,i.nanoseconds)?this.Nr(i):N.mr()}}class II extends xp{Nr(e){const n=Ep(e);return Cp(n)?N.newValue({integerValue:`${n.toString()}`}):N.mr()}}class SI extends xp{Nr(e){const n=Ep(e),r=n/BigInt(1e3),i=n%BigInt(1e3);return r>BigInt(0)||i===BigInt(0)?N.newValue({integerValue:r.toString()}):N.newValue({integerValue:(r-BigInt(1)).toString()})}}class FI extends xp{Nr(e){const n=BigInt(e.seconds);return fx(n)?N.newValue({integerValue:n.toString()}):N.mr()}}class mx{constructor(e){this.expr=e}evaluate(e,n){oe(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let r=!1;const i=Be(this.expr.params[0]).evaluate(e,n);switch(i.type){case"TIMESTAMP":break;case"NULL":r=!0;break;default:return N.mr()}const s=Be(this.expr.params[1]).evaluate(e,n);let o;switch(s.type){case"STRING":if(o=function(D){switch(D){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}}(s.value.stringValue),o===void 0)return N.mr();break;case"NULL":r=!0;break;default:return N.mr()}const l=Be(this.expr.params[2]).evaluate(e,n);switch(l.type){case"INT":break;case"NULL":r=!0;break;default:return N.mr()}if(r)return N.gr();const u=BigInt(l.value.integerValue);let B;try{switch(o){case"microsecond":B=u;break;case"millisecond":B=u*BigInt(1e3);break;case"second":B=u*BigInt(1e6);break;case"minute":B=u*BigInt(6e7);break;case"hour":B=u*BigInt(36e8);break;case"day":B=u*BigInt(864e8);break;default:return N.mr()}if(o!=="microsecond"&&u!==BigInt(0)&&B/u!==BigInt(this.Lr(o)))return N.mr()}catch(x){return Sn(`Error during timestamp arithmetic: ${x}`),N.mr()}const h=ip(i.value.timestampValue);if(!_a(h.seconds,h.nanoseconds))return N.mr();const p=Ep(h),g=this.Br(p,B);if(!Cp(g))return N.mr();const m=Number(g/Ur),v=g%Ur,F=Number((v<0?v+Ur:v)*BigInt(1e3)),j=v<0?m-1:m;return _a(j,F)?N.newValue({timestampValue:{seconds:j,nanos:F}}):N.mr()}Lr(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}}class AI extends mx{Br(e,n){return e+n}}class NI extends mx{Br(e,n){return e-n}}function Ta(t){if((t=dx(t))instanceof Ma)return`fld(${t.fieldName})`;if(t instanceof Hs)return`cst(${function(n){return n===null?"null":typeof n=="number"?n.toString():typeof n=="string"?`"${n}"`:n instanceof lt?`ref(${n.path})`:n instanceof Kt?`vec(${JSON.stringify(n)})`:JSON.stringify(n)}(t.value)})`;if(t instanceof G)return`fn(${t.name},[${t.params.map(Ta).join(",")}])`;if(t.expressionType==="ListOfExpressions")return`list([${t.cr.map(Ta).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(t,null,2)}`)}function RI(t){if(t instanceof ux)return`${t._name}(${Sl(t.fields)})`;if(t instanceof Bx){let e=`${t._name}(${Sl(t.accumulators)})`;return t.groups.size>0&&(e+=`grouping(${Sl(t.groups)})`),e}if(t instanceof hx)return`${t._name}(${Sl(t.groups)})`;if(t instanceof du)return`${t._name}(${t.hr})`;if(t instanceof pu)return`${t._name}(${t.collectionId})`;if(t instanceof up)return`${t._name}()`;if(t instanceof Bp)return`${t._name}(${t.Tr.sort()})`;if(t instanceof hp)return`${t._name}(${Ta(t.condition)})`;if(t instanceof Da)return`${t._name}(${t.limit})`;if(t instanceof dp)return`${t._name}(${function(n){return n.map(r=>`${Ta(r.expr)}${r.direction}`).join(",")}(t.orderings)})`;throw new Error(`Unrecognized stage ${t._name}`)}function Sl(t){return`${Array.from(t.entries()).sort().map(([e,n])=>`${e}=${Ta(n)}`).join(",")}`}function rr(t){return t.stages.map(e=>RI(e)).join("|")}function Cx(t,e){return rr(t)===rr(e)}function ot(t){return t instanceof Gt}function iC(t){return ot(t)?rr(t):Mo(t)}function Ex(t){return ot(t)?rr(t):function(n){return`${Fy(Gn(n))}|lt:${n.limitType}`}(t)}function mu(t,e){return t instanceof Gt&&e instanceof Gt?Cx(t,e):!(t instanceof Gt&&!(e instanceof Gt)||!(t instanceof Gt)&&e instanceof Gt)&&Q_(t,e)}function yx(t){return pi(t)?rr(t):Fy(t)}function xx(t,e){return t instanceof Gt&&e instanceof Gt?Cx(t,e):!(t instanceof Gt&&!(e instanceof Gt)||!(t instanceof Gt)&&e instanceof Gt)&&Ay(t,e)}/**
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
 */class kI{constructor(e,n,r,i){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&S_(s,e,r[i])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=jo(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=jo(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=Ly();return this.mutations.forEach(i=>{const s=e.get(i.key),o=s.overlayedDocument;let l=this.applyToLocalView(o,s.mutatedFields);l=n.has(i.key)?null:l;const u=xy(o,l);u!==null&&r.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(he.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),ge())}isEqual(e){return this.batchId===e.batchId&&Is(this.mutations,e.mutations,(n,r)=>km(n,r))&&Is(this.baseMutations,e.baseMutations,(n,r)=>km(n,r))}}class vp{constructor(e,n,r,i){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=i}static from(e,n,r){oe(e.mutations.length===r.length,58842,{Ur:e.mutations.length,kr:r.length});let i=function(){return e2}();const s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new vp(e,n,r,i)}}/**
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
 */const vx="";function PI(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=sC(e)),e=LI(t.get(n),e);return sC(e)}function LI(t,e){let n=e;const r=t.length;for(let i=0;i<r;i++){const s=t.charAt(i);switch(s){case"\0":n+="";break;case vx:n+="";break;default:n+=s}}return n}function sC(t){return t+vx+""}/**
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
 */class OI{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class er{constructor(e,n,r,i,s=he.min(),o=he.min(),l=tt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new er(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new er(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new er(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new er(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class jI{constructor(e){this.$r=e}}function VI(t){const e=m2({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?jh(e,e.limit,"L"):e}/**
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
 */class MI{constructor(){this.Zi=new GI}addToCollectionParentIndex(e,n){return this.Zi.add(n),H.resolve()}getCollectionParents(e,n){return H.resolve(this.Zi.getEntries(n))}addFieldIndex(e,n){return H.resolve()}deleteFieldIndex(e,n){return H.resolve()}deleteAllFieldIndexes(e){return H.resolve()}createTargetIndexes(e,n){return H.resolve()}getDocumentsMatchingTarget(e,n){return H.resolve(null)}getIndexType(e,n){return H.resolve(0)}getFieldIndexes(e,n){return H.resolve([])}getNextCollectionGroupToUpdate(e){return H.resolve(null)}getMinOffset(e,n){return H.resolve(Qr.min())}getMinOffsetFromCollectionGroup(e,n){return H.resolve(Qr.min())}updateCollectionGroup(e,n,r){return H.resolve()}updateIndexEntries(e,n){return H.resolve()}}class GI{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n]||new et(Fe.comparator),s=!i.has(r);return this.index[n]=i.add(r),s}has(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n];return i&&i.has(r)}getEntries(e){return(this.index[e]||new et(Fe.comparator)).toArray()}}/**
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
function Dx(t,e){var r;let n=e;for(const i of t.stages)n=UI({serializer:t.serializer,serverTimestampBehavior:(r=t.listenOptions)==null?void 0:r.serverTimestampBehavior},i,n);return n}function Cu(t,e){return Dx(t,[e]).length>0}function HI(t,e){return ot(t)?Cu(t,e):lu(t,e)}function UI(t,e,n){if(e instanceof du)return function(i,s,o){return o.filter(l=>l.isFoundDocument()&&`/${l.key.getCollectionPath().canonicalString()}`===s.hr)}(0,e,n);if(e instanceof hp)return function(i,s,o){return o.filter(l=>{const u=Uo(Be(s.condition).evaluate(i,l));return u!==void 0&&En(u,Wt)})}(t,e,n);if(e instanceof pu)return function(i,s,o){return o.filter(l=>l.isFoundDocument()&&l.key.getCollectionPath().lastSegment()===s.collectionId)}(0,e,n);if(e instanceof up)return function(i,s,o){return o.filter(l=>l.isFoundDocument())}(0,0,n);if(e instanceof Bp)return function(i,s,o){return o.filter(l=>l.isFoundDocument()&&s.Pr.has(l.key.path.toStringWithLeadingSlash()))}(0,e,n);if(e instanceof Da)return function(i,s,o){return o.slice(0,s.limit)}(0,e,n);if(e instanceof dp)return function(i,s,o){const l=s.orderings.map(u=>({Ms:Be(u.expr),direction:u.direction}));return[...o].sort((u,B)=>{for(const{Ms:h,direction:p}of l){const g=Uo(h.evaluate(i,u)),m=Uo(h.evaluate(i,B)),v=Qt(g??As,m??As);if(v!==0)return p==="ascending"?v:-v}return 0})}(t,e,n);throw new Error(`Unknown stage: ${e._name}`)}function zh(t){const e=function(r){for(let i=r.stages.length-1;i>=0;i--){const s=r.stages[i];if(s instanceof dp)return s.orderings}throw new Error("Pipeline must contain at least one Sort stage")}(t);return(n,r)=>{for(const i of e){const s=Uo(Be(i.expr).evaluate({serializer:t.serializer},n)),o=Uo(Be(i.expr).evaluate({serializer:t.serializer},r)),l=Qt(s||As,o||As);if(l!==0)return i.direction==="ascending"?l:-l}return 0}}function bB(t){for(let e=t.stages.length-1;e>=0;e--){const n=t.stages[e];if(n instanceof Da)return{limit:n.limit}}}/**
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
 */class zI{constructor(){this.changes=new ji(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,bt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?H.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class JI{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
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
 */class qI{constructor(e,n,r,i){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,n))).next(i=>(r!==null&&jo(r.mutation,i,bn.empty(),Ie.now()),i))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,ge()).next(()=>r))}getLocalViewOfDocuments(e,n,r=ge()){const i=Ir();return this.populateOverlays(e,i,n).next(()=>this.computeViews(e,n,i,r).next(s=>{let o=Yi();return s.forEach((l,u)=>{o=o.insert(l,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Ir();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,ge()))}populateOverlays(e,n,r){const i=[];return r.forEach(s=>{n.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,l)=>{n.set(o,l)})})}computeViews(e,n,r,i){let s=Ut();const o=Go(),l=function(){return Go()}();return n.forEach((u,B)=>{const h=r.get(B.key);i.has(B.key)&&(h===void 0||h.mutation instanceof Oi)?s=s.insert(B.key,B):h!==void 0?(o.set(B.key,h.mutation.getFieldMask()),jo(h.mutation,B,h.mutation.getFieldMask(),Ie.now())):o.set(B.key,bn.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((B,h)=>o.set(B,h)),n.forEach((B,h)=>l.set(B,new JI(h,o.get(B)??null))),l))}recalculateAndSaveOverlays(e,n){const r=Go();let i=new He((o,l)=>o-l),s=ge();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const l of o)l.keys().forEach(u=>{const B=n.get(u);if(B===null)return;let h=r.get(u)||bn.empty();h=l.applyToLocalView(B,h),r.set(u,h);const p=(i.get(l.batchId)||ge()).add(u);i=i.insert(l.batchId,p)})}).next(()=>{const o=[],l=i.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),B=u.key,h=u.value,p=Ly();h.forEach(g=>{if(!s.has(g)){const m=xy(n.get(g),r.get(g));m!==null&&p.set(g,m),s=s.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,B,p))}return H.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,i){return ot(n)?this.getDocumentsMatchingPipeline(e,n,r,i):q_(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):K_(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,i):this.getDocumentsMatchingCollectionQuery(e,n,r,i)}getNextDocuments(e,n,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,i).next(s=>{const o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,i-s.size):H.resolve(Ir());let l=Ca,u=s;return o.next(B=>H.forEach(B,(h,p)=>(l<p.largestBatchId&&(l=p.largestBatchId),s.get(h)?H.resolve():this.remoteDocumentCache.getEntry(e,h).next(g=>{u=u.insert(h,g)}))).next(()=>this.populateOverlays(e,B,s)).next(()=>this.computeViews(e,u,B,ge())).next(h=>({batchId:l,changes:Py(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ue(n)).next(r=>{let i=Yi();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,n,r,i){const s=n.collectionGroup;let o=Yi();return this.indexManager.getCollectionParents(e,s).next(l=>H.forEach(l,u=>{const B=function(p,g){return new au(g,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)}(n,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,B,r,i).next(h=>{h.forEach((p,g)=>{o=o.insert(p,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,s,i))).next(o=>this.retrieveMatchingLocalDocuments(s,o,l=>lu(n,l)))}getDocumentsMatchingPipeline(e,n,r,i){if(Hr(n)==="collection_group"){const s=fp(n);let o=Yi();return this.indexManager.getCollectionParents(e,s).next(l=>H.forEach(l,u=>{const B=function(p,g){const m=p.stages.map(v=>v instanceof pu?new du(g.canonicalString(),{}):v);return new Gt(p.serializer,m)}(n,u.child(s));return this.getDocumentsMatchingPipeline(e,B,r,i).next(h=>{h.forEach((p,g)=>{o=o.insert(p,g)})})}).next(()=>o))}{let s;return this.getOverlaysForPipeline(e,n,r.largestBatchId).next(o=>{switch(s=o,Hr(n)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,s,i);case"documents":let l=ge();for(const u of Uh(n))l=l.add(ue.fromPath(u));return this.remoteDocumentCache.getEntries(e,l);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new ie("invalid-argument",`Invalid pipeline source to execute offline: ${rr(n)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(s,o,l=>Cu(n,l)))}}retrieveMatchingLocalDocuments(e,n,r){e.forEach((s,o)=>{const l=o.getKey();n.get(l)===null&&(n=n.insert(l,bt.newInvalidDocument(l)))});let i=Yi();return n.forEach((s,o)=>{const l=e.get(s);l!==void 0&&jo(l.mutation,o,bn.empty(),Ie.now()),r(o)&&(i=i.insert(s,o))}),i}getOverlaysForPipeline(e,n,r){switch(Hr(n)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Fe.fromString(fu(n)),r);case"collection_group":throw new ie("invalid-argument",`Unexpected collection group pipeline: ${rr(n)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Uh(n).map(i=>ue.fromPath(i)));case"database":return this.documentOverlayCache.getAllOverlays(e,r);default:throw new ie("invalid-argument",`Failed to get overlays for pipeline: ${rr(n)}`)}}}/**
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
 */class KI{constructor(e){this.serializer=e,this.Qs=new Map,this.Ws=new Map}getBundleMetadata(e,n){return H.resolve(this.Qs.get(n))}saveBundleMetadata(e,n){return this.Qs.set(n.id,function(i){return{id:i.id,version:i.version,createTime:Hn(i.createTime)}}(n)),H.resolve()}getNamedQuery(e,n){return H.resolve(this.Ws.get(n))}saveNamedQuery(e,n){return this.Ws.set(n.name,function(i){return{name:i.name,query:VI(i.bundledQuery),readTime:Hn(i.readTime)}}(n)),H.resolve()}}/**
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
 */class WI{constructor(){this.overlays=new He(ue.comparator),this.Gs=new Map}getOverlay(e,n){return H.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Ir();return H.forEach(n,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}getAllOverlays(e,n){const r=Ir();return this.overlays.forEach((i,s)=>{s.largestBatchId>n&&r.set(i,s)}),H.resolve(r)}saveOverlays(e,n,r){return r.forEach((i,s)=>{this.Zr(e,n,s)}),H.resolve()}removeOverlaysForBatchId(e,n,r){const i=this.Gs.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.Gs.delete(r)),H.resolve()}getOverlaysForCollection(e,n,r){const i=Ir(),s=n.length+1,o=new ue(n.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,B=u.getKey();if(!n.isPrefixOf(B.path))break;B.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return H.resolve(i)}getOverlaysForCollectionGroup(e,n,r,i){let s=new He((B,h)=>B-h);const o=this.overlays.getIterator();for(;o.hasNext();){const B=o.getNext().value;if(B.getKey().getCollectionGroup()===n&&B.largestBatchId>r){let h=s.get(B.largestBatchId);h===null&&(h=Ir(),s=s.insert(B.largestBatchId,h)),h.set(B.getKey(),B)}}const l=Ir(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((B,h)=>l.set(B,h)),!(l.size()>=i)););return H.resolve(l)}Zr(e,n,r){const i=this.overlays.get(r.key);if(i!==null){const o=this.Gs.get(i.largestBatchId).delete(r.key);this.Gs.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new OI(n,r));let s=this.Gs.get(n);s===void 0&&(s=ge(),this.Gs.set(n,s)),this.Gs.set(n,s.add(r.key))}}/**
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
 */class QI{constructor(){this.sessionToken=tt.EMPTY_BYTE_STRING}getSessionToken(e){return H.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,H.resolve()}}/**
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
 */class Dp{constructor(){this.zs=new et(ut.js),this.Hs=new et(ut.Js)}isEmpty(){return this.zs.isEmpty()}addReference(e,n){const r=new ut(e,n);this.zs=this.zs.add(r),this.Hs=this.Hs.add(r)}Ys(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Zs(new ut(e,n))}Xs(e,n){e.forEach(r=>this.removeReference(r,n))}e_(e){const n=new ue(new Fe([])),r=new ut(n,e),i=new ut(n,e+1),s=[];return this.Hs.forEachInRange([r,i],o=>{this.Zs(o),s.push(o.key)}),s}t_(){this.zs.forEach(e=>this.Zs(e))}Zs(e){this.zs=this.zs.delete(e),this.Hs=this.Hs.delete(e)}n_(e){const n=new ue(new Fe([])),r=new ut(n,e),i=new ut(n,e+1);let s=ge();return this.Hs.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){const n=new ut(e,0),r=this.zs.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class ut{constructor(e,n){this.key=e,this.r_=n}static js(e,n){return ue.comparator(e.key,n.key)||me(e.r_,n.r_)}static Js(e,n){return me(e.r_,n.r_)||ue.comparator(e.key,n.key)}}/**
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
 */class YI{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.Gr=1,this.i_=new et(ut.js)}checkEmpty(e){return H.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,i){const s=this.Gr;this.Gr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new kI(s,n,r,i);this.mutationQueue.push(o);for(const l of i)this.i_=this.i_.add(new ut(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return H.resolve(o)}lookupMutationBatch(e,n){return H.resolve(this.s_(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,i=this.__(r),s=i<0?0:i;return H.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return H.resolve(this.mutationQueue.length===0?$d:this.Gr-1)}getAllMutationBatches(e){return H.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new ut(n,0),i=new ut(n,Number.POSITIVE_INFINITY),s=[];return this.i_.forEachInRange([r,i],o=>{const l=this.s_(o.r_);s.push(l)}),H.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new et(me);return n.forEach(i=>{const s=new ut(i,0),o=new ut(i,Number.POSITIVE_INFINITY);this.i_.forEachInRange([s,o],l=>{r=r.add(l.r_)})}),H.resolve(this.o_(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,i=r.length+1;let s=r;ue.isDocumentKey(s)||(s=s.child(""));const o=new ut(new ue(s),0);let l=new et(me);return this.i_.forEachWhile(u=>{const B=u.key.path;return!!r.isPrefixOf(B)&&(B.length===i&&(l=l.add(u.r_)),!0)},o),H.resolve(this.o_(l))}o_(e){const n=[];return e.forEach(r=>{const i=this.s_(r);i!==null&&n.push(i)}),n}removeMutationBatch(e,n){oe(this.a_(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.i_;return H.forEach(n.mutations,i=>{const s=new ut(i.key,n.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.i_=r})}Hr(e){}containsKey(e,n){const r=new ut(n,0),i=this.i_.firstAfterOrEqual(r);return H.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,H.resolve()}a_(e,n){return this.__(e)}__(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}s_(e){const n=this.__(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class $I{constructor(e){this.u_=e,this.docs=function(){return new He(ue.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,i=this.docs.get(r),s=i?i.size:0,o=this.u_(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return H.resolve(r?r.document.mutableCopy():bt.newInvalidDocument(n))}getEntries(e,n){let r=Ut();return n.forEach(i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():bt.newInvalidDocument(i))}),H.resolve(r)}getAllEntries(e){let n=Ut();return this.docs.forEach((r,i)=>{n=n.insert(r,i.document)}),H.resolve(n)}getDocumentsMatchingQuery(e,n,r,i){let s,o;ot(n)?(s=Fe.fromString(fu(n)),o=h=>Cu(n,h)):(s=n.path,o=h=>lu(n,h));let l=Ut();const u=new ue(s.child("__id-9223372036854775808__")),B=this.docs.getIteratorFrom(u);for(;B.hasNext();){const{key:h,value:{document:p}}=B.getNext();if(!s.isPrefixOf(h.path))break;h.path.length>s.length+1||U_(H_(p),r)<=0||(i.has(p.key)||o(p))&&(l=l.insert(p.key,p.mutableCopy()))}return H.resolve(l)}getAllFromCollectionGroup(e,n,r,i){ce(9500)}c_(e,n){return H.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new XI(this)}getSize(e){return H.resolve(this.size)}}class XI extends zI{constructor(e){super(),this.$s=e}applyChanges(e){const n=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?n.push(this.$s.addEntry(e,i)):this.$s.removeEntry(r)}),H.waitFor(n)}getFromCache(e,n){return this.$s.getEntry(e,n)}getAllFromCache(e,n){return this.$s.getEntries(e,n)}}/**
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
 */class ZI{constructor(e){this.persistence=e,this.l_=new ji(n=>yx(n),xx),this.lastRemoteSnapshotVersion=he.min(),this.highestTargetId=0,this.E_=0,this.h_=new Dp,this.targetCount=0,this.T_=Xr.ws()}forEachTarget(e,n){return this.l_.forEach((r,i)=>n(i)),H.resolve()}getLastRemoteSnapshotVersion(e){return H.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return H.resolve(this.E_)}allocateTargetId(e){return this.highestTargetId=this.T_.next(),H.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.E_&&(this.E_=n),H.resolve()}Ds(e){this.l_.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.T_=new Xr(n),this.highestTargetId=n),e.sequenceNumber>this.E_&&(this.E_=e.sequenceNumber)}addTargetData(e,n){return this.Ds(n),this.targetCount+=1,H.resolve()}updateTargetData(e,n){return this.Ds(n),H.resolve()}removeTargetData(e,n){return this.l_.delete(n.target),this.h_.e_(n.targetId),this.targetCount-=1,H.resolve()}removeTargets(e,n,r){let i=0;const s=[];return this.l_.forEach((o,l)=>{l.sequenceNumber<=n&&r.get(l.targetId)===null&&(this.l_.delete(o),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)}),H.waitFor(s).next(()=>i)}getTargetCount(e){return H.resolve(this.targetCount)}getTargetData(e,n){const r=this.l_.get(n)||null;return H.resolve(r)}addMatchingKeys(e,n,r){return this.h_.Ys(n,r),H.resolve()}removeMatchingKeys(e,n,r){this.h_.Xs(n,r);const i=this.persistence.referenceDelegate,s=[];return i&&n.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),H.waitFor(s)}removeMatchingKeysForTargetId(e,n){return this.h_.e_(n),H.resolve()}getMatchingKeysForTargetId(e,n){const r=this.h_.n_(n);return H.resolve(r)}containsKey(e,n){return H.resolve(this.h_.containsKey(n))}}/**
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
 */class wx{constructor(e,n){this.P_={},this.overlays={},this.I_=new uu(0),this.R_=!1,this.R_=!0,this.A_=new QI,this.referenceDelegate=e(this),this.V_=new ZI(this),this.indexManager=new MI,this.remoteDocumentCache=function(i){return new $I(i)}(r=>this.referenceDelegate.d_(r)),this.serializer=new jI(n),this.f_=new KI(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.R_=!1,Promise.resolve()}get started(){return this.R_}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new WI,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.P_[e.toKey()];return r||(r=new YI(n,this.referenceDelegate),this.P_[e.toKey()]=r),r}getGlobalsCache(){return this.A_}getTargetCache(){return this.V_}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.f_}runTransaction(e,n,r){te("MemoryPersistence","Starting transaction:",e);const i=new eS(this.I_.next());return this.referenceDelegate.m_(),r(i).next(s=>this.referenceDelegate.p_(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}g_(e,n){return H.or(Object.values(this.P_).map(r=>()=>r.containsKey(e,n)))}}class eS extends z2{constructor(e){super(),this.currentSequenceNumber=e}}class wp{constructor(e){this.persistence=e,this.y_=new Dp,this.w_=null}static b_(e){return new wp(e)}get S_(){if(this.w_)return this.w_;throw ce(60996)}addReference(e,n,r){return this.y_.addReference(r,n),this.S_.delete(r.toString()),H.resolve()}removeReference(e,n,r){return this.y_.removeReference(r,n),this.S_.add(r.toString()),H.resolve()}markPotentiallyOrphaned(e,n){return this.S_.add(n.toString()),H.resolve()}removeTarget(e,n){this.y_.e_(n.targetId).forEach(i=>this.S_.add(i.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(i=>{i.forEach(s=>this.S_.add(s.toString()))}).next(()=>r.removeTargetData(e,n))}m_(){this.w_=new Set}p_(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return H.forEach(this.S_,r=>{const i=ue.fromPath(r);return this.v_(e,i).next(s=>{s||n.removeEntry(i,he.min())})}).next(()=>(this.w_=null,n.apply(e)))}updateLimboDocument(e,n){return this.v_(e,n).next(r=>{r?this.S_.delete(n.toString()):this.S_.add(n.toString())})}d_(e){return 0}v_(e,n){return H.or([()=>H.resolve(this.y_.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.g_(e,n)])}}class Lc{constructor(e,n){this.persistence=e,this.D_=new ji(r=>PI(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=Y2(this,n)}static b_(e,n){return new Lc(e,n)}m_(){}p_(e){return H.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}ir(e){const n=this.Cs(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(i=>r+i))}Cs(e){let n=0;return this.sr(e,r=>{n++}).next(()=>n)}sr(e,n){return H.forEach(this.D_,(r,i)=>this.Os(e,r,i).next(s=>s?H.resolve():n(i)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.c_(e,o=>this.Os(e,o,n).next(l=>{l||(r++,s.removeEntry(o,he.min()))})).next(()=>s.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.D_.set(n,e.currentSequenceNumber),H.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.D_.set(r,e.currentSequenceNumber),H.resolve()}removeReference(e,n,r){return this.D_.set(r,e.currentSequenceNumber),H.resolve()}updateLimboDocument(e,n){return this.D_.set(n,e.currentSequenceNumber),H.resolve()}d_(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=Jl(e.data.value)),n}Os(e,n,r){return H.or([()=>this.persistence.g_(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const i=this.D_.get(n);return H.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class bp{constructor(e,n,r,i){this.targetId=e,this.fromCache=n,this.Vo=r,this.fo=i}static mo(e,n){let r=ge(),i=ge();for(const s of n.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new bp(e,n.fromCache,r,i)}}/**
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
 */function tS(t,e){return ue.comparator(t.key,e.key)}/**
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
 */class nS{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class rS{constructor(){this.po=!1,this.yo=!1,this.wo=100,this.bo=function(){return mw()?8:J2(fw())>0?6:4}()}initialize(e,n){this.So=e,this.indexManager=n,this.po=!0}getDocumentsMatchingQuery(e,n,r,i){const s={result:null};return this.vo(e,n).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.Do(e,n,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;const o=new nS;return this.xo(e,n,o).next(l=>{if(s.result=l,this.yo)return this.Co(e,n,o,l.size)})}).next(()=>s.result)}Co(e,n,r,i){return ot(n)?H.resolve():r.documentReadCount<this.wo?(Wi()<=ve.DEBUG&&te("QueryEngine","SDK will not create cache indexes for query:",Mo(n),"since it only creates cache indexes for collection contains","more than or equal to",this.wo,"documents"),H.resolve()):(Wi()<=ve.DEBUG&&te("QueryEngine","Query:",Mo(n),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.bo*i?(Wi()<=ve.DEBUG&&te("QueryEngine","The SDK decides to create cache indexes for query:",Mo(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Gn(n))):H.resolve())}vo(e,n){if(ot(n))return H.resolve(null);let r=n;if(Mm(r))return H.resolve(null);let i=Gn(r);return this.indexManager.getIndexType(e,i).next(s=>s===0?null:(r.limit!==null&&s===1&&(r=jh(r,null,"F"),i=Gn(r)),this.indexManager.getDocumentsMatchingTarget(e,i).next(o=>{const l=ge(...o);return this.So.getDocuments(e,l).next(u=>this.indexManager.getMinOffset(e,i).next(B=>{const h=this.Fo(r,u);return this.Oo(r,h,l,B.readTime)?this.vo(e,jh(r,null,"F")):this.Mo(e,h,r,B)}))})))}Do(e,n,r,i){return(ot(n)?function(o){for(const l of o.stages){if(l instanceof Da||l instanceof rC)return!1;if(l instanceof hp){if(l.condition instanceof ax&&l.condition._expr.name==="exists"&&l.condition._expr.params[0]instanceof Ma&&l.condition._expr.params[0].fieldName===Ss)continue;return!1}}return!0}(n):Mm(n))||i.isEqual(he.min())?H.resolve(null):this.So.getDocuments(e,r).next(s=>{const o=this.Fo(n,s);return this.Oo(n,o,r,i)?H.resolve(null):(Wi()<=ve.DEBUG&&te("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),iC(n)),this.Mo(e,o,n,G_(i,Ca)).next(l=>l))})}Fo(e,n){let r,i;return ot(e)?(r=new et(tS),i=s=>Cu(e,s)):(r=new et(np(e)),i=s=>lu(e,s)),n.forEach((s,o)=>{i(o)&&(r=r.add(o))}),r}Oo(e,n,r,i){if(ot(e))return function(l){return l.stages.some(u=>u instanceof Da||u instanceof rC)}(e);if(e.limit===null)return!1;if(r.size!==n.size)return!0;const s=e.limitType==="F"?n.last():n.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}xo(e,n,r){return Wi()<=ve.DEBUG&&te("QueryEngine","Using full collection scan to execute query:",iC(n)),this.So.getDocumentsMatchingQuery(e,n,Qr.min(),r)}Mo(e,n,r,i){return this.So.getDocumentsMatchingQuery(e,r,i).next(s=>(n.forEach(o=>{s=s.insert(o.key,o)}),s))}}/**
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
 */const _p="LocalStore",iS=3e8;class sS{constructor(e,n,r,i){this.persistence=e,this.No=n,this.serializer=i,this.Lo=new He(me),this.Bo=new ji(s=>yx(s),xx),this.Uo=new Map,this.ko=e.getRemoteDocumentCache(),this.V_=e.getTargetCache(),this.f_=e.getBundleCache(),this.qo(r)}qo(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new qI(this.ko,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.ko.setIndexManager(this.indexManager),this.No.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Lo))}}function oS(t,e,n,r){return new sS(t,e,n,r)}async function bx(t,e){const n=pe(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let i;return n.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,n.qo(e),n.mutationQueue.getAllMutationBatches(r))).next(s=>{const o=[],l=[];let u=ge();for(const B of i){o.push(B.batchId);for(const h of B.mutations)u=u.add(h.key)}for(const B of s){l.push(B.batchId);for(const h of B.mutations)u=u.add(h.key)}return n.localDocuments.getDocuments(r,u).next(B=>({$o:B,removedBatchIds:o,addedBatchIds:l}))})})}function aS(t,e){const n=pe(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const i=e.batch.keys(),s=n.ko.newChangeBuffer({trackRemovals:!0});return function(l,u,B,h){const p=B.batch,g=p.keys();let m=H.resolve();return g.forEach(v=>{m=m.next(()=>h.getEntry(u,v)).next(F=>{const j=B.docVersions.get(v);oe(j!==null,48541),F.version.compareTo(j)<0&&(p.applyToRemoteDocument(F,B),F.isValidDocument()&&(F.setReadTime(B.commitVersion),h.addEntry(F)))})}),m.next(()=>l.mutationQueue.removeMutationBatch(u,p))}(n,r,e,s).next(()=>s.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(l){let u=ge();for(let B=0;B<l.mutationResults.length;++B)l.mutationResults[B].transformResults.length>0&&(u=u.add(l.batch.mutations[B].key));return u}(e))).next(()=>n.localDocuments.getDocuments(r,i))})}function _x(t){const e=pe(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.V_.getLastRemoteSnapshotVersion(n))}function lS(t,e){const n=pe(t),r=e.snapshotVersion;let i=n.Lo;return n.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{const o=n.ko.newChangeBuffer({trackRemovals:!0});i=n.Lo;const l=[];e.targetChanges.forEach((h,p)=>{const g=i.get(p);if(!g)return;l.push(n.V_.removeMatchingKeys(s,h.removedDocuments,p).next(()=>n.V_.addMatchingKeys(s,h.addedDocuments,p)));let m=g.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(p)!==null?m=m.withResumeToken(tt.EMPTY_BYTE_STRING,he.min()).withLastLimboFreeSnapshotVersion(he.min()):h.resumeToken.approximateByteSize()>0&&(m=m.withResumeToken(h.resumeToken,r)),i=i.insert(p,m),function(F,j,x){return F.resumeToken.approximateByteSize()===0||j.snapshotVersion.toMicroseconds()-F.snapshotVersion.toMicroseconds()>=iS?!0:x.addedDocuments.size+x.modifiedDocuments.size+x.removedDocuments.size>0}(g,m,h)&&l.push(n.V_.updateTargetData(s,m))});let u=Ut(),B=ge();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&l.push(n.persistence.referenceDelegate.updateLimboDocument(s,h))}),l.push(cS(s,o,e.documentUpdates).next(h=>{u=h.Ko,B=h.Qo})),!r.isEqual(he.min())){const h=n.V_.getLastRemoteSnapshotVersion(s).next(p=>n.V_.setTargetsMetadata(s,s.currentSequenceNumber,r));l.push(h)}return H.waitFor(l).next(()=>o.apply(s)).next(()=>n.localDocuments.getLocalViewOfDocuments(s,u,B)).next(()=>u)}).then(s=>(n.Lo=i,s))}function cS(t,e,n){let r=ge(),i=ge();return n.forEach(s=>r=r.add(s)),e.getEntries(t,r).next(s=>{let o=Ut();return n.forEach((l,u)=>{const B=s.get(l);u.isFoundDocument()!==B.isFoundDocument()&&(i=i.add(l)),u.isNoDocument()&&u.version.isEqual(he.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!B.isValidDocument()||u.version.compareTo(B.version)>0||u.version.compareTo(B.version)===0&&B.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):te(_p,"Ignoring outdated watch update for ",l,". Current version:",B.version," Watch version:",u.version)}),{Ko:o,Qo:i}})}function uS(t,e){const n=pe(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=$d),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function BS(t,e){const n=pe(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return n.V_.getTargetData(r,e).next(s=>s?(i=s,H.resolve(i)):n.V_.allocateTargetId(r).next(o=>(i=new er(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.V_.addTargetData(r,i).next(()=>i))))}).then(r=>{const i=n.Lo.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(n.Lo=n.Lo.insert(r.targetId,r),n.Bo.set(e,r.targetId)),r})}async function Jh(t,e,n){const r=pe(t),i=r.Lo.get(e),s=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!Gs(o))throw o;te(_p,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Lo=r.Lo.remove(e),r.Bo.delete(i.target)}function oC(t,e,n){const r=pe(t);let i=he.min(),s=ge();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,B,h){const p=pe(u),g=p.Bo.get(h);return g!==void 0?H.resolve(p.Lo.get(g)):p.V_.getTargetData(B,h)}(r,o,ot(e)?e:Gn(e)).next(l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.V_.getMatchingKeysForTargetId(o,l.targetId).next(u=>{s=u})}).next(()=>r.No.getDocumentsMatchingQuery(o,e,n?i:he.min(),n?s:ge())).next(l=>(hS(r,l),{documents:l,Wo:s})))}function hS(t,e){e.forEach((n,r)=>{const i=r.key.getCollectionGroup(),s=t.Uo.get(i)||he.min();r.readTime.compareTo(s)>0&&t.Uo.set(i,r.readTime)})}/**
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
 */class dS{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.Yo=0,this.Zo=null,this.Xo=!0}ea(){this.Yo===0&&(this.ta("Unknown"),this.Zo=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Zo=null,this.na("Backend didn't respond within 10 seconds."),this.ta("Offline"),Promise.resolve())))}ra(e){this.state==="Online"?this.ta("Unknown"):(this.Yo++,this.Yo>=1&&(this.ia(),this.na(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ta("Offline")))}set(e){this.ia(),this.Yo=0,e==="Online"&&(this.Xo=!1),this.ta(e)}ta(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}na(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Xo?(cr(n),this.Xo=!1):te("OnlineStateTracker",n)}ia(){this.Zo!==null&&(this.Zo.cancel(),this.Zo=null)}}/**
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
 */const qn="RemoteStore";class pS{constructor(e,n,r,i,s){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.sa=[],this._a=new Map,this.oa=new Map,this.aa=new Map,this.ua=new Xr(1e3),this.ca=new Xr(1001),this.la=new Set,this.Ea=[],this.ha=s,this.ha.Qe(o=>{r.enqueueAndForget(async()=>{Mi(this)&&(te(qn,"Restarting streams for network reachability change."),await async function(u){const B=pe(u);B.la.add(4),await Ha(B),B.Ta.set("Unknown"),B.la.delete(4),await Eu(B)}(this))})}),this.Ta=new dS(r,i)}}async function Eu(t){if(Mi(t))for(const e of t.Ea)await e(!0)}async function Ha(t){for(const e of t.Ea)await e(!1)}function qh(t,e){return t.oa.get(e)||void 0}function Tx(t,e){const n=pe(t),r=qh(n,e.targetId);if(r!==void 0&&n._a.has(r))return;const i=function(l,u){const B=qh(l,u);B!==void 0&&l.aa.delete(B);const h=function(g,m){return m%2!=0?g.ca.next():g.ua.next()}(l,u);return l.oa.set(u,h),l.aa.set(h,u),h}(n,e.targetId);te(qn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,i);const s=new er(e.target,i,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);n._a.set(i,s),Fp(n)?Sp(n):Js(n).Yt()&&Ip(n,s)}function Tp(t,e){const n=pe(t),r=Js(n),i=qh(n,e);te(qn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,i),n._a.delete(i),n.oa.delete(e),n.aa.delete(i),r.Yt()&&Ix(n,i),n._a.size===0&&(r.Yt()?r.en():Mi(n)&&n.Ta.set("Unknown"))}function Ip(t,e){if(t.Pa.J(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(he.min())>0){const n=t.aa.get(e.targetId);if(n===void 0)return void te(qn,"SDK target ID not found for remote ID: "+e.targetId);const r=t.remoteSyncer.getRemoteKeysForTarget(n).size;e=e.withExpectedCount(r)}Js(t).Pn(e)}function Ix(t,e){t.Pa.J(e),Js(t).In(e)}function Sp(t){t.Pa=new o2({getRemoteKeysForTarget:e=>{const n=t.aa.get(e);return n!==void 0?t.remoteSyncer.getRemoteKeysForTarget(n):ge()},ye:e=>t._a.get(e)||null,Ve:()=>t.datastore.serializer.databaseId}),Js(t).start(),t.Ta.ea()}function Fp(t){return Mi(t)&&!Js(t).Jt()&&t._a.size>0}function Mi(t){return pe(t).la.size===0}function Sx(t){t.Pa=void 0}async function fS(t){t.Ta.set("Online")}async function gS(t){t._a.forEach((e,n)=>{Ip(t,e)})}async function mS(t,e){Sx(t),Fp(t)?(t.Ta.ra(e),Sp(t)):t.Ta.set("Unknown")}async function CS(t,e,n){if(t.Ta.set("Online"),e instanceof jy&&e.state===2&&e.cause)try{await async function(i,s){const o=s.cause;for(const l of s.targetIds){if(i._a.has(l)){const u=i.aa.get(l);u!==void 0&&(await i.remoteSyncer.rejectListen(u,o),i.oa.delete(u),i.aa.delete(l)),i._a.delete(l)}i.Pa.removeTarget(l)}}(t,e)}catch(r){te(qn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Oc(t,r)}else if(e instanceof Kl?t.Pa._e(e):e instanceof Oy?t.Pa.he(e):t.Pa.ue(e),!n.isEqual(he.min()))try{const r=await _x(t.localStore);n.compareTo(r)>=0&&await function(s,o){const l=s.Pa.fe(o);l.targetChanges.forEach((B,h)=>{if(B.resumeToken.approximateByteSize()>0){const p=s._a.get(h);p&&s._a.set(h,p.withResumeToken(B.resumeToken,o))}}),l.targetMismatches.forEach((B,h)=>{const p=s._a.get(B);if(!p)return;s._a.set(B,p.withResumeToken(tt.EMPTY_BYTE_STRING,p.snapshotVersion)),Ix(s,B);const g=new er(p.target,B,h,p.sequenceNumber);Ip(s,g)});const u=function(h,p){const g=new Map;p.targetChanges.forEach((v,F)=>{const j=h.aa.get(F);j!==void 0&&g.set(j,v)});let m=new He(me);return p.targetMismatches.forEach((v,F)=>{const j=h.aa.get(v);j!==void 0&&(m=m.insert(j,F))}),new ja(p.snapshotVersion,g,m,p.documentUpdates,p.augmentedDocumentUpdates,p.resolvedLimboDocuments)}(s,l);return s.remoteSyncer.applyRemoteEvent(u)}(t,n)}catch(r){te(qn,"Failed to raise snapshot:",r),await Oc(t,r)}}async function Oc(t,e,n){if(!Gs(e))throw e;t.la.add(1),await Ha(t),t.Ta.set("Offline"),n||(n=()=>_x(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{te(qn,"Retrying IndexedDB access"),await n(),t.la.delete(1),await Eu(t)})}function Fx(t,e){return e().catch(n=>Oc(t,n,e))}async function yu(t){const e=pe(t),n=Zr(e);let r=e.sa.length>0?e.sa[e.sa.length-1].batchId:$d;for(;ES(e);)try{const i=await uS(e.localStore,r);if(i===null){e.sa.length===0&&n.en();break}r=i.batchId,yS(e,i)}catch(i){await Oc(e,i)}Ax(e)&&Nx(e)}function ES(t){return Mi(t)&&t.sa.length<10}function yS(t,e){t.sa.push(e);const n=Zr(t);n.Yt()&&n.Rn&&n.An(e.mutations)}function Ax(t){return Mi(t)&&!Zr(t).Jt()&&t.sa.length>0}function Nx(t){Zr(t).start()}async function xS(t){Zr(t).fn()}async function vS(t){const e=Zr(t);for(const n of t.sa)e.An(n.mutations)}async function DS(t,e,n){const r=t.sa.shift(),i=vp.from(r,e,n);await Fx(t,()=>t.remoteSyncer.applySuccessfulWrite(i)),await yu(t)}async function wS(t,e){e&&Zr(t).Rn&&await async function(r,i){if(function(o){return X_(o)&&o!==z.ABORTED}(i.code)){const s=r.sa.shift();Zr(r).Xt(),await Fx(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await yu(r)}}(t,e),Ax(t)&&Nx(t)}async function aC(t,e){const n=pe(t);n.asyncQueue.verifyOperationInProgress(),te(qn,"RemoteStore received new credentials");const r=Mi(n);n.la.add(3),await Ha(n),r&&n.Ta.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.la.delete(3),await Eu(n)}async function bS(t,e){const n=pe(t);e?(n.la.delete(2),await Eu(n)):e||(n.la.add(2),await Ha(n),n.Ta.set("Unknown"))}function Js(t){return t.Ia||(t.Ia=function(n,r,i){const s=pe(n);return s.pn(),new L2(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{ct:fS.bind(null,t),Et:gS.bind(null,t),Tt:mS.bind(null,t),Tn:CS.bind(null,t)}),t.Ea.push(async e=>{e?(t.Ia.Xt(),Fp(t)?Sp(t):t.Ta.set("Unknown")):(await t.Ia.stop(),Sx(t))})),t.Ia}function Zr(t){return t.Ra||(t.Ra=function(n,r,i){const s=pe(n);return s.pn(),new O2(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{ct:()=>Promise.resolve(),Et:xS.bind(null,t),Tt:wS.bind(null,t),Vn:vS.bind(null,t),dn:DS.bind(null,t)}),t.Ea.push(async e=>{e?(t.Ra.Xt(),await yu(t)):(await t.Ra.stop(),t.sa.length>0&&(te(qn,`Stopping write stream with ${t.sa.length} pending writes`),t.sa=[]))})),t.Ra}/**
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
 */class _S{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Aa(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Aa(this.observer.error,e):cr("Uncaught Error in snapshot listener:",e.toString()))}Va(){this.muted=!0}Aa(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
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
 */class Ap{constructor(e,n,r,i,s){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new wi,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,i,s){const o=Date.now()+r,l=new Ap(e,n,o,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new ie(z.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Np(t,e){if(cr("AsyncQueue",`${e}: ${t}`),Gs(t))return new ie(z.UNAVAILABLE,`${e}: ${t}`);throw t}class lC{constructor(){this.activeTargetIds=r2()}Ba(e){this.activeTargetIds=this.activeTargetIds.add(e)}Ua(e){this.activeTargetIds=this.activeTargetIds.delete(e)}La(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class TS{constructor(){this.fu=new lC,this.mu={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.fu.Ba(e),this.mu[e]||"not-current"}updateQueryState(e,n,r){this.mu[e]=n}removeLocalQueryTarget(e){this.fu.Ua(e)}isLocalQueryTarget(e){return this.fu.activeTargetIds.has(e)}clearQueryState(e){delete this.mu[e]}getAllActiveQueryTargets(){return this.fu.activeTargetIds}isActiveQueryTarget(e){return this.fu.activeTargetIds.has(e)}start(){return this.fu=new lC,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}function _B(){return typeof document<"u"?document:null}/**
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
 */class bi{static emptySet(e){return new bi(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ue.comparator(n.key,r.key):(n,r)=>ue.comparator(n.key,r.key),this.keyedMap=Yi(),this.sortedSet=new He(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof bi)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new bi;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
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
 */class cC{constructor(){this.pu=new He(ue.comparator)}track(e){const n=e.doc.key,r=this.pu.get(n);r?e.type!==0&&r.type===3?this.pu=this.pu.insert(n,e):e.type===3&&r.type!==1?this.pu=this.pu.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.pu=this.pu.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.pu=this.pu.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.pu=this.pu.remove(n):e.type===1&&r.type===2?this.pu=this.pu.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.pu=this.pu.insert(n,{type:2,doc:e.doc}):ce(63341,{we:e,gu:r}):this.pu=this.pu.insert(n,e)}yu(){const e=[];return this.pu.inorderTraversal((n,r)=>{e.push(r)}),e}}class ks{constructor(e,n,r,i,s,o,l,u,B){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=B}static fromInitialDocuments(e,n,r,i,s){const o=[];return n.forEach(l=>{o.push({type:0,doc:l})}),new ks(e,n,bi.emptySet(n),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&mu(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let i=0;i<n.length;i++)if(n[i].type!==r[i].type||!n[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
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
 */class IS{constructor(){this.wu=void 0,this.bu=[]}Su(){return this.bu.some(e=>e.vu())}}class SS{constructor(){this.queries=uC(),this.onlineState="Unknown",this.Du=new Set}terminate(){(function(n,r){const i=pe(n),s=i.queries;i.queries=uC(),s.forEach((o,l)=>{for(const u of l.bu)u.onError(r)})})(this,new ie(z.ABORTED,"Firestore shutting down"))}}function uC(){return new ji(t=>Ex(t),mu)}async function FS(t,e){const n=pe(t);let r=3;const i=e.query;let s=n.queries.get(i);s?!s.Su()&&e.vu()&&(r=2):(s=new IS,r=e.vu()?0:1);try{switch(r){case 0:s.wu=await n.onListen(i,!0);break;case 1:s.wu=await n.onListen(i,!1);break;case 2:await n.onFirstRemoteStoreListen(i)}}catch(o){const l=Np(o,`Initialization of query '${ot(e.query)?rr(e.query):Mo(e.query)}' failed`);return void e.onError(l)}n.queries.set(i,s),s.bu.push(e),e.xu(n.onlineState),s.wu&&e.Cu(s.wu)&&Rp(n)}async function AS(t,e){const n=pe(t),r=e.query;let i=3;const s=n.queries.get(r);if(s){const o=s.bu.indexOf(e);o>=0&&(s.bu.splice(o,1),s.bu.length===0?i=e.vu()?0:1:!s.Su()&&e.vu()&&(i=2))}switch(i){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function NS(t,e){const n=pe(t);let r=!1;for(const i of e){const s=i.query,o=n.queries.get(s);if(o){for(const l of o.bu)l.Cu(i)&&(r=!0);o.wu=i}}r&&Rp(n)}function RS(t,e,n){const r=pe(t),i=r.queries.get(e);if(i)for(const s of i.bu)s.onError(n);r.queries.delete(e)}function Rp(t){t.Du.forEach(e=>{e.next()})}var Kh;(function(t){t.Default="default",t.Cache="cache"})(Kh||(Kh={}));class kS{constructor(e,n,r){this.query=e,this.Fu=n,this.Ou=!1,this.Mu=null,this.onlineState="Unknown",this.options=r||{}}Cu(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new ks(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Ou?this.Nu(e)&&(this.Fu.next(e),n=!0):this.Lu(e,this.onlineState)&&(this.Bu(e),n=!0),this.Mu=e,n}onError(e){this.Fu.error(e)}xu(e){this.onlineState=e;let n=!1;return this.Mu&&!this.Ou&&this.Lu(this.Mu,e)&&(this.Bu(this.Mu),n=!0),n}Lu(e,n){if(!e.fromCache||!this.vu())return!0;const r=n!=="Offline";return(!this.options.waitForSyncWhenOnline||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Nu(e){if(e.docChanges.length>0)return!0;const n=this.Mu&&this.Mu.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}Bu(e){e=ks.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Ou=!0,this.Fu.next(e)}vu(){return this.options.source!==Kh.Cache}}/**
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
 */class Rx{constructor(e){this.key=e}}class kx{constructor(e){this.key=e}}class PS{constructor(e,n){this.query=e,this.zu=n,this.ju=null,this.hasCachedResults=!1,this.current=!1,this.Hu=ge(),this.mutatedKeys=ge(),this.Ju=ot(e)?zh(e):np(e),this.Yu=new bi(this.Ju)}get Zu(){return this.zu}Xu(e,n){const r=n?n.ec:new cC,i=n?n.Yu:this.Yu;let s=n?n.mutatedKeys:this.mutatedKeys,o=i,l=!1;const[u,B]=this.tc(this.query,i);e.inorderTraversal((p,g)=>{const m=i.get(p),v=HI(this.query,g)?g:null,F=!!m&&this.mutatedKeys.has(m.key),j=!!v&&(v.hasLocalMutations||this.mutatedKeys.has(v.key)&&v.hasCommittedMutations);let x=!1;m&&v?m.data.isEqual(v.data)?F!==j&&(r.track({type:3,doc:v}),x=!0):this.nc(m,v)||(r.track({type:2,doc:v}),x=!0,(u&&this.Ju(v,u)>0||B&&this.Ju(v,B)<0)&&(l=!0)):!m&&v?(r.track({type:0,doc:v}),x=!0):m&&!v&&(r.track({type:1,doc:m}),x=!0,(u||B)&&(l=!0)),x&&(v?(o=o.add(v),s=j?s.add(p):s.delete(p)):(o=o.delete(p),s=s.delete(p)))});const h=this.rc(this.query);if(h)if(ot(this.query)){const p=[];o.forEach(v=>p.push(v));const g=Dx(this.query,p);let m=new bi(zh(this.query));for(const v of g)m=m.add(v);o.forEach(v=>{m.has(v.key)||(s=s.delete(v.key),r.track({type:1,doc:v}))}),o=m}else{const p=this.sc(this.query);for(;o.size>h;){const g=p==="F"?o.last():o.first();o=o.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}}return{Yu:o,ec:r,Oo:l,mutatedKeys:s}}rc(e){var n;return ot(e)?(n=bB(e))==null?void 0:n.limit:e.limit||void 0}sc(e){if(ot(e)){const n=bB(e);return n&&n.limit<0?"L":"F"}return e.limitType}tc(e,n){var r;if(ot(e)){const i=(r=bB(e))==null?void 0:r.limit;return[n.size===i?n.last():null,null]}return[e.limitType==="F"&&n.size===this.rc(this.query)?n.last():null,e.limitType==="L"&&n.size===this.rc(this.query)?n.first():null]}nc(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,i){const s=this.Yu;this.Yu=e.Yu,this.mutatedKeys=e.mutatedKeys;const o=e.ec.yu();o.sort((h,p)=>function(m,v){const F=j=>{switch(j){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ce(20277,{we:j})}};return F(m)-F(v)}(h.type,p.type)||this.Ju(h.doc,p.doc)),this._c(r),i=i??!1;const l=n&&!i?this.oc():[],u=this.Hu.size===0&&this.current&&!i?1:0,B=u!==this.ju;return this.ju=u,o.length!==0||B?{snapshot:new ks(this.query,e.Yu,s,o,e.mutatedKeys,u===0,B,!1,!!r&&r.resumeToken.approximateByteSize()>0),ac:l}:{ac:l}}xu(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Yu:this.Yu,ec:new cC,mutatedKeys:this.mutatedKeys,Oo:!1},!1)):{ac:[]}}uc(e){return!this.zu.has(e)&&!!this.Yu.has(e)&&!this.Yu.get(e).hasLocalMutations}_c(e){e&&(e.addedDocuments.forEach(n=>this.zu=this.zu.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.zu=this.zu.delete(n)),this.current=e.current)}oc(){if(!this.current)return[];const e=this.Hu;this.Hu=ge(),this.Yu.forEach(r=>{this.uc(r.key)&&(this.Hu=this.Hu.add(r.key))});const n=[];return e.forEach(r=>{this.Hu.has(r)||n.push(new kx(r))}),this.Hu.forEach(r=>{e.has(r)||n.push(new Rx(r))}),n}cc(e){this.zu=e.Wo,this.Hu=ge();const n=this.Xu(e.documents);return this.applyChanges(n,!0)}lc(){return ks.fromInitialDocuments(this.query,this.Yu,this.mutatedKeys,this.ju===0,this.hasCachedResults)}}const kp="SyncEngine";class LS{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class OS{constructor(e){this.key=e,this.Ec=!1}}class jS{constructor(e,n,r,i,s,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hc={},this.Tc=new ji(l=>Ex(l),mu),this.Pc=new Map,this.Ic=new Set,this.Rc=new He(ue.comparator),this.Ac=new Map,this.Vc=new Dp,this.dc={},this.fc=new Map,this.mc=Xr.bs(),this.onlineState="Unknown",this.gc=void 0}get isPrimaryClient(){return this.gc===!0}}async function VS(t,e,n=!0){const r=Mx(t);let i;const s=r.Tc.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lc()):i=await Px(r,e,n,!0),i}async function MS(t,e){const n=Mx(t);await Px(n,e,!0,!1)}async function Px(t,e,n,r){const i=await BS(t.localStore,ot(e)?e:Gn(e)),s=i.targetId,o=t.sharedClientState.addLocalQueryTarget(s,n);let l;return r&&(l=await GS(t,e,s,o==="current",i.resumeToken)),t.isPrimaryClient&&n&&Tx(t.remoteStore,i),l}async function GS(t,e,n,r,i){t.yc=(p,g,m)=>async function(F,j,x,D){let A=j.view.Xu(x);A.Oo&&(A=await oC(F.localStore,j.query,!1).then(({documents:b})=>j.view.Xu(b,A)));const O=D&&D.targetChanges.get(j.targetId),K=D&&D.targetMismatches.get(j.targetId)!=null,Y=j.view.applyChanges(A,F.isPrimaryClient,O,K);return hC(F,j.targetId,Y.ac),Y.snapshot}(t,p,g,m);const s=await oC(t.localStore,e,!0),o=new PS(e,s.Wo),l=o.Xu(s.documents),u=Va.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",i),B=o.applyChanges(l,t.isPrimaryClient,u);hC(t,n,B.ac);const h=new LS(e,n,o);return t.Tc.set(e,h),t.Pc.has(n)?t.Pc.get(n).push(e):t.Pc.set(n,[e]),B.snapshot}async function HS(t,e,n){const r=pe(t),i=r.Tc.get(e),s=r.Pc.get(i.targetId);if(s.length>1)return r.Pc.set(i.targetId,s.filter(o=>!mu(o,e))),void r.Tc.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Jh(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),n&&Tp(r.remoteStore,i.targetId),Wh(r,i.targetId)}).catch(Ms)):(Wh(r,i.targetId),await Jh(r.localStore,i.targetId,!0))}async function US(t,e){const n=pe(t),r=n.Tc.get(e),i=n.Pc.get(r.targetId);n.isPrimaryClient&&i.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),Tp(n.remoteStore,r.targetId))}async function zS(t,e,n){const r=$S(t);try{const i=await function(o,l){const u=pe(o),B=Ie.now(),h=l.reduce((m,v)=>m.add(v.key),ge());let p,g;return u.persistence.runTransaction("Locally write mutations","readwrite",m=>{let v=Ut(),F=ge();return u.ko.getEntries(m,h).next(j=>{v=j,v.forEach((x,D)=>{D.isValidDocument()||(F=F.add(x))})}).next(()=>u.localDocuments.getOverlayedDocuments(m,v)).next(j=>{p=j;const x=[];for(const D of l){const A=F_(D,p.get(D.key).overlayedDocument);A!=null&&x.push(new Oi(D.key,A,gy(A.value.mapValue),nr.exists(!0)))}return u.mutationQueue.addMutationBatch(m,B,x,l)}).next(j=>{g=j;const x=j.applyToLocalDocumentSet(p,F);return u.documentOverlayCache.saveOverlays(m,j.batchId,x)})}).then(()=>({batchId:g.batchId,changes:Py(p)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,l,u){let B=o.dc[o.currentUser.toKey()];B||(B=new He(me)),B=B.insert(l,u),o.dc[o.currentUser.toKey()]=B}(r,i.batchId,n),await Ua(r,i.changes),await yu(r.remoteStore)}catch(i){const s=Np(i,"Failed to persist write");n.reject(s)}}async function Lx(t,e){const n=pe(t);try{const r=await lS(n.localStore,e);e.targetChanges.forEach((i,s)=>{const o=n.Ac.get(s);o&&(oe(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.Ec=!0:i.modifiedDocuments.size>0?oe(o.Ec,14607):i.removedDocuments.size>0&&(oe(o.Ec,42227),o.Ec=!1))}),await Ua(n,r,e)}catch(r){await Ms(r)}}function BC(t,e,n){const r=pe(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const i=[];r.Tc.forEach((s,o)=>{const l=o.view.xu(e);l.snapshot&&i.push(l.snapshot)}),function(o,l){const u=pe(o);u.onlineState=l;let B=!1;u.queries.forEach((h,p)=>{for(const g of p.bu)g.xu(l)&&(B=!0)}),B&&Rp(u)}(r.eventManager,e),i.length&&r.hc.Tn(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function JS(t,e,n){const r=pe(t);r.sharedClientState.updateQueryState(e,"rejected",n);const i=r.Ac.get(e),s=i&&i.key;if(s){let o=new He(ue.comparator);o=o.insert(s,bt.newNoDocument(s,he.min()));const l=ge().add(s),u=new ja(he.min(),new Map,new He(me),o,Ut(),l);await Lx(r,u),r.Rc=r.Rc.remove(s),r.Ac.delete(e),Pp(r)}else await Jh(r.localStore,e,!1).then(()=>Wh(r,e,n)).catch(Ms)}async function qS(t,e){const n=pe(t),r=e.batch.batchId;try{const i=await aS(n.localStore,e);jx(n,r,null),Ox(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ua(n,i)}catch(i){await Ms(i)}}async function KS(t,e,n){const r=pe(t);try{const i=await function(o,l){const u=pe(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",B=>{let h;return u.mutationQueue.lookupMutationBatch(B,l).next(p=>(oe(p!==null,37113),h=p.keys(),u.mutationQueue.removeMutationBatch(B,p))).next(()=>u.mutationQueue.performConsistencyCheck(B)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(B,h,l)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(B,h)).next(()=>u.localDocuments.getDocuments(B,h))})}(r.localStore,e);jx(r,e,n),Ox(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Ua(r,i)}catch(i){await Ms(i)}}function Ox(t,e){(t.fc.get(e)||[]).forEach(n=>{n.resolve()}),t.fc.delete(e)}function jx(t,e,n){const r=pe(t);let i=r.dc[r.currentUser.toKey()];if(i){const s=i.get(e);s&&(n?s.reject(n):s.resolve(),i=i.remove(e)),r.dc[r.currentUser.toKey()]=i}}function Wh(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Pc.get(e))t.Tc.delete(r),n&&t.hc.wc(r,n);t.Pc.delete(e),t.isPrimaryClient&&t.Vc.e_(e).forEach(r=>{t.Vc.containsKey(r)||Vx(t,r)})}function Vx(t,e){t.Ic.delete(e.path.canonicalString());const n=t.Rc.get(e);n!==null&&(Tp(t.remoteStore,n),t.Rc=t.Rc.remove(e),t.Ac.delete(n),Pp(t))}function hC(t,e,n){for(const r of n)r instanceof Rx?(t.Vc.addReference(r.key,e),WS(t,r)):r instanceof kx?(te(kp,"Document no longer in limbo: "+r.key),t.Vc.removeReference(r.key,e),t.Vc.containsKey(r.key)||Vx(t,r.key)):ce(19791,{bc:r})}function WS(t,e){const n=e.key,r=n.path.canonicalString();t.Rc.get(n)||t.Ic.has(r)||(te(kp,"New document in limbo: "+n),t.Ic.add(r),Pp(t))}function Pp(t){for(;t.Ic.size>0&&t.Rc.size<t.maxConcurrentLimboResolutions;){const e=t.Ic.values().next().value;t.Ic.delete(e);const n=new ue(Fe.fromString(e)),r=t.mc.next();t.Ac.set(r,new OS(n)),t.Rc=t.Rc.insert(n,r),Tx(t.remoteStore,new er(Gn(tp(n.path)),r,"TargetPurposeLimboResolution",uu.wn))}}async function Ua(t,e,n){const r=pe(t),i=[],s=[],o=[];r.Tc.isEmpty()||(r.Tc.forEach((l,u)=>{o.push(r.yc(u,e,n).then(B=>{var h;if((B||n)&&r.isPrimaryClient){const p=B?!B.fromCache:(h=n==null?void 0:n.targetChanges.get(u.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(u.targetId,p?"current":"not-current")}if(B){i.push(B);const p=bp.mo(u.targetId,B);s.push(p)}}))}),await Promise.all(o),r.hc.Tn(i),await async function(u,B){const h=pe(u);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",p=>H.forEach(B,g=>H.forEach(g.Vo,m=>h.persistence.referenceDelegate.addReference(p,g.targetId,m)).next(()=>H.forEach(g.fo,m=>h.persistence.referenceDelegate.removeReference(p,g.targetId,m)))))}catch(p){if(!Gs(p))throw p;te(_p,"Failed to update sequence numbers: "+p)}for(const p of B){const g=p.targetId;if(!p.fromCache){const m=h.Lo.get(g),v=m.snapshotVersion,F=m.withLastLimboFreeSnapshotVersion(v);h.Lo=h.Lo.insert(g,F)}}}(r.localStore,s))}async function QS(t,e){const n=pe(t);if(!n.currentUser.isEqual(e)){te(kp,"User change. New user:",e.toKey());const r=await bx(n.localStore,e);n.currentUser=e,function(s,o){s.fc.forEach(l=>{l.forEach(u=>{u.reject(new ie(z.CANCELLED,o))})}),s.fc.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ua(n,r.$o)}}function YS(t,e){const n=pe(t),r=n.Ac.get(e);if(r&&r.Ec)return ge().add(r.key);{let i=ge();const s=n.Pc.get(e);if(!s)return i;for(const o of s??[]){const l=n.Tc.get(o);i=i.unionWith(l.view.Zu)}return i}}function Mx(t){const e=pe(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=Lx.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=YS.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=JS.bind(null,e),e.hc.Tn=NS.bind(null,e.eventManager),e.hc.wc=RS.bind(null,e.eventManager),e}function $S(t){const e=pe(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=qS.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=KS.bind(null,e),e}class jc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=cu(e.databaseInfo.databaseId),this.sharedClientState=this.vc(e),this.persistence=this.Dc(e),await this.persistence.start(),this.localStore=this.xc(e),this.gcScheduler=this.Cc(e,this.localStore),this.indexBackfillerScheduler=this.Fc(e,this.localStore)}Cc(e,n){return null}Fc(e,n){return null}xc(e){return oS(this.persistence,new rS,e.initialUser,this.serializer)}Dc(e){return new wx(wp.b_,this.serializer)}vc(e){return new TS}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}jc.provider={build:()=>new jc};class XS extends jc{constructor(e){super(),this.cacheSizeBytes=e}Cc(e,n){oe(this.persistence.referenceDelegate instanceof Lc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new W2(r,e.asyncQueue,n)}Dc(e){const n=this.cacheSizeBytes!==void 0?Vt.withCacheSize(this.cacheSizeBytes):Vt.DEFAULT;return new wx(r=>Lc.b_(r,n),this.serializer)}}class Qh{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>BC(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=QS.bind(null,this.syncEngine),await bS(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new SS}()}createDatastore(e){const n=cu(e.databaseInfo.databaseId),r=P2(e.databaseInfo);return M2(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,i,s,o,l){return new pS(r,i,s,o,l)}(this.localStore,this.datastore,e.asyncQueue,n=>BC(this.syncEngine,n,0),function(){return Wm.Ye()?new Wm:new A2}())}createSyncEngine(e,n){return function(i,s,o,l,u,B,h){const p=new jS(i,s,o,l,u,B);return h&&(p.gc=!0),p}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(i){const s=pe(i);te(qn,"RemoteStore shutting down."),s.la.add(5),await Ha(s),s.ha.shutdown(),s.Ta.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}Qh.provider={build:()=>new Qh};/**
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
 */const ei="FirestoreClient";class ZS{constructor(e,n,r,i,s){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this._databaseInfo=i,this.user=Dt.UNAUTHENTICATED,this.clientId=Qd.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{te(ei,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(te(ei,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new wi;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Np(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function TB(t,e){t.asyncQueue.verifyOperationInProgress(),te(ei,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async i=>{r.isEqual(i)||(await bx(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function dC(t,e){t.asyncQueue.verifyOperationInProgress();const n=await eF(t);te(ei,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>aC(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,i)=>aC(e.remoteStore,i)),t._onlineComponents=e}async function eF(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){te(ei,"Using user provided OfflineComponentProvider");try{await TB(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(i){return i.name==="FirebaseError"?i.code===z.FAILED_PRECONDITION||i.code===z.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(n))throw n;Sn("Error using user provided cache. Falling back to memory cache: "+n),await TB(t,new jc)}}else te(ei,"Using default OfflineComponentProvider"),await TB(t,new XS(void 0));return t._offlineComponents}async function Gx(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(te(ei,"Using user provided OnlineComponentProvider"),await dC(t,t._uninitializedComponentsProvider._online)):(te(ei,"Using default OnlineComponentProvider"),await dC(t,new Qh))),t._onlineComponents}function tF(t){return Gx(t).then(e=>e.syncEngine)}async function pC(t){const e=await Gx(t),n=e.eventManager;return n.onListen=VS.bind(null,e.syncEngine),n.onUnlisten=HS.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=MS.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=US.bind(null,e.syncEngine),n}function nF(t,e,n,r){const i=new _S(r),s=new kS(e,i,n);return t.asyncQueue.enqueueAndForget(async()=>FS(await pC(t),s)),()=>{i.Va(),t.asyncQueue.enqueueAndForget(async()=>AS(await pC(t),s))}}function rF(t,e){const n=new wi;return t.asyncQueue.enqueueAndForget(async()=>zS(await tF(t),e,n)),n.promise}/**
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
 */let Hx=class{constructor(e,n,r,i,s){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new lt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new iF(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){var e;return((e=this._document)==null?void 0:e.data.clone().value.mapValue.fields)??void 0}get(e){if(this._document){const n=this._document.data.field(hu("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}},iF=class extends Hx{data(){return super.data()}};/**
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
 */class sF{convertValue(e,n="none"){switch(nt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ue(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(Kr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ce(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Li(e,(i,s)=>{r[i]=this.convertValue(s,n)}),r}convertVectorValue(e){var r,i,s;const n=(s=(i=(r=e.fields)==null?void 0:r[da].arrayValue)==null?void 0:i.values)==null?void 0:s.map(o=>Ue(o.doubleValue));return new Kt(n)}convertGeoPoint(e){return new Un(Ue(e.latitude),Ue(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=La(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(Fs(e));default:return null}}convertTimestamp(e){const n=qr(e);return new Ie(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Fe.fromString(e);oe(Jy(r),9688,{name:e});const i=new Ba(r.get(1),r.get(3)),s=new ue(r.popFirst(5));return i.isEqual(n)||cr(`A document reference to ${s} refers to a different database (${i.projectId}/${i.database}), which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),s}}/**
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
 */function oF(t,e,n){let r;return r=t?t.toFirestore(e):e,r}/**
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
 */const fC="AsyncQueue";class gC{constructor(e=Promise.resolve()){this.$c=[],this.Kc=!1,this.Qc=[],this.Wc=null,this.Gc=!1,this.zc=!1,this.jc=[],this.Ht=new $y(this,"async_queue_retry"),this.Hc=()=>{const r=_B();r&&te(fC,"Visibility state changed to "+r.visibilityState),this.Ht.$t()},this.Jc=e;const n=_B();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.Hc)}get isShuttingDown(){return this.Kc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Yc(),this.Zc(e)}enterRestrictedMode(e){if(!this.Kc){this.Kc=!0,this.zc=e||!1;const n=_B();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Hc)}}enqueue(e){if(this.Yc(),this.Kc)return new Promise(()=>{});const n=new wi;return this.Zc(()=>this.Kc&&this.zc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.$c.push(e),this.Xc()))}async Xc(){if(this.$c.length!==0){try{await this.$c[0](),this.$c.shift(),this.Ht.reset()}catch(e){if(!Gs(e))throw e;te(fC,"Operation failed with retryable error: "+e)}this.$c.length>0&&this.Ht.kt(()=>this.Xc())}}Zc(e){const n=this.Jc.then(()=>(this.Gc=!0,e().catch(r=>{throw this.Wc=r,this.Gc=!1,cr("INTERNAL UNHANDLED ERROR: ",mC(r)),r}).then(r=>(this.Gc=!1,r))));return this.Jc=n,n}enqueueAfterDelay(e,n,r){this.Yc(),this.jc.indexOf(e)>-1&&(n=0);const i=Ap.createAndSchedule(this,e,n,r,s=>this.el(s));return this.Qc.push(i),i}Yc(){this.Wc&&ce(47125,{tl:mC(this.Wc)})}verifyOperationInProgress(){}async nl(){let e;do e=this.Jc,await e;while(e!==this.Jc)}rl(e){for(const n of this.Qc)if(n.timerId===e)return!0;return!1}il(e){return this.nl().then(()=>{this.Qc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.Qc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.nl()})}sl(e){this.jc.push(e)}el(e){const n=this.Qc.indexOf(e);this.Qc.splice(n,1)}}function mC(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}class Vc extends ap{constructor(e,n,r,i){super(e,n,r,i),this.type="firestore",this._queue=new gC,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new gC(e),this._firestoreClient=void 0,await e}}}function aF(t,e){const n=typeof t=="object"?t:wb(),r=typeof t=="string"?t:bc,i=Eb(n,"firestore").getImmediate({identifier:r});if(!i._initialized){const s=hw("firestore");s&&$2(i,...s)}return i}function Ux(t){if(t._terminated)throw new ie(z.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||lF(t),t._firestoreClient}function lF(t){var r,i,s,o;const e=t._freezeSettings(),n=H2(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,(i=t._app)==null?void 0:i.options.apiKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((o=e.localCache)!=null&&o._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new ZS(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(u){const B=u==null?void 0:u._online.build();return{_offline:u==null?void 0:u._offline.build(B),_online:B}}(t._componentsProvider))}/**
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
 */class zx extends sF{constructor(e){super(),this.firestore=e}convertBytes(e){return new pn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new lt(this.firestore,null,n)}}class _o{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class _i extends Hx{constructor(e,n,r,i,s,o){super(e,n,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Ql(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(hu("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new ie(z.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=_i._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}_i._jsonSchemaVersion="firestore/documentSnapshot/1.0",_i._jsonSchema={type:Ze("string",_i._jsonSchemaVersion),bundleSource:Ze("string","DocumentSnapshot"),bundleName:Ze("string"),bundle:Ze("string")};class Ql extends _i{data(e={}){return super.data(e)}}class ys{constructor(e,n,r,i){this._firestore=e,this._userDataWriter=n,this._snapshot=i,this.metadata=new _o(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new Ql(this._firestore,this._userDataWriter,r.key,r,new _o(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new ie(z.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(l=>{ot(i._snapshot.query)?zh(i._snapshot.query):np(i.query._query);const u=new Ql(i._firestore,i._userDataWriter,l.doc.key,l.doc,new _o(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(l=>s||l.type!==3).map(l=>{const u=new Ql(i._firestore,i._userDataWriter,l.doc.key,l.doc,new _o(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let B=-1,h=-1;return l.type!==0&&(B=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),h=o.indexOf(l.doc.key)),{type:cF(l.type),doc:u,oldIndex:B,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new ie(z.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=ys._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Qd.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(n.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function cF(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ce(61501,{type:t})}}/**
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
 */function uF(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new ie(z.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}/**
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
 */function CC(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const i=n;for(const s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(t,["next","error","complete"])}function EC(t,e,n){t=Cs(t,lt);const r=Cs(t.firestore,Vc),i=oF(t.converter,e),s=tT(r);return hF(r,[nT(s,"setDoc",t._key,i,t.converter!==null,n).toMutation(t._key,nr.none())])}function BF(t,...e){var B,h,p;t=aa(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||CC(e[r])||(n=e[r++]);const i={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(CC(e[r])){const g=e[r];e[r]=(B=g.next)==null?void 0:B.bind(g),e[r+1]=(h=g.error)==null?void 0:h.bind(g),e[r+2]=(p=g.complete)==null?void 0:p.bind(g)}let s,o,l;if(t instanceof lt)o=Cs(t.firestore,Vc),l=tp(t._key.path),s={next:g=>{e[r]&&e[r](dF(o,t,g))},error:e[r+1],complete:e[r+2]};else{const g=Cs(t,Bu);o=Cs(g.firestore,Vc),l=g._query;const m=new zx(o);s={next:v=>{e[r]&&e[r](new ys(o,m,g,v))},error:e[r+1],complete:e[r+2]},uF(t._query)}const u=Ux(o);return nF(u,l,i,s)}function hF(t,e){const n=Ux(t);return rF(n,e)}function dF(t,e,n){const r=n.docs.get(e._key),i=new zx(t);return new _i(t,i,e._key,r,new _o(n.hasPendingWrites,n.fromCache),e.converter)}const yC="@firebase/firestore",xC="4.17.2";(function(e,n=!0){u_(Db),Dc(new la("firestore",(r,{instanceIdentifier:i,options:s})=>{const o=r.getProvider("app").getImmediate(),l=new Vc(new T2(r.getProvider("auth-internal")),new F2(o,r.getProvider("app-check-internal")),y_(o,i),o);return s={useFetchStreams:n,...s},l._setSettings(s),l},"PUBLIC").setMultipleInstances(!0)),ms(yC,xC,e),ms(yC,xC,"esm2020")})();const pF={apiKey:"AIzaSyDlXBhC0qgiX9S-F8x-JKWwqi1rGUDlTwU",authDomain:"global-assets-48957.firebaseapp.com",projectId:"global-assets-48957",storageBucket:"global-assets-48957.firebasestorage.app",messagingSenderId:"23276983280",appId:"1:23276983280:web:2a579e2d7c7c5466a28335"},fF=qE(pF),vC=aF(fF),Jx="/GBL/assets/GBL-My3HzYoo.png";function gF({openModal:t,setCurrentPage:e,currentLang:n,setCurrentLang:r}){const[i,s]=Z.useState(!1),[o,l]=Z.useState(!1);Z.useEffect(()=>{if(!window.googleTranslateElementInit){window.googleTranslateElementInit=()=>{new window.google.translate.TranslateElement({pageLanguage:"en",includedLanguages:"en,th",autoDisplay:!1},"google_translate_element")};const h=document.createElement("script");h.src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit",h.async=!0,document.body.appendChild(h)}},[]);const u=(h,p)=>{r&&r(p),s(!1);const g=window.location.hostname;document.cookie=`googtrans=/en/${h}; path=/; domain=${g}`,document.cookie=`googtrans=/en/${h}; path=/;`;const m=()=>{const j=document.querySelector(".goog-te-combo");if(j){j.value=h,j.dispatchEvent(new Event("change",{bubbles:!0})),j.dispatchEvent(new Event("input",{bubbles:!0}));const x=document.querySelector("iframe.goog-te-banner-frame");if(x&&x.contentDocument){const D=x.contentDocument.querySelector(".goog-te-combo");D&&(D.value=h,D.dispatchEvent(new Event("change",{bubbles:!0})))}return!0}return!1};m();let v=0;const F=setInterval(()=>{v++,m(),v>=5&&clearInterval(F)},100)},B=(h,p)=>{e&&e(h),l(!1),p?setTimeout(()=>{let g=document.getElementById(p);!g&&p==="projects"&&(g=document.getElementById("projectsCarousel")),g&&g.scrollIntoView({behavior:"smooth",block:"start"})},120):window.scrollTo({top:0,behavior:"smooth"})};return a.jsxs(a.Fragment,{children:[a.jsxs("nav",{className:"nav notranslate",id:"nav",translate:"no",children:[a.jsx("div",{id:"google_translate_element",style:{display:"none"}}),a.jsx("a",{className:"brand",href:"#home",onClick:h=>{h.preventDefault(),B("home","home")},style:{display:"flex",alignItems:"center",marginLeft:"12px"},children:a.jsx("img",{src:Jx,alt:"GLOBAL ASSETS",className:"brand-logo",style:{height:"35px",maxHeight:"none",width:"auto",display:"block",objectFit:"contain",padding:"1px 5px"}})}),a.jsxs("div",{className:"links desktop-links",children:[a.jsx("a",{href:"#about",onClick:h=>{h.preventDefault(),B("home","about")},children:"About"}),a.jsx("a",{href:"#thailand",onClick:h=>{h.preventDefault(),B("thailand")},children:"Thailand Visa"}),a.jsx("a",{href:"#property",onClick:h=>{h.preventDefault(),B("property")},children:"International Real Estate"}),a.jsx("a",{href:"#advisory",onClick:h=>{h.preventDefault(),B("home","advisory")},children:"Residency & Citizenship"}),a.jsx("a",{href:"#events",onClick:h=>{h.preventDefault(),B("events")},children:"Events"})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",flexShrink:0,marginRight:"8px"},children:[a.jsxs("div",{className:"lang-selector desktop-only",children:[a.jsxs("button",{type:"button",className:"lang-btn",onClick:()=>s(!i),style:{padding:"5px 12px",fontSize:"9px"},children:[a.jsx("span",{children:n||"EN"})," ▾"]}),i&&a.jsxs("div",{className:"lang-dropdown show",children:[a.jsx("a",{href:"#en",onClick:h=>{h.preventDefault(),u("en","EN")},children:"English"}),a.jsx("a",{href:"#th",onClick:h=>{h.preventDefault(),u("th","TH")},children:"ไทย"})]})]}),a.jsx("button",{className:"pill-cta",onClick:h=>{h.preventDefault(),B("home","contact")},style:{whiteSpace:"nowrap",padding:"7px 16px",fontSize:"9px",cursor:"pointer"},children:"CONTACT ↗"}),a.jsx("button",{className:`hamburger-btn ${o?"open":""}`,onClick:()=>l(!o),"aria-label":"Toggle Navigation",style:{position:"relative",zIndex:10001},children:a.jsx("span",{style:{display:"block",lineHeight:1},children:o?"✕":"☰"})})]})]}),o&&a.jsxs("div",{className:"mobile-menu-overlay notranslate",translate:"no",onClick:()=>l(!1),children:[a.jsx("button",{onClick:()=>l(!1),style:{position:"absolute",top:"20px",right:"20px",background:"transparent",border:"1px solid rgba(255, 255, 255, 0.3)",color:"#FFFFFF",width:"36px",height:"36px",borderRadius:"50%",fontSize:"18px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:10002},children:"✕"}),a.jsxs("div",{className:"mobile-menu-content",onClick:h=>h.stopPropagation(),children:[a.jsx("a",{href:"#about",onClick:h=>{h.preventDefault(),B("home","about")},children:"About"}),a.jsx("a",{href:"#thailand",onClick:h=>{h.preventDefault(),B("thailand")},children:"Thailand"}),a.jsx("a",{href:"#property",onClick:h=>{h.preventDefault(),B("property")},children:"International & Real Estate"}),a.jsx("a",{href:"#match",onClick:h=>{h.preventDefault(),B("home","match")},children:"Finder"}),a.jsx("a",{href:"#advisory",onClick:h=>{h.preventDefault(),B("home","advisory")},children:"Residency & Citizenship"}),a.jsx("a",{href:"#events",onClick:h=>{h.preventDefault(),B("events")},children:"Events"}),a.jsx("a",{href:"#contact",onClick:h=>{h.preventDefault(),B("home","contact")},children:"Contact"}),a.jsxs("div",{style:{marginTop:"20px",display:"flex",gap:"12px",justifyContent:"center",width:"100%"},children:[a.jsx("button",{onClick:()=>u("en","EN"),style:{padding:"8px 24px",borderRadius:"100px",background:n==="EN"?"#FE6E46":"rgba(255,255,255,0.1)",color:"#FFF",border:"1px solid rgba(255,255,255,0.2)",fontSize:"11px",fontWeight:600,cursor:"pointer"},children:"EN"}),a.jsx("button",{onClick:()=>u("th","TH"),style:{padding:"8px 24px",borderRadius:"100px",background:n==="TH"?"#FE6E46":"rgba(255,255,255,0.1)",color:"#FFF",border:"1px solid rgba(255,255,255,0.2)",fontSize:"11px",fontWeight:600,cursor:"pointer"},children:"TH"})]})]})]}),a.jsx("style",{children:`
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
      `})]})}function mF({setCurrentPage:t}){const e="https://lin.ee/YcqOqt1",n=(r,i)=>{t&&t(r),i?setTimeout(()=>{let s=document.getElementById(i);!s&&(i==="projects"||i==="projectsCarousel")&&(s=document.getElementById("projectsCarousel")||document.getElementById("projects")),s&&s.scrollIntoView({behavior:"smooth",block:"start"})},150):window.scrollTo({top:0,behavior:"smooth"})};return a.jsxs("footer",{className:"gbl-clean-footer",children:[a.jsxs("div",{className:"foot gbl-foot-grid",children:[a.jsxs("div",{className:"gbl-foot-col brand-col",children:[a.jsx("a",{className:"brand notranslate",translate:"no",href:"#home",onClick:r=>{r.preventDefault(),n("home","home")},children:a.jsx("img",{src:Jx,alt:"GLOBAL ASSETS",className:"brand-logo"})}),a.jsx("p",{className:"gbl-foot-desc",children:"General information only. Not legal, tax, financial, immigration or investment advice. Please consult your own professional advisors for advice specific to your situation."})]}),a.jsxs("div",{className:"gbl-foot-col",children:[a.jsx("h4",{className:"gbl-foot-heading notranslate",translate:"no",children:"NAVIGATION"}),a.jsxs("ul",{className:"gbl-foot-list",children:[a.jsx("li",{children:a.jsx("a",{href:"#about",onClick:r=>{r.preventDefault(),n("home","about")},children:"About"})}),a.jsx("li",{children:a.jsx("a",{href:"#thailand",onClick:r=>{r.preventDefault(),n("thailand")},children:"Thailand"})}),a.jsx("li",{children:a.jsx("a",{href:"#property",onClick:r=>{r.preventDefault(),n("property")},children:"International Real Estate"})}),a.jsx("li",{children:a.jsx("a",{href:"#advisory",onClick:r=>{r.preventDefault(),n("home","advisory")},children:"Residency & Citizenship"})}),a.jsx("li",{children:a.jsx("a",{href:"#events",onClick:r=>{r.preventDefault(),n("events")},children:"Events"})}),a.jsx("li",{children:a.jsx("a",{href:"#contact",onClick:r=>{r.preventDefault(),n("home","contact")},style:{color:"#FE6E46",fontWeight:600},children:"Contact ↗︎"})})]})]}),a.jsxs("div",{className:"gbl-foot-col notranslate",translate:"no",children:[a.jsx("h4",{className:"gbl-foot-heading",children:"CONTACT"}),a.jsxs("ul",{className:"gbl-foot-list contact-list",children:[a.jsxs("li",{children:[a.jsx("span",{className:"c-label",children:"Email:"})," ",a.jsx("a",{href:"mailto:hello@gblassets.com",children:"hello@gblassets.com"})]}),a.jsxs("li",{children:[a.jsx("span",{className:"c-label",children:"Tel:"})," ",a.jsx("a",{href:"tel:0882556666",children:"088-255-6666"})]}),a.jsxs("li",{children:[a.jsx("span",{className:"c-label",children:"Website:"})," ",a.jsx("a",{href:"https://www.gblassets.com",target:"_blank",rel:"noopener noreferrer",children:"www.gblassets.com"})]}),a.jsxs("li",{children:[a.jsx("span",{className:"c-label",children:"Line:"})," ",a.jsx("a",{href:e,target:"_blank",rel:"noopener noreferrer",children:"@globalassets"})]}),a.jsxs("li",{children:[a.jsx("span",{className:"c-label",children:"Facebook & Instagram:"})," ",a.jsx("a",{href:"https://www.instagram.com/globalassets.thailand",target:"_blank",rel:"noopener noreferrer",children:"globalassets.thailand"})]})]})]})]}),a.jsx("div",{className:"gbl-foot-bottom notranslate",translate:"no",children:a.jsxs("span",{children:["© ",new Date().getFullYear()," GLOBAL ASSETS. All rights reserved."]})}),a.jsx("style",{children:`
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
      `})]})}function CF(){const[t,e]=Z.useState(!1),[n,r]=Z.useState([{id:1,text:"Welcome. What are you exploring today?",sender:"bot"}]),[i,s]=Z.useState(""),o="https://lin.ee/YcqOqt1",l=()=>{e(h=>!h)},u=()=>{if(!i.trim())return;const h={id:Date.now(),text:i,sender:"user"};r(p=>[...p,h]),s(""),setTimeout(()=>{const p={id:Date.now()+1,text:"Thank you for reaching out. For immediate private advisor access, connect directly with our team on LINE Official.",sender:"bot",isAction:!0};r(g=>[...g,p])},800)},B=h=>{h.key==="Enter"&&u()};return a.jsxs(a.Fragment,{children:[a.jsx("button",{className:"chatBtn",onClick:l,"aria-label":"Toggle Chat",style:{display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:t?a.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),a.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}):a.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}),a.jsxs("div",{className:`chat ${t?"active":""}`,id:"chat",children:[a.jsxs("div",{className:"chatHead",children:[a.jsx("b",{children:"Global Assets Concierge"}),a.jsx("button",{style:{background:"none",border:0,color:"#fff",fontSize:"20px",cursor:"pointer"},onClick:l,children:"×"})]}),a.jsx("div",{className:"msgs",id:"msgs",children:n.map(h=>a.jsxs("div",{className:`msg ${h.sender==="user"?"user-msg":""}`,style:{alignSelf:h.sender==="user"?"flex-end":"flex-start",background:h.sender==="user"?"rgba(255,255,255,0.15)":void 0},children:[h.text,h.isAction&&a.jsx("button",{onClick:()=>window.open(o,"_blank"),style:{display:"block",marginTop:"10px",padding:"8px 14px",background:"#FE6E46",color:"#0F0F2E",border:"none",borderRadius:"100px",fontSize:"11px",fontWeight:"700",cursor:"pointer"},children:"Connect LINE Advisory ↗"})]},h.id))}),a.jsxs("div",{className:"chatInput",children:[a.jsx("input",{id:"ci",value:i,onChange:h=>s(h.target.value),onKeyDown:B,placeholder:"Ask the concierge…"}),a.jsx("button",{onClick:u,children:"↗"})]})]})]})}function EF(){const t=Z.useRef(null),e=Z.useRef({x:-100,y:-100}),n=Z.useRef(!1),r=Z.useRef(null),[i,s]=Z.useState(!0);return Z.useEffect(()=>{const o=setTimeout(()=>{s(!1)},1800),l=()=>{if(t.current){const{x:B,y:h}=e.current;t.current.style.transform=`translate3d(${B}px, ${h}px, 0) translate(-50%, -50%)`}r.current=requestAnimationFrame(l)};r.current=requestAnimationFrame(l);const u=B=>{e.current.x=B.clientX,e.current.y=B.clientY;const p=!!B.target.closest('button, a, .pill, .project-slide-card, [role="button"]');p!==n.current&&t.current&&(n.current=p,t.current.classList.toggle("is-hovered",p))};return window.addEventListener("mousemove",u,{passive:!0}),()=>{clearTimeout(o),cancelAnimationFrame(r.current),window.removeEventListener("mousemove",u)}},[]),a.jsxs(a.Fragment,{children:[i&&a.jsx("div",{className:"page-loader-screen",children:a.jsxs("div",{className:"lm",children:[a.jsx("i",{}),a.jsx("span",{className:"notranslate",translate:"no",children:"GLOBAL ASSETS"})]})}),a.jsx("div",{ref:t,className:"custom-cursor-dot"}),a.jsx("style",{children:`
        .custom-cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 12px;
          height: 12px;
          background-color: #FE6E46;
          border: 1px solid transparent;
          border-radius: 50%;
          pointer-events: none;
          transform: translate3d(-100px, -100px, 0) translate(-50%, -50%);
          transition: width 0.18s ease-out, height 0.18s ease-out, background-color 0.18s ease-out, border-color 0.18s ease-out;
          will-change: transform;
          z-index: 9999999;
        }

        .custom-cursor-dot.is-hovered {
          width: 36px;
          height: 36px;
          background-color: rgba(254, 110, 70, 0.28);
          border-color: #FE6E46;
        }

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
      `})]})}function yF({openModal:t}){return a.jsxs("header",{className:"hero",id:"home",children:[a.jsx("div",{className:"bg",id:"bg"}),a.jsx("div",{className:"glow"}),a.jsxs("div",{className:"hc",children:[a.jsx("div",{className:"ey",children:"Boutique International Advisory · Real Estate · Residency · Citizenship"}),a.jsxs("h1",{className:"notranslate",translate:"no",children:[a.jsx("div",{children:a.jsx("span",{children:"GLOBAL"})}),a.jsx("div",{children:a.jsx("span",{children:"ASSETS"})})]}),a.jsx("div",{className:"heroFoot",children:a.jsx("p",{children:"Strategic international solutions for private clients and families seeking greater mobility, investment opportunity and long-term security — curated with discretion."})})]}),a.jsxs("div",{className:"heroBottom",children:[a.jsx("span",{children:"Build a global life"}),a.jsx("span",{className:"scroll"}),a.jsx("span",{className:"notranslate",translate:"no",children:"Bangkok · London · Global"})]})]})}function xF(){const t=["BUILD A GLOBAL LIFE","GLOBAL MOBILITY","PRIVATE OPPORTUNITIES","FAMILY LEGACY"],e=[...t,...t];return a.jsxs("div",{className:"marquee notranslate",translate:"no",style:{overflow:"hidden",display:"flex"},children:[a.jsxs("div",{className:"track",style:{display:"flex",width:"max-content",animation:"seamlessMarquee 28s linear infinite"},children:[a.jsx("div",{style:{display:"flex",flexShrink:0},children:e.map((n,r)=>a.jsxs("span",{children:[n," "]},`g1-${r}`))}),a.jsx("div",{"aria-hidden":"true",style:{display:"flex",flexShrink:0},children:e.map((n,r)=>a.jsxs("span",{children:[n," "]},`g2-${r}`))})]}),a.jsx("style",{children:`
        @keyframes seamlessMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      `})]})}function vF(){return a.jsx("section",{id:"about",children:a.jsxs("div",{className:"wrap reveal",children:[a.jsx("div",{className:"ey",children:"About Us"}),a.jsxs("div",{className:"about",children:[a.jsx("div",{children:a.jsxs("h2",{className:"title",children:["One strategy.",a.jsx("br",{}),a.jsx("em",{children:"Many horizons."})]})}),a.jsx("div",{children:a.jsx("p",{children:"Global Assets is a boutique international advisory house connecting private clients and families with carefully selected property, investment migration and long-term residency opportunities."})})]}),a.jsxs("div",{className:"stats",children:[a.jsxs("div",{className:"stat",children:[a.jsx("b",{children:"£100M+"}),a.jsx("small",{children:"Real Estate Advised"})]}),a.jsxs("div",{className:"stat",children:[a.jsx("b",{children:"10+"}),a.jsx("small",{children:"Years Experience"})]}),a.jsxs("div",{className:"stat",children:[a.jsx("b",{children:"20+"}),a.jsx("small",{children:"Programs Available"})]})]})]})})}const Fl=[{id:"thailand-ltr",targetPage:"thailand",targetSection:"ltr-realestate",titleLine1:"Thailand LTR Visa",titleLine2:"– 4 Categories",image:"https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1400&q=85",description:"Thailand’s LTR (Long-Term Resident) Visa is a 10-year residency program directly tied to foreign real estate buyers, divided into 4 main categories (plus dependents):",tiers:[{name:"1. LTR by Real Estate (Wealthy Global Citizens)",detail:"Real Estate Highlight: Ideal for the luxury property market. Requires a minimum USD 500,000 investment in Thai real estate, government bonds, or FDI, alongside asset and income thresholds."},{name:"2. LTR by Retirement (Wealthy Pensioners)",detail:"Key Criteria: Aged 50+ with qualifying passive income or pension. Real estate or bond investments in Thailand can be used to lower the minimum income requirement."},{name:"3. LTR by Digital Nomad (Work-From-Thailand Professionals)",detail:"Key Criteria: High-income remote workers employed by well-established overseas companies meeting the income criteria."},{name:"4. LTR by Professional (Highly-Skilled Professionals)",detail:"Key Criteria: Specialists in targeted industries (e.g., tech, medical, energy) working for Thai organizations, institutions, or agencies."}]},{id:"thailand-privilege",targetPage:"thailand",targetSection:"tpc",titleLine1:"Thailand Privilege",titleLine2:"– 5 Membership Programs",image:"https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=85",description:"Choose from five membership programs offering 5–20+ years of residency in Thailand. Enjoy benefits ranging from flexible travel privileges to family membership options, VIP airport services, Fast Track access, and exclusive lifestyle experiences.",tiers:[{name:"Bronze Membership – 5 Years",detail:"An affordable entry-level option offering 5-year residency in Thailand. Ideal for business travellers and frequent visitors seeking flexibility, convenience, and long-term stay privileges at an accessible price."},{name:"Gold Membership – 5 Years",detail:"Enjoy a more premium 5-year stay in Thailand, with added convenience, exclusive privileges, and enhanced travel experiences for greater comfort throughout your membership."},{name:"Platinum Membership – 10 Years",detail:"A popular choice for long-term living in Thailand, offering 10-year residency and special rates for additional family members. Ideal for expatriate families and investors seeking stability and an enhanced lifestyle."},{name:"Diamond Membership – 15 Years",detail:"Enjoy 15-year residency with the option to add family members. Benefits include travel, healthcare, golf, and premium lifestyle privileges, ideal for executives and families seeking a comprehensive second-home experience."},{name:"Reserve Membership – 20+ Years | By Invitation Only",detail:"An ultra-luxury membership offering 20-year residency with renewal options and family membership privileges. Enjoy personalised services across travel, finance, and world-class lifestyle experiences, exclusively available to invited members."}]},{id:"uk-property",targetPage:"property",targetSection:"london",titleLine1:"UK Property",titleLine2:"– Investment & Living",image:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=85",description:"Own property in one of the world's most stable and transparent markets. Benefit from strong tenant demand, clear ownership protection, and long-term capital growth. Ideal for family living, overseas education planning, and investment diversification with potential rental income in GBP."},{id:"uae-golden-visa",targetPage:"residency",targetSection:"uae",titleLine1:"UAE",titleLine2:"– Golden Visa",image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85",description:"Secure 10-year residency in a global business hub, offering 0% personal income tax, world-class security, and a luxury lifestyle. No minimum stay is required for renewal, making it ideal for business expansion, wealth preservation, and family living."},{id:"greece-golden-visa",targetPage:"residency",targetSection:"greece",titleLine1:"Greece",titleLine2:"– Golden Visa",image:"https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85",description:"Gain long-term European residency through real estate investment, with visa-free access to the Schengen Area and no minimum stay requirement. An attractive option for investors seeking rental income and future opportunities in European education and lifestyle."},{id:"turkey-cbi",targetPage:"citizenship",targetSection:"turkey",titleLine1:"Turkey",titleLine2:"– Citizenship by Investment",image:"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1400&q=85",description:"Obtain a second passport through real estate investment, with processing taking just a few months. Sell your property after three years while retaining citizenship, with potential eligibility for the US E-2 Treaty Investor Visa."},{id:"st-kitts-cbi",targetPage:"citizenship",targetSection:"st-kitts",titleLine1:"St. Kitts & Nevis",titleLine2:"– Citizenship by Investment",image:"https://images.unsplash.com/photo-1589786742305-f24d19eedbe5?auto=format&fit=crop&w=1400&q=85",description:"The world's first Citizenship by Investment programme offers a prestigious second passport, visa-free access to the Schengen Area and UK, no residency requirement, and a tax-friendly environment for enhanced global mobility and wealth protection."}];function DF({openModal:t,setCurrentPage:e,currentLang:n="EN"}){const[r,i]=Z.useState(Fl),[s,o]=Z.useState(0),[l,u]=Z.useState(!1);Z.useEffect(()=>{(async()=>{if(n==="EN"){i(Fl);return}const p=Fl.flatMap(F=>[F.titleLine1,F.titleLine2||"",F.description,...F.tiers?F.tiers.flatMap(j=>[j.name,j.detail]):[]]),g=await Yx(p,n);let m=0;const v=Fl.map(F=>{const j=g[m++]||F.titleLine1,x=g[m++]||F.titleLine2,D=g[m++]||F.description,A=F.tiers?F.tiers.map(O=>({name:g[m++]||O.name,detail:g[m++]||O.detail})):void 0;return{...F,titleLine1:j,titleLine2:x,description:D,tiers:A}});i(v)})()},[n]),Z.useEffect(()=>{if(l)return;const h=setInterval(()=>{o(p=>(p+1)%r.length)},6e3);return()=>clearInterval(h)},[r.length,l]);const B=(h,p)=>{h.preventDefault(),e&&p.targetPage?e(p.targetPage,p.targetSection):t&&t()};return a.jsxs("section",{className:"ivory-accordion-section",id:"eventCarousel",onMouseEnter:()=>u(!0),onMouseLeave:()=>u(!1),children:[a.jsx("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}),a.jsx("link",{href:"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&family=Noto+Sans+Thai:wght@300;400;500;600&display=swap",rel:"stylesheet"}),a.jsxs("div",{className:"ivory-accordion-container",children:[a.jsxs("header",{className:"accordion-header",children:[a.jsxs("div",{className:"header-titles",children:[a.jsx("span",{className:"accordion-eyebrow",children:"Programs"}),a.jsxs("h2",{className:"accordion-main-title",children:["Signature Programs ",a.jsx("span",{className:"italic",children:"& Investment"})]})]}),a.jsx("span",{className:"header-subtitle",children:"EXCLUSIVE SELECTION"})]}),a.jsx("div",{className:"accordion-grid",children:r.map((h,p)=>{const g=p===s,m=String(p+1).padStart(2,"0");return g?a.jsxs("article",{className:"accordion-card active",children:[a.jsx("div",{className:"card-media-side",children:a.jsx("div",{className:"card-img-frame",children:a.jsx("img",{src:h.image,alt:h.titleLine1,className:"card-img"})})}),a.jsxs("div",{className:"card-info-side",children:[a.jsx("span",{className:"card-num-roman",children:m}),a.jsxs("h3",{className:"card-title",children:[h.titleLine1,h.titleLine2&&` ${h.titleLine2}`]}),a.jsx("p",{className:"card-desc",children:h.description}),h.tiers&&h.tiers.length>0&&a.jsx("div",{className:"card-tiers-scroll",children:h.tiers.map((v,F)=>a.jsxs("div",{className:"tier-mini-item",children:[a.jsx("strong",{children:v.name}),a.jsx("p",{children:v.detail})]},F))}),a.jsxs("a",{href:`#${h.targetPage}`,className:"card-discover-btn",onClick:v=>B(v,h),children:["Discover",a.jsx("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})]})]})]},h.id||p):a.jsxs("div",{className:"accordion-strip",onClick:()=>o(p),title:h.titleLine1,children:[a.jsx("span",{className:"strip-num",children:m}),a.jsx("span",{className:"strip-title-vertical",children:h.titleLine1}),a.jsx("span",{className:"strip-plus-icon",children:a.jsx("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:a.jsx("path",{d:"M12 5v14M5 12h14"})})})]},h.id||p)})})]}),a.jsx("style",{children:`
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
          max-width: 1180px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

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

        .accordion-grid {
          display: flex;
          flex-wrap: nowrap;
          gap: 12px;
          align-items: stretch;
          min-height: 500px;
          width: 100%;
        }

        .accordion-card.active {
          flex: 1 1 auto;
          min-width: 0;
          box-sizing: border-box;
          background: #FFFFFF;
          border: 1px solid rgba(15, 15, 46, 0.08);
          border-radius: 16px;
          padding: 28px;
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 28px;
          align-items: stretch;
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
          min-height: 360px;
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
          justify-content: center;
          gap: 10px;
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
          line-height: 1.18;
          font-weight: 500;
          color: #0F0F2E;
        }

        .card-desc {
          margin: 0;
          font-size: 0.87rem;
          line-height: 1.65;
          color: rgba(15, 15, 46, 0.78);
        }

        .card-tiers-scroll {
          width: 100%;
          max-height: 210px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-right: 6px;
          margin-top: 4px;
          border-top: 1px solid rgba(15, 15, 46, 0.08);
          padding-top: 10px;
        }

        .card-tiers-scroll::-webkit-scrollbar {
          width: 4px;
        }

        .card-tiers-scroll::-webkit-scrollbar-thumb {
          background: rgba(192, 158, 93, 0.45);
          border-radius: 4px;
        }

        .tier-mini-item {
          background: #FAF8F3;
          border-left: 2.5px solid #FE6E46;
          padding: 8px 12px;
          border-radius: 0 8px 8px 0;
        }

        .tier-mini-item strong {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          color: #0F0F2E;
          margin-bottom: 2px;
        }

        .tier-mini-item p {
          margin: 0;
          font-size: 0.76rem;
          line-height: 1.5;
          color: rgba(15, 15, 46, 0.72);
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
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .card-discover-btn:hover {
          color: #0F0F2E;
          border-color: #0F0F2E;
        }

        .accordion-strip {
          flex: 0 0 52px;
          width: 52px;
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

        @media (max-width: 900px) {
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
      `})]})}function wF({openModal:t,setCurrentPage:e}){return a.jsx("section",{className:"dark",id:"advisory",children:a.jsxs("div",{className:"wrap reveal",children:[a.jsx("div",{className:"ey",children:"Services"}),a.jsxs("h2",{className:"title",children:["OUR",a.jsx("br",{}),a.jsx("em",{children:"Services"})]}),a.jsxs("div",{className:"services-horizontal",children:[a.jsxs("div",{className:"service-h-card",onClick:()=>e==null?void 0:e("property"),children:[a.jsx("div",{className:"service-img-box",style:{backgroundImage:"url('https://cdn.confident-group.com/wp-content/uploads/2024/12/27103036/types-of-real-estate-overview-scaled.jpg')"},children:a.jsx("span",{className:"service-num",children:"01"})}),a.jsxs("div",{className:"service-info",children:[a.jsx("h3",{className:"notranslate",translate:"no",children:"International Real Estate"}),a.jsx("p",{children:"Prime residences, income-producing assets and selected opportunities across strategic global markets."}),a.jsxs("div",{className:"service-link",children:[a.jsx("span",{children:"Explore route"}),a.jsx("b",{className:"arrow",children:"↗"})]})]})]}),a.jsxs("div",{className:"service-h-card",onClick:()=>e==null?void 0:e("citizenship"),children:[a.jsx("div",{className:"service-img-box",style:{backgroundImage:"url('https://static.wixstatic.com/media/550c15_d11feddde6734db2967824d384dab44f~mv2.jpg/v1/fill/w_568,h_320,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/550c15_d11feddde6734db2967824d384dab44f~mv2.jpg')"},children:a.jsx("span",{className:"service-num",children:"02"})}),a.jsxs("div",{className:"service-info",children:[a.jsx("h3",{className:"notranslate",translate:"no",children:"Citizenship by Investment"}),a.jsx("p",{children:"Government-approved investment migration routes for eligible investors and families."}),a.jsxs("div",{className:"service-link",children:[a.jsx("span",{children:"Explore route"}),a.jsx("b",{className:"arrow",children:"↗"})]})]})]}),a.jsxs("div",{className:"service-h-card",onClick:()=>e==null?void 0:e("residency"),children:[a.jsx("div",{className:"service-img-box",style:{backgroundImage:"url('https://cdn.prod.website-files.com/6aa7021d0e3fe1c64ba36fdb/6ac5533ce822bcc8ab9317a4_3381101aa59346d4972213ce2596da80-Large.jpeg')"},children:a.jsx("span",{className:"service-num",children:"03"})}),a.jsxs("div",{className:"service-info",children:[a.jsx("h3",{className:"notranslate",translate:"no",children:"Residency by Investment"}),a.jsx("p",{children:"Residency strategies aligned to lifestyle, education, business and legacy objectives."}),a.jsxs("div",{className:"service-link",children:[a.jsx("span",{children:"Explore route"}),a.jsx("b",{className:"arrow",children:"↗"})]})]})]})]})]})})}function bF(){const t=[{num:"01",title:"Boutique, Personalized Service",desc:"Every client journey begins with a private consultation to understand objectives, family structure, risk appetite, and long-term goals."},{num:"02",title:"Integrated Solutions",desc:"We combine real estate, citizenship, and residency planning under one advisory platform for more strategic international decisions."},{num:"03",title:"Global Expertise",desc:"UK and international experience supported by trusted legal, property, and program partners across key jurisdictions."},{num:"04",title:"Strict Confidentiality",desc:"All client information is handled with the highest level of discretion from consultation through completion."},{num:"05",title:"Exclusive Access",desc:"Selected property opportunities, government-approved programs, and trusted international partners."},{num:"06",title:"Proven Track Record",desc:"Over £100 million in real estate investment advised and successful citizenship, residency, and property journeys supported."}];return a.jsxs("section",{id:"intelligence",children:[a.jsxs("div",{className:"wrap reveal",children:[a.jsx("div",{className:"ey",children:"Why Choose Us"}),a.jsxs("div",{className:"projectHead",children:[a.jsxs("h3",{className:"title",style:{fontSize:"60px"},children:["What Sets",a.jsx("br",{}),a.jsx("em",{children:"Us Apart."})]}),a.jsx("p",{className:"muted",children:"Delivering bespoke global property and asset solutions backed by international expertise, absolute discretion, and end-to-end strategic advisory."})]}),a.jsx("div",{className:"insights",children:t.map(e=>a.jsxs("article",{className:"insight",style:{cursor:"default",padding:"18px 20px"},children:[a.jsxs("small",{style:{fontSize:"7.5px",letterSpacing:"0.18em",color:"#FE6E46",fontWeight:700},children:[e.num," · OUR ADVANTAGE"]}),a.jsx("h3",{style:{fontSize:"19px",margin:"8px 0 6px",fontWeight:500,lineHeight:"1.3"},children:e.title}),a.jsx("p",{style:{fontSize:"11.5px",lineHeight:"1.5",opacity:.75,margin:0},children:e.desc})]},e.num))})]}),a.jsx("style",{children:`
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
      `})]})}function _F({openModal:t}){const[e,n]=Z.useState(!1),[r,i]=Z.useState({name:"",email:"",phone:"",message:""}),[s,o]=Z.useState(!1),l={line:"https://lin.ee/YcqOqt1",facebook:"https://www.facebook.com/globalassets.thailand/?locale=th_TH",instagram:"https://www.instagram.com/globalassets.thailand?utm_source=ig_web_button_share_sheet&psln=ZDNlZDc0MzIxNw=="},u=p=>{window.open(p,"_blank","noopener,noreferrer")},B=p=>{const{name:g,value:m}=p.target;i(v=>({...v,[g]:m}))},h=p=>{p.preventDefault(),console.log("Submitted Inquiry Data:",r),o(!0),t&&t("contact")};return a.jsxs("section",{className:"statement",id:"contact",children:[a.jsxs("div",{className:"wrap reveal",children:[a.jsx("div",{className:"ey",children:"Contact Us"}),a.jsxs("h2",{className:"title",children:["Your next chapter",a.jsx("br",{}),"can be ",a.jsx("em",{children:"global."})]}),a.jsx("p",{children:"Tell us where you want to go, what you want to protect and what you want your capital to achieve. Choose your preferred channel to start the conversation."}),a.jsxs("div",{className:"statement-contact-actions",children:[a.jsx("button",{type:"button",className:"pill contact-channel-btn",onClick:()=>u(l.line),children:a.jsx("span",{children:"LINE Official ↗"})}),a.jsx("button",{type:"button",className:`pill contact-channel-btn ${e?"active":""}`,onClick:()=>{n(!e),o(!1)},children:a.jsx("span",{children:e?"✕ Close Form":"Send Inquiry Form ↗"})}),a.jsx("button",{type:"button",className:"pill contact-channel-btn",onClick:()=>u(l.facebook),children:a.jsx("span",{children:"Facebook ↗"})}),a.jsx("button",{type:"button",className:"pill contact-channel-btn",onClick:()=>u(l.instagram),children:a.jsx("span",{children:"Instagram ↗"})})]}),e&&a.jsx("div",{className:"inquiry-form-wrapper",children:s?a.jsxs("div",{className:"form-success-message",children:[a.jsx("span",{className:"success-icon",children:"✦"}),a.jsx("h3",{children:"Thank You for Reaching Out"}),a.jsx("p",{children:"Your inquiry has been submitted successfully. Our advisory team will contact you shortly."})]}):a.jsxs("form",{className:"inquiry-form",onSubmit:h,children:[a.jsx("h3",{className:"form-heading",children:"Private Advisory Inquiry"}),a.jsx("p",{className:"form-subheading",children:"Please fill out your details below and our advisors will respond within 24 hours."}),a.jsxs("div",{className:"form-grid",children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{children:"Full Name *"}),a.jsx("input",{type:"text",name:"name",required:!0,placeholder:"e.g. John Doe",value:r.name,onChange:B})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{children:"Email Address *"}),a.jsx("input",{type:"email",name:"email",required:!0,placeholder:"john@example.com",value:r.email,onChange:B})]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{children:"Phone Number (Optional)"}),a.jsx("input",{type:"tel",name:"phone",placeholder:"+66 81 234 5678",value:r.phone,onChange:B})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{children:"Your Message / Preferred Destination *"}),a.jsx("textarea",{name:"message",rows:"4",required:!0,placeholder:"Tell us about your investment or residency goals...",value:r.message,onChange:B})]}),a.jsx("button",{type:"submit",className:"pill submit-btn",children:a.jsx("span",{children:"SUBMIT INQUIRY ↗"})})]})})]}),a.jsx("style",{children:`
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
      `})]})}function TF(){const[t,e]=Z.useState(0),n=[{num:"01",phase:"DISCOVERY",title:"Private Consultation",subtitle:"Personalized Advisory Session",desc:"We begin with a personalized consultation to understand your goals, nationality, family requirements, timeline, budget, and destination preferences to identify the path that best suits your needs.",highlight:"Bespoke Advisory & Needs Assessment"},{num:"02",phase:"SELECTION",title:"Strategic Selection & Assessment",subtitle:"Comparing & Filtering Options",desc:"We analyze and compare suitable investment options, property choices, or residency/citizenship pathways to recommend the most efficient and beneficial route for you.",highlight:"Curated Options & Optimal Pathways"},{num:"03",phase:"VERIFICATION",title:"Pre-Screening & Due Diligence",subtitle:"Eligibility & Legal Verification",desc:"Our team conducts a thorough pre-screening to evaluate eligibility, review document requirements, and verify the source of funds in coordination with qualified legal and compliance partners.",highlight:"Compliance & Legal Due Diligence"},{num:"04",phase:"COMMITMENT",title:"Reservation & Formal Commitment",subtitle:"Securing Rights & Agreements",desc:"We assist you in securing your selected unit or program slot with convenient and secure payment options, followed by the legal review and execution of purchase or service agreements.",highlight:"Secure Reservation & Agreement"},{num:"05",phase:"PROCESSING",title:"Processing & Payment Schedule",subtitle:"Application Progress & Installments",desc:"We handle the application processing or property development milestones, ensuring all interim payments and required documentation are completed on schedule.",highlight:"Milestone Tracking & Execution"},{num:"06",phase:"COMPLETION",title:"Approval, Completion & Handover",subtitle:"Official Grants & Asset Transfers",desc:"Upon official approval or project completion, we guide you through the final fund transfers, document checks, property inspection, and the final issuance of title deeds, residence permits, or citizenship documents.",highlight:"Final Grant & Official Handover"},{num:"07",phase:"AFTERCARE",title:"Ongoing Client Care & Management",subtitle:"Long-term Support & Management",desc:"Our service continues well beyond completion. We provide ongoing support for property management, rental management, document renewals, future investments, and long-term family planning.",highlight:"Long-term Partnership & Support"}];return a.jsxs("section",{id:"how-it-works",className:"editorial-journey-section",children:[a.jsxs("div",{className:"wrap",style:{maxWidth:"1040px"},children:[a.jsxs("div",{className:"editorial-head",children:[a.jsx("span",{className:"ey",children:"The Strategic Advisory Journey"}),a.jsxs("h2",{className:"title",children:["CLIENT ",a.jsx("em",{children:"JOURNEY"})]}),a.jsx("p",{className:"muted",children:"A seamless journey from initial consultation to global asset acquisition and citizenship solutions."})]}),a.jsxs("div",{className:"journey-book",children:[a.jsxs("div",{className:"book-index-side",children:[a.jsx("div",{className:"index-title",children:"OUR PROCESS"}),a.jsx("div",{className:"timeline-list",children:n.map((r,i)=>{const s=t===i,o=i<t,l=i===n.length-1;return a.jsxs("div",{className:`timeline-row ${s?"active":""}`,onClick:()=>e(i),children:[a.jsxs("div",{className:"timeline-track",children:[a.jsx("span",{className:`timeline-dot ${s?"active":""} ${o?"passed":""}`}),!l&&a.jsx("span",{className:`timeline-line ${o?"passed":""}`})]}),a.jsxs("div",{className:`index-item ${s?"active":""}`,children:[a.jsx("span",{className:"idx-num",children:r.num}),a.jsxs("div",{className:"idx-text",children:[a.jsxs("span",{className:"idx-phase",children:["PHASE ",r.num," · ",r.phase]}),a.jsx("h4",{className:"idx-title",children:r.title})]}),a.jsx("span",{className:"idx-arrow",children:"→"})]})]},r.num)})})]}),a.jsxs("div",{className:"book-content-side",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"chapter-badge",children:["PHASE ",n[t].num," · ",n[t].phase]}),a.jsx("h3",{className:"chapter-title",children:n[t].title}),a.jsx("div",{className:"chapter-subtitle",children:n[t].subtitle}),a.jsx("p",{className:"chapter-desc",children:n[t].desc})]}),a.jsxs("div",{className:"chapter-footer",children:[a.jsxs("span",{className:"highlight-tag",children:["✦ ",n[t].highlight]}),a.jsxs("div",{className:"step-nav-buttons",children:[a.jsx("button",{disabled:t===0,onClick:()=>e(r=>r-1),className:"book-nav-btn",children:"←"}),a.jsxs("span",{children:[t+1," / ",n.length]}),a.jsx("button",{disabled:t===n.length-1,onClick:()=>e(r=>r+1),className:"book-nav-btn",children:"→"})]})]})]})]})]}),a.jsx("style",{children:`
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
      `})]})}const qx="/GBL/assets/Poster%20Event-KMHEfsUw.jpg",Kx="/GBL/assets/invi5-DwTJmwsv.jpg",IB=[{id:"greece-golden-visa-2027",badge:"✦ GBL EXCLUSIVE EVENT · RSVP ONLY",titleLine1:"Greece Golden Visa",titleLine2:"Property Investment Showcase",date:"SUNDAY, 10 JANUARY 2027",time:"Session 1: 12:00 – 2:00 PM  |  Session 2: 3:00 – 5:00 PM",venue:"The Stewards Box Room, RBSC (The Royal Bangkok Sports Club)",highlight:"🏛 Greece Residency • ✈️ Schengen Access • 👨‍👩‍👧‍👦 Family Inclusion • 🏢 Property Ownership",description:"Discover the benefits of the Greece Golden Visa at our private property investment showcase. Gain first-hand insights from a leading Greek property developer.",sectionHeading:"KEY HIGHLIGHTS & SESSIONS",tickets:["Explore exceptional real estate and residency opportunities in Greece.","Gain first-hand insights from a leading Greek property developer.","Session 1: 12:00 – 2:00 PM  |  Session 2: 3:00 – 5:00 PM (RSVP Only)"],perks:"Limited Seats • Register via LINE: @globalassets | hello@gblassets.com | www.gblassets.com",image:Kx},{id:"rbsc-family-day-2027",badge:"✦ RBSC EXCLUSIVE · UPCOMING EVENT",titleLine1:"62nd Family Day",titleLine2:"Carnival 2027",date:"SATURDAY 9TH JANUARY 2027",time:"3:30 PM – 10:00 PM",venue:"RBSC Sports Field (The Royal Bangkok Sports Club)",highlight:"🎤 Live Performers: Ice Sarunyu & Atom",description:"Join Global Assets at the 62nd RBSC Family Day Carnival! Enjoy a vibrant evening filled with live concerts by Ice Sarunyu & Atom, carnival festivities, and exclusive privileges at our booth.",sectionHeading:"TICKET INFORMATION",tickets:["Table Ticket: THB 7,000 (Per Table / 10 Seats)","Members (RBSC & Polo Club / Registered Nanny): THB 300","Guests (Family Non-Members & Children of Guests): THB 900"],perks:"Tickets online starting Dec 1, 2026 • Info: 02-028-7272 ext. 1150-1154 or LINE: @RBSC",image:qx}];function IF({openModal:t,setCurrentPage:e}){const[n,r]=Z.useState(!1),[i,s]=Z.useState(0),[o,l]=Z.useState(!1),u=Z.useRef(0),B=IB.length;Z.useEffect(()=>{const x=setTimeout(()=>{r(!0)},800);return()=>clearTimeout(x)},[]),Z.useEffect(()=>{if(!n||o||B<=1)return;const x=setInterval(()=>{s(D=>(D+1)%B)},6e3);return()=>clearInterval(x)},[n,o,B]);const h=()=>{s(x=>(x-1+B)%B)},p=()=>{s(x=>(x+1)%B)},g=x=>{u.current=x.touches[0].clientX},m=x=>{const D=u.current-x.changedTouches[0].clientX;D>50&&p(),D<-50&&h()},v=()=>r(!1),F=()=>{r(!1),t&&t()},j=()=>{r(!1),e&&e("events")};return n?a.jsxs("div",{className:"gbl-popup-overlay",onClick:v,children:[a.jsxs("div",{className:"gbl-popup-card",onClick:x=>x.stopPropagation(),onMouseEnter:()=>l(!0),onMouseLeave:()=>l(!1),onTouchStart:g,onTouchEnd:m,children:[a.jsx("button",{className:"gbl-popup-close",onClick:v,"aria-label":"Close Popup",children:"✕"}),a.jsx("button",{type:"button",className:"gbl-popup-arrow prev",onClick:h,"aria-label":"Previous Event",children:"‹"}),a.jsx("button",{type:"button",className:"gbl-popup-arrow next",onClick:p,"aria-label":"Next Event",children:"›"}),a.jsx("div",{className:"gbl-popup-slider-viewport",children:a.jsx("div",{className:"gbl-popup-slider-track",style:{transform:`translateX(-${i*100}%)`},children:IB.map(x=>a.jsx("div",{className:"gbl-popup-slide",children:a.jsxs("div",{className:"gbl-popup-grid",children:[a.jsx("div",{className:"gbl-popup-media",children:a.jsx("div",{className:"gbl-popup-poster-box",children:a.jsx("img",{src:x.image,alt:x.titleLine1})})}),a.jsxs("div",{className:"gbl-popup-content",children:[a.jsxs("div",{children:[a.jsx("span",{className:"gbl-popup-eyebrow",children:x.badge}),a.jsxs("h2",{className:"gbl-popup-title",children:[x.titleLine1,a.jsx("br",{}),a.jsx("em",{children:x.titleLine2})]}),a.jsxs("div",{className:"gbl-popup-meta",children:[a.jsxs("div",{children:["📅 ",a.jsx("strong",{children:"Date:"})," ",x.date]}),a.jsxs("div",{children:["🕒 ",a.jsx("strong",{children:"Time:"})," ",x.time]}),a.jsxs("div",{children:["📍 ",a.jsx("strong",{children:"Venue:"})," ",x.venue]}),a.jsx("div",{children:x.highlight})]}),a.jsx("p",{className:"gbl-popup-desc",children:x.description}),a.jsxs("div",{className:"gbl-popup-tickets",children:[a.jsx("div",{className:"gbl-ticket-heading",children:x.sectionHeading}),a.jsx("ul",{children:x.tickets.map((D,A)=>a.jsxs("li",{children:["• ",D]},A))})]}),a.jsxs("div",{className:"gbl-popup-perks",children:["✦ ",x.perks]})]}),a.jsxs("div",{className:"gbl-popup-actions",children:[a.jsx("button",{className:"gbl-popup-btn primary",onClick:F,children:"REGISTER / INQUIRE NOW ↗"}),a.jsx("button",{className:"gbl-popup-btn secondary",onClick:j,children:"VIEW ALL EVENTS"})]})]})]})},x.id))})}),a.jsxs("div",{className:"gbl-popup-dots",children:[IB.map((x,D)=>a.jsx("button",{type:"button",className:`gbl-dot ${i===D?"active":""}`,onClick:()=>s(D),"aria-label":`Slide ${D+1}`},x.id)),a.jsxs("span",{className:"gbl-slide-counter",children:["0",i+1," / 0",B]})]})]}),a.jsx("style",{children:`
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
          max-width: 920px;
          max-height: 92vh;
          overflow-y: auto;
          background: linear-gradient(145deg, #121238 0%, #0B0B24 100%);
          border: 1px solid rgba(192, 158, 93, 0.45);
          border-radius: 24px;
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.75);
          color: #F4F1E8;
          animation: gblSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gbl-popup-close {
          position: absolute;
          top: 14px;
          right: 16px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(13, 13, 43, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #FFFFFF;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 20;
          transition: all 0.25s ease;
        }

        .gbl-popup-close:hover {
          background: #FE6E46;
          border-color: #FE6E46;
          transform: rotate(90deg);
        }

        .gbl-popup-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%) scale(0.92);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(255, 255, 255, 0.32);
          color: #FFFFFF;
          font-size: 24px;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 20;
          opacity: 0;
          pointer-events: none;
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.35);
          transition: opacity 0.3s ease, transform 0.3s ease, background 0.25s ease, border-color 0.25s ease;
        }

        .gbl-popup-card:hover .gbl-popup-arrow {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(-50%) scale(1);
        }

        .gbl-popup-arrow.prev {
          left: 16px;
        }

        .gbl-popup-arrow.next {
          right: 16px;
        }

        .gbl-popup-arrow:hover {
          background: rgba(254, 110, 70, 0.78);
          border-color: rgba(255, 255, 255, 0.7);
          transform: translateY(-50%) scale(1.08);
        }

        @media (hover: none) {
          .gbl-popup-arrow {
            opacity: 0.85;
            pointer-events: auto;
            transform: translateY(-50%) scale(1);
          }
        }

        .gbl-popup-slider-viewport {
          width: 100%;
          overflow: hidden;
        }

        .gbl-popup-slider-track {
          display: flex;
          align-items: stretch;
          width: 100%;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .gbl-popup-slide {
          flex: 0 0 100%;
          width: 100%;
          box-sizing: border-box;
          display: flex;
        }

        .gbl-popup-grid {
          display: grid;
          grid-template-columns: 380px 1fr;
          align-items: center;
          width: 100%;
          padding: 26px 32px 14px 28px;
          gap: 28px;
          box-sizing: border-box;
        }

        /* ฝั่งซ้าย: กรอบห่อหุ้มรูปพอดีเป๊ะ ไม่มีพื้นหลังสีดำส่วนเกิน */
        .gbl-popup-media {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }

        .gbl-popup-poster-box {
          width: 100%;
          border-radius: 16px;
          overflow: hidden;
          line-height: 0;
          box-shadow: 0 14px 34px rgba(0, 0, 0, 0.45);
        }

        .gbl-popup-poster-box img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 16px;
        }

        .gbl-popup-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-self: stretch;
          gap: 14px;
          padding: 4px 0;
        }

        .gbl-popup-eyebrow {
          display: block;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #FE6E46;
          margin-bottom: 6px;
        }

        .gbl-popup-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(23px, 2.4vw, 30px);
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
          font-size: 11.5px;
          color: rgba(244, 241, 232, 0.92);
          margin-bottom: 10px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          line-height: 1.45;
        }

        .gbl-popup-desc {
          font-size: 12.5px;
          line-height: 1.58;
          color: rgba(244, 241, 232, 0.82);
          margin: 0 0 10px 0;
        }

        .gbl-popup-tickets {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 10px 14px;
          margin-bottom: 10px;
        }

        .gbl-ticket-heading {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: #FE6E46;
          margin-bottom: 5px;
        }

        .gbl-popup-tickets ul {
          list-style: none;
          margin: 0;
          padding: 0;
          font-size: 11.5px;
          line-height: 1.5;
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

        .gbl-popup-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 0 18px;
        }

        .gbl-dot {
          width: 8px;
          height: 8px;
          border-radius: 100px;
          background: rgba(255, 255, 255, 0.25);
          border: none;
          padding: 0;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .gbl-dot.active {
          width: 26px;
          background: #FE6E46;
        }

        .gbl-slide-counter {
          font-size: 10px;
          letter-spacing: 0.18em;
          color: #C09E5D;
          font-weight: 700;
          margin-left: 8px;
        }

        @keyframes gblFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes gblSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (max-width: 820px) {
          .gbl-popup-grid {
            grid-template-columns: 1fr;
            padding: 20px 18px 12px;
            gap: 16px;
          }

          .gbl-popup-poster-box {
            max-width: 320px;
            margin: 0 auto;
          }

          .gbl-popup-arrow {
            width: 36px;
            height: 36px;
            font-size: 20px;
          }
        }
      `})]}):null}const SF="/GBL/assets/Londonmap-CTT_fUbS.png";function FF(){const[t,e]=Z.useState(null),n={north:{boroughs:["Barnet","Enfield","Haringey"]},west:{boroughs:["Hammersmith and Fulham","Ealing","Hounslow","Brent","Richmond upon Thames"]},central:{boroughs:["Westminster","Camden","City of London","Southwark","Kensington and Chelsea","Islington"]},east:{boroughs:["Tower Hamlets","Hackney","Newham","Barking and Dagenham","Redbridge","Havering","Waltham Forest"]},south:{col1:["Southwark","Lambeth","Wandsworth","Croydon","Lewisham"],col2:["Greenwich","Bromley","Merton","Sutton"]},outer:{col1:["Ascot","Richmond","Surrey"],col2:["Beaconsfield","Oxfordshire","Kew Gardens"]}};return a.jsxs("section",{className:"london-map-section",children:[a.jsxs("div",{className:"london-map-wrap",children:[a.jsx("div",{className:"london-map-header",children:a.jsxs("h2",{children:["Where will your next",a.jsx("br",{}),"investment be in London?"]})}),a.jsxs("div",{className:"london-map-container",children:[a.jsxs("div",{className:"london-image-wrapper",children:[a.jsx("img",{src:SF,alt:"London Investment Map",className:"london-map-img"}),a.jsxs("div",{className:"zone-text-overlay",children:[a.jsx("span",{className:`zone-label label-north ${t==="north"?"active":""}`,onMouseEnter:()=>e("north"),onMouseLeave:()=>e(null),children:"North"}),a.jsx("span",{className:`zone-label label-west ${t==="west"?"active":""}`,onMouseEnter:()=>e("west"),onMouseLeave:()=>e(null),children:"West"}),a.jsx("span",{className:`zone-label label-central ${t==="central"?"active":""}`,onMouseEnter:()=>e("central"),onMouseLeave:()=>e(null),children:"Central"}),a.jsx("span",{className:`zone-label label-east ${t==="east"?"active":""}`,onMouseEnter:()=>e("east"),onMouseLeave:()=>e(null),children:"East"}),a.jsx("span",{className:`zone-label label-south ${t==="south"?"active":""}`,onMouseEnter:()=>e("south"),onMouseLeave:()=>e(null),children:"South"})]}),a.jsxs("svg",{viewBox:"0 0 1000 650",className:"pointer-lines-svg",children:[a.jsxs("g",{className:`pointer-group ${t==="north"?"active":""}`,children:[a.jsx("polyline",{points:"150,140 330,140 390,160",className:"pointer-line"}),a.jsx("circle",{cx:"390",cy:"160",r:"4",className:"pointer-node"})]}),a.jsxs("g",{className:`pointer-group ${t==="west"?"active":""}`,children:[a.jsx("polyline",{points:"150,290 230,290",className:"pointer-line"}),a.jsx("circle",{cx:"230",cy:"290",r:"4",className:"pointer-node"})]}),a.jsxs("g",{className:`pointer-group ${t==="east"?"active":""}`,children:[a.jsx("polyline",{points:"780,150 640,150 630,240",className:"pointer-line"}),a.jsx("circle",{cx:"630",cy:"240",r:"4",className:"pointer-node"})]}),a.jsxs("g",{className:`pointer-group ${t==="central"?"active":""}`,children:[a.jsx("polyline",{points:"740,410 520,410 500,350",className:"pointer-line"}),a.jsx("circle",{cx:"500",cy:"350",r:"4",className:"pointer-node"})]}),a.jsxs("g",{className:`pointer-group ${t==="south"?"active":""}`,children:[a.jsx("polyline",{points:"710,510 590,510",className:"pointer-line"}),a.jsx("circle",{cx:"590",cy:"510",r:"4",className:"pointer-node"})]})]}),a.jsx("div",{className:`borough-list pos-north ${t==="north"?"highlight":""}`,onMouseEnter:()=>e("north"),onMouseLeave:()=>e(null),children:a.jsx("ul",{children:n.north.boroughs.map((r,i)=>a.jsxs("li",{children:["• ",r]},i))})}),a.jsx("div",{className:`borough-list pos-west ${t==="west"?"highlight":""}`,onMouseEnter:()=>e("west"),onMouseLeave:()=>e(null),children:a.jsx("ul",{children:n.west.boroughs.map((r,i)=>a.jsxs("li",{children:["• ",r]},i))})}),a.jsx("div",{className:`borough-list pos-east ${t==="east"?"highlight":""}`,onMouseEnter:()=>e("east"),onMouseLeave:()=>e(null),children:a.jsx("ul",{children:n.east.boroughs.map((r,i)=>a.jsxs("li",{children:["• ",r]},i))})}),a.jsx("div",{className:`borough-list pos-central ${t==="central"?"highlight":""}`,onMouseEnter:()=>e("central"),onMouseLeave:()=>e(null),children:a.jsx("ul",{children:n.central.boroughs.map((r,i)=>a.jsxs("li",{children:["• ",r]},i))})}),a.jsx("div",{className:`borough-list pos-south ${t==="south"?"highlight":""}`,onMouseEnter:()=>e("south"),onMouseLeave:()=>e(null),children:a.jsxs("div",{className:"two-cols",children:[a.jsx("ul",{children:n.south.col1.map((r,i)=>a.jsxs("li",{children:["• ",r]},i))}),a.jsx("ul",{children:n.south.col2.map((r,i)=>a.jsxs("li",{children:["• ",r]},i))})]})})]}),a.jsxs("div",{className:"outer-london-block",children:[a.jsx("h3",{children:"Outer London"}),a.jsxs("div",{className:"two-cols",children:[a.jsx("ul",{children:n.outer.col1.map((r,i)=>a.jsxs("li",{children:["• ",r]},i))}),a.jsx("ul",{children:n.outer.col2.map((r,i)=>a.jsxs("li",{children:["• ",r]},i))})]})]})]})]}),a.jsx("style",{children:`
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
      `})]})}const Al=[{id:1,eyebrow:"01 · FEATURED DEVELOPMENT",titleLine1:"White City Living",titleLine2:"London W12 (Zone 2)",description:"Adjacent to White City & Wood Lane stations. Next to Westfield London and Imperial College campus. 8 acres of landscaped gardens.",image:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=90",fullData:{title:"White City Living",location:"54 Wood Lane, London W12 7RQ",highlights:["Adjacent to two Zone 2 Tube stations – White City & Wood Lane (Holland Park 5 mins, Bond Street)","Westfield London shopping centre with over 300 stores","Imperial College London University campus","8 acres (20 rai) of landscaped gardens including a new 5 acre park"],tenure:"999 year leasehold (from Jan 2019)",facilities:"The Club 39,000 sq ft Home Club with concierge, swimming pool with sun terrace, therapeutic hydropool, gym, treatment and massage rooms, dining room, private kitchen, cinemas, business lounge, meeting rooms & café",pricing:["1 Bed - Starting from 36MB (55 sqm)","2 Bed - Starting from 53MB (75 sqm)","3 Bed - Starting from 102MB (128 sqm)"],serviceCharge:"Estimated £5.50 / ft² / Annum",parking:"Secure car parking from £55k",phases:"Westmont (184 homes, 10 floors), Cascade 1 (102 units), Cascade 2 (102 units)",completion:"Westmont: Q2 2024 - Q1 2025 | Cascade 1: Q1/Q2 2024 | Cascade 2: Sep 2024 - June 2025"}},{id:2,eyebrow:"02 · WATERFRONT ESTATE",titleLine1:"Fulham Reach",titleLine2:"London W6 (Hammersmith)",description:"North bank of the River Thames. 4-min walk to Hammersmith Underground Station offering 4 tube lines. Tamesis Club spa & private cinema.",image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=90",fullData:{title:"Fulham Reach",location:"Distillery Wharf, Parr’s Way, London, W6 9GD",highlights:["Located on the North bank of the River Thames","4 minute walk to Hammersmith Underground Station connecting 4 lines"],tenure:"999 year lease from 2011",facilities:"24-hour concierge, Spa at Tamesis Club (sauna, steam room), Virtual golf, Snooker room, Swimming pool, Wine cellar & Private cinema",pricing:["1 Bed - Starting from 43MB (66 sqm)","2 Bed - Starting from 66MB (96 sqm)","3 Bed - Starting from 98MB (115 sqm)"],serviceCharge:"Holland House £5.55 / Court £6.65 / Palmer House £7.72 psf pa",completion:"Holland House & Court: Completed | Palmer House: Q1 – Q2 2026"}},{id:3,eyebrow:"03 · SOUTH FULHAM REGENERATION",titleLine1:"King’s Road Park",titleLine2:"Fulham SW6 (Zone 2)",description:"Zone 2 location 10 mins walk from Underground & Overground. 25m swimming pool, vitality pool, virtual golf & two cinema rooms.",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90",fullData:{title:"King’s Road Park",location:"Fulham SW6 2FP (Zone 2)",highlights:["750m to Fulham Broadway station, 450m to Imperial Wharf station","Last project of its scale in South Fulham Riverside Regeneration Area"],tenure:"999 years leasehold",facilities:"24-Hour Concierge, Residents Lounge, 2,270 sqm podium gardens, Bar, Private Meeting Rooms, 25m Pool, Vitality Pool, Sauna/Steam Room, Gym, Games Room & Virtual Golf",pricing:["1 Bed - Starting from 36MB (48 sqm)","2 Bed - Starting from 78MB (81 sqm)","3 Bed - Starting from 90MB (94.3 sqm)"],serviceCharge:"Est £5.00 per sqft/annum",parking:"Permit on selected 2-3 bed apartments at £50,000 premium",completion:"The Wren/Windsor/Beaumont: Completed | The Charlton: Q3/Q4 2026"}},{id:4,eyebrow:"04 · ZONE 1 FINANCIAL DISTRICT",titleLine1:"250 City Road",titleLine2:"London EC1V (Zone 1)",description:"Heart of London walking distance to Old Street, Angel and City financial district. Level 7 sky lounge, rooftop terrace & 20m indoor pool.",image:"https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1800&q=90",fullData:{title:"250 City Road",location:"City Road, London, EC1V 2QQ (Zone 1)",highlights:["850m to Old Street train/underground station, 800m to Angel station","224 Homes in heart of London financial district"],tenure:"999 years leasehold (starting 2019)",facilities:"Level 7 gym, residents lounge, games room, yoga studio, private screening/karaoke room, rooftop terrace, 20m pool & spa",pricing:["1 Bed - Starting from 39MB (50 sqm)","2 Bed - Starting from 56MB (75 sqm)","3 Bed - Starting from 79MB"],serviceCharge:"Est £6.30 per sqft/annum",parking:"Right to park permit £50,000 on selected apartments",completion:"Valencia Tower & Siena House: Completed | Vermont House: Launching soon"}},{id:5,eyebrow:"05 · HS2 CONNECTED HUB",titleLine1:"Glass Water Lock",titleLine2:"Birmingham B4",description:"Located in Birmingham Learning Quarter near new Curzon Street station HS2. 155m canal-side frontage and Canal-Side Club.",image:"https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1800&q=90",fullData:{title:"Glass Water Lock",location:"Belmont Row, Birmingham B4 7RQ",highlights:["Heart of Birmingham’s Learning Quarter","Direct connection to HS2 Curzon Street station","155 metres of canal-side frontage"],tenure:"250-year lease",facilities:"The Canal-Side Club, courtyard gardens, 24-hour concierge, residents lounge, co-working area, cinema room, gym & games room",pricing:["1 Bed - Starting from 12MB (45 sqm)","2 Bed - Starting from 18MB (63 sqm)"],serviceCharge:"Est £3.90 psf (Wharf Buildings)",parking:"Underground parking permit £30,000 (£550/yr SC)",completion:"Ashted & Belmont Wharf: Q1–Q2 2025 | Cardigan & Curzon Wharf: Q3–Q4 2025"}},{id:6,eyebrow:"06 · ICONIC GLOBAL LANDMARK",titleLine1:"Battersea Power Station",titleLine2:"London SW11 (Zone 1)",description:"Only 254 homes inside this world-famous landmark. Private Sky Lounge, sunset bar, luxury cinema, gym, and Roof Gardens.",image:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1800&q=90",fullData:{title:"Battersea Power Station",location:"Circus Rd W, Nine Elms, London SW11 8DD (Zone 1)",highlights:["Only 254 homes inside this world-famous landmark","Rail links to Victoria & Waterloo within 5 minutes"],tenure:"997 Years lease",facilities:"Private Sky Lounge, sunset bar, workspaces, cinema room, gym, Roof Gardens with sun lawns, BBQs & picnic areas",pricing:["1 Bed - Starting from 39MB (36 sqm)","2 Bed - Starting from 58MB (50 sqm)"],serviceCharge:"Est £9.78 per sqft/annum",parking:"Phase 3B £85,000 per space (selected units)",completion:"All apartments completed"}}];function AF({openModal:t}){const[e,n]=Z.useState(0),[r,i]=Z.useState(null),s="https://lin.ee/YcqOqt1",o=h=>{h.stopPropagation(),n(p=>p===0?Al.length-1:p-1)},l=h=>{h.stopPropagation(),n(p=>(p+1)%Al.length)},u=h=>{i(h)},B=h=>{h.stopPropagation(),window.open(s,"_blank","noopener,noreferrer"),t&&t("project")};return a.jsxs(a.Fragment,{children:[a.jsx("section",{className:"projects-navy-carousel",id:"projectsCarousel",style:{background:"#0D0D2B",padding:"80px 0 100px",color:"#F4F1E8",position:"relative",overflow:"hidden"},children:a.jsxs("div",{className:"wrap",style:{maxWidth:"1300px",margin:"0 auto",padding:"0 24px"},children:[a.jsxs("div",{style:{marginBottom:"40px"},children:[a.jsx("span",{style:{fontSize:"10px",color:"#FE6E46",letterSpacing:"0.25em",textTransform:"uppercase",fontWeight:700},children:"RECOMMENDED PORTFOLIO"}),a.jsxs("h2",{style:{font:"500 42px var(--font-serif)",color:"#FFFFFF",marginTop:"6px",lineHeight:1.15},children:["UK ",a.jsx("span",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Property"})]})]}),a.jsxs("div",{style:{position:"relative",minHeight:"480px"},children:[a.jsx("button",{onClick:o,"aria-label":"Previous Project",className:"glass-nav-btn glass-nav-left",children:"←"}),a.jsx("button",{onClick:l,"aria-label":"Next Project",className:"glass-nav-btn glass-nav-right",children:"→"}),Al.map((h,p)=>{const g=p===e;return a.jsxs("div",{onClick:()=>u(h),style:{display:g?"grid":"none"},className:"project-slide-card",children:[a.jsxs("div",{className:"project-slide-img-box",children:[a.jsx("img",{src:h.image,alt:h.titleLine1,style:{width:"100%",height:"100%",objectFit:"cover"}}),a.jsx("span",{style:{position:"absolute",top:"16px",left:"16px",background:"rgba(13, 13, 43, 0.85)",backdropFilter:"blur(8px)",color:"#F4F1E8",border:"1px solid rgba(192, 158, 93, 0.4)",padding:"6px 14px",borderRadius:"100px",fontSize:"9px",fontWeight:700,letterSpacing:"0.1em"},children:"CLICK TO VIEW SPECS"})]}),a.jsxs("div",{className:"project-slide-info-box",children:[a.jsxs("div",{children:[a.jsx("span",{style:{fontSize:"10px",color:"#C09E5D",letterSpacing:"0.2em",fontWeight:700},children:h.eyebrow}),a.jsxs("h3",{className:"notranslate",translate:"no",style:{font:"500 36px var(--font-serif)",color:"#FFFFFF",margin:"8px 0 16px",lineHeight:1.2},children:[h.titleLine1,a.jsx("br",{}),a.jsx("span",{style:{color:"#FE6E46",fontStyle:"italic"},children:h.titleLine2})]}),a.jsx("p",{style:{fontSize:"14px",color:"rgba(244, 241, 232, 0.78)",lineHeight:1.6,marginBottom:"24px"},children:h.description})]}),a.jsxs("div",{className:"project-slide-actions",children:[a.jsx("button",{className:"pill",style:{background:"#FE6E46",color:"#FFF",padding:"12px 24px",fontSize:"11px",borderRadius:"100px",border:"none",fontWeight:700},children:"View Full Factsheet ↗"}),a.jsx("button",{className:"pill",onClick:B,style:{background:"transparent",color:"#F4F1E8",padding:"12px 24px",fontSize:"11px",borderRadius:"100px",border:"1px solid rgba(255, 255, 255, 0.25)",fontWeight:700},children:"Enquire LINE OA ↗"})]})]})]},h.id)})]}),a.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"10px",marginTop:"30px"},children:Al.map((h,p)=>a.jsx("span",{onClick:()=>n(p),style:{width:p===e?"32px":"10px",height:"10px",borderRadius:"100px",background:p===e?"#FE6E46":"rgba(255, 255, 255, 0.25)",cursor:"pointer",transition:"all 0.3s ease"}},p))})]})}),r&&a.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(8, 8, 26, 0.85)",backdropFilter:"blur(8px)",zIndex:999999,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"},onClick:()=>i(null),children:a.jsxs("div",{style:{background:"#121238",border:"1px solid rgba(192, 158, 93, 0.35)",borderRadius:"24px",maxWidth:"700px",width:"100%",padding:"36px",color:"#F4F1E8",maxHeight:"85vh",overflowY:"auto",position:"relative",boxShadow:"0 30px 60px rgba(0,0,0,0.6)",margin:"auto"},onClick:h=>h.stopPropagation(),children:[a.jsx("button",{onClick:()=>i(null),style:{position:"absolute",right:"24px",top:"24px",background:"none",border:"none",color:"#F4F1E8",fontSize:"28px",cursor:"pointer"},children:"×"}),a.jsx("span",{style:{fontSize:"10px",color:"#FE6E46",letterSpacing:"0.2em",fontWeight:700},children:"RECOMMENDED PROJECT SPECIFICATION"}),a.jsx("h2",{className:"notranslate",translate:"no",style:{font:"500 34px var(--font-serif)",color:"#FFFFFF",margin:"8px 0 4px"},children:r.fullData.title}),a.jsxs("p",{style:{fontSize:"13px",color:"#C09E5D",marginBottom:"24px",fontWeight:600},children:["📍 ",r.fullData.location]}),a.jsxs("div",{style:{display:"grid",gap:"20px",fontSize:"13px",lineHeight:1.6,color:"rgba(244, 241, 232, 0.85)"},children:[a.jsxs("div",{children:[a.jsx("strong",{style:{color:"#FFFFFF",display:"block",fontSize:"11px",letterSpacing:"0.1em",textTransform:"uppercase"},children:"LOCATION & TRANSPORT HIGHLIGHTS"}),a.jsx("ul",{style:{paddingLeft:"18px",margin:"6px 0 0"},children:r.fullData.highlights.map((h,p)=>a.jsx("li",{children:h},p))})]}),a.jsxs("div",{children:[a.jsx("strong",{style:{color:"#FFFFFF",display:"block",fontSize:"11px",letterSpacing:"0.1em",textTransform:"uppercase"},children:"PRICING INDICATIVE"}),a.jsx("ul",{style:{paddingLeft:"18px",margin:"6px 0 0",color:"#FE6E46",fontWeight:700},children:r.fullData.pricing.map((h,p)=>a.jsx("li",{children:h},p))})]}),a.jsxs("div",{children:[a.jsx("strong",{style:{color:"#FFFFFF",display:"block",fontSize:"11px",letterSpacing:"0.1em",textTransform:"uppercase"},children:"RESIDENTS FACILITIES"}),a.jsx("p",{style:{margin:"4px 0 0"},children:r.fullData.facilities})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px",background:"rgba(255, 255, 255, 0.04)",padding:"20px",borderRadius:"16px",border:"1px solid rgba(255, 255, 255, 0.1)"},children:[a.jsxs("div",{children:[a.jsx("span",{style:{fontSize:"10px",color:"rgba(244, 241, 232, 0.55)",display:"block"},children:"TENURE"}),a.jsx("span",{style:{fontSize:"12px",fontWeight:600,color:"#FFFFFF"},children:r.fullData.tenure})]}),a.jsxs("div",{children:[a.jsx("span",{style:{fontSize:"10px",color:"rgba(244, 241, 232, 0.55)",display:"block"},children:"SERVICE CHARGE"}),a.jsx("span",{style:{fontSize:"12px",fontWeight:600,color:"#FFFFFF"},children:r.fullData.serviceCharge})]}),r.fullData.parking&&a.jsxs("div",{style:{gridColumn:"span 2"},children:[a.jsx("span",{style:{fontSize:"10px",color:"rgba(244, 241, 232, 0.55)",display:"block"},children:"PARKING"}),a.jsx("span",{style:{fontSize:"12px",fontWeight:600,color:"#FFFFFF"},children:r.fullData.parking})]}),r.fullData.completion&&a.jsxs("div",{style:{gridColumn:"span 2"},children:[a.jsx("span",{style:{fontSize:"10px",color:"rgba(244, 241, 232, 0.55)",display:"block"},children:"ESTIMATED COMPLETION"}),a.jsx("span",{style:{fontSize:"12px",color:"#4ADE80",fontWeight:700},children:r.fullData.completion})]})]})]}),a.jsx("div",{style:{display:"flex",gap:"12px",marginTop:"28px",paddingTop:"20px",borderTop:"1px solid rgba(255, 255, 255, 0.12)"},children:a.jsx("button",{onClick:B,style:{flex:1,padding:"16px 0",fontSize:"11px",borderRadius:"100px",background:"#FE6E46",color:"#FFF",border:"none",fontWeight:700,cursor:"pointer"},children:"REQUEST BROCHURE & PRICE LIST ↗"})})]})}),a.jsx("style",{children:`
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
      `})]})}function NF({setCurrentPage:t,openModal:e,initialTab:n}){const[r,i]=Z.useState(n||"london");Z.useEffect(()=>{if(n){i(n);const l=document.getElementById("property-market-tabs");l&&setTimeout(()=>{l.scrollIntoView({behavior:"smooth",block:"start"})},100)}},[n]);const o=[{id:"london",city:"London",country:"UNITED KINGDOM",tag:"PRIME RESIDENTIAL",image:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=90",description:"London remains one of the world's most established and resilient property markets, offering long-term value, international demand, strong rental appeal, and global prestige.",highlights:["Access to selected new-build & off-market prime opportunities","High-growth central and prime London locations","Strong capital appreciation & stable currency hedging","Ideal for education, family residence & portfolio growth"],metrics:{yield:"4.5% – 6.0%",horizon:"Long-Term Growth",holding:"Freehold / Leasehold"}},{id:"dubai",city:"Dubai",country:"UNITED ARAB EMIRATES",tag:"TAX-EFFICIENT YIELD",image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=90",description:"Dubai offers a dynamic property market with attractive rental yields, tax-efficient ownership, world-class infrastructure, and growing demand from international investors.",highlights:["High rental yields with 0% personal income & property tax","Qualifies for UAE 10-Year Golden Visa residency route","Trusted tier-1 developers & prime waterfront districts","Strong capital gains in rapid-expansion zones"],metrics:{yield:"6.5% – 9.0%",horizon:"High Yield & Growth",holding:"Freehold"}},{id:"japan",city:"Tokyo",country:"JAPAN",tag:"STABLE CURRENCY ENTRY",image:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=90",description:"Japan offers a unique and compelling property investment market — combining stable long-term values, strong rental demand in key cities, and a weaker yen creating attractive entry points for international investors.",highlights:["Selected residential assets across Tokyo & high-growth hubs","Attractive currency entry point with historical stability","Consistently high tenant occupancy rates in prime urban hubs","Transparent ownership rights for international buyers"],metrics:{yield:"4.8% – 6.5%",horizon:"Capital Preservation",holding:"Freehold"}},{id:"uk-commercial",city:"UK Commercial & Bulk",country:"UNITED KINGDOM",tag:"INSTITUTIONAL ASSETS",image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=90",description:"For qualified investors, Global Assets can source larger-scale residential blocks and commercial property opportunities across London and major UK regional cities — designed for income generation, capital growth, and long-term portfolio diversification.",highlights:["Bulk residential blocks & multi-family units","Income-generating commercial & logistics assets","Strategic allocation in major UK regional growth cities","Tailored structuring for private wealth & family offices"],metrics:{yield:"7.0% – 10.5%",horizon:"Income & Scale",holding:"Freehold / Long Lease"}}].filter(l=>l.id===r);return a.jsxs("div",{style:{background:"#0F0F2E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:[a.jsxs("div",{className:"wrap",style:{maxWidth:"1280px",margin:"0 auto",padding:"0 24px"},children:[a.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em"},children:"← BACK TO OVERVIEW"}),a.jsxs("div",{className:"page-hero-grid",children:[a.jsxs("div",{children:[a.jsx("div",{className:"ey",style:{color:"#C09E5D",letterSpacing:"0.25em",marginBottom:"16px",fontWeight:700},children:"01 — BOUTIQUE ADVISORY"}),a.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.5vw, 84px)",color:"#FFFFFF",margin:0,lineHeight:"0.92"},children:["International",a.jsx("br",{}),a.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Real Estate."})]})]}),a.jsx("div",{children:a.jsxs("p",{style:{color:"rgba(244,241,232,0.85)",fontSize:"15px",lineHeight:"1.8",margin:0,fontWeight:300},children:[a.jsx("span",{className:"notranslate",translate:"no",children:"Global Assets"})," specialises in premium international real estate, with a strong focus on the ",a.jsx("span",{className:"notranslate",translate:"no",children:"UK"})," and ",a.jsx("span",{className:"notranslate",translate:"no",children:"UAE"}),". We support clients seeking lifestyle residences, rental income, capital appreciation, and long-term portfolio diversification."]})})]}),a.jsxs("div",{className:"stats-highlight-grid",children:[a.jsxs("div",{children:[a.jsx("span",{style:{display:"block",fontSize:"9px",letterSpacing:"0.2em",color:"#FE6E46",fontWeight:700},children:"CORE MARKETS"}),a.jsx("b",{className:"notranslate",translate:"no",style:{font:"500 24px/1.3 var(--font-serif)",color:"#FFFFFF"},children:"UK, UAE & Japan"})]}),a.jsxs("div",{children:[a.jsx("span",{style:{display:"block",fontSize:"9px",letterSpacing:"0.2em",color:"#C09E5D",fontWeight:700},children:"STRATEGIC FOCUS"}),a.jsx("b",{style:{font:"500 24px/1.3 var(--font-serif)",color:"#FFFFFF"},children:"Prime & Off-Market"})]}),a.jsxs("div",{children:[a.jsx("span",{style:{display:"block",fontSize:"9px",letterSpacing:"0.2em",color:"#FE6E46",fontWeight:700},children:"TARGET RETURNS"}),a.jsx("b",{style:{font:"500 24px/1.3 var(--font-serif)",color:"#FFFFFF"},children:"4.5% – 10.5% Yield"})]}),a.jsxs("div",{children:[a.jsx("span",{style:{display:"block",fontSize:"9px",letterSpacing:"0.2em",color:"#C09E5D",fontWeight:700},children:"SERVICE SCOPE"}),a.jsx("b",{style:{font:"500 24px/1.3 var(--font-serif)",color:"#FFFFFF"},children:"End-to-End Advisory"})]})]}),a.jsxs("div",{className:"market-tabs-wrapper",id:"property-market-tabs",children:[a.jsx("button",{className:`market-tab-btn ${r==="london"?"active":""}`,onClick:()=>i("london"),children:"LONDON (UK)"}),a.jsx("button",{className:`market-tab-btn ${r==="uk-commercial"?"active":""}`,onClick:()=>i("uk-commercial"),children:"UK COMMERCIAL & BULK"}),a.jsx("button",{className:`market-tab-btn ${r==="dubai"?"active":""}`,onClick:()=>i("dubai"),children:"DUBAI (UAE)"}),a.jsx("button",{className:`market-tab-btn ${r==="japan"?"active":""}`,onClick:()=>i("japan"),children:"TOKYO (JAPAN)"})]}),r==="london"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{style:{marginBottom:"60px"},children:a.jsx(FF,{})}),a.jsx("div",{style:{marginBottom:"60px",borderRadius:"24px",overflow:"hidden"},children:a.jsx(AF,{openModal:e})})]}),a.jsx("div",{className:"property-markets-grid",children:o.map(l=>a.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.02)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"24px",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"space-between",backdropFilter:"blur(12px)",boxShadow:"0 20px 50px rgba(0,0,0,0.35)"},className:"service-h-card",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{height:"240px",width:"100%",backgroundImage:`linear-gradient(to bottom, rgba(15,15,46,0.2), rgba(15,15,46,0.9)), url(${l.image})`,backgroundSize:"cover",backgroundPosition:"center",padding:"20px",display:"flex",flexDirection:"column",justifyContent:"space-between",boxSizing:"border-box"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[a.jsx("span",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",background:"rgba(15, 15, 46, 0.85)",backdropFilter:"blur(10px)",padding:"6px 14px",borderRadius:"100px",fontWeight:700,border:"1px solid rgba(254, 110, 70, 0.3)",textTransform:"uppercase"},children:l.tag}),a.jsx("span",{className:"notranslate",translate:"no",style:{fontSize:"9px",fontWeight:700,letterSpacing:"0.15em",color:"#FFFFFF",background:"rgba(192, 158, 93, 0.85)",backdropFilter:"blur(8px)",padding:"5px 12px",borderRadius:"100px"},children:l.country})]}),a.jsx("h2",{className:"notranslate",translate:"no",style:{font:"500 32px/1 var(--font-serif)",color:"#FFFFFF",margin:0},children:l.city})]}),a.jsxs("div",{style:{padding:"24px 20px 16px"},children:[a.jsx("p",{style:{fontSize:"13px",lineHeight:"1.7",color:"rgba(244, 241, 232, 0.75)",marginBottom:"24px"},children:l.description}),a.jsxs("div",{style:{marginBottom:"24px",background:"rgba(255,255,255,0.025)",padding:"16px",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.05)"},children:[a.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Key Strategic Advantages"}),a.jsx("ul",{style:{paddingLeft:"0",margin:0,fontSize:"12px",color:"#F4F1E8",lineHeight:"1.7",listStyle:"none"},children:l.highlights.map((u,B)=>a.jsxs("li",{style:{marginBottom:"6px",display:"flex",gap:"8px",alignItems:"flex-start"},children:[a.jsx("span",{style:{color:"#FE6E46",fontSize:"10px"},children:"✦"}),a.jsx("span",{style:{color:"rgba(244,241,232,0.9)"},children:u})]},B))})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"8px",padding:"14px 0",borderTop:"1px solid rgba(255,255,255,0.08)",marginBottom:"16px"},children:[a.jsxs("div",{children:[a.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"#C09E5D",textTransform:"uppercase"},children:"EST. YIELD"}),a.jsx("b",{style:{fontSize:"11px",color:"#FFFFFF",fontWeight:600},children:l.metrics.yield})]}),a.jsxs("div",{children:[a.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"#C09E5D",textTransform:"uppercase"},children:"HORIZON"}),a.jsx("b",{style:{fontSize:"11px",color:"#FFFFFF",fontWeight:600},children:l.metrics.horizon})]}),a.jsxs("div",{children:[a.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"#C09E5D",textTransform:"uppercase"},children:"TENURE"}),a.jsx("b",{className:"notranslate",translate:"no",style:{fontSize:"11px",color:"#FFFFFF",fontWeight:600},children:l.metrics.holding})]})]})]})]}),a.jsx("div",{style:{padding:"0 20px 24px"},children:a.jsx("button",{onClick:()=>e&&e("contact"),className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",letterSpacing:"0.2em",borderRadius:"100px",textAlign:"center",fontWeight:"700"},children:"ENQUIRE OPPORTUNITIES ↗"})})]},l.id))})]}),a.jsx("style",{children:`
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
      `})]})}const Wx="/GBL/assets/worldmap-D2Lwl1SK.png";function RF(){const[t,e]=Z.useState("caribbean"),n=[{id:"caribbean",title:"CARIBBEAN REGION",top:"50%",left:"28%",description:"5 High-Value Passport Routes with zero physical stay.",list:["St. Kitts & Nevis","Dominica","Grenada","St. Lucia","Antigua & Barbuda"]},{id:"turkey",title:"TURKEY",top:"41%",left:"56%",description:"Eurasian Transcontinental Capital Gateway.",list:["Real Estate Equity (USD 400K)","Resalable after 3 years"]},{id:"sao-tome",title:"SÃO TOMÉ & PRÍNCIPE",top:"65%",left:"50%",description:"Discreet Sub-100K Entry Threshold.",list:["Accelerated 60-Day Path","Full Dual Citizenship"]},{id:"nauru",title:"NAURU",top:"56%",left:"91%",description:"Pacific Sovereign Route.",list:["Direct Citizenship Route"]},{id:"vanuatu",title:"VANUATU",top:"67%",left:"91%",description:"Fastest Global Processing Time.",list:["30–60 Day Approval","0% Personal Tax Burden"]}];return a.jsxs("div",{style:{background:"transparent",paddingTop:"20px",paddingBottom:"20px",marginBottom:"20px",color:"#F4F1E8",position:"relative"},children:[a.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:"850px",margin:"0 auto",aspectRatio:"1.6 / 1",minHeight:"240px"},children:[a.jsx("img",{src:Wx,alt:"World Map",style:{width:"100%",height:"100%",objectFit:"contain",display:"block",filter:"brightness(0) invert(1)",opacity:.95}}),a.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none"},children:n.map(r=>{const i=t===r.id;return a.jsxs("div",{onClick:()=>e(r.id),onMouseEnter:()=>e(r.id),style:{position:"absolute",top:r.top,left:r.left,transform:"translate(-50%, -50%)",zIndex:i?60:20,cursor:"pointer",pointerEvents:"auto",display:"flex",flexDirection:"column",alignItems:"center"},children:[a.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center",justifyContent:"center"},children:[a.jsx("div",{className:`map-pin-pulse-sm ${i?"active":""}`}),a.jsxs("svg",{width:i?"16":"12",height:i?"20":"15",viewBox:"0 0 24 32",fill:"none",style:{filter:i?"drop-shadow(0px 0px 8px #FE6E46)":"drop-shadow(0px 2px 4px rgba(0,0,0,0.8))",transition:"all 0.2s ease",transform:i?"scale(1.2)":"scale(1)"},children:[a.jsx("path",{d:"M12 0C5.37 0 0 5.37 0 12C0 21 12 32 12 32C12 32 24 21 24 12C24 5.37 18.63 0 12 0Z",fill:"#FE6E46"}),a.jsx("circle",{cx:"12",cy:"12",r:"4",fill:"#FFFFFF"})]})]}),a.jsx("div",{style:{marginTop:"2px",textAlign:"center",whiteSpace:"nowrap"},children:a.jsx("span",{style:{fontSize:"7px",fontWeight:"800",color:i?"#0F0F2E":"#FFFFFF",letterSpacing:"0.05em",background:i?"#FFFFFF":"#FE6E46",padding:"2px 5px",borderRadius:"100px",boxShadow:"0 2px 8px rgba(0,0,0,0.6)",border:"1px solid #FE6E46",transition:"all 0.2s ease",display:"inline-block"},children:r.title})}),i&&a.jsxs("div",{style:{position:"absolute",bottom:"120%",left:"50%",transform:"translateX(-50%)",width:"190px",background:"#0F0F2E",border:"1px solid #FE6E46",borderRadius:"12px",padding:"10px 12px",color:"#F4F1E8",boxShadow:"0 12px 28px rgba(0,0,0,0.85)",zIndex:99,pointerEvents:"auto",animation:"fadeInUp 0.2s ease-out"},children:[a.jsx("div",{style:{fontSize:"10px",fontWeight:"800",color:"#FE6E46",marginBottom:"3px",textTransform:"uppercase"},children:r.title}),a.jsx("p",{style:{fontSize:"9.5px",color:"rgba(244,241,232,0.85)",margin:"0 0 5px 0",lineHeight:"1.35"},children:r.description}),a.jsx("ul",{style:{paddingLeft:"10px",margin:0,fontSize:"9px",color:"#C09E5D",lineHeight:"1.4"},children:r.list.map((s,o)=>a.jsx("li",{children:s},o))})]})]},r.id)})})]}),a.jsx("style",{children:`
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
      `})]})}const kF=[{id:"antigua",country:"Antigua & Barbuda",type:"Citizenship",minBudget:23e4,region:"Caribbean",timeline:"6–12 Months",access:"145+ destinations",features:"Best for large families · 5 days stay in 5 years",tag:"FAMILY FAVORITE",goals:["Mobility","Education","Plan B"],investLabel:"USD 230,000"},{id:"st-kitts",country:"St. Kitts & Nevis",type:"Citizenship",minBudget:25e4,region:"Caribbean",timeline:"6–8 Months",access:"148+ destinations",features:"Longest-established CBI · Platinum standard mobility",tag:"MOST REPUTABLE",goals:["Mobility","Tax","Plan B"],investLabel:"USD 250,000"},{id:"grenada",country:"Grenada",type:"Citizenship",minBudget:235e3,region:"Caribbean",timeline:"9–12 Months",access:"141+ destinations & USA E-2 Route",features:"USA E-2 Treaty access · China visa-free",tag:"US GATEWAY",goals:["Mobility","Education","Plan B"],investLabel:"USD 235,000"},{id:"dominica",country:"Dominica",type:"Citizenship",minBudget:2e5,region:"Caribbean",timeline:"6–9 Months",access:"136+ destinations",features:"Cost-effective single applicant route · Zero stay",tag:"BEST VALUE",goals:["Plan B","Tax"],investLabel:"USD 200,000"},{id:"vanuatu",country:"Vanuatu",type:"Citizenship",minBudget:13e4,region:"Pacific",timeline:"2–3 Months",access:"94+ destinations",features:"Fastest processing globally · Zero tax burden",tag:"FASTEST APPROVAL",goals:["Plan B","Tax"],investLabel:"USD 130,000"},{id:"turkey",country:"Turkey",type:"Citizenship",minBudget:4e5,region:"Pacific",timeline:"3–6 Months",access:"110+ destinations & EU Trade",features:"Real Estate Equity · Resalable after 3 years",tag:"ASSET BACKED",goals:["Plan B","Education","Tax"],investLabel:"USD 400,000"},{id:"greece-golden",country:"Greece Golden Visa",type:"Residency",minBudget:25e4,region:"Europe",timeline:"3–6 Months",access:"Schengen Area Freedom",features:"European Real Estate ownership · No stay required",tag:"BEST EU ENTRY",goals:["Mobility","Plan B","Education"],investLabel:"EUR 250,000 (~USD 270k)"},{id:"portugal-golden",country:"Portugal Golden Visa",type:"Residency",minBudget:5e5,region:"Europe",timeline:"18–24 Months",access:"Schengen Area Visa-Free",features:"Pathway to EU Citizenship after 5 years · 7 days stay/yr",tag:"EU CITIZENSHIP PATH",goals:["Mobility","Education","Plan B"],investLabel:"EUR 500,000 (~USD 540k)"},{id:"uae-golden",country:"UAE Golden Visa (Dubai)",type:"Residency",minBudget:545e3,region:"Africa",timeline:"1–2 Months",access:"10-Year Renewable Residency",features:"0% Income & Capital Tax · World-class luxury lifestyle",tag:"TAX HAVEN LUXURY",goals:["Tax","Plan B","Education"],investLabel:"USD 545,000 (Property)"},{id:"egypt",country:"Egypt",type:"Citizenship",minBudget:25e4,region:"Africa",timeline:"9–12 Months",access:"60+ destinations including Hong Kong",features:"Law No. 140 of 2019 · Dual Nationality & Historic Prestige",tag:"NORTH AFRICA GATEWAY",goals:["Plan B","Tax"],investLabel:"USD 250,000"},{id:"sao-tome",country:"São Tomé & Príncipe",type:"Citizenship",minBudget:9e4,region:"Africa",timeline:"~2 Months",access:"70+ destinations",features:"Lowest entry threshold globally · Accelerated path",tag:"BUDGET ENTRY",goals:["Plan B","Tax"],investLabel:"USD 90,000"}];function Qx({openModal:t}){var x,D,A,O,K,Y,b,E,I,T,S,k,y,be,_e,Fn,Pt,ee;const[e,n]=Z.useState(!1),[r,i]=Z.useState("form"),[s,o]=Z.useState(3e5),[l,u]=Z.useState("Mobility"),[B,h]=Z.useState("Caribbean"),[p,g]=Z.useState(["Spouse","Children"]),[m,v]=Z.useState([]),F=J=>{p.includes(J)?g(p.filter(se=>se!==J)):g([...p,J])},j=()=>{const J=kF.map(se=>{let de=30;B==="Open"?de+=30:se.region===B?de+=40:de-=25,se.goals.includes(l)&&(de+=25),s>=se.minBudget?(de+=20,s-se.minBudget<=15e4&&(de+=10)):de-=40,p.length>=3&&(se.id==="antigua"||se.id==="grenada"||se.id==="portugal-golden")&&(de+=10);const Te=Math.min(98,Math.max(42,de));return{...se,matchScore:Te}});J.sort((se,de)=>de.matchScore-se.matchScore),v(J.slice(0,3)),i("result")};return a.jsxs("div",{style:{margin:"32px 0 48px 0",width:"100%",boxSizing:"border-box"},children:[!e&&a.jsxs("div",{onClick:()=>n(!0),style:{background:"radial-gradient(ellipse at center, rgba(254, 110, 70, 0.08) 0%, rgba(13, 13, 43, 0.6) 70%)",border:"1px solid rgba(192, 158, 93, 0.35)",borderRadius:"24px",padding:"36px 24px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",cursor:"pointer",transition:"all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",backdropFilter:"blur(16px)",boxShadow:"0 16px 40px rgba(0, 0, 0, 0.35)",boxSizing:"border-box",width:"100%"},onMouseEnter:J=>{J.currentTarget.style.transform="translateY(-2px)",J.currentTarget.style.borderColor="#FE6E46",J.currentTarget.style.boxShadow="0 20px 50px rgba(254, 110, 70, 0.2)"},onMouseLeave:J=>{J.currentTarget.style.transform="translateY(0)",J.currentTarget.style.borderColor="rgba(192, 158, 93, 0.35)",J.currentTarget.style.boxShadow="0 16px 40px rgba(0, 0, 0, 0.35)"},children:[a.jsx("div",{style:{color:"#FE6E46",fontSize:"10px",letterSpacing:"0.24em",fontWeight:"700",textTransform:"uppercase",marginBottom:"8px"},children:"✦ PROGRAM FINDER TOOL ✦"}),a.jsx("h3",{style:{color:"#FFFFFF",margin:"0 0 10px 0",fontFamily:"var(--font-serif, Georgia, serif)",fontSize:"clamp(20px, 3vw, 28px)",fontWeight:"500",lineHeight:"1.3",maxWidth:"680px"},children:"Discover which Global Investment Program suits you best"}),a.jsx("p",{style:{color:"rgba(244, 241, 232, 0.7)",fontSize:"13px",margin:"0 0 22px 0",maxWidth:"520px",lineHeight:"1.5"},children:"Customized matching based on your budget, family size, and global legacy goals."}),a.jsx("div",{children:a.jsx("button",{style:{background:"#FE6E46",color:"#FFFFFF",border:"none",borderRadius:"100px",padding:"12px 32px",fontSize:"11px",fontWeight:"700",letterSpacing:"0.14em",textTransform:"uppercase",cursor:"pointer",boxShadow:"0 4px 18px rgba(254, 110, 70, 0.45)",transition:"all 0.25s ease"},children:"Let's Try ↗"})})]}),e&&a.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,width:"100vw",height:"100vh",background:"rgba(11, 11, 38, 0.92)",backdropFilter:"blur(16px)",zIndex:99999,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",boxSizing:"border-box"},children:a.jsxs("div",{style:{background:"#0F0F2E",border:"1px solid rgba(192, 158, 93, 0.35)",borderRadius:"24px",width:"100%",maxWidth:"780px",maxHeight:"88vh",overflowY:"auto",padding:"32px 28px",position:"relative",boxShadow:"0 30px 80px rgba(0, 0, 0, 0.9)",color:"#F4F1E8",boxSizing:"border-box",margin:"auto"},children:[a.jsx("button",{onClick:()=>n(!1),style:{position:"absolute",top:"20px",right:"20px",background:"rgba(255, 255, 255, 0.08)",border:"none",color:"#FFFFFF",width:"32px",height:"32px",borderRadius:"50%",cursor:"pointer",fontSize:"16px",display:"flex",alignItems:"center",justifyContent:"center",zIndex:10},children:"✕"}),r==="form"&&a.jsxs("div",{style:{boxSizing:"border-box"},children:[a.jsxs("div",{style:{marginBottom:"28px",textAlign:"center"},children:[a.jsx("div",{style:{color:"#FE6E46",fontSize:"9px",letterSpacing:"0.22em",fontWeight:700,textTransform:"uppercase",marginBottom:"4px"},children:"INTERACTIVE MATCHING"}),a.jsx("h3",{style:{color:"#FFFFFF",font:"500 clamp(22px, 3vw, 28px) var(--font-serif)",margin:0},children:"Customize Your Investment Profile"})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:"16px",marginBottom:"28px"},children:[a.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",boxSizing:"border-box"},children:[a.jsx("div",{style:{color:"#C09E5D",fontSize:"9px",letterSpacing:"0.15em",fontWeight:700,marginBottom:"6px"},children:"01 · BUDGET"}),a.jsx("div",{style:{color:"#FFFFFF",fontSize:"13px",fontWeight:600,marginBottom:"8px"},children:"Prepared Investment"}),a.jsxs("div",{style:{color:"#FE6E46",fontSize:"20px",fontWeight:700,marginBottom:"10px",fontStyle:"italic"},children:["USD ",Number(s).toLocaleString()]}),a.jsx("input",{type:"range",min:"100000",max:"1000000",step:"25000",value:s,onChange:J=>o(Number(J.target.value)),style:{width:"100%",accentColor:"#FE6E46"}})]}),a.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",boxSizing:"border-box"},children:[a.jsx("div",{style:{color:"#C09E5D",fontSize:"9px",letterSpacing:"0.15em",fontWeight:700,marginBottom:"6px"},children:"02 · FAMILY"}),a.jsx("div",{style:{color:"#FFFFFF",fontSize:"13px",fontWeight:600,marginBottom:"12px"},children:"Included Applicants"}),a.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px"},children:["Spouse","Children","Parents"].map(J=>a.jsx("button",{type:"button",onClick:()=>F(J),style:{padding:"8px 16px",borderRadius:"100px",fontSize:"11px",fontWeight:"600",border:p.includes(J)?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.12)",background:p.includes(J)?"#FE6E46":"rgba(255,255,255,0.04)",color:p.includes(J)?"#FFFFFF":"#F4F1E8",cursor:"pointer",transition:"all 0.2s ease"},children:J},J))})]}),a.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",boxSizing:"border-box",gridColumn:"1 / -1"},children:[a.jsx("div",{style:{color:"#C09E5D",fontSize:"9px",letterSpacing:"0.15em",fontWeight:700,marginBottom:"10px"},children:"03 · PRIMARY GOAL"}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(130px, 1fr))",gap:"8px"},children:[{id:"Mobility",title:"Global Mobility"},{id:"Plan B",title:"Plan B Security"},{id:"Tax",title:"Tax Efficiency"},{id:"Education",title:"Family Legacy"}].map(J=>a.jsx("button",{onClick:()=>u(J.id),style:{padding:"12px 10px",borderRadius:"12px",border:l===J.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.08)",background:l===J.id?"rgba(254, 110, 70, 0.15)":"rgba(255,255,255,0.02)",color:l===J.id?"#FE6E46":"#F4F1E8",fontSize:"11px",fontWeight:"600",cursor:"pointer",textAlign:"center",transition:"all 0.2s ease"},children:J.title},J.id))})]}),a.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",boxSizing:"border-box",gridColumn:"1 / -1"},children:[a.jsx("div",{style:{color:"#C09E5D",fontSize:"9px",letterSpacing:"0.15em",fontWeight:700,marginBottom:"10px"},children:"04 · PREFERRED REGION"}),a.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",justifyContent:"flex-start"},children:["Caribbean","Europe","Pacific","Africa","Open"].map(J=>a.jsx("button",{type:"button",onClick:()=>h(J),style:{padding:"8px 18px",borderRadius:"100px",fontSize:"11px",fontWeight:"600",border:B===J?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.12)",background:B===J?"#FE6E46":"rgba(255,255,255,0.04)",color:B===J?"#FFFFFF":"#F4F1E8",cursor:"pointer",transition:"all 0.2s ease"},children:J},J))})]})]}),a.jsx("button",{onClick:j,style:{width:"100%",padding:"16px",borderRadius:"100px",background:"#FE6E46",color:"#FFFFFF",border:"none",fontWeight:700,fontSize:"12px",letterSpacing:"0.1em",cursor:"pointer",boxShadow:"0 4px 16px rgba(254, 110, 70, 0.4)"},children:"Analyze & Show Recommendations ✦"})]}),r==="result"&&m.length>0&&a.jsxs("div",{style:{boxSizing:"border-box"},children:[a.jsxs("div",{style:{marginBottom:"24px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"12px"},children:[a.jsxs("div",{children:[a.jsx("span",{style:{color:"#FE6E46",fontSize:"9px",fontWeight:700,letterSpacing:"0.15em"},children:"MATCH RESULTS"}),a.jsx("h3",{style:{color:"#FFFFFF",font:"500 24px var(--font-serif)",margin:"2px 0 0 0"},children:"Top Recommended Routes"})]}),a.jsx("button",{onClick:()=>i("form"),style:{background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#F4F1E8",padding:"8px 16px",borderRadius:"100px",fontSize:"10px",cursor:"pointer"},children:"← Edit Filters"})]}),a.jsx("div",{style:{display:"grid",gap:"12px",marginBottom:"24px"},children:m.map((J,se)=>a.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.03)",border:se===0?"1.5px solid #FE6E46":"1px solid rgba(255,255,255,0.08)",borderRadius:"16px",padding:"16px 20px",display:"grid",gridTemplateColumns:"1fr 90px",alignItems:"center",gap:"16px",boxSizing:"border-box"},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px",flexWrap:"wrap"},children:[a.jsx("span",{style:{color:"#FFFFFF",fontSize:"17px",fontWeight:"500",fontFamily:"var(--font-serif)",lineHeight:"1.2"},children:J.country}),a.jsxs("span",{style:{color:"#FE6E46",fontSize:"10px",fontWeight:"700",letterSpacing:"0.05em"},children:["(",J.type,")"]})]}),a.jsxs("div",{style:{color:"rgba(244,241,232,0.7)",fontSize:"12px",lineHeight:"1.4"},children:[J.investLabel," · ",J.access]})]}),a.jsxs("div",{style:{background:se===0?"rgba(254, 110, 70, 0.15)":"rgba(192, 158, 93, 0.1)",border:se===0?"1px solid rgba(254, 110, 70, 0.4)":"1px solid rgba(192, 158, 93, 0.3)",borderRadius:"12px",padding:"8px 10px",textAlign:"center",width:"100%",boxSizing:"border-box"},children:[a.jsxs("span",{style:{color:se===0?"#FE6E46":"#C09E5D",fontSize:"20px",fontWeight:"700",fontFamily:"var(--font-serif)",lineHeight:"1",display:"block"},children:[J.matchScore,"%"]}),a.jsx("span",{style:{fontSize:"8px",fontWeight:"700",letterSpacing:"0.1em",color:"rgba(244,241,232,0.5)",textTransform:"uppercase",marginTop:"3px",display:"block"},children:"MATCH"})]})]},J.id))}),a.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.02)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"16px",padding:"20px",marginBottom:"24px",boxSizing:"border-box"},children:[a.jsx("h4",{style:{color:"#FFFFFF",font:"500 18px var(--font-serif)",margin:"0 0 16px 0"},children:"Side-by-Side Comparison"}),a.jsx("div",{style:{overflowX:"auto"},children:a.jsxs("table",{style:{width:"100%",color:"#F4F1E8",borderCollapse:"collapse",fontSize:"12px",minWidth:"480px"},children:[a.jsx("thead",{children:a.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.1)"},children:[a.jsx("th",{style:{padding:"10px",textAlign:"left",color:"#C09E5D",width:"25%"},children:"CRITERION"}),a.jsxs("th",{style:{padding:"10px",textAlign:"left",color:"#FE6E46",width:"25%"},children:[(x=m[0])==null?void 0:x.country," (Top 1)"]}),a.jsxs("th",{style:{padding:"10px",textAlign:"left",color:"#FFFFFF",width:"25%"},children:[(D=m[1])==null?void 0:D.country," (Top 2)"]}),a.jsxs("th",{style:{padding:"10px",textAlign:"left",color:"#FFFFFF",width:"25%"},children:[(A=m[2])==null?void 0:A.country," (Top 3)"]})]})}),a.jsxs("tbody",{children:[a.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.05)"},children:[a.jsx("td",{style:{padding:"10px",opacity:.6},children:"PROGRAM TYPE"}),a.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(O=m[0])==null?void 0:O.type}),a.jsx("td",{style:{padding:"10px"},children:(K=m[1])==null?void 0:K.type}),a.jsx("td",{style:{padding:"10px"},children:(Y=m[2])==null?void 0:Y.type})]}),a.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.05)"},children:[a.jsx("td",{style:{padding:"10px",opacity:.6},children:"MIN. INVESTMENT"}),a.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(b=m[0])==null?void 0:b.investLabel}),a.jsx("td",{style:{padding:"10px"},children:(E=m[1])==null?void 0:E.investLabel}),a.jsx("td",{style:{padding:"10px"},children:(I=m[2])==null?void 0:I.investLabel})]}),a.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.05)"},children:[a.jsx("td",{style:{padding:"10px",opacity:.6},children:"EST. TIMELINE"}),a.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(T=m[0])==null?void 0:T.timeline}),a.jsx("td",{style:{padding:"10px"},children:(S=m[1])==null?void 0:S.timeline}),a.jsx("td",{style:{padding:"10px"},children:(k=m[2])==null?void 0:k.timeline})]}),a.jsxs("tr",{style:{borderBottom:"1px solid rgba(255,255,255,0.05)"},children:[a.jsx("td",{style:{padding:"10px",opacity:.6},children:"GLOBAL ACCESS"}),a.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(y=m[0])==null?void 0:y.access}),a.jsx("td",{style:{padding:"10px"},children:(be=m[1])==null?void 0:be.access}),a.jsx("td",{style:{padding:"10px"},children:(_e=m[2])==null?void 0:_e.access})]}),a.jsxs("tr",{children:[a.jsx("td",{style:{padding:"10px",opacity:.6},children:"PRIMARY ADVANTAGE"}),a.jsx("td",{style:{padding:"10px",fontWeight:600,color:"#FE6E46"},children:(Fn=m[0])==null?void 0:Fn.features}),a.jsx("td",{style:{padding:"10px"},children:(Pt=m[1])==null?void 0:Pt.features}),a.jsx("td",{style:{padding:"10px"},children:(ee=m[2])==null?void 0:ee.features})]})]})]})})]}),a.jsxs("div",{style:{display:"flex",gap:"12px"},children:[a.jsx("button",{onClick:()=>n(!1),style:{flex:1,padding:"14px",borderRadius:"100px",background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#F4F1E8",fontSize:"12px",cursor:"pointer"},children:"Close"}),a.jsx("button",{onClick:()=>{window.open("https://lin.ee/YcqOqt1","_blank"),t&&t("contact")},style:{flex:2,padding:"14px",borderRadius:"100px",background:"#FE6E46",color:"#FFFFFF",border:"none",fontWeight:700,fontSize:"12px",cursor:"pointer"},children:"Request Private Consultation ↗"})]})]})]})})]})}function PF({setCurrentPage:t,openModal:e,focusCountryId:n}){const[r,i]=Z.useState("all");Z.useEffect(()=>{n&&(i("all"),setTimeout(()=>{const l=document.getElementById(`citizenship-card-${n}`);l&&l.scrollIntoView({behavior:"smooth",block:"center"})},150))},[n]);const s=[{id:"st-kitts",region:"caribbean",country:"St. Kitts & Nevis",timeline:"6–8 Months",minInvestment:"USD 250,000",tag:"Most Reputable",image:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=90",summary:"Home to the world's longest-standing Citizenship by Investment program (est. 1984). Unmatched global stability and heritage.",highlights:["Visa-free/on-arrival to 148+ countries (UK, Schengen, HK)","Full family inclusion: spouse, kids <25, parents 55+","Complete tax neutrality (No wealth, gift, or capital gains tax)"],investments:[{label:"Island Contribution (SISC)",price:"USD 250,000"},{label:"Approved Real Estate",price:"USD 325,000"}]},{id:"dominica",region:"caribbean",country:"Dominica",timeline:"6–9 Months",minInvestment:"USD 200,000",tag:"Best Value Single",image:"https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=90",summary:"One of the most efficient and cost-effective Caribbean routes. Straightforward processing with zero stay requirements.",highlights:["Visa-free access to 136+ destinations including Schengen & China","Lowest entry threshold for single applicants","Zero physical residency or visit requirements"],investments:[{label:"Government Donation",price:"USD 200,000"},{label:"Approved Real Estate Equity",price:"USD 200,000"}]},{id:"grenada",region:"caribbean",country:"Grenada",timeline:"9–12 Months",minInvestment:"USD 235,000",tag:"USA E-2 Treaty Route",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",summary:"A strategic gateway citizenship offering direct access to China and eligibility for the United States E-2 Investor Visa.",highlights:["Unlocks USA E-2 Investor Visa pathway after 3 years","Visa-free access to China, UK & Schengen Area","Broad family inclusion including unmarried siblings"],investments:[{label:"National Transformation Fund",price:"USD 235,000"},{label:"Approved Resort Real Estate",price:"USD 270,000"}]},{id:"st-lucia",region:"caribbean",country:"St. Lucia",timeline:"6–9 Months",minInvestment:"USD 240,000",tag:"Government Bond Option",image:"https://images.unsplash.com/photo-1548574505-5e238690323f?auto=format&fit=crop&w=1200&q=90",summary:"A modern, flexible Caribbean jurisdiction providing government bond options alongside property and donation routes.",highlights:["Visa-free access to 141+ global destinations","Includes government bonds with capital return after 5 years","Favourable tax regime with zero residency required"],investments:[{label:"National Economic Fund",price:"USD 240,000"},{label:"National Government Bonds",price:"USD 300,000"}]},{id:"antigua",region:"caribbean",country:"Antigua & Barbuda",timeline:"6–12 Months",minInvestment:"USD 230,000",tag:"Best for Large Families",image:"https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1200&q=90",summary:"The ultimate family-centric passport. Exceptional value for large families with broad dependent inclusions.",highlights:["Visa-free to 145+ destinations (UK, Schengen, Singapore)","Unmatched capital efficiency for families of 6+ members","Minimal physical presence (only 5 days in first 5 years)"],investments:[{label:"National Development Donation",price:"USD 230,000"},{label:"UWI Fund (Families of 6+)",price:"USD 260,000"}]},{id:"vanuatu",region:"pacific",country:"Vanuatu",timeline:"2–3 Months",minInvestment:"USD 130,000",tag:"Fastest Processing",image:"https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=90",summary:"The fastest citizenship-by-investment route globally. Perfect for clients prioritizing immediate execution and privacy.",highlights:["Full citizenship approval in as fast as 30–60 days","Visa-free travel to Hong Kong, Singapore & Malaysia","Zero income, wealth, inheritance, or capital gains tax"],investments:[{label:"Development Support Program (DSP)",price:"USD 130,000"},{label:"Capital Investment Plan (CIIP)",price:"USD 165,000"}]},{id:"turkey",region:"pacific",country:"Turkey",timeline:"3–6 Months",minInvestment:"USD 400,000",tag:"Real Estate Equity",image:"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=90",summary:"Eurasian citizenship combining prime real estate asset ownership in Istanbul with direct EU market trade privileges.",highlights:["Full asset recovery — Property resalable after 3 years","Strategic bridge between European & Asian commercial markets","Direct EU market privileges via Customs Union"],investments:[{label:"Real Estate Asset (3-Year Hold)",price:"USD 400,000"},{label:"Fixed Bank Deposit (3-Year Hold)",price:"USD 500,000"}]},{id:"egypt",region:"africa",country:"Egypt",timeline:"9–12 Months",minInvestment:"USD 250,000",tag:"Transcontinental Gateway",image:"https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=90",summary:"Established under Parliament Law No. 140 of 2019. Offers a streamlined path to dual nationality in a country of historic significance.",highlights:["Visa-free or visa-on-arrival to 60+ countries including Hong Kong","Full family inclusion: spouse & dependent children under 21","Zero residency requirement & full dual citizenship permitted"],investments:[{label:"Government Donation",price:"USD 250,000"},{label:"Real Estate Investment (5-Year Hold)",price:"USD 300,000"},{label:"Bank Deposit (3-Year Hold)",price:"USD 500,000"}]},{id:"sierra-leone",region:"africa",country:"Sierra Leone",timeline:"3–4 Months",minInvestment:"USD 140,000",tag:"ECOWAS Regional Access",image:"https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=90",summary:"A fast-track African citizenship option with no residency requirements. Benefits from ECOWAS regional travel privileges across West Africa.",highlights:["Visa-free/on-arrival to 66+ countries (Singapore, Malaysia & ECOWAS)","Includes spouse, dependent children, and parents","Fast-track application process with full dual citizenship"],investments:[{label:"National Development Donation",price:"USD 140,000"}]},{id:"sao-tome",region:"africa",country:"São Tomé & Príncipe",timeline:"~2 Months",minInvestment:"USD 90,000",tag:"Budget Accessible",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",summary:"An emerging, highly discreet African sovereignty route offering unparalleled speed and low entry capital thresholds.",highlights:["Lowest barrier to entry globally (Sub-100K USD)","Accelerated approval process (~60 days)","Full dual citizenship permitted with zero stay required"],investments:[{label:"National Fund (Single Applicant)",price:"USD 90,000"},{label:"National Fund (Family of 4)",price:"USD 95,000"}]}],o=r==="all"?s:s.filter(l=>l.region===r);return a.jsxs("div",{style:{background:"#0F0F2E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:[a.jsxs("div",{className:"wrap",style:{maxWidth:"1280px",margin:"0 auto",padding:"0 24px"},children:[a.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em"},children:"← BACK TO OVERVIEW"}),a.jsxs("div",{className:"page-hero-grid",children:[a.jsxs("div",{children:[a.jsx("div",{className:"ey",style:{color:"#C09E5D",letterSpacing:"0.25em",marginBottom:"16px",fontWeight:700},children:"02 — OFFICIAL ADVISORY ROUTES"}),a.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.5vw, 84px)",color:"#FFFFFF",margin:0,lineHeight:"0.92"},children:["Citizenship by",a.jsx("br",{}),a.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Investment."})]})]}),a.jsx("div",{children:a.jsx("p",{style:{color:"rgba(244,241,232,0.7)",fontSize:"15px",lineHeight:"1.8",margin:0},children:"Curated government-approved investment migration pathways designed for sovereign asset protection, expanded mobility, and multi-generational security."})})]}),a.jsx(RF,{}),a.jsx(Qx,{openModal:e}),a.jsx("div",{className:"filter-tabs-container",children:[{id:"all",label:`All Global Routes (${s.length})`},{id:"caribbean",label:"Caribbean Region"},{id:"pacific",label:"Pacific & Asia"},{id:"africa",label:"Africa & Middle East"}].map(l=>a.jsx("button",{onClick:()=>i(l.id),style:{padding:"12px 24px",fontSize:"11px",letterSpacing:"0.12em",textTransform:"uppercase",borderRadius:"100px",background:r===l.id?"#FE6E46":"rgba(255, 255, 255, 0.03)",color:r===l.id?"#0F0F2E":"#F4F1E8",border:r===l.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.1)",fontWeight:"700",cursor:"pointer",transition:"all 0.3s ease",whiteSpace:"nowrap"},children:l.label},l.id))}),a.jsx("div",{className:"programs-cards-grid",children:o.map(l=>a.jsxs("div",{id:`citizenship-card-${l.id}`,style:{background:"rgba(255, 255, 255, 0.02)",border:n===l.id?"1.5px solid #FE6E46":"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"24px",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"space-between",backdropFilter:"blur(12px)",boxShadow:n===l.id?"0 24px 60px rgba(254, 110, 70, 0.22)":"0 20px 50px rgba(0,0,0,0.3)"},className:"service-h-card",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{height:"220px",width:"100%",backgroundImage:`linear-gradient(to bottom, rgba(15,15,46,0.15), rgba(15,15,46,0.92)), url(${l.image})`,backgroundSize:"cover",backgroundPosition:"center",padding:"20px",display:"flex",flexDirection:"column",justifyContent:"space-between",boxSizing:"border-box"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[a.jsx("span",{className:"notranslate",translate:"no",style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",background:"rgba(15, 15, 46, 0.85)",backdropFilter:"blur(10px)",padding:"6px 14px",borderRadius:"100px",fontWeight:700,border:"1px solid rgba(254, 110, 70, 0.3)",textTransform:"uppercase"},children:l.tag}),a.jsxs("span",{style:{fontSize:"9px",fontWeight:700,letterSpacing:"0.1em",color:"#FFFFFF",background:"rgba(192, 158, 93, 0.9)",backdropFilter:"blur(8px)",padding:"5px 12px",borderRadius:"100px"},children:["⏱ ",l.timeline]})]}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"10px"},children:[a.jsx("h2",{className:"notranslate",translate:"no",style:{font:"500 28px/1 var(--font-serif)",color:"#FFFFFF",margin:0},children:l.country}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"rgba(255,255,255,0.6)",textTransform:"uppercase"},children:"FROM"}),a.jsx("span",{style:{fontSize:"18px",font:"500 18px var(--font-serif)",color:"#C09E5D",fontWeight:600},children:l.minInvestment})]})]})]}),a.jsxs("div",{style:{padding:"24px 20px 16px"},children:[a.jsx("p",{style:{fontSize:"13px",lineHeight:"1.7",color:"rgba(244, 241, 232, 0.7)",marginBottom:"24px"},children:l.summary}),a.jsxs("div",{style:{marginBottom:"24px",background:"rgba(255,255,255,0.025)",padding:"16px",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.05)"},children:[a.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Key Strategic Highlights"}),a.jsx("ul",{style:{paddingLeft:"0",margin:0,fontSize:"12px",color:"#F4F1E8",lineHeight:"1.7",listStyle:"none"},children:l.highlights.map((u,B)=>a.jsxs("li",{style:{marginBottom:"6px",display:"flex",gap:"8px",alignItems:"flex-start"},children:[a.jsx("span",{style:{color:"#FE6E46",fontSize:"10px"},children:"✦"}),a.jsx("span",{style:{color:"rgba(244,241,232,0.9)"},children:u})]},B))})]}),a.jsxs("div",{style:{marginBottom:"24px"},children:[a.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#C09E5D",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Investment Routes"}),l.investments.map((u,B)=>a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.06)",fontSize:"12px",gap:"10px"},children:[a.jsx("span",{style:{color:"rgba(244,241,232,0.7)"},children:u.label}),a.jsx("span",{style:{color:"#FFFFFF",fontWeight:"600",whiteSpace:"nowrap"},children:u.price})]},B))]})]})]}),a.jsx("div",{style:{padding:"0 20px 24px"},children:a.jsx("button",{onClick:()=>e&&e("contact"),className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",letterSpacing:"0.2em",borderRadius:"100px",textAlign:"center",fontWeight:"700"},children:"REQUEST PRIVATE DOSSIER ↗"})})]},l.id))})]}),a.jsx("style",{children:`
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
      `})]})}function LF(){const[t,e]=Z.useState(null),n=[{id:"portugal",title:"PORTUGAL",top:"35%",left:"44.5%",labelPos:"top",description:"EU Golden Visa & 5-Year Citizenship Path.",list:["Cultural Donation (EUR 250K)","7-Day Annual Residency Rule"]},{id:"spain",title:"SPAIN",top:"41%",left:"47.5%",labelPos:"bottom",description:"European Residency Gateway.",list:["Schengen Area Mobility","Prime Real Estate Routes"]},{id:"italy",title:"ITALY",top:"31%",left:"50%",labelPos:"top",description:"Investor Visa for European Lifestyle.",list:["Fast 2-3 Month Approval","Startup & Corporate Equity Routes"]},{id:"malta",title:"MALTA",top:"44%",left:"52%",labelPos:"bottom",description:"Permanent Residency Status in the EU.",list:["Lifetime Permanent Residency","Includes Up to 4 Generations"]},{id:"greece",title:"GREECE",top:"35%",left:"54.5%",labelPos:"top",description:"Most Popular EU Golden Visa Program.",list:["EUR 250K Entry Threshold","Zero Physical Stay Requirement"]},{id:"latvia",title:"LATVIA",top:"24%",left:"55%",labelPos:"top",description:"Baltic Schengen Residency Hub.",list:["Fast European Access","Flexible Investment Requirements"]},{id:"uae",title:"UNITED ARAB EMIRATES",top:"52%",left:"61%",labelPos:"bottom",description:"10-Year Renewable Golden Visa.",list:["0% Income & Capital Tax","Freehold Real Estate (AED 2M)"]},{id:"mauritius",title:"MAURITIUS",top:"74%",left:"64%",labelPos:"bottom",description:"Tax-Efficient Tropical Island Haven.",list:["Favourable Tax Structure","Approved Property Routes (USD 375K)"]},{id:"thailand",title:"THAILAND",top:"50%",left:"75%",labelPos:"top",description:"Long-Term Thailand Privilege Residency.",list:["5 to 20-Year Multi-Entry Residency","VIP Concierge & Fast-Track Perks"]},{id:"malaysia",title:"MALAYSIA",top:"61%",left:"75.7%",labelPos:"bottom",description:"Southeast Asian Retirement & Business Hub.",list:["PVIP & MM2H Routes","World-Class Healthcare & Living"]}];return a.jsxs("div",{style:{background:"transparent",paddingTop:"20px",paddingBottom:"20px",marginBottom:"20px",color:"#F4F1E8",position:"relative"},children:[a.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:"850px",margin:"0 auto",aspectRatio:"1.6 / 1",minHeight:"240px"},children:[a.jsx("img",{src:Wx,alt:"World Map",style:{width:"100%",height:"100%",objectFit:"contain",display:"block",filter:"brightness(0) invert(1)",opacity:.92}}),a.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none"},children:n.map(r=>{const i=t===r.id,s=r.labelPos==="top";return a.jsxs("div",{onClick:()=>e(i?null:r.id),onMouseEnter:()=>e(r.id),onMouseLeave:()=>e(null),style:{position:"absolute",top:r.top,left:r.left,transform:"translate(-50%, -50%)",zIndex:i?60:20,cursor:"pointer",pointerEvents:"auto",display:"flex",flexDirection:s?"column-reverse":"column",alignItems:"center"},children:[a.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center",justifyContent:"center"},children:[a.jsx("div",{className:`map-pin-pulse-sm ${i?"active":""}`}),a.jsxs("svg",{width:i?"16":"12",height:i?"20":"15",viewBox:"0 0 24 32",fill:"none",style:{filter:i?"drop-shadow(0px 0px 8px #FE6E46)":"drop-shadow(0px 2px 4px rgba(0,0,0,0.8))",transition:"all 0.2s ease",transform:i?"scale(1.2)":"scale(1)"},children:[a.jsx("path",{d:"M12 0C5.37 0 0 5.37 0 12C0 21 12 32 12 32C12 32 24 21 24 12C24 5.37 18.63 0 12 0Z",fill:"#FE6E46"}),a.jsx("circle",{cx:"12",cy:"12",r:"4",fill:"#FFFFFF"})]})]}),a.jsx("div",{style:{marginTop:s?"0":"2px",marginBottom:s?"2px":"0",textAlign:"center",whiteSpace:"nowrap"},children:a.jsx("span",{style:{fontSize:"7px",fontWeight:"800",color:i?"#0F0F2E":"#FFFFFF",letterSpacing:"0.05em",background:i?"#FFFFFF":"#FE6E46",padding:"2px 5px",borderRadius:"100px",boxShadow:"0 2px 8px rgba(0,0,0,0.6)",border:"1px solid #FE6E46",transition:"all 0.2s ease",display:"inline-block"},children:r.title})}),i&&a.jsxs("div",{style:{position:"absolute",bottom:s?"auto":"125%",top:s?"125%":"auto",left:"50%",transform:"translateX(-50%)",width:"180px",background:"#0F0F2E",border:"1px solid #FE6E46",borderRadius:"12px",padding:"10px 12px",color:"#F4F1E8",boxShadow:"0 12px 28px rgba(0,0,0,0.9)",zIndex:99,pointerEvents:"none",animation:"fadeInUp 0.2s ease-out",textAlign:"left"},children:[a.jsx("div",{style:{fontSize:"10px",fontWeight:"800",color:"#FE6E46",marginBottom:"3px",textTransform:"uppercase",letterSpacing:"0.05em"},children:r.title}),a.jsx("p",{style:{fontSize:"9px",color:"rgba(244,241,232,0.85)",margin:"0 0 5px 0",lineHeight:"1.35"},children:r.description}),a.jsx("ul",{style:{paddingLeft:"12px",margin:0,fontSize:"8.5px",color:"#C09E5D",lineHeight:"1.4"},children:r.list.map((o,l)=>a.jsx("li",{children:o},l))})]})]},r.id)})})]}),a.jsx("style",{children:`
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
      `})]})}function OF({setCurrentPage:t,openModal:e,focusCountryId:n}){const[r,i]=Z.useState("all");Z.useEffect(()=>{n&&(i("all"),setTimeout(()=>{const l=document.getElementById(`residency-card-${n}`);l&&l.scrollIntoView({behavior:"smooth",block:"center"})},150))},[n]);const s=[{id:"greece",region:"europe",country:"Greece Golden Visa",timeline:"6–9 Months",minInvestment:"EUR 250,000",tag:"Schengen Access",image:"https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1200&q=90",summary:"One of Europe's most attractive Residency by Investment programs, offering Schengen access through real estate investment with no minimum stay requirement.",highlights:["Unrestricted travel across the Europe Schengen Area","Zero physical presence or stay requirements","Full family inclusion: spouse, children & parents of both spouses","Indefinitely renewable as long as the investment is held"],investments:[{label:"Conversion/Restoration Real Estate",price:"EUR 250,000"},{label:"Regional Property Investment",price:"EUR 400,000"},{label:"Prime Locations (Athens/Mykonos)",price:"EUR 500,000–800,000"}]},{id:"portugal",region:"europe",country:"Portugal Golden Visa",timeline:"12–24 Months",minInvestment:"EUR 250,000",tag:"Citizenship Pathway",image:"https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=90",summary:"Flexible residency with a clear pathway to EU citizenship after 5 years, subject to eligibility, with minimal physical stay requirements.",highlights:["Schengen Area travel privileges & EU citizenship route after 5 years","Ultra-low physical stay requirement (only 7 days per year)","Comprehensive family inclusion available across all dependents"],investments:[{label:"Cultural & Heritage Donation",price:"EUR 250,000"},{label:"Qualified Regulated Investment Funds",price:"EUR 500,000"}]},{id:"malta",region:"europe",country:"Malta Permanent Residency",timeline:"6–12 Months",minInvestment:"EUR 300,000+",tag:"Permanent Residency",image:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=90",summary:"A secure permanent residency route in an English-speaking EU and Schengen jurisdiction with no ongoing stay requirement.",highlights:["Immediate lifetime permanent residency status in the EU","Full access to Schengen zone without minimum stay rules","Includes 4 generations: spouse, children, parents & grandparents"],investments:[{label:"Property Leasing / Purchase Route",price:"From EUR 300,000"},{label:"Government Contribution & Charity",price:"Varies by route"}]},{id:"italy",region:"europe",country:"Italy Investor Visa",timeline:"2–3 Months",minInvestment:"EUR 250,000",tag:"Fast-Track Europe",image:"https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1200&q=90",summary:"A prestigious European residency route for investors seeking a strategic base in one of the world's most culturally rich economies.",highlights:["Fast 2-3 month approval timeframe with Schengen travel access","Right to live and conduct business across Italy","No initial Italian language proficiency requirements"],investments:[{label:"Innovative Startup Equity",price:"EUR 250,000"},{label:"Italian Corporate Equity",price:"EUR 500,000"},{label:"Italian Government Bonds",price:"EUR 2,000,000"}]},{id:"uae",region:"middle-east",country:"UAE Golden Visa",timeline:"1–3 Months",minInvestment:"AED 2,000,000",tag:"Zero Personal Tax",image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=90",summary:"Long-term 10-year renewable residency in one of the world's leading business, lifestyle, and tax-neutral financial hubs.",highlights:["0% Personal Income, Capital Gains & Wealth Tax for residents","10-Year renewable residency with 100% foreign business ownership","Includes spouse, dependent children of any age & parents"],investments:[{label:"Freehold Real Estate Asset",price:"AED 2,000,000"},{label:"Fixed Capital Deposit / Financial Route",price:"AED 2,000,000"}]},{id:"thailand",region:"asia",country:"Thailand Elite Visa",timeline:"1–3 Months",minInvestment:"THB 650,000",tag:"Lifestyle & Mobility",image:"https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=90",summary:"Offers 5 to 20 years of long-term residency with premium concierge perks, ideal for digital nomads, retirees, and global professionals.",highlights:["5 to 20-Year multi-entry residency with zero stay requirements","VIP airport fast-tracking, luxury concierge & health privileges","Covers spouse, children, step-children & parents"],investments:[{label:"Bronze Card (5-Year Residency)",price:"THB 650,000"},{label:"Gold Card (5-Year Residency)",price:"THB 900,000"},{label:"Platinum Card (10-Year Residency)",price:"THB 1,500,000"},{label:"Diamond Card (15-Year Residency)",price:"THB 2,500,000"},{label:"Reserve Card (20-Year Invitation Only)",price:"THB 5,000,000"}]},{id:"malaysia",region:"asia",country:"Malaysia (PVIP / MM2H)",timeline:"~3 Months",minInvestment:"USD 150,000+",tag:"Tropical Base",image:"https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=90",summary:"Long-term multi-year residency for families seeking an affordable, safe, and modern Southeast Asian hub with world-class healthcare.",highlights:["Flexible long-term stay with zero physical stay rules (PVIP)","English-speaking business environment & premier healthcare","Includes spouse, unmarried children up to 21 & parents"],investments:[{label:"MM2H Route (Deposit + Real Estate)",price:"USD 150,000 + RM 600K"},{label:"PVIP Premium Visa (Bank Deposit)",price:"RM 1,000,000"}]},{id:"mauritius",region:"africa",country:"Mauritius Residency",timeline:"1–2 Months",minInvestment:"USD 375,000",tag:"Tax-Efficient Island",image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=90",summary:"Residency through approved property acquisition in a safe, tax-efficient tropical island nation with modern business infrastructure.",highlights:["Favourable corporate & personal tax ecosystem","Safe, politically stable, and English/French speaking jurisdiction","Covers spouse, children up to age 24 & dependent parents"],investments:[{label:"Approved Real Estate Schemes (IRS/RES/PDS)",price:"USD 375,000"}]},{id:"new-zealand",region:"pacific",country:"New Zealand Active Investor",timeline:"3 Years Route",minInvestment:"NZD 5,000,000",tag:"Sovereign Haven",image:"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=90",summary:"The Active Investor Plus Visa offers residency in one of the world's safest, most stable nations paired with high-growth direct investment.",highlights:["Fast-track route to permanent residency & potential citizenship after 5 years","Ultra-flexible physical stay rule (only 21 days over 3 years)","Access to top-tier global education & lifestyle safety"],investments:[{label:"Growth Category (Direct / Managed Funds)",price:"NZD 5,000,000"},{label:"Balanced Category (Equities / Property Dev)",price:"NZD 10,000,000"}]}],o=r==="all"?s:s.filter(l=>l.region===r);return a.jsxs("div",{style:{background:"#0F0F2E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:[a.jsxs("div",{className:"wrap",style:{maxWidth:"1280px",margin:"0 auto",padding:"0 24px"},children:[a.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em"},children:"← BACK TO OVERVIEW"}),a.jsxs("div",{className:"page-hero-grid",children:[a.jsxs("div",{children:[a.jsx("div",{className:"ey",style:{color:"#C09E5D",letterSpacing:"0.25em",marginBottom:"16px",fontWeight:700},children:"03 — OFFICIAL ADVISORY ROUTES"}),a.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.5vw, 84px)",color:"#FFFFFF",margin:0,lineHeight:"0.92"},children:["Long-Term",a.jsx("br",{}),a.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Residency."})]})]}),a.jsx("div",{children:a.jsx("p",{style:{color:"rgba(244,241,232,0.7)",fontSize:"15px",lineHeight:"1.8",margin:0},children:"Curated strategic residency options offering global freedom of movement, personal tax optimization, and long-term security across Europe, Asia, the Middle East, and beyond."})})]}),a.jsx(LF,{}),a.jsx(Qx,{openModal:e}),a.jsx("div",{className:"filter-tabs-container",children:[{id:"all",label:`All Global Routes (${s.length})`},{id:"middle-east",label:"Middle East & Africa"},{id:"asia",label:"Asia"},{id:"pacific",label:"Pacific & Oceania"}].map(l=>a.jsx("button",{onClick:()=>i(l.id),style:{padding:"12px 24px",fontSize:"11px",letterSpacing:"0.12em",textTransform:"uppercase",borderRadius:"100px",background:r===l.id?"#FE6E46":"rgba(255, 255, 255, 0.03)",color:r===l.id?"#0F0F2E":"#F4F1E8",border:r===l.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.1)",fontWeight:"700",cursor:"pointer",transition:"all 0.3s ease",whiteSpace:"nowrap"},children:l.label},l.id))}),a.jsx("div",{className:"programs-cards-grid",children:o.map(l=>a.jsxs("div",{id:`residency-card-${l.id}`,style:{background:"rgba(255, 255, 255, 0.02)",border:n===l.id?"1.5px solid #FE6E46":"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"24px",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"space-between",backdropFilter:"blur(12px)",boxShadow:n===l.id?"0 24px 60px rgba(254, 110, 70, 0.22)":"0 20px 50px rgba(0,0,0,0.3)"},className:"service-h-card",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{height:"220px",width:"100%",backgroundImage:`linear-gradient(to bottom, rgba(15,15,46,0.15), rgba(15,15,46,0.92)), url(${l.image})`,backgroundSize:"cover",backgroundPosition:"center",padding:"20px",display:"flex",flexDirection:"column",justifyContent:"space-between",boxSizing:"border-box"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[a.jsx("span",{className:"notranslate",translate:"no",style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",background:"rgba(15, 15, 46, 0.85)",backdropFilter:"blur(10px)",padding:"6px 14px",borderRadius:"100px",fontWeight:700,border:"1px solid rgba(254, 110, 70, 0.3)",textTransform:"uppercase"},children:l.tag}),a.jsxs("span",{style:{fontSize:"9px",fontWeight:700,letterSpacing:"0.1em",color:"#FFFFFF",background:"rgba(192, 158, 93, 0.9)",backdropFilter:"blur(8px)",padding:"5px 12px",borderRadius:"100px"},children:["⏱ ",l.timeline]})]}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"10px"},children:[a.jsx("h2",{className:"notranslate",translate:"no",style:{font:"500 28px/1 var(--font-serif)",color:"#FFFFFF",margin:0},children:l.country}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("span",{style:{display:"block",fontSize:"8px",letterSpacing:"0.15em",color:"rgba(255,255,255,0.6)",textTransform:"uppercase"},children:"FROM"}),a.jsx("span",{style:{fontSize:"18px",font:"500 18px var(--font-serif)",color:"#C09E5D",fontWeight:600},children:l.minInvestment})]})]})]}),a.jsxs("div",{style:{padding:"24px 20px 16px"},children:[a.jsx("p",{style:{fontSize:"13px",lineHeight:"1.7",color:"rgba(244, 241, 232, 0.7)",marginBottom:"24px"},children:l.summary}),a.jsxs("div",{style:{marginBottom:"24px",background:"rgba(255,255,255,0.025)",padding:"16px",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.05)"},children:[a.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#FE6E46",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Key Strategic Benefits"}),a.jsx("ul",{style:{paddingLeft:"0",margin:0,fontSize:"12px",color:"#F4F1E8",lineHeight:"1.7",listStyle:"none"},children:l.highlights.map((u,B)=>a.jsxs("li",{style:{marginBottom:"6px",display:"flex",gap:"8px",alignItems:"flex-start"},children:[a.jsx("span",{style:{color:"#FE6E46",fontSize:"10px"},children:"✦"}),a.jsx("span",{style:{color:"rgba(244,241,232,0.9)"},children:u})]},B))})]}),a.jsxs("div",{style:{marginBottom:"24px"},children:[a.jsx("div",{style:{fontSize:"8px",letterSpacing:"0.22em",color:"#C09E5D",fontWeight:700,marginBottom:"10px",textTransform:"uppercase"},children:"Investment Routes"}),l.investments.map((u,B)=>a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.06)",fontSize:"12px",gap:"10px"},children:[a.jsx("span",{style:{color:"rgba(244,241,232,0.7)"},children:u.label}),a.jsx("span",{style:{color:"#FFFFFF",fontWeight:"600",whiteSpace:"nowrap"},children:u.price})]},B))]})]})]}),a.jsx("div",{style:{padding:"0 20px 24px"},children:a.jsx("button",{onClick:()=>e&&e("contact"),className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",letterSpacing:"0.2em",borderRadius:"100px",textAlign:"center",fontWeight:"700"},children:"REQUEST PRIVATE DOSSIER ↗"})})]},l.id))})]}),a.jsx("style",{children:`
        .page-hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 60px; align-items: end; margin-bottom: 50px; }
        .filter-tabs-container { display: flex; gap: 12px; padding-bottom: 16px; margin-bottom: 40px; border-bottom: 1px solid rgba(255,255,255,0.08); overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .filter-tabs-container::-webkit-scrollbar { display: none; }
        .programs-cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 32px; }
        @media (max-width: 900px) {
          .page-hero-grid { display: grid; grid-template-columns: 1fr !important; gap: 24px !important; margin-bottom: 36px !important; }
          .programs-cards-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `})]})}const jF="/GBL/assets/bronze-i9wdIFBW.png",VF="/GBL/assets/gold-ENnH9as-.png",MF="/GBL/assets/plat-DPZscrS-.png",GF="/GBL/assets/white-rgvQlv1m.png",HF="/GBL/assets/black-eXcjGUL-.png",SB=[{id:"ltr-realestate",tabLabel:"01 · LTR BY REAL ESTATE",eyebrow:"THAILAND LONG-TERM RESIDENT VISA · WEALTHY GLOBAL CITIZEN",title:"Long-Term Residency",titleItalic:"by Real Estate.",heroImage:"https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1800&q=85",imageCaption:"Bangkok Prime Skyline & Luxury Residences",familyImage:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",overview:"A premier 10-year residency pathway tailored for international property investors and global citizens. Designed for seamless long-term living, the program grants VIP airport fast-track privileges, annual immigration reporting, and tax exemptions on foreign-sourced income.",highlights:[{label:"VISA DURATION",value:"10 Years (5+5 Renewable)"},{label:"ASSET REQUIREMENT",value:"USD 1M Total (Min. 500k Thai Property)"},{label:"FAMILY INCLUSION",value:"Up to 4 Dependents"},{label:"PROCESSING TIME",value:"1 – 3 Months"}],familyDetails:["Legal Spouse (No age limit; legally married same-sex spouses eligible)","Children & Step-children until 20 years of age","Up to 4 dependents permitted per main applicant"],investmentSummary:{headline:"USD 1,000,000 Total Personal Assets (Including At Least USD 500,000 in Thai Real Estate)",subNote:"Accompanied by one of the following financial safeguards:",options:[{title:"Health Insurance Coverage",detail:"Minimum coverage of USD 50,000 per applicant valid in Thailand"},{title:"Cash Savings Deposit",detail:"Minimum USD 100,000 maintained in a savings account for 12+ months"}]},benefits:[{title:"10-Year Multiple-Entry Visa",desc:"Issued in two 5-year increments with full multiple-entry flexibility and renewal options."},{title:"VIP Airport Fast-Track",desc:"Complimentary fast-track immigration clearance at international airports without advance booking."},{title:"1-Year Immigration Reporting",desc:"Report once per year instead of the standard 90-day immigration check-in."},{title:"Foreign Income Tax Exemption",desc:"Complete exemption from Thai personal income tax on foreign-sourced income brought into Thailand."},{title:"Digital Work Permit (D-WP)",desc:"Eligible for a Digital Work Permit and exempt from the 4:1 Thai-to-foreigner employment ratio."},{title:"4 Family Dependents",desc:"Bring your spouse (any age) and children under 20 under the same long-term residency umbrella."}],fees:[{item:"Government Visa Fee (10 Years)",amount:"THB 50,000 / applicant (~USD 1,490)"},{item:"Advisory & Service Fee (First 5 Years)",amount:"THB 80,000 Main (~USD 2,380)  |  THB 20,000 Dependent (~USD 600)"},{item:"Advisory & Service Fee (5-Year Renewal)",amount:"THB 25,000 Main (~USD 750)  |  THB 15,000 Dependent (~USD 500)"}],documentSubtitle:"Select any requirement on the left to inspect its official formatting standard.",docSamples:[{code:"01",mockupType:"passport",tag:"PERSONAL IDENTIFICATION",title:"Passport Copy (Full Double-Page Scan)",summary:"Color scan of every page including blank pages, valid > 6 months with > 3 empty pages.",checklist:["Double-page spread color scan (all pages from cover to cover)","No water stains, physical damage, or glare over bio data","Minimum 6 months remaining validity & at least 3 blank visa pages"]},{code:"02",mockupType:"photo",tag:"BIOMETRIC PORTRAIT",title:"Digital Photo (2 × 2 Inches)",summary:"Studio-grade color portrait on a pure white background showing shoulders clearly.",checklist:["Exact 2 × 2 inch (51 × 51 mm) square aspect ratio","Plain white background without shadows or patterns","Full-face front view with shoulders clearly visible"]},{code:"03",mockupType:"insurance",tag:"SAFEGUARD OPTION A",title:"Health Insurance Policy (≥ USD 50,000)",summary:"Full policy schedule covering medical expenses in Thailand of at least USD 50,000.",checklist:["Certificate of Insurance showing ≥ USD 50,000 medical coverage","Membership insurance card & official premium payment receipt","Complete policy handbook / terms & conditions"]},{code:"04",mockupType:"bank",tag:"SAFEGUARD OPTION B",title:"12-Month Savings Account Statement",summary:"Bank statement proving ≥ USD 100,000 cash balance maintained over the past 12 months.",checklist:["Savings or fixed cash deposit account only (Thai or overseas bank)","Minimum balance of USD 100,000 maintained continuously for 12+ months","Investment or brokerage accounts cannot be used for this safeguard"]},{code:"05",mockupType:"property",tag:"THAI QUALIFYING ASSETS (≥ USD 500K)",title:"Thai Real Estate / Gov Bonds / Shares",summary:"Official Land Department agreements, Title Deeds (Chanote), and payment receipts.",checklist:["Condo / House / Villa: Official Purchase Agreement, Title Deed (Chanote) & payment slips","Leasehold: Registered 30-Year Land Lease Agreement issued by Land Authority","Bonds / Shares: Official Thai Gov Bond confirmation OR DBD, BOJ.5 & Audited Financials"]},{code:"06",mockupType:"overseas",tag:"OVERSEAS ASSETS (TO USD 1M TOTAL)",title:"Overseas Property & Financial Portfolio",summary:"Supporting asset statements to fulfill the USD 1,000,000 total net asset requirement.",checklist:["Overseas Real Estate: Purchase agreement, Title Deeds & prior-year utility receipts","Overseas Bank Savings: Latest official bank statement showing ending balance","Investment Portfolio: Latest brokerage/custodian statement showing ending valuation"]}],processSteps:[{step:"01",title:"Dossier & BOI Registration",detail:"Compile personal and asset records and file online via the official BOI LTR portal."},{step:"02",title:"Qualification Review (20 Days)",detail:"20 working days official screening and endorsement verification by BOI and partner agencies."},{step:"03",title:"Endorsement & Visa Collection",detail:"Settle government fee and collect the LTR Visa within 60 days in Bangkok or at a Thai Embassy."},{step:"04",title:"Digital Work Permit (Optional)",detail:"Collect your Digital Work Permit (D-WP) at the One Stop Service Center if required."}]},{id:"ltr-retirement",tabLabel:"02 · LTR BY RETIREMENT",eyebrow:"THAILAND LONG-TERM RESIDENT VISA · WEALTHY PENSIONER",title:"Long-Term Residency",titleItalic:"by Retirement.",heroImage:"https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1800&q=85",imageCaption:"Coastal Sanctuary & Luxury Resort Living",familyImage:"https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85",overview:"Designed specifically for affluent retirees aged 50 and above seeking a serene, tax-efficient home base in Thailand. Enjoy 10 years of uninterrupted residency, fast-track airport arrivals, and exemption on foreign pension or passive income.",highlights:[{label:"VISA DURATION",value:"10 Years (5+5 Renewable)"},{label:"AGE REQUIREMENT",value:"50+ Years Old"},{label:"PASSIVE INCOME",value:"USD 80k/yr (or 40k + 250k Assets)"},{label:"PROCESSING TIME",value:"1 – 3 Months"}],familyDetails:["Legal Spouse (No age limit; legally married same-sex spouses eligible)","Children & Step-children until 20 years of age","Up to 4 dependents permitted per main applicant"],investmentSummary:{headline:"Select One Qualifying Passive Income Structure Under Your Name:",subNote:"Combined with Health Insurance (USD 50,000+ for 10+ months) OR Bank Deposit (USD 100,000+ for 12+ months):",options:[{title:"Track A: Passive Income Only",detail:"Minimum USD 80,000/year in personal unearned/passive income"},{title:"Track B: Passive Income + Thai Assets",detail:"Minimum USD 40,000/year passive income + USD 250,000+ in Thai real estate or gov bonds"}]},benefits:[{title:"10-Year Multiple-Entry Visa",desc:"Split into two 5-year periods with seamless re-entry and renewal eligibility."},{title:"VIP Airport Fast-Track",desc:"Priority immigration clearance at international airports without prior reservation."},{title:"1-Year Immigration Reporting",desc:"Annual reporting replaces the traditional 90-day immigration check-in."},{title:"Foreign Income Tax Exemption",desc:"Foreign-sourced pensions, dividends, and passive income remitted to Thailand are tax-exempt."},{title:"Digital Work Permit Eligible",desc:"Option to obtain a Digital Work Permit without the 4:1 Thai employee ratio."},{title:"4 Family Dependents",desc:"Include your spouse (no age restriction) and children under 20."}],fees:[{item:"Government Visa Fee (10 Years)",amount:"THB 50,000 / applicant (~USD 1,490)"},{item:"Advisory & Service Fee (First 5 Years)",amount:"THB 80,000 Main (~USD 2,380)  |  THB 20,000 Dependent (~USD 600)"},{item:"Advisory & Service Fee (5-Year Renewal)",amount:"THB 25,000 Main (~USD 750)  |  THB 15,000 Dependent (~USD 500)"}],documentSubtitle:"Select any requirement on the left to inspect its official compliance standard.",docSamples:[{code:"01",mockupType:"passport",tag:"SECTION 01 · PERSONAL ID",title:"Passport Copy (≥ 6 Months Validity)",summary:"Clear scan of passport bio page and stamped pages with at least 2 blank pages.",checklist:["Minimum 6 months remaining validity from application date","At least 2 blank pages available for visa endorsement","Includes electronic Thailand Digital Arrival Card (TDAC)"]},{code:"02",mockupType:"photo",tag:"SECTION 01 · PORTRAIT",title:"2 × 2 Inch ID Photograph",summary:"White background portrait with both ears clearly visible (mobile photo accepted).",checklist:["Dimension 2 × 2 inches on a plain white background","Straight front-facing shot with both ears clearly visible","May be captured via mobile phone under even lighting"]},{code:"03",mockupType:"insurance",tag:"SECTION 01 · SAFEGUARD",title:"USD 50,000 Insurance or USD 100,000 Savings",summary:"Proof of medical coverage for 10+ months OR 12-month bank savings statement.",checklist:["Health Insurance policy with minimum USD 50,000 coverage (10+ months)","OR Bank statement showing USD 100,000+ savings over the past 12 months","Letter of verification / Thai police certificate (if applicable)"]},{code:"04",mockupType:"tax",tag:"SECTION 02 · PASSIVE INCOME",title:"Individual Income Tax Return",summary:"Official annual tax filings verifying unearned income (PND 90/91, Form 1040, SA100).",checklist:["Official tax return: PND 90/91, Form 1040, SA100, T1 General, BIR 60, etc.","Only unearned/passive income accepted (pensions, dividends, interest, rental)","Salaries, directors’ fees & employment allowances are NOT accepted"]},{code:"05",mockupType:"overseas",tag:"SECTION 02 · TRANSLATION STANDARD",title:"Certified English / Thai Translations",summary:"Notarized or certified translations for any supporting documents in other languages.",checklist:["Documents not originally in English or Thai must be translated","Certified or notarized translation in English or Thai only","Accompanied by supporting pension/dividend distribution statements"]}],processSteps:[{step:"01",title:"Dossier & BOI Registration",detail:"Upload personal records, tax returns, and insurance/savings proof via the BOI online system."},{step:"02",title:"Qualification Review (20 Days)",detail:"20 working days official document screening and qualification endorsement."},{step:"03",title:"Endorsement & Visa Collection",detail:"Pay government fee and collect the LTR Visa within 60 days in Bangkok or overseas consulates."},{step:"04",title:"Digital Work Permit (Optional)",detail:"Optional issuance of Digital Work Permit (D-WP) if required."}]},{id:"tpc",tabLabel:"03 · THAILAND PRIVILEGE CARD",eyebrow:"THAILAND ELITE MEMBERSHIP · BESPOKE LIFESTYLE",title:"Thailand",titleItalic:"Privilege Card.",heroImage:"https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1800&q=85",imageCaption:"VIP Concierge, Private Aviation & Luxury Hospitality",familyImage:"https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",overview:"Effortless 5 to 20+ year residency in Thailand with zero minimum stay requirements and no asset or income thresholds. Tailored for high-net-worth individuals and families seeking immediate prestige, airport concierge services, and curated lifestyle privileges.",highlights:[{label:"MEMBERSHIP TERM",value:"5 – 20+ Years"},{label:"MINIMUM STAY",value:"None Required"},{label:"ASSET REQUIREMENT",value:"No Minimum Investment"},{label:"FAMILY INCLUSION",value:"Unlimited Dependents"}],familyDetails:["Parents & Step-parents (No age limit)","Legal Spouse (Legally married same-sex marriages eligible)","Children & Step-children until 20 years of age (No limit on number of dependents)"],tpcPackages:[{tier:"Bronze Card",cardImg:jF,duration:"5 Years",primaryFee:"THB 650,000 (~USD 19,300)",suppFee:"—",remarks:"Available until 31 Dec 2026"},{tier:"Gold Card",cardImg:VF,duration:"5 Years",primaryFee:"THB 900,000 (~USD 26,670)",suppFee:"—",remarks:"20 Privilege Points / year"},{tier:"Platinum Card",cardImg:MF,duration:"10 Years",primaryFee:"THB 1,500,000 (~USD 44,460)",suppFee:"THB 1,000,000 (~USD 29,550)",remarks:"35 Privilege Points / year"},{tier:"Diamond Card",cardImg:GF,duration:"15 Years",primaryFee:"THB 2,500,000 (~USD 74,100)",suppFee:"THB 1,500,000 (~USD 44,326)",remarks:"55 Privilege Points / year"},{tier:"Reserve Card",cardImg:HF,duration:"20 Years+",primaryFee:"THB 5,000,000 (~USD 148,170)",suppFee:"THB 2,000,000 (~USD 59,101)",remarks:"By Invitation Only"}],benefits:[{title:"Zero Asset or Income Threshold",desc:"Qualify immediately via a one-time membership fee without real estate or income audits."},{title:"5 to 20+ Years Multiple-Entry",desc:"Long-term visa validity without annual renewal paperwork throughout your membership."},{title:"Elite Personal Assistant (EPA)",desc:"VIP airport arrival & departure greeting, fast-track immigration, and lounge access."},{title:"90-Day Reporting Concierge",desc:"Dedicated liaison staff handles mandatory 90-day immigration reporting on your behalf."},{title:"Annual Privilege Points",desc:"Redeem points for private jet/limousine transfers, annual health check-ups, golf, and spas."},{title:"Unlimited Family Inclusion",desc:"Extend supplementary memberships to spouses, children, and parents with no cap."}],fees:[{item:"Bronze (5 Yrs)  /  Gold (5 Yrs)",amount:"THB 650,000  /  THB 900,000 Primary"},{item:"Platinum (10 Yrs)  /  Diamond (15 Yrs)",amount:"THB 1,500,000  /  THB 2,500,000 Primary"},{item:"Reserve (20 Yrs+ · Invitation Only)",amount:"THB 5,000,000 Primary  |  THB 2,000,000 Supplementary"}],documentSubtitle:"Select any requirement on the left to inspect single or multiple nationality standards.",docSamples:[{code:"01",mockupType:"passport",tag:"SINGLE NATIONALITY APPLICANT",title:"Clear Color Passport Scan (> 1 Year)",summary:"High-resolution color scan with bearer signature page and at least 3 blank pages.",checklist:["More than 1-year remaining validity on current passport","At least 3 blank pages (not including the observation page)","Bearer signature page must be clearly visible and readable"]},{code:"02",mockupType:"photo",tag:"SINGLE NATIONALITY APPLICANT",title:"TPC Application Form & Color Photo",summary:"Signed Thailand Privilege Membership Application Form with high-res color portrait.",checklist:["Completed official Thailand Privilege Card application dossier","High-resolution color ID photograph on plain light background","Dependent relationship certificates (Marriage / Birth Certificate) if applicable"]},{code:"03",mockupType:"overseas",tag:"MULTIPLE NATIONALITIES · ADDITIONAL",title:"Original Nationality Passports & Renouncement",summary:"Color scans of all original passports and renouncement certificate (if applicable).",checklist:["All passports of original nationality (> 1-yr validity, ≥ 3 blank pages)","Includes any previous passport(s) where name or surname was changed","Official renouncement document if original nationality was renounced"]},{code:"04",mockupType:"bank",tag:"MULTIPLE NATIONALITIES · ADDITIONAL",title:"Proof of Income, Funds & 6-Month Residence",summary:"Verification of source of funds and permanent residence over the past 6 months.",checklist:["Documents verifying income and source of funds for membership fee","Proof of permanent residence covering the past 6 months (Thailand or abroad)","All non-English/Thai documents require certified translation"]}],processSteps:[{step:"01",title:"Tier Advisory & Selection",detail:"Select the optimal membership tier (Bronze through Reserve) aligned with your stay horizon."},{step:"02",title:"Background Verification",detail:"Submit passport scans and forms for official Thai immigration background screening."},{step:"03",title:"Membership Fee Settlement",detail:"Upon approval letter issuance, transfer membership fee directly to Thailand Privilege Card Co., Ltd."},{step:"04",title:"Activation & Visa Affixation",detail:"Receive Member ID and affix your 5-year multiple-entry visa upon arrival or in Bangkok."}]}];function UF({setCurrentPage:t}){return a.jsxs("header",{className:"th-full-hero",children:[a.jsx("img",{src:"https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=2200&q=90",alt:"Kingdom of Thailand",className:"th-full-hero-bg"}),a.jsx("div",{className:"th-full-hero-overlay"}),a.jsxs("div",{className:"th-full-hero-inner",children:[a.jsx("div",{className:"th-hero-top-bar",children:a.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#0F0F2E",background:"rgba(245, 242, 235, 0.88)",backdropFilter:"blur(10px)",borderColor:"rgba(15, 15, 46, 0.15)",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em",fontWeight:700},children:"← BACK TO OVERVIEW"})}),a.jsxs("div",{className:"th-hero-bottom-grid",children:[a.jsxs("div",{children:[a.jsx("span",{className:"th-kicker",children:"KINGDOM OF THAILAND · RESIDENCY SOLUTIONS"}),a.jsxs("h1",{className:"th-main-heading",children:["Thailand",a.jsx("br",{}),a.jsx("em",{children:"Long-Term Visas."})]})]}),a.jsxs("div",{className:"th-hero-lead-box",children:[a.jsxs("p",{className:"th-hero-lead",children:["Bespoke residency advisory across Thailand’s premier long-stay pathways — featuring the 10-year ",a.jsx("strong",{children:"LTR Visa"})," (Real Estate & Retirement) and the ",a.jsx("strong",{children:"Thailand Privilege Card"}),"."]}),a.jsxs("div",{className:"th-hero-locations",children:[a.jsx("span",{children:"BANGKOK · PHUKET · CHIANG MAI"}),a.jsx("b",{children:"5 to 20+ Years Residency Pathways"})]})]})]})]})]})}function zF({currentData:t}){return a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"th-feature-split",children:[a.jsxs("div",{className:"th-feature-text",children:[a.jsx("span",{className:"th-eyebrow",children:t.eyebrow}),a.jsxs("h2",{className:"th-section-h2",children:[t.title," ",a.jsx("em",{children:t.titleItalic})]}),a.jsx("p",{className:"th-lead-para",children:t.overview}),a.jsx("div",{className:"th-metrics-ledger",children:t.highlights.map((e,n)=>a.jsxs("div",{className:"th-metric-cell",children:[a.jsx("span",{children:e.label}),a.jsx("strong",{children:e.value})]},n))})]}),a.jsxs("div",{className:"th-feature-photo",children:[a.jsx("img",{src:t.heroImage,alt:t.title}),a.jsx("div",{className:"th-photo-caption",children:t.imageCaption})]})]}),a.jsxs("div",{className:"th-qual-grid",children:[a.jsxs("div",{className:"th-qual-col",children:[a.jsx("div",{className:"th-sub-img-box",children:a.jsx("img",{src:t.familyImage,alt:"Family & Lifestyle"})}),a.jsx("div",{className:"th-sub-label",children:"01 · FAMILY & DEPENDENTS"}),a.jsx("ul",{className:"th-editorial-list",children:t.familyDetails.map((e,n)=>a.jsxs("li",{children:[a.jsx("span",{className:"th-bullet-dash",children:"—"}),a.jsx("span",{children:e})]},n))})]}),t.investmentSummary&&a.jsxs("div",{className:"th-qual-col border-left",children:[a.jsx("div",{className:"th-sub-label",children:"02 · QUALIFYING CRITERIA"}),a.jsx("p",{className:"th-qual-headline",children:t.investmentSummary.headline}),a.jsx("p",{className:"th-qual-note",children:t.investmentSummary.subNote}),a.jsx("div",{className:"th-track-cards",children:t.investmentSummary.options.map((e,n)=>a.jsxs("div",{className:"th-track-item",children:[a.jsx("strong",{children:e.title}),a.jsx("span",{children:e.detail})]},n))})]}),t.tpcPackages&&a.jsxs("div",{className:"th-qual-col border-left",children:[a.jsx("div",{className:"th-sub-label",children:"02 · MEMBERSHIP PACKAGES"}),a.jsx("div",{style:{overflowX:"auto"},children:a.jsxs("table",{className:"th-ledger-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Tier"}),a.jsx("th",{children:"Term"}),a.jsx("th",{children:"Primary"}),a.jsx("th",{children:"Supplementary"}),a.jsx("th",{children:"Privileges"})]})}),a.jsx("tbody",{children:t.tpcPackages.map((e,n)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("div",{className:"tpc-tier-cell",children:[a.jsx("img",{src:e.cardImg,alt:e.tier,className:"tpc-card-thumb"}),a.jsx("strong",{children:e.tier})]})}),a.jsx("td",{children:e.duration}),a.jsx("td",{className:"accent-text",children:e.primaryFee}),a.jsx("td",{children:e.suppFee}),a.jsx("td",{className:"gold-text",children:e.remarks})]},n))})]})})]})]})]})}function JF({benefits:t,fees:e}){return a.jsx("section",{className:"th-section-white",children:a.jsxs("div",{className:"th-wrap",children:[a.jsxs("div",{style:{marginBottom:"32px"},children:[a.jsx("span",{className:"th-eyebrow",children:"PROGRAM ADVANTAGES"}),a.jsxs("h3",{className:"th-section-h3",children:["Key Benefits & ",a.jsx("em",{children:"Privileges"})]}),a.jsx("p",{className:"th-muted-sub",style:{marginBottom:0},children:"Designed to deliver seamless cross-border mobility, tax efficiency, and VIP hospitality throughout your stay in Thailand."})]}),a.jsx("div",{className:"th-benefits-ledger",children:t.map((n,r)=>a.jsxs("div",{className:"th-benefit-row",children:[a.jsxs("span",{className:"th-b-index",children:["0",r+1]}),a.jsxs("div",{children:[a.jsx("h4",{children:n.title}),a.jsx("p",{children:n.desc})]})]},r))}),e&&a.jsxs("div",{className:"th-fee-ledger-box",children:[a.jsx("div",{className:"th-fee-ledger-title",children:"OFFICIAL GOVERNMENT & ADVISORY FEES"}),a.jsx("div",{className:"th-fee-rows",children:e.map((n,r)=>a.jsxs("div",{className:"th-fee-line",children:[a.jsx("span",{className:"f-item",children:n.item}),a.jsx("span",{className:"f-amount",children:n.amount})]},r))})]})]})})}function qF({type:t}){switch(t){case"passport":return a.jsxs("div",{className:"spec-sheet passport-spread",children:[a.jsxs("div",{className:"spec-page left-page",children:[a.jsxs("div",{className:"spec-stamp-circle",children:["VISA",a.jsx("br",{}),"PAGE"]}),a.jsxs("div",{className:"spec-lines",children:[a.jsx("span",{}),a.jsx("span",{}),a.jsx("span",{className:"short"})]}),a.jsx("div",{className:"spec-tag-pill",children:"3+ BLANK PAGES"})]}),a.jsx("div",{className:"spec-spine"}),a.jsxs("div",{className:"spec-page right-page",children:[a.jsxs("div",{className:"spec-bio-top",children:[a.jsx("div",{className:"spec-avatar-box",children:"👤"}),a.jsxs("div",{className:"spec-bio-fields",children:[a.jsx("small",{children:"PASSPORT / BIO DATA"}),a.jsx("div",{className:"bar w80"}),a.jsx("div",{className:"bar w60"}),a.jsx("div",{className:"bar w90"})]})]}),a.jsxs("div",{className:"spec-mrz",children:["P<THAGLOBAL<<ASSETS<<CLIENT<<<<<<<<<<<",a.jsx("br",{}),"AA12345678THA8501019M3012315<<<<<<<<<04"]})]})]});case"photo":return a.jsxs("div",{className:"spec-sheet photo-specimen",children:[a.jsx("div",{className:"photo-dim-top",children:"← 2.0 INCHES (51 MM) →"}),a.jsxs("div",{className:"photo-frame-box",children:[a.jsx("div",{className:"photo-head-guide"}),a.jsxs("div",{className:"photo-silhouette",children:[a.jsx("div",{className:"s-head"}),a.jsx("div",{className:"s-shoulders"})]}),a.jsx("span",{className:"photo-bg-label",children:"PURE WHITE BG"})]}),a.jsx("div",{className:"photo-dim-note",children:"✓ Shoulders & Both Ears Clearly Visible"})]});case"insurance":return a.jsxs("div",{className:"spec-sheet doc-paper",children:[a.jsxs("div",{className:"paper-header",children:[a.jsx("span",{className:"paper-crest",children:"✚ INTERNATIONAL HEALTH POLICY"}),a.jsx("span",{className:"paper-status",children:"ACTIVE"})]}),a.jsxs("div",{className:"paper-highlight-box",children:[a.jsx("small",{children:"MINIMUM MEDICAL COVERAGE"}),a.jsx("strong",{children:"USD 50,000.00"})]}),a.jsxs("div",{className:"paper-rows",children:[a.jsxs("div",{children:[a.jsx("span",{children:"Policy Schedule & Benefit Summary"}),a.jsx("b",{children:"INCLUDED"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"Official Payment Receipt"}),a.jsx("b",{children:"INCLUDED"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"Membership Card & Handbook"}),a.jsx("b",{children:"INCLUDED"})]})]})]});case"bank":return a.jsxs("div",{className:"spec-sheet doc-paper",children:[a.jsxs("div",{className:"paper-header",children:[a.jsx("span",{className:"paper-crest",children:"🏛 CERTIFIED BANK STATEMENT"}),a.jsx("span",{className:"paper-status",children:"12 MONTHS"})]}),a.jsxs("div",{className:"paper-highlight-box gold",children:[a.jsx("small",{children:"MAINTAINED SAVINGS BALANCE"}),a.jsx("strong",{children:"≥ USD 100,000.00"})]}),a.jsxs("div",{className:"bank-bars",children:[a.jsx("div",{className:"b-bar",style:{height:"65%"}}),a.jsx("div",{className:"b-bar",style:{height:"72%"}}),a.jsx("div",{className:"b-bar",style:{height:"70%"}}),a.jsx("div",{className:"b-bar",style:{height:"85%"}}),a.jsx("div",{className:"b-bar",style:{height:"90%"}}),a.jsx("div",{className:"b-bar active",style:{height:"100%"}})]}),a.jsx("div",{className:"paper-foot-note",children:"Savings / Cash Deposit Account Only (12-Month History)"})]});case"property":return a.jsxs("div",{className:"spec-sheet doc-paper",children:[a.jsxs("div",{className:"paper-header",children:[a.jsx("span",{className:"paper-crest",children:"🏢 DEPARTMENT OF LANDS · TITLE DEED"}),a.jsx("span",{className:"paper-status",children:"CHANOTE"})]}),a.jsxs("div",{className:"paper-highlight-box",children:[a.jsx("small",{children:"QUALIFYING THAI ASSET VALUE"}),a.jsx("strong",{children:"≥ USD 500,000"})]}),a.jsxs("div",{className:"paper-rows",children:[a.jsxs("div",{children:[a.jsx("span",{children:"Official Building Purchase Agreement"}),a.jsx("b",{children:"VERIFIED"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"Title Deed (Chanote) / 30-Yr Lease"}),a.jsx("b",{children:"VERIFIED"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"Payment Slips & Transfer Receipts"}),a.jsx("b",{children:"VERIFIED"})]})]})]});case"tax":return a.jsxs("div",{className:"spec-sheet doc-paper",children:[a.jsxs("div",{className:"paper-header",children:[a.jsx("span",{className:"paper-crest",children:"📑 INDIVIDUAL INCOME TAX RETURN"}),a.jsx("span",{className:"paper-status",children:"ANNUAL"})]}),a.jsxs("div",{className:"paper-highlight-box gold",children:[a.jsx("small",{children:"UNEARNED / PASSIVE INCOME"}),a.jsx("strong",{children:"USD 80,000+ / YR"})]}),a.jsxs("div",{className:"paper-rows",children:[a.jsxs("div",{children:[a.jsx("span",{children:"Form PND 90/91 · Form 1040 · SA100"}),a.jsx("b",{children:"ACCEPTED"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"Pension, Dividends, Interest, Rental"}),a.jsx("b",{children:"ACCEPTED"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"Certified EN / TH Translation"}),a.jsx("b",{children:"REQUIRED"})]})]})]});default:return a.jsxs("div",{className:"spec-sheet doc-paper",children:[a.jsxs("div",{className:"paper-header",children:[a.jsx("span",{className:"paper-crest",children:"🌐 GLOBAL ASSET PORTFOLIO DOSSIER"}),a.jsx("span",{className:"paper-status",children:"VERIFIED"})]}),a.jsxs("div",{className:"paper-highlight-box",children:[a.jsx("small",{children:"COMBINED NET ASSET VALUATION"}),a.jsx("strong",{children:"USD 1,000,000+"})]}),a.jsxs("div",{className:"paper-rows",children:[a.jsxs("div",{children:[a.jsx("span",{children:"Overseas Title Deeds & Utility Bills"}),a.jsx("b",{children:"VERIFIED"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"Ending Bank / Brokerage Statement"}),a.jsx("b",{children:"VERIFIED"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"Certified English / Thai Translation"}),a.jsx("b",{children:"VERIFIED"})]})]})]})}}function KF({subtitle:t,docSamples:e,selectedDocIndex:n,setSelectedDocIndex:r}){const i=e[n]||e[0];return a.jsxs("div",{style:{marginBottom:"68px"},children:[a.jsxs("div",{style:{marginBottom:"28px"},children:[a.jsx("span",{className:"th-eyebrow",children:"COMPLIANCE DOSSIER · INTERACTIVE SPECIMEN"}),a.jsxs("h3",{className:"th-section-h3",children:["Required ",a.jsx("em",{children:"Documents"})]}),a.jsx("p",{className:"th-muted-sub",style:{marginBottom:0},children:t})]}),a.jsxs("div",{className:"th-specimen-studio",children:[a.jsx("div",{className:"th-specimen-list",children:e.map((s,o)=>{const l=o===n;return a.jsxs("button",{type:"button",className:`th-specimen-tab ${l?"active":""}`,onClick:()=>r(o),children:[a.jsx("span",{className:"sp-num",children:s.code}),a.jsxs("div",{className:"sp-text",children:[a.jsx("small",{children:s.tag}),a.jsx("strong",{children:s.title})]}),a.jsx("span",{className:"sp-arrow",children:"→"})]},o)})}),a.jsxs("div",{className:"th-specimen-preview",children:[a.jsx("div",{className:"th-specimen-stage",children:a.jsx(qF,{type:i.mockupType})}),a.jsxs("div",{className:"th-specimen-details",children:[a.jsxs("span",{className:"th-doc-cat",children:["DOC ",i.code," · ",i.tag]}),a.jsx("h4",{children:i.title}),a.jsx("p",{className:"sp-summary",children:i.summary}),a.jsx("ul",{className:"sp-checklist",children:i.checklist.map((s,o)=>a.jsxs("li",{children:[a.jsx("span",{className:"sp-check",children:"✓"}),a.jsx("span",{children:s})]},o))})]})]})]})]})}function WF({processSteps:t=[],openModal:e}){return a.jsx(a.Fragment,{children:a.jsxs("div",{className:"th-roadmap-section",children:[a.jsxs("div",{style:{marginBottom:"36px"},children:[a.jsx("span",{className:"th-eyebrow",children:"PROCESS TIMELINE"}),a.jsxs("h3",{className:"th-section-h3",children:["Application ",a.jsx("em",{children:"Roadmap"})]}),a.jsx("p",{className:"th-muted-sub",style:{marginBottom:0},children:"End-to-end concierge handling by Global Assets Thailand."})]}),a.jsx("div",{className:"th-dot-timeline-grid",children:t.map((n,r)=>a.jsxs("div",{className:"th-dot-node-item",children:[a.jsx("div",{className:"th-timeline-dot-outer",children:a.jsx("div",{className:"th-timeline-dot-inner",children:n.step})}),a.jsxs("div",{className:"th-timeline-dot-body",children:[a.jsxs("span",{className:"th-step-tag",children:["PHASE ",n.step]}),a.jsx("h4",{children:n.title}),a.jsx("p",{children:n.detail})]})]},r))})]})})}function QF({setCurrentPage:t,openModal:e,initialProgram:n}){const[r,i]=Z.useState(n||"ltr-realestate"),[s,o]=Z.useState(0);Z.useEffect(()=>{n&&(i(n),o(0)),window.scrollTo({top:0,behavior:"smooth"})},[n]);const l=SB.find(B=>B.id===r)||SB[0],u=B=>{i(B),o(0)};return a.jsxs("div",{className:"th-editorial-page",children:[a.jsx(UF,{setCurrentPage:t}),a.jsx("div",{className:"th-cream-tabs-wrapper",id:"th-program-tabs",children:a.jsx("div",{className:"th-wrap",children:a.jsx("div",{className:"th-tabs-bar",children:SB.map(B=>a.jsx("button",{className:`th-tab-btn ${r===B.id?"active":""}`,onClick:()=>u(B.id),children:B.tabLabel},B.id))})})}),a.jsx("section",{className:"th-section-ivory",children:a.jsx("div",{className:"th-wrap",children:a.jsx(zF,{currentData:l})})}),a.jsx(JF,{benefits:l.benefits,fees:l.fees}),a.jsx("section",{className:"th-section-ivory",children:a.jsxs("div",{className:"th-wrap",children:[a.jsx(KF,{subtitle:l.documentSubtitle,docSamples:l.docSamples,selectedDocIndex:s,setSelectedDocIndex:o}),a.jsx(WF,{processSteps:l.processSteps,openModal:e})]})})]})}const DC="/GBL/assets/Building%20a%20global%20legacy-DEVzX_oU.png",wC="/GBL/assets/shrew-C1dZUOa5.jpg",bC="/GBL/assets/Speaker-BC_W0kdC.png",YF="/GBL/assets/bath1-K65w7ufZ.jpg",$F="/GBL/assets/bath2-B4zs6qAs.jpg",XF="/GBL/assets/bath3-DKhq1gHI.jpg",ZF="/GBL/assets/bath4-BOhGJK_X.jpg",eA="/GBL/assets/bath5-BdgJfi51.jpg",tA="/GBL/assets/Shrewsbury1-BMA63qeU.jpg",nA="/GBL/assets/Shrewsbury2-CZ7ujJ3V.jpg",rA="/GBL/assets/Shrewsbury3-CJ1wNpHt.jpg",iA="/GBL/assets/Shrewsbury4-b9zUaOgb.jpg",sA="/GBL/assets/Shrewsbury5-M2scMIqg.jpg",oA="/GBL/assets/dr1-BYyTGljx.jpg",aA="/GBL/assets/dr2-D5_Y_lkD.jpg",lA="/GBL/assets/dr3-BfuIy9ZT.jpg",cA="/GBL/assets/dr4-D3Wyaxn8.jpg",uA="/GBL/assets/dr5-cGq3PG1G.jpg",BA=[{id:"upcoming-greece",filterKey:"UPCOMING",ribbonText:"UPCOMING · 10 JAN 2027",badge:"✦ GBL EXCLUSIVE EVENT · RSVP ONLY",titleLine1:"Greece Golden Visa",titleLine2:"Property Investment Showcase",date:"SUNDAY, 10 JANUARY 2027",time:"Session 1: 12:00 – 2:00 PM  |  Session 2: 3:00 – 5:00 PM",venue:"The Stewards Box Room, RBSC (The Royal Bangkok Sports Club)",highlightLine:"🏛 Greece Residency  •  ✈️ Schengen Access  •  👨‍👩‍👧‍👦 Family Inclusion  •  🏢 Property Ownership",description:"Discover the benefits of the Greece Golden Visa at our private property investment showcase. Explore international property investment and global residency opportunities with first-hand insights from a leading Greek property developer.",ticketsHeading:"DISCOVER THE BENEFITS OF THE GREECE GOLDEN VISA",tickets:["Explore exceptional real estate and residency opportunities in Greece.","Gain first-hand insights from a leading Greek property developer.","Explore international property investment and global residency opportunities."],perks:"Limited Seats • Register via LINE: @globalassets  |  Email: hello@gblassets.com  |  www.gblassets.com",image:Kx},{id:"upcoming-rbsc",filterKey:"UPCOMING",ribbonText:"UPCOMING · 9 JAN 2027",badge:"✦ RBSC EXCLUSIVE · UPCOMING EVENT",titleLine1:"62nd Family Day",titleLine2:"Carnival 2027",date:"SATURDAY 9TH JANUARY 2027",time:"3:30 PM – 10:00 PM",venue:"RBSC Sports Field (The Royal Bangkok Sports Club)",highlightLine:"🎤 Live Concerts: Ice Sarunyu & Atom",description:"Join Global Assets at the 62nd RBSC Family Day Carnival! Enjoy a vibrant evening filled with live concerts by Ice Sarunyu & Atom, carnival festivities, and exclusive privileges at our booth.",ticketsHeading:"TICKET INFORMATION",tickets:["Table Ticket: THB 7,000 (Per Table / 10 Seats)","Members (RBSC & Polo Club / Registered Nanny): THB 300","Guests (Family Non-Members & Children of Guests): THB 900"],perks:"Tickets available online starting December 1, 2026 • Info: 02-028-7272 ext. 1150-1154 or LINE: @RBSC",image:qx}],hA=[{id:1,filterKey:"SEMINAR",category:"EXCLUSIVE PROPERTY & CITIZENSHIP SEMINAR",titleLine1:"Beyond Borders: Bath Property Investment",titleLine2:"& Global Citizenship",date:"10 JUL 2026",time:"Session 1: 12:00 – 14:00  |  Session 2: 15:00 – 17:00",location:"Lily's Restaurant, The Ritz-Carlton Hotel",description:'Unlock prime riverside living with exclusive investment opportunities at One Waterside, Bath, alongside insightful discussions on "Securing Your Legacy" and global citizenship pathways presented in collaboration with Henley & Partners.',subCaption:"Strictly limited to 30 guests (15 per session) • Exclusive Private 1-on-1 Consultation included",image:DC,album:[DC,YF,$F,XF,ZF,eA],agenda:[{time:"12:00 / 15:00",topic:"Registration & Welcome Coffee Networking"},{time:"12:30 / 15:30",topic:"Opening Keynote by GBL: The Bath Opportunity & Prime Living at One Waterside"},{time:"13:00 / 16:00",topic:"Global Residences & Citizenships by Investment by Henley & Partners"},{time:"13:30 / 16:30",topic:"Interactive Q&A & Advisory Discussion"},{time:"17:00 – 18:00",topic:"Exclusive 1-on-1 Private Consultation Sessions"}]},{id:2,filterKey:"LIFESTYLE",category:"ALUMNI REUNION & LIFESTYLE EXHIBITION",titleLine1:"Shrewsbury Alumni Homecoming",titleLine2:"& Reunion 2026",date:"28 AUG 2026",time:"18:30 – 22:00",location:"Shrewsbury International School Bangkok Riverside",description:"An exclusive alumni gathering in an elevated Club Lounge and Cocktail Party atmosphere. Guests enjoyed interactive activities including GBL Spin the Globe, lucky prize draws, and an exclusive live performance by Scrubb.",subCaption:"Attended by over 250 distinguished alumni • Sponsored by GBL Booth & Grand Lucky Draw",image:wC,album:[wC,tA,nA,rA,iA,sA],agenda:[{time:"18:30",topic:"Guest Registration & Passport Stamp Collection Kick-off"},{time:"19:00",topic:"Club Lounge & Business Networking Zone Open"},{time:"19:30",topic:"Interactive Engagement: Spin the Globe by GBL & Quick Quiz Challenge"},{time:"20:30",topic:"Exclusive Live Concert by Scrubb Band"},{time:"21:30",topic:"Grand Lucky Draw Ceremony (Signature Luggage with GBL Strap & Travel Vouchers)"}]},{id:3,filterKey:"WEALTH",category:"EXCLUSIVE UK WEALTH INVITATION",titleLine1:"How a UK Home Becomes",titleLine2:"a Multi-Generational Legacy",date:"23 – 26 SEP 2026",time:"Seminar: 23 Sep (14:00 – 17:00)  |  1:1 Sessions: 24–26 Sep",location:"The St. Regis Bangkok Hotel",description:"Transforming prime UK properties into enduring multi-generational legacies. An exclusive masterclass addressing inheritance tax architecture, wealth succession planning, and premier estate previews featuring Dr. Wit Sittivaekin.",subCaption:"Privilege reserved for GBL private clients • In-depth 30-minute private 1-on-1 consultations",image:bC,album:[bC,oA,aA,lA,cA,uA],agenda:[{time:"23 SEP (14:00 – 17:00)",topic:"Exclusive Keynote Seminar by Dr. Wit Sittivaekin (Single Session Only)"},{time:"KEYNOTE INSIGHTS",topic:"UK Real Estate Dynamics & Cross-Border Inheritance Tax Architecture"},{time:"24 – 26 SEP (10:00 – 17:00)",topic:"Private 1-on-1 Advisory Sessions (30 mins per client)"}]}];function dA({setCurrentPage:t,openModal:e}){const[n,r]=Z.useState("ALL"),[i,s]=Z.useState(null),[o,l]=Z.useState(null),[u,B]=Z.useState(null),h=n==="ALL"||n==="UPCOMING",p=n==="ALL"||n==="PAST",g=(m,v=0)=>{l(m),B(m.album[v]||m.album[0])};return a.jsxs("div",{className:"ep-page-root",children:[a.jsxs("div",{className:"ep-container",children:[a.jsx("button",{className:"pill-back-btn",onClick:()=>t&&t("home"),style:{color:"#0F0F2E",background:"#FFFFFF",borderColor:"rgba(15, 15, 46, 0.14)",marginBottom:"32px",padding:"10px 24px",fontSize:"10px",letterSpacing:"0.2em",fontWeight:700},children:"← BACK TO OVERVIEW"}),a.jsxs("div",{className:"ep-hero-grid",children:[a.jsxs("div",{children:[a.jsx("div",{className:"ey",style:{color:"#8A6D3B",letterSpacing:"0.24em",marginBottom:"14px",fontWeight:700,fontSize:"10.5px"},children:"OUR CURATED MEMORIES · UPCOMING & ARCHIVE"}),a.jsxs("h1",{className:"title",style:{fontSize:"clamp(36px, 5.2vw, 74px)",color:"#0F0F2E",margin:0,lineHeight:"0.98",fontWeight:500},children:["Events &",a.jsx("br",{}),a.jsx("em",{style:{color:"#FE6E46",fontStyle:"italic"},children:"Exclusive Gallery."})]})]}),a.jsx("div",{children:a.jsx("p",{style:{color:"rgba(15, 15, 46, 0.78)",fontSize:"15.5px",lineHeight:"1.8",margin:0,fontWeight:400},children:"Explore our upcoming private engagements alongside our curated portfolio of wealth seminars, international property showcases, and exclusive client gatherings hosted across Bangkok’s premier venues."})})]}),a.jsxs("div",{className:"ep-stats-bar",children:[a.jsxs("div",{children:[a.jsx("span",{children:"UPCOMING SHOWCASES"}),a.jsx("b",{style:{color:"#FE6E46"},children:"Greece Visa & RBSC · Jan 2027"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"SIGNATURE VENUES"}),a.jsx("b",{children:"RBSC, The Ritz-Carlton & St. Regis"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"ADVISORY FORMAT"}),a.jsx("b",{children:"Showcases, Keynotes & 1-on-1s"})]}),a.jsxs("div",{children:[a.jsx("span",{children:"STATUS"}),a.jsx("b",{children:"RSVP & Guest Registration Open"})]})]}),a.jsx("div",{className:"ep-filter-bar",children:[{key:"ALL",label:"ALL EVENTS"},{key:"UPCOMING",label:"UPCOMING EVENTS"},{key:"PAST",label:"PAST EVENTS"}].map(m=>a.jsx("button",{className:`ep-filter-btn ${m.key==="UPCOMING"?"upcoming-tab":""} ${n===m.key?"active":""}`,onClick:()=>r(m.key),children:m.label},m.key))}),h&&a.jsxs("div",{className:"ep-upcoming-section",children:[a.jsxs("div",{className:"ep-section-divider",children:[a.jsx("span",{className:"ep-dot-pulse"}),a.jsx("span",{children:"UPCOMING ENGAGEMENTS · SAVE THE DATE"})]}),a.jsx("div",{className:"events-stack",children:BA.map((m,v)=>{const F=String(v+1).padStart(2,"0");return a.jsxs("article",{className:"ep-upcoming-card",children:[a.jsx("div",{className:"ep-upcoming-media-col",children:a.jsxs("div",{className:"ep-upcoming-poster-box",onClick:()=>{l({titleLine1:m.titleLine1,titleLine2:m.titleLine2,location:m.venue,date:m.date,album:[m.image]}),B(m.image)},children:[a.jsx("img",{src:m.image,alt:m.titleLine1}),a.jsx("div",{className:"ep-upcoming-num-badge",children:F}),a.jsx("div",{className:"ep-upcoming-ribbon",children:m.ribbonText}),a.jsx("div",{className:"ep-upcoming-zoom-hint",children:"🔍 Inspect Full Poster"})]})}),a.jsxs("div",{className:"ep-upcoming-body",children:[a.jsxs("div",{children:[a.jsx("span",{className:"ep-upcoming-badge",children:m.badge}),a.jsxs("h2",{className:"ep-upcoming-title",children:[m.titleLine1," ",a.jsx("em",{children:m.titleLine2})]}),a.jsxs("div",{className:"ep-upcoming-meta-grid",children:[a.jsxs("div",{className:"ep-up-meta-cell",children:[a.jsx("small",{children:"DATE & SCHEDULE"}),a.jsx("strong",{children:m.date}),a.jsx("span",{children:m.time})]}),a.jsxs("div",{className:"ep-up-meta-cell",children:[a.jsx("small",{children:"VENUE & HIGHLIGHTS"}),a.jsx("strong",{children:m.venue}),a.jsx("span",{children:m.highlightLine})]})]}),a.jsx("p",{className:"ep-upcoming-desc",children:m.description}),a.jsxs("div",{className:"ep-upcoming-tickets",children:[a.jsx("div",{className:"ep-up-ticket-head",children:m.ticketsHeading}),a.jsx("ul",{children:m.tickets.map((j,x)=>a.jsxs("li",{children:[a.jsx("span",{className:"t-bullet",children:"✦"}),a.jsx("span",{children:j})]},x))})]}),a.jsxs("div",{className:"ep-upcoming-perks",children:["✦ ",m.perks]})]}),a.jsxs("div",{className:"ep-upcoming-actions",children:[a.jsx("button",{className:"ep-up-btn primary",onClick:()=>e&&e(),children:"REGISTER / INQUIRE NOW ↗"}),a.jsx("button",{className:"ep-up-btn secondary",onClick:()=>{l({titleLine1:m.titleLine1,titleLine2:m.titleLine2,location:m.venue,date:m.date,album:[m.image]}),B(m.image)},children:"VIEW OFFICIAL POSTER"})]})]})]},m.id)})})]}),p&&a.jsxs("div",{children:[a.jsx("div",{className:"ep-section-divider past",children:a.jsx("span",{children:"PAST EVENTS & CURATED ARCHIVE"})}),a.jsx("div",{className:"events-stack",children:hA.map(m=>{const v=String(m.id).padStart(2,"0");return a.jsxs("article",{className:"ep-clean-card",children:[a.jsxs("div",{className:"ep-card-media",onClick:()=>g(m,0),children:[a.jsx("img",{src:m.image,alt:m.titleLine1}),a.jsx("div",{className:"ep-card-num-badge",children:v}),a.jsxs("div",{className:"ep-album-pill",children:["📷 View Full Gallery (",m.album.length," Photos)"]})]}),a.jsxs("div",{className:"ep-card-body",children:[a.jsxs("div",{children:[a.jsx("span",{className:"ep-category-tag",children:m.category}),a.jsxs("h2",{className:"ep-card-title",children:[m.titleLine1," ",a.jsx("em",{children:m.titleLine2})]}),a.jsxs("div",{className:"ep-meta-grid",children:[a.jsxs("div",{className:"ep-meta-cell",children:[a.jsx("small",{children:"DATE & SCHEDULE"}),a.jsx("strong",{children:m.date}),a.jsx("span",{children:m.time})]}),a.jsxs("div",{className:"ep-meta-cell",children:[a.jsx("small",{children:"VENUE LOCATION"}),a.jsx("strong",{children:m.location})]})]}),a.jsx("p",{className:"ep-card-desc",children:m.description}),a.jsxs("div",{className:"ep-highlight-note",children:[a.jsx("span",{children:"✦"}),a.jsx("span",{children:m.subCaption})]}),a.jsxs("div",{className:"ep-gallery-strip",children:[a.jsxs("div",{className:"ep-gallery-head",children:[a.jsx("span",{children:"EVENT ATMOSPHERE HIGHLIGHTS"}),a.jsxs("button",{type:"button",onClick:()=>g(m,0),children:["Open Lightbox (",m.album.length,") ↗"]})]}),a.jsx("div",{className:"ep-thumbs-row",children:m.album.slice(0,5).map((F,j)=>a.jsxs("div",{className:"ep-thumb-item",onClick:()=>g(m,j),children:[a.jsx("img",{src:F,alt:`${m.titleLine1} ${j+1}`}),j===4&&m.album.length>5&&a.jsxs("div",{className:"ep-thumb-more",children:["+",m.album.length-4]})]},j))})]})]}),a.jsxs("div",{className:"ep-card-actions",children:[a.jsx("button",{className:"ep-btn primary",onClick:()=>s(m),children:"VIEW AGENDA & DETAILS ↗"}),a.jsx("button",{className:"ep-btn secondary",onClick:()=>g(m,0),children:"EVENT ALBUM 📷"})]})]})]},m.id)})})]})]}),i&&a.jsx("div",{className:"ep-modal-overlay",onClick:()=>s(null),children:a.jsxs("div",{className:"ep-modal-card",onClick:m=>m.stopPropagation(),children:[a.jsx("button",{className:"ep-modal-close",onClick:()=>s(null),children:"✕"}),a.jsxs("div",{className:"ep-modal-header",children:[a.jsx("span",{className:"ep-category-tag",children:i.category}),a.jsxs("h3",{children:[i.titleLine1," ",i.titleLine2]})]}),a.jsxs("div",{className:"ep-modal-body",children:[a.jsx("div",{className:"ep-modal-img-wrapper",children:a.jsx("img",{src:i.image,alt:i.titleLine1})}),a.jsxs("div",{className:"ep-modal-meta-row",children:[a.jsxs("div",{children:[a.jsx("small",{children:"DATE & TIME"}),a.jsx("strong",{children:i.date}),a.jsx("span",{children:i.time})]}),a.jsxs("div",{children:[a.jsx("small",{children:"VENUE"}),a.jsx("strong",{children:i.location})]})]}),a.jsxs("div",{className:"ep-modal-desc",children:[a.jsx("small",{children:"EVENT OVERVIEW"}),a.jsx("p",{children:i.description})]}),i.agenda&&a.jsxs("div",{className:"ep-modal-agenda",children:[a.jsx("small",{children:"KEY AGENDA"}),a.jsx("div",{className:"ep-agenda-list",children:i.agenda.map((m,v)=>a.jsxs("div",{className:"ep-agenda-row",children:[a.jsx("span",{className:"ag-time",children:m.time}),a.jsx("span",{className:"ag-topic",children:m.topic})]},v))})]}),a.jsxs("div",{className:"ep-modal-notice",children:["✦ ",i.subCaption]})]})]})}),o&&a.jsx("div",{className:"ep-modal-overlay",onClick:()=>l(null),children:a.jsxs("div",{className:"ep-album-card",onClick:m=>m.stopPropagation(),children:[a.jsx("button",{className:"ep-modal-close",onClick:()=>l(null),children:"✕"}),a.jsxs("div",{className:"ep-album-header",children:[a.jsx("span",{className:"ep-category-tag",children:"CURATED ATMOSPHERE & MEMORIES"}),a.jsxs("h3",{children:[o.titleLine1," ",o.titleLine2]}),a.jsxs("p",{children:[o.location,"  •  ",o.date]})]}),a.jsx("div",{className:"ep-album-viewer",children:a.jsx("img",{src:u||o.album[0],alt:"Active View"})}),o.album.length>1&&a.jsx("div",{className:"ep-album-grid",children:o.album.map((m,v)=>a.jsx("div",{className:`ep-album-grid-item ${u===m?"selected":""}`,onClick:()=>B(m),children:a.jsx("img",{src:m,alt:`Photo ${v+1}`})},v))})]})}),a.jsx("style",{children:`
        .ep-page-root {
          background: #F5F2EB;
          color: #0F0F2E;
          min-height: 100vh;
          padding-top: 105px;
          padding-bottom: 100px;
        }

        .ep-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .ep-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 48px;
          align-items: end;
          margin-bottom: 44px;
        }

        .ep-stats-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 24px 0;
          border-top: 1px solid rgba(15, 15, 46, 0.12);
          border-bottom: 1px solid rgba(15, 15, 46, 0.12);
          margin-bottom: 40px;
        }

        .ep-stats-bar span {
          display: block;
          font-size: 9.5px;
          letter-spacing: 0.2em;
          color: #8A6D3B;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .ep-stats-bar b {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 20px;
          font-weight: 500;
          color: #0F0F2E;
        }

        /* Filter Bar */
        .ep-filter-bar {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 44px;
        }

        .ep-filter-btn {
          background: #FFFFFF;
          border: 1px solid rgba(15, 15, 46, 0.12);
          color: #0F0F2E;
          padding: 11px 24px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 4px 12px rgba(15, 15, 46, 0.03);
        }

        .ep-filter-btn.upcoming-tab {
          border-color: rgba(192, 158, 93, 0.65);
          color: #8A6D3B;
        }

        .ep-filter-btn:hover {
          border-color: #FE6E46;
          color: #FE6E46;
        }

        .ep-filter-btn.active {
          background: #FE6E46;
          border-color: #FE6E46;
          color: #FFFFFF;
          box-shadow: 0 8px 22px rgba(254, 110, 70, 0.3);
        }

        /* Section Dividers */
        .ep-section-divider {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #FE6E46;
          margin-bottom: 18px;
        }

        .ep-section-divider.past {
          color: #8A6D3B;
          margin-top: 12px;
        }

        .ep-dot-pulse {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #FE6E46;
          box-shadow: 0 0 0 4px rgba(254, 110, 70, 0.22);
          animation: epPulse 1.8s infinite;
        }

        @keyframes epPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
        }

        /* 🌟 UPCOMING EVENTS STACKED CARDS */
        .ep-upcoming-section {
          margin-bottom: 56px;
        }

        .events-stack {
          display: flex;
          flex-direction: column;
          gap: 36px;
        }

        .ep-upcoming-card {
          display: grid;
          grid-template-columns: 400px 1fr;
          background: linear-gradient(145deg, #13133D 0%, #0A0A22 100%);
          border: 1.5px solid #C09E5D;
          border-radius: 26px;
          overflow: hidden;
          color: #F4F1E8;
          width: 100%;
          align-items: center;
          padding: 28px 36px 28px 28px;
          gap: 36px;
          box-sizing: border-box;
          box-shadow: 0 24px 60px rgba(15, 15, 46, 0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ep-upcoming-card:hover {
          box-shadow: 0 28px 70px rgba(15, 15, 46, 0.28);
        }

        .ep-upcoming-media-col {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }

        .ep-upcoming-poster-box {
          position: relative;
          width: 100%;
          border-radius: 18px;
          overflow: hidden;
          line-height: 0;
          cursor: pointer;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
        }

        .ep-upcoming-poster-box img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 18px;
          transition: transform 0.45s ease;
        }

        .ep-upcoming-poster-box:hover img {
          transform: scale(1.03);
        }

        .ep-upcoming-num-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #FFFFFF;
          color: #0F0F2E;
          font-family: var(--font-serif, Georgia, serif);
          font-size: 15px;
          font-weight: 700;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
        }

        .ep-upcoming-ribbon {
          position: absolute;
          top: 16px;
          right: 16px;
          background: #FE6E46;
          color: #FFFFFF;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          line-height: 1.2;
          padding: 7px 14px;
          border-radius: 100px;
          box-shadow: 0 6px 18px rgba(254, 110, 70, 0.45);
        }

        .ep-upcoming-zoom-hint {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(10, 10, 34, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(192, 158, 93, 0.5);
          color: #F4F1E8;
          font-size: 11px;
          font-weight: 600;
          line-height: 1.2;
          padding: 7px 14px;
          border-radius: 100px;
        }

        .ep-upcoming-body {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-self: stretch;
          gap: 24px;
          padding: 6px 0;
        }

        .ep-upcoming-badge {
          display: inline-block;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #FE6E46;
          background: rgba(254, 110, 70, 0.14);
          border: 1px solid rgba(254, 110, 70, 0.35);
          padding: 5px 14px;
          border-radius: 100px;
          margin-bottom: 12px;
        }

        .ep-upcoming-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 500;
          color: #FFFFFF;
          line-height: 1.15;
          margin: 0 0 20px 0;
        }

        .ep-upcoming-title em {
          font-style: italic;
          color: #DFC078;
        }

        .ep-upcoming-meta-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 16px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(192, 158, 93, 0.3);
          border-radius: 14px;
          padding: 14px 18px;
          margin-bottom: 18px;
        }

        .ep-up-meta-cell small {
          display: block;
          font-size: 9px;
          letter-spacing: 0.16em;
          color: #DFC078;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .ep-up-meta-cell strong {
          display: block;
          font-size: 13.5px;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.35;
        }

        .ep-up-meta-cell span {
          display: block;
          font-size: 12px;
          color: rgba(244, 241, 232, 0.78);
          margin-top: 3px;
        }

        .ep-upcoming-desc {
          font-size: 14.5px;
          line-height: 1.75;
          color: rgba(244, 241, 232, 0.88);
          margin: 0 0 18px 0;
        }

        .ep-upcoming-tickets {
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 14px;
          padding: 14px 18px;
          margin-bottom: 14px;
        }

        .ep-up-ticket-head {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #FE6E46;
          margin-bottom: 8px;
        }

        .ep-upcoming-tickets ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 13px;
          color: #F4F1E8;
        }

        .ep-upcoming-tickets li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .t-bullet {
          color: #DFC078;
          font-size: 11px;
        }

        .ep-upcoming-perks {
          font-size: 12px;
          color: #DFC078;
          background: rgba(192, 158, 93, 0.14);
          border: 1px solid rgba(192, 158, 93, 0.3);
          padding: 10px 16px;
          border-radius: 12px;
          line-height: 1.5;
        }

        .ep-upcoming-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .ep-up-btn {
          padding: 14px 28px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .ep-up-btn.primary {
          background: #FE6E46;
          border: 1px solid #FE6E46;
          color: #FFFFFF;
          box-shadow: 0 8px 24px rgba(254, 110, 70, 0.35);
        }

        .ep-up-btn.primary:hover {
          background: #FFFFFF;
          border-color: #FFFFFF;
          color: #0F0F2E;
        }

        .ep-up-btn.secondary {
          background: transparent;
          border: 1px solid rgba(223, 192, 120, 0.5);
          color: #DFC078;
        }

        .ep-up-btn.secondary:hover {
          background: rgba(223, 192, 120, 0.12);
          color: #FFFFFF;
        }

        /* Clean High-Contrast Editorial Cards (Past Events) */
        .ep-clean-card {
          display: grid;
          grid-template-columns: 420px 1fr;
          background: #FFFFFF;
          border: 1px solid rgba(15, 15, 46, 0.08);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(15, 15, 46, 0.06);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .ep-clean-card:hover {
          border-color: rgba(254, 110, 70, 0.4);
          box-shadow: 0 24px 60px rgba(15, 15, 46, 0.1);
        }

        .ep-card-media {
          position: relative;
          min-height: 460px;
          background: #0F0F2E;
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
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #FFFFFF;
          color: #0F0F2E;
          font-family: var(--font-serif, Georgia, serif);
          font-size: 16px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
        }

        .ep-album-pill {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background: rgba(15, 15, 46, 0.9);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
          padding: 9px 18px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 600;
          transition: background 0.25s ease;
        }

        .ep-card-media:hover .ep-album-pill {
          background: #FE6E46;
        }

        .ep-card-body {
          padding: 36px 40px;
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
          margin-bottom: 8px;
        }

        .ep-card-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(24px, 2.4vw, 34px);
          font-weight: 500;
          color: #0F0F2E;
          line-height: 1.2;
          margin: 0 0 20px 0;
        }

        .ep-card-title em {
          font-style: italic;
          color: #FE6E46;
        }

        .ep-meta-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 16px;
          background: #FAF8F3;
          border: 1px solid rgba(15, 15, 46, 0.08);
          border-radius: 14px;
          padding: 14px 18px;
          margin-bottom: 18px;
        }

        .ep-meta-cell small {
          display: block;
          font-size: 9px;
          letter-spacing: 0.16em;
          color: #8A6D3B;
          font-weight: 700;
          margin-bottom: 3px;
        }

        .ep-meta-cell strong {
          display: block;
          font-size: 13.5px;
          font-weight: 700;
          color: #0F0F2E;
          line-height: 1.35;
        }

        .ep-meta-cell span {
          display: block;
          font-size: 12px;
          color: rgba(15, 15, 46, 0.72);
          margin-top: 2px;
        }

        .ep-card-desc {
          font-size: 14.5px;
          line-height: 1.75;
          color: rgba(15, 15, 46, 0.82);
          margin: 0 0 14px 0;
        }

        .ep-highlight-note {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          font-weight: 600;
          color: #8A6D3B;
          margin-bottom: 20px;
        }

        .ep-highlight-note span:first-child {
          color: #FE6E46;
        }

        .ep-gallery-strip {
          background: #FAF8F3;
          border: 1px solid rgba(15, 15, 46, 0.08);
          border-radius: 14px;
          padding: 12px 14px;
        }

        .ep-gallery-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
          font-size: 10.5px;
          letter-spacing: 0.1em;
        }

        .ep-gallery-head span {
          color: #8A6D3B;
          font-weight: 700;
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
          border: 1px solid rgba(15, 15, 46, 0.1);
          transition: transform 0.2s ease, border-color 0.2s ease;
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
          background: rgba(15, 15, 46, 0.78);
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
          padding: 13px 26px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .ep-btn.primary {
          background: #0F0F2E;
          border: 1px solid #0F0F2E;
          color: #FFFFFF;
        }

        .ep-btn.primary:hover {
          background: #FE6E46;
          border-color: #FE6E46;
        }

        .ep-btn.secondary {
          background: #FFFFFF;
          border: 1px solid rgba(15, 15, 46, 0.22);
          color: #0F0F2E;
        }

        .ep-btn.secondary:hover {
          border-color: #FE6E46;
          color: #FE6E46;
        }

        /* Bottom VIP CTA Banner */
        .ep-cta-banner {
          margin-top: 64px;
          background: #FFFFFF;
          border: 1px solid rgba(15, 15, 46, 0.1);
          border-radius: 24px;
          padding: 36px 42px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 32px;
          box-shadow: 0 16px 40px rgba(15, 15, 46, 0.05);
        }

        .ep-cta-banner h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 28px;
          font-weight: 500;
          color: #0F0F2E;
          margin: 0 0 8px 0;
        }

        .ep-cta-banner p {
          font-size: 14px;
          color: rgba(15, 15, 46, 0.75);
          margin: 0;
          max-width: 620px;
          line-height: 1.65;
        }

        .ep-cta-solid {
          background: #FE6E46;
          color: #FFFFFF;
          border: none;
          padding: 16px 32px;
          border-radius: 100px;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.18em;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.25s ease;
        }

        .ep-cta-solid:hover {
          background: #0F0F2E;
        }

        /* Modals */
        .ep-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 15, 46, 0.75);
          backdrop-filter: blur(10px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .ep-modal-card {
          background: #FFFFFF;
          border-radius: 22px;
          width: 100%;
          max-width: 640px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          padding: 32px;
          color: #0F0F2E;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.35);
        }

        .ep-album-card {
          background: #0D0D2B;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 24px;
          width: 100%;
          max-width: 840px;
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
          background: rgba(15, 15, 46, 0.08);
          border: none;
          color: #0F0F2E;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          cursor: pointer;
          font-weight: 700;
        }

        .ep-album-card .ep-modal-close {
          background: rgba(255, 255, 255, 0.12);
          color: #FFFFFF;
        }

        .ep-modal-close:hover {
          background: #FE6E46;
          color: #FFFFFF;
        }

        .ep-modal-header h3,
        .ep-album-header h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 26px;
          font-weight: 500;
          margin: 4px 0 14px 0;
          line-height: 1.25;
        }

        .ep-album-header p {
          font-size: 12.5px;
          color: rgba(244, 241, 232, 0.7);
          margin: 0 0 16px 0;
        }

        .ep-modal-img-wrapper {
          width: 100%;
          height: 230px;
          border-radius: 14px;
          overflow: hidden;
          background: #F5F2EB;
          margin-bottom: 18px;
        }

        .ep-modal-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ep-modal-meta-row {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 14px;
          background: #FAF8F3;
          border: 1px solid rgba(15, 15, 46, 0.08);
          padding: 14px 16px;
          border-radius: 12px;
          margin-bottom: 18px;
        }

        .ep-modal-meta-row small,
        .ep-modal-desc small,
        .ep-modal-agenda small {
          display: block;
          font-size: 9px;
          letter-spacing: 0.18em;
          color: #8A6D3B;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .ep-modal-meta-row strong {
          display: block;
          font-size: 13.5px;
          color: #0F0F2E;
        }

        .ep-modal-meta-row span {
          display: block;
          font-size: 12px;
          color: rgba(15, 15, 46, 0.72);
        }

        .ep-modal-desc {
          margin-bottom: 18px;
        }

        .ep-modal-desc p {
          font-size: 14px;
          line-height: 1.7;
          color: rgba(15, 15, 46, 0.85);
          margin: 0;
        }

        .ep-modal-agenda {
          background: #FAF8F3;
          border: 1px solid rgba(15, 15, 46, 0.08);
          padding: 16px 18px;
          border-radius: 14px;
          margin-bottom: 18px;
        }

        .ep-agenda-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 10px;
        }

        .ep-agenda-row {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding-bottom: 10px;
          border-bottom: 1px dashed rgba(15, 15, 46, 0.12);
        }

        .ep-agenda-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .ag-time {
          font-size: 11px;
          font-weight: 700;
          color: #FE6E46;
          letter-spacing: 0.06em;
        }

        .ag-topic {
          font-size: 13px;
          color: #0F0F2E;
          line-height: 1.5;
        }

        .ep-modal-notice {
          font-size: 12px;
          font-weight: 600;
          color: #8A6D3B;
          background: rgba(192, 158, 93, 0.15);
          padding: 12px 16px;
          border-radius: 12px;
        }

        .ep-album-viewer {
          width: 100%;
          height: 420px;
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
          .ep-upcoming-card,
          .ep-clean-card,
          .ep-cta-banner,
          .ep-meta-grid,
          .ep-upcoming-meta-grid,
          .ep-modal-meta-row {
            grid-template-columns: 1fr;
            flex-direction: column;
            align-items: flex-start;
          }

          .ep-upcoming-card {
            padding: 20px;
            gap: 20px;
          }

          .ep-upcoming-poster-box {
            max-width: 340px;
            margin: 0 auto;
          }

          .ep-stats-bar {
            grid-template-columns: 1fr 1fr;
          }

          .ep-card-body {
            padding: 24px 20px;
          }

          .ep-card-media {
            min-height: 300px;
            width: 100%;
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
      `})]})}function pA({setCurrentPage:t,events:e,setEvents:n}){const[r,i]=Z.useState("events"),[s,o]=Z.useState({eyebrow:"Highlight event",titleLine1:"",titleLine2:"",description:"",image:""}),[l,u]=Z.useState(null),[B,h]=Z.useState("upload"),[p]=Z.useState([{id:1,source:"LINE",user:"คุณสมชาย (LINE OA)",text:"สนใจโครงการ London Prime Residences ครับ",time:"10:14 AM"},{id:2,source:"Web",user:"Guest #8042 (Web Chat)",text:"ขอสอบถามรายละเอียดเงื่อนไข Golden Visa กรีซครับ",time:"10:28 AM"},{id:3,source:"FB",user:"Sarah Jenkins (Facebook)",text:"Is the Dubai Waterfront project still available?",time:"11:05 AM"},{id:4,source:"IG",user:"Alex_HNW (Instagram)",text:"Direct message regarding UK commercial blocks.",time:"11:40 AM"}]),[g,m]=Z.useState(p[0]),[v,F]=Z.useState(""),[j,x]=Z.useState([{id:1,keyword:"ราคา / Price / Cost",response:"ราคาเริ่มต้นโครงการในสหราชอาณาจักรเริ่มที่ 19 MB และโปรแกรมสัญชาติเริ่มต้นที่ 90,000 USD ครับ"},{id:2,keyword:"วีซ่า / Visa / Golden Visa",response:"ทีมงานบริการให้คำปรึกษา Golden Visa ทั้ง UAE, Greece และ Portugal ครบวงจรครับ"}]),[D,A]=Z.useState(""),[O,K]=Z.useState(""),Y=y=>{const be=y.target.files[0];if(be){const _e=new FileReader;_e.onload=Fn=>{const Pt=new Image;Pt.onload=()=>{const ee=document.createElement("canvas"),J=1200,se=800;let de=Pt.width,Te=Pt.height;de>Te?de>J&&(Te*=J/de,de=J):Te>se&&(de*=se/Te,Te=se),ee.width=de,ee.height=Te,ee.getContext("2d").drawImage(Pt,0,0,de,Te);const Lt=ee.toDataURL("image/jpeg",.75);o({...s,image:Lt})},Pt.src=Fn.target.result},_e.readAsDataURL(be)}},b=y=>{u(y.id),o({eyebrow:y.eyebrow||"Highlight event",titleLine1:y.titleLine1||y.title||"",titleLine2:y.titleLine2||"",description:y.description||"",image:y.image||""}),window.scrollTo({top:150,behavior:"smooth"})},E=()=>{u(null),o({eyebrow:"Highlight event",titleLine1:"",titleLine2:"",description:"",image:""})},I=y=>{if(y.preventDefault(),!s.titleLine1||!s.image){alert("กรุณากรอกข้อมูล Title และอัปโหลดรูปภาพ ให้ครบถ้วน");return}try{let be;l?(be=(e||[]).map(_e=>_e.id===l?{...s,id:l}:_e),alert("แก้ไข Event Carousel เรียบร้อยแล้ว!")):(be=[...e||[],{...s,id:Date.now()}],alert("บันทึกเพิ่ม Event Carousel เรียบร้อยแล้ว!")),n(be),E()}catch{alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล")}},T=y=>{if(window.confirm("คุณต้องการลบสไลด์นี้ใช่หรือไม่?")){const be=e.filter(_e=>_e.id!==y);n(be),l===y&&E()}},S=y=>{y.preventDefault(),v.trim()&&(alert(`ส่งข้อความตอบกลับไปยัง ${g.user} (${g.source}) เรียบร้อยแล้ว`),F(""))},k=y=>{y.preventDefault(),!(!D||!O)&&(x([...j,{id:Date.now(),keyword:D,response:O}]),A(""),K(""))};return a.jsx("div",{style:{background:"#08081E",color:"#F4F1E8",minHeight:"100vh",paddingTop:"100px",paddingBottom:"100px"},children:a.jsxs("div",{className:"wrap",style:{maxWidth:"1400px",margin:"0 auto",padding:"0 24px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"40px",borderBottom:"1px solid rgba(255,255,255,0.1)",paddingBottom:"24px"},children:[a.jsxs("div",{children:[a.jsx("span",{style:{fontSize:"10px",color:"#FE6E46",letterSpacing:"0.25em",fontWeight:"700"},className:"notranslate",translate:"no",children:"GLOBAL ASSETS OS"}),a.jsx("h1",{style:{font:"500 36px var(--font-serif)",color:"#FFFFFF",margin:"4px 0 0"},children:"Executive Operating System"})]}),a.jsx("button",{className:"pill-back-btn",onClick:()=>{window.location.hash="",t&&t("home")},style:{color:"#F4F1E8",borderColor:"rgba(255,255,255,0.2)",padding:"10px 24px",fontSize:"10px"},children:"← EXIT TO FRONTEND"})]}),a.jsx("div",{style:{display:"flex",gap:"12px",marginBottom:"40px",overflowX:"auto",paddingBottom:"8px"},children:[{id:"overview",label:"📊 Executive Overview"},{id:"events",label:"🎠 Highlight Event Carousel Manager"},{id:"chat",label:"💬 Omnichannel Live Chat Center"},{id:"bot",label:"🤖 Chatbot Keyword Training"}].map(y=>a.jsx("button",{onClick:()=>i(y.id),style:{padding:"14px 24px",fontSize:"11px",borderRadius:"100px",background:r===y.id?"#FE6E46":"rgba(255, 255, 255, 0.03)",color:r===y.id?"#0F0F2E":"#F4F1E8",border:r===y.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.1)",fontWeight:"700",cursor:"pointer",whiteSpace:"nowrap"},children:y.label},y.id))}),r==="overview"&&a.jsx("div",{children:a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"20px",marginBottom:"40px"},children:[a.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",padding:"24px",borderRadius:"16px"},children:[a.jsx("span",{style:{fontSize:"9px",color:"#C09E5D",letterSpacing:"0.2em"},children:"TOTAL LEADS (THIS MONTH)"}),a.jsx("b",{style:{display:"block",fontSize:"38px",color:"#FFFFFF",margin:"8px 0 0"},children:"142"})]}),a.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",padding:"24px",borderRadius:"16px"},children:[a.jsx("span",{style:{fontSize:"9px",color:"#FE6E46",letterSpacing:"0.2em"},children:"ACTIVE MATCHING QUERIES"}),a.jsx("b",{style:{display:"block",fontSize:"38px",color:"#FFFFFF",margin:"8px 0 0"},children:"89"})]}),a.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",padding:"24px",borderRadius:"16px"},children:[a.jsx("span",{style:{fontSize:"9px",color:"#C09E5D",letterSpacing:"0.2em"},children:"LINE OA ENGAGEMENT"}),a.jsx("b",{style:{display:"block",fontSize:"38px",color:"#FFFFFF",margin:"8px 0 0"},children:"94%"})]}),a.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",padding:"24px",borderRadius:"16px"},children:[a.jsx("span",{style:{fontSize:"9px",color:"#FE6E46",letterSpacing:"0.2em"},children:"TOP DEMAND REGION"}),a.jsx("b",{style:{display:"block",fontSize:"28px",color:"#FFFFFF",margin:"14px 0 0"},children:"UK & Dubai"})]})]})}),r==="events"&&a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:"40px"},children:[a.jsxs("div",{style:{background:"rgba(255,255,255,0.02)",border:l?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.08)",padding:"32px",borderRadius:"20px",transition:"all 0.3s ease"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"},children:[a.jsx("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:0},children:l?"✏️ Edit Event Slide":"Add New Event Slide"}),l&&a.jsx("button",{type:"button",onClick:E,style:{background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#FFF",padding:"4px 12px",borderRadius:"100px",fontSize:"10px",cursor:"pointer"},children:"✕ Cancel Edit"})]}),a.jsxs("form",{onSubmit:I,children:[a.jsxs("div",{style:{marginBottom:"16px"},children:[a.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"EYEBROW BADGE"}),a.jsx("input",{type:"text",value:s.eyebrow,onChange:y=>o({...s,eyebrow:y.target.value}),style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"16px"},children:[a.jsxs("div",{children:[a.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"TITLE LINE 1"}),a.jsx("input",{type:"text",placeholder:"Global",value:s.titleLine1,onChange:y=>o({...s,titleLine1:y.target.value}),required:!0,style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),a.jsxs("div",{children:[a.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"TITLE LINE 2 (ITALIC)"}),a.jsx("input",{type:"text",placeholder:"Investment Night.",value:s.titleLine2,onChange:y=>o({...s,titleLine2:y.target.value}),style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]})]}),a.jsxs("div",{style:{marginBottom:"16px"},children:[a.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"DESCRIPTION"}),a.jsx("textarea",{rows:"3",value:s.description,onChange:y=>o({...s,description:y.target.value}),style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),a.jsxs("div",{style:{marginBottom:"24px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"},children:[a.jsx("label",{style:{fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em"},children:"IMAGE SELECTION"}),a.jsxs("div",{style:{display:"flex",gap:"8px"},children:[a.jsx("button",{type:"button",onClick:()=>h("upload"),style:{background:B==="upload"?"#FE6E46":"transparent",color:B==="upload"?"#0F0F2E":"#FFF",border:"1px solid #FE6E46",padding:"4px 10px",borderRadius:"100px",fontSize:"9px",fontWeight:"bold",cursor:"pointer"},children:"📁 อัปโหลดไฟล์"}),a.jsx("button",{type:"button",onClick:()=>h("url"),style:{background:B==="url"?"#FE6E46":"transparent",color:B==="url"?"#0F0F2E":"#FFF",border:"1px solid #FE6E46",padding:"4px 10px",borderRadius:"100px",fontSize:"9px",fontWeight:"bold",cursor:"pointer"},children:"🔗 Image URL"})]})]}),B==="upload"?a.jsxs("div",{style:{border:"2px dashed rgba(255,255,255,0.2)",padding:"20px",borderRadius:"12px",textAlign:"center",background:"rgba(255,255,255,0.02)"},children:[a.jsx("input",{type:"file",accept:"image/*",id:"eventFileInput",onChange:Y,style:{display:"none"}}),a.jsxs("label",{htmlFor:"eventFileInput",style:{cursor:"pointer",display:"block"},children:[a.jsx("span",{style:{fontSize:"24px",display:"block",marginBottom:"8px"},children:"📸"}),a.jsx("span",{style:{fontSize:"12px",color:"#8FC6D8",fontWeight:"bold"},children:"คลิกเพื่อเลือกไฟล์รูปภาพจากเครื่อง"}),a.jsx("p",{style:{fontSize:"10px",color:"rgba(255,255,255,0.4)",margin:"4px 0 0"},children:"รองรับไฟล์ PNG, JPG, WEBP"})]})]}):a.jsx("input",{type:"url",placeholder:"https://images.unsplash.com/...",value:s.image,onChange:y=>o({...s,image:y.target.value}),style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}}),s.image&&a.jsxs("div",{style:{marginTop:"12px",textAlign:"center"},children:[a.jsx("span",{style:{fontSize:"9px",color:"rgba(255,255,255,0.5)",display:"block",marginBottom:"6px"},children:"IMAGE PREVIEW"}),a.jsx("img",{src:s.image,alt:"Preview",style:{width:"100%",height:"140px",objectFit:"cover",borderRadius:"8px",border:"1px solid rgba(255,255,255,0.2)"}})]})]}),a.jsx("button",{type:"submit",className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",borderRadius:"100px"},children:l?"UPDATE EVENT SLIDE ↗":"PUBLISH TO HOME CAROUSEL ↗"})]})]}),a.jsxs("div",{children:[a.jsxs("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:"0 0 20px"},children:["Active Carousel Events (",(e==null?void 0:e.length)||0,")"]}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:e&&e.map(y=>a.jsxs("div",{style:{display:"flex",gap:"16px",background:l===y.id?"rgba(254, 110, 70, 0.1)":"rgba(255,255,255,0.02)",border:l===y.id?"1px solid #FE6E46":"1px solid rgba(255,255,255,0.08)",padding:"16px",borderRadius:"16px",alignItems:"center"},children:[a.jsx("img",{src:y.image,alt:"Event",style:{width:"100px",height:"80px",objectFit:"cover",borderRadius:"12px"}}),a.jsxs("div",{style:{flex:1},children:[a.jsx("span",{style:{fontSize:"9px",color:"#FE6E46",letterSpacing:"0.15em"},children:y.eyebrow}),a.jsxs("h4",{style:{font:"500 18px var(--font-serif)",margin:"4px 0",color:"#FFF"},children:[y.titleLine1||y.title," ",y.titleLine2||""]}),a.jsx("p",{style:{fontSize:"12px",color:"rgba(244,241,232,0.6)",margin:0,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"},children:y.description})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[a.jsx("button",{type:"button",onClick:()=>b(y),style:{background:"rgba(255, 255, 255, 0.1)",border:"1px solid rgba(255, 255, 255, 0.2)",color:"#FFF",padding:"6px 14px",borderRadius:"100px",fontSize:"10px",cursor:"pointer"},children:"Edit"}),a.jsx("button",{type:"button",onClick:()=>T(y.id),style:{background:"rgba(254, 110, 70, 0.2)",border:"1px solid #FE6E46",color:"#FE6E46",padding:"6px 14px",borderRadius:"100px",fontSize:"10px",cursor:"pointer"},children:"Delete"})]})]},y.id))})]})]}),r==="chat"&&a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"320px 1fr",gap:"24px",height:"600px",background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"20px",overflow:"hidden"},children:[a.jsxs("div",{style:{borderRight:"1px solid rgba(255,255,255,0.08)",padding:"20px"},children:[a.jsx("div",{style:{fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"16px",fontWeight:700},children:"INCOMING CHATS"}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:p.map(y=>a.jsxs("div",{onClick:()=>m(y),style:{padding:"14px",borderRadius:"12px",background:g.id===y.id?"rgba(254, 110, 70, 0.15)":"rgba(255,255,255,0.03)",border:g.id===y.id?"1px solid #FE6E46":"1px solid transparent",cursor:"pointer"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"4px"},children:[a.jsx("span",{style:{fontSize:"12px",fontWeight:700,color:"#FFF"},children:y.user}),a.jsx("span",{style:{fontSize:"9px",color:"#8FC6D8"},children:y.source})]}),a.jsx("p",{style:{fontSize:"11px",color:"rgba(244,241,232,0.6)",margin:0,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:y.text})]},y.id))})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"24px"},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{borderBottom:"1px solid rgba(255,255,255,0.08)",paddingBottom:"12px",marginBottom:"20px",display:"flex",justifyContent:"space-between"},children:[a.jsx("b",{style:{color:"#FFF",fontSize:"16px"},children:g.user}),a.jsxs("span",{style:{background:"#FE6E46",color:"#0F0F2E",padding:"4px 12px",borderRadius:"100px",fontSize:"10px",fontWeight:700},children:["CHANNEL: ",g.source]})]}),a.jsxs("div",{style:{background:"rgba(255,255,255,0.03)",padding:"16px",borderRadius:"12px",maxWidth:"70%",marginBottom:"12px"},children:[a.jsx("p",{style:{fontSize:"13px",margin:0,color:"#FFF"},children:g.text}),a.jsx("span",{style:{fontSize:"9px",color:"rgba(255,255,255,0.4)",display:"block",marginTop:"6px"},children:g.time})]})]}),a.jsxs("form",{onSubmit:S,style:{display:"flex",gap:"12px"},children:[a.jsx("input",{type:"text",placeholder:`Reply back to ${g.user} via ${g.source}...`,value:v,onChange:y=>F(y.target.value),style:{flex:1,padding:"14px 20px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"100px",color:"#FFF",fontSize:"12px"}}),a.jsx("button",{type:"submit",className:"hero-reveal-btn",style:{padding:"0 32px",fontSize:"10px",borderRadius:"100px"},children:"SEND ↗"})]})]})]}),r==="bot"&&a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:"40px"},children:[a.jsxs("div",{style:{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.08)",padding:"32px",borderRadius:"20px"},children:[a.jsx("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:"0 0 20px"},children:"Train New Chatbot Trigger"}),a.jsxs("form",{onSubmit:k,children:[a.jsxs("div",{style:{marginBottom:"16px"},children:[a.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"KEYWORDS (COMMA SEPARATED)"}),a.jsx("input",{type:"text",placeholder:"วีซ่า / Visa / Residency",value:D,onChange:y=>A(y.target.value),required:!0,style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),a.jsxs("div",{style:{marginBottom:"24px"},children:[a.jsx("label",{style:{display:"block",fontSize:"10px",color:"#C09E5D",letterSpacing:"0.15em",marginBottom:"8px"},children:"AUTOMATED RESPONSE"}),a.jsx("textarea",{rows:"4",placeholder:"ข้อความตอบกลับอัตโนมัติเมื่อตรวจพบคำค้น...",value:O,onChange:y=>K(y.target.value),required:!0,style:{width:"100%",padding:"12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#FFF",borderRadius:"8px"}})]}),a.jsx("button",{type:"submit",className:"hero-reveal-btn",style:{width:"100%",padding:"16px 0",fontSize:"10px",borderRadius:"100px"},children:"SAVE BOT RULE ↗"})]})]}),a.jsxs("div",{children:[a.jsxs("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:"0 0 20px"},children:["Active Keyword Rules (",j.length,")"]}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:j.map(y=>a.jsxs("div",{style:{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.08)",padding:"20px",borderRadius:"16px"},children:[a.jsxs("span",{style:{fontSize:"10px",color:"#FE6E46",fontWeight:700,letterSpacing:"0.15em",display:"block",marginBottom:"6px"},children:["KEYWORD: ",y.keyword]}),a.jsx("p",{style:{fontSize:"13px",color:"rgba(244,241,232,0.8)",margin:0},children:y.response})]},y.id))})]})]})]})})}async function Yx(t,e){if(!t||t.length===0||e==="EN")return t;try{return(await(await fetch("https://gbl-translation-api.vercel.app/api/translate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({texts:t,targetLang:e})})).json()).translations||t}catch(n){return console.error("Translation failed:",n),t}}const FB=[{id:1,eyebrow:"Highlight event",titleLine1:"Global",titleLine2:"Investment Night.",description:"A private evening for clients exploring international property, residency and investment migration opportunities.",image:"https://images.unsplash.com/photo-1507679799987-c7379587ccf?auto=format&fit=crop&w=1800&q=90"},{id:2,eyebrow:"Highlight event",titleLine1:"London Prime",titleLine2:"Private Showcase.",description:"Exclusive off-market residential developments in Central London, curated for high-net-worth investors.",image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=90"},{id:3,eyebrow:"Highlight event",titleLine1:"Dubai Golden Visa",titleLine2:"Executive Forum.",description:"Direct consultation with legal & tax specialists on UAE strategic residency and wealth structuring.",image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=90"}];function fA(){const[t,e]=Z.useState("home"),[n,r]=Z.useState(null),[i,s]=Z.useState("EN"),[o,l]=Z.useState(!1),[u,B]=Z.useState(!1),[h,p]=Z.useState(""),[g,m]=Z.useState(""),[v,F]=Z.useState(FB),[j,x]=Z.useState(FB),D="https://lin.ee/YcqOqt1",A="12345",O=(T,S=null)=>{r(S),e(T)};Z.useEffect(()=>{const T=nC(vC,"global_assets","event_carousel"),S=BF(T,k=>{k.exists()&&k.data().slides?F(k.data().slides):EC(T,{slides:FB})},k=>{console.error("Firebase Sync Error: ",k)});return()=>S()},[]),Z.useEffect(()=>{(async()=>{if(i==="EN"){x(v);return}const S=v.flatMap(_e=>[_e.eyebrow,_e.titleLine1,_e.titleLine2,_e.description]),k=await Yx(S,i);let y=0;const be=v.map(_e=>({..._e,eyebrow:k[y++]||_e.eyebrow,titleLine1:k[y++]||_e.titleLine1,titleLine2:k[y++]||_e.titleLine2,description:k[y++]||_e.description}));x(be)})()},[i,v]);const K=async T=>{F(T);try{const S=nC(vC,"global_assets","event_carousel");await EC(S,{slides:T})}catch(S){console.error("Failed to update Firebase: ",S)}};Z.useEffect(()=>{const T=()=>{window.location.hash==="#admin"&&(o?O("admin"):B(!0))};return T(),window.addEventListener("hashchange",T),()=>window.removeEventListener("hashchange",T)},[o]),Z.useEffect(()=>{const T=S=>{S.ctrlKey&&S.shiftKey&&(S.key==="A"||S.key==="a")&&(S.preventDefault(),o?O("admin"):B(!0))};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[o]);const Y=T=>{T.preventDefault(),h===A?(l(!0),B(!1),p(""),m(""),O("admin")):m("รหัสผ่านไม่ถูกต้อง เฉพาะบุคลากรภายในองค์กรเท่านั้น")},b=()=>{B(!1),!o&&t==="home"&&(window.location.hash="")},E=()=>{window.open(D,"_blank","noopener,noreferrer")};Z.useEffect(()=>{n||window.scrollTo({top:0,behavior:"smooth"})},[t,n]);const I=()=>{switch(t){case"admin":return o?a.jsx(pA,{setCurrentPage:T=>{T==="home"&&(window.location.hash=""),O(T)},events:v,setEvents:K}):a.jsxs("div",{style:{textAlign:"center",padding:"120px 20px",color:"#FFF"},children:[a.jsx("h2",{children:"Unauthorized Access"}),a.jsx("button",{className:"pill",onClick:()=>{window.location.hash="",O("home")},children:"Return to Home"})]});case"events":return a.jsx(dA,{setCurrentPage:O,openModal:E,currentLang:i});case"thailand":return a.jsx(QF,{setCurrentPage:O,openModal:E,currentLang:i,initialProgram:n});case"property":return a.jsx(NF,{setCurrentPage:O,openModal:E,currentLang:i,initialTab:n});case"citizenship":return a.jsx(PF,{setCurrentPage:O,openModal:E,currentLang:i,focusCountryId:n});case"residency":return a.jsx(OF,{setCurrentPage:O,openModal:E,currentLang:i,focusCountryId:n});default:return a.jsxs(a.Fragment,{children:[a.jsx(yF,{openModal:E,currentLang:i}),a.jsx(xF,{currentLang:i}),a.jsx(vF,{currentLang:i}),a.jsx(wF,{openModal:E,setCurrentPage:O,currentLang:i}),a.jsx(DF,{openModal:E,setCurrentPage:O,currentLang:i}),a.jsx(TF,{openModal:E,currentLang:i}),a.jsx(bF,{openModal:E,currentLang:i}),a.jsx(_F,{openModal:E,currentLang:i})]})}};return a.jsxs("div",{className:"app-root",children:[a.jsx(EF,{}),t!=="admin"&&a.jsx(IF,{eventData:j[0],openModal:E,setCurrentPage:O}),t!=="admin"&&a.jsx(gF,{openModal:E,setCurrentPage:O,currentLang:i,setCurrentLang:s}),I(),t!=="admin"&&a.jsxs(a.Fragment,{children:[a.jsx(mF,{setCurrentPage:O,currentLang:i}),a.jsx(CF,{currentLang:i})]}),u&&a.jsx("div",{className:"modal open",style:{display:"grid",zIndex:99999},onClick:b,children:a.jsxs("div",{className:"modalCard",style:{background:"#0F0F2E",color:"#FFFFFF",maxWidth:"420px",borderRadius:"20px",padding:"32px",border:"1px solid rgba(255,255,255,0.15)"},onClick:T=>T.stopPropagation(),children:[a.jsx("button",{className:"close",style:{color:"#FFF"},onClick:b,children:"×"}),a.jsx("div",{style:{fontSize:"9px",color:"#FE6E46",letterSpacing:"0.2em",fontWeight:700,marginBottom:"8px"},className:"notranslate",translate:"no",children:"GLOBAL ASSETS INTERNAL"}),a.jsx("h3",{style:{font:"500 24px var(--font-serif)",color:"#FFFFFF",margin:"0 0 8px"},children:"Executive Access"}),a.jsx("p",{style:{fontSize:"12px",color:"rgba(244,241,232,0.6)",marginBottom:"20px"},children:"กรุณากรอกรหัสผ่านเพื่อยืนยันสิทธิ์การเข้าถึงระบบปฏิบัติการสำหรับเจ้าหน้าที่ภายในองค์กร"}),a.jsxs("form",{onSubmit:Y,children:[a.jsx("input",{type:"password",placeholder:"Enter Security Access Key",value:h,onChange:T=>p(T.target.value),required:!0,style:{width:"100%",padding:"14px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:"10px",color:"#FFF",fontSize:"13px",marginBottom:"12px",outline:"none"}}),g&&a.jsx("p",{style:{fontSize:"11px",color:"#FE6E46",marginTop:"0",marginBottom:"12px"},children:g}),a.jsx("button",{type:"submit",className:"hero-reveal-btn",style:{width:"100%",padding:"14px 0",fontSize:"10px",borderRadius:"100px"},children:"VERIFY ACCESS ↗"})]})]})})]})}NB.createRoot(document.getElementById("root")).render(a.jsx(zv.StrictMode,{children:a.jsx(fA,{})}));
