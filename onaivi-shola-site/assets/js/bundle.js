(()=>{var iF=Object.create;var Pf=Object.defineProperty;var rF=Object.getOwnPropertyDescriptor;var sF=Object.getOwnPropertyNames;var oF=Object.getPrototypeOf,aF=Object.prototype.hasOwnProperty;var lF=(t,e,n)=>e in t?Pf(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var I=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var Yr=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},_T=(t,e)=>{for(var n in e)Pf(t,n,{get:e[n],enumerable:!0})},cF=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of sF(e))!aF.call(t,r)&&r!==n&&Pf(t,r,{get:()=>e[r],enumerable:!(i=rF(e,r))||i.enumerable});return t};var yt=(t,e,n)=>(n=t!=null?iF(oF(t)):{},cF(e||!t||!t.__esModule?Pf(n,"default",{value:t,enumerable:!0}):n,t));var ze=(t,e,n)=>lF(t,typeof e!="symbol"?e+"":e,n);var IT=Yr(ot=>{"use strict";var kc=Symbol.for("react.element"),uF=Symbol.for("react.portal"),hF=Symbol.for("react.fragment"),fF=Symbol.for("react.strict_mode"),dF=Symbol.for("react.profiler"),pF=Symbol.for("react.provider"),mF=Symbol.for("react.context"),gF=Symbol.for("react.forward_ref"),yF=Symbol.for("react.suspense"),vF=Symbol.for("react.memo"),xF=Symbol.for("react.lazy"),ST=Symbol.iterator;function _F(t){return t===null||typeof t!="object"?null:(t=ST&&t[ST]||t["@@iterator"],typeof t=="function"?t:null)}var TT={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ET=Object.assign,bT={};function Oa(t,e,n){this.props=t,this.context=e,this.refs=bT,this.updater=n||TT}Oa.prototype.isReactComponent={};Oa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Oa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function AT(){}AT.prototype=Oa.prototype;function Vy(t,e,n){this.props=t,this.context=e,this.refs=bT,this.updater=n||TT}var zy=Vy.prototype=new AT;zy.constructor=Vy;ET(zy,Oa.prototype);zy.isPureReactComponent=!0;var MT=Array.isArray,CT=Object.prototype.hasOwnProperty,Gy={current:null},RT={key:!0,ref:!0,__self:!0,__source:!0};function PT(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)CT.call(e,i)&&!RT.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:kc,type:t,key:s,ref:o,props:r,_owner:Gy.current}}function SF(t,e){return{$$typeof:kc,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Hy(t){return typeof t=="object"&&t!==null&&t.$$typeof===kc}function MF(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var wT=/\/+/g;function ky(t,e){return typeof t=="object"&&t!==null&&t.key!=null?MF(""+t.key):e.toString(36)}function If(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case kc:case uF:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+ky(o,0):i,MT(r)?(n="",t!=null&&(n=t.replace(wT,"$&/")+"/"),If(r,e,n,"",function(c){return c})):r!=null&&(Hy(r)&&(r=SF(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(wT,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",MT(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+ky(s,a);o+=If(s,e,n,l,r)}else if(l=_F(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+ky(s,a++),o+=If(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Lf(t,e,n){if(t==null)return t;var i=[],r=0;return If(t,i,"","",function(s){return e.call(n,s,r++)}),i}function wF(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Bn={current:null},Df={transition:null},TF={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:Df,ReactCurrentOwner:Gy};function LT(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:Lf,forEach:function(t,e,n){Lf(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Lf(t,function(){e++}),e},toArray:function(t){return Lf(t,function(e){return e})||[]},only:function(t){if(!Hy(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ot.Component=Oa;ot.Fragment=hF;ot.Profiler=dF;ot.PureComponent=Vy;ot.StrictMode=fF;ot.Suspense=yF;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=TF;ot.act=LT;ot.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=ET({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Gy.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)CT.call(e,l)&&!RT.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:kc,type:t.type,key:r,ref:s,props:i,_owner:o}};ot.createContext=function(t){return t={$$typeof:mF,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:pF,_context:t},t.Consumer=t};ot.createElement=PT;ot.createFactory=function(t){var e=PT.bind(null,t);return e.type=t,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(t){return{$$typeof:gF,render:t}};ot.isValidElement=Hy;ot.lazy=function(t){return{$$typeof:xF,_payload:{_status:-1,_result:t},_init:wF}};ot.memo=function(t,e){return{$$typeof:vF,type:t,compare:e===void 0?null:e}};ot.startTransition=function(t){var e=Df.transition;Df.transition={};try{t()}finally{Df.transition=e}};ot.unstable_act=LT;ot.useCallback=function(t,e){return Bn.current.useCallback(t,e)};ot.useContext=function(t){return Bn.current.useContext(t)};ot.useDebugValue=function(){};ot.useDeferredValue=function(t){return Bn.current.useDeferredValue(t)};ot.useEffect=function(t,e){return Bn.current.useEffect(t,e)};ot.useId=function(){return Bn.current.useId()};ot.useImperativeHandle=function(t,e,n){return Bn.current.useImperativeHandle(t,e,n)};ot.useInsertionEffect=function(t,e){return Bn.current.useInsertionEffect(t,e)};ot.useLayoutEffect=function(t,e){return Bn.current.useLayoutEffect(t,e)};ot.useMemo=function(t,e){return Bn.current.useMemo(t,e)};ot.useReducer=function(t,e,n){return Bn.current.useReducer(t,e,n)};ot.useRef=function(t){return Bn.current.useRef(t)};ot.useState=function(t){return Bn.current.useState(t)};ot.useSyncExternalStore=function(t,e,n){return Bn.current.useSyncExternalStore(t,e,n)};ot.useTransition=function(){return Bn.current.useTransition()};ot.version="18.3.1"});var Ct=Yr((t8,DT)=>{"use strict";DT.exports=IT()});var HT=Yr(Dt=>{"use strict";function Yy(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<Nf(r,e))t[i]=e,t[n]=r,n=i;else break e}}function Wi(t){return t.length===0?null:t[0]}function Of(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var o=2*(i+1)-1,a=t[o],l=o+1,c=t[l];if(0>Nf(a,n))l<r&&0>Nf(c,a)?(t[i]=c,t[l]=n,i=l):(t[i]=a,t[o]=n,i=o);else if(l<r&&0>Nf(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function Nf(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(NT=performance,Dt.unstable_now=function(){return NT.now()}):(Wy=Date,FT=Wy.now(),Dt.unstable_now=function(){return Wy.now()-FT});var NT,Wy,FT,mr=[],bs=[],EF=1,wi=null,Cn=3,Uf=!1,bo=!1,zc=!1,BT=typeof setTimeout=="function"?setTimeout:null,kT=typeof clearTimeout=="function"?clearTimeout:null,OT=typeof setImmediate!="undefined"?setImmediate:null;typeof navigator!="undefined"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function $y(t){for(var e=Wi(bs);e!==null;){if(e.callback===null)Of(bs);else if(e.startTime<=t)Of(bs),e.sortIndex=e.expirationTime,Yy(mr,e);else break;e=Wi(bs)}}function jy(t){if(zc=!1,$y(t),!bo)if(Wi(mr)!==null)bo=!0,Zy(Ky);else{var e=Wi(bs);e!==null&&Jy(jy,e.startTime-t)}}function Ky(t,e){bo=!1,zc&&(zc=!1,kT(Gc),Gc=-1),Uf=!0;var n=Cn;try{for($y(e),wi=Wi(mr);wi!==null&&(!(wi.expirationTime>e)||t&&!GT());){var i=wi.callback;if(typeof i=="function"){wi.callback=null,Cn=wi.priorityLevel;var r=i(wi.expirationTime<=e);e=Dt.unstable_now(),typeof r=="function"?wi.callback=r:wi===Wi(mr)&&Of(mr),$y(e)}else Of(mr);wi=Wi(mr)}if(wi!==null)var s=!0;else{var o=Wi(bs);o!==null&&Jy(jy,o.startTime-e),s=!1}return s}finally{wi=null,Cn=n,Uf=!1}}var Bf=!1,Ff=null,Gc=-1,VT=5,zT=-1;function GT(){return!(Dt.unstable_now()-zT<VT)}function Xy(){if(Ff!==null){var t=Dt.unstable_now();zT=t;var e=!0;try{e=Ff(!0,t)}finally{e?Vc():(Bf=!1,Ff=null)}}else Bf=!1}var Vc;typeof OT=="function"?Vc=function(){OT(Xy)}:typeof MessageChannel!="undefined"?(qy=new MessageChannel,UT=qy.port2,qy.port1.onmessage=Xy,Vc=function(){UT.postMessage(null)}):Vc=function(){BT(Xy,0)};var qy,UT;function Zy(t){Ff=t,Bf||(Bf=!0,Vc())}function Jy(t,e){Gc=BT(function(){t(Dt.unstable_now())},e)}Dt.unstable_IdlePriority=5;Dt.unstable_ImmediatePriority=1;Dt.unstable_LowPriority=4;Dt.unstable_NormalPriority=3;Dt.unstable_Profiling=null;Dt.unstable_UserBlockingPriority=2;Dt.unstable_cancelCallback=function(t){t.callback=null};Dt.unstable_continueExecution=function(){bo||Uf||(bo=!0,Zy(Ky))};Dt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):VT=0<t?Math.floor(1e3/t):5};Dt.unstable_getCurrentPriorityLevel=function(){return Cn};Dt.unstable_getFirstCallbackNode=function(){return Wi(mr)};Dt.unstable_next=function(t){switch(Cn){case 1:case 2:case 3:var e=3;break;default:e=Cn}var n=Cn;Cn=e;try{return t()}finally{Cn=n}};Dt.unstable_pauseExecution=function(){};Dt.unstable_requestPaint=function(){};Dt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Cn;Cn=t;try{return e()}finally{Cn=n}};Dt.unstable_scheduleCallback=function(t,e,n){var i=Dt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:EF++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,Yy(bs,t),Wi(mr)===null&&t===Wi(bs)&&(zc?(kT(Gc),Gc=-1):zc=!0,Jy(jy,n-i))):(t.sortIndex=r,Yy(mr,t),bo||Uf||(bo=!0,Zy(Ky))),t};Dt.unstable_shouldYield=GT;Dt.unstable_wrapCallback=function(t){var e=Cn;return function(){var n=Cn;Cn=e;try{return t.apply(this,arguments)}finally{Cn=n}}}});var XT=Yr((i8,WT)=>{"use strict";WT.exports=HT()});var jA=Yr(hi=>{"use strict";var bF=Ct(),ci=XT();function ge(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var JE=new Set,uu={};function ko(t,e){il(t,e),il(t+"Capture",e)}function il(t,e){for(uu[t]=e,t=0;t<e.length;t++)JE.add(e[t])}var Qr=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),Sv=Object.prototype.hasOwnProperty,AF=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,qT={},YT={};function CF(t){return Sv.call(YT,t)?!0:Sv.call(qT,t)?!1:AF.test(t)?YT[t]=!0:(qT[t]=!0,!1)}function RF(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function PF(t,e,n,i){if(e===null||typeof e=="undefined"||RF(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function zn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Mn[t]=new zn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Mn[e]=new zn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Mn[t]=new zn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Mn[t]=new zn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Mn[t]=new zn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Mn[t]=new zn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Mn[t]=new zn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Mn[t]=new zn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Mn[t]=new zn(t,5,!1,t.toLowerCase(),null,!1,!1)});var dx=/[\-:]([a-z])/g;function px(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(dx,px);Mn[e]=new zn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(dx,px);Mn[e]=new zn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(dx,px);Mn[e]=new zn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Mn[t]=new zn(t,1,!1,t.toLowerCase(),null,!1,!1)});Mn.xlinkHref=new zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Mn[t]=new zn(t,1,!1,t.toLowerCase(),null,!0,!0)});function mx(t,e,n,i){var r=Mn.hasOwnProperty(e)?Mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(PF(e,n,r,i)&&(n=null),i||r===null?CF(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var is=bF.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,kf=Symbol.for("react.element"),ka=Symbol.for("react.portal"),Va=Symbol.for("react.fragment"),gx=Symbol.for("react.strict_mode"),Mv=Symbol.for("react.profiler"),QE=Symbol.for("react.provider"),eb=Symbol.for("react.context"),yx=Symbol.for("react.forward_ref"),wv=Symbol.for("react.suspense"),Tv=Symbol.for("react.suspense_list"),vx=Symbol.for("react.memo"),Cs=Symbol.for("react.lazy"),tb=Symbol.for("react.offscreen"),$T=Symbol.iterator;function Hc(t){return t===null||typeof t!="object"?null:(t=$T&&t[$T]||t["@@iterator"],typeof t=="function"?t:null)}var Yt=Object.assign,Qy;function Zc(t){if(Qy===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Qy=e&&e[1]||""}return`
`+Qy+t}var ev=!1;function tv(t,e){if(!t||ev)return"";ev=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{ev=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Zc(t):""}function LF(t){switch(t.tag){case 5:return Zc(t.type);case 16:return Zc("Lazy");case 13:return Zc("Suspense");case 19:return Zc("SuspenseList");case 0:case 2:case 15:return t=tv(t.type,!1),t;case 11:return t=tv(t.type.render,!1),t;case 1:return t=tv(t.type,!0),t;default:return""}}function Ev(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Va:return"Fragment";case ka:return"Portal";case Mv:return"Profiler";case gx:return"StrictMode";case wv:return"Suspense";case Tv:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case eb:return(t.displayName||"Context")+".Consumer";case QE:return(t._context.displayName||"Context")+".Provider";case yx:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vx:return e=t.displayName||null,e!==null?e:Ev(t.type)||"Memo";case Cs:e=t._payload,t=t._init;try{return Ev(t(e))}catch{}}return null}function IF(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ev(e);case 8:return e===gx?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Gs(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function nb(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function DF(t){var e=nb(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n!="undefined"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Vf(t){t._valueTracker||(t._valueTracker=DF(t))}function ib(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=nb(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function pd(t){if(t=t||(typeof document!="undefined"?document:void 0),typeof t=="undefined")return null;try{return t.activeElement||t.body}catch{return t.body}}function bv(t,e){var n=e.checked;return Yt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n!=null?n:t._wrapperState.initialChecked})}function jT(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Gs(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function rb(t,e){e=e.checked,e!=null&&mx(t,"checked",e,!1)}function Av(t,e){rb(t,e);var n=Gs(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Cv(t,e.type,n):e.hasOwnProperty("defaultValue")&&Cv(t,e.type,Gs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function KT(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Cv(t,e,n){(e!=="number"||pd(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Jc=Array.isArray;function Za(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Gs(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Rv(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ge(91));return Yt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ZT(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ge(92));if(Jc(n)){if(1<n.length)throw Error(ge(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Gs(n)}}function sb(t,e){var n=Gs(e.value),i=Gs(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function JT(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function ob(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Pv(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?ob(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var zf,ab=(function(t){return typeof MSApp!="undefined"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(zf=zf||document.createElement("div"),zf.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=zf.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function hu(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var tu={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},NF=["Webkit","ms","Moz","O"];Object.keys(tu).forEach(function(t){NF.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),tu[e]=tu[t]})});function lb(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||tu.hasOwnProperty(t)&&tu[t]?(""+e).trim():e+"px"}function cb(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=lb(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var FF=Yt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Lv(t,e){if(e){if(FF[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ge(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ge(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ge(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ge(62))}}function Iv(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dv=null;function xx(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Nv=null,Ja=null,Qa=null;function QT(t){if(t=Ru(t)){if(typeof Nv!="function")throw Error(ge(280));var e=t.stateNode;e&&(e=Gd(e),Nv(t.stateNode,t.type,e))}}function ub(t){Ja?Qa?Qa.push(t):Qa=[t]:Ja=t}function hb(){if(Ja){var t=Ja,e=Qa;if(Qa=Ja=null,QT(t),e)for(t=0;t<e.length;t++)QT(e[t])}}function fb(t,e){return t(e)}function db(){}var nv=!1;function pb(t,e,n){if(nv)return t(e,n);nv=!0;try{return fb(t,e,n)}finally{nv=!1,(Ja!==null||Qa!==null)&&(db(),hb())}}function fu(t,e){var n=t.stateNode;if(n===null)return null;var i=Gd(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ge(231,e,typeof n));return n}var Fv=!1;if(Qr)try{Ua={},Object.defineProperty(Ua,"passive",{get:function(){Fv=!0}}),window.addEventListener("test",Ua,Ua),window.removeEventListener("test",Ua,Ua)}catch{Fv=!1}var Ua;function OF(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var nu=!1,md=null,gd=!1,Ov=null,UF={onError:function(t){nu=!0,md=t}};function BF(t,e,n,i,r,s,o,a,l){nu=!1,md=null,OF.apply(UF,arguments)}function kF(t,e,n,i,r,s,o,a,l){if(BF.apply(this,arguments),nu){if(nu){var c=md;nu=!1,md=null}else throw Error(ge(198));gd||(gd=!0,Ov=c)}}function Vo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function mb(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function eE(t){if(Vo(t)!==t)throw Error(ge(188))}function VF(t){var e=t.alternate;if(!e){if(e=Vo(t),e===null)throw Error(ge(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return eE(r),t;if(s===i)return eE(r),e;s=s.sibling}throw Error(ge(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ge(189))}}if(n.alternate!==i)throw Error(ge(190))}if(n.tag!==3)throw Error(ge(188));return n.stateNode.current===n?t:e}function gb(t){return t=VF(t),t!==null?yb(t):null}function yb(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=yb(t);if(e!==null)return e;t=t.sibling}return null}var vb=ci.unstable_scheduleCallback,tE=ci.unstable_cancelCallback,zF=ci.unstable_shouldYield,GF=ci.unstable_requestPaint,Jt=ci.unstable_now,HF=ci.unstable_getCurrentPriorityLevel,_x=ci.unstable_ImmediatePriority,xb=ci.unstable_UserBlockingPriority,yd=ci.unstable_NormalPriority,WF=ci.unstable_LowPriority,_b=ci.unstable_IdlePriority,Bd=null,xr=null;function XF(t){if(xr&&typeof xr.onCommitFiberRoot=="function")try{xr.onCommitFiberRoot(Bd,t,void 0,(t.current.flags&128)===128)}catch{}}var ji=Math.clz32?Math.clz32:$F,qF=Math.log,YF=Math.LN2;function $F(t){return t>>>=0,t===0?32:31-(qF(t)/YF|0)|0}var Gf=64,Hf=4194304;function Qc(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function vd(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Qc(a):(s&=o,s!==0&&(i=Qc(s)))}else o=n&~r,o!==0?i=Qc(o):s!==0&&(i=Qc(s));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ji(e),r=1<<n,i|=t[n],e&=~r;return i}function jF(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function KF(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ji(s),a=1<<o,l=r[o];l===-1?((a&n)===0||(a&i)!==0)&&(r[o]=jF(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Uv(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Sb(){var t=Gf;return Gf<<=1,(Gf&4194240)===0&&(Gf=64),t}function iv(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Au(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ji(e),t[e]=n}function ZF(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ji(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Sx(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ji(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var bt=0;function Mb(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var wb,Mx,Tb,Eb,bb,Bv=!1,Wf=[],Ns=null,Fs=null,Os=null,du=new Map,pu=new Map,Ps=[],JF="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nE(t,e){switch(t){case"focusin":case"focusout":Ns=null;break;case"dragenter":case"dragleave":Fs=null;break;case"mouseover":case"mouseout":Os=null;break;case"pointerover":case"pointerout":du.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":pu.delete(e.pointerId)}}function Wc(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ru(e),e!==null&&Mx(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function QF(t,e,n,i,r){switch(e){case"focusin":return Ns=Wc(Ns,t,e,n,i,r),!0;case"dragenter":return Fs=Wc(Fs,t,e,n,i,r),!0;case"mouseover":return Os=Wc(Os,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return du.set(s,Wc(du.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,pu.set(s,Wc(pu.get(s)||null,t,e,n,i,r)),!0}return!1}function Ab(t){var e=Ro(t.target);if(e!==null){var n=Vo(e);if(n!==null){if(e=n.tag,e===13){if(e=mb(n),e!==null){t.blockedOn=e,bb(t.priority,function(){Tb(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function rd(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=kv(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Dv=i,n.target.dispatchEvent(i),Dv=null}else return e=Ru(n),e!==null&&Mx(e),t.blockedOn=n,!1;e.shift()}return!0}function iE(t,e,n){rd(t)&&n.delete(e)}function eO(){Bv=!1,Ns!==null&&rd(Ns)&&(Ns=null),Fs!==null&&rd(Fs)&&(Fs=null),Os!==null&&rd(Os)&&(Os=null),du.forEach(iE),pu.forEach(iE)}function Xc(t,e){t.blockedOn===e&&(t.blockedOn=null,Bv||(Bv=!0,ci.unstable_scheduleCallback(ci.unstable_NormalPriority,eO)))}function mu(t){function e(r){return Xc(r,t)}if(0<Wf.length){Xc(Wf[0],t);for(var n=1;n<Wf.length;n++){var i=Wf[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ns!==null&&Xc(Ns,t),Fs!==null&&Xc(Fs,t),Os!==null&&Xc(Os,t),du.forEach(e),pu.forEach(e),n=0;n<Ps.length;n++)i=Ps[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ps.length&&(n=Ps[0],n.blockedOn===null);)Ab(n),n.blockedOn===null&&Ps.shift()}var el=is.ReactCurrentBatchConfig,xd=!0;function tO(t,e,n,i){var r=bt,s=el.transition;el.transition=null;try{bt=1,wx(t,e,n,i)}finally{bt=r,el.transition=s}}function nO(t,e,n,i){var r=bt,s=el.transition;el.transition=null;try{bt=4,wx(t,e,n,i)}finally{bt=r,el.transition=s}}function wx(t,e,n,i){if(xd){var r=kv(t,e,n,i);if(r===null)uv(t,e,i,_d,n),nE(t,i);else if(QF(r,t,e,n,i))i.stopPropagation();else if(nE(t,i),e&4&&-1<JF.indexOf(t)){for(;r!==null;){var s=Ru(r);if(s!==null&&wb(s),s=kv(t,e,n,i),s===null&&uv(t,e,i,_d,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else uv(t,e,i,null,n)}}var _d=null;function kv(t,e,n,i){if(_d=null,t=xx(i),t=Ro(t),t!==null)if(e=Vo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=mb(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return _d=t,null}function Cb(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(HF()){case _x:return 1;case xb:return 4;case yd:case WF:return 16;case _b:return 536870912;default:return 16}default:return 16}}var Is=null,Tx=null,sd=null;function Rb(){if(sd)return sd;var t,e=Tx,n=e.length,i,r="value"in Is?Is.value:Is.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return sd=r.slice(t,1<i?1-i:void 0)}function od(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xf(){return!0}function rE(){return!1}function ui(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xf:rE,this.isPropagationStopped=rE,this}return Yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xf)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xf)},persist:function(){},isPersistent:Xf}),e}var ul={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ex=ui(ul),Cu=Yt({},ul,{view:0,detail:0}),iO=ui(Cu),rv,sv,qc,kd=Yt({},Cu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bx,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==qc&&(qc&&t.type==="mousemove"?(rv=t.screenX-qc.screenX,sv=t.screenY-qc.screenY):sv=rv=0,qc=t),rv)},movementY:function(t){return"movementY"in t?t.movementY:sv}}),sE=ui(kd),rO=Yt({},kd,{dataTransfer:0}),sO=ui(rO),oO=Yt({},Cu,{relatedTarget:0}),ov=ui(oO),aO=Yt({},ul,{animationName:0,elapsedTime:0,pseudoElement:0}),lO=ui(aO),cO=Yt({},ul,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),uO=ui(cO),hO=Yt({},ul,{data:0}),oE=ui(hO),fO={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dO={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pO={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mO(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=pO[t])?!!e[t]:!1}function bx(){return mO}var gO=Yt({},Cu,{key:function(t){if(t.key){var e=fO[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=od(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?dO[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bx,charCode:function(t){return t.type==="keypress"?od(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?od(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),yO=ui(gO),vO=Yt({},kd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),aE=ui(vO),xO=Yt({},Cu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bx}),_O=ui(xO),SO=Yt({},ul,{propertyName:0,elapsedTime:0,pseudoElement:0}),MO=ui(SO),wO=Yt({},kd,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),TO=ui(wO),EO=[9,13,27,32],Ax=Qr&&"CompositionEvent"in window,iu=null;Qr&&"documentMode"in document&&(iu=document.documentMode);var bO=Qr&&"TextEvent"in window&&!iu,Pb=Qr&&(!Ax||iu&&8<iu&&11>=iu),lE=" ",cE=!1;function Lb(t,e){switch(t){case"keyup":return EO.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ib(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var za=!1;function AO(t,e){switch(t){case"compositionend":return Ib(e);case"keypress":return e.which!==32?null:(cE=!0,lE);case"textInput":return t=e.data,t===lE&&cE?null:t;default:return null}}function CO(t,e){if(za)return t==="compositionend"||!Ax&&Lb(t,e)?(t=Rb(),sd=Tx=Is=null,za=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Pb&&e.locale!=="ko"?null:e.data;default:return null}}var RO={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uE(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!RO[t.type]:e==="textarea"}function Db(t,e,n,i){ub(i),e=Sd(e,"onChange"),0<e.length&&(n=new Ex("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ru=null,gu=null;function PO(t){Wb(t,0)}function Vd(t){var e=Wa(t);if(ib(e))return t}function LO(t,e){if(t==="change")return e}var Nb=!1;Qr&&(Qr?(Yf="oninput"in document,Yf||(av=document.createElement("div"),av.setAttribute("oninput","return;"),Yf=typeof av.oninput=="function"),qf=Yf):qf=!1,Nb=qf&&(!document.documentMode||9<document.documentMode));var qf,Yf,av;function hE(){ru&&(ru.detachEvent("onpropertychange",Fb),gu=ru=null)}function Fb(t){if(t.propertyName==="value"&&Vd(gu)){var e=[];Db(e,gu,t,xx(t)),pb(PO,e)}}function IO(t,e,n){t==="focusin"?(hE(),ru=e,gu=n,ru.attachEvent("onpropertychange",Fb)):t==="focusout"&&hE()}function DO(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vd(gu)}function NO(t,e){if(t==="click")return Vd(e)}function FO(t,e){if(t==="input"||t==="change")return Vd(e)}function OO(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Zi=typeof Object.is=="function"?Object.is:OO;function yu(t,e){if(Zi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Sv.call(e,r)||!Zi(t[r],e[r]))return!1}return!0}function fE(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function dE(t,e){var n=fE(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=fE(n)}}function Ob(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Ob(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ub(){for(var t=window,e=pd();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=pd(t.document)}return e}function Cx(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function UO(t){var e=Ub(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Ob(n.ownerDocument.documentElement,n)){if(i!==null&&Cx(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=dE(n,s);var o=dE(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var BO=Qr&&"documentMode"in document&&11>=document.documentMode,Ga=null,Vv=null,su=null,zv=!1;function pE(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zv||Ga==null||Ga!==pd(i)||(i=Ga,"selectionStart"in i&&Cx(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),su&&yu(su,i)||(su=i,i=Sd(Vv,"onSelect"),0<i.length&&(e=new Ex("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ga)))}function $f(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ha={animationend:$f("Animation","AnimationEnd"),animationiteration:$f("Animation","AnimationIteration"),animationstart:$f("Animation","AnimationStart"),transitionend:$f("Transition","TransitionEnd")},lv={},Bb={};Qr&&(Bb=document.createElement("div").style,"AnimationEvent"in window||(delete Ha.animationend.animation,delete Ha.animationiteration.animation,delete Ha.animationstart.animation),"TransitionEvent"in window||delete Ha.transitionend.transition);function zd(t){if(lv[t])return lv[t];if(!Ha[t])return t;var e=Ha[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Bb)return lv[t]=e[n];return t}var kb=zd("animationend"),Vb=zd("animationiteration"),zb=zd("animationstart"),Gb=zd("transitionend"),Hb=new Map,mE="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ws(t,e){Hb.set(t,e),ko(e,[t])}for(jf=0;jf<mE.length;jf++)Kf=mE[jf],gE=Kf.toLowerCase(),yE=Kf[0].toUpperCase()+Kf.slice(1),Ws(gE,"on"+yE);var Kf,gE,yE,jf;Ws(kb,"onAnimationEnd");Ws(Vb,"onAnimationIteration");Ws(zb,"onAnimationStart");Ws("dblclick","onDoubleClick");Ws("focusin","onFocus");Ws("focusout","onBlur");Ws(Gb,"onTransitionEnd");il("onMouseEnter",["mouseout","mouseover"]);il("onMouseLeave",["mouseout","mouseover"]);il("onPointerEnter",["pointerout","pointerover"]);il("onPointerLeave",["pointerout","pointerover"]);ko("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ko("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ko("onBeforeInput",["compositionend","keypress","textInput","paste"]);ko("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ko("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ko("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var eu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kO=new Set("cancel close invalid load scroll toggle".split(" ").concat(eu));function vE(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,kF(i,e,void 0,t),t.currentTarget=null}function Wb(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;vE(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;vE(r,a,c),s=l}}}if(gd)throw t=Ov,gd=!1,Ov=null,t}function Bt(t,e){var n=e[qv];n===void 0&&(n=e[qv]=new Set);var i=t+"__bubble";n.has(i)||(Xb(e,t,2,!1),n.add(i))}function cv(t,e,n){var i=0;e&&(i|=4),Xb(n,t,i,e)}var Zf="_reactListening"+Math.random().toString(36).slice(2);function vu(t){if(!t[Zf]){t[Zf]=!0,JE.forEach(function(n){n!=="selectionchange"&&(kO.has(n)||cv(n,!1,t),cv(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Zf]||(e[Zf]=!0,cv("selectionchange",!1,e))}}function Xb(t,e,n,i){switch(Cb(e)){case 1:var r=tO;break;case 4:r=nO;break;default:r=wx}n=r.bind(null,e,n,t),r=void 0,!Fv||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function uv(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ro(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}pb(function(){var c=s,u=xx(n),f=[];e:{var h=Hb.get(t);if(h!==void 0){var p=Ex,y=t;switch(t){case"keypress":if(od(n)===0)break e;case"keydown":case"keyup":p=yO;break;case"focusin":y="focus",p=ov;break;case"focusout":y="blur",p=ov;break;case"beforeblur":case"afterblur":p=ov;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=sE;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=sO;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=_O;break;case kb:case Vb:case zb:p=lO;break;case Gb:p=MO;break;case"scroll":p=iO;break;case"wheel":p=TO;break;case"copy":case"cut":case"paste":p=uO;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=aE}var x=(e&4)!==0,m=!x&&t==="scroll",d=x?h!==null?h+"Capture":null:h;x=[];for(var v=c,_;v!==null;){_=v;var S=_.stateNode;if(_.tag===5&&S!==null&&(_=S,d!==null&&(S=fu(v,d),S!=null&&x.push(xu(v,S,_)))),m)break;v=v.return}0<x.length&&(h=new p(h,y,null,n,u),f.push({event:h,listeners:x}))}}if((e&7)===0){e:{if(h=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",h&&n!==Dv&&(y=n.relatedTarget||n.fromElement)&&(Ro(y)||y[es]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(y=n.relatedTarget||n.toElement,p=c,y=y?Ro(y):null,y!==null&&(m=Vo(y),y!==m||y.tag!==5&&y.tag!==6)&&(y=null)):(p=null,y=c),p!==y)){if(x=sE,S="onMouseLeave",d="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(x=aE,S="onPointerLeave",d="onPointerEnter",v="pointer"),m=p==null?h:Wa(p),_=y==null?h:Wa(y),h=new x(S,v+"leave",p,n,u),h.target=m,h.relatedTarget=_,S=null,Ro(u)===c&&(x=new x(d,v+"enter",y,n,u),x.target=_,x.relatedTarget=m,S=x),m=S,p&&y)t:{for(x=p,d=y,v=0,_=x;_;_=Ba(_))v++;for(_=0,S=d;S;S=Ba(S))_++;for(;0<v-_;)x=Ba(x),v--;for(;0<_-v;)d=Ba(d),_--;for(;v--;){if(x===d||d!==null&&x===d.alternate)break t;x=Ba(x),d=Ba(d)}x=null}else x=null;p!==null&&xE(f,h,p,x,!1),y!==null&&m!==null&&xE(f,m,y,x,!0)}}e:{if(h=c?Wa(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var T=LO;else if(uE(h))if(Nb)T=FO;else{T=DO;var w=IO}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(T=NO);if(T&&(T=T(t,c))){Db(f,T,n,u);break e}w&&w(t,h,c),t==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&Cv(h,"number",h.value)}switch(w=c?Wa(c):window,t){case"focusin":(uE(w)||w.contentEditable==="true")&&(Ga=w,Vv=c,su=null);break;case"focusout":su=Vv=Ga=null;break;case"mousedown":zv=!0;break;case"contextmenu":case"mouseup":case"dragend":zv=!1,pE(f,n,u);break;case"selectionchange":if(BO)break;case"keydown":case"keyup":pE(f,n,u)}var g;if(Ax)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else za?Lb(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Pb&&n.locale!=="ko"&&(za||M!=="onCompositionStart"?M==="onCompositionEnd"&&za&&(g=Rb()):(Is=u,Tx="value"in Is?Is.value:Is.textContent,za=!0)),w=Sd(c,M),0<w.length&&(M=new oE(M,t,null,n,u),f.push({event:M,listeners:w}),g?M.data=g:(g=Ib(n),g!==null&&(M.data=g)))),(g=bO?AO(t,n):CO(t,n))&&(c=Sd(c,"onBeforeInput"),0<c.length&&(u=new oE("onBeforeInput","beforeinput",null,n,u),f.push({event:u,listeners:c}),u.data=g))}Wb(f,e)})}function xu(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Sd(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=fu(t,n),s!=null&&i.unshift(xu(t,s,r)),s=fu(t,e),s!=null&&i.push(xu(t,s,r))),t=t.return}return i}function Ba(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function xE(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=fu(n,s),l!=null&&o.unshift(xu(n,l,a))):r||(l=fu(n,s),l!=null&&o.push(xu(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var VO=/\r\n?/g,zO=/\u0000|\uFFFD/g;function _E(t){return(typeof t=="string"?t:""+t).replace(VO,`
`).replace(zO,"")}function Jf(t,e,n){if(e=_E(e),_E(t)!==e&&n)throw Error(ge(425))}function Md(){}var Gv=null,Hv=null;function Wv(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Xv=typeof setTimeout=="function"?setTimeout:void 0,GO=typeof clearTimeout=="function"?clearTimeout:void 0,SE=typeof Promise=="function"?Promise:void 0,HO=typeof queueMicrotask=="function"?queueMicrotask:typeof SE!="undefined"?function(t){return SE.resolve(null).then(t).catch(WO)}:Xv;function WO(t){setTimeout(function(){throw t})}function hv(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),mu(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);mu(e)}function Us(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function ME(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var hl=Math.random().toString(36).slice(2),vr="__reactFiber$"+hl,_u="__reactProps$"+hl,es="__reactContainer$"+hl,qv="__reactEvents$"+hl,XO="__reactListeners$"+hl,qO="__reactHandles$"+hl;function Ro(t){var e=t[vr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[es]||n[vr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=ME(t);t!==null;){if(n=t[vr])return n;t=ME(t)}return e}t=n,n=t.parentNode}return null}function Ru(t){return t=t[vr]||t[es],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Wa(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ge(33))}function Gd(t){return t[_u]||null}var Yv=[],Xa=-1;function Xs(t){return{current:t}}function kt(t){0>Xa||(t.current=Yv[Xa],Yv[Xa]=null,Xa--)}function Nt(t,e){Xa++,Yv[Xa]=t.current,t.current=e}var Hs={},In=Xs(Hs),Qn=Xs(!1),No=Hs;function rl(t,e){var n=t.type.contextTypes;if(!n)return Hs;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function ei(t){return t=t.childContextTypes,t!=null}function wd(){kt(Qn),kt(In)}function wE(t,e,n){if(In.current!==Hs)throw Error(ge(168));Nt(In,e),Nt(Qn,n)}function qb(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ge(108,IF(t)||"Unknown",r));return Yt({},n,i)}function Td(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Hs,No=In.current,Nt(In,t),Nt(Qn,Qn.current),!0}function TE(t,e,n){var i=t.stateNode;if(!i)throw Error(ge(169));n?(t=qb(t,e,No),i.__reactInternalMemoizedMergedChildContext=t,kt(Qn),kt(In),Nt(In,t)):kt(Qn),Nt(Qn,n)}var jr=null,Hd=!1,fv=!1;function Yb(t){jr===null?jr=[t]:jr.push(t)}function YO(t){Hd=!0,Yb(t)}function qs(){if(!fv&&jr!==null){fv=!0;var t=0,e=bt;try{var n=jr;for(bt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}jr=null,Hd=!1}catch(r){throw jr!==null&&(jr=jr.slice(t+1)),vb(_x,qs),r}finally{bt=e,fv=!1}}return null}var qa=[],Ya=0,Ed=null,bd=0,Ti=[],Ei=0,Fo=null,Kr=1,Zr="";function Ao(t,e){qa[Ya++]=bd,qa[Ya++]=Ed,Ed=t,bd=e}function $b(t,e,n){Ti[Ei++]=Kr,Ti[Ei++]=Zr,Ti[Ei++]=Fo,Fo=t;var i=Kr;t=Zr;var r=32-ji(i)-1;i&=~(1<<r),n+=1;var s=32-ji(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Kr=1<<32-ji(e)+r|n<<r|i,Zr=s+t}else Kr=1<<s|n<<r|i,Zr=t}function Rx(t){t.return!==null&&(Ao(t,1),$b(t,1,0))}function Px(t){for(;t===Ed;)Ed=qa[--Ya],qa[Ya]=null,bd=qa[--Ya],qa[Ya]=null;for(;t===Fo;)Fo=Ti[--Ei],Ti[Ei]=null,Zr=Ti[--Ei],Ti[Ei]=null,Kr=Ti[--Ei],Ti[Ei]=null}var li=null,ai=null,Wt=!1,$i=null;function jb(t,e){var n=bi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function EE(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,li=t,ai=Us(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,li=t,ai=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Fo!==null?{id:Kr,overflow:Zr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=bi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,li=t,ai=null,!0):!1;default:return!1}}function $v(t){return(t.mode&1)!==0&&(t.flags&128)===0}function jv(t){if(Wt){var e=ai;if(e){var n=e;if(!EE(t,e)){if($v(t))throw Error(ge(418));e=Us(n.nextSibling);var i=li;e&&EE(t,e)?jb(i,n):(t.flags=t.flags&-4097|2,Wt=!1,li=t)}}else{if($v(t))throw Error(ge(418));t.flags=t.flags&-4097|2,Wt=!1,li=t}}}function bE(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;li=t}function Qf(t){if(t!==li)return!1;if(!Wt)return bE(t),Wt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Wv(t.type,t.memoizedProps)),e&&(e=ai)){if($v(t))throw Kb(),Error(ge(418));for(;e;)jb(t,e),e=Us(e.nextSibling)}if(bE(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ge(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ai=Us(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ai=null}}else ai=li?Us(t.stateNode.nextSibling):null;return!0}function Kb(){for(var t=ai;t;)t=Us(t.nextSibling)}function sl(){ai=li=null,Wt=!1}function Lx(t){$i===null?$i=[t]:$i.push(t)}var $O=is.ReactCurrentBatchConfig;function Yc(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ge(309));var i=n.stateNode}if(!i)throw Error(ge(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ge(284));if(!n._owner)throw Error(ge(290,t))}return t}function ed(t,e){throw t=Object.prototype.toString.call(e),Error(ge(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function AE(t){var e=t._init;return e(t._payload)}function Zb(t){function e(d,v){if(t){var _=d.deletions;_===null?(d.deletions=[v],d.flags|=16):_.push(v)}}function n(d,v){if(!t)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=zs(d,v),d.index=0,d.sibling=null,d}function s(d,v,_){return d.index=_,t?(_=d.alternate,_!==null?(_=_.index,_<v?(d.flags|=2,v):_):(d.flags|=2,v)):(d.flags|=1048576,v)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,v,_,S){return v===null||v.tag!==6?(v=xv(_,d.mode,S),v.return=d,v):(v=r(v,_),v.return=d,v)}function l(d,v,_,S){var T=_.type;return T===Va?u(d,v,_.props.children,S,_.key):v!==null&&(v.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Cs&&AE(T)===v.type)?(S=r(v,_.props),S.ref=Yc(d,v,_),S.return=d,S):(S=dd(_.type,_.key,_.props,null,d.mode,S),S.ref=Yc(d,v,_),S.return=d,S)}function c(d,v,_,S){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=_v(_,d.mode,S),v.return=d,v):(v=r(v,_.children||[]),v.return=d,v)}function u(d,v,_,S,T){return v===null||v.tag!==7?(v=Do(_,d.mode,S,T),v.return=d,v):(v=r(v,_),v.return=d,v)}function f(d,v,_){if(typeof v=="string"&&v!==""||typeof v=="number")return v=xv(""+v,d.mode,_),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case kf:return _=dd(v.type,v.key,v.props,null,d.mode,_),_.ref=Yc(d,null,v),_.return=d,_;case ka:return v=_v(v,d.mode,_),v.return=d,v;case Cs:var S=v._init;return f(d,S(v._payload),_)}if(Jc(v)||Hc(v))return v=Do(v,d.mode,_,null),v.return=d,v;ed(d,v)}return null}function h(d,v,_,S){var T=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return T!==null?null:a(d,v,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case kf:return _.key===T?l(d,v,_,S):null;case ka:return _.key===T?c(d,v,_,S):null;case Cs:return T=_._init,h(d,v,T(_._payload),S)}if(Jc(_)||Hc(_))return T!==null?null:u(d,v,_,S,null);ed(d,_)}return null}function p(d,v,_,S,T){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(_)||null,a(v,d,""+S,T);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case kf:return d=d.get(S.key===null?_:S.key)||null,l(v,d,S,T);case ka:return d=d.get(S.key===null?_:S.key)||null,c(v,d,S,T);case Cs:var w=S._init;return p(d,v,_,w(S._payload),T)}if(Jc(S)||Hc(S))return d=d.get(_)||null,u(v,d,S,T,null);ed(v,S)}return null}function y(d,v,_,S){for(var T=null,w=null,g=v,M=v=0,C=null;g!==null&&M<_.length;M++){g.index>M?(C=g,g=null):C=g.sibling;var A=h(d,g,_[M],S);if(A===null){g===null&&(g=C);break}t&&g&&A.alternate===null&&e(d,g),v=s(A,v,M),w===null?T=A:w.sibling=A,w=A,g=C}if(M===_.length)return n(d,g),Wt&&Ao(d,M),T;if(g===null){for(;M<_.length;M++)g=f(d,_[M],S),g!==null&&(v=s(g,v,M),w===null?T=g:w.sibling=g,w=g);return Wt&&Ao(d,M),T}for(g=i(d,g);M<_.length;M++)C=p(g,d,M,_[M],S),C!==null&&(t&&C.alternate!==null&&g.delete(C.key===null?M:C.key),v=s(C,v,M),w===null?T=C:w.sibling=C,w=C);return t&&g.forEach(function(P){return e(d,P)}),Wt&&Ao(d,M),T}function x(d,v,_,S){var T=Hc(_);if(typeof T!="function")throw Error(ge(150));if(_=T.call(_),_==null)throw Error(ge(151));for(var w=T=null,g=v,M=v=0,C=null,A=_.next();g!==null&&!A.done;M++,A=_.next()){g.index>M?(C=g,g=null):C=g.sibling;var P=h(d,g,A.value,S);if(P===null){g===null&&(g=C);break}t&&g&&P.alternate===null&&e(d,g),v=s(P,v,M),w===null?T=P:w.sibling=P,w=P,g=C}if(A.done)return n(d,g),Wt&&Ao(d,M),T;if(g===null){for(;!A.done;M++,A=_.next())A=f(d,A.value,S),A!==null&&(v=s(A,v,M),w===null?T=A:w.sibling=A,w=A);return Wt&&Ao(d,M),T}for(g=i(d,g);!A.done;M++,A=_.next())A=p(g,d,M,A.value,S),A!==null&&(t&&A.alternate!==null&&g.delete(A.key===null?M:A.key),v=s(A,v,M),w===null?T=A:w.sibling=A,w=A);return t&&g.forEach(function(N){return e(d,N)}),Wt&&Ao(d,M),T}function m(d,v,_,S){if(typeof _=="object"&&_!==null&&_.type===Va&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case kf:e:{for(var T=_.key,w=v;w!==null;){if(w.key===T){if(T=_.type,T===Va){if(w.tag===7){n(d,w.sibling),v=r(w,_.props.children),v.return=d,d=v;break e}}else if(w.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Cs&&AE(T)===w.type){n(d,w.sibling),v=r(w,_.props),v.ref=Yc(d,w,_),v.return=d,d=v;break e}n(d,w);break}else e(d,w);w=w.sibling}_.type===Va?(v=Do(_.props.children,d.mode,S,_.key),v.return=d,d=v):(S=dd(_.type,_.key,_.props,null,d.mode,S),S.ref=Yc(d,v,_),S.return=d,d=S)}return o(d);case ka:e:{for(w=_.key;v!==null;){if(v.key===w)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){n(d,v.sibling),v=r(v,_.children||[]),v.return=d,d=v;break e}else{n(d,v);break}else e(d,v);v=v.sibling}v=_v(_,d.mode,S),v.return=d,d=v}return o(d);case Cs:return w=_._init,m(d,v,w(_._payload),S)}if(Jc(_))return y(d,v,_,S);if(Hc(_))return x(d,v,_,S);ed(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,v!==null&&v.tag===6?(n(d,v.sibling),v=r(v,_),v.return=d,d=v):(n(d,v),v=xv(_,d.mode,S),v.return=d,d=v),o(d)):n(d,v)}return m}var ol=Zb(!0),Jb=Zb(!1),Ad=Xs(null),Cd=null,$a=null,Ix=null;function Dx(){Ix=$a=Cd=null}function Nx(t){var e=Ad.current;kt(Ad),t._currentValue=e}function Kv(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function tl(t,e){Cd=t,Ix=$a=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(Jn=!0),t.firstContext=null)}function Ci(t){var e=t._currentValue;if(Ix!==t)if(t={context:t,memoizedValue:e,next:null},$a===null){if(Cd===null)throw Error(ge(308));$a=t,Cd.dependencies={lanes:0,firstContext:t}}else $a=$a.next=t;return e}var Po=null;function Fx(t){Po===null?Po=[t]:Po.push(t)}function Qb(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Fx(e)):(n.next=r.next,r.next=n),e.interleaved=n,ts(t,i)}function ts(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Rs=!1;function Ox(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function eA(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Jr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Bs(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Mt&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ts(t,n)}return r=i.interleaved,r===null?(e.next=e,Fx(i)):(e.next=r.next,r.next=e),i.interleaved=e,ts(t,n)}function ad(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Sx(t,n)}}function CE(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Rd(t,e,n,i){var r=t.updateQueue;Rs=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var y=t,x=a;switch(h=e,p=n,x.tag){case 1:if(y=x.payload,typeof y=="function"){f=y.call(p,f,h);break e}f=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=x.payload,h=typeof y=="function"?y.call(p,f,h):y,h==null)break e;f=Yt({},f,h);break e;case 2:Rs=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Uo|=o,t.lanes=o,t.memoizedState=f}}function RE(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ge(191,r));r.call(i)}}}var Pu={},_r=Xs(Pu),Su=Xs(Pu),Mu=Xs(Pu);function Lo(t){if(t===Pu)throw Error(ge(174));return t}function Ux(t,e){switch(Nt(Mu,e),Nt(Su,t),Nt(_r,Pu),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Pv(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Pv(e,t)}kt(_r),Nt(_r,e)}function al(){kt(_r),kt(Su),kt(Mu)}function tA(t){Lo(Mu.current);var e=Lo(_r.current),n=Pv(e,t.type);e!==n&&(Nt(Su,t),Nt(_r,n))}function Bx(t){Su.current===t&&(kt(_r),kt(Su))}var Xt=Xs(0);function Pd(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var dv=[];function kx(){for(var t=0;t<dv.length;t++)dv[t]._workInProgressVersionPrimary=null;dv.length=0}var ld=is.ReactCurrentDispatcher,pv=is.ReactCurrentBatchConfig,Oo=0,qt=null,ln=null,mn=null,Ld=!1,ou=!1,wu=0,jO=0;function Rn(){throw Error(ge(321))}function Vx(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Zi(t[n],e[n]))return!1;return!0}function zx(t,e,n,i,r,s){if(Oo=s,qt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ld.current=t===null||t.memoizedState===null?QO:eU,t=n(i,r),ou){s=0;do{if(ou=!1,wu=0,25<=s)throw Error(ge(301));s+=1,mn=ln=null,e.updateQueue=null,ld.current=tU,t=n(i,r)}while(ou)}if(ld.current=Id,e=ln!==null&&ln.next!==null,Oo=0,mn=ln=qt=null,Ld=!1,e)throw Error(ge(300));return t}function Gx(){var t=wu!==0;return wu=0,t}function yr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?qt.memoizedState=mn=t:mn=mn.next=t,mn}function Ri(){if(ln===null){var t=qt.alternate;t=t!==null?t.memoizedState:null}else t=ln.next;var e=mn===null?qt.memoizedState:mn.next;if(e!==null)mn=e,ln=t;else{if(t===null)throw Error(ge(310));ln=t,t={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},mn===null?qt.memoizedState=mn=t:mn=mn.next=t}return mn}function Tu(t,e){return typeof e=="function"?e(t):e}function mv(t){var e=Ri(),n=e.queue;if(n===null)throw Error(ge(311));n.lastRenderedReducer=t;var i=ln,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Oo&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,qt.lanes|=u,Uo|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Zi(i,e.memoizedState)||(Jn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,qt.lanes|=s,Uo|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function gv(t){var e=Ri(),n=e.queue;if(n===null)throw Error(ge(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Zi(s,e.memoizedState)||(Jn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function nA(){}function iA(t,e){var n=qt,i=Ri(),r=e(),s=!Zi(i.memoizedState,r);if(s&&(i.memoizedState=r,Jn=!0),i=i.queue,Hx(oA.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||mn!==null&&mn.memoizedState.tag&1){if(n.flags|=2048,Eu(9,sA.bind(null,n,i,r,e),void 0,null),gn===null)throw Error(ge(349));(Oo&30)!==0||rA(n,e,r)}return r}function rA(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=qt.updateQueue,e===null?(e={lastEffect:null,stores:null},qt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function sA(t,e,n,i){e.value=n,e.getSnapshot=i,aA(e)&&lA(t)}function oA(t,e,n){return n(function(){aA(e)&&lA(t)})}function aA(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Zi(t,n)}catch{return!0}}function lA(t){var e=ts(t,1);e!==null&&Ki(e,t,1,-1)}function PE(t){var e=yr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Tu,lastRenderedState:t},e.queue=t,t=t.dispatch=JO.bind(null,qt,t),[e.memoizedState,t]}function Eu(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=qt.updateQueue,e===null?(e={lastEffect:null,stores:null},qt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function cA(){return Ri().memoizedState}function cd(t,e,n,i){var r=yr();qt.flags|=t,r.memoizedState=Eu(1|e,n,void 0,i===void 0?null:i)}function Wd(t,e,n,i){var r=Ri();i=i===void 0?null:i;var s=void 0;if(ln!==null){var o=ln.memoizedState;if(s=o.destroy,i!==null&&Vx(i,o.deps)){r.memoizedState=Eu(e,n,s,i);return}}qt.flags|=t,r.memoizedState=Eu(1|e,n,s,i)}function LE(t,e){return cd(8390656,8,t,e)}function Hx(t,e){return Wd(2048,8,t,e)}function uA(t,e){return Wd(4,2,t,e)}function hA(t,e){return Wd(4,4,t,e)}function fA(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function dA(t,e,n){return n=n!=null?n.concat([t]):null,Wd(4,4,fA.bind(null,e,t),n)}function Wx(){}function pA(t,e){var n=Ri();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Vx(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function mA(t,e){var n=Ri();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Vx(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function gA(t,e,n){return(Oo&21)===0?(t.baseState&&(t.baseState=!1,Jn=!0),t.memoizedState=n):(Zi(n,e)||(n=Sb(),qt.lanes|=n,Uo|=n,t.baseState=!0),e)}function KO(t,e){var n=bt;bt=n!==0&&4>n?n:4,t(!0);var i=pv.transition;pv.transition={};try{t(!1),e()}finally{bt=n,pv.transition=i}}function yA(){return Ri().memoizedState}function ZO(t,e,n){var i=Vs(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},vA(t))xA(e,n);else if(n=Qb(t,e,n,i),n!==null){var r=Vn();Ki(n,t,i,r),_A(n,e,i)}}function JO(t,e,n){var i=Vs(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(vA(t))xA(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Zi(a,o)){var l=e.interleaved;l===null?(r.next=r,Fx(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}n=Qb(t,e,r,i),n!==null&&(r=Vn(),Ki(n,t,i,r),_A(n,e,i))}}function vA(t){var e=t.alternate;return t===qt||e!==null&&e===qt}function xA(t,e){ou=Ld=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function _A(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Sx(t,n)}}var Id={readContext:Ci,useCallback:Rn,useContext:Rn,useEffect:Rn,useImperativeHandle:Rn,useInsertionEffect:Rn,useLayoutEffect:Rn,useMemo:Rn,useReducer:Rn,useRef:Rn,useState:Rn,useDebugValue:Rn,useDeferredValue:Rn,useTransition:Rn,useMutableSource:Rn,useSyncExternalStore:Rn,useId:Rn,unstable_isNewReconciler:!1},QO={readContext:Ci,useCallback:function(t,e){return yr().memoizedState=[t,e===void 0?null:e],t},useContext:Ci,useEffect:LE,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,cd(4194308,4,fA.bind(null,e,t),n)},useLayoutEffect:function(t,e){return cd(4194308,4,t,e)},useInsertionEffect:function(t,e){return cd(4,2,t,e)},useMemo:function(t,e){var n=yr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=yr();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=ZO.bind(null,qt,t),[i.memoizedState,t]},useRef:function(t){var e=yr();return t={current:t},e.memoizedState=t},useState:PE,useDebugValue:Wx,useDeferredValue:function(t){return yr().memoizedState=t},useTransition:function(){var t=PE(!1),e=t[0];return t=KO.bind(null,t[1]),yr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=qt,r=yr();if(Wt){if(n===void 0)throw Error(ge(407));n=n()}else{if(n=e(),gn===null)throw Error(ge(349));(Oo&30)!==0||rA(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,LE(oA.bind(null,i,s,t),[t]),i.flags|=2048,Eu(9,sA.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=yr(),e=gn.identifierPrefix;if(Wt){var n=Zr,i=Kr;n=(i&~(1<<32-ji(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=wu++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=jO++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},eU={readContext:Ci,useCallback:pA,useContext:Ci,useEffect:Hx,useImperativeHandle:dA,useInsertionEffect:uA,useLayoutEffect:hA,useMemo:mA,useReducer:mv,useRef:cA,useState:function(){return mv(Tu)},useDebugValue:Wx,useDeferredValue:function(t){var e=Ri();return gA(e,ln.memoizedState,t)},useTransition:function(){var t=mv(Tu)[0],e=Ri().memoizedState;return[t,e]},useMutableSource:nA,useSyncExternalStore:iA,useId:yA,unstable_isNewReconciler:!1},tU={readContext:Ci,useCallback:pA,useContext:Ci,useEffect:Hx,useImperativeHandle:dA,useInsertionEffect:uA,useLayoutEffect:hA,useMemo:mA,useReducer:gv,useRef:cA,useState:function(){return gv(Tu)},useDebugValue:Wx,useDeferredValue:function(t){var e=Ri();return ln===null?e.memoizedState=t:gA(e,ln.memoizedState,t)},useTransition:function(){var t=gv(Tu)[0],e=Ri().memoizedState;return[t,e]},useMutableSource:nA,useSyncExternalStore:iA,useId:yA,unstable_isNewReconciler:!1};function qi(t,e){if(t&&t.defaultProps){e=Yt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Zv(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Yt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Xd={isMounted:function(t){return(t=t._reactInternals)?Vo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Vn(),r=Vs(t),s=Jr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Bs(t,s,r),e!==null&&(Ki(e,t,r,i),ad(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Vn(),r=Vs(t),s=Jr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Bs(t,s,r),e!==null&&(Ki(e,t,r,i),ad(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Vn(),i=Vs(t),r=Jr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Bs(t,r,i),e!==null&&(Ki(e,t,i,n),ad(e,t,i))}};function IE(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!yu(n,i)||!yu(r,s):!0}function SA(t,e,n){var i=!1,r=Hs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ci(s):(r=ei(e)?No:In.current,i=e.contextTypes,s=(i=i!=null)?rl(t,r):Hs),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Xd,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function DE(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Xd.enqueueReplaceState(e,e.state,null)}function Jv(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Ox(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ci(s):(s=ei(e)?No:In.current,r.context=rl(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Zv(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Xd.enqueueReplaceState(r,r.state,null),Rd(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ll(t,e){try{var n="",i=e;do n+=LF(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function yv(t,e,n){return{value:t,source:null,stack:n!=null?n:null,digest:e!=null?e:null}}function Qv(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var nU=typeof WeakMap=="function"?WeakMap:Map;function MA(t,e,n){n=Jr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Nd||(Nd=!0,cx=i),Qv(t,e)},n}function wA(t,e,n){n=Jr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Qv(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Qv(t,e),typeof i!="function"&&(ks===null?ks=new Set([this]):ks.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function NE(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new nU;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=gU.bind(null,t,e,n),e.then(t,t))}function FE(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function OE(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Jr(-1,1),e.tag=2,Bs(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var iU=is.ReactCurrentOwner,Jn=!1;function kn(t,e,n,i){e.child=t===null?Jb(e,null,n,i):ol(e,t.child,n,i)}function UE(t,e,n,i,r){n=n.render;var s=e.ref;return tl(e,r),i=zx(t,e,n,i,s,r),n=Gx(),t!==null&&!Jn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ns(t,e,r)):(Wt&&n&&Rx(e),e.flags|=1,kn(t,e,i,r),e.child)}function BE(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Jx(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,TA(t,e,s,i,r)):(t=dd(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,(t.lanes&r)===0){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:yu,n(o,i)&&t.ref===e.ref)return ns(t,e,r)}return e.flags|=1,t=zs(s,i),t.ref=e.ref,t.return=e,e.child=t}function TA(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(yu(s,i)&&t.ref===e.ref)if(Jn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)(t.flags&131072)!==0&&(Jn=!0);else return e.lanes=t.lanes,ns(t,e,r)}return ex(t,e,n,i,r)}function EA(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Ka,oi),oi|=n;else{if((n&1073741824)===0)return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Nt(Ka,oi),oi|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Nt(Ka,oi),oi|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Nt(Ka,oi),oi|=i;return kn(t,e,r,n),e.child}function bA(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function ex(t,e,n,i,r){var s=ei(n)?No:In.current;return s=rl(e,s),tl(e,r),n=zx(t,e,n,i,s,r),i=Gx(),t!==null&&!Jn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ns(t,e,r)):(Wt&&i&&Rx(e),e.flags|=1,kn(t,e,n,r),e.child)}function kE(t,e,n,i,r){if(ei(n)){var s=!0;Td(e)}else s=!1;if(tl(e,r),e.stateNode===null)ud(t,e),SA(e,n,i),Jv(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Ci(c):(c=ei(n)?No:In.current,c=rl(e,c));var u=n.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&DE(e,o,i,c),Rs=!1;var h=e.memoizedState;o.state=h,Rd(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Qn.current||Rs?(typeof u=="function"&&(Zv(e,n,u,i),l=e.memoizedState),(a=Rs||IE(e,n,a,i,h,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,eA(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:qi(e.type,a),o.props=c,f=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Ci(l):(l=ei(n)?No:In.current,l=rl(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&DE(e,o,i,l),Rs=!1,h=e.memoizedState,o.state=h,Rd(e,i,o,r);var y=e.memoizedState;a!==f||h!==y||Qn.current||Rs?(typeof p=="function"&&(Zv(e,n,p,i),y=e.memoizedState),(c=Rs||IE(e,n,c,i,h,y,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,y,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,y,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),o.props=i,o.state=y,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return tx(t,e,n,i,s,r)}function tx(t,e,n,i,r,s){bA(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&TE(e,n,!1),ns(t,e,s);i=e.stateNode,iU.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=ol(e,t.child,null,s),e.child=ol(e,null,a,s)):kn(t,e,a,s),e.memoizedState=i.state,r&&TE(e,n,!0),e.child}function AA(t){var e=t.stateNode;e.pendingContext?wE(t,e.pendingContext,e.pendingContext!==e.context):e.context&&wE(t,e.context,!1),Ux(t,e.containerInfo)}function VE(t,e,n,i,r){return sl(),Lx(r),e.flags|=256,kn(t,e,n,i),e.child}var nx={dehydrated:null,treeContext:null,retryLane:0};function ix(t){return{baseLanes:t,cachePool:null,transitions:null}}function CA(t,e,n){var i=e.pendingProps,r=Xt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Nt(Xt,r&1),t===null)return jv(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},(i&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=o):s=$d(o,i,0,null),t=Do(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=ix(n),e.memoizedState=nx,t):Xx(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return rU(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return(o&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=zs(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=zs(a,s):(s=Do(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?ix(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=nx,i}return s=t.child,t=s.sibling,i=zs(s,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Xx(t,e){return e=$d({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function td(t,e,n,i){return i!==null&&Lx(i),ol(e,t.child,null,n),t=Xx(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function rU(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=yv(Error(ge(422))),td(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=$d({mode:"visible",children:i.children},r,0,null),s=Do(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,(e.mode&1)!==0&&ol(e,t.child,null,o),e.child.memoizedState=ix(o),e.memoizedState=nx,s);if((e.mode&1)===0)return td(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ge(419)),i=yv(s,i,void 0),td(t,e,o,i)}if(a=(o&t.childLanes)!==0,Jn||a){if(i=gn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|o))!==0?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ts(t,r),Ki(i,t,r,-1))}return Zx(),i=yv(Error(ge(421))),td(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=yU.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ai=Us(r.nextSibling),li=e,Wt=!0,$i=null,t!==null&&(Ti[Ei++]=Kr,Ti[Ei++]=Zr,Ti[Ei++]=Fo,Kr=t.id,Zr=t.overflow,Fo=e),e=Xx(e,i.children),e.flags|=4096,e)}function zE(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Kv(t.return,e,n)}function vv(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function RA(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(kn(t,e,i.children,n),i=Xt.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&zE(t,n,e);else if(t.tag===19)zE(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Nt(Xt,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Pd(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),vv(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Pd(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}vv(e,!0,n,null,s);break;case"together":vv(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ud(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ns(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Uo|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(ge(153));if(e.child!==null){for(t=e.child,n=zs(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=zs(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function sU(t,e,n){switch(e.tag){case 3:AA(e),sl();break;case 5:tA(e);break;case 1:ei(e.type)&&Td(e);break;case 4:Ux(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Nt(Ad,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(Xt,Xt.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?CA(t,e,n):(Nt(Xt,Xt.current&1),t=ns(t,e,n),t!==null?t.sibling:null);Nt(Xt,Xt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return RA(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nt(Xt,Xt.current),i)break;return null;case 22:case 23:return e.lanes=0,EA(t,e,n)}return ns(t,e,n)}var PA,rx,LA,IA;PA=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};rx=function(){};LA=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Lo(_r.current);var s=null;switch(n){case"input":r=bv(t,r),i=bv(t,i),s=[];break;case"select":r=Yt({},r,{value:void 0}),i=Yt({},i,{value:void 0}),s=[];break;case"textarea":r=Rv(t,r),i=Rv(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Md)}Lv(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(uu.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(uu.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Bt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};IA=function(t,e,n,i){n!==i&&(e.flags|=4)};function $c(t,e){if(!Wt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Pn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function oU(t,e,n){var i=e.pendingProps;switch(Px(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pn(e),null;case 1:return ei(e.type)&&wd(),Pn(e),null;case 3:return i=e.stateNode,al(),kt(Qn),kt(In),kx(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Qf(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,$i!==null&&(fx($i),$i=null))),rx(t,e),Pn(e),null;case 5:Bx(e);var r=Lo(Mu.current);if(n=e.type,t!==null&&e.stateNode!=null)LA(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ge(166));return Pn(e),null}if(t=Lo(_r.current),Qf(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[vr]=e,i[_u]=s,t=(e.mode&1)!==0,n){case"dialog":Bt("cancel",i),Bt("close",i);break;case"iframe":case"object":case"embed":Bt("load",i);break;case"video":case"audio":for(r=0;r<eu.length;r++)Bt(eu[r],i);break;case"source":Bt("error",i);break;case"img":case"image":case"link":Bt("error",i),Bt("load",i);break;case"details":Bt("toggle",i);break;case"input":jT(i,s),Bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Bt("invalid",i);break;case"textarea":ZT(i,s),Bt("invalid",i)}Lv(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Jf(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Jf(i.textContent,a,t),r=["children",""+a]):uu.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Bt("scroll",i)}switch(n){case"input":Vf(i),KT(i,s,!0);break;case"textarea":Vf(i),JT(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Md)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=ob(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[vr]=e,t[_u]=i,PA(t,e,!1,!1),e.stateNode=t;e:{switch(o=Iv(n,i),n){case"dialog":Bt("cancel",t),Bt("close",t),r=i;break;case"iframe":case"object":case"embed":Bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<eu.length;r++)Bt(eu[r],t);r=i;break;case"source":Bt("error",t),r=i;break;case"img":case"image":case"link":Bt("error",t),Bt("load",t),r=i;break;case"details":Bt("toggle",t),r=i;break;case"input":jT(t,i),r=bv(t,i),Bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Yt({},i,{value:void 0}),Bt("invalid",t);break;case"textarea":ZT(t,i),r=Rv(t,i),Bt("invalid",t);break;default:r=i}Lv(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?cb(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&ab(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&hu(t,l):typeof l=="number"&&hu(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(uu.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Bt("scroll",t):l!=null&&mx(t,s,l,o))}switch(n){case"input":Vf(t),KT(t,i,!1);break;case"textarea":Vf(t),JT(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Gs(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Za(t,!!i.multiple,s,!1):i.defaultValue!=null&&Za(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Md)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Pn(e),null;case 6:if(t&&e.stateNode!=null)IA(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ge(166));if(n=Lo(Mu.current),Lo(_r.current),Qf(e)){if(i=e.stateNode,n=e.memoizedProps,i[vr]=e,(s=i.nodeValue!==n)&&(t=li,t!==null))switch(t.tag){case 3:Jf(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Jf(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[vr]=e,e.stateNode=i}return Pn(e),null;case 13:if(kt(Xt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Wt&&ai!==null&&(e.mode&1)!==0&&(e.flags&128)===0)Kb(),sl(),e.flags|=98560,s=!1;else if(s=Qf(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ge(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ge(317));s[vr]=e}else sl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Pn(e),s=!1}else $i!==null&&(fx($i),$i=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(Xt.current&1)!==0?cn===0&&(cn=3):Zx())),e.updateQueue!==null&&(e.flags|=4),Pn(e),null);case 4:return al(),rx(t,e),t===null&&vu(e.stateNode.containerInfo),Pn(e),null;case 10:return Nx(e.type._context),Pn(e),null;case 17:return ei(e.type)&&wd(),Pn(e),null;case 19:if(kt(Xt),s=e.memoizedState,s===null)return Pn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)$c(s,!1);else{if(cn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(o=Pd(t),o!==null){for(e.flags|=128,$c(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Nt(Xt,Xt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Jt()>cl&&(e.flags|=128,i=!0,$c(s,!1),e.lanes=4194304)}else{if(!i)if(t=Pd(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),$c(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Wt)return Pn(e),null}else 2*Jt()-s.renderingStartTime>cl&&n!==1073741824&&(e.flags|=128,i=!0,$c(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,n=Xt.current,Nt(Xt,i?n&1|2:n&1),e):(Pn(e),null);case 22:case 23:return Kx(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(oi&1073741824)!==0&&(Pn(e),e.subtreeFlags&6&&(e.flags|=8192)):Pn(e),null;case 24:return null;case 25:return null}throw Error(ge(156,e.tag))}function aU(t,e){switch(Px(e),e.tag){case 1:return ei(e.type)&&wd(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return al(),kt(Qn),kt(In),kx(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return Bx(e),null;case 13:if(kt(Xt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ge(340));sl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return kt(Xt),null;case 4:return al(),null;case 10:return Nx(e.type._context),null;case 22:case 23:return Kx(),null;case 24:return null;default:return null}}var nd=!1,Ln=!1,lU=typeof WeakSet=="function"?WeakSet:Set,Ie=null;function ja(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Zt(t,e,i)}else n.current=null}function sx(t,e,n){try{n()}catch(i){Zt(t,e,i)}}var GE=!1;function cU(t,e){if(Gv=xd,t=Ub(),Cx(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=t,h=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===t)break t;if(h===n&&++c===r&&(a=o),h===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Hv={focusedElem:t,selectionRange:n},xd=!1,Ie=e;Ie!==null;)if(e=Ie,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ie=t;else for(;Ie!==null;){e=Ie;try{var y=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var x=y.memoizedProps,m=y.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:qi(e.type,x),m);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ge(163))}}catch(S){Zt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Ie=t;break}Ie=e.return}return y=GE,GE=!1,y}function au(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&sx(e,n,s)}r=r.next}while(r!==i)}}function qd(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ox(t){var e=t.ref;if(e!==null){var n=t.stateNode;t.tag,t=n,typeof e=="function"?e(t):e.current=t}}function DA(t){var e=t.alternate;e!==null&&(t.alternate=null,DA(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[vr],delete e[_u],delete e[qv],delete e[XO],delete e[qO])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function NA(t){return t.tag===5||t.tag===3||t.tag===4}function HE(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||NA(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ax(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Md));else if(i!==4&&(t=t.child,t!==null))for(ax(t,e,n),t=t.sibling;t!==null;)ax(t,e,n),t=t.sibling}function lx(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(lx(t,e,n),t=t.sibling;t!==null;)lx(t,e,n),t=t.sibling}var _n=null,Yi=!1;function As(t,e,n){for(n=n.child;n!==null;)FA(t,e,n),n=n.sibling}function FA(t,e,n){if(xr&&typeof xr.onCommitFiberUnmount=="function")try{xr.onCommitFiberUnmount(Bd,n)}catch{}switch(n.tag){case 5:Ln||ja(n,e);case 6:var i=_n,r=Yi;_n=null,As(t,e,n),_n=i,Yi=r,_n!==null&&(Yi?(t=_n,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):_n.removeChild(n.stateNode));break;case 18:_n!==null&&(Yi?(t=_n,n=n.stateNode,t.nodeType===8?hv(t.parentNode,n):t.nodeType===1&&hv(t,n),mu(t)):hv(_n,n.stateNode));break;case 4:i=_n,r=Yi,_n=n.stateNode.containerInfo,Yi=!0,As(t,e,n),_n=i,Yi=r;break;case 0:case 11:case 14:case 15:if(!Ln&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&((s&2)!==0||(s&4)!==0)&&sx(n,e,o),r=r.next}while(r!==i)}As(t,e,n);break;case 1:if(!Ln&&(ja(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Zt(n,e,a)}As(t,e,n);break;case 21:As(t,e,n);break;case 22:n.mode&1?(Ln=(i=Ln)||n.memoizedState!==null,As(t,e,n),Ln=i):As(t,e,n);break;default:As(t,e,n)}}function WE(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new lU),e.forEach(function(i){var r=vU.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Xi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:_n=a.stateNode,Yi=!1;break e;case 3:_n=a.stateNode.containerInfo,Yi=!0;break e;case 4:_n=a.stateNode.containerInfo,Yi=!0;break e}a=a.return}if(_n===null)throw Error(ge(160));FA(s,o,r),_n=null,Yi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Zt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)OA(e,t),e=e.sibling}function OA(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Xi(e,t),gr(t),i&4){try{au(3,t,t.return),qd(3,t)}catch(x){Zt(t,t.return,x)}try{au(5,t,t.return)}catch(x){Zt(t,t.return,x)}}break;case 1:Xi(e,t),gr(t),i&512&&n!==null&&ja(n,n.return);break;case 5:if(Xi(e,t),gr(t),i&512&&n!==null&&ja(n,n.return),t.flags&32){var r=t.stateNode;try{hu(r,"")}catch(x){Zt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&rb(r,s),Iv(a,o);var c=Iv(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?cb(r,f):u==="dangerouslySetInnerHTML"?ab(r,f):u==="children"?hu(r,f):mx(r,u,f,c)}switch(a){case"input":Av(r,s);break;case"textarea":sb(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Za(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?Za(r,!!s.multiple,s.defaultValue,!0):Za(r,!!s.multiple,s.multiple?[]:"",!1))}r[_u]=s}catch(x){Zt(t,t.return,x)}}break;case 6:if(Xi(e,t),gr(t),i&4){if(t.stateNode===null)throw Error(ge(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Zt(t,t.return,x)}}break;case 3:if(Xi(e,t),gr(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{mu(e.containerInfo)}catch(x){Zt(t,t.return,x)}break;case 4:Xi(e,t),gr(t);break;case 13:Xi(e,t),gr(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||($x=Jt())),i&4&&WE(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(Ln=(c=Ln)||u,Xi(e,t),Ln=c):Xi(e,t),gr(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&(t.mode&1)!==0)for(Ie=t,u=t.child;u!==null;){for(f=Ie=u;Ie!==null;){switch(h=Ie,p=h.child,h.tag){case 0:case 11:case 14:case 15:au(4,h,h.return);break;case 1:ja(h,h.return);var y=h.stateNode;if(typeof y.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(x){Zt(i,n,x)}}break;case 5:ja(h,h.return);break;case 22:if(h.memoizedState!==null){qE(f);continue}}p!==null?(p.return=h,Ie=p):qE(f)}u=u.sibling}e:for(u=null,f=t;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=lb("display",o))}catch(x){Zt(t,t.return,x)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(x){Zt(t,t.return,x)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Xi(e,t),gr(t),i&4&&WE(t);break;case 21:break;default:Xi(e,t),gr(t)}}function gr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(NA(n)){var i=n;break e}n=n.return}throw Error(ge(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(hu(r,""),i.flags&=-33);var s=HE(t);lx(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=HE(t);ax(t,a,o);break;default:throw Error(ge(161))}}catch(l){Zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function uU(t,e,n){Ie=t,UA(t,e,n)}function UA(t,e,n){for(var i=(t.mode&1)!==0;Ie!==null;){var r=Ie,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||nd;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Ln;a=nd;var c=Ln;if(nd=o,(Ln=l)&&!c)for(Ie=r;Ie!==null;)o=Ie,l=o.child,o.tag===22&&o.memoizedState!==null?YE(r):l!==null?(l.return=o,Ie=l):YE(r);for(;s!==null;)Ie=s,UA(s,e,n),s=s.sibling;Ie=r,nd=a,Ln=c}XE(t,e,n)}else(r.subtreeFlags&8772)!==0&&s!==null?(s.return=r,Ie=s):XE(t,e,n)}}function XE(t){for(;Ie!==null;){var e=Ie;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:Ln||qd(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ln)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:qi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&RE(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}RE(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&mu(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ge(163))}Ln||e.flags&512&&ox(e)}catch(h){Zt(e,e.return,h)}}if(e===t){Ie=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ie=n;break}Ie=e.return}}function qE(t){for(;Ie!==null;){var e=Ie;if(e===t){Ie=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ie=n;break}Ie=e.return}}function YE(t){for(;Ie!==null;){var e=Ie;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{qd(4,e)}catch(l){Zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Zt(e,r,l)}}var s=e.return;try{ox(e)}catch(l){Zt(e,s,l)}break;case 5:var o=e.return;try{ox(e)}catch(l){Zt(e,o,l)}}}catch(l){Zt(e,e.return,l)}if(e===t){Ie=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ie=a;break}Ie=e.return}}var hU=Math.ceil,Dd=is.ReactCurrentDispatcher,qx=is.ReactCurrentOwner,Ai=is.ReactCurrentBatchConfig,Mt=0,gn=null,nn=null,Sn=0,oi=0,Ka=Xs(0),cn=0,bu=null,Uo=0,Yd=0,Yx=0,lu=null,Zn=null,$x=0,cl=1/0,$r=null,Nd=!1,cx=null,ks=null,id=!1,Ds=null,Fd=0,cu=0,ux=null,hd=-1,fd=0;function Vn(){return(Mt&6)!==0?Jt():hd!==-1?hd:hd=Jt()}function Vs(t){return(t.mode&1)===0?1:(Mt&2)!==0&&Sn!==0?Sn&-Sn:$O.transition!==null?(fd===0&&(fd=Sb()),fd):(t=bt,t!==0||(t=window.event,t=t===void 0?16:Cb(t.type)),t)}function Ki(t,e,n,i){if(50<cu)throw cu=0,ux=null,Error(ge(185));Au(t,n,i),((Mt&2)===0||t!==gn)&&(t===gn&&((Mt&2)===0&&(Yd|=n),cn===4&&Ls(t,Sn)),ti(t,i),n===1&&Mt===0&&(e.mode&1)===0&&(cl=Jt()+500,Hd&&qs()))}function ti(t,e){var n=t.callbackNode;KF(t,e);var i=vd(t,t===gn?Sn:0);if(i===0)n!==null&&tE(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&tE(n),e===1)t.tag===0?YO($E.bind(null,t)):Yb($E.bind(null,t)),HO(function(){(Mt&6)===0&&qs()}),n=null;else{switch(Mb(i)){case 1:n=_x;break;case 4:n=xb;break;case 16:n=yd;break;case 536870912:n=_b;break;default:n=yd}n=XA(n,BA.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function BA(t,e){if(hd=-1,fd=0,(Mt&6)!==0)throw Error(ge(327));var n=t.callbackNode;if(nl()&&t.callbackNode!==n)return null;var i=vd(t,t===gn?Sn:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=Od(t,i);else{e=i;var r=Mt;Mt|=2;var s=VA();(gn!==t||Sn!==e)&&($r=null,cl=Jt()+500,Io(t,e));do try{pU();break}catch(a){kA(t,a)}while(!0);Dx(),Dd.current=s,Mt=r,nn!==null?e=0:(gn=null,Sn=0,e=cn)}if(e!==0){if(e===2&&(r=Uv(t),r!==0&&(i=r,e=hx(t,r))),e===1)throw n=bu,Io(t,0),Ls(t,i),ti(t,Jt()),n;if(e===6)Ls(t,i);else{if(r=t.current.alternate,(i&30)===0&&!fU(r)&&(e=Od(t,i),e===2&&(s=Uv(t),s!==0&&(i=s,e=hx(t,s))),e===1))throw n=bu,Io(t,0),Ls(t,i),ti(t,Jt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ge(345));case 2:Co(t,Zn,$r);break;case 3:if(Ls(t,i),(i&130023424)===i&&(e=$x+500-Jt(),10<e)){if(vd(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Vn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Xv(Co.bind(null,t,Zn,$r),e);break}Co(t,Zn,$r);break;case 4:if(Ls(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ji(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*hU(i/1960))-i,10<i){t.timeoutHandle=Xv(Co.bind(null,t,Zn,$r),i);break}Co(t,Zn,$r);break;case 5:Co(t,Zn,$r);break;default:throw Error(ge(329))}}}return ti(t,Jt()),t.callbackNode===n?BA.bind(null,t):null}function hx(t,e){var n=lu;return t.current.memoizedState.isDehydrated&&(Io(t,e).flags|=256),t=Od(t,e),t!==2&&(e=Zn,Zn=n,e!==null&&fx(e)),t}function fx(t){Zn===null?Zn=t:Zn.push.apply(Zn,t)}function fU(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Zi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ls(t,e){for(e&=~Yx,e&=~Yd,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ji(e),i=1<<n;t[n]=-1,e&=~i}}function $E(t){if((Mt&6)!==0)throw Error(ge(327));nl();var e=vd(t,0);if((e&1)===0)return ti(t,Jt()),null;var n=Od(t,e);if(t.tag!==0&&n===2){var i=Uv(t);i!==0&&(e=i,n=hx(t,i))}if(n===1)throw n=bu,Io(t,0),Ls(t,e),ti(t,Jt()),n;if(n===6)throw Error(ge(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Co(t,Zn,$r),ti(t,Jt()),null}function jx(t,e){var n=Mt;Mt|=1;try{return t(e)}finally{Mt=n,Mt===0&&(cl=Jt()+500,Hd&&qs())}}function Bo(t){Ds!==null&&Ds.tag===0&&(Mt&6)===0&&nl();var e=Mt;Mt|=1;var n=Ai.transition,i=bt;try{if(Ai.transition=null,bt=1,t)return t()}finally{bt=i,Ai.transition=n,Mt=e,(Mt&6)===0&&qs()}}function Kx(){oi=Ka.current,kt(Ka)}function Io(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,GO(n)),nn!==null)for(n=nn.return;n!==null;){var i=n;switch(Px(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&wd();break;case 3:al(),kt(Qn),kt(In),kx();break;case 5:Bx(i);break;case 4:al();break;case 13:kt(Xt);break;case 19:kt(Xt);break;case 10:Nx(i.type._context);break;case 22:case 23:Kx()}n=n.return}if(gn=t,nn=t=zs(t.current,null),Sn=oi=e,cn=0,bu=null,Yx=Yd=Uo=0,Zn=lu=null,Po!==null){for(e=0;e<Po.length;e++)if(n=Po[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Po=null}return t}function kA(t,e){do{var n=nn;try{if(Dx(),ld.current=Id,Ld){for(var i=qt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ld=!1}if(Oo=0,mn=ln=qt=null,ou=!1,wu=0,qx.current=null,n===null||n.return===null){cn=1,bu=e,nn=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Sn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if((u.mode&1)===0&&(f===0||f===11||f===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=FE(o);if(p!==null){p.flags&=-257,OE(p,o,a,s,e),p.mode&1&&NE(s,c,e),e=p,l=c;var y=e.updateQueue;if(y===null){var x=new Set;x.add(l),e.updateQueue=x}else y.add(l);break e}else{if((e&1)===0){NE(s,c,e),Zx();break e}l=Error(ge(426))}}else if(Wt&&a.mode&1){var m=FE(o);if(m!==null){(m.flags&65536)===0&&(m.flags|=256),OE(m,o,a,s,e),Lx(ll(l,a));break e}}s=l=ll(l,a),cn!==4&&(cn=2),lu===null?lu=[s]:lu.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=MA(s,l,e);CE(s,d);break e;case 1:a=l;var v=s.type,_=s.stateNode;if((s.flags&128)===0&&(typeof v.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(ks===null||!ks.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=wA(s,a,e);CE(s,S);break e}}s=s.return}while(s!==null)}GA(n)}catch(T){e=T,nn===n&&n!==null&&(nn=n=n.return);continue}break}while(!0)}function VA(){var t=Dd.current;return Dd.current=Id,t===null?Id:t}function Zx(){(cn===0||cn===3||cn===2)&&(cn=4),gn===null||(Uo&268435455)===0&&(Yd&268435455)===0||Ls(gn,Sn)}function Od(t,e){var n=Mt;Mt|=2;var i=VA();(gn!==t||Sn!==e)&&($r=null,Io(t,e));do try{dU();break}catch(r){kA(t,r)}while(!0);if(Dx(),Mt=n,Dd.current=i,nn!==null)throw Error(ge(261));return gn=null,Sn=0,cn}function dU(){for(;nn!==null;)zA(nn)}function pU(){for(;nn!==null&&!zF();)zA(nn)}function zA(t){var e=WA(t.alternate,t,oi);t.memoizedProps=t.pendingProps,e===null?GA(t):nn=e,qx.current=null}function GA(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=oU(n,e,oi),n!==null){nn=n;return}}else{if(n=aU(n,e),n!==null){n.flags&=32767,nn=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{cn=6,nn=null;return}}if(e=e.sibling,e!==null){nn=e;return}nn=e=t}while(e!==null);cn===0&&(cn=5)}function Co(t,e,n){var i=bt,r=Ai.transition;try{Ai.transition=null,bt=1,mU(t,e,n,i)}finally{Ai.transition=r,bt=i}return null}function mU(t,e,n,i){do nl();while(Ds!==null);if((Mt&6)!==0)throw Error(ge(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ge(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(ZF(t,s),t===gn&&(nn=gn=null,Sn=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||id||(id=!0,XA(yd,function(){return nl(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=Ai.transition,Ai.transition=null;var o=bt;bt=1;var a=Mt;Mt|=4,qx.current=null,cU(t,n),OA(n,t),UO(Hv),xd=!!Gv,Hv=Gv=null,t.current=n,uU(n,t,r),GF(),Mt=a,bt=o,Ai.transition=s}else t.current=n;if(id&&(id=!1,Ds=t,Fd=r),s=t.pendingLanes,s===0&&(ks=null),XF(n.stateNode,i),ti(t,Jt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Nd)throw Nd=!1,t=cx,cx=null,t;return(Fd&1)!==0&&t.tag!==0&&nl(),s=t.pendingLanes,(s&1)!==0?t===ux?cu++:(cu=0,ux=t):cu=0,qs(),null}function nl(){if(Ds!==null){var t=Mb(Fd),e=Ai.transition,n=bt;try{if(Ai.transition=null,bt=16>t?16:t,Ds===null)var i=!1;else{if(t=Ds,Ds=null,Fd=0,(Mt&6)!==0)throw Error(ge(331));var r=Mt;for(Mt|=4,Ie=t.current;Ie!==null;){var s=Ie,o=s.child;if((Ie.flags&16)!==0){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ie=c;Ie!==null;){var u=Ie;switch(u.tag){case 0:case 11:case 15:au(8,u,s)}var f=u.child;if(f!==null)f.return=u,Ie=f;else for(;Ie!==null;){u=Ie;var h=u.sibling,p=u.return;if(DA(u),u===c){Ie=null;break}if(h!==null){h.return=p,Ie=h;break}Ie=p}}}var y=s.alternate;if(y!==null){var x=y.child;if(x!==null){y.child=null;do{var m=x.sibling;x.sibling=null,x=m}while(x!==null)}}Ie=s}}if((s.subtreeFlags&2064)!==0&&o!==null)o.return=s,Ie=o;else e:for(;Ie!==null;){if(s=Ie,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:au(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ie=d;break e}Ie=s.return}}var v=t.current;for(Ie=v;Ie!==null;){o=Ie;var _=o.child;if((o.subtreeFlags&2064)!==0&&_!==null)_.return=o,Ie=_;else e:for(o=v;Ie!==null;){if(a=Ie,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:qd(9,a)}}catch(T){Zt(a,a.return,T)}if(a===o){Ie=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Ie=S;break e}Ie=a.return}}if(Mt=r,qs(),xr&&typeof xr.onPostCommitFiberRoot=="function")try{xr.onPostCommitFiberRoot(Bd,t)}catch{}i=!0}return i}finally{bt=n,Ai.transition=e}}return!1}function jE(t,e,n){e=ll(n,e),e=MA(t,e,1),t=Bs(t,e,1),e=Vn(),t!==null&&(Au(t,1,e),ti(t,e))}function Zt(t,e,n){if(t.tag===3)jE(t,t,n);else for(;e!==null;){if(e.tag===3){jE(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ks===null||!ks.has(i))){t=ll(n,t),t=wA(e,t,1),e=Bs(e,t,1),t=Vn(),e!==null&&(Au(e,1,t),ti(e,t));break}}e=e.return}}function gU(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Vn(),t.pingedLanes|=t.suspendedLanes&n,gn===t&&(Sn&n)===n&&(cn===4||cn===3&&(Sn&130023424)===Sn&&500>Jt()-$x?Io(t,0):Yx|=n),ti(t,e)}function HA(t,e){e===0&&((t.mode&1)===0?e=1:(e=Hf,Hf<<=1,(Hf&130023424)===0&&(Hf=4194304)));var n=Vn();t=ts(t,e),t!==null&&(Au(t,e,n),ti(t,n))}function yU(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),HA(t,n)}function vU(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ge(314))}i!==null&&i.delete(e),HA(t,n)}var WA;WA=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Qn.current)Jn=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return Jn=!1,sU(t,e,n);Jn=(t.flags&131072)!==0}else Jn=!1,Wt&&(e.flags&1048576)!==0&&$b(e,bd,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ud(t,e),t=e.pendingProps;var r=rl(e,In.current);tl(e,n),r=zx(null,e,i,t,r,n);var s=Gx();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ei(i)?(s=!0,Td(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ox(e),r.updater=Xd,e.stateNode=r,r._reactInternals=e,Jv(e,i,t,n),e=tx(null,e,i,!0,s,n)):(e.tag=0,Wt&&s&&Rx(e),kn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(ud(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=_U(i),t=qi(i,t),r){case 0:e=ex(null,e,i,t,n);break e;case 1:e=kE(null,e,i,t,n);break e;case 11:e=UE(null,e,i,t,n);break e;case 14:e=BE(null,e,i,qi(i.type,t),n);break e}throw Error(ge(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:qi(i,r),ex(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:qi(i,r),kE(t,e,i,r,n);case 3:e:{if(AA(e),t===null)throw Error(ge(387));i=e.pendingProps,s=e.memoizedState,r=s.element,eA(t,e),Rd(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ll(Error(ge(423)),e),e=VE(t,e,i,n,r);break e}else if(i!==r){r=ll(Error(ge(424)),e),e=VE(t,e,i,n,r);break e}else for(ai=Us(e.stateNode.containerInfo.firstChild),li=e,Wt=!0,$i=null,n=Jb(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(sl(),i===r){e=ns(t,e,n);break e}kn(t,e,i,n)}e=e.child}return e;case 5:return tA(e),t===null&&jv(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Wv(i,r)?o=null:s!==null&&Wv(i,s)&&(e.flags|=32),bA(t,e),kn(t,e,o,n),e.child;case 6:return t===null&&jv(e),null;case 13:return CA(t,e,n);case 4:return Ux(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ol(e,null,i,n):kn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:qi(i,r),UE(t,e,i,r,n);case 7:return kn(t,e,e.pendingProps,n),e.child;case 8:return kn(t,e,e.pendingProps.children,n),e.child;case 12:return kn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Nt(Ad,i._currentValue),i._currentValue=o,s!==null)if(Zi(s.value,o)){if(s.children===r.children&&!Qn.current){e=ns(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Jr(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Kv(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ge(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Kv(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}kn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,tl(e,n),r=Ci(r),i=i(r),e.flags|=1,kn(t,e,i,n),e.child;case 14:return i=e.type,r=qi(i,e.pendingProps),r=qi(i.type,r),BE(t,e,i,r,n);case 15:return TA(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:qi(i,r),ud(t,e),e.tag=1,ei(i)?(t=!0,Td(e)):t=!1,tl(e,n),SA(e,i,r),Jv(e,i,r,n),tx(null,e,i,!0,t,n);case 19:return RA(t,e,n);case 22:return EA(t,e,n)}throw Error(ge(156,e.tag))};function XA(t,e){return vb(t,e)}function xU(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bi(t,e,n,i){return new xU(t,e,n,i)}function Jx(t){return t=t.prototype,!(!t||!t.isReactComponent)}function _U(t){if(typeof t=="function")return Jx(t)?1:0;if(t!=null){if(t=t.$$typeof,t===yx)return 11;if(t===vx)return 14}return 2}function zs(t,e){var n=t.alternate;return n===null?(n=bi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function dd(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Jx(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Va:return Do(n.children,r,s,e);case gx:o=8,r|=8;break;case Mv:return t=bi(12,n,e,r|2),t.elementType=Mv,t.lanes=s,t;case wv:return t=bi(13,n,e,r),t.elementType=wv,t.lanes=s,t;case Tv:return t=bi(19,n,e,r),t.elementType=Tv,t.lanes=s,t;case tb:return $d(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case QE:o=10;break e;case eb:o=9;break e;case yx:o=11;break e;case vx:o=14;break e;case Cs:o=16,i=null;break e}throw Error(ge(130,t==null?t:typeof t,""))}return e=bi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Do(t,e,n,i){return t=bi(7,t,i,e),t.lanes=n,t}function $d(t,e,n,i){return t=bi(22,t,i,e),t.elementType=tb,t.lanes=n,t.stateNode={isHidden:!1},t}function xv(t,e,n){return t=bi(6,t,null,e),t.lanes=n,t}function _v(t,e,n){return e=bi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function SU(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=iv(0),this.expirationTimes=iv(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=iv(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Qx(t,e,n,i,r,s,o,a,l){return t=new SU(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=bi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ox(s),t}function MU(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ka,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function qA(t){if(!t)return Hs;t=t._reactInternals;e:{if(Vo(t)!==t||t.tag!==1)throw Error(ge(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ei(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ge(171))}if(t.tag===1){var n=t.type;if(ei(n))return qb(t,n,e)}return e}function YA(t,e,n,i,r,s,o,a,l){return t=Qx(n,i,!0,t,r,s,o,a,l),t.context=qA(null),n=t.current,i=Vn(),r=Vs(n),s=Jr(i,r),s.callback=e!=null?e:null,Bs(n,s,r),t.current.lanes=r,Au(t,r,i),ti(t,i),t}function jd(t,e,n,i){var r=e.current,s=Vn(),o=Vs(r);return n=qA(n),e.context===null?e.context=n:e.pendingContext=n,e=Jr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Bs(r,e,o),t!==null&&(Ki(t,r,o,s),ad(t,r,o)),o}function Ud(t){return t=t.current,t.child?(t.child.tag===5,t.child.stateNode):null}function KE(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function e_(t,e){KE(t,e),(t=t.alternate)&&KE(t,e)}function wU(){return null}var $A=typeof reportError=="function"?reportError:function(t){console.error(t)};function t_(t){this._internalRoot=t}Kd.prototype.render=t_.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ge(409));jd(t,e,null,null)};Kd.prototype.unmount=t_.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Bo(function(){jd(null,t,null,null)}),e[es]=null}};function Kd(t){this._internalRoot=t}Kd.prototype.unstable_scheduleHydration=function(t){if(t){var e=Eb();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ps.length&&e!==0&&e<Ps[n].priority;n++);Ps.splice(n,0,t),n===0&&Ab(t)}};function n_(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Zd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ZE(){}function TU(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Ud(o);s.call(c)}}var o=YA(e,i,t,0,null,!1,!1,"",ZE);return t._reactRootContainer=o,t[es]=o.current,vu(t.nodeType===8?t.parentNode:t),Bo(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Ud(l);a.call(c)}}var l=Qx(t,0,!1,null,null,!1,!1,"",ZE);return t._reactRootContainer=l,t[es]=l.current,vu(t.nodeType===8?t.parentNode:t),Bo(function(){jd(e,l,n,i)}),l}function Jd(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ud(o);a.call(l)}}jd(e,o,t,r)}else o=TU(n,e,t,r,i);return Ud(o)}wb=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Qc(e.pendingLanes);n!==0&&(Sx(e,n|1),ti(e,Jt()),(Mt&6)===0&&(cl=Jt()+500,qs()))}break;case 13:Bo(function(){var i=ts(t,1);if(i!==null){var r=Vn();Ki(i,t,1,r)}}),e_(t,1)}};Mx=function(t){if(t.tag===13){var e=ts(t,134217728);if(e!==null){var n=Vn();Ki(e,t,134217728,n)}e_(t,134217728)}};Tb=function(t){if(t.tag===13){var e=Vs(t),n=ts(t,e);if(n!==null){var i=Vn();Ki(n,t,e,i)}e_(t,e)}};Eb=function(){return bt};bb=function(t,e){var n=bt;try{return bt=t,e()}finally{bt=n}};Nv=function(t,e,n){switch(e){case"input":if(Av(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Gd(i);if(!r)throw Error(ge(90));ib(i),Av(i,r)}}}break;case"textarea":sb(t,n);break;case"select":e=n.value,e!=null&&Za(t,!!n.multiple,e,!1)}};fb=jx;db=Bo;var EU={usingClientEntryPoint:!1,Events:[Ru,Wa,Gd,ub,hb,jx]},jc={findFiberByHostInstance:Ro,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},bU={bundleType:jc.bundleType,version:jc.version,rendererPackageName:jc.rendererPackageName,rendererConfig:jc.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:is.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=gb(t),t===null?null:t.stateNode},findFiberByHostInstance:jc.findFiberByHostInstance||wU,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(Kc=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Kc.isDisabled&&Kc.supportsFiber))try{Bd=Kc.inject(bU),xr=Kc}catch{}var Kc;hi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=EU;hi.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n_(e))throw Error(ge(200));return MU(t,e,null,n)};hi.createRoot=function(t,e){if(!n_(t))throw Error(ge(299));var n=!1,i="",r=$A;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Qx(t,1,!1,null,null,n,!1,i,r),t[es]=e.current,vu(t.nodeType===8?t.parentNode:t),new t_(e)};hi.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ge(188)):(t=Object.keys(t).join(","),Error(ge(268,t)));return t=gb(e),t=t===null?null:t.stateNode,t};hi.flushSync=function(t){return Bo(t)};hi.hydrate=function(t,e,n){if(!Zd(e))throw Error(ge(200));return Jd(null,t,e,!0,n)};hi.hydrateRoot=function(t,e,n){if(!n_(t))throw Error(ge(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=$A;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=YA(e,null,t,1,n!=null?n:null,r,!1,s,o),t[es]=e.current,vu(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Kd(e)};hi.render=function(t,e,n){if(!Zd(e))throw Error(ge(200));return Jd(null,t,e,!1,n)};hi.unmountComponentAtNode=function(t){if(!Zd(t))throw Error(ge(40));return t._reactRootContainer?(Bo(function(){Jd(null,null,t,!1,function(){t._reactRootContainer=null,t[es]=null})}),!0):!1};hi.unstable_batchedUpdates=jx;hi.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Zd(n))throw Error(ge(200));if(t==null||t._reactInternals===void 0)throw Error(ge(38));return Jd(t,e,n,!1,i)};hi.version="18.3.1-next-f1338f8080-20240426"});var JA=Yr((s8,ZA)=>{"use strict";function KA(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(KA)}catch(t){console.error(t)}}KA(),ZA.exports=jA()});var eC=Yr(i_=>{"use strict";var QA=JA();i_.createRoot=QA.createRoot,i_.hydrateRoot=QA.hydrateRoot;var o8});var nC=Yr(Qd=>{"use strict";var AU=Ct(),CU=Symbol.for("react.element"),RU=Symbol.for("react.fragment"),PU=Object.prototype.hasOwnProperty,LU=AU.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,IU={key:!0,ref:!0,__self:!0,__source:!0};function tC(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)PU.call(e,i)&&!IU.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:CU,type:t,key:s,ref:o,props:r,_owner:LU.current}}Qd.Fragment=RU;Qd.jsx=tC;Qd.jsxs=tC});var Sr=Yr((c8,iC)=>{"use strict";iC.exports=nC()});var hC,ip,a_=I(()=>{"use client";hC=yt(Ct(),1),ip=(0,hC.createContext)({})});var pC,dl,sp=I(()=>{"use client";pC=yt(Ct(),1),dl=(0,pC.createContext)(null)});function mC(t,e){let n=0;for(let i=0;i<t.length;i++){let r=t[i][e];r!==null&&r>n&&(n=r)}return n}var op,gC=I(()=>{op=class{constructor(e){this.stop=()=>{for(let i of this.animations)i.stop()};let n=new Set;for(let i of e)i&&n.add(i.grouped||i);this.animations=[...n]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let n=this.animations.map(i=>i.attachTimeline(e));return()=>{n.forEach((i,r)=>{i&&i(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){for(let n of this.animations)n.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let n of this.animations)n.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return mC(this.animations,"duration")}get iterationDuration(){return mC(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}}});var pl,yC=I(()=>{gC();pl=class extends op{then(e,n){return this.finished.finally(e).then(()=>{})}}});function Iu(t,e){t.indexOf(e)===-1&&t.push(e)}function Li(t,e){let n=t.indexOf(e);n>-1&&t.splice(n,1)}var l_=I(()=>{});var un,vC=I(()=>{un=(t,e,n)=>n>e?e:n<t?t:n});function xC(t,e){return e?`${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${e}`:t}var _C=I(()=>{});var rn,SC=I(()=>{rn={}});var Ho,MC=I(()=>{Ho=t=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(t)});var Wo,wC=I(()=>{Wo=t=>typeof t=="object"&&t!==null});var Xo,TC=I(()=>{Xo=t=>/^0[^.\s]+$/u.test(t)});function c_(t){let e;return()=>(e===void 0&&(e=t()),e)}var EC=I(()=>{});var Pt,ap=I(()=>{Pt=t=>t});var Mr,bC=I(()=>{Mr=(...t)=>t.reduce((e,n)=>i=>n(e(i)))});var Ii,AC=I(()=>{Ii=(t,e,n)=>{let i=e-t;return i?(n-t)/i:1}});var fi,CC=I(()=>{l_();fi=class{constructor(){this.subscriptions=[]}add(e){return Iu(this.subscriptions,e),()=>this.remove(e)}remove(e){Li(this.subscriptions,e)}notify(e,n,i){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,n,i);else for(let s=0;s<r;s++){let o=this.subscriptions[s];o&&o(e,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}});var Ft,Gn,RC=I(()=>{Ft=t=>t*1e3,Gn=t=>t/1e3});var u_,PC=I(()=>{u_=(t,e)=>e?t*(1e3/e):0});function h_(t,e,n){t||LC.has(e)||(console.warn(xC(e,n)),LC.add(e))}var LC,IC=I(()=>{_C();LC=new Set});var DC,NC=I(()=>{DC=(t,e,n)=>{let i=e-t;return((n-t)%i+i)%i+t}});function Ys(t,e,n,i){return t===e&&n===i?Pt:r=>{let s=0,o=1,a=r;for(let l=0;;l++){a>=s&&a<=o||(a=(s+o)/2);let c=f_(a,t,n)-r;if(c*c<1e-28||l===40)break;c>0?o=a:s=a,a-=c*1e-7/(f_(a+1e-7,t,n)-r-c)}return f_(a,e,i)}}var f_,lp=I(()=>{ap();f_=(t,e,n)=>t*(3*(1-t)*((1-t)*e+t*n)+t*t)});var cp,d_=I(()=>{cp=t=>e=>e<=.5?t(2*e)/2:(2-t(2*(1-e)))/2});var qo,up=I(()=>{qo=t=>e=>1-t(1-e)});var p_,Du,FC,m_=I(()=>{lp();d_();up();p_=Ys(.33,1.53,.69,.99),Du=qo(p_),FC=cp(Du)});var OC,UC=I(()=>{m_();OC=t=>t>=1?1:(t*=2)<1?.5*Du(t):.5*(2-Math.pow(2,-10*(t-1)))});var Nu,Fu,g_,y_=I(()=>{d_();up();Nu=t=>1-Math.sin(Math.acos(t)),Fu=qo(Nu),g_=cp(Nu)});var v_,x_,ml,__=I(()=>{lp();v_=Ys(.42,0,1,1),x_=Ys(0,0,.58,1),ml=Ys(.42,0,.58,1)});var rs,S_=I(()=>{rs=t=>Array.isArray(t)&&typeof t[0]!="number"});function Ou(t,e){return rs(t)?t[DC(0,t.length,e)]:t}var BC=I(()=>{NC();S_()});var Yo,M_=I(()=>{Yo=t=>Array.isArray(t)&&typeof t[0]=="number"});var uB,hB,ss,kC=I(()=>{ap();UC();m_();y_();lp();__();M_();uB={linear:Pt,easeIn:v_,easeInOut:ml,easeOut:x_,circIn:Nu,circInOut:g_,circOut:Fu,backIn:Du,backInOut:FC,backOut:p_,anticipate:OC},hB=t=>typeof t=="string",ss=t=>{if(Yo(t)){let[e,n,i,r]=t;return Ys(e,n,i,r)}else if(hB(t))return uB[t];return t}});var We=I(()=>{l_();vC();SC();MC();wC();TC();EC();ap();bC();AC();CC();RC();PC();IC();y_();__();up();BC();M_();S_();kC()});var Tt,wr=I(()=>{Tt={delta:0,timestamp:0,isProcessing:!1}});function fB(){hp=void 0}var hp,it,Di=I(()=>{We();wr();it={now:()=>(hp===void 0&&it.set(Tt.isProcessing||rn.useManualTiming?Tt.timestamp:performance.now()),hp),set:t=>{hp=t,queueMicrotask(fB)}}});var $o,fp=I(()=>{$o=t=>t.startsWith("--")});function jo(t,e,n){$o(e)?t.style.setProperty(e,n):t.style[e]=n}var VC,zC,dp=I(()=>{fp();VC=(t,e,n)=>t.animate(e,n),zC=(t,e,n)=>new Animation(new KeyframeEffect(t,e,n))});function gl(t,{repeat:e,repeatType:n="loop"},i,r=1){let s,o,a=0;for(let u=0;u<t.length;u++){let f=t[u];f!==null&&(a++||(s=f),o=f)}let c=r<0||e&&n!=="loop"&&e%2===1?0:a-1;return!c||i===void 0?c?o:s:i}var w_=I(()=>{});var Ko,pp=I(()=>{Ko=(t,e,n=10)=>{let i="",r=Math.max(Math.round(e/n),2);for(let s=0;s<r;s++)i+=Math.round(t(s/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`}});function $s(t,e=50,n=2e4,i){let r=0,s=t.next(r);for(i==null||i.push(s.value);!s.done&&r<n;)r+=e,s=t.next(r),i==null||i.push(s.value);return r>=n?1/0:r}var Uu=I(()=>{});function Zo(t,e=100,n){let{keyframes:i,velocity:r}=t,s=i&&i[i.length-1]-i[0],o=n({...t,velocity:r&&s?r*e/s:r,keyframes:[0,e]}),a=Math.min($s(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:Gn(a)}}var mp=I(()=>{We();Uu()});function $C(t,e){if(!(t>1))return 1;let n=Math.sqrt(t*t-1),i=t-n,r=t+n,s=2*n*Math.exp(-e)*(1+e);return jC(o=>r*Math.exp(-i*o)-i*Math.exp(-r*o)-s,o=>Math.exp(-r*o)-Math.exp(-i*o),e)/e}function A_(t,e){return t*Math.sqrt(1-e*e)}function jC(t,e,n){let i=n;for(let r=1;r<MB;r++)i=i-t(i)/e(i);return i}function wB({duration:t=pB,bounce:e=qC}){let n,i,r=YC(e);t=un(_B,SB,Gn(t)),r<1?(n=c=>{let u=c*r,f=u*t,h=A_(c,r),p=Math.exp(-f);return E_-u/h*p},i=c=>{let f=c*r*t,h=r*r*c*c*t,p=Math.exp(-f),y=A_(c*c,r);return(-n(c)+E_>0?-1:1)*-h*p/y}):(n=c=>{let u=Math.exp(-c*t),f=c*t+1;return-E_+u*f},i=c=>{let u=Math.exp(-c*t),f=-c*(t*t);return u*f});let s=5/t,o=jC(n,i,s),a=o*$C(r,o*t),l=a*a;return{stiffness:l,damping:r*2*Math.sqrt(l),duration:Ft(t)}}function b_(t,e){if(C_(t,e))return t}function gp(t){var s;let e=b_(t.stiffness),n=b_(t.damping,!0),i=b_(t.mass),r={...t,stiffness:e!=null?e:GC,damping:n!=null?n:HC,mass:i!=null?i:dB,isResolvedFromDuration:!1,isTimeDefined:((s=e!=null?e:n)!=null?s:i)===void 0&&(t.duration!==void 0||t.bounce!==void 0)};if(r.isTimeDefined){if(t.visualDuration){let o=YC(t.bounce||0),a=2*Math.PI/(t.visualDuration*1.2)*$C(o,2*Math.PI/1.2);r.stiffness=a*a,r.damping=2*o*Math.sqrt(r.stiffness)}else Object.assign(r,wB(r)),r.isResolvedFromDuration=!0;(!C_(r.stiffness)||!C_(r.damping,!0))&&(r.stiffness=GC,r.damping=HC)}return r}function XC(t=mB,e=qC){let n=typeof t!="object"?{visualDuration:t,keyframes:[0,1],bounce:e}:t,i=n.keyframes[0],r=n.keyframes[n.keyframes.length-1],s={done:!1,value:i},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:u,isTimeDefined:f}=gp(n),h=g=>u?0:-Gn(g),p=a/(2*Math.sqrt(o*l)),y=Gn(Math.sqrt(o/l)),x=p*y,m={target:r,delta:r-i,velocity:h(n.velocity)||0,restSpeed:0,restDelta:0},d=()=>{let g=Math.abs(m.delta)<5;m.restSpeed=n.restSpeed||(g?gB:yB),m.restDelta=n.restDelta||(g?vB:xB)};d();let v,_,S;if(p<1){let g=A_(y,p),M={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};S=()=>{M.A=(m.velocity+x*m.delta)/g,M.sinC=x*M.A+m.delta*g,M.cosC=x*m.delta-M.A*g};let C=A=>{A!==M.t&&(M.t=A,M.env=Math.exp(-x*A),M.sin=Math.sin(g*A),M.cos=Math.cos(g*A))};v=A=>(C(A),m.target-M.env*(M.A*M.sin+m.delta*M.cos)),_=A=>(C(A),M.env*(M.sinC*M.sin+M.cosC*M.cos))}else if(p===1){let g={C:0};S=()=>{g.C=m.velocity+y*m.delta},v=M=>m.target-Math.exp(-y*M)*(m.delta+g.C*M),_=M=>Math.exp(-y*M)*(y*g.C*M-m.velocity)}else{let g=y*Math.sqrt(p*p-1),M=x-g,C=x+g,A=g<1||f?1/0:300/g,P=(L,B)=>Math.exp(B>A?(x-L)*A-x*B:-L*B),N={S:0,F:0};S=()=>{let L=(m.velocity+x*m.delta)/g;N.S=(m.delta+L)/2,N.F=(m.delta-L)/2},v=L=>m.target-N.S*P(M,L)-N.F*P(C,L),_=L=>M*N.S*P(M,L)+C*N.F*P(C,L)}S();let T=u&&c||null,w={calculatedDuration:T,retarget:(g,M)=>{m.target=g[g.length-1],m.delta=m.target-g[0],m.velocity=h(M),n.restSpeed&&n.restDelta||d(),w.calculatedDuration=T,s.done=!1,S()},velocity:g=>Ft(_(g)),next:g=>{let M=v(g);if(u)s.done=g>=c;else{let C=Ft(_(g));s.done=Math.abs(C)<=m.restSpeed&&Math.abs(m.target-M)<=m.restDelta}return s.value=s.done?m.target:M,s},toString:()=>{let g=Math.min($s(w),2e4),M=Ko(C=>w.next(g*C).value,g,30);return g+"ms "+M}};return w}var GC,HC,dB,pB,qC,mB,gB,yB,vB,xB,_B,SB,WC,YC,MB,E_,C_,di,Jo=I(()=>{We();pp();Uu();mp();GC=100,HC=10,dB=1,pB=800,qC=.3,mB=.3,gB=.01,yB=2,vB=.005,xB=.5,_B=.01,SB=10,WC=.05,YC=t=>t<0?1/Math.max(1+t,WC):Math.max(1-t,WC);MB=12;E_=.001;C_=(t,e)=>(e?t>=0:t>0)&&t<1/0;di=Object.assign(XC,{applyToOptions:t=>{let e=Zo(t,100,XC);return t.ease=e.ease,t.duration=Ft(e.duration),t.type="keyframes",t}})});function Qo({keyframes:t,velocity:e=0,power:n=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){let f=t[0],h={done:!1,value:f},p=g=>g<a||g>l,y=g=>a===void 0?l:l===void 0||Math.abs(a-g)<Math.abs(l-g)?a:l,x=n*e,m=f+x,d=o?o(m):m;d!==m&&(x=d-f);let v=g=>-x*Math.exp(-g/i),_=g=>{let M=v(g);h.done=Math.abs(M)<=c,h.value=h.done?d:g?d+M:f},S,T,w=g=>{p(h.value)&&(S=g,T=di({keyframes:[h.value,y(h.value)],velocity:-v(g)/i*1e3,damping:r,stiffness:s,restDelta:c,restSpeed:u}))};return w(0),{calculatedDuration:null,next:g=>{let M=!1;return!T&&S===void 0&&(M=!0,_(g),w(g)),S!==void 0&&g>=S?T.next(g-S):(!M&&_(g),h)}}}var R_=I(()=>{Jo()});var yp,KC=I(()=>{yp=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"]});function ZC(t){let e=new Set,n=new Set,i=!1,r=!1,s,o=new Set,a;function l(u){o.has(u)&&(n.add(u),t());try{(s=u)(a)}catch(f){queueMicrotask(()=>{throw f})}}let c={schedule:(u,f=!1,h=!1)=>{let p=h&&i,y=p?e:n;return f&&o.add(u),p&&u!==s&&y.delete(u),y.add(u),u},cancel:u=>{n.delete(u),o.delete(u)},process:u=>{if(a=u,i){r=!0;return}i=!0;let f=e;e=n,n=f,e.forEach(l),e.clear(),s=void 0,i=!1,r&&(r=!1,c.process(u))}};return c}var JC=I(()=>{});function vp(t,e,n={delta:0,timestamp:0,isProcessing:!1}){let i=!1,r=!0,s=()=>i=!0,o={},a={};for(let _ of yp){let S=o[_]=ZC(s);a[_]=(T,w=!1,g=!1)=>(i||d(),S.schedule(T,w,g))}let{setup:l,read:c,resolveKeyframes:u,preUpdate:f,update:h,preRender:p,render:y,postRender:x}=o,m=()=>{let _=rn.useManualTiming,S=_?n.timestamp:performance.now();i=!1,_||(n.delta=r?1e3/60:Math.max(Math.min(S-n.timestamp,TB),1)),n.timestamp=S,n.isProcessing=!0,l.process(n),c.process(n),u.process(n),f.process(n),h.process(n),p.process(n),y.process(n),x.process(n),n.isProcessing=!1,i&&e&&(r=!1,t(m))},d=()=>{i=!0,r=!0,n.isProcessing||t(m)};return{schedule:a,cancel:_=>{for(let S=0;S<yp.length;S++)o[yp[S]].cancel(_)},state:n,steps:o}}var TB,P_=I(()=>{We();KC();JC();TB=40});var L_,Be,Qt,Bu,yn=I(()=>{We();P_();wr();L_=vp(typeof requestAnimationFrame!="undefined"?requestAnimationFrame:Pt,!0,Tt),Be=L_.schedule,Qt=L_.cancel,Bu=L_.steps});var QC,eR=I(()=>{Di();wr();yn();QC=t=>{let e=({timestamp:n})=>t(n);return{start:(n=!0)=>Be.update(e,n),stop:()=>Qt(e),now:()=>Tt.isProcessing?Tt.timestamp:it.now()}}});var Tr,ku=I(()=>{Tr=t=>Math.round(t*1e5)/1e5});function xp(t){return typeof t!="string"?!1:t.split("/*")[0].includes("var(--")}var tR,nR,EB,js,bB,yl=I(()=>{tR=t=>e=>typeof e=="string"&&e.startsWith(t),nR=tR("--"),EB=tR("var(--"),js=t=>EB(t)?bB.test(t.split("/*")[0].trim()):!1,bB=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu});var I_,_p,os,Vu,ea=I(()=>{We();I_=t=>typeof t=="number",_p={test:I_,parse:parseFloat,transform:t=>t},os={test:I_,parse:parseFloat,transform:t=>un(0,1,t)},Vu={test:I_,parse:parseFloat,transform:t=>t,default:1}});var Sp,D_=I(()=>{Sp=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu});var iR,rR=I(()=>{iR=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu});var vl,Mp,wp=I(()=>{D_();rR();vl=(t,e)=>n=>!!(typeof n=="string"&&iR.test(n)&&n.startsWith(t)||e&&n!=null&&Object.prototype.hasOwnProperty.call(n,e)),Mp=(t,e,n)=>i=>{if(typeof i!="string")return i;let[r,s,o,a]=i.match(Sp);return{[t]:parseFloat(r),[e]:parseFloat(s),[n]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}}});var N_,F_,Ks,Tp=I(()=>{We();ea();ku();wp();N_={test:t=>typeof t=="number",parse:parseFloat,transform:t=>Math.round(un(0,255,t))},F_=({red:t,green:e,blue:n,alpha:i=1})=>"rgba("+N_.transform(t)+", "+N_.transform(e)+", "+N_.transform(n)+", "+Tr(os.transform(i))+")",Ks={test:vl("rgb","red"),parse:Mp("red","green","blue"),transform:F_}});function AB(t){let e=t.length>5?2:1,n=Ep(t,3,e);return{red:parseInt(Ep(t,0,e),16),green:parseInt(Ep(t,1,e),16),blue:parseInt(Ep(t,2,e),16),alpha:n?parseInt(n,16)/255:1}}var Ep,zu,O_=I(()=>{Tp();wp();Ep=(t,e,n)=>{let i=t.substring(1+e*n,1+(e+1)*n);return n>1?i:i+i};zu={test:vl("#"),parse:AB,transform:F_}});var Gu,Ji,Hn,Ae,sR,oR,U_,Qi=I(()=>{Gu=t=>({test:e=>typeof e=="string"&&e.endsWith(t)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${t}`}),Ji=Gu("deg"),Hn=Gu("%"),Ae=Gu("px"),sR=Gu("vh"),oR=Gu("vw"),U_={...Hn,parse:t=>Hn.parse(t)/100,transform:t=>Hn.transform(t*100)}});var Zs,B_=I(()=>{ea();Qi();ku();wp();Zs={test:vl("hsl","hue"),parse:Mp("hue","saturation","lightness"),transform:({hue:t,saturation:e,lightness:n,alpha:i=1})=>"hsla("+Math.round(t)+", "+Hn.transform(Tr(e))+", "+Hn.transform(Tr(n))+", "+Tr(os.transform(i))+")"}});var er,k_=I(()=>{O_();B_();Tp();er={test:t=>Ks.test(t)||zu.test(t)||Zs.test(t),parse:t=>Ks.test(t)?Ks.parse(t):Zs.test(t)?Zs.parse(t):zu.parse(t),transform:t=>typeof t=="string"?t:t.hasOwnProperty("red")?Ks.transform(t):Zs.transform(t),getAnimatableNone:t=>{let e=er.parse(t);return e.alpha=0,er.transform(e)}}});function PB(t){return isNaN(t)&&typeof t=="string"&&V_(t)}function V_(t){let e=t.toString();return CB.test(e)||RB.test(e)}function Js(t){let e=t.toString(),n=[],i={color:[],number:[],var:[]},r=[],s=0,a=e.replace(DB,l=>(er.test(l)?(i.color.push(s),r.push(cR),n.push(er.parse(l))):l.startsWith(IB)?(i.var.push(s),r.push(LB),n.push(l)):(i.number.push(s),r.push(lR),n.push(parseFloat(l))),++s,aR)).split(aR);return{values:n,split:a,indexes:i,types:r}}function NB(t){return Js(t).values}function xl({split:t,types:e}){let n=t.length;return i=>{let r="";for(let s=0;s<n;s++)if(r+=t[s],i[s]!==void 0){let o=e[s];o===lR?r+=Tr(i[s]):o===cR?r+=er.transform(i[s]):r+=i[s]}return r}}function FB(t){return xl(Js(t))}function UB(t){let e=Js(t);return xl(e)(e.values.map((i,r)=>OB(i,e.split[r])))}var CB,RB,lR,cR,LB,IB,aR,DB,OB,Dn,Er=I(()=>{k_();ku();CB=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,RB=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;lR="number",cR="color",LB="var",IB="var(",aR="${}",DB=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;OB=(t,e)=>typeof t=="number"?e!=null&&e.trim().endsWith("/")?t:0:er.test(t)?er.getAnimatableNone(t):t;Dn={test:PB,parse:NB,createTransformer:FB,getAnimatableNone:UB}});function z_(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*(2/3-n)*6:t}function uR({hue:t,saturation:e,lightness:n,alpha:i}){t/=360,e/=100,n/=100;let r=0,s=0,o=0;if(!e)r=s=o=n;else{let a=n<.5?n*(1+e):n+e-n*e,l=2*n-a;r=z_(l,a,t+1/3),s=z_(l,a,t),o=z_(l,a,t-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:i}}var hR=I(()=>{});function _l(t,e){return n=>n>0?e:t}var G_=I(()=>{});var et,H_,ni=I(()=>{et=(t,e,n)=>t+(e-t)*n,H_=(t,e)=>n=>et(t,e,n)});function fR(t){let e=kB(t);if(!e)return!1;let n=e.parse(t);return e===Zs&&(n=uR(n)),n}var W_,BB,kB,X_,dR=I(()=>{O_();B_();hR();Tp();G_();ni();W_=(t,e,n)=>{let i=t*t,r=n*(e*e-i)+i;return r<0?0:Math.sqrt(r)},BB=[zu,Ks,Zs],kB=t=>BB.find(e=>e.test(t));X_=(t,e)=>{let n=fR(t),i=fR(e);if(!n||!i)return _l(t,e);let r={...n};return s=>(r.red=W_(n.red,i.red,s),r.green=W_(n.green,i.green,s),r.blue=W_(n.blue,i.blue,s),r.alpha=et(n.alpha,i.alpha,s),Ks.transform(r))}});function pR(t,e){return bp.has(t)?n=>n<=0?t:e:n=>n>=1?e:t}var bp,mR=I(()=>{bp=new Set(["none","hidden"])});function Ap(t){return typeof t=="number"?H_:typeof t=="string"?js(t)?_l:er.test(t)?X_:GB:Array.isArray(t)?gR:typeof t=="object"?er.test(t)?X_:VB:_l}function gR(t,e){let n=[...t],i=n.length,r=t.map((s,o)=>Ap(s)(s,e[o]));return s=>{for(let o=0;o<i;o++)n[o]=r[o](s);return n}}function VB(t,e){let n={...t,...e},i={};for(let r in n)t[r]!==void 0&&e[r]!==void 0&&(i[r]=Ap(t[r])(t[r],e[r]));return r=>{for(let s in i)n[s]=i[s](r);return n}}function zB(t,e){var r;let n=[],i={color:0,var:0,number:0};for(let s=0;s<e.values.length;s++){let o=e.types[s],a=t.indexes[o][i[o]],l=(r=t.values[a])!=null?r:0;n[s]=l,i[o]++}return n}var GB,yR=I(()=>{We();yl();k_();Er();dR();G_();ni();mR();GB=(t,e)=>{let n=Js(t),i=Js(e);return n.indexes.var.length===i.indexes.var.length&&n.indexes.color.length===i.indexes.color.length&&n.indexes.number.length>=i.indexes.number.length?bp.has(t)&&!i.values.length||bp.has(e)&&!n.values.length?pR(t,e):Mr(gR(zB(n,i),i.values),xl(i)):_l(t,e)}});function HB(t,e){let n=vR.exec(t);if(!n)return;let i=vR.exec(e);if(!i||n[2]!==i[2])return;let r=n[2],s=parseFloat(n[1]),o=parseFloat(i[1]);return a=>Tr(et(s,o,a))+r}function Sl(t,e,n){if(typeof t=="number"&&typeof e=="number"&&typeof n=="number")return et(t,e,n);if(typeof t=="string"&&typeof e=="string"){let r=HB(t,e);if(r)return r}return Ap(t)(t,e)}var vR,Cp=I(()=>{ku();yR();ni();vR=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu});function WB(t,e,n){let i=[],r=rn.mix||Sl,s=t.length-1;for(let o=0;o<s;o++){let a=(n==null?void 0:n(t[o],t[o+1]))||r(t[o],t[o+1]);if(e){let l=Array.isArray(e)?e[o]||Pt:e;a=Mr(l,a)}i.push(a)}return i}function Rp(t,e,{clamp:n=!0,ease:i,mixer:r}={}){let s=t.length;if(s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let o=t[0]===t[1];t[0]>t[s-1]&&(t=[...t].reverse(),e=[...e].reverse());let a=WB(e,i,r),l=a.length,c=u=>{if(o&&u<t[0])return e[0];let f=0;if(l>1)for(;f<t.length-2&&!(u<t[f+1]);f++);let h=Ii(t[f],t[f+1],u);return a[f](h)};return n?u=>c(un(t[0],t[s-1],u)):c}var q_=I(()=>{We();Cp()});function ta(t){let e=[0],n=t.length-1;for(let i=1;i<=n;i++)e.push(i/n);return e}var Pp=I(()=>{});function xR(t,e){return t.map(n=>n*e)}var _R=I(()=>{});function XB(t,e){return t.map(()=>e||ml).splice(0,t.length-1)}function Ni(t){return qB(t,Sl,Rp)}function qB({duration:t=300,keyframes:e,times:n,ease:i="easeInOut",mixer:r},s,o){let a=typeof e[0]=="number"?void 0:r,l=rs(i)?i.map(ss):ss(i)||ml,c={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let y=1;y<e.length;y++)if(e[y]!==e[y-1]){if(u>=0){u=-2;break}u=y-1}}let f=n&&n.length===e.length?n:ta(e);if(u>=0||!o){let y=f[u]*t,x=f[u+1]*t,m=e[u],d=e[u+1],v=Array.isArray(l)?l[u]:l,_=(rn.mix||s)(m,d),S=e.length-2;return{calculatedDuration:t,next:T=>(c.value=u&&T<y?_(0):u<S&&(T>=x||!t)?typeof d=="number"?d:_(1):_(v(T>=x||!t?1:T<=y?0:(T-y)/(x-y))),c.done=T>=t,c)}}let h=xR(f,t),p=o(h,e,{ease:Array.isArray(l)?l:XB(e,l),mixer:a});return{calculatedDuration:t,next:y=>(c.value=p(y),c.done=y>=t,c)}}var Lp=I(()=>{We();q_();Cp();Pp();_R()});function Ip(t,e){let{type:n}=t;typeof n=="string"&&(t.type=n==="tween"||n==="keyframes"?e:YB[n])}var YB,Y_=I(()=>{R_();Jo();YB={decay:Qo,inertia:Qo,spring:di}});function na(t,e){var f,h;let{options:n}=t;Ip(n,Ni);let{type:i,repeat:r=0,repeatDelay:s=0,repeatType:o,velocity:a=0}=n,{keyframes:l}=n,c=i||Ni;if(e&&c===Ni&&o!=="mirror"){SR(t,(f=n.duration)!=null?f:300,r,s),t.generator=void 0,t.mixKeyframes=void 0;return}if(t.mixKeyframes=void 0,c!==Ni&&typeof l[0]!="number"){let p=((h=n.mixer)==null?void 0:h.call(n,l[0],l[1]))||Sl(l[0],l[1]);t.mixKeyframes=y=>p(y/100),l=[0,100]}let u=c(l===n.keyframes?n:{...n,keyframes:l});o==="mirror"&&(t.mirroredGenerator=c({...n,keyframes:[...l].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=$s(u)),SR(t,u.calculatedDuration,r,s),t.generator=u}function SR(t,e,n,i){t.calculatedDuration=e,t.resolvedDuration=e+i,t.totalDuration=t.resolvedDuration*(n+1)-i}function $_(t,e,n){let{generator:i,totalDuration:r,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a}=t,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f}=t.options;if(n){let x=t.delayState||(t.delayState={done:!1,value:void 0});return x.value=l[0],x}let h=e,p=i;if(c){let x=Math.min(e,r)/a,m=Math.floor(x),d=x%1;!d&&x>=1&&(d=1),d===1&&m--,m=Math.min(m,c+1),m%2&&(u==="reverse"?(d=1-d,f&&(d-=f/a)):u==="mirror"&&(p=o)),h=un(0,1,d)*a}let y=p.next(h);return s&&(y.value=s(y.value)),y}var j_=I(()=>{We();Cp();Lp();Uu();Y_()});var $B,MR,wR=I(()=>{We();$B=40,MR=(t,e)=>e-t>$B&&!rn.useManualTiming?e:t});function TR(t,e){return{kind:t,animation:e,timestamp:it.now(),frameTimestamp:Tt.timestamp,frameIsProcessing:Tt.isProcessing}}function ER(t,e,n){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...TR("animation-start",t),options:n?{...e,...n}:e})}catch{}}function bR(t,e){let n=globalThis.__MOTION_INSPECT__;if(n)try{n({...TR("layout-animation-start",t),node:e})}catch{}}var K_=I(()=>{wr();Di()});var Hu,AR=I(()=>{Hu=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){var e;this.isResolved=!0,(e=this._resolve)==null||e.call(this)}then(e,n){return this.finished.then(e,n)}}});var br,Dp,Ml=I(()=>{br=new WeakMap,Dp={}});var Xu,iS,ju,jB,ra,tr,Fp,PR,LR,Op,sa,qu,Up,Bp,ia,Yu,Np,Z_,$u,Wu,KB,J_,IR,kp,CR,DR,Q_,NR,RR,zp,Vp,eS,tS,ZB,nS,JB,Ku,FR,wl,OR,rS,Zu=I(()=>{Ml();yn();wr();Xu=new Set,iS=0,ju=(t,e)=>{e?Xu.add(t):Xu.delete(t),iS=Xu.size},jB=6,ra=new Map,tr=new Map,Fp=t=>t.size>=jB,PR=()=>Fp(tr)||Fp(ra),LR=t=>Fp(tr)&&tr.has(t)||Fp(ra)&&ra.has(t),Op=new Set,sa=1e3/60,qu=sa,Up=0,Bp=0,ia=0,Yu=0,Np=0,Z_=0,$u=0,KB=()=>Yu=performance.now(),J_=4,IR=()=>{let t=performance.now();if(!ia||t-Yu>500)return $u=0;Z_+=Math.max(t-$u-J_-1,0),$u=t,setTimeout(IR,J_)},kp={computer:2e3,touch:100,max:500},DR=()=>typeof matchMedia!="undefined"&&(CR||(CR=matchMedia("(pointer:coarse)"))).matches,Q_=t=>Math.max(tr.size,ra.size)>t,NR=()=>Q_(DR()?kp.touch:kp.computer),RR=t=>qu>sa*t&&Up>(Q_(kp.max)&&DR()?Q_(kp.max*2)?1/0:sa:Math.max(sa,Bp)/4),zp=!1,Vp=0,eS=0,tS=30,ZB=t=>t.schedule(!0),nS=t=>{zp=t,Vp=12,eS=0,t?(Op.forEach(ZB),Op.clear()):Xu.forEach(FR)},JB=()=>{let{timestamp:t}=Tt;if(ia&&t-ia<500&&(qu+=(Math.min(t-ia,100)-qu)*.1,Up+=(Math.max(Z_-Np,0)-Up)*.1,Bp+=(Np-Bp)*.1,sa=Math.max(4,Math.min(sa,qu))),ia=t,Z_=0,Np=(Yu=performance.now())-t,!Wu&&typeof MessageChannel!="undefined"&&typeof requestAnimationFrame!="undefined"){let e=new MessageChannel;Wu=e.port2,e.port1.onmessage=()=>{Np+=performance.now()-Yu,requestAnimationFrame(KB)}}$u||($u=Yu,setTimeout(IR,J_)),Wu==null||Wu.postMessage(0),!(Vp&&--Vp)&&(zp?RR(1.1)?eS=0:++eS>=tS&&(tS*=2,nS(!1)):RR(1.25)?nS(!0):Xu.forEach(FR))},Ku=t=>!!(Dp.mark=rS)&&PR()&&!zp&&NR()&&!!Op.add(t),FR=t=>t.isScrolling||Ku(t)&&t.demote(!0),wl=t=>Op.delete(t),OR=()=>{ra=tr,tr=new Map,ra.forEach((t,e)=>{var n;return((n=t==null?void 0:t.animation)==null?void 0:n.state)==="running"&&tr.set(e,t)}),PR()&&NR()?JB():(nS(!0),zp=!1,Vp=ia=Up=Bp=0,qu=sa=1e3/60,tS=30),ra.size?Be.postRender(OR):ia=0},rS=(t,e)=>{if(tr.has(t)){e&&tr.set(t,e);return}tr.size||Be.postRender(OR),tr.set(t,e)}});function BR(t){aS(t.parent,it.now());let e=t.group=t.composition.join(t);e.isJS||e.schedule(!1)}function sS(t){var i,r;let{parent:e,group:n}=t;t.isDone||e.numDone++,t.isDone=!0,t.notifyFinished(),t.onDone(),t.pooled&&wl(t),(r=(i=t.plan.transition).onComplete)==null||r.call(i),n&&!n.isFinishing&&n.release(t),(t.native||n)&&qR(e)}function oS(t){let{options:e}=t;return gl(e.keyframes,e,e.finalKeyframe,t.parent.playbackSpeed)}function QB(t){var e,n,i;t.isStopped||(t.parent.state==="idle"||((n=(e=t.options).onStop)==null||n.call(e)),t.isStopped=!0,(i=t.resolver)==null||i.cancel(),YR(t),nk(t.parent,t))}function ek(t,e){var n;return(n=t.holdTime)!=null?n:Math.round((e-t.startTime)*t.playbackSpeed*1e4)/1e4}function Wp(t,e){var n,i;for(let r of t.tracks)r.isStopped||((i=(n=r.options)[e])==null||i.call(n))}function VR(t,e,[n,i]){let{name:r,keyframes:s,times:o,delay:a}=t.options,l=kR={[r]:s};o&&(l.offset=o),i&&(l.easing=i);let c=VC(e,l,{...n,delay:a});return Ar(t.native=c,t),c}function Qu(t,e){var n;if(t.isCancelled)return e.cancel();t.startTime!==null&&(t.state==="paused"?(e.pause(),e.currentTime=(n=t.holdTime)!=null?n:0):(e.startTime=aS(t,it.now()),t.holdTime===null||(e.currentTime=t.holdTime)))}function aS(t,e){return t.startTime===t.pendingStartTime&&(t.startTime=MR(t.startTime,e)),t.pendingStartTime=void 0,t.startTime}function Qs(t,e,n){for(let i of t.tracks){let{native:r}=i;r&&!i.isStopped&&(n||!i.isScrolling)&&e(r,i)}}function zR(t,e){let n=it.now(),{state:i,playbackSpeed:r}=t.parent,s=e(n);return t.value.setWithVelocity(i==="running"&&r?e(n-10):s,s,10),s}function HR(t,{calculatedDuration:e,options:n},i,r=WR(t)){return r?i*(e+(n.delay||0))/r:i}function WR(t){return t.unfollow&&Ft(t.iterationDuration)}function XR(t,e){let n=e.native,i=e.options.pseudoElement;e.native=void 0,Ar(n,e,!1),(Wn==null?void 0:Wn[3])===n&&(Wn=void 0);let r=(Gp.get(n)||1)-1,s=r>0;if(s&&Gp.set(n,r),s&&n.effect.setKeyframes(n.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&t.startTime!==null){let o=zR(e,a=>GR(e,a));i||jR(e,o)}i||s||n.cancel()}function qR(t){t.numDone<t.tracks.length-t.numOut||(t.startTime!==null&&(t.currentTime=t.playbackSpeed<0?0:t.totalDuration,El(t,"finished")),t.isInterrupted||t.notifyFinished())}function lS(t){let{driver:e=QC,startTime:n}=t.options;t.driver||(t.driver=e(r=>{var s;t.tick(r),t.isOffloaded&&((s=t.driver)==null||s.stop())})),Wp(t,"onPlay");let i=t.driver.now();t.state==="finished"?(t.updateFinished(),t.startTime=i+(t.playbackSpeed<0?t.calculatedDuration:0)):t.holdTime!==null?t.startTime=i-t.holdTime/(t.playbackSpeed||1):t.startTime||(t.startTime=n!=null?n:t.pendingStartTime=i),t.holdTime=null,t.state="running",t.driver.start()}function cS(t){t.state="paused",t.updateTime(it.now()),t.holdTime=t.currentTime}function bl(t,e,n){for(let i of t.tracks){let{group:r}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(n?BR(i):r&&!r.isJS&&r.schedule(!1,e))}}function YR(t){let{value:e}=t;e.animation===t&&(e.animation=void 0)}function uS(t){t.tracks.forEach(YR)}function hS(t){var e;for(let n of t.tracks)(e=n.group)==null||e.release(n)}function El(t,e="idle"){var n;t.state=e,(n=t.driver)==null||n.stop(),t.driver=void 0,t.startTime=t.holdTime=null}function $R(t,e){if(e.pooled&&wl(e),e.native)XR(t,e);else if(e.isAccelerated())e.sync();else{let n=it.now();e.isReady&&!e.isDone&&t.startTime!==null&&e.value.updatedAt!==n&&(e.value.updatedAt=n,e.update(GR(e,n)))}}function nk(t,e){var n;$R(t,e),(n=e.group)==null||n.release(e),e.isReady||t.numPending--,e.isDone&&(e.isDone=!1,t.numDone--),t.isInterrupted=!0,t.numOut++,t.numOut===t.tracks.length&&El(t)}function ik(){let t=this.tracks;if(Ar(this),!t[0].options.pseudoElement){for(let e of t){let n=oS(e);e.update(n),jR(e,n)}this.cancel()}t.forEach(e=>e.isStopped||sS(e))}function Ar(t,e,n=!0){let i=t.tracks||[];for(let r of e?[e]:i)r.pooled&&ju(r,!!e&&n);i=e?i.filter(r=>r!==e).concat(n?e:[]):[],t.tracks=i.length?i:void 0,t.onfinish=i.length?ik:null}var Ju,Hp,Tl,Wn,kR,tk,Gp,GR,jR,Xp=I(()=>{We();Di();dp();w_();R_();eR();j_();wR();K_();AR();Zu();Ju=class extends Hu{constructor(e,n,i,r,s){super(),this.parent=e,this.options=n,this.value=i,this.plan=r,this.onDone=s,this.name=n.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>QB(this)}update(e){var n,i;this.value.set(e),(i=(n=this.plan.transition).onUpdate)==null||i.call(n,e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),na(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&BR(this))}at(e){var n,i;return(i=this.scrollTimeline&&((n=this.group)==null?void 0:n.scrollTime(this)))!=null?i:HR(this.parent,this,ek(this.parent,e))}sampleAt(e,n){return this.sampleTime(this.at(e),n)}sampleTime(e,n,i){this.generator||na(this);let{options:r,totalDuration:s}=this;return e-=r.delay||0,!i&&e>=s&&r.type!==Qo?gl(r.keyframes,r,n?void 0:r.finalKeyframe):$_(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){var n;let{parent:e}=this;this.native&&(XR(e,this),this.generator||na(this),e.state==="running"&&((n=e.driver)==null||n.start()))}schedule(){let{parent:e,pooled:n}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!n))try{let i=VR(this,...n);i.playbackRate=e.playbackSpeed,Qu(e,i)}catch{}}sync(){zR(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(it.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===Qo?this.sampleAt(it.now()):oS(this)),sS(this))}};Hp={},Tl=class extends Hu{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){var n;this.currentTime=(n=this.holdTime)!=null?n:Math.round(e-this.startTime)*this.playbackSpeed}add(e,n,i,r){let s=new Ju(this,e,n,i,r);return this.tracks.push(s),this.numPending++,s}onTrackReady(e,n=e){var a;ER(n,e.options),this.numPending--,(a=this.js)==null||a.start();let{calculatedDuration:i,totalDuration:r,options:s}=e;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=r+(s.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){lS(this),this.options.autoplay===!1?cS(this):bl(this,!1,!0),Qs(this,e=>Qu(this,e))}pool(e,n,i){if(e.name==="transform"&&!i[0].pseudoElement&&(e.pooled=[n,i],Ku(e)))return e.init();e.resolver=void 0;let r=tk(e,i),s;r&&(Wn==null?void 0:Wn[0])===this&&Wn[1]===n&&Wn[2]===r?(Wn[4][e.name]=e.options.keyframes,s=Wn[3],Gp.set(s,(Gp.get(s)||1)+1),s.effect.setKeyframes(Wn[4]),Ar(e.native=s,e)):(s=VR(e,n,i),r&&s.effect.setKeyframes&&(Wn||queueMicrotask(()=>Wn=void 0),Wn=[this,n,r,s,kR]));let{duration:o,iterations:a}=i[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),Qu(this,s)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){var x,m;if(this.startTime===null)return;aS(this,e);let{playbackSpeed:n,holdTime:i,totalDuration:r,tracks:s}=this;n&&(this.startTime=Math.min(this.startTime,n>0?e:e-r/n)),this.updateTime(e);let o=this.currentTime,a=n>=0,l=i===null,c=this.state==="finished"&&l,u=this.state==="running"&&l,f=WR(this),h=this.numPending,p=0,y=!1;for(let d=0;d<s.length;d++){let v=s[d];if(v.isDone||v.isStopped||!v.isReady)continue;let{options:_}=v,S=_.delay||0,T=v.totalDuration,w=HR(this,v,o,f)-(a?S:-S),g=a?w<0:w>T,M=c?T:Math.max(w,0);if(y||(y=!0,this.currentTime=M),v.native||!c&&!this.isCancelling&&v.isAccelerated()){h++,p++;continue}if(g&&!c&&((m=(x=v.value).get)==null?void 0:m.call(x))===_.keyframes[0]&&!v.plan.transition.onUpdate&&!v.value.passiveEffect){h++;continue}v.generator||na(v);let C=$_(v,M,g),{value:A}=C,P=!g&&(a?v.calculatedDuration<1/0?M>=T:C.done:M<=0),N=c||u&&P;N&&_.type!==Qo&&(A=oS(v)),v.update(A),N?sS(v):h++}this.numOut&&(this.tracks=s.filter(d=>!d.isStopped),this.numOut=0),this.isOffloaded=h>0&&h===p,!h&&(u||c)&&this.finish()}finish(){El(this,"finished"),qR(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||$R(this,e);this.isStopped=!0,uS(this),this.state!=="idle"&&(El(this),Wp(this,"onStop")),hS(this)}};tk=({name:t,plan:e,options:{delay:n,times:i,keyframes:r}},[s,o])=>t!=="transform"&&t!=="opacity"||s.pseudoElement||o||i?"":[s.duration,s.easing,s.iterations,s.direction,n,r.length,e.base.allowFlatten]+"",Gp=new WeakMap;GR=(t,e)=>t.sampleTime(t.at(e),!1,!0);jR=(t,e)=>{let n=t.value.owner.current;n&&jo(n,t.name,e)}});var KR,ZR=I(()=>{KR={}});function qp(t,e){let n=c_(t);return()=>{var i;return(i=KR[e])!=null?i:n()}}var fS=I(()=>{We();ZR()});var JR,QR=I(()=>{fS();JR=qp(()=>window.ScrollTimeline!==void 0,"scrollTimeline")});function as(t){return t.includes("scale")?1:0}function Yp(t,e){if(!t||t==="none")return as(e);let n=t.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!n)return as(e);let i=(n[1]?sk:rk)[e],r=n[2].split(",").map(s=>parseFloat(s));return typeof i=="function"?i(r):r[i]}function iP(t){mS=!0;try{t()}finally{mS=!1,gS=yS=void 0}}var oa,dS,rk,pS,eP,tP,nP,sk,mS,gS,yS,$p,Al=I(()=>{oa=t=>t*180/Math.PI,dS=t=>{let e=oa(Math.atan2(t[1],t[0]));return pS(e)},rk={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:t=>(Math.abs(t[0])+Math.abs(t[3]))/2,rotate:dS,rotateZ:dS,skewX:t=>oa(Math.atan(t[1])),skewY:t=>oa(Math.atan(t[2])),skew:t=>(Math.abs(t[1])+Math.abs(t[2]))/2},pS=t=>(t=t%360,t<0&&(t+=360),t),eP=dS,tP=t=>Math.hypot(t[0],t[1]),nP=t=>Math.hypot(t[4],t[5]),sk={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:tP,scaleY:nP,scaleZ:t=>Math.hypot(t[8],t[9],t[10]),scale:t=>(tP(t)+nP(t))/2,rotateX:t=>pS(oa(Math.atan2(t[6],t[5]))),rotateY:t=>pS(oa(Math.atan2(-t[2],t[0]))),rotateZ:eP,rotate:eP,skewX:t=>oa(Math.atan(t[4])),skewY:t=>oa(Math.atan(t[1])),skew:t=>(Math.abs(t[1])+Math.abs(t[4]))/2};mS=!1;$p=(t,e)=>((!mS||t!==gS)&&(gS=t,yS=getComputedStyle(t).transform||"none"),Yp(yS,e))});function ak(t){let[e,n]=t.slice(0,-1).split("(");if(e==="drop-shadow")return t;let[i]=n.match(Sp)||[];if(!i)return t;let r=n.replace(i,""),s=ok.has(e)?1:0;return i!==n&&(s*=100),e+"("+s+r+")"}var ok,lk,rP,sP=I(()=>{Er();D_();ok=new Set(["brightness","contrast","saturate","opacity"]);lk=/\b([a-z-]*)\(.*?\)/gu,rP=Object.assign({},Dn,{getAnimatableNone:t=>{let e=t.match(lk);return e?e.map(ak).join(" "):t}})});var oP,aP=I(()=>{Er();oP=Object.assign({},Dn,{getAnimatableNone:t=>{let e=Dn.parse(t);return Dn.createTransformer(t)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}})});function Cl(t,e){return t===lP&&e===cP||(vS=(t==="filter"||t==="WebkitFilter"?rP:t==="mask"||t==="WebkitMask"?oP:Dn).getAnimatableNone(e),lP=t,cP=e),vS}var lP,cP,vS,jp=I(()=>{Er();sP();aP()});function Kp(t){var e;for(let n=1;n<t.length;n++)(e=t[n])!=null||(t[n]=t[n-1])}var xS=I(()=>{});var Xn,Ot,qn=I(()=>{Xn=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ot=new Set([...Xn,"pathRotation"])});function dP(t){let e=[];return uk.forEach(n=>{let i=t.getValue(n);if(i!==void 0){let r=i.get(),s=as(n);if(r===s)return;e.push([n,r]),i.set(s)}}),e}function uP(t,e,n,i,r,s){let o=parseFloat(t);if(!isNaN(o))return o;let{min:a,max:l}=e()[n],c=l-a;return s==="border-box"?c:c-parseFloat(i)-parseFloat(r)}var _S,ck,uk,pP,hP,fP,Zp,SS=I(()=>{Al();qn();ea();Qi();_S=t=>t===_p||t===Ae,ck=new Set(["x","y","z"]),uk=Xn.filter(t=>!ck.has(t));pP=new Set(["bottom","right"]);hP=({transform:t})=>Yp(t,"x"),fP=({transform:t})=>Yp(t,"y"),Zp={width:({width:t,paddingLeft:e="0",paddingRight:n="0",boxSizing:i},r)=>uP(t,r,"x",e,n,i),height:({height:t,paddingTop:e="0",paddingBottom:n="0",boxSizing:i},r)=>uP(t,r,"y",e,n,i),top:({top:t})=>parseFloat(t),left:({left:t})=>parseFloat(t),bottom:({top:t},e)=>{let{y:n}=e();return parseFloat(t)+(n.max-n.min)},right:({left:t},e)=>{let{x:n}=e();return parseFloat(t)+(n.max-n.min)},x:hP,y:fP,translateX:hP,translateY:fP}});function mP(){if(wS){let t=[],e=new Set,n=new Set;aa.forEach(r=>{r.needsMeasurement&&(t.push(r),e.add(r.element),pP.has(r.name)&&n.add(r.element))});let i=new Map;n.forEach(r=>{let s=dP(r);s.length&&(i.set(r,s),r.render())}),t.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();let s=i.get(r);s&&s.forEach(([o,a])=>{var l;(l=r.getValue(o))==null||l.set(a)})}),t.forEach(r=>r.measureEndState()),t.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}wS=!1,MS=!1,aa.forEach(t=>t.complete(TS)),aa.clear()}function gP(){iP(()=>aa.forEach(t=>{t.readKeyframes(),t.needsMeasurement&&(wS=!0)}))}function Pl(){TS=!0,gP(),mP(),TS=!1}function hk(t,e,n){if(typeof t=="string"){if(Ho(t)||Xo(t))return parseFloat(t);if(!Dn.test(t)&&Dn.test(n))return Cl(e,n)}return t!=null?t:void 0}function fk(t,e,n,i){t.setCurrent(e),i&&(n!=null&&n.latestValues)&&(n.latestValues[i]=e)}var aa,MS,wS,TS,Rl,eh=I(()=>{We();Al();Er();jp();xS();SS();yn();aa=new Set,MS=!1,wS=!1,TS=!1;Rl=class{constructor(e,n,i,r,s,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=n,this.name=i,this.motionValue=r,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(aa.add(this),MS||(MS=!0,Be.read(gP),Be.resolveKeyframes(mP))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:n,element:i,motionValue:r}=this;if(e[0]===null){let s=r==null?void 0:r.get(),o=e[e.length-1];if(s!==void 0)e[0]=s;else if(i&&n){let a=hk(i.readValue(n,o),n,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),r&&s===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?fk(r,a,i,n):r.set(a)}}Kp(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),aa.delete(this)}cancel(){this.state==="scheduled"&&(aa.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}});function dk(t,e){var r,s,o;t.numPending&&Pl();let n=e.timeline&&JR(),i=!1;for(let a of t.tracks){let{options:l}=a;if(a.isStopped)continue;n&&a.schedule();let{native:c}=a;a.plan.base.allowFlatten&&(c?(r=c.effect)==null||r.updateTiming({easing:"linear"}):(l.type="keyframes",l.ease="linear",l.duration=a.plan.base.duration,a.isReady&&na(a))),c&&n&&(Ar(c),a.isScrolling=!0,c.timeline=e.timeline,(s=e.onAttach)==null||s.call(e,c)),a.composition&&(n&&a.canAccelerate?a.scrollTimeline=e:a.observe(),(o=a.group)==null||o.schedule(!0)),!a.isScrolling&&!a.scrollTimeline&&(i=!0)}return i&&t.follow(e),()=>{var a;return(a=t.unfollow)==null?void 0:a.call(t)}}var ES,yP=I(()=>{QR();eh();Xp();j_();ES=()=>{Hp.attach=dk}});var eo,Jp=I(()=>{eo=(t,e)=>e&&typeof t=="number"?e.transform(t):t});var bS,vP=I(()=>{bS={test:t=>typeof t=="number",parse:parseFloat,transform:Math.round}});var Qp,AS=I(()=>{ea();Qi();Qp={rotate:Ji,pathRotation:Ji,rotateX:Ji,rotateY:Ji,rotateZ:Ji,scale:Vu,scaleX:Vu,scaleY:Vu,scaleZ:Vu,skew:Ji,skewX:Ji,skewY:Ji,distance:Ae,translateX:Ae,translateY:Ae,translateZ:Ae,x:Ae,y:Ae,z:Ae,perspective:Ae,transformPerspective:Ae,opacity:os,originX:U_,originY:U_,originZ:Ae}});var Cr,th=I(()=>{vP();ea();Qi();AS();Cr=Object.assign({borderWidth:Ae,borderTopWidth:Ae,borderRightWidth:Ae,borderBottomWidth:Ae,borderLeftWidth:Ae,borderRadius:Ae,borderTopLeftRadius:Ae,borderTopRightRadius:Ae,borderBottomRightRadius:Ae,borderBottomLeftRadius:Ae,width:Ae,maxWidth:Ae,height:Ae,maxHeight:Ae,top:Ae,right:Ae,bottom:Ae,left:Ae,inset:Ae,insetBlock:Ae,insetBlockStart:Ae,insetBlockEnd:Ae,insetInline:Ae,insetInlineStart:Ae,insetInlineEnd:Ae,padding:Ae,paddingTop:Ae,paddingRight:Ae,paddingBottom:Ae,paddingLeft:Ae,paddingBlock:Ae,paddingBlockStart:Ae,paddingBlockEnd:Ae,paddingInline:Ae,paddingInlineStart:Ae,paddingInlineEnd:Ae,margin:Ae,marginTop:Ae,marginRight:Ae,marginBottom:Ae,marginLeft:Ae,marginBlock:Ae,marginBlockStart:Ae,marginBlockEnd:Ae,marginInline:Ae,marginInlineStart:Ae,marginInlineEnd:Ae,fontSize:Ae,backgroundPositionX:Ae,backgroundPositionY:Ae},Qp,{zIndex:bS,fillOpacity:os,strokeOpacity:os,numOctaves:bS})});function tm(t,e,n,i=Xn){let r="";for(let o=0;o<i.length;o++){let a=i[o],l=t[a];if(l===void 0)continue;let c=n&&(e[a]=eo(l,Cr[a]));CS(a,l)||(r+=(r&&" ")+em(a,l,c||void 0))}let s=t.pathRotation;return s&&(r+=(r&&" ")+em("rotate",s)),n?n(e,r):r||"none"}var pk,xP,em,CS,RS=I(()=>{Jp();th();AS();qn();pk={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},xP={},em=(t,e,n=eo(e,Qp[t]))=>(xP[t]||(xP[t]=(pk[t]||t)+"("))+n+")",CS=(t,e)=>(typeof e=="number"?e:parseFloat(e))===(t.startsWith("scale")?1:0)});var ls,nm=I(()=>{ls=([t,e,n,i])=>`cubic-bezier(${t}, ${e}, ${n}, ${i})`});var nh,PS=I(()=>{nm();nh={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ls([0,.65,.55,1]),circOut:ls([.55,0,1,.45]),backIn:ls([.31,.01,.66,-.59]),backOut:ls([.33,1.53,.69,.99])}});var Rr,Ll=I(()=>{Rr=new Set(["opacity","clipPath","filter","transform"])});var mk,_P,SP=I(()=>{mk=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,_P=t=>t.some(e=>typeof e=="string"&&mk.test(e))});var MP,wP=I(()=>{MP=({mixer:t,keyframes:e})=>t&&typeof e[0]!="number"&&e.some((n,i)=>i&&t(e[i-1],n))});function IS(t,e){let{onUpdate:n,transformTemplate:i}=t.motionValue.owner.getProps();return!n&&!t.hasOnUpdate&&(!e||!i)&&t.type!=="inertia"&&!MP(t)}function TP(t){var c;let{motionValue:e,name:n,repeatDelay:i,repeatType:r,damping:s,keyframes:o}=t,a=!!(n&&Rr.has(n));if(!a&&!(n&&gk.has(n)))return!1;let l=(c=e==null?void 0:e.owner)==null?void 0:c.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:LS()&&(a||_P(o))&&!i&&r!=="mirror"&&s!==0&&IS(t,n==="transform")}var gk,LS,DS=I(()=>{We();Ll();SP();wP();gk=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),LS=()=>!rn.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate")});var Il,im=I(()=>{fS();Il=qp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing")});function Mk(t){var n;let e=CP(t);return(la(e,"transform")||"none")==="none"&&!la(e,"pathRotation")&&!((n=e.projection)!=null&&n.isProjecting())&&IS(t,!0)}function wk(t,e){let{startTime:n,calculatedDuration:i,resolvedDuration:r,totalDuration:s,options:o}=t,{speed:a}=t,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f,type:h,delay:p}=o,y=un(2,kS,Math.ceil(i/10)),{ease:x,times:m}=o,d=m||ta(l),v;if(!(r<1/0)||!a||u==="mirror"||e&&c||d.length!==l.length||d[0]||d[d.length-1]!==1||d.some((C,A)=>A&&C<=d[A-1]))return;if(h===Ni)x!=null||(x="easeInOut"),v=d.slice(1).map((C,A)=>_k(rs(x)?x[A]||"linear":x,y));else{let C=parseFloat(l[0]),A=parseFloat(l[1])-C;if(!(Math.abs(A)>0))return;d=[0,1],v=[Ko(P=>(parseFloat(t.sampleTime(p+P*i,!0))-C)/A,y+1,1)]}let _=l,S=n+p/a,T=c?r:s,w=c+1,g=u==="reverse",M=()=>{d.unshift(0),_=[_[0],..._],v.unshift("linear")};if(e){if(p){let C=s/(p+s);d=d.map(A=>1-C+A*C),M()}S=T=0,w=a=1}else if(c&&f){let C=i/r,A=g?(1-C)/2:0;d=[...d.map(P=>A+P*C),1],_=[..._,_[_.length-1]],v.push("linear"),g&&(M(),S-=A*r/a),w-=1-C-A}return[S,T,w,c&&g?"alternate":"normal",a,d,_,v]}function bk(t){let e=CP(t.options),n=RP(e.current)||Ak(e);return n.tracks.add(t),n}function Ak(t){let e=t.current,n=new Set,i={},r=[],s=[],o=new Set,a=new Map,l,c=()=>Pe(!0),u=G=>{clearTimeout(l),G===void 0||(l=setTimeout(c,G))},f,h,p,y=0,x=0,m=!1,d=!1,v,_=!1,S=!1,T=!1,w=!1,g=!1,M=-1/0,C=G=>{for(let Q of n)if(Q.name===G)return!0},A=()=>{let G={},Q;for(let q of Xn){let oe=la(t,q);oe!==void 0&&(Q=G[q]=oe)}o.forEach(q=>{let oe=la(t,q);oe!==void 0&&jo(e,q,oe)}),Q!==void 0&&jo(e,"transform",tm(G,{}))},P=(G=!0)=>{G&&A(),clearTimeout(l),v==null||v(),f=void 0,h&&(h.onfinish=h.oncancel=null,h.cancel(),h=p=void 0,j.isScrolling=!1,ju(j,!1))},N=G=>{let Q={};i={},s=[];for(let q of n){let{name:oe}=q;Q[oe]=q,Ot.has(oe)||(s.push(oe),o.add(oe),nr(q)&&(i[oe]=q.sampleAt(G)))}return r=Xn.filter(q=>{let oe=Q[q];if(oe&&!nr(oe))return!0;let De=i[q]=oe?oe.sampleAt(G):la(t,q);return De!==void 0&&!CS(q,De)}),Q},L=()=>{let G=r.length?{transform:[]}:{};for(let Q of s)G[Q]=[];return G},B=(G,Q)=>{let q=zC(e,G,Q);return q.oncancel=()=>h===q&&k(),h||ju(j,!0),h=q},H=(G,Q)=>{var qe,R;let q={},oe,De=!1,de=[],we=r.concat(s),he={};for(let E of we){let F=G[E];if(!F||nr(F))continue;let ie=wk(F,Q);if(!ie)return;q[E]=ie;let{curve:K}=F.options;K&&!(((qe=he[K])==null?void 0:qe[1])>=ie[1])&&(he[K]=ie)}for(let E in q){let F=q[E],ie=he[G[E].options.curve];if(ie&&(F[1]=ie[1],F[7]=ie[7]),oe){if(F[2]!==oe[2]||F[3]!==oe[3]||F[4]!==oe[4])return;De||(De=Math.abs(F[0]-oe[0])>1||Math.abs(F[1]-oe[1])>1)}oe||(oe=F)}if(!oe)return null;let{0:le,1:ke,2:Me,3:rt,4:Le}=oe,mt=Object.values(q);if(De){if(Me!==1||!(Le>0))return;le=Math.min(...mt.map(F=>F[0])),ke=Math.max(...mt.map(([F,ie])=>(F-le)*Le+ie));let E=le;for(let[F,ie]of[...mt].sort((K,fe)=>K[0]-fe[0])){if(F>E+1)return;E=Math.max(E,F+ie/Le)}for(let F of mt){let ie=(F[0]-le)*Le;F[5]=F[5].map(K=>(ie+K*F[1])/ke)}}for(let E of mt)for(let F of E[5])de.includes(F)||de.push(F);if(de.sort(AP),mt.every(E=>E[5].length===de.length)){let E=[],F=L(),ie=!0;for(let K=0;K<de.length;K++){let fe={},pe;for(let J of we){let ee=q[J],ye=ee?ee[6][K]:i[J];ee&&ye!==ee[6][K+1]&&(pe&&pe!==ee[7][K]&&(ie=!1),pe=ee[7][K]),F[J]?F[J].push(ye):fe[J]=ye}(R=F.transform)==null||R.push(US(fe)),K<de.length-1&&E.push(pe||"linear")}if(ie)return[le,ke,Me,rt,Le,de,F,E]}let Je=Me===1&&!Q,gt=E=>le+E*ke/Le,xt=(E,F)=>{let ie=E.length-1,K=E.indexOf(F);return K>=0||F>E[ie]?K>=0?K:ie:E.findIndex(fe=>fe>F)-1},ct=(E,F)=>F>=0&&F<E.length-1&&E[F]!==E[F+1],O=de.slice(1).map((E,F)=>{let ie="linear",K,fe=!0;for(let pe in q){let{5:J,6:ee,7:ye}=q[pe],Ce=xt(J,de[F]);if(!ct(ee,Ce))continue;let D=ye[Ce];((J[Ce]!==de[F]||J[Ce+1]!==E)&&(Q||D!=="linear")||K&&K!==D)&&(fe=!1),ie=K=D}if(fe)return ie}),ut=0;if(O.forEach((E,F)=>E===void 0&&(ut+=de[F+1]-de[F])),ut&&!Je)return;let Ke=Math.max(2*EP*Le/ke,2*ut/kS),_t=[],me=[],Ht=L(),Ge=(E,F,ie)=>{var fe;let K={};for(let pe of we){let J=i[pe];if(q[pe]){let{5:ee,6:ye}=q[pe],Ce=xt(ee,de[F]);if(J=ye[Math.max(Ce,0)],ct(ye,Ce)&&(ie||ee[Ce]!==E)){let D=J;if(J=G[pe].sampleAt(gt(E)),typeof J!=typeof D)return!0}}Ht[pe]?Ht[pe].push(J):K[pe]=J}(fe=Ht.transform)==null||fe.push(US(K)),_t.push(E)};for(let E=0;E<de.length;E++){if(Ge(de[E],E))return;if(E<O.length){let F=O[E];if(F===void 0){for(let ie=de[E]+Ke;ie<de[E+1]-Ke/2;ie+=Ke)if(me.push("linear"),Ge(ie,E,!0))return}me.push(F||"linear")}}return _=De,[le,ke,Me,rt,Le,_t,Ht,me]},$=(G,Q)=>{let q=[Q,r+"",s+""];for(let de of r.concat(s)){let we=G[de];if(we&&!nr(we)){let{delay:he,velocity:le,times:ke,keyframes:Me}=we.options;q.push(we.plan,we.startTime,we.speed,he,le,ke+"",Me.length,...Me)}else q.push(i[de])}let oe;if(Dl&&Tk(Dl[0],q))[,oe,_]=Dl;else{if(oe=H(G),!oe)return oe;Dl||Be.postRender(()=>Dl=void 0),Dl=[q,oe,_]}let De=[...oe];return De[6]={...oe[6]},De},V=(G,Q)=>{var ke;let q=1/0,oe=[],De=[];for(let Me of n){if(Me.speed<0)return;nr(Me)||(De.push(Me),q=Math.min(q,OS(Me)))}if(!(q<1/0))return;let de=q-Q,we=Math.max(EP,de/kS);for(let Me=Q;Me<q;Me+=we)oe.push(Me);oe.push(q);for(let Me of De){let{startTime:rt,speed:Le,resolvedDuration:mt,options:Je}=Me,{delay:gt,repeat:xt,repeatType:ct}=Je;if(!xt||ct!=="loop")continue;let O=rt+gt/Le,ut=mt/Le;for(let Ke=O+ut*Math.ceil((Q-O)/ut);Ke<q;Ke+=ut)Ke>Q&&oe.push(Ke,Ke+.01)}oe.sort(AP);let he=(Me,rt)=>{let Le=G[Me];return Le&&!nr(Le)?Le.sampleAt(rt):i[Me]},le=L();for(let Me of oe){let rt={};for(let Le of r)rt[Le]=he(Le,Me);(ke=le.transform)==null||ke.push(US(rt));for(let Le of s)le[Le].push(he(Le,Me))}return[Q,de,1,"normal",1,oe.map(Me=>(Me-Q)/de),le]},te=G=>{T=!1,a.clear();for(let gt of n)a.set(gt,[gt.at(G),gt.speed,nr(gt)]);let Q=N(G);_=!1;let q=$(Q,G);if(q===void 0&&(q=V(Q,G)),P(!1),q===null)return A(),!0;if(!q)return;let[oe,De,de,we,he,le,ke,Me]=q,rt=0;if(de===1&&he>0){let gt=Object.values(ke),xt=ut=>gt.map(Ke=>Ke[ut])+"",ct=0,O=le.length-1;for(;ct<O&&xt(ct+1)===xt(ct);)ct++;for(;O>ct&&xt(O-1)===xt(O);)O--;if(ct<O){let ut=le[ct],Ke=le[O]-ut;oe+=ut*De/he,rt=(1-le[O])*De,De*=Ke,le=le.slice(ct,O+1).map(me=>(me-ut)/Ke);for(let me in ke)ke[me]=ke[me].slice(ct,O+1);Me&&(Me=Me.slice(ct,O));let _t=Math.floor((oe-BS)/BS)*BS-G;if(_t>0)return n.forEach(me=>me.sync()),u(f=_t),!0}}let Le=null,mt=!1;for(let gt in ke){let xt=ke[gt];xt.some(ct=>ct!==xt[0])?(Le||(Le={}))[gt]=xt:mt=!0}mt&&A(),Le&&le.length>2&&(Le.offset=le,Me!=null&&Me.some(gt=>gt!=="linear")&&(Le.easing=Me)),y=oe-G,x=De*de+rt;let Je=B(Le,{duration:De,iterations:de,direction:we,endDelay:rt,easing:le.length>2?"linear":(Me==null?void 0:Me[0])||"linear",fill:"both"});return he!==1&&(Je.playbackRate=he),Je.startTime=it.now()+y,de<1/0&&(Je.onfinish=c),!0},z=G=>{a.clear();let Q=H(N(it.now()),!0);if(P(!1),!Q)return Q===null?A():k(!0);let q=Q[6];q.offset=Q[5],q.easing=Q[7];let oe=B(q,{duration:1e3,fill:"both"});oe.timeline=G.timeline,G.onAttach?G.onAttach(oe):oe.play(),p=oe,j.isScrolling=!0,wl(j)},ne=()=>n.size?!1:(w=!0,wl(j),RP(e)===j&&br.delete(e),j.isJS||P(),!0),re=()=>{var de;let G=it.now();if(j.isJS||(j.isFinishing=!0,n.forEach(we=>{if(we.state!=="running"||we.scrollTimeline)return;let{speed:he}=we;(he>0?OS(we)<=G+1:he<0&&we.at(G)<=1)&&(we.complete(),i[we.name]=la(t,we.name),a.has(we)||(m=!0))}),j.isFinishing=!1),d=!1,w||(n.forEach(we=>FS(we)&&n.delete(we)),ne()))return;let Q=!1;for(let we of n){let{scrollTimeline:he}=we;if(!we.canAccelerate||Q!==!1&&he!==Q)return k(!0);Q=he}if(!Q&&Ku(j))return k(!0);j.isJS&&(j.isJS=!1,m=!0);let q=m,oe=g,De=S&&h;if(m=g=S=!1,Q)return z(Q);if(T||(T=!!De),!De&&(q||T||!((de=rh.retime)!=null&&de.call(rh,n,a,h,f,y,x,u,G,oe)))){if(oe){if(G-M<vk)return k();M=G}if(!te(G))return k(!0)}else if(f!==void 0&&!oe)return;ae(G),n.forEach(we=>nr(we)&&we.sync())},ae=G=>{if(v==null||v(),!h||!_)return;let Q=1/0,q=0;for(let oe of n){if(nr(oe)||oe.speed<=0)continue;let De=OS(oe);De>G+1&&(Q=Math.min(Q,De)),q=Math.max(q,De)}Q<q-1&&(v=yk(Q,G,()=>{let oe=d;Pe(!1),S=!oe}))},Pe=(G,Q)=>{w||(S=!1,m||(m=G),g||(g=!!Q),d||(d=!0,Tt.isProcessing?Be.render(re,!1,!0):Ek(re)))},k=G=>{if(!(j.isJS||w))return n.forEach(Q=>{Q.isAccelerated()&&Q.sync(),G||(Q.canAccelerate=!1)}),j.isJS=!0,a.clear(),P(),n.forEach(Q=>{var q;return FS(Q)||((q=Q.parent.js)==null?void 0:q.start())}),n.forEach(Q=>Q.scrollTimeline&&Q.observe()),!0},j={tracks:n,isJS:!1,isFinishing:!1,schedule:Pe,demote:k,scrollTime(G){var q;let Q=!j.isJS&&((q=p==null?void 0:p.effect)==null?void 0:q.getComputedTiming().progress);return typeof Q=="number"?Q*G.iterationDuration*1e3:void 0},release(G){FS(G)&&n.delete(G),ne()||Pe(!0)},check(){if(!j.isJS){for(let G in i)if(la(t,G)!==i[G]&&!C(G))return Pe(!0,!0)}}};return br.set(e,j),j}var rh,kS,NS,yk,EP,vk,bP,xk,_k,AP,CP,RP,FS,nr,OS,la,US,Sk,Nl,Dl,Tk,ih,BS,Ek,Fl=I(()=>{We();yn();wr();Di();RS();qn();Lp();Pp();nm();PS();DS();dp();Ll();pp();im();Zu();Ml();rh={},kS=50,NS=new Map,yk=(t,e,n)=>{t=Math.ceil(t);let i=NS.get(t);if(!i){let r=i=new Set;NS.set(t,i),setTimeout(()=>{NS.delete(t),r.forEach(s=>s())},t-e)}return i.add(n),()=>i.delete(n)},EP=16,vk=100,bP=new WeakMap,xk=(t,e)=>{let n=bP.get(t);return(n==null?void 0:n[0])!==e&&bP.set(t,n=[e,Ko(t,e+1,1)]),n[1]},_k=(t,e)=>{if(Yo(t))return ls(t);let n=typeof t=="string"&&nh[t];return n&&n[0]!=="c"?n:xk(ss(t),e)},AP=(t,e)=>t-e,CP=t=>t.motionValue.owner,RP=t=>br.get(t),FS=({state:t})=>t==="idle"||t==="finished",nr=t=>!t.scrollTimeline&&(t.parent.holdTime!==null||!t.speed),OS=t=>t.startTime+((t.options.delay||0)+t.totalDuration)/t.speed,la=(t,e)=>{var i;let n=t.getValue(e);return n?n.get():(i=t.latestValues)==null?void 0:i[e]},US=t=>{let e="";for(let n in t)e+=em(n,t[n])+" ";return e||"none"},Sk={canAccelerate:Mk,join:bk},Nl=(t,e,n)=>{var i;return(t!=="pathRotation"&&Ot.has(t)||n&&t!=="transform"&&Rr.has(t))&&((i=e.owner)==null?void 0:i.current)instanceof HTMLElement&&LS()&&Il()?Sk:void 0};Tk=(t,e)=>t.length===e.length&&t.every((n,i)=>n===e[i]),BS=100,Ek=t=>{ih||queueMicrotask(()=>{let e=ih;ih=void 0,e.forEach(n=>n())}),(ih||(ih=[])).push(t)}});var PP,LP=I(()=>{Fl();PP=(t,e,n,i,r,s,o,a,l)=>{let c,u=0,f;for(let p of t){f=p;let y=e.get(p);if(!y)return!1;let[x,m,d]=y,v=p.at(a),_=nr(p);if(d){if(_&&(v===x||!n))continue;return!1}let S=(v-x)/m,T=_?0:p.speed/m;if(c===void 0)c=S,u=T;else if(Math.abs(S-c)>1||T!==u)return!1}if(i!==void 0){if(c===void 0||l&&u)return!1;if(o(),u<0)o(f.at(a)/-f.speed+16);else if(u){let p=(i-c)/u;if(p<1)return!1;o(p)}return!0}if(c===void 0||!n)return!0;let h=c-r;return h<0&&(l||r<=0)||h>=s?!1:(u?n.updatePlaybackRate&&n.playState==="running"&&Math.abs(Number(n.currentTime)-h)<20?n.playbackRate!==u&&n.updatePlaybackRate(u):(n.playbackRate!==u&&(n.playbackRate=u),n.startTime=a-h/u):(n.startTime=null,n.currentTime=h),!0)}});function FP(t){for(let e of t.tracks)e.isDone&&(e.isDone=!1,t.numDone--,e.updateFinished())}function IP(t,e,n){FP(t),t.state==="finished"&&t.updateFinished(),t.currentTime=e;let{driver:i,playbackSpeed:r}=t;i?(t.startTime===null||t.holdTime!==null||!r?t.holdTime=e:t.startTime=i.now()-e/r,i.start(!1)):(t.startTime=0,t.state="paused",t.holdTime=e,t.tick(e)),Qs(t,(s,o)=>{Ar(s,o),s.currentTime=e,t.holdTime===null&&s.play()}),n&&bl(t,!0)}var Ck,Rk,DP,NP,ca,rm=I(()=>{We();Di();eh();Xp();LP();Fl();Ck={get duration(){return this.numPending&&Pl(),Gn(this.calculatedDuration)},get iterationDuration(){this.numPending&&Pl();let t=0;for(let{calculatedDuration:e,options:n}of this.tracks)t=Math.max(t,e+(n.delay||0));return Gn(t)},play(){this.isStopped||(this.state==="finished"&&FP(this),this.isCancelled=!1,lS(this),Qs(this,(t,e)=>{Ar(t,e),t.play()}),bl(this,!1,!0))},pause(){cS(this),Qs(this,t=>Qu(this,t)),bl(this)},complete(){var t;this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,(t=this.js)==null||t.start(),Qs(this,e=>e.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),El(this),Wp(this,"onCancel"),uS(this),this.isCancelling=!1,Qs(this,t=>{Ar(t),t.cancel()},!0),hS(this)},get time(){return this.isOffloaded&&this.tick(it.now()),Gn(this.currentTime)},set time(t){IP(this,Ft(t),!0)},get speed(){return this.playbackSpeed},set speed(t){let e=this.playbackSpeed!==t&&this.driver;e&&this.updateTime(it.now()),this.playbackSpeed=t,e&&IP(this,this.currentTime),Qs(this,n=>n.playbackRate=t),bl(this)},attachTimeline(t){return Hp.attach(this,t)},follow(t){var e;this.unfollow||(this.unfollow=((e=this.driver)==null||e.stop(),t.observe(this)))}},Rk={observe(){let t=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,t&&this.parent.follow(t)},get duration(){return this.isReady||Pl(),Gn(this.calculatedDuration)},get iterationDuration(){return this.duration+Gn(this.options.delay||0)},get time(){return this.parent.time},set time(t){this.parent.time=t},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(t){return this.parent.attachTimeline(t)}},DP=(t,e)=>{let n=Object.getOwnPropertyDescriptors(e);for(let i in n)n[i].enumerable=!1;Object.defineProperties(t,n)},ca=()=>{NP||(NP=!0,DP(Tl.prototype,Ck),DP(Ju.prototype,Rk),rh.retime=PP)}});function VS(t,e){if(t)return typeof t=="function"?Il()?Ko(t,e):"ease-out":Yo(t)?ls(t):Array.isArray(t)?t.map(n=>VS(n,e)||nh.easeOut):nh[t]}var OP=I(()=>{We();im();pp();nm();PS()});function ua(t){return typeof t=="function"&&"applyToOptions"in t}var sm=I(()=>{});function om(t,e,n,i=0,r=1,s){let o=typeof n=="function";if(!o&&!i)return 0;let a=(s||zS(t)).indexOf(e),l=t.size;return o?n(a,l):r===1?a*i:(l-1-a)*i}var zS,GS=I(()=>{zS=t=>Array.from(t).sort((e,n)=>e.sortNodePosition(n))});function vn(t,e){return new am(t,e)}var UP,BP,Ol,am,ha=I(()=>{We();Di();yn();UP=30,BP=t=>!isNaN(parseFloat(t)),Ol={current:void 0},am=class{constructor(e,n={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=n.owner}setCurrent(e){this.current=e,this.updatedAt=it.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=BP(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,n){var i;return e==="change"?(this.addChangeSubscriber(n),()=>this.removeChangeSubscriber(n)):((i=this.events||(this.events={}))[e]||(i[e]=new fi)).add(n)}addChangeSubscriber(e){var n;let i=this.events;if(!(i!=null&&i.change)&&!this.changeSubscriber)this.changeSubscriber=e;else{let r=(n=this.events||(this.events={})).change||(n.change=new fi);this.changeSubscriber&&(r.add(this.changeSubscriber),this.changeSubscriber=void 0),r.add(e)}}removeChangeSubscriber(e){var n,i;this.changeSubscriber===e?this.changeSubscriber=void 0:(i=(n=this.events)==null?void 0:n.change)==null||i.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){Be.read(()=>{var e,n;!this.changeSubscriber&&!((n=(e=this.events)==null?void 0:e.change)!=null&&n.getSize())&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,n){this.passiveEffect=e,this.stopPassiveEffect=n}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=n=>this.updateAndNotify(n))):this.updateAndNotify(e)}setWithVelocity(e,n,i){this.set(n),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,n=!0){var i;n&&(this.updatedAt=it.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,(i=this.stopPassiveEffect)==null||i.call(this)}dirty(){var i,r;let{current:e,changeSubscriber:n}=this;n?n(e):(r=(i=this.events)==null?void 0:i.change)==null||r.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){var n;(n=this.dependents)==null||n.delete(e)}updateAndNotify(e){let n=it.now(),i=this.prev=this.current;if(this.updatedAt!==n&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=n,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=BP(e)),e!==i&&(this.dirty(),this.dependents))for(let r of this.dependents)r.dirty()}get(){var n,i,r;(n=Ol.current)==null||n.push(this);let e=(r=(i=this.animation)==null?void 0:i.liveValue)==null?void 0:r.call(i);return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=it.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>UP)return 0;let n=Math.min(this.updatedAt-this.prevUpdatedAt,UP),{current:i,prevFrameValue:r}=this;return u_(typeof i=="number"&&typeof r=="number"?i-r:parseFloat(i)-parseFloat(r),n)}start(e){return new Promise(n=>this.run(e,n))}run(e,n){var s,o;this.stop(),this.hasAnimated=!0;let i=!1,r;r=e(()=>{var a,l;i=!0,(l=(a=this.events)==null?void 0:a.animationComplete)==null||l.notify(),this.animation===r&&(this.animation=void 0),n==null||n()}),i||(this.animation=r),(o=(s=this.events)==null?void 0:s.animationStart)==null||o.notify()}stop(){var e,n;this.animation&&(this.animation.stop(),(n=(e=this.events)==null?void 0:e.animationCancel)==null||n.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){var e,n,i,r;(e=this.dependents)==null||e.clear(),(i=(n=this.events)==null?void 0:n.destroy)==null||i.notify(),this.clearListeners(),this.stop(),(r=this.stopPassiveEffect)==null||r.call(this)}}});var HS,kP=I(()=>{Er();HS=(t,e)=>e==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&(Dn.test(t)||t==="0")&&!t.startsWith("url("))});function Pk(t){let e=t[0];if(t.length===1)return!0;for(let n=0;n<t.length;n++)if(t[n]!==e)return!0}function VP(t,e,n,i){let r=t[0];if(r===null)return!1;if(e==="display"||e==="visibility")return!0;let s=t[t.length-1],o=HS(r,e),a=HS(s,e);return!o||!a?!1:Pk(t)||(n==="spring"||ua(n))&&i}var zP=I(()=>{sm();kP()});var Lk,Ik,Dk,Nk,GP,HP=I(()=>{qn();Lk={type:"spring",stiffness:500,damping:25,restSpeed:10},Ik=t=>({type:"spring",stiffness:550,damping:t===0?2*Math.sqrt(550):30,restSpeed:10}),Dk={type:"keyframes",duration:.8},Nk={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},GP=(t,{keyframes:e})=>e.length>2?Dk:Ot.has(t)?t.startsWith("scale")?Ik(e[1]):Lk:Nk});function lm(t,e){if(t!=null&&t.inherit&&e){let{inherit:n,...i}=t;return{...e,...i}}return t}var WS=I(()=>{});function Ul(t,e){var i,r;let n=(r=(i=t==null?void 0:t[e])!=null?i:t==null?void 0:t.default)!=null?r:t;return n!==t?lm(n,t):n}var cm=I(()=>{WS()});function WP(t){for(let e in t)if(!Fk.has(e))return!0;return!1}var Fk,XP=I(()=>{Fk=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"])});function XS(t){t.duration=0,t.type="keyframes"}var qP=I(()=>{});function YP(t){var e,n,i,r,s,o;(e=t.autoplay)!=null||(t.autoplay=!0),(n=t.delay)!=null||(t.delay=0),(i=t.type)!=null||(t.type="keyframes"),(r=t.repeat)!=null||(t.repeat=0),(s=t.repeatDelay)!=null||(t.repeatDelay=0),(o=t.repeatType)!=null||(t.repeatType="loop")}var $P=I(()=>{});function Ok(t,e){if(t===e)return!0;let n=0;for(let i in t){if(i!=="delay"&&i!=="times"&&!Uk(t[i],e[i]))return!1;n++}for(let i in e)n--;return n===0}function Bk(t,e,n,i){let r={ease:"easeOut",...e,name:t,element:i,hasOnUpdate:!!e.onUpdate};r.onUpdate=r.onComplete=r.velocity=void 0,WP(e)||Object.assign(r,GP(t,{keyframes:n})),r.duration&&(r.duration=Ft(r.duration)),r.repeatDelay&&(r.repeatDelay=Ft(r.repeatDelay));let s=r.type===!1||r.duration===0&&!r.repeatDelay,o=!!(rn.instantAnimations||rn.skipAnimations||i!=null&&i.shouldSkipAnimations||e.skipAnimations);return(s||o)&&XS(r),r.allowFlatten=!e.type&&!e.ease,YP(r),{transition:e,base:r,isInstant:s,isSkipped:o,isLong:n.length>2,target:n[1]}}function kk(t){if(!("ease"in t)){let{ease:e}=t.base;t.ease=rs(e)?e:ss(e)}return t.ease}function Vk(t,e,n,i,r){var a;let s=t.plans||(t.plans={}),o=s[e];return(!o||!Ok(o.transition,n)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||((a=o.base.element)==null?void 0:a.shouldSkipAnimations)!==(r==null?void 0:r.shouldSkipAnimations))&&(o=s[e]=Bk(e,n,i,r)),o}function jP(t,e){let{type:n,repeat:i=0,repeatType:r,pseudoElement:s}=t,{duration:o=300}=t;if(ua(n))Il()&&({duration:o,ease:e}=n.applyToOptions({...t}));else if(n!==Ni)return!1;let a=VS(e==="anticipate"||e==="backInOut"||e==="circInOut"?ss(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:i+1,direction:r==="reverse"?"alternate":"normal",pseudoElement:s},l?a:void 0]}function zk(t,e){let n=[...t];if(n[0]===null){let i=e.get();n[0]=i!=null?i:n[n.length-1],i===void 0&&e.set(n[0])}return Kp(n),n}function Gk(t,e){let{keyframes:n}=t,i=Math.abs(parseFloat(n[1])-parseFloat(n[0]))||100,r=[t.stiffness,t.damping,t.mass,t.duration,t.bounce,t.visualDuration,t.restDelta,t.restSpeed]+"",s=r+i;if(!e[s]){let o=Zo(t,i,di);e[s]={ease:o.ease,duration:Ft(o.duration),type:Ni,curve:r}}Object.assign(t,e[s])}function Hk(t,e,n,i,r){let{options:s}=t,o=(l,c)=>{var x;let{name:u,type:f,velocity:h,delay:p}=s,y=VP(l,u,f,h);if(y||((rn.instantAnimations||!p)&&t.update(gl(l,s,c)),l[0]=l[l.length-1],XS(s),s.repeat=0),s.finalKeyframe=c,s.keyframes=l,r&&y&&Gk(s,r),y&&!t.composition&&TP(s)){Ip(s,Ni);let{plan:m}=t,d=s.type===Ni?(x=m.waapi)!=null?x:m.waapi=jP(s,m.base.ease):jP(s,m.base.ease);if(t.isStopped||e.isStopped)return;if(d)try{return e.pool(t,n.owner.current,d)}catch{}}t.init()},a=i&&(i.KeyframeResolver||Rl);if(a){let l=new a(s.keyframes,o,s.name,n,i);t.resolver=l,l.scheduleResolve()}else o(zk(s.keyframes,n))}var Uk,Pr,Bl=I(()=>{We();Xp();w_();eh();xS();zP();HP();cm();XP();qP();$P();DS();im();sm();Y_();OP();Lp();Jo();mp();yn();Uk=(t,e)=>t===e||Array.isArray(t)&&Array.isArray(e)&&t.length===e.length&&t.every((n,i)=>n===e[i]);Pr=(t,e,n,i,r={},s,o,a,l)=>c=>{var C;let u=t||{},f=Ul(r,e)||{},h=Array.isArray(i)?i:[null,i],p=Vk(u,e,f,h,o),{base:y}=p,x=p.isSkipped?0:-((r.elapsed||0)-Ft(f.delay||r.delay||0));if(y.from!==void 0&&(h[0]=y.from),(p.isSkipped||p.isInstant&&!x)&&!l&&n.get()!==void 0){let A=gl(h,f);if(A!==void 0){Be.update(()=>{var P,N;n.set(A),(P=f.onUpdate)==null||P.call(f,A),c(),(N=f.onComplete)==null||N.call(f)});return}}let m="velocity"in f?f.velocity:n.getVelocity(),d=s==null?void 0:s(e,n,a),v=u.animation||(u.animation=new Tl(y.driver)),_=v.options;y.autoplay===!1&&(_.autoplay=!1),(C=_.startTime)!=null||(_.startTime=y.startTime);let S=l||y.isSync?void 0:o,T={...y,element:S,ease:d?y.ease:kk(p),keyframes:h,times:f.times,delay:x,velocity:m,motionValue:n},{type:w}=T,g=d&&(w==="spring"||w===di)&&!m&&(u.springs||(u.springs={})),M=v.add(T,n,p,c);return M.composition=d,Hk(M,v,n,S,g),t||v.start(),M}});function Xk(t){let e=Wk.exec(t);if(!e)return[,];let[,n,i,r]=e;return[`--${n!=null?n:i}`,r]}function sh(t,e,n=1){let[i,r]=Xk(t);if(!i)return;let s=window.getComputedStyle(e).getPropertyValue(i);if(s){let o=s.trim();return Ho(o)?parseFloat(o):o}return js(r)?sh(r,e,n+1):r}var Wk,qS=I(()=>{We();yl();Wk=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u});var KP,ZP=I(()=>{Bl();Fl();KP=(t,e,n,i,r,s)=>Pr(void 0,t,e,n,i,Nl,r,!1,s)});var kl,um=I(()=>{qn();kl=new Set(["width","height","top","left","right","bottom",...Xn])});function qk(t){let e=[{},{}];return t==null||t.values.forEach((n,i)=>{e[0][i]=n.get(),e[1][i]=n.getVelocity()}),e}function oh(t,e,n,i){let r=s=>typeof s=="function"?s(n!==void 0?n:t.custom,...qk(i)):s;return e=r(e),typeof e=="string"&&(e=t.variants&&t.variants[e]),r(e)}var YS=I(()=>{});function Lr(t,e,n){return oh(t.getProps(),e,n,t)}var hm,ah=I(()=>{YS();hm=(t,e)=>{var n;return e==="exit"?(n=t.presenceContext)==null?void 0:n.custom:void 0}});var JP,QP=I(()=>{JP=t=>Array.isArray(t)});function Yk(t,e,n){t.hasValue(e)?t.getValue(e).set(n):t.addValue(e,vn(n))}function $k(t){return JP(t)?t[t.length-1]||0:t}function fm(t,e){let n=Lr(t,e),{transitionEnd:i={},transition:r={},...s}=n||{};s={...s,...i};for(let o in s){let a=$k(s[o]);Yk(t,o,a)}}var $S=I(()=>{ha();ah();QP()});var ft,ir=I(()=>{ft=t=>!!(t&&t.getVelocity)});function eL(t){return!!(ft(t)&&t.add)}var tL=I(()=>{ir()});function lh(t,e){let n=t.getValue("willChange");if(eL(n))return n.add(e);if(!n&&rn.WillChange){let i=new rn.WillChange("auto");t.addValue("willChange",i),i.add(e)}}var jS=I(()=>{We();tL()});var ch,KS=I(()=>{ch="data-framer-appear-id"});function dm(t){return t.props[ch]}var ZS=I(()=>{KS()});function Kk({protectedKeys:t,needsAnimating:e},n){let i=n in t&&!e[n];return e[n]=!1,i}function pm(t,e,{delay:n=0,transitionOverride:i,type:r}={}){var m,d,v,_,S;let{transition:s,transitionEnd:o,...a}=e,l=t.getDefaultTransition();s=s?lm(s,l):l;let c=s==null?void 0:s.reduceMotion,u=s==null?void 0:s.skipAnimations;i&&(s=i);let f=[],h={},p={},y=r&&((m=t.animationState)==null?void 0:m.getState()[r]),x=s==null?void 0:s.path;x&&(x.animateValues?x.animateValues(T=>{var w;return t.getValue(T,(w=t.latestValues[T])!=null?w:0)},a,s,n,f):(d=x.animateVisualElement)==null||d.call(x,t,a,s,n,f));for(let T in a){let w=t.getValue(T,(v=t.latestValues[T])!=null?v:null),g=a[T];if(g===void 0||y&&Kk(y,T))continue;let M={delay:n,...Ul((y==null?void 0:y.out[T])||s,T)};u&&(M.skipAnimations=!0);let C=w.get();if(C!==void 0&&!w.isAnimating()&&!Array.isArray(g)&&g===C&&!M.velocity){Be.update(()=>w.set(g));continue}let A=!1;if(jk&&window.MotionHandoffAnimation){let L=dm(t);if(L){let B=window.MotionHandoffAnimation(L,T,Be);B!==null&&(M.startTime=B,A=!0)}}lh(t,T);let P=c!=null?c:t.shouldReduceMotion;w.run(Pr(A?p:h,T,w,g,P&&kl.has(T)?{type:!1}:M,Nl,t,!1,A));let N=w.animation;N&&f.push(N)}if((_=h.animation)==null||_.start(),(S=p.animation)==null||S.start(),o){let T=()=>Be.update(()=>fm(t,o));f.length?Promise.all(f).then(T):T()}return f}var jk,JS=I(()=>{cm();WS();um();$S();jS();ZS();Bl();Fl();yn();jk=typeof window!="undefined"});function mm(t,e,n={}){var l;let i=Lr(t,e,hm(t,n.type)),r=n.transitionOverride||((l=i==null?void 0:i.transition)!=null?l:t.getDefaultTransition()||{}),s=()=>Promise.all(i?pm(t,i,n):[]),o=(c=0)=>{let{variantChildren:u}=t,{delayChildren:f=0,staggerChildren:h,staggerDirection:p}=r,y=[],x=u&&(typeof f=="function"||h)&&zS(u);return u==null||u.forEach(m=>{m.notify("AnimationStart",e),y.push(mm(m,e,{...n,delay:c+(typeof f=="function"?0:f)+om(u,m,f,h,p,x||void 0)}).then(()=>m.notify("AnimationComplete",e)))}),Promise.all(y)},{when:a}=r;return a?a==="beforeChildren"?s().then(()=>o()):o().then(s):Promise.all([s(),o(n.delay)])}var nL=I(()=>{ah();GS();JS()});function QS(t,e,n={}){return t.notify("AnimationStart",e),(Array.isArray(e)?Promise.all(e.map(r=>mm(t,r,n))):typeof e=="string"?mm(t,e,n):Promise.all(pm(t,Lr(t,e,n.custom),n))).then(()=>{t.notify("AnimationComplete",e)})}var iL=I(()=>{ah();JS();nL()});var rL,sL=I(()=>{rL={test:t=>t==="auto",parse:t=>t}});var oL,aL=I(()=>{oL=t=>e=>e.test(t)});var Zk,eM,lL=I(()=>{sL();ea();Qi();aL();Zk=[_p,Ae,Hn,Ji,oR,sR,rL],eM=t=>Zk.find(oL(t))});function cL(t){return typeof t=="number"?t===0:t!==null?t==="none"||t==="0"||Xo(t):!0}var uL=I(()=>{We()});function hL(t,e,n){let i=0,r;for(;i<t.length&&!r;){let s=t[i];typeof s=="string"&&!Jk.has(s)&&V_(s)&&(r=t[i]),i++}if(r&&n)for(let s of e)t[s]!==r&&(t[s]=Cl(n,r))}var Jk,fL=I(()=>{Er();jp();Jk=new Set(["auto","none","0"])});var Vl,tM=I(()=>{um();lL();qS();yl();eh();uL();fL();SS();Vl=class extends Rl{constructor(e,n,i,r,s){super(e,n,i,r,s,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){var s;let{unresolvedKeyframes:e,element:n,motionValue:i}=this,r=(s=e[0])!=null?s:i==null?void 0:i.get();if(!(n!=null&&n.current)||r===void 0)return!1;for(let o=0;o<e.length;o++)if(xp(o?e[o]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:n,name:i}=this;if(!(n!=null&&n.current))return;super.readKeyframes();for(let u=0;u<e.length;u++){let f=e[u];if(typeof f=="string"&&(f=f.trim(),js(f))){let h=sh(f,n.current);h!==void 0&&(e[u]=h),u===e.length-1&&(this.finalKeyframe=f)}}if(this.resolveNoneKeyframes(),!kl.has(i)||e.length!==2)return;let[r,s]=e;if(typeof r=="number"&&typeof s=="number")return;let o=eM(r),a=eM(s),l=xp(r),c=xp(s);if(l!==c&&Zp[i]){this.needsMeasurement=!0;return}if(o!==a)if(_S(o)&&_S(a))for(let u=0;u<e.length;u++){let f=e[u];typeof f=="string"&&(e[u]=parseFloat(f))}else Zp[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:n}=this,i=[];for(let r=0;r<e.length;r++)(e[r]===null||cL(e[r]))&&i.push(r);i.length&&hL(e,i,n)}measure(){let{element:e,name:n}=this;return Zp[n](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){var s;let{element:e,unresolvedKeyframes:n,name:i}=this;if(!(e!=null&&e.current))return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),n[0]=this.measuredOrigin;let r=n[n.length-1];r!==void 0&&((s=this.motionValue)==null||s.jump(r,!1))}measureEndState(){var s;let{element:e,unresolvedKeyframes:n}=this;if(!(e!=null&&e.current))return;(s=this.motionValue)==null||s.jump(this.measuredOrigin,!1);let i=n.length-1,r=n[i];n[i]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}}});function nM(t,e){let n=t[t.length-1];for(let i=1;i<=e;i++){let r=Ii(0,e,i);t.push(et(n,1,r))}}var dL=I(()=>{We();ni()});function rM(t){gm(t),iM.unshift(t)}function gm(t){Li(iM,t)}function sM(t){return iM.find(e=>e.test(t))}function ym(t,e,n={},i,r){var p,y;ca();let s=[],{velocity:o,path:a}=n,l=r||{},c=(p=n.reduceMotion)!=null?p:i==null?void 0:i.shouldReduceMotion;a!=null&&a.animateValues&&i&&(e={...e},a.animateValues(t,e,n,0,s));let u=!1,f=(i==null?void 0:i.current)instanceof HTMLElement;if(f)for(let x in e)u||(u=Ot.has(x));for(let x in e){if(x==="transition"||x==="transitionEnd")continue;let m=e[x];if(m===void 0)continue;let d=t(x),v=d.get();if(v!==void 0&&!d.isAnimating()&&!Array.isArray(m)&&m===v&&!o){Be.update(()=>d.set(m));continue}d.run(Pr(l,x,d,m,c&&kl.has(x)?{type:!1}:n,Nl,i,u)),d.animation&&s.push(d.animation),f&&!(Ot.has(x)||Rr.has(x)||x.startsWith("origin")||x.startsWith("transition"))&&rS(i.current,d)}r||((y=l.animation)==null||y.start());let{transitionEnd:h}=e;if(h){let x=()=>Be.update(()=>{for(let m in h)t(m).set(h[m])});s.length?Promise.all(s).then(x):x()}return s}function pL(t,e,n,i,r){return ym(s=>{var a;let o=t.getValue(s);if(!o){let l=e[s],c=(a=Qk(l))!=null?a:t.readValue(s,l);o=t.getValue(s,c)}return o},e,n,i,r)}function Qk(t){let e=Array.isArray(t)?t[0]:void 0;return e===null?void 0:e}var iM,oM,aM=I(()=>{We();um();qn();Zu();Fl();Ll();rm();Bl();yn();iM=[];oM=(t,e,n,i,r,s)=>pL(t.node(e),n,i,r,s)});var to,uh=I(()=>{to=new WeakMap});function vm(t){return Wo(t)&&"offsetHeight"in t&&!("ownerSVGElement"in t)}var lM=I(()=>{We()});function cs(t){return Wo(t)&&"ownerSVGElement"in t}var hh=I(()=>{We()});function fa(t){var e;return(e=Yn.current)==null||e.add(t),t}var Yn,da,us=I(()=>{Yn={};da=t=>Yn.current?Yn.current.bind(t):t});function fh(t,e,n){var i,r;if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let s=e?e.current:((i=Yn.current)==null?void 0:i.root)||document,o=(r=n==null?void 0:n[t])!=null?r:s.querySelectorAll(t);return o?Array.from(o):[]}return Array.from(t).filter(s=>s!=null)}var cM=I(()=>{us()});var mL,pa,gL,Vt,zl=I(()=>{mL=()=>({translate:0,scale:1,origin:0,originPoint:0}),pa=()=>({x:mL(),y:mL()}),gL=()=>({min:0,max:0}),Vt=()=>({x:gL(),y:gL()})});function tV(t){let e=yL.get(t);if(!e){let n={nodes:[],flush:()=>{let{nodes:i}=n;n.nodes=[];for(let r=0;r<i.length;r++)i[r].flush();n.nodes.length&&t(n.flush)}};yL.set(t,e=n)}return e}var eV,yL,Gl,uM=I(()=>{yn();wr();zl();ha();eV={},yL=new Map;Gl=class{constructor(e=Be.render,n){this.step=e,this.isSync=n,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=tV(e)}set(e,n,i){this.unbind(e);let{latestValues:r,isSync:s,onChange:o}=this,a={render:i,value:n,onChange:void 0};if(this.bindings[e]=a,n){this.values.set(e,n);let l=n.get();l!==void 0&&(r[e]=l,i&&!this.isSilent&&this.schedule(i)),n.addChangeSubscriber(a.onChange=c=>{s&&Tt.isProcessing?i==null||i(c):(r[e]=c,o==null||o.call(this,e),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let n=this.bindings[e];if(!n)return;let{render:i}=n;if(this.stop(n),i)if(i.shared)this.schedule(i);else{let{pending:r}=this;for(let s=0;s<this.numPending;s++)r[s]===i&&(r[s]=r[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:n,stop:i}){n&&e.removeChangeSubscriber(n),i==null||i()}bindValue(e,n){this.bind?this.bind(this.current,this,e,n):this.set(e,n)}addValue(e,n){if(n===this.values.get(e))return;if(this.current)return this.bindValue(e,n);this.unbind(e),this.values.set(e,n);let i=n.get();i!==void 0&&(this.latestValues[e]=i)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,n){var r;let i=this.values.get(e);return!i&&n!==void 0&&(i=vn(n!=null?n:(r=this.getDefaultValue)==null?void 0:r.call(this,e),{owner:this}),this.addValue(e,i)),i}readValue(e,n){var i,r;return(r=this.latestValues[e])!=null?r:this.current&&((i=this.read)==null?void 0:i.call(this,this.current,e,n))}queue(e){let{pending:n,numPending:i}=this;for(let r=0;r<i;r++)if(n[r]===e)return;n[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:n}=this;this.numPending=0;for(let i=0;i<n;i++)e[i]()}queueAll(e){var r;let{bindings:n,latestValues:i}=this;for(let s in n){let o=(r=n[s])==null?void 0:r.render;o&&i[s]!==void 0&&(!e||e(s))&&this.queue(o)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return Vt()}getProps(){return eV}}});function Hl(t,{step:e,sync:n,nodes:i,...r}={}){let s=new WeakMap,o=c=>{let u=i==null?void 0:i.get(c);return(u==null?void 0:u.bind)===t?u:s.get(c)},a=c=>{let u=o(c);return u||(u=new Gl(e,n),u.current=c,u.bind=t,u.read=r.read,(i&&!i.has(c)?i:s).set(c,u)),u};return Object.assign((c,u)=>{let f=a(c),h=[];for(let p in u)h.push(t(c,f,p,u[p]));return()=>{for(let p of h)p()}},r,{get:(c,u)=>{var f;return(f=o(c))==null?void 0:f.getValue(u)},flush:c=>{var u;return(u=o(c))==null?void 0:u.flush()},state:o,node:a})}var xm=I(()=>{uM()});var dh,nV,_m,iV,Wl,no,rV,Sm,hM,ph,Mm,io=I(()=>{Ml();fp();Ll();Al();RS();uh();qn();lM();hh();th();Qi();Jp();xm();dp();dh=(t,e,n)=>{let i=t.shared||(t.shared={});return i[e]||(i[e]=Object.assign(n(),{shared:!0}))},nV=/^(c[xy]|r[xy]?)$/,_m=(t,e)=>eo(t.latestValues[e],Cr[e]||(nV.test(e)?Ae:void 0)),iV={},Wl=(t,e,n)=>{let i=dh(e,"transform",()=>{let o=[],a=h=>{var p,y;return(y=(p=e.values)==null?void 0:p.get(h))==null?void 0:y.isAnimating()},l=e.scheduleRender?void 0:o,{style:c}=t,u=t.ownerSVGElement!==void 0&&t.tagName!=="svg",f=()=>{var m,d,v;(m=br.get(t))==null||m.check();let{latestValues:h}=e;if(h.transform)return;let{transformTemplate:p}=e.getProps(),y=tm(h,p?{}:iV,p,l),x=y==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=x?"translateX(0px)":y,x&&((d=e.schedule)==null||d.call(e,f)),u&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=h.transformBox||((v=e.getProps().style)==null?void 0:v.transformBox)||"fill-box"))};return Object.assign(f,{keys:o})}),{keys:r}=i,s=n?Xn.indexOf(n):-1;if(s>=0&&!r.includes(n)){let o=r.length;for(;o&&Xn.indexOf(r[o-1])>s;)o--;r.splice(o,0,n)}return i},no=(t,e,n)=>Ot.has(n)?Wl(t,e,n):n.startsWith("origin")?dh(e,"origin",()=>()=>{var i,r,s;t.style.transformOrigin=`${(i=_m(e,"originX"))!=null?i:"50%"} ${(r=_m(e,"originY"))!=null?r:"50%"} ${(s=_m(e,"originZ"))!=null?s:0}`}):rV(t,e,n),rV=(t,e,n)=>{let i=Rr.has(n);return()=>{var r,s,o;if(!i){let a=(r=e.values)==null?void 0:r.get(n);a!=null&&a.isAnimating()&&((o=(s=Dp).mark)==null||o.call(s,t,a))}jo(t,n,_m(e,n))}},Sm=(t,e,n,i)=>e.set(n,i,no(t,e,n)),hM=t=>vm(t)||cs(t),ph=(t,e)=>{if(Ot.has(e))return $p(t,e);let n=getComputedStyle(t),i=$o(e)?n.getPropertyValue(e):n[e];return typeof i=="string"&&i.trim()||0},Mm=Hl(Sm,{nodes:to})});function mh(t){return t.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var fM=I(()=>{});var wm,dM=I(()=>{wm=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"]});function sV(t,e){if(!(e in t))return!1;let n=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t),e)||Object.getOwnPropertyDescriptor(t,e);return n&&typeof n.set=="function"}var pM,vL=I(()=>{fM();th();Jp();pM=(t,{latestValues:e},n,i=n)=>{let r=sV(t,i);!r&&(i.startsWith("data")||i.startsWith("aria"))&&(i=mh(i));let s=Cr[n]||Cr[i];return r?()=>{t[i]=eo(e[n],Cr[n])}:()=>{let o=eo(e[n],s);o==null?t.removeAttribute(i):t.setAttribute(i,String(o))}}});function xL(t){return t.replace(/^attr([A-Z])/,(e,n)=>n.toLowerCase())}var oV,mM,gM,Tm,yM,Em=I(()=>{fp();fM();uh();dM();qn();th();vL();io();xm();oV=t=>Ot.has(t)||t.startsWith("origin")||$o(t),mM=(t,e,n)=>{let{latestValues:i}=e;return n.startsWith("path")&&!Ot.has(n)?n==="pathOffset"?()=>{t.setAttribute("pathLength","1"),t.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:dh(e,"dash",()=>()=>{let{pathLength:r=1,pathSpacing:s}=i;t.setAttribute("pathLength","1"),t.setAttribute("stroke-dasharray",`${r} ${s!=null?s:1-Number(r)}`)}):n.startsWith("attr")?pM(t,e,n,xL(n)):n==="d"?()=>{var s;let r=(s=i.d)==null?void 0:s.replace(/path\(|["')]/g,"");r===void 0?t.removeAttribute(n):t.setAttribute(n,r)}:(oV(n)||n in t.style&&!(n==="offset"&&t.tagName==="stop")?no:pM)(t,e,n)},gM=(t,e,n,i)=>e.set(n,i,mM(t,e,n)),Tm=(t,e)=>{var n,i,r;return Ot.has(e)?((n=Cr[e])==null?void 0:n.default)||0:$o(e)||wm.includes(e)?ph(t,e)||t.getAttribute(mh(e))||0:(e=xL(e),(r=(i=t.getAttribute(mh(e)))!=null?i:t.getAttribute(e))!=null?r:void 0)},yM=Hl(gM,{nodes:to})});function bm({top:t,left:e,right:n,bottom:i}){return{x:{min:e,max:n},y:{min:t,max:i}}}function _L({x:t,y:e}){return{top:e.min,right:t.max,bottom:e.max,left:t.min}}function SL(t,e){if(!e)return t;let n=e({x:t.left,y:t.top}),i=e({x:t.right,y:t.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}var vM=I(()=>{});function Xl(t,e){return bm(SL(t.getBoundingClientRect(),e))}var Am=I(()=>{vM()});function cV(){return Xl(this.current)}function ML(t){let e=lV[cs(t)?1:0],n=to.get(t)||e.node(t);return n.KeyframeResolver||(n.KeyframeResolver=Vl,n.measureViewportBox=cV,n.read||(n.read=e.read)),n}function xM(t,e,n,i=ML(t),r){var s;return(s=Yn.current)==null||s.track(t),ym(o=>i.getValue(o,null),e,n,i,r)}var aV,lV,wL=I(()=>{io();Em();Am();uh();hh();us();tM();aM();aV=()=>(Object.assign(Mm,{test:hM,read:ph}),Object.assign(yM,{test:cs,read:Tm}),[Mm,yM]),lV=aV()});var _M,TL=I(()=>{We();xm();_M=Hl((t,e,n,i)=>e.set(n,i,(r=i.get())=>{t[n]=r}),{test:t=>Wo(t),read:(t,e)=>{let n=t[e];return typeof n=="string"||typeof n=="number"?n:void 0},sync:!0})});var uV,ma,Cm=I(()=>{P_();uV=vp(queueMicrotask,!1),ma=uV.schedule});function EL(){let t=it.now();Tt.delta=un(0,1e3/60,t-Tt.timestamp),Tt.timestamp=t,Tt.isProcessing=!0,Bu.update.process(Tt),Bu.preRender.process(Tt),Bu.render.process(Tt),Tt.isProcessing=!1}var bL=I(()=>{We();yn();wr();Di()});var hs,SM=I(()=>{hs={}});var gh,AL=I(()=>{gh={value:null,addProjectionMetrics:null,countProjection:void 0}});function CL(t,e){let n=it.now();t=da(t);let i=({timestamp:r})=>{let s=r-n;s>=e&&(Qt(i),t(s-e))};return Be.setup(i,!0),fa(()=>Qt(i))}var RL=I(()=>{Di();us();yn()});function PL(t){return t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"current")}var LL=I(()=>{});function IL(t){return cs(t)&&t.tagName==="svg"}var DL=I(()=>{hh()});function ga(t){return ft(t)?t.get():t}var MM=I(()=>{ir()});var yh,wM=I(()=>{yh=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"]});var TM,NL=I(()=>{TM=t=>typeof t=="number"?t:parseFloat(t)});function EM(t){return t===void 0||t===1}function vh({scale:t,scaleX:e,scaleY:n}){return!EM(t)||!EM(e)||!EM(n)}function Ir(t){return vh(t)||Rm(t)||bM(t)}function bM(t){return t.z||t.rotate||t.rotateX||t.rotateY||t.rotateZ||t.skewX||t.skewY}function Rm(t){return FL(t.x)||FL(t.y)}function FL(t){return t&&t!=="0%"}var ro,xh=I(()=>{ro=["rotate","rotateX","rotateY","rotateZ","skewX","skewY"]});function BL(t,e,n,i,r,s){var o,a,l,c;r?(t.opacity=et(0,(o=n.opacity)!=null?o:1,hV(i)),t.opacityExit=et((a=e.opacity)!=null?a:1,0,fV(i))):s&&(t.opacity=et((l=e.opacity)!=null?l:1,(c=n.opacity)!=null?c:1,i));for(let u=0;u<yh.length;u++){let f=yh[u],h=UL(e,f),p=UL(n,f);if(h===void 0&&p===void 0)continue;h||(h=0),p||(p=0),h===0||p===0||OL(h)===OL(p)?(t[f]=Math.max(et(TM(h),TM(p),i),0),(Hn.test(p)||Hn.test(h))&&(t[f]+="%")):t[f]=p}for(let u=0;u<ro.length;u++){let f=ro[u];(e[f]||n[f])&&(t[f]=et(e[f]||0,n[f]||0,i))}}function UL(t,e){return t[e]!==void 0?t[e]:t.borderRadius}function kL(t,e,n){return i=>i<t?0:i>e?1:n(Ii(t,e,i))}var OL,hV,fV,VL=I(()=>{ni();Qi();We();wM();NL();xh();OL=t=>typeof t=="number"||Ae.test(t);hV=kL(0,.5,Fu),fV=kL(.5,.95,Pt)});var zL,GL,HL=I(()=>{We();Jo();zL=(t,e,{x:n,y:i})=>{let r=t*t+e*e;return r<1?0:-1e3*(n*t+i*e)/r},GL=(t,e=300)=>{let n=un(.25,2,e/300),{stiffness:i,damping:r}=gp({...t,duration:t.duration&&Ft(t.duration)});return{...t,stiffness:i,damping:r*Math.sqrt(n),mass:n}}});function Pm(t,e){t.min=e.min,t.max=e.max}function Fi(t,e){Pm(t.x,e.x),Pm(t.y,e.y)}function AM(t,e){t.translate=e.translate,t.scale=e.scale,t.originPoint=e.originPoint,t.origin=e.origin}var WL=I(()=>{});function _h(t,e,n){let i=t-n,r=e*i;return n+r}function XL(t,e,n,i,r){return r!==void 0&&(t=_h(t,r,i)),_h(t,n,i)+e}function CM(t,e=0,n=1,i,r){t.min=XL(t.min,e,n,i,r),t.max=XL(t.max,e,n,i,r)}function RM(t,{x:e,y:n}){CM(t.x,e.translate,e.scale,e.originPoint),CM(t.y,n.translate,n.scale,n.originPoint)}function KL(t,e,n,i=!1){var a,l,c,u;let r=n.length;if(!r)return;e.x=e.y=1;let s,o;for(let f=0;f<r;f++)s=n[f],o=s.projectionDelta,((l=(a=s.options.visualElement)==null?void 0:a.props.style)==null?void 0:l.display)!=="contents"&&(i===!0&&s.options.layoutScroll&&s.scroll&&s!==s.root&&(pi(t.x,-s.scroll.offset.x),pi(t.y,-s.scroll.offset.y)),o&&(e.x*=o.x.scale,e.y*=o.y.scale,RM(t,o)),i&&(((c=i.path)==null?void 0:c[f])||i)!==s&&Ir(s.latestValues)&&Sh(t,s.latestValues,(u=s.layout)==null?void 0:u.layoutBox));e.x<YL&&e.x>qL&&(e.x=1),e.y<YL&&e.y>qL&&(e.y=1)}function pi(t,e){t.min+=e,t.max+=e}function $L(t,e,n,i,r=.5){let s=et(t.min,t.max,r);CM(t,e,n,s,i)}function jL(t,e){return typeof t=="string"?parseFloat(t)/100*(e.max-e.min):t}function Sh(t,e,n){let i=n!=null?n:t;$L(t.x,jL(e.x,i.x),e.scaleX,e.scale,e.originX),$L(t.y,jL(e.y,i.y),e.scaleY,e.scale,e.originY)}var qL,YL,Lm=I(()=>{ni();xh();qL=.999999999999,YL=1.0000000000001});function sn(t){return t.max-t.min}function nI(t,e,n){return Math.abs(t-e)<=n}function ZL(t,e,n,i=.5){t.origin=i,t.originPoint=et(e.min,e.max,t.origin),t.scale=sn(n)/sn(e),t.translate=et(n.min,n.max,t.origin)-t.originPoint,(t.scale>=dV&&t.scale<=pV||isNaN(t.scale))&&(t.scale=1),(t.translate>=mV&&t.translate<=gV||isNaN(t.translate))&&(t.translate=0)}function Mh(t,e,n,i){ZL(t.x,e.x,n.x,i==null?void 0:i.originX),ZL(t.y,e.y,n.y,i==null?void 0:i.originY)}function JL(t,e,n,i=0){let r=i?et(n.min,n.max,i):n.min;t.min=r+e.min,t.max=t.min+sn(e)}function iI(t,e,n,i){JL(t.x,e.x,n.x,i==null?void 0:i.x),JL(t.y,e.y,n.y,i==null?void 0:i.y)}function QL(t,e,n,i=0){let r=i?et(n.min,n.max,i):n.min;t.min=e.min-r,t.max=t.min+sn(e)}function wh(t,e,n,i){QL(t.x,e.x,n.x,i==null?void 0:i.x),QL(t.y,e.y,n.y,i==null?void 0:i.y)}var eI,dV,pV,tI,mV,gV,Th=I(()=>{ni();eI=1e-4,dV=1-eI,pV=1+eI,tI=.01,mV=0-tI,gV=0+tI});function rI(t,e,n,i,r){return t-=e,t=_h(t,1/n,i),r!==void 0&&(t=_h(t,1/r,i)),t}function yV(t,e=0,n=1,i=.5,r,s=t,o=t){if(Hn.test(e)&&(e=parseFloat(e),e=et(o.min,o.max,e/100)-o.min),typeof e!="number")return;let a=et(s.min,s.max,i);t===s&&(a-=e),t.min=rI(t.min,e,n,a,r),t.max=rI(t.max,e,n,a,r)}function sI(t,e,[n,i,r],s,o){yV(t,e[n],e[i],e[r],e.scale,s,o)}function PM(t,e,n,i){sI(t.x,e,vV,n==null?void 0:n.x,i==null?void 0:i.x),sI(t.y,e,xV,n==null?void 0:n.y,i==null?void 0:i.y)}var vV,xV,oI=I(()=>{ni();Qi();Lm();vV=["x","scaleX","originX"],xV=["y","scaleY","originY"]});function lI(t,e){t.min=e(t.min),t.max=e(t.max)}function Im(t){ql!=null||(ql=aI("applewebkit/")&&!aI("chrome/")?Math.round:Pt),lI(t.x,ql),lI(t.y,ql)}var aI,ql,LM=I(()=>{We();aI=t=>typeof navigator!="undefined"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(t)});function cI(t){return t.translate===0&&t.scale===1}function Dm(t){return cI(t.x)&&cI(t.y)}function uI(t,e){return t.min===e.min&&t.max===e.max}function fI(t,e){return uI(t.x,e.x)&&uI(t.y,e.y)}function hI(t,e){return Math.round(t.min)===Math.round(e.min)&&Math.round(t.max)===Math.round(e.max)}function IM(t,e){return hI(t.x,e.x)&&hI(t.y,e.y)}function DM(t){return sn(t.x)/sn(t.y)}function NM(t,e){return t.translate===e.translate&&t.scale===e.scale&&t.originPoint===e.originPoint}var dI=I(()=>{Th()});var Nm,pI=I(()=>{We();Nm=class{constructor(){this.members=[]}add(e){Iu(this.members,e);for(let n=this.members.length-1;n>=0;n--){let i=this.members[n];if(i===e||i===this.lead||i===this.prevLead)continue;let r=i.instance;(!r||r.isConnected===!1)&&!i.snapshot&&(Li(this.members,i),i.unmount())}e.scheduleRender()}remove(e){if(Li(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(e){var n;for(let i=this.members.indexOf(e)-1;i>=0;i--){let r=this.members[i];if(r.isPresent!==!1&&((n=r.instance)==null?void 0:n.isConnected)!==!1)return this.promote(r),!0}return!1}promote(e,n){var r;let i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.updateSnapshot(),e.scheduleRender();let{layoutDependency:s}=i.options,{layoutDependency:o}=e.options;(s===void 0||s!==o)&&(e.resumeFrom=i,n&&(i.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),(r=e.root)!=null&&r.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{var n,i,r,s,o;(i=(n=e.options).onExitComplete)==null||i.call(n),(o=(r=e.resumingFrom)==null?void 0:(s=r.options).onExitComplete)==null||o.call(s)})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){var e;(e=this.lead)!=null&&e.snapshot&&(this.lead.snapshot=void 0)}}});function mI(t,e){return e.max===e.min?0:t/(e.max-e.min)*100}var Yl,gI=I(()=>{Qi();Yl={correct:(t,e)=>{if(!e.target)return t;if(typeof t=="string")if(Ae.test(t))t=parseFloat(t);else return t;let n=mI(t,e.target.x),i=mI(t,e.target.y);return`${n}% ${i}%`}}});var yI,FM,vI,xI,_I=I(()=>{Er();ni();xI={correct:(t,{treeScale:e,projectionDelta:n})=>{if(t!==yI){let c=Js(t);yI=t,FM=c.values,vI=xl(c)}if(FM.length>5)return t;let i=FM.slice(),r=vI,s=typeof i[0]!="number"?1:0,o=n.x.scale*e.x,a=n.y.scale*e.y;i[0+s]/=o,i[1+s]/=a;let l=et(o,a,.5);return typeof i[2+s]=="number"&&(i[2+s]/=l),typeof i[3+s]=="number"&&(i[3+s]/=l),r(i)}}});var SI,MI=I(()=>{wM();gI();_I();SI={borderRadius:Object.assign({},Yl,{applyTo:yh.slice()}),borderTopLeftRadius:Yl,borderTopRightRadius:Yl,borderBottomLeftRadius:Yl,borderBottomRightRadius:Yl,boxShadow:xI}});function wI(t,e,n){let i="",r=t.x.translate/e.x,s=t.y.translate/e.y,o=(n==null?void 0:n.z)||0;o?i=`translate3d(${r}px, ${s}px, ${o}px) `:(r||s)&&(i=`translate(${r}px, ${s}px) `);let a="";if(n){let{transformPerspective:l}=n;l&&(i=`perspective(${l}px) ${i}`);for(let c=0;c<ro.length;c++){let u=ro[c],f=n[u];f&&(a+=`${u}(${f}deg) `),!c&&n.pathRotation&&(a+=`rotate(${n.pathRotation}deg) `)}}if(a){(e.x!==1||e.y!==1)&&(i+=`scale(${1/e.x}, ${1/e.y}) `),i+=a;let l=t.x.scale*e.x,c=t.y.scale*e.y;(l!==1||c!==1)&&(i+=`scale(${l}, ${c})`)}else t.x.scale!==1||t.y.scale!==1?i+=`scale(${t.x.scale}, ${t.y.scale})`:!i&&(e.x!==1||e.y!==1)&&(i="scale(1, 1)");return i||"none"}var TI=I(()=>{xh()});function Oi(t){return[t("x"),t("y")]}var OM=I(()=>{});var EI,bI=I(()=>{EI=(t,e)=>t.depth-e.depth});var Fm,AI=I(()=>{bI();Fm=class{constructor(){this.children=new Set}add(e){this.children.add(e),this.sorted=void 0}remove(e){this.children.delete(e)&&(this.sorted=void 0)}forEach(e){let{children:n}=this,i=this.sorted||(this.sorted=[...n].sort(EI));for(let r=0;r<i.length;r++){let s=i[r];(i===this.sorted||n.has(s))&&e(s)}}}});var ya,UM=I(()=>{ya={hasAnimatedSinceResize:!0,hasEverUpdated:!1}});function OI(t){if(t.hasCheckedOptimisedAppear=!0,t.root===t)return;let{visualElement:e}=t.options;if(!e)return;let n=dm(e);if(window.MotionHasOptimisedAnimation(n,"transform")){let{layout:r,layoutId:s}=t.options;window.MotionCancelOptimisedAnimation(n,"transform",Be,!(r||s))}let{parent:i}=t;i&&!i.hasCheckedOptimisedAppear&&OI(i)}function UI(t){var e;if(t)return t.options.allowProjection!==!1&&!((e=t.projection)!=null&&e.isMeasureOnly)?t.projection:UI(t.parent)}function km({attachResizeListener:t,defaultParent:e,measureScroll:n,checkIsScrollRoot:i,resetTransform:r}){return Object.assign(hs,{...SI,...hs}),class{static create(o,a,l){var S,T;let c=o.projection;if(c&&!c.isMeasureOnly)return;let{layoutId:u,layout:f,drag:h,dragConstraints:p,layoutScroll:y,layoutRoot:x,layoutAnchor:m,layoutCrossfade:d}=a,v=o.projection=new this(o.latestValues,a["data-framer-portal-id"]?void 0:UI(o.parent));v.setOptions({layoutId:u,layout:f,alwaysMeasureLayout:!!h||p&&PL(p),visualElement:o,animationType:typeof f=="string"?f:"both",initialPromotionConfig:l,crossfade:d,layoutScroll:y,layoutRoot:x,layoutAnchor:m}),c!=null&&c.isMeasureOnly&&((S=c.upgrade)==null||S.call(c,[v])),o.current&&!v.instance&&v.mount(o.current);let _=(T=v.getStack())==null?void 0:T.lead;_&&!v.root.isUpdateBlocked()&&(_.willUpdate(),_.scheduleCheckAfterUnmount())}constructor(o={},a=e==null?void 0:e()){this.id=EV++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{var l,c,u;if(this.projectionUpdateScheduled=!1,this.nodes.forEach(CV),this.nodes.forEach(UV),this.nodes.forEach(BV),this.nodes.forEach(RV),BM=iS,this.nodes.forEach(wV),Om.length){let{x:f,y:h}=((l=this.scroll)==null?void 0:l.offset)||{x:0,y:0},{innerWidth:p,innerHeight:y}=window,x=Om.filter(m=>m.hasLayer=TV(m,f,h,p,y));BM+x.length>SV()&&x.forEach(m=>m.hasLayer=!1),Om.length=0}(u=(c=gh).countProjection)==null||u.call(c)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.written={},this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.stacksChanged=0,this.latestValues=o,this.root=a?a.root||a:this,this.path=a?[...a.path,a]:[],this.parent=a,this.depth=a?a.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new Fm)}addEventListener(o,a){return this.eventHandlers.has(o)||this.eventHandlers.set(o,new fi),this.eventHandlers.get(o).add(a)}notifyListeners(o,...a){var l;(l=this.eventHandlers.get(o))==null||l.notify(...a)}hasListeners(o){return this.eventHandlers.has(o)}mount(o){var u;if(this.instance)return;this.isSVG=cs(o)&&!IL(o),this.instance=o,this.written={};let{layoutId:a,layout:l,visualElement:c}=this.options;if(c&&!c.current&&c.mount(o),this.inTree?this.root.nodes.add(this):Um(this),(u=this.parent)==null||u.children.add(this),this.root.hasTreeAnimated&&(l||a)&&(this.isLayoutDirty=!0),t){let f,h=0,p=()=>this.root.updateBlockedByResize=!1;Be.read(()=>{h=window.innerWidth}),t(o,()=>{let y=window.innerWidth;y!==h&&(h=y,this.root.updateBlockedByResize=!0,f==null||f(),f=CL(p,250),ya.hasAnimatedSinceResize&&(ya.hasAnimatedSinceResize=!1,this.nodes.forEach(DI)))})}a&&this.root.registerSharedNode(a,this),this.addLayoutListener()}addLayoutListener(){let{layoutId:o,layout:a,visualElement:l,animate:c}=this.options;!this.instance||this.hasLayoutListener||c===!1||!l||!(o||a)||(this.hasLayoutListener=!0,this.addEventListener("didUpdate",({delta:u,hasLayoutChanged:f,hasRelativeLayoutChanged:h,layout:p})=>{var _,S;if(this.isAnimationBlocked){this.target=void 0,this.relativeTarget=void 0;return}let y=this.options.transition||l.getDefaultTransition()||YV,{onLayoutAnimationStart:x,onLayoutAnimationComplete:m}=l.getProps(),d=!this.targetLayout||!IM(this.targetLayout,p),v=!f&&h;if(this.options.layoutRoot||this.resumeFrom||v||f&&(d||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let T={...Ul(y,"layout"),onPlay:x,onComplete:m};(l.shouldReduceMotion||this.options.layoutRoot)&&(T.delay=0,T.type=!1),this.startAnimation(T),this.setAnimationOrigin(u,v,T.path)}else f||DI(this),this.isLead()&&((S=(_=this.options).onExitComplete)==null||S.call(_));this.targetLayout=p}))}unmount(){var o,a;this.options.layoutId&&this.willUpdate(!0,!0),this.root.nodes.remove(this),(o=this.getStack())==null||o.remove(this),(a=this.parent)==null||a.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),this.hasLayoutListener=!1,Qt(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}startUpdate(o){var a,l;this.isUpdateBlocked()||(this.isUpdating=!0,this.pageBoxes=new Map,(a=this.nodes)==null||a.forEach(kV),this.animationId++,o||((l=this.nodes)==null||l.forEach(DV)))}getTransformTemplate(){let{visualElement:o}=this.options;return o==null?void 0:o.getProps().transformTemplate}willUpdate(o=!0,a){var f,h;if(this.root.hasTreeAnimated=!0,Um(this,!0),this.root.isUpdateBlocked()){(h=(f=this.options).onExitComplete)==null||h.call(f);return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&OI(this),!this.root.isUpdating&&this.root.startUpdate(a),a&&(this.root.pageBoxes=void 0),this.isLayoutDirty)return;Bm(this),this.isLayoutDirty=!0;for(let p=0;p<this.path.length;p++){let y=this.path[p];BI(y),y.options.layoutRoot&&y.willUpdate(!1),y.isAnimationBlocked&&(y.dragSnapshot||(y.dragSnapshot=y.measure()),this.dragAncestor=y)}let{layoutId:l,layout:c}=this.options;if(l===void 0&&!c)return;let u=this.getTransformTemplate();this.prevTransformTemplateValue=u?u(this.latestValues,""):void 0,this.updateSnapshot(),o&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.pageBoxes=void 0,this.isUpdateBlocked()){let a=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),a&&this.nodes.forEach(LV),this.nodes.forEach(LI);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(II);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(NV),this.nodes.forEach(FV),this.nodes.forEach(OV),this.pageBoxes=new Map,this.nodes.forEach(bV),this.pageBoxes=void 0,this.nodes.forEach(AV)):this.nodes.forEach(II),this.clearAllSnapshots(),EL()}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,ma.read(this.scheduleUpdate))}clearAllSnapshots(){this.pageBoxes=void 0,this.nodes.forEach(PV),this.sharedNodes.forEach((o,a)=>o.members.length?o.removeLeadSnapshot():this.sharedNodes.delete(a)&&this.stacksChanged++)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Be.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Be.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){var c,u;if(this.snapshot||!this.instance)return;let o=this.measure(),{x:a,y:l}=o.measuredBox;if(this.snapshot=sn(a)||sn(l)?o:void 0,this.snapshot){let{visualElement:f}=this.options,h=((c=this.currentAnimation)==null?void 0:c.state)==="running",p=h&&this.animationEdges;h&&this.relativeTarget&&(this.snapshot.relativeVelocity=((u=this.relativeVelocity)==null?void 0:u.slice())||[]);let y=this.motionValue,x=p&&(y.current-y.prevFrameValue)/(y.updatedAt-y.prevUpdatedAt)||0,m=[0,1,2,3,4,5].map(d=>{var v;return(d<4?p&&(this.edgeValues?this.edgeVelocity(d):-p[d]*x):(v=f==null?void 0:f.getValue(d<5?"x":"y"))==null?void 0:v.getVelocity())||0});m.some(Boolean)&&(this.snapshot.velocity=m)}}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();let o=this.layout;this.layout=this.measure(!1),this.layoutCorrected||(this.layoutCorrected=Vt()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);let{visualElement:a}=this.options;a==null||a.notify("LayoutMeasure",this.layout.layoutBox,o==null?void 0:o.layoutBox)}updateScroll(o="measure"){let{scroll:a,instance:l}=this,{animationId:c}=this.root;if(this.options.layoutScroll&&l&&!(a&&a.animationId===c&&a.phase===o)){let u=i(l);this.scroll={animationId:c,phase:o,isRoot:u,offset:n(l),wasRoot:a?a.isRoot:u}}}resetTransform(){if(!r)return;let o=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout;o&&Bm(this);let a=this.projectionDelta&&!Dm(this.projectionDelta),l=this.getTransformTemplate(),c=l?l(this.latestValues,""):void 0,u=c!==this.prevTransformTemplateValue;o&&this.instance&&(a||Ir(this.latestValues)||u)&&(r(this.instance,c),this.shouldResetTransform=!1,this.scheduleRender())}measure(o=!0){let a=this.measurePageBox(),l=this.removeElementScroll(a);return o&&(l=this.removeTransform(l)),Im(l),{animationId:this.root.animationId,measuredBox:a,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){var c;let{visualElement:o}=this.options;if(!o)return Vt();let a=o.measureViewportBox();if(!(((c=this.scroll)==null?void 0:c.wasRoot)||this.path.some($V))){let{scroll:u}=this.root;u&&(pi(a.x,u.offset.x),pi(a.y,u.offset.y))}return a}removeElementScroll(o){var l;let a=Vt();if(Fi(a,o),(l=this.scroll)!=null&&l.wasRoot)return a;for(let c=0;c<this.path.length;c++){let u=this.path[c],{scroll:f,options:h}=u;u!==this.root&&f&&h.layoutScroll&&(f.wasRoot&&Fi(a,o),pi(a.x,f.offset.x),pi(a.y,f.offset.y))}return a}applyTransform(o,a=!1,l,c,u=0){var h,p;let f=l||Vt();Fi(f,o);for(let y=u;y<this.path.length;y++){let x=this.path[y];!a&&x.options.layoutScroll&&x.scroll&&x!==x.root&&(pi(f.x,-x.scroll.offset.x),pi(f.y,-x.scroll.offset.y)),Ir(x.latestValues)&&Sh(f,x.latestValues,(h=x.layout)==null?void 0:h.layoutBox)}return!c&&Ir(this.latestValues)&&Sh(f,this.latestValues,(p=this.layout)==null?void 0:p.layoutBox),f}removeTransform(o){var l;let a=Vt();Fi(a,o);for(let c=0;c<this.path.length;c++){let u=this.path[c];if(!Ir(u.latestValues))continue;let f;if(u.instance){vh(u.latestValues)&&u.updateSnapshot();let{pageBoxes:h}=this.root;f=h==null?void 0:h.get(u),f||(f=Vt(),Fi(f,u.measurePageBox()),h==null||h.set(u,f))}PM(a,u.latestValues,(l=u.snapshot)==null?void 0:l.layoutBox,f)}return Ir(this.latestValues)&&PM(a,this.latestValues),a}setTargetDelta(o){this.targetDelta=o,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(o){this.options={...this.options,...o},this.addLayoutListener(),Um(this)}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){let{relativeParent:o}=this;o&&o.resolvedRelativeTargetAt!==Tt.timestamp&&o.resolveTargetDelta(!0)}resolveTargetDelta(o=!1){var p,y,x,m;let a=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=a.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=a.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=a.isSharedProjectionDirty);let l=!!this.resumingFrom||this!==a;if(!(o||l&&this.isSharedProjectionDirty||this.isProjectionDirty||(p=this.parent)!=null&&p.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:u,layoutId:f}=this.options;if(!this.layout||!(u||f))return;this.resolvedRelativeTargetAt=Tt.timestamp;let h=this.getClosestProjectingParent();!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&(h!=null&&h.layout)?this.createRelativeTarget(h,this.layout.layoutBox,h.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Vt(),this.targetWithTransforms=Vt()),this.relativeTarget&&this.relativeTargetOrigin&&((y=this.relativeParent)!=null&&y.target)?(this.forceRelativeParentToResolveTarget(),iI(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target,!0):Fi(this.target,this.layout.layoutBox),RM(this.target,this.targetDelta)):Fi(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&h&&(!h.resumingFrom==!this.resumingFrom||h.options.layoutRoot&&!h.resumingFrom)&&!h.options.layoutScroll&&h.target&&this.animationProgress!==1?this.createRelativeTarget(h,this.target,h.target):this.relativeParent=this.relativeTarget=void 0),(m=(x=gh).countProjection)==null||m.call(x,1))}getClosestProjectingParent(){if(!(!this.parent||vh(this.parent.latestValues)||Rm(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(o,a,l){this.relativeParent=o,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Vt(),this.relativeTargetOrigin=Vt(),wh(this.relativeTargetOrigin,a,l,this.options.layoutAnchor||void 0),Fi(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}prepareFlush(o){o.isProjectionPending&&(o.isProjectionPending=!1,o.isAllPending||o.queueAll(HV)),(o.numPending||o.isAllPending)&&(this.written={})}calcProjection(){var p,y,x,m;let o=this.getLead(),a=!!this.resumingFrom||this!==o;if(!(this.isProjectionDirty||(p=this.parent)!=null&&p.isProjectionDirty||a&&(this.isSharedProjectionDirty||this.isTransformDirty)||this.resolvedRelativeTargetAt===Tt.timestamp))return;let{layout:l,layoutId:c}=this.options;if(this.isTreeAnimating=!!((y=this.parent)!=null&&y.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(l||c))return;Fi(this.layoutCorrected,this.layout.layoutBox);let u=this.treeScale.x,f=this.treeScale.y;KL(this.layoutCorrected,this.treeScale,this.path,a&&(o.relativeTarget&&!o.relativeParent.resumingFrom?o.relativeParent:!0)),o.layout&&!o.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(o.target=o.layout.layoutBox,o.targetWithTransforms=Vt());let{target:h}=o;if(!h){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(AM(this.prevProjectionDelta.x,this.projectionDelta.x),AM(this.prevProjectionDelta.y,this.projectionDelta.y)),Mh(this.projectionDelta,this.layoutCorrected,h,this.latestValues),(this.treeScale.x!==u||this.treeScale.y!==f||!NM(this.projectionDelta.x,this.prevProjectionDelta.x)||!NM(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",h)),(m=(x=gh).countProjection)==null||m.call(x,2)}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(o=!0){var l;let a=this.options.visualElement;a!=null&&a.current&&(a.isProjectionPending=!0,a.requestFlush()),o&&((l=this.getStack())==null||l.scheduleRender()),this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=pa(),this.projectionDelta=pa(),this.projectionDeltaWithTransform=pa()}setAnimationOrigin(o,a=!1,l){var M,C,A;let c=this.snapshot,u=c?c.latestValues:{},f={...this.latestValues},h=pa();(M=this.relativeParent)!=null&&M.options.layoutRoot||(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!a;let p=Vt(),y=(c==null?void 0:c.source)!==((C=this.layout)==null?void 0:C.source),x=this.getStack(),m=!x||x.members.length<=1,d=y&&!m&&this.options.crossfade!==!1&&!this.path.some(qV);this.animationProgress=0;let v,_=l==null?void 0:l.interpolateProjection(o),S=(A=this.layout)==null?void 0:A.layoutBox,T=S&&[S.x.min,S.x.max,S.y.min,S.y.max].map((P,N)=>{let{translate:L,scale:B,originPoint:H}=o[N<2?"x":"y"];return(P-H)*(B-1)+L});T!=null&&T.every(isFinite)||(T=void 0),this.animationEdges=T,this.edgeValues=this.startVelocity=this.impulse=this.relativeVelocity=this.relativeStart=void 0;let w=c==null?void 0:c.velocity,g=(c==null?void 0:c.relativeVelocity)||w;if(g!=null&&g.slice(0,4).some(Boolean)&&this.getClosestProjectingParent()&&(this.relativeStart=g),w&&T){let P=w.slice(0,4).map((N,L)=>N+(y?w[4+(L>>1)]:0));P.some(Boolean)&&(this.startVelocity=_?zL(o.x.translate,o.y.translate,{x:(P[0]+P[1])/2,y:(P[2]+P[3])/2}):P)}this.mixTargetDelta=P=>{var H;let N=P/1e3,L=_==null?void 0:_(N),B=this.edgeValues;for(let $=0;$<2;$++){let V=$?"y":"x";B?VV(h[V],o[V],this.layout.layoutBox[V],B[$*2],B[$*2+1]):zV(h[V],o[V],N)}if(L&&(h.x.translate=L.x,h.y.translate=L.y),this.setTargetDelta(h),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&((H=this.relativeParent)!=null&&H.layout)){wh(p,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0);let $=this.relativeTargetOrigin,V=p;if(GV(this.relativeTarget,$,V,N),this.isSpringLayout){let te=this.relativeTarget,z=this.impulse||0,ne=this.relativeStart,re=it.now(),ae=(re-this.relativeTime)/1e3;this.relativeTime=re;let Pe=this.relativeVelocity||(this.relativeVelocity=[0,0,0,0]);for(let k=0;k<4;k++){let j=k<2?"x":"y",G=k&1?"max":"min";ne&&(te[j][G]+=ne[k]*z),v&&ae>0&&(Pe[k]=(te[j][G]-v[j][G])/ae)}}v&&fI(this.relativeTarget,v)&&(this.isProjectionDirty=!1),v||(v=Vt()),Fi(v,this.relativeTarget)}y&&(this.animationValues=f,BL(f,u,this.latestValues,N,d,m)),(L==null?void 0:L.rotate)!==void 0&&(this.animationValues||(this.animationValues=f),this.animationValues.pathRotation=L.rotate),this.animationValues&&this.scheduleRender(),this.animationProgress=N},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(o){var c,u,f;this.notifyListeners("animationStart");let a=this.isSpringLayout=o.type==="spring",{transition:l}=this.options;(c=this.currentAnimation)==null||c.stop(),(f=(u=this.resumingFrom)==null?void 0:u.currentAnimation)==null||f.stop(),this.resumingFrom&&(this.resumingFrom.edgeValues=void 0),this.pendingAnimation&&Qt(this.pendingAnimation),this.pendingAnimation=Be.update(()=>{var x;ya.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=vn(0)),this.motionValue.jump(0,!1);let h=this.startVelocity;this.startVelocity=void 0;let p=o,y=0;if(a){if(o.mass==="auto"){let d=(x=this.layout)==null?void 0:x.layoutBox;p=GL(o,d&&Math.sqrt(sn(d.x)*sn(d.y)))}let m=this.relativeStart;if((h||m)&&!o.repeat)if(typeof h=="number")y=h;else{let d=h&&this.animationEdges;p={...p,type:v=>{let _=[v.velocity,...h||[]].map((M,C)=>di({...v,keyframes:C?[d[C-1],0]:v.keyframes,velocity:M})),S=_.length;m&&_.push(di({...v,keyframes:[0,0],velocity:1e3,restDelta:.5,restSpeed:5}));let T=0,w=[],g={calculatedDuration:null,next:M=>{T=M;let C=_[0].next(M),A=C.done;for(let P=1;P<_.length;P++){let{value:N,done:L}=_[P].next(M);P<S?w[P-1]=N:this.impulse=N/1e3,A=A&&L}return d&&(this.edgeValues=w),C.done=A,C}};return g.calculatedDuration=$s(g),g.next(0),this.edgeVelocity=M=>_[M+1].velocity(T),g}}}}this.motionValue.run(Pr(WV(l),"",this.motionValue,[0,1e3],{...p,velocity:y,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),o.onUpdate&&o.onUpdate(m)},onComplete:()=>{o.onComplete&&o.onComplete(),this.completeAnimation()}})),this.currentAnimation=this.motionValue.animation,bR(this.currentAnimation,this),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){var o;this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0),(o=this.getStack())==null||o.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=this.edgeValues=this.edgeVelocity=this.impulse=void 0,this.notifyListeners("animationComplete")}finishAnimation(){var o;this.currentAnimation&&(this.edgeValues=this.impulse=void 0,(o=this.mixTargetDelta)==null||o.call(this,_V),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let o=this.getLead(),{targetWithTransforms:a,layout:l,latestValues:c}=o,{target:u}=o;if(!(!a||!u||!l)){if(this!==o&&this.layout&&kI(this.options.animationType,this.layout.layoutBox,l.layoutBox)){let{layoutBox:f}=this.layout,h=u;u=this.target||Vt(),FI(u.x,h.x,f.x),FI(u.y,h.y,f.y)}Fi(a,u),Sh(a,c),Mh(this.projectionDeltaWithTransform,this.layoutCorrected,a,c)}}registerSharedNode(o,a){this.sharedNodes.has(o)||(this.sharedNodes.set(o,new Nm),this.stacksChanged++),this.sharedNodes.get(o).add(a);let c=a.options.initialPromotionConfig;a.promote({transition:c==null?void 0:c.transition,preserveFollowOpacity:c!=null&&c.shouldPreserveFollowOpacity?c.shouldPreserveFollowOpacity(a):void 0})}isLead(){let o=this.getStack();return o?o.lead===this:!0}getLead(){var o;return((o=this.getStack())==null?void 0:o.lead)||this}getPrevLead(){var o;return(o=this.getStack())==null?void 0:o.prevLead}getStack(){let{layoutId:o}=this.options;if(!o)return;let{root:a}=this,l=a.stacksChanged+":"+o;return this.stackFor!==l&&(this.stack=a.sharedNodes.get(o),this.stackFor=l),this.stack}promote({needsReset:o,transition:a,preserveFollowOpacity:l}={}){var c;(c=this.getStack())==null||c.promote(this,l),o&&(this.projectionDelta=void 0,this.needsReset=!0),a&&this.setOptions({transition:a})}relegate(){var o;return((o=this.getStack())==null?void 0:o.relegate(this))||!1}resetSkewAndRotation(){let{visualElement:o}=this.options;if(!o)return;let{latestValues:a}=o;if(!bM(a))return;let l={};["z","skew","skewZ",...ro].forEach(c=>{a[c]&&(l[c]=a[c],o.setStaticValue(c,0),this.animationValues&&(this.animationValues[c]=0))}),o.render();for(let c in l)o.setStaticValue(c,l[c]),this.animationValues&&(this.animationValues[c]=l[c]);o.scheduleRender()}applyProjectionStyles(o,a){var v,_;if(!this.instance||this.isSVG)return;let{written:l}=this,c=(S,T)=>{l[S]!==T&&(o[S]=l[S]=T)},u=this.getLead(),f=S=>{(S||this.wroteLayer)&&!(a!=null&&a.willChange)&&!this.latestValues.willChange&&(this.wroteLayer=S,c("willChange",S?"transform":""))};if(!this.isVisible&&u!==this){c("visibility","hidden"),f();return}let h=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,c("visibility",""),c("opacity",""),c("pointerEvents",ga(a==null?void 0:a.pointerEvents)||""),o.transform=h?h(this.latestValues,""):"none",f();return}if(!this.projectionDelta||!this.layout||!u.target){(this.options.layoutId||this.needsShow)&&(this.needsShow=!1,c("visibility",""),c("opacity",this.latestValues.opacity!==void 0?this.latestValues.opacity:1),c("pointerEvents",ga(a==null?void 0:a.pointerEvents)||"")),this.hasProjected&&!Ir(this.latestValues)&&(o.transform=h?h({},""):"none",this.hasProjected=!1),f();return}c("visibility","");let p=u.animationValues||u.latestValues,y=u!==this||vh(this.latestValues)||Rm(this.latestValues)?(this.applyTransformsToTarget(),this.projectionDeltaWithTransform):this.projectionDelta,x=wI(y,this.treeScale,p);f(x!=="none"&&this.hasLayer),h&&(x=h(p,x)),o.transform=x;let{x:m,y:d}=this.projectionDelta;c("transformOrigin",`${m.origin*100}% ${d.origin*100}% 0`),c("opacity",u.animationValues?u===this?(_=(v=p.opacity)!=null?v:this.latestValues.opacity)!=null?_:1:this.preserveOpacity?this.latestValues.opacity:p.opacityExit:u===this?p.opacity!==void 0?p.opacity:"":p.opacityExit!==void 0?p.opacityExit:0);for(let S in hs){if(p[S]===void 0)continue;let{correct:T,applyTo:w,isCSSVariable:g}=hs[S],M=x==="none"?p[S]:T(p[S],u);if(w){let C=w.length;for(let A=0;A<C;A++)o[w[A]]=M}else g?o.setProperty(S,M):o[S]=M}this.options.layoutId&&c("pointerEvents",u===this?ga(a==null?void 0:a.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=this.dragSnapshot=this.dragAncestor=void 0}resetTree(){this.root.nodes.forEach(o=>{var a;return(a=o.currentAnimation)==null?void 0:a.stop()}),this.root.nodes.forEach(LI),this.root.sharedNodes.clear(),this.root.stacksChanged++}}}function Um(t,e){var i;let{options:n}=t;!t.inTree&&(e||n.layout||n.layoutId||n.alwaysMeasureLayout||!t.parent||(i=n.visualElement)!=null&&i.getProps().onBeforeLayoutMeasure)&&(t.inTree=!0,t.parent&&Um(t.parent,!0),t.instance&&(t.root.nodes.add(t),e&&t.root.isUpdating&&t.resetSkewAndRotation()))}function bV(t){t.updateLayout(),IV(t)}function AV(t){var n,i,r,s;let e=((n=t.resumeFrom)==null?void 0:n.snapshot)||t.snapshot;if(t.isLead()&&t.layout&&e&&t.hasListeners("didUpdate")){let{layoutBox:o,measuredBox:a}=t.layout,{animationType:l}=t.options,c=e.source!==t.layout.source,u=(d,v)=>{if(l==="size")Oi(_=>{let S=sn(d[_]);d[_].min=v[_].min,d[_].max=d[_].min+S});else if(l==="x"||l==="y"){let _=l==="x"?"y":"x";Pm(d[_],v[_])}else kI(l,e.layoutBox,o)&&Oi(_=>{let S=sn(v[_]);d[_].max=d[_].min+S,t.relativeTarget&&!t.currentAnimation&&(t.isProjectionDirty=!0,t.relativeTarget[_].max=t.relativeTarget[_].min+S)})},f=c?e.measuredBox:e.layoutBox;u(f,o);let h=pa();Mh(h,o,e.layoutBox);let p=pa();Mh(p,c?t.applyTransform(a,!0):o,f);let y=!Dm(h),x=!1,m=t.getClosestProjectingParent();if((!c||m!=null&&m.options.layoutRoot&&((i=t.resumeFrom)!=null&&i.path.includes(m)))&&m&&!m.resumeFrom){let{snapshot:d,layout:v}=m;if(d&&v){let _=t.options.layoutAnchor||void 0,S=Vt();wh(S,c?t.resumeFrom.applyTransform(e.layoutBox,!0,void 0,!0,m.depth+1):e.layoutBox,d.layoutBox,_);let T=Vt();wh(T,o,v.layoutBox,_),c&&u(S,T),IM(S,T)||(x=!0),m.options.layoutRoot&&(t.relativeTarget=T,t.relativeTargetOrigin=S,t.relativeParent=m)}}t.notifyListeners("didUpdate",{layout:o,snapshot:e,delta:p,layoutDelta:h,hasLayoutChanged:y,hasRelativeLayoutChanged:x})}else t.isLead()&&((s=(r=t.options).onExitComplete)==null||s.call(r));t.options.transition=void 0}function CV(t){var e,n;(n=(e=gh).countProjection)==null||n.call(e,0),t.parent&&(t.isProjecting()||(t.isProjectionDirty=t.parent.isProjectionDirty),t.isSharedProjectionDirty||(t.isSharedProjectionDirty=!!(t.isProjectionDirty||t.parent.isProjectionDirty||t.parent.isSharedProjectionDirty)),t.isTransformDirty||(t.isTransformDirty=t.parent.isTransformDirty))}function RV(t){t.isProjectionDirty=t.isSharedProjectionDirty=t.isTransformDirty=!1}function PV(t){t.clearSnapshot()}function LI(t){t.clearMeasurements()}function LV(t){t.isLayoutDirty=!0,t.updateLayout()}function II(t){t.isLayoutDirty=!1}function IV(t){let{snapshot:e,dragAncestor:n}=t,i=(n==null?void 0:n.isAnimationBlocked)&&n.layout;if(!e||!i||t.resumeFrom||t.isAnimationBlocked)return;let r=n.dragSnapshot;Oi(s=>pi(e.layoutBox[s],i.layoutBox[s].min-r.layoutBox[s].min))}function BI(t){t.shouldResetTransform=!0,Bm(t),(typeof t.latestValues.x=="string"||typeof t.latestValues.y=="string")&&(t.isLayoutDirty=!0),t.updateScroll("snapshot")}function DV(t){t.isAnimationBlocked&&t.layout&&(t.path.forEach(BI),Bm(t),t.dragSnapshot=t.measure())}function NV(t){t.isAnimationBlocked&&t.layout&&!t.isLayoutDirty&&(t.snapshot=t.dragSnapshot||t.layout,t.isLayoutDirty=!0)}function FV(t){var e;t.relativeTarget&&((e=t.relativeParent)!=null&&e.isLayoutDirty)&&(t.currentAnimation?t.isLayoutDirty=!0:(t.targetDelta=void 0,t.removeRelativeTarget()))}function OV(t){let{visualElement:e}=t.options;e!=null&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),t.resetTransform()}function DI(t){t.finishAnimation(),t.targetDelta=t.relativeTarget=t.target=void 0,t.isProjectionDirty=!0}function UV(t){t.resolveTargetDelta()}function BV(t){t.calcProjection()}function kV(t){t.resetSkewAndRotation()}function VV(t,e,n,i,r){let s=n.max-n.min,o=s?Math.max(0,(s+r-i)/s):1,a=t.originPoint=e.originPoint;t.origin=e.origin,t.scale=o,t.translate=n.min+i-(a+(n.min-a)*o)}function zV(t,e,n){t.translate=et(e.translate,0,n),t.scale=et(e.scale,1,n),t.origin=e.origin,t.originPoint=e.originPoint}function NI(t,e,n,i){t.min=et(e.min,n.min,i),t.max=et(e.max,n.max,i)}function GV(t,e,n,i){NI(t.x,e.x,n.x,i),NI(t.y,e.y,n.y,i)}function WV(t){$l||($l=new Map,Be.update(XV,!1,!0));let e=$l.get(t);return e||$l.set(t,e={}),e}function XV(){let t=$l;$l=void 0,t.forEach(e=>{var n;return(n=e.animation)==null?void 0:n.start()})}function qV(t){var e;return((e=t.animationValues)==null?void 0:e.opacityExit)!==void 0}function FI(t,e,n){t.max=sn(n)+(t.min=e.min)}function kI(t,e,n){return t==="position"||t==="preserve-aspect"&&!nI(DM(e),DM(n),.2)}function $V(t){var e;return t!==t.root&&((e=t.scroll)==null?void 0:e.wasRoot)}var _V,SV,BM,Om,MV,CI,wV,RI,PI,TV,EV,Bm,HV,$l,YV,kM=I(()=>{We();Bl();Jo();Uu();K_();ZS();cm();bL();Cm();Di();qn();SM();AL();RL();LL();hh();DL();ni();ha();MM();VL();HL();Zu();WL();Lm();Th();oI();LM();zl();dI();pI();MI();TI();OM();AI();xh();UM();Ml();yn();wr();_V=1e3,SV=()=>{var t;return(t=window.matchMedia)!=null&&t.call(window,"(pointer: coarse)").matches?100:300},BM=0,Om=[],MV=t=>{let{projectionDelta:e,treeScale:n}=t;if(e.x.scale*n.x!==1||e.y.scale*n.y!==1){let i=t.animationValues||t.latestValues;for(let r in hs)if(i[r]!==void 0)return!0}},CI=t=>MV(t)||LR(t.instance),wV=t=>{let{projectionDelta:e,treeScale:n}=t;(t.relativeTarget||t.targetDelta)&&t.layout&&e?t.hasLayer?CI(t)?t.hasLayer=!1:BM++:t.hasLayer===void 0&&(!Dm(e)||n.x!==1||n.y!==1)&&(CI(t)?t.hasLayer=!1:Om.push(t)):t.hasLayer=void 0},RI=t=>{var e;return!!((e=t.scroll)!=null&&e.wasRoot||t.options.layoutScroll||Ir(t.latestValues))},PI=(t,e,n,i)=>Math.max(t.max,e.max)>n-i&&Math.min(t.min,e.min)<n+i*2,TV=(t,e,n,i,r)=>!t.target||RI(t)||t.path.some((s,o)=>!!o&&RI(s))||PI(t.target.x,t.layout.layoutBox.x,e,i)&&PI(t.target.y,t.layout.layoutBox.y,n,r),EV=0,Bm=t=>{var e;return t.instance&&((e=br.get(t.instance))==null?void 0:e.demote())&&t.resetSkewAndRotation()};HV=t=>Ot.has(t)||!!hs[t]||/^(transform|origin|opacity|visibility|pointerEvents)/.test(t);YV={duration:.45,ease:[.4,0,.1,1]}});function mi(t,e,n,i={passive:!0}){return t.addEventListener(e,n,i),()=>t.removeEventListener(e,n,i)}var jl=I(()=>{});function Vm(t,e,n){let i=Xl(t,n),{scroll:r}=e;return r&&(pi(i.x,r.offset.x),pi(i.y,r.offset.y)),i}var zm,Gm=I(()=>{Lm();Am();zm=()=>{var t,e;return{x:document.documentElement.scrollLeft||((t=document.body)==null?void 0:t.scrollLeft)||0,y:document.documentElement.scrollTop||((e=document.body)==null?void 0:e.scrollTop)||0}}});var VI,zI=I(()=>{jl();Gm();kM();VI=km({attachResizeListener:(t,e)=>mi(t,"resize",e),measureScroll:()=>{let t=zm(),{body:e}=document,n=e&&getComputedStyle(e);if((n==null?void 0:n.position)==="fixed"){let{left:i,top:r}=e.getBoundingClientRect();t.x||(t.x=Math.max(0,parseFloat(n.marginLeft)-i)),t.y||(t.y=Math.max(0,parseFloat(n.marginTop)-r))}return t},checkIsScrollRoot:()=>!0})});var va,VM=I(()=>{va={current:void 0}});var zM,GI=I(()=>{kM();zI();VM();zM=km({measureScroll:t=>({x:t.scrollLeft,y:t.scrollTop}),defaultParent:()=>{if(!va.current){let t=new VI({});t.mount(window),t.setOptions({layoutScroll:!0}),va.current=t}return va.current},resetTransform:(t,e)=>{t.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:t=>window.getComputedStyle(t).position==="fixed"})});var Eh,Hm,GM=I(()=>{Eh={current:null},Hm={current:!1}});function HI(){if(Hm.current=!0,!!jV)if(window.matchMedia){let t=window.matchMedia("(prefers-reduced-motion)"),e=()=>Eh.current=t.matches;t.addEventListener("change",e),e()}else Eh.current=!1}var jV,WI=I(()=>{GM();jV=typeof window!="undefined"});function HM(t,e,n){let i={measure:new fi,didUpdate:new fi},r,s=[],o={instance:e,root:bh,path:[bh],options:{},isMeasureOnly:!0,setOptions:l=>{o.options={...o.options,...l},r==null||r.setOptions(l)},isProjecting:Pt,applyProjectionStyles:Pt,prepareFlush:Pt,removeElementScroll:l=>l,mount:l=>{o.instance=l},updateLayout:()=>{let{instance:l}=o;if(!l)return;let{style:c}=l,{transform:u}=c,{transformTemplate:f}=t.getProps();c.transform=f?f({},""):"none";let h=Vm(l,bh,t.getTransformPagePoint());c.transform=u,Im(h),o.layout={layoutBox:h},i.measure.notify()},addEventListener:(l,c)=>{var u;return r?r.addEventListener(l,c):((u=i[l])==null?void 0:u.add(c))||Pt},upgrade:([l,c])=>{n==null||n.delete(o),r=l,l.setOptions(o.options),o.isAnimationBlocked&&(l.isAnimationBlocked=!0),s=["measure","didUpdate"].map(u=>l.addEventListener(u,(...f)=>i[u].notify(...f))),c&&s.push(c)},unmount:()=>{o.instance=void 0}},a=()=>{n==null||n.delete(o),s.forEach(l=>l()),o.unmount(),t.projection===o&&(t.projection=void 0)};return t.projection=o,n==null||n.add(o),[o,a]}var bh,XI=I(()=>{We();LM();Gm();bh={updateScroll:()=>{bh.scroll||(bh.scroll={offset:zm()})}}});var rr,Ah=I(()=>{rr=t=>t.pointerType==="mouse"?typeof t.button!="number"||t.button<=0:t.isPrimary!==!1});function Kl(t){return{point:{x:t.pageX,y:t.pageY}}}var WM,Wm=I(()=>{Ah();WM=t=>e=>rr(e)&&t(e,Kl(e))});function fs(t,e,n,i){return mi(t,e,WM(n),i)}var Xm=I(()=>{jl();Wm()});function qm(t,e){return e?{point:e(t.point)}:t}function YI(t,e){return{x:t.x-e.x,y:t.y-e.y}}function qM({point:t},e){return{point:t,delta:YI(t,$I(e)),offset:YI(t,KV(e)),velocity:ZV(e,.1)}}function KV(t){return t[0]}function $I(t){return t[t.length-1]}function ZV(t,e){if(t.length<2)return{x:0,y:0};let n=t.length-1,i,r=$I(t);for(;n>=0&&(i=t[n],!(r.timestamp-i.timestamp>Ft(e)));)n--;i===t[0]&&t.length>2&&r.timestamp-i.timestamp>Ft(e)*2&&(i=t[1]);let s=Gn(r.timestamp-i.timestamp);if(s===0)return{x:0,y:0};let o={x:(r.x-i.x)/s,y:(r.y-i.y)/s};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}var qI,xa,XM,YM=I(()=>{jl();Xm();Wm();yn();Di();Ah();We();qI=new Set(["auto","scroll"]),xa=class{constructor(e,n,{transformPagePoint:i,contextWindow:r,dragSnapToOrigin:s=!1,distanceThreshold:o=3,element:a,immediate:l}={}){if(this.handlers={},this.scrollPositions=new Map,this.isOtherPointer=({pointerId:m})=>this.pointerId!=null&&m!=null&&m!==this.pointerId,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.hasPendingMove=!1,this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=qm(this.lastRawMoveEventInfo,this.transformPagePoint));let m=qM(this.lastMoveEventInfo,this.history),d=!!this.startEvent,{point:v,offset:_}=m;if(!d&&!(Math.sqrt(_.x**2+_.y**2)>=this.distanceThreshold))return;this.history.push({...v,timestamp:it.now()});let{onStart:S,onMove:T}=this.handlers;d||(S==null||S(this.lastMoveEvent,m),this.startEvent=this.lastMoveEvent),T==null||T(this.lastMoveEvent,m)},this.handlePointerMove=(m,d,v)=>{this.isOtherPointer(m)||(v&&m.preventDefault(),this.handleScroll(window),this.lastMoveEvent=m,this.lastRawMoveEventInfo=d,this.lastMoveEventInfo=qm(d,this.transformPagePoint),this.hasPendingMove=!0,Be.update(this.updatePoint,!0))},this.handlePointerUp=(m,d)=>{if(this.isOtherPointer(m))return;this.hasPendingMove&&this.updatePoint(),this.end();let{onEnd:v,onSessionEnd:_,resumeAnimation:S}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&(S==null||S()),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let T=qM(m.type==="pointercancel"?this.lastMoveEventInfo:qm(d,this.transformPagePoint),this.history);this.startEvent&&(v==null||v(m,T)),_==null||_(m,T)},!rr(e))return;this.pointerId=e.pointerId,this.dragSnapToOrigin=s,this.handlers=n,this.transformPagePoint=i,this.distanceThreshold=l?0:o;let c=r||window,u=Kl(e),f=qm(u,this.transformPagePoint),{point:h}=f;this.history=[{...h,timestamp:it.now()}];let{onSessionStart:p}=n;if(p&&p(e,qM(f,this.history)),a){let m=a.parentElement;for(;m;){let d=getComputedStyle(m);(qI.has(d.overflowX)||qI.has(d.overflowY))&&this.scrollPositions.set(m,XM(m)),m=m.parentElement}this.scrollPositions.set(window,XM(window)),this.removeScrollListeners=Mr(mi(window,"scroll",d=>this.handleScroll(d.target),{capture:!0}),mi(window,"scroll",()=>this.handleScroll(window),{}))}let y=e.pointerType==="mouse"&&this.scrollPositions.size>1,x={passive:!y,capture:!0};this.removeListeners=Mr(fs(c,"pointermove",(m,d)=>this.handlePointerMove(m,d,y),x),fs(c,"pointerup",this.handlePointerUp,x),fs(c,"pointercancel",this.handlePointerUp,x)),l&&(this.handlePointerMove(e,u),this.updatePoint())}handleScroll(e){let n=this.scrollPositions.get(e);if(!n)return;let i=e===window,r=XM(e),s={x:r.x-n.x,y:r.y-n.y};s.x===0&&s.y===0||(i?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=s.x,this.lastMoveEventInfo.point.y+=s.y):(this.history[0].x-=s.x,this.history[0].y-=s.y),this.scrollPositions.set(e,r),Be.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){var e,n;(e=this.removeListeners)==null||e.call(this),(n=this.removeScrollListeners)==null||n.call(this),this.scrollPositions.clear(),Qt(this.updatePoint)}},XM=t=>t===window?{x:window.scrollX,y:window.scrollY}:{x:t.scrollLeft,y:t.scrollTop}});function jI(t){return JV.has(t.tagName)||t.isContentEditable===!0}var JV,KI=I(()=>{JV=new Set(["INPUT","SELECT","TEXTAREA"])});var ZI,JI=I(()=>{ZI=new WeakMap});function Zl(){return Ui.x||Ui.y}var Ui,Ym=I(()=>{Ui={x:!1,y:!1}});function QI(t){return t==="x"||t==="y"?Ui[t]?null:(Ui[t]=!0,()=>{Ui[t]=!1}):Ui.x||Ui.y?null:(Ui.x=Ui.y=!0,()=>{Ui.x=Ui.y=!1})}var eD=I(()=>{Ym()});function rD(t,{min:e,max:n},i){return e!==void 0&&t<e?t=i?et(e,t,i.min):Math.max(t,e):n!==void 0&&t>n&&(t=i?et(n,t,i.max):Math.min(t,n)),t}function $M(t,e){let n={};return t!==void 0&&(n.min=t),e!==void 0&&(n.max=e),n}function tD(t,e){let n=e.min-t.min,i=e.max-t.max;return e.max-e.min<t.max-t.min&&([n,i]=[i,n]),{min:n,max:i}}function sD(t,e){return{x:tD(t.x,e.x),y:tD(t.y,e.y)}}function oD(t,e){let n=.5,i=sn(t),r=sn(e);return r>i?n=Ii(e.min,e.max-i,t.min):i>r&&(n=Ii(t.min,t.max-r,e.min)),un(0,1,n)}function aD(t=$m){return t===!1?t=0:t===!0&&(t=$m),{x:nD(t,"left","right"),y:nD(t,"top","bottom")}}function nD(t,e,n){return{min:iD(t,e),max:iD(t,n)}}function iD(t,e){return typeof t=="number"?t:t[e]||0}var $m,lD=I(()=>{Th();ni();We();$m=.35});function jM(t){let e="";for(let n of t.path){n.scroll=void 0,n.updateScroll();let{scroll:i}=n;n!==t.root&&i&&(e+=i.offset.x+","+i.offset.y+",")}return e}function jm(t){return!!t&&typeof t=="object"&&("current"in t||"nodeType"in t)}function QV(t,e,n){if(typeof ResizeObserver=="undefined")return Pt;let i=new Set([t,e]),r=new ResizeObserver(s=>s.forEach(({target:o})=>i.delete(o)||n()));return i.forEach(s=>r.observe(s)),fa(()=>r.disconnect())}function Jl(t,e,n){return(e===!0||e===t)&&(n===null||n===t)}var Km,cD,ez,uD=I(()=>{We();qS();yl();jl();Xm();yn();vM();Th();zl();OM();Gm();us();ni();Qi();jS();YM();KI();JI();eD();lD();Km=class{constructor(e,n,i=()=>e.getProps()){this.releaseAxis=n,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.elastic=Vt(),this.press=r=>{let s=this.visualElement.current,{drag:o,dragListener:a=!0}=this.getProps(),l=r.target,c=l!==s&&jI(l);o&&a&&!c&&this.start(r)},this.visualElement=e,this.readProps=i}start(e,n={}){var c,u;if(((c=this.visualElement.presenceContext)==null?void 0:c.isPresent)===!1)return;let i=f=>{n.snapToCursor&&this.snapToCursor(f),this.stopAnimation()},r=(f,h)=>{var v,_;let{drag:p,dragConstraints:y,dragPropagation:x,onDragStart:m}=this.getProps();if(p&&!x&&((v=this.openDragLock)==null||v.call(this),this.openDragLock=QI(p),!this.openDragLock))return;this.latestPointerEvent=f,this.latestPanInfo=h,this.isDragging=!0,this.currentDirection=null;let{projection:d}=this.visualElement;d!=null&&d.isMeasureOnly&&(jM(d),d.updateLayout()),this.resolveConstraints(),d&&(d.isAnimationBlocked=!0,d.target=void 0),Oi(S=>{var w;let T=this.getAxisMotionValue(S).get()||0;if(js(T)&&(T=sh(T,this.visualElement.current)||0),Ae.test(T))T=parseFloat(T);else if(Hn.test(T)){let g=(w=d==null?void 0:d.layout)==null?void 0:w.layoutBox[S];g&&(T=sn(g)*(parseFloat(T)/100))}this.originPoint[S]=T}),this.point=typeof y=="function"&&y(this),m&&Be.update(()=>m(f,h),!1,!0),lh(this.visualElement,"transform"),(_=this.visualElement.animationState)==null||_.setActive("whileDrag",!0)},s=(f,h)=>{this.latestPointerEvent=f,this.latestPanInfo=h;let{dragPropagation:p,dragDirectionLock:y,onDirectionLock:x,onDrag:m}=this.getProps();if(!p&&!this.openDragLock)return;let{offset:d}=h;if(y&&this.currentDirection===null){if(this.currentDirection=ez(d),this.currentDirection===null)return;x&&x(this.currentDirection)}this.updateAxis("x",d),this.updateAxis("y",d),this.point&&this.point.move(),this.visualElement.render(),m&&Be.update(()=>m(f,h),!1,!0)},o=(f,h)=>{this.stop(f,h),this.latestPointerEvent=this.latestPanInfo=null},a=()=>{let{dragSnapToOrigin:f}=this.getProps();(f||this.constraints||this.point)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:l}=this.getProps();this.panSession&&this.stop(),this.panSession=new xa(e,{onSessionStart:i,onStart:r,onMove:s,onSessionEnd:o,resumeAnimation:a},{...n,transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:l,contextWindow:(u=this.visualElement.current)==null?void 0:u.ownerDocument.defaultView,element:this.visualElement.current})}stop(e,n,i){let r=e||this.latestPointerEvent,s=n||this.latestPanInfo,o=this.isDragging;if(this.cancel(),!o||!s||!r)return;let{velocity:a}=s;this.startAnimation(a,i);let{onDragEnd:l}=this.getProps();l&&Be.postRender(()=>l(r,s))}cancel(){this.isDragging=!1;let{projection:e,animationState:n}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession(),!this.getProps().dragPropagation&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n==null||n.setActive("whileDrag",!1)}endPanSession(){var e;(e=this.panSession)==null||e.end(),this.panSession=void 0}updateAxis(e,n){let{drag:i}=this.readProps();if(!n||!Jl(e,i,this.currentDirection))return;let r=this.getAxisMotionValue(e),s=this.originPoint[e]+n[e],o=this.constraints&&this.constraints[e];o&&(s=rD(s,o,this.elastic[e])),this.point?this.point[e]=s:r.set(s)}resolveConstraints(){let{dragConstraints:e,dragElastic:n}=this.getProps();if(jm(e))(!this.constraints||this.scroll!==jM(this.visualElement.projection))&&(this.constraints=this.resolveRefConstraints());else if(e&&typeof e=="object"){let{top:i,left:r,bottom:s,right:o}=e;this.constraints={x:$M(r,o),y:$M(i,s)}}else this.constraints=!1;this.elastic=aD(n)}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:n}=this.getProps();if(!jm(e))return!1;let i=cD(e),{projection:r}=this.visualElement;if(!r||!r.layout)return!1;this.scroll=jM(r);let s=Vm(i,r.root,this.visualElement.getTransformPagePoint()),o=sD(r.layout.layoutBox,r.removeElementScroll(s));if(n){let a=n(_L(o));a&&(o=bm(a))}return o}startAnimation(e,n){let{drag:i,dragMomentum:r,dragElastic:s,dragTransition:o,dragSnapToOrigin:a,onDragTransitionEnd:l}=this.getProps(),c={bounceStiffness:s?200:1e6,bounceDamping:s?40:1e7,timeConstant:750,restDelta:1,restSpeed:10,...o},u=p=>r&&!(this.point&&a)&&Jl(p,n||i,this.currentDirection)?e[p]:0;if(this.point&&!a)return this.point.release({x:u("x"),y:u("y")},c).then(l);let f=this.constraints||{},h=Oi(p=>{if(!Jl(p,n||i,this.currentDirection))return;let y=f[p]||{};(a===!0||a===p)&&(y={min:0,max:0});let x={type:"inertia",velocity:u(p),...c,...y},m=this.getAxisMotionValue(p);return lh(this.visualElement,p),this.releaseAxis(p,m,x,this.visualElement)});return Promise.all(h).then(l)}stopAnimation(){Oi(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){var s;let n=`_drag${e.toUpperCase()}`,r=this.readProps()[n];return r||this.visualElement.getValue(e,(s=this.visualElement.latestValues[e])!=null?s:0)}snapToCursor({clientX:e,clientY:n}){var a;let{drag:i}=this.getProps(),r={x:e,y:n},s=((a=this.visualElement.getTransformPagePoint())==null?void 0:a(r))||r,o=this.visualElement.measureViewportBox();Oi(l=>{if(!Jl(l,i,this.currentDirection))return;let c=this.getAxisMotionValue(l),{min:u,max:f}=o[l];c.set((c.get()||0)+s[l]-et(u,f,.5))})}scalePositionWithinConstraints(){var a;if(!this.visualElement.current)return;let{drag:e,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!jm(n)||!i||!this.constraints)return;this.stopAnimation();let r=this.constraints,s={x:0,y:0};Oi(l=>{let c=this.getAxisMotionValue(l).get();s[l]=oD({min:c,max:c},r[l])});let{transformTemplate:o}=this.visualElement.getProps();this.visualElement.current.style.transform=o?o({},""):"none",(a=i.root)==null||a.updateScroll(),i.updateLayout(),this.constraints=!1,this.resolveConstraints(),Oi(l=>{let c=this.getAxisMotionValue(l);if(!Jl(l,e,null)||!c.get())return;let{min:u,max:f}=this.constraints[l];c.set(et(u,f,s[l]))}),this.visualElement.render()}addListeners(){var c;if(!this.visualElement.current)return;ZI.set(this.visualElement,this);let e=this.visualElement.current,n=fs(e,"pointerdown",this.press),i,r=()=>{let{dragConstraints:u}=this.getProps(),f=jm(u)&&cD(u);f&&(this.constraints=this.resolveRefConstraints(),i||(i=QV(e,f,()=>this.scalePositionWithinConstraints())))},{projection:s}=this.visualElement,o=s.addEventListener("measure",r);s.layout||((c=s.root)==null||c.updateScroll(),s.updateLayout()),Be.read(r);let a=mi(window,"resize",()=>this.scalePositionWithinConstraints()),l=s.addEventListener("didUpdate",(({delta:u,hasLayoutChanged:f})=>{this.isDragging&&f&&(Oi(h=>{if(!Jl(h,this.getProps().drag,this.currentDirection))return;let p=this.getAxisMotionValue(h);this.originPoint[h]+=u[h].translate,p.set(p.get()+u[h].translate)}),this.visualElement.render())}));return()=>{a(),n(),o(),l(),i==null||i()}}getProps(){let e=this.readProps(),{dragElastic:n=$m,dragMomentum:i=!0}=e;return{...e,dragElastic:n,dragMomentum:i}}};cD=t=>"current"in t?t.current:t;ez=(t,e=10)=>Math.abs(t.y)>e?"y":Math.abs(t.x)>e?"x":null});var tz,Ch,hD=I(()=>{ZP();uD();tz=(t,e,n,i)=>e.start(KP(t,e,0,n,i,!1)),Ch=class extends Km{constructor(e,n){super(e,tz,n)}}});function Zm(t,e){let n=fh(t),i=new AbortController,r={passive:!0,...e,signal:i.signal},s=fa(()=>i.abort());return[n,r,s]}var KM=I(()=>{cM();us()});function nz(t){return!(t.pointerType==="touch"||Zl())}function ZM(t,e,n={}){e=da(e);let[i,r,s]=Zm(t,n);return i.forEach(o=>{let a=!1,l=!1,c,u=()=>{o.removeEventListener("pointerleave",y)},f=m=>{c&&(c(m),c=void 0),u()},h=m=>{a=!1,window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h),l&&(l=!1,f(m))},p=()=>{a=!0,window.addEventListener("pointerup",h,r),window.addEventListener("pointercancel",h,r)},y=m=>{if(m.pointerType!=="touch"){if(a){l=!0;return}f(m)}},x=m=>{if(!nz(m))return;l=!1;let d=e(o,m);typeof d=="function"&&(c=d,o.addEventListener("pointerleave",y,r))};o.addEventListener("pointerenter",x,r),o.addEventListener("pointerdown",p,r)}),s}var fD=I(()=>{us();Ym();KM()});var JM,dD=I(()=>{JM=(t,e)=>e?t===e?!0:JM(t,e.parentElement):!1});function pD(t){return iz.has(t.tagName)||t.isContentEditable===!0}var iz,mD=I(()=>{iz=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"])});var Rh,QM=I(()=>{Rh=new WeakSet});function gD(t){return e=>{e.key==="Enter"&&t(e)}}function e1(t,e){t.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}var yD,vD=I(()=>{QM();yD=(t,e)=>{let n=!1,i=gD(()=>{n||Rh.has(t)||(n=!0,e1(t,"down"))}),r=gD(()=>{n&&(n=!1,e1(t,"up"))});t.addEventListener("keydown",i,e),t.addEventListener("keyup",r,e),t.addEventListener("blur",()=>{t.removeEventListener("keydown",i),t.removeEventListener("keyup",r),n&&e1(t,"cancel")},{...e,once:!0})}});function rz(t){return rr(t)&&!Zl()}function t1(t,e,n={}){e=da(e);let[i,r,s]=Zm(t,n),o=new WeakMap,a=l=>{var te;let c=l.currentTarget;if(!rz(l)||xD.has(l))return;n.stopPropagation&&xD.add(l);let{count:u=1,countTimeout:f=.3,hold:h=0,repeat:p}=n,y=it.now(),x=Ft(h),m=Ft(f),d=o.get(c);d!=null&&d.expire(_D(d.event,l,sz))?d=void 0:d&&(Qt(d.expire),o.delete(c));let v=d?d.count+1:1,_=v>=u,S=_&&(h||p),T=!h,w=0,g;if(Rh.add(c),d)g=d.handlers;else{let z=e(c,l);g=typeof z=="function"?{onComplete:z}:z||{}}_&&T&&((te=g.onActive)==null||te.call(g));let M=Ft(p),C=x||M,A=y+C,P=!0,N=()=>{var ne,re,ae;if(r.signal.aborted)return Qt(N);let z=Math.min(1-(A-it.now())/C,1);P&&z<1&&(z=0),P=!1,(ne=g.onHold)==null||ne.call(g,z),!(z<1)&&(T?(re=g.onRepeat)==null||re.call(g,++w):(T=!0,(ae=g.onActive)==null||ae.call(g)),p?(P=!0,A+=C=M):Qt(N))},L={...r,capture:!0},B=(z,ne)=>{var re;if(rr(z))if(window.removeEventListener("pointerup",H,L),window.removeEventListener("pointercancel",$,L),window.removeEventListener("pointermove",V,L),c.removeEventListener("contextmenu",SD),Qt(N),Rh.delete(c),Zl()&&(ne=!1),ne&&!_){let ae=it.now(),Pe=k=>{var G;let j=r.signal.aborted;if(j||k===!0||it.now()-ae>m)return Qt(Pe),o.delete(c),j||((G=g.onComplete)==null||G.call(g,z,{success:!1})),!0};o.set(c,{count:v,event:l,handlers:g,expire:Pe}),Be.update(Pe,!0)}else(re=g.onComplete)==null||re.call(g,z,{success:ne&&T})},H=z=>{B(z,c===window||c===document||n.useGlobalTarget||JM(c,z.target))},$=z=>{B(z,!1)},V=z=>{rr(z)&&((p||!T)&&_D(l,z,oz)||u>1&&Zl())&&$(z)};window.addEventListener("pointerup",H,L),window.addEventListener("pointercancel",$,L),(S||u>1)&&window.addEventListener("pointermove",V,L),S&&(Be.update(N,!0),c.addEventListener("contextmenu",SD,{...r,passive:!1}))};return i.forEach(l=>{(n.useGlobalTarget?window:l).addEventListener("pointerdown",a,r),vm(l)&&(l.addEventListener("focus",()=>yD(l,r),r),!pD(l)&&!l.hasAttribute("tabindex")&&(l.tabIndex=0))}),s}var xD,sz,oz,_D,SD,MD=I(()=>{We();yn();Di();us();lM();Ym();dD();Ah();KM();mD();vD();QM();xD=new WeakSet,sz=100,oz=8,_D=(t,e,n)=>Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)>n,SD=t=>t.preventDefault()});function n1(...t){let e=!Array.isArray(t[0]),n=e?0:-1,i=t[0+n],r=t[1+n],s=t[2+n],o=t[3+n],a=Rp(r,s,o);return e?a(i):a}var wD=I(()=>{q_()});function i1(t){Ph=t}function Lh(){return Ph}var Ph,r1=I(()=>{Ph={}});function ds(t){return t!==null&&typeof t=="object"&&typeof t.start=="function"}var Jm=I(()=>{});function ps(t){return typeof t=="string"||Array.isArray(t)}var Qm=I(()=>{});var _a,eg,tg=I(()=>{_a=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","whilePinch","exit"],eg=["initial"].concat(_a)});function so(t){if(ds(t.animate))return!0;for(let e=0;e<eg.length;e++)if(ps(t[eg[e]]))return!0;return!1}function Ih(t){return!!(so(t)||t.variants)}var s1=I(()=>{Jm();Qm();tg()});function TD(t,e,n){for(let i in e){let r=e[i],s=n[i];if(ft(r))t.addValue(i,r);else if(ft(s))t.addValue(i,vn(r,{owner:t}));else if(s!==r)if(t.hasValue(i)){let o=t.getValue(i);o.liveStyle===!0?o.jump(r):o.hasAnimated||o.set(r)}else{let o=t.getStaticValue(i);t.addValue(i,vn(o!==void 0?o:r,{owner:t}))}}for(let i in n)e[i]===void 0&&t.removeValue(i);return e}var ED=I(()=>{ha();ir()});var bD,ng,AD=I(()=>{We();uM();Ll();Ml();Cm();zl();Er();jp();ir();r1();uh();s1();qn();ED();WI();GM();yn();bD=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],ng=class extends Gl{scrapeMotionValuesFromProps(e,n,i){return{}}constructor({parent:e,props:n,presenceContext:i,reducedMotionConfig:r,skipAnimations:s,blockInitialAnimation:o,visualState:a},l={}){super(),this.children=new Set,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.features={},this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.scheduleRender=()=>{this.current&&(this.requestFlush(),this.isAllPending=!0)},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.renderNow=()=>this.render();let{latestValues:c,motionValues:u}=a;this.latestValues=c,this.baseTarget={...c},this.initialValues=n.initial?{...c}:{},this.parent=e,this.props=n,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=s,this.options=l,this.blockInitialAnimation=!!o,this.isControllingVariants=so(n),this.isVariantNode=Ih(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let f=this.scrapeMotionValuesFromProps(n,{},this);for(let h in f){let p=f[h];h!=="willChange"&&c[h]!==void 0&&ft(p)&&(u&&p.get()!==u[h]?c[h]=p.get():p.set(c[h]))}}mount(e){var r,s,o,a,l;let n=this.presenceContext;if(this.hasBeenMounted&&(n==null?void 0:n.isPresent)!==!1&&!(n!=null&&n.keepValuesOnRemount))for(let c in this.initialValues)(r=this.values.get(c))==null||r.jump(this.initialValues[c]),this.latestValues[c]=this.initialValues[c];if(this.current=e,to.set(e,this),(s=this.projection)!=null&&s.instance||((o=this.projection)==null||o.mount(e)),this.isVariantNode&&!this.isControllingVariants){let c=this;do c=c.props.inherit!==!1&&c.parent;while(c&&!c.isVariantNode);if(c){let{variantChildren:u}=c;u.add(this),this.removeFromVariantTree=()=>u.delete(this)}}this.values.forEach((c,u)=>this.bindValue(u,c)),this.hasBeenMounted&&this.scheduleRender();let{reducedMotionConfig:i}=this;this.shouldReduceMotion=i!=="never"&&(i==="always"||(Hm.current||HI(),Eh.current)),this.shouldSkipAnimations=(a=this.skipAnimationsConfig)!=null?a:!1,(l=this.parent)==null||l.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var e,n,i;(e=this.projection)==null||e.unmount(),Qt(this.notifyUpdate);for(let r in this.bindings){let s=this.bindings[r];s&&this.stop(s)}this.bindings={},this.shared=void 0,this.numPending=0,this.isAllPending=!1,(n=this.removeFromVariantTree)==null||n.call(this),(i=this.parent)==null||i.removeChild(this);for(let r in this.events)this.events[r].clear();for(let r in this.features){let s=this.features[r];s&&(s.unmount(),s.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),(this.enteringChildren||(this.enteringChildren=new Set)).add(e)}removeChild(e){var n;this.children.delete(e),(n=this.enteringChildren)==null||n.delete(e)}bindValue(e,n){let i=n==null?void 0:n.accelerate;if(i!=null&&i.bind&&Rr.has(e)&&this.current instanceof HTMLElement){this.unbind(e),this.values.set(e,n);let r=n.get();r!==void 0&&(this.latestValues[e]=r),this.bindings[e]={stop:i.bind(this.current,e,i)};return}if(this.isSilent=!0,super.bindValue(e,n),this.isSilent=!1,n&&typeof window!="undefined"&&window.MotionCheckAppearSync){let r=this.bindings[e];if(r){let{stop:s}=r,o=window.MotionCheckAppearSync(this,e,n);r.stop=()=>{s==null||s(),o==null||o()}}}}hasValue(e){return this.values.has(e)}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,n){this.latestValues[e]=n}queueAll(e){if(!e)for(let n in this.latestValues)this.bindings[n]||this.bindValue(n);super.queueAll(e)}onChange(e){this.props.onUpdate&&Be.preRender(this.notifyUpdate),this.projection&&Ot.has(e)&&(this.projection.isTransformDirty=!0)}sortNodePosition(e){return!this.current||!e.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Ph){let n=Ph[e];if(!n)continue;let{isEnabled:i,Feature:r}=n;if(!this.features[e]&&r&&i(this.props)&&(this.features[e]=new r(this)),this.features[e]){let s=this.features[e];s.isMounted?s.update():(s.mount(),s.isMounted=!0)}}}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Vt()}update(e,n){var s,o,a,l;let{transformTemplate:i,onUpdate:r}=this.props;(e.transformTemplate||i)&&this.current&&(this.requestFlush(),this.queueAll()),(e.transformTemplate&&!i||e.onUpdate&&!r)&&((s=br.get(this.current))==null||s.demote()),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let c=0;c<bD.length;c++){let u=bD[c],f=e["on"+u];(a=(o=this.propEventSubscriptions)[u])==null||a.call(o),this.propEventSubscriptions[u]=f?this.on(u,f):void 0}this.prevMotionValues=TD(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),(l=this.handleChildMotionValue)==null||l.call(this)}getProps(){return this.props}getVariant(e){var n;return(n=this.props.variants)==null?void 0:n[e]}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getValue(e,n){var i;return((i=this.props.values)==null?void 0:i[e])||super.getValue(e,n)}readValue(e,n){var r;let i=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(r=this.getBaseTargetFromProps(this.props,e))!=null?r:this.readValueFromInstance(this.current,e,this.options);return i!=null&&(typeof i=="string"&&(Ho(i)||Xo(i))?i=parseFloat(i):typeof i!="number"&&!Dn.test(i)&&Dn.test(n)&&(i=Cl(e,n)),this.setBaseTarget(e,ft(i)?i.get():i)),ft(i)?i.get():i}setBaseTarget(e,n){this.baseTarget[e]=n}on(e,n){return(this.events[e]||(this.events[e]=new fi)).add(n)}notify(e,...n){var i;(i=this.events[e])==null||i.notify(...n)}scheduleRenderMicrotask(){ma.render(this.renderNow)}}});var Ql,o1=I(()=>{ir();tM();io();AD();Ql=class extends ng{constructor(e,n){super(e,n),this.KeyframeResolver=Vl}sortInstanceNodePosition(e,n){return e.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(e,n){let i=e.style;return i?i[n]:void 0}queueAll(e){super.queueAll(e),this.props.transformTemplate&&this.queue(Wl(this.current,this))}flush(){var e,n;(e=this.projection)==null||e.prepareFlush(this),super.flush(),this.current&&((n=this.projection)==null||n.applyProjectionStyles(this.current.style,this.props.style))}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;ft(e)&&(this.childSubscription=e.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}});var wn,CD=I(()=>{wn=class{constructor(e){this.isMounted=!1,this.node=e}update(){}}});function Dh(t,{layout:e,layoutId:n}){return Ot.has(t)||t.startsWith("origin")||(e||n!==void 0)&&(!!hs[t]||t==="opacity")}var a1=I(()=>{qn();SM()});function Sa(t,e,n){var o;let i=t.style,r=e==null?void 0:e.style,s={};if(!i)return s;for(let a in i)(ft(i[a])||r&&ft(r[a])||Dh(a,t)||((o=n==null?void 0:n.getValue(a))==null?void 0:o.liveStyle)!==void 0)&&(s[a]=i[a]);return s}var ig=I(()=>{ir();a1()});function az(t){return window.getComputedStyle(t)}var Nh,RD=I(()=>{yl();qn();Al();Am();o1();io();ig();Nh=class extends Ql{constructor(e,n){super(e,n),this.type="html",this.bind=Sm}mount(e){super.mount(e)}readValueFromInstance(e,n){var i;if(Ot.has(n))return(i=this.projection)!=null&&i.isProjecting?as(n):$p(e,n);{let r=az(e),s=(nR(n)?r.getPropertyValue(n):r[n])||0;return typeof s=="string"?s.trim():s}}measureInstanceViewportBox(e,{transformPagePoint:n}){return Xl(e,n)}scrapeMotionValuesFromProps(e,n,i){return Sa(e,n,i)}}});function Fh(t,e,n){let i=Sa(t,e,n);for(let r in t)if(r!=="children"&&(ft(t[r])||ft(e[r]))){let s=Xn.indexOf(r)!==-1?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r;i[s]=t[r]}return i}var l1=I(()=>{ir();qn();ig()});var Oh,PD=I(()=>{qn();zl();Em();o1();Al();l1();Oh=class extends Ql{constructor(e,n){super(e,n),this.type="svg",this.measureInstanceViewportBox=Vt,this.bind=gM}getBaseTargetFromProps(e,n){var i;return Ot.has(n)?(i=super.getBaseTargetFromProps(e,n))!=null?i:as(n):e[n]}getDefaultValue(e){var n;return Ot.has(e)?(n=this.latestValues[e])!=null?n:as(e):void 0}readValueFromInstance(e,n){return Tm(e,n)}scrapeMotionValuesFromProps(e,n,i){return Fh(e,n,i)}}});function c1(t,e){if(!Array.isArray(e))return!1;let n=e.length;if(n!==t.length)return!1;for(let i=0;i<n;i++)if(e[i]!==t[i])return!1;return!0}var LD=I(()=>{});function h1(t){let e=a=>Promise.all(a.map(({animation:l,options:c})=>QS(t,l,c))),n=DD(),i=!0,r=!1;function s(a){var T;let{props:l,parent:c,manuallyAnimateOnMount:u}=t,{initial:f}=l,h=i||r,p=[],y=(w=f)=>{var g;return typeof w!="boolean"&&Lr(t,Array.isArray(w)?w[0]:w,(g=t.presenceContext)==null?void 0:g.custom)||void 0},x,m={},d=1/0,v=t;do v=v.props.inherit!==!1&&v.parent;while(v&&!v.isControllingVariants);let _=h&&ID((T=y(f!=null?f:v&&v.props.initial))==null?void 0:T.transition);if(lz.forEach((w,g)=>{var ae,Pe;let M=n[w],C=l[w],A=v&&v.props[w],P=C!==void 0?C:ps(A)||A===!1?A:void 0,N=ps(P),L=w===a?M.isActive:null,B=N&&C===void 0&&!(h&&u);if(M.protectedKeys=m,!M.isActive&&L===null||!P&&!M.prevProp||ds(P)||typeof P=="boolean")return;if(L===!1&&(d=g),w==="exit"&&M.isActive&&L!==!0){m={...m,...M.prevResolvedValues};return}let H=ND(M.prevProp,P),$=H||N&&(L&&!B||g>d),V=!1,te=Array.isArray(P)?P:[P],z={},ne;if(L!==!1)for(let k of te){let{transition:j,transitionEnd:G,...Q}=Lr(t,k,hm(t,w))||{};Object.assign(z,Q,G),ne=ID(j)||ne}let{prevResolvedValues:re}=M;M.protectedKeys={...m};for(let k in{...re,...z}){if(k in m)continue;let j=z[k],G=re[k],Q=Array.isArray(j)&&Array.isArray(G)?!c1(j,G)||H:j!==G,q;if(Q&&j==null)x||(x=new Map),x.has(k)||x.set(k,M.prevOut);else if(Q||j!==void 0&&(x!=null&&x.has(k))){$=!0,q=(x==null?void 0:x.get(k))||_,x!=null&&x.delete(k)&&(V=!0),M.needsAnimating[k]=!0;let oe=t.getValue(k);oe&&(oe.liveStyle=!1)}else M.protectedKeys[k]=!0;M.out[k]=q}if(M.prevProp=P,M.prevResolvedValues=z,M.prevOut=ne,M.isActive&&(m={...m,...z}),$&&(!(B&&H)||V))for(let k of te){let j={type:w};if(typeof k=="string"&&h&&u&&(c!=null&&c.enteringChildren)){let G=(Pe=(ae=Lr(c,k))==null?void 0:ae.transition)==null?void 0:Pe.delayChildren;j.delay=om(c.enteringChildren,t,G)}p.push({animation:k,options:j})}}),x!=null&&x.size){let w={},g=y(),M=g==null?void 0:g.transition;x.forEach((C,A)=>{var B;C&&(M={...M||t.getDefaultTransition(),[A]:C});let P=t.getValue(A);P&&(P.liveStyle=!0);let N=g&&!Array.isArray(f)?g[A]:void 0,L=t.getBaseTargetFromProps(l,A);w[A]=(B=N!==void 0?N:L!==void 0&&!ft(L)?L:t.initialValues[A]===void 0?t.baseTarget[A]:void 0)!=null?B:null}),M&&(w.transition=M),p.push({animation:w})}let S=h&&t.blockInitialAnimation||i&&!u&&(l.initial===!1||l.initial===l.animate);return i=r=!1,!S&&p.length?e(p):Promise.resolve()}function o(a,l){var u;if(n[a].isActive===l)return Promise.resolve();(u=t.variantChildren)==null||u.forEach(f=>{var h;return(h=f.animationState)==null?void 0:h.setActive(a,l)}),n[a].isActive=l;let c=s(a);for(let f in n)n[f].protectedKeys=u1;return c}return{animateVisualElement:QS,setTarget:fm,animateChanges:s,setActive:o,setAnimateFunction:a=>{e=a(t)},getState:()=>n,reset:()=>{n=DD(),r=!0}}}function ND(t,e){return typeof e=="string"?e!==t:Array.isArray(e)?!c1(e,t):!1}function DD(){let t={};for(let e of _a)t[e]={isActive:e==="animate",protectedKeys:u1,needsAnimating:{},prevResolvedValues:u1,out:{}};return t}var lz,u1,ID,FD=I(()=>{iL();GS();ir();Jm();Qm();ah();$S();LD();tg();lz=[..._a].reverse(),u1={},ID=t=>(t==null?void 0:t.out)===!0?t:t==null?void 0:t.out});function Uh(t,e,n){ca();let i=ft(t)?t:vn(t);return i.run(Pr(void 0,"",i,e,n)),i.animation}var OD=I(()=>{Bl();ha();ir();rm()});function Bh(t,e,n,i){let r={},s={style:Object.create(cz),attrs:r,tagName:i,ownerSVGElement:i&&null,setAttribute:(a,l)=>r[a.replace(/^stroke-d/,"strokeD")]=l,removeAttribute:a=>delete r[a]},o={latestValues:e,getProps:()=>n};for(let a in e){let l=t(s,o,a);l.shared||l()}n.transformTemplate&&Wl(s,o);for(let a in o.shared)o.shared[a]();return s}var cz,UD=I(()=>{io();cz={setProperty(t,e){this[t]=e}}});var f1,BD=I(()=>{io();Em();dM();f1=(t,e,n)=>(t.tagName==="svg"?n!=="viewBox":wm.includes(n))?no(t,e,n):mM(t,e,n)});var at=I(()=>{yC();KS();Jo();mp();sm();Pp();dL();aM();yP();rm();wL();TL();io();Cm();XI();hD();fD();YM();MD();Ah();us();ni();cM();wD();ha();ir();CD();RD();PD();r1();FD();Jm();s1();a1();Qm();YS();tg();OD();jl();Xm();Wm();MM();GI();VM();UM();UD();BD();ig();l1();yn()});function zD(t=!0){let e=(0,ao.useContext)(dl);if(e===null)return[!0,null];let{isPresent:n,onExitComplete:i,register:r}=e,s=(0,ao.useId)();(0,ao.useEffect)(()=>{if(t)return r(s)},[t]);let o=(0,ao.useCallback)(()=>t&&i&&i(s),[s,i,t]);return!n&&i?[!1,o]:[!0]}var ao,GD=I(()=>{"use client";ao=yt(Ct(),1);sp()});var o2,ic,ag=I(()=>{"use client";o2=yt(Ct(),1),ic=(0,o2.createContext)({})});function d2(){return typeof window=="undefined"?ug:(f2("addEventListener"),()=>{f2("removeEventListener"),ug()})}var rc,Sz,ug,h2,f2,y1=I(()=>{at();Sz=t=>{rc=rr(t)?t:void 0},ug=()=>{rc=void 0},h2={pointerdown:Sz,pointerup:ug,pointercancel:ug},f2=t=>{for(let e in h2)window[t](e,h2[e],!0)}});var sc,v1=I(()=>{at();We();y1();sc=class extends wn{constructor(e){super(e),this.removeGroupControls=Pt,this.removeListeners=Pt,this.controls=new Ch(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Pt;let{current:n}=this.node;rc&&(n!=null&&n.contains(rc.target))&&this.controls.press(rc)}update(){let{dragControls:e,drag:n}=this.node.getProps(),{dragControls:i,drag:r}=this.node.prevProps||{};e!==i&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls))),r&&!n&&this.controls.stop(void 0,void 0,r)}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}});var x1,hg,p2=I(()=>{at();x1=t=>(e,n)=>{t&&Be.update(()=>t(e,n),!1,!0)},hg=class extends wn{onPointerDown(e){var n;this.session=new xa(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:(n=this.node.current)==null?void 0:n.ownerDocument.defaultView})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:n,onPan:i,onPanEnd:r}=this.node.getProps();return{onSessionStart:x1(e),onStart:x1(n),onMove:x1(i),onEnd:(s,o)=>{delete this.session,r&&Be.postRender(()=>r(s,o))}}}mount(){this.removePointerDownListener=fs(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){var e;(e=this.session)==null||e.updateHandlers(this.createPanHandlers())}unmount(){var e;this.removePointerDownListener(),(e=this.session)==null||e.end()}}});var m2,g2=I(()=>{v1();p2();m2={pan:{Feature:hg},drag:{Feature:sc}}});var Az,M1,S1,x2,_2,Cz,vg,S2=I(()=>{"use client";Az=yt(Sr(),1);at();M1=yt(Ct(),1),S1=!1,x2=({layout:t,layoutDependency:e,layoutAnchor:n})=>({layout:t,layoutDependency:e,layoutAnchor:n,animationType:typeof t=="string"?t:"both"}),_2=(t,e)=>{let{snapshot:n}=t,i=t.getStack();i==null||i.remove(t);let r=i==null?void 0:i.lead;if((i==null?void 0:i.prevLead)===t&&r.resumeFrom===t&&(r.resumeFrom=r.currentAnimation=t.resumingFrom=void 0),t.options.layoutId=e,!e){t.needsShow=!0;return}return t.root.registerSharedNode(e,t),()=>{let{resumeFrom:s}=t;(s==null?void 0:s.isPresent)!==!1&&t.getStack().members.includes(s)&&(s.hide(),t.resumeFrom=void 0,t.snapshot=n)}},Cz=({projection:t})=>t!=null&&t.isMeasureOnly?void 0:t,vg=class extends M1.Component{componentDidMount(){this.attach()}attach(){var o,a,l;let{visualElement:e,layoutGroup:n,switchLayoutGroup:i,layoutId:r}=this.props,s=Cz(e);ya.hasEverUpdated=!0,s&&s!==this.node&&(this.node=s,(o=n.group)==null||o.add(s),r&&((a=i==null?void 0:i.register)==null||a.call(i,s)),S1&&s.root.didUpdate(),s.options.layoutId!==r&&((l=_2(s,r))==null||l()),s.addEventListener("animationComplete",()=>this.safeToRemove()),s.setOptions({...x2(this.props),onExitComplete:()=>this.safeToRemove()}))}getSnapshotBeforeUpdate(e){let{layoutDependency:n,layoutId:i,drag:r,isPresent:s}=this.props;this.attach();let o=this.node;return o&&(o.isPresent=s,this.takeOver=e.layoutId!==i?(o.willUpdate(),_2(o,i)):void 0,o.setOptions(x2(this.props)),S1=!0,r||e.layoutDependency!==n||n===void 0||e.isPresent!==s?o.willUpdate():this.safeToRemove(),e.isPresent!==s&&(s?o.promote():o.relegate()||Be.postRender(()=>{var a;(a=o.getStack())!=null&&a.members.length||this.safeToRemove()}))),null}componentDidUpdate(){var n;let e=this.node;e&&((n=this.takeOver)==null||n.call(this),e.root.didUpdate(),ma.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){var r,s;let{layoutGroup:e,switchLayoutGroup:n}=this.props,i=this.node;S1=!0,i&&(i.scheduleCheckAfterUnmount(),(r=e.group)==null||r.remove(i),(s=n==null?void 0:n.deregister)==null||s.call(n,i),this.node=void 0)}safeToRemove(){var e,n;(n=(e=this.props).safeToRemove)==null||n.call(e)}render(){return null}}});var M2={};_T(M2,{dragMeasure:()=>Pz});var Rz,Pz,w2=I(()=>{at();v1();g2();Rz={create(t,e){!t.projection&&(e.drag||e.dragControls)&&HM(t,t.current||void 0)}},Pz=Object.assign({},m2,{drag:{Feature:sc,ProjectionNode:Rz}})});var X2={};_T(X2,{layout:()=>Xz});var Xz,q2=I(()=>{at();S2();Xz={layout:{ProjectionNode:zM,Lifecycle:vg}}});var aT=yt(eC());var fl=yt(Ct()),np=yt(Sr());var rC={current:()=>"preview",hasRestrictions:()=>!1,canvas:"canvas",export:"export",preview:"preview",thumbnail:"thumbnail"},sC=new Map;function r_(t,e){if(typeof t!="string")return e;let n=sC.get(t);return n===void 0&&(n=DU(t),sC.set(t,n)),n!=null?n:e}function DU(t){let e=t.trim(),n=/^var\(\s*--[^,]+,\s*(.+)\)$/.exec(e);if(n&&(e=n[1].trim()),e[0]==="#"){let c=e.slice(1),u=m=>parseInt(m,16),f,h,p,y=255;if(c.length===3||c.length===4)f=u(c[0]+c[0]),h=u(c[1]+c[1]),p=u(c[2]+c[2]),c.length===4&&(y=u(c[3]+c[3]));else if(c.length===6||c.length===8)f=u(c.slice(0,2)),h=u(c.slice(2,4)),p=u(c.slice(4,6)),c.length===8&&(y=u(c.slice(6,8)));else return null;let x=[f/255,h/255,p/255,y/255];return x.every(Number.isFinite)?x:null}let i=/^(rgba?|hsla?)\(([^)]*)\)$/i.exec(e);if(!i)return null;let r=i[2].split(/[\s,/]+/).filter(Boolean);if(r.length<3)return null;let s=(c,u)=>c.endsWith("%")?parseFloat(c)/100*u:parseFloat(c),o=r.length>3?s(r[3],1):1,a;if(i[1].toLowerCase().startsWith("rgb"))a=[s(r[0],255)/255,s(r[1],255)/255,s(r[2],255)/255];else{let c=(parseFloat(r[0])%360+360)%360/360,u=s(r[1],1),f=s(r[2],1),h=f<.5?f*(1+u):f+u-f*u,p=2*f-h,y=x=>(x=(x+1)%1,x<1/6?p+(h-p)*6*x:x<1/2?h:x<2/3?p+(h-p)*(2/3-x)*6:p);a=[y(c+1/3),y(c),y(c-1/3)]}let l=[a[0],a[1],a[2],o];return l.every(Number.isFinite)?l.map(c=>Math.min(1,Math.max(0,c))):null}function tp(t){return`rgba(${Math.round(t[0]*255)}, ${Math.round(t[1]*255)}, ${Math.round(t[2]*255)}, ${t[3]})`}var NU="Inter, system-ui, sans-serif";function FU(t){return t.split(",").map(e=>e.trim()).filter(Boolean).map(e=>e[0]==="'"||e[0]==='"'||/^[a-z-]+$/i.test(e)?e:`"${e.replace(/"/g,'\\"')}"`).join(", ")}function s_(t,e,n){let i=t||{},r=e;if(typeof i.fontSize=="number"&&Number.isFinite(i.fontSize))r=i.fontSize;else if(typeof i.fontSize=="string"){let l=parseFloat(i.fontSize);Number.isFinite(l)&&(r=i.fontSize.includes("rem")?l*16:l)}let s=r*1.3;if(typeof i.lineHeight=="number"&&Number.isFinite(i.lineHeight))s=i.lineHeight<=4?i.lineHeight*r:i.lineHeight;else if(typeof i.lineHeight=="string"){let l=parseFloat(i.lineHeight);Number.isFinite(l)&&(s=i.lineHeight.endsWith("%")?l/100*r:i.lineHeight.endsWith("em")||l<=4?l*r:l)}let o=i.fontFamily?`${FU(i.fontFamily)}, system-ui, sans-serif`:NU;return{shorthand:`${i.fontStyle||"normal"} ${i.fontWeight||n} ${r}px ${o}`,size:r,lineHeight:s}}var OU={phase:"idle",t:0,timer:0,prevPlay:void 0},UU=1,ep=1e-9;function BU(t,e){let n={started:!1,completed:!1,restored:!1},i={...t,prevPlay:e.play},r=e.play!==void 0,s=(a=0)=>{i.phase="playing",i.t=a,i.timer=0,n.started=!0},o=(a=0)=>{i.phase="restoring",i.t=a,i.timer=0};switch(t.phase){case"idle":i.timer=t.timer+e.dt,(r?e.play===!0:e.clicked||e.onCanvas&&i.timer>=UU-ep)&&s();break;case"playing":if(r&&e.play===!1){o(1-t.t);break}i.t=Math.min(1,t.t+e.animDt/Math.max(.001,e.playDur)),i.t>=1-ep&&(i.t=1,i.phase="held",i.timer=0,n.completed=!0);break;case"held":if(r){e.play===!1&&o(0);break}i.timer=t.timer+e.dt,i.timer>=e.holdS-ep&&o(0);break;case"restoring":if(r&&e.play===!0){s(1-t.t);break}i.t=Math.min(1,t.t+e.animDt/Math.max(.001,e.restoreDur)),i.t>=1-ep&&(i.phase="idle",i.t=0,i.timer=0,n.restored=!0);break}return{s:i,e:n}}var kU=1.2,VU=1.2,zU="Thinking...",lC={fontFamily:"Inter",fontWeight:400,fontSize:160,lineHeight:1.2},GU=4,cC={blue:"#3A8EE6",green:"#2FA37A",orange:"#F07A3A",pink:"#F6C3CF",cream:"#F4EEE6",centreMix:55,petals:5,petalSize:50,centreSize:34,sizeJitter:30,spacing:50,band:60,lead:195,bloomBand:12,speckBand:14,inkLag:60,overshoot:100,frontJitter:4,wobble:12,sag:30,bulge:25,speckDensity:300,speckSize:2,hover:50,hoverRadius:9,hoverPush:60,hoverBloom:100,grain:0,vignette:0,seed:7},oC={into:{},out:{hover:"advanced"}},HU={advanced:cC};function WU(t){var n,i,r,s;let e={...t};for(let[o,a]of Object.entries(oC.into))e[o]=(r=(n=t==null?void 0:t[a])==null?void 0:n[o])!=null?r:(i=HU[a])==null?void 0:i[o];for(let[o,a]of Object.entries(oC.out))e[o]!==void 0&&(e[a]={...(s=e[a])!=null?s:{},[o]:e[o]});return e}function At(t,e=0,n=1){return t<e?e:t>n?n:t}function zo(t,e,n){if(e<=t)return n>=e?1:0;let i=At((n-t)/(e-t));return i*i*(3-2*i)}function XU(t,e){let n=e+1,i=t-1;return 1+n*i*i*i+e*i*i}function qU(t){let e=t|0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function YU(t,e,n){return tp([t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n,1])}var $U=[[.23,.56,.9,1],[.18,.64,.48,1],[.94,.48,.23,1],[.96,.76,.81,1],[.96,.93,.9,1]];function jU(t,e){let n=document.createElement("canvas");n.width=Math.max(1,t.w),n.height=Math.max(1,t.h);let i=n.getContext("2d");return i&&(i.drawImage(t.canvas,0,0),i.globalCompositeOperation="source-in",i.fillStyle=tp(r_(e,[1,1,1,1])),i.fillRect(0,0,n.width,n.height),i.globalCompositeOperation="source-over"),n}function KU(t,e,n){var o;let i={...cC,...(o=n.advanced)!=null?o:{}},s={ink:jU(e,n.ink),scratch:null,sctx:null,bx0:0,bx1:Math.max(1,e.w-1),em:Math.max(1,e.fontPx*t.dpr),petalXY:new Float64Array(0),petalR:0,centreR:0,petalFill:[],centreFill:[],flowers:[],specks:[],speckColors:[],grain:null,adv:i};try{return ZU(t,e,n,s)}catch{return s}}function ZU(t,e,n,i){let r=i.adv,{w:s,h:o,alpha:a}=e,l=Math.max(1,t.dpr||1),c=i.em;if(s<4||o<4||c<4)return i;let u=document.createElement("canvas");u.width=s,u.height=o;let f=u.getContext("2d"),h=Math.max(1,Math.round(c/48)),p=[],y=s,x=-1;for(let he=0;he<o;he+=h)for(let le=0;le<s;le+=h)a[he*s+le]>.5&&(p.length<2e5&&p.push(he*s+le),le<y&&(y=le),le>x&&(x=le));if(p.length===0||x<y)return i;let m=Math.max(1,x-y),d=qU(Math.round(vt(r.seed,7))*9973+17),v=At(vt(n.flowerSize,71),10,400)/100,_=.075*c*v,S=Math.max(1.5,_,Math.min(_*t.sdpr/t.dpr,GU*t.sdpr)),T=At(vt(r.sizeJitter,30),0,90)/100,w=p.length*h*h/(c*c),g=Math.max(0,Math.min(2400,Math.round(w*5*At(vt(n.density,80),0,100)))),M=Math.max(1,S*At(vt(r.spacing,50),0,200)/100),C=Math.ceil(s/M)+4,A=new Map,P=[],N=At(vt(r.frontJitter,4),0,30)/100,L=Math.min(72e3,g*30);for(let he=0;he<L&&P.length/2<g;he++){let le=p[Math.floor(d()*p.length)],ke=le%s+d()*h,Me=Math.floor(le/s)+d()*h,rt=Math.floor(ke/M)+1,Le=Math.floor(Me/M)+1,mt=!0;for(let xt=-1;xt<=1&&mt;xt++)for(let ct=-1;ct<=1&&mt;ct++){let O=A.get((Le+xt)*C+rt+ct);if(O)for(let ut=0;ut<O.length;ut++){let Ke=O[ut],_t=P[Ke]-ke,me=P[Ke+1]-Me;if(_t*_t+me*me<M*M){mt=!1;break}}}if(!mt)continue;let Je=Le*C+rt,gt=A.get(Je);gt?gt.push(P.length):A.set(Je,[P.length]),P.push(ke,Me)}let B=[1,1,1.1,.9,.35],H=4.35,$=()=>{let he=d()*H;for(let le=0;le<B.length;le++)if(he-=B[le],he<=0)return le;return 0},V=[];for(let he=0;he+1<P.length;he+=2)V.push({x:e.x+P[he],y:e.y+P[he+1],xn:(P[he]-y)/m+(d()*2-1)*N,r:S*(1-T+d()*2*T),rot:d()*Math.PI*2,k:$(),ph:d()*Math.PI*2});let te=[r.blue,r.green,r.orange,r.pink,r.cream].map((he,le)=>r_(he,$U[le])),z=[1,1,1,1],ne=Math.round(At(vt(r.petals,5),3,12)),re=At(vt(r.petalSize,50),10,100)/100,ae=At(vt(r.centreSize,34),0,100)/100,Pe=At(vt(r.centreMix,55),0,100)/100,k=new Float64Array(ne*2);for(let he=0;he<ne;he++){let le=he/ne*Math.PI*2-Math.PI/2;k[he*2]=Math.cos(le)*(1-re),k[he*2+1]=Math.sin(le)*(1-re)}let j=te.map(he=>tp([he[0],he[1],he[2],1])),G=te.map((he,le)=>le===4?j[2]:YU(he,z,Pe)),Q=[r.blue,r.green,r.orange,r.pink,"#B0B7BD"].map(he=>tp(r_(he,[.7,.7,.7,1]))),q=Q.map(()=>[]),oe=Math.min(6e3,Math.round(V.length*At(vt(r.speckDensity,300),0,1e3)/100)),De=Math.max(.5,vt(r.speckSize,2))*l;for(let he=0;he<oe;he++){let le=p[Math.floor(d()*p.length)],ke=le%s+d()*h;q[Math.floor(d()*Q.length)%Q.length].push({x:e.x+ke,y:e.y+Math.floor(le/s)+d()*h,xn:(ke-y)/m,s:De*(.5+d()),th:d()})}let de=document.createElement("canvas");de.width=128,de.height=128;let we=de.getContext("2d");if(we){let he=we.createImageData(128,128);for(let le=0;le<16384;le++){let ke=Math.floor(d()*255);he.data[le*4]=ke,he.data[le*4+1]=ke,he.data[le*4+2]=ke,he.data[le*4+3]=255}we.putImageData(he,0,0)}return{...i,scratch:u,sctx:f,bx0:y,bx1:x,petalXY:k,petalR:re,centreR:ae,petalFill:j,centreFill:G,flowers:V,specks:q,speckColors:Q,grain:de}}function JU(t,e,n,i,r){let s=t.place,o=s.m,a=t.W*t.dpr/2,l=t.H*t.dpr/2,c=t.ctx,u=0,f=0;if(s.tilt!==0){let x=n.em*.75,m=Math.max(Math.abs(e.x-x-a),Math.abs(e.x+e.w+x-a)),d=Math.max(Math.abs(e.y-x-l),Math.abs(e.y+e.h+x-l)),v=Math.abs(s.cos),_=Math.abs(s.sin);u=Math.ceil(2*(v*m+_*d)),f=Math.ceil(2*(_*m+v*d)),s.layer||(s.layer=document.createElement("canvas")),(s.layer.width<u||s.layer.height<f)&&(s.layer.width=Math.max(s.layer.width,u),s.layer.height=Math.max(s.layer.height,f),s.lctx=s.layer.getContext("2d")),s.lctx||(s.lctx=s.layer.getContext("2d")),s.lctx&&(c=s.lctx,c.setTransform(1,0,0,1,0,0),c.clearRect(0,0,u,f))}let h=c!==t.ctx,p=h?u/2-a:s.ox,y=h?f/2-l:s.oy;o[0]=s.cos,o[1]=s.sin,o[2]=-s.sin,o[3]=s.cos,o[4]=a+p-s.cos*a+s.sin*l,o[5]=l+y-s.sin*a-s.cos*l,c.save();try{iB(c,t,e,n,i,r)}catch{c.setTransform(o[0],o[1],o[2],o[3],o[4],o[5]),c.globalAlpha=1,c.globalCompositeOperation="source-over",c.drawImage(n.ink,e.x,e.y)}c.restore(),h&&s.layer&&eB(t,s.layer,u,f),t.ctx.save(),rB(t,n),t.ctx.restore()}var QU=2,aC=3;function uC(t){return QU*Math.max(t.W,t.H)*t.dpr}function eB(t,e,n,i){let{ctx:r}=t,s=t.place,o=t.H*t.dpr,a=t.W*t.dpr/2+s.ox,l=o/2+s.oy,c=uC(t),u=Math.cos(s.tilt),f=Math.sin(s.tilt),h=m=>m*u*c/(c-m*f),p=m=>m*c/(c*u+m*f),y=Math.max(0,Math.floor(l+h(-i/2))),x=Math.min(Math.ceil(o),Math.ceil(l+h(i/2)));r.save(),r.setTransform(1,0,0,1,0,0),r.imageSmoothingEnabled=!0;for(let m=y;m<x;m+=aC){let d=Math.min(m+aC,x),v=Math.max(0,p(m-l)+i/2),_=Math.min(i,p(d-l)+i/2);if(_<=v)continue;let S=c/(c-((v+_)/2-i/2)*f);r.drawImage(e,0,v,n,_-v,a-n/2*S,m,n*S,d-m)}r.restore()}function tB(t,e){let n=t.place,i=t.dpr,r=t.W*i/2,s=t.H*i/2,o=t.pointer.x*i-r-n.ox,a=t.pointer.y*i-s-n.oy,l=uC(t),c=Math.cos(n.tilt),u=Math.sin(n.tilt),f=l*c+a*u,h=f>1e-6?a*l/f:NaN,p=l-h*u;if(!(p>1e-6)){e[0]=e[1]=-1e9;return}let y=o*p/l;e[0]=n.cos*y+n.sin*h+r,e[1]=-n.sin*y+n.cos*h+s}function nB(t,e,n,i,r,s,o,a){t.setTransform(e[0]*n+e[2]*i,e[1]*n+e[3]*i,e[0]*r+e[2]*s,e[1]*r+e[3]*s,e[0]*o+e[2]*a+e[4],e[1]*o+e[3]*a+e[5])}function iB(t,e,n,i,r,s){let o=e.place.m,a=Math.max(1,e.dpr||1),l=i.adv,c=s==="playing"?r:s==="held"?1:s==="restoring"?2-r:0,u=At(c/2),f=Math.max(.01,vt(l.bloomBand,12)/100),h=Math.max(0,vt(l.speckBand,14)/100),p=At(vt(l.frontJitter,4),0,30)/100,y=Math.max(.05,vt(l.inkLag,60)/100),x=At(vt(l.band,60),5,200)/100,m=Math.max(.5,vt(l.lead,195)/100),d=u*(1+f+2*p+x)-x-p,v=Math.min(d+x*1.6,u*m-p),_=Math.max(.001,v-d),S=e.W*a;t.setTransform(o[0],o[1],o[2],o[3],o[4],o[5]);let T=48,w=[],g=!0;for(let re=0;re<=T;re++){let ae=re/T,Pe=zo(f*.2,f*(.2+y),v-ae),k=zo(f*.1,f*(.1+y),d-ae),j=Math.max(1-Pe,k);w.push(j),j<.999&&(g=!1)}let M=i.sctx;if(g||!M||!i.scratch||i.flowers.length===0)t.drawImage(i.ink,n.x,n.y);else{M.setTransform(1,0,0,1,0,0),M.globalCompositeOperation="source-over",M.clearRect(0,0,i.scratch.width,i.scratch.height),M.drawImage(i.ink,0,0),M.globalCompositeOperation="destination-in";let re=M.createLinearGradient(i.bx0,0,Math.max(i.bx0+1,i.bx1),0);for(let ae=0;ae<=T;ae++)re.addColorStop(ae/T,`rgba(0,0,0,${At(w[ae]).toFixed(3)})`);M.fillStyle=re,M.fillRect(0,0,i.scratch.width,i.scratch.height),M.globalCompositeOperation="source-over",t.drawImage(i.scratch,n.x,n.y)}if(c>0&&c<2)for(let re=0;re<i.specks.length;re++){t.fillStyle=i.speckColors[re];for(let ae of i.specks[re]){let Pe=v-ae.xn,k=d-ae.xn,j=zo(-h,0,Pe)*(1-zo(f*.3,f*.9,Pe)),G=zo(f*.5,f,k)*(1-zo(f,f+h,k));if(Math.max(j,G)>ae.th){let Q=Math.max(1,Math.round(ae.s));t.fillRect(Math.round(ae.x-Q/2),Math.round(ae.y-Q/2),Q,Q)}}}let C=At(vt(l.hover,50),0,100)/50*At(e.pointer.over);tB(e,e.place.pc);let A=e.place.pc[0],P=e.place.pc[1],N=Math.max(1,vt(l.hoverRadius,9)/100*S*(e.pointer.down?1.4:1)),L=1.70158*Math.max(0,vt(l.overshoot,100)/100),B=vt(l.sag,30)/30*.13*i.em,H=vt(l.bulge,25)/100,$=vt(l.wobble,12)/100,V=vt(l.hoverPush,60)/100,te=vt(l.hoverBloom,100)/100,z=i.petalXY,ne=z.length/2;if(i.petalFill.length===5)for(let re of i.flowers){let ae=v-re.xn,Pe=At(ae/f),k=At((d-re.xn)/f),j=Pe>0?XU(Pe,L)*(1-k*k*k):0,G=re.x,Q=re.y;if(C>.001){let Me=re.x-A,rt=re.y-P,Le=Math.hypot(Me,rt),mt=1-zo(0,N,Le);if(mt>0&&(j=Math.max(j,At(mt*C*te)*.95),Le>.5)){let Je=V*re.r*1.5*mt*Math.min(2,C);G+=Me/Le*Je,Q+=rt/Le*Je}}if(!(j>.02))continue;let q=At(re.xn),oe=Math.sin(Math.PI*At(ae/_));Q+=B*oe*Math.pow(q,1.5)*Math.min(1,j),G+=$*re.r*Math.sin(re.ph+c*9.4),Q+=$*re.r*Math.cos(re.ph*1.3+c*7.1);let De=re.r*j*(1+H*oe*q),de=re.rot+c*.6,we=Math.cos(de),he=Math.sin(de);nB(t,o,we,he,-he,we,G,Q);let le=i.petalR*De;t.beginPath();for(let Me=0;Me<ne;Me++){let rt=z[Me*2]*De,Le=z[Me*2+1]*De;t.moveTo(rt+le,Le),t.arc(rt,Le,le,0,Math.PI*2)}t.fillStyle=i.petalFill[re.k],t.fill();let ke=i.centreR*De;ke>.05&&(t.beginPath(),t.arc(0,0,ke,0,Math.PI*2),t.fillStyle=i.centreFill[re.k],t.fill())}t.setTransform(1,0,0,1,0,0)}function rB(t,e){let{ctx:n}=t,i=e.adv,r=t.W*t.dpr,s=t.H*t.dpr;n.setTransform(1,0,0,1,0,0);let o=At(vt(i.vignette,0)/100);if(o>0){let l=n.createRadialGradient(r/2,s/2,Math.min(r,s)*.25,r/2,s/2,Math.max(1,Math.hypot(r,s)/2));l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,`rgba(0,0,0,${(o*.85).toFixed(3)})`),n.fillStyle=l,n.fillRect(0,0,r,s)}let a=At(vt(i.grain,0)/100);if(a>0&&e.grain){let l=n.createPattern(e.grain,"repeat");l&&(n.setTransform(1,0,0,1,-Math.floor(Math.random()*128),-Math.floor(Math.random()*128)),n.globalAlpha=a*.35,n.fillStyle=l,n.fillRect(0,0,r+128,s+128),n.globalAlpha=1,n.setTransform(1,0,0,1,0,0))}}var Lu={x:0,y:0,angle:0,tilt:0};function sB(t,e){let n=t.place;n.ox=Math.round(At(vt(e==null?void 0:e.x,Lu.x),-50,50)/100*t.W*t.dpr),n.oy=Math.round(At(vt(e==null?void 0:e.y,Lu.y),-50,50)/100*t.H*t.dpr);let i=At(vt(e==null?void 0:e.angle,Lu.angle),-180,180)*Math.PI/180;n.cos=Math.cos(i),n.sin=Math.sin(i),n.tilt=At(vt(e==null?void 0:e.tilt,Lu.tilt),-60,60)*Math.PI/180}function vt(t,e){return typeof t=="number"&&Number.isFinite(t)?t:e}function oB(t,e,n,i,r){let s=document.createElement("canvas");s.width=Math.max(1,Math.round(t*n)),s.height=Math.max(1,Math.round(e*n));let o=s.getContext("2d"),a=vt(lC.fontSize,160),l=s_(r,a,700);o.font=l.shorthand;let c=String(i!=null?i:"").split(`
`),u=Math.max(1,...c.map(g=>o.measureText(g).width)),f=Math.min(1,t*.86/u,e*.8/(l.lineHeight*c.length));f<1&&(l=s_({...r,fontSize:l.size*f,lineHeight:l.lineHeight/l.size},a,700)),o.setTransform(n,0,0,n,0,0),o.font=l.shorthand,o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff";let h=e/2-l.lineHeight*(c.length-1)/2;c.forEach((g,M)=>o.fillText(g,t/2,h+M*l.lineHeight));let p=Math.ceil(8*n),y=Math.max(0,Math.floor((t/2-t*.47)*n)),x=Math.max(0,Math.floor((h-l.lineHeight)*n)-p),m=Math.min(s.width,Math.ceil((t/2+t*.47)*n)),d=Math.min(s.height,Math.ceil((h+l.lineHeight*c.length)*n)+p),v=Math.max(1,m-y),_=Math.max(1,d-x),S=document.createElement("canvas");S.width=v,S.height=_,S.getContext("2d").drawImage(s,y,x,v,_,0,0,v,_);let T=S.getContext("2d").getImageData(0,0,v,_).data,w=new Float32Array(v*_);for(let g=0;g<v*_;g++)w[g]=T[g*4+3]/255;return{canvas:S,alpha:w,x:y,y:x,w:v,h:_,fontPx:l.size}}function aB(t,e){let n=String(e!=null?e:"").split(",")[0].trim().replace(/["']/g,"");if(!n||/^(system-ui|sans-serif|serif|monospace|cursive|fantasy)$/i.test(n)||!t.head)return Promise.resolve();let i=`gf-${n.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,r=t.getElementById(i);if(r||(r=t.createElement("link"),r.id=i,r.rel="stylesheet",r.href=`https://fonts.googleapis.com/css?family=${encodeURIComponent(n)}:100,200,300,400,500,600,700,800,900&display=swap`,t.head.appendChild(r)),r.sheet)return Promise.resolve();let s=r;return new Promise(o=>{s.addEventListener("load",()=>o(),{once:!0}),s.addEventListener("error",()=>o(),{once:!0})})}function lB(t){t=WU(t);let{speed:e=19,hold:n=0,autoPlay:i=!0,placement:r=Lu,background:s="#000000",style:o}=t,a=(0,fl.useRef)(null),l=(0,fl.useRef)(null),c=(0,fl.useRef)(t);return c.current=t,(0,fl.useEffect)(()=>{let u=a.current,f=l.current,h=f==null?void 0:f.getContext("2d");if(!u||!f||!h)return;let p=rC.current()===rC.canvas,y=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,x={ctx:h,W:0,H:0,dpr:1,sdpr:1,pointer:{x:0,y:0,over:0,down:!1},place:{ox:0,oy:0,cos:1,sin:0,tilt:0,m:new Float64Array([1,0,0,1,0,0]),pc:new Float64Array(2),layer:null,lctx:null}},m=1,d=()=>{let k=u.getBoundingClientRect().width;return u.offsetWidth>0&&k>0?At(k/u.offsetWidth,.1,2):1},v=()=>{x.W=u.offsetWidth,x.H=u.offsetHeight,m=d(),x.sdpr=Math.min(window.devicePixelRatio||1,2),x.dpr=Math.min(x.sdpr*m,3),f.style.width=`${x.W*m}px`,f.style.height=`${x.H*m}px`,f.style.transform=m===1?"":`scale(${1/m})`,f.width=Math.max(1,Math.round(x.W*x.dpr)),f.height=Math.max(1,Math.round(x.H*x.dpr))},_=new ResizeObserver(v);_.observe(u),v();let S=!1,T=k=>{x.pointer.x=k.offsetX/m,x.pointer.y=k.offsetY/m,S=!0},w=()=>{S=!1,x.pointer.down=!1},g=()=>{x.pointer.down=!0},M=()=>{x.pointer.down=!1};f.addEventListener("pointermove",T),f.addEventListener("pointerenter",T),f.addEventListener("pointerleave",w),f.addEventListener("pointerdown",g),window.addEventListener("pointerup",M),window.addEventListener("pointercancel",M);let C=null,A=null,P="",N=0,L=new Set,B=()=>{var de,we;let k=c.current,j=k.font||lC,G=(de=k.text)!=null?de:zU,Q=Object.keys(k).filter(he=>!["text","font","style","play","onComplete","speed","hold","autoPlay","background","placement"].includes(he)),q=JSON.stringify([G,j,x.W,x.H,x.dpr,N,Q.map(he=>k[he])]);if(q===P&&A)return;P=q;let oe=s_(j,160,700).shorthand,De=u.ownerDocument;!L.has(oe)&&((we=De.fonts)!=null&&we.load)&&(L.add(oe),aB(De,j.fontFamily).then(()=>De.fonts.load(oe)).then(()=>N++,()=>{})),C=oB(x.W,x.H,x.dpr,G,j),A=KU(x,C,k)},H=!1,$=OU,V=()=>{H=!0};f.addEventListener("pointerdown",V);let te=0,z=-1,ne=0,re=!0,ae=k=>{var oe,De;if(!re){te=0;return}te=requestAnimationFrame(ae);let j=z<0?0:Math.min((k-z)/1e3,1/20);x.pointer.over+=((S?1:0)-x.pointer.over)*(1-Math.exp(-8*j)),z=k,++ne%30===0&&Math.abs(d()-m)>m*.01&&v(),B();let G=c.current,Q=BU($,{dt:j,animDt:j*(Math.max(0,Math.min(100,vt(G.speed,19)))/50),playDur:y?.2:kU,restoreDur:y?.2:VU,holdS:Math.max(0,Math.min(10,vt(G.hold,0))),play:G.play,clicked:H,onCanvas:p||((oe=G.autoPlay)!=null?oe:!0)===!0});H=!1,$=Q.s,Q.e.completed&&((De=G.onComplete)==null||De.call(G));let q=$.phase==="playing"?$.t:$.phase==="held"?1:$.phase==="restoring"?1-$.t:0;h.setTransform(x.dpr,0,0,x.dpr,0,0),h.clearRect(0,0,x.W,x.H),sB(x,G.placement),C&&A&&JU(x,C,A,q,$.phase)},Pe=new IntersectionObserver(([k])=>{re=k.isIntersecting,re&&!te&&(z=-1,te=requestAnimationFrame(ae))});return Pe.observe(u),te=requestAnimationFrame(ae),()=>{cancelAnimationFrame(te),Pe.disconnect(),f.removeEventListener("pointermove",T),f.removeEventListener("pointerenter",T),f.removeEventListener("pointerleave",w),f.removeEventListener("pointerdown",g),window.removeEventListener("pointerup",M),window.removeEventListener("pointercancel",M),_.disconnect(),f.removeEventListener("pointerdown",V)}},[]),(0,np.jsx)("div",{ref:a,style:{position:"relative",minWidth:1200,minHeight:800,overflow:"hidden",...o},children:(0,np.jsx)("canvas",{ref:l,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",cursor:"pointer",transformOrigin:"0 0",background:s}})})}var cB={background:"#00000000",text:"Hover Me",density:66,flowerSize:88};function o_(t){return(0,np.jsx)(lB,{...cB,...t})}var dr=yt(Ct());var fC=yt(Ct(),1);function Pi(t){let e=(0,fC.useRef)(null);return e.current===null&&(e.current=t()),e.current}var rp=yt(Ct(),1);var dC=typeof window!="undefined";var Go=dC?rp.useLayoutEffect:rp.useEffect;at();var kD=!1;function uz(t){return!!this[t]}function oo(){if(kD)return Lh();let t={animation:["variants",..._a],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},e={};for(let n in t){let i=t[n];e[n]={isEnabled:r=>i.some(uz,r)}}return i1(e),kD=!0,e}function rg(t){let e=oo();for(let n in t)e[n]={...e[n],...t[n]}}var VD=yt(Ct(),1),ec=(0,VD.createContext)({transformPagePoint:t=>t,isStatic:!1,reducedMotion:"never"});var HD=yt(Ct(),1),WD=(0,HD.createContext)({strict:!1});var lg=yt(Sr(),1);at();var gi=yt(Ct(),1);a_();var XD=yt(Ct(),1),Dr=(0,XD.createContext)({});var sg=yt(Ct(),1);at();function qD(t,e){if(so(t)){let{initial:n,animate:i}=t;return{initial:n===!1||ps(n)?n:void 0,animate:ps(i)?i:void 0}}return t.inherit!==!1?e:{}}function $D(t){let{initial:e,animate:n}=qD(t,(0,sg.useContext)(Dr));return(0,sg.useMemo)(()=>({initial:e,animate:n}),[YD(e),YD(n)])}function YD(t){return Array.isArray(t)?t.join(" "):t}at();var nc=yt(Ct(),1);at();var jD=yt(Ct(),1);function d1(t,e,n){for(let i in e)!ft(e[i])&&!Dh(i,n)&&(t[i]=e[i])}function hz(t,e){return(0,jD.useMemo)(()=>({...Bh(no,e,t).style}),[e])}function fz(t,e){let n=t.style||{},i={};return d1(i,n,t),Object.assign(i,hz(t,e)),i}function KD(t,e){let n={},i=fz(t,e);return t.drag&&t.dragListener!==!1&&(n.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=t.drag===!0?"none":`pan-${t.drag==="x"?"y":"x"}`),t.tabIndex===void 0&&(t.onTap||t.onTapStart||t.whileTap)&&(n.tabIndex=0),n.style=i,n}at();var ZD=yt(Ct(),1);function JD(t,e,n,i){let r=(0,ZD.useMemo)(()=>{let{attrs:s,style:o}=Bh(f1,e,t,i);return{...s,style:{...o}}},[e]);if(t.style){let s={};return d1(s,t.style,t),{...r,style:{...s,...r.style}}}return r}at();var dz=new Set(["animate","exit","variants","initial","style","values","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","tap","propagate","ignoreStrict","viewport","pinch"]);function kh(t){return t.startsWith("while")||t.startsWith("drag")&&t!=="draggable"||t.startsWith("layout")||t.startsWith("onTap")||t.startsWith("onPan")||t.startsWith("onLayout")||dz.has(t)}function pz(t,e){var n;return t.startsWith("on")?!kh(t):(n=e==null?void 0:e(t))!=null?n:!kh(t)}function QD(t,e,n,i){let r={};for(let s in t)if(!(s==="values"&&typeof t.values=="object")&&!ft(t[s])){if(s==="fx"){t.fx&&(r.fx="");continue}(pz(s,i)||n===!0&&kh(s)||!e&&!kh(s)||t.draggable&&s.startsWith("onDrag"))&&(r[s]=t[s])}return r}var e2=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function tc(t){return typeof t!="string"||t.includes("-")?!1:!!(e2.indexOf(t)>-1||/[A-Z]/u.test(t))}function t2(t,e,n,{latestValues:i},r,s=!1,o,a){let c=((o!=null?o:tc(t))?JD:KD)(e,i,r,t),u=QD(e,typeof t=="string",s,a),{children:f}=e,h=(0,nc.useMemo)(()=>ft(f)?f.get():f,[f]);return(0,nc.createElement)(t,t!==nc.Fragment?{...u,...c,ref:n,children:h}:{children:h})}at();at();var p1=yt(Ct(),1);sp();function mz({scrapeMotionValuesFromProps:t},e,n,i){let r={};return{latestValues:gz(e,n,i,t,r),motionValues:r}}function gz(t,e,n,i,r){let s={},o=i(t,{});for(let p in o)s[p]=r[p]=ga(o[p]);let{initial:a,animate:l}=t,c=so(t),u=Ih(t);e&&u&&!c&&t.inherit!==!1&&(a===void 0&&(a=e.initial),l===void 0&&(l=e.animate));let f=n?n.initial===!1:!1;f=f||a===!1;let h=f?l:a;if(h&&typeof h!="boolean"&&!ds(h)){let p=Array.isArray(h)?h:[h];for(let y=0;y<p.length;y++){let x=oh(t,p[y]);if(x){let{transitionEnd:m,transition:d,...v}=x;for(let _ in v){let S=v[_];if(Array.isArray(S)){let T=f?S.length-1:0;S=S[T]}S!==null&&(s[_]=_==="opacity"&&S===0&&!f&&!o.opacity?.001:S)}for(let _ in m)s[_]=m[_]}}}return s}var og=t=>(e,n)=>{let i=(0,p1.useContext)(Dr),r=(0,p1.useContext)(dl),s=()=>mz(t,e,i,r);return n?s():Pi(s)};var n2=og({scrapeMotionValuesFromProps:Sa});at();var i2=og({scrapeMotionValuesFromProps:Fh});function m1(t,e,n=(i,r)=>i===r){if(t===e)return!0;let i=t==null?void 0:t.constructor;if(!e||i!==e.constructor||i!==Object&&i!==Array)return!1;let r=0;for(let s in e)if(r++,!n(t[s],e[s]))return!1;for(let s in t)r--;return!r}var r2=Symbol.for("motionComponentSymbol");var Ma=yt(Ct(),1);function s2(t,e,n){let i=(0,Ma.useRef)(n);(0,Ma.useInsertionEffect)(()=>{i.current=n});let r=(0,Ma.useRef)(null);return(0,Ma.useCallback)(s=>{var a;s&&((a=t.onMount)==null||a.call(t,s)),e&&(s?e.mount(s):e.unmount());let o=i.current;if(typeof o=="function")if(s){let l=o(s);typeof l=="function"&&(r.current=l)}else r.current?(r.current(),r.current=null):o(s);else o&&(o.current=s)},[e])}at();var ii=yt(Ct(),1);sp();ag();function a2(t,e,n,i,r,s){var _,S;let{visualElement:o,project:a}=(0,ii.useContext)(Dr),l=(0,ii.useContext)(WD),c=(0,ii.useContext)(dl),u=(0,ii.useContext)(ec),f=u.reducedMotion,h=u.skipAnimations,p=(0,ii.useRef)(null),y=(0,ii.useRef)(!1);i=i||l.renderer,!p.current&&i&&(p.current=i(t,{visualState:e,parent:o,props:n,presenceContext:c,blockInitialAnimation:c?c.initial===!1:!1,reducedMotionConfig:f,skipAnimations:h,isSVG:s}),y.current&&p.current&&(p.current.manuallyAnimateOnMount=!0));let x=p.current,m=(0,ii.useContext)(ic);x&&r&&(x.type==="html"||x.type==="svg")&&(a==null||a(),r.create(x,n,m)),(0,ii.useInsertionEffect)(()=>{x&&x.props!==n&&x.update(n,c)});let d=n[ch],v=(0,ii.useRef)(!!d&&typeof window!="undefined"&&!((_=window.MotionHandoffIsComplete)!=null&&_.call(window,d))&&((S=window.MotionHasOptimisedAnimation)==null?void 0:S.call(window,d)));return Go(()=>{var T;!y.current||!x||((T=x.animationState)==null||T.animateChanges(),x.enteringChildren=void 0)},[]),Go(()=>{var T;y.current=!0,x&&(window.MotionIsMounted=!0,x.updateFeatures(),x.scheduleRenderMicrotask(),v.current&&((T=x.animationState)==null||T.animateChanges()))}),(0,ii.useEffect)(()=>{var T;x&&(v.current||((T=x.animationState)==null||T.animateChanges()),v.current&&(queueMicrotask(()=>{var w;(w=window.MotionHandoffMarkAsComplete)==null||w.call(window,d)}),v.current=!1),x.enteringChildren=void 0)}),x}function g1(t,{forwardMotionProps:e=!1,type:n}={},i,r,s){var f,h;i&&rg(i);let o=n?n==="svg":tc(t),a=o?i2:n2;function l(p,y){var w,g;let x,m=xz(p);Pi(()=>{var M,C;return!!((C=(M=va.current)==null?void 0:M.sharedNodes.get(m))!=null&&C.lead)&&p.initial})&&(p={...p,initial:!1});let d={...(0,gi.useContext)(ec),...p,layoutId:m},{isStatic:v,isValidProp:_}=d,S=$D(p),T=a(p,v);if(v&&yz(p),!v&&typeof window!="undefined"){let M=s==null?void 0:s(d,S),C=(0,gi.useRef)(void 0),A=_z(d);S.visualElement=a2(t,T,d,r,A.ProjectionNode,o),(A.isEnabled||(g=(w=S.visualElement)==null?void 0:w.projection)!=null&&g.options.layoutId)&&(x=C.current||(C.current=M||A.MeasureLayout))}return(0,lg.jsxs)(Dr.Provider,{value:S,children:[x&&S.visualElement?(0,lg.jsx)(x,{visualElement:S.visualElement,...d}):null,t2(t,p,s2(T,S.visualElement,y),T,v,e,o,_)]})}l.displayName=`motion.${typeof t=="string"?t:`create(${(h=(f=t.displayName)!=null?f:t.name)!=null?h:""})`}`;let c=(0,gi.forwardRef)(l),u=typeof t=="string"?(0,gi.memo)(c,vz):c;return u[r2]=t,u}function yz(t){let[,e]=(0,gi.useReducer)(n=>n+1,0);(0,gi.useEffect)(()=>{let n=[],i=()=>queueMicrotask(e),r=(s={})=>{for(let o in s){let a=s[o];ft(a)&&n.push(a.on("change",i))}};return r(t),r(t.style),()=>n.forEach(s=>s())})}var vz=(t,e)=>!e.layout&&e.layoutId===void 0&&!e.drag&&m1(t,e,m1);function xz({layoutId:t}){let e=(0,gi.useContext)(ip).id;return e&&t!==void 0?e+"-"+t:t}function _z(t){let{drag:e,layout:n}=oo();return{...e,...n,isEnabled:(e==null?void 0:e.isEnabled(t))||(n==null?void 0:n.isEnabled(t))}}function l2(t,e,n){if(typeof Proxy=="undefined")return g1;let i=new Map,r=(o,a)=>g1(o,a,t,e,n),s=r;return new Proxy(s,{get:(o,a)=>a==="create"?r:(i.has(a)||i.set(a,r(a)),i.get(a))})}at();var c2=yt(Ct(),1);var u2=(t,e)=>{var i;return((i=e.isSVG)!=null?i:tc(t))?new Oh(e):new Nh(e,{allowProjection:t!==c2.Fragment})};at();var cg=class extends wn{constructor(e){super(e),e.animationState||(e.animationState=h1(e))}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();ds(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){var e;this.node.getProps().animate!==((e=this.node.prevProps)==null?void 0:e.animate)&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}};at();function fg(t,e,n,i,r){let{props:s}=t,o="while"+n;!r&&t.animationState&&s[o]&&t.animationState.setActive(o,i==="Start");let a=s["on"+n+i];a&&Be.postRender(()=>a(e,Kl(e)))}var dg=class extends wn{mount(){let{current:e}=this.node;e&&(this.unmount=ZM(e,(n,i)=>(fg(this.node,i,"Hover","Start"),r=>fg(this.node,r,"Hover","End"))))}unmount(){}};at();We();var pg=class extends wn{onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Mr(mi(this.node.current,"focus",()=>this.onFocus()),mi(this.node.current,"blur",()=>this.onBlur()))}unmount(){}};at();function _1(t,e,n,i){t.current instanceof HTMLButtonElement&&t.current.disabled||fg(t,e,"Tap",n,i)}var mg=class extends wn{constructor(){super(...arguments),this.options={}}mount(){let{current:e}=this.node;e&&(this.update(),this.unmount=t1(e,(n,i)=>(_1(this.node,i,"Start"),{onComplete:(r,{success:s})=>_1(this.node,r,s?"":"Cancel"),onRepeat:()=>_1(this.node,i,"",!0)}),this.options))}update(){let{options:e,node:n}=this,{globalTapTarget:i,propagate:r,tap:s}=n.props;for(let o in e)delete e[o];Object.assign(e,s,{useGlobalTarget:i,stopPropagation:(r==null?void 0:r.tap)===!1})}unmount(){}};at();var y2=new WeakMap;function Mz({root:t,...e}){let n=t||document,i=y2.get(n);i||y2.set(n,i={});let r=JSON.stringify(e);if(!i[r]){let s=new WeakMap;i[r]={handlers:s,observer:new IntersectionObserver(o=>{for(let a=0;a<o.length;a++){let l=o[a],c=s.get(l.target);typeof c=="function"?c(l):c==null||c.forEach(u=>u(l))}},{root:t,...e})}}return i[r]}function wz({observer:t,handlers:e},n,i){let r=e.get(n);r?(t.unobserve(n),typeof r=="function"?e.set(n,new Set([r,i])):r.add(i)):e.set(n,i),t.observe(n)}function Tz({observer:t,handlers:e},n,i){let r=e.get(n);if(r){if(typeof r=="function"){if(r!==i)return}else if(!r.delete(i)||r.size)return;e.delete(n),t.unobserve(n)}}function gg(t,e,n){let i=Mz(e);return wz(i,t,n),()=>Tz(i,t,n)}var Ez={some:0,all:1},yg=class extends wn{startObserver(){var l;(l=this.stopObserver)==null||l.call(this);let{viewport:e={}}=this.node.getProps(),{root:n,margin:i,amount:r="some",once:s}=e;if(s&&this.hasEnteredView)return;let o={root:n?n.current:void 0,rootMargin:i,threshold:typeof r=="number"?r:Ez[r]},a=c=>{var y,x;let{isIntersecting:u}=c;if(!this.isInView==!u||(this.isInView=u,s&&!u&&this.hasEnteredView))return;u&&(this.hasEnteredView=!0,s&&((y=this.stopObserver)==null||y.call(this))),(x=this.node.animationState)==null||x.setActive("whileInView",u);let{onViewportEnter:f,onViewportLeave:h}=this.node.getProps(),p=u?f:h;p==null||p(c)};this.stopObserver=gg(this.node.current,o,a)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver=="undefined")return;let{props:e,prevProps:n}=this.node;["amount","margin","root"].some(bz(e,n))&&this.startObserver()}unmount(){var e;(e=this.stopObserver)==null||e.call(this),this.hasEnteredView=!1,this.isInView=!1}};function bz({viewport:t={}},{viewport:e={}}={}){return n=>t[n]!==e[n]}var v2={inView:{Feature:yg},tap:{Feature:mg},focus:{Feature:pg},hover:{Feature:dg}};at();at();at();var oc=yt(Ct(),1);function Vh(t){let e=Pi(()=>vn(t)),{isStatic:n}=(0,oc.useContext)(ec);if(n){let[,i]=(0,oc.useState)(t);(0,oc.useEffect)(()=>e.on("change",i),[])}return e}function xg(t,e){let n=Vh(e()),i=()=>n.set(e());return i(),Go(()=>{let r=()=>Be.preRender(i,!1,!0),s=t.map(o=>o.on("change",r));return i(),()=>{s.forEach(o=>o()),Qt(i)}}),n}at();function T2(t){Ol.current=[],t();let e=xg(Ol.current,t);return Ol.current=void 0,e}at();function _g(t,e,n,i){if(typeof t=="function")return T2(t);if(n!==void 0&&!Array.isArray(n)&&typeof e!="function")return Lz(t,e,n,i);let o=typeof e=="function"?e:n1(e,n,i),a=Array.isArray(t)?E2(t,o):E2([t],([c])=>o(c)),l=Array.isArray(t)?void 0:t.accelerate;if(l&&!l.isTransformed&&typeof e!="function"&&Array.isArray(n)&&(i==null?void 0:i.clamp)!==!1&&!(i!=null&&i.mixer)){let c=i==null?void 0:i.ease;a.accelerate={...l,times:[0,...e,1],keyframes:[n[0],...n,n[n.length-1]],isTransformed:!0,...c?{ease:Array.isArray(c)?[c[0],...c]:c}:{}}}return a}function E2(t,e){let n=Pi(()=>[]);return xg(t,()=>{n.length=0;let i=t.length;for(let r=0;r<i;r++)n[r]=t[r].get();return e(n)})}function Lz(t,e,n,i){let r=Pi(()=>Object.keys(n)),s=Pi(()=>({}));for(let o of r)s[o]=_g(t,e,n[o],i);return s}We();at();at();We();at();at();We();at();function zh(t){return typeof t=="object"&&!Array.isArray(t)}function Sg(t,e,n,i){return t==null?[]:typeof t=="string"&&zh(e)?fh(t,n,i):t instanceof NodeList?Array.from(t):Array.isArray(t)?t.filter(r=>r!=null):[t]}function b2(t,e,n){return t*(e+1)+n*e}function w1(t,e){if(e.has(t))return e.get(t);let[,n,i]=t.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(n)?Math.max(0,e.get(n)+parseFloat(i)):void 0}function A2(t,e,n,i){var r;return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,t+parseFloat(e)):e==="<"?n:e.startsWith("<")?Math.max(0,n+parseFloat(e.slice(1))):(r=w1(e,i))!=null?r:t}at();We();function Iz(t,e,n){for(let i=0;i<t.length;i++){let r=t[i];r.at>e&&r.at<n&&(Li(t,r),i--)}}function R2(t,e,n,i,r,s){let o=C2.get(t);if(o===void 0){o=-1/0;for(let{at:a}of t)a>o&&(o=a)}o>r&&Iz(t,r,s);for(let a=0;a<e.length;a++){let l=et(r,s,i[a]);l>o&&(o=l),t.push({value:e[a],at:l,easing:Ou(n,a)})}C2.set(t,o)}var C2=new WeakMap;function P2(t,e,n=0){let i=e+1+e*n;for(let r=0;r<t.length;r++)t[r]=t[r]/i}function L2(t,e){return t.at===e.at?t.value===null?1:e.value===null?-1:0:t.at-e.at}var Dz="easeInOut",Nz=20;function N2(t,{defaultTransition:e={},...n}={},i,r,s){let o=e.duration||.3,a=new Map,l=new Map,c={},u=new Map,f=0,h=0,p=0,y=(d,v)=>{let _=v,S=T=>typeof T=="number"?v+T:A2(h,T,f,u);for(let T=0;T<d.length;T++){let w=d[T];if(typeof w=="string"){u.set(w,h);continue}else if(!Array.isArray(w)){let N=w.at===void 0?h:S(w.at);"sequence"in w?(f=h=N,h=y(w.sequence,N),f=N,_=Math.max(_,h)):u.set(w.name,N);continue}let[g,M,C={}]=w;C.at!==void 0&&(h=S(C.at));let A=0,P=(N,L,B,H=0,$=0)=>{let V=Fz(N),{delay:te=0,times:z=ta(V),type:ne=e.type||"keyframes",repeat:re,repeatType:ae,repeatDelay:Pe=0,...k}=L,{ease:j=e.ease||"easeOut",duration:G}=L;B.mixer||(B.mixer=L.mixer);let Q=typeof te=="function"?te(H,$):te,q=V.length,oe=ua(ne)?ne:r==null?void 0:r[ne||"keyframes"];if(q<=2&&oe){let he=100;if(q===2&&Bz(V)){let Me=V[1]-V[0];he=Math.abs(Me)}let le={...e,...k};G!==void 0&&(le.duration=Ft(G));let ke=Zo(le,he,oe);j=ke.ease,G=ke.duration}G!=null||(G=o);let De=h+Q;z.length===1&&z[0]===0&&(z[1]=1);let de=z.length-V.length;if(de>0&&nM(z,de),V.length===1&&V.unshift(null),re&&re<Nz){let he=G>0?Pe/G:0;G=b2(G,re,Pe);let le=[...V],ke=[...z];j=Array.isArray(j)?[...j]:[j];let Me=[...j],rt=ae==="reverse"||ae==="mirror",Le=le,mt=Me;rt&&(Le=[...le].reverse(),ae==="reverse"&&(mt=[...Me].reverse().map(Je=>typeof Je=="function"?qo(Je):Je)));for(let Je=0;Je<re;Je++){let gt=rt&&Je%2===0,xt=gt?Le:le,ct=gt?mt:Me,O=(Je+1)*(1+he);he>0&&(V.push(V[V.length-1]),z.push(O),j.push("linear")),V.push(...xt);for(let ut=0;ut<xt.length;ut++)z.push(ke[ut]+O),j.push(ut===0?"linear":Ou(ct,ut-1))}P2(z,re,he)}let we=De+G;R2(B,V,j,z,De,we),A=Math.max(Q+G,A),p=Math.max(we,p)};if(ft(g)){let N=I2(g,l);P(M,C,D2("default",N))}else{let N=Sg(g,M,i,c),L=N.length;for(let B=0;B<L;B++){M=M,C=C;let H=N[B],$=I2(H,l);for(let V in M)P(M[V],Oz(C,V),D2(V,$),B,L)}}f=h,h+=A,_=Math.max(_,h)}return _};y(t,0),s&&(s.duration=p,s.labels=u);let{type:x,...m}=e;return l.forEach((d,v)=>{for(let _ in d){let S=d[_];S.sort(L2);let T=[],w=[],g=[];for(let C=0;C<S.length;C++){let{at:A,value:P,easing:N}=S[C];T.push(P),w.push(Ii(0,p,A)),g.push(N||"easeOut")}w[0]!==0&&(w.unshift(0),T.unshift(T[0]),g.unshift(Dz)),w[w.length-1]!==1&&(w.push(1),T.push(null)),a.has(v)||a.set(v,{keyframes:{},transition:{}});let M=a.get(v);M.keyframes[_]=T,M.transition[_]={...m,duration:p,ease:g,times:w,mixer:S.mixer||e.mixer,...n}}}),a}function I2(t,e){return!e.has(t)&&e.set(t,{}),e.get(t)}function D2(t,e){return e[t]||(e[t]=[]),e[t]}function Fz(t){return Array.isArray(t)?t:[t]}function Oz(t,e){return t&&t[e]?{...t,...t[e]}:{...t}}var Uz=t=>typeof t=="number",Bz=t=>t.every(Uz);at();function kz(t,e){return ft(t)||typeof t=="number"||typeof t=="string"&&!zh(e)}function Mg(t,e,n,i,r){var o,a;let s=[];if(kz(t,e))s.push(Uh(t,zh(e)&&e.default||e,n&&(n.default||n)));else{if(t==null)return s;let l=Sg(t,e,i),c=l.length,u=r||{};for(let f=0;f<c;f++){let h=l[f],p=typeof(n==null?void 0:n.delay)=="function"?{...n,delay:n.delay(f,c)}:n;h instanceof Element?s.push(...xM(h,e,p,void 0,u)):s.push(...oM((o=sM(h))!=null?o:_M,h,e,p,void 0,u))}r||((a=u.animation)==null||a.start())}return s}function F2(t,e,n,i){var c,u,f;let r=[],s=t.map(h=>{if(Array.isArray(h)&&typeof h[0]=="function"){let p=h[0],y=vn(0);return y.on("change",p),h.length===1?[y,[0,1]]:h.length===2?[y,[0,1],h[1]]:[y,h[1],h[2]]}return h}),o=N2(s,e,n,{spring:di},i),a=(u=e==null?void 0:e.reduceMotion)!=null?u:(c=e==null?void 0:e.defaultTransition)==null?void 0:c.reduceMotion,l={};return o.forEach(({keyframes:h,transition:p},y)=>{r.push(...Mg(y,h,{...p,reduceMotion:a},void 0,l))}),(f=l.animation)==null||f.start(),r}var O2=0;function ac({repeat:t=0,repeatDelay:e=0,repeatType:n="loop",delay:i=0},r,s,o){let a=r+e,l=o===void 0;if(l){let c=Math.max(0,s-i);o=a&&c>0?Math.min(t,Math.ceil(c/a-1e-9)-1):0,s=Math.min(c-o*a,r)}return n!=="loop"&&o%2&&(s=r-s),[o,l?s:i+o*a+s]}function Vz(t,e){let n=[...t],i=typeof n[0]=="function"?Math.max(1,n.length-1):2;return n[i]={...n[i],at:e},n}var U2=(t,e)=>e===void 0?t:{name:t,at:e};function B2(t){t.pause(),t.time=0,t.stop()}var Gh=class t{constructor(e=[],n={},i){this.options=n,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Yn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{var r;this.flush(),(r=this.group)==null||r.stop()},ca(),this.isPaused=n.autoplay===!1,this.newFinished(),e.forEach(r=>this.add(r)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new pl(i),this.watch()):(this.invalidate(),this.flush())}add(e,n){return e instanceof t&&e.adopt(this),this.push({item:e,at:n})}call(e,n){return this.push({item:e,at:n,marker:{name:"_m"+O2++,time:0,callback:e}})}addPause(e,n){return this.push({item:n||{},at:e,marker:{name:"_m"+O2++,time:0,callback:n,pause:!0}})}move(e,n){return this.entries.forEach(i=>{i.item===e&&(i.at=n)}),this.invalidate()}remove(e){return e instanceof t&&(e.parent=void 0),this.entries=this.entries.filter(n=>n.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let n=this.resolve(e),i=this.iterationDuration,r=this.time,[s]=ac(this.options,i,r),o=ac(this.options,i,n,s)[1],a=Math.abs(this.speed);return this.speed=o<r?-a:a,this.stopAt=n,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){var e,n;return(n=(e=this.active())==null?void 0:e.time)!=null?n:0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){var e,n;return(n=(e=this.active())==null?void 0:e.state)!=null?n:"idle"}get startTime(){var e,n;return(n=(e=this.active())==null?void 0:e.startTime)!=null?n:null}play(){var e;this.flush(),this.isPaused=!1,(e=this.group)==null||e.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){var e;this.flush(),this.isPaused=!0,(e=this.group)==null||e.pause()}cancel(){var e;this.flush(),(e=this.group)==null||e.cancel()}complete(){var e;this.flush(),(e=this.group)==null||e.complete()}attachTimeline(e){var n;return ES(),this.flush(),this.scrollTimeline=e,this.detachScroll=(n=this.group)==null?void 0:n.attachTimeline(e),()=>{var i;this.scrollTimeline=void 0,(i=this.detachScroll)==null||i.call(this)}}then(e,n){return this.finished.then(e,n)}active(){var e;return this.flush(),(e=this.group)!=null&&e.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(B2(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){var A,P;let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let n=this.group,i=0;n&&(this.isRebuilding=!0,this.scrollTimeline?((A=this.detachScroll)==null||A.call(this),n.cancel()):(i=n.animations.length?n.time:0,B2(n)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:s,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:u,...f}=this.options,h={};(u==null?void 0:u.reduceMotion)!==void 0&&(h.reduceMotion=u.reduceMotion),(u==null?void 0:u.skipAnimations)!==void 0&&(h.skipAnimations=u.skipAnimations),Object.assign(h,f);let p=new Map,y={},x=Yn.current;Yn.current=this.motionScope;let m;try{m=F2(this.toSequence(p),{defaultTransition:r,...h},u,y)}finally{Yn.current=x}let d=y.labels,v=(P=h.duration)!=null?P:y.duration,_=y.duration?v/y.duration:1;if(d.forEach((N,L)=>d.set(L,N*_)),this.markers=[],p.forEach((N,L)=>{N.time=d.get(L),d.delete(L),v=Math.max(v,N.time),this.markers.push(N)}),this.markers.sort((N,L)=>N.time-L.time),this.labels=d,this.totalDuration=v,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let N=this.clock=vn(0);N.on("change",L=>N===this.clock&&this.onClock(L)),m.unshift(this.clockAnimation=Uh(N,[0,v],{...h,duration:v,ease:"linear"}))}let S=this.group=new pl(m),{delay:T=0,repeat:w=0,repeatDelay:g=0}=this.options,[M,C]=ac(this.options,e,i);i>T&&(i=ac(this.options,v,Math.min(C,v),M)[1]),this.isDone&&i<T+(w+1)*(v+g)-g&&this.newFinished(),this.scrollTimeline?this.detachScroll=S.attachTimeline(this.scrollTimeline):(S.speed=this.playbackSpeed,this.isPaused&&S.pause(),i&&(S.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(e){return this.entries.map(({item:n,at:i,marker:r})=>r?(e.set(r.name,r),U2(r.name,i)):n instanceof t?{sequence:n.toSequence(e),at:i}:typeof n=="string"?U2(n,i):i===void 0?n:Array.isArray(n)?Vz(n,i):{...n,at:i})}resolve(e){var n;return this.flush(),typeof e=="number"?e:(n=w1(e,this.labels))!=null?n:this.time}currentRepeat(){var e,n;return ac(this.options,this.totalDuration,(n=(e=this.clockAnimation)==null?void 0:e.time)!=null?n:0)[0]}onClock(e){let n=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:i,onRepeat:r,repeatType:s="loop"}=this.options;i==null||i(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(s==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(n,c))return;this.repeatIndex+=a,r==null||r(),n=s==="loop"?l?-1:1/0:c}this.cross(n,e)}cross(e,n){var o;if(e===n)return;let i=n>e,r=a=>i?a>e&&a<=n:a<e&&a>=n;this.stopAt!==void 0&&r(this.stopAt)&&(n=this.stopAt);let s=i?this.markers:[...this.markers].reverse();for(let a of s)if(r(a.time)&&((o=a.callback)==null||o.call(a,i?1:-1),a.pause))return this.pauseAt(a.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=ac(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:n,onReverseComplete:i}=this.options,r=this.speed<0&&i||n,s=this.resolveFinished;r==null||r(),s()})}newFinished(){var i;this.isDone=!1,this.finished=new Promise(r=>{this.resolveFinished=r});let{scope:e}=this.options,n=(i=this.motionScope)==null?void 0:i.add(()=>{this.isKilled=!0,this.stop()});e==null||e.animations.push(this),this.finished.then(()=>{n==null||n(),e&&Li(e.animations,this)})}};function zz(t){return Array.isArray(t)&&t.some(e=>Array.isArray(e)||(e==null?void 0:e.sequence))}function k2(t={}){let{scope:e,reduceMotion:n,skipAnimations:i}=t;function r(s,o,a){var f,h,p,y;let l=(f=Yn.current)==null?void 0:f.transition,c={};n!==void 0&&(c.reduceMotion=n),i!==void 0&&(c.skipAnimations=i);let u;if(zz(s)){let x={...c,...o,scope:e};l&&(x.defaultTransition={...l,...x.defaultTransition}),x.reduceMotion=(y=(p=o==null?void 0:o.reduceMotion)!=null?p:(h=x.defaultTransition)==null?void 0:h.reduceMotion)!=null?y:n,u=new Gh(s,x)}else{let{onComplete:x,...m}=a||{},d={...c,...l,...m},{onUpdate:v}=m,_=typeof s=="number"||typeof s=="string"&&(typeof o=="string"||Array.isArray(o))?[v||(()=>{}),Array.isArray(o)?o:[s,o],{...d,onUpdate:void 0}]:[s,o,d];u=new Gh([_],{...c,onComplete:x,scope:e},Mg(s,o,d,e))}return u}return r}var T1=Object.assign(k2(),{addEffect:rM,removeEffect:gm});var lc=yt(Ct(),1);function E1(t,{root:e,margin:n,amount:i,once:r=!1,initial:s=!1}={}){let[o,a]=(0,lc.useState)(s),[l,c]=(0,lc.useState)({});return(0,lc.useEffect)(()=>{let u=l.current=t.current;if(!u||r&&o)return;let f=!1,h=gg(u,{root:e&&e.current||void 0,rootMargin:n,threshold:typeof i=="number"?i:i==="all"?1:0},p=>{p.isIntersecting!==f&&(f=p.isIntersecting,a(f),r&&f&&h())});return h},[e,t,n,r,i,l]),(0,lc.useEffect)(()=>{t.current!==l.current&&(r||a(!1),c({}))}),o}var V2=yt(Sr(),1);at();var Hh=yt(Ct(),1);GD();a_();ag();var Tg=new WeakMap,wg=()=>{var t,e;return(e=(t=Lh().layout)==null?void 0:t.Lifecycle)==null?void 0:e.prototype},b1=class extends Hh.Component{componentDidMount(){Tg.set(this.props.visualElement,this),this.attach(),this.release()}attach(){var e;(e=wg())==null||e.attach.call(this)}getSnapshotBeforeUpdate(e){var n;return((n=wg())==null?void 0:n.getSnapshotBeforeUpdate.call(this,e))||null}componentDidUpdate(){var e;(e=wg())==null||e.componentDidUpdate.call(this),this.release()}release(){this.node||this.props.isPresent||queueMicrotask(()=>this.safeToRemove())}componentWillUnmount(){var e;Tg.delete(this.props.visualElement),(e=wg())==null||e.componentWillUnmount.call(this)}safeToRemove(){var e,n;(n=(e=this.props).safeToRemove)==null||n.call(e)}render(){return null}};function Eg(t){let[e,n]=zD(),i=(0,Hh.useContext)(ip);return(0,V2.jsx)(b1,{...t,layoutGroup:i,switchLayoutGroup:(0,Hh.useContext)(ic),isPresent:e,safeToRemove:n})}We();var A1=yt(Ct(),1);ag();var z2=new WeakMap,bg=new Set;function C1(t,e,n){var s;let{projection:i}=t||{};if(!t||i&&!i.isMeasureOnly)return;C1(t.parent,e,n);let{current:r}=t;t.current=n?null:r,e.create(t,t.props,(s=z2.get(t))==null?void 0:s.promotion),t.current=r,t.projection!==i&&(n?n.push(t):G2(t))}var G2=t=>{var e;t.current&&t.projection.mount(t.current),(e=Tg.get(t))==null||e.attach()},Ag=(t,e)=>{let{visualElement:n}=t.context,{layout:i,drag:r}=oo(),s=(i==null?void 0:i.ProjectionNode)||(r==null?void 0:r.ProjectionNode);n&&z2.set(n,t),s&&C1(n,s,e)},H2=t=>{let e=oo(),n=[];for(let i of bg)Ag(i,n);n.forEach(G2);for(let{context:i}of bg){let r=i.visualElement;r.current&&t.some(s=>{var o;return(o=e[s])==null?void 0:o.isEnabled(r.props)})&&r.updateFeatures()}},Gz=()=>{let t={mount:()=>(bg.add(t),Ag(t),()=>bg.delete(t))};return t},Hz=5e3,Wz=(t,e)=>{var r;let n=t[e];if(n.promise)return n.promise;let i=(r=n.whileLoading)==null?void 0:r.call(n);return n.promise=n.load().then(s=>{rg(s),n.isLoaded=!0},s=>{throw n.promise=void 0,n.failedAt=Date.now(),h_(!1,`${e} failed to load. A page reload may be needed: ${s}`),s}),n.promise.then(()=>H2(n.keys),Pt).finally(i),n.promise};function W2(t,e,n){var a,l,c;let i=Pi(Gz),r=(0,A1.useContext)(Dr);i.promotion=(0,A1.useContext)(ic),e.visualElement||(e.visualElement=(a=i.context)==null?void 0:a.visualElement),i.context=e,e.project||(e.project=()=>Ag(i)),Go(i.mount,[]);let s=oo();for(let u in n){let f=n[u],h=s[f.keys[0]];if(h.Feature||h.ProjectionNode){f.isLoaded||(f.isLoaded=!0,queueMicrotask(()=>H2(f.keys)));continue}f.promise||f.failedAt>Date.now()-Hz||!f.keys.some(p=>{var y;return(y=s[p])==null?void 0:y.isEnabled(t)})||Wz(n,u).catch(Pt)}let o=((l=s.layout)==null?void 0:l.ProjectionNode)||((c=s.drag)==null?void 0:c.ProjectionNode);return r.project?r.project():o&&C1(r.visualElement,o),Ag(i),Eg}y1();var Y2={layout:{keys:["layout"],load:()=>Promise.resolve().then(()=>(q2(),X2)).then(t=>t.layout)},drag:{keys:["drag","pan"],whileLoading:d2,load:()=>Promise.resolve().then(()=>(w2(),M2)).then(t=>t.dragMeasure)}};var Cg=l2(Object.assign({animation:{Feature:cg},layout:{MeasureLayout:Eg}},v2),u2,(t,e)=>W2(t,e,Y2));var _3=0,sw=1,S3=2;var ff=1,M3=2,Lc=3,xo=0,jn=1,Vi=2,Ia=0,Ic=1,ow=2,aw=3,lw=4,U0=5;var Ms=100,w3=101,T3=102,E3=103,b3=104,A3=200,B0=201,C3=202,k0=203,cw=204,uw=205,R3=206,P3=207,L3=208,I3=209,D3=210,N3=211,F3=212,O3=213,U3=214,r0=0,s0=1,o0=2,wc=3,a0=4,l0=5,c0=6,u0=7,hw=0,B3=1,k3=2,Hr=0,fw=1,dw=2,pw=3,mw=4,gw=5,yw=6,vw=7;var xw=300,ws=301,_o=302,df=303,pf=304,h0=1e3,Or=1001,f0=1002,jt=1003,V0=1004;var _w=1005;var xn=1006,V3=1007;var Da=1008;var Kn=1009,Sw=1010,Mw=1011,Dc=1012,z0=1013,hr=1014,zi=1015,Si=1016,G0=1017,H0=1018,Na=1020,ww=35902,Tw=35899,Ew=1021,bw=1022,fr=1023,Vr=1026,Wr=1027,Aw=1028,W0=1029,So=1030,X0=1031;var q0=1033,mf=33776,gf=33777,yf=33778,vf=33779,Y0=35840,$0=35841,j0=35842,K0=35843,Z0=36196,J0=37492,Q0=37496,ey=37488,ty=37489,xf=37490,ny=37491,iy=37808,ry=37809,sy=37810,oy=37811,ay=37812,ly=37813,cy=37814,uy=37815,hy=37816,fy=37817,dy=37818,py=37819,my=37820,gy=37821,yy=36492,vy=36494,xy=36495,_y=36283,Sy=36284,_f=36285,My=36286;var $h=2300,d0=2301,n0=2302,J1=2303,Q1=2400,ew=2401,tw=2402;var z3=3200;var Cw=0,G3=1,Ts="",xi="srgb",Ca="srgb-linear",jh="linear",Et="srgb";var i0=7680;var H3=519,W3=512,X3=513,q3=514,Rw=515,Y3=516,$3=517,Pw=518,Lw=519,j3=35044;var Iw="300 es",ki=2e3,Kh=2001;function Yz(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var $z={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&($z.Float16Array=Float16Array);function jz(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Zh(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function K3(){let t=Zh("canvas");return t.style.display="block",t}var $2={},Tc=null;function Dw(...t){let e="THREE."+t.shift();Tc?Tc("log",e,...t):console.log(e,...t)}function Z3(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function $e(...t){t=Z3(t);let e="THREE."+t.shift();if(Tc)Tc("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Xe(...t){t=Z3(t);let e="THREE."+t.shift();if(Tc)Tc("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ur(...t){let e=t.join(" ");e in $2||($2[e]=!0,$e(...t))}function J3(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var Q3={[r0]:r0,[o0]:c0,[a0]:a0,[wc]:l0,[s0]:s0,[c0]:o0,[u0]:u0,[l0]:wc},zr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var R1=Math.PI/180,p0=180/Math.PI;function Sf(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[t&255]+Nn[t>>8&255]+Nn[t>>16&255]+Nn[t>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[n&63|128]+Nn[n>>8&255]+"-"+Nn[n>>16&255]+Nn[n>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function pt(t,e,n){return Math.max(e,Math.min(n,t))}function Kz(t,e){return(t%e+e)%e}function P1(t,e,n){return(1-n)*t+n*e}function wy(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Nw(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zz(t,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return t;let n=Nw(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Jz(t,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return t;let n=Nw(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var kw=class kw{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kw.prototype.isVector2=!0;var lt=kw,Gr=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],y=s[o+2],x=s[o+3];if(f!==x||l!==h||c!==p||u!==y){let m=l*h+c*p+u*y+f*x;m<0&&(h=-h,p=-p,y=-y,x=-x,m=-m);let d=1-a;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);d=Math.sin(d*v)/_,a=Math.sin(a*v)/_,l=l*d+h*a,c=c*d+p*a,u=u*d+y*a,f=f*d+x*a}else{l=l*d+h*a,c=c*d+p*a,u=u*d+y*a,f=f*d+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],y=s[o+3];return e[n]=a*y+u*f+l*p-c*h,e[n+1]=l*y+u*h+c*f-a*p,e[n+2]=c*y+u*p+a*h-l*f,e[n+3]=u*y-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),y=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*y,this._y=c*p*f-h*u*y,this._z=c*u*y+h*p*f,this._w=c*u*f-h*p*y;break;case"YXZ":this._x=h*u*f+c*p*y,this._y=c*p*f-h*u*y,this._z=c*u*y-h*p*f,this._w=c*u*f+h*p*y;break;case"ZXY":this._x=h*u*f-c*p*y,this._y=c*p*f+h*u*y,this._z=c*u*y+h*p*f,this._w=c*u*f-h*p*y;break;case"ZYX":this._x=h*u*f-c*p*y,this._y=c*p*f+h*u*y,this._z=c*u*y-h*p*f,this._w=c*u*f+h*p*y;break;case"YZX":this._x=h*u*f+c*p*y,this._y=c*p*f+h*u*y,this._z=c*u*y-h*p*f,this._w=c*u*f-h*p*y;break;case"XZY":this._x=h*u*f-c*p*y,this._y=c*p*f-h*u*y,this._z=c*u*y+h*p*f,this._w=c*u*f+h*p*y;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],f=n[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vw=class Vw{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(j2.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(j2.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this.z=pt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this.z=pt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return L1.copy(this).projectOnVector(e),this.sub(L1)}reflect(e){return this.sub(L1.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vw.prototype.isVector3=!0;var Y=Vw,L1=new Y,j2=new Gr,zw=class zw{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],y=i[8],x=r[0],m=r[3],d=r[6],v=r[1],_=r[4],S=r[7],T=r[2],w=r[5],g=r[8];return s[0]=o*x+a*v+l*T,s[3]=o*m+a*_+l*w,s[6]=o*d+a*S+l*g,s[1]=c*x+u*v+f*T,s[4]=c*m+u*_+f*w,s[7]=c*d+u*S+f*g,s[2]=h*x+p*v+y*T,s[5]=h*m+p*_+y*w,s[8]=h*d+p*S+y*g,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,y=n*f+i*h+r*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=p*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return Ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(I1.makeScale(e,n)),this}rotate(e){return Ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(I1.makeRotation(-e)),this}translate(e,n){return Ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(I1.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zw.prototype.isMatrix3=!0;var je=zw,I1=new je,K2=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Z2=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qz(){let t={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=_s(r.r),r.g=_s(r.g),r.b=_s(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=Mc(r.r),r.g=Mc(r.g),r.b=Mc(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ts?jh:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ca]:{primaries:e,whitePoint:i,transfer:jh,toXYZ:K2,fromXYZ:Z2,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:K2,fromXYZ:Z2,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),t}var dt=Qz();function _s(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Mc(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var cc,m0=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cc===void 0&&(cc=Zh("canvas")),cc.width=e.width,cc.height=e.height;let r=cc.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=cc}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let n=Zh("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_s(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(_s(n[i]/255)*255):n[i]=_s(n[i]);return{data:n,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e4=0,Ec=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e4++}),this.uuid=Sf(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement!="undefined"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame!="undefined"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(D1(r[o].image)):s.push(D1(r[o]))}else s=D1(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function D1(t){return typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap?m0.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var t4=0,N1=new Y,ri=class t extends zr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Or,r=Or,s=xn,o=Da,a=fr,l=Kn,c=t.DEFAULT_ANISOTROPY,u=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t4++}),this.uuid=Sf(),this.name="",this.source=new Ec(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(N1).x}get height(){return this.source.getSize(N1).y}get depth(){return this.source.getSize(N1).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){$e(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){$e(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xw)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case h0:e.x=e.x-Math.floor(e.x);break;case Or:e.x=e.x<0?0:1;break;case f0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case h0:e.y=e.y-Math.floor(e.y);break;case Or:e.y=e.y<0?0:1;break;case f0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=xw;ri.DEFAULT_ANISOTROPY=1;var Gw=class Gw{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=pt(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],y=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(y+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,S=(p+1)/2,T=(d+1)/2,w=(u+h)/4,g=(f+x)/4,M=(y+m)/4;return _>S&&_>T?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=g/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=g/s,r=M/s),this.set(i,r,s,n),this}let v=Math.sqrt((m-y)*(m-y)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-y)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this.z=pt(this.z,e.z,n.z),this.w=pt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this.z=pt(this.z,e,n),this.w=pt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gw.prototype.isVector4=!0;var Gt=Gw,g0=class extends zr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Gt(0,0,e,n),this.scissorTest=!1,this.viewport=new Gt(0,0,e,n),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ri({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=n,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Ec(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends g0{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Jh=class extends ri{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var y0=class extends ri{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var O0=class O0{constructor(e,n,i,r,s,o,a,l,c,u,f,h,p,y,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,f,h,p,y,x,m)}set(e,n,i,r,s,o,a,l,c,u,f,h,p,y,x,m){let d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=y,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new O0().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/uc.setFromMatrixColumn(e,0).length(),s=1/uc.setFromMatrixColumn(e,1).length(),o=1/uc.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*f,y=a*u,x=a*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=p+y*c,n[5]=h-x*c,n[9]=-a*l,n[2]=x-h*c,n[6]=y+p*c,n[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,y=c*u,x=c*f;n[0]=h+x*a,n[4]=y*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*u,n[9]=-a,n[2]=p*a-y,n[6]=x+h*a,n[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,y=c*u,x=c*f;n[0]=h-x*a,n[4]=-o*f,n[8]=y+p*a,n[1]=p+y*a,n[5]=o*u,n[9]=x-h*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,y=a*u,x=a*f;n[0]=l*u,n[4]=y*c-p,n[8]=h*c+x,n[1]=l*f,n[5]=x*c+h,n[9]=p*c-y,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,y=a*l,x=a*c;n[0]=l*u,n[4]=x-h*f,n[8]=y*f+p,n[1]=f,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*f+y,n[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,p=o*c,y=a*l,x=a*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=h*f+x,n[5]=o*u,n[9]=p*f-y,n[2]=y*f-p,n[6]=a*u,n[10]=x*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n4,e,i4)}lookAt(e,n,i){let r=this.elements;return yi.subVectors(e,n),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),lo.crossVectors(i,yi),lo.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),lo.crossVectors(i,yi)),lo.normalize(),Rg.crossVectors(yi,lo),r[0]=lo.x,r[4]=Rg.x,r[8]=yi.x,r[1]=lo.y,r[5]=Rg.y,r[9]=yi.y,r[2]=lo.z,r[6]=Rg.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],y=i[2],x=i[6],m=i[10],d=i[14],v=i[3],_=i[7],S=i[11],T=i[15],w=r[0],g=r[4],M=r[8],C=r[12],A=r[1],P=r[5],N=r[9],L=r[13],B=r[2],H=r[6],$=r[10],V=r[14],te=r[3],z=r[7],ne=r[11],re=r[15];return s[0]=o*w+a*A+l*B+c*te,s[4]=o*g+a*P+l*H+c*z,s[8]=o*M+a*N+l*$+c*ne,s[12]=o*C+a*L+l*V+c*re,s[1]=u*w+f*A+h*B+p*te,s[5]=u*g+f*P+h*H+p*z,s[9]=u*M+f*N+h*$+p*ne,s[13]=u*C+f*L+h*V+p*re,s[2]=y*w+x*A+m*B+d*te,s[6]=y*g+x*P+m*H+d*z,s[10]=y*M+x*N+m*$+d*ne,s[14]=y*C+x*L+m*V+d*re,s[3]=v*w+_*A+S*B+T*te,s[7]=v*g+_*P+S*H+T*z,s[11]=v*M+_*N+S*$+T*ne,s[15]=v*C+_*L+S*V+T*re,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],y=e[3],x=e[7],m=e[11],d=e[15],v=l*p-c*h,_=a*p-c*f,S=a*h-l*f,T=o*p-c*u,w=o*h-l*u,g=o*f-a*u;return n*(x*v-m*_+d*S)-i*(y*v-m*T+d*w)+r*(y*_-x*T+d*g)-s*(y*S-x*w+m*g)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return n*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],y=e[12],x=e[13],m=e[14],d=e[15],v=n*a-i*o,_=n*l-r*o,S=n*c-s*o,T=i*l-r*a,w=i*c-s*a,g=r*c-s*l,M=u*x-f*y,C=u*m-h*y,A=u*d-p*y,P=f*m-h*x,N=f*d-p*x,L=h*d-p*m,B=v*L-_*N+S*P+T*A-w*C+g*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(a*L-l*N+c*P)*H,e[1]=(r*N-i*L-s*P)*H,e[2]=(x*g-m*w+d*T)*H,e[3]=(h*w-f*g-p*T)*H,e[4]=(l*A-o*L-c*C)*H,e[5]=(n*L-r*A+s*C)*H,e[6]=(m*S-y*g-d*_)*H,e[7]=(u*g-h*S+p*_)*H,e[8]=(o*N-a*A+c*M)*H,e[9]=(i*A-n*N-s*M)*H,e[10]=(y*w-x*S+d*v)*H,e[11]=(f*S-u*w-p*v)*H,e[12]=(a*C-o*P-l*M)*H,e[13]=(n*P-i*C+r*M)*H,e[14]=(x*_-y*T-m*v)*H,e[15]=(u*T-f*_+h*v)*H,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,y=s*f,x=o*u,m=o*f,d=a*f,v=l*c,_=l*u,S=l*f,T=i.x,w=i.y,g=i.z;return r[0]=(1-(x+d))*T,r[1]=(p+S)*T,r[2]=(y-_)*T,r[3]=0,r[4]=(p-S)*w,r[5]=(1-(h+d))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(y+_)*g,r[9]=(m-v)*g,r[10]=(1-(h+x))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=uc.set(r[0],r[1],r[2]).length(),a=uc.set(r[4],r[5],r[6]).length(),l=uc.set(r[8],r[9],r[10]).length();s<0&&(o=-o),sr.copy(this);let c=1/o,u=1/a,f=1/l;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=u,sr.elements[5]*=u,sr.elements[6]*=u,sr.elements[8]*=f,sr.elements[9]*=f,sr.elements[10]*=f,n.setFromRotationMatrix(sr),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=ki,l=!1){let c=this.elements,u=2*s/(n-e),f=2*s/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r),y,x;if(l)y=s/(o-s),x=o*s/(o-s);else if(a===ki)y=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Kh)y=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=ki,l=!1){let c=this.elements,u=2/(n-e),f=2/(i-r),h=-(n+e)/(n-e),p=-(i+r)/(i-r),y,x;if(l)y=1/(o-s),x=o/(o-s);else if(a===ki)y=-2/(o-s),x=-(o+s)/(o-s);else if(a===Kh)y=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=y,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};O0.prototype.isMatrix4=!0;var $t=O0,uc=new Y,sr=new $t,n4=new Y(0,0,0),i4=new Y(1,1,1),lo=new Y,Rg=new Y,yi=new Y,J2=new $t,Q2=new Gr,fo=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return J2.makeRotationFromQuaternion(e),this.setFromRotationMatrix(J2,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Q2.setFromEuler(this),this.setFromQuaternion(Q2,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fo.DEFAULT_ORDER="XYZ";var Qh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},r4=0,e3=new Y,hc=new Gr,ms=new $t,Pg=new Y,Wh=new Y,s4=new Y,o4=new Gr,t3=new Y(1,0,0),n3=new Y(0,1,0),i3=new Y(0,0,1),r3={type:"added"},a4={type:"removed"},fc={type:"childadded",child:null},F1={type:"childremoved",child:null},O1=!0,U1=!0,ur=class t extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r4++}),this.uuid=Sf(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new Y,n=new fo,i=new Gr,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $t},normalMatrix:{value:new je}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=O1,this.matrixWorldAutoUpdate=U1,this.matrixWorldNeedsUpdate=!1,this.layers=new Qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return hc.setFromAxisAngle(e,n),this.quaternion.multiply(hc),this}rotateOnWorldAxis(e,n){return hc.setFromAxisAngle(e,n),this.quaternion.premultiply(hc),this}rotateX(e){return this.rotateOnAxis(t3,e)}rotateY(e){return this.rotateOnAxis(n3,e)}rotateZ(e){return this.rotateOnAxis(i3,e)}translateOnAxis(e,n){return e3.copy(e).applyQuaternion(this.quaternion),this.position.add(e3.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(t3,e)}translateY(e){return this.translateOnAxis(n3,e)}translateZ(e){return this.translateOnAxis(i3,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Pg.copy(e):Pg.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Wh.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Wh,Pg,this.up):ms.lookAt(Pg,Wh,this.up),this.quaternion.setFromRotationMatrix(ms),r&&(ms.extractRotation(r.matrixWorld),hc.setFromRotationMatrix(ms),this.quaternion.premultiply(hc.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(r3),fc.child=e,this.dispatchEvent(fc),fc.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(a4),F1.child=e,this.dispatchEvent(F1),F1.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(r3),fc.child=e,this.dispatchEvent(fc),fc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wh,e,s4),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wh,o4,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),O1}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),O1=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),U1}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),U1=e}};ur.DEFAULT_UP=new Y(0,1,0);var Br=class extends ur{constructor(){super(),this.isGroup=!0,this.type="Group"}},l4={type:"move"},bc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Br,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Br,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Br,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=n.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,y=.005;c.inputState.pinching&&h>p+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l4)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Br;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},eN={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},wa={h:0,s:0,l:0};function B1(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var tt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=dt.workingColorSpace){return this.r=e,this.g=n,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=dt.workingColorSpace){if(e=Kz(e,1),n=pt(n,0,1),i=pt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=B1(o,s,e+1/3),this.g=B1(o,s,e),this.b=B1(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,n=xi){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=xi){let i=eN[e.toLowerCase()];return i!==void 0?this.setHex(i,n):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Mc(e.r),this.g=Mc(e.g),this.b=Mc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return dt.workingToColorSpace(Fn.copy(this),e),Math.round(pt(Fn.r*255,0,255))*65536+Math.round(pt(Fn.g*255,0,255))*256+Math.round(pt(Fn.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=dt.workingColorSpace){dt.workingToColorSpace(Fn.copy(this),n);let i=Fn.r,r=Fn.g,s=Fn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=dt.workingColorSpace){return dt.workingToColorSpace(Fn.copy(this),n),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=xi){dt.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,i=Fn.g,r=Fn.b;return e!==xi?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+n,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(or),e.getHSL(wa),or.s===0&&(or.h=wa.h),wa.s===0&&(wa.h=or.h);let i=P1(or.h,wa.h,n),r=P1(or.s,wa.s,n),s=P1(or.l,wa.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new tt;tt.NAMES=eN;var Ac=class extends ur{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fo,this.environmentIntensity=1,this.environmentRotation=new fo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},ar=new Y,gs=new Y,k1=new Y,ys=new Y,dc=new Y,pc=new Y,s3=new Y,V1=new Y,z1=new Y,G1=new Y,H1=new Gt,W1=new Gt,X1=new Gt,ef=class t{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ar.subVectors(e,n),r.cross(ar);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ar.subVectors(r,n),gs.subVectors(i,n),k1.subVectors(e,n);let o=ar.dot(ar),a=ar.dot(gs),l=ar.dot(k1),c=gs.dot(gs),u=gs.dot(k1),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,y=(o*u-a*l)*h;return s.set(1-p-y,y,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ys.x),l.addScaledVector(o,ys.y),l.addScaledVector(a,ys.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return H1.setScalar(0),W1.setScalar(0),X1.setScalar(0),H1.fromBufferAttribute(e,n),W1.fromBufferAttribute(e,i),X1.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(H1,s.x),o.addScaledVector(W1,s.y),o.addScaledVector(X1,s.z),o}static isFrontFacing(e,n,i,r){return ar.subVectors(i,n),gs.subVectors(e,n),ar.cross(gs).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),ar.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,o,a;dc.subVectors(r,i),pc.subVectors(s,i),V1.subVectors(e,i);let l=dc.dot(V1),c=pc.dot(V1);if(l<=0&&c<=0)return n.copy(i);z1.subVectors(e,r);let u=dc.dot(z1),f=pc.dot(z1);if(u>=0&&f<=u)return n.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),n.copy(i).addScaledVector(dc,o);G1.subVectors(e,s);let p=dc.dot(G1),y=pc.dot(G1);if(y>=0&&p<=y)return n.copy(s);let x=p*c-l*y;if(x<=0&&c>=0&&y<=0)return a=c/(c-y),n.copy(i).addScaledVector(pc,a);let m=u*y-p*f;if(m<=0&&f-u>=0&&p-y>=0)return s3.subVectors(s,r),a=(f-u)/(f-u+(p-y)),n.copy(r).addScaledVector(s3,a);let d=1/(m+x+h);return o=x*d,a=h*d,n.copy(i).addScaledVector(dc,o).addScaledVector(pc,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},po=class{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(lr.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(lr.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=lr.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,lr):lr.fromBufferAttribute(s,o),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lg.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lg.copy(i.boundingBox)),Lg.applyMatrix4(e.matrixWorld),this.union(Lg)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xh),Ig.subVectors(this.max,Xh),mc.subVectors(e.a,Xh),gc.subVectors(e.b,Xh),yc.subVectors(e.c,Xh),!q1(c4,mc,gc,yc,Ig)))return!1;co.subVectors(gc,mc),uo.subVectors(yc,gc),Ta.subVectors(mc,yc);let n=[0,-co.z,co.y,0,-uo.z,uo.y,0,-Ta.z,Ta.y,co.z,0,-co.x,uo.z,0,-uo.x,Ta.z,0,-Ta.x,-co.y,co.x,0,-uo.y,uo.x,0,-Ta.y,Ta.x,0];return q1(n,mc,gc,yc,Ig)?(Dg.crossVectors(co,uo),n=[Dg.x,Dg.y,Dg.z],q1(n,mc,gc,yc,Ig)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],lr=new Y,Lg=new po,mc=new Y,gc=new Y,yc=new Y,co=new Y,uo=new Y,Ta=new Y,Xh=new Y,Ig=new Y,Dg=new Y,Ea=new Y,c4=[1,0,0,0,1,0,0,0,1];function q1(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Ea.fromArray(t,s);let a=r.x*Math.abs(Ea.x)+r.y*Math.abs(Ea.y)+r.z*Math.abs(Ea.z),l=e.dot(Ea),c=n.dot(Ea),u=i.dot(Ea);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var on=new Y,Ng=new lt,u4=0,kr=class extends zr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u4++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=j3,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?Nw(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ng.fromBufferAttribute(this,n),Ng.applyMatrix3(e),this.setXY(n,Ng.x,Ng.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix3(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix4(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyNormalMatrix(e),this.setXYZ(n,on.x,on.y,on.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.transformDirection(e),this.setXYZ(n,on.x,on.y,on.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Zz(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Jz(e,this.array)}};var tf=class extends kr{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var nf=class extends kr{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Lt=class extends kr{constructor(e,n,i){super(new Float32Array(e),n,i)}},h4=new po,qh=new Y,Y1=new Y,Ra=class{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):h4.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qh.subVectors(e,this.center);let n=qh.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(qh,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Y1.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qh.copy(e.center).add(Y1)),this.expandByPoint(qh.copy(e.center).sub(Y1))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},f4=0,Bi=new $t,$1=new ur,vc=new Y,vi=new po,Yh=new po,Nr=new Y,Fg=new Y,Og=new Y,Tn=class t extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f4++}),this.uuid=Sf(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yz(e)?nf:tf)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,n,i){return Bi.makeTranslation(e,n,i),this.applyMatrix4(Bi),this}scale(e,n,i){return Bi.makeScale(e,n,i),this.applyMatrix4(Bi),this}lookAt(e){return $1.lookAt(e),$1.updateMatrix(),this.applyMatrix4($1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vc).negate(),this.translate(vc.x,vc.y,vc.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(Fg.addVectors(this.boundingBox.min,vi.min),Og.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Fg),this.boundingBox.expandByPoint(Og)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ra);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];Yh.setFromBufferAttribute(a),this.morphTargetsRelative?(Fg.addVectors(vi.min,Yh.min),Og.addVectors(vi.max,Yh.max),vi.expandByPoint(Fg),vi.expandByPoint(Og)):(vi.expandByPoint(Yh.min),vi.expandByPoint(Yh.max))}vi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nr));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nr.fromBufferAttribute(a,c),l&&(vc.fromBufferAttribute(e,c),Nr.add(vc)),r=Math.max(r,i.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new kr(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new Y,l[C]=new Y;let u=new Y,f=new Y,h=new Y,p=new lt,y=new lt,x=new lt,m=new Y,d=new Y;function v(C,A,P){c[C]=c[A]=c[P]=1,u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,P),p.fromBufferAttribute(s,C),y.fromBufferAttribute(s,A),x.fromBufferAttribute(s,P),f.sub(u),h.sub(u),y.sub(p),x.sub(p);let N=1/(y.x*x.y-x.x*y.y);isFinite(N)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-y.y).multiplyScalar(N),d.copy(h).multiplyScalar(y.x).addScaledVector(f,-x.x).multiplyScalar(N),a[C].add(m),a[A].add(m),a[P].add(m),l[C].add(d),l[A].add(d),l[P].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,A=_.length;C<A;++C){let P=_[C],N=P.start,L=P.count;for(let B=N,H=Math.min(e.count,N+L);B<H;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new Y,T=new Y,w=new Y,g=new Y;function M(C){w.fromBufferAttribute(r,C),g.copy(w);let A=a[C];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),T.crossVectors(g,A);let N=T.dot(l[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,N)}for(let C=0,A=i.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new kr(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,f=new Y;if(e)for(let h=0,p=e.count;h<p;h+=3){let y=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(n,y),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Nr.fromBufferAttribute(e,n),Nr.normalize(),e.setXYZ(n,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,y=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)h[y++]=c[p++]}return new kr(h,u,f)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var j1=new Y,d4=new Y,p4=new je,cr=class{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=j1.subVectors(i,n).cross(d4.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(j1),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||p4.getNormalMatrix(e),r=this.coplanarPoint(j1).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},m4=0,mo=class extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m4++}),this.uuid=Sf(),this.name="",this.type="Material",this.blending=Ic,this.side=xo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cw,this.blendDst=uw,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=wc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H3,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=i0,this.stencilZFail=i0,this.stencilZPass=i0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){$e(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){$e(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xs=new Y,K1=new Y,Ug=new Y,Bg=new Y,rf=class{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=xs.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,n),xs.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){K1.copy(e).add(n).multiplyScalar(.5),Ug.copy(n).sub(e).normalize(),Bg.copy(this.origin).sub(K1);let s=e.distanceTo(n)*.5,o=-this.direction.dot(Ug),a=Bg.dot(this.direction),l=-Bg.dot(Ug),c=Bg.lengthSq(),u=Math.abs(1-o*o),f,h,p,y;if(u>0)if(f=o*l-a,h=o*a-l,y=s*u,f>=0)if(h>=-y)if(h<=y){let x=1/u;f*=x,h*=x,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-y?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=y?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(K1).addScaledVector(Ug,h),p}intersectSphere(e,n){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let i=xs.dot(this.direction),r=xs.dot(xs)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,n,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,y=n.x-o.x,x=n.y-o.y,m=n.z-o.z,d=i.x-o.x,v=i.y-o.y,_=i.z-o.z,S=Math.abs(l),T=Math.abs(c),w=Math.abs(u),g,M,C,A,P,N,L,B,H,$,V,te;if(S>=T&&S>=w?(C=l,N=f,H=y,te=d,l>=0?(g=c,M=u,A=h,P=p,L=x,B=m,$=v,V=_):(g=u,M=c,A=p,P=h,L=m,B=x,$=_,V=v)):T>=w?(C=c,N=h,H=x,te=v,c>=0?(g=u,M=l,A=p,P=f,L=m,B=y,$=_,V=d):(g=l,M=u,A=f,P=p,L=y,B=m,$=d,V=_)):(C=u,N=p,H=m,te=_,u>=0?(g=l,M=c,A=f,P=h,L=y,B=x,$=d,V=v):(g=c,M=l,A=h,P=f,L=x,B=y,$=v,V=d)),C===0)return null;let z=g/C,ne=M/C,re=1/C,ae=A-z*N,Pe=P-ne*N,k=L-z*H,j=B-ne*H,G=$-z*te,Q=V-ne*te,q=G*j-Q*k,oe=ae*Q-Pe*G,De=k*Pe-j*ae;if(r){if(q<0||oe<0||De<0)return null}else if((q<0||oe<0||De<0)&&(q>0||oe>0||De>0))return null;let de=q+oe+De;if(de===0)return null;let we=re*(q*N+oe*H+De*te);return(de>0?we<0:we>0)?null:this.at(we/de,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},v0=class extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fo,this.combine=hw,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},o3=new $t,ba=new rf,kg=new Ra,a3=new Y,Vg=new Y,zg=new Y,Gg=new Y,l3=new Y,c3=new Y,u3=new Y,Hg=new lt,Wg=new lt,Xg=new lt,Z1=new Gt,qg=new Gt,h3=new Y,Yg=new Y,si=class extends ur{constructor(e=new Tn,n=new v0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,n);let l=this.morphTargetInfluences;if(o&&l){qg.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Z1.fromBufferAttribute(o[c],n),a?qg.addScaledVector(Z1,f):qg.addScaledVector(Z1.sub(i),f))}i.add(qg)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kg.copy(i.boundingSphere),kg.applyMatrix4(s),ba.copy(e.ray).recast(e.near),!(kg.containsPoint(ba.origin)===!1&&(ba.intersectSphere(kg,a3)===null||ba.origin.distanceToSquared(a3)>(e.far-e.near)**2))&&(o3.copy(s).invert(),ba.copy(e.ray).applyMatrix4(o3),!(i.boundingBox!==null&&ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ba)))}_computeIntersections(e,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,x=h.length;y<x;y++){let m=h[y],d=o[m.materialIndex],v=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,T=_;S<T;S+=3){let w=a.getX(S),g=a.getX(S+1),M=a.getX(S+2);r=$g(this,d,e,i,c,u,f,w,g,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let y=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=y,d=x;m<d;m+=3){let v=a.getX(m),_=a.getX(m+1),S=a.getX(m+2);r=$g(this,o,e,i,c,u,f,v,_,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,x=h.length;y<x;y++){let m=h[y],d=o[m.materialIndex],v=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,T=_;S<T;S+=3){let w=S,g=S+1,M=S+2;r=$g(this,d,e,i,c,u,f,w,g,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let y=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=y,d=x;m<d;m+=3){let v=m,_=m+1,S=m+2;r=$g(this,o,e,i,c,u,f,v,_,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}};function g4(t,e,n,i,r,s,o,a){let l;if(e.side===jn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===xo,a),l===null)return null;Yg.copy(a),Yg.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Yg);return c<n.near||c>n.far?null:{distance:c,point:Yg.clone(),object:t}}function $g(t,e,n,i,r,s,o,a,l,c){t.getVertexAttribute("position",a,Vg),t.getVertexAttribute("position",l,zg),t.getVertexAttribute("position",c,Gg);let u=g4(t,e,n,i,Vg,zg,Gg,h3);if(u){let f=new Y;ef.getBarycoord(h3,Vg,zg,Gg,f),r&&(t.getVertexAttribute("uv",a,Hg),t.getVertexAttribute("uv",l,Wg),t.getVertexAttribute("uv",c,Xg),u.uv=new lt().addScaledVector(Hg,f.x).addScaledVector(Wg,f.y).addScaledVector(Xg,f.z)),s&&(t.getVertexAttribute("uv1",a,Hg),t.getVertexAttribute("uv1",l,Wg),t.getVertexAttribute("uv1",c,Xg),u.uv1=new lt().addScaledVector(Hg,f.x).addScaledVector(Wg,f.y).addScaledVector(Xg,f.z)),o&&(t.getVertexAttribute("normal",a,l3),t.getVertexAttribute("normal",l,c3),t.getVertexAttribute("normal",c,u3),u.normal=new Y().addScaledVector(l3,f.x).addScaledVector(c3,f.y).addScaledVector(u3,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Y,materialIndex:0};ef.getNormal(Vg,zg,Gg,h.normal),u.face=h,u.barycoord=f}return u}var x0=class extends ri{constructor(e=null,n=1,i=1,r,s,o,a,l,c=jt,u=jt,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Aa=new Ra,y4=new lt(.5,.5),jg=new Y,Pa=class{constructor(e=new cr,n=new cr,i=new cr,r=new cr,s=new cr,o=new cr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ki,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],p=s[7],y=s[8],x=s[9],m=s[10],d=s[11],v=s[12],_=s[13],S=s[14],T=s[15];if(r[0].setComponents(c-o,p-u,d-y,T-v).normalize(),r[1].setComponents(c+o,p+u,d+y,T+v).normalize(),r[2].setComponents(c+a,p+f,d+x,T+_).normalize(),r[3].setComponents(c-a,p-f,d-x,T-_).normalize(),i)r[4].setComponents(l,h,m,S).normalize(),r[5].setComponents(c-l,p-h,d-m,T-S).normalize();else if(r[4].setComponents(c-l,p-h,d-m,T-S).normalize(),n===ki)r[5].setComponents(c+l,p+h,d+m,T+S).normalize();else if(n===Kh)r[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Aa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Aa)}intersectsSprite(e){Aa.center.set(0,0,0);let n=y4.distanceTo(e.center);return Aa.radius=.7071067811865476+n,Aa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Aa)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(jg.x=r.normal.x>0?e.max.x:e.min.x,jg.y=r.normal.y>0?e.max.y:e.min.y,jg.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jg)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},f3=new $t,_0=class t{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let s=n[r];f3.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Pa),i[r].setFromProjectionMatrix(f3,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Pa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new t().copy(this)}};var S0=class extends mo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},d3=new $t,nw=new rf,Kg=new Ra,Zg=new Y,sf=class extends ur{constructor(e=new Tn,n=new S0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kg.copy(i.boundingSphere),Kg.applyMatrix4(r),Kg.radius+=s,e.ray.intersectsSphere(Kg)===!1)return;d3.copy(r).invert(),nw.copy(e.ray).applyMatrix4(d3);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let y=h,x=p;y<x;y++){let m=c.getX(y);Zg.fromBufferAttribute(f,m),p3(Zg,m,l,r,e,n,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=h,x=p;y<x;y++)Zg.fromBufferAttribute(f,y),p3(Zg,y,l,r,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function p3(t,e,n,i,r,s,o){let a=nw.distanceSqToPoint(t);if(a<n){let l=new Y;nw.closestPointToPoint(t,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var of=class extends ri{constructor(e=[],n=ws,i,r,s,o,a,l,c,u){super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ss=class extends ri{constructor(e,n,i=hr,r,s,o,a=jt,l=jt,c,u=Vr,f=1){if(u!==Vr&&u!==Wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:n,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ec(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},af=class extends Ss{constructor(e,n=hr,i=ws,r,s,o=jt,a=jt,l,c=Vr){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,n,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lf=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cc=class t extends Tn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;y("z","y","x",-1,-1,i,n,e,o,s,0),y("z","y","x",1,-1,i,n,-e,o,s,1),y("x","z","y",1,1,e,i,n,r,o,2),y("x","z","y",1,-1,e,i,-n,r,o,3),y("x","y","z",1,-1,e,n,i,r,s,4),y("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2));function y(x,m,d,v,_,S,T,w,g,M,C){let A=S/g,P=T/M,N=S/2,L=T/2,B=w/2,H=g+1,$=M+1,V=0,te=0,z=new Y;for(let ne=0;ne<$;ne++){let re=ne*P-L;for(let ae=0;ae<H;ae++){let Pe=ae*A-N;z[x]=Pe*v,z[m]=re*_,z[d]=B,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[d]=w>0?1:-1,u.push(z.x,z.y,z.z),f.push(ae/g),f.push(1-ne/M),V+=1}}for(let ne=0;ne<M;ne++)for(let re=0;re<g;re++){let ae=h+re+H*ne,Pe=h+re+H*(ne+1),k=h+(re+1)+H*(ne+1),j=h+(re+1)+H*ne;l.push(ae,Pe,j),l.push(Pe,k,j),te+=6}a.addGroup(p,te,C),p+=te,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var La=class t extends Tn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=n/l,p=[],y=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*h-o;for(let _=0;_<c;_++){let S=_*f-s;y.push(S,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let _=v+c*d,S=v+c*(d+1),T=v+1+c*(d+1),w=v+1+c*d;p.push(_,S,w),p.push(S,T,w)}this.setIndex(p),this.setAttribute("position",new Lt(y,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var cf=class t extends Tn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new Y,h=new Y,p=[],y=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],_=d/i,S=o+_*a,T=e*Math.cos(S),w=Math.sqrt(e*e-T*T),g=0;d===0&&o===0?g=.5/n:d===i&&l===Math.PI&&(g=-.5/n);for(let M=0;M<=n;M++){let C=M/n,A=r+C*s;f.x=-w*Math.cos(A),f.y=T,f.z=w*Math.sin(A),y.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(C+g,1-_),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<n;v++){let _=u[d][v+1],S=u[d][v],T=u[d+1][v],w=u[d+1][v+1];(d!==0||o>0)&&p.push(_,S,w),(d!==i-1||l<Math.PI)&&p.push(S,T,w)}this.setIndex(p),this.setAttribute("position",new Lt(y,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Fa(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(m3(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(m3(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function On(t){let e={};for(let n=0;n<t.length;n++){let i=Fa(t[n]);for(let r in i)e[r]=i[r]}return e}function m3(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function v4(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Fw(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var tN={clone:Fa,merge:On},x4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x4,this.fragmentShader=_4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fa(e.uniforms),this.uniformsGroups=v4(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},M0=class extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var w0=class extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},T0=class extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xc(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Jg(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var go=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],e<r)break t}o=n.length;break n}if(!(e>=s)){let a=n[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},E0=class extends go{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Q1,endingEnd:Q1}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ew:s=e,a=2*n-i;break;case tw:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ew:o=e,l=2*i-n;break;case tw:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,y=(i-n)/(r-n),x=y*y,m=x*y,d=-h*m+2*h*x-h*y,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*y+1,_=(-1-p)*m+(1.5+p)*x+.5*y,S=p*m-p*x;for(let T=0;T!==a;++T)s[T]=d*o[u+T]+v*o[c+T]+_*o[l+T]+S*o[f+T];return s}},b0=class extends go{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-n)/(r-n),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},A0=class extends go{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},C0=class extends go{interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let y=(i-n)/(r-n),x=1-y;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*y;return s}let h=a*2,p=e-1;for(let y=0;y!==a;++y){let x=o[c+y],m=o[l+y],d=p*h+y*2,v=f[d],_=f[d+1],S=e*h+y*2,T=u[S],w=u[S+1],g=M4(i,n,v,T,r);s[y]=nN(g,x,_,w,m)}return s}};function nN(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function S4(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function M4(t,e,n,i,r){let s=(t-e)/(r-e);for(let o=0;o<8;o++){let a=nN(s,e,n,i,r)-t;if(Math.abs(a)<1e-10)break;let l=S4(s,e,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var _i=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xc(n,this.TimeBufferType),this.values=xc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:xc(e.times,Array),values:xc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Jg(e.settings)&&(i.settings={inTangents:xc(e.settings.inTangents,Array),outTangents:xc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new A0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new b0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new E0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new C0(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case $h:n=this.InterpolantFactoryMethodDiscrete;break;case d0:n=this.InterpolantFactoryMethodLinear;break;case n0:n=this.InterpolantFactoryMethodSmooth;break;case J1:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $h;case this.InterpolantFactoryMethodLinear:return d0;case this.InterpolantFactoryMethodSmooth:return n0;case this.InterpolantFactoryMethodBezier:return J1}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;Jg(this.settings)&&(g3(this.settings.inTangents,e),g3(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;Jg(this.settings)&&(y3(this.settings.inTangents,e),y3(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&jz(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===n0,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,h=f-i,p=f+i;for(let y=0;y!==i;++y){let x=n[f+y];if(x!==n[h+y]||x!==n[p+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)n[h+p]=n[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,Jg(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function g3(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function y3(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=d0;var yo=class extends _i{constructor(e,n,i){super(e,n,i)}};yo.prototype.ValueTypeName="bool";yo.prototype.ValueBufferType=Array;yo.prototype.DefaultInterpolation=$h;yo.prototype.InterpolantFactoryMethodLinear=void 0;yo.prototype.InterpolantFactoryMethodSmooth=void 0;var R0=class extends _i{constructor(e,n,i,r){super(e,n,i,r)}};R0.prototype.ValueTypeName="color";var P0=class extends _i{constructor(e,n,i,r){super(e,n,i,r)}};P0.prototype.ValueTypeName="number";var L0=class extends go{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=e*a;for(let u=c+a;c!==u;c+=4)Gr.slerpFlat(s,0,o,c-a,o,c,l);return s}},uf=class extends _i{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new L0(this.times,this.values,this.getValueSize(),e)}};uf.prototype.ValueTypeName="quaternion";uf.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends _i{constructor(e,n,i){super(e,n,i)}};vo.prototype.ValueTypeName="string";vo.prototype.ValueBufferType=Array;vo.prototype.DefaultInterpolation=$h;vo.prototype.InterpolantFactoryMethodLinear=void 0;vo.prototype.InterpolantFactoryMethodSmooth=void 0;var I0=class extends _i{constructor(e,n,i,r){super(e,n,i,r)}};I0.prototype.ValueTypeName="vector";var D0=class{constructor(e,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],y=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},iN=new D0,N0=class{constructor(e){this.manager=e!==void 0?e:iN,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};N0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qg=new Y,e0=new Gr,Fr=new Y,hf=class extends ur{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qg,e0,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qg,e0,Fr.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Qg,e0,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qg,e0,Fr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ho=new Y,v3=new lt,x3=new lt,$n=class extends hf{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=p0*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(R1*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return p0*2*Math.atan(Math.tan(R1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ho.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ho.x,ho.y).multiplyScalar(-e/ho.z),ho.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ho.x,ho.y).multiplyScalar(-e/ho.z)}getViewSize(e,n){return this.getViewBounds(e,v3,x3),n.subVectors(x3,v3)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(R1*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Rc=class extends hf{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var _c=-90,Sc=1,Pc=class extends ur{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $n(_c,Sc,e,n);r.layers=this.layers,this.add(r);let s=new $n(_c,Sc,e,n);s.layers=this.layers,this.add(s);let o=new $n(_c,Sc,e,n);o.layers=this.layers,this.add(o);let a=new $n(_c,Sc,e,n);a.layers=this.layers,this.add(a);let l=new $n(_c,Sc,e,n);l.layers=this.layers,this.add(l);let c=new $n(_c,Sc,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kh)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(f,h,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},F0=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ow="\\[\\]\\.:\\/",w4=new RegExp("["+Ow+"]","g"),Uw="[^"+Ow+"]",T4="[^"+Ow.replace("\\.","")+"]",E4=/((?:WC+[\/:])*)/.source.replace("WC",Uw),b4=/(WCOD+)?/.source.replace("WCOD",T4),A4=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uw),C4=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uw),R4=new RegExp("^"+E4+b4+A4+C4+"$"),P4=["material","materials","bones","map"],t0=["__proto__","constructor","prototype"],iw=class{constructor(e,n,i){let r=i||zt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},zt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w4,"")}static parseTrackName(e){let n=R4.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);P4.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(t0.includes(i)||t0.includes(n.objectIndex)||t0.includes(r)||t0.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=n.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=iw;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bae=new Float32Array(1);var Hw=class Hw{constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};Hw.prototype.isMatrix2=!0;var rw=Hw;function Bw(t,e,n,i){let r=L4(i);switch(n){case Ew:return t*e;case Aw:return t*e/r.components*r.byteLength;case W0:return t*e/r.components*r.byteLength;case So:return t*e*2/r.components*r.byteLength;case X0:return t*e*2/r.components*r.byteLength;case bw:return t*e*3/r.components*r.byteLength;case fr:return t*e*4/r.components*r.byteLength;case q0:return t*e*4/r.components*r.byteLength;case mf:case gf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case yf:case vf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case $0:case K0:return Math.max(t,16)*Math.max(e,8)/4;case Y0:case j0:return Math.max(t,8)*Math.max(e,8)/2;case Z0:case J0:case ey:case ty:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Q0:case xf:case ny:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case iy:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ry:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case sy:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case oy:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ay:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case ly:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case cy:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case uy:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case hy:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case fy:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case dy:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case py:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case my:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case gy:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case yy:case vy:case xy:return Math.ceil(t/4)*Math.ceil(e/4)*16;case _y:case Sy:return Math.ceil(t/4)*Math.ceil(e/4)*8;case _f:case My:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function L4(t){switch(t){case Kn:case Sw:return{byteLength:1,components:1};case Dc:case Mw:case Si:return{byteLength:2,components:1};case G0:case H0:return{byteLength:2,components:4};case hr:case z0:case zi:return{byteLength:4,components:1};case ww:case Tw:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function EN(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function D4(t){let e=new WeakMap;function n(l,c){let u=l.array,f=l.usage,h=u.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,u,f),l.onUploadCallback();let y;if(u instanceof Float32Array)y=t.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)y=t.HALF_FLOAT;else if(u instanceof Uint16Array)y=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=t.SHORT;else if(u instanceof Uint32Array)y=t.UNSIGNED_INT;else if(u instanceof Int32Array)y=t.INT;else if(u instanceof Int8Array)y=t.BYTE;else if(u instanceof Uint8Array)y=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(t.bindBuffer(u,l),h.length===0)t.bufferSubData(u,0,f);else{h.sort(r);let p=0;for(let y=1;y<h.length;y++){let x=h[p],m=h[y];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,h[p]=m)}h.length=p+1;for(let y=0,x=h.length;y<x;y++){let m=h[y];t.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var N4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F4=`#ifdef USE_ALPHAHASH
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
#endif`,O4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V4=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,z4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G4=`#ifdef USE_BATCHING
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
#endif`,H4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y4=`#ifdef USE_IRIDESCENCE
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
#endif`,$4=`#ifdef USE_BUMPMAP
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
#endif`,j4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,iG=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,rG=`vec3 transformedNormal = objectNormal;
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
#endif`,sG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cG="gl_FragColor = linearToOutputTexel( gl_FragColor );",uG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hG=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dG=`#ifdef USE_ENVMAP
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
#endif`,pG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mG=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_G=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,SG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TG=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,EG=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PG=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,LG=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,IG=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,DG=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,NG=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FG=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,OG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VG=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GG=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HG=`#if defined( USE_POINTS_UV )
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
#endif`,WG=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XG=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qG=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YG=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$G=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jG=`#ifdef USE_MORPHTARGETS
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
#endif`,KG=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZG=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,JG=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,QG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n5=`#ifdef USE_NORMALMAP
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
#endif`,i5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m5=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g5=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,y5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,v5=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,x5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_5=`#ifdef USE_SKINNING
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
#endif`,S5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M5=`#ifdef USE_SKINNING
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
#endif`,w5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A5=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C5=`#ifdef USE_TRANSMISSION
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
#endif`,R5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,P5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,L5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,I5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N5=`uniform sampler2D t2D;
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
}`,F5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O5=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k5=`#include <common>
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
}`,V5=`#if DEPTH_PACKING == 3200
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
}`,z5=`#define DISTANCE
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
}`,G5=`#define DISTANCE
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
void main() {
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
}`,H5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X5=`uniform float scale;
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
}`,q5=`uniform vec3 diffuse;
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
}`,Y5=`#include <common>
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
}`,$5=`uniform vec3 diffuse;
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
}`,j5=`#define LAMBERT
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
}`,K5=`#define LAMBERT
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
}`,Z5=`#define MATCAP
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
}`,J5=`#define MATCAP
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
}`,Q5=`#define NORMAL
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
}`,eH=`#define NORMAL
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
}`,tH=`#define PHONG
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
}`,nH=`#define PHONG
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
}`,iH=`#define STANDARD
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
}`,rH=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,sH=`#define TOON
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
}`,oH=`#define TOON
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
}`,aH=`uniform float size;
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
}`,lH=`uniform vec3 diffuse;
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
}`,cH=`#include <common>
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
}`,uH=`uniform vec3 color;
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
}`,hH=`uniform float rotation;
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
}`,fH=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:N4,alphahash_pars_fragment:F4,alphamap_fragment:O4,alphamap_pars_fragment:U4,alphatest_fragment:B4,alphatest_pars_fragment:k4,aomap_fragment:V4,aomap_pars_fragment:z4,batching_pars_vertex:G4,batching_vertex:H4,begin_vertex:W4,beginnormal_vertex:X4,bsdfs:q4,iridescence_fragment:Y4,bumpmap_pars_fragment:$4,clipping_planes_fragment:j4,clipping_planes_pars_fragment:K4,clipping_planes_pars_vertex:Z4,clipping_planes_vertex:J4,color_fragment:Q4,color_pars_fragment:eG,color_pars_vertex:tG,color_vertex:nG,common:iG,defaultnormal_vertex:rG,displacementmap_pars_vertex:sG,displacementmap_vertex:oG,emissivemap_fragment:aG,emissivemap_pars_fragment:lG,colorspace_fragment:cG,colorspace_pars_fragment:uG,envmap_fragment:hG,envmap_common_pars_fragment:fG,envmap_pars_fragment:dG,envmap_pars_vertex:pG,envmap_physical_pars_fragment:EG,envmap_vertex:mG,fog_vertex:gG,fog_pars_vertex:yG,fog_fragment:vG,fog_pars_fragment:xG,gradientmap_pars_fragment:_G,lightmap_pars_fragment:SG,lights_lambert_fragment:MG,lights_lambert_pars_fragment:wG,lights_pars_begin:TG,lights_toon_fragment:bG,lights_toon_pars_fragment:AG,lights_phong_fragment:CG,lights_phong_pars_fragment:RG,lights_physical_fragment:PG,lights_physical_pars_fragment:LG,lights_fragment_begin:IG,lights_fragment_maps:DG,lights_fragment_end:NG,lightprobes_pars_fragment:FG,logdepthbuf_fragment:OG,logdepthbuf_pars_fragment:UG,logdepthbuf_pars_vertex:BG,logdepthbuf_vertex:kG,map_fragment:VG,map_pars_fragment:zG,map_particle_fragment:GG,map_particle_pars_fragment:HG,metalnessmap_fragment:WG,metalnessmap_pars_fragment:XG,morphinstance_vertex:qG,morphcolor_vertex:YG,morphnormal_vertex:$G,morphtarget_pars_vertex:jG,morphtarget_vertex:KG,normal_fragment_begin:ZG,normal_fragment_maps:JG,normal_pars_fragment:QG,normal_pars_vertex:e5,normal_vertex:t5,normalmap_pars_fragment:n5,clearcoat_normal_fragment_begin:i5,clearcoat_normal_fragment_maps:r5,clearcoat_pars_fragment:s5,iridescence_pars_fragment:o5,opaque_fragment:a5,packing:l5,premultiplied_alpha_fragment:c5,project_vertex:u5,dithering_fragment:h5,dithering_pars_fragment:f5,roughnessmap_fragment:d5,roughnessmap_pars_fragment:p5,shadowmap_pars_fragment:m5,shadowmap_pars_vertex:g5,shadowmap_vertex:y5,shadowmask_pars_fragment:v5,skinbase_vertex:x5,skinning_pars_vertex:_5,skinning_vertex:S5,skinnormal_vertex:M5,specularmap_fragment:w5,specularmap_pars_fragment:T5,tonemapping_fragment:E5,tonemapping_pars_fragment:b5,transmission_fragment:A5,transmission_pars_fragment:C5,uv_pars_fragment:R5,uv_pars_vertex:P5,uv_vertex:L5,worldpos_vertex:I5,background_vert:D5,background_frag:N5,backgroundCube_vert:F5,backgroundCube_frag:O5,cube_vert:U5,cube_frag:B5,depth_vert:k5,depth_frag:V5,distance_vert:z5,distance_frag:G5,equirect_vert:H5,equirect_frag:W5,linedashed_vert:X5,linedashed_frag:q5,meshbasic_vert:Y5,meshbasic_frag:$5,meshlambert_vert:j5,meshlambert_frag:K5,meshmatcap_vert:Z5,meshmatcap_frag:J5,meshnormal_vert:Q5,meshnormal_frag:eH,meshphong_vert:tH,meshphong_frag:nH,meshphysical_vert:iH,meshphysical_frag:rH,meshtoon_vert:sH,meshtoon_frag:oH,points_vert:aH,points_frag:lH,shadow_vert:cH,shadow_frag:uH,sprite_vert:hH,sprite_frag:fH},Tf=class extends hn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new of(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cc(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:Fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:Ia});s.uniforms.tEquirect.value=n;let o=new si(r,s),a=n.minFilter;return n.minFilter===Da&&(n.minFilter=xn),new Pc(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}},by=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Pc(1,10,null),this._boxMesh=new si(new Cc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===ws||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=sN(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rN(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;let o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sN(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rN(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ay(t,e,n){return new Tf(t,{minFilter:Da,generateMipmaps:e,type:Si,colorSpace:Ca,depthBuffer:n})}function Fc(t,e,n){return new En({name:t,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:n,side:jn,blending:Ia,depthTest:!1,depthWrite:!1})}function rN(t){return Fc(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sN(t){return Fc(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dH=256,oN=256,pH=512,qw=class{constructor(e){this._cubeMapGenerator=new by(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(wy(6/s),16),dH),a=Math.min(2*o,oN),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ay(o,!1,!1),i.texture.minFilter=xn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mH());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,r=e.mapping===ws||e.mapping===_o?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(wy(r),oN),pH);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ay(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mH(){return Fc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var be={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},qr={basic:{uniforms:On([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:On([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:On([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:On([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:On([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new tt(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:On([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:On([be.points,be.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:On([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:On([be.common,be.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:On([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:On([be.sprite,be.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:On([be.common,be.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:On([be.lights,be.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};qr.physical={uniforms:On([qr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Ty={r:0,b:0,g:0},gH=new $t,bN=new je;bN.set(-1,0,0,0,1,0,0,0,1);function yH(t,e,n,i,r,s){let o=new tt(0),a=r===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,y=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let g=w.mapping;(g===ws||g===_o||g===df||g===pf)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=e.get(w)}return w}function m(T){let w=T.background,g=p.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(T,g));let M=T.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==M){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;y===null&&(y=new qw(t)),g.renderTarget=y.fromTexture(w,M,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function d(T){let w=!1,g=x(T);g===null?_(o,a):g&&g.isColor&&(_(g,1),w=!0);let M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(T,w){let g=x(w);g&&g.isCubeTexture?(c===void 0&&(c=new si(new Cc(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Fa(qr.backgroundCube.uniforms),vertexShader:qr.backgroundCube.vertexShader,fragmentShader:qr.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gH.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bN),c.material.toneMapped=dt.getTransfer(g.colorSpace)!==Et,(u!==g||f!==g.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=t.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new si(new La(2,2),new En({name:"BackgroundMaterial",uniforms:Fa(qr.background.uniforms),vertexShader:qr.background.vertexShader,fragmentShader:qr.background.fragmentShader,side:xo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=dt.getTransfer(g.colorSpace)!==Et,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=t.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function _(T,w){T.getRGB(Ty,Fw(t)),n.buffers.color.setClear(Ty.r,Ty.g,Ty.b,w,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),a=w,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,_(o,a)},render:d,addToRenderList:v,dispose:S}}function vH(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(P,N,L,B,H){let $=!1,V=f(P,B,L,N);s!==V&&(s=V,c(s.object)),$=p(P,B,L,H),$&&y(P,B,L,H),H!==null&&e.update(H,t.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,S(P,N,L,B),H!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function u(P){return t.deleteVertexArray(P)}function f(P,N,L,B){let H=B.wireframe===!0,$=i[N.id];$===void 0&&($={},i[N.id]=$);let V=P.isInstancedMesh===!0?P.id:0,te=$[V];te===void 0&&(te={},$[V]=te);let z=te[L.id];z===void 0&&(z={},te[L.id]=z);let ne=z[H];return ne===void 0&&(ne=h(l()),z[H]=ne),ne}function h(P){let N=[],L=[],B=[];for(let H=0;H<n;H++)N[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:B,object:P,attributes:{},index:null}}function p(P,N,L,B){let H=s.attributes,$=N.attributes,V=0,te=L.getAttributes();for(let z in te)if(te[z].location>=0){let re=H[z],ae=$[z];if(ae===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor)),re===void 0||re.attribute!==ae||ae&&re.data!==ae.data)return!0;V++}return s.attributesNum!==V||s.index!==B}function y(P,N,L,B){let H={},$=N.attributes,V=0,te=L.getAttributes();for(let z in te)if(te[z].location>=0){let re=$[z];re===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(re=P.instanceColor));let ae={};ae.attribute=re,re&&re.data&&(ae.data=re.data),H[z]=ae,V++}s.attributes=H,s.attributesNum=V,s.index=B}function x(){let P=s.newAttributes;for(let N=0,L=P.length;N<L;N++)P[N]=0}function m(P){d(P,0)}function d(P,N){let L=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;L[P]=1,B[P]===0&&(t.enableVertexAttribArray(P),B[P]=1),H[P]!==N&&(t.vertexAttribDivisor(P,N),H[P]=N)}function v(){let P=s.newAttributes,N=s.enabledAttributes;for(let L=0,B=N.length;L<B;L++)N[L]!==P[L]&&(t.disableVertexAttribArray(L),N[L]=0)}function _(P,N,L,B,H,$,V){V===!0?t.vertexAttribIPointer(P,N,L,H,$):t.vertexAttribPointer(P,N,L,B,H,$)}function S(P,N,L,B){x();let H=B.attributes,$=L.getAttributes(),V=N.defaultAttributeValues;for(let te in $){let z=$[te];if(z.location>=0){let ne=H[te];if(ne===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),ne!==void 0){let re=ne.normalized,ae=ne.itemSize,Pe=e.get(ne);if(Pe===void 0)continue;let k=Pe.buffer,j=Pe.type,G=Pe.bytesPerElement,Q=j===t.INT||j===t.UNSIGNED_INT||ne.gpuType===z0;if(ne.isInterleavedBufferAttribute){let q=ne.data,oe=q.isInterleavedBuffer===!0?q.stride:q.itemSize,De=ne.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)d(z.location+de,q.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let de=0;de<z.locationSize;de++)m(z.location+de);t.bindBuffer(t.ARRAY_BUFFER,k);for(let de=0;de<z.locationSize;de++)_(z.location+de,ae/z.locationSize,j,re,oe*G,(De+ae/z.locationSize*de)*G,Q)}else{if(ne.isInstancedBufferAttribute){for(let q=0;q<z.locationSize;q++)d(z.location+q,ne.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let q=0;q<z.locationSize;q++)m(z.location+q);t.bindBuffer(t.ARRAY_BUFFER,k);for(let q=0;q<z.locationSize;q++)_(z.location+q,ae/z.locationSize,j,re,ae*G,ae/z.locationSize*q*G,Q)}}else if(V!==void 0){let re=V[te];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(z.location,re);break;case 3:t.vertexAttrib3fv(z.location,re);break;case 4:t.vertexAttrib4fv(z.location,re);break;default:t.vertexAttrib1fv(z.location,re)}}}}v()}function T(){C();for(let P in i){let N=i[P];for(let L in N){let B=N[L];for(let H in B){let $=B[H];for(let V in $)u($[V].object),delete $[V];delete B[H]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let L in N){let B=N[L];for(let H in B){let $=B[H];for(let V in $)u($[V].object),delete $[V];delete B[H]}}delete i[P.id]}function g(P){for(let N in i){let L=i[N];for(let B in L){let H=L[B];if(H[P.id]===void 0)continue;let $=H[P.id];for(let V in $)u($[V].object),delete $[V];delete H[P.id]}}}function M(P){for(let N in i){let L=i[N],B=P.isInstancedMesh===!0?P.id:0,H=L[B];if(H!==void 0){for(let $ in H){let V=H[$];for(let te in V)u(V[te].object),delete V[te];delete H[$]}delete L[B],Object.keys(L).length===0&&delete i[N]}}}function C(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function xH(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function _H(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==fr&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Kn&&g!==zi&&!M&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:y,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:S,maxSamples:T,samples:w}}function SH(t){let e=this,n=null,i=0,r=!1,s=!1,o=new cr,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,p){let y=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=t.get(f);if(!r||y===null||y.length===0||s&&!m)s?u(null):c();else{let v=s?0:i,_=v*4,S=d.clippingState||null;l.value=S,S=u(y,h,_,p);for(let T=0;T!==_;++T)S[T]=n[T];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,y){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,y!==!0||m===null){let d=p+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,S=p;_!==x;++_,S+=4)o.copy(f[_]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var aN=256,MH=3,wH=20,AN=256,CN=16,TH=3,EH=new Y,bH=new tt,Cy=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new by(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:o=256,position:a=EH}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,y=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(bH));let m=new Pc(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=y,e.background=x,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(aN,wy(e))}_fromTexture(e,n){e.mapping===ws||e.mapping===_o?this._setSize(e.image.length===0?aN:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=Ay(e,!1,!1),i=Math.log2(e)-MH;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ay(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AH(),this._integrationMaterial=CH());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/CN);for(let o=0;o<=i;o++){let a=t.lodToRoughness(o,i);if(o>i-TH)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(n)+.5*Math.log2(6/(AN*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=RH());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function AH(){return Fc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${AN}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function CH(){return Fc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:CN}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function RH(){return Fc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wH}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function PH(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===df||p===pf)if(e.has(h)){let y=e.get(h).texture;return a(y,h.mapping)}else{let y=h.image;if(y&&y.height>0){let x=new Tf(y.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,y=p===df||p===pf,x=p===ws||p===_o;if(y||x){let m=n.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Cy(t)),m=y?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return y&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Cy(t)),m=y?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===df?h.mapping=ws:p===pf&&(h.mapping=_o),h}function l(h){let p=0,y=6;for(let x=0;x<y;x++)h[x]!==void 0&&p++;return p===y}function c(h){let p=h.target;p.removeEventListener("dispose",c);let y=e.get(p);y!==void 0&&(e.delete(p),y.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let y=n.get(p);y!==void 0&&(n.delete(p),y.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function LH(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ur("WebGLRenderer: "+i+" extension not supported."),r}}}function IH(t,e,n,i){let r={},s=new WeakMap,o=new FinalizationRegistry(y=>delete r[y]);function a(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",a),delete r[y.id],o.unregister(y);let x=s.get(y);x&&(e.remove(x),s.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function c(y,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++),x}function u(y){let x=y.attributes;for(let m in x)e.update(x[m],t.ARRAY_BUFFER)}function f(y){let x=y.index,m=y.attributes.position,d=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,_=m.count>=65535?nf:tf,S=new _(Math.ceil(v/3)*6,1),T=S.array;if(x!==null){let g=x.array;d=x.version;for(let M=0,C=0;M<v;M+=3){let A=g[M+0],P=g[M+1],N=g[M+2];T[C++]=A,T[C++]=P,T[C++]=P,T[C++]=N,T[C++]=N,T[C++]=A}}else{d=m.version;for(let g=0,M=0;g<v;g+=3){let C=g+0,A=g+1,P=g+2;T[M++]=C,T[M++]=A,T[M++]=A,T[M++]=P,T[M++]=P,T[M++]=C}}S.version=d;let w=s.get(y);w&&e.remove(w),s.set(y,S)}function h(y){let x=s.get(y);if(x){let m=y.index;m!==null&&x.version<m.version&&f(y)}else f(y);return s.get(y)}function p(){for(let y in r){let x=r[y].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function DH(t,e,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){t.drawElements(i,h,s,f*o),n.update(h,i,1)}function c(f,h,p){p!==0&&(t.drawElementsInstanced(i,h,s,f*o,p),n.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,p);let x=0;for(let m=0;m<p;m++)x+=h[m];n.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function NH(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function FH(t,e,n){let i=new WeakMap,r=new Gt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let C=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;p===!0&&(_=1),y===!0&&(_=2),x===!0&&(_=3);let S=a.attributes.position.count*_,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*T*4*f),g=new Jh(w,S,T,f);g.type=zi,g.needsUpdate=!0;let M=_*4;for(let A=0;A<f;A++){let P=m[A],N=d[A],L=v[A],B=S*T*4*A;for(let H=0;H<P.count;H++){let $=H*M;p===!0&&(r.fromBufferAttribute(P,H),w[B+$+0]=r.x,w[B+$+1]=r.y,w[B+$+2]=r.z,w[B+$+3]=0),y===!0&&(r.fromBufferAttribute(N,H),w[B+$+4]=r.x,w[B+$+5]=r.y,w[B+$+6]=r.z,w[B+$+7]=0),x===!0&&(r.fromBufferAttribute(L,H),w[B+$+8]=r.x,w[B+$+9]=r.y,w[B+$+10]=r.z,w[B+$+11]=L.itemSize===4?r.w:1)}}h={count:f,texture:g,size:new lt(S,T)},i.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let y=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function OH(t,e,n,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:o,dispose:a}}var UH={[fw]:"LINEAR_TONE_MAPPING",[dw]:"REINHARD_TONE_MAPPING",[pw]:"CINEON_TONE_MAPPING",[mw]:"ACES_FILMIC_TONE_MAPPING",[yw]:"AGX_TONE_MAPPING",[vw]:"NEUTRAL_TONE_MAPPING",[gw]:"CUSTOM_TONE_MAPPING"};function BH(t,e,n,i,r,s){let o=new hn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Tn;u.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let f=new M0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new si(u,f),p=new Rc(-1,1,1,-1,0,1),y=null,x=null,m=!1,d,v=null,_=[],S=!1,T=performance.now();this.setSize=function(w,g){o.setSize(w,g),a!==null&&a.setSize(w,g),l!==null&&l.setSize(w,g);for(let M=0;M<_.length;M++){let C=_[M];C.setSize&&C.setSize(w,g)}},this.setEffects=function(w){_=w,S=_.length>0&&_[0].isRenderPass===!0;let g=o.width,M=o.height;_.length>0&&a===null&&(a=new hn(g,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new hn(g,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&_.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ss(g,M),s===!0&&(c.format=Wr,c.type=Na)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<_.length;A++){let P=_[A];P.setSize&&P.setSize(g,M),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===Hr&&_.length===0)return!1;if(v=g,g!==null){let M=g.width,C=g.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return S===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=Hr,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=d,m=!0;let g=performance.now(),M=(g-T)/1e3;T=g;let C=o,A=a;for(let P=0;P<_.length;P++){let N=_[P];N.enabled!==!1&&(N.render(w,A,C,M),N.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(y!==w.outputColorSpace||x!==w.toneMapping){y=w.outputColorSpace,x=w.toneMapping,f.defines={},dt.getTransfer(y)===Et&&(f.defines.SRGB_TRANSFER="");let P=UH[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(v),w.render(h,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var RN=new ri,PN=new Ss(1,1),LN=new af(1),IN=new Jh,DN=new y0,NN=new of,lN=[],cN=[],uN=new Float32Array(16),hN=new Float32Array(9),fN=new Float32Array(4);function Oc(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=lN[r];if(s===void 0&&(s=new Float32Array(r),lN[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function fn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function dn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Py(t,e){let n=cN[e];n===void 0&&(n=new Int32Array(e),cN[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function kH(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function VH(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(fn(n,e))return;t.uniform2fv(this.addr,e),dn(n,e)}}function zH(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(fn(n,e))return;t.uniform3fv(this.addr,e),dn(n,e)}}function GH(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(fn(n,e))return;t.uniform4fv(this.addr,e),dn(n,e)}}function HH(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),dn(n,e)}else{if(fn(n,i))return;fN.set(i),t.uniformMatrix2fv(this.addr,!1,fN),dn(n,i)}}function WH(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),dn(n,e)}else{if(fn(n,i))return;hN.set(i),t.uniformMatrix3fv(this.addr,!1,hN),dn(n,i)}}function XH(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),dn(n,e)}else{if(fn(n,i))return;uN.set(i),t.uniformMatrix4fv(this.addr,!1,uN),dn(n,i)}}function qH(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function YH(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(fn(n,e))return;t.uniform2iv(this.addr,e),dn(n,e)}}function $H(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(fn(n,e))return;t.uniform3iv(this.addr,e),dn(n,e)}}function jH(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(fn(n,e))return;t.uniform4iv(this.addr,e),dn(n,e)}}function KH(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function ZH(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(fn(n,e))return;t.uniform2uiv(this.addr,e),dn(n,e)}}function JH(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(fn(n,e))return;t.uniform3uiv(this.addr,e),dn(n,e)}}function QH(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(fn(n,e))return;t.uniform4uiv(this.addr,e),dn(n,e)}}function Ly(t){return t.version===0&&(t.compareFunction=Lw,t.needsUpdate=!0),t}function eW(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ly(PN):s=RN,n.setTexture2D(e||s,r)}function tW(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||DN,r)}function nW(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ly(LN):s=NN,n.setTextureCube(e||s,r)}function iW(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||IN,r)}function rW(t){switch(t){case 5126:return kH;case 35664:return VH;case 35665:return zH;case 35666:return GH;case 35674:return HH;case 35675:return WH;case 35676:return XH;case 5124:case 35670:return qH;case 35667:case 35671:return YH;case 35668:case 35672:return $H;case 35669:case 35673:return jH;case 5125:return KH;case 36294:return ZH;case 36295:return JH;case 36296:return QH;case 35678:case 36198:case 36298:case 36306:case 35682:return eW;case 35679:case 36299:case 36307:return tW;case 35680:case 36300:case 36308:case 36293:return nW;case 36289:case 36303:case 36311:case 36292:return iW}}function sW(t,e){t.uniform1fv(this.addr,e)}function oW(t,e){let n=Oc(e,this.size,2);t.uniform2fv(this.addr,n)}function aW(t,e){let n=Oc(e,this.size,3);t.uniform3fv(this.addr,n)}function lW(t,e){let n=Oc(e,this.size,4);t.uniform4fv(this.addr,n)}function cW(t,e){let n=Oc(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function uW(t,e){let n=Oc(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function hW(t,e){let n=Oc(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function fW(t,e){t.uniform1iv(this.addr,e)}function dW(t,e){t.uniform2iv(this.addr,e)}function pW(t,e){t.uniform3iv(this.addr,e)}function mW(t,e){t.uniform4iv(this.addr,e)}function gW(t,e){t.uniform1uiv(this.addr,e)}function yW(t,e){t.uniform2uiv(this.addr,e)}function vW(t,e){t.uniform3uiv(this.addr,e)}function xW(t,e){t.uniform4uiv(this.addr,e)}function _W(t,e,n){let i=this.cache,r=e.length,s=Py(n,r);fn(i,s)||(t.uniform1iv(this.addr,s),dn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Ly(PN):o=RN;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function SW(t,e,n){let i=this.cache,r=e.length,s=Py(n,r);fn(i,s)||(t.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||DN,s[o])}function MW(t,e,n){let i=this.cache,r=e.length,s=Py(n,r);fn(i,s)||(t.uniform1iv(this.addr,s),dn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Ly(LN):o=NN;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function wW(t,e,n){let i=this.cache,r=e.length,s=Py(n,r);fn(i,s)||(t.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||IN,s[o])}function TW(t){switch(t){case 5126:return sW;case 35664:return oW;case 35665:return aW;case 35666:return lW;case 35674:return cW;case 35675:return uW;case 35676:return hW;case 5124:case 35670:return fW;case 35667:case 35671:return dW;case 35668:case 35672:return pW;case 35669:case 35673:return mW;case 5125:return gW;case 36294:return yW;case 36295:return vW;case 36296:return xW;case 35678:case 36198:case 36298:case 36306:case 35682:return _W;case 35679:case 36299:case 36307:return SW;case 35680:case 36300:case 36308:case 36293:return MW;case 36289:case 36303:case 36311:case 36292:return wW}}var Yw=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=rW(n.type)}},$w=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=TW(n.type)}},jw=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,n[a.id],i)}}},Ww=/(\w+)(\])?(\[|\.)?/g;function dN(t,e){t.seq.push(e),t.map[e.id]=e}function EW(t,e,n){let i=t.name,r=i.length;for(Ww.lastIndex=0;;){let s=Ww.exec(i),o=Ww.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){dN(n,c===void 0?new Yw(a,t,e):new $w(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new jw(a),dN(n,f)),n=f}}}var Nc=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);EW(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in n&&i.push(o)}return i}};function pN(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var bW=37297,AW=0;function CW(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var mN=new je;function RW(t){dt._getMatrix(mN,dt.workingColorSpace,t);let e=`mat3( ${mN.elements.map(n=>n.toFixed(4))} )`;switch(dt.getTransfer(t)){case jh:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function gN(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+CW(t.getShaderSource(e),a)}else return s}function PW(t,e){let n=RW(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var LW={[fw]:"Linear",[dw]:"Reinhard",[pw]:"Cineon",[mw]:"ACESFilmic",[yw]:"AgX",[vw]:"Neutral",[gw]:"Custom"};function IW(t,e){let n=LW[e];return n===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ey=new Y;function DW(){dt.getLuminanceCoefficients(Ey);let t=Ey.x.toFixed(4),e=Ey.y.toFixed(4),n=Ey.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NW(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wf).join(`
`)}function FW(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function OW(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),o=s.name,a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function wf(t){return t!==""}function yN(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vN(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var UW=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kw(t){return t.replace(UW,BW)}function BW(t,e){let n=nt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kw(n)}var kW=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xN(t){return t.replace(kW,VW)}function VW(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _N(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var zW={[ff]:"SHADOWMAP_TYPE_PCF",[Lc]:"SHADOWMAP_TYPE_VSM"};function GW(t){return zW[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HW={[_o]:"ENVMAP_MODE_REFRACTION"};function WW(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":HW[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XW={[hw]:"ENVMAP_BLENDING_MULTIPLY",[B3]:"ENVMAP_BLENDING_MIX",[k3]:"ENVMAP_BLENDING_ADD"};function qW(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":XW[t.combine]||"ENVMAP_BLENDING_NONE"}function YW(t,e,n,i){let r=t.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=GW(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=WW(n),f=qW(n),h=NW(n),p=FW(s),y=r.createProgram(),x,m,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(wf).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(wf).join(`
`),m.length>0&&(m+=`
`)):(x=[_N(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wf).join(`
`),m=[_N(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Hr?"#define TONE_MAPPING":"",n.toneMapping!==Hr?nt.tonemapping_pars_fragment:"",n.toneMapping!==Hr?IW("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,PW("linearToOutputTexel",n.outputColorSpace),DW(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(wf).join(`
`)),o=Kw(o),o=yN(o,n),o=vN(o,n),a=Kw(a),a=yN(a,n),a=vN(a,n),o=xN(o),a=xN(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===Iw?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Iw?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+x+o,_=d+m+a,S=pN(r,r.VERTEX_SHADER,v),T=pN(r,r.FRAGMENT_SHADER,_);r.attachShader(y,S),r.attachShader(y,T),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function w(A){if(t.debug.checkShaderErrors){let P=r.getProgramInfoLog(y)||"",N=r.getShaderInfoLog(S)||"",L=r.getShaderInfoLog(T)||"",B=P.trim(),H=N.trim(),$=L.trim(),V=!0,te=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,S,T);else{let z=gN(r,S,"vertex"),ne=gN(r,T,"fragment");Xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+z+`
`+ne)}else B!==""?$e("WebGLProgram: Program Info Log:",B):(H===""||$==="")&&(te=!1);te&&(A.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:x},fragmentShader:{log:$,prefix:m}})}r.deleteShader(S),r.deleteShader(T),g=new Nc(r,y),M=OW(r,y)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(y,bW)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=AW++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=T,this}var $W=0,Zw=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Jw(e),n.set(e,i)),i}},Jw=class{constructor(e){this.id=$W++,this.code=e,this.usedTimes=0}};function jW(t){return t===So||t===xf||t===_f}function KW(t,e,n,i,r,s){let o=new Qh,a=new Zw,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function y(g,M,C,A,P,N){let L=A.fog,B=P.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=e.get(g.envMap||H,$),te=h[g.type],z=i.precision;g.precision!==null&&(z=i.getMaxPrecision(g.precision),z!==g.precision&&$e("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let ne=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,re=ne!==void 0?ne.length:0,ae=0;B.morphAttributes.position!==void 0&&(ae=1),B.morphAttributes.normal!==void 0&&(ae=2),B.morphAttributes.color!==void 0&&(ae=3);let Pe,k,j,G;if(te){let Ee=qr[te];Pe=Ee.vertexShader,k=Ee.fragmentShader}else{Pe=g.vertexShader,k=g.fragmentShader;let Ee=a.getVertexShaderStage(g),Qe=a.getFragmentShaderStage(g);a.update(g,Ee,Qe),j=Ee.id,G=Qe.id}let Q=t.getRenderTarget(),q=t.state.buffers.depth.getReversed(),oe=P.isInstancedMesh===!0,De=P.isBatchedMesh===!0,de=!!g.map,we=!!g.matcap,he=!!V,le=he&&V.isPMREMTexture===!0,ke=!!g.aoMap,Me=!!g.lightMap,rt=!!g.bumpMap&&g.wireframe===!1,Le=!!g.normalMap,mt=!!g.displacementMap,Je=!!g.emissiveMap,gt=!!g.metalnessMap,xt=!!g.roughnessMap,ct=g.anisotropy>0,O=g.clearcoat>0,ut=g.diffuseRoughness>0,Ke=g.dispersion>0,_t=g.retroreflectivity>0,me=g.iridescence>0,Ht=g.sheen>0,Ge=g.transmission>0,qe=ct&&!!g.anisotropyMap,R=O&&!!g.clearcoatMap,E=O&&!!g.clearcoatNormalMap,F=O&&!!g.clearcoatRoughnessMap,ie=ut&&!!g.diffuseRoughnessMap,K=me&&!!g.iridescenceMap,fe=me&&!!g.iridescenceThicknessMap,pe=Ht&&!!g.sheenColorMap,J=Ht&&!!g.sheenRoughnessMap,ee=!!g.specularMap,ye=!!g.specularColorMap,Ce=!!g.specularIntensityMap,D=Ge&&!!g.transmissionMap,se=Ge&&!!g.thicknessMap,ce=!!g.gradientMap,ve=!!g.alphaMap,Se=g.alphaTest>0,Te=!!g.alphaHash,He=!!g.extensions,ue=Hr;g.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ue=t.toneMapping);let Ze=le?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ue={shaderID:te,shaderType:g.type,shaderName:g.name,vertexShader:Pe,fragmentShader:k,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:G,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:De,batchingColor:De&&P._colorsTexture!==null,instancing:oe,instancingColor:oe&&P.instanceColor!==null,instancingMorph:oe&&P.morphTexture!==null,outputColorSpace:Q===null?t.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:de,matcap:we,envMap:he,envMapMode:he&&V.mapping,envMapPMREM:le,envMapMaxLod:le?Ze.length-1:null,envMapSize:le?Ze[0].width:null,aoMap:ke,lightMap:Me,bumpMap:rt,normalMap:Le,displacementMap:mt,emissiveMap:Je,normalMapObjectSpace:Le&&g.normalMapType===G3,normalMapTangentSpace:Le&&g.normalMapType===Cw,packedNormalMap:Le&&g.normalMapType===Cw&&jW(g.normalMap.format),metalnessMap:gt,roughnessMap:xt,anisotropy:ct,anisotropyMap:qe,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:F,diffuseRoughness:ut,diffuseRoughnessMap:ie,dispersion:Ke,retroreflection:_t,iridescence:me,iridescenceMap:K,iridescenceThicknessMap:fe,sheen:Ht,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:ee,specularColorMap:ye,specularIntensityMap:Ce,transmission:Ge,transmissionMap:D,thicknessMap:se,gradientMap:ce,opaque:g.transparent===!1&&g.blending===Ic&&g.alphaToCoverage===!1,alphaMap:ve,alphaTest:Se,alphaHash:Te,combine:g.combine,mapUv:de&&p(g.map.channel),aoMapUv:ke&&p(g.aoMap.channel),lightMapUv:Me&&p(g.lightMap.channel),bumpMapUv:rt&&p(g.bumpMap.channel),normalMapUv:Le&&p(g.normalMap.channel),displacementMapUv:mt&&p(g.displacementMap.channel),emissiveMapUv:Je&&p(g.emissiveMap.channel),metalnessMapUv:gt&&p(g.metalnessMap.channel),roughnessMapUv:xt&&p(g.roughnessMap.channel),anisotropyMapUv:qe&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(g.sheenRoughnessMap.channel),specularMapUv:ee&&p(g.specularMap.channel),specularColorMapUv:ye&&p(g.specularColorMap.channel),specularIntensityMapUv:Ce&&p(g.specularIntensityMap.channel),transmissionMapUv:D&&p(g.transmissionMap.channel),thicknessMapUv:se&&p(g.thicknessMap.channel),alphaMapUv:ve&&p(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Le||ct),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(de||ve),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&Le===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:ue,decodeVideoTexture:de&&g.map.isVideoTexture===!0&&dt.getTransfer(g.map.colorSpace)===Et,decodeVideoTextureEmissive:Je&&g.emissiveMap.isVideoTexture===!0&&dt.getTransfer(g.emissiveMap.colorSpace)===Et,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Vi,flipSided:g.side===jn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:He&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&g.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)M.push(C),M.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(M,g),d(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function d(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let M=h[g.type],C;if(M){let A=qr[M];C=tN.clone(A.uniforms)}else C=g.uniforms;return C}function _(g,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new YW(t,M,g,r),c.push(C),u.set(M,C)),C}function S(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function w(){a.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:w}}function ZW(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function JW(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function SN(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function MN(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,y,x,m,d){let v=t[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:y,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:d},t[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=y,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=d),e++,v}function l(h,p,y,x,m,d,v){v.reversedDepth===!0&&(m=-m);let _=a(h,p,y,x,m,d);y.transmission>0?i.push(_):y.transparent===!0?r.push(_):n.push(_)}function c(h,p,y,x,m,d){let v=a(h,p,y,x,m,d);y.transmission>0?i.unshift(v):y.transparent===!0?r.unshift(v):n.unshift(v)}function u(h,p){n.length>1&&n.sort(h||JW),i.length>1&&i.sort(p||SN),r.length>1&&r.sort(p||SN)}function f(){for(let h=e,p=t.length;h<p;h++){let y=t[h];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function QW(){let t=new WeakMap;function e(i,r){let s=t.get(i),o;return s===void 0?(o=new MN,t.set(i,[o])):r>=s.length?(o=new MN,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function e6(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new tt};break;case"SpotLight":n={position:new Y,direction:new Y,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":n={color:new tt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function t6(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var n6=0;function i6(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function r6(t){let e=new e6,n=t6(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Y,s=new $t,o=new $t;function a(c){let u=0,f=0,h=0,p=0,y=0,x=0,m=0,d=0,v=0,_=0,S=0,T=0,w=0,g=0,M=0,C=0;c.sort(i6);for(let P=0,N=c.length;P<N;P++){let L=c[P],B=L.color,H=L.intensity,$=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===So?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*H,f+=B.g*H,h+=B.b*H;else if(L.isSunLight){let te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,ne=n.get(L);ne.shadowIntensity=z.intensity,ne.shadowBias=z.bias,ne.shadowNormalBias=z.normalBias,ne.shadowRadius=z.radius,ne.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[y]=ne,i.sunShadowMap[y]=V;let re=z.getViewportCount();for(let ae=0;ae<re;ae++)i.sunShadowMatrix[x+ae]=z.getMatrix(ae),i.sunShadowCascade[x+ae]=z._cascadeData[ae];x+=re,y++}i.sun[p]=te,p++}else if(L.isDirectionalLight){let te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,ne=n.get(L);ne.shadowIntensity=z.intensity,ne.shadowBias=z.bias,ne.shadowNormalBias=z.normalBias,ne.shadowRadius=z.radius,ne.shadowMapSize=z.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=te,m++}else if(L.isSpotLight){let te=e.get(L);te.position.setFromMatrixPosition(L.matrixWorld),te.color.copy(B).multiplyScalar(H),te.distance=$,te.coneCos=Math.cos(L.angle),te.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),te.decay=L.decay,i.spot[v]=te;let z=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,z.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=z.matrix,L.castShadow){let ne=n.get(L);ne.shadowIntensity=z.intensity,ne.shadowBias=z.bias,ne.shadowNormalBias=z.normalBias,ne.shadowRadius=z.radius,ne.shadowMapSize=z.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=V,g++}v++}else if(L.isRectAreaLight){let te=e.get(L);te.color.copy(B).multiplyScalar(H),te.halfWidth.set(L.width*.5,0,0),te.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=te,_++}else if(L.isPointLight){let te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),te.distance=L.distance,te.decay=L.decay,L.castShadow){let z=L.shadow,ne=n.get(L);ne.shadowIntensity=z.intensity,ne.shadowBias=z.bias,ne.shadowNormalBias=z.normalBias,ne.shadowRadius=z.radius,ne.shadowMapSize=z.mapSize,ne.shadowCameraNear=z.camera.near,ne.shadowCameraFar=z.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=L.shadow.matrix,w++}i.point[d]=te,d++}else if(L.isHemisphereLight){let te=e.get(L);te.skyColor.copy(L.color).multiplyScalar(H),te.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[S]=te,S++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let A=i.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==d||A.spotLength!==v||A.rectAreaLength!==_||A.hemiLength!==S||A.numSunShadows!==y||A.numDirectionalShadows!==T||A.numPointShadows!==w||A.numSpotShadows!==g||A.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=_,i.point.length=d,i.hemi.length=S,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,A.sunLength=p,A.directionalLength=m,A.pointLength=d,A.spotLength=v,A.rectAreaLength=_,A.hemiLength=S,A.numSunShadows=y,A.numDirectionalShadows=T,A.numPointShadows=w,A.numSpotShadows=g,A.numSpotMaps=M,i.version=n6++)}function l(c,u){let f=0,h=0,p=0,y=0,x=0,m=0,d=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let S=c[v];if(S.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(d),f++}else if(S.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),h++}else if(S.isSpotLight){let T=i.spot[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),y++}else if(S.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),o.identity(),s.copy(S.matrixWorld),s.premultiply(d),o.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:i}}function wN(t){let e=new r6(t),n=[],i=[],r=[];function s(f){u.camera=f,n.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):n.push(f)}function a(f){i.push(f)}function l(){e.setup(n),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(n,f)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function s6(t){let e=new WeakMap;function n(r,s=0){let o=e.get(r),a;return o===void 0?(a=new wN(t),e.set(r,[a])):s>=o.length?(a=new wN(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}var o6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a6=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l6=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],c6=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],TN=new $t,Mf=new Y,Xw=new Y;function u6(t,e,n){let i=new Pa,r=new lt,s=new lt,o=new Gt,a=new w0,l=new T0,c={},u=n.maxTextureSize,f={[xo]:jn,[jn]:xo,[Vi]:Vi},h=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:o6,fragmentShader:a6}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let y=new Tn;y.setAttribute("position",new kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new si(y,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ff;let d=this.type;this.render=function(w,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===M3&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ff);let C=t.getRenderTarget(),A=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Ia),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=d!==this.type;L&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=w.length;B<H;B++){let $=w[B],V=$.shadow;if(V===void 0){$e("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let te=V.getFrameExtents();r.multiply(te),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,V.mapSize.y=s.y));let z=t.state.buffers.depth.getReversed();if(V.camera._reversedDepth=z,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Lc){if($.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new hn(r.x,r.y,{format:So,type:Si,minFilter:xn,magFilter:xn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Ss(r.x,r.y,zi),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=Vr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt}else $.isPointLight?(V.map=new Tf(r.x),V.map.depthTexture=new af(r.x,hr)):(V.map=new hn(r.x,r.y),V.map.depthTexture=new Ss(r.x,r.y,hr)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=Vr,this.type===ff?(V.map.depthTexture.compareFunction=z?Pw:Rw,V.map.depthTexture.minFilter=xn,V.map.depthTexture.magFilter=xn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let ne=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,M);let re=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let ae=0;ae<ne;ae++){let Pe=V.getCamera(ae);if($.isPointLight){let k=V.camera,j=V.matrix,G=$.distance||k.far;G!==k.far&&(k.far=G,k.updateProjectionMatrix()),Mf.setFromMatrixPosition($.matrixWorld),k.position.copy(Mf),Xw.copy(k.position),Xw.add(l6[ae]),k.up.copy(c6[ae]),k.lookAt(Xw),k.updateMatrixWorld(),j.makeTranslation(-Mf.x,-Mf.y,-Mf.z),TN.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V._frustum.setFromProjectionMatrix(TN,k.coordinateSystem,k.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)t.setRenderTarget(V.map,ae),t.clear();else{ae===0&&(t.setRenderTarget(V.map),t.clear());let k=V.getViewport(ae);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),N.viewport(o)}i=V.getFrustum(ae),S(g,M,Pe,$,re,this.type)}V.isPointLightShadow!==!0&&this.type===Lc&&v(V,M),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(C,A,P)};function v(w,g){let M=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new hn(r.x,r.y,{format:So,type:Si}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(g,null,M,h,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(g,null,M,p,x,null)}function _(w,g,M,C){let A=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=A.uuid,L=g.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let H=B[L];H===void 0&&(H=A.clone(),B[L]=H,g.addEventListener("dispose",T)),A=H}if(A.visible=g.visible,A.wireframe=g.wireframe,C===Lc?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:f[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=t.properties.get(A);N.light=M}return A}function S(w,g,M,C,A,P){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Lc)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let B=e.update(w),H=w.material;if(Array.isArray(H)){let $=B.groups;for(let V=0,te=$.length;V<te;V++){let z=$[V],ne=H[z.materialIndex];if(ne&&ne.visible){let re=_(w,ne,C,P);w.onBeforeShadow(t,w,g,M,B,re,z),t.renderBufferDirect(M,null,B,re,w,z),w.onAfterShadow(t,w,g,M,B,re,z)}}}else if(H.visible){let $=_(w,H,C,P);w.onBeforeShadow(t,w,g,M,B,$,null),t.renderBufferDirect(M,null,B,$,w,null),w.onAfterShadow(t,w,g,M,B,$,null)}}let L=w.children;for(let B=0,H=L.length;B<H;B++)S(L[B],g,M,C,A,P)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let C=c[M],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function h6(t,e){function n(){let D=!1,se=new Gt,ce=null,ve=new Gt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!D&&(t.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){D=Se},setClear:function(Se,Te,He,ue,Ze){Ze===!0&&(Se*=ue,Te*=ue,He*=ue),se.set(Se,Te,He,ue),ve.equals(se)===!1&&(t.clearColor(Se,Te,He,ue),ve.copy(se))},reset:function(){D=!1,ce=null,ve.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,ce=null,ve=null,Se=null;return{setReversed:function(Te){if(se!==Te){let He=e.get("EXT_clip_control");Te?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),se=Te;let ue=Se;Se=null,this.setClear(ue)}},getReversed:function(){return se},setTest:function(Te){Te?q(t.DEPTH_TEST):oe(t.DEPTH_TEST)},setMask:function(Te){ce!==Te&&!D&&(t.depthMask(Te),ce=Te)},setFunc:function(Te){if(se&&(Te=Q3[Te]),ve!==Te){switch(Te){case r0:t.depthFunc(t.NEVER);break;case s0:t.depthFunc(t.ALWAYS);break;case o0:t.depthFunc(t.LESS);break;case wc:t.depthFunc(t.LEQUAL);break;case a0:t.depthFunc(t.EQUAL);break;case l0:t.depthFunc(t.GEQUAL);break;case c0:t.depthFunc(t.GREATER);break;case u0:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ve=Te}},setLocked:function(Te){D=Te},setClear:function(Te){Se!==Te&&(Se=Te,se&&(Te=1-Te),t.clearDepth(Te))},reset:function(){D=!1,ce=null,ve=null,Se=null,se=!1}}}function r(){let D=!1,se=null,ce=null,ve=null,Se=null,Te=null,He=null,ue=null,Ze=null;return{setTest:function(Ue){D||(Ue?q(t.STENCIL_TEST):oe(t.STENCIL_TEST))},setMask:function(Ue){se!==Ue&&!D&&(t.stencilMask(Ue),se=Ue)},setFunc:function(Ue,Ee,Qe){(ce!==Ue||ve!==Ee||Se!==Qe)&&(t.stencilFunc(Ue,Ee,Qe),ce=Ue,ve=Ee,Se=Qe)},setOp:function(Ue,Ee,Qe){(Te!==Ue||He!==Ee||ue!==Qe)&&(t.stencilOp(Ue,Ee,Qe),Te=Ue,He=Ee,ue=Qe)},setLocked:function(Ue){D=Ue},setClear:function(Ue){Ze!==Ue&&(t.clearStencil(Ue),Ze=Ue)},reset:function(){D=!1,se=null,ce=null,ve=null,Se=null,Te=null,He=null,ue=null,Ze=null}}}let s=new n,o=new i,a=new r,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,y=[],x=null,m=!1,d=null,v=null,_=null,S=null,T=null,w=null,g=null,M=new tt(0,0,0),C=0,A=!1,P=null,N=null,L=null,B=null,H=null,$=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=te>=1):z.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=te>=2);let ne=null,re={},ae=t.getParameter(t.SCISSOR_BOX),Pe=t.getParameter(t.VIEWPORT),k=new Gt().fromArray(ae),j=new Gt().fromArray(Pe);function G(D,se,ce,ve){let Se=new Uint8Array(4),Te=t.createTexture();t.bindTexture(D,Te),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let He=0;He<ce;He++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,ve,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(se+He,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return Te}let Q={};Q[t.TEXTURE_2D]=G(t.TEXTURE_2D,t.TEXTURE_2D,1),Q[t.TEXTURE_CUBE_MAP]=G(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[t.TEXTURE_2D_ARRAY]=G(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Q[t.TEXTURE_3D]=G(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(t.DEPTH_TEST),o.setFunc(wc),Le(!1),mt(sw),q(t.CULL_FACE),Me(Ia);function q(D){u[D]!==!0&&(t.enable(D),u[D]=!0)}function oe(D){u[D]!==!1&&(t.disable(D),u[D]=!1)}function De(D,se){return D===t.FRAMEBUFFER?h[t.DRAW_FRAMEBUFFER]===se&&h[t.READ_FRAMEBUFFER]===se?!1:(t.bindFramebuffer(t.FRAMEBUFFER,se),h[t.DRAW_FRAMEBUFFER]=se,h[t.READ_FRAMEBUFFER]=se,!0):h[D]===se?!1:(t.bindFramebuffer(D,se),h[D]=se,!0)}function de(D){return D===t.FRAMEBUFFER&&(D=t.DRAW_FRAMEBUFFER),h[D]||null}function we(D,se){let ce=y,ve=!1;if(D){ce=p.get(se),ce===void 0&&(ce=[],p.set(se,ce));let Se=D.textures;if(ce.length!==Se.length||ce[0]!==t.COLOR_ATTACHMENT0){for(let Te=0,He=Se.length;Te<He;Te++)ce[Te]=t.COLOR_ATTACHMENT0+Te;ce.length=Se.length,ve=!0}}else ce[0]!==t.BACK&&(ce[0]=t.BACK,ve=!0);ve&&t.drawBuffers(ce)}function he(D){return x!==D?(t.useProgram(D),x=D,!0):!1}let le={[Ms]:t.FUNC_ADD,[w3]:t.FUNC_SUBTRACT,[T3]:t.FUNC_REVERSE_SUBTRACT};le[E3]=t.MIN,le[b3]=t.MAX;let ke={[A3]:t.ZERO,[B0]:t.ONE,[C3]:t.SRC_COLOR,[cw]:t.SRC_ALPHA,[D3]:t.SRC_ALPHA_SATURATE,[L3]:t.DST_COLOR,[R3]:t.DST_ALPHA,[k0]:t.ONE_MINUS_SRC_COLOR,[uw]:t.ONE_MINUS_SRC_ALPHA,[I3]:t.ONE_MINUS_DST_COLOR,[P3]:t.ONE_MINUS_DST_ALPHA,[N3]:t.CONSTANT_COLOR,[F3]:t.ONE_MINUS_CONSTANT_COLOR,[O3]:t.CONSTANT_ALPHA,[U3]:t.ONE_MINUS_CONSTANT_ALPHA};function Me(D,se,ce,ve,Se,Te,He,ue,Ze,Ue){if(D===Ia){m===!0&&(oe(t.BLEND),m=!1);return}if(m===!1&&(q(t.BLEND),m=!0),D!==U0){if(D!==d||Ue!==A){if((v!==Ms||T!==Ms)&&(t.blendEquation(t.FUNC_ADD),v=Ms,T=Ms),Ue)switch(D){case Ic:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ow:t.blendFunc(t.ONE,t.ONE);break;case aw:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case lw:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ic:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ow:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case aw:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lw:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}_=null,S=null,w=null,g=null,M.set(0,0,0),C=0,d=D,A=Ue}return}Se=Se||se,Te=Te||ce,He=He||ve,(se!==v||Se!==T)&&(t.blendEquationSeparate(le[se],le[Se]),v=se,T=Se),(ce!==_||ve!==S||Te!==w||He!==g)&&(t.blendFuncSeparate(ke[ce],ke[ve],ke[Te],ke[He]),_=ce,S=ve,w=Te,g=He),(ue.equals(M)===!1||Ze!==C)&&(t.blendColor(ue.r,ue.g,ue.b,Ze),M.copy(ue),C=Ze),d=D,A=!1}function rt(D,se){D.side===Vi?oe(t.CULL_FACE):q(t.CULL_FACE);let ce=D.side===jn;se&&(ce=!ce),Le(ce),D.blending===Ic&&D.transparent===!1?Me(Ia):Me(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let ve=D.stencilWrite;a.setTest(ve),ve&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),gt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?q(t.SAMPLE_ALPHA_TO_COVERAGE):oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Le(D){P!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),P=D)}function mt(D){D!==_3?(q(t.CULL_FACE),D!==N&&(D===sw?t.cullFace(t.BACK):D===S3?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):oe(t.CULL_FACE),N=D}function Je(D){D!==L&&(V&&t.lineWidth(D),L=D)}function gt(D,se,ce){D?(q(t.POLYGON_OFFSET_FILL),(B!==se||H!==ce)&&(B=se,H=ce,o.getReversed()&&(se=-se,ce=-ce),t.polygonOffset(se,ce))):oe(t.POLYGON_OFFSET_FILL)}function xt(D){D?q(t.SCISSOR_TEST):oe(t.SCISSOR_TEST)}function ct(D){D===void 0&&(D=t.TEXTURE0+$-1),ne!==D&&(t.activeTexture(D),ne=D)}function O(D,se,ce){ce===void 0&&(ne===null?ce=t.TEXTURE0+$-1:ce=ne);let ve=re[ce];ve===void 0&&(ve={type:void 0,texture:void 0},re[ce]=ve),(ve.type!==D||ve.texture!==se)&&(ne!==ce&&(t.activeTexture(ce),ne=ce),t.bindTexture(D,se||Q[D]),ve.type=D,ve.texture=se)}function ut(){let D=re[ne];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ke(){try{t.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function _t(){try{t.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function me(){try{t.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ht(){try{t.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ge(){try{t.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function qe(){try{t.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function R(){try{t.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function E(){try{t.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function F(){try{t.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function ie(){try{t.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function K(D){return f[D]!==void 0?f[D]:t.getParameter(D)}function fe(D,se){f[D]!==se&&(t.pixelStorei(D,se),f[D]=se)}function pe(D){k.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),k.copy(D))}function J(D){j.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),j.copy(D))}function ee(D,se){let ce=c.get(se);ce===void 0&&(ce=new WeakMap,c.set(se,ce));let ve=ce.get(D);ve===void 0&&(ve=t.getUniformBlockIndex(se,D.name),t.uniformBlockBinding(se,ve,ve),ce.set(D,ve))}function ye(D,se,ce){let Se=c.get(se).get(D);l[Se]!==ce&&(t.bindBufferBase(t.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function Ce(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},f={},ne=null,re={},h={},l={},p=new WeakMap,y=[],x=null,m=!1,d=null,v=null,_=null,S=null,T=null,w=null,g=null,M=new tt(0,0,0),C=0,A=!1,P=null,N=null,L=null,B=null,H=null,k.set(0,0,t.canvas.width,t.canvas.height),j.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:oe,bindFramebuffer:De,getBoundFramebuffer:de,drawBuffers:we,useProgram:he,setBlending:Me,setMaterial:rt,setFlipSided:Le,setCullFace:mt,setLineWidth:Je,setPolygonOffset:gt,setScissorTest:xt,activeTexture:ct,bindTexture:O,unbindTexture:ut,compressedTexImage2D:Ke,compressedTexImage3D:_t,texImage2D:F,texImage3D:ie,pixelStorei:fe,getParameter:K,updateUBOMapping:ee,uniformBlockBinding:ye,texStorage2D:R,texStorage3D:E,texSubImage2D:me,texSubImage3D:Ht,compressedTexSubImage2D:Ge,compressedTexSubImage3D:qe,scissor:pe,viewport:J,reset:Ce}}function f6(t,e,n,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,f=new Set,h,p=new WeakMap,y=new Set,x=new FinalizationRegistry(R=>y.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,E){return m?new OffscreenCanvas(R,E):Zh("canvas")}function v(R,E,F){let ie=1,K=qe(R);if((K.width>F||K.height>F)&&(ie=F/Math.max(K.width,K.height)),ie<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let fe=Math.floor(ie*K.width),pe=Math.floor(ie*K.height);h===void 0&&(h=d(fe,pe));let J=E?d(fe,pe):h;return J.width=fe,J.height=pe,J.getContext("2d").drawImage(R,0,0,fe,pe),$e("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+fe+"x"+pe+")."),J}else return"data"in R&&$e("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function _(R){return R.type===zi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){t.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(R,E,F,ie,K,fe=!1){if(R!==null){if(t[R]!==void 0)return t[R];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;ie&&(pe=e.get("EXT_texture_norm16"),pe||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===t.RED&&(F===t.FLOAT&&(J=t.R32F),F===t.HALF_FLOAT&&(J=t.R16F),F===t.UNSIGNED_BYTE&&(J=t.R8),F===t.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),F===t.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),E===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(J=t.R8UI),F===t.UNSIGNED_SHORT&&(J=t.R16UI),F===t.UNSIGNED_INT&&(J=t.R32UI),F===t.BYTE&&(J=t.R8I),F===t.SHORT&&(J=t.R16I),F===t.INT&&(J=t.R32I)),E===t.RG&&(F===t.FLOAT&&(J=t.RG32F),F===t.HALF_FLOAT&&(J=t.RG16F),F===t.UNSIGNED_BYTE&&(J=t.RG8),F===t.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),F===t.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&(J=t.RG8UI),F===t.UNSIGNED_SHORT&&(J=t.RG16UI),F===t.UNSIGNED_INT&&(J=t.RG32UI),F===t.BYTE&&(J=t.RG8I),F===t.SHORT&&(J=t.RG16I),F===t.INT&&(J=t.RG32I)),E===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&(J=t.RGB8UI),F===t.UNSIGNED_SHORT&&(J=t.RGB16UI),F===t.UNSIGNED_INT&&(J=t.RGB32UI),F===t.BYTE&&(J=t.RGB8I),F===t.SHORT&&(J=t.RGB16I),F===t.INT&&(J=t.RGB32I)),E===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),F===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),F===t.UNSIGNED_INT&&(J=t.RGBA32UI),F===t.BYTE&&(J=t.RGBA8I),F===t.SHORT&&(J=t.RGBA16I),F===t.INT&&(J=t.RGBA32I)),E===t.RGB&&(F===t.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),F===t.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),F===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),E===t.RGBA){let ee=fe?jh:dt.getTransfer(K);F===t.FLOAT&&(J=t.RGBA32F),F===t.HALF_FLOAT&&(J=t.RGBA16F),F===t.UNSIGNED_BYTE&&(J=ee===Et?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),F===t.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),F===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(R,E){let F;return R?E===null||E===hr||E===Na?F=t.DEPTH24_STENCIL8:E===zi?F=t.DEPTH32F_STENCIL8:E===Dc&&(F=t.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===hr||E===Na?F=t.DEPTH_COMPONENT24:E===zi?F=t.DEPTH_COMPONENT32F:E===Dc&&(F=t.DEPTH_COMPONENT16),F}function M(R,E){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==jt&&R.minFilter!==xn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);i.get(R).__ref=E,y.add(E),x.register(R,E,E)}function A(R){let E=i.get(R).__ref;E!==void 0&&(y.delete(E),x.unregister(E))}function P(R){L(R.target)}function N(R){B(R.target)}function L(R){R.removeEventListener("dispose",P),A(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function B(R){R.removeEventListener("dispose",N),A(R),te(R)}function H(){for(let R of y){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):L(E))}y.clear(),f.clear()}function $(R){let E=i.get(R);if(E.__webglInit===void 0)return;let F=R.source,ie=p.get(F);if(ie){let K=ie[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(R),Object.keys(ie).length===0&&p.delete(F)}i.remove(R)}function V(R){let E=i.get(R);t.deleteTexture(E.__webglTexture);let F=R.source,ie=p.get(F);delete ie[E.__cacheKey],o.memory.textures--}function te(R){let E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let F=R.depthTexture;if(F&&F.renderTarget===R&&L(F),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let fe=0;fe<E.__webglFramebuffer[K].length;fe++)t.deleteFramebuffer(E.__webglFramebuffer[K][fe]);else t.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)t.deleteFramebuffer(E.__webglFramebuffer[K]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ie=R.textures;for(let K=0,fe=ie.length;K<fe;K++){let pe=i.get(ie[K]);pe.__webglTexture&&(t.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(ie[K])}i.remove(R)}let z=0;function ne(){z=0}function re(){return z}function ae(R){z=R}function Pe(){let R=z;return R>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,R}function k(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function j(R,E){let F=i.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let ie=R.image;if(ie===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(F,R,E);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+E)}function G(R,E){let F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){Me(F,R,E);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+E)}function Q(R,E){let F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){Me(F,R,E);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+E)}function q(R,E){let F=i.get(R);if(R.version>0&&F.__version!==R.version){rt(F,R,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+E)}let oe={[h0]:t.REPEAT,[Or]:t.CLAMP_TO_EDGE,[f0]:t.MIRRORED_REPEAT},De={[jt]:t.NEAREST,[V0]:t.NEAREST_MIPMAP_NEAREST,[_w]:t.NEAREST_MIPMAP_LINEAR,[xn]:t.LINEAR,[V3]:t.LINEAR_MIPMAP_NEAREST,[Da]:t.LINEAR_MIPMAP_LINEAR},de={[W3]:t.NEVER,[Lw]:t.ALWAYS,[X3]:t.LESS,[Rw]:t.LEQUAL,[q3]:t.EQUAL,[Pw]:t.GEQUAL,[Y3]:t.GREATER,[$3]:t.NOTEQUAL};function we(R,E){let F=E.magFilter,ie=E.minFilter;if(E.type===zi&&E.format!==Vr&&E.format!==Wr&&e.has("OES_texture_float_linear")===!1&&((F!==jt||ie!==jt&&ie!==V0)&&Ur("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=jt,ie=ie!==jt&&ie!==xn&&E.mipmaps.length>0?V0:jt),t.texParameteri(R,t.TEXTURE_WRAP_S,oe[E.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,oe[E.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,oe[E.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,De[F]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,De[ie]),E.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,de[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jt||E.minFilter!==_w&&E.minFilter!==Da||E.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function he(R,E){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P),C(E));let ie=E.source,K=p.get(ie);K===void 0&&(K={},p.set(ie,K));let fe=k(E);if(fe!==R.__cacheKey){K[fe]===void 0&&(K[fe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[fe].usedTimes++;let pe=K[R.__cacheKey];pe!==void 0&&(K[R.__cacheKey].usedTimes--,pe.usedTimes===0&&V(E)),R.__cacheKey=fe,R.__webglTexture=K[fe].texture}return F}function le(R,E,F){return Math.floor(Math.floor(R/F)/E)}function ke(R,E,F,ie){let fe=R.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,F,ie,E.data);else{fe.sort((Ce,D)=>Ce.start-D.start);let pe=0;for(let Ce=1;Ce<fe.length;Ce++){let D=fe[pe],se=fe[Ce],ce=D.start+D.count,ve=le(se.start,E.width,4),Se=le(D.start,E.width,4);se.start<=ce+1&&ve===Se&&le(se.start+se.count-1,E.width,4)===ve?D.count=Math.max(D.count,se.start+se.count-D.start):(++pe,fe[pe]=se)}fe.length=pe+1;let J=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),ye=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let Ce=0,D=fe.length;Ce<D;Ce++){let se=fe[Ce],ce=Math.floor(se.start/4),ve=Math.ceil(se.count/4),Se=ce%E.width,Te=Math.floor(ce/E.width),He=ve,ue=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(t.UNPACK_SKIP_ROWS,Te),n.texSubImage2D(t.TEXTURE_2D,0,Se,Te,He,ue,F,ie,E.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,ye)}}function Me(R,E,F){let ie=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=t.TEXTURE_3D);let K=he(R,E),fe=E.source;n.bindTexture(ie,R.__webglTexture,t.TEXTURE0+F);let pe=i.get(fe);if(fe.version!==pe.__version||K===!0){if(n.activeTexture(t.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let ue=dt.getPrimaries(dt.workingColorSpace),Ze=E.colorSpace===Ts?null:dt.getPrimaries(E.colorSpace),Ue=E.colorSpace===Ts||ue===Ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=v(E.image,!1,r.maxTextureSize);ee=Ge(E,ee);let ye=s.convert(E.format,E.colorSpace),Ce=s.convert(E.type),D=w(E.internalFormat,ye,Ce,E.normalized,E.colorSpace,E.isVideoTexture);we(ie,E);let se,ce=E.mipmaps,ve=E.isVideoTexture!==!0,Se=pe.__version===void 0||K===!0,Te=fe.dataReady,He=M(E,ee);if(E.isDepthTexture)D=g(E.format===Wr,E.type),Se&&(ve?n.texStorage2D(t.TEXTURE_2D,1,D,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,D,ee.width,ee.height,0,ye,Ce,null));else if(E.isDataTexture)if(ce.length>0){ve&&Se&&n.texStorage2D(t.TEXTURE_2D,He,D,ce[0].width,ce[0].height);for(let ue=0,Ze=ce.length;ue<Ze;ue++)se=ce[ue],ve?Te&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,se.width,se.height,ye,Ce,se.data):n.texImage2D(t.TEXTURE_2D,ue,D,se.width,se.height,0,ye,Ce,se.data);E.generateMipmaps=!1}else ve?(Se&&n.texStorage2D(t.TEXTURE_2D,He,D,ee.width,ee.height),Te&&ke(E,ee,ye,Ce)):n.texImage2D(t.TEXTURE_2D,0,D,ee.width,ee.height,0,ye,Ce,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ve&&Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,D,ce[0].width,ce[0].height,ee.depth);for(let ue=0,Ze=ce.length;ue<Ze;ue++)if(se=ce[ue],E.format!==fr)if(ye!==null)if(ve){if(Te)if(E.layerUpdates.size>0){let Ue=Bw(se.width,se.height,E.format,E.type);for(let Ee of E.layerUpdates){let Qe=se.data.subarray(Ee*Ue/se.data.BYTES_PER_ELEMENT,(Ee+1)*Ue/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,Ee,se.width,se.height,1,ye,Qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,se.width,se.height,ee.depth,ye,se.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,D,se.width,se.height,ee.depth,0,se.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Te&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,se.width,se.height,ee.depth,ye,Ce,se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,D,se.width,se.height,ee.depth,0,ye,Ce,se.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ve&&Se&&n.texStorage2D(t.TEXTURE_2D,He,D,ce[0].width,ce[0].height);for(let ue=0,Ze=ce.length;ue<Ze;ue++)se=ce[ue],E.format!==fr?ye!==null?ve?Te&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,se.width,se.height,ye,se.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,D,se.width,se.height,0,se.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Te&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,se.width,se.height,ye,Ce,se.data):n.texImage2D(t.TEXTURE_2D,ue,D,se.width,se.height,0,ye,Ce,se.data)}else if(E.isDataArrayTexture)if(ve){if(Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,D,ee.width,ee.height,ee.depth),Te)if(E.layerUpdates.size>0){let ue=Bw(ee.width,ee.height,E.format,E.type);for(let Ze of E.layerUpdates){let Ue=ee.data.subarray(Ze*ue/ee.data.BYTES_PER_ELEMENT,(Ze+1)*ue/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ze,ee.width,ee.height,1,ye,Ce,Ue)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ye,Ce,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,ye,Ce,ee.data);else if(E.isData3DTexture)ve?(Se&&n.texStorage3D(t.TEXTURE_3D,He,D,ee.width,ee.height,ee.depth),Te&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ye,Ce,ee.data)):n.texImage3D(t.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,ye,Ce,ee.data);else if(E.isFramebufferTexture){if(Se)if(ve)n.texStorage2D(t.TEXTURE_2D,He,D,ee.width,ee.height);else{let ue=ee.width,Ze=ee.height;for(let Ue=0;Ue<He;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,D,ue,Ze,0,ye,Ce,null),ue>>=1,Ze>>=1}}else if(E.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ue=t.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ue){ue.appendChild(ee),f.add(E),ue.onpaint=Qe=>{let tn=Qe.changedElements;for(let Gi of f)tn.includes(Gi.image)&&(Gi.needsUpdate=!0)},ue.requestPaint();return}let Ze;try{Ze=ue.getElementImageDefaultSize(ee)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ue.requestPaint();return}let Ue=Math.ceil(Ze.width),Ee=Math.ceil(Ze.height);if(Ue===0||Ee===0)return;(Se||R.__width!==Ue||R.__height!==Ee)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ue,Ee,0,t.RGBA,t.UNSIGNED_BYTE,null),R.__width=Ue,R.__height=Ee),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,ee,{width:Ue,height:Ee}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ve&&Se){let ue=qe(ce[0]);n.texStorage2D(t.TEXTURE_2D,He,D,ue.width,ue.height)}for(let ue=0,Ze=ce.length;ue<Ze;ue++)se=ce[ue],ve?Te&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ye,Ce,se):n.texImage2D(t.TEXTURE_2D,ue,D,ye,Ce,se);E.generateMipmaps=!1}else if(ve){if(Se){let ue=qe(ee);n.texStorage2D(t.TEXTURE_2D,He,D,ue.width,ue.height)}Te&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,Ce,ee)}else n.texImage2D(t.TEXTURE_2D,0,D,ye,Ce,ee);_(E)&&E.mipmapsAutoUpdate===!0&&S(ie),pe.__version=fe.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function rt(R,E,F){if(E.image.length!==6)return;let ie=he(R,E),K=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+F);let fe=i.get(K);if(K.version!==fe.__version||ie===!0){n.activeTexture(t.TEXTURE0+F);let pe=dt.getPrimaries(dt.workingColorSpace),J=E.colorSpace===Ts?null:dt.getPrimaries(E.colorSpace),ee=E.colorSpace===Ts||pe===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ye=E.isCompressedTexture||E.image[0].isCompressedTexture,Ce=E.image[0]&&E.image[0].isDataTexture,D=[];for(let Ee=0;Ee<6;Ee++)!ye&&!Ce?D[Ee]=v(E.image[Ee],!0,r.maxCubemapSize):D[Ee]=Ce?E.image[Ee].image:E.image[Ee],D[Ee]=Ge(E,D[Ee]);let se=D[0],ce=s.convert(E.format,E.colorSpace),ve=s.convert(E.type),Se=w(E.internalFormat,ce,ve,E.normalized,E.colorSpace),Te=E.isVideoTexture!==!0,He=fe.__version===void 0||ie===!0,ue=K.dataReady,Ze=M(E,se);we(t.TEXTURE_CUBE_MAP,E);let Ue;if(E.isDepthTexture){if(Se=g(E.format===Wr,E.type),He)if(Te)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Se,se.width,se.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,se.width,se.height,0,ce,ve,null)}else if(ye){Te&&He&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ze,Se,se.width,se.height);for(let Ee=0;Ee<6;Ee++){Ue=D[Ee].mipmaps;for(let Qe=0;Qe<Ue.length;Qe++){let tn=Ue[Qe];E.format!==fr?ce!==null?Te?ue&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,tn.width,tn.height,ce,tn.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,Se,tn.width,tn.height,0,tn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,tn.width,tn.height,ce,ve,tn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,Se,tn.width,tn.height,0,ce,ve,tn.data)}}}else{if(Ue=E.mipmaps,Te&&He){Ue.length>0&&Ze++;let Ee=qe(D[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ze,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ce){Te?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,D[Ee].width,D[Ee].height,ce,ve,D[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,D[Ee].width,D[Ee].height,0,ce,ve,D[Ee].data);for(let Qe=0;Qe<Ue.length;Qe++){let Gi=Ue[Qe].image[Ee].image;Te?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,Gi.width,Gi.height,ce,ve,Gi.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,Se,Gi.width,Gi.height,0,ce,ve,Gi.data)}}else{Te?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ce,ve,D[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,ce,ve,D[Ee]);for(let Qe=0;Qe<Ue.length;Qe++){let tn=Ue[Qe];Te?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,ce,ve,tn.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,Se,ce,ve,tn.image[Ee])}}}_(E)&&E.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),fe.__version=K.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Le(R,E,F,ie,K,fe){let pe=s.convert(F.format,F.colorSpace),J=s.convert(F.type),ee=w(F.internalFormat,pe,J,F.normalized,F.colorSpace),ye=i.get(E),Ce=i.get(F);if(Ce.__renderTarget=E,!ye.__hasExternalTextures){let D=Math.max(1,E.width>>fe),se=Math.max(1,E.height>>fe);K===t.TEXTURE_3D||K===t.TEXTURE_2D_ARRAY?n.texImage3D(K,fe,ee,D,se,E.depth,0,pe,J,null):n.texImage2D(K,fe,ee,D,se,0,pe,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),me(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,K,Ce.__webglTexture,0,_t(E)):(K===t.TEXTURE_2D||K>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,K,Ce.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function mt(R,E,F){if(t.bindRenderbuffer(t.RENDERBUFFER,R),E.depthBuffer){let ie=E.depthTexture,K=ie&&ie.isDepthTexture?ie.type:null,fe=g(E.stencilBuffer,K),pe=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;me(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(E),fe,E.width,E.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(E),fe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,fe,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,R)}else{let ie=E.textures;for(let K=0;K<ie.length;K++){let fe=ie[K],pe=s.convert(fe.format,fe.colorSpace),J=s.convert(fe.type),ee=w(fe.internalFormat,pe,J,fe.normalized,fe.colorSpace);me(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(E),ee,E.width,E.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(E),ee,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ee,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Je(R,E,F){let ie=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(E.depthTexture);K.__renderTarget=E;let fe=ie?E.depthTexture.image[0]:E.depthTexture.image;(!K.__webglTexture||fe.width!==E.width||fe.height!==E.height)&&(fe.width=E.width,fe.height=E.height,E.depthTexture.needsUpdate=!0),ie?q(E.depthTexture,0):j(E.depthTexture,0);let pe=K.__webglTexture,J=_t(E),ee=ie?t.TEXTURE_CUBE_MAP_POSITIVE_X+F:t.TEXTURE_2D,ye=E.depthTexture.format===Wr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Vr)me(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,ee,pe,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,ye,ee,pe,0);else if(E.depthTexture.format===Wr)me(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,ee,pe,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,ye,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(R){let E=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",K)};ie.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=ie}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(F)for(let ie=0;ie<6;ie++)Je(E.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?Je(E.__webglFramebuffer[0],R,0):Je(E.__webglFramebuffer,R,0);else if(F){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=t.createRenderbuffer(),mt(E.__webglDepthbuffer[ie],R,!1);else{let K=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,K,t.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),mt(E.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,K,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function xt(R,E,F){let ie=i.get(R);E!==void 0&&Le(ie.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&gt(R)}function ct(R){let E=R.texture,F=i.get(R),ie=i.get(E);R.addEventListener("dispose",N),C(R);let K=R.textures,fe=R.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=E.version,o.memory.textures++),fe){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let ee=0;ee<E.mipmaps.length;ee++)F.__webglFramebuffer[J][ee]=t.createFramebuffer()}else F.__webglFramebuffer[J]=t.createFramebuffer()}else{if(E.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)F.__webglFramebuffer[J]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(pe)for(let J=0,ee=K.length;J<ee;J++){let ye=i.get(K[J]);ye.__webglTexture===void 0&&(ye.__webglTexture=t.createTexture(),o.memory.textures++)}if(R.samples>0&&me(R)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let ee=K[J];F.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[J]);let ye=s.convert(ee.format,ee.colorSpace),Ce=s.convert(ee.type),D=w(ee.internalFormat,ye,Ce,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),se=_t(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,se,D,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,F.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),mt(F.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),we(t.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Le(F.__webglFramebuffer[J][ee],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Le(F.__webglFramebuffer[J],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);_(E)?S(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(pe){for(let J=0,ee=K.length;J<ee;J++){let ye=K[J],Ce=i.get(ye),D=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(D,Ce.__webglTexture),we(D,ye),Le(F.__webglFramebuffer,R,ye,t.COLOR_ATTACHMENT0+J,D,0),_(ye)&&S(D)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,ie.__webglTexture),we(J,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Le(F.__webglFramebuffer[ee],R,E,t.COLOR_ATTACHMENT0,J,ee);else Le(F.__webglFramebuffer,R,E,t.COLOR_ATTACHMENT0,J,0);_(E)?S(J):E.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&gt(R)}function O(R){let E=R.textures;for(let F=0,ie=E.length;F<ie;F++){let K=E[F];if(_(K)&&K.mipmapsAutoUpdate===!0){let fe=T(R),pe=i.get(K).__webglTexture;n.bindTexture(fe,pe),S(fe),n.unbindTexture()}}}let ut=[];function Ke(R){if(R.samples>0){if(me(R)===!1){let E=R.textures,F=R.width,ie=R.height,K=t.COLOR_BUFFER_BIT,fe=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(R),J=E.length>1;if(J)for(let ye=0;ye<E.length;ye++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[ye]);let Ce=i.get(E[ye]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ce,0)}t.blitFramebuffer(0,0,F,ie,0,0,F,ie,K,t.NEAREST),l===!0&&(ut.length=0,ut.push(t.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ut.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ut))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let ye=0;ye<E.length;ye++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,pe.__webglColorRenderbuffer[ye]);let Ce=i.get(E[ye]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,Ce,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function _t(R){return Math.min(r.maxSamples,R.samples)}function me(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ht(R){let E=o.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function Ge(R,E){let F=R.colorSpace,ie=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Ca&&F!==Ts&&(dt.getTransfer(F)===Et?(ie!==fr||K!==Kn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",F)),E}function qe(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=ne,this.getTextureUnits=re,this.setTextureUnits=ae,this.setTexture2D=j,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=xt,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=me,this.dispose=H}function d6(t,e){function n(i,r=Ts){let s,o=dt.getTransfer(r);if(i===Kn)return t.UNSIGNED_BYTE;if(i===G0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===H0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ww)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Tw)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sw)return t.BYTE;if(i===Mw)return t.SHORT;if(i===Dc)return t.UNSIGNED_SHORT;if(i===z0)return t.INT;if(i===hr)return t.UNSIGNED_INT;if(i===zi)return t.FLOAT;if(i===Si)return t.HALF_FLOAT;if(i===Ew)return t.ALPHA;if(i===bw)return t.RGB;if(i===fr)return t.RGBA;if(i===Vr)return t.DEPTH_COMPONENT;if(i===Wr)return t.DEPTH_STENCIL;if(i===Aw)return t.RED;if(i===W0)return t.RED_INTEGER;if(i===So)return t.RG;if(i===X0)return t.RG_INTEGER;if(i===q0)return t.RGBA_INTEGER;if(i===mf||i===gf||i===yf||i===vf)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===mf)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===mf)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gf)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yf)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vf)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Y0||i===$0||i===j0||i===K0)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Y0)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$0)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===j0)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===K0)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Z0||i===J0||i===Q0||i===ey||i===ty||i===xf||i===ny)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Z0||i===J0)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Q0)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ey)return s.COMPRESSED_R11_EAC;if(i===ty)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xf)return s.COMPRESSED_RG11_EAC;if(i===ny)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===iy||i===ry||i===sy||i===oy||i===ay||i===ly||i===cy||i===uy||i===hy||i===fy||i===dy||i===py||i===my||i===gy)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===iy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ry)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ay)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ly)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===py)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===my)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gy)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yy||i===vy||i===xy)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===yy)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vy)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xy)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_y||i===Sy||i===_f||i===My)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_y)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Sy)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_f)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===My)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Na?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var p6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m6=`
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

}`,Qw=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new lf(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new En({vertexShader:p6,fragmentShader:m6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new si(new La(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eT=class extends zr{constructor(e,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,y=null,x=typeof XRWebGLBinding!="undefined",m=new Qw,d={},v=n.getContextAttributes(),_=null,S=null,T=[],w=[],g=new lt,M=null,C=null,A=new $n;A.viewport=new Gt;let P=new $n;P.viewport=new Gt;let N=[A,P],L=new F0,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=T[k];return j===void 0&&(j=new bc,T[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=T[k];return j===void 0&&(j=new bc,T[k]=j),j.getGripSpace()},this.getHand=function(k){let j=T[k];return j===void 0&&(j=new bc,T[k]=j),j.getHandSpace()};function $(k){let j=w.indexOf(k.inputSource);if(j===-1)return;let G=T[j];G!==void 0&&(G.update(k.inputSource,k.frame,c||o),G.dispatchEvent({type:k.type,data:k.inputSource}))}function V(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",te);for(let k=0;k<T.length;k++){let j=w[k];j!==null&&(w[k]=null,T[k].disconnect(j))}B=null,H=null,m.reset();for(let k in d)delete d[k];if(e.setRenderTarget(_),p=null,h=null,f=null,r=null,S=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",V),r.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,Q=null,q=null;v.depth&&(q=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,G=v.stencil?Wr:Vr,Q=v.stencil?Na:hr);let oe={colorFormat:n.RGBA8,depthFormat:q,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(oe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new hn(h.textureWidth,h.textureHeight,{format:fr,type:Kn,depthTexture:new Ss(h.textureWidth,h.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,G),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new hn(p.framebufferWidth,p.framebufferHeight,{format:fr,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(k){for(let j=0;j<k.removed.length;j++){let G=k.removed[j],Q=w.indexOf(G);Q>=0&&(w[Q]=null,T[Q].disconnect(G))}for(let j=0;j<k.added.length;j++){let G=k.added[j],Q=w.indexOf(G);if(Q===-1){for(let oe=0;oe<T.length;oe++)if(oe>=w.length){w.push(G),Q=oe;break}else if(w[oe]===null){w[oe]=G,Q=oe;break}if(Q===-1)break}let q=T[Q];q&&q.connect(G)}}function z(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let j=k.near,G=k.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(G=m.depthFar)),L.near=P.near=A.near=j,L.far=P.far=A.far=G,(B!==L.near||H!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=k.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Q=k.parent,q=L.cameras;z(L,Q);for(let oe=0;oe<q.length;oe++)z(q[oe],Q);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),ne(k,L,Q)};function ne(k,j,G){G===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(G.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=p0*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(k){return d[k]};let re=null;function ae(k,j){if(u=j.getViewerPose(c||o),y=j,u!==null){let G=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Q=!1;G.length!==L.cameras.length&&(L.cameras.length=0,Q=!0);for(let de=0;de<G.length;de++){let we=G[de],he=null;if(p!==null)he=p.getViewport(we);else{let ke=f.getViewSubImage(h,we);he=ke.viewport,de===0&&(e.setRenderTargetTextures(S,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(S))}let le=N[de];le===void 0&&(le=new $n,le.layers.enable(de),le.viewport=new Gt,N[de]=le),le.matrix.fromArray(we.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(we.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(he.x,he.y,he.width,he.height),de===0&&(L.matrix.copy(le.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Q===!0&&L.cameras.push(le)}let q=r.enabledFeatures;if(q&&q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let de=f.getDepthInformation(G[0]);de&&de.isValid&&de.texture&&m.init(de,r.renderState)}if(q&&q.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let de=0;de<G.length;de++){let we=G[de].camera;if(we){let he=d[we];he||(he=new lf,d[we]=he);let le=f.getCameraImage(we);he.sourceTexture=le}}}}for(let G=0;G<T.length;G++){let Q=w[G],q=T[G];Q!==null&&q!==void 0&&q.update(Q,j,c||o)}re&&re(k,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),y=null}let Pe=new EN;Pe.setAnimationLoop(ae),this.setAnimationLoop=function(k){re=k},this.dispose=function(){}}},g6=new $t,FN=new je;FN.set(-1,0,0,0,1,0,0,0,1);function y6(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Fw(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,_,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(m,d):d.isMeshLambertMaterial?(s(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(s(m,d),y(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===jn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===jn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),_=v.envMap,S=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(g6.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(FN),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=_*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function v6(t,e,n,i){let r={},s={};function o(v,_){let S=_.program;i.uniformBlockBinding(v,S,r[v.id])}function a(v,_){let S=r[v.id];S===void 0&&(y(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(v,T);let w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){let _=t.createBuffer(),S=v.__size,T=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,S,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(v){let _=r[v.id],S=v.uniforms,T=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let w=0,g=S.length;w<g;w++){let M=S[w];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)u(M[C],w,C,T);else u(M,w,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(v,_,S,T){if(h(v,_,S,T)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let C=0;C<g.length;C++){let A=g[C],P=x(A,!0);f(A,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,v.__data)}}function f(v,_,S){typeof v=="number"||typeof v=="boolean"?_[S]=v:v.isMatrix3?(_[S]=v.elements[0],_[S+1]=v.elements[1],_[S+2]=v.elements[2],_[S+3]=0,_[S+4]=v.elements[3],_[S+5]=v.elements[4],_[S+6]=v.elements[5],_[S+7]=0,_[S+8]=v.elements[6],_[S+9]=v.elements[7],_[S+10]=v.elements[8],_[S+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-S),S):v.toArray(_,S)}function h(v,_,S,T){let w=v.value,g=_+"_"+S;if(Array.isArray(w)){T[g]===void 0&&(T[g]=[]);let M=T[g],C=!1;for(let A=0;A<w.length;A++)p(w[A],M,A)===!0&&(C=!0);return C}return p(w,T,g)}function p(v,_,S){if(_[S]===void 0)return typeof v=="number"||typeof v=="boolean"?_[S]=v:ArrayBuffer.isView(v)?_[S]=v.slice():_[S]=v.clone(),!0;{let T=_[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return _[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function y(v){let _=v.uniforms,S=0,T=16;for(let g=0,M=_.length;g<M;g++){let C=Array.isArray(_[g])?_[g]:[_[g]];for(let A=0,P=C.length;A<P;A++){let N=C[A],L=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(_[g])||Array.isArray(N.value),H=S;for(let V=0,te=L.length;V<te;V++){let z=L[V],ne=x(z,B),re=S%T,ae=re%ne.boundary,Pe=re+ae;S+=ae,Pe!==0&&T-Pe<ne.storage&&(S+=T-Pe),V===0&&(H=S),S+=ne.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((S-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let w=S%T;return w>0&&(S+=T-w),v.__size=S,v.__cache={},this}function x(v,_){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let _=v.target;_.removeEventListener("dispose",m),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let v in r)t.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:d}}var x6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xr=null;function _6(){return Xr===null&&(Xr=new x0(x6,16,16,So,Si),Xr.name="DFG_LUT",Xr.minFilter=xn,Xr.magFilter=xn,Xr.wrapS=Or,Xr.wrapT=Or,Xr.generateMipmaps=!1,Xr.needsUpdate=!0),Xr}var Ry=class{constructor(e={}){let{canvas:n=K3(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Kn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;let x=p,m=new Set([q0,X0,W0]),d=new Set([Kn,hr,Dc,Na,G0,H0]),v=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,g=[],M=[],C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,L=null,B=null,H=null;this._outputColorSpace=xi;let $=0,V=0,te=null,z=-1,ne=null,re=new Gt,ae=new Gt,Pe=null,k=new tt(0),j=0,G=n.width,Q=n.height,q=1,oe=null,De=null,de=new Gt(0,0,G,Q),we=new Gt(0,0,G,Q),he=!1,le=new Pa,ke=new _0,Me=!1,rt=!1,Le=new $t,mt=new Y,Je=new Gt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function ct(){return te===null?q:1}let O=i;function ut(b,U){return n.getContext(b,U)}let Ke,_t,me,Ht,Ge,qe,R,E,F,ie,K,fe,pe,J,ee,ye,Ce,D,se,ce,ve,Se,Te;try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Ze,!1),n.addEventListener("webglcontextrestored",Ue,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),O===null){let U="webgl2";if(O=ut(U,b),O===null)throw ut(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(b){throw n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),Xe("WebGLRenderer: "+b.message),b}function He(){Ke=new LH(O),Ke.init(),ve=new d6(O,Ke),_t=new _H(O,Ke,e,ve),me=new h6(O,Ke),_t.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),L=O.createFramebuffer(),B=O.createFramebuffer(),H=O.createFramebuffer(),Ht=new NH(O),Ge=new ZW,qe=new f6(O,Ke,me,Ge,_t,ve,Ht),R=new PH(A),E=new D4(O),Se=new vH(O,E),F=new IH(O,E,Ht,Se),ie=new OH(O,F,E,Se,Ht),D=new FH(O,_t,qe),ee=new SH(Ge),K=new KW(A,R,Ke,_t,Se,ee),fe=new y6(A,Ge),pe=new QW,J=new s6(Ke),Ce=new yH(A,R,me,ie,y,l),ye=new u6(A,ie,_t),Te=new v6(O,Ht,_t,me),se=new xH(O,Ke,Ht),ce=new DH(O,Ke,Ht),Ht.programs=K.programs,A.capabilities=_t,A.extensions=Ke,A.properties=Ge,A.renderLists=pe,A.shadowMap=ye,A.state=me,A.info=Ht}x!==Kn&&(C=new BH(x,n.width,n.height,a,r,s));let ue=new eT(A,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=Ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b===void 0||b===q||(q=b,this.setSize(G,Q,!1))},this.getSize=function(b){return b.set(G,Q)},this.setSize=function(b,U,Z=!0){if(ue.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,Q=U,n.width=Math.floor(b*q),n.height=Math.floor(U*q),Z===!0&&(n.style.width=b+"px",n.style.height=U+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(G*q,Q*q).floor()},this.setDrawingBufferSize=function(b,U,Z){G=b,Q=U,q=Z,n.width=Math.floor(b*Z),n.height=Math.floor(U*Z),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(x===Kn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(de)},this.setViewport=function(b,U,Z,W){b.isVector4?de.set(b.x,b.y,b.z,b.w):de.set(b,U,Z,W),me.viewport(re.copy(de).multiplyScalar(ct()).round())},this.getScissor=function(b){return b.copy(we)},this.setScissor=function(b,U,Z,W){b.isVector4?we.set(b.x,b.y,b.z,b.w):we.set(b,U,Z,W),me.scissor(ae.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){me.setScissorTest(he=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){De=b},this.getClearColor=function(b){return b.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Z=!0){let W=0;if(b){let X=!1;if(te!==null){let xe=te.texture.format;X=m.has(xe)}if(X){let xe=te.texture.type,Ne=d.has(xe),_e=Ce.getClearColor(),Re=Ce.getClearAlpha(),Ve=_e.r,Ye=_e.g,ht=_e.b;Ne?(v[0]=Ve,v[1]=Ye,v[2]=ht,v[3]=Re,O.clearBufferuiv(O.COLOR,0,v)):(_[0]=Ve,_[1]=Ye,_[2]=ht,_[3]=Re,O.clearBufferiv(O.COLOR,0,_))}else W|=O.COLOR_BUFFER_BIT}U&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),C!==null&&C.dispose(),Ce.dispose(),pe.dispose(),J.dispose(),qe.dispose(),Ge.dispose(),R.dispose(),ie.dispose(),F.dispose(),Se.dispose(),Te.dispose(),K.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",uT),ue.removeEventListener("sessionend",hT),wo.stop()};function Ze(b){b.preventDefault(),Dw("WebGLRenderer: Context Lost."),P=!0}function Ue(){Dw("WebGLRenderer: Context Restored."),P=!1;let b=Ht.autoReset,U=ye.enabled,Z=ye.autoUpdate,W=ye.needsUpdate,X=ye.type;He(),Ht.autoReset=b,ye.enabled=U,ye.autoUpdate=Z,ye.needsUpdate=W,ye.type=X}function Ee(b){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qe(b){let U=b.target;U.removeEventListener("dispose",Qe),tn(U)}function tn(b){Gi(b),Ge.remove(b)}function Gi(b){let U=Ge.get(b).programs;U!==void 0&&(U.forEach(function(Z){K.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Z,W,X,xe){U===null&&(U=gt);let Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=eF(b,U,Z,W,X);me.setMaterial(W,Ne);let Re=Z.index,Ve=1;if(W.wireframe===!0){if(Re=F.getWireframeAttribute(Z),Re===void 0)return;Ve=2}let Ye=Z.drawRange,ht=Z.attributes.position,Oe=Ye.start*Ve,st=(Ye.start+Ye.count)*Ve;xe!==null&&(Oe=Math.max(Oe,xe.start*Ve),st=Math.min(st,(xe.start+xe.count)*Ve)),Re!==null?(Oe=Math.max(Oe,0),st=Math.min(st,Re.count)):ht!=null&&(Oe=Math.max(Oe,0),st=Math.min(st,ht.count));let Kt=st-Oe;if(Kt<0||Kt===1/0)return;Se.setup(X,W,_e,Z,Re);let It,Rt=se;if(Re!==null&&(It=E.get(Re),Rt=ce,Rt.setIndex(It)),X.isMesh)W.wireframe===!0?(me.setLineWidth(W.wireframeLinewidth*ct()),Rt.setMode(O.LINES)):Rt.setMode(O.TRIANGLES);else if(X.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),me.setLineWidth(bn*ct()),X.isLineSegments?Rt.setMode(O.LINES):X.isLineLoop?Rt.setMode(O.LINE_LOOP):Rt.setMode(O.LINE_STRIP)}else X.isPoints?Rt.setMode(O.POINTS):X.isSprite&&Rt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let bn=X._multiDrawStarts,Fe=X._multiDrawCounts,Un=X._multiDrawCount,wt=Re?E.get(Re).bytesPerElement:1,To=Ge.get(W).currentProgram.getUniforms();for(let An=0;An<Un;An++)To.setValue(O,"_gl_DrawID",An),Rt.render(bn[An]/wt,Fe[An])}else if(X.isInstancedMesh)Rt.renderInstances(Oe,Kt,X.count);else if(Z.isInstancedBufferGeometry){let bn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Fe=Math.min(Z.instanceCount,bn);Rt.renderInstances(Oe,Kt,Fe)}else Rt.render(Oe,Kt)};function cT(b,U,Z,W){N!==null&&b.isNodeMaterial&&N.setObject(W,b),Me===!0&&ee.setState(b,Z,!1),b.transparent===!0&&b.side===Vi&&b.forceSinglePass===!1?(b.side=jn,b.needsUpdate=!0,Bc(b,U,W),b.side=xo,b.needsUpdate=!0,Bc(b,U,W),b.side=Vi):Bc(b,U,W)}this.compile=function(b,U,Z=null){Z===null&&(Z=b),N!==null&&N.renderStart(b,U,Z),w=J.get(Z),w.init(U),M.push(w),Z.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),b!==Z&&b.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),rt=this.localClippingEnabled,Me=ee.init(this.clippingPlanes,rt),Me===!0&&ee.setGlobalState(this.clippingPlanes,U),N!==null&&ye.render(w.state.shadowsArray,Z,U);let W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let Ne=0;Ne<xe.length;Ne++){let _e=xe[Ne];cT(_e,Z,U,X),W.add(_e)}else cT(xe,Z,U,X),W.add(xe)}),w=M.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(b,U,Z=null){let W=this.compile(b,U,Z);return new Promise(X=>{function xe(){if(W.forEach(function(Ne){let Re=Ge.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&W.delete(Ne)}),W.size===0){X(b);return}setTimeout(xe,10)}Ke.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Uy=null;function JN(b){Uy&&Uy(b)}function uT(){wo.stop()}function hT(){wo.start()}let wo=new EN;wo.setAnimationLoop(JN),typeof self!="undefined"&&wo.setContext(self),this.setAnimationLoop=function(b){Uy=b,ue.setAnimationLoop(b),b===null?wo.stop():wo.start()},ue.addEventListener("sessionstart",uT),ue.addEventListener("sessionend",hT),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(b,U);let Z=ue.enabled===!0&&ue.isPresenting===!0,W=C!==null&&(te===null||Z)&&C.begin(A,te);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,U,te),w=J.get(b,M.length),w.init(U),w.state.textureUnits=qe.getTextureUnits(),M.push(w),Le.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ke.setFromArrayCamera(U):le.setFromProjectionMatrix(Le,ki,U.reversedDepth),rt=this.localClippingEnabled,Me=ee.init(this.clippingPlanes,rt),T=pe.get(b,g.length),T.init(),g.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ne=A.xr.getDepthSensingMesh();Ne!==null&&By(Ne,U,-1/0,A.sortObjects)}By(b,U,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&T.sort(oe,De),xt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,xt&&Ce.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ee.beginShadows();let X=w.state.shadowsArray;if(ye.render(X,b,U),Me===!0&&ee.endShadows(),(W&&C.hasRenderPass())===!1){let Ne=T.opaque,_e=T.transmissive;if(w.setupLights(),U.isArrayCamera){let Re=U.cameras;if(_e.length>0)for(let Ve=0,Ye=Re.length;Ve<Ye;Ve++){let ht=Re[Ve];dT(Ne,_e,b,ht)}xt&&Ce.render(b);for(let Ve=0,Ye=Re.length;Ve<Ye;Ve++){let ht=Re[Ve];fT(T,b,ht,ht.viewport)}}else _e.length>0&&dT(Ne,_e,b,U),xt&&Ce.render(b),fT(T,b,U)}te!==null&&V===0&&(qe.updateMultisampleRenderTarget(te),qe.updateRenderTargetMipmap(te)),W&&C.end(A),b.isScene===!0&&b.onAfterRender(A,b,U),Se.resetDefaultState(),z=-1,ne=null,M.pop(),M.length>0?(w=M[M.length-1],qe.setTextureUnits(w.state.textureUnits),Me===!0&&ee.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,N!==null&&N.renderEnd()};function By(b,U,Z,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Ne=U.isArrayCamera?ke:le;if(!b.frustumCulled||b.intersectsFrustum(Ne)){W&&Je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Le);let _e=ie.update(b),Re=b.material;Re.visible&&T.push(b,_e,Re,Z,Je.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Ne=U.isArrayCamera?ke:le;if(!b.frustumCulled||b.intersectsFrustum(Ne)){let _e=ie.update(b),Re=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Je.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Je.copy(_e.boundingSphere.center)),Je.applyMatrix4(b.matrixWorld).applyMatrix4(Le)),Array.isArray(Re)){let Ve=_e.groups;for(let Ye=0,ht=Ve.length;Ye<ht;Ye++){let Oe=Ve[Ye],st=Re[Oe.materialIndex];st&&st.visible&&T.push(b,_e,st,Z,Je.z,Oe,U)}}else Re.visible&&T.push(b,_e,Re,Z,Je.z,null,U)}}}let xe=b.children;for(let Ne=0,_e=xe.length;Ne<_e;Ne++)By(xe[Ne],U,Z,W)}function fT(b,U,Z,W){let{opaque:X,transmissive:xe,transparent:Ne}=b;w.setupLightsView(Z),Me===!0&&ee.setGlobalState(A.clippingPlanes,Z),W&&me.viewport(re.copy(W)),X.length>0&&Cf(X,U,Z),xe.length>0&&Cf(xe,U,Z),Ne.length>0&&Cf(Ne,U,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function dT(b,U,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Oe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new hn(1,1,{generateMipmaps:!0,type:Oe?Si:Kn,minFilter:Da,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let xe=w.state.transmissionRenderTarget[W.id],Ne=W.viewport||re;xe.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);let _e=A.getRenderTarget(),Re=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(xe),A.getClearColor(k),j=A.getClearAlpha(),j<1&&A.setClearColor(16777215,.5),A.clear(),xt&&Ce.render(Z);let Ye=A.toneMapping;A.toneMapping=Hr;let ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Me===!0&&ee.setGlobalState(A.clippingPlanes,W),Cf(b,Z,W),qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let st=0,Kt=U.length;st<Kt;st++){let It=U[st],{object:Rt,geometry:bn,material:Fe,group:Un}=It;if(Fe.side===Vi&&Rt.layers.test(W.layers)){let wt=Fe.side;Fe.side=jn,Fe.needsUpdate=!0,pT(Rt,Z,W,bn,Fe,Un),Fe.side=wt,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe))}A.setRenderTarget(_e,Re,Ve),A.setClearColor(k,j),ht!==void 0&&(W.viewport=ht),A.toneMapping=Ye}function Cf(b,U,Z){let W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,xe=b.length;X<xe;X++){let Ne=b[X],{object:_e,geometry:Re,group:Ve}=Ne,Ye=Ne.material;Ye.allowOverride===!0&&W!==null&&(Ye=W),_e.layers.test(Z.layers)&&pT(_e,U,Z,Re,Ye,Ve)}}function pT(b,U,Z,W,X,xe){N!==null&&X.isNodeMaterial&&N.setObject(b,X),b.onBeforeRender(A,U,Z,W,X,xe),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(A,U,Z,W,b,xe),X.transparent===!0&&X.side===Vi&&X.forceSinglePass===!1?(X.side=jn,X.needsUpdate=!0,A.renderBufferDirect(Z,U,W,X,b,xe),X.side=xo,X.needsUpdate=!0,A.renderBufferDirect(Z,U,W,X,b,xe),X.side=Vi):A.renderBufferDirect(Z,U,W,X,b,xe),b.onAfterRender(A,U,Z,W,X,xe)}function mT(b){let U=0;for(let Z of b)Z.texture!==null&&U++;return U}function Bc(b,U,Z){U.isScene!==!0&&(U=gt);let W=Ge.get(b),X=w.state.lights,xe=w.state.shadowsArray,Ne=X.state.version,_e=K.getParameters(b,X.state,xe,U,Z,w.state.lightProbeGridArray),Re=K.getProgramCacheKey(_e),Ve=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Ye=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=R.get(b.envMap||W.environment,Ye),W.envMapRotation=W.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ve===void 0&&(b.addEventListener("dispose",Qe),Ve=new Map,W.programs=Ve,W.programVariants=new Map);let ht=Ve.get(Re);if(ht!==void 0){if(W.currentProgram===ht&&W.lightsStateVersion===Ne)return yT(b,_e),ht}else _e.uniforms=K.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,Z,_e),b.onBeforeCompile(_e,A),ht=K.acquireProgram(_e,Re),Ve.set(Re,ht),W.uniforms=_e.uniforms;let Oe=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),yT(b,_e),W.needsLights=nF(b),W.lightsStateVersion=Ne,W.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.sunLights.value=X.state.sun,Oe.sunLightShadows.value=X.state.sunShadow,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.sunShadowMatrix.value=X.state.sunShadowMatrix,Oe.sunShadowCascade.value=X.state.sunShadowCascade,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=mT(w.state.lightProbeGridArray),W.currentProgram=ht,W.uniformsList=null,ht}function QN(b,U,Z,W,X){let xe=Ge.get(b),Ne=xe.currentProgram.id+","+W+","+X,_e=xe.programVariants.get(Ne);return _e===void 0?(_e=Bc(b,U,Z),xe.programVariants.set(Ne,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=W,xe.toneMapping=X),_e}function gT(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Nc.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function yT(b,U){let Z=Ge.get(b);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function eF(b,U,Z,W,X){U.isScene!==!0&&(U=gt),qe.resetTextureUnits();let xe=U.fog,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,_e=te===null?A.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:dt.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=R.get(W.envMap||Ne,Re),Ye=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!Z.morphAttributes.position,st=!!Z.morphAttributes.normal,Kt=!!Z.morphAttributes.color,It=Hr;W.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(It=A.toneMapping);let Rt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bn=Rt!==void 0?Rt.length:0,Fe=Ge.get(W),Un=w.state.lights;if(Me===!0&&(rt===!0||b!==ne)){let Ut=b===ne&&W.id===z;ee.setState(W,b,Ut)}let wt=!1,To=!1;W.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Un.state.version||X.isBatchedMesh&&Fe.batching===!1||!X.isBatchedMesh&&Fe.batching===!0||X.isBatchedMesh&&Fe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Fe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Fe.instancing===!1||!X.isInstancedMesh&&Fe.instancing===!0||X.isSkinnedMesh&&Fe.skinning===!1||!X.isSkinnedMesh&&Fe.skinning===!0||X.isInstancedMesh&&Fe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Fe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Fe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Fe.instancingMorph===!1&&X.morphTexture!==null||Fe.envMap!==Ve||W.fog===!0&&Fe.fog!==xe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ee.numPlanes||Fe.numIntersection!==ee.numIntersection)||Fe.vertexAlphas!==Ye||Fe.vertexTangents!==ht||Fe.morphTargets!==Oe||Fe.morphNormals!==st||Fe.morphColors!==Kt||Fe.morphTargetsCount!==bn||Fe.numLightProbeGrids!==mT(w.state.lightProbeGridArray)?wt=!0:(Fe.outputColorSpace!==_e||Fe.toneMapping!==It)&&(To=!0):(wt=!0,Fe.__version=W.version);let An=Fe.currentProgram;(wt===!0||To===!0)&&(An=To===!0?QN(W,U,X,_e,It):Bc(W,U,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,An,Fe));let Rf=!1,Es=!1,Eo=!1,St=An.getUniforms(),pn=Fe.uniforms;if(me.useProgram(An.program)&&(Rf=!0,Es=!0,Eo=!0),W.id!==z&&(z=W.id,Es=!0),Rf||ne!==b){me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),St.setValue(O,"projectionMatrix",b.projectionMatrix),St.setValue(O,"viewMatrix",b.matrixWorldInverse);let an=St.map.cameraPosition;an!==void 0&&an.setValue(O,mt.setFromMatrixPosition(b.matrixWorld)),_t.logarithmicDepthBuffer&&St.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&St.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),ne!==b&&(ne=b,Es=!0,Eo=!0)}if(Fe.needsLights&&(Un.state.sunShadowMap.length>0&&St.setValue(O,"sunShadowMap",Un.state.sunShadowMap,qe),Un.state.directionalShadowMap.length>0&&St.setValue(O,"directionalShadowMap",Un.state.directionalShadowMap,qe),Un.state.spotShadowMap.length>0&&St.setValue(O,"spotShadowMap",Un.state.spotShadowMap,qe),Un.state.pointShadowMap.length>0&&St.setValue(O,"pointShadowMap",Un.state.pointShadowMap,qe)),X.isSkinnedMesh){St.setOptional(O,X,"bindMatrix"),St.setOptional(O,X,"bindMatrixInverse");let Ut=X.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),St.setValue(O,"boneTexture",Ut.boneTexture,qe))}X.isBatchedMesh&&(St.setOptional(O,X,"batchingTexture"),St.setValue(O,"batchingTexture",X._matricesTexture,qe),St.setOptional(O,X,"batchingIdTexture"),St.setValue(O,"batchingIdTexture",X._indirectTexture,qe),St.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&St.setValue(O,"batchingColorTexture",X._colorsTexture,qe));let Hi=Z.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&D.update(X,Z,An),(Es||Fe.receiveShadow!==X.receiveShadow)&&(Fe.receiveShadow=X.receiveShadow,St.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(pn.envMapIntensity.value=U.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=_6()),Es){if(St.setValue(O,"toneMappingExposure",A.toneMappingExposure),Fe.needsLights&&tF(pn,Eo),xe&&W.fog===!0&&fe.refreshFogUniforms(pn,xe),fe.refreshMaterialUniforms(pn,W,q,Q,w.state.transmissionRenderTarget[b.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Ut=S,an=0;for(let pr of w.state.lightProbeGridArray)pr.texture!==null&&(Ut.textures[an]=pr.texture,Ut.min[an]=pr.boundingBox.min,Ut.max[an]=pr.boundingBox.max,Ut.resolution[an]=pr.resolution,Ut.intensity[an]=pr.intensity,an++);for(let pr in Ut)Ut[pr].length=an;pn.probesSH.value=Ut.textures,pn.probesMin.value=Ut.min,pn.probesMax.value=Ut.max,pn.probesResolution.value=Ut.resolution,pn.probesIntensity.value=Ut.intensity}Nc.upload(O,gT(Fe),pn,qe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Nc.upload(O,gT(Fe),pn,qe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&St.setValue(O,"center",X.center),St.setValue(O,"modelViewMatrix",X.modelViewMatrix),St.setValue(O,"normalMatrix",X.normalMatrix),St.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ut=W.uniformsGroups;for(let an=0,pr=Ut.length;an<pr;an++){let xT=Ut[an];Te.update(xT,An),Te.bind(xT,An)}}return An}function tF(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function nF(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(b,U,Z){let W=Ge.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ge.get(b.texture).__webglTexture=U,Ge.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Z=Ge.get(b);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Z=0){te=b,$=U,V=Z;let W=null,X=!1,xe=!1;if(b){let _e=Ge.get(b);if(_e.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(O.FRAMEBUFFER,_e.__webglFramebuffer),re.copy(b.viewport),ae.copy(b.scissor),Pe=b.scissorTest,me.viewport(re),me.scissor(ae),me.setScissorTest(Pe),z=-1;return}else if(_e.__webglFramebuffer===void 0)qe.setupRenderTarget(b);else if(_e.__hasExternalTextures)qe.rebindTextures(b,Ge.get(b.texture).__webglTexture,Ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ye=b.depthTexture;if(_e.__boundDepthTexture!==Ye){if(Ye!==null&&Ge.has(Ye)&&(b.width!==Ye.image.width||b.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(b)}}let Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(xe=!0);let Ve=Ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?W=Ve[U][Z]:W=Ve[U],X=!0):b.samples>0&&qe.useMultisampledRTT(b)===!1?W=Ge.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[Z]:W=Ve,re.copy(b.viewport),ae.copy(b.scissor),Pe=b.scissorTest}else re.copy(de).multiplyScalar(q).round(),ae.copy(we).multiplyScalar(q).round(),Pe=he;if(Z!==0&&(W=L),me.bindFramebuffer(O.FRAMEBUFFER,W)&&me.drawBuffers(b,W),me.viewport(re),me.scissor(ae),me.setScissorTest(Pe),X){let _e=Ge.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,Z)}else if(xe){let _e=U;for(let Re=0;Re<b.textures.length;Re++){let Ve=Ge.get(b.textures[Re]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Re,Ve.__webglTexture,Z,_e)}}else if(b!==null&&Z!==0){let _e=Ge.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,Z)}z=-1};function vT(b){let U=Ge.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=_t.textureFormatReadable(b.format),U.__typeReadable=_t.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Z,W,X,xe,Ne,_e=0){if(!(b&&b.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ve=me.getBoundFramebuffer(O.READ_FRAMEBUFFER);me.bindFramebuffer(O.READ_FRAMEBUFFER,Re);try{let Ye=b.textures[_e],ht=Ye.format,Oe=Ye.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let st=vT(Ye);if(st.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-W&&Z>=0&&Z<=b.height-X&&O.readPixels(U,Z,W,X,ve.convert(ht),ve.convert(Oe),xe)}finally{me.bindFramebuffer(O.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,U,Z,W,X,xe,Ne,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne]),Array.isArray(Re)&&(Re=Re[0]),Re)if(U>=0&&U<=b.width-W&&Z>=0&&Z<=b.height-X){let Ve=me.getBoundFramebuffer(O.READ_FRAMEBUFFER);me.bindFramebuffer(O.READ_FRAMEBUFFER,Re);let Ye=b.textures[_e],ht=Ye.format,Oe=Ye.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let st=vT(Ye);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Kt),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(U,Z,W,X,ve.convert(ht),ve.convert(Oe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(O.READ_FRAMEBUFFER,Ve);let It=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await J3(O,It,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Kt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Kt),O.deleteSync(It),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(b.image.width*W),xe=Math.floor(b.image.height*W),Ne=U!==null?U.x:0,_e=U!==null?U.y:0;qe.setTexture2D(b,0),me.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ne,_e,X,xe),me.unbindTexture()},this.copyTextureToTexture=function(b,U,Z=null,W=null,X=0,xe=0){let Ne,_e,Re,Ve,Ye,ht,Oe,st,Kt,It=b.isCompressedTexture?b.mipmaps[xe]:b.image;if(Z!==null)Ne=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,Ye=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let St=Math.pow(2,-X);Ne=Math.floor(b.width*St),_e=Math.floor(b.height*St),b.isDataArrayTexture?Re=It.depth:b.isData3DTexture?Re=Math.floor(It.depth*St):Re=1,Ve=0,Ye=0,ht=0}W!==null?(Oe=W.x,st=W.y,Kt=W.z):(Oe=0,st=0,Kt=0);let Rt=ve.convert(U.format),bn=ve.convert(U.type),Fe;U.isData3DTexture?(qe.setTexture3D(U,0),Fe=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qe.setTexture2DArray(U,0),Fe=O.TEXTURE_2D_ARRAY):(qe.setTexture2D(U,0),Fe=O.TEXTURE_2D),me.activeTexture(O.TEXTURE0),me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),me.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Un=me.getParameter(O.UNPACK_ROW_LENGTH),wt=me.getParameter(O.UNPACK_IMAGE_HEIGHT),To=me.getParameter(O.UNPACK_SKIP_PIXELS),An=me.getParameter(O.UNPACK_SKIP_ROWS),Rf=me.getParameter(O.UNPACK_SKIP_IMAGES);me.pixelStorei(O.UNPACK_ROW_LENGTH,It.width),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,It.height),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Ve),me.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),me.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);let Es=b.isDataArrayTexture||b.isData3DTexture,Eo=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let St=Ge.get(b),pn=Ge.get(U),Hi=Ge.get(St.__renderTarget),Ut=Ge.get(pn.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,Hi.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let an=0;an<Re;an++)Es&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(b).__webglTexture,X,ht+an),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(U).__webglTexture,xe,Kt+an)),O.blitFramebuffer(Ve,Ye,Ve+Ne,Ye+_e,Oe,st,Oe+Ne,st+_e,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Ge.has(b)){let St=Ge.get(b),pn=Ge.get(U);me.bindFramebuffer(O.READ_FRAMEBUFFER,B),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let Hi=0;Hi<Re;Hi++)Es?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,X,ht+Hi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,X),Eo?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pn.__webglTexture,xe,Kt+Hi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pn.__webglTexture,xe),X!==0?O.blitFramebuffer(Ve,Ye,Ve+Ne,Ye+_e,Oe,st,Oe+Ne,st+_e,O.COLOR_BUFFER_BIT,O.NEAREST):Eo?O.copyTexSubImage3D(Fe,xe,Oe,st,Kt+Hi,Ve,Ye,Ne,_e):O.copyTexSubImage2D(Fe,xe,Oe,st,Ve,Ye,Ne,_e);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Eo?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Fe,xe,Oe,st,Kt,Ne,_e,Re,Rt,bn,It.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Fe,xe,Oe,st,Kt,It.width,It.height,Re,Rt,It.data):O.texSubImage3D(Fe,xe,Oe,st,Kt,Ne,_e,Re,Rt,bn,It):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,Oe,st,Ne,_e,Rt,bn,It.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Oe,st,It.width,It.height,Rt,It.data):O.texSubImage2D(O.TEXTURE_2D,xe,Oe,st,Ne,_e,Rt,bn,It);me.pixelStorei(O.UNPACK_ROW_LENGTH,Un),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wt),me.pixelStorei(O.UNPACK_SKIP_PIXELS,To),me.pixelStorei(O.UNPACK_SKIP_ROWS,An),me.pixelStorei(O.UNPACK_SKIP_IMAGES,Rf),xe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Fe),me.unbindTexture()},this.initRenderTarget=function(b){Ge.get(b).__webglFramebuffer===void 0&&qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qe.setTextureCube(b,0):b.isData3DTexture?qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qe.setTexture2DArray(b,0):qe.setTexture2D(b,0),me.unbindTexture()},this.resetState=function(){$=0,V=0,te=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),n.unpackColorSpace=dt._getUnpackColorSpace()}};var Oy=yt(Sr()),Iy={current:()=>"preview",hasRestrictions:()=>!1,canvas:"canvas",export:"export",preview:"preview",thumbnail:"thumbnail"},M6=Math.PI*2,Uc=Math.PI/180,w6=.38,T6=2.05,ON=28,UN=-.08,E6=3,b6=12,A6=.3,C6=5,R6=new Y(-.85,.45,.3).normalize(),P6=.9,BN=.5,kN=.85,Dy=40,Ny=14,VN=.22,Ef=.21,zN=46,L6=-.2,I6=.2,GN=80*Uc,D6=.035,N6=.012,HN=.006,F6=.035,WN=12,O6=1.2,U6=.07,B6=.008,XN=.82,k6=.6,Mo={x:3.6,y:3,z:2.5},V6=24e5,bf={petal:"#FF9AAA",light:"#FFD08A",sheen:"#8C9CFF"},jN={follow:!0,tilt:5,hoverGlow:5,smoothing:6},KN={seed:3,cup:100,tipCurl:100,elevation:38,lampX:38,lampY:20,lampZ:10,absorption:100,iridescence:100,exposure:100,bloom:100,bloomRadius:100,motes:24,grain:4,breath:2.5,flicker:25};var Mi={background:"#000000",petals:14,layers:4,flowerSize:194,colors:bf,glow:5,unfurl:!0,pointer:jN,speed:5,spin:1,float:4,transition:{defaultValue:{ease:[.44,0,.56,1],type:"tween",delay:0,duration:3.4},type:"spring",stiffness:800,damping:60,mass:1,duration:3.4,bounce:.12},advanced:KN};function en(t,e,n){return Math.max(e,Math.min(n,Number.isFinite(t)?t:e))}function qN(t){let e=en(t,0,1);return e*e*(3-2*e)}function sT(t){return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function tT(t,e){let n=new tt(e);return typeof t=="string"&&/^(#|rgb|hsl)/i.test(t.trim())&&n.setStyle(t.trim()),n}var Fy=[{share:1,tilt:108,bend:.6,length:.95,width:.28,cup:.55,r0:.12,h0:-.3,bud:34,curl:.5},{share:1,tilt:55,bend:.7,length:.9,width:.26,cup:.65,r0:.12,h0:-.2,bud:26,curl:.8},{share:.875,tilt:28,bend:.4,length:.8,width:.22,cup:.75,r0:.17,h0:-.12,bud:17,curl:1},{share:.625,tilt:30,bend:.3,length:.36,width:.17,cup:.8,r0:.22,h0:-.04,bud:9,curl:.6}];function z6(t,e,n){let i=sT(n*7919+13),r=Fy.length-en(Math.round(e),1,Fy.length),s=[],o=[],a=[],l=[],c=[],u=0;for(let h=r;h<Fy.length;h++){let p=Fy[h],y=Math.max(3,Math.round(en(t,3,16)*p.share)),x=M6/y,m=h*.5*x+(i()-.5)*.3*x;for(let d=0;d<y;d++){let v=m+d*x+(i()-.5)*.14*x,_=(p.tilt+(i()-.5)*8)*Uc,S=p.length*(1+(i()-.5)*.12),T=p.width*(1+(i()-.5)*.12),w=d%2?.022:0,g=i();for(let C=0;C<=Dy;C++)for(let A=0;A<=Ny;A++)s.push(C/Dy,A/Ny*2-1),o.push(v,_,S,T),a.push(p.cup,p.bend,p.r0+w,p.h0-w),l.push(g,h,p.bud*Uc,p.curl);let M=Ny+1;for(let C=0;C<Dy;C++)for(let A=0;A<Ny;A++){let P=u+C*M+A;c.push(P,P+M,P+1,P+1,P+M,P+M+1)}u+=(Dy+1)*M}}let f=new Tn;return f.setAttribute("position",new Lt(new Float32Array(u*3),3)),f.setAttribute("aUv",new Lt(s,2)),f.setAttribute("aShape",new Lt(o,4)),f.setAttribute("aBend",new Lt(a,4)),f.setAttribute("aMeta",new Lt(l,4)),f.setIndex(c),f}function G6(t){let e=sT(t*104729+7),n=new cf(1,14,10),i=n.attributes.position.array,r=n.attributes.normal.array,s=n.index?n.index.array:[],o=[],a=[],l=[],c=[],u=[],f=(x,m,d,v,_,S)=>{let T=o.length/3;for(let w=0;w<i.length;w+=3){o.push(x+i[w]*v,m+i[w+1]*v,d+i[w+2]*v),a.push(r[w],r[w+1],r[w+2]);let g=_?r[w]*_.x+r[w+1]*_.y+r[w+2]*_.z:0;l.push(_?.3+.7*(g*.5+.5):.5),c.push(S)}for(let w=0;w<s.length;w++)u.push(T+s[w])};f(0,VN,0,Ef*.9,null,.5),f(0,L6,0,I6,null,.5);let h=Math.PI*(3-Math.sqrt(5)),p=Math.cos(GN);for(let x=0;x<zN;x++){let m=1-(x+.5)/zN*(1-p),d=Math.sqrt(1-m*m),v=x*h,_=new Y(d*Math.cos(v),m,d*Math.sin(v)),S=Math.acos(m),T=Ef*(.3-.1*(S/GN))*(.9+.2*e());f(_.x*Ef,VN+_.y*Ef,_.z*Ef,T,_,e())}n.dispose();let y=new Tn;return y.setAttribute("position",new Lt(o,3)),y.setAttribute("normal",new Lt(a,3)),y.setAttribute("aAo",new Lt(l,1)),y.setAttribute("aBead",new Lt(c,1)),y.setIndex(u),y}function H6(t,e){let n=sT(e*31337+5),i=Math.max(0,Math.round(t)),r=new Float32Array(i*4);for(let o=0;o<i;o++)r[o*4]=(n()*2-1)*Mo.x,r[o*4+1]=(n()*2-1)*Mo.y,r[o*4+2]=(n()*2-1)*Mo.z,r[o*4+3]=n();let s=new Tn;return s.setAttribute("position",new Lt(new Float32Array(i*3),3)),s.setAttribute("aMote",new Lt(r,4)),s}var ZN=64,YN=12,oT=`
vec3 finite(vec3 c) {
    return (any(isnan(c)) || any(isinf(c))) ? vec3(0.0) : c;
}
vec3 safeNormalize(vec3 v, vec3 fallback) {
    float l2 = dot(v, v);
    return l2 > 1e-12 ? v * inversesqrt(l2) : fallback;
}
// Undoes the scene pass's c / (1 + max c). The floor is that encoding of
// SCENE_MAX, so nothing decodes brighter than the scene could have stored.
vec3 decode(vec3 c) {
    return c / max(1.0 - max(c.r, max(c.g, c.b)), ${(1/(1+ZN)).toFixed(5)});
}
`,W6=`
attribute vec2 aUv;
attribute vec4 aShape;  // azimuth, open tilt, length, half width
attribute vec4 aBend;   // cup, bend, base radius, base height
attribute vec4 aMeta;   // seed, whorl, bud tilt, tip curl
uniform float uOpen;
uniform float uTime;
uniform float uBreath;
uniform float uCup;
uniform float uCurl;
varying vec3 vPos;
varying vec3 vNormal;
varying vec2 vUv;
varying float vLayer;
varying float vSeed;
varying float vAo;

const float PI = 3.14159265359;
// How far a closed bud's petals curl inward over their length.
const float BUD_BEND = 1.05;

vec3 petal(float u, float v) {
    float open = clamp(uOpen, 0.0, 1.25);
    float o1 = min(open, 1.0);
    float L = aShape.z;
    // Each petal breathes on its own phase; the outer ones, freer, more.
    float breath = uBreath * sin(uTime * 0.83 + aMeta.x * 6.2832) * (1.2 - 0.15 * aMeta.y);
    float a0 = mix(aMeta.z, aShape.y, open) + breath;
    float k = mix(BUD_BEND, aBend.y, o1) / L;
    k = max(k, 0.001);
    float a = a0 - k * u * L;
    // The spine, integrated in closed form: it turns at a constant rate.
    float r = aBend.z * mix(0.55, 1.0, o1) + (cos(a) - cos(a0)) / k;
    float h = aBend.w + (sin(a0) - sin(a)) / k;
    float phi = aShape.x;
    vec3 R = vec3(cos(phi), 0.0, sin(phi));
    vec3 T = vec3(-sin(phi), 0.0, cos(phi));
    vec3 inward = -R * cos(a) + vec3(0.0, sin(a), 0.0);
    // Narrow base, broad ovate body, then a pointed nib: (1 - u)^0.5 keeps
    // the shoulders full almost to the end. 1.93 makes the widest 1.
    float w = aShape.w * 1.93 * pow(u, 0.45) * pow(1.0 - u, 0.5);
    float cup = aBend.x * uCup * mix(1.5, 1.0, o1);
    float tip = smoothstep(0.72, 1.0, u);
    float lift = cup * w * v * v - aMeta.w * uCurl * tip * tip * L * 0.14;
    // No hand-made petal is symmetric.
    lift += (aMeta.x - 0.5) * 0.06 * v * w * u;
    return R * r + vec3(0.0, h, 0.0) + T * (v * w) + inward * lift;
}

void main() {
    float u = aUv.x;
    float v = aUv.y;
    vec3 P = petal(u, v);
    float uc = clamp(u, 0.03, 0.97);
    float vc = clamp(v, -0.97, 0.97);
    vec3 du = petal(uc + 0.004, vc) - petal(uc - 0.004, vc);
    vec3 dv = petal(uc, vc + 0.03) - petal(uc, vc - 0.03);
    vec3 N = normalize(cross(du, dv));
    vec4 wp = modelMatrix * vec4(P, 1.0);
    vPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * N);
    vUv = aUv;
    vLayer = aMeta.y;
    vSeed = aMeta.x;
    // Deep in the flower, between the bases, little light gets out.
    vAo = mix(0.42, 1.0, smoothstep(0.0, 0.38, u));
    gl_Position = projectionMatrix * viewMatrix * wp;
}
`,X6=`
attribute float aAo;
attribute float aBead;
uniform float uOpen;
varying vec3 vPos;
varying vec3 vNormal;
varying vec2 vUv;
varying float vLayer;
varying float vSeed;
varying float vAo;

void main() {
    // The dome rises and swells as the bud opens.
    float g = mix(0.7, 1.0, clamp(uOpen, 0.0, 1.0));
    vec3 P = position * g;
    vec4 wp = modelMatrix * vec4(P, 1.0);
    vPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vUv = vec2(0.55, 0.0);
    vLayer = 4.0;
    vSeed = aBead;
    vAo = aAo;
    gl_Position = projectionMatrix * viewMatrix * wp;
}
`,$N=`
uniform vec3 uLampPos;
uniform vec3 uLampColor;
uniform float uLamp;
uniform vec3 uPetal;
uniform vec3 uSheen;
uniform vec3 uKeyDir;
uniform float uAbsorb;
uniform float uIri;
varying vec3 vPos;
varying vec3 vNormal;
varying vec2 vUv;
varying float vLayer;
varying float vSeed;
varying float vAo;

${oT}
const float TAU = 6.28318530718;
const float LAMP_FALLOFF = ${b6.toFixed(3)};
const float FILL = ${A6.toFixed(3)};
const float FILL_FALLOFF = ${C6.toFixed(3)};

void main() {
    // A fold in a half-open bud can interpolate a normal to nothing.
    vec3 N = safeNormalize(vNormal, normalize(cameraPosition - vPos));
    vec3 V = normalize(cameraPosition - vPos);
    // A thin sheet: shade whichever face is toward the eye. Chosen by the
    // triangle's own facing, which is steady; the sign of the interpolated
    // normal against the view wobbles pixel to pixel along a silhouette and
    // made the outlines crawl.
    if (!gl_FrontFacing) N = -N;
    float facing = abs(dot(N, V));
    float NoV = max(facing, 0.001);
    vec3 Lv = uLampPos - vPos;
    float d2 = dot(Lv, Lv);
    float d = sqrt(d2);
    vec3 L = Lv / max(d, 1e-4);
    float NoL = dot(N, L);
    vec3 lamp = uLampColor * (uLamp / (1.0 + d2 * LAMP_FALLOFF));

    float u = vUv.x;
    float av = abs(vUv.y);
    float pod = step(3.5, vLayer);
    float petal = 1.0 - pod;
    // Resin thickness: heavier at the base and in the nib, with faint veins.
    float tipT = smoothstep(0.8, 1.0, u) * petal;
    // The light-piped outline is never drawn thinner than ~3 pixels: on a
    // small or edge-on petal a sub-pixel line sparkles as it moves. Widened,
    // it dims to keep the same total light.
    float rimW = max(0.13, 3.0 * fwidth(av));
    float rim = smoothstep(0.97 - rimW, 0.97, av) * (0.13 / rimW) * petal * (1.0 - 0.5 * tipT);
    float vein = 0.5 + 0.5 * cos(vUv.y * 30.0 + sin(u * 4.0 + vSeed * 9.0) * 0.6);
    // Veins fade out once they are finer than a couple of pixels \u2014 on a small
    // or edge-on petal they would otherwise shimmer as it moves.
    vein = mix(vein, 0.5, smoothstep(0.6, 1.6, fwidth(vUv.y) * 30.0));
    float thick = 0.8 + 1.1 * tipT + 0.6 * pow(1.0 - u, 3.0) + 0.06 * vein * petal;
    thick = mix(thick, 1.15, pod);

    // Beer\u2013Lambert: light that crossed more resin is deeper rose. Seen edge
    // on, the path through the sheet is longer.
    float path = thick * uAbsorb / max(NoV, 0.45);
    // Resin right by the lamp is lit through its near skin only, so it
    // burns pale gold instead of rose: the still's hot spot.
    path *= 0.15 + 0.85 * smoothstep(0.08, 0.6, d);
    vec3 deep = pow(uPetal, vec3(path));
    vec3 shallow = pow(uPetal, vec3(path * 0.45));
    float back = clamp(-NoL * 0.75 + 0.25, 0.0, 1.0);
    float front = clamp(NoL * 0.7 + 0.3, 0.0, 1.0);
    float through = pow(clamp(dot(V, -L), 0.0, 1.0), 8.0);
    vec3 col = lamp * (deep * (back * 0.8 + through * 1.8) + shallow * front * 0.35);
    // Light scattered through the resin: no direction left in it, so every
    // petal glows from within rather than shading like a solid.
    vec3 fill = mix(uLampColor, vec3(1.0), 0.35) * (uLamp * FILL / (1.0 + d2 * FILL_FALLOFF));
    col += fill * mix(deep, shallow, 0.4);
    // Rounded edges pipe light along the outline.
    col += (lamp + fill) * pow(uPetal, vec3(0.5)) * rim * 0.8;
    col *= vAo;

    // Thin-film sheen on the coating: cool, iridescent, strongest at grazing.
    vec3 R = reflect(-V, N);
    // Capped short of grazing: left to reach 1 at the silhouette it paints a
    // one-pixel line that no amount of multisampling smooths.
    float F = 0.04 + 0.96 * pow(1.0 - max(NoV, 0.22), 5.0);
    vec3 film = 0.5 + 0.5 * cos(TAU * (NoV * 1.7 + vSeed * 0.15 + vec3(0.0, 0.33, 0.67)));
    float sky = 0.3 + 0.7 * clamp(dot(R, uKeyDir) * 0.5 + 0.5, 0.0, 1.0);
    // Where the lamp shines through, its light swamps the reflection; the
    // sheen shows on the petals it barely reaches, as in the still.
    float swamp = 1.0 / (1.0 + 2.5 * dot(lamp, vec3(0.333)));
    col += uSheen * mix(vec3(1.0), film, 0.55) * (0.15 + 1.5 * F) * sky * uIri * mix(1.0, 0.6, pod) * swamp;

    // Gloss: the key, and the lamp itself on the inner faces.
    vec3 H = safeNormalize(uKeyDir + V, N);
    col += mix(vec3(1.0), uSheen, 0.35) * pow(max(dot(N, H), 0.0), 80.0) * 0.5;
    // L + V is zero exactly where the lamp sits straight behind the petal \u2014
    // the transmission case this material is built around.
    vec3 Hl = safeNormalize(L + V, N);
    col += lamp * pow(max(dot(N, Hl), 0.0), 60.0) * 0.3;

    // Stored compressed, c / (1 + max c), and expanded after the multisample
    // resolve. Resolved raw, an edge pixel half lamp-lit petal (5.0) and half
    // black averages to 2.5 \u2014 still white after the filmic curve \u2014 so bright
    // outlines would get no antialiasing and crawl as the petals move.
    col = clamp(finite(col), 0.0, ${ZN.toFixed(1)});
    gl_FragColor = vec4(col / (1.0 + max(col.r, max(col.g, col.b))), 1.0);
}
`,q6=`
attribute vec4 aMote;
uniform float uTime;
uniform float uPx;
varying float vA;

void main() {
    vec3 p = aMote.xyz;
    float s = aMote.w;
    p.y = mod(p.y + uTime * 0.05 * (0.4 + s) + ${Mo.y.toFixed(1)}, ${(Mo.y*2).toFixed(1)}) - ${Mo.y.toFixed(1)};
    p.x += sin(uTime * 0.3 + s * 20.0) * 0.08;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPx * (1.0 + 1.5 * s) * 14.0 / max(-mv.z, 0.1);
    float edge = smoothstep(${Mo.y.toFixed(1)}, ${(Mo.y*.8).toFixed(1)}, abs(p.y));
    vA = (0.25 + 0.75 * fract(s * 7.0)) * edge * (0.55 + 0.45 * sin(uTime * (0.6 + s) + s * 40.0));
}
`,Y6=`
uniform vec3 uColor;
varying float vA;

void main() {
    float r = length(gl_PointCoord - 0.5);
    // Premultiplied, for the screen blend: a mote brightens what is behind
    // it but can never push the scene's stored value past 1.
    float a = vA * smoothstep(0.5, 0.0, r);
    gl_FragColor = vec4(uColor * a, a);
}
`,nT=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,$6=`
uniform sampler2D tMap;
uniform float uThreshold;
varying vec2 vUv;
${oT}
void main() {
    vec3 c = finite(decode(texture2D(tMap, vUv).rgb));
    float l = max(c.r, max(c.g, c.b));
    // No single pixel feeds the bloom more than FIREFLY.
    c *= min(1.0, ${YN.toFixed(1)} / max(l, 1e-4));
    l = min(l, ${YN.toFixed(1)});
    // Soft knee: brightness eases into the bloom instead of switching on.
    float k = clamp((l - uThreshold * 0.5) / uThreshold, 0.0, 1.0);
    gl_FragColor = vec4(c * k * k, 1.0);
}
`,j6=`
uniform sampler2D tMap;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
    vec3 c = texture2D(tMap, vUv).rgb * 0.2270270270;
    c += texture2D(tMap, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tMap, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tMap, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
    c += texture2D(tMap, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
}
`,K6=`
uniform sampler2D tScene;
uniform sampler2D tNear;
uniform sampler2D tWide;
uniform float uNear;
uniform float uWide;
uniform float uExposure;
uniform float uGrain;
varying vec2 vUv;
${oT}

vec3 aces(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
// Arithmetic hash: sin() of large pixel coordinates loses precision on some
// GPUs and draws visible patterns.
float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
}

void main() {
    vec4 s = texture2D(tScene, vUv);
    vec3 c = decode(s.rgb) + texture2D(tNear, vUv).rgb * uNear + texture2D(tWide, vUv).rgb * uWide;
    c = aces(finite(c) * uExposure);
    c = pow(c, vec3(1.0 / 2.2));
    // Film grain, heavier in the light as it is on film. Fixed, not redrawn
    // every frame: re-rolled at 60 fps it fizzes over the flower.
    c += (hash(gl_FragCoord.xy) - 0.5) * uGrain * (0.25 + c);
    c = max(c, 0.0);
    // Premultiplied over the frame's own Background.
    float a = clamp(max(s.a, max(c.r, max(c.g, c.b))), 0.0, 1.0);
    gl_FragColor = vec4(min(c, vec3(a)), a);
}
`,rT=class{constructor(e,n,i){ze(this,"host");ze(this,"cfg");ze(this,"renderer");ze(this,"scene",new Ac);ze(this,"camera",new $n(ON,1,.1,60));ze(this,"pose",new Br);ze(this,"turn",new Br);ze(this,"petals");ze(this,"pod");ze(this,"motes");ze(this,"petalMat");ze(this,"podMat");ze(this,"moteMat");ze(this,"skin");ze(this,"petalKey","");ze(this,"podKey","");ze(this,"moteKey","");ze(this,"quadScene",new Ac);ze(this,"quadCam",new Rc(-1,1,1,-1,0,1));ze(this,"quad");ze(this,"bright");ze(this,"blur");ze(this,"composite");ze(this,"rtScene");ze(this,"rtA1");ze(this,"rtA2");ze(this,"rtB1");ze(this,"rtB2");ze(this,"width",1);ze(this,"height",1);ze(this,"dpr",1);ze(this,"raf",0);ze(this,"last",-1);ze(this,"t",0);ze(this,"spinA",0);ze(this,"visible",!0);ze(this,"sized",!1);ze(this,"drawn",!1);ze(this,"reduced",!1);ze(this,"disposed",!1);ze(this,"io",null);ze(this,"mq",null);ze(this,"ptr",{x:0,y:0,inside:!1});ze(this,"px",0);ze(this,"py",0);ze(this,"hover",0);ze(this,"lampLocal",new Y);ze(this,"entry",()=>1);ze(this,"onRedraw",null);ze(this,"onMq",e=>this.reduced=e.matches);ze(this,"onRestored",()=>{var e;return(e=this.onRedraw)==null?void 0:e.call(this)});ze(this,"onPointer",e=>{let n=this.host.getBoundingClientRect();n.width<1||n.height<1||(this.ptr.x=en((e.clientX-n.left)/n.width*2-1,-1.5,1.5),this.ptr.y=en((e.clientY-n.top)/n.height*2-1,-1.5,1.5),this.ptr.inside=e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom)});ze(this,"onLeave",()=>{this.ptr.x=0,this.ptr.y=0,this.ptr.inside=!1});var c,u,f;this.host=e,this.cfg=i,this.renderer=new Ry({antialias:!1,alpha:!0,premultipliedAlpha:!0}),this.renderer.outputColorSpace=Ca,this.dpr=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.dpr),this.renderer.setClearColor(0,0);let r=this.renderer.domElement;r.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",r.addEventListener("webglcontextrestored",this.onRestored),n.appendChild(r);let l={type:this.renderer.extensions.has("EXT_color_buffer_float")?Si:Kn,minFilter:xn,magFilter:xn,depthBuffer:!1};this.rtScene=new hn(1,1,{...l,depthBuffer:!0,samples:4}),this.rtA1=new hn(1,1,l),this.rtA2=new hn(1,1,l),this.rtB1=new hn(1,1,l),this.rtB2=new hn(1,1,l),this.skin={uLampPos:{value:new Y},uLampColor:{value:new tt},uLamp:{value:0},uPetal:{value:new tt},uSheen:{value:new tt},uKeyDir:{value:R6.clone()},uAbsorb:{value:1},uIri:{value:1},uOpen:{value:0},uTime:{value:0},uBreath:{value:0},uCup:{value:1},uCurl:{value:1}},this.petalMat=new En({vertexShader:W6,fragmentShader:$N,uniforms:{...this.skin},side:Vi}),this.podMat=new En({vertexShader:X6,fragmentShader:$N,uniforms:{...this.skin}}),this.moteMat=new En({vertexShader:q6,fragmentShader:Y6,uniforms:{uTime:this.skin.uTime,uPx:{value:this.dpr},uColor:{value:new tt}},transparent:!0,depthWrite:!1,blending:U0,blendEquation:Ms,blendSrc:B0,blendDst:k0}),this.petals=new si(new Tn,this.petalMat),this.pod=new si(new Tn,this.podMat),this.motes=new sf(new Tn,this.moteMat),this.petals.frustumCulled=!1,this.motes.frustumCulled=!1,this.turn.add(this.petals,this.pod),this.pose.add(this.turn),this.scene.add(this.pose,this.motes),this.bright=new En({vertexShader:nT,fragmentShader:$6,uniforms:{tMap:{value:null},uThreshold:{value:P6}},depthTest:!1}),this.blur=new En({vertexShader:nT,fragmentShader:j6,uniforms:{tMap:{value:null},uDir:{value:new lt}},depthTest:!1}),this.composite=new En({vertexShader:nT,fragmentShader:K6,uniforms:{tScene:{value:this.rtScene.texture},tNear:{value:this.rtA1.texture},tWide:{value:this.rtB2.texture},uNear:{value:BN},uWide:{value:kN},uExposure:{value:1},uGrain:{value:0}},depthTest:!1}),this.quad=new si(new La(2,2),this.bright),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.updateConfig(i),this.mq=typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.reduced=!!((c=this.mq)!=null&&c.matches),(f=(u=this.mq)==null?void 0:u.addEventListener)==null||f.call(u,"change",this.onMq),window.addEventListener("pointermove",this.onPointer,{passive:!0}),document.addEventListener("pointerleave",this.onLeave),this.io=new IntersectionObserver(h=>{for(let p of h)this.visible=p.isIntersecting}),this.io.observe(e)}updateConfig(e){this.cfg=e;let n=e.advanced,i=Math.round(n.seed),r=`${Math.round(e.petals)}|${Math.round(e.layers)}|${i}`;r!==this.petalKey&&(this.petals.geometry.dispose(),this.petals.geometry=z6(e.petals,e.layers,i),this.petalKey=r),`${i}`!==this.podKey&&(this.pod.geometry.dispose(),this.pod.geometry=G6(i),this.podKey=`${i}`);let s=`${Math.round(n.motes)}|${i}`;s!==this.moteKey&&(this.motes.geometry.dispose(),this.motes.geometry=H6(en(n.motes,0,400),i),this.moteKey=s),this.skin.uPetal.value.copy(tT(e.colors.petal,bf.petal)),this.skin.uLampColor.value.copy(tT(e.colors.light,bf.light)),this.skin.uSheen.value.copy(tT(e.colors.sheen,bf.sheen)),this.moteMat.uniforms.uColor.value.copy(this.skin.uLampColor.value).multiplyScalar(.35),this.lampLocal.set(n.lampX/100,n.lampY/100,n.lampZ/100)}setSize(e,n){let i=Math.max(1,Math.round(e)),r=Math.max(1,Math.round(n));if(this.sized&&i===this.width&&r===this.height)return;this.sized=!0,this.width=i,this.height=r,this.dpr=en(Math.min(window.devicePixelRatio||1,2,Math.sqrt(V6/(i*r))),.5,2),this.renderer.setPixelRatio(this.dpr),this.moteMat.uniforms.uPx.value=this.dpr,this.renderer.setSize(this.width,this.height,!1);let s=Math.round(this.width*this.dpr),o=Math.round(this.height*this.dpr);this.rtScene.setSize(s,o),this.rtA1.setSize(Math.max(1,s>>1),Math.max(1,o>>1)),this.rtA2.setSize(Math.max(1,s>>1),Math.max(1,o>>1)),this.rtB1.setSize(Math.max(1,s>>3),Math.max(1,o>>3)),this.rtB2.setSize(Math.max(1,s>>3),Math.max(1,o>>3)),this.drawn&&(this.step(0),this.draw())}start(){let e=n=>{if(this.disposed)return;this.raf=requestAnimationFrame(e);let i=this.last<0?0:Math.min(.05,(n-this.last)/1e3);this.last=n,this.visible&&(this.step(i),this.draw())};this.raf=requestAnimationFrame(e)}renderStatic(){this.disposed||(this.step(0),this.draw())}step(e){let n=this.cfg,i=n.advanced,r=n.pointer,s=this.reduced;this.t+=e*(s?0:Math.max(0,n.speed)/5),this.spinA+=e*(s?0:n.spin*D6);let o=r.follow&&!s,a=1-Math.exp(-e*(WN+(O6-WN)*(en(r.smoothing,0,10)/10)));this.px+=((o?this.ptr.x:0)-this.px)*a,this.py+=((o?this.ptr.y:0)-this.py)*a,this.hover+=((o&&this.ptr.inside?1:0)-this.hover)*(1-Math.exp(-e*3));let l=this.entry(),c=this.t,u=Math.max(0,n.float),f=Math.max(0,r.tilt)*F6;this.pose.rotation.set(this.py*f*.7+u*HN*Math.sin(c*.37+1),0,-this.px*f+u*HN*Math.sin(c*.29)),this.pose.position.y=u*N6*Math.sin(c*.55),this.pose.scale.setScalar(XN+(1-XN)*Math.min(1,l)),this.turn.rotation.y=this.spinA+(1-Math.min(1,l))*k6,this.pose.updateMatrixWorld(!0);let h=Math.max(0,r.hoverGlow)*this.hover,p=(n.unfurl?l:1)+.012*Math.sin(c*.6)+h*B6,x=1+en(i.flicker,0,100)/100*.12*(.6*Math.sin(c*1.9)+.4*Math.sin(c*4.3+1.3)),m=n.unfurl?qN(l*1.2):qN(l*3),d=this.skin;d.uOpen.value=p,d.uTime.value=c,d.uBreath.value=s?0:en(i.breath,0,15)*Uc,d.uCup.value=en(i.cup,0,300)/100,d.uCurl.value=en(i.tipCurl,0,300)/100,d.uAbsorb.value=en(i.absorption,0,400)/100,d.uIri.value=en(i.iridescence,0,200)/100,d.uLamp.value=E6*(Math.max(0,n.glow)/5)*m*x*(1+h*U6),d.uLampPos.value.copy(this.lampLocal).applyMatrix4(this.pose.matrixWorld);let v=this.width/this.height,_=w6*(en(n.flowerSize,10,400)/100),T=T6*this.height/(_*Math.min(this.width,this.height))/(2*Math.tan(ON*Uc/2)),w=en(i.elevation,-10,89)*Uc;this.camera.aspect=v,this.camera.near=Math.max(.05,T-6),this.camera.far=T+8,this.camera.position.set(0,UN+T*Math.sin(w),T*Math.cos(w)),this.camera.lookAt(0,UN,0),this.camera.updateProjectionMatrix();let g=this.composite.uniforms;g.uExposure.value=en(i.exposure,0,400)/100,g.uNear.value=BN*(en(i.bloom,0,400)/100),g.uWide.value=kN*(en(i.bloom,0,400)/100)*Math.min(1,l*2),g.uGrain.value=en(i.grain,0,100)/100*.5,this.motes.visible=i.motes>0}pass(e,n){this.quad.material=e,this.renderer.setRenderTarget(n),this.renderer.render(this.quadScene,this.quadCam)}blurPass(e,n,i,r){let s=en(this.cfg.advanced.bloomRadius,0,400)/100;this.blur.uniforms.tMap.value=e.texture,this.blur.uniforms.uDir.value.set(i*s/e.width,r*s/e.height),this.pass(this.blur,n)}draw(){this.drawn=!0;let e=this.renderer;e.setRenderTarget(this.rtScene),e.setClearColor(0,0),e.clear(),e.render(this.scene,this.camera),this.bright.uniforms.tMap.value=this.rtScene.texture,this.pass(this.bright,this.rtA1),this.blurPass(this.rtA1,this.rtA2,1,0),this.blurPass(this.rtA2,this.rtA1,0,1),this.blurPass(this.rtA1,this.rtB1,1,0),this.blurPass(this.rtB1,this.rtB2,0,1),this.blurPass(this.rtB2,this.rtB1,1,0),this.blurPass(this.rtB1,this.rtB2,0,1),this.pass(this.composite,null)}dispose(){var e,n,i;this.disposed=!0,cancelAnimationFrame(this.raf),(e=this.io)==null||e.disconnect(),(i=(n=this.mq)==null?void 0:n.removeEventListener)==null||i.call(n,"change",this.onMq),window.removeEventListener("pointermove",this.onPointer),this.renderer.domElement.removeEventListener("webglcontextrestored",this.onRestored),document.removeEventListener("pointerleave",this.onLeave);for(let r of[this.petals.geometry,this.pod.geometry,this.motes.geometry,this.quad.geometry])r.dispose();for(let r of[this.petalMat,this.podMat,this.moteMat,this.bright,this.blur,this.composite])r.dispose();for(let r of[this.rtScene,this.rtA1,this.rtA2,this.rtB1,this.rtB2])r.dispose();this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}};function iT(){try{let t=Iy.current();return t===Iy.canvas||t===Iy.thumbnail||t===Iy.export}catch{return!1}}function Z6(t){let{background:e=Mi.background,petals:n=Mi.petals,layers:i=Mi.layers,flowerSize:r=Mi.flowerSize,colors:s=Mi.colors,glow:o=Mi.glow,unfurl:a=Mi.unfurl,pointer:l=Mi.pointer,speed:c=Mi.speed,spin:u=Mi.spin,float:f=Mi.float,transition:h={ease:[.44,0,.56,1],type:"tween",delay:0,duration:3.4},advanced:p=Mi.advanced,style:y}=t,x=(0,dr.useRef)(null),m=(0,dr.useRef)(null),d=(0,dr.useRef)(null),v=Vh(0),_=_g(v,[0,.12],[.002,1]),S=E1(x,{once:!0,amount:.2}),[T,w]=(0,dr.useState)(!1),g={petals:n,layers:i,flowerSize:r,colors:{...bf,...s},glow:o,unfurl:a,pointer:{...jN,...l},speed:c,spin:u,float:f,advanced:{...KN,...p}},M=(0,dr.useRef)(g);M.current=g;let C=JSON.stringify(g),A=JSON.stringify(h!=null?h:null);return(0,dr.useEffect)(()=>{var L;let P=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(iT()||P){v.set(1),(L=d.current)==null||L.renderStatic();return}if(!S||!T){v.set(0);return}v.set(0);let N=T1(v,1,h);return()=>N.stop()},[S,T,A]),(0,dr.useEffect)(()=>{let P=x.current,N=m.current;if(!P||!N)return;let L;try{L=new rT(P,N,M.current)}catch{return}d.current=L,L.entry=()=>v.get(),L.setSize(P.clientWidth,P.clientHeight);let B=iT();B&&(L.onRedraw=()=>L.renderStatic()),B?L.renderStatic():L.start(),w(!0);let H=new ResizeObserver(()=>{L.setSize(P.clientWidth,P.clientHeight),B&&L.renderStatic()});return H.observe(P),()=>{H.disconnect(),L.dispose(),d.current=null}},[]),(0,dr.useEffect)(()=>{let P=d.current;P&&(P.updateConfig(M.current),iT()&&P.renderStatic())},[C]),(0,Oy.jsx)("div",{ref:x,role:"img","aria-label":"A glowing pink lotus",style:{position:"relative",width:"100%",height:"100%",minWidth:120,minHeight:120,overflow:"hidden",backgroundColor:e,userSelect:"none",...y},children:(0,Oy.jsx)(Cg.div,{ref:m,style:{position:"absolute",inset:0,opacity:_}})})}Af.displayName="Lantern Lotus";Af.defaultProps={...Mi};var J6={background:"#000000",petals:14,layers:4,flowerSize:194,glow:5,unfurl:!0,speed:5,spin:1,float:4};function Af(t){return(0,Oy.jsx)(Z6,{...J6,...t})}var lT=yt(Sr());window.mountBloom=t=>{let e=(0,aT.createRoot)(t);return n=>e.render((0,lT.jsx)(o_,{...n}))};window.mountLotus=t=>{let e=(0,aT.createRoot)(t);return e.render((0,lT.jsx)(Af,{})),e};})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
