import '__i18n__';
var jd=Object.create;var qn=Object.defineProperty;var Vd=Object.getOwnPropertyDescriptor;var Dd=Object.getOwnPropertyNames;var Bd=Object.getPrototypeOf,Ud=Object.prototype.hasOwnProperty;var xe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),tt=(e,t)=>{for(var n in t)qn(e,n,{get:t[n],enumerable:!0})},$d=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Dd(t))!Ud.call(e,o)&&o!==n&&qn(e,o,{get:()=>t[o],enumerable:!(r=Vd(t,o))||r.enumerable});return e};var d=(e,t,n)=>(n=e!=null?jd(Bd(e)):{},$d(t||!e||!e.__esModule?qn(n,"default",{value:e,enumerable:!0}):n,e));var N=xe((yp,Ho)=>{"use strict";Ho.exports=window.React});var Ko=xe((wp,Wo)=>{"use strict";Wo.exports=window.wp.apiFetch});var qo=xe((_p,Go)=>{"use strict";Go.exports=window.wp.components});var F=xe((Wp,ui)=>{"use strict";ui.exports=window.ReactJSXRuntime});var mi=xe((Xp,fi)=>{"use strict";fi.exports=window.ReactDOM});var Q=xe((Cf,_i)=>{"use strict";_i.exports=window.wp.element});var zi=xe(Mi=>{"use strict";var ct=N();function il(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var al=typeof Object.is=="function"?Object.is:il,sl=ct.useState,dl=ct.useEffect,cl=ct.useLayoutEffect,ll=ct.useDebugValue;function ul(e,t){var n=t(),r=sl({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return cl(function(){o.value=n,o.getSnapshot=t,br(o)&&i({inst:o})},[e,n,t]),dl(function(){return br(o)&&i({inst:o}),e(function(){br(o)&&i({inst:o})})},[e]),ll(n),n}function br(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!al(e,n)}catch{return!0}}function pl(e,t){return t()}var fl=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?pl:ul;Mi.useSyncExternalStore=ct.useSyncExternalStore!==void 0?ct.useSyncExternalStore:fl});var ji=xe((vm,Fi)=>{"use strict";Fi.exports=zi()});var Ot=xe((xy,Za)=>{"use strict";Za.exports=window.wp.compose});var pt=xe((Ry,Qa)=>{"use strict";Qa.exports=window.wp.i18n});var ss=xe((Oy,as)=>{"use strict";as.exports=window.wp.primitives});var ue=d(N()),Md=d(Ko()),Bo=d(qo());var Me=d(N(),1);var Jo=d(N(),1),Yo={};function oe(e,t){let n=Jo.useRef(Yo);return n.current===Yo&&(n.current=e(t)),n}function De(e,t,n,r){let o=oe(Zo).current;return Hd(o,e,t,n,r)&&Qo(o,[e,t,n,r]),o.callback}function Xo(e){let t=oe(Zo).current;return Wd(t,e)&&Qo(t,e),t.callback}function Zo(){return{callback:null,cleanup:null,refs:[]}}function Hd(e,t,n,r,o){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==r||e.refs[3]!==o}function Wd(e,t){return e.refs.length!==t.length||e.refs.some((n,r)=>n!==t[r])}function Qo(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let r=Array(t.length).fill(null);for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let a=i(n);typeof a=="function"&&(r[o]=a);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let a=r[o];typeof a=="function"?a():i(null);break}case"object":{i.current=null;break}default:}}}}}}var ti=d(N(),1);var ei=d(N(),1),Kd=parseInt(ei.version,10);function nt(e){return Kd>=e}function Yn(e){if(!ti.isValidElement(e))return null;let t=e,n=t.props;return(nt(19)?n?.ref:t.ref)??null}function _t(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function te(){}var Ie=Object.freeze([]),pe=Object.freeze({});function ni(e,t){let n={};for(let r in e){let o=e[r];if(t?.hasOwnProperty(r)){let i=t[r](o);i!=null&&Object.assign(n,i);continue}o===!0?n[`data-${r.toLowerCase()}`]="":o&&(n[`data-${r.toLowerCase()}`]=o.toString())}return n}function ri(e,t){return typeof e=="function"?e(t):e}function oi(e,t){return typeof e=="function"?e(t):e}var ii={};function be(e,t,n,r,o){if(!n&&!r&&!o&&!e)return Ht(t);let i=Ht(e);return t&&(i=xt(i,t)),n&&(i=xt(i,n)),r&&(i=xt(i,r)),o&&(i=xt(i,o)),i}function ai(e){if(e.length===0)return ii;if(e.length===1)return Ht(e[0]);let t=Ht(e[0]);for(let n=1;n<e.length;n+=1)t=xt(t,e[n]);return t}function Ht(e){return di(e)?{...e(ii)}:Gd(e)}function xt(e,t){return di(t)?t(e):qd(e,t)}function Gd(e){let t={...e};for(let n in t){let r=t[n];si(n,r)&&(t[n]=ci(r))}return t}function qd(e,t){if(!t)return e;for(let n in t){let r=t[n];switch(n){case"style":{e[n]=_t(e.style,r);break}case"className":{e[n]=Jn(e.className,r);break}default:si(n,r)?e[n]=Yd(e[n],r):e[n]=r}}return e}function si(e,t){let n=e.charCodeAt(0),r=e.charCodeAt(1),o=e.charCodeAt(2);return n===111&&r===110&&o>=65&&o<=90&&(typeof t=="function"||typeof t>"u")}function di(e){return typeof e=="function"}function Yd(e,t){return t?e?(...n)=>{let r=n[0];if(li(r)){let i=r;Rt(i);let a=t(...n);return i.baseUIHandlerPrevented||e?.(...n),a}let o=t(...n);return e?.(...n),o}:ci(t):e}function ci(e){return e&&((...t)=>{let n=t[0];return li(n)&&Rt(n),e(...t)})}function Rt(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Jn(e,t){return t?e?t+" "+e:t:e}function li(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var Xn=d(N(),1);function Z(e,t,n={}){let r=t.render;n.enabled!==!1&&(r=Qd(r));let o=Jd(t,n,r);if(n.enabled===!1)return null;let i=n.state??pe;return ec(e,r,o,i)}function Jd(e,t,n){let{className:r,style:o}=e,{state:i=pe,ref:a,props:s,stateAttributesMapping:c,enabled:p=!0}=t,l=p?ri(r,i):void 0,b=p?oi(o,i):void 0,y=p?ni(i,c):pe,v=p&&s?Xd(s):void 0,h=p?_t(y,v)??{}:pe;return typeof document<"u"&&(p?Array.isArray(a)?h.ref=Xo([h.ref,Yn(n),...a]):h.ref=De(h.ref,Yn(n),a):De(null,null)),p?(l!==void 0&&(h.className=Jn(h.className,l)),b!==void 0&&(h.style=_t(h.style,b)),h):pe}function Xd(e){return Array.isArray(e)?ai(e):be(void 0,e)}var Zd=Symbol.for("react.lazy");function Qd(e){if(e?.$$typeof!==Zd)return e;let t=Me.Children.toArray(e)[0];return Me.isValidElement(t)?t:e}function ec(e,t,n,r){if(t){if(typeof t=="function")return t(n,r);let o=be(n,t.props);return o.ref=n.ref,Me.cloneElement(t,o)}return tc(e,n)}function tc(e,t){return e==="button"?(0,Xn.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Xn.createElement)("img",{alt:"",...t,key:t.key}):Me.createElement(e,t)}function nc(e,t){return function(r,...o){let i=new URL(e);return i.searchParams.set("code",r.toString()),o.forEach(a=>i.searchParams.append("args[]",a)),`${t} error #${r}; visit ${i} for the full message.`}}var rc=nc("https://base-ui.com/production-error","Base UI"),Se=rc;var oc=d(N(),1),kt={...oc};var Zn=kt.useInsertionEffect,ic=Zn&&Zn!==kt.useLayoutEffect?Zn:e=>e();function P(e){let t=oe(ac).current;return t.next=e,ic(t.effect),t.trampoline}function ac(){let e={next:void 0,callback:sc,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function sc(){}var pi=d(N(),1),dc=()=>{},z=typeof document<"u"?pi.useLayoutEffect:dc;var yi=d(N(),1);var nr=d(mi(),1);var bi=d(N(),1);function Wt(e){bi.useEffect(e,Ie)}var Kt=null,nf=globalThis.requestAnimationFrame,Qn=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,r=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,r>0)for(let o=0;o<n.length;o+=1)n[o]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Gt=new Qn;var Ce=class e{static create(){return new e}static request(t){return Gt.request(t)}static cancel(t){return Gt.cancel(t)}currentId=Kt;request(t){this.cancel(),this.currentId=Gt.request(()=>{this.currentId=Kt,t()})}cancel=()=>{this.currentId!==Kt&&(Gt.cancel(this.currentId),this.currentId=Kt)};disposeEffect=()=>this.cancel};function gi(){let e=oe(Ce.create).current;return Wt(e.disposeEffect),e}function hi(e){return e==null?e:"current"in e?e.current:e}function er(e,t){return e.getAnimations(t).filter(n=>{let r=n.effect?.getTiming();return r?.duration!==1/0&&r?.iterations!==1/0})}var rt={};tt(rt,{endingStyle:()=>tr,startingStyle:()=>St});var St="data-starting-style",tr="data-ending-style";var qt=null;function cc(e){if(!qt){let t=[];qt=t,queueMicrotask(()=>{qt=null,nr.flushSync(()=>{for(let n of t)n()})})}qt.push(e)}function vi(e,t=!1,n=!1){let r=gi();return P((o,i=null)=>{r.cancel();let a=hi(e);if(a==null)return;let s=a,c=()=>{if(!n){nr.flushSync(o);return}cc(()=>{i?.aborted||o()})};if(typeof s.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){o();return}function p(){Promise.all(er(s).map(l=>l.finished.then(te))).then(()=>{i?.aborted||c()},()=>{if(i?.aborted)return;if(er(s).some(b=>b.pending||b.playState!=="finished")){p();return}c()})}if(t){let l=St;if(!s.hasAttribute(l)){r.request(p);return}let b=new MutationObserver(()=>{s.hasAttribute(l)||(b.disconnect(),p())});b.observe(s,{attributes:!0,attributeFilter:[l]}),i?.addEventListener("abort",()=>b.disconnect(),{once:!0});return}r.request(p)})}function Yt(e){let{enabled:t=!0,open:n,ref:r,batch:o=!1,onComplete:i}=e,a=P(i),s=vi(r,n,o);yi.useEffect(()=>{if(!t)return;let c=new AbortController;return s(a,c.signal),()=>{c.abort()}},[t,n,a,s])}var lc={[St]:""},uc={[tr]:""},Jt={transitionStatus(e){return e==="starting"?lc:e==="ending"?uc:null}};var rr=d(N(),1);function ot(e,t=!1,n=!1,r=!1){let[o,i]=rr.useState(e&&t?"idle":void 0),[a,s]=rr.useState(e&&!r);return e&&!a&&(s(!0),i("starting")),!e&&a&&o!=="ending"&&!n&&i("ending"),!e&&!a&&o==="ending"&&i(void 0),z(()=>{if(!e&&a&&o!=="ending"&&n){let c=Ce.request(()=>{i("ending")});return()=>{Ce.cancel(c)}}},[e,a,o,n]),z(()=>{if(!e||t||o===void 0)return;let c=Ce.request(()=>{i(void 0)});return()=>{Ce.cancel(c)}},[t,e,o]),z(()=>{if(!e||!t)return;e&&a&&o!=="idle"&&i("starting");let c=Ce.request(()=>{i("idle")});return()=>{Ce.cancel(c)}},[t,e,a,o]),{mounted:a,setMounted:s,transitionStatus:o}}var Ct=0,or=class e{static create(){return new e}currentId=Ct;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Ct,n()},t)}isStarted(){return this.currentId!==Ct}clear=()=>{this.currentId!==Ct&&(clearTimeout(this.currentId),this.currentId=Ct)};disposeEffect=()=>this.clear};function Xt(){let e=oe(or.create).current;return Wt(e.disposeEffect),e}function wi(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=wi(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function pc(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=wi(e))&&(r&&(r+=" "),r+=t);return r}var J=pc;var Be=d(N(),1);function xi({controlled:e,default:t,name:n,state:r="value"}){let{current:o}=Be.useRef(e!==void 0),[i,a]=Be.useState(()=>t),s=o&&e!==void 0?e:i,c=Be.useCallback(p=>{o||a(p)},[]);return[s,c]}var Ae=d(N(),1);var Zt=d(N(),1),ir=Zt.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}});function Ri(){return Zt.useContext(ir)}var ki=d(F(),1);function Qt(e){let{children:t,elementsRef:n,labelsRef:r,onMapChange:o}=e,i=P(o),[,a]=Ae.useState(0),s=oe(mc).current,c=oe(fc).current,p=Ae.useRef(0),l=Ae.useRef(!0),b=Ae.useRef(null),y=Ae.useRef(null),v=P(()=>{l.current||(l.current=!0,a(u=>u+1))}),h=P((u,w)=>{c.set(u,w),v()}),x=P(u=>{c.delete(u),v()}),R=P(u=>{let w=new Map;return n.current.length=0,r&&(r.current.length=0),u.forEach(S=>{w.set(S.element,{...S.registration.metadata??{},index:S.index}),n.current[S.index]=S.element,r&&(r.current[S.index]=S.registration.label!==void 0?S.registration.label:S.registration.textRef?.current?.textContent??S.element.textContent)}),p.current=n.current.length,w});function k(u){if(y.current?.disconnect(),y.current=null,typeof MutationObserver!="function"||u.length<2)return;let w=new MutationObserver(C=>{if(!hc(C))return;let T=null;for(let _ of u)if(_.isConnected){if(T&&Si(T,_)>0){w.disconnect(),v();return}T=_}});y.current=w;let S=new Set;for(let C=1;C<u.length;C+=1){let T=gc(u[C-1],u[C]);T&&S.add(T)}S.forEach(C=>w.observe(C,{childList:!0}))}let g=P(()=>{let[u,w]=bc(c),S=R(u),C=b.current,T=!C||C.length!==u.length||u.some((_,m)=>{let E=C[m];return _.index!==E.index||_.element!==E.element||_.registration.index!==E.registration.index||_.registration.metadata!==E.registration.metadata});k(w),b.current=u,l.current=!1,T&&(s.forEach(_=>_(S)),i(S))});z(()=>(!l.current&&b.current&&R(b.current),()=>{n.current=[],r&&(r.current=[])}),[n,r,R]),z(()=>{l.current&&g()}),z(()=>()=>{y.current?.disconnect(),l.current=!0},[]);let A=P(u=>(s.add(u),()=>{s.delete(u)})),f=Ae.useMemo(()=>({register:h,unregister:x,subscribeMapChange:A,nextIndexRef:p}),[h,x,A,p]);return(0,ki.jsx)(ir.Provider,{value:f,children:t})}function fc(){return new Map}function mc(){return new Set}function bc(e){let t=new Set,n=[],r=[];e.forEach((i,a)=>{if(!a.isConnected)return;let s=i.index,c={index:s??-1,element:a,registration:i};s===null?r.push(c):s>=0&&(t.add(s),n.push(c))});let o=0;return r.sort((i,a)=>Si(i.element,a.element)),r.forEach(i=>{for(;t.has(o);)o+=1;i.index=o,n.push(i),o+=1}),t.size>0&&n.sort((i,a)=>i.index-a.index),[n,r.map(i=>i.element)]}function gc(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function hc(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function Si(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var nn=d(N(),1);var en=d(N(),1);function tn(){let[,e]=en.useState({});return en.useCallback(()=>{e({})},[])}var Ci=0;function vc(e,t="mui"){let n=nn.useRef(void 0),r=tn(),o=e??n.current;return nn.useEffect(()=>{n.current==null&&(Ci+=1,n.current=`${t}-${Ci}`,e==null&&r())},[e,t,r]),o}var Ei=kt.useId;function Ni(e,t){if(Ei!==void 0){let n=Ei();return e??(t?`${t}-${n}`:n)}return vc(e,t)}function fe(e){return Ni(e,"base-ui")}function it(e,t,n,r){let o=!1,i=!1,a=r??pe;return{reason:e,event:t??new Event("base-ui"),cancel(){o=!0},allowPropagation(){i=!0},get isCanceled(){return o},get isPropagationAllowed(){return i},trigger:n,...a}}var he={};tt(he,{cancelOpen:()=>Gc,chipRemovePress:()=>Nc,clearPress:()=>Ec,closePress:()=>Sc,closeWatcher:()=>Vc,decrementPress:()=>Ac,disabled:()=>Yc,drag:()=>$c,escapeKey:()=>jc,focusOut:()=>Fc,imperativeAction:()=>Zc,incrementPress:()=>Ic,initial:()=>Xc,inputBlur:()=>Lc,inputChange:()=>Pc,inputClear:()=>Oc,inputPaste:()=>Mc,inputPress:()=>zc,itemPress:()=>kc,keyboard:()=>Bc,linkPress:()=>Cc,listNavigation:()=>Dc,missing:()=>Jc,none:()=>yc,outsidePress:()=>Rc,pointer:()=>Uc,popupClose:()=>Kc,scrub:()=>Wc,siblingOpen:()=>qc,swipe:()=>Qc,trackPress:()=>Tc,triggerFocus:()=>xc,triggerHover:()=>_c,triggerPress:()=>wc,wheel:()=>Hc,windowResize:()=>el});var yc="none",wc="trigger-press",_c="trigger-hover",xc="trigger-focus",Rc="outside-press",kc="item-press",Sc="close-press",Cc="link-press",Ec="clear-press",Nc="chip-remove-press",Tc="track-press",Ic="increment-press",Ac="decrement-press",Pc="input-change",Oc="input-clear",Lc="input-blur",Mc="input-paste",zc="input-press",Fc="focus-out",jc="escape-key",Vc="close-watcher",Dc="list-navigation",Bc="keyboard",Uc="pointer",$c="drag",Hc="wheel",Wc="scrub",Kc="popup-close",Gc="cancel-open",qc="sibling-open",Yc="disabled",Jc="missing",Xc="initial",Zc="imperative-action",Qc="swipe",el="window-resize";var Ue=d(N(),1);function rn(e={}){let{guess:t,label:n,metadata:r,textRef:o,index:i}=e,{register:a,unregister:s,subscribeMapChange:c,nextIndexRef:p}=Ri(),l=Ue.useRef(-1),[b,y]=Ue.useState(i==null&&t?()=>{if(l.current===-1){let R=p.current;p.current+=1,l.current=R}return l.current}:-1),v=i??b,h=Ue.useRef(null),x=Ue.useCallback(R=>{let k=h.current;k&&s(k),h.current=R,R&&a(R,{metadata:r??null,index:i??null,label:n,textRef:o})},[i,a,s,r,n,o]);return z(()=>{if(i==null)return c(R=>{let k=h.current?R.get(h.current)?.index:null;k!=null&&y(k)})},[i,c]),{ref:x,index:v}}var st=d(N(),1);function on(){return typeof window<"u"}function Ti(e){return Ii(e)?(e.nodeName||"").toLowerCase():"#document"}function ve(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function tl(e){var t;return(t=(Ii(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Ii(e){return on()?e instanceof Node||e instanceof ve(e).Node:!1}function Ai(e){return on()?e instanceof Element||e instanceof ve(e).Element:!1}function ye(e){return on()?e instanceof HTMLElement||e instanceof ve(e).HTMLElement:!1}function $e(e){return!on()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ve(e).ShadowRoot}function Pi(e){return/^(html|body|#document)$/.test(Ti(e))}function an(e){return ve(e).getComputedStyle(e)}function ar(e){if(Ti(e)==="html")return e;let t=e.assignedSlot||e.parentNode||$e(e)&&e.host||tl(e);return $e(t)?t.host:t}var sn=d(N(),1),sr=sn.createContext(void 0);function at(e=!1){let t=sn.useContext(sr);if(t===void 0&&!e)throw new Error(Se(16));return t}var Oi=d(N(),1);function Li(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:o=0,isNativeButton:i}=e,a=r&&t!==!1,s=r&&t===!1;return{props:Oi.useMemo(()=>{let p={onKeyDown(l){n&&t&&l.key!=="Tab"&&l.preventDefault()}};return r||(p.tabIndex=o,!i&&n&&(p.tabIndex=t?o:-1)),(i&&(t||a)||!i&&n)&&(p["aria-disabled"]=n),i&&(!t||s)&&(p.disabled=n),p},[r,n,t,a,s,i,o])}}function Et(e){return e?.ownerDocument||document}function dn(e,t,{detail:n=0,pointerType:r=""}={}){e.dispatchEvent(new(ve(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:r,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function Nt(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:r=0,native:o=!0,composite:i}=e,a=st.useRef(null),s=at(!0),c=i??s!==void 0,{props:p}=Li({focusableWhenDisabled:n,disabled:t,composite:c,tabIndex:r,isNativeButton:o}),l=st.useCallback(()=>{let v=a.current;dr(v)&&c&&t&&p.disabled===void 0&&v.disabled&&(v.disabled=!1)},[t,p.disabled,c]);z(l,[l]);let b=st.useCallback((v={})=>{let{onClick:h,onMouseDown:x,onKeyUp:R,onKeyDown:k,onPointerDown:g,...A}=v;return be({onClick(f){if(t){f.preventDefault();return}h?.(f)},onMouseDown(f){t||x?.(f)},onKeyDown(f){if(t||(Rt(f),k?.(f),f.baseUIHandlerPrevented))return;let u=f.target===f.currentTarget,w=f.currentTarget,S=dr(w),C=!o&&nl(w),T=u&&(o?S:!C),_=f.key==="Enter",m=f.key===" ",E=w.getAttribute("role"),U=E?.startsWith("menuitem")||E==="option"||E==="gridcell";if(u&&c&&m){if(f.defaultPrevented&&U)return;f.preventDefault(),(!o||S)&&(f.preventBaseUIHandler(),dn(w,f));return}if(!T||o||!m&&!_){u&&C&&m&&f.preventDefault();return}f.defaultPrevented||(f.preventDefault(),_&&(f.preventBaseUIHandler(),dn(w,f)))},onKeyUp(f){if(!t){if(Rt(f),R?.(f),f.target===f.currentTarget&&o&&c&&dr(f.currentTarget)&&f.key===" "){f.preventDefault();return}f.baseUIHandlerPrevented||f.target===f.currentTarget&&!o&&!c&&!f.defaultPrevented&&f.key===" "&&(f.preventBaseUIHandler(),dn(f.currentTarget,f))}},onPointerDown(f){if(t){f.preventDefault();return}g?.(f)}},o?{type:"button"}:{role:"button"},p,A)},[t,p,c,o]),y=P(v=>{a.current=v,l()});return{getButtonProps:b,buttonRef:y}}function dr(e){return ye(e)&&e.tagName==="BUTTON"}function nl(e){return ye(e)&&e.tagName==="A"&&!!e.href}function cr(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function lr(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&$e(n)){let r=t;for(;r;){if(e===r)return!0;r=r.parentNode||r.host}}return!1}function ur(e,t){let n=e;for(;n;){if(Ai(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??($e(n)?n.host:null)}return null}function dt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var pr=Math.round;function Tt(e,t){return t<0||t>=e.length}function fr(e,t){return He(e.current,{disabledIndices:t})}function mr(e,t){return He(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function He(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:r,amount:o=1}={}){let i=t;do i+=n?-o:o;while(i>=0&&i<=e.length-1&&We(e,i,r));return i}function We(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let o=e[t];return o?!ol(o)||o.matches(":disabled")?!0:!n&&(o.hasAttribute("disabled")||o.getAttribute("aria-disabled")==="true"):!1}function rl(e){return e.visibility==="hidden"||e.visibility==="collapse"}function ol(e,t=e?an(e):null){return!e||!e.isConnected||!t||rl(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var ln="ArrowUp",un="ArrowDown",pn="ArrowLeft",fn="ArrowRight",mn="Home",bn="End";var Di=new Set([ln,un,pn,fn,mn,bn]),ml="Shift",Bi=[ml,"Control","Alt","Meta"];function bl(e){return ye(e)&&e.tagName==="INPUT"}function gr(e){return!!(bl(e)&&e.selectionStart!=null||ye(e)&&e.tagName==="TEXTAREA")}function hr(e,t,n,r){if(!e||!t||!t.scrollTo)return;let o=e.scrollLeft,i=e.scrollTop,a=e.clientWidth<e.scrollWidth,s=e.clientHeight<e.scrollHeight;if(a&&r!=="vertical"){let c=Vi(e,t,"left"),p=cn(e),l=cn(t);n==="ltr"&&(c+t.offsetWidth+l.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?o=c+t.offsetWidth+l.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:c-l.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(o=c-l.scrollMarginLeft-p.scrollPaddingLeft)),n==="rtl"&&(c-l.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?o=c-l.scrollMarginLeft-p.scrollPaddingLeft:c+t.offsetWidth+l.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(o=c+t.offsetWidth+l.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(s&&r!=="horizontal"){let c=Vi(e,t,"top"),p=cn(e),l=cn(t);c-l.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=c-l.scrollMarginTop-p.scrollPaddingTop:c+t.offsetHeight+l.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=c+t.offsetHeight+l.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:o,top:i,behavior:"auto"})}function Vi(e,t,n){let r=n==="left"?"offsetLeft":"offsetTop",o=0;for(;t.offsetParent&&(o+=t[r],t.offsetParent!==e);)t=t.offsetParent;return o}function cn(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}function Ui(e){return nt(19)?e:e?"true":void 0}var $i=d(N(),1);function Hi(e,t){let n=$i.useRef(e),r=P(t);z(()=>{n.current!==e&&r(n.current),n.current=e},[e,r])}var gn=d(N(),1);var Wi="data-valid",Ki="data-invalid";var Ke={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},gl={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},qi={disabled:!1,...gl},we={valid(e){return e===null?null:e?{[Wi]:""}:{[Ki]:""}}};var hl={invalid:void 0,name:void 0,validityData:{state:Ke,errors:[],error:"",value:"",initialValue:null},setValidityData:te,disabled:void 0,setTouched:te,setDirty:te,setFilled:te,setFocused:te,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:qi,registerFieldControl:te,validation:{getValidationProps:(e,t=pe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:te,getInputControl:()=>null,commit:async()=>{},change:te}},vr=gn.createContext(hl);function se(e=!0){let t=gn.useContext(vr);if(t.setValidityData===te&&!e)throw new Error(Se(28));return t}function Yi(e,t,n,r,o=!0,i){let{registerFieldControl:a}=se(),s=oe(()=>Symbol());z(()=>{let c=s.current;if(!o){a(c,void 0);return}a(c,{controlRef:e,getValue:r,id:t,name:i,value:n})},[e,o,r,t,i,a,s,n]),z(()=>{let c=s.current;return()=>{a(c,void 0)}},[a,s])}var hn=d(N(),1);var vl=hn.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:te,validationMode:"onSubmit",submitCountRef:{current:0}});function Ee(){return hn.useContext(vl)}var wr=d(N(),1);var vn=d(N(),1);var yr=vn.createContext({controlId:void 0,registerControlId:te,resetControlId:te,labelId:void 0,setLabelId:te,messageIds:[],setMessageIds:te,getDescriptionProps:e=>e});function de(){return vn.useContext(yr)}function Ji(e={}){let{id:t,enabled:n=!0}=e,{controlId:r,registerControlId:o,resetControlId:i}=de(),a=fe(),s=oe(()=>Symbol()),c=wr.useRef(!1),p=wr.useRef(!1),l=P(()=>{!c.current||o===te||(c.current=!1,o(s.current,void 0))});return z(()=>{if(!n||o===te){l();return}let b;if(t!==void 0)p.current=!0,b=t;else if(p.current)b=a;else{i();return}if(b===void 0){l();return}c.current=!0,o(s.current,b)},[t,n,o,i,a,s,l]),z(()=>l,[l]),(n?r:void 0)??t??a}var yn=d(N(),1),_r=yn.createContext(void 0);function xr(){return yn.useContext(_r)?.direction??"ltr"}function Xi(e,t,n){let{setFocused:r,focusOwnerRef:o}=se(),i=P(a=>{(a?!e:o.current===i)&&(o.current=a&&i,n?.(a),r(a))});return z(()=>{let a=t.current;return a?.getRootNode()?.activeElement===a&&i(!0),()=>i(!1)},[e,t,i]),i}var Zi=d(N(),1);var Rr=Zi.forwardRef(function(t,n){let{render:r,className:o,disabled:i=!1,focusableWhenDisabled:a=!1,nativeButton:s=!0,style:c,...p}=t,{getButtonProps:l,buttonRef:b}=Nt({disabled:i,focusableWhenDisabled:a,native:s});return Z("button",t,{state:{disabled:i},ref:[n,b],props:[p,l]})});var wn=d(N(),1),kr=wn.createContext({disabled:!1});function _n(){return wn.useContext(kr)}var Pe=d(N(),1);function Ge(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var Sr=Object.keys(Ke);function yl(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function Qi(e,t){let n=null;for(let r of e.keys())if(yl(r,t)){if(!r.validity.valid)return r;n??=r}return n}function ea(e){return{...Ke,valid:!e,customError:e}}function Cr(e){return e&&e.validationMessage?[e.validationMessage]:[]}function ta(e){let{elementRef:t,formRef:n}=Ee(),{setValidityData:r,validate:o,validityData:i,validationDebounceTime:a,invalid:s,markedDirtyRef:c,state:p,shouldValidateOnChange:l,validationMode:b,registeredFieldIdRef:y}=e,{controlId:v,getDescriptionProps:h}=de(),x=Xt(),R=Pe.useRef(null),k=oe(()=>new Map).current,g=Pe.useRef(0),A=Pe.useRef(null),f=Pe.useCallback((T,_)=>(k.set(T,_),()=>{k.delete(T)}),[k]),u=P(()=>{let T=Qi(k,t.current);return T&&k.get(T)?.controlRef.current||null}),w=P(async(T,_=!1)=>{g.current+=1;let m=g.current;function E(I,O=s){let q=y.current??v;if(q==null)return;let G=n.current.fields.get(q);if(!G)return;let H=Ge(I,O);n.current.fields.set(q,{...G,validityData:H})}function U(I,O){let q=I.valid===!1?O:[];return{value:T,state:I,error:q[0]??"",errors:q,initialValue:i.initialValue}}function X(I,O){let q=I.validity.customError?I.validationMessage:"",G=O.replace(/\r\n?/g,`
`);I.setCustomValidity(G),A.current=[I,G,q]}function $(){let I=A.current;A.current=null,I&&(!I[0].willValidate||I[0].validationMessage===I[1])&&I[0].setCustomValidity(I[2])}function V(I,O,q){let G=U(I,O);E(G,q),r(G)}function M(I){let O=Sr.reduce((G,H)=>(G[H]=I.validity[H],G),{}),q=!1;for(let G of Sr)if(G!=="valid"){if(G==="valueMissing"&&O[G])q=!0;else if(O[G])return O}return q&&!c.current&&(O.valid=!0,O.valueMissing=!1),O}function W(){return k.size>0?Qi(k,t.current):R.current}let K=W();function B(){return K=W(),K?.willValidate?M(K):ea(!1)}if(_){if(p.valid!==!1||!K)return;if(!K.validity.valueMissing){$();let I=W(),O=I?.validity.customError?Cr(I):[];V(ea(O.length>0),O,!1);return}for(let I of Sr)if(I!=="valid"&&I!=="valueMissing"&&I!=="customError"&&K.validity[I])return}x.clear(),$();let Y=B(),j=Cr(K),ee=l();if(j.length===0||ee){let I=Array.from(n.current.fields.values()).reduce((G,H)=>(H.name&&(G[H.name]=H.getValue()),G),{}),O=o(T,I),q;if(typeof O=="object"&&O!==null&&"then"in O){if(Y.valid===!1?V(Y,j):(b==="onSubmit"||!i.state.customError)&&(Y.valid=null,V(Y,j)),q=await O,m!==g.current)return;Y=B()}else q=O;j=q?[].concat(q).filter(Boolean):[],j.length>0?(Y.valid=!1,Y.customError=!0,K?.willValidate&&X(K,j.join(`
`))):j=Cr(K)}V(Y,j)}),S=P((T,_=!1)=>{if(x.clear(),g.current+=1,_)return;let m=l();m&&T!==""&&a?x.start(a,()=>{w(T)}):w(T,!m)}),C=Pe.useCallback((T,_={})=>be(h(_),p.valid===!1&&!p.disabled&&!T?{"aria-invalid":!0}:pe),[h,p.disabled,p.valid]);return Pe.useMemo(()=>({getValidationProps:C,inputRef:R,registeredInputs:k,registerInput:f,getInputControl:u,commit:w,change:S}),[C,k,f,u,w,S])}function na(e,t){let n=fe(e);return z(()=>(t(n),()=>{t(r=>r===n?void 0:r)}),[n,t]),n}function ra(e={}){let{id:t,fallbackControlId:n,native:r=!1,setLabelId:o,focusControl:i}=e,{controlId:a,setLabelId:s}=de(),c=P(v=>{s(v),o?.(v)}),p=na(t,c),l=a??n;function b(v){if(i){i(v,l);return}if(!l)return;let h=wl(v.currentTarget,l);ye(h)&&_l(h)}function y(v){let h=dt(v.nativeEvent);ur(h,"button,input,select,textarea")||(!v.defaultPrevented&&v.detail>1&&v.preventDefault(),!r&&b(v))}return r?{id:p,htmlFor:l,onMouseDown:y}:{id:p,onClick:y,onPointerDown(v){v.preventDefault()}}}function wl(e,t){let n=e.getRootNode();for(;$e(n);){let r=n.getElementById(t);if(r)return r;n=n.host.getRootNode()}return Et(e).getElementById(t)}function _l(e){e.focus({focusVisible:!0})}var oa=d(N(),1);function ia(e={}){let{highlightItemOnHover:t,highlightedIndex:n,onHighlightedIndexChange:r}=at(),{ref:o,index:i}=rn(e),a=n===i,s=oa.useRef(null),c=De(o,s);return{compositeProps:{tabIndex:a?0:-1,onFocus(){r(i)},onMouseMove(){let l=s.current;if(!t||!l)return;let b=l.hasAttribute("disabled")||l.ariaDisabled==="true";!a&&!b&&l.focus()}},compositeRef:c,index:i}}function Er(e){let t=an(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=ye(e),i=o?e.offsetWidth:n,a=o?e.offsetHeight:r;return(pr(n)!==i||pr(r)!==a)&&(n=i,r=a),{width:n,height:r}}var aa=d(N(),1);var sa=d(F(),1),xn=function(t){let{direction:n="ltr"}=t,r=aa.useMemo(()=>({direction:n}),[n]);return(0,sa.jsx)(_r.Provider,{value:r,children:t.children})};function da(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Rn=d(N(),1),xl=Rn.createContext(void 0),Rl={disableStyleElements:!1};function ca(){return Rn.useContext(xl)??Rl}function la(e,t){let n=(t??ve(e).getComputedStyle(e)).transform,r=0,o=0,i=1;if(n&&n!=="none"){let a=n.match(/matrix(?:3d)?\(([^)]+)\)/);if(a){let s=a[1].split(", ").map(parseFloat);s.length===6?(r=s[4],o=s[5],i=Math.sqrt(s[0]*s[0]+s[1]*s[1])):s.length===16&&(r=s[12],o=s[13],i=s[0])}}return{x:r,y:o,scale:i}}var ce={};tt(ce,{Control:()=>ya,Description:()=>va,Error:()=>ga,Item:()=>xa,Label:()=>ba,Root:()=>ma,Validity:()=>_a});var ie=d(N(),1);var kn=d(N(),1),kl=kn.createContext(void 0);function ua(e=!1){let t=kn.useContext(kl);if(!t&&!e)throw new Error(Se(86));return t}var ze=d(N(),1);var pa=d(F(),1),Sn=function(t){let n=fe(),[r,o]=ze.useState(n),[i,a]=ze.useState(),[s,c]=ze.useState([]),p=r===void 0?n:r,l=oe(()=>new Map),{messageIds:b}=de(),y=P((R,k)=>{let g=l.current;k===void 0?g.delete(R):g.set(R,k),o(A=>{if(g.size===0)return A;let f;for(let u of g.values()){if(u===A)return A;f===void 0&&(f=u)}return f})}),v=P(()=>{l.current.size===0&&o(n)}),h=ze.useCallback(R=>{let k=R["aria-describedby"]?R["aria-describedby"].split(" "):[];return k.push(...b,...s),{...R,"aria-describedby":Array.from(new Set(k)).join(" ")||void 0}},[b,s]),x=ze.useMemo(()=>({controlId:p,registerControlId:y,resetControlId:v,labelId:i,setLabelId:a,messageIds:s,setMessageIds:c,getDescriptionProps:h}),[p,y,v,i,a,s,c,h]);return(0,pa.jsx)(yr.Provider,{value:x,children:t.children})};var Cn=d(N(),1);function fa(e){let{change:t,commit:n,invalid:r,markedDirtyRef:o,name:i,setRegisteredFieldName:a,registeredFieldIdRef:s,setValidityData:c,validityData:p}=e,{formRef:l}=Ee(),b=Cn.useRef(null),y=Cn.useRef(null),v=Cn.useRef(!1),h=P(()=>{let u=y.current;if(u)return u.getValue?u.getValue():u.value});function x(u){return u.value===void 0?h():u.value}let R=P(()=>{let u=y.current;if(o.current=!0,!u){n(p.value);return}n(x(u))});function k(){let u=y.current;!u||!u.id||l.current.fields.set(u.id,{getValue:h,name:i??u.name,controlRef:u.controlRef,validityData:Ge(p,r),validate:R})}function g(u=y.current?.id){u&&l.current.fields.delete(u)}function A(u){if(v.current)return;v.current=!0;let w=x(u);c(S=>S.initialValue===w?S:{...S,initialValue:w})}z(()=>{let u=y.current;!u||!u.id||(a(i?void 0:u.name),l.current.fields.set(u.id,{getValue:h,name:i??u.name,controlRef:u.controlRef,validityData:Ge(p,r),validate:R}))},[l,h,r,i,a,R,p]),z(()=>{let u=l.current.fields;return()=>{let w=y.current?.id;w&&u.delete(w)}},[l]);let f=P((u,w)=>{if(!w){b.current===u&&(b.current=null,t(void 0,!0),g(),y.current=null,a(void 0),s.current=void 0);return}let S=y.current?.id,C=b.current;C&&C!==u&&t(void 0,!0),b.current=u,y.current=w,i||a(w.name),s.current=w.id,S&&S!==w.id&&g(S),A(w),k()});return[R,f]}var En=d(F(),1),Sl=ie.forwardRef(function(t,n){let{errors:r,validationMode:o,submitCountRef:i}=Ee(),{render:a,className:s,validate:c,validationDebounceTime:p=0,validationMode:l=o,name:b,disabled:y=!1,invalid:v,dirty:h,touched:x,actionsRef:R,style:k,...g}=t,A=ua(!0)?.disabled,f=P(c||(()=>null)),u=A||y,[w,S]=ie.useState(!1),[C,T]=ie.useState(!1),[_,m]=ie.useState(!1),[E,U]=ie.useState(!1),X=ie.useRef(void 0),$=h??C,V=x??w,M=ie.useRef($),W=ie.useRef(void 0),[K,B]=ie.useState(),Y=b??K;z(()=>{h!==void 0&&(M.current=h)},[h]);let j=P($t=>{h===void 0&&($t&&(M.current=!0),T($t))}),ee=P($t=>{x===void 0&&S($t)}),I=P(()=>l==="onChange"||l==="onSubmit"&&i.current>0),O=Y&&Object.hasOwn(r,Y)?r[Y]:null,q=!!(Array.isArray(O)?O.length:O),G=v===!0||q,[H,re]=ie.useState({state:Ke,error:"",errors:[],value:null,initialValue:null}),ge=!G&&(u?null:H.state.valid),me=ie.useMemo(()=>({disabled:u,touched:V,dirty:$,valid:ge,filled:_,focused:E}),[u,V,$,ge,_,E]),_e=ta({setValidityData:re,validate:f,validityData:H,validationDebounceTime:p,invalid:G,markedDirtyRef:M,state:me,shouldValidateOnChange:I,validationMode:l,registeredFieldIdRef:W}),[Le,$o]=fa({change:_e.change,commit:_e.commit,invalid:G,markedDirtyRef:M,name:b,setRegisteredFieldName:B,registeredFieldIdRef:W,setValidityData:re,validityData:H});ie.useImperativeHandle(R,()=>({validate:Le}),[Le]);let zd=ie.useMemo(()=>({invalid:G,name:Y,validityData:H,setValidityData:re,disabled:u,setTouched:ee,setDirty:j,setFilled:m,setFocused:U,focusOwnerRef:X,validationMode:l,shouldValidateOnChange:I,state:me,registerFieldControl:$o,validation:_e}),[G,Y,H,u,ee,j,m,U,l,I,me,$o,_e]),Fd=Z("div",t,{ref:n,state:me,props:g,stateAttributesMapping:we});return(0,En.jsx)(vr.Provider,{value:zd,children:Fd})}),ma=ie.forwardRef(function(t,n){return(0,En.jsx)(Sn,{children:(0,En.jsx)(Sl,{...t,ref:n})})});var It=d(N(),1);var ba=It.forwardRef(function(t,n){let{render:r,className:o,style:i,id:a,nativeLabel:s=!0,...c}=t,p=se(!1),l=_n(),{labelId:b}=de(),y={...p.state,disabled:p.disabled||l.disabled},v=It.useRef(null),h=ra({id:b??a,native:s});return Z("label",t,{ref:[n,v],state:y,props:[h,c],stateAttributesMapping:we})});var qe=d(N(),1);var Nr=d(F(),1),Cl={...we,...Jt},ga=qe.forwardRef(function(t,n){let{render:r,id:o,className:i,match:a,style:s,...c}=t,p=fe(o),{validityData:l,state:b,name:y}=se(!1),{setMessageIds:v}=de(),{errors:h}=Ee(),x=y&&Object.hasOwn(h,y)?h[y]:null,R=!!(Array.isArray(x)?x.length:x),k=typeof a=="string",g=!1;a===!0?g=!0:b.disabled?g=!1:k?g=!!l.state[a]:g=R||l.state.valid===!1;let{mounted:A,transitionStatus:f,setMounted:u}=ot(g);z(()=>{if(!(!g||!p))return v(V=>V.concat(p)),()=>{v(V=>V.filter(M=>M!==p))}},[g,p,v]);let w=qe.useRef(null),[S,C]=qe.useState(null),[T,_]=qe.useState(null),m=l.error;!k&&R?m=x:l.errors.length>1&&(m=l.errors);let E=m;Array.isArray(m)&&(E=m.length>1?(0,Nr.jsx)("ul",{children:m.map(V=>(0,Nr.jsx)("li",{children:V},V))}):m[0]);let U=Array.isArray(m)?JSON.stringify(m):m;g&&U!==T&&(_(U),C(E)),Yt({open:g,ref:w,onComplete(){g||u(!1)}});let X={...b,transitionStatus:f},$=Z("div",t,{ref:[n,w],state:X,props:[{id:p,children:g?E:S},c],stateAttributesMapping:Cl,enabled:A});return A?$:null});var ha=d(N(),1);var va=ha.forwardRef(function(t,n){let{render:r,id:o,className:i,style:a,...s}=t,c=fe(o),p=se(!1),l=_n(),{setMessageIds:b}=de(),y={...p.state,disabled:p.disabled||l.disabled};return z(()=>{if(c)return b(h=>h.concat(c)),()=>{b(h=>h.filter(x=>x!==c))}},[c,b]),Z("p",t,{ref:n,state:y,props:[{id:c},s],stateAttributesMapping:we})});var Nn=d(N(),1);var ya=Nn.forwardRef(function(t,n){let{render:r,className:o,id:i,name:a,value:s,disabled:c=!1,onValueChange:p,defaultValue:l,autoFocus:b=!1,style:y,...v}=t,{state:h,name:x,disabled:R,setTouched:k,setDirty:g,validityData:A,setFilled:f,validationMode:u,validation:w}=se(),{clearErrors:S,elementRef:C,submitCountRef:T}=Ee(),_=R||c,m=x??a,E={...h,disabled:_},{labelId:U}=de(),X=Ji({id:i}),$=s!==void 0,V=s==null?void 0:String(s),M=P(()=>w.inputRef.current?.value);Yi(w.inputRef,X,V,M,!_,a),z(()=>{let j=V??w.inputRef.current?.value;j!==void 0&&f(j!=="")},[V,l,w.inputRef,f]),Hi(V,()=>{V!==void 0&&(S(m),g(V!==(A.initialValue??"")),w.change(V))});let W=Nn.useRef(null),K=Xi(_,W),B=Xt();return Z("input",t,{ref:[n,W],state:E,props:[{id:X,disabled:_,name:m,ref:w.inputRef,"aria-labelledby":U,autoFocus:b,...$?{value:s}:{defaultValue:l},onChange(j){let ee=j.currentTarget.value,I=it(he.none,j.nativeEvent);p?.(ee,I),!$&&(g(ee!==(A.initialValue??"")),f(ee!==""),!j.nativeEvent.defaultPrevented&&!I.isCanceled&&(S(m),w.change(ee)))},onFocus(){K(!0)},onBlur(j){if(k(!0),K(!1),u==="onBlur"){let ee=j.currentTarget.value;w.commit(ee),$&&queueMicrotask(()=>{let I=w.inputRef.current?.value;I!==void 0&&I!==ee&&I!==(A.initialValue??"")&&w.commit(I)})}},onKeyDown(j){if(j.currentTarget.tagName==="INPUT"&&j.key==="Enter"){k(!0);let ee=j.currentTarget.value,I=j.currentTarget.form;if(I&&I===C.current&&!j.defaultPrevented){let O=j.currentTarget,q=T.current;B.start(0,()=>{T.current===q&&w.commit(O.value)})}else w.commit(ee)}}},v,j=>w.getValidationProps(_,j)],stateAttributesMapping:we})});var At=d(N(),1);var wa=d(F(),1),_a=function(t){let{children:n}=t,{validityData:r,invalid:o}=se(!1),i=At.useMemo(()=>Ge(r,o),[r,o]),a=i.state.valid===!1,{transitionStatus:s}=ot(a),c=At.useMemo(()=>({...i,validity:i.state,transitionStatus:s}),[i,s]);return(0,wa.jsx)(At.Fragment,{children:n(c)})};var Tn=d(N(),1);var Tr=d(F(),1),xa=Tn.forwardRef(function(t,n){let{render:r,className:o,style:i,disabled:a=!1,...s}=t,{state:c,disabled:p}=se(!1),l=p||a,b={...c,disabled:l},y=Tn.useMemo(()=>({disabled:l}),[l]),v=Z("div",t,{ref:n,state:b,props:s,stateAttributesMapping:we});return(0,Tr.jsx)(Sn,{children:(0,Tr.jsx)(kr.Provider,{value:y,children:v})})});var Ra=d(N(),1);var ka=d(F(),1),Ir=Ra.forwardRef(function(t,n){return(0,ka.jsx)(ce.Control,{ref:n,...t})});var Ca=d(N(),1);var Ye=d(N(),1);var Pt="data-composite-item-active";function Sa(e){let{loopFocus:t=!0,orientation:n="both",grid:r,onLoop:o,direction:i,highlightedIndex:a,onHighlightedIndexChange:s,rootRef:c,enableHomeAndEndKeys:p=!1,stopEventPropagation:l,disabledIndices:b,modifierKeys:y=Ie}=e,[v,h]=Ye.useState(0),x=r!=null,R=Ye.useRef(null),k=De(R,c),g=Ye.useRef([]),A=Ye.useRef(!1),f=Ye.useRef(null),u=a??v,w=P((m,E=!1)=>{if(f.current=g.current[m]??null,(s??h)(m),E){let U=g.current[m];hr(R.current,U,i,n)}}),S=P(m=>{if(m.size===0)return;if(A.current){let $=g.current,V=$.indexOf(f.current);if(V===-1){let M=$[u];!M||We($,u,b)?w(El($,b)):f.current=M}else V!==u&&w(V);return}A.current=!0;let E=Array.from(m.keys()),U=E.find($=>$?.hasAttribute(Pt))??null,X=U?m.get(U)?.index??-1:-1;if(X!==-1)w(X);else if(We(E,u,b)){let $=He(E,{disabledIndices:b});Tt(E,$)||w($)}hr(R.current,U,i,n)});z(()=>{if(b==null||a!=null||!A.current)return;let m=g.current;if(We(m,u,b)){let E=He(m,{disabledIndices:b});Tt(m,E)||w(E)}},[b,a,u,g,w]);let C=P((m,E,U)=>o?o(m,E,U,g):U),T=P(m=>{let E=m.key===mn||m.key===bn;if(!Di.has(m.key)||!p&&E||Nl(m,y)||!R.current)return;let X=i==="rtl",$=X?pn:fn,V=X?fn:pn,M=n==="vertical"?un:$,W=n==="vertical"?ln:V,K=dt(m.nativeEvent);if(K!=null&&gr(K)&&!da(K)){let O=K.selectionStart,q=K.selectionEnd,G=K.value;if(O==null||m.shiftKey||O!==q||m.key!==W&&O<G.length||m.key!==M&&O>0)return}let B=u,Y=fr(g,b),j=mr(g,b);r!=null&&(B=r({disabledIndices:b,elementsRef:g,event:m,highlightedIndex:u,loopFocus:t,maxIndex:j,minIndex:Y,onLoop:C,orientation:n,rtl:X}));let ee=n!=="vertical"&&m.key===$||n!=="horizontal"&&m.key===un,I=n!=="vertical"&&m.key===V||n!=="horizontal"&&m.key===ln;p&&(m.key===mn?B=Y:m.key===bn&&(B=j)),B===u&&(ee||I)&&(t&&B===j&&ee?(B=Y,o&&(B=o(m,u,B,g))):t&&B===Y&&I?(B=j,o&&(B=o(m,u,B,g))):B=He(g.current,{startingIndex:B,decrement:I,disabledIndices:b})),B!==u&&!Tt(g.current,B)&&(l&&m.stopPropagation(),(x||E||ee||I)&&m.preventDefault(),w(B,!0),queueMicrotask(()=>{g.current[B]?.focus()}))});return{props:{ref:k,onFocus(m){let E=R.current,U=dt(m.nativeEvent);!E||U==null||!gr(U)||U.setSelectionRange(0,U.value.length)},onKeyDown:T},highlightedIndex:u,onHighlightedIndexChange:w,elementsRef:g,onMapChange:S,relayKeyboardEvent:T}}function El(e,t){let n=-1;for(let r=0;r<e.length;r+=1){let o=e[r];if(!(!o||We(e,r,t))){if(o.hasAttribute(Pt))return r;n===-1&&(n=r)}}return Math.max(n,0)}function Nl(e,t){for(let n of Bi)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var Ar=d(F(),1);function Ea(e){let{render:t,className:n,style:r,refs:o=Ie,props:i=Ie,state:a=pe,stateAttributesMapping:s,highlightedIndex:c,onHighlightedIndexChange:p,orientation:l,grid:b,loopFocus:y,onLoop:v,enableHomeAndEndKeys:h,onMapChange:x,stopEventPropagation:R=!0,rootRef:k,disabledIndices:g,modifierKeys:A,highlightItemOnHover:f=!1,tag:u="div",...w}=e,S=xr(),{props:C,highlightedIndex:T,onHighlightedIndexChange:_,elementsRef:m,onMapChange:E,relayKeyboardEvent:U}=Sa({grid:b,loopFocus:y,onLoop:v,orientation:l,highlightedIndex:c,onHighlightedIndexChange:p,rootRef:k,stopEventPropagation:R,enableHomeAndEndKeys:h,direction:S,disabledIndices:g,modifierKeys:A}),X=Z(u,e,{state:a,ref:o,props:[C,...i,w],stateAttributesMapping:s}),$=Ca.useMemo(()=>({highlightedIndex:T,onHighlightedIndexChange:_,highlightItemOnHover:f,relayKeyboardEvent:U}),[T,_,f,U]);return(0,Ar.jsx)(sr.Provider,{value:$,children:(0,Ar.jsx)(Qt,{elementsRef:m,onMapChange:V=>{x?.(V),E(V)},children:X})})}var In=d(N(),1),Na=d(ji(),1);var Tl=()=>()=>{},Il=()=>!0,Al=()=>!1;function Pl(){return(0,Na.useSyncExternalStore)(Tl,Il,Al)}function Ol(){let[e,t]=In.useState(!1);return In.useEffect(()=>{t(!0)},[]),e}var Ll=nt(18)?Pl:Ol;function Pr(){return!Ll()}var Jh=d(N(),1);var Ta=d(F(),1);function Ia(e){let{script:t}=e,{nonce:n}=ca();return Pr()?(0,Ta.jsx)("script",{nonce:n,dangerouslySetInnerHTML:{__html:t},suppressHydrationWarning:!0}):null}var ke={};tt(ke,{Indicator:()=>Ga,List:()=>Xa,Panel:()=>Ja,Root:()=>La,Tab:()=>Ma});var ne=d(N(),1);var An=d(N(),1),Or=An.createContext(void 0);function Fe(){let e=An.useContext(Or);if(e===void 0)throw new Error(Se(64));return e}var Aa="data-activation-direction";var Ne={tabActivationDirection:e=>({[Aa]:e})};var Lr=d(F(),1),La=ne.forwardRef(function(t,n){let{className:r,defaultValue:o=0,onValueChange:i,orientation:a="horizontal",render:s,value:c,style:p,...l}=t,b=t.defaultValue!==void 0,y=ne.useRef([]),[v,h]=ne.useState(()=>new Map),[x,R]=xi({controlled:c,default:o,name:"Tabs",state:"value"}),k=c!==void 0,[g,A]=ne.useState(()=>new Map),f=ne.useRef(void 0),u=ne.useCallback(H=>Mr(g,H),[g]),[w,S]=ne.useState(()=>({previousValue:x,tabActivationDirection:"none"})),{previousValue:C,tabActivationDirection:T}=w,_=T,m=!1;C!==x&&(_=Oa(C,x,a,g),m=C!=null&&x!=null&&u(x)==null);let E=m?C:x,U=C!==E||T!==_;z(()=>{U&&S({previousValue:E,tabActivationDirection:_})},[E,U,_]);let X=P((H,re)=>{let ge=Oa(x,H,a,g);re.activationDirection=ge,i?.(H,re),!re.isCanceled&&R(()=>H)}),$=P((H,re)=>{i?.(H,it(re,void 0,void 0,{activationDirection:"none"}))}),V=P((H,re)=>(h(ge=>{let me=new Map(ge);return me.set(H,re),me}),()=>{h(ge=>{if(ge.get(H)!==re)return ge;let me=new Map(ge);return me.delete(H),me})})),M=ne.useCallback(H=>v.get(H),[v]),W=ne.useCallback(H=>{for(let re of g.values())if(H===re.value)return re.id},[g]),K=ne.useMemo(()=>({getTabElementBySelectedValue:u,getTabIdByPanelValue:W,getTabPanelIdByValue:M,onValueChange:X,orientation:a,registerMountedTabPanel:V,setTabMap:A,tabActivationDirection:_,value:x}),[u,W,M,X,a,V,A,_,x]),B=ne.useMemo(()=>{for(let H of g.values())if(H.value===x)return H},[g,x]),Y=ne.useMemo(()=>{for(let H of g.values())if(!H.disabled)return H.value},[g]),j=ne.useRef(!b),ee=ne.useRef(o),I=ne.useRef(b),O=ne.useRef(!1);z(()=>{if(k)return;function H(_e,Le){R(()=>_e),S({previousValue:_e,tabActivationDirection:"none"}),$(_e,Le),j.current=!1}if(g.size===0){O.current&&x!==null&&!f.current?.isConnected&&H(null,he.missing);return}O.current=!0,f.current=g.keys().next().value;let re=B?.disabled,ge=B==null&&x!==null;if(!re&&x===ee.current&&(I.current=!1),I.current&&re&&x===ee.current)return;let me=j.current;if(re||ge){let _e=Y??null;if(x===_e){j.current=!1;return}let Le=he.missing;me?Le=he.initial:re&&(Le=he.disabled),H(_e,Le);return}me&&B!=null&&($(x,he.initial),j.current=!1)},[Y,k,$,B,R,g,x]);let G=Z("div",t,{state:{orientation:a,tabActivationDirection:_},ref:n,props:l,stateAttributesMapping:Ne});return(0,Lr.jsx)(Or.Provider,{value:K,children:(0,Lr.jsx)(Qt,{elementsRef:y,children:G})})});function Mr(e,t){for(let[n,r]of e.entries())if(t===r.value)return n;return null}function Oa(e,t,n,r){if(e==null||t==null)return"none";let[o,i,a]=n==="horizontal"?["left","left","right"]:["top","up","down"],s=Mr(r,e),c=Mr(r,t);if(s==null||c==null)return s!==c&&(typeof e=="number"||typeof e=="string")&&typeof e==typeof t?t>e?a:i:"none";let p=s.getBoundingClientRect()[o],l=c.getBoundingClientRect()[o];return l<p?i:l>p?a:"none"}var Oe=d(N(),1);var Pn=d(N(),1),zr=Pn.createContext(void 0);function On(){let e=Pn.useContext(zr);if(e===void 0)throw new Error(Se(65));return e}var Ma=Oe.forwardRef(function(t,n){let{className:r,disabled:o=!1,render:i,value:a,id:s,nativeButton:c=!0,style:p,...l}=t,{value:b,getTabPanelIdByValue:y,onValueChange:v,orientation:h,tabActivationDirection:x}=Fe(),{activateOnFocus:R,registerTabResizeObserverElement:k,tabsListElement:g}=On(),{highlightedIndex:A,onHighlightedIndexChange:f}=at(),u=fe(s),w=Oe.useMemo(()=>({disabled:o,id:u,value:a}),[o,u,a]),{compositeProps:S,compositeRef:C,index:T}=ia({metadata:w}),_=a===b,m=Oe.useRef(!1),E=Oe.useRef(null),U=P(O=>{E.current?.(),E.current=O?k(O):null});z(()=>{if(m.current){m.current=!1;return}if(!(_&&T>-1&&A!==T))return;let O=g;if(O!=null){let q=cr(Et(O));if(q&&lr(O,q))return}o||f(T)},[_,T,A,f,o,g]);let{getButtonProps:X,buttonRef:$}=Nt({disabled:o,native:c,focusableWhenDisabled:!0}),V=y(a),M=Oe.useRef(!1),W=Oe.useRef(!1);function K(O){v(a,it(he.none,O.nativeEvent,void 0,{activationDirection:"none"}))}function B(O){_||o||K(O)}function Y(O){_||o||R&&(!M.current||W.current)&&K(O)}function j(O){if(_||o)return;M.current=!0,W.current=O.button===0;let q=Et(O.currentTarget);function G(){M.current=!1,W.current=!1,q.removeEventListener("pointerup",G),q.removeEventListener("pointercancel",G)}q.addEventListener("pointerup",G),q.addEventListener("pointercancel",G)}return Z("button",t,{state:{disabled:o,active:_,orientation:h,tabActivationDirection:x},ref:[n,$,C,U],props:[S,{role:"tab","aria-controls":V,"aria-selected":_,id:u,onClick:B,onFocus:Y,onPointerDown:j,[Pt]:_?"":void 0,onKeyDownCapture(){m.current=!0}},l,X],stateAttributesMapping:Ne})});var lt=d(N(),1);var za="--active-tab-left",Fa="--active-tab-right",ja="--active-tab-top",Va="--active-tab-bottom",Da="--active-tab-width",Ba="--active-tab-height";var Ln=d(F(),1),$a,Ml={...Ne,activeTabPosition:()=>null,activeTabSize:()=>null},Ha=2,Ga=lt.forwardRef(function(t,n){let{className:r,render:o,renderBeforeHydration:i=!1,style:a,...s}=t,{getTabElementBySelectedValue:c,orientation:p,tabActivationDirection:l,value:b}=Fe(),{tabsListElement:y,registerIndicatorUpdateListener:v}=On(),h=tn();lt.useEffect(()=>v(h),[v,h]);let x=0,R=0,k=0,g=0,A=0,f=0,u=!1;if(b!=null&&y!=null){let E=c(b);if(E!=null){u=!0;let{width:U,height:X}=Er(E),{width:$,height:V}=Er(y),M=E.getBoundingClientRect(),W=y.getBoundingClientRect(),K=$>0?W.width/$:1,B=V>0?W.height/V:1,Y=zl(E,y);x=Y.left,k=Y.top;let j=(M.left-W.left)/K+y.scrollLeft-y.clientLeft,ee=(M.top-W.top)/B+y.scrollTop-y.clientTop,I=Fl(E);Math.abs(j-I.x-x)<=Ha&&Math.abs(ee-I.y-k)<=Ha&&(x=j,k=ee),A=U,f=X,R=y.scrollWidth-x-A,g=y.scrollHeight-k-f}}let w=u?{left:x,right:R,top:k,bottom:g}:null,S=u?{width:A,height:f}:null,C=u?{[za]:`${x}px`,[Fa]:`${R}px`,[ja]:`${k}px`,[Va]:`${g}px`,[Da]:`${A}px`,[Ba]:`${f}px`}:void 0,T=u&&A>0&&f>0,m=Z("span",t,{state:{orientation:p,activeTabPosition:w,activeTabSize:S,tabActivationDirection:l},ref:n,props:[{role:"presentation",style:C,hidden:!T},s,{suppressHydrationWarning:!0}],stateAttributesMapping:Ml});return b==null?null:(0,Ln.jsxs)(lt.Fragment,{children:[m,i&&($a||($a=(0,Ln.jsx)(Ia,{script:""})))]})});function zl(e,t){let n=Wa(e),r=Wa(t),o=n.left-r.left-t.clientLeft,i=n.top-r.top-t.clientTop,a=ar(e);for(;ye(a)&&a!==t&&!Pi(a);)o-=a.scrollLeft,i-=a.scrollTop,a=ar(a);return{left:o,top:i}}function Wa(e){let t=0,n=0,r=e;for(;r!=null;){t+=r.offsetLeft,n+=r.offsetTop;let o=r.offsetParent;o!=null&&(t+=o.clientLeft,n+=o.clientTop),r=o}return{left:t,top:n}}function Fl(e){let t=ve(e).getComputedStyle(e),{x:n,y:r}=la(e,t),o=n,i=r,{translate:a}=t;if(a&&a!=="none"){let s=a.split(" ");o+=Ka(s[0],e.offsetWidth),i+=Ka(s[1],e.offsetHeight)}return{x:o,y:i}}function Ka(e,t){if(!e)return 0;let n=parseFloat(e);return Number.isFinite(n)?e.endsWith("%")?n/100*t:n:0}var Mn=d(N(),1);var qa="data-index";var Hv=rt.startingStyle,Wv=rt.endingStyle;var jl={...Ne,...Jt},Ja=Mn.forwardRef(function(t,n){let{className:r,value:o,render:i,keepMounted:a=!1,style:s,...c}=t,{value:p,getTabIdByPanelValue:l,orientation:b,tabActivationDirection:y,registerMountedTabPanel:v}=Fe(),h=fe(),{ref:x,index:R}=rn(),k=o===p,{mounted:g,transitionStatus:A,setMounted:f}=ot(k),u=!g,w=l(o),S={hidden:u,orientation:b,tabActivationDirection:y,transitionStatus:A},C=Mn.useRef(null),T=Z("div",t,{state:S,ref:[n,x,C],props:[{"aria-labelledby":w,hidden:u,id:h,role:"tabpanel",tabIndex:k?0:-1,inert:Ui(!k),[qa]:R},c],stateAttributesMapping:jl});return Yt({open:k,ref:C,onComplete(){k||f(!1)}}),z(()=>{if(!(h==null||u&&!a))return v(o,h)},[u,a,o,h,v]),a||g?T:null});var Re=d(N(),1);var Fr=d(F(),1),Xa=Re.forwardRef(function(t,n){let{activateOnFocus:r=!1,className:o,loopFocus:i=!0,render:a,style:s,...c}=t,{orientation:p,setTabMap:l,tabActivationDirection:b}=Fe(),[y,v]=Re.useState(0),[h,x]=Re.useState(null),R=Re.useRef(new Set),k=Re.useRef(new Set),g=Re.useRef(null);z(()=>{if(typeof ResizeObserver>"u")return;let C=new ResizeObserver(()=>{R.current.forEach(T=>{T()})});return g.current=C,h&&C.observe(h),k.current.forEach(T=>{C.observe(T)}),()=>{C.disconnect(),g.current=null}},[h]);let A=P(C=>(R.current.add(C),()=>{R.current.delete(C)})),f=P(C=>(k.current.add(C),g.current?.observe(C),()=>{k.current.delete(C),g.current?.unobserve(C)})),u={orientation:p,tabActivationDirection:b},w={"aria-orientation":p==="vertical"?"vertical":void 0,role:"tablist"},S=Re.useMemo(()=>({activateOnFocus:r,registerIndicatorUpdateListener:A,registerTabResizeObserverElement:f,tabsListElement:h}),[r,A,f,h]);return(0,Fr.jsx)(zr.Provider,{value:S,children:(0,Fr.jsx)(Ea,{render:a,className:o,style:s,state:u,refs:[n,x],props:[w,c],stateAttributesMapping:Ne,highlightedIndex:y,enableHomeAndEndKeys:!0,loopFocus:i,orientation:p,onHighlightedIndexChange:v,onMapChange:l,disabledIndices:Ie})})});function ut(e){return Z(e.defaultTagName??"div",e,e)}var zn=d(Q(),1),rs=d(pt(),1);import{speak as Ul}from"@wordpress/a11y";var ts=d(Q(),1),jr=d(F(),1),Vr="data-wp-hash";function Dr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dl(document)),e.__wpStyleRuntime}function Vl(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Vr}]`))if(n.getAttribute(Vr)===t)return!0;return!1}function ns(e,t,n){if(!e.head)return;let r=Dr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Vl(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Vr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Dl(e){let t=Dr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ns(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Bl(e,t){let n=Dr();n.styles.set(e,t);for(let r of n.documents.keys())ns(r,e,t)}typeof process>"u",Bl("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var es={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"},Lt=(0,ts.forwardRef)(function({className:t,color:n,style:r,...o},i){return(0,jr.jsx)("svg",{className:J(es.spinner,t),style:n===void 0?r:{...r,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...o,ref:i,children:(0,jr.jsx)("path",{className:es.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var Fn=d(F(),1),Br="data-wp-hash";function Ur(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hl(document)),e.__wpStyleRuntime}function $l(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Br}]`))if(n.getAttribute(Br)===t)return!0;return!1}function os(e,t,n){if(!e.head)return;let r=Ur(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if($l(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Br,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Hl(e){let t=Ur();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)os(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jn(e,t){let n=Ur();n.styles.set(e,t);for(let r of n.documents.keys())os(r,e,t)}typeof process>"u",jn("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var ft={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};typeof process>"u",jn("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var Wl={"box-sizing":"ccc29f9575c4c758__box-sizing"};typeof process>"u",jn("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Kl={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};typeof process>"u",jn("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Gl={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"},is=(0,zn.forwardRef)(function({tone:t="brand",variant:n="solid",size:r="default",className:o,focusableWhenDisabled:i=!0,disabled:a,loading:s,loadingAnnouncement:c=(0,rs.__)("Loading"),children:p,...l},b){let y=J(Gl.button,Wl["box-sizing"],Kl["outset-ring--focus-except-active"],n!=="unstyled"&&ft.button,ft[`is-${t}`],ft[`is-${n}`],ft[`is-${r}`],s&&ft["is-loading"],o);return(0,zn.useEffect)(()=>{s&&c&&Ul(c)},[s,c]),(0,Fn.jsxs)(Rr,{ref:b,className:y,focusableWhenDisabled:i,disabled:a??s,...l,children:[p,s&&n!=="unstyled"&&(0,Fn.jsx)(Lt,{className:ft.spinner})]})});var us=d(Q(),1);var ds=d(Q(),1),cs=d(ss(),1),ls=d(F(),1),$r=(0,ds.forwardRef)(function({icon:t,size:n=24,style:r,...o},i){let a=t.props.style||r?{...t.props.style,...r}:void 0;return(0,ls.jsx)(cs.SVG,{ref:i,...t.props,...o,...a?{style:a}:{},width:n,height:n})});var ps=d(F(),1),Hr="data-wp-hash";function Wr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yl(document)),e.__wpStyleRuntime}function ql(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Hr}]`))if(n.getAttribute(Hr)===t)return!0;return!1}function fs(e,t,n){if(!e.head)return;let r=Wr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(ql(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Hr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Yl(e){let t=Wr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)fs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Jl(e,t){let n=Wr();n.styles.set(e,t);for(let r of n.documents.keys())fs(r,e,t)}typeof process>"u",Jl("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var Xl={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"},Kr=(0,us.forwardRef)(function({className:t,icon:n,...r},o){return(0,ps.jsx)($r,{ref:o,icon:n,className:J(Xl.icon,t),size:24,...r})});Kr.displayName="Button.Icon";var Vn=Object.assign(is,{Icon:Kr});var ms=d(Q(),1),Gr="data-wp-hash";function qr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ql(document)),e.__wpStyleRuntime}function Zl(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Gr}]`))if(n.getAttribute(Gr)===t)return!0;return!1}function bs(e,t,n){if(!e.head)return;let r=qr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Zl(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Gr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Ql(e){let t=qr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)bs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function eu(e,t){let n=qr();n.styles.set(e,t);for(let r of n.documents.keys())bs(r,e,t)}typeof process>"u",eu("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var tu={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"},Mt=(0,ms.forwardRef)(function({render:t,...n},r){return ut({render:t,ref:r,props:be({className:tu["visually-hidden"]},n,{"data-visually-hidden":""})})});var gs=d(pt(),1),hs=d(F(),1);function vs({children:e}){return(0,hs.jsx)(xn,{direction:(0,gs.isRTL)()?"rtl":"ltr",children:e})}var ys=d(Q(),1),Yr="data-wp-hash";function Jr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ru(document)),e.__wpStyleRuntime}function nu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Yr}]`))if(n.getAttribute(Yr)===t)return!0;return!1}function ws(e,t,n){if(!e.head)return;let r=Jr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(nu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Yr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function ru(e){let t=Jr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ws(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ou(e,t){let n=Jr();n.styles.set(e,t);for(let r of n.documents.keys())ws(r,e,t)}typeof process>"u",ou("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var iu={stack:"_8e8e79c1a2eec43b__stack"},au={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Xr=(0,ys.forwardRef)(function({direction:t,gap:n,align:r,justify:o,wrap:i,render:a,...s},c){let p={gap:n&&au[n],alignItems:r,justifyContent:o,flexDirection:t,flexWrap:i};return ut({render:a,ref:c,props:be(s,{style:p,className:iu.stack})})});var _s=d(Ot(),1),Je=d(Q(),1);function xs(e){let t=(0,_s.useEvent)(e),n=(0,Je.useRef)(null),r=(0,Je.useRef)(!1),o=(0,Je.useCallback)(()=>{r.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Je.useEffect)(()=>(r.current=!1,()=>{r.current=!0,n.current&&clearTimeout(n.current)}),[]),o}var Ze={};tt(Ze,{List:()=>Cs,Panel:()=>Ls,Root:()=>zs,Tab:()=>Vs});var Xe=d(Q(),1);var ks=d(Ot(),1),Dn=d(F(),1),Zr="data-wp-hash";function Qr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&du(document)),e.__wpStyleRuntime}function su(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Zr}]`))if(n.getAttribute(Zr)===t)return!0;return!1}function Ss(e,t,n){if(!e.head)return;let r=Qr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(su(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Zr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function du(e){let t=Qr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Ss(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cu(e,t){let n=Qr();n.styles.set(e,t);for(let r of n.documents.keys())Ss(r,e,t)}typeof process>"u",cu("4fe0235857",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.b52027e89577c425__tablist{--direction-start:left;--direction-end:right;align-items:stretch;display:flex;overflow-inline:auto;overscroll-behavior-inline:none}.b52027e89577c425__tablist:dir(rtl){--direction-start:right;--direction-end:left}.b52027e89577c425__tablist{position:relative}.b52027e89577c425__tablist[data-orientation=horizontal]{--fade-width:4rem;--fade-gradient-base:transparent 0%,#000 var(--fade-width);--fade-gradient-composed:var(--fade-gradient-base),#000 60%,transparent 50%;max-width:100%;min-width:0;width:fit-content}.b52027e89577c425__tablist[data-orientation=horizontal]:not(._1b2afd5d8b4e4d3b__is-scrolling){overflow:visible}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first{mask-image:linear-gradient(to var(--direction-end),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to var(--direction-start),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first.de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to right,var(--fade-gradient-composed)),linear-gradient(to left,var(--fade-gradient-composed))}.b52027e89577c425__tablist[data-orientation=horizontal]._4f86bd1583b4d616__is-minimal-variant{gap:1rem}.b52027e89577c425__tablist[data-orientation=vertical]{flex-direction:column}@media not (prefers-reduced-motion){.fc69e98ce4a79364__indicator{transition-duration:.2s;transition-property:translate,width,height;transition-timing-function:ease-out}}.fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);pointer-events:none;position:absolute;z-index:1}@media not (forced-colors:active){.b52027e89577c425__tablist:has(>._0bf827d56aedad87__tab[aria-selected=true]:not([data-disabled]):focus-visible) .fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}}@media (forced-colors:active){.fc69e98ce4a79364__indicator{background-color:CanvasText}}.fc69e98ce4a79364__indicator[data-orientation=horizontal]{bottom:0;height:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));left:0;translate:var(--active-tab-left) 0;width:var(--active-tab-width)}.fc69e98ce4a79364__indicator[data-orientation=vertical]{height:max(0px,var(--active-tab-height) - 2 * var(--wpds-dimension-padding-md,12px));inset-inline-start:0;top:var(--wpds-dimension-padding-md,12px);translate:0 var(--active-tab-top);width:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._0bf827d56aedad87__tab{align-items:center;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);cursor:var(--wpds-cursor-control,pointer);display:flex;flex:1 0 auto;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);font-weight:400;line-height:1.2;outline:none;padding:0;position:relative;white-space:nowrap;z-index:1}._0bf827d56aedad87__tab:is([aria-selected=true],[data-disabled]){cursor:default}._0bf827d56aedad87__tab[data-disabled]{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){._0bf827d56aedad87__tab[data-disabled]{color:GrayText}}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible){color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible):after{background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);box-shadow:0 0 0 var(--_wp-ui-tabs-background-overhang,0) var(--wpds-color-background-interactive-neutral-weak-active,#ececec);opacity:1}._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{border-radius:var(--wpds-border-radius-sm,2px);opacity:0;pointer-events:none;position:absolute;z-index:-1}@media not (prefers-reduced-motion){._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{transition:opacity .1s linear}}._0bf827d56aedad87__tab:focus-visible:after,._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:before{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));opacity:1;outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));outline-offset:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*-1)}[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-inset:calc((48px - var(--wpds-dimension-size-md, 32px))/2);height:48px;padding-inline:var(--wpds-dimension-padding-lg,16px);scroll-margin:24px}[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{content:"";inset:var(--_wp-ui-tabs-background-inset)}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-overhang:var(--wpds-dimension-padding-xs,4px);padding-inline:0}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{border-radius:0;clip-path:inset(calc(var(--_wp-ui-tabs-background-overhang)*-1) round var(--wpds-border-radius-sm,2px));inset-block:calc(var(--_wp-ui-tabs-background-inset) + var(--_wp-ui-tabs-background-overhang));inset-inline:0;outline-offset:calc(var(--_wp-ui-tabs-background-overhang) - var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)))}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring):after{outline:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:not(:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring)):after{border-radius:max(0px,var(--wpds-border-radius-sm,2px) - var(--_wp-ui-tabs-background-overhang))}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:before{content:"";inset-block:var(--_wp-ui-tabs-background-inset);inset-inline:0;z-index:0}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:after{outline:none}[data-orientation=vertical] ._0bf827d56aedad87__tab{min-height:var(--wpds-dimension-size-lg,40px);padding:var(--wpds-dimension-padding-md,12px)}[data-orientation=vertical] ._0bf827d56aedad87__tab:after{content:"";inset:0}._3c4c6485a7535e47__focus-ring{display:none;pointer-events:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring{container-type:size;display:block;height:calc(100% - var(--_wp-ui-tabs-background-inset)*2);inset-inline-start:0;overflow:visible;position:absolute;top:var(--_wp-ui-tabs-background-inset);width:100%}._3c4c6485a7535e47__focus-ring rect{x:calc(var(--_wp-ui-tabs-background-overhang)*-1);rx:min(var(--wpds-border-radius-sm,2px),50cqh,50% + var(--_wp-ui-tabs-background-overhang));fill:none;stroke:var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));stroke-width:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*2);clip-path:inset(0 round var(--wpds-border-radius-sm,2px)) fill-box;height:100%;width:calc(100% + var(--_wp-ui-tabs-background-overhang)*2)}@media (forced-colors:active){._3c4c6485a7535e47__focus-ring rect{stroke:CanvasText}}._2b6f6b5f5f47c669__tab-children{align-items:center;display:flex;flex-grow:1}[data-orientation=horizontal] ._2b6f6b5f5f47c669__tab-children{justify-content:center}[data-orientation=vertical] ._2b6f6b5f5f47c669__tab-children{justify-content:start}}}._0bf827d56aedad87__tab ._3c4c6485a7535e47__focus-ring{all:revert-layer}');var mt={tablist:"b52027e89577c425__tablist","is-scrolling":"_1b2afd5d8b4e4d3b__is-scrolling","is-overflowing-first":"a748791d2476b882__is-overflowing-first","is-overflowing-last":"de9499c98abfeaf8__is-overflowing-last","is-minimal-variant":"_4f86bd1583b4d616__is-minimal-variant",indicator:"fc69e98ce4a79364__indicator",tab:"_0bf827d56aedad87__tab","tab-children":"_2b6f6b5f5f47c669__tab-children","focus-ring":"_3c4c6485a7535e47__focus-ring"},Rs=1,Cs=(0,Xe.forwardRef)(function({children:t,variant:n="default",className:r,activateOnFocus:o,...i},a){let[s,c]=(0,Xe.useState)(null),[p,l]=(0,Xe.useState)({first:!1,last:!1,isScrolling:!1});(0,Xe.useEffect)(()=>{if(!s)return;let y=()=>{let{scrollWidth:g,clientWidth:A,scrollLeft:f}=s,u=Math.max(g-A,0),w=(s.dir||(typeof window<"u"?window.getComputedStyle(s).direction:"ltr"))==="rtl"&&f<0?-f:f,S={first:w>Rs,last:w<u-Rs,isScrolling:g>A};l(C=>C.first===S.first&&C.last===S.last&&C.isScrolling===S.isScrolling?C:S)},v=new ResizeObserver(y),h=()=>{v.disconnect(),v.observe(s),s.querySelectorAll('[role="tab"]').forEach(g=>v.observe(g))},x=new MutationObserver(h);x.observe(s,{childList:!0,subtree:!0});let R=!1,k=()=>{R||(requestAnimationFrame(()=>{y(),R=!1}),R=!0)};return s.addEventListener("scroll",k,{passive:!0}),h(),y(),()=>{s.removeEventListener("scroll",k),v.disconnect(),x.disconnect()}},[s]);let b=(0,ks.useMergeRefs)([a,y=>c(y)]);return(0,Dn.jsxs)(ke.List,{ref:b,activateOnFocus:o,"data-select-on-move":o?"true":"false",className:J(mt.tablist,p.isScrolling&&mt["is-scrolling"],p.first&&mt["is-overflowing-first"],p.last&&mt["is-overflowing-last"],mt[`is-${n}-variant`],r),...i,tabIndex:i.tabIndex??(p.isScrolling?-1:void 0),children:[t,(0,Dn.jsx)(ke.Indicator,{className:mt.indicator})]})});var Is=d(Q(),1);var le=d(Q(),1);var zt=d(F(),1),Bn=!1,eo=Bn?(0,le.createContext)(null):null;function lu(){let e=(0,le.useContext)(eo);(0,le.useEffect)(()=>{if(e)return e.registerTab()},[e])}function uu(){}var Es=Bn?lu:uu;function pu(){let e=(0,le.useContext)(eo);(0,le.useEffect)(()=>{if(e)return e.registerPanel()},[e])}function fu(){}var Ns=Bn?pu:fu;function mu({children:e}){let t=(0,le.useRef)(0),n=(0,le.useRef)(0),r=xs(()=>{let s=t.current,c=n.current;if(s!==c)throw new Error(`Tabs: Tab/Panel count mismatch (${s} Tabs, ${c} Panels). Each Tab must be associated with exactly one Panel. Mismatched or missing associations can break screen reader navigation and violate WAI-ARIA Tabs pattern requirements.`)}),o=(0,le.useCallback)(()=>(t.current+=1,r(),()=>{t.current-=1,r()}),[r]),i=(0,le.useCallback)(()=>(n.current+=1,r(),()=>{n.current-=1,r()}),[r]),a=(0,le.useMemo)(()=>({registerTab:o,registerPanel:i}),[o,i]);return(0,zt.jsx)(eo.Provider,{value:a,children:e})}function bu({children:e}){return(0,zt.jsx)(zt.Fragment,{children:e})}var Ts=Bn?mu:bu;var As=d(F(),1),to="data-wp-hash";function no(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hu(document)),e.__wpStyleRuntime}function gu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${to}]`))if(n.getAttribute(to)===t)return!0;return!1}function Ps(e,t,n){if(!e.head)return;let r=no(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(gu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(to,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function hu(e){let t=no();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Ps(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Os(e,t){let n=no();n.styles.set(e,t);for(let r of n.documents.keys())Ps(r,e,t)}typeof process>"u",Os("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var vu={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"};typeof process>"u",Os("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var yu={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"},Ls=(0,Is.forwardRef)(function({className:t,...n},r){return Ns(),(0,As.jsx)(ke.Panel,{ref:r,className:J(vu.div,yu["outset-ring--focus-visible"],t),...n})});var Ms=d(Q(),1);var Un=d(F(),1),zs=(0,Ms.forwardRef)(function({...t},n){return(0,Un.jsx)(vs,{children:(0,Un.jsx)(Ts,{children:(0,Un.jsx)(ke.Root,{ref:n,...t})})})});var Fs=d(Q(),1);var bt=d(F(),1),oo="data-wp-hash";function io(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_u(document)),e.__wpStyleRuntime}function wu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${oo}]`))if(n.getAttribute(oo)===t)return!0;return!1}function js(e,t,n){if(!e.head)return;let r=io(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(wu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(oo,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function _u(e){let t=io();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)js(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xu(e,t){let n=io();n.styles.set(e,t);for(let r of n.documents.keys())js(r,e,t)}typeof process>"u",xu("4fe0235857",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.b52027e89577c425__tablist{--direction-start:left;--direction-end:right;align-items:stretch;display:flex;overflow-inline:auto;overscroll-behavior-inline:none}.b52027e89577c425__tablist:dir(rtl){--direction-start:right;--direction-end:left}.b52027e89577c425__tablist{position:relative}.b52027e89577c425__tablist[data-orientation=horizontal]{--fade-width:4rem;--fade-gradient-base:transparent 0%,#000 var(--fade-width);--fade-gradient-composed:var(--fade-gradient-base),#000 60%,transparent 50%;max-width:100%;min-width:0;width:fit-content}.b52027e89577c425__tablist[data-orientation=horizontal]:not(._1b2afd5d8b4e4d3b__is-scrolling){overflow:visible}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first{mask-image:linear-gradient(to var(--direction-end),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to var(--direction-start),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first.de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to right,var(--fade-gradient-composed)),linear-gradient(to left,var(--fade-gradient-composed))}.b52027e89577c425__tablist[data-orientation=horizontal]._4f86bd1583b4d616__is-minimal-variant{gap:1rem}.b52027e89577c425__tablist[data-orientation=vertical]{flex-direction:column}@media not (prefers-reduced-motion){.fc69e98ce4a79364__indicator{transition-duration:.2s;transition-property:translate,width,height;transition-timing-function:ease-out}}.fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);pointer-events:none;position:absolute;z-index:1}@media not (forced-colors:active){.b52027e89577c425__tablist:has(>._0bf827d56aedad87__tab[aria-selected=true]:not([data-disabled]):focus-visible) .fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}}@media (forced-colors:active){.fc69e98ce4a79364__indicator{background-color:CanvasText}}.fc69e98ce4a79364__indicator[data-orientation=horizontal]{bottom:0;height:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));left:0;translate:var(--active-tab-left) 0;width:var(--active-tab-width)}.fc69e98ce4a79364__indicator[data-orientation=vertical]{height:max(0px,var(--active-tab-height) - 2 * var(--wpds-dimension-padding-md,12px));inset-inline-start:0;top:var(--wpds-dimension-padding-md,12px);translate:0 var(--active-tab-top);width:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._0bf827d56aedad87__tab{align-items:center;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);cursor:var(--wpds-cursor-control,pointer);display:flex;flex:1 0 auto;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);font-weight:400;line-height:1.2;outline:none;padding:0;position:relative;white-space:nowrap;z-index:1}._0bf827d56aedad87__tab:is([aria-selected=true],[data-disabled]){cursor:default}._0bf827d56aedad87__tab[data-disabled]{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){._0bf827d56aedad87__tab[data-disabled]{color:GrayText}}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible){color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible):after{background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);box-shadow:0 0 0 var(--_wp-ui-tabs-background-overhang,0) var(--wpds-color-background-interactive-neutral-weak-active,#ececec);opacity:1}._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{border-radius:var(--wpds-border-radius-sm,2px);opacity:0;pointer-events:none;position:absolute;z-index:-1}@media not (prefers-reduced-motion){._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{transition:opacity .1s linear}}._0bf827d56aedad87__tab:focus-visible:after,._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:before{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));opacity:1;outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));outline-offset:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*-1)}[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-inset:calc((48px - var(--wpds-dimension-size-md, 32px))/2);height:48px;padding-inline:var(--wpds-dimension-padding-lg,16px);scroll-margin:24px}[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{content:"";inset:var(--_wp-ui-tabs-background-inset)}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-overhang:var(--wpds-dimension-padding-xs,4px);padding-inline:0}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{border-radius:0;clip-path:inset(calc(var(--_wp-ui-tabs-background-overhang)*-1) round var(--wpds-border-radius-sm,2px));inset-block:calc(var(--_wp-ui-tabs-background-inset) + var(--_wp-ui-tabs-background-overhang));inset-inline:0;outline-offset:calc(var(--_wp-ui-tabs-background-overhang) - var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)))}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring):after{outline:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:not(:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring)):after{border-radius:max(0px,var(--wpds-border-radius-sm,2px) - var(--_wp-ui-tabs-background-overhang))}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:before{content:"";inset-block:var(--_wp-ui-tabs-background-inset);inset-inline:0;z-index:0}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:after{outline:none}[data-orientation=vertical] ._0bf827d56aedad87__tab{min-height:var(--wpds-dimension-size-lg,40px);padding:var(--wpds-dimension-padding-md,12px)}[data-orientation=vertical] ._0bf827d56aedad87__tab:after{content:"";inset:0}._3c4c6485a7535e47__focus-ring{display:none;pointer-events:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring{container-type:size;display:block;height:calc(100% - var(--_wp-ui-tabs-background-inset)*2);inset-inline-start:0;overflow:visible;position:absolute;top:var(--_wp-ui-tabs-background-inset);width:100%}._3c4c6485a7535e47__focus-ring rect{x:calc(var(--_wp-ui-tabs-background-overhang)*-1);rx:min(var(--wpds-border-radius-sm,2px),50cqh,50% + var(--_wp-ui-tabs-background-overhang));fill:none;stroke:var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));stroke-width:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*2);clip-path:inset(0 round var(--wpds-border-radius-sm,2px)) fill-box;height:100%;width:calc(100% + var(--_wp-ui-tabs-background-overhang)*2)}@media (forced-colors:active){._3c4c6485a7535e47__focus-ring rect{stroke:CanvasText}}._2b6f6b5f5f47c669__tab-children{align-items:center;display:flex;flex-grow:1}[data-orientation=horizontal] ._2b6f6b5f5f47c669__tab-children{justify-content:center}[data-orientation=vertical] ._2b6f6b5f5f47c669__tab-children{justify-content:start}}}._0bf827d56aedad87__tab ._3c4c6485a7535e47__focus-ring{all:revert-layer}');var ro={tablist:"b52027e89577c425__tablist","is-scrolling":"_1b2afd5d8b4e4d3b__is-scrolling","is-overflowing-first":"a748791d2476b882__is-overflowing-first","is-overflowing-last":"de9499c98abfeaf8__is-overflowing-last","is-minimal-variant":"_4f86bd1583b4d616__is-minimal-variant",indicator:"fc69e98ce4a79364__indicator",tab:"_0bf827d56aedad87__tab","tab-children":"_2b6f6b5f5f47c669__tab-children","focus-ring":"_3c4c6485a7535e47__focus-ring"},Vs=(0,Fs.forwardRef)(function({className:t,children:n,...r},o){return Es(),(0,bt.jsx)(ke.Tab,{ref:o,className:J(ro.tab,t),...r,children:(0,bt.jsxs)("span",{className:ro["tab-children"],children:[n,(0,bt.jsx)("svg",{"aria-hidden":"true",focusable:"false",width:"0",height:"0",className:ro["focus-ring"],children:(0,bt.jsx)("rect",{})})]})})});var Js=d(Ot(),1),Xs=d(Q(),1);var Ft=d(Q(),1),jt=d(F(),1),ao="data-wp-hash";function so(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ku(document)),e.__wpStyleRuntime}function Ru(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ao}]`))if(n.getAttribute(ao)===t)return!0;return!1}function Ds(e,t,n){if(!e.head)return;let r=so(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Ru(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ao,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function ku(e){let t=so();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Ds(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function co(e,t){let n=so();n.styles.set(e,t);for(let r of n.documents.keys())Ds(r,e,t)}typeof process>"u",co("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Su={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"};typeof process>"u",co("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var Cu={"box-sizing":"ccc29f9575c4c758__box-sizing"};typeof process>"u",co("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');var gt={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"},Bs=(0,Ft.forwardRef)(function({className:t,children:n,visuallyDisabled:r,size:o="default",isBorderless:i,prefix:a,suffix:s,...c},p){return(0,jt.jsxs)("div",{ref:p,className:J(Su.div,Cu["box-sizing"],gt["input-layout"],gt[`is-size-${o}`],r&&gt["is-disabled"],i&&gt["is-borderless"],t),...c,children:[Ft.Children.count(a)>0&&(0,jt.jsx)("div",{className:gt["slot-wrapper"],"data-slot-type":"prefix",children:a}),n,Ft.Children.count(s)>0&&(0,jt.jsx)("div",{className:gt["slot-wrapper"],"data-slot-type":"suffix",children:s})]})});var $s=d(Q(),1),Hs=d(F(),1),lo="data-wp-hash";function uo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Nu(document)),e.__wpStyleRuntime}function Eu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${lo}]`))if(n.getAttribute(lo)===t)return!0;return!1}function Ws(e,t,n){if(!e.head)return;let r=uo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Eu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(lo,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Nu(e){let t=uo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Ws(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Tu(e,t){let n=uo();n.styles.set(e,t);for(let r of n.documents.keys())Ws(r,e,t)}typeof process>"u",Tu("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');var Us={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"},po=(0,$s.forwardRef)(function({padding:t="default",className:n,...r},o){return(0,Hs.jsx)("div",{ref:o,className:J(Us["input-layout-slot"],Us[`is-padding-${t}`],n),...r})});po.displayName="InputLayout.Slot";var Ks=Object.assign(Bs,{Slot:po});var ht=d(Q(),1);function Gs(e){return e==null?"":String(e)}function qs(e){let{type:t,value:n,defaultValue:r,"aria-valuetext":o,onValueChange:i}=e,a=t==="number"&&o===void 0,s=a&&n===void 0,c=(0,ht.useRef)(null),[p,l]=(0,ht.useState)(()=>Gs(r));(0,ht.useEffect)(()=>{let v=c.current;if(!s||!v)return;l(v.value);let h=R=>{R.target===v.form&&setTimeout(()=>l(v.value))},{ownerDocument:x}=v;return x.addEventListener("reset",h),()=>x.removeEventListener("reset",h)},[s]);let b=(v,h)=>{s&&l(v),i?.(v,h)},y=s?p:Gs(n);return{ref:c,"aria-valuetext":a?y||void 0:o,onValueChange:b}}var fo=d(F(),1),mo="data-wp-hash";function bo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Au(document)),e.__wpStyleRuntime}function Iu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${mo}]`))if(n.getAttribute(mo)===t)return!0;return!1}function Zs(e,t,n){if(!e.head)return;let r=bo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Iu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(mo,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Au(e){let t=bo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Zs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function go(e,t){let n=bo();n.styles.set(e,t);for(let r of n.documents.keys())Zs(r,e,t)}typeof process>"u",go("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Pu={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"};typeof process>"u",go("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Ou={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};typeof process>"u",go("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");var Ys={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"},$n=(0,Xs.forwardRef)(function({className:t,size:n="default",prefix:r,suffix:o,style:i,"aria-valuetext":a,onValueChange:s,...c},p){let{ref:l,...b}=qs({type:c.type,value:c.value,defaultValue:c.defaultValue,"aria-valuetext":a,onValueChange:s}),y=(0,Js.useMergeRefs)([p,l]);return(0,fo.jsx)(Ks,{className:J(Ys.layout,Ou["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:c.disabled,prefix:r,suffix:o,children:(0,fo.jsx)(Ir,{ref:y,className:J(Pu.input,Ys.input),...b,...c})})});var Qe={};tt(Qe,{Control:()=>wd,Description:()=>fd,Details:()=>hd,Item:()=>od,Label:()=>dd,Root:()=>td,VisualLabel:()=>To});var Qs=d(Q(),1);var vo=d(F(),1),ho="data-wp-hash";function yo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mu(document)),e.__wpStyleRuntime}function Lu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ho}]`))if(n.getAttribute(ho)===t)return!0;return!1}function ed(e,t,n){if(!e.head)return;let r=yo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Lu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ho,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Mu(e){let t=yo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ed(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function zu(e,t){let n=yo();n.styles.set(e,t);for(let r of n.documents.keys())ed(r,e,t)}typeof process>"u",zu("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var Fu={"box-sizing":"ccc29f9575c4c758__box-sizing"},ju=e=>(0,vo.jsx)(Xr,{...e,direction:"column",gap:"sm"}),td=(0,Qs.forwardRef)(function({className:t,render:n=ju,...r},o){return(0,vo.jsx)(ce.Root,{ref:o,className:J(Fu["box-sizing"],t),render:n,...r})});var nd=d(Q(),1),rd=d(F(),1),od=(0,nd.forwardRef)(function(t,n){return(0,rd.jsx)(ce.Item,{ref:n,...t})});var ad=d(Q(),1);var wo=d(F(),1),_o="data-wp-hash";function xo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Du(document)),e.__wpStyleRuntime}function Vu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_o}]`))if(n.getAttribute(_o)===t)return!0;return!1}function sd(e,t,n){if(!e.head)return;let r=xo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Vu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(_o,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Du(e){let t=xo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)sd(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Bu(e,t){let n=xo();n.styles.set(e,t);for(let r of n.documents.keys())sd(r,e,t)}typeof process>"u",Bu("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var id={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"},dd=(0,ad.forwardRef)(function({className:t,hideFromVision:n,variant:r,...o},i){let a=(0,wo.jsx)(ce.Label,{ref:i,className:J(id.label,r&&id[`is-${r}`],t),...o});return n?(0,wo.jsx)(Mt,{render:a}):a});var cd=d(Q(),1),ld=d(F(),1),Ro="data-wp-hash";function ko(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$u(document)),e.__wpStyleRuntime}function Uu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ro}]`))if(n.getAttribute(Ro)===t)return!0;return!1}function ud(e,t,n){if(!e.head)return;let r=ko(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Uu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Ro,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function $u(e){let t=ko();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ud(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function pd(e,t){let n=ko();n.styles.set(e,t);for(let r of n.documents.keys())ud(r,e,t)}typeof process>"u",pd("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Hu={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"};typeof process>"u",pd("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Wu={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"},fd=(0,cd.forwardRef)(function({className:t,...n},r){return(0,ld.jsx)(ce.Description,{ref:r,className:J(Hu.p,Wu.description,t),...n})});var md=d(Q(),1),bd=d(pt(),1);var je=d(F(),1),So="data-wp-hash";function Co(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Gu(document)),e.__wpStyleRuntime}function Ku(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${So}]`))if(n.getAttribute(So)===t)return!0;return!1}function gd(e,t,n){if(!e.head)return;let r=Co(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Ku(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(So,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Gu(e){let t=Co();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)gd(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function qu(e,t){let n=Co();n.styles.set(e,t);for(let r of n.documents.keys())gd(r,e,t)}typeof process>"u",qu("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Yu={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"},hd=(0,md.forwardRef)(function({className:t,...n},r){return(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(Mt,{render:(0,je.jsx)(ce.Description,{}),children:(0,bd.__)("More details follow the field.")}),(0,je.jsx)("div",{ref:r,className:J(Yu.description,t),...n})]})});var vd=d(Q(),1),yd=d(F(),1),wd=(0,vd.forwardRef)(function(t,n){return(0,yd.jsx)(ce.Control,{ref:n,...t})});var xd=d(Q(),1),Eo="data-wp-hash";function No(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xu(document)),e.__wpStyleRuntime}function Ju(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Eo}]`))if(n.getAttribute(Eo)===t)return!0;return!1}function Rd(e,t,n){if(!e.head)return;let r=No(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Ju(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Eo,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Xu(e){let t=No();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Rd(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zu(e,t){let n=No();n.styles.set(e,t);for(let r of n.documents.keys())Rd(r,e,t)}typeof process>"u",Zu("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var _d={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"},To=(0,xd.forwardRef)(function({className:t,render:n,variant:r,...o},i){return ut({defaultTagName:"span",render:n,ref:i,props:be(o,{className:J(_d.label,r&&_d[`is-${r}`],t)})})});To.displayName="Field.VisualLabel";var kd=d(Q(),1);var et=d(F(),1),Io="data-wp-hash";function Ao(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ep(document)),e.__wpStyleRuntime}function Qu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Io}]`))if(n.getAttribute(Io)===t)return!0;return!1}function Sd(e,t,n){if(!e.head)return;let r=Ao(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Qu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Io,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function ep(e){let t=Ao();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Sd(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tp(e,t){let n=Ao();n.styles.set(e,t);for(let r of n.documents.keys())Sd(r,e,t)}typeof process>"u",tp("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");var np={root:"df5861c8fb684609__root"},Vt=(0,kd.forwardRef)(function({className:t,label:n,description:r,details:o,hideLabelFromVision:i,...a},s){return(0,et.jsxs)(Qe.Root,{className:J(np.root,t),children:[(0,et.jsx)(Qe.Label,{hideFromVision:i,children:n}),(0,et.jsx)($n,{ref:s,...a}),r&&(0,et.jsx)(Qe.Description,{children:r}),o&&(0,et.jsx)(Qe.Details,{children:o})]})});var Ed=d(F(),1);var vt=d(N(),1);var D_=(0,vt.createContext)(null);var ip={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function Te(e,t="default",n){return{...ip[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Mo=d(F(),1);var Ve=d(N(),1);var Nd=d(F(),1);var Td=d(N(),1);var H_=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var Q_=(0,Ve.createContext)(null);var zo=d(F(),1);var Dt=d(N(),1);var Fo=d(F(),1);var Bt=d(N(),1);var vx=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"});var jo=d(F(),1);var Hn=d(N(),1);var Ad=d(F(),1);if(!document.head.querySelector("style[data-wp-hash='ef1ec4bfe2']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ef1ec4bfe2"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
  --sp-bg: var(--sp-admin-background, var(--background, light-dark(#fff, #141414)));
  --sp-fg: var(--sp-admin-foreground, var(--foreground, light-dark(#141414, #fff)));
  --sp-muted: var(--sp-admin-muted, var(--muted, light-dark(#1414140f, #ffffff1a)));
  --sp-muted-hover: var(--sp-admin-muted-hover, var(--muted-hover, light-dark(#1414141a, #ffffff26)));
  --sp-muted-fg: var(--sp-admin-muted-foreground, var(--muted-foreground, light-dark(#606060, #bcbcbc)));
  --sp-card: var(--sp-admin-card, var(--card, light-dark(#f6f6f6, #202020)));
  --sp-popover: var(--sp-admin-popover, var(--popover, light-dark(#fff, #292929)));
  --sp-field: var(--sp-admin-field, var(--field, light-dark(#14141414, #ffffff14)));
  --sp-border: var(--sp-admin-border, var(--border, light-dark(#14141414, #ffffff1a)));
  --sp-input: var(--sp-admin-input, var(--input, light-dark(#1414142e, #fff3)));
  --sp-ring: var(--sp-admin-ring, var(--ring, light-dark(#14141480, #fff9)));
  --sp-primary: var(--sp-admin-primary, var(--primary, #1efe57));
  --sp-primary-fg: var(--sp-admin-primary-foreground, var(--primary-foreground, #141414));
  --sp-primary-hover: color-mix(in srgb, var(--sp-primary) 92%, black);
  --sp-error: var(--destructive, #eb0e00);
  --sp-destructive: var(--sp-admin-destructive, var(--sp-error));
  --sp-destructive-fg: var(--sp-admin-destructive-foreground, var(--destructive-foreground, #fff));
  --sp-error-text: light-dark(#c21712, #ffb4a9);
  --sp-error-soft: light-dark(color-mix(in oklch, var(--sp-error) 12%, var(--sp-bg)), color-mix(in oklch, var(--sp-error) 18%, var(--sp-bg)));
  --sp-destructive-text: var(--sp-admin-destructive-text, var(--destructive-text, var(--sp-error-text)));
  --sp-destructive-soft: var(--sp-admin-destructive-soft, var(--destructive-soft, var(--sp-error-soft)));
  --sp-success-text: var(--success-text, light-dark(#007d26, #8be583));
  --sp-success-soft: var(--success-soft, color-mix(in oklch, #8be583 18%, var(--sp-bg)));
  --sp-warning-text: var(--warning-text, light-dark(#a35b00, #fbb605));
  --sp-warning-soft: var(--warning-soft, color-mix(in oklch, #fbb605 16%, var(--sp-bg)));
  --sp-info-text: var(--info, light-dark(#0065db, #5acdff));
  --sp-info-soft: var(--info-soft, color-mix(in oklch, var(--sp-info-text) 12%, var(--sp-bg)));
  --sp-control-height: var(--sp-admin-control-height, 40px);
  --sp-button-height: var(--sp-admin-button-height, 36px);
  --sp-button-compact-height: var(--sp-admin-button-compact-height, 32px);
  --sp-button-radius: var(--sp-admin-button-radius, 999px);
  --sp-radius: var(--sp-admin-radius, var(--radius, 10px));
  --sp-radius-sm: max(0px, var(--sp-radius) - 4px);
  --sp-radius-md: max(0px, var(--sp-radius) - 2px);
  --sp-radius-lg: var(--sp-radius);
  --sp-font-sans: var(--sp-admin-font, var(--font-sans, "Strichpunkt Sans Variable",
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      system-ui,
      Roboto,
      "Helvetica Neue",
      Arial,
      sans-serif));
  --sp-font-mono: var(--font-mono, ui-monospace,
    SFMono-Regular,
    "SF Mono",
    Menlo,
    Consolas,
    monospace);
}

:where(.dark, .sp-admin-theme-dark), [data-theme="dark"] {
  --sp-ui-color-scheme: dark;
}

:where(.light, .sp-admin-theme-light), [data-theme="light"] {
  --sp-ui-color-scheme: light;
}

:where(.sp-ui-root), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
  color-scheme: var(--sp-ui-color-scheme, light dark);
}

:where(.sp-ui-root) {
  color: var(--sp-fg);
  background: var(--sp-bg);
  font-family: var(--sp-font-sans);
  box-sizing: border-box;
  font-size: 14px;
  line-height: 1.5;
}

:is(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])), :is(.sp-ui-root, html:has( > body.spacepress-admin)) [data-wpds-corner-radius] {
  --wpds-typography-font-family-body: var(--sp-font-sans);
  --wpds-typography-font-family-heading: var(--sp-font-sans);
  --wpds-typography-font-size-md: 14px;
  --wpds-typography-font-size-sm: 12px;
  --wpds-typography-font-weight-emphasis: 500;
  --wpds-border-radius-sm: var(--sp-radius-sm);
  --wpds-border-radius-md: var(--sp-radius-md);
  --wpds-border-radius-lg: var(--sp-radius-lg);
  --wpds-cursor-control: pointer;
  --wpds-color-stroke-focus: var(--sp-ring) !important;
  --wpds-color-stroke-surface-neutral: var(--sp-border) !important;
  --wpds-color-stroke-surface-neutral-weak: var(--sp-border) !important;
  --wpds-color-stroke-interactive-neutral: var(--sp-input) !important;
  --wpds-color-stroke-interactive-neutral-active: var(--sp-muted-fg) !important;
  --wpds-color-stroke-interactive-neutral-disabled: var(--sp-border) !important;
  --wpds-color-stroke-interactive-neutral-strong: var(--sp-fg) !important;
  --wpds-color-stroke-interactive-brand: var(--sp-input) !important;
  --wpds-color-stroke-interactive-brand-active: var(--sp-fg) !important;
  --wpds-color-stroke-interactive-brand-disabled: var(--sp-border) !important;
  --wpds-color-stroke-interactive-error: var(--sp-destructive-text) !important;
  --wpds-color-stroke-interactive-error-active: var(--sp-destructive-text) !important;
  --wpds-color-background-surface-neutral: var(--sp-bg) !important;
  --wpds-color-background-surface-neutral-weak: var(--sp-card) !important;
  --wpds-color-background-surface-neutral-strong: var(--sp-popover) !important;
  --wpds-color-foreground-content-neutral: var(--sp-fg) !important;
  --wpds-color-foreground-content-neutral-weak: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-neutral: var(--sp-field) !important;
  --wpds-color-background-interactive-neutral-active: var(--sp-field) !important;
  --wpds-color-background-interactive-neutral-disabled: var(--sp-muted) !important;
  --wpds-color-background-interactive-neutral-strong: var(--sp-muted) !important;
  --wpds-color-background-interactive-neutral-strong-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-neutral-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-neutral-strong: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-strong-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-neutral-weak-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-neutral-weak-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-neutral: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-weak: var(--sp-muted-fg) !important;
  --wpds-color-foreground-interactive-neutral-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-brand-strong: var(--sp-primary) !important;
  --wpds-color-background-interactive-brand-strong-active: var(--sp-primary-hover) !important;
  --wpds-color-background-interactive-brand-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-brand-strong: var(--sp-primary-fg) !important;
  --wpds-color-foreground-interactive-brand-strong-active: var(--sp-primary-fg) !important;
  --wpds-color-foreground-interactive-brand-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-brand-weak-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-brand-weak-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-brand: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-brand-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-brand-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-error-strong: var(--sp-destructive) !important;
  --wpds-color-background-interactive-error-strong-active: color-mix(in srgb, var(--sp-destructive) 92%, black) !important;
  --wpds-color-background-interactive-error-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-error-strong: var(--sp-destructive-fg) !important;
  --wpds-color-foreground-interactive-error-strong-active: var(--sp-destructive-fg) !important;
  --wpds-color-foreground-interactive-error-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-surface-success: var(--sp-success-soft) !important;
  --wpds-color-background-surface-success-weak: var(--sp-success-soft) !important;
  --wpds-color-stroke-surface-success: var(--sp-success-soft) !important;
  --wpds-color-foreground-content-success: var(--sp-success-text) !important;
  --wpds-color-foreground-content-success-weak: var(--sp-success-text) !important;
  --wpds-color-background-surface-warning: var(--sp-warning-soft) !important;
  --wpds-color-background-surface-warning-weak: var(--sp-warning-soft) !important;
  --wpds-color-stroke-surface-warning: var(--sp-warning-soft) !important;
  --wpds-color-foreground-content-warning: var(--sp-warning-text) !important;
  --wpds-color-foreground-content-warning-weak: var(--sp-warning-text) !important;
  --wpds-color-background-surface-info: var(--sp-info-soft) !important;
  --wpds-color-background-surface-info-weak: var(--sp-info-soft) !important;
  --wpds-color-stroke-surface-info: var(--sp-info-soft) !important;
  --wpds-color-foreground-content-info: var(--sp-info-text) !important;
  --wpds-color-foreground-content-info-weak: var(--sp-info-text) !important;
  --wpds-color-background-surface-error: var(--sp-destructive-soft) !important;
  --wpds-color-background-surface-error-weak: var(--sp-destructive-soft) !important;
  --wpds-color-stroke-surface-error: var(--sp-destructive-soft) !important;
  --wpds-color-foreground-content-error: var(--sp-destructive-text) !important;
  --wpds-color-foreground-content-error-weak: var(--sp-destructive-text) !important;
}

.sp-ui-root *, .sp-ui-root :before, .sp-ui-root :after {
  box-sizing: border-box;
}

.sp-ui-page {
  isolation: isolate;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  height: 100%;
  min-height: 0;
  display: flex;
  overflow-y: auto;
  container-type: inline-size;
}

.sp-ui-header {
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 24px 16px;
  display: flex;
}

.sp-ui-header-text {
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  display: flex;
}

.sp-ui-title {
  letter-spacing: -.02em;
  color: var(--sp-fg);
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
}

.sp-ui-subtitle {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-header-actions {
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-body {
  padding: 20px 24px 32px;
}

.sp-ui-body.is-flush {
  padding: 0;
}

.sp-ui-body.is-constrained {
  max-width: 780px;
}

.sp-ui-btn, .sp-ui-dialog button {
  --wpds-border-radius-sm: var(--sp-button-radius);
  --wpds-dimension-size-lg: var(--sp-button-height);
  --wpds-typography-font-size-md: 13px;
  --wpds-dimension-padding-md: 16px;
  white-space: nowrap;
}

.sp-ui-btn-sm {
  --wpds-dimension-size-md: var(--sp-button-compact-height);
  --wpds-typography-font-size-md: 12px;
  --wpds-dimension-padding-md: 10px;
}

.sp-ui-btn-ghost {
  --wpds-color-background-interactive-neutral-weak: transparent;
}

.sp-ui-btn-danger {
  --wpds-color-foreground-interactive-neutral: var(--sp-destructive-text);
  --wpds-color-foreground-interactive-neutral-active: var(--sp-destructive-text);
  --wpds-color-background-interactive-neutral-weak: transparent;
  --wpds-color-background-interactive-neutral-weak-active: var(--sp-destructive-soft);
}

.sp-ui-menu, body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"]) {
  --sp-primary-hover: var(--sp-primary);
}

@media (forced-colors: none) {
  .sp-ui-menu .sp-ui-delete:not([aria-disabled="true"]) {
    --wpds-color-background-interactive-brand-strong-active: var(--sp-destructive-soft);
    color: var(--sp-destructive-text);
  }
}

.sp-ui-notice a.sp-ui-btn-secondary {
  min-height: var(--sp-button-compact-height);
  background: var(--sp-muted);
  color: var(--sp-fg);
  border-radius: var(--sp-button-radius);
  align-items: center;
  padding-inline: 10px;
  display: inline-flex;
}

.sp-ui-view-config-pill:has(:focus-visible) {
  outline: 2px solid var(--sp-ring);
  outline-offset: 2px;
}

.sp-ui-notice {
  border-radius: var(--sp-radius-md);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding: 10px 14px;
  font-size: 13px;
  display: flex;
}

.sp-ui-notice-error {
  background: var(--sp-destructive-soft);
  color: var(--sp-destructive-text);
}

.sp-ui-notice-warning {
  background: var(--sp-warning-soft);
  color: var(--sp-warning-text);
}

.sp-ui-notice-success {
  background: var(--sp-success-soft);
  color: var(--sp-success-text);
}

.sp-ui-loading {
  color: var(--sp-muted-fg);
  align-items: center;
  gap: 10px;
  padding: 28px 24px;
  font-size: 13px;
  display: flex;
}

.sp-ui-tabs {
  border-bottom: 1px solid var(--sp-border);
  gap: 2px;
  width: 100%;
  padding-inline: 24px;
}

.sp-ui-tab {
  color: var(--sp-muted-fg);
  flex: none;
  padding-inline: 12px;
  font-size: 14px;
  font-weight: 500;
}

.sp-ui-tab[aria-selected="true"], .sp-ui-tab:hover {
  color: var(--sp-fg);
}

.sp-ui-toolbar {
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  display: flex;
}

.sp-ui-search {
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  min-width: 0;
  max-width: 320px;
  height: var(--sp-button-height);
  border-radius: var(--sp-radius-md);
  flex: 180px;
}

.sp-ui-toolbar-right {
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.sp-ui-placeholder {
  background: var(--sp-muted);
  border-radius: var(--sp-radius-md);
  display: block;
}

.sp-ui-header .sp-ui-header-actions > .sp-ui-btn-primary {
  min-width: 96px;
}

.sp-ui-placeholder-action {
  width: 96px;
  height: var(--sp-button-height);
}

.sp-ui-placeholder-row {
  height: 55px;
}

.sp-ui-placeholder-row .sp-ui-placeholder {
  width: 65%;
  height: 12px;
}

.sp-ui-placeholder-row:nth-child(2n) .sp-ui-placeholder {
  width: 45%;
}

.sp-ui-table {
  --sp-title-width: 180px;
  --sp-column-width: clamp(124px, 16cqi, 180px);
  --sp-selection-width: 52px;
  --sp-action-width: 72px;
  table-layout: fixed;
  border-collapse: collapse;
  text-align: left;
  width: 100%;
  font-size: 13px;
}

.sp-ui-table th {
  text-overflow: ellipsis;
  color: var(--sp-muted-fg);
  border-bottom: 1px solid var(--sp-border);
  white-space: nowrap;
  user-select: none;
  padding: 10px 16px;
  font-size: 12px;
  font-weight: 500;
  overflow: hidden;
}

.sp-ui-table th:first-child, .sp-ui-table td:first-child {
  padding-left: 24px;
}

.sp-ui-table .sp-ui-selection {
  width: var(--sp-selection-width);
  padding-right: 4px;
}

.sp-ui-table .sp-ui-secondary {
  width: var(--sp-column-width);
}

.sp-ui-table .sp-ui-actions-column {
  width: var(--sp-action-width);
}

.sp-ui-table :is(th, td):last-child {
  text-align: end;
}

.sp-ui-table th:last-child, .sp-ui-table td:last-child {
  padding-right: 24px;
}

.sp-ui-sort-btn {
  appearance: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  background: none;
  border: none;
  align-items: center;
  gap: 4px;
  padding: 0;
  display: inline-flex;
}

.sp-ui-sort-btn:hover {
  color: var(--sp-fg);
}

.sp-ui-table td {
  overflow-wrap: anywhere;
  border-bottom: 1px solid var(--sp-border);
  vertical-align: middle;
  color: var(--sp-fg);
  padding: 12px 16px;
}

.sp-ui-table tbody tr:hover {
  background: var(--sp-muted);
}

.sp-ui-checkbox {
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  --wpds-color-stroke-interactive-neutral: var(--sp-muted-fg);
  vertical-align: middle;
  border-radius: 4px;
}

.sp-ui-row-title {
  appearance: none;
  font: inherit;
  color: var(--sp-fg);
  cursor: pointer;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  font-weight: 500;
  text-decoration: none;
}

.sp-ui-row-title:hover {
  text-decoration: underline;
}

.sp-ui-row-actions {
  --wpds-color-foreground-interactive-neutral: var(--sp-muted-fg);
  min-width: var(--sp-button-compact-height);
  padding-inline: 0;
}

.sp-ui-cell-muted {
  color: var(--sp-muted-fg);
}

.sp-ui-cell-code {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: min(100%, 26ch);
  font-family: var(--sp-font-mono);
  color: var(--sp-muted-fg);
  font-size: 12px;
  display: inline-block;
  overflow: hidden;
}

.sp-ui-cell-truncate {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: min(100%, 30ch);
  display: inline-block;
  overflow: hidden;
}

.sp-ui-badge {
  white-space: nowrap;
  border-radius: 9999px;
  padding: 2px 8px;
  font-weight: 500;
}

.sp-ui-empty {
  text-align: center;
  color: var(--sp-muted-fg);
  padding: 40px 24px;
  font-size: 13px;
}

.sp-ui-pagination {
  color: var(--sp-muted-fg);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  font-size: 12px;
  display: flex;
}

.sp-ui-pagination-controls {
  align-items: center;
  gap: 6px;
  display: flex;
}

.sp-ui-cards {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
  gap: 16px;
  display: grid;
}

.sp-ui-card {
  overflow-wrap: anywhere;
  border-radius: var(--sp-radius-lg);
  background: var(--sp-card);
  border: 1px solid var(--sp-border);
  text-align: left;
  cursor: pointer;
  color: var(--sp-fg);
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 18px 20px;
  text-decoration: none;
  transition: background-color .12s;
  display: flex;
}

.sp-ui-card:hover {
  background: var(--sp-muted);
}

.sp-ui-card h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.sp-ui-card p {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-card-meta {
  color: var(--sp-muted-fg);
  font-size: 12px;
}

.sp-ui-form {
  flex-direction: column;
  gap: 20px;
  max-width: 720px;
  display: flex;
}

.sp-ui-form-content, .sp-ui-document-content {
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  display: grid;
}

.sp-ui-form.sp-ui-document {
  gap: 0;
  max-width: none;
}

.sp-ui-document-header {
  z-index: 1;
  background: var(--sp-bg);
  border-bottom: 1px solid var(--sp-border);
  flex: none;
  gap: 12px;
  min-height: 69px;
  padding: 16px 24px;
  position: sticky;
  top: 0;
}

.sp-ui-document-title {
  gap: 12px;
  min-width: 0;
}

.sp-ui-document-title h1 {
  color: inherit;
  font: 600 22px/1.3 var(--sp-font-sans);
  letter-spacing: -.02em;
  overflow-wrap: anywhere;
  margin: 0;
}

.sp-ui-document-header .sp-ui-document-title .sp-ui-document-back {
  min-width: var(--sp-button-height);
  max-width: var(--sp-button-height);
  width: var(--sp-button-height);
  height: var(--sp-button-height);
  flex: none;
  margin-inline-start: -8px;
  padding: 0;
}

.sp-ui-document-header .sp-ui-saved {
  color: var(--sp-muted-fg);
  background: none;
  border: none;
  margin: 0;
  padding: 0;
  container-type: normal;
}

.sp-ui-document-content {
  width: 100%;
  max-width: 1160px;
  padding: 28px 24px;
}

.sp-ui-document-content > .sp-ui-fields, .sp-ui-field-single {
  max-width: 720px;
}

.sp-ui-field-columns {
  grid-template-columns: minmax(0, 1fr) minmax(290px, 32%);
  align-items: start;
  gap: clamp(32px, 5cqi, 72px);
  display: grid;
}

.sp-ui-field-columns > .sp-ui-fields {
  gap: 24px;
}

.sp-ui-field-group {
  border: 0;
  border-inline-start: 1px solid var(--sp-border);
  min-width: 0;
  margin: 0;
  padding: 0;
  padding-inline-start: 28px;
}

.sp-ui-field-group .sp-ui-group-title {
  font: 600 15px/1.4 var(--sp-font-sans);
  color: var(--sp-fg);
  margin-bottom: 18px;
  padding: 0;
}

.sp-ui-document :is(label, legend, .sp-ui-group-title, .sp-ui-label) {
  text-transform: none;
  letter-spacing: normal;
}

.sp-ui-document label {
  font: 500 13px/1.5 var(--sp-font-sans);
}

.sp-ui-document .sp-ui-field .sp-ui-input [role="combobox"] {
  padding-inline: 12px;
}

.sp-ui-field .sp-ui-datetime-trigger {
  --wpds-color-background-interactive-neutral-strong: var(--sp-field);
  --wpds-dimension-size-lg: var(--sp-control-height);
  --wpds-border-radius-sm: var(--sp-radius-md);
  justify-content: flex-start;
  gap: 8px;
  width: 100%;
  min-width: 0;
  padding: 0 12px;
  font-weight: 400;
}

.sp-ui-datetime-popup {
  width: min(320px, 100vw - 24px);
  max-height: min(90dvh, var(--available-height, 90dvh));
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-lg);
  background: var(--sp-popover);
  padding: 16px;
  overflow: auto;
  box-shadow: 0 8px 24px #0000001f;
}

.sp-ui-calendar {
  --wpds-color-background-interactive-neutral-strong: var(--sp-primary);
  --wpds-color-background-interactive-neutral-strong-active: var(--sp-primary);
  --wpds-color-foreground-interactive-neutral-strong: var(--sp-primary-fg);
  --wpds-color-foreground-interactive-neutral-strong-active: var(--sp-primary-fg);
  justify-content: center;
  margin-bottom: 16px;
  display: grid;
}

.sp-ui-datetime-actions {
  justify-content: flex-end;
  gap: 8px;
  padding-top: 16px;
  display: flex;
}

@container (width <= 720px) {
  .sp-ui-field-columns {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .sp-ui-field-group {
    border-inline-start: none;
    border-top: 1px solid var(--sp-border);
    padding: 20px 0 0;
  }
}

.sp-ui-fields {
  flex-direction: column;
  gap: 18px;
  display: flex;
}

.sp-ui-field {
  --wpds-dimension-size-lg: var(--sp-control-height);
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  --wpds-border-radius-sm: var(--sp-radius-md);
  flex-direction: column;
  gap: 6px;
  display: flex;
}

.sp-ui-title-field {
  --wpds-dimension-size-lg: calc(var(--sp-control-height) + 10px);
}

.sp-ui-title-field input {
  font: 500 18px/1.3 var(--sp-font-sans);
  letter-spacing: -.02em;
}

.sp-ui-slug input {
  min-width: 0;
  font-family: var(--sp-font-mono);
  direction: ltr;
}

.sp-ui-slug .sp-ui-input:has([aria-invalid="true"]) {
  border-color: var(--sp-destructive-text);
}

.sp-ui-label {
  color: var(--sp-fg);
  font-size: 13px;
  font-weight: 500;
}

.sp-ui-help {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 12px;
}

.sp-ui-input, .sp-ui-textarea {
  width: 100%;
  min-width: 0;
}

.sp-ui-textarea textarea {
  min-height: 96px;
}

.sp-ui-textarea.is-mono textarea {
  font-family: var(--sp-font-mono);
  font-size: 13px;
}

.sp-ui-textarea:has([aria-invalid="true"]) {
  border-color: var(--sp-destructive-text);
}

.sp-ui-toggle-row {
  cursor: pointer;
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-fieldset {
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  background: var(--sp-card);
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  margin: 0;
  padding: 16px;
  display: flex;
}

.sp-ui-fieldset-title {
  color: var(--sp-fg);
  padding: 0 6px;
  font-size: 13px;
  font-weight: 600;
}

.sp-ui-repeat-item {
  border-bottom: 1px solid var(--sp-border);
  flex-direction: column;
  gap: 12px;
  padding-bottom: 14px;
  display: flex;
}

.sp-ui-field-error {
  color: var(--sp-destructive-text);
  font-size: 12px;
}

.sp-ui-form-actions {
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-dialog {
  border-radius: var(--sp-radius-lg);
  background: var(--sp-popover);
  min-width: 0;
  max-width: min(420px, 100vw - 32px);
}

.sp-ui-combobox {
  position: relative;
}

.sp-ui-combobox input {
  padding-inline-end: 36px;
}

.sp-ui-combobox-clear {
  inset-inline-end: 6px;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.sp-ui-menu {
  background: var(--sp-popover);
}

.sp-ui-view-config {
  --wpds-dimension-padding-lg: 8px;
  background: none;
  min-width: 200px;
}

.sp-ui-view-config-title {
  color: var(--sp-muted-fg);
  padding: 2px 6px;
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-view-config-perpage {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 2px 4px 6px;
  display: grid;
}

.sp-ui-view-config-pill {
  text-align: center;
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-sm);
  color: var(--sp-muted-fg);
  cursor: pointer;
  background: none;
  padding: 5px 6px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-view-config-pill:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-view-config-pill:has(:checked) {
  background: var(--sp-muted);
  border-color: var(--sp-input);
  color: var(--sp-fg);
}

.sp-ui-view-config-list {
  flex-direction: column;
  gap: 2px;
  max-height: 240px;
  display: flex;
  overflow-y: auto;
}

.sp-ui-view-config-item {
  border-radius: var(--sp-radius-sm);
  width: 100%;
  color: var(--sp-muted-fg);
  text-align: left;
  cursor: pointer;
  background: none;
  border: none;
  justify-content: space-between;
  align-items: center;
  padding: 6px 8px;
  font-family: inherit;
  font-size: 13px;
  display: flex;
}

.sp-ui-view-config-item:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-view-config-item.is-active {
  color: var(--sp-fg);
  font-weight: 500;
}

.sp-ui-view-config-item.is-active:after {
  content: "\u2713";
  color: var(--sp-success-text);
  font-size: 12px;
}

.sp-ui-view-config-footer {
  border-top: 1px solid var(--sp-border);
  justify-content: flex-end;
  padding-top: 6px;
  display: flex;
}

.sp-ui-sr-only {
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  position: absolute;
  overflow: hidden;
}

@container (width <= 1050px) {
  .sp-ui-table :is(th, td):not(:first-child, :last-child) {
    padding-inline: 10px;
  }
}

@container (width <= 560px) {
  .sp-ui-auto-date {
    --sp-hidden-width: var(--sp-column-width);
  }

  .sp-ui-auto-date :is(th, td):nth-last-child(2) {
    display: none;
  }
}

@container (width <= 480px) {
  .sp-ui-document-header:has(.sp-ui-header-actions > :not(.sp-ui-saved) + *) {
    flex-wrap: wrap;
  }

  .sp-ui-document-header .sp-ui-header-actions:has( > :not(.sp-ui-saved) + *) {
    width: 100%;
  }

  .sp-ui-document-header .sp-ui-header-actions > :first-child:not(:only-child, .sp-ui-saved), .sp-ui-document-header .sp-ui-saved + :not(:last-child) {
    margin-inline-end: auto;
  }

  .sp-ui-document-header .sp-ui-saved {
    padding-top: 4px;
    position: absolute;
    top: 100%;
    right: 16px;
  }

  .sp-ui-document-title h1 {
    font-size: 19px;
  }

  .sp-ui-document-header, .sp-ui-document-content, .sp-ui-header, .sp-ui-toolbar, .sp-ui-body, .sp-ui-tabs, .sp-ui-pagination {
    padding-inline: 16px;
  }

  .sp-ui-table {
    --sp-title-width: 110px;
    --sp-column-width: 108px;
    --sp-selection-width: 40px;
    --sp-action-width: 56px;
  }

  .sp-ui-table :is(th, td):last-child {
    padding-inline: 8px 16px;
  }

  .sp-ui-table :is(th, td):first-child {
    padding-left: 16px;
  }

  .sp-ui-table :is(th, td):not(:first-child, :last-child) {
    padding-inline: 8px;
  }

  .sp-ui-search {
    max-width: none;
  }

  .sp-ui-pagination, .sp-ui-form-actions {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sp-ui-btn, .sp-ui-card {
    transition: none;
  }
}
`)),document.head.appendChild(e)}var D=d(pt());import{Page as gp}from"@spacepress-admin/admin-toolkit";var Kn=d(Q()),Od=d(Ot()),ae=d(pt()),yt=d(F());import{DataViews as up,filterSortAndPaginate as pp}from"@spacepress-admin/dataviews";function Gn(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}var fp=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});function mp(e){if(e==null||e==="")return"\u2014";let t=typeof e=="number"?e:Number(e),n=!Number.isNaN(t)&&t>1e9?new Date(t>1e12?t:t*1e3):new Date(String(e));return Number.isNaN(n.getTime())?String(e):fp.format(n)}function Pd(e){if(typeof e=="string")try{e=JSON.parse(e)}catch{return String(e)}return Array.isArray(e)?e.filter(t=>typeof t=="string").join(", "):""}var bp={name:(0,ae.__)("Name","spacepress-admin"),emails:(0,ae.__)("Email","spacepress-admin"),status:(0,ae.__)("Status","spacepress-admin"),id:(0,ae.__)("ID","spacepress-admin"),origins:(0,ae.__)("Allowed origins","spacepress-admin"),redirects:(0,ae.__)("Callback URLs","spacepress-admin"),enabled:(0,ae.__)("Status","spacepress-admin"),label:(0,ae.__)("Session","spacepress-admin"),wp_user_id:(0,ae.__)("User ID","spacepress-admin"),created_at:(0,ae.__)("Created","spacepress-admin"),expires_at:(0,ae.__)("Expires","spacepress-admin"),revoked_at:(0,ae.__)("Revoked","spacepress-admin"),type:(0,ae.__)("Event","spacepress-admin")},Wn={people:["name","emails","status"],organizations:["name","id","created_at"],applications:["name","id","origins","enabled","redirects"],sessions:["label","wp_user_id","created_at","expires_at","revoked_at"],"security-events":["type","wp_user_id","created_at"]};function Vo(e,t){let n=e[t];switch(t){case"emails":return Array.isArray(n)?n.filter(Gn).map(r=>r.email).filter(Boolean).join(", "):String(e.email??"");case"name":return String(e.name??e.display_name??e.id);case"origins":return Pd(n)||String(e.origin??"");case"redirects":return Pd(n);case"enabled":return Number(n)===1?(0,ae.__)("Enabled","spacepress-admin"):(0,ae.__)("Disabled","spacepress-admin");case"label":return String(n||String(e.id).slice(0,12));case"wp_user_id":return Number(n)?"#"+String(n):"";case"created_at":case"expires_at":case"revoked_at":return mp(n);default:return String(n??"")}}function Ut({section:e,rows:t,actions:n,loading:r}){let[o,i]=(0,Kn.useState)(!1),a=(0,Od.useResizeObserver)(f=>{let u=f[0]?.contentRect.width;u&&i(u<800)}),[s,...c]=Wn[e],[p,l]=(0,Kn.useState)({type:"table",page:1,perPage:20,fields:Wn[e],layout:{styles:e==="applications"?{name:{width:"17%"},id:{width:"19%"},origins:{width:"20%"},enabled:{minWidth:"12ch"}}:{[s]:{width:"26%"}}}}),[b,y]=(0,Kn.useState)({type:"list",page:1,perPage:20,titleField:s,fields:c}),v=o?b:p;function h(f){let{page:u,perPage:w,search:S,sort:C,filters:T}=f,_={page:u,perPage:w,search:S,sort:C,filters:T};f.type==="list"?(y(f),l(m=>({...m,..._}))):(l(f),y(m=>({...m,..._})))}let x=Wn[e].filter(f=>f.endsWith("_at")),R=Wn[e].map(f=>{let u=f==="id"&&e==="applications"?(0,ae.__)("Client ID","spacepress-admin"):bp[f],w=x.includes(f);return{id:f,label:u,enableGlobalSearch:!w,getValue:({item:S})=>w?Number(S[f]):Vo(S,f),render:({item:S})=>(0,yt.jsxs)("span",{className:"sp-identity-value",children:[o&&f!==s&&(0,yt.jsxs)("span",{className:"sp-identity-muted",children:[u," "]}),Vo(S,f)||"\u2014"]})}}),k=[...R];v.search&&x.length&&k.push({id:"localized-dates",enableGlobalSearch:!0,getValue:({item:f})=>x.map(u=>Vo(f,u))});let{data:g,paginationInfo:A}=pp(t,v,k);return(0,yt.jsx)("div",{ref:a,className:"sp-identity-rows",children:(0,yt.jsx)(up,{data:g,fields:R,getItemId:f=>String(f.id),view:v,actions:n,onChangeView:h,isLoading:r,defaultLayouts:o?{list:{}}:{table:{}},paginationInfo:A})})}if(!document.head.querySelector("style[data-wp-hash='73a2d3fca1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","73a2d3fca1"),e.appendChild(document.createTextNode(`.sp-identity {
  min-width: 0;
  height: 100%;
}

.sp-identity-tabs {
  overflow-x: auto;
}

.sp-identity-body {
  flex-direction: column;
  gap: 16px;
  display: flex;
}

.sp-identity-toolbar {
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  display: flex;
}

.sp-identity-card {
  border: 1px solid var(--wpds-color-stroke-surface-neutral);
  border-radius: var(--wpds-border-radius-lg);
  background: var(--wpds-color-background-surface-neutral-strong);
  flex-direction: column;
  gap: 12px;
  padding: 16px 20px;
  display: flex;
}

.sp-identity-card h3 {
  margin: 0;
  font-size: 15px;
}

.sp-identity-rows .dataviews-view-table__cell-content-wrapper:not(.dataviews-column-primary__media) {
  min-width: 8ch;
}

.sp-identity-value {
  white-space: normal;
  overflow-wrap: anywhere;
  display: block;
}

.sp-identity-table {
  border-collapse: collapse;
  width: 100%;
  font-size: 13px;
}

.sp-identity-table th, .sp-identity-table td {
  text-align: left;
  border-bottom: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  vertical-align: middle;
  padding: 10px 14px;
}

.sp-identity-table th {
  color: var(--wpds-color-foreground-content-neutral-weak);
  background: var(--wpds-color-background-surface-neutral-weak);
  font-size: 12px;
  font-weight: 600;
}

.sp-identity-table tr:last-child td {
  border-bottom: none;
}

.sp-identity-badge {
  border-radius: var(--wpds-border-radius-sm);
  background: var(--wpds-color-background-surface-neutral-weak);
  color: var(--wpds-color-foreground-content-neutral);
  align-items: center;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
}

.sp-identity-badge.is-success {
  background: var(--wpds-color-background-surface-success-weak);
  color: var(--wpds-color-foreground-content-success);
}

.sp-identity-form-grid {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  align-items: end;
  gap: 12px;
  display: grid;
}

.sp-identity-muted {
  color: var(--wpds-color-foreground-content-neutral-weak);
}

.sp-identity-loading {
  color: var(--wpds-color-foreground-content-neutral-weak);
  align-items: center;
  gap: 8px;
  padding: 24px 0;
  display: flex;
}

.sp-identity-code {
  word-break: break-all;
  font-family: monospace;
  font-size: 12px;
}
`)),document.head.appendChild(e)}var L=d(F()),Do=[{key:"people",label:(0,D.__)("People","spacepress-admin")},{key:"organizations",label:(0,D.__)("Organizations","spacepress-admin")},{key:"applications",label:(0,D.__)("Applications","spacepress-admin")},{key:"sessions",label:(0,D.__)("Sessions","spacepress-admin")},{key:"authentication",label:(0,D.__)("Authentication","spacepress-admin")},{key:"security-events",label:(0,D.__)("Security Events","spacepress-admin")}];function Ld(e){if(e&&typeof e=="object"){let t=e;if(t.error&&typeof t.error=="object"&&"message"in t.error)return String(t.error.message);if("message"in t)return String(t.message)}return(0,D.__)("Unable to complete request.","spacepress-admin")}async function wt(e,t="GET",n){let r=await(0,Md.default)({path:`/spacepress-identity/v1/admin/${e}`,method:t,data:n});return r&&typeof r=="object"&&"data"in r?r.data:r}function hp(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-",t="";for(let n=0;n<24;n++)t+=e[Math.floor(Math.random()*e.length)];return t}function Uo(){let[e,t]=(0,ue.useState)("people"),[n,r]=(0,ue.useState)(null),[o,i]=(0,ue.useState)("loading"),a=o==="loading",s=o==="saving",c=o!=="ready",[p,l]=(0,ue.useState)(""),[b,y]=(0,ue.useState)(""),[v,h]=(0,ue.useState)(0),[x,R]=(0,ue.useState)(""),[k,g]=(0,ue.useState)(""),[A,f]=(0,ue.useState)(""),u=(0,ue.useRef)(new Map),w=(0,ue.useCallback)(()=>{i("loading"),h(_=>_+1)},[]);(0,ue.useEffect)(()=>{let _=!0;return l(""),r(m=>m?.tab===e?m:null),wt(e).then(m=>{_&&(r({tab:e,value:m}),i("ready"))}).catch(m=>{_&&(l(Ld(m)),i("failed"))}),()=>{_=!1}},[e,v]);let S=async(_,m)=>{if(!c){i("saving"),l(""),y("");try{await _(),y(m),w()}catch(E){l(Ld(E)),i("ready")}}},C=()=>{if(a&&n?.tab!==e)return(0,L.jsxs)("div",{className:"sp-identity-loading",children:[(0,L.jsx)(Lt,{}),(0,L.jsx)("span",{children:(0,D.__)("Loading\u2026","spacepress-admin")})]});if(!n||n.tab!==e)return null;let _=n.value,m=Array.isArray(_)?_.filter(Gn):[];if(e==="people"){let M=W=>W?.status==="suspended"||W?.suspended===!0;return(0,L.jsx)(Ut,{section:e,rows:m,loading:a,actions:[{id:"suspend",label:W=>M(W[0])?(0,D.__)("Reactivate account","spacepress-admin"):(0,D.__)("Suspend account","spacepress-admin"),isEligible:()=>!c,callback:([W])=>{let K=String(W.id??W.wp_user_id);S(()=>wt("people/suspend","POST",{id:K,suspended:!M(W)}),M(W)?(0,D.__)("Account reactivated.","spacepress-admin"):(0,D.__)("Account suspended.","spacepress-admin"))}}]})}if(e==="organizations"||e==="security-events")return(0,L.jsx)(Ut,{section:e,rows:m,loading:a});if(e==="applications"){let M={name:x.trim(),redirect_uri:k.trim(),origin:A.trim()},W=c||!M.name||!M.redirect_uri||!M.origin;return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("form",{className:"sp-identity-card",onSubmit:K=>{K.preventDefault(),!W&&S(async()=>{let B=JSON.stringify(M),Y=u.current.get(B)??hp();u.current.set(B,Y),await wt("applications","POST",{...M,idempotency_key:Y}),u.current.clear(),R(""),g(""),f("")},(0,D.__)("OAuth application registered.","spacepress-admin"))},children:[(0,L.jsx)("h3",{children:(0,D.__)("Register OAuth Application","spacepress-admin")}),(0,L.jsxs)("div",{className:"sp-identity-form-grid",children:[(0,L.jsx)(Vt,{className:"sp-ui-field",label:(0,D.__)("Name","spacepress-admin"),disabled:s,value:x,onValueChange:R,placeholder:"My Client App"}),(0,L.jsx)(Vt,{className:"sp-ui-field",label:(0,D.__)("Redirect URI","spacepress-admin"),disabled:s,value:k,onValueChange:g,placeholder:"https://app.example.com/callback"}),(0,L.jsx)(Vt,{className:"sp-ui-field",label:(0,D.__)("Allowed Origin","spacepress-admin"),disabled:s,value:A,onValueChange:f,placeholder:"https://app.example.com"}),(0,L.jsx)(Vn,{type:"submit",...Te("primary"),disabled:W,children:(0,D.__)("Add Application","spacepress-admin")})]})]}),(0,L.jsx)(Ut,{section:e,rows:m,loading:a,actions:[{id:"status",label:K=>Number(K[0]?.enabled)===1?(0,D.__)("Disable application","spacepress-admin"):(0,D.__)("Enable application","spacepress-admin"),isEligible:()=>!c,callback:([K])=>{let B=Number(K.enabled)!==1;S(()=>wt("applications/status","POST",{id:String(K.id),enabled:B}),B?(0,D.__)("Application enabled.","spacepress-admin"):(0,D.__)("Application disabled.","spacepress-admin"))}}]})]})}if(e==="sessions")return(0,L.jsx)(Ut,{section:e,rows:m,loading:a,actions:[{id:"revoke",label:(0,D.__)("Revoke session","spacepress-admin"),isEligible:M=>!c&&!M.revoked_at,callback:([M])=>{S(()=>wt("sessions/revoke","POST",{user_id:String(M.wp_user_id),id:String(M.id)}),(0,D.__)("Session revoked.","spacepress-admin"))}}]});let E=Gn(_)?_:{},U=Array.isArray(E.providers)?E.providers.map(String):[],X=E.callbacks&&typeof E.callbacks=="object"?E.callbacks:{},$=E.keys&&typeof E.keys=="object"?E.keys:{},V=Array.isArray($.keys)?$.keys:[];return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("div",{className:"sp-identity-card",children:[(0,L.jsx)("h3",{children:(0,D.__)("Sign-in Providers","spacepress-admin")}),U.length===0?(0,L.jsx)("p",{className:"sp-identity-muted",children:(0,D.__)("Email & password sign-in active. No external OAuth providers configured.","spacepress-admin")}):(0,L.jsxs)("table",{className:"sp-identity-table",children:[(0,L.jsx)("thead",{children:(0,L.jsxs)("tr",{children:[(0,L.jsx)("th",{children:(0,D.__)("Provider","spacepress-admin")}),(0,L.jsx)("th",{children:(0,D.__)("Redirect URI","spacepress-admin")})]})}),(0,L.jsx)("tbody",{children:U.map(M=>(0,L.jsxs)("tr",{children:[(0,L.jsx)("td",{children:(0,L.jsx)("span",{className:"sp-identity-badge is-success",children:M})}),(0,L.jsx)("td",{className:"sp-identity-code",children:String(X[M]??"\u2014")})]},M))})]}),(0,L.jsx)("p",{className:"sp-identity-muted",children:(0,D.__)("Add Google with SP_IDENTITY_GOOGLE_CLIENT_ID and SP_IDENTITY_GOOGLE_CLIENT_SECRET, or an OpenID Connect provider with discovery and a UserInfo endpoint (Okta, Auth0, Microsoft Entra ID, Keycloak) with SP_IDENTITY_OIDC_ISSUER, SP_IDENTITY_OIDC_CLIENT_ID, SP_IDENTITY_OIDC_CLIENT_SECRET and SP_IDENTITY_OIDC_NAME. Register the redirect URI shown with the provider.","spacepress-admin")})]}),(0,L.jsxs)("div",{className:"sp-identity-card",children:[(0,L.jsxs)("div",{className:"sp-identity-toolbar",children:[(0,L.jsx)("h3",{children:(0,D.__)("Signing Keys (JWKS)","spacepress-admin")}),(0,L.jsx)(Vn,{...Te("secondary"),disabled:c,loading:s,loadingAnnouncement:(0,D.__)("Rotating keys\u2026","spacepress-admin"),onClick:()=>void S(()=>wt("keys/rotate","POST"),(0,D.__)("Signing keys rotated.","spacepress-admin")),children:(0,D.__)("Rotate Keys","spacepress-admin")})]}),(0,L.jsxs)("p",{className:"sp-identity-muted",children:[V.length," ",(0,D.__)("active signing key(s).","spacepress-admin")]}),V.map((M,W)=>(0,L.jsxs)("div",{className:"sp-identity-code",children:["kid: ",String(M.kid??"\u2014")," (",String(M.alg??M.kty??""),")"]},String(M.kid??W)))]})]})},T=(0,L.jsx)(Ze.List,{className:"sp-identity-tabs","aria-label":(0,D.__)("Identity & Auth","spacepress-admin"),children:Do.map(_=>(0,L.jsx)(Ze.Tab,{value:_.key,className:"sp-ui-tab",disabled:s&&_.key!==e,children:_.label},_.key))});return(0,L.jsx)(Ze.Root,{className:"sp-identity",value:e,onValueChange:_=>{let m=Do.find(E=>E.key===_);m&&m.key!==e&&!s&&(y(""),i("loading"),t(m.key))},children:(0,L.jsx)(gp,{title:(0,D.__)("Identity & Auth","spacepress-admin"),subTitle:(0,D.__)("Accounts, organizations, OAuth applications, sessions, and security logs.","spacepress-admin"),tabs:T,actions:(0,L.jsx)(Vn,{...Te("secondary","compact"),disabled:a||s,loading:a&&n?.tab===e,loadingAnnouncement:(0,D.__)("Refreshing\u2026","spacepress-admin"),onClick:w,children:(0,D.__)("Refresh","spacepress-admin")}),children:Do.map(_=>(0,L.jsx)(Ze.Panel,{value:_.key,children:e===_.key&&(0,L.jsxs)("div",{className:"sp-identity-body",children:[p&&(0,L.jsxs)(Bo.Notice,{status:"error",isDismissible:o!=="failed",onRemove:()=>l(""),children:[p,o==="failed"&&n?.tab===e&&(0,L.jsx)("p",{children:(0,D.__)("Showing previous data. Select Refresh to try again.","spacepress-admin")})]}),b&&(0,L.jsx)(Bo.Notice,{status:"success",isDismissible:!0,onRemove:()=>y(""),children:b}),C()]})},_.key))})})}var Xx=Uo,Zx=void 0,Qx="/identity";export{Zx as inspector,Qx as path,Xx as stage};
/*! Bundled license information:

use-sync-external-store/cjs/use-sync-external-store-shim.production.js:
  (**
   * @license React
   * use-sync-external-store-shim.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
