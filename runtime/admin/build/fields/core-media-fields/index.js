import '__i18n__';
var Ln=Object.create;var Dt=Object.defineProperty;var An=Object.getOwnPropertyDescriptor;var kn=Object.getOwnPropertyNames;var Nn=Object.getPrototypeOf,Mn=Object.prototype.hasOwnProperty;var re=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Ot=(e,t)=>{for(var r in t)Dt(e,r,{get:t[r],enumerable:!0})},Vn=(e,t,r,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of kn(t))!Mn.call(e,i)&&i!==r&&Dt(e,i,{get:()=>t[i],enumerable:!(o=An(t,i))||o.enumerable});return e};var s=(e,t,r)=>(r=e!=null?Ln(Nn(e)):{},Vn(t||!e||!e.__esModule?Dt(r,"default",{value:e,enumerable:!0}):r,e));var y=re((ca,qr)=>{"use strict";qr.exports=window.React});var d=re((ul,wo)=>{"use strict";wo.exports=window.ReactJSXRuntime});var Co=re((yl,Ro)=>{"use strict";Ro.exports=window.ReactDOM});var be=re((Vl,Ao)=>{"use strict";Ao.exports=window.wp.element});var Ie=re((Pl,ko)=>{"use strict";ko.exports=window.wp.primitives});var xe=re((Wl,No)=>{"use strict";No.exports=window.wp.i18n});var ai=re((Tu,si)=>{"use strict";si.exports=window.wp.compose});var Fr=re((Cc,Gi)=>{"use strict";Gi.exports=window.wp.coreData});var Ye=re((Ec,Zi)=>{"use strict";Zi.exports=window.wp.components});var Lr=re((_c,Xi)=>{"use strict";Xi.exports=window.wp.data});var Nt=re((Bc,nn)=>{"use strict";nn.exports=window.wp.url});function Pn(e,t){return function(o,...i){let n=new URL(e);return n.searchParams.set("code",o.toString()),i.forEach(a=>n.searchParams.append("args[]",a)),`${t} error #${o}; visit ${n} for the full message.`}}var Dn=Pn("https://base-ui.com/production-error","Base UI"),Je=Dn;var fe=s(y(),1);var jr=s(y(),1),Ur={};function U(e,t){let r=jr.useRef(Ur);return r.current===Ur&&(r.current=e(t)),r}function Bt(e,t,r,o){let i=U(Hr).current;return On(i,e,t,r,o)&&$r(i,[e,t,r,o]),i.callback}function zr(e){let t=U(Hr).current;return Bn(t,e)&&$r(t,e),t.callback}function Hr(){return{callback:null,cleanup:null,refs:[]}}function On(e,t,r,o,i){return e.refs[0]!==t||e.refs[1]!==r||e.refs[2]!==o||e.refs[3]!==i}function Bn(e,t){return e.refs.length!==t.length||e.refs.some((r,o)=>r!==t[o])}function $r(e,t){if(e.refs=t,t.every(r=>r==null)){e.callback=null;return}e.callback=r=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),r!=null){let o=Array(t.length).fill(null);for(let i=0;i<t.length;i+=1){let n=t[i];if(n!=null)switch(typeof n){case"function":{let a=n(r);typeof a=="function"&&(o[i]=a);break}case"object":{n.current=r;break}default:}}e.cleanup=()=>{for(let i=0;i<t.length;i+=1){let n=t[i];if(n!=null)switch(typeof n){case"function":{let a=o[i];typeof a=="function"?a():n(null);break}case"object":{n.current=null;break}default:}}}}}}var Kr=s(y(),1);var Wr=s(y(),1),qn=parseInt(Wr.version,10);function Yr(e){return qn>=e}function qt(e){if(!Kr.isValidElement(e))return null;let t=e,r=t.props;return(Yr(19)?r?.ref:t.ref)??null}function Me(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function A(){}var Gr=Object.freeze([]),Q=Object.freeze({});function Zr(e,t){let r={};for(let o in e){let i=e[o];if(t?.hasOwnProperty(o)){let n=t[o](i);n!=null&&Object.assign(r,n);continue}i===!0?r[`data-${o.toLowerCase()}`]="":i&&(r[`data-${o.toLowerCase()}`]=i.toString())}return r}function Xr(e,t){return typeof e=="function"?e(t):e}function Jr(e,t){return typeof e=="function"?e(t):e}var Qr={};function G(e,t,r,o,i){if(!r&&!o&&!i&&!e)return Qe(t);let n=Qe(e);return t&&(n=Ve(n,t)),r&&(n=Ve(n,r)),o&&(n=Ve(n,o)),i&&(n=Ve(n,i)),n}function eo(e){if(e.length===0)return Qr;if(e.length===1)return Qe(e[0]);let t=Qe(e[0]);for(let r=1;r<e.length;r+=1)t=Ve(t,e[r]);return t}function Qe(e){return ro(e)?{...e(Qr)}:Un(e)}function Ve(e,t){return ro(t)?t(e):jn(e,t)}function Un(e){let t={...e};for(let r in t){let o=t[r];to(r,o)&&(t[r]=oo(o))}return t}function jn(e,t){if(!t)return e;for(let r in t){let o=t[r];switch(r){case"style":{e[r]=Me(e.style,o);break}case"className":{e[r]=Ut(e.className,o);break}default:to(r,o)?e[r]=zn(e[r],o):e[r]=o}}return e}function to(e,t){let r=e.charCodeAt(0),o=e.charCodeAt(1),i=e.charCodeAt(2);return r===111&&o===110&&i>=65&&i<=90&&(typeof t=="function"||typeof t>"u")}function ro(e){return typeof e=="function"}function zn(e,t){return t?e?(...r)=>{let o=r[0];if(no(o)){let n=o;io(n);let a=t(...r);return n.baseUIHandlerPrevented||e?.(...r),a}let i=t(...r);return e?.(...r),i}:oo(t):e}function oo(e){return e&&((...t)=>{let r=t[0];return no(r)&&io(r),e(...t)})}function io(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Ut(e,t){return t?e?t+" "+e:t:e}function no(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var jt=s(y(),1);function Z(e,t,r={}){let o=t.render;r.enabled!==!1&&(o=Yn(o));let i=Hn(t,r,o);if(r.enabled===!1)return null;let n=r.state??Q;return Kn(e,o,i,n)}function Hn(e,t,r){let{className:o,style:i}=e,{state:n=Q,ref:a,props:l,stateAttributesMapping:u,enabled:p=!0}=t,m=p?Xr(o,n):void 0,f=p?Jr(i,n):void 0,v=p?Zr(n,u):Q,b=p&&l?$n(l):void 0,h=p?Me(v,b)??{}:Q;return typeof document<"u"&&(p?Array.isArray(a)?h.ref=zr([h.ref,qt(r),...a]):h.ref=Bt(h.ref,qt(r),a):Bt(null,null)),p?(m!==void 0&&(h.className=Ut(h.className,m)),f!==void 0&&(h.style=Me(h.style,f)),h):Q}function $n(e){return Array.isArray(e)?eo(e):G(void 0,e)}var Wn=Symbol.for("react.lazy");function Yn(e){if(e?.$$typeof!==Wn)return e;let t=fe.Children.toArray(e)[0];return fe.isValidElement(t)?t:e}function Kn(e,t,r,o){if(t){if(typeof t=="function")return t(r,o);let i=G(r,t.props);return i.ref=r.ref,fe.cloneElement(t,i)}return Gn(e,r)}function Gn(e,t){return e==="button"?(0,jt.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,jt.createElement)("img",{alt:"",...t,key:t.key}):fe.createElement(e,t)}var et="data-starting-style",so="data-ending-style";var Zn={[et]:""},Xn={[so]:""},lo={transitionStatus(e){return e==="starting"?Zn:e==="ending"?Xn:null}};function zt(){return typeof window<"u"}function Ht(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function mo(e){return zt()?e instanceof Element||e instanceof Ht(e).Element:!1}function po(e){return zt()?e instanceof HTMLElement||e instanceof Ht(e).HTMLElement:!1}function tt(e){return!zt()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ht(e).ShadowRoot}var Jn=s(y(),1),Pe={...Jn};var $t=Pe.useInsertionEffect,Qn=$t&&$t!==Pe.useLayoutEffect?$t:e=>e();function E(e){let t=U(es).current;return t.next=e,Qn(t.effect),t.trampoline}function es(){let e={next:void 0,callback:ts,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function ts(){}var uo=s(y(),1),rs=()=>{},I=typeof document<"u"?uo.useLayoutEffect:rs;function co(e){return e?.ownerDocument||document}function fo(e,t,r,o){let i=!1,n=!1,a=o??Q;return{reason:e,event:t??new Event("base-ui"),cancel(){i=!0},allowPropagation(){n=!0},get isCanceled(){return i},get isPropagationAllowed(){return n},trigger:r,...a}}var rt={};Ot(rt,{cancelOpen:()=>As,chipRemovePress:()=>ds,clearPress:()=>us,closePress:()=>ms,closeWatcher:()=>Cs,decrementPress:()=>gs,disabled:()=>Ns,drag:()=>Is,escapeKey:()=>Rs,focusOut:()=>vs,imperativeAction:()=>Ps,incrementPress:()=>fs,initial:()=>Vs,inputBlur:()=>bs,inputChange:()=>ys,inputClear:()=>hs,inputPaste:()=>xs,inputPress:()=>ws,itemPress:()=>ls,keyboard:()=>_s,linkPress:()=>ps,listNavigation:()=>Es,missing:()=>Ms,none:()=>os,outsidePress:()=>as,pointer:()=>Ss,popupClose:()=>Ls,scrub:()=>Fs,siblingOpen:()=>ks,swipe:()=>Ds,trackPress:()=>cs,triggerFocus:()=>ss,triggerHover:()=>ns,triggerPress:()=>is,wheel:()=>Ts,windowResize:()=>Os});var os="none",is="trigger-press",ns="trigger-hover",ss="trigger-focus",as="outside-press",ls="item-press",ms="close-press",ps="link-press",us="clear-press",ds="chip-remove-press",cs="track-press",fs="increment-press",gs="decrement-press",ys="input-change",hs="input-clear",bs="input-blur",xs="input-paste",ws="input-press",vs="focus-out",Rs="escape-key",Cs="close-watcher",Es="list-navigation",_s="keyboard",Ss="pointer",Is="drag",Ts="wheel",Fs="scrub",Ls="popup-close",As="cancel-open",ks="sibling-open",Ns="disabled",Ms="missing",Vs="initial",Ps="imperative-action",Ds="swipe",Os="window-resize";var it=s(y(),1);var ot=s(y(),1);function go(){let[,e]=ot.useState({});return ot.useCallback(()=>{e({})},[])}var yo=0;function Bs(e,t="mui"){let r=it.useRef(void 0),o=go(),i=e??r.current;return it.useEffect(()=>{r.current==null&&(yo+=1,r.current=`${t}-${yo}`,e==null&&o())},[e,t,o]),i}var ho=Pe.useId;function bo(e,t){if(ho!==void 0){let r=ho();return e??(t?`${t}-${r}`:r)}return Bs(e,t)}function ne(e){return bo(e,"base-ui")}var xo=s(y(),1);function nt(e){xo.useEffect(e,Gr)}var De=0,Wt=class e{static create(){return new e}currentId=De;start(t,r){this.clear(),this.currentId=setTimeout(()=>{this.currentId=De,r()},t)}isStarted(){return this.currentId!==De}clear=()=>{this.currentId!==De&&(clearTimeout(this.currentId),this.currentId=De)};disposeEffect=()=>this.clear};function st(){let e=U(Wt.create).current;return nt(e.disposeEffect),e}function Yt(e,t){let r=e;for(;r;){if(mo(r)&&r.matches(t))return r;r=r.assignedSlot??r.parentNode??(tt(r)?r.host:null)}return null}function Kt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var at=null,fl=globalThis.requestAnimationFrame,Gt=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let r=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let i=0;i<r.length;i+=1)r[i]?.(t)};request(t){let r=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),r}cancel(t){let r=t-this.startId;r<0||r>=this.callbacks.length||this.callbacks[r]!==null&&(this.callbacks[r]=null,this.callbacksCount-=1)}},lt=new Gt;var se=class e{static create(){return new e}static request(t){return lt.request(t)}static cancel(t){return lt.cancel(t)}currentId=at;request(t){this.cancel(),this.currentId=lt.request(()=>{this.currentId=at,t()})}cancel=()=>{this.currentId!==at&&(lt.cancel(this.currentId),this.currentId=at)};disposeEffect=()=>this.cancel};function vo(){let e=U(se.create).current;return nt(e.disposeEffect),e}function Eo(e){return e==null?e:"current"in e?e.current:e}var Zt=s(y(),1);function mt(e,t=!1,r=!1,o=!1){let[i,n]=Zt.useState(e&&t?"idle":void 0),[a,l]=Zt.useState(e&&!o);return e&&!a&&(l(!0),n("starting")),!e&&a&&i!=="ending"&&!r&&n("ending"),!e&&!a&&i==="ending"&&n(void 0),I(()=>{if(!e&&a&&i!=="ending"&&r){let u=se.request(()=>{n("ending")});return()=>{se.cancel(u)}}},[e,a,i,r]),I(()=>{if(!e||t||i===void 0)return;let u=se.request(()=>{n(void 0)});return()=>{se.cancel(u)}},[t,e,i]),I(()=>{if(!e||!t)return;e&&a&&i!=="idle"&&n("starting");let u=se.request(()=>{n("idle")});return()=>{se.cancel(u)}},[t,e,a,i]),{mounted:a,setMounted:l,transitionStatus:i}}var So=s(y(),1);var Jt=s(Co(),1);function Xt(e,t){return e.getAnimations(t).filter(r=>{let o=r.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var pt=null;function qs(e){if(!pt){let t=[];pt=t,queueMicrotask(()=>{pt=null,Jt.flushSync(()=>{for(let r of t)r()})})}pt.push(e)}function _o(e,t=!1,r=!1){let o=vo();return E((i,n=null)=>{o.cancel();let a=Eo(e);if(a==null)return;let l=a,u=()=>{if(!r){Jt.flushSync(i);return}qs(()=>{n?.aborted||i()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){i();return}function p(){Promise.all(Xt(l).map(m=>m.finished.then(A))).then(()=>{n?.aborted||u()},()=>{if(n?.aborted)return;if(Xt(l).some(f=>f.pending||f.playState!=="finished")){p();return}u()})}if(t){let m=et;if(!l.hasAttribute(m)){o.request(p);return}let f=new MutationObserver(()=>{l.hasAttribute(m)||(f.disconnect(),p())});f.observe(l,{attributes:!0,attributeFilter:[m]}),n?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(p)})}function Io(e){let{enabled:t=!0,open:r,ref:o,batch:i=!1,onComplete:n}=e,a=E(n),l=_o(o,r,i);So.useEffect(()=>{if(!t)return;let u=new AbortController;return l(a,u.signal),()=>{u.abort()}},[t,r,a,l])}var To=s(y(),1);function Fo(e,t){let r=To.useRef(e),o=E(t);I(()=>{r.current!==e&&o(r.current),r.current=e},[e,o])}function Lo(e){var t,r,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(r=Lo(e[t]))&&(o&&(o+=" "),o+=r)}else for(r in e)e[r]&&(o&&(o+=" "),o+=r);return o}function Us(){for(var e,t,r=0,o="",i=arguments.length;r<i;r++)(e=arguments[r])&&(t=Lo(e))&&(o&&(o+=" "),o+=t);return o}var B=Us;var Oe=s(Ie(),1),Be=s(d(),1),Qt=(0,Be.jsxs)(Oe.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Be.jsx)(Oe.Path,{d:"M13.25 16.5C13.25 18.0188 12.0188 19.25 10.5 19.25C8.98122 19.25 7.75 18.0188 7.75 16.5C7.75 14.9812 8.98122 13.75 10.5 13.75C12.0188 13.75 13.25 14.9812 13.25 16.5Z",fill:"currentColor",stroke:"none"}),(0,Be.jsx)(Oe.Path,{d:"M10.5 19.25C12.0188 19.25 13.25 18.0188 13.25 16.5C13.25 14.9812 12.0188 13.75 10.5 13.75C8.98122 13.75 7.75 14.9812 7.75 16.5C7.75 18.0188 8.98122 19.25 10.5 19.25ZM10.5 19.25C13.4867 19.25 13.75 16.5 13.75 15.1379V7.99998C13.75 4.9108 16.4 5.00254 18 5.00233"})]});var qe=s(Ie(),1),Ue=s(d(),1),er=(0,Ue.jsxs)(qe.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ue.jsx)(qe.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Ue.jsx)(qe.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]});var ut=s(Ie(),1),tr=s(d(),1),rr=(0,tr.jsx)(ut.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tr.jsx)(ut.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})});var je=s(Ie(),1),ze=s(d(),1),or=(0,ze.jsxs)(je.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ze.jsx)(je.Path,{d:"M10 15L15 12L10 9V15Z",fill:"currentColor",stroke:"none"}),(0,ze.jsx)(je.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V6Z"})]});var dt=s(y(),1);var Mo="data-valid",Vo="data-invalid";var we={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},js={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},Do={disabled:!1,...js},ee={valid(e){return e===null?null:e?{[Mo]:""}:{[Vo]:""}}};var zs={invalid:void 0,name:void 0,validityData:{state:we,errors:[],error:"",value:"",initialValue:null},setValidityData:A,disabled:void 0,setTouched:A,setDirty:A,setFilled:A,setFocused:A,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:Do,registerFieldControl:A,validation:{getValidationProps:(e,t=Q)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:A,getInputControl:()=>null,commit:async()=>{},change:A}},ir=dt.createContext(zs);function j(e=!0){let t=dt.useContext(ir);if(t.setValidityData===A&&!e)throw new Error(Je(28));return t}function Oo(e,t,r,o,i=!0,n){let{registerFieldControl:a}=j(),l=U(()=>Symbol());I(()=>{let u=l.current;if(!i){a(u,void 0);return}a(u,{controlRef:e,getValue:o,id:t,name:n,value:r})},[e,i,o,t,n,a,l,r]),I(()=>{let u=l.current;return()=>{a(u,void 0)}},[a,l])}var ct=s(y(),1);var Hs=ct.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:A,validationMode:"onSubmit",submitCountRef:{current:0}});function ae(){return ct.useContext(Hs)}var sr=s(y(),1);var ft=s(y(),1);var nr=ft.createContext({controlId:void 0,registerControlId:A,resetControlId:A,labelId:void 0,setLabelId:A,messageIds:[],setMessageIds:A,getDescriptionProps:e=>e});function z(){return ft.useContext(nr)}function Bo(e={}){let{id:t,enabled:r=!0}=e,{controlId:o,registerControlId:i,resetControlId:n}=z(),a=ne(),l=U(()=>Symbol()),u=sr.useRef(!1),p=sr.useRef(!1),m=E(()=>{!u.current||i===A||(u.current=!1,i(l.current,void 0))});return I(()=>{if(!r||i===A){m();return}let f;if(t!==void 0)p.current=!0,f=t;else if(p.current)f=a;else{n();return}if(f===void 0){m();return}u.current=!0,i(l.current,f)},[t,r,i,n,a,l,m]),I(()=>m,[m]),(r?o:void 0)??t??a}function qo(e,t,r){let{setFocused:o,focusOwnerRef:i}=j(),n=E(a=>{(a?!e:i.current===n)&&(i.current=a&&n,r?.(a),o(a))});return I(()=>{let a=t.current;return a?.getRootNode()?.activeElement===a&&n(!0),()=>n(!1)},[e,t,n]),n}var gt=s(y(),1),ar=gt.createContext({disabled:!1});function yt(){return gt.useContext(ar)}var ue=s(y(),1);function ve(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var lr=Object.keys(we);function $s(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function Uo(e,t){let r=null;for(let o of e.keys())if($s(o,t)){if(!o.validity.valid)return o;r??=o}return r}function jo(e){return{...we,valid:!e,customError:e}}function mr(e){return e&&e.validationMessage?[e.validationMessage]:[]}function zo(e){let{elementRef:t,formRef:r}=ae(),{setValidityData:o,validate:i,validityData:n,validationDebounceTime:a,invalid:l,markedDirtyRef:u,state:p,shouldValidateOnChange:m,validationMode:f,registeredFieldIdRef:v}=e,{controlId:b,getDescriptionProps:h}=z(),F=st(),R=ue.useRef(null),C=U(()=>new Map).current,x=ue.useRef(0),L=ue.useRef(null),D=ue.useCallback((V,O)=>(C.set(V,O),()=>{C.delete(V)}),[C]),c=E(()=>{let V=Uo(C,t.current);return V&&C.get(V)?.controlRef.current||null}),w=E(async(V,O=!1)=>{x.current+=1;let k=x.current;function oe(g,S=l){let M=v.current??b;if(M==null)return;let T=r.current.fields.get(M);if(!T)return;let K=ve(g,S);r.current.fields.set(M,{...T,validityData:K})}function me(g,S){let M=g.valid===!1?S:[];return{value:V,state:g,error:M[0]??"",errors:M,initialValue:n.initialValue}}function ce(g,S){let M=g.validity.customError?g.validationMessage:"",T=S.replace(/\r\n?/g,`
`);g.setCustomValidity(T),L.current=[g,T,M]}function J(){let g=L.current;L.current=null,g&&(!g[0].willValidate||g[0].validationMessage===g[1])&&g[0].setCustomValidity(g[2])}function N(g,S,M){let T=me(g,S);oe(T,M),o(T)}function ie(g){let S=lr.reduce((T,K)=>(T[K]=g.validity[K],T),{}),M=!1;for(let T of lr)if(T!=="valid"){if(T==="valueMissing"&&S[T])M=!0;else if(S[T])return S}return M&&!u.current&&(S.valid=!0,S.valueMissing=!1),S}function pe(){return C.size>0?Uo(C,t.current):R.current}let $=pe();function Se(){return $=pe(),$?.willValidate?ie($):jo(!1)}if(O){if(p.valid!==!1||!$)return;if(!$.validity.valueMissing){J();let g=pe(),S=g?.validity.customError?mr(g):[];N(jo(S.length>0),S,!1);return}for(let g of lr)if(g!=="valid"&&g!=="valueMissing"&&g!=="customError"&&$.validity[g])return}F.clear(),J();let W=Se(),_=mr($),Y=m();if(_.length===0||Y){let g=Array.from(r.current.fields.values()).reduce((T,K)=>(K.name&&(T[K.name]=K.getValue()),T),{}),S=i(V,g),M;if(typeof S=="object"&&S!==null&&"then"in S){if(W.valid===!1?N(W,_):(f==="onSubmit"||!n.state.customError)&&(W.valid=null,N(W,_)),M=await S,k!==x.current)return;W=Se()}else M=S;_=M?[].concat(M).filter(Boolean):[],_.length>0?(W.valid=!1,W.customError=!0,$?.willValidate&&ce($,_.join(`
`))):_=mr($)}N(W,_)}),q=E((V,O=!1)=>{if(F.clear(),x.current+=1,O)return;let k=m();k&&V!==""&&a?F.start(a,()=>{w(V)}):w(V,!k)}),te=ue.useCallback((V,O={})=>G(h(O),p.valid===!1&&!p.disabled&&!V?{"aria-invalid":!0}:Q),[h,p.disabled,p.valid]);return ue.useMemo(()=>({getValidationProps:te,inputRef:R,registeredInputs:C,registerInput:D,getInputControl:c,commit:w,change:q}),[te,C,D,c,w,q])}function Ho(e,t){let r=ne(e);return I(()=>(t(r),()=>{t(o=>o===r?void 0:o)}),[r,t]),r}function $o(e={}){let{id:t,fallbackControlId:r,native:o=!1,setLabelId:i,focusControl:n}=e,{controlId:a,setLabelId:l}=z(),u=E(b=>{l(b),i?.(b)}),p=Ho(t,u),m=a??r;function f(b){if(n){n(b,m);return}if(!m)return;let h=Ws(b.currentTarget,m);po(h)&&Ys(h)}function v(b){let h=Kt(b.nativeEvent);Yt(h,"button,input,select,textarea")||(!b.defaultPrevented&&b.detail>1&&b.preventDefault(),!o&&f(b))}return o?{id:p,htmlFor:m,onMouseDown:v}:{id:p,onClick:v,onPointerDown(b){b.preventDefault()}}}function Ws(e,t){let r=e.getRootNode();for(;tt(r);){let o=r.getElementById(t);if(o)return o;r=r.host.getRootNode()}return co(e).getElementById(t)}function Ys(e){e.focus({focusVisible:!0})}var H={};Ot(H,{Control:()=>ei,Description:()=>Qo,Error:()=>Xo,Item:()=>oi,Label:()=>Zo,Root:()=>Go,Validity:()=>ri});var P=s(y(),1);var ht=s(y(),1),Ks=ht.createContext(void 0);function Wo(e=!1){let t=ht.useContext(Ks);if(!t&&!e)throw new Error(Je(86));return t}var ge=s(y(),1);var Yo=s(d(),1),bt=function(t){let r=ne(),[o,i]=ge.useState(r),[n,a]=ge.useState(),[l,u]=ge.useState([]),p=o===void 0?r:o,m=U(()=>new Map),{messageIds:f}=z(),v=E((R,C)=>{let x=m.current;C===void 0?x.delete(R):x.set(R,C),i(L=>{if(x.size===0)return L;let D;for(let c of x.values()){if(c===L)return L;D===void 0&&(D=c)}return D})}),b=E(()=>{m.current.size===0&&i(r)}),h=ge.useCallback(R=>{let C=R["aria-describedby"]?R["aria-describedby"].split(" "):[];return C.push(...f,...l),{...R,"aria-describedby":Array.from(new Set(C)).join(" ")||void 0}},[f,l]),F=ge.useMemo(()=>({controlId:p,registerControlId:v,resetControlId:b,labelId:n,setLabelId:a,messageIds:l,setMessageIds:u,getDescriptionProps:h}),[p,v,b,n,a,l,u,h]);return(0,Yo.jsx)(nr.Provider,{value:F,children:t.children})};var xt=s(y(),1);function Ko(e){let{change:t,commit:r,invalid:o,markedDirtyRef:i,name:n,setRegisteredFieldName:a,registeredFieldIdRef:l,setValidityData:u,validityData:p}=e,{formRef:m}=ae(),f=xt.useRef(null),v=xt.useRef(null),b=xt.useRef(!1),h=E(()=>{let c=v.current;if(c)return c.getValue?c.getValue():c.value});function F(c){return c.value===void 0?h():c.value}let R=E(()=>{let c=v.current;if(i.current=!0,!c){r(p.value);return}r(F(c))});function C(){let c=v.current;!c||!c.id||m.current.fields.set(c.id,{getValue:h,name:n??c.name,controlRef:c.controlRef,validityData:ve(p,o),validate:R})}function x(c=v.current?.id){c&&m.current.fields.delete(c)}function L(c){if(b.current)return;b.current=!0;let w=F(c);u(q=>q.initialValue===w?q:{...q,initialValue:w})}I(()=>{let c=v.current;!c||!c.id||(a(n?void 0:c.name),m.current.fields.set(c.id,{getValue:h,name:n??c.name,controlRef:c.controlRef,validityData:ve(p,o),validate:R}))},[m,h,o,n,a,R,p]),I(()=>{let c=m.current.fields;return()=>{let w=v.current?.id;w&&c.delete(w)}},[m]);let D=E((c,w)=>{if(!w){f.current===c&&(f.current=null,t(void 0,!0),x(),v.current=null,a(void 0),l.current=void 0);return}let q=v.current?.id,te=f.current;te&&te!==c&&t(void 0,!0),f.current=c,v.current=w,n||a(w.name),l.current=w.id,q&&q!==w.id&&x(q),L(w),C()});return[R,D]}var wt=s(d(),1),Gs=P.forwardRef(function(t,r){let{errors:o,validationMode:i,submitCountRef:n}=ae(),{render:a,className:l,validate:u,validationDebounceTime:p=0,validationMode:m=i,name:f,disabled:v=!1,invalid:b,dirty:h,touched:F,actionsRef:R,style:C,...x}=t,L=Wo(!0)?.disabled,D=E(u||(()=>null)),c=L||v,[w,q]=P.useState(!1),[te,V]=P.useState(!1),[O,k]=P.useState(!1),[oe,me]=P.useState(!1),ce=P.useRef(void 0),J=h??te,N=F??w,ie=P.useRef(J),pe=P.useRef(void 0),[$,Se]=P.useState(),W=f??$;I(()=>{h!==void 0&&(ie.current=h)},[h]);let _=E(Xe=>{h===void 0&&(Xe&&(ie.current=!0),V(Xe))}),Y=E(Xe=>{F===void 0&&q(Xe)}),g=E(()=>m==="onChange"||m==="onSubmit"&&n.current>0),S=W&&Object.hasOwn(o,W)?o[W]:null,M=!!(Array.isArray(S)?S.length:S),T=b===!0||M,[K,Pt]=P.useState({state:we,error:"",errors:[],value:null,initialValue:null}),Dr=!T&&(c?null:K.state.valid),Ge=P.useMemo(()=>({disabled:c,touched:N,dirty:J,valid:Dr,filled:O,focused:oe}),[c,N,J,Dr,O,oe]),Ze=zo({setValidityData:Pt,validate:D,validityData:K,validationDebounceTime:p,invalid:T,markedDirtyRef:ie,state:Ge,shouldValidateOnChange:g,validationMode:m,registeredFieldIdRef:pe}),[Or,Br]=Ko({change:Ze.change,commit:Ze.commit,invalid:T,markedDirtyRef:ie,name:f,setRegisteredFieldName:Se,registeredFieldIdRef:pe,setValidityData:Pt,validityData:K});P.useImperativeHandle(R,()=>({validate:Or}),[Or]);let Tn=P.useMemo(()=>({invalid:T,name:W,validityData:K,setValidityData:Pt,disabled:c,setTouched:Y,setDirty:_,setFilled:k,setFocused:me,focusOwnerRef:ce,validationMode:m,shouldValidateOnChange:g,state:Ge,registerFieldControl:Br,validation:Ze}),[T,W,K,c,Y,_,k,me,m,g,Ge,Br,Ze]),Fn=Z("div",t,{ref:r,state:Ge,props:x,stateAttributesMapping:ee});return(0,wt.jsx)(ir.Provider,{value:Tn,children:Fn})}),Go=P.forwardRef(function(t,r){return(0,wt.jsx)(bt,{children:(0,wt.jsx)(Gs,{...t,ref:r})})});var He=s(y(),1);var Zo=He.forwardRef(function(t,r){let{render:o,className:i,style:n,id:a,nativeLabel:l=!0,...u}=t,p=j(!1),m=yt(),{labelId:f}=z(),v={...p.state,disabled:p.disabled||m.disabled},b=He.useRef(null),h=$o({id:f??a,native:l});return Z("label",t,{ref:[r,b],state:v,props:[h,u],stateAttributesMapping:ee})});var Re=s(y(),1);var pr=s(d(),1),Zs={...ee,...lo},Xo=Re.forwardRef(function(t,r){let{render:o,id:i,className:n,match:a,style:l,...u}=t,p=ne(i),{validityData:m,state:f,name:v}=j(!1),{setMessageIds:b}=z(),{errors:h}=ae(),F=v&&Object.hasOwn(h,v)?h[v]:null,R=!!(Array.isArray(F)?F.length:F),C=typeof a=="string",x=!1;a===!0?x=!0:f.disabled?x=!1:C?x=!!m.state[a]:x=R||m.state.valid===!1;let{mounted:L,transitionStatus:D,setMounted:c}=mt(x);I(()=>{if(!(!x||!p))return b(N=>N.concat(p)),()=>{b(N=>N.filter(ie=>ie!==p))}},[x,p,b]);let w=Re.useRef(null),[q,te]=Re.useState(null),[V,O]=Re.useState(null),k=m.error;!C&&R?k=F:m.errors.length>1&&(k=m.errors);let oe=k;Array.isArray(k)&&(oe=k.length>1?(0,pr.jsx)("ul",{children:k.map(N=>(0,pr.jsx)("li",{children:N},N))}):k[0]);let me=Array.isArray(k)?JSON.stringify(k):k;x&&me!==V&&(O(me),te(oe)),Io({open:x,ref:w,onComplete(){x||c(!1)}});let ce={...f,transitionStatus:D},J=Z("div",t,{ref:[r,w],state:ce,props:[{id:p,children:x?oe:q},u],stateAttributesMapping:Zs,enabled:L});return L?J:null});var Jo=s(y(),1);var Qo=Jo.forwardRef(function(t,r){let{render:o,id:i,className:n,style:a,...l}=t,u=ne(i),p=j(!1),m=yt(),{setMessageIds:f}=z(),v={...p.state,disabled:p.disabled||m.disabled};return I(()=>{if(u)return f(h=>h.concat(u)),()=>{f(h=>h.filter(F=>F!==u))}},[u,f]),Z("p",t,{ref:r,state:v,props:[{id:u},l],stateAttributesMapping:ee})});var vt=s(y(),1);var ei=vt.forwardRef(function(t,r){let{render:o,className:i,id:n,name:a,value:l,disabled:u=!1,onValueChange:p,defaultValue:m,autoFocus:f=!1,style:v,...b}=t,{state:h,name:F,disabled:R,setTouched:C,setDirty:x,validityData:L,setFilled:D,validationMode:c,validation:w}=j(),{clearErrors:q,elementRef:te,submitCountRef:V}=ae(),O=R||u,k=F??a,oe={...h,disabled:O},{labelId:me}=z(),ce=Bo({id:n}),J=l!==void 0,N=l==null?void 0:String(l),ie=E(()=>w.inputRef.current?.value);Oo(w.inputRef,ce,N,ie,!O,a),I(()=>{let _=N??w.inputRef.current?.value;_!==void 0&&D(_!=="")},[N,m,w.inputRef,D]),Fo(N,()=>{N!==void 0&&(q(k),x(N!==(L.initialValue??"")),w.change(N))});let pe=vt.useRef(null),$=qo(O,pe),Se=st();return Z("input",t,{ref:[r,pe],state:oe,props:[{id:ce,disabled:O,name:k,ref:w.inputRef,"aria-labelledby":me,autoFocus:f,...J?{value:l}:{defaultValue:m},onChange(_){let Y=_.currentTarget.value,g=fo(rt.none,_.nativeEvent);p?.(Y,g),!J&&(x(Y!==(L.initialValue??"")),D(Y!==""),!_.nativeEvent.defaultPrevented&&!g.isCanceled&&(q(k),w.change(Y)))},onFocus(){$(!0)},onBlur(_){if(C(!0),$(!1),c==="onBlur"){let Y=_.currentTarget.value;w.commit(Y),J&&queueMicrotask(()=>{let g=w.inputRef.current?.value;g!==void 0&&g!==Y&&g!==(L.initialValue??"")&&w.commit(g)})}},onKeyDown(_){if(_.currentTarget.tagName==="INPUT"&&_.key==="Enter"){C(!0);let Y=_.currentTarget.value,g=_.currentTarget.form;if(g&&g===te.current&&!_.defaultPrevented){let S=_.currentTarget,M=V.current;Se.start(0,()=>{V.current===M&&w.commit(S.value)})}else w.commit(Y)}}},b,_=>w.getValidationProps(O,_)],stateAttributesMapping:ee})});var $e=s(y(),1);var ti=s(d(),1),ri=function(t){let{children:r}=t,{validityData:o,invalid:i}=j(!1),n=$e.useMemo(()=>ve(o,i),[o,i]),a=n.state.valid===!1,{transitionStatus:l}=mt(a),u=$e.useMemo(()=>({...n,validity:n.state,transitionStatus:l}),[n,l]);return(0,ti.jsx)($e.Fragment,{children:r(u)})};var Rt=s(y(),1);var ur=s(d(),1),oi=Rt.forwardRef(function(t,r){let{render:o,className:i,style:n,disabled:a=!1,...l}=t,{state:u,disabled:p}=j(!1),m=p||a,f={...u,disabled:m},v=Rt.useMemo(()=>({disabled:m}),[m]),b=Z("div",t,{ref:r,state:f,props:l,stateAttributesMapping:ee});return(0,ur.jsx)(bt,{children:(0,ur.jsx)(ar.Provider,{value:v,children:b})})});var ii=s(y(),1);var ni=s(d(),1),dr=ii.forwardRef(function(t,r){return(0,ni.jsx)(H.Control,{ref:r,...t})});function Te(e){return Z(e.defaultTagName??"div",e,e)}var li=s(be(),1),mi=s(Ie(),1),pi=s(d(),1),cr=(0,li.forwardRef)(function({icon:t,size:r=24,style:o,...i},n){let a=t.props.style||o?{...t.props.style,...o}:void 0;return(0,pi.jsx)(mi.SVG,{ref:n,...t.props,...i,...a?{style:a}:{},width:r,height:r})});var ui=s(be(),1),fr="data-wp-hash";function gr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Js(document)),e.__wpStyleRuntime}function Xs(e,t){if(!e.head)return!1;for(let r of e.head.querySelectorAll(`style[${fr}]`))if(r.getAttribute(fr)===t)return!0;return!1}function di(e,t,r){if(!e.head)return;let o=gr(),i=o.injectedStyles.get(e);if(i||(i=new Set,o.injectedStyles.set(e,i)),i.has(t))return;if(Xs(e,t)){i.add(t);return}let n=e.createElement("style");n.setAttribute(fr,t),n.appendChild(e.createTextNode(r)),e.head.appendChild(n),i.add(t)}function Js(e){let t=gr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[r,o]of t.styles)di(e,r,o);return()=>{let r=t.documents.get(e);if(r!==void 0){if(r<=1){t.documents.delete(e);return}t.documents.set(e,r-1)}}}function Qs(e,t){let r=gr();r.styles.set(e,t);for(let o of r.documents.keys())di(o,e,t)}typeof process>"u",Qs("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var ea={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"},yr=(0,ui.forwardRef)(function({render:t,...r},o){return Te({render:t,ref:o,props:G({className:ea["visually-hidden"]},r,{"data-visually-hidden":""})})});var ci=s(be(),1),hr="data-wp-hash";function br(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ra(document)),e.__wpStyleRuntime}function ta(e,t){if(!e.head)return!1;for(let r of e.head.querySelectorAll(`style[${hr}]`))if(r.getAttribute(hr)===t)return!0;return!1}function fi(e,t,r){if(!e.head)return;let o=br(),i=o.injectedStyles.get(e);if(i||(i=new Set,o.injectedStyles.set(e,i)),i.has(t))return;if(ta(e,t)){i.add(t);return}let n=e.createElement("style");n.setAttribute(hr,t),n.appendChild(e.createTextNode(r)),e.head.appendChild(n),i.add(t)}function ra(e){let t=br();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[r,o]of t.styles)fi(e,r,o);return()=>{let r=t.documents.get(e);if(r!==void 0){if(r<=1){t.documents.delete(e);return}t.documents.set(e,r-1)}}}function oa(e,t){let r=br();r.styles.set(e,t);for(let o of r.documents.keys())fi(o,e,t)}typeof process>"u",oa("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var ia={stack:"_8e8e79c1a2eec43b__stack"},na={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},xr=(0,ci.forwardRef)(function({direction:t,gap:r,align:o,justify:i,wrap:n,render:a,...l},u){let p={gap:r&&na[r],alignItems:o,justifyContent:i,flexDirection:t,flexWrap:n};return Te({render:a,ref:u,props:G(l,{style:p,className:ia.stack})})});var _i=s(y(),1);if(!document.head.querySelector("style[data-wp-hash='3886f4bdec']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3886f4bdec"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .pdxKTq-outset-ring--focus, .pdxKTq-outset-ring--focus-except-active, .pdxKTq-outset-ring--focus-visible, .pdxKTq-outset-ring--focus-within, .pdxKTq-outset-ring--focus-within-except-active, .pdxKTq-outset-ring--focus-within-visible {
    @media not (prefers-reduced-motion) {
      transition: outline .1s ease-out;
    }

    outline-offset: 1px;
    outline: 0 solid #0000;
  }

  .pdxKTq-outset-ring--focus:focus, .pdxKTq-outset-ring--focus-except-active:focus:not(:active), .pdxKTq-outset-ring--focus-visible:focus-visible, .pdxKTq-outset-ring--focus-within:focus-within, .pdxKTq-outset-ring--focus-within-except-active:focus-within:not(:has(:active)), .pdxKTq-outset-ring--focus-within-visible:focus-within:has(:focus-visible) {
    outline-width: var(--wpds-border-width-focus);
    outline-color: var(--wpds-color-stroke-focus);
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var gi={"outset-ring--focus":"pdxKTq-outset-ring--focus","outset-ring--focus-except-active":"pdxKTq-outset-ring--focus-except-active","outset-ring--focus-visible":"pdxKTq-outset-ring--focus-visible","outset-ring--focus-within":"pdxKTq-outset-ring--focus-within","outset-ring--focus-within-except-active":"pdxKTq-outset-ring--focus-within-except-active","outset-ring--focus-within-visible":"pdxKTq-outset-ring--focus-within-visible"};if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .d-Zr1W-input {
    padding-block: var(--wp-ui-input-padding-block, 0);
    padding-inline: var(--wp-ui-input-layout-padding-inline, 0);
    width: 100%;
    color: var(--wpds-color-foreground-interactive-neutral);
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    background: none;
    border: none;
    outline: none;

    &::placeholder {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);
    }

    &:disabled, &[aria-disabled="true"] {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
      }
    }

    &[type="email"], &[type="url"] {
      direction: ltr;
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var yi={input:"d-Zr1W-input"};var wi=s(y(),1);if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var Ct={"box-sizing":"kgxacW-box-sizing"};if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._6OlACq-input-layout {
    --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-md);
    background-color: var(--wpds-color-background-interactive-neutral-weak);
    border-width: var(--wpds-border-width-xs);
    border-style: solid;
    border-color: var(--wpds-color-stroke-interactive-neutral);
    border-radius: var(--wpds-border-radius-sm);
    height: 40px;
    font-family: var(--wpds-typography-font-family-body);
    font-size: max(var(--wpds-typography-font-size-md),
			16px);
    color: var(--wpds-color-foreground-interactive-neutral);
    line-height: 1;
    display: flex;

    @media (width >= 600px) {
      font-size: var(--wpds-typography-font-size-md);
    }

    &._6OlACq-is-size-compact {
      --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-sm);
      height: 32px;
    }

    &._6OlACq-is-size-small {
      --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-sm);
      height: 24px;
    }

    &._6OlACq-is-disabled, &:has([data-can-disable-input-layout][data-disabled]) {
      background-color: var(--wpds-color-background-interactive-neutral-weak-disabled);
      border-color: var(--wpds-color-stroke-interactive-neutral-disabled);
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
        border-color: graytext;
      }
    }

    &._6OlACq-is-borderless {
      border-color: #0000;
    }

    &:has(._6OlACq-input-layout-slot:focus-within) {
      outline: none;
    }

    &:hover:not(._6OlACq-is-disabled, :has([data-can-disable-input-layout][data-disabled]), ._6OlACq-is-borderless) {
      border-color: var(--wpds-color-stroke-interactive-neutral-active);
    }
  }

  ._6OlACq-input-layout-slot {
    align-items: center;
    display: flex;

    &._6OlACq-is-padding-minimal {
      --wp-ui-input-layout-prefix-padding-start: calc(var(--wp-ui-input-layout-padding-inline) -
					var(--wpds-dimension-padding-xs));
      --wp-ui-input-layout-suffix-padding-end: calc(var(--wp-ui-input-layout-padding-inline) -
					var(--wpds-dimension-padding-xs));
    }

    &._6OlACq-is-prefix {
      padding-inline-start: var(--wp-ui-input-layout-prefix-padding-start, var(--wp-ui-input-layout-padding-inline));
    }

    &._6OlACq-is-suffix {
      padding-inline-end: var(--wp-ui-input-layout-suffix-padding-end, var(--wp-ui-input-layout-padding-inline));
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var de={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"};var Et=s(y(),1),xi=s(d(),1),hi=(0,Et.createContext)(null);function bi(){return(0,Et.useContext)(hi)}function wr({type:e,children:t}){return t==null?null:(0,xi.jsx)(hi.Provider,{value:e,children:t})}var We=s(d(),1),vi=(0,wi.forwardRef)(function({className:t,children:r,visuallyDisabled:o,size:i="default",isBorderless:n,prefix:a,suffix:l,...u},p){return(0,We.jsxs)("div",{ref:p,className:B(Ct["box-sizing"],de["input-layout"],de[`is-size-${i}`],o&&de["is-disabled"],n&&de["is-borderless"],t),...u,children:[(0,We.jsx)(wr,{type:"prefix",children:a}),r,(0,We.jsx)(wr,{type:"suffix",children:l})]})});var Ri=s(y(),1);var Ci=s(d(),1),vr=(0,Ri.forwardRef)(function({type:t,padding:r="default",className:o,...i},n){let a=bi(),l=t??a;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,Ci.jsx)("div",{ref:n,className:B(de["input-layout-slot"],de[`is-${l}`],r!=="default"&&de[`is-padding-${r}`],o),...i})});vr.displayName="InputLayout.Slot";var Ei=Object.assign(vi,{Slot:vr});var Rr=s(d(),1),Cr=(0,_i.forwardRef)(function({className:t,size:r="default",prefix:o,suffix:i,style:n,...a},l){return(0,Rr.jsx)(Ei,{className:B(gi["outset-ring--focus-within"],t),style:n,size:r,visuallyDisabled:a.disabled,prefix:o,suffix:i,children:(0,Rr.jsx)(dr,{ref:l,className:yi.input,...a})})});var Si=s(y(),1);if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._1m5Xoa-stack {
    gap: var(--wp-ui-stack-gap);
    align-items: var(--wp-ui-stack-align);
    justify-content: var(--wp-ui-stack-justify);
    display: flex;

    &._1m5Xoa-is-direction-column {
      flex-direction: column;
    }

    &._1m5Xoa-is-wrap {
      flex-wrap: wrap;
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var _t={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"};var sa=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Er=(0,Si.forwardRef)(function({direction:t,gap:r="initial",align:o="initial",justify:i="initial",wrap:n,render:a,...l},u){let p=B(_t.stack,_t[`is-direction-${t}`],_t[`is-${n}`]),m={"--wp-ui-stack-gap":sa(r),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":i};return Te({render:a,ref:u,props:G({style:m,className:p},l)})});var Fe={};Ot(Fe,{Control:()=>ji,Description:()=>Pi,Details:()=>qi,Item:()=>Li,Label:()=>Ni,Root:()=>Ti});var Ii=s(y(),1);var _r=s(d(),1),aa=e=>(0,_r.jsx)(Er,{...e,direction:"column",gap:2}),Ti=(0,Ii.forwardRef)(function({className:t,render:r=aa,...o},i){return(0,_r.jsx)(H.Root,{ref:i,className:B(Ct["box-sizing"],t),render:r,...o})});var Fi=s(y(),1),Ai=s(d(),1),Li=(0,Fi.forwardRef)(function(t,r){return(0,Ai.jsx)(H.Item,{ref:r,...t})});var ki=s(y(),1);if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .v537wG-label {
    --wp-ui-field-label-line-height: 1.4;
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-xs);
    line-height: var(--wp-ui-field-label-line-height);
    text-transform: uppercase;
    color: var(--wpds-color-foreground-content-neutral);
    font-weight: 500;

    &.v537wG-is-plain {
      font-size: var(--wpds-typography-font-size-md);
      text-transform: none;
      font-weight: 400;
    }
  }

  .v537wG-description {
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-sm);
    color: var(--wpds-color-foreground-content-neutral-weak);
    margin: 0;
    line-height: 1.4;
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var Ce={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"};var Mi=s(d(),1),Ni=(0,ki.forwardRef)(function({className:t,variant:r,...o},i){return(0,Mi.jsx)(H.Label,{ref:i,className:B(Ce.label,r&&Ce[`is-${r}`],t),...o})});var Vi=s(y(),1);var Di=s(d(),1),Pi=(0,Vi.forwardRef)(function({className:t,...r},o){return(0,Di.jsx)(H.Description,{ref:o,className:B(Ce.description,t),...r})});var Oi=s(y(),1),Bi=s(xe(),1);var ye=s(d(),1),qi=(0,Oi.forwardRef)(function({className:t,...r},o){return(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsx)(H.Description,{render:(0,ye.jsx)(yr,{}),children:(0,Bi.__)("More details follow the field.","wpds")}),(0,ye.jsx)("div",{ref:o,className:B(Ce.description,t),...r})]})});var Ui=s(y(),1),zi=s(d(),1),ji=(0,Ui.forwardRef)(function(t,r){return(0,zi.jsx)(H.Control,{ref:r,...t})});var St=s(y(),1);if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .kPFboG-wrapper {
    --wp-ui-textarea-min-height: 40px;
  }

  .kPFboG-textarea {
    min-height: calc(var(--wp-ui-textarea-min-height) - 2px);
    resize: vertical;
  }
}

@layer wp-ui-compositions {
  .kPFboG-wrapper {
    --wp-ui-input-padding-block: 9.9px;
    height: auto;
    line-height: 1.4;
  }
}

@layer wp-ui-overrides;
`)),document.head.appendChild(e)}var Sr={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"};var Ir=s(d(),1),la=(e,t)=>{if(e)return function(o){return typeof e=="function"?e(G(o,t)):(0,St.cloneElement)(e,G(o,t))}},Hi=(0,St.forwardRef)(function({className:t,defaultValue:r,disabled:o,onValueChange:i,render:n,rows:a=4,style:l,value:u,...p},m){return(0,Ir.jsx)(Cr,{className:B(Sr.wrapper,t),style:l,render:la(n||(f=>(0,Ir.jsx)("textarea",{...f})),{className:Sr.textarea,ref:m,rows:a,...p}),value:u,defaultValue:r,onValueChange:i,disabled:o})});var $i=s(y(),1);var Le=s(d(),1),Ee=(0,$i.forwardRef)(function({className:t,label:r,description:o,...i},n){return(0,Le.jsxs)(Fe.Root,{className:t,children:[(0,Le.jsx)(Fe.Label,{children:r}),(0,Le.jsx)(Hi,{ref:n,...i}),o&&(0,Le.jsx)(Fe.Description,{children:o})]})});var Yi=s(d()),Wi={isVisible:e=>e?.media_type==="image",render:({item:e})=>e?.alt_text||"-",Edit:({field:e,onChange:t,data:r})=>(0,Yi.jsx)(Ee,{label:e.label,value:r.alt_text||"",onValueChange:o=>t({alt_text:o}),rows:2})};var Tt=s(be()),Ki=s(xe());function It(e){return e?typeof e=="string"?e:typeof e=="object"&&(e.rendered||e.raw)||"":""}var Ft=s(d());function Tr({item:e}){let[t,r]=(0,Tt.useState)(null),o=e.post,i=e._embedded?.["wp:attached-to"]?.[0]?.id,n=e._embedded?.["wp:attached-to"]?.[0]?.title;return(0,Tt.useEffect)(()=>{o&&o===i&&r(It(n)||i?.toString()||""),o||r((0,Ki.__)("(Unattached)","spacepress-admin"))},[o,i,n]),(0,Ft.jsx)(Ft.Fragment,{children:t})}var At=s(Fr()),kt=s(Ye()),Lt=s(xe()),_e=s(be()),Ji=s(ai()),Qi=s(Lr());var Ar=s(d());function kr({data:e,onChange:t}){let r=e.post&&e?._embedded?.["wp:attached-to"]?.[0]?[{label:It(e._embedded?.["wp:attached-to"]?.[0]?.title),value:e.post.toString()}]:[],[o,i]=(0,_e.useState)(r),[n,a]=(0,_e.useState)([]),[l,u]=(0,_e.useState)(!1),[p,m]=(0,_e.useState)(e?.post?.toString()??null),f=(0,Qi.useSelect)(R=>R(At.store).getPostTypes(),[]),v=()=>{t({post:0,_embedded:{...e?._embedded,"wp:attached-to":void 0}}),i([])},b=async R=>{u(!0);let C=await(0,At.__experimentalFetchLinkSuggestions)(R,{type:"post",isInitialSuggestions:!0},{});a(C);let x=C.map(L=>({label:L.title,value:L.id.toString()}));i(x),u(!1)},h=R=>{if(!R){v();return}if(m(R),R){let C=n.find(x=>x.id===Number(R));if(C&&f){let x=f.find(D=>D.slug===C?.type);if(!x)throw new Error("Post type not found");let L={type:x.slug,id:Number(R),title:{raw:C.title,rendered:C.title}};t({post:Number(R),_embedded:{...e?._embedded,"wp:attached-to":[L]}})}}},F=e.post?(0,_e.createInterpolateElement)((0,Lt.__)("Search for a post or page to attach this media to or <button>detach current</button>.","spacepress-admin"),{button:(0,Ar.jsx)(kt.Button,{__next40pxDefaultSize:!0,onClick:v,variant:"link",accessibleWhenDisabled:!0})}):(0,Lt.__)("Search for a post or page to attach this media to.","spacepress-admin");return(0,Ar.jsx)(kt.ComboboxControl,{className:"fields-controls__attached-to",__nextHasNoMarginBottom:!0,__next40pxDefaultSize:!0,isLoading:l,label:(0,Lt.__)("Attached to","spacepress-admin"),help:F,value:p,options:o,onFilterValueChange:(0,Ji.debounce)(R=>b(R),300),onChange:h,hideLabelFromVision:!0})}if(!document.head.querySelector("style[data-wp-hash='a168878a01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a168878a01"),e.appendChild(document.createTextNode(`.fields-controls__attached-to {
  min-width: 200px;
}
`)),document.head.appendChild(e)}var en={Edit:kr,render:Tr,getValue:({item:e})=>e?.post?.toString()};function he(e){return e?typeof e=="string"?e:typeof e=="object"&&"raw"in e&&e.raw||"":""}var rn=s(d()),tn={getValue:({item:e})=>he(e?.caption),render:({item:e})=>he(e?.caption)||"-",Edit:({field:e,onChange:t,data:r})=>(0,rn.jsx)(Ee,{label:e.label,value:he(r.caption)||"",onValueChange:o=>t({caption:o}),rows:2})};var Nr=s(d()),on={getValue:({item:e})=>he(e?.description),render:({item:e})=>(0,Nr.jsx)("div",{children:he(e?.description)||"-"}),Edit:({field:e,onChange:t,data:r})=>(0,Nr.jsx)(Ee,{label:e.label,value:he(r.description)||"",onValueChange:o=>t({description:o}),rows:5})};var ln=s(Nt());var Mt=s(Ye()),sn=s(be()),an=s(Nt()),Ae=s(d()),ma=15;function Mr({item:e}){let t=(0,sn.useMemo)(()=>e?.source_url?(0,an.getFilename)(e.source_url):null,[e?.source_url]);return t?t.length>ma?(0,Ae.jsx)(Mt.Tooltip,{text:t,children:(0,Ae.jsx)(Mt.__experimentalTruncate,{children:t})}):(0,Ae.jsx)(Ae.Fragment,{children:t}):""}var mn={getValue:({item:e})=>(0,ln.getFilename)(e?.source_url||""),render:Mr};var X=s(xe()),un=1024,dn=1024*un,cn=1024*dn,fn=1024*cn,gn=1024*fn,yn=1024*gn,hn=1024*yn,pa=1024*hn;function pn(e,t,r=2){return(0,X.sprintf)((0,X._x)("%1$s %2$s","file size","spacepress-admin"),e.toLocaleString(void 0,{minimumFractionDigits:0,maximumFractionDigits:r}),t)}function ua(e,t=2){if(e===0)return pn(0,(0,X._x)("B","unit symbol","spacepress-admin"),t);let r={[(0,X._x)("YB","unit symbol","spacepress-admin")]:pa,[(0,X._x)("ZB","unit symbol","spacepress-admin")]:hn,[(0,X._x)("EB","unit symbol","spacepress-admin")]:yn,[(0,X._x)("PB","unit symbol","spacepress-admin")]:gn,[(0,X._x)("TB","unit symbol","spacepress-admin")]:fn,[(0,X._x)("GB","unit symbol","spacepress-admin")]:cn,[(0,X._x)("MB","unit symbol","spacepress-admin")]:dn,[(0,X._x)("KB","unit symbol","spacepress-admin")]:un,[(0,X._x)("B","unit symbol","spacepress-admin")]:1};for(let[o,i]of Object.entries(r))if(e>=i)return pn(e/i,o,t);return""}var bn={getValue:({item:e})=>e?.media_details?.filesize?ua(e?.media_details?.filesize):"",isVisible:e=>!!e?.media_details?.filesize};var Vt=s(xe()),xn={getValue:({item:e})=>e?.media_details?.width&&e?.media_details?.height?(0,Vt.sprintf)((0,Vt._x)("%1$s \xD7 %2$s","image dimensions","spacepress-admin"),e?.media_details?.width?.toString(),e?.media_details?.height?.toString()):"",isVisible:e=>!!(e?.media_details?.width&&e?.media_details?.height)};var Ne=s(Ye(),1);if(!document.head.querySelector("style[data-wp-hash='b9f7fff1f6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b9f7fff1f6"),e.appendChild(document.createTextNode(`.spacepress-admin-media-loading {
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  display: flex;
}

.spacepress-admin-media-loading .components-spinner {
  margin: 0;
}
`)),document.head.appendChild(e)}var ke=s(d(),1);function wn({resource:e}){return e.kind==="error"?(0,ke.jsxs)(Ne.Notice,{status:"error",isDismissible:!1,children:[e.message," ",(0,ke.jsx)(Ne.Button,{variant:"secondary",onClick:e.retry,children:"Retry media"})]}):(0,ke.jsx)("div",{className:"spacepress-admin-media-loading",children:(0,ke.jsx)(Ne.Spinner,{})})}var vn=s(y(),1);function Rn(e,t,r){let o=(0,vn.useCallback)(()=>{},[]);return{kind:"ready",url:t,retry:o}}var Cn=s(Lr()),En=s(Fr()),_n=s(Ye()),Sn=s(Nt());var Ke=s(xe());function Vr(e){return e.startsWith("image/")?{type:"image",label:(0,Ke.__)("Image","spacepress-admin"),icon:rr}:e.startsWith("video/")?{type:"video",label:(0,Ke.__)("Video","spacepress-admin"),icon:or}:e.startsWith("audio/")?{type:"audio",label:(0,Ke.__)("Audio","spacepress-admin"),icon:Qt}:{type:"application",label:(0,Ke.__)("Application","spacepress-admin"),icon:er}}var le=s(d());function Pr({item:e,config:t}){let r=(0,Cn.useSelect)(l=>{if(e.featured_media)return l(En.store).getEntityRecord("postType","attachment",e.featured_media)},[e.featured_media]),o=e.featured_media?r:e,i=Rn(o?.id,o?.source_url,o?.modified),n=i.kind==="ready"?i.url:void 0;if(i.kind!=="ready")return(0,le.jsx)(wn,{resource:i});if(!o)return null;let a=(0,Sn.getFilename)(o.source_url||"");return Vr(o.mime_type).type==="image"?(0,le.jsx)("div",{className:"dataviews-media-field__media-thumbnail",children:(0,le.jsx)("img",{className:"dataviews-media-field__media-thumbnail--image",src:n,srcSet:o?.media_details?.sizes?Object.values(o.media_details.sizes).map(l=>`${l.source_url} ${l.width}w`).join(", "):void 0,sizes:t?.sizes||"100vw",alt:o.alt_text||o.title.raw})}):(0,le.jsx)("div",{className:"dataviews-media-field__media-thumbnail",children:(0,le.jsxs)(xr,{direction:"column",justify:"center",align:"center",className:"dataviews-media-field__media-thumbnail__stack",children:[(0,le.jsx)(cr,{className:"dataviews-media-field__media-thumbnail--icon",icon:Vr(e.mime_type).icon,size:24}),!!a&&(0,le.jsx)("div",{className:"dataviews-media-field__media-thumbnail__filename",children:(0,le.jsx)(_n.__experimentalTruncate,{className:"dataviews-media-field__media-thumbnail__filename__truncate",children:a})})]})})}if(!document.head.querySelector("style[data-wp-hash='18859444fc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","18859444fc"),e.appendChild(document.createTextNode(`.dataviews-media-field__media-thumbnail {
  align-items: center;
  height: 100%;
  display: flex;
  position: relative;
}

.dataviews-media-field__media-thumbnail--image {
  object-fit: cover;
  width: 100%;
  height: 100%;
  display: block;
}

.dataviews-media-field__media-thumbnail__stack {
  color: var(--wpds-color-foreground-content-neutral-weak);
  box-sizing: border-box;
  width: 100%;
  height: 100%;
}

.dataviews-media-field__media-thumbnail--icon {
  color: var(--wpds-color-foreground-content-neutral-weak);
}

.dataviews-media-field__media-thumbnail__filename {
  box-sizing: border-box;
  text-align: center;
  width: 100%;
  font-family: var(--wpds-typography-font-family-body, -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu", "Cantarell", "Helvetica Neue", sans-serif);
  font-weight: var(--wpds-typography-font-weight-default, 400);
  font-size: var(--wpds-typography-font-size-sm, 12px);
  line-height: var(--wpds-typography-line-height-xs, 16px);
  padding: 0 16px;
  container-type: inline-size;
}

.dataviews-media-field__media-thumbnail__filename__truncate {
  margin-top: 4px;
}

@container (width <= 90px) {
  .dataviews-media-field__media-thumbnail__filename__truncate {
    display: none !important;
  }
}
`)),document.head.appendChild(e)}var In={render:Pr};var gf=[Object.assign({id:"alt_text"},Wi),Object.assign({id:"attached_to"},en),Object.assign({id:"caption"},tn),Object.assign({id:"description"},on),Object.assign({id:"filename"},mn),Object.assign({id:"filesize"},bn),Object.assign({id:"media_dimensions"},xn),Object.assign({id:"media_thumbnail"},In)];export{gf as default};
