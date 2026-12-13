import '__i18n__';
var jd=Object.create;var Gn=Object.defineProperty;var Vd=Object.getOwnPropertyDescriptor;var Dd=Object.getOwnPropertyNames;var Bd=Object.getPrototypeOf,Ud=Object.prototype.hasOwnProperty;var xe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),tt=(e,t)=>{for(var n in t)Gn(e,n,{get:t[n],enumerable:!0})},$d=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Dd(t))!Ud.call(e,o)&&o!==n&&Gn(e,o,{get:()=>t[o],enumerable:!(r=Vd(t,o))||r.enumerable});return e};var d=(e,t,n)=>(n=e!=null?jd(Bd(e)):{},$d(t||!e||!e.__esModule?Gn(n,"default",{value:e,enumerable:!0}):n,e));var E=xe((vp,$o)=>{"use strict";$o.exports=window.React});var Wo=xe((yp,Ho)=>{"use strict";Ho.exports=window.wp.apiFetch});var Go=xe((wp,Ko)=>{"use strict";Ko.exports=window.wp.components});var j=xe((Hp,li)=>{"use strict";li.exports=window.ReactJSXRuntime});var fi=xe((Jp,pi)=>{"use strict";pi.exports=window.ReactDOM});var Z=xe((Sf,wi)=>{"use strict";wi.exports=window.wp.element});var Mi=xe(Li=>{"use strict";var ct=E();function il(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var al=typeof Object.is=="function"?Object.is:il,sl=ct.useState,dl=ct.useEffect,cl=ct.useLayoutEffect,ll=ct.useDebugValue;function ul(e,t){var n=t(),r=sl({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return cl(function(){o.value=n,o.getSnapshot=t,mr(o)&&i({inst:o})},[e,n,t]),dl(function(){return mr(o)&&i({inst:o}),e(function(){mr(o)&&i({inst:o})})},[e]),ll(n),n}function mr(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!al(e,n)}catch{return!0}}function pl(e,t){return t()}var fl=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?pl:ul;Li.useSyncExternalStore=ct.useSyncExternalStore!==void 0?ct.useSyncExternalStore:fl});var Fi=xe((hm,zi)=>{"use strict";zi.exports=Mi()});var Ot=xe((_y,Xa)=>{"use strict";Xa.exports=window.wp.compose});var pt=xe((xy,Za)=>{"use strict";Za.exports=window.wp.i18n});var as=xe((Py,is)=>{"use strict";is.exports=window.wp.primitives});var ue=d(E()),Md=d(Wo()),Do=d(Go());var Me=d(E(),1);var Yo=d(E(),1),qo={};function oe(e,t){let n=Yo.useRef(qo);return n.current===qo&&(n.current=e(t)),n}function De(e,t,n,r){let o=oe(Xo).current;return Hd(o,e,t,n,r)&&Zo(o,[e,t,n,r]),o.callback}function Jo(e){let t=oe(Xo).current;return Wd(t,e)&&Zo(t,e),t.callback}function Xo(){return{callback:null,cleanup:null,refs:[]}}function Hd(e,t,n,r,o){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==r||e.refs[3]!==o}function Wd(e,t){return e.refs.length!==t.length||e.refs.some((n,r)=>n!==t[r])}function Zo(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let r=Array(t.length).fill(null);for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let a=i(n);typeof a=="function"&&(r[o]=a);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let a=r[o];typeof a=="function"?a():i(null);break}case"object":{i.current=null;break}default:}}}}}}var ei=d(E(),1);var Qo=d(E(),1),Kd=parseInt(Qo.version,10);function nt(e){return Kd>=e}function qn(e){if(!ei.isValidElement(e))return null;let t=e,n=t.props;return(nt(19)?n?.ref:t.ref)??null}function _t(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function te(){}var Ie=Object.freeze([]),pe=Object.freeze({});function ti(e,t){let n={};for(let r in e){let o=e[r];if(t?.hasOwnProperty(r)){let i=t[r](o);i!=null&&Object.assign(n,i);continue}o===!0?n[`data-${r.toLowerCase()}`]="":o&&(n[`data-${r.toLowerCase()}`]=o.toString())}return n}function ni(e,t){return typeof e=="function"?e(t):e}function ri(e,t){return typeof e=="function"?e(t):e}var oi={};function be(e,t,n,r,o){if(!n&&!r&&!o&&!e)return Ht(t);let i=Ht(e);return t&&(i=xt(i,t)),n&&(i=xt(i,n)),r&&(i=xt(i,r)),o&&(i=xt(i,o)),i}function ii(e){if(e.length===0)return oi;if(e.length===1)return Ht(e[0]);let t=Ht(e[0]);for(let n=1;n<e.length;n+=1)t=xt(t,e[n]);return t}function Ht(e){return si(e)?{...e(oi)}:Gd(e)}function xt(e,t){return si(t)?t(e):qd(e,t)}function Gd(e){let t={...e};for(let n in t){let r=t[n];ai(n,r)&&(t[n]=di(r))}return t}function qd(e,t){if(!t)return e;for(let n in t){let r=t[n];switch(n){case"style":{e[n]=_t(e.style,r);break}case"className":{e[n]=Yn(e.className,r);break}default:ai(n,r)?e[n]=Yd(e[n],r):e[n]=r}}return e}function ai(e,t){let n=e.charCodeAt(0),r=e.charCodeAt(1),o=e.charCodeAt(2);return n===111&&r===110&&o>=65&&o<=90&&(typeof t=="function"||typeof t>"u")}function si(e){return typeof e=="function"}function Yd(e,t){return t?e?(...n)=>{let r=n[0];if(ci(r)){let i=r;Rt(i);let a=t(...n);return i.baseUIHandlerPrevented||e?.(...n),a}let o=t(...n);return e?.(...n),o}:di(t):e}function di(e){return e&&((...t)=>{let n=t[0];return ci(n)&&Rt(n),e(...t)})}function Rt(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Yn(e,t){return t?e?t+" "+e:t:e}function ci(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var Jn=d(E(),1);function X(e,t,n={}){let r=t.render;n.enabled!==!1&&(r=Qd(r));let o=Jd(t,n,r);if(n.enabled===!1)return null;let i=n.state??pe;return ec(e,r,o,i)}function Jd(e,t,n){let{className:r,style:o}=e,{state:i=pe,ref:a,props:s,stateAttributesMapping:c,enabled:l=!0}=t,u=l?ni(r,i):void 0,m=l?ri(o,i):void 0,y=l?ti(i,c):pe,v=l&&s?Xd(s):void 0,g=l?_t(y,v)??{}:pe;return typeof document<"u"&&(l?Array.isArray(a)?g.ref=Jo([g.ref,qn(n),...a]):g.ref=De(g.ref,qn(n),a):De(null,null)),l?(u!==void 0&&(g.className=Yn(g.className,u)),m!==void 0&&(g.style=_t(g.style,m)),g):pe}function Xd(e){return Array.isArray(e)?ii(e):be(void 0,e)}var Zd=Symbol.for("react.lazy");function Qd(e){if(e?.$$typeof!==Zd)return e;let t=Me.Children.toArray(e)[0];return Me.isValidElement(t)?t:e}function ec(e,t,n,r){if(t){if(typeof t=="function")return t(n,r);let o=be(n,t.props);return o.ref=n.ref,Me.cloneElement(t,o)}return tc(e,n)}function tc(e,t){return e==="button"?(0,Jn.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Jn.createElement)("img",{alt:"",...t,key:t.key}):Me.createElement(e,t)}function nc(e,t){return function(r,...o){let i=new URL(e);return i.searchParams.set("code",r.toString()),o.forEach(a=>i.searchParams.append("args[]",a)),`${t} error #${r}; visit ${i} for the full message.`}}var rc=nc("https://base-ui.com/production-error","Base UI"),Se=rc;var oc=d(E(),1),kt={...oc};var Xn=kt.useInsertionEffect,ic=Xn&&Xn!==kt.useLayoutEffect?Xn:e=>e();function O(e){let t=oe(ac).current;return t.next=e,ic(t.effect),t.trampoline}function ac(){let e={next:void 0,callback:sc,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function sc(){}var ui=d(E(),1),dc=()=>{},F=typeof document<"u"?ui.useLayoutEffect:dc;var vi=d(E(),1);var tr=d(fi(),1);var mi=d(E(),1);function Wt(e){mi.useEffect(e,Ie)}var Kt=null,tf=globalThis.requestAnimationFrame,Zn=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,r=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,r>0)for(let o=0;o<n.length;o+=1)n[o]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Gt=new Zn;var Ce=class e{static create(){return new e}static request(t){return Gt.request(t)}static cancel(t){return Gt.cancel(t)}currentId=Kt;request(t){this.cancel(),this.currentId=Gt.request(()=>{this.currentId=Kt,t()})}cancel=()=>{this.currentId!==Kt&&(Gt.cancel(this.currentId),this.currentId=Kt)};disposeEffect=()=>this.cancel};function bi(){let e=oe(Ce.create).current;return Wt(e.disposeEffect),e}function gi(e){return e==null?e:"current"in e?e.current:e}function Qn(e,t){return e.getAnimations(t).filter(n=>{let r=n.effect?.getTiming();return r?.duration!==1/0&&r?.iterations!==1/0})}var rt={};tt(rt,{endingStyle:()=>er,startingStyle:()=>St});var St="data-starting-style",er="data-ending-style";var qt=null;function cc(e){if(!qt){let t=[];qt=t,queueMicrotask(()=>{qt=null,tr.flushSync(()=>{for(let n of t)n()})})}qt.push(e)}function hi(e,t=!1,n=!1){let r=bi();return O((o,i=null)=>{r.cancel();let a=gi(e);if(a==null)return;let s=a,c=()=>{if(!n){tr.flushSync(o);return}cc(()=>{i?.aborted||o()})};if(typeof s.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){o();return}function l(){Promise.all(Qn(s).map(u=>u.finished.then(te))).then(()=>{i?.aborted||c()},()=>{if(i?.aborted)return;if(Qn(s).some(m=>m.pending||m.playState!=="finished")){l();return}c()})}if(t){let u=St;if(!s.hasAttribute(u)){r.request(l);return}let m=new MutationObserver(()=>{s.hasAttribute(u)||(m.disconnect(),l())});m.observe(s,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>m.disconnect(),{once:!0});return}r.request(l)})}function Yt(e){let{enabled:t=!0,open:n,ref:r,batch:o=!1,onComplete:i}=e,a=O(i),s=hi(r,n,o);vi.useEffect(()=>{if(!t)return;let c=new AbortController;return s(a,c.signal),()=>{c.abort()}},[t,n,a,s])}var lc={[St]:""},uc={[er]:""},Jt={transitionStatus(e){return e==="starting"?lc:e==="ending"?uc:null}};var nr=d(E(),1);function ot(e,t=!1,n=!1,r=!1){let[o,i]=nr.useState(e&&t?"idle":void 0),[a,s]=nr.useState(e&&!r);return e&&!a&&(s(!0),i("starting")),!e&&a&&o!=="ending"&&!n&&i("ending"),!e&&!a&&o==="ending"&&i(void 0),F(()=>{if(!e&&a&&o!=="ending"&&n){let c=Ce.request(()=>{i("ending")});return()=>{Ce.cancel(c)}}},[e,a,o,n]),F(()=>{if(!e||t||o===void 0)return;let c=Ce.request(()=>{i(void 0)});return()=>{Ce.cancel(c)}},[t,e,o]),F(()=>{if(!e||!t)return;e&&a&&o!=="idle"&&i("starting");let c=Ce.request(()=>{i("idle")});return()=>{Ce.cancel(c)}},[t,e,a,o]),{mounted:a,setMounted:s,transitionStatus:o}}var Ct=0,rr=class e{static create(){return new e}currentId=Ct;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Ct,n()},t)}isStarted(){return this.currentId!==Ct}clear=()=>{this.currentId!==Ct&&(clearTimeout(this.currentId),this.currentId=Ct)};disposeEffect=()=>this.clear};function Xt(){let e=oe(rr.create).current;return Wt(e.disposeEffect),e}function yi(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=yi(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function pc(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=yi(e))&&(r&&(r+=" "),r+=t);return r}var K=pc;var Be=d(E(),1);function _i({controlled:e,default:t,name:n,state:r="value"}){let{current:o}=Be.useRef(e!==void 0),[i,a]=Be.useState(()=>t),s=o&&e!==void 0?e:i,c=Be.useCallback(l=>{o||a(l)},[]);return[s,c]}var Ae=d(E(),1);var Zt=d(E(),1),or=Zt.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}});function xi(){return Zt.useContext(or)}var Ri=d(j(),1);function Qt(e){let{children:t,elementsRef:n,labelsRef:r,onMapChange:o}=e,i=O(o),[,a]=Ae.useState(0),s=oe(mc).current,c=oe(fc).current,l=Ae.useRef(0),u=Ae.useRef(!0),m=Ae.useRef(null),y=Ae.useRef(null),v=O(()=>{u.current||(u.current=!0,a(p=>p+1))}),g=O((p,w)=>{c.set(p,w),v()}),_=O(p=>{c.delete(p),v()}),k=O(p=>{let w=new Map;return n.current.length=0,r&&(r.current.length=0),p.forEach(N=>{w.set(N.element,{...N.registration.metadata??{},index:N.index}),n.current[N.index]=N.element,r&&(r.current[N.index]=N.registration.label!==void 0?N.registration.label:N.registration.textRef?.current?.textContent??N.element.textContent)}),l.current=n.current.length,w});function S(p){if(y.current?.disconnect(),y.current=null,typeof MutationObserver!="function"||p.length<2)return;let w=new MutationObserver(h=>{if(!hc(h))return;let R=null;for(let C of p)if(C.isConnected){if(R&&ki(R,C)>0){w.disconnect(),v();return}R=C}});y.current=w;let N=new Set;for(let h=1;h<p.length;h+=1){let R=gc(p[h-1],p[h]);R&&N.add(R)}N.forEach(h=>w.observe(h,{childList:!0}))}let f=O(()=>{let[p,w]=bc(c),N=k(p),h=m.current,R=!h||h.length!==p.length||p.some((C,x)=>{let L=h[x];return C.index!==L.index||C.element!==L.element||C.registration.index!==L.registration.index||C.registration.metadata!==L.registration.metadata});S(w),m.current=p,u.current=!1,R&&(s.forEach(C=>C(N)),i(N))});F(()=>(!u.current&&m.current&&k(m.current),()=>{n.current=[],r&&(r.current=[])}),[n,r,k]),F(()=>{u.current&&f()}),F(()=>()=>{y.current?.disconnect(),u.current=!0},[]);let I=O(p=>(s.add(p),()=>{s.delete(p)})),b=Ae.useMemo(()=>({register:g,unregister:_,subscribeMapChange:I,nextIndexRef:l}),[g,_,I,l]);return(0,Ri.jsx)(or.Provider,{value:b,children:t})}function fc(){return new Map}function mc(){return new Set}function bc(e){let t=new Set,n=[],r=[];e.forEach((i,a)=>{if(!a.isConnected)return;let s=i.index,c={index:s??-1,element:a,registration:i};s===null?r.push(c):s>=0&&(t.add(s),n.push(c))});let o=0;return r.sort((i,a)=>ki(i.element,a.element)),r.forEach(i=>{for(;t.has(o);)o+=1;i.index=o,n.push(i),o+=1}),t.size>0&&n.sort((i,a)=>i.index-a.index),[n,r.map(i=>i.element)]}function gc(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function hc(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function ki(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var nn=d(E(),1);var en=d(E(),1);function tn(){let[,e]=en.useState({});return en.useCallback(()=>{e({})},[])}var Si=0;function vc(e,t="mui"){let n=nn.useRef(void 0),r=tn(),o=e??n.current;return nn.useEffect(()=>{n.current==null&&(Si+=1,n.current=`${t}-${Si}`,e==null&&r())},[e,t,r]),o}var Ci=kt.useId;function Ei(e,t){if(Ci!==void 0){let n=Ci();return e??(t?`${t}-${n}`:n)}return vc(e,t)}function fe(e){return Ei(e,"base-ui")}function it(e,t,n,r){let o=!1,i=!1,a=r??pe;return{reason:e,event:t??new Event("base-ui"),cancel(){o=!0},allowPropagation(){i=!0},get isCanceled(){return o},get isPropagationAllowed(){return i},trigger:n,...a}}var he={};tt(he,{cancelOpen:()=>Gc,chipRemovePress:()=>Nc,clearPress:()=>Ec,closePress:()=>Sc,closeWatcher:()=>Vc,decrementPress:()=>Ac,disabled:()=>Yc,drag:()=>$c,escapeKey:()=>jc,focusOut:()=>Fc,imperativeAction:()=>Zc,incrementPress:()=>Ic,initial:()=>Xc,inputBlur:()=>Lc,inputChange:()=>Pc,inputClear:()=>Oc,inputPaste:()=>Mc,inputPress:()=>zc,itemPress:()=>kc,keyboard:()=>Bc,linkPress:()=>Cc,listNavigation:()=>Dc,missing:()=>Jc,none:()=>yc,outsidePress:()=>Rc,pointer:()=>Uc,popupClose:()=>Kc,scrub:()=>Wc,siblingOpen:()=>qc,swipe:()=>Qc,trackPress:()=>Tc,triggerFocus:()=>xc,triggerHover:()=>_c,triggerPress:()=>wc,wheel:()=>Hc,windowResize:()=>el});var yc="none",wc="trigger-press",_c="trigger-hover",xc="trigger-focus",Rc="outside-press",kc="item-press",Sc="close-press",Cc="link-press",Ec="clear-press",Nc="chip-remove-press",Tc="track-press",Ic="increment-press",Ac="decrement-press",Pc="input-change",Oc="input-clear",Lc="input-blur",Mc="input-paste",zc="input-press",Fc="focus-out",jc="escape-key",Vc="close-watcher",Dc="list-navigation",Bc="keyboard",Uc="pointer",$c="drag",Hc="wheel",Wc="scrub",Kc="popup-close",Gc="cancel-open",qc="sibling-open",Yc="disabled",Jc="missing",Xc="initial",Zc="imperative-action",Qc="swipe",el="window-resize";var Ue=d(E(),1);function rn(e={}){let{guess:t,label:n,metadata:r,textRef:o,index:i}=e,{register:a,unregister:s,subscribeMapChange:c,nextIndexRef:l}=xi(),u=Ue.useRef(-1),[m,y]=Ue.useState(i==null&&t?()=>{if(u.current===-1){let k=l.current;l.current+=1,u.current=k}return u.current}:-1),v=i??m,g=Ue.useRef(null),_=Ue.useCallback(k=>{let S=g.current;S&&s(S),g.current=k,k&&a(k,{metadata:r??null,index:i??null,label:n,textRef:o})},[i,a,s,r,n,o]);return F(()=>{if(i==null)return c(k=>{let S=g.current?k.get(g.current)?.index:null;S!=null&&y(S)})},[i,c]),{ref:_,index:v}}var st=d(E(),1);function on(){return typeof window<"u"}function Ni(e){return Ti(e)?(e.nodeName||"").toLowerCase():"#document"}function ve(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function tl(e){var t;return(t=(Ti(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Ti(e){return on()?e instanceof Node||e instanceof ve(e).Node:!1}function Ii(e){return on()?e instanceof Element||e instanceof ve(e).Element:!1}function ye(e){return on()?e instanceof HTMLElement||e instanceof ve(e).HTMLElement:!1}function $e(e){return!on()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ve(e).ShadowRoot}function Ai(e){return/^(html|body|#document)$/.test(Ni(e))}function an(e){return ve(e).getComputedStyle(e)}function ir(e){if(Ni(e)==="html")return e;let t=e.assignedSlot||e.parentNode||$e(e)&&e.host||tl(e);return $e(t)?t.host:t}var sn=d(E(),1),ar=sn.createContext(void 0);function at(e=!1){let t=sn.useContext(ar);if(t===void 0&&!e)throw new Error(Se(16));return t}var Pi=d(E(),1);function Oi(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:o=0,isNativeButton:i}=e,a=r&&t!==!1,s=r&&t===!1;return{props:Pi.useMemo(()=>{let l={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return r||(l.tabIndex=o,!i&&n&&(l.tabIndex=t?o:-1)),(i&&(t||a)||!i&&n)&&(l["aria-disabled"]=n),i&&(!t||s)&&(l.disabled=n),l},[r,n,t,a,s,i,o])}}function Et(e){return e?.ownerDocument||document}function dn(e,t,{detail:n=0,pointerType:r=""}={}){e.dispatchEvent(new(ve(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:r,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function Nt(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:r=0,native:o=!0,composite:i}=e,a=st.useRef(null),s=at(!0),c=i??s!==void 0,{props:l}=Oi({focusableWhenDisabled:n,disabled:t,composite:c,tabIndex:r,isNativeButton:o}),u=st.useCallback(()=>{let v=a.current;sr(v)&&c&&t&&l.disabled===void 0&&v.disabled&&(v.disabled=!1)},[t,l.disabled,c]);F(u,[u]);let m=st.useCallback((v={})=>{let{onClick:g,onMouseDown:_,onKeyUp:k,onKeyDown:S,onPointerDown:f,...I}=v;return be({onClick(b){if(t){b.preventDefault();return}g?.(b)},onMouseDown(b){t||_?.(b)},onKeyDown(b){if(t||(Rt(b),S?.(b),b.baseUIHandlerPrevented))return;let p=b.target===b.currentTarget,w=b.currentTarget,N=sr(w),h=!o&&nl(w),R=p&&(o?N:!h),C=b.key==="Enter",x=b.key===" ",L=w.getAttribute("role"),D=L?.startsWith("menuitem")||L==="option"||L==="gridcell";if(p&&c&&x){if(b.defaultPrevented&&D)return;b.preventDefault(),(!o||N)&&(b.preventBaseUIHandler(),dn(w,b));return}if(!R||o||!x&&!C){p&&h&&x&&b.preventDefault();return}b.defaultPrevented||(b.preventDefault(),C&&(b.preventBaseUIHandler(),dn(w,b)))},onKeyUp(b){if(!t){if(Rt(b),k?.(b),b.target===b.currentTarget&&o&&c&&sr(b.currentTarget)&&b.key===" "){b.preventDefault();return}b.baseUIHandlerPrevented||b.target===b.currentTarget&&!o&&!c&&!b.defaultPrevented&&b.key===" "&&(b.preventBaseUIHandler(),dn(b.currentTarget,b))}},onPointerDown(b){if(t){b.preventDefault();return}f?.(b)}},o?{type:"button"}:{role:"button"},l,I)},[t,l,c,o]),y=O(v=>{a.current=v,u()});return{getButtonProps:m,buttonRef:y}}function sr(e){return ye(e)&&e.tagName==="BUTTON"}function nl(e){return ye(e)&&e.tagName==="A"&&!!e.href}function dr(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function cr(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&$e(n)){let r=t;for(;r;){if(e===r)return!0;r=r.parentNode||r.host}}return!1}function lr(e,t){let n=e;for(;n;){if(Ii(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??($e(n)?n.host:null)}return null}function dt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var ur=Math.round;function Tt(e,t){return t<0||t>=e.length}function pr(e,t){return He(e.current,{disabledIndices:t})}function fr(e,t){return He(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function He(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:r,amount:o=1}={}){let i=t;do i+=n?-o:o;while(i>=0&&i<=e.length-1&&We(e,i,r));return i}function We(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let o=e[t];return o?!ol(o)||o.matches(":disabled")?!0:!n&&(o.hasAttribute("disabled")||o.getAttribute("aria-disabled")==="true"):!1}function rl(e){return e.visibility==="hidden"||e.visibility==="collapse"}function ol(e,t=e?an(e):null){return!e||!e.isConnected||!t||rl(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var ln="ArrowUp",un="ArrowDown",pn="ArrowLeft",fn="ArrowRight",mn="Home",bn="End";var Vi=new Set([ln,un,pn,fn,mn,bn]),ml="Shift",Di=[ml,"Control","Alt","Meta"];function bl(e){return ye(e)&&e.tagName==="INPUT"}function br(e){return!!(bl(e)&&e.selectionStart!=null||ye(e)&&e.tagName==="TEXTAREA")}function gr(e,t,n,r){if(!e||!t||!t.scrollTo)return;let o=e.scrollLeft,i=e.scrollTop,a=e.clientWidth<e.scrollWidth,s=e.clientHeight<e.scrollHeight;if(a&&r!=="vertical"){let c=ji(e,t,"left"),l=cn(e),u=cn(t);n==="ltr"&&(c+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight?o=c+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight:c-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft&&(o=c-u.scrollMarginLeft-l.scrollPaddingLeft)),n==="rtl"&&(c-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft?o=c-u.scrollMarginLeft-l.scrollPaddingLeft:c+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight&&(o=c+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight))}if(s&&r!=="horizontal"){let c=ji(e,t,"top"),l=cn(e),u=cn(t);c-u.scrollMarginTop<e.scrollTop+l.scrollPaddingTop?i=c-u.scrollMarginTop-l.scrollPaddingTop:c+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-l.scrollPaddingBottom&&(i=c+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+l.scrollPaddingBottom)}e.scrollTo({left:o,top:i,behavior:"auto"})}function ji(e,t,n){let r=n==="left"?"offsetLeft":"offsetTop",o=0;for(;t.offsetParent&&(o+=t[r],t.offsetParent!==e);)t=t.offsetParent;return o}function cn(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}function Bi(e){return nt(19)?e:e?"true":void 0}var Ui=d(E(),1);function $i(e,t){let n=Ui.useRef(e),r=O(t);F(()=>{n.current!==e&&r(n.current),n.current=e},[e,r])}var gn=d(E(),1);var Hi="data-valid",Wi="data-invalid";var Ke={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},gl={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},Gi={disabled:!1,...gl},we={valid(e){return e===null?null:e?{[Hi]:""}:{[Wi]:""}}};var hl={invalid:void 0,name:void 0,validityData:{state:Ke,errors:[],error:"",value:"",initialValue:null},setValidityData:te,disabled:void 0,setTouched:te,setDirty:te,setFilled:te,setFocused:te,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:Gi,registerFieldControl:te,validation:{getValidationProps:(e,t=pe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:te,getInputControl:()=>null,commit:async()=>{},change:te}},hr=gn.createContext(hl);function se(e=!0){let t=gn.useContext(hr);if(t.setValidityData===te&&!e)throw new Error(Se(28));return t}function qi(e,t,n,r,o=!0,i){let{registerFieldControl:a}=se(),s=oe(()=>Symbol());F(()=>{let c=s.current;if(!o){a(c,void 0);return}a(c,{controlRef:e,getValue:r,id:t,name:i,value:n})},[e,o,r,t,i,a,s,n]),F(()=>{let c=s.current;return()=>{a(c,void 0)}},[a,s])}var hn=d(E(),1);var vl=hn.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:te,validationMode:"onSubmit",submitCountRef:{current:0}});function Ee(){return hn.useContext(vl)}var yr=d(E(),1);var vn=d(E(),1);var vr=vn.createContext({controlId:void 0,registerControlId:te,resetControlId:te,labelId:void 0,setLabelId:te,messageIds:[],setMessageIds:te,getDescriptionProps:e=>e});function de(){return vn.useContext(vr)}function Yi(e={}){let{id:t,enabled:n=!0}=e,{controlId:r,registerControlId:o,resetControlId:i}=de(),a=fe(),s=oe(()=>Symbol()),c=yr.useRef(!1),l=yr.useRef(!1),u=O(()=>{!c.current||o===te||(c.current=!1,o(s.current,void 0))});return F(()=>{if(!n||o===te){u();return}let m;if(t!==void 0)l.current=!0,m=t;else if(l.current)m=a;else{i();return}if(m===void 0){u();return}c.current=!0,o(s.current,m)},[t,n,o,i,a,s,u]),F(()=>u,[u]),(n?r:void 0)??t??a}var yn=d(E(),1),wr=yn.createContext(void 0);function _r(){return yn.useContext(wr)?.direction??"ltr"}function Ji(e,t,n){let{setFocused:r,focusOwnerRef:o}=se(),i=O(a=>{(a?!e:o.current===i)&&(o.current=a&&i,n?.(a),r(a))});return F(()=>{let a=t.current;return a?.getRootNode()?.activeElement===a&&i(!0),()=>i(!1)},[e,t,i]),i}var Xi=d(E(),1);var xr=Xi.forwardRef(function(t,n){let{render:r,className:o,disabled:i=!1,focusableWhenDisabled:a=!1,nativeButton:s=!0,style:c,...l}=t,{getButtonProps:u,buttonRef:m}=Nt({disabled:i,focusableWhenDisabled:a,native:s});return X("button",t,{state:{disabled:i},ref:[n,m],props:[l,u]})});var wn=d(E(),1),Rr=wn.createContext({disabled:!1});function _n(){return wn.useContext(Rr)}var Pe=d(E(),1);function Ge(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var kr=Object.keys(Ke);function yl(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function Zi(e,t){let n=null;for(let r of e.keys())if(yl(r,t)){if(!r.validity.valid)return r;n??=r}return n}function Qi(e){return{...Ke,valid:!e,customError:e}}function Sr(e){return e&&e.validationMessage?[e.validationMessage]:[]}function ea(e){let{elementRef:t,formRef:n}=Ee(),{setValidityData:r,validate:o,validityData:i,validationDebounceTime:a,invalid:s,markedDirtyRef:c,state:l,shouldValidateOnChange:u,validationMode:m,registeredFieldIdRef:y}=e,{controlId:v,getDescriptionProps:g}=de(),_=Xt(),k=Pe.useRef(null),S=oe(()=>new Map).current,f=Pe.useRef(0),I=Pe.useRef(null),b=Pe.useCallback((R,C)=>(S.set(R,C),()=>{S.delete(R)}),[S]),p=O(()=>{let R=Zi(S,t.current);return R&&S.get(R)?.controlRef.current||null}),w=O(async(R,C=!1)=>{f.current+=1;let x=f.current;function L(A,M=s){let W=y.current??v;if(W==null)return;let H=n.current.fields.get(W);if(!H)return;let B=Ge(A,M);n.current.fields.set(W,{...H,validityData:B})}function D(A,M){let W=A.valid===!1?M:[];return{value:R,state:A,error:W[0]??"",errors:W,initialValue:i.initialValue}}function Y(A,M){let W=A.validity.customError?A.validationMessage:"",H=M.replace(/\r\n?/g,`
`);A.setCustomValidity(H),I.current=[A,H,W]}function T(){let A=I.current;I.current=null,A&&(!A[0].willValidate||A[0].validationMessage===A[1])&&A[0].setCustomValidity(A[2])}function P(A,M,W){let H=D(A,M);L(H,W),r(H)}function J(A){let M=kr.reduce((H,B)=>(H[B]=A.validity[B],H),{}),W=!1;for(let H of kr)if(H!=="valid"){if(H==="valueMissing"&&M[H])W=!0;else if(M[H])return M}return W&&!c.current&&(M.valid=!0,M.valueMissing=!1),M}function ee(){return S.size>0?Zi(S,t.current):k.current}let G=ee();function $(){return G=ee(),G?.willValidate?J(G):Qi(!1)}if(C){if(l.valid!==!1||!G)return;if(!G.validity.valueMissing){T();let A=ee(),M=A?.validity.customError?Sr(A):[];P(Qi(M.length>0),M,!1);return}for(let A of kr)if(A!=="valid"&&A!=="valueMissing"&&A!=="customError"&&G.validity[A])return}_.clear(),T();let q=$(),V=Sr(G),Q=u();if(V.length===0||Q){let A=Array.from(n.current.fields.values()).reduce((H,B)=>(B.name&&(H[B.name]=B.getValue()),H),{}),M=o(R,A),W;if(typeof M=="object"&&M!==null&&"then"in M){if(q.valid===!1?P(q,V):(m==="onSubmit"||!i.state.customError)&&(q.valid=null,P(q,V)),W=await M,x!==f.current)return;q=$()}else W=M;V=W?[].concat(W).filter(Boolean):[],V.length>0?(q.valid=!1,q.customError=!0,G?.willValidate&&Y(G,V.join(`
`))):V=Sr(G)}P(q,V)}),N=O((R,C=!1)=>{if(_.clear(),f.current+=1,C)return;let x=u();x&&R!==""&&a?_.start(a,()=>{w(R)}):w(R,!x)}),h=Pe.useCallback((R,C={})=>be(g(C),l.valid===!1&&!l.disabled&&!R?{"aria-invalid":!0}:pe),[g,l.disabled,l.valid]);return Pe.useMemo(()=>({getValidationProps:h,inputRef:k,registeredInputs:S,registerInput:b,getInputControl:p,commit:w,change:N}),[h,S,b,p,w,N])}function ta(e,t){let n=fe(e);return F(()=>(t(n),()=>{t(r=>r===n?void 0:r)}),[n,t]),n}function na(e={}){let{id:t,fallbackControlId:n,native:r=!1,setLabelId:o,focusControl:i}=e,{controlId:a,setLabelId:s}=de(),c=O(v=>{s(v),o?.(v)}),l=ta(t,c),u=a??n;function m(v){if(i){i(v,u);return}if(!u)return;let g=wl(v.currentTarget,u);ye(g)&&_l(g)}function y(v){let g=dt(v.nativeEvent);lr(g,"button,input,select,textarea")||(!v.defaultPrevented&&v.detail>1&&v.preventDefault(),!r&&m(v))}return r?{id:l,htmlFor:u,onMouseDown:y}:{id:l,onClick:y,onPointerDown(v){v.preventDefault()}}}function wl(e,t){let n=e.getRootNode();for(;$e(n);){let r=n.getElementById(t);if(r)return r;n=n.host.getRootNode()}return Et(e).getElementById(t)}function _l(e){e.focus({focusVisible:!0})}var ra=d(E(),1);function oa(e={}){let{highlightItemOnHover:t,highlightedIndex:n,onHighlightedIndexChange:r}=at(),{ref:o,index:i}=rn(e),a=n===i,s=ra.useRef(null),c=De(o,s);return{compositeProps:{tabIndex:a?0:-1,onFocus(){r(i)},onMouseMove(){let u=s.current;if(!t||!u)return;let m=u.hasAttribute("disabled")||u.ariaDisabled==="true";!a&&!m&&u.focus()}},compositeRef:c,index:i}}function Cr(e){let t=an(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=ye(e),i=o?e.offsetWidth:n,a=o?e.offsetHeight:r;return(ur(n)!==i||ur(r)!==a)&&(n=i,r=a),{width:n,height:r}}var ia=d(E(),1);var aa=d(j(),1),xn=function(t){let{direction:n="ltr"}=t,r=ia.useMemo(()=>({direction:n}),[n]);return(0,aa.jsx)(wr.Provider,{value:r,children:t.children})};function sa(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Rn=d(E(),1),xl=Rn.createContext(void 0),Rl={disableStyleElements:!1};function da(){return Rn.useContext(xl)??Rl}function ca(e,t){let n=(t??ve(e).getComputedStyle(e)).transform,r=0,o=0,i=1;if(n&&n!=="none"){let a=n.match(/matrix(?:3d)?\(([^)]+)\)/);if(a){let s=a[1].split(", ").map(parseFloat);s.length===6?(r=s[4],o=s[5],i=Math.sqrt(s[0]*s[0]+s[1]*s[1])):s.length===16&&(r=s[12],o=s[13],i=s[0])}}return{x:r,y:o,scale:i}}var ce={};tt(ce,{Control:()=>va,Description:()=>ha,Error:()=>ba,Item:()=>_a,Label:()=>ma,Root:()=>fa,Validity:()=>wa});var ie=d(E(),1);var kn=d(E(),1),kl=kn.createContext(void 0);function la(e=!1){let t=kn.useContext(kl);if(!t&&!e)throw new Error(Se(86));return t}var ze=d(E(),1);var ua=d(j(),1),Sn=function(t){let n=fe(),[r,o]=ze.useState(n),[i,a]=ze.useState(),[s,c]=ze.useState([]),l=r===void 0?n:r,u=oe(()=>new Map),{messageIds:m}=de(),y=O((k,S)=>{let f=u.current;S===void 0?f.delete(k):f.set(k,S),o(I=>{if(f.size===0)return I;let b;for(let p of f.values()){if(p===I)return I;b===void 0&&(b=p)}return b})}),v=O(()=>{u.current.size===0&&o(n)}),g=ze.useCallback(k=>{let S=k["aria-describedby"]?k["aria-describedby"].split(" "):[];return S.push(...m,...s),{...k,"aria-describedby":Array.from(new Set(S)).join(" ")||void 0}},[m,s]),_=ze.useMemo(()=>({controlId:l,registerControlId:y,resetControlId:v,labelId:i,setLabelId:a,messageIds:s,setMessageIds:c,getDescriptionProps:g}),[l,y,v,i,a,s,c,g]);return(0,ua.jsx)(vr.Provider,{value:_,children:t.children})};var Cn=d(E(),1);function pa(e){let{change:t,commit:n,invalid:r,markedDirtyRef:o,name:i,setRegisteredFieldName:a,registeredFieldIdRef:s,setValidityData:c,validityData:l}=e,{formRef:u}=Ee(),m=Cn.useRef(null),y=Cn.useRef(null),v=Cn.useRef(!1),g=O(()=>{let p=y.current;if(p)return p.getValue?p.getValue():p.value});function _(p){return p.value===void 0?g():p.value}let k=O(()=>{let p=y.current;if(o.current=!0,!p){n(l.value);return}n(_(p))});function S(){let p=y.current;!p||!p.id||u.current.fields.set(p.id,{getValue:g,name:i??p.name,controlRef:p.controlRef,validityData:Ge(l,r),validate:k})}function f(p=y.current?.id){p&&u.current.fields.delete(p)}function I(p){if(v.current)return;v.current=!0;let w=_(p);c(N=>N.initialValue===w?N:{...N,initialValue:w})}F(()=>{let p=y.current;!p||!p.id||(a(i?void 0:p.name),u.current.fields.set(p.id,{getValue:g,name:i??p.name,controlRef:p.controlRef,validityData:Ge(l,r),validate:k}))},[u,g,r,i,a,k,l]),F(()=>{let p=u.current.fields;return()=>{let w=y.current?.id;w&&p.delete(w)}},[u]);let b=O((p,w)=>{if(!w){m.current===p&&(m.current=null,t(void 0,!0),f(),y.current=null,a(void 0),s.current=void 0);return}let N=y.current?.id,h=m.current;h&&h!==p&&t(void 0,!0),m.current=p,y.current=w,i||a(w.name),s.current=w.id,N&&N!==w.id&&f(N),I(w),S()});return[k,b]}var En=d(j(),1),Sl=ie.forwardRef(function(t,n){let{errors:r,validationMode:o,submitCountRef:i}=Ee(),{render:a,className:s,validate:c,validationDebounceTime:l=0,validationMode:u=o,name:m,disabled:y=!1,invalid:v,dirty:g,touched:_,actionsRef:k,style:S,...f}=t,I=la(!0)?.disabled,b=O(c||(()=>null)),p=I||y,[w,N]=ie.useState(!1),[h,R]=ie.useState(!1),[C,x]=ie.useState(!1),[L,D]=ie.useState(!1),Y=ie.useRef(void 0),T=g??h,P=_??w,J=ie.useRef(T),ee=ie.useRef(void 0),[G,$]=ie.useState(),q=m??G;F(()=>{g!==void 0&&(J.current=g)},[g]);let V=O($t=>{g===void 0&&($t&&(J.current=!0),R($t))}),Q=O($t=>{_===void 0&&N($t)}),A=O(()=>u==="onChange"||u==="onSubmit"&&i.current>0),M=q&&Object.hasOwn(r,q)?r[q]:null,W=!!(Array.isArray(M)?M.length:M),H=v===!0||W,[B,re]=ie.useState({state:Ke,error:"",errors:[],value:null,initialValue:null}),ge=!H&&(p?null:B.state.valid),me=ie.useMemo(()=>({disabled:p,touched:P,dirty:T,valid:ge,filled:C,focused:L}),[p,P,T,ge,C,L]),_e=ea({setValidityData:re,validate:b,validityData:B,validationDebounceTime:l,invalid:H,markedDirtyRef:J,state:me,shouldValidateOnChange:A,validationMode:u,registeredFieldIdRef:ee}),[Le,Uo]=pa({change:_e.change,commit:_e.commit,invalid:H,markedDirtyRef:J,name:m,setRegisteredFieldName:$,registeredFieldIdRef:ee,setValidityData:re,validityData:B});ie.useImperativeHandle(k,()=>({validate:Le}),[Le]);let zd=ie.useMemo(()=>({invalid:H,name:q,validityData:B,setValidityData:re,disabled:p,setTouched:Q,setDirty:V,setFilled:x,setFocused:D,focusOwnerRef:Y,validationMode:u,shouldValidateOnChange:A,state:me,registerFieldControl:Uo,validation:_e}),[H,q,B,p,Q,V,x,D,u,A,me,Uo,_e]),Fd=X("div",t,{ref:n,state:me,props:f,stateAttributesMapping:we});return(0,En.jsx)(hr.Provider,{value:zd,children:Fd})}),fa=ie.forwardRef(function(t,n){return(0,En.jsx)(Sn,{children:(0,En.jsx)(Sl,{...t,ref:n})})});var It=d(E(),1);var ma=It.forwardRef(function(t,n){let{render:r,className:o,style:i,id:a,nativeLabel:s=!0,...c}=t,l=se(!1),u=_n(),{labelId:m}=de(),y={...l.state,disabled:l.disabled||u.disabled},v=It.useRef(null),g=na({id:m??a,native:s});return X("label",t,{ref:[n,v],state:y,props:[g,c],stateAttributesMapping:we})});var qe=d(E(),1);var Er=d(j(),1),Cl={...we,...Jt},ba=qe.forwardRef(function(t,n){let{render:r,id:o,className:i,match:a,style:s,...c}=t,l=fe(o),{validityData:u,state:m,name:y}=se(!1),{setMessageIds:v}=de(),{errors:g}=Ee(),_=y&&Object.hasOwn(g,y)?g[y]:null,k=!!(Array.isArray(_)?_.length:_),S=typeof a=="string",f=!1;a===!0?f=!0:m.disabled?f=!1:S?f=!!u.state[a]:f=k||u.state.valid===!1;let{mounted:I,transitionStatus:b,setMounted:p}=ot(f);F(()=>{if(!(!f||!l))return v(P=>P.concat(l)),()=>{v(P=>P.filter(J=>J!==l))}},[f,l,v]);let w=qe.useRef(null),[N,h]=qe.useState(null),[R,C]=qe.useState(null),x=u.error;!S&&k?x=_:u.errors.length>1&&(x=u.errors);let L=x;Array.isArray(x)&&(L=x.length>1?(0,Er.jsx)("ul",{children:x.map(P=>(0,Er.jsx)("li",{children:P},P))}):x[0]);let D=Array.isArray(x)?JSON.stringify(x):x;f&&D!==R&&(C(D),h(L)),Yt({open:f,ref:w,onComplete(){f||p(!1)}});let Y={...m,transitionStatus:b},T=X("div",t,{ref:[n,w],state:Y,props:[{id:l,children:f?L:N},c],stateAttributesMapping:Cl,enabled:I});return I?T:null});var ga=d(E(),1);var ha=ga.forwardRef(function(t,n){let{render:r,id:o,className:i,style:a,...s}=t,c=fe(o),l=se(!1),u=_n(),{setMessageIds:m}=de(),y={...l.state,disabled:l.disabled||u.disabled};return F(()=>{if(c)return m(g=>g.concat(c)),()=>{m(g=>g.filter(_=>_!==c))}},[c,m]),X("p",t,{ref:n,state:y,props:[{id:c},s],stateAttributesMapping:we})});var Nn=d(E(),1);var va=Nn.forwardRef(function(t,n){let{render:r,className:o,id:i,name:a,value:s,disabled:c=!1,onValueChange:l,defaultValue:u,autoFocus:m=!1,style:y,...v}=t,{state:g,name:_,disabled:k,setTouched:S,setDirty:f,validityData:I,setFilled:b,validationMode:p,validation:w}=se(),{clearErrors:N,elementRef:h,submitCountRef:R}=Ee(),C=k||c,x=_??a,L={...g,disabled:C},{labelId:D}=de(),Y=Yi({id:i}),T=s!==void 0,P=s==null?void 0:String(s),J=O(()=>w.inputRef.current?.value);qi(w.inputRef,Y,P,J,!C,a),F(()=>{let V=P??w.inputRef.current?.value;V!==void 0&&b(V!=="")},[P,u,w.inputRef,b]),$i(P,()=>{P!==void 0&&(N(x),f(P!==(I.initialValue??"")),w.change(P))});let ee=Nn.useRef(null),G=Ji(C,ee),$=Xt();return X("input",t,{ref:[n,ee],state:L,props:[{id:Y,disabled:C,name:x,ref:w.inputRef,"aria-labelledby":D,autoFocus:m,...T?{value:s}:{defaultValue:u},onChange(V){let Q=V.currentTarget.value,A=it(he.none,V.nativeEvent);l?.(Q,A),!T&&(f(Q!==(I.initialValue??"")),b(Q!==""),!V.nativeEvent.defaultPrevented&&!A.isCanceled&&(N(x),w.change(Q)))},onFocus(){G(!0)},onBlur(V){if(S(!0),G(!1),p==="onBlur"){let Q=V.currentTarget.value;w.commit(Q),T&&queueMicrotask(()=>{let A=w.inputRef.current?.value;A!==void 0&&A!==Q&&A!==(I.initialValue??"")&&w.commit(A)})}},onKeyDown(V){if(V.currentTarget.tagName==="INPUT"&&V.key==="Enter"){S(!0);let Q=V.currentTarget.value,A=V.currentTarget.form;if(A&&A===h.current&&!V.defaultPrevented){let M=V.currentTarget,W=R.current;$.start(0,()=>{R.current===W&&w.commit(M.value)})}else w.commit(Q)}}},v,V=>w.getValidationProps(C,V)],stateAttributesMapping:we})});var At=d(E(),1);var ya=d(j(),1),wa=function(t){let{children:n}=t,{validityData:r,invalid:o}=se(!1),i=At.useMemo(()=>Ge(r,o),[r,o]),a=i.state.valid===!1,{transitionStatus:s}=ot(a),c=At.useMemo(()=>({...i,validity:i.state,transitionStatus:s}),[i,s]);return(0,ya.jsx)(At.Fragment,{children:n(c)})};var Tn=d(E(),1);var Nr=d(j(),1),_a=Tn.forwardRef(function(t,n){let{render:r,className:o,style:i,disabled:a=!1,...s}=t,{state:c,disabled:l}=se(!1),u=l||a,m={...c,disabled:u},y=Tn.useMemo(()=>({disabled:u}),[u]),v=X("div",t,{ref:n,state:m,props:s,stateAttributesMapping:we});return(0,Nr.jsx)(Sn,{children:(0,Nr.jsx)(Rr.Provider,{value:y,children:v})})});var xa=d(E(),1);var Ra=d(j(),1),Tr=xa.forwardRef(function(t,n){return(0,Ra.jsx)(ce.Control,{ref:n,...t})});var Sa=d(E(),1);var Ye=d(E(),1);var Pt="data-composite-item-active";function ka(e){let{loopFocus:t=!0,orientation:n="both",grid:r,onLoop:o,direction:i,highlightedIndex:a,onHighlightedIndexChange:s,rootRef:c,enableHomeAndEndKeys:l=!1,stopEventPropagation:u,disabledIndices:m,modifierKeys:y=Ie}=e,[v,g]=Ye.useState(0),_=r!=null,k=Ye.useRef(null),S=De(k,c),f=Ye.useRef([]),I=Ye.useRef(!1),b=Ye.useRef(null),p=a??v,w=O((x,L=!1)=>{if(b.current=f.current[x]??null,(s??g)(x),L){let D=f.current[x];gr(k.current,D,i,n)}}),N=O(x=>{if(x.size===0)return;if(I.current){let T=f.current,P=T.indexOf(b.current);if(P===-1){let J=T[p];!J||We(T,p,m)?w(El(T,m)):b.current=J}else P!==p&&w(P);return}I.current=!0;let L=Array.from(x.keys()),D=L.find(T=>T?.hasAttribute(Pt))??null,Y=D?x.get(D)?.index??-1:-1;if(Y!==-1)w(Y);else if(We(L,p,m)){let T=He(L,{disabledIndices:m});Tt(L,T)||w(T)}gr(k.current,D,i,n)});F(()=>{if(m==null||a!=null||!I.current)return;let x=f.current;if(We(x,p,m)){let L=He(x,{disabledIndices:m});Tt(x,L)||w(L)}},[m,a,p,f,w]);let h=O((x,L,D)=>o?o(x,L,D,f):D),R=O(x=>{let L=x.key===mn||x.key===bn;if(!Vi.has(x.key)||!l&&L||Nl(x,y)||!k.current)return;let Y=i==="rtl",T=Y?pn:fn,P=Y?fn:pn,J=n==="vertical"?un:T,ee=n==="vertical"?ln:P,G=dt(x.nativeEvent);if(G!=null&&br(G)&&!sa(G)){let M=G.selectionStart,W=G.selectionEnd,H=G.value;if(M==null||x.shiftKey||M!==W||x.key!==ee&&M<H.length||x.key!==J&&M>0)return}let $=p,q=pr(f,m),V=fr(f,m);r!=null&&($=r({disabledIndices:m,elementsRef:f,event:x,highlightedIndex:p,loopFocus:t,maxIndex:V,minIndex:q,onLoop:h,orientation:n,rtl:Y}));let Q=n!=="vertical"&&x.key===T||n!=="horizontal"&&x.key===un,A=n!=="vertical"&&x.key===P||n!=="horizontal"&&x.key===ln;l&&(x.key===mn?$=q:x.key===bn&&($=V)),$===p&&(Q||A)&&(t&&$===V&&Q?($=q,o&&($=o(x,p,$,f))):t&&$===q&&A?($=V,o&&($=o(x,p,$,f))):$=He(f.current,{startingIndex:$,decrement:A,disabledIndices:m})),$!==p&&!Tt(f.current,$)&&(u&&x.stopPropagation(),(_||L||Q||A)&&x.preventDefault(),w($,!0),queueMicrotask(()=>{f.current[$]?.focus()}))});return{props:{ref:S,onFocus(x){let L=k.current,D=dt(x.nativeEvent);!L||D==null||!br(D)||D.setSelectionRange(0,D.value.length)},onKeyDown:R},highlightedIndex:p,onHighlightedIndexChange:w,elementsRef:f,onMapChange:N,relayKeyboardEvent:R}}function El(e,t){let n=-1;for(let r=0;r<e.length;r+=1){let o=e[r];if(!(!o||We(e,r,t))){if(o.hasAttribute(Pt))return r;n===-1&&(n=r)}}return Math.max(n,0)}function Nl(e,t){for(let n of Di)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var Ir=d(j(),1);function Ca(e){let{render:t,className:n,style:r,refs:o=Ie,props:i=Ie,state:a=pe,stateAttributesMapping:s,highlightedIndex:c,onHighlightedIndexChange:l,orientation:u,grid:m,loopFocus:y,onLoop:v,enableHomeAndEndKeys:g,onMapChange:_,stopEventPropagation:k=!0,rootRef:S,disabledIndices:f,modifierKeys:I,highlightItemOnHover:b=!1,tag:p="div",...w}=e,N=_r(),{props:h,highlightedIndex:R,onHighlightedIndexChange:C,elementsRef:x,onMapChange:L,relayKeyboardEvent:D}=ka({grid:m,loopFocus:y,onLoop:v,orientation:u,highlightedIndex:c,onHighlightedIndexChange:l,rootRef:S,stopEventPropagation:k,enableHomeAndEndKeys:g,direction:N,disabledIndices:f,modifierKeys:I}),Y=X(p,e,{state:a,ref:o,props:[h,...i,w],stateAttributesMapping:s}),T=Sa.useMemo(()=>({highlightedIndex:R,onHighlightedIndexChange:C,highlightItemOnHover:b,relayKeyboardEvent:D}),[R,C,b,D]);return(0,Ir.jsx)(ar.Provider,{value:T,children:(0,Ir.jsx)(Qt,{elementsRef:x,onMapChange:P=>{_?.(P),L(P)},children:Y})})}var In=d(E(),1),Ea=d(Fi(),1);var Tl=()=>()=>{},Il=()=>!0,Al=()=>!1;function Pl(){return(0,Ea.useSyncExternalStore)(Tl,Il,Al)}function Ol(){let[e,t]=In.useState(!1);return In.useEffect(()=>{t(!0)},[]),e}var Ll=nt(18)?Pl:Ol;function Ar(){return!Ll()}var Yh=d(E(),1);var Na=d(j(),1);function Ta(e){let{script:t}=e,{nonce:n}=da();return Ar()?(0,Na.jsx)("script",{nonce:n,dangerouslySetInnerHTML:{__html:t},suppressHydrationWarning:!0}):null}var ke={};tt(ke,{Indicator:()=>Ka,List:()=>Ja,Panel:()=>Ya,Root:()=>Oa,Tab:()=>La});var ne=d(E(),1);var An=d(E(),1),Pr=An.createContext(void 0);function Fe(){let e=An.useContext(Pr);if(e===void 0)throw new Error(Se(64));return e}var Ia="data-activation-direction";var Ne={tabActivationDirection:e=>({[Ia]:e})};var Or=d(j(),1),Oa=ne.forwardRef(function(t,n){let{className:r,defaultValue:o=0,onValueChange:i,orientation:a="horizontal",render:s,value:c,style:l,...u}=t,m=t.defaultValue!==void 0,y=ne.useRef([]),[v,g]=ne.useState(()=>new Map),[_,k]=_i({controlled:c,default:o,name:"Tabs",state:"value"}),S=c!==void 0,[f,I]=ne.useState(()=>new Map),b=ne.useRef(void 0),p=ne.useCallback(B=>Lr(f,B),[f]),[w,N]=ne.useState(()=>({previousValue:_,tabActivationDirection:"none"})),{previousValue:h,tabActivationDirection:R}=w,C=R,x=!1;h!==_&&(C=Pa(h,_,a,f),x=h!=null&&_!=null&&p(_)==null);let L=x?h:_,D=h!==L||R!==C;F(()=>{D&&N({previousValue:L,tabActivationDirection:C})},[L,D,C]);let Y=O((B,re)=>{let ge=Pa(_,B,a,f);re.activationDirection=ge,i?.(B,re),!re.isCanceled&&k(()=>B)}),T=O((B,re)=>{i?.(B,it(re,void 0,void 0,{activationDirection:"none"}))}),P=O((B,re)=>(g(ge=>{let me=new Map(ge);return me.set(B,re),me}),()=>{g(ge=>{if(ge.get(B)!==re)return ge;let me=new Map(ge);return me.delete(B),me})})),J=ne.useCallback(B=>v.get(B),[v]),ee=ne.useCallback(B=>{for(let re of f.values())if(B===re.value)return re.id},[f]),G=ne.useMemo(()=>({getTabElementBySelectedValue:p,getTabIdByPanelValue:ee,getTabPanelIdByValue:J,onValueChange:Y,orientation:a,registerMountedTabPanel:P,setTabMap:I,tabActivationDirection:C,value:_}),[p,ee,J,Y,a,P,I,C,_]),$=ne.useMemo(()=>{for(let B of f.values())if(B.value===_)return B},[f,_]),q=ne.useMemo(()=>{for(let B of f.values())if(!B.disabled)return B.value},[f]),V=ne.useRef(!m),Q=ne.useRef(o),A=ne.useRef(m),M=ne.useRef(!1);F(()=>{if(S)return;function B(_e,Le){k(()=>_e),N({previousValue:_e,tabActivationDirection:"none"}),T(_e,Le),V.current=!1}if(f.size===0){M.current&&_!==null&&!b.current?.isConnected&&B(null,he.missing);return}M.current=!0,b.current=f.keys().next().value;let re=$?.disabled,ge=$==null&&_!==null;if(!re&&_===Q.current&&(A.current=!1),A.current&&re&&_===Q.current)return;let me=V.current;if(re||ge){let _e=q??null;if(_===_e){V.current=!1;return}let Le=he.missing;me?Le=he.initial:re&&(Le=he.disabled),B(_e,Le);return}me&&$!=null&&(T(_,he.initial),V.current=!1)},[q,S,T,$,k,f,_]);let H=X("div",t,{state:{orientation:a,tabActivationDirection:C},ref:n,props:u,stateAttributesMapping:Ne});return(0,Or.jsx)(Pr.Provider,{value:G,children:(0,Or.jsx)(Qt,{elementsRef:y,children:H})})});function Lr(e,t){for(let[n,r]of e.entries())if(t===r.value)return n;return null}function Pa(e,t,n,r){if(e==null||t==null)return"none";let[o,i,a]=n==="horizontal"?["left","left","right"]:["top","up","down"],s=Lr(r,e),c=Lr(r,t);if(s==null||c==null)return s!==c&&(typeof e=="number"||typeof e=="string")&&typeof e==typeof t?t>e?a:i:"none";let l=s.getBoundingClientRect()[o],u=c.getBoundingClientRect()[o];return u<l?i:u>l?a:"none"}var Oe=d(E(),1);var Pn=d(E(),1),Mr=Pn.createContext(void 0);function On(){let e=Pn.useContext(Mr);if(e===void 0)throw new Error(Se(65));return e}var La=Oe.forwardRef(function(t,n){let{className:r,disabled:o=!1,render:i,value:a,id:s,nativeButton:c=!0,style:l,...u}=t,{value:m,getTabPanelIdByValue:y,onValueChange:v,orientation:g,tabActivationDirection:_}=Fe(),{activateOnFocus:k,registerTabResizeObserverElement:S,tabsListElement:f}=On(),{highlightedIndex:I,onHighlightedIndexChange:b}=at(),p=fe(s),w=Oe.useMemo(()=>({disabled:o,id:p,value:a}),[o,p,a]),{compositeProps:N,compositeRef:h,index:R}=oa({metadata:w}),C=a===m,x=Oe.useRef(!1),L=Oe.useRef(null),D=O(M=>{L.current?.(),L.current=M?S(M):null});F(()=>{if(x.current){x.current=!1;return}if(!(C&&R>-1&&I!==R))return;let M=f;if(M!=null){let W=dr(Et(M));if(W&&cr(M,W))return}o||b(R)},[C,R,I,b,o,f]);let{getButtonProps:Y,buttonRef:T}=Nt({disabled:o,native:c,focusableWhenDisabled:!0}),P=y(a),J=Oe.useRef(!1),ee=Oe.useRef(!1);function G(M){v(a,it(he.none,M.nativeEvent,void 0,{activationDirection:"none"}))}function $(M){C||o||G(M)}function q(M){C||o||k&&(!J.current||ee.current)&&G(M)}function V(M){if(C||o)return;J.current=!0,ee.current=M.button===0;let W=Et(M.currentTarget);function H(){J.current=!1,ee.current=!1,W.removeEventListener("pointerup",H),W.removeEventListener("pointercancel",H)}W.addEventListener("pointerup",H),W.addEventListener("pointercancel",H)}return X("button",t,{state:{disabled:o,active:C,orientation:g,tabActivationDirection:_},ref:[n,T,h,D],props:[N,{role:"tab","aria-controls":P,"aria-selected":C,id:p,onClick:$,onFocus:q,onPointerDown:V,[Pt]:C?"":void 0,onKeyDownCapture(){x.current=!0}},u,Y],stateAttributesMapping:Ne})});var lt=d(E(),1);var Ma="--active-tab-left",za="--active-tab-right",Fa="--active-tab-top",ja="--active-tab-bottom",Va="--active-tab-width",Da="--active-tab-height";var Ln=d(j(),1),Ua,Ml={...Ne,activeTabPosition:()=>null,activeTabSize:()=>null},$a=2,Ka=lt.forwardRef(function(t,n){let{className:r,render:o,renderBeforeHydration:i=!1,style:a,...s}=t,{getTabElementBySelectedValue:c,orientation:l,tabActivationDirection:u,value:m}=Fe(),{tabsListElement:y,registerIndicatorUpdateListener:v}=On(),g=tn();lt.useEffect(()=>v(g),[v,g]);let _=0,k=0,S=0,f=0,I=0,b=0,p=!1;if(m!=null&&y!=null){let L=c(m);if(L!=null){p=!0;let{width:D,height:Y}=Cr(L),{width:T,height:P}=Cr(y),J=L.getBoundingClientRect(),ee=y.getBoundingClientRect(),G=T>0?ee.width/T:1,$=P>0?ee.height/P:1,q=zl(L,y);_=q.left,S=q.top;let V=(J.left-ee.left)/G+y.scrollLeft-y.clientLeft,Q=(J.top-ee.top)/$+y.scrollTop-y.clientTop,A=Fl(L);Math.abs(V-A.x-_)<=$a&&Math.abs(Q-A.y-S)<=$a&&(_=V,S=Q),I=D,b=Y,k=y.scrollWidth-_-I,f=y.scrollHeight-S-b}}let w=p?{left:_,right:k,top:S,bottom:f}:null,N=p?{width:I,height:b}:null,h=p?{[Ma]:`${_}px`,[za]:`${k}px`,[Fa]:`${S}px`,[ja]:`${f}px`,[Va]:`${I}px`,[Da]:`${b}px`}:void 0,R=p&&I>0&&b>0,x=X("span",t,{state:{orientation:l,activeTabPosition:w,activeTabSize:N,tabActivationDirection:u},ref:n,props:[{role:"presentation",style:h,hidden:!R},s,{suppressHydrationWarning:!0}],stateAttributesMapping:Ml});return m==null?null:(0,Ln.jsxs)(lt.Fragment,{children:[x,i&&(Ua||(Ua=(0,Ln.jsx)(Ta,{script:""})))]})});function zl(e,t){let n=Ha(e),r=Ha(t),o=n.left-r.left-t.clientLeft,i=n.top-r.top-t.clientTop,a=ir(e);for(;ye(a)&&a!==t&&!Ai(a);)o-=a.scrollLeft,i-=a.scrollTop,a=ir(a);return{left:o,top:i}}function Ha(e){let t=0,n=0,r=e;for(;r!=null;){t+=r.offsetLeft,n+=r.offsetTop;let o=r.offsetParent;o!=null&&(t+=o.clientLeft,n+=o.clientTop),r=o}return{left:t,top:n}}function Fl(e){let t=ve(e).getComputedStyle(e),{x:n,y:r}=ca(e,t),o=n,i=r,{translate:a}=t;if(a&&a!=="none"){let s=a.split(" ");o+=Wa(s[0],e.offsetWidth),i+=Wa(s[1],e.offsetHeight)}return{x:o,y:i}}function Wa(e,t){if(!e)return 0;let n=parseFloat(e);return Number.isFinite(n)?e.endsWith("%")?n/100*t:n:0}var Mn=d(E(),1);var Ga="data-index";var $v=rt.startingStyle,Hv=rt.endingStyle;var jl={...Ne,...Jt},Ya=Mn.forwardRef(function(t,n){let{className:r,value:o,render:i,keepMounted:a=!1,style:s,...c}=t,{value:l,getTabIdByPanelValue:u,orientation:m,tabActivationDirection:y,registerMountedTabPanel:v}=Fe(),g=fe(),{ref:_,index:k}=rn(),S=o===l,{mounted:f,transitionStatus:I,setMounted:b}=ot(S),p=!f,w=u(o),N={hidden:p,orientation:m,tabActivationDirection:y,transitionStatus:I},h=Mn.useRef(null),R=X("div",t,{state:N,ref:[n,_,h],props:[{"aria-labelledby":w,hidden:p,id:g,role:"tabpanel",tabIndex:S?0:-1,inert:Bi(!S),[Ga]:k},c],stateAttributesMapping:jl});return Yt({open:S,ref:h,onComplete(){S||b(!1)}}),F(()=>{if(!(g==null||p&&!a))return v(o,g)},[p,a,o,g,v]),a||f?R:null});var Re=d(E(),1);var zr=d(j(),1),Ja=Re.forwardRef(function(t,n){let{activateOnFocus:r=!1,className:o,loopFocus:i=!0,render:a,style:s,...c}=t,{orientation:l,setTabMap:u,tabActivationDirection:m}=Fe(),[y,v]=Re.useState(0),[g,_]=Re.useState(null),k=Re.useRef(new Set),S=Re.useRef(new Set),f=Re.useRef(null);F(()=>{if(typeof ResizeObserver>"u")return;let h=new ResizeObserver(()=>{k.current.forEach(R=>{R()})});return f.current=h,g&&h.observe(g),S.current.forEach(R=>{h.observe(R)}),()=>{h.disconnect(),f.current=null}},[g]);let I=O(h=>(k.current.add(h),()=>{k.current.delete(h)})),b=O(h=>(S.current.add(h),f.current?.observe(h),()=>{S.current.delete(h),f.current?.unobserve(h)})),p={orientation:l,tabActivationDirection:m},w={"aria-orientation":l==="vertical"?"vertical":void 0,role:"tablist"},N=Re.useMemo(()=>({activateOnFocus:r,registerIndicatorUpdateListener:I,registerTabResizeObserverElement:b,tabsListElement:g}),[r,I,b,g]);return(0,zr.jsx)(Mr.Provider,{value:N,children:(0,zr.jsx)(Ca,{render:a,className:o,style:s,state:p,refs:[n,_],props:[w,c],stateAttributesMapping:Ne,highlightedIndex:y,enableHomeAndEndKeys:!0,loopFocus:i,orientation:l,onHighlightedIndexChange:v,onMapChange:u,disabledIndices:Ie})})});function ut(e){return X(e.defaultTagName??"div",e,e)}var zn=d(Z(),1),ns=d(pt(),1);import{speak as Ul}from"@wordpress/a11y";var es=d(Z(),1),Fr=d(j(),1),jr="data-wp-hash";function Vr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dl(document)),e.__wpStyleRuntime}function Vl(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${jr}]`))if(n.getAttribute(jr)===t)return!0;return!1}function ts(e,t,n){if(!e.head)return;let r=Vr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Vl(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(jr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Dl(e){let t=Vr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ts(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Bl(e,t){let n=Vr();n.styles.set(e,t);for(let r of n.documents.keys())ts(r,e,t)}typeof process>"u",Bl("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var Qa={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"},Lt=(0,es.forwardRef)(function({className:t,color:n,style:r,...o},i){return(0,Fr.jsx)("svg",{className:K(Qa.spinner,t),style:n===void 0?r:{...r,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...o,ref:i,children:(0,Fr.jsx)("path",{className:Qa.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var Fn=d(j(),1),Dr="data-wp-hash";function Br(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hl(document)),e.__wpStyleRuntime}function $l(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Dr}]`))if(n.getAttribute(Dr)===t)return!0;return!1}function rs(e,t,n){if(!e.head)return;let r=Br(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if($l(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Dr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Hl(e){let t=Br();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)rs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jn(e,t){let n=Br();n.styles.set(e,t);for(let r of n.documents.keys())rs(r,e,t)}typeof process>"u",jn("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var ft={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};typeof process>"u",jn("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var Wl={"box-sizing":"ccc29f9575c4c758__box-sizing"};typeof process>"u",jn("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Kl={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};typeof process>"u",jn("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Gl={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"},os=(0,zn.forwardRef)(function({tone:t="brand",variant:n="solid",size:r="default",className:o,focusableWhenDisabled:i=!0,disabled:a,loading:s,loadingAnnouncement:c=(0,ns.__)("Loading"),children:l,...u},m){let y=K(Gl.button,Wl["box-sizing"],Kl["outset-ring--focus-except-active"],n!=="unstyled"&&ft.button,ft[`is-${t}`],ft[`is-${n}`],ft[`is-${r}`],s&&ft["is-loading"],o);return(0,zn.useEffect)(()=>{s&&c&&Ul(c)},[s,c]),(0,Fn.jsxs)(xr,{ref:m,className:y,focusableWhenDisabled:i,disabled:a??s,...u,children:[l,s&&n!=="unstyled"&&(0,Fn.jsx)(Lt,{className:ft.spinner})]})});var ls=d(Z(),1);var ss=d(Z(),1),ds=d(as(),1),cs=d(j(),1),Ur=(0,ss.forwardRef)(function({icon:t,size:n=24,style:r,...o},i){let a=t.props.style||r?{...t.props.style,...r}:void 0;return(0,cs.jsx)(ds.SVG,{ref:i,...t.props,...o,...a?{style:a}:{},width:n,height:n})});var us=d(j(),1),$r="data-wp-hash";function Hr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yl(document)),e.__wpStyleRuntime}function ql(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${$r}]`))if(n.getAttribute($r)===t)return!0;return!1}function ps(e,t,n){if(!e.head)return;let r=Hr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(ql(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute($r,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Yl(e){let t=Hr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ps(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Jl(e,t){let n=Hr();n.styles.set(e,t);for(let r of n.documents.keys())ps(r,e,t)}typeof process>"u",Jl("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var Xl={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"},Wr=(0,ls.forwardRef)(function({className:t,icon:n,...r},o){return(0,us.jsx)(Ur,{ref:o,icon:n,className:K(Xl.icon,t),size:24,...r})});Wr.displayName="Button.Icon";var Vn=Object.assign(os,{Icon:Wr});var fs=d(Z(),1),Kr="data-wp-hash";function Gr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ql(document)),e.__wpStyleRuntime}function Zl(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Kr}]`))if(n.getAttribute(Kr)===t)return!0;return!1}function ms(e,t,n){if(!e.head)return;let r=Gr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Zl(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Kr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Ql(e){let t=Gr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ms(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function eu(e,t){let n=Gr();n.styles.set(e,t);for(let r of n.documents.keys())ms(r,e,t)}typeof process>"u",eu("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var tu={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"},Mt=(0,fs.forwardRef)(function({render:t,...n},r){return ut({render:t,ref:r,props:be({className:tu["visually-hidden"]},n,{"data-visually-hidden":""})})});var bs=d(pt(),1),gs=d(j(),1);function hs({children:e}){return(0,gs.jsx)(xn,{direction:(0,bs.isRTL)()?"rtl":"ltr",children:e})}var vs=d(Z(),1),qr="data-wp-hash";function Yr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ru(document)),e.__wpStyleRuntime}function nu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${qr}]`))if(n.getAttribute(qr)===t)return!0;return!1}function ys(e,t,n){if(!e.head)return;let r=Yr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(nu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(qr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function ru(e){let t=Yr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ys(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ou(e,t){let n=Yr();n.styles.set(e,t);for(let r of n.documents.keys())ys(r,e,t)}typeof process>"u",ou("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var iu={stack:"_8e8e79c1a2eec43b__stack"},au={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Jr=(0,vs.forwardRef)(function({direction:t,gap:n,align:r,justify:o,wrap:i,render:a,...s},c){let l={gap:n&&au[n],alignItems:r,justifyContent:o,flexDirection:t,flexWrap:i};return ut({render:a,ref:c,props:be(s,{style:l,className:iu.stack})})});var ws=d(Ot(),1),Je=d(Z(),1);function _s(e){let t=(0,ws.useEvent)(e),n=(0,Je.useRef)(null),r=(0,Je.useRef)(!1),o=(0,Je.useCallback)(()=>{r.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Je.useEffect)(()=>(r.current=!1,()=>{r.current=!0,n.current&&clearTimeout(n.current)}),[]),o}var Ze={};tt(Ze,{List:()=>Ss,Panel:()=>Os,Root:()=>Ms,Tab:()=>js});var Xe=d(Z(),1);var Rs=d(Ot(),1),Dn=d(j(),1),Xr="data-wp-hash";function Zr(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&du(document)),e.__wpStyleRuntime}function su(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Xr}]`))if(n.getAttribute(Xr)===t)return!0;return!1}function ks(e,t,n){if(!e.head)return;let r=Zr(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(su(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Xr,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function du(e){let t=Zr();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ks(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cu(e,t){let n=Zr();n.styles.set(e,t);for(let r of n.documents.keys())ks(r,e,t)}typeof process>"u",cu("4fe0235857",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.b52027e89577c425__tablist{--direction-start:left;--direction-end:right;align-items:stretch;display:flex;overflow-inline:auto;overscroll-behavior-inline:none}.b52027e89577c425__tablist:dir(rtl){--direction-start:right;--direction-end:left}.b52027e89577c425__tablist{position:relative}.b52027e89577c425__tablist[data-orientation=horizontal]{--fade-width:4rem;--fade-gradient-base:transparent 0%,#000 var(--fade-width);--fade-gradient-composed:var(--fade-gradient-base),#000 60%,transparent 50%;max-width:100%;min-width:0;width:fit-content}.b52027e89577c425__tablist[data-orientation=horizontal]:not(._1b2afd5d8b4e4d3b__is-scrolling){overflow:visible}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first{mask-image:linear-gradient(to var(--direction-end),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to var(--direction-start),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first.de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to right,var(--fade-gradient-composed)),linear-gradient(to left,var(--fade-gradient-composed))}.b52027e89577c425__tablist[data-orientation=horizontal]._4f86bd1583b4d616__is-minimal-variant{gap:1rem}.b52027e89577c425__tablist[data-orientation=vertical]{flex-direction:column}@media not (prefers-reduced-motion){.fc69e98ce4a79364__indicator{transition-duration:.2s;transition-property:translate,width,height;transition-timing-function:ease-out}}.fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);pointer-events:none;position:absolute;z-index:1}@media not (forced-colors:active){.b52027e89577c425__tablist:has(>._0bf827d56aedad87__tab[aria-selected=true]:not([data-disabled]):focus-visible) .fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}}@media (forced-colors:active){.fc69e98ce4a79364__indicator{background-color:CanvasText}}.fc69e98ce4a79364__indicator[data-orientation=horizontal]{bottom:0;height:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));left:0;translate:var(--active-tab-left) 0;width:var(--active-tab-width)}.fc69e98ce4a79364__indicator[data-orientation=vertical]{height:max(0px,var(--active-tab-height) - 2 * var(--wpds-dimension-padding-md,12px));inset-inline-start:0;top:var(--wpds-dimension-padding-md,12px);translate:0 var(--active-tab-top);width:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._0bf827d56aedad87__tab{align-items:center;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);cursor:var(--wpds-cursor-control,pointer);display:flex;flex:1 0 auto;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);font-weight:400;line-height:1.2;outline:none;padding:0;position:relative;white-space:nowrap;z-index:1}._0bf827d56aedad87__tab:is([aria-selected=true],[data-disabled]){cursor:default}._0bf827d56aedad87__tab[data-disabled]{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){._0bf827d56aedad87__tab[data-disabled]{color:GrayText}}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible){color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible):after{background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);box-shadow:0 0 0 var(--_wp-ui-tabs-background-overhang,0) var(--wpds-color-background-interactive-neutral-weak-active,#ececec);opacity:1}._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{border-radius:var(--wpds-border-radius-sm,2px);opacity:0;pointer-events:none;position:absolute;z-index:-1}@media not (prefers-reduced-motion){._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{transition:opacity .1s linear}}._0bf827d56aedad87__tab:focus-visible:after,._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:before{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));opacity:1;outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));outline-offset:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*-1)}[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-inset:calc((48px - var(--wpds-dimension-size-md, 32px))/2);height:48px;padding-inline:var(--wpds-dimension-padding-lg,16px);scroll-margin:24px}[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{content:"";inset:var(--_wp-ui-tabs-background-inset)}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-overhang:var(--wpds-dimension-padding-xs,4px);padding-inline:0}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{border-radius:0;clip-path:inset(calc(var(--_wp-ui-tabs-background-overhang)*-1) round var(--wpds-border-radius-sm,2px));inset-block:calc(var(--_wp-ui-tabs-background-inset) + var(--_wp-ui-tabs-background-overhang));inset-inline:0;outline-offset:calc(var(--_wp-ui-tabs-background-overhang) - var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)))}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring):after{outline:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:not(:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring)):after{border-radius:max(0px,var(--wpds-border-radius-sm,2px) - var(--_wp-ui-tabs-background-overhang))}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:before{content:"";inset-block:var(--_wp-ui-tabs-background-inset);inset-inline:0;z-index:0}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:after{outline:none}[data-orientation=vertical] ._0bf827d56aedad87__tab{min-height:var(--wpds-dimension-size-lg,40px);padding:var(--wpds-dimension-padding-md,12px)}[data-orientation=vertical] ._0bf827d56aedad87__tab:after{content:"";inset:0}._3c4c6485a7535e47__focus-ring{display:none;pointer-events:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring{container-type:size;display:block;height:calc(100% - var(--_wp-ui-tabs-background-inset)*2);inset-inline-start:0;overflow:visible;position:absolute;top:var(--_wp-ui-tabs-background-inset);width:100%}._3c4c6485a7535e47__focus-ring rect{x:calc(var(--_wp-ui-tabs-background-overhang)*-1);rx:min(var(--wpds-border-radius-sm,2px),50cqh,50% + var(--_wp-ui-tabs-background-overhang));fill:none;stroke:var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));stroke-width:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*2);clip-path:inset(0 round var(--wpds-border-radius-sm,2px)) fill-box;height:100%;width:calc(100% + var(--_wp-ui-tabs-background-overhang)*2)}@media (forced-colors:active){._3c4c6485a7535e47__focus-ring rect{stroke:CanvasText}}._2b6f6b5f5f47c669__tab-children{align-items:center;display:flex;flex-grow:1}[data-orientation=horizontal] ._2b6f6b5f5f47c669__tab-children{justify-content:center}[data-orientation=vertical] ._2b6f6b5f5f47c669__tab-children{justify-content:start}}}._0bf827d56aedad87__tab ._3c4c6485a7535e47__focus-ring{all:revert-layer}');var mt={tablist:"b52027e89577c425__tablist","is-scrolling":"_1b2afd5d8b4e4d3b__is-scrolling","is-overflowing-first":"a748791d2476b882__is-overflowing-first","is-overflowing-last":"de9499c98abfeaf8__is-overflowing-last","is-minimal-variant":"_4f86bd1583b4d616__is-minimal-variant",indicator:"fc69e98ce4a79364__indicator",tab:"_0bf827d56aedad87__tab","tab-children":"_2b6f6b5f5f47c669__tab-children","focus-ring":"_3c4c6485a7535e47__focus-ring"},xs=1,Ss=(0,Xe.forwardRef)(function({children:t,variant:n="default",className:r,activateOnFocus:o,...i},a){let[s,c]=(0,Xe.useState)(null),[l,u]=(0,Xe.useState)({first:!1,last:!1,isScrolling:!1});(0,Xe.useEffect)(()=>{if(!s)return;let y=()=>{let{scrollWidth:f,clientWidth:I,scrollLeft:b}=s,p=Math.max(f-I,0),w=(s.dir||(typeof window<"u"?window.getComputedStyle(s).direction:"ltr"))==="rtl"&&b<0?-b:b,N={first:w>xs,last:w<p-xs,isScrolling:f>I};u(h=>h.first===N.first&&h.last===N.last&&h.isScrolling===N.isScrolling?h:N)},v=new ResizeObserver(y),g=()=>{v.disconnect(),v.observe(s),s.querySelectorAll('[role="tab"]').forEach(f=>v.observe(f))},_=new MutationObserver(g);_.observe(s,{childList:!0,subtree:!0});let k=!1,S=()=>{k||(requestAnimationFrame(()=>{y(),k=!1}),k=!0)};return s.addEventListener("scroll",S,{passive:!0}),g(),y(),()=>{s.removeEventListener("scroll",S),v.disconnect(),_.disconnect()}},[s]);let m=(0,Rs.useMergeRefs)([a,y=>c(y)]);return(0,Dn.jsxs)(ke.List,{ref:m,activateOnFocus:o,"data-select-on-move":o?"true":"false",className:K(mt.tablist,l.isScrolling&&mt["is-scrolling"],l.first&&mt["is-overflowing-first"],l.last&&mt["is-overflowing-last"],mt[`is-${n}-variant`],r),...i,tabIndex:i.tabIndex??(l.isScrolling?-1:void 0),children:[t,(0,Dn.jsx)(ke.Indicator,{className:mt.indicator})]})});var Ts=d(Z(),1);var le=d(Z(),1);var zt=d(j(),1),Bn=!1,Qr=Bn?(0,le.createContext)(null):null;function lu(){let e=(0,le.useContext)(Qr);(0,le.useEffect)(()=>{if(e)return e.registerTab()},[e])}function uu(){}var Cs=Bn?lu:uu;function pu(){let e=(0,le.useContext)(Qr);(0,le.useEffect)(()=>{if(e)return e.registerPanel()},[e])}function fu(){}var Es=Bn?pu:fu;function mu({children:e}){let t=(0,le.useRef)(0),n=(0,le.useRef)(0),r=_s(()=>{let s=t.current,c=n.current;if(s!==c)throw new Error(`Tabs: Tab/Panel count mismatch (${s} Tabs, ${c} Panels). Each Tab must be associated with exactly one Panel. Mismatched or missing associations can break screen reader navigation and violate WAI-ARIA Tabs pattern requirements.`)}),o=(0,le.useCallback)(()=>(t.current+=1,r(),()=>{t.current-=1,r()}),[r]),i=(0,le.useCallback)(()=>(n.current+=1,r(),()=>{n.current-=1,r()}),[r]),a=(0,le.useMemo)(()=>({registerTab:o,registerPanel:i}),[o,i]);return(0,zt.jsx)(Qr.Provider,{value:a,children:e})}function bu({children:e}){return(0,zt.jsx)(zt.Fragment,{children:e})}var Ns=Bn?mu:bu;var Is=d(j(),1),eo="data-wp-hash";function to(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hu(document)),e.__wpStyleRuntime}function gu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${eo}]`))if(n.getAttribute(eo)===t)return!0;return!1}function As(e,t,n){if(!e.head)return;let r=to(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(gu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(eo,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function hu(e){let t=to();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)As(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ps(e,t){let n=to();n.styles.set(e,t);for(let r of n.documents.keys())As(r,e,t)}typeof process>"u",Ps("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var vu={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"};typeof process>"u",Ps("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var yu={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"},Os=(0,Ts.forwardRef)(function({className:t,...n},r){return Es(),(0,Is.jsx)(ke.Panel,{ref:r,className:K(vu.div,yu["outset-ring--focus-visible"],t),...n})});var Ls=d(Z(),1);var Un=d(j(),1),Ms=(0,Ls.forwardRef)(function({...t},n){return(0,Un.jsx)(hs,{children:(0,Un.jsx)(Ns,{children:(0,Un.jsx)(ke.Root,{ref:n,...t})})})});var zs=d(Z(),1);var bt=d(j(),1),ro="data-wp-hash";function oo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_u(document)),e.__wpStyleRuntime}function wu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ro}]`))if(n.getAttribute(ro)===t)return!0;return!1}function Fs(e,t,n){if(!e.head)return;let r=oo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(wu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ro,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function _u(e){let t=oo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Fs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xu(e,t){let n=oo();n.styles.set(e,t);for(let r of n.documents.keys())Fs(r,e,t)}typeof process>"u",xu("4fe0235857",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.b52027e89577c425__tablist{--direction-start:left;--direction-end:right;align-items:stretch;display:flex;overflow-inline:auto;overscroll-behavior-inline:none}.b52027e89577c425__tablist:dir(rtl){--direction-start:right;--direction-end:left}.b52027e89577c425__tablist{position:relative}.b52027e89577c425__tablist[data-orientation=horizontal]{--fade-width:4rem;--fade-gradient-base:transparent 0%,#000 var(--fade-width);--fade-gradient-composed:var(--fade-gradient-base),#000 60%,transparent 50%;max-width:100%;min-width:0;width:fit-content}.b52027e89577c425__tablist[data-orientation=horizontal]:not(._1b2afd5d8b4e4d3b__is-scrolling){overflow:visible}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first{mask-image:linear-gradient(to var(--direction-end),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to var(--direction-start),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first.de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to right,var(--fade-gradient-composed)),linear-gradient(to left,var(--fade-gradient-composed))}.b52027e89577c425__tablist[data-orientation=horizontal]._4f86bd1583b4d616__is-minimal-variant{gap:1rem}.b52027e89577c425__tablist[data-orientation=vertical]{flex-direction:column}@media not (prefers-reduced-motion){.fc69e98ce4a79364__indicator{transition-duration:.2s;transition-property:translate,width,height;transition-timing-function:ease-out}}.fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);pointer-events:none;position:absolute;z-index:1}@media not (forced-colors:active){.b52027e89577c425__tablist:has(>._0bf827d56aedad87__tab[aria-selected=true]:not([data-disabled]):focus-visible) .fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}}@media (forced-colors:active){.fc69e98ce4a79364__indicator{background-color:CanvasText}}.fc69e98ce4a79364__indicator[data-orientation=horizontal]{bottom:0;height:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));left:0;translate:var(--active-tab-left) 0;width:var(--active-tab-width)}.fc69e98ce4a79364__indicator[data-orientation=vertical]{height:max(0px,var(--active-tab-height) - 2 * var(--wpds-dimension-padding-md,12px));inset-inline-start:0;top:var(--wpds-dimension-padding-md,12px);translate:0 var(--active-tab-top);width:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._0bf827d56aedad87__tab{align-items:center;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);cursor:var(--wpds-cursor-control,pointer);display:flex;flex:1 0 auto;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);font-weight:400;line-height:1.2;outline:none;padding:0;position:relative;white-space:nowrap;z-index:1}._0bf827d56aedad87__tab:is([aria-selected=true],[data-disabled]){cursor:default}._0bf827d56aedad87__tab[data-disabled]{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){._0bf827d56aedad87__tab[data-disabled]{color:GrayText}}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible){color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible):after{background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);box-shadow:0 0 0 var(--_wp-ui-tabs-background-overhang,0) var(--wpds-color-background-interactive-neutral-weak-active,#ececec);opacity:1}._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{border-radius:var(--wpds-border-radius-sm,2px);opacity:0;pointer-events:none;position:absolute;z-index:-1}@media not (prefers-reduced-motion){._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{transition:opacity .1s linear}}._0bf827d56aedad87__tab:focus-visible:after,._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:before{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));opacity:1;outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));outline-offset:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*-1)}[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-inset:calc((48px - var(--wpds-dimension-size-md, 32px))/2);height:48px;padding-inline:var(--wpds-dimension-padding-lg,16px);scroll-margin:24px}[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{content:"";inset:var(--_wp-ui-tabs-background-inset)}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-overhang:var(--wpds-dimension-padding-xs,4px);padding-inline:0}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{border-radius:0;clip-path:inset(calc(var(--_wp-ui-tabs-background-overhang)*-1) round var(--wpds-border-radius-sm,2px));inset-block:calc(var(--_wp-ui-tabs-background-inset) + var(--_wp-ui-tabs-background-overhang));inset-inline:0;outline-offset:calc(var(--_wp-ui-tabs-background-overhang) - var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)))}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring):after{outline:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:not(:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring)):after{border-radius:max(0px,var(--wpds-border-radius-sm,2px) - var(--_wp-ui-tabs-background-overhang))}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:before{content:"";inset-block:var(--_wp-ui-tabs-background-inset);inset-inline:0;z-index:0}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:after{outline:none}[data-orientation=vertical] ._0bf827d56aedad87__tab{min-height:var(--wpds-dimension-size-lg,40px);padding:var(--wpds-dimension-padding-md,12px)}[data-orientation=vertical] ._0bf827d56aedad87__tab:after{content:"";inset:0}._3c4c6485a7535e47__focus-ring{display:none;pointer-events:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring{container-type:size;display:block;height:calc(100% - var(--_wp-ui-tabs-background-inset)*2);inset-inline-start:0;overflow:visible;position:absolute;top:var(--_wp-ui-tabs-background-inset);width:100%}._3c4c6485a7535e47__focus-ring rect{x:calc(var(--_wp-ui-tabs-background-overhang)*-1);rx:min(var(--wpds-border-radius-sm,2px),50cqh,50% + var(--_wp-ui-tabs-background-overhang));fill:none;stroke:var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));stroke-width:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*2);clip-path:inset(0 round var(--wpds-border-radius-sm,2px)) fill-box;height:100%;width:calc(100% + var(--_wp-ui-tabs-background-overhang)*2)}@media (forced-colors:active){._3c4c6485a7535e47__focus-ring rect{stroke:CanvasText}}._2b6f6b5f5f47c669__tab-children{align-items:center;display:flex;flex-grow:1}[data-orientation=horizontal] ._2b6f6b5f5f47c669__tab-children{justify-content:center}[data-orientation=vertical] ._2b6f6b5f5f47c669__tab-children{justify-content:start}}}._0bf827d56aedad87__tab ._3c4c6485a7535e47__focus-ring{all:revert-layer}');var no={tablist:"b52027e89577c425__tablist","is-scrolling":"_1b2afd5d8b4e4d3b__is-scrolling","is-overflowing-first":"a748791d2476b882__is-overflowing-first","is-overflowing-last":"de9499c98abfeaf8__is-overflowing-last","is-minimal-variant":"_4f86bd1583b4d616__is-minimal-variant",indicator:"fc69e98ce4a79364__indicator",tab:"_0bf827d56aedad87__tab","tab-children":"_2b6f6b5f5f47c669__tab-children","focus-ring":"_3c4c6485a7535e47__focus-ring"},js=(0,zs.forwardRef)(function({className:t,children:n,...r},o){return Cs(),(0,bt.jsx)(ke.Tab,{ref:o,className:K(no.tab,t),...r,children:(0,bt.jsxs)("span",{className:no["tab-children"],children:[n,(0,bt.jsx)("svg",{"aria-hidden":"true",focusable:"false",width:"0",height:"0",className:no["focus-ring"],children:(0,bt.jsx)("rect",{})})]})})});var Ys=d(Ot(),1),Js=d(Z(),1);var Ft=d(Z(),1),jt=d(j(),1),io="data-wp-hash";function ao(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ku(document)),e.__wpStyleRuntime}function Ru(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${io}]`))if(n.getAttribute(io)===t)return!0;return!1}function Vs(e,t,n){if(!e.head)return;let r=ao(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Ru(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(io,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function ku(e){let t=ao();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Vs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function so(e,t){let n=ao();n.styles.set(e,t);for(let r of n.documents.keys())Vs(r,e,t)}typeof process>"u",so("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Su={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"};typeof process>"u",so("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var Cu={"box-sizing":"ccc29f9575c4c758__box-sizing"};typeof process>"u",so("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');var gt={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"},Ds=(0,Ft.forwardRef)(function({className:t,children:n,visuallyDisabled:r,size:o="default",isBorderless:i,prefix:a,suffix:s,...c},l){return(0,jt.jsxs)("div",{ref:l,className:K(Su.div,Cu["box-sizing"],gt["input-layout"],gt[`is-size-${o}`],r&&gt["is-disabled"],i&&gt["is-borderless"],t),...c,children:[Ft.Children.count(a)>0&&(0,jt.jsx)("div",{className:gt["slot-wrapper"],"data-slot-type":"prefix",children:a}),n,Ft.Children.count(s)>0&&(0,jt.jsx)("div",{className:gt["slot-wrapper"],"data-slot-type":"suffix",children:s})]})});var Us=d(Z(),1),$s=d(j(),1),co="data-wp-hash";function lo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Nu(document)),e.__wpStyleRuntime}function Eu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${co}]`))if(n.getAttribute(co)===t)return!0;return!1}function Hs(e,t,n){if(!e.head)return;let r=lo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Eu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(co,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Nu(e){let t=lo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Hs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Tu(e,t){let n=lo();n.styles.set(e,t);for(let r of n.documents.keys())Hs(r,e,t)}typeof process>"u",Tu("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');var Bs={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"},uo=(0,Us.forwardRef)(function({padding:t="default",className:n,...r},o){return(0,$s.jsx)("div",{ref:o,className:K(Bs["input-layout-slot"],Bs[`is-padding-${t}`],n),...r})});uo.displayName="InputLayout.Slot";var Ws=Object.assign(Ds,{Slot:uo});var ht=d(Z(),1);function Ks(e){return e==null?"":String(e)}function Gs(e){let{type:t,value:n,defaultValue:r,"aria-valuetext":o,onValueChange:i}=e,a=t==="number"&&o===void 0,s=a&&n===void 0,c=(0,ht.useRef)(null),[l,u]=(0,ht.useState)(()=>Ks(r));(0,ht.useEffect)(()=>{let v=c.current;if(!s||!v)return;u(v.value);let g=k=>{k.target===v.form&&setTimeout(()=>u(v.value))},{ownerDocument:_}=v;return _.addEventListener("reset",g),()=>_.removeEventListener("reset",g)},[s]);let m=(v,g)=>{s&&u(v),i?.(v,g)},y=s?l:Ks(n);return{ref:c,"aria-valuetext":a?y||void 0:o,onValueChange:m}}var po=d(j(),1),fo="data-wp-hash";function mo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Au(document)),e.__wpStyleRuntime}function Iu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fo}]`))if(n.getAttribute(fo)===t)return!0;return!1}function Xs(e,t,n){if(!e.head)return;let r=mo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Iu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(fo,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Au(e){let t=mo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Xs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function bo(e,t){let n=mo();n.styles.set(e,t);for(let r of n.documents.keys())Xs(r,e,t)}typeof process>"u",bo("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Pu={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"};typeof process>"u",bo("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Ou={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};typeof process>"u",bo("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");var qs={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"},$n=(0,Js.forwardRef)(function({className:t,size:n="default",prefix:r,suffix:o,style:i,"aria-valuetext":a,onValueChange:s,...c},l){let{ref:u,...m}=Gs({type:c.type,value:c.value,defaultValue:c.defaultValue,"aria-valuetext":a,onValueChange:s}),y=(0,Ys.useMergeRefs)([l,u]);return(0,po.jsx)(Ws,{className:K(qs.layout,Ou["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:c.disabled,prefix:r,suffix:o,children:(0,po.jsx)(Tr,{ref:y,className:K(Pu.input,qs.input),...m,...c})})});var Qe={};tt(Qe,{Control:()=>yd,Description:()=>pd,Details:()=>gd,Item:()=>rd,Label:()=>sd,Root:()=>ed,VisualLabel:()=>No});var Zs=d(Z(),1);var ho=d(j(),1),go="data-wp-hash";function vo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mu(document)),e.__wpStyleRuntime}function Lu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${go}]`))if(n.getAttribute(go)===t)return!0;return!1}function Qs(e,t,n){if(!e.head)return;let r=vo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Lu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(go,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Mu(e){let t=vo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Qs(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function zu(e,t){let n=vo();n.styles.set(e,t);for(let r of n.documents.keys())Qs(r,e,t)}typeof process>"u",zu("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var Fu={"box-sizing":"ccc29f9575c4c758__box-sizing"},ju=e=>(0,ho.jsx)(Jr,{...e,direction:"column",gap:"sm"}),ed=(0,Zs.forwardRef)(function({className:t,render:n=ju,...r},o){return(0,ho.jsx)(ce.Root,{ref:o,className:K(Fu["box-sizing"],t),render:n,...r})});var td=d(Z(),1),nd=d(j(),1),rd=(0,td.forwardRef)(function(t,n){return(0,nd.jsx)(ce.Item,{ref:n,...t})});var id=d(Z(),1);var yo=d(j(),1),wo="data-wp-hash";function _o(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Du(document)),e.__wpStyleRuntime}function Vu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${wo}]`))if(n.getAttribute(wo)===t)return!0;return!1}function ad(e,t,n){if(!e.head)return;let r=_o(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Vu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(wo,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Du(e){let t=_o();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ad(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Bu(e,t){let n=_o();n.styles.set(e,t);for(let r of n.documents.keys())ad(r,e,t)}typeof process>"u",Bu("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var od={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"},sd=(0,id.forwardRef)(function({className:t,hideFromVision:n,variant:r,...o},i){let a=(0,yo.jsx)(ce.Label,{ref:i,className:K(od.label,r&&od[`is-${r}`],t),...o});return n?(0,yo.jsx)(Mt,{render:a}):a});var dd=d(Z(),1),cd=d(j(),1),xo="data-wp-hash";function Ro(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$u(document)),e.__wpStyleRuntime}function Uu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${xo}]`))if(n.getAttribute(xo)===t)return!0;return!1}function ld(e,t,n){if(!e.head)return;let r=Ro(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Uu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(xo,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function $u(e){let t=Ro();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ld(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ud(e,t){let n=Ro();n.styles.set(e,t);for(let r of n.documents.keys())ld(r,e,t)}typeof process>"u",ud("b92a7a208a",'.b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Hu={button:"b09f93ca9db3975d__button",input:"_3b1f4d7ae484fd26__input",textarea:"fb17c95f73a15f65__textarea",div:"_9accb800c6690ecb__div",p:"_34eaa4d831dd080e__p",heading:"_582c55aabf0291c9__heading",a:"ff54babdded157be__a",ol:"a975f2dfdaa36915__ol",li:"b653a0298d3bb01d__li",span:"af98d421cd1131bd__span"};typeof process>"u",ud("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Wu={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"},pd=(0,dd.forwardRef)(function({className:t,...n},r){return(0,cd.jsx)(ce.Description,{ref:r,className:K(Hu.p,Wu.description,t),...n})});var fd=d(Z(),1),md=d(pt(),1);var je=d(j(),1),ko="data-wp-hash";function So(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Gu(document)),e.__wpStyleRuntime}function Ku(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ko}]`))if(n.getAttribute(ko)===t)return!0;return!1}function bd(e,t,n){if(!e.head)return;let r=So(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Ku(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ko,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Gu(e){let t=So();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)bd(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function qu(e,t){let n=So();n.styles.set(e,t);for(let r of n.documents.keys())bd(r,e,t)}typeof process>"u",qu("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Yu={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"},gd=(0,fd.forwardRef)(function({className:t,...n},r){return(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(Mt,{render:(0,je.jsx)(ce.Description,{}),children:(0,md.__)("More details follow the field.")}),(0,je.jsx)("div",{ref:r,className:K(Yu.description,t),...n})]})});var hd=d(Z(),1),vd=d(j(),1),yd=(0,hd.forwardRef)(function(t,n){return(0,vd.jsx)(ce.Control,{ref:n,...t})});var _d=d(Z(),1),Co="data-wp-hash";function Eo(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xu(document)),e.__wpStyleRuntime}function Ju(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Co}]`))if(n.getAttribute(Co)===t)return!0;return!1}function xd(e,t,n){if(!e.head)return;let r=Eo(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Ju(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Co,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Xu(e){let t=Eo();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)xd(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zu(e,t){let n=Eo();n.styles.set(e,t);for(let r of n.documents.keys())xd(r,e,t)}typeof process>"u",Zu("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var wd={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"},No=(0,_d.forwardRef)(function({className:t,render:n,variant:r,...o},i){return ut({defaultTagName:"span",render:n,ref:i,props:be(o,{className:K(wd.label,r&&wd[`is-${r}`],t)})})});No.displayName="Field.VisualLabel";var Rd=d(Z(),1);var et=d(j(),1),To="data-wp-hash";function Io(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ep(document)),e.__wpStyleRuntime}function Qu(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${To}]`))if(n.getAttribute(To)===t)return!0;return!1}function kd(e,t,n){if(!e.head)return;let r=Io(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Qu(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(To,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function ep(e){let t=Io();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)kd(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tp(e,t){let n=Io();n.styles.set(e,t);for(let r of n.documents.keys())kd(r,e,t)}typeof process>"u",tp("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");var np={root:"df5861c8fb684609__root"},Vt=(0,Rd.forwardRef)(function({className:t,label:n,description:r,details:o,hideLabelFromVision:i,...a},s){return(0,et.jsxs)(Qe.Root,{className:K(np.root,t),children:[(0,et.jsx)(Qe.Label,{hideFromVision:i,children:n}),(0,et.jsx)($n,{ref:s,...a}),r&&(0,et.jsx)(Qe.Description,{children:r}),o&&(0,et.jsx)(Qe.Details,{children:o})]})});var Cd=d(j(),1);var vt=d(E(),1);var V_=(0,vt.createContext)(null);var ip={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function Te(e,t="default",n){return{...ip[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Lo=d(j(),1);var Ve=d(E(),1);var Ed=d(j(),1);var Nd=d(E(),1);var $_=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var Z_=(0,Ve.createContext)(null);var Mo=d(j(),1);var Dt=d(E(),1);var zo=d(j(),1);var Bt=d(E(),1);var hx=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"});var Fo=d(j(),1);var Hn=d(E(),1);var Id=d(j(),1);if(!document.head.querySelector("style[data-wp-hash='353a32bb01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","353a32bb01"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
  --sp-bg: var(--sp-admin-background, var(--background, light-dark(#fff, #141414)));
  --sp-fg: var(--sp-admin-foreground, var(--foreground, light-dark(#141414, #fff)));
  --sp-muted: var(--sp-admin-muted, var(--muted, light-dark(#1414140f, #ffffff1a)));
  --sp-muted-hover: var(--sp-admin-muted-hover, var(--muted-hover, light-dark(#1414141a, #ffffff26)));
  --sp-muted-fg: var(--sp-admin-muted-foreground, var(--muted-foreground, light-dark(#6a6a6a, #a0a0a0)));
  --sp-card: var(--sp-admin-card, var(--card, light-dark(#f6f6f6, #202020)));
  --sp-popover: var(--sp-admin-popover, var(--popover, light-dark(#fff, #292929)));
  --sp-field: var(--sp-admin-field, var(--field, light-dark(#14141414, #ffffff14)));
  --sp-border: var(--sp-admin-border, var(--border, light-dark(#14141414, #ffffff1a)));
  --sp-input: var(--sp-admin-input, var(--input, light-dark(#1414142e, #fff3)));
  --sp-ring: var(--sp-admin-ring, var(--ring, light-dark(#14141480, #fff9)));
  --sp-primary: var(--sp-admin-primary, var(--primary, #1efe57));
  --sp-primary-fg: var(--sp-admin-primary-foreground, var(--primary-foreground, #141414));
  --sp-primary-hover: color-mix(in srgb, var(--sp-primary) 92%, black);
  --sp-destructive: var(--sp-admin-destructive, var(--destructive, #eb0e00));
  --sp-destructive-fg: var(--sp-admin-destructive-foreground, var(--destructive-foreground, #fff));
  --sp-destructive-text: var(--sp-admin-destructive-text, var(--destructive-text, light-dark(var(--sp-destructive), color-mix(in oklch, var(--sp-destructive) 55%, white))));
  --sp-destructive-soft: var(--sp-admin-destructive-soft, var(--destructive-soft, light-dark(color-mix(in oklch, var(--sp-destructive) 12%, var(--sp-bg)), color-mix(in oklch, var(--sp-destructive) 18%, var(--sp-bg)))));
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
`)),document.head.appendChild(e)}var U=d(pt());import{Page as bp}from"@spacepress-admin/admin-toolkit";var Wn=d(Z()),Od=d(Ot()),ae=d(pt()),yt=d(j());import{DataViews as up,filterSortAndPaginate as pp}from"@spacepress-admin/dataviews";function Kn(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function fp(e){if(e==null||e==="")return"\u2014";let t=typeof e=="number"?e:Number(e),n=!Number.isNaN(t)&&t>1e9?new Date(t>1e12?t:t*1e3):new Date(String(e));return Number.isNaN(n.getTime())?String(e):new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"}).format(n)}function Ad(e){if(typeof e=="string")try{e=JSON.parse(e)}catch{return String(e)}return Array.isArray(e)?e.filter(t=>typeof t=="string").join(", "):""}var mp={name:(0,ae.__)("Name","spacepress-admin"),emails:(0,ae.__)("Email","spacepress-admin"),status:(0,ae.__)("Status","spacepress-admin"),id:(0,ae.__)("ID","spacepress-admin"),origins:(0,ae.__)("Allowed origins","spacepress-admin"),redirects:(0,ae.__)("Callback URLs","spacepress-admin"),enabled:(0,ae.__)("Status","spacepress-admin"),label:(0,ae.__)("Session","spacepress-admin"),wp_user_id:(0,ae.__)("User ID","spacepress-admin"),created_at:(0,ae.__)("Created","spacepress-admin"),expires_at:(0,ae.__)("Expires","spacepress-admin"),revoked_at:(0,ae.__)("Revoked","spacepress-admin"),type:(0,ae.__)("Event","spacepress-admin")},jo={people:["name","emails","status"],organizations:["name","id","created_at"],applications:["name","id","origins","enabled","redirects"],sessions:["label","wp_user_id","created_at","expires_at","revoked_at"],"security-events":["type","wp_user_id","created_at"]};function Pd(e,t){let n=e[t];switch(t){case"emails":return Array.isArray(n)?n.filter(Kn).map(r=>r.email).filter(Boolean).join(", "):String(e.email??"");case"name":return String(e.name??e.display_name??e.id);case"origins":return Ad(n)||String(e.origin??"");case"redirects":return Ad(n);case"enabled":return Number(n)===1?(0,ae.__)("Enabled","spacepress-admin"):(0,ae.__)("Disabled","spacepress-admin");case"label":return String(n||String(e.id).slice(0,12));case"wp_user_id":return Number(n)?"#"+String(n):"";case"created_at":case"expires_at":case"revoked_at":return fp(n);default:return String(n??"")}}function Ut({section:e,rows:t,actions:n,loading:r}){let[o,i]=(0,Wn.useState)(!1),a=(0,Od.useResizeObserver)(f=>{let I=f[0]?.contentRect.width;I&&i(I<800)}),[s,...c]=jo[e],[l,u]=(0,Wn.useState)({type:"table",page:1,perPage:20,fields:jo[e],layout:{styles:e==="applications"?{name:{width:"17%"},id:{width:"19%"},origins:{width:"20%"},enabled:{minWidth:"12ch"}}:{[s]:{width:"26%"}}}}),[m,y]=(0,Wn.useState)({type:"list",page:1,perPage:20,titleField:s,fields:c}),v=o?m:l;function g(f){let{page:I,perPage:b,search:p,sort:w,filters:N}=f,h={page:I,perPage:b,search:p,sort:w,filters:N};f.type==="list"?(y(f),u(R=>({...R,...h}))):(u(f),y(R=>({...R,...h})))}let _=jo[e].map(f=>{let I=f==="id"&&e==="applications"?(0,ae.__)("Client ID","spacepress-admin"):mp[f];return{id:f,label:I,enableGlobalSearch:!0,getValue:({item:b})=>f.endsWith("_at")?Number(b[f]):Pd(b,f),render:({item:b})=>(0,yt.jsxs)("span",{className:"sp-identity-value",children:[o&&f!==s&&(0,yt.jsxs)("span",{className:"sp-identity-muted",children:[I," "]}),Pd(b,f)||"\u2014"]})}}),{data:k,paginationInfo:S}=pp(t,v,_);return(0,yt.jsx)("div",{ref:a,className:"sp-identity-rows",children:(0,yt.jsx)(up,{data:k,fields:_,getItemId:f=>String(f.id),view:v,actions:n,onChangeView:g,isLoading:r,defaultLayouts:o?{list:{}}:{table:{}},paginationInfo:S})})}if(!document.head.querySelector("style[data-wp-hash='73a2d3fca1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","73a2d3fca1"),e.appendChild(document.createTextNode(`.sp-identity {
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
`)),document.head.appendChild(e)}var z=d(j()),Vo=[{key:"people",label:(0,U.__)("People","spacepress-admin")},{key:"organizations",label:(0,U.__)("Organizations","spacepress-admin")},{key:"applications",label:(0,U.__)("Applications","spacepress-admin")},{key:"sessions",label:(0,U.__)("Sessions","spacepress-admin")},{key:"authentication",label:(0,U.__)("Authentication","spacepress-admin")},{key:"security-events",label:(0,U.__)("Security Events","spacepress-admin")}];function Ld(e){if(e&&typeof e=="object"){let t=e;if(t.error&&typeof t.error=="object"&&"message"in t.error)return String(t.error.message);if("message"in t)return String(t.message)}return(0,U.__)("Unable to complete request.","spacepress-admin")}async function wt(e,t="GET",n){let r=await(0,Md.default)({path:`/spacepress-identity/v1/admin/${e}`,method:t,data:n});return r&&typeof r=="object"&&"data"in r?r.data:r}function gp(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-",t="";for(let n=0;n<24;n++)t+=e[Math.floor(Math.random()*e.length)];return t}function Bo(){let[e,t]=(0,ue.useState)("people"),[n,r]=(0,ue.useState)(null),[o,i]=(0,ue.useState)(!0),[a,s]=(0,ue.useState)(!1),[c,l]=(0,ue.useState)(""),[u,m]=(0,ue.useState)(""),[y,v]=(0,ue.useState)(0),[g,_]=(0,ue.useState)(""),[k,S]=(0,ue.useState)(""),[f,I]=(0,ue.useState)(""),b=(0,ue.useCallback)(()=>v(h=>h+1),[]);(0,ue.useEffect)(()=>{let h=!0;return i(!0),l(""),r(R=>R?.tab===e?R:null),wt(e).then(R=>{h&&(r({tab:e,value:R}),i(!1))}).catch(R=>{h&&(r(null),l(Ld(R)),i(!1))}),()=>{h=!1}},[e,y]);let p=async(h,R)=>{s(!0),l(""),m("");try{await h(),m(R),b()}catch(C){l(Ld(C))}finally{s(!1)}},w=()=>{if(o&&n?.tab!==e)return(0,z.jsxs)("div",{className:"sp-identity-loading",children:[(0,z.jsx)(Lt,{}),(0,z.jsx)("span",{children:(0,U.__)("Loading\u2026","spacepress-admin")})]});if(!n||n.tab!==e)return null;let h=n.value,R=Array.isArray(h)?h.filter(Kn):[];if(e==="people"){let T=P=>P?.status==="suspended"||P?.suspended===!0;return(0,z.jsx)(Ut,{section:e,rows:R,loading:o,actions:[{id:"suspend",label:P=>T(P[0])?(0,U.__)("Reactivate account","spacepress-admin"):(0,U.__)("Suspend account","spacepress-admin"),isEligible:()=>!a,callback:([P])=>{let J=String(P.id??P.wp_user_id);p(()=>wt("people/suspend","POST",{id:J,suspended:!T(P)}),T(P)?(0,U.__)("Account reactivated.","spacepress-admin"):(0,U.__)("Account suspended.","spacepress-admin"))}}]})}if(e==="organizations"||e==="security-events")return(0,z.jsx)(Ut,{section:e,rows:R,loading:o});if(e==="applications")return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)("form",{className:"sp-identity-card",onSubmit:T=>{T.preventDefault(),!(!g.trim()||!k.trim()||!f.trim())&&p(async()=>{await wt("applications","POST",{name:g.trim(),redirect_uri:k.trim(),origin:f.trim(),idempotency_key:gp()}),_(""),S(""),I("")},(0,U.__)("OAuth application registered.","spacepress-admin"))},children:[(0,z.jsx)("h3",{children:(0,U.__)("Register OAuth Application","spacepress-admin")}),(0,z.jsxs)("div",{className:"sp-identity-form-grid",children:[(0,z.jsx)(Vt,{className:"sp-ui-field",label:(0,U.__)("Name","spacepress-admin"),value:g,onValueChange:_,placeholder:"My Client App"}),(0,z.jsx)(Vt,{className:"sp-ui-field",label:(0,U.__)("Redirect URI","spacepress-admin"),value:k,onValueChange:S,placeholder:"https://app.example.com/callback"}),(0,z.jsx)(Vt,{className:"sp-ui-field",label:(0,U.__)("Allowed Origin","spacepress-admin"),value:f,onValueChange:I,placeholder:"https://app.example.com"}),(0,z.jsx)(Vn,{type:"submit",...Te("primary"),disabled:a||!g.trim()||!k.trim()||!f.trim(),children:(0,U.__)("Add Application","spacepress-admin")})]})]}),(0,z.jsx)(Ut,{section:e,rows:R,loading:o,actions:[{id:"status",label:T=>Number(T[0]?.enabled)===1?(0,U.__)("Disable application","spacepress-admin"):(0,U.__)("Enable application","spacepress-admin"),isEligible:()=>!a,callback:([T])=>{let P=Number(T.enabled)!==1;p(()=>wt("applications/status","POST",{id:String(T.id),enabled:P}),P?(0,U.__)("Application enabled.","spacepress-admin"):(0,U.__)("Application disabled.","spacepress-admin"))}}]})]});if(e==="sessions")return(0,z.jsx)(Ut,{section:e,rows:R,loading:o,actions:[{id:"revoke",label:(0,U.__)("Revoke session","spacepress-admin"),isEligible:T=>!a&&!T.revoked_at,callback:([T])=>{p(()=>wt("sessions/revoke","POST",{user_id:String(T.wp_user_id),id:String(T.id)}),(0,U.__)("Session revoked.","spacepress-admin"))}}]});let C=Kn(h)?h:{},x=Array.isArray(C.providers)?C.providers.map(String):[],L=C.callbacks&&typeof C.callbacks=="object"?C.callbacks:{},D=C.keys&&typeof C.keys=="object"?C.keys:{},Y=Array.isArray(D.keys)?D.keys:[];return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)("div",{className:"sp-identity-card",children:[(0,z.jsx)("h3",{children:(0,U.__)("Sign-in Providers","spacepress-admin")}),x.length===0?(0,z.jsx)("p",{className:"sp-identity-muted",children:(0,U.__)("Email & password sign-in active. No external OAuth providers configured.","spacepress-admin")}):(0,z.jsxs)("table",{className:"sp-identity-table",children:[(0,z.jsx)("thead",{children:(0,z.jsxs)("tr",{children:[(0,z.jsx)("th",{children:(0,U.__)("Provider","spacepress-admin")}),(0,z.jsx)("th",{children:(0,U.__)("Redirect URI","spacepress-admin")})]})}),(0,z.jsx)("tbody",{children:x.map(T=>(0,z.jsxs)("tr",{children:[(0,z.jsx)("td",{children:(0,z.jsx)("span",{className:"sp-identity-badge is-success",children:T})}),(0,z.jsx)("td",{className:"sp-identity-code",children:String(L[T]??"\u2014")})]},T))})]}),(0,z.jsx)("p",{className:"sp-identity-muted",children:(0,U.__)("Add Google with SP_IDENTITY_GOOGLE_CLIENT_ID and SP_IDENTITY_GOOGLE_CLIENT_SECRET, or an OpenID Connect provider with discovery and a UserInfo endpoint (Okta, Auth0, Microsoft Entra ID, Keycloak) with SP_IDENTITY_OIDC_ISSUER, SP_IDENTITY_OIDC_CLIENT_ID, SP_IDENTITY_OIDC_CLIENT_SECRET and SP_IDENTITY_OIDC_NAME. Register the redirect URI shown with the provider.","spacepress-admin")})]}),(0,z.jsxs)("div",{className:"sp-identity-card",children:[(0,z.jsxs)("div",{className:"sp-identity-toolbar",children:[(0,z.jsx)("h3",{children:(0,U.__)("Signing Keys (JWKS)","spacepress-admin")}),(0,z.jsx)(Vn,{...Te("secondary"),disabled:a,onClick:()=>void p(()=>wt("keys/rotate","POST"),(0,U.__)("Signing keys rotated.","spacepress-admin")),children:(0,U.__)("Rotate Keys","spacepress-admin")})]}),(0,z.jsxs)("p",{className:"sp-identity-muted",children:[Y.length," ",(0,U.__)("active signing key(s).","spacepress-admin")]}),Y.map((T,P)=>(0,z.jsxs)("div",{className:"sp-identity-code",children:["kid: ",String(T.kid??"\u2014")," (",String(T.alg??T.kty??""),")"]},String(T.kid??P)))]})]})},N=(0,z.jsx)(Ze.List,{className:"sp-identity-tabs","aria-label":(0,U.__)("Identity & Auth","spacepress-admin"),children:Vo.map(h=>(0,z.jsx)(Ze.Tab,{value:h.key,className:"sp-ui-tab",children:h.label},h.key))});return(0,z.jsx)(Ze.Root,{className:"sp-identity",value:e,onValueChange:h=>{let R=Vo.find(C=>C.key===h);R&&(m(""),t(R.key))},children:(0,z.jsx)(bp,{title:(0,U.__)("Identity & Auth","spacepress-admin"),subTitle:(0,U.__)("Accounts, organizations, OAuth applications, sessions, and security logs.","spacepress-admin"),tabs:N,actions:(0,z.jsx)(Vn,{...Te("secondary","compact"),onClick:b,children:(0,U.__)("Refresh","spacepress-admin")}),children:Vo.map(h=>(0,z.jsx)(Ze.Panel,{value:h.key,children:e===h.key&&(0,z.jsxs)("div",{className:"sp-identity-body",children:[c&&(0,z.jsx)(Do.Notice,{status:"error",isDismissible:!0,onRemove:()=>l(""),children:c}),u&&(0,z.jsx)(Do.Notice,{status:"success",isDismissible:!0,onRemove:()=>m(""),children:u}),w()]})},h.key))})})}var Jx=Bo,Xx=void 0,Zx="/identity";export{Xx as inspector,Zx as path,Jx as stage};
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
