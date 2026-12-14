var Ed=Object.defineProperty;var ku=a=>{throw TypeError(a)};var Td=(a,n,r)=>n in a?Ed(a,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):a[n]=r;var mn=(a,n,r)=>Td(a,typeof n!="symbol"?n+"":n,r),gi=(a,n,r)=>n.has(a)||ku("Cannot "+r);var Q=(a,n,r)=>(gi(a,n,"read from private field"),r?r.call(a):n.get(a)),bn=(a,n,r)=>n.has(a)?ku("Cannot add the same private member more than once"):n instanceof WeakSet?n.add(a):n.set(a,r),Sa=(a,n,r,o)=>(gi(a,n,"write to private field"),o?o.call(a,r):n.set(a,r),r),zn=(a,n,r)=>(gi(a,n,"access private method"),r);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const _ of l)if(_.type==="childList")for(const f of _.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&o(f)}).observe(document,{childList:!0,subtree:!0});function r(l){const _={};return l.integrity&&(_.integrity=l.integrity),l.referrerPolicy&&(_.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?_.credentials="include":l.crossOrigin==="anonymous"?_.credentials="omit":_.credentials="same-origin",_}function o(l){if(l.ep)return;l.ep=!0;const _=r(l);fetch(l.href,_)}})();const nc=!1;var tc=Array.isArray,Md=Array.prototype.indexOf,Io=Array.prototype.includes,_i=Array.from,rc=Object.defineProperty,Vs=Object.getOwnPropertyDescriptor,Ad=Object.getOwnPropertyDescriptors,Rd=Object.prototype,Ld=Array.prototype,ac=Object.getPrototypeOf,wu=Object.isExtensible;function Cd(a){return typeof a=="function"}const Ri=()=>{};function Od(a){for(var n=0;n<a.length;n++)a[n]()}function Nd(){var a,n,r=new Promise((o,l)=>{a=o,n=l});return{promise:r,resolve:a,reject:n}}function zo(a,n){if(Array.isArray(a))return a;if(!(Symbol.iterator in Object(a))){const o=Math.min(n,a.length);return Array.from({length:o},(l,_)=>a[_])}const r=[];for(const o of a)if(r.push(o),r.length===n)break;return r}const kt=2,bo=4,Qi=8,Pd=1<<24,ns=16,Ya=32,Ps=64,sc=128,Zi=256,sa=512,va=1024,Jr=2048,Na=4096,Ma=8192,oa=16384,Fs=32768,Jo=1<<25,eo=65536,ei=1<<17,Id=1<<18,Pl=1<<19,Fd=1<<20,Ta=1<<25,Co=1<<21,Ws=1<<22,Ga=1<<23,Dd=1<<27,ts=1<<26,Ko=Symbol("$state"),oc=Symbol("component"),qd=Symbol("legacy props"),Kl=Symbol("attributes"),Li=Symbol("class"),Ci=Symbol("style"),Yo=Symbol("text"),Ug=Symbol("hmr anchor"),Ud=1,Bd=2,lc=4,jd=8,Yd=16,Gd=1,Vd=4,$d=8,Hd=16,zd=4,ic=1,uc={},Ea=Symbol("uninitialized"),Kd="http://www.w3.org/1999/xhtml";function Xd(){console.warn("https://svelte.dev/e/derived_inert")}function Wd(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function cc(a){return a===this.v}function Jd(a,n){return a!=a?n==n:a!==n||a!==null&&typeof a=="object"||typeof a=="function"}function dc(a){return!Jd(a,this.v)}function _c(a){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Qd(a,n,r){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Zd(a){throw new Error("https://svelte.dev/e/effect_in_teardown")}function e_(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function n_(a){throw new Error("https://svelte.dev/e/effect_orphan")}function t_(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function fc(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function r_(a){throw new Error("https://svelte.dev/e/props_invalid_value")}function a_(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function s_(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function o_(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function l_(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let pc=!1,i_=!1,eu=!1,So=[];function u_(){var a=So;So=[],Od(a)}function Qo(a){if(So.length===0){var n=So;queueMicrotask(()=>{n===So&&u_()})}So.push(a)}const c_=-7169;function es(a,n){a.f=a.f&c_|n}function Il(a){(a.f&sa)!==0||a.edges===null?es(a,va):es(a,Na)}let ba=null;function ni(a){ba=a}function la(a,n=!1,r){ba={p:ba,i:!1,c:null,e:null,s:a,x:null,r:$t,l:null}}function ia(a){var n=ba,r=n.e;if(r!==null){n.e=null;for(var o of r)Pc(o)}return n.i=!0,ba=n.p,nu(a)}function nu(a={}){return rc(a,oc,{value:!0}),a}function mc(){return!0}let hc=null;function d_(a,n,r,o){var l=n.map(Zo);{o(l);return}}function __(a){for(;a.merged!==null;)a=a.merged;return a}function Zo(a){var n=kt|Jr;return $t!==null&&($t.f|=Pl),{ctx:ba,deps:null,dv:null,edges:null,effects:null,equals:cc,f:n,fn:a,reactions:null,rv:0,v:Ea,wv:0,parent:$t,ac:null}}const xu=Symbol("obsolete");function L(a){const n=Zo(a);return Yc(n),n}function vc(a){const n=Zo(a);return n.equals=dc,n}function f_(a){var n=a.effects;if(n!==null){a.effects=null;for(var r=0;r<n.length;r+=1)ps(n[r])}}function fi(a){var n=$t,r=a.parent;if(!Rs&&r!==null&&a.v!==Ea&&(r.f&(oa|Ma))!==0)return Xd(),Il(a),a.v;to(r);try{return f_(a),Hc(a)}finally{to(n)}}function el(a){var n=a;if(uu(n)){var r=Zr==null?void 0:Zr.records,o=r==null?void 0:r.get(n);o!==void 0&&oi(o.deps,o.dv)?(r.delete(n),Xc(n,o)):fi(n)}}function ti(a){var k;var n=Ba,r=n.get(a);if(r!==void 0||ga!==null&&(a.f&sa)===0&&(r=Q_(a),r!==void 0))return r;var o=rl,l=Zr,_=Zn.get(a),f=_??a,v=_===void 0?(a.f&ts)!==0:_.assigned,g=l.get_record(a);return v&&!iu((g??a).deps,f.wv)?r=f:g!==void 0&&oi(g.deps,g.dv)?r=g:_===void 0&&!v&&a.dv!==null&&oi(a.deps,a.dv)?r=a:(fi(a),r=((k=l.records)==null?void 0:k.get(a))??a),(a.f&sa)!==0?n.set(a,r):ga!==null&&Z_(a,r,o),r}function p_(a){var n;if(a.effects!==null)for(const r of a.effects)(r.teardown||(r.f&Dd)!==0)&&((n=r.teardown)==null||n.call(r),r.fn!==null&&(r.teardown=Ri),cu(r),au(r))}function gc(a){if(a.effects!==null)for(const n of a.effects)n.teardown&&n.fn!==null&&al(n)}let Js=null,wo=null,Tr=null,Bl=null,xt=null;function Oi(a){xt=a}function ri(a){var n=xt={reverted_values:new Map(xt==null?void 0:xt.reverted_values),derived_cache:new Map,parent:xt};for(const[r,o]of a??[])n.reverted_values.set(r,o);return n}function bc(a){for(var n=xt;n!==null;n=n.parent)n.reverted_values.delete(a),n.derived_cache.clear()}let Zn=null,Ba=null,Zr=null,Ni=null;var bi=new Set;let Xo=null,Xl=null;var Su=0,uo=null,yi=0;let m_=1,ki=null;var sl,ol,Qa,ys,Eo,us,cs,Hs,zs,Xi,ui,Sn,Pi,Wl,yc,Ii,kc,h_,wc,xc,Sc,Fi,Go,_o,v_,Di,qi,Ui,g_,Vo;const ci=class ci{constructor(){bn(this,Sn);mn(this,"id",m_++);mn(this,"started",!1);mn(this,"linked",!0);mn(this,"prev",null);mn(this,"next",null);mn(this,"async_deriveds",new Map);mn(this,"current",new Map);mn(this,"previous",new Map);mn(this,"records",null);mn(this,"folded",[]);bn(this,sl,new Map);bn(this,ol,new Map);bn(this,Qa,new Map);bn(this,ys,[]);bn(this,Eo,null);bn(this,us,new Map);bn(this,cs,[]);bn(this,Hs,new Set);bn(this,zs,new Set);mn(this,"is_fork",!1);mn(this,"merged",null);mn(this,"merge_requests",new Set);bn(this,Xi,!1);bn(this,ui,!1);wo===null?Js=wo=this:(wo.next=this,this.prev=wo),wo=this}is_skipped(n){for(var r=n;r!==null;r=r.parent)if(zn(this,Sn,Wl).call(this,r))return!0;return!1}is_blocked_by(n,r=null){return!1}is_boundary_ready(n){return!0}skip_effect(n){Q(this,Hs).add(n),Q(this,zs).delete(n)}unskip_effect(n){(Q(this,Hs).delete(n)||!Q(this,zs).has(n)&&((n.f&Ta)!==0||this.folded.some(r=>Q(r,Hs).has(n))))&&this.revalidate_branch(n),Q(this,zs).add(n)}unskip_new_effect(n){Q(this,zs).add(n)}revalidate_branch(n){for(var r=n.first;r!==null;r=r.next){var o=r.f;(o&(oa|Ma))===0&&!zn(this,Sn,Wl).call(this,r)&&((o&(Ya|Ps|ei))===0&&r.fn!==null&&this.schedule(r,Na),this.revalidate_branch(r))}}capture(n,r,o,l=!1,_=null){var f=this.previous.get(n),v=w_(this,n);f===void 0&&(f=v==null?void 0:v.previous.get(n),f===void 0&&(n.v!==Ea||(n.f&(kt|Ws))===0)&&(f={v:n.v,wv:n.wv,e:(n.f&Ga)!==0,assigned:(n.f&ts)!==0}),f!==void 0&&this.previous.set(n,f)),Rs?bc(n):f!==void 0&&(xt==null||xt.reverted_values.set(n,f),xt==null||xt.derived_cache.clear());var g={v:r,wv:o?n.wv:lu(),e:l,assigned:(n.f&kt)!==0,async:(n.f&Ws)!==0};this.current.set(n,g),jl&&($s??($s=new Set)).add(n),Zn==null||Zn.set(n,g),o&&ou(),Ba==null||Ba.delete(n),!this.is_fork&&v!==null&&v.previous.set(n,g),!this.is_fork&&!o&&v===null&&x_(n,g),o||(uo=null,yi=0,this.mark(n,Jr,_),uo=null)}deactivate(){Tr=Bl=Zn=Ba=Zr=null}flush(){var r;var n=ri(this.previous);try{if(zn(this,Sn,Ii).call(this),bi.size>0)for(const o of bi)bi.delete(o),o.linked&&!Q(o,ui)&&zn(r=o,Sn,Ii).call(r)}finally{Su=0,Ni=null,Xo=null,Xl=null,xt=n.parent,this.deactivate()}}discard(){var n;zn(this,Sn,Di).call(this,Q(this,ol));for(const r of this.async_deriveds.values())r.reject(xu);zn(this,Sn,Vo).call(this),(n=Q(this,Eo))==null||n.resolve()}commit_writes(){}increment(n){}decrement(n){}oncommit(n){Q(this,sl).set(n,Za!=null&&Za.size?Za:null)}ondiscard(n){Q(this,ol).set(n,Za!=null&&Za.size?Za:null)}settled(){return(Q(this,Eo)??Sa(this,Eo,Nd())).promise}static ensure(){if(Tr===null){const n=Tr=new ci;Bl===null&&Qo(()=>{n.started||n.flush()})}return Tr}activate(){Tr=this,Zr=this,ki!==this.id&&(ki=null);{Zn=Ba=null;return}}get_record(n){var l,_;for(var r=(l=this.records)==null?void 0:l.get(n),o=this.folded.length;r===void 0&&o--;)r=(_=this.folded[o].records)==null?void 0:_.get(n);return r}mark(n,r,o=null){var l=n.reactions;if(l!==null){var _=l.length;if(yi+=_,yi>1e5&&uo===null&&(uo=new Set),uo!==null){if(uo.has(n))return;uo.add(n)}for(var f=0;f<_;f++){var v=l[f],g=v.f,k=(g&Jr)===0;if((g&kt)!==0){k&&es(v,r);var b=v;Ba==null||Ba.delete(b),this.mark(b,Na,o)}else if(k){var E=v;(g&ns)!==0&&Ua!==null&&(es(E,r),Ua.add(E)),o!==null?(es(E,r),o.push(E)):this.schedule(E,r)}}}}schedule(n,r){if(Ni=n,Zr!==null&&Zr!==this&&n!==yt){zn(this,Sn,Go).call(this,n,(n.f&Co)!==0?r:Na);return}if(Bl!==this&&yt===null){if(this.prev!==null||this.next!==null||this.is_fork){zn(this,Sn,Go).call(this,n,Na);return}r=Na}zn(this,Sn,qi).call(this,n,r)}};sl=new WeakMap,ol=new WeakMap,Qa=new WeakMap,ys=new WeakMap,Eo=new WeakMap,us=new WeakMap,cs=new WeakMap,Hs=new WeakMap,zs=new WeakMap,Xi=new WeakMap,ui=new WeakMap,Sn=new WeakSet,Pi=function(){return!1},Wl=function(n){return Q(this,Hs).has(n)||(n.f&Ta)!==0&&!Q(this,zs).has(n)},yc=function(){var n=[];for(const _ of Q(this,cs))if(!((_.f&oa)!==0||(_.f&(Jr|Na))===0)){for(var r=_,o=!1;r.parent!==null;){r=r.parent;var l=r.f;if((l&(Ps|Ya))!==0){if((l&va)===0){o=!0;break}r.f^=va}}o||n.push(r)}return Sa(this,cs,[]),n},Ii=function(){var r;for(var n=this;n!==null;)n=zn(r=n,Sn,kc).call(r)},kc=function(){var X,ne,U,te;if(Tr=Bl=this,Q(this,ys).length>0){for(const q of Q(this,ys)){var n=Q(this,Qa).get(q)??0;n<=1?Q(this,Qa).delete(q):Q(this,Qa).set(q,n-1)}Q(this,ys).length=0}if(xt==null||xt.derived_cache.clear(),this.started=!0,ki=this.id,Q(this,us).size>0){for(const[q,O]of Q(this,us))zn(this,Sn,qi).call(this,q,O);Q(this,us).clear()}this.activate();for(var r=Xo=[],o=[],l=Xl=[];Q(this,cs).length>0;){Su++>1e3&&(zn(this,Sn,Vo).call(this),y_());for(const q of zn(this,Sn,yc).call(this))try{zn(this,Sn,wc).call(this,q,r,o)}catch(O){throw Bi(q,!0),zn(this,Sn,Pi).call(this)||this.discard(),O}if(Q(this,cs).length>0){for(const q of o)Q(this,cs).push(q);for(const q of r)Q(this,cs).push(q);o.length=0,r.length=0}}if(Tr=null,l.length>0){var _=ci.ensure();for(const q of l)(q.f&va)===0&&_.schedule(q,Na)}if(Xo=null,Xl=null,this.merge_requests.size>0){const q=Array.from(this.merge_requests,__).filter(O=>O!==this&&O.linked&&!O.is_fork).sort((O,ue)=>O.id-ue.id);if(this.merge_requests.clear(),q.length>0){zn(this,Sn,_o).call(this,o),zn(this,Sn,_o).call(this,r);for(var f=this,v=q.length;v--;){var g=q[v];g!==f&&(zn(X=g,Sn,Fi).call(X,f),f=g)}return f}}if(zn(this,Sn,Pi).call(this)){zn(this,Sn,_o).call(this,o),zn(this,Sn,_o).call(this,r);for(const q of Q(this,Hs))Bi(q);return l.length>0?Tr:null}const k=zn(this,Sn,xc).call(this);if(k)return zn(this,Sn,_o).call(this,o),zn(this,Sn,_o).call(this,r),zn(ne=k,Sn,Fi).call(ne,this),k;zn(this,Sn,Ui).call(this,!0),zn(this,Sn,Di).call(this,Q(this,sl));var b=jl,E=$s;try{jl=!0;var Y=Eu(o);Eu(r,Y)}finally{jl=b,$s=E}(U=Q(this,Eo))==null||U.resolve();var K=Tr;if(Q(this,Qa).size===0&&(Q(this,cs).length===0||K!==null)&&zn(this,Sn,Vo).call(this),K!==null&&xt!==null)for(const[q,O]of xt.reverted_values)((te=K.previous.get(q))==null?void 0:te.wv)!==O.wv&&xt.reverted_values.delete(q);return K},h_=function(n){},wc=function(n,r,o){n.f^=va;for(var l=n.first;l!==null;){var _=l.f,f=(_&(Ya|Ps))!==0,v=f&&(_&va)!==0,g=v||(_&(Ma|ei))!==0||zn(this,Sn,Wl).call(this,l);if(!g&&l.fn!==null){f?l.f^=va:(_&bo)!==0?r.push(l):uu(l)&&al(l);var k=l.first;if(k!==null){l=k;continue}}for(;l!==null;){var b=l.next;if(b!==null){l=b;break}l=l.parent}}},xc=function(){for(var n=this.prev;n!==null;n=n.prev)if(!n.is_fork&&zn(this,Sn,Sc).call(this,n))return n;return null},Sc=function(n){for(const r of this.current.keys())if(n.current.has(r))return!0;return!1},Fi=function(n){var o,l,_;for(const f of n.merge_requests)this.merge_requests.add(f);n.merge_requests.clear();for(const[f,v]of n.current){if(!this.previous.has(f)){const g=n.previous.get(f);g&&this.previous.set(f,g)}this.current.set(f,v)}for(const[f,v]of n.async_deriveds){const g=this.async_deriveds.get(f);g&&g!==v&&v.promise.then(g.resolve,g.reject),this.async_deriveds.set(f,v)}for(const[f,v]of n.records??[])(f.f&ns)===0&&((o=this.records)==null||o.get(f),(this.records??(this.records=new Map)).set(f,v),(l=n.records)==null||l.delete(f));if(n.async_deriveds.clear(),Q(n,Qa).size>0){for(const[f,v]of Q(n,Qa))Q(this,Qa).set(f,(Q(this,Qa).get(f)??0)+v);Q(n,Qa).clear()}if(Q(n,ys).length>0){for(const f of Q(n,ys))Q(this,ys).push(f);Q(n,ys).length=0}if(Q(n,us).size>0){for(const[f,v]of Q(n,us))zn(this,Sn,Go).call(this,f,v);Q(n,us).clear()}const r=()=>n.discard();this.oncommit(r),this.ondiscard(r),n.merged=this,zn(_=n,Sn,Vo).call(_)},Go=function(n,r){(r===Jr||Q(this,us).get(n)!==Jr)&&Q(this,us).set(n,r)},_o=function(n){for(var r=0;r<n.length;r+=1){var o=n[r],l=o.f&(Jr|Na);l!==0&&(zn(this,Sn,Go).call(this,o,o.dv===null?Na:l),es(o,va))}},v_=function(){},Di=function(n){Fo(()=>{for(const[o,l]of n){if(l===null){o(this);continue}var r=ri();for(const[_,f]of l)r.reverted_values.has(_)&&r.reverted_values.set(_,f);try{o(this)}finally{xt=r.parent}}}),n.clear()},qi=function(n,r){(n.f&Jr)===0&&es(n,r),Q(this,cs).push(n)},Ui=function(n=!1){var l,_;var r=this.records;if(r!==null){this.records=null;for(const[f,v]of r)if((f.f&(kt|oa))===0){var o=(f.f&Ws)!==0&&Cu(v)&&!Cu(f);if(n&&!o&&(Xc(f,v),(f.f&Ws)!==0))for(let g=Js;g!==null;g=g.next)g!==this&&!((l=g.records)!=null&&l.has(f))&&((_=g.async_deriveds.get(f))==null||_.reject(xu));af(f)}}},g_=function(){},Vo=function(){if(this.linked){var n=this.prev,r=this.next;n===null?Js=r:n.next=r,r===null?wo=n:r.prev=n,this.linked=!1,zn(this,Sn,Ui).call(this)}};let no=ci,b_=null;function y_(){try{t_()}catch(a){mi(a,Ni)}}var jl=!1,$s=null;let Ua=null,Za=null;function k_(a){if((a.f&(bo|Fs))!==bo)return!1;for(var n=a.b;n!==null;n=n.parent)if(n.is_pending)return n.defer_effect(a),!0;return!1}function Eu(a,n=null){var r=a.length;if(r===0)return n;for(var o=0;o<r;){var l=a[o++];if((l.f&(oa|Ma))===0&&!(Tr!=null&&Tr.is_skipped(l))&&!k_(l)&&uu(l)){Ua=new Set;var _=tl;if(al(l),l.edges===null&&l.first===null&&l.nodes===null&&l.teardown===null&&l.ac===null&&Dc(l),(Ua==null?void 0:Ua.size)>0){var f=xt;n!==null&&ri(n);var v=Za;Za=new Map(n);try{for(const k of Ua){if((k.f&(oa|Ma))!==0||Tr!=null&&Tr.is_skipped(k))continue;const b=[k];let E=k.parent;for(;E!==null;)Ua.has(E)&&(Ua.delete(E),b.push(E)),E=E.parent;for(let Y=b.length-1;Y>=0;Y--){const K=b[Y];(K.f&(oa|Ma))!==0||Tr!=null&&Tr.is_skipped(K)||al(K)}}}finally{Za=v,Ua==null||Ua.clear(),xt=f}}if(tl!==_&&Tr!==null&&$s!==null)for(const k of $s){var g=Tr.current.get(k);g!==void 0&&g.wv>_&&(n??(n=new Map)).set(k,g)}}$s==null||$s.clear()}return Ua=null,n}function w_(a,n){for(var r=a.next;r!==null&&(r.is_fork||!r.current.has(n));)r=r.next;return r}function x_(a,n){ou(),a.v=n.v,a.wv=n.wv,a.f=n.e?a.f|Ga:a.f&~Ga,(a.f&kt)!==0&&(a.f|=ts,Il(a))}function Bi(a,n=!1){if(!(!n&&(a.f&Ya)!==0&&(a.f&va)!==0)){es(a,va);for(var r=a.first;r!==null;)Bi(r,n),r=r.next}}function ai(a,n){var r={f:0,v:a,reactions:null,equals:cc,rv:0,wv:0};return r}function de(a,n){const r=ai(a);return Yc(r),r}function S_(a,n=!1,r=!0){const o=ai(a);return n||(o.equals=dc),o}function Jl(a){yt!==null&&(!fs||(yt.f&ei)!==0)&&mc()&&(yt.f&(kt|ns|Ws|ei))!==0&&(Es===null||!Es.has(a))&&o_()}function m(a,n,r=!1){return Jl(a),Ys(a,n,r)}function Ys(a,n,r=!1){let o=r?qr(n):n;return ji(a,o,Xl)}function ji(a,n,r=null){var o=a.equals(n)&&(a.f&Ga)===0,l=Zn==null?void 0:Zn.get(a);if(!o||l!==void 0&&(l.e||!a.equals.call(l,n))){var _=no.ensure();(a.f&(kt|Jr|ts))===(kt|Jr)&&fi(a),_.capture(a,n,o,!1,r),$t!==null&&($t.f&va)!==0&&($t.f&(Ya|Ps))===0&&(Ja===null?W_([a]):Ja.push(a))}else Rs&&bc(a);return n}function Tu(a){Ys(a,a.v+1)}function wi(a){return((Zn==null?void 0:Zn.get(a))??a).v}function Mu(a){var n=Rs&&a.wv<=hi?xt==null?void 0:xt.reverted_values.get(a):void 0;return(n??(Zn==null?void 0:Zn.get(a))??a).v}function qr(a){if(typeof a!="object"||a===null||Ko in a||oc in a)return a;const n=ac(a);if(n!==Rd&&n!==Ld)return a;var r=new Map,o=tc(a),l=de(0),_=go,f=g=>{if(go===_)return g();var k=yt,b=go;Ms(null),Lu(_);var E=g();return Ms(k),Lu(b),E};o&&r.set("length",de(a.length));var v=(g,k)=>f(()=>{var b=k!=null&&k.writable?k.value:Ea,E=de(b);try{E.v=qr(b)}catch{}return E});return new Proxy(a,{defineProperty(g,k,b){(!("value"in b)||b.configurable===!1||b.enumerable===!1||b.writable===!1)&&a_(),Jl(l);var E=r.get(k);return E===void 0?f(()=>{var Y=de(b.value);return r.set(k,Y),Y}):Ys(E,b.value,!0),!0},deleteProperty(g,k){Jl(l);var b=r.get(k);return b===void 0&&k in g&&(b=v(k,Vs(g,k)),r.set(k,b)),b!==void 0&&(Ys(b,Ea),Tu(l)),!0},get(g,k,b){var X;if(k===Ko)return a;var E=r.get(k),Y=k in g;if(E===void 0&&(!Y||(X=Vs(g,k))!=null&&X.writable)&&(E=f(()=>{var ne=qr(Y?g[k]:Ea),U=de(ne);return U}),r.set(k,E)),E!==void 0){var K=e(E);return K===Ea?void 0:K}return Reflect.get(g,k,b)},getOwnPropertyDescriptor(g,k){var K;(K=this.has)==null||K.call(this,g,k);var b=Reflect.getOwnPropertyDescriptor(g,k),E=r.get(k);if(E!==void 0){var Y=e(E);if(Y===Ea)return;if(b&&"value"in b)b.value=Y;else return{enumerable:!0,configurable:!0,value:Y,writable:!0}}return b},has(g,k){var K;if(k===Ko)return!0;var b=r.get(k),E=b===void 0&&Reflect.has(g,k);if(b!==void 0||($t!==null||yt!==null)&&(!E||(K=Vs(g,k))!=null&&K.writable)){b===void 0&&(b=f(()=>{var X=E?qr(g[k]):Ea,ne=de(X);return ne}),r.set(k,b));var Y=e(b);return Y!==Ea}return E},set(g,k,b,E){Jl(l);var Y=r.get(k),K=k in g;if(o&&k==="length")for(var X=b;X<wi(Y);X+=1){var ne=r.get(X+"");ne===void 0&&X in g&&(ne=v(X+"",Vs(g,X)),r.set(X+"",ne)),ne!==void 0&&Ys(ne,Ea)}var U=Vs(g,k);if(Y===void 0)(!K||U!=null&&U.writable)&&(Y=v(k,U),Ys(Y,qr(b)),r.set(k,Y));else{K=wi(Y)!==Ea;var te=f(()=>qr(b));Ys(Y,te)}if(U!=null&&U.set&&U.set.call(E,b),!K){if(o&&typeof k=="string"){var q=r.get("length"),O=Number(k);Number.isInteger(O)&&O>=wi(q)&&Ys(q,O+1)}Tu(l)}return!0},ownKeys(g){e(l);var k=Reflect.ownKeys(g).filter(Y=>{var K=r.get(Y);return K===void 0||Mu(K)!==Ea});for(var[b,E]of r)Mu(E)!==Ea&&!(b in g)&&k.push(b);return k},setPrototypeOf(){s_()}})}var Au,Ec=fc,Tc=fc;function E_(){if(Au===void 0){Au=window;var a=Element.prototype,n=Node.prototype,r=Text.prototype;Ec=Vs(n,"firstChild").get,Tc=Vs(n,"nextSibling").get,wu(a)&&(a[Li]=void 0,a[Kl]=null,a[Ci]=void 0,a.__e=void 0),wu(r)&&(r[Yo]=void 0)}}function T_(a){return document.createTextNode(a)}function Oo(){return document.createTextNode("")}function Ss(a){return Ec.call(a)}function Fl(a){return Tc.call(a)}function w(a,n){return Ss(a)}function hn(a,n=!1){{var r=Ss(a);return L_(r)&&Oc(r)===""?Fl(r):r}}function ae(a,n=!1){return Ss(a)}function h(a,n=1,r=!1){let o=a;for(;n--;)o=Fl(o);return o}function M_(a){a.textContent=""}function Mc(){if(Za===null)return!1;var a=$t.f;return(a&Fs)!==0}function A_(a,n,r){return r?document.createElement(a,{is:r}):document.createElement(a)}function nl(){return document.createDocumentFragment()}function R_(a=""){return document.createComment(a)}function Ac(a,n,r=""){if(n.startsWith("xlink:")){a.setAttributeNS("http://www.w3.org/1999/xlink",n,r);return}return a.setAttribute(n,r)}function L_(a){return a instanceof Comment}function Rc(a){return a.nodeName}function tu(a){return a.lastChild}function Lc(a){return a.parentNode}function Ds(a,n){return a.appendChild(n)}function pi(a,n){a.before(n)}function Cc(a){a.remove()}function C_(a,n){return a.removeChild(n)}function O_(a,n){a.nodeValue=n}function Oc(a){return a.nodeValue}function N_(a,n){return a.getAttribute(n)}function ru(a,n){a.removeAttribute(n)}function P_(a,n){a.innerHTML=n}function Nc(a,n){return document.importNode(a,n)}function I_(a,n,r,o){a.addEventListener(n,r,o)}function F_(a,n,r,o){a.removeEventListener(n,r,o)}function D_(a,n,r,o){a.style.setProperty(n,r,o)}function q_(a,n){a.style.removeProperty(n)}function U_(a,n){a.style.cssText=n}function B_(a,n,r){a.classList.toggle(n,r)}function j_(a){var n=$t;if(n===null)return a;if((n.f&Fs)===0&&(n.f&bo)===0)throw a;mi(a,n)}function mi(a,n){if(a===uc)throw a;if(!(n!==null&&(n.f&oa)!==0)){for(;n!==null;){if((n.f&sc)!==0&&(n.f&(oa|Jo))===0){if((n.f&Fs)===0)throw a;try{n.b.error(a);return}catch(r){a=r}}n=n.parent}throw a}}function Y_(a){$t===null&&(yt===null&&n_(),e_()),Rs&&Zd()}function G_(a,n){var r=n.last;r===null?n.last=n.first=a:(r.next=a,a.prev=r,n.last=a)}function ro(a,n){var r=$t;r!==null&&(r.f&Ma)!==0&&(a|=Ma);var o={ctx:ba,deps:null,dv:null,edges:null,nodes:null,f:a|Jr|sa,first:null,fn:n,last:null,next:null,parent:r,b:r&&r.b,prev:null,teardown:null,wv:0,ac:null,r:hc},l=o;if((a&bo)!==0)Xo!==null?Xo.push(o):no.ensure().schedule(o,Jr);else if(n!==null){try{al(o)}catch(f){throw ps(o),f}l.edges===null&&l.teardown===null&&l.nodes===null&&l.first===l.last&&(l.f&Pl)===0&&(l=l.first,(a&ns)!==0&&(a&eo)!==0&&l!==null&&(l.f|=eo))}if(l!==null&&(l.parent=r,r!==null&&G_(l,r),yt!==null&&(yt.f&kt)!==0&&(a&Ps)===0)){var _=yt;(_.effects??(_.effects=[])).push(l)}return o}function V_(){return yt!==null&&!fs}function $_(a){const n=ro(Qi,null);return es(n,va),n.teardown=a,n}function Ar(a){Y_();var n=$t.f,r=!yt&&(n&Ya)!==0&&ba!==null&&!ba.i;if(r){var o=ba;(o.e??(o.e=[])).push(a)}else return Pc(a)}function Pc(a){return ro(bo|Fd,a)}function H_(a){no.ensure();const n=ro(Ps|Pl,a);return(r={})=>new Promise(o=>{r.outro?No(n,()=>{ps(n),o(void 0)}):(ps(n),o(void 0))})}function Ic(a){return ro(bo,a)}function z_(a,n=0){return ro(Qi|n,a)}function Z(a,n=[],r=[],o=[]){d_(o,n,r,l=>{ro(Qi,()=>{a(...l.map(e))})})}function Dl(a,n=0){var r=ro(ns|n,a);return r}function Qs(a){return ro(Ya|Pl,a)}function Fc(a){var n=a.teardown;if(n!==null){const r=Rs,o=hi,l=xt,_=yt;Ru(!0),Ms(null);try{n.call(null)}catch(f){mi(f,a.parent)}finally{Ru(r,o),Oi(l),Ms(_)}}}function au(a,n=!1){var r=a.first;for(a.first=a.last=null;r!==null;){var o=r.next;(r.f&Ps)!==0?r.parent=null:ps(r,n),r=o}}function K_(a){for(var n=a.first;n!==null;){var r=n.next;(n.f&Ya)===0&&ps(n),n=r}}function ps(a,n=!0){var r=!1;try{(n||(a.f&Id)!==0)&&a.nodes!==null&&a.nodes.end!==null&&(X_(a.nodes.start,a.nodes.end),r=!0),a.f|=Jo,au(a,n&&!r),cu(a);var o=a.nodes&&a.nodes.t;if(o!==null)for(const _ of o)_.stop();Fc(a)}finally{}a.f^=Jo,a.f|=oa;var l=a.parent;l!==null&&l.first!==null&&Dc(a),a.next=a.prev=a.teardown=a.ctx=a.deps=a.dv=a.edges=a.fn=a.nodes=a.ac=a.b=a.r=null}function X_(a,n){for(;a!==null;){var r=a===n?null:Fl(a);Cc(a),a=r}}function Dc(a){var n=a.parent,r=a.prev,o=a.next;r!==null&&(r.next=o),o!==null&&(o.prev=r),n!==null&&(n.first===a&&(n.first=o),n.last===a&&(n.last=r))}function No(a,n,r=!0){var o=[];a.f|=Zi,qc(a,o,!0);var l=()=>{r&&ps(a),n&&n()},_=o.length;if(_>0){var f=xt,v=()=>{if(!--_){var k=xt;try{f&&(f.derived_cache.clear(),Oi(f)),l()}finally{f&&Oi(k)}}};for(var g of o)g.out(v)}else l()}function qc(a,n,r){if((a.f&Ma)===0){a.f^=Ma;var o=a.nodes&&a.nodes.t;if(o!==null)for(const v of o)(v.is_global||r)&&n.push(v);for(var l=a.first;l!==null;){var _=l.next;if((l.f&Ps)===0){var f=(l.f&eo)!==0||(l.f&Ya)!==0&&(a.f&ns)!==0;qc(l,n,f?r:!1)}l=_}}}function si(a){a.f&=~Zi,Uc(a,!0)}function Uc(a,n){if((a.f&Zi)===0&&(a.f&Ma)!==0){a.f^=Ma;var r=pc;((a.f&va)===0||r)&&no.ensure().schedule(a,Na);for(var o=a.first;o!==null;){var l=o.next,_=(o.f&eo)!==0||(o.f&Ya)!==0;Uc(o,_?n:!1),o=l}var f=a.nodes&&a.nodes.t;if(f!==null)for(const v of f)(v.is_global||n)&&v.in()}}function Bc(a,n){if(a.nodes)try{for(var r=a.nodes.start,o=a.nodes.end;r!==null;){var l=r===o?null:Fl(r);Ds(n,r),r=l}}finally{}}function su(a){var n=yt,r=$t;Ms(null),to(null);try{return a()}finally{Ms(n),to(r)}}let Rs=!1,hi=0;function Ru(a,n=tl){Rs=a,hi=n}let jc={v:void 0,wv:0,e:!1,assigned:!1},yt=null,fs=!1;function Ms(a){yt=a}let $t=null;function to(a){$t=a}let Es=null;function Yc(a){yt!==null&&((yt.f&Co)!==0||(yt.f&kt)!==0)&&(Es??(Es=new Set)).add(a)}let Dr=null,ja=0,Zs=null,Ja=null;function W_(a){Ja=a}let tl=1,fo=0,go=fo;function Lu(a){go=a}let Ts=0,ga=null,rl=0;function ou(){Ts!==0&&(ga==null||ga.clear(),rl++)}function J_(){Ts=0,ga=null}function Q_(a){if(ga!==null){var n=ga.get(a);if(n&&n.entry.wv===n.wv)return n.entry}}function Z_(a,n,r){ga!==null&&r===rl&&ga.set(a,{entry:n,wv:n.wv})}function lu(a=!1){return a||ou(),++tl}function Gc(a){return Zn===null?(el(a),a.wv):(a.f&kt)!==0?ti(a).wv:(Zn.get(a)??a).wv}function oi(a,n){if(a!==null){Ts!==0&&Zn!==null&&(Ts+=n.length,Ts>1e5&&(ga??(ga=new Map)));for(var r=0;r<n.length;r++)if(Gc(a[r])!==n[r])return!1}return!0}function iu(a,n,r=null){if(a!==null)for(var o=0;o<a.length;o++){var l=a[o];if((l.f&kt)===0){if(Gc(l)>n)return!0;continue}var _=l;if(Zn===null?el(l):_=ti(l),_.wv>n){var f=_===l?(l.f&ts)!==0:!("dv"in _);if(f)return!0;if(r===null)r=new Set;else if(r.has(_))continue;if(iu(_.deps,n,r))return!0;r.add(_)}}return!1}function Vc(a){return(a.f&(ns|Ws))!==0&&(Zr==null?void 0:Zr.get_record(a))||a}function uu(a){var n=a.f;if((n&(Jr|Na))===0)return!1;if((n&ts)!==0){if(iu(a.deps,a.wv))return!0}else{if((n&Jr)!==0)return!0;var r=Vc(a),o=r.deps,l=r.dv;if(l===null)return!0;if(Zn===null){var _=Ts!==0,f=rl;if(_&&(Ts+=l.length,Ts>1e5&&(ga??(ga=new Map),(n&sa)===0&&ga.get(a)===null)))return!1;for(var v=0,g=l.length;v<g;v++){var k=o[v];if(el(k),k.wv!==l[v])return!0}_&&(n&(sa|kt))===kt&&f===rl&&(ga==null||ga.set(a,null))}else if(!oi(o,l))return!0}return(n&sa)!==0&&es(a,va),!1}function $c(a,n,r){var o=a.reactions;if(o!==null&&!(Es!==null&&Es.has(a)))for(var l=0;l<o.length;l++){var _=o[l];if((_.f&kt)!==0){var f=_;if(r??(r=new Set),r.has(f))continue;r.add(f),$c(f,n,r)}else if(n===_){var v=Tr;v.schedule(n,r===void 0?Jr:Na)}}}let Gs=null;function Cu({deps:a,dv:n}){return n===null||n.some((r,o)=>a[o].wv!==r)}function ef(a){return(a&Ws)===0&&(a&(ns|Fs))!==(ns|Fs)?!1:Zr!==null&&Zr===Tr}function Hc(a){var n=Dr,r=ja,o=Zs,l=Ja,_=yt,f=Es,v=ba,g=fs,k=go,b=a.f;Dr=null,ja=0,Zs=null,Ja=null,yt=(b&(Ya|Ps))===0?a:null,Es=null,ni(a.ctx),fs=!1,go=++fo;var E=Gs;Gs=null;try{a.f|=Co;var Y=a.fn,K=Y();if(a.f|=Fs,Ou(a,b,K,!1),mc()&&Ja!==null&&!fs&&(Dr!==null||ja>0)&&(a.f&(kt|Na|Jr))===0)for(var X=0;X<Ja.length;X++)$c(Ja[X],a);if(_!==null&&_!==a){if(fo++,_.deps!==null)for(let U=0;U<r;U+=1)_.deps[U].rv=fo;if(n!==null)for(const U of n)U.rv=fo;Ja!==null&&(l===null?l=Ja:l.push(...Ja))}return K}catch(U){var ne=U;try{ne=j_(U)}finally{Ou(a,b,ne,ne===U)}return ne}finally{Gs==null||Gs.signal,a.f^=Co,Dr=n,ja=r,Zs=o,Ja=l,yt=_,Es=f,ni(v),fs=g,go=k,Gs=E}}function Ou(a,n,r,o){var l=a.deps,_=ja+(Dr===null?0:Dr.length),f=a.dv;if((a.f&oa)===0){if((n&kt)!==0&&Rs){for(var v=0,g=0;g<_;g++){var k=g<ja?l[g]:Dr[g-ja];v=Math.max(v,ed(k))}jc={v:r,wv:v,e:o,assigned:(n&ts)!==0};return}if((n&kt)!==0&&Zn===null&&Js!==null&&Js.next!==null&&Kc(a,n),Dr===null&&Zn===null&&f!==null&&_===(l==null?void 0:l.length)&&a.edges===l&&(n&(ns|Ws))===0){for(var b=0;b<_;b++)f[b]=l[b].wv;f.length!==_&&(f.length=_),(n&kt)!==0&&zc(a,r,o);return}nf(a,n,_,r,o)}}function zc(a,n,r){var o=a.f&~ts;(r||(o&Ga)!==0||!a.equals(n))&&(a.v=n,a.wv=lu(!0),o=r?o|Ga:o&~Ga),a.f=o,Il(a)}function nf(a,n,r,o,l){var O,ue,ce;var _=ef(n);if(Zn!==null&&(n&kt)!==0){var f=Zn.get(a);f!==void 0&&f.wv!==a.wv&&(_=!0)}var v=a.deps,g=v;(Dr!==null||ja!==(v==null?void 0:v.length))&&(g=ja===0?Dr:v.slice(0,ja).concat(Dr??[]));for(var k=!_&&Zn===null&&a.dv!==null?a.dv:[],b=0;b<r;b++){var E=g[b];k[b]=tf(E),Zn!==null&&(n&kt)!==0&&(k[b]!==E.wv||(E.f&(kt|va))===kt)&&(_=!0)}k.length!==r&&(k.length=r),!_&&Zn!==null&&(n&kt)!==0&&Kc(a,n);var Y=_||Wc(a),K=V_()&&(a.f&sa)!==0,X=a.edges;if(_&&X!==null){if(Dr!==null){a.edges=X=X.slice();for(E of Dr)Io.call(X,E)||(X.push(E),K&&(E.reactions??(E.reactions=[])).push(a))}}else if(!Y&&X===v){if(X!==null)for(b=ja;b<X.length;b++)li(a,X[b]);if(K&&Dr!==null)for(E of Dr)(E.reactions??(E.reactions=[])).push(a);a.edges=g}else{var ne=new Set(g);if(Y)for(var U=Js;U!==null;U=U.next)for(E of((ue=(O=U.records)==null?void 0:O.get(a))==null?void 0:ue.deps)??[])ne.add(E);var te=Y?Array.from(ne):g;for(E of X??[])ne.delete(E)||li(a,E);if(K)for(E of ne)(E.reactions??(E.reactions=[])).push(a);a.edges=te}if(_){var q=Zr;(q.records??(q.records=new Map)).set(a,(n&kt)!==0?{deps:g,dv:k,v:o,e:l,wv:rf(a,q,o,l),ac:Gs}:{deps:g,dv:k,ac:Gs})}else a.deps=g,a.dv=k,(n&kt)!==0&&(zc(a,o,l),(ce=Zr==null?void 0:Zr.records)==null||ce.delete(a))}function Kc(a,n){var _;var r=a.dv;if(!(r===null||r.length===0||(n&ts)!==0))for(var o,l=Js;l!==null;l=l.next)l!==Zr&&!((_=l.records)!=null&&_.has(a))&&(o??(o={deps:a.deps,dv:r.slice(),v:a.v,wv:a.wv,e:(n&Ga)!==0}),(l.records??(l.records=new Map)).set(a,o))}function tf(a){if(Zn===null)return a.wv;if((a.f&kt)!==0){var n=Ba,r=n.get(a);return r!==void 0?r.wv:(Zs==null?void 0:Zs.get(a))??-1}return(Zn.get(a)??a).wv}function rf(a,n,r,o){if(!o){var l=n.get_record(a);if(l!==void 0&&!l.e&&a.equals.call(l,r))return l.wv;if((a.f&Ga)===0&&a.equals(r))return a.wv}return lu(!0)}function Xc(a,n){if(a.deps=n.deps,a.dv=(a.f&kt)!==0?n.dv.slice():n.dv,(a.f&kt)!==0){var r=a;r.v=n.v,r.wv=n.wv,r.f=(n.e?r.f|Ga:r.f&~Ga)&~ts,Il(r)}a.ac=n.ac??null,n.ac=null}function Wc(a){var r;for(var n=Js;n!==null;n=n.next)if((r=n.records)!=null&&r.has(a))return!0;return!1}function af(a){var n=a.edges,r=a.deps;if(!(n===r||Wc(a))){for(var o of n)(r===null||!Io.call(r,o))&&li(a,o);a.edges=r}}function Jc(a,n){var r=a.reactions??(a.reactions=[]);Io.call(r,n)||r.push(n)}function li(a,n){let r=n.reactions;if(r!==null){var o=Md.call(r,a);if(o!==-1){var l=r.length-1;l===0?r=n.reactions=null:(r[o]=r[l],r.pop())}}if(r===null&&(n.f&kt)!==0&&(Dr===null||!Io.call(Dr,n))){var _=n;(_.f&sa)!==0&&(_.f^=sa,Ba==null||Ba.delete(_)),_.v!==Ea&&Il(_),p_(_),cu(_)}}function cu(a){var n=a.edges;if(n!==null)for(var r=0;r<n.length;r++)li(a,n[r])}function al(a){var n=a.f;if((n&oa)===0){es(a,va);var r=$t;$t=a;try{(n&(ns|Pd))!==0?K_(a):au(a),Fc(a);var o=Hc(a);a.teardown=typeof o=="function"?o:null,a.wv=tl;var l;nc&&i_&&(a.f&Jr)!==0&&a.edges}finally{$t=r}}}function e(a){var n=a.f,r=(n&kt)!==0,o=!1,l=null;if(yt!==null&&!fs){var _=$t!==null&&($t.f&oa)!==0;if(!_&&(Es===null||!Es.has(a))){o=r&&(a.f&sa)===0&&(yt.f&sa)!==0;var f=yt.deps;if((yt.f&Co)!==0)a.rv<fo&&(a.rv=fo,Dr===null&&f!==null&&f[ja]===a?ja++:Dr===null?Dr=[a]:Dr.push(a));else{l=yt;var v=yt.edges;(v===null||!Io.call(v,a))&&(yt.edges=v===null?[a]:[...v,a]),Jc(a,yt)}}}if(Rs){var g=Zc(a);if(g!==void 0){if(g.e)throw g.v;return g.v}}var k;if(r){var b=a,E=(b.f&Fs)===0;if(o&&(b.f|=sa),(n&sa)===0&&!E&&Ts===0){Ts=1;try{Zn===null?el(b):k=ti(b)}finally{J_()}}else Zn===null?el(b):k=ti(b);if(k!==void 0&&(b.f&sa)===0&&yt!==null&&!fs&&(yt.f&Co)!==0){var Y=(Zs??(Zs=new Map)).get(b);Zs.set(b,Y===void 0||Y===k.wv?k.wv:-1)}o&&!E&&(gc(b),Qc(b))}else Zn!==null&&(k=Zn.get(a));if(l!==null&&sf(l,a,k===void 0?a.wv:k.wv),k!==void 0&&k!==a){if(k.e)throw k.v;return k.v}if((a.f&Ga)!==0)throw a.v;return a.v}function sf(a,n,r){var o=Vc(a),l=o.deps;o.dv!==null&&(l===null||!Io.call(l,n))&&(o.deps=l===null?[n]:[...l,n],o.dv.push(r))}function Qc(a){if(a.f|=sa,a.edges!==null)for(const n of a.edges)Jc(n,a),(n.f&kt)!==0&&(n.f&sa)===0&&(gc(n),Qc(n))}function Zc(a){var n=a.wv>hi||xt==null?void 0:xt.reverted_values.get(a);if((a.f&kt)===0)return n;var r=a,o=(xt??ri()).derived_cache,l=o.get(r);if(l!==void 0)return l;var _=n??(Zn==null?void 0:Zn.get(r)),f=_===void 0?(r.f&ts)!==0:_.assigned,v=_===void 0&&!f?r.dv:null,g=r.deps??[],k=f||v!==null,b=(v==null?void 0:v.length)??g.length;_??(_={v:r.v,wv:r.wv,e:(r.f&Ga)!==0,assigned:(r.f&ts)!==0});for(var E=0;k&&E<b;E++){var Y=ed(g[E]);k=v===null?Y<=_.wv:Y===v[E]}return k?l=_:(fi(r),l=jc,_.wv<l.wv&&!_.e&&!l.e&&r.equals.call(_,l.v)&&(l.wv=_.wv)),o.set(r,l),l}function ed(a){return(Zc(a)??(Zn==null?void 0:Zn.get(a))??a).wv}function Fo(a){var n=fs;try{return fs=!0,a()}finally{fs=n}}const of=["touchstart","touchmove"];function lf(a){return of.includes(a)}const po=Symbol("events"),Ql=Symbol("propagation stopped at"),nd=new Set,Yi=new Set;function uf(a,n,r,o={}){function l(..._){var f=_[0];if(o.capture||Gi.call(n,f),o.capture||f[Ql]!==n)return su(()=>r==null?void 0:r.call(this,f))}return I_(n,a,l,o),l}function Lt(a,n,r,o,l){var _={capture:o,passive:l},f=uf(a,n,r,_);(n===document.body||n===window||n===document||n instanceof HTMLMediaElement)&&$_(()=>{F_(n,a,f,_)})}function I(a,n,r){(n[po]??(n[po]={}))[a]=r}function Va(a){for(var n=0;n<a.length;n++)nd.add(a[n]);for(var r of Yi)r(a)}const Yl=new Map;function cf(a){var n=new Set,r=o=>{for(var l=0;l<o.length;l++){var _=o[l];if(!n.has(_)){n.add(_);var f=lf(_);for(const k of[a,document]){var v=Yl.get(k);v===void 0&&(v=new Map,Yl.set(k,v));var g=v.get(_);g===void 0?(k.addEventListener(_,Gi,{passive:f}),v.set(_,1)):v.set(_,g+1)}}}};return r(_i(nd)),Yi.add(r),()=>{for(var o of n)for(const f of[a,document]){var l=Yl.get(f),_=l.get(o);--_==0?(f.removeEventListener(o,Gi),l.delete(o),l.size===0&&Yl.delete(f)):l.set(o,_)}Yi.delete(r)}}let xi=null,Si=!1;function Gi(a){var U,te;var n=this,r=a.cancelBubble;if(!(r&&a[Ql]===n)){r||delete a[Ql];var o=n.ownerDocument,l=a.type,_=((U=a.composedPath)==null?void 0:U.call(a))||[],f=_[0]||a.target;xi=a,Si||(Si=!0,setTimeout(()=>{Si=!1,xi=null}));var v=0,g=xi===a&&a[po];if(g){var k=_.indexOf(g);if(k!==-1&&(n===document||n===window)){a[po]=n;return}var b=_.indexOf(n);if(b===-1)return;k<=b&&(v=k)}if(f=_[v]||a.target,f!==n){rc(a,"currentTarget",{configurable:!0,get(){return f||o}});var E=yt,Y=$t;Ms(null),to(null);try{for(var K,X=[];f!==null&&f!==n;){try{var ne=(te=f[po])==null?void 0:te[l];ne!=null&&(!f.disabled||a.target===f)&&ne.call(f,a)}catch(q){K?X.push(q):K=q}if(a.cancelBubble){r||(a[Ql]=n);break}v++,f=v<_.length?_[v]:null}if(K){for(let q of X)queueMicrotask(()=>{throw q});throw K}}finally{f=null,a[po]=n,delete a.currentTarget,Ms(E),to(Y)}}}}var Zu;const Ei=((Zu=globalThis==null?void 0:globalThis.window)==null?void 0:Zu.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:a=>a});function df(a){return(Ei==null?void 0:Ei.createHTML(a))??a}function td(a){var n=A_("template");return P_(n,df(a.replaceAll("<!>","<!---->"))),n.content}function Po(a,n){var r=$t;r.nodes===null&&(r.nodes={start:a,end:n,a:null,t:null})}function D(a,n){var r=(n&ic)!==0,o,l=!a.startsWith("<!>");return()=>{o===void 0&&(o=td(l?a:"<!>"+a),r||(o=Ss(o)));var _=Nc(o,!0);if(r){var f=Ss(_),v=tu(_);Po(f,v)}else Po(_,_);return _}}function _f(a,n,r="svg"){var o=!a.startsWith("<!>"),l=(n&ic)!==0,_=`<${r}>${o?a:"<!>"+a}</${r}>`,f;return()=>{if(!f){var v=td(_),g=Ss(v);if(l)for(f=nl();Ss(g);)Ds(f,Ss(g));else f=Ss(g)}var k=Nc(f,!0);if(l){var b=Ss(k),E=tu(k);Po(b,E)}else Po(k,k);return k}}function du(a,n){return _f(a,n,"svg")}function Wo(a=""){{var n=T_(a+"");return Po(n,n),n}}function Mr(){var a=nl(),n=R_(""),r=Oo();return Ds(a,n),Ds(a,r),Po(n,r),a}function A(a,n){a!==null&&pi(a,n)}var ff=eo|Pl,Ks,Wi,Xs,To,ks,Mo,Ao,ho,Ro,Ji,Lo,ya,mf,hf,rd,Vi,vf,$i,ad,gf;class pf{constructor(n,r,o,l){bn(this,ya);mn(this,"parent");mn(this,"is_pending",!1);mn(this,"transform_error");bn(this,Ks);bn(this,Wi,null);bn(this,Xs);bn(this,To);bn(this,ks);bn(this,Mo,null);bn(this,Ao,null);bn(this,ho,null);bn(this,Ro,null);mn(this,"local_pending_count",0);bn(this,Ji,!1);bn(this,Lo,[]);mn(this,"effect_pending",null);mn(this,"effect_pending_subscriber",null);var _;Sa(this,Ks,n),Sa(this,Xs,r),Sa(this,To,f=>{var v=$t;v.b=this,v.f|=sc,o(f)}),this.parent=$t.b,this.transform_error=l??((_=this.parent)==null?void 0:_.transform_error)??(f=>f),Sa(this,ks,Dl(()=>{zn(this,ya,$i).call(this)},ff))}defer_effect(n){Q(this,Lo).push(n)}is_ready(n){return n.is_boundary_ready(Q(this,Mo))}reveal(){if(this.is_pending=!1,Q(this,Ao)&&No(Q(this,Ao),()=>{Sa(this,Ao,null)}),Q(this,Ro))try{pi(Q(this,Ks),Q(this,Ro)),Sa(this,Ro,null)}finally{}}queue_effects(n){for(const r of Q(this,Lo))es(r,Jr),n.push(r);Q(this,Lo).length=0}update_effect_pending(n){}error(n){throw n}}Ks=new WeakMap,Wi=new WeakMap,Xs=new WeakMap,To=new WeakMap,ks=new WeakMap,Mo=new WeakMap,Ao=new WeakMap,ho=new WeakMap,Ro=new WeakMap,Ji=new WeakMap,Lo=new WeakMap,ya=new WeakSet,mf=function(){try{Sa(this,Mo,Qs(()=>Q(this,To).call(this,Q(this,Ks))))}catch(n){this.error(n)}},hf=function(n){const r=Q(this,Xs).failed,{reset:o,invoke_onerror:l}=zn(this,ya,rd).call(this,n);Qo(l),r&&Sa(this,ho,Qs(()=>{r(Q(this,Ks),()=>n,()=>o)}))},rd=function(n){var r=!1,o=!1;const l=()=>{if(!zn(this,ya,Vi).call(this)){if(r){Wd();return}r=!0,o&&l_(),Q(this,ho)!==null&&No(Q(this,ho),()=>{Sa(this,ho,null)}),zn(this,ya,ad).call(this,()=>{zn(this,ya,$i).call(this)})}};return{reset:l,invoke_onerror:()=>{var f,v;if(!zn(this,ya,Vi).call(this))try{o=!0,(v=(f=Q(this,Xs)).onerror)==null||v.call(f,n,l),o=!1}catch(g){mi(g,Q(this,ks)&&Q(this,ks).parent)}}}},Vi=function(){return(Q(this,ks).f&(oa|Jo))!==0},vf=function(){Q(this,Xs).pending},$i=function(){try{this.local_pending_count=0,Sa(this,Mo,Qs(()=>{Q(this,To).call(this,Q(this,Ks))}));const o=pc?Q(this,Xs).pending:void 0;var n=no.ensure(),r;o&&this.is_ready(n)}catch(o){this.error(o)}},ad=function(n){var r=$t,o=yt,l=ba;to(Q(this,ks)),Ms(Q(this,ks)),ni(Q(this,ks).ctx);try{return no.ensure(),n()}finally{to(r),Ms(o),ni(l)}},gf=function(n){};let Hi=!0;function se(a,n){var r=n==null?"":typeof n=="object"?`${n}`:n;r!==(a[Yo]??(a[Yo]=Oc(a)))&&(a[Yo]=r,O_(a,`${r}`))}function bf(a,n){return yf(a,n)}function yf(a,n){return kf(a,n)}function kf(a,{target:n,anchor:r,props:o={},events:l,context:_,intro:f=!0,transformError:v,renderer:g}){var k=void 0,b=H_(()=>{var E=r??Ds(n,Oo());new pf(E,{pending:()=>{}},K=>{la({});var X=ba;_&&(X.c=_),l&&(o.$$events=l),Hi=f,k=a(K,o)||nu(),Hi=!0,ia()},v);var Y=g?null:cf(n);return()=>{if(Y==null||Y(),E!==r){var K=Lc(E);K&&C_(K,E)}}});return wf.set(k,b),k}let wf=new WeakMap;var ws,xs,ds,vo,ll,di,il,ul;class _u{constructor(n,r=!0){mn(this,"anchor");bn(this,ws,new Map);bn(this,xs,new Map);bn(this,ds,new Map);bn(this,vo,new Set);bn(this,ll,!0);bn(this,di,null);bn(this,il,n=>{if(Q(this,ws).has(n))try{var r=Q(this,ws).get(n),o=Q(this,xs).get(r);if(o)si(o),Q(this,vo).delete(r);else{var l=Q(this,ds).get(r);l&&(si(l.effect),Q(this,xs).set(r,l.effect),Q(this,ds).delete(r),Cc(tu(l.fragment)),pi(this.anchor,l.fragment),o=l.effect,o.f&=~Ta)}Q(this,ul).call(this,n);for(const[_,f]of Q(this,xs)){if(_===r||Q(this,vo).has(_))continue;const v=()=>{if(Array.from(Q(this,ws).values()).includes(_)){var k=nl();Bc(f,k),Ds(k,Oo()),Q(this,ds).set(_,{effect:f,fragment:k})}else ps(f);Q(this,vo).delete(_),Q(this,xs).delete(_)};Q(this,ll)||!o?(Q(this,vo).add(_),No(f,v,!1)):v()}}finally{}});bn(this,ul,n=>{for(const o of Q(this,ws).keys())(o===n||!o.linked)&&Q(this,ws).delete(o);const r=Array.from(Q(this,ws).values());for(const[o,l]of Q(this,ds))r.includes(o)||(ps(l.effect),Q(this,ds).delete(o))});this.anchor=n,Sa(this,ll,r),Sa(this,di,hc)}ensure(n,r){var o=Tr,l=Mc();if(r&&!Q(this,xs).has(n)&&!Q(this,ds).has(n))if(l){var _=nl(),f=Oo();Ds(_,f);var v=Qs(()=>r(f));v.f|=Ta,o.unskip_new_effect(v),Q(this,ds).set(n,{effect:v,fragment:_})}else Q(this,xs).set(n,Qs(()=>r(this.anchor)));if(Q(this,ws).set(o,n),l){for(const[g,k]of Q(this,xs))g===n?o.unskip_effect(k):o.skip_effect(k);for(const[g,k]of Q(this,ds))g===n?o.unskip_effect(k.effect):o.skip_effect(k.effect);o.oncommit(Q(this,il)),o.ondiscard(Q(this,ul))}else Q(this,il).call(this,o)}}ws=new WeakMap,xs=new WeakMap,ds=new WeakMap,vo=new WeakMap,ll=new WeakMap,di=new WeakMap,il=new WeakMap,ul=new WeakMap;function oe(a,n,r=!1){var o=new _u(a),l=r?eo:0;function _(f,v){o.ensure(f,v)}Dl(()=>{var f=!1;n((v,g=0)=>{f=!0,_(g,v)}),f||_(-1,null)},l)}const xf=Symbol("NaN");function Is(a,n,r){var o=new _u(a);Dl(()=>{var l=n();l!==l&&(l=xf),o.ensure(l,r)})}function sd(a){var n,r,o="";if(typeof a=="string"||typeof a=="number")o+=a;else if(typeof a=="object")if(Array.isArray(a)){var l=a.length;for(n=0;n<l;n++)a[n]&&(r=sd(a[n]))&&(o&&(o+=" "),o+=r)}else for(r in a)a[r]&&(o&&(o+=" "),o+=r);return o}function Sf(){for(var a,n,r=0,o="",l=arguments.length;r<l;r++)(a=arguments[r])&&(n=sd(a))&&(o&&(o+=" "),o+=n);return o}function Nu(a){return typeof a=="object"?Sf(a):a??""}const Pu=[...` 	
\r\f \v\uFEFF`];function Ef(a,n,r){var o=a==null?"":""+a;if(n&&(o=o?o+" "+n:n),r){for(var l of Object.keys(r))if(r[l])o=o?o+" "+l:l;else if(o.length)for(var _=l.length,f=0;(f=o.indexOf(l,f))>=0;){var v=f+_;(f===0||Pu.includes(o[f-1]))&&(v===o.length||Pu.includes(o[v]))?o=(f===0?"":o.substring(0,f))+o.substring(v+1):f=v}}return o===""?null:o}function Iu(a,n=!1){var r=n?" !important;":";",o="";for(var l of Object.keys(a)){var _=a[l];_!=null&&_!==""&&(o+=" "+l+": "+_+r)}return o}function Tf(a,n){if(n){var r="",o,l;return Array.isArray(n)?(o=n[0],l=n[1]):o=n,o&&(r+=Iu(o)),l&&(r+=Iu(l,!0)),r=r.trim(),r===""?null:r}return String(a)}function ar(a,n){return n}function Mf(a,n,r){for(var o=[],l=n.length,_,f=0;f<l;f++){let b=n[f];No(b,()=>{if(_){if(_.pending.delete(b),_.done.add(b),_.pending.size===0){var E=a.outrogroups;zi(a,_i(_.done)),E.delete(_),E.size===0&&(a.outrogroups=null)}}else o.push(b)},!1)}if(o.length===l){var v=r!==null&&a.pending.size===0;if(v){var g=r,k=Lc(g);M_(k),Ds(k,g),a.items.clear()}zi(a,n,!v)}else{_={pending:new Set(n),done:new Set(o)};for(const b of o)_.pending.delete(b);(a.outrogroups??(a.outrogroups=new Set)).add(_)}}function od(a){var n=new Set;for(const r of a.pending.values())for(const o of r)n.add(a.items.get(o).e);return n}function zi(a,n,r=!0){for(var o=a.pending.size>0?od(a):void 0,l=0;l<n.length;l++){var _=n[l];if(o!=null&&o.has(_)){_.f|=Ta;const f=nl();Bc(_,f),_!==a.effect.last&&(is(a,_.prev,_.next),is(a,a.effect.last,_),is(a,_,null))}else ps(n[l],r)}}function Af(a,n){if(a.outrogroups!==null){for(const r of a.outrogroups)if(r.pending.has(n)||r.done.has(n))return!0}return!1}var Fu=new WeakMap,Du={};function qu(){var a=Fu.get(Du);if(a)return a;var n=Oo();return Fu.set(Du,n),n}function rt(a,n,r,o,l,_=null){var f=a,v=new Map,g=(n&lc)!==0;if(g){var k=a;f=Ds(k,Oo())}var b=null,E=vc(()=>{var O=r();return tc(O)?O:O==null?[]:_i(O)}),Y=new Map,K=!0;function X(O){if((q.effect.f&oa)===0){try{q.pending.delete(O);var ue=e(E);q.fallback=b,Rf(q,ue,f,n,o),b!==null&&(ue.length===0?(b.f&Ta)===0?si(b):(b.f^=Ta,$o(b,null,f)):No(b,()=>{b=null}))}finally{}U()}}function ne(O){q.pending.delete(O),(q.effect.f&oa)===0&&U()}function U(){for(var O,ue=q.effect.last;ue!==null;){var ce=ue.prev;if((ue.f&Ya)!==0&&ue!==b){if((ue.f&Ta)===0)break;O??(O=od(q)),!O.has(ue)&&!Af(q,ue)&&ps(ue)}ue=ce}}var te=Dl(()=>{for(var O=e(E),ue=O.length,ce=new Set,ve=Tr,ye=Mc(),fe=0;fe<ue;fe+=1){var $e=O[fe],be=o($e,fe),W=K?null:v.get(be);W?(W.v&&ji(W.v,$e),W.i&&ji(W.i,fe),ye&&ve.unskip_effect(W.e)):(W=Lf(v,K?f:qu(),$e,be,fe,l,n,r),K||(W.e.f|=Ta,ye&&ve.unskip_new_effect(W.e)),v.set(be,W)),ce.add(be)}if(ue===0&&_&&!b&&(K?b=Qs(()=>_(f)):(b=Qs(()=>_(qu())),b.f|=Ta,ye&&ve.unskip_new_effect(b))),ye&&b!==null&&(ue===0?ve.unskip_effect(b):ve.skip_effect(b)),ue>ce.size&&Qd(),!K)if(Y.set(ve,ce),ye){for(const[Qe,ln]of v)ce.has(Qe)||ve.skip_effect(ln.e);ve.oncommit(X),ve.ondiscard(ne)}else X(ve);e(E)}),q={effect:te,flags:n,items:v,pending:Y,outrogroups:null,fallback:b};K=!1}function Bo(a){for(;a!==null&&(a.f&Ya)===0;)a=a.next;return a}function Rf(a,n,r,o,l){var W,Qe,ln,Ne,Dn,Nn,Ln,Jn,Kn,un;var _=(o&jd)!==0,f=n.length,v=a.items,g=Bo(a.effect.first),k,b=null,E,Y=[],K=[],X,ne,U,te;if(_)for(te=0;te<f;te+=1)X=n[te],ne=l(X,te),U=v.get(ne).e,(U.f&Ta)===0&&((Qe=(W=U.nodes)==null?void 0:W.a)==null||Qe.measure(),(E??(E=new Set)).add(U));for(te=0;te<f;te+=1){if(X=n[te],ne=l(X,te),U=v.get(ne).e,a.outrogroups!==null)for(const Ae of a.outrogroups)Ae.pending.delete(U),Ae.done.delete(U);if((U.f&Ma)!==0&&(si(U),_&&((Ne=(ln=U.nodes)==null?void 0:ln.a)==null||Ne.unfix(),(E??(E=new Set)).delete(U))),(U.f&Ta)!==0)if(U.f^=Ta,U===g)$o(U,null,r);else{var q=b?b.next:g;U===a.effect.last&&(a.effect.last=U.prev),U.prev&&(U.prev.next=U.next),U.next&&(U.next.prev=U.prev),is(a,b,U),is(a,U,q),$o(U,q,r),b=U,Y=[],K=[],g=Bo(b.next);continue}if(U!==g){if(k!==void 0&&k.has(U)){if(Y.length<K.length){var O=K[0],ue;b=O.prev;var ce=Y[0],ve=Y[Y.length-1];for(ue=0;ue<Y.length;ue+=1)$o(Y[ue],O,r);for(ue=0;ue<K.length;ue+=1)k.delete(K[ue]);is(a,ce.prev,ve.next),is(a,b,ce),is(a,ve,O),g=O,b=ve,te-=1,Y=[],K=[]}else k.delete(U),$o(U,g,r),is(a,U.prev,U.next),is(a,U,b===null?a.effect.first:b.next),is(a,b,U),b=U;continue}for(Y=[],K=[];g!==null&&g!==U;)(k??(k=new Set)).add(g),K.push(g),g=Bo(g.next);if(g===null)continue}(U.f&Ta)===0&&Y.push(U),b=U,g=Bo(U.next)}if(a.outrogroups!==null){for(const Ae of a.outrogroups)Ae.pending.size===0&&(zi(a,_i(Ae.done)),(Dn=a.outrogroups)==null||Dn.delete(Ae));a.outrogroups.size===0&&(a.outrogroups=null)}if(g!==null||k!==void 0){var ye=[];if(k!==void 0)for(U of k)(U.f&Ma)===0&&ye.push(U);for(;g!==null;)(g.f&Ma)===0&&g!==a.fallback&&ye.push(g),g=Bo(g.next);var fe=ye.length;if(fe>0){var $e=(o&lc)!==0&&f===0?r:null;if(_){for(te=0;te<fe;te+=1){var be=(Nn=ye[te].nodes)==null?void 0:Nn.a;be==null||be.measure(),be==null||be.capture_size()}for(te=0;te<fe;te+=1)(Jn=(Ln=ye[te].nodes)==null?void 0:Ln.a)==null||Jn.set_position();for(te=0;te<fe;te+=1)(un=(Kn=ye[te].nodes)==null?void 0:Kn.a)==null||un.set_transform()}Mf(a,ye,$e)}}_&&Qo(()=>{var Ae,He;if(E!==void 0)for(U of E)(He=(Ae=U.nodes)==null?void 0:Ae.a)==null||He.apply()})}function Lf(a,n,r,o,l,_,f,v){var g=(f&Ud)!==0?(f&Yd)===0?S_(r,!1,!1):ai(r):null,k=(f&Bd)!==0?ai(l):null;return{v:g,i:k,e:Qs(()=>(_(n,g??r,k??l,v),()=>{a.delete(o)}))}}function $o(a,n,r){if(a.nodes)for(var o=a.nodes.start,l=a.nodes.end,_=n&&(n.f&Ta)===0?n.nodes.start:r;o!==null;){var f=Fl(o);if(pi(_,o),o===l)return;o=f}}function is(a,n,r){n===null?a.effect.first=r:n.next=r,r===null?a.effect.last=n:r.prev=n}function Cf(a,n,...r){var o=new _u(a);Dl(()=>{const l=n()??null;o.ensure(l,l&&(_=>l(_,...r)))},eo)}const Of=()=>performance.now(),Ns={tick:a=>requestAnimationFrame(a),now:()=>Of(),tasks:new Set};function ld(){const a=Ns.now();Ns.tasks.forEach(n=>{n.c(a)||(Ns.tasks.delete(n),n.f())}),Ns.tasks.size!==0&&Ns.tick(ld)}function Nf(a){let n;return Ns.tasks.size===0&&Ns.tick(ld),{promise:new Promise(r=>{Ns.tasks.add(n={c:a,f:r})}),abort(){Ns.tasks.delete(n)}}}function Gl(a,n){su(()=>{a.dispatchEvent(new CustomEvent(n))})}function Pf(a){if(a==="float")return"cssFloat";if(a==="offset")return"cssOffset";if(a.startsWith("--"))return a;const n=a.split("-");return n.length===1?n[0]:n[0]+n.slice(1).map(r=>r[0].toUpperCase()+r.slice(1)).join("")}function Ti(a){const n={},r=a.split(";");for(const o of r){const[l,_]=o.split(":");if(!l||_===void 0)break;const f=Pf(l.trim());n[f]=_.trim()}return n}const If=a=>a;function Qr(a,n,r,o){var U;var l=(a&zd)!==0,_="both",f,v=n.inert,g=n.style.overflow,k,b;function E(){return su(()=>f??(f=r()(n,(o==null?void 0:o())??{},{direction:_})))}var Y={is_global:l,in(){n.inert=v,k=Ki(n,E(),b,1,()=>{Gl(n,"introstart")},()=>{Gl(n,"introend"),k==null||k.abort(),k=f=void 0,n.style.overflow=g})},out(te){n.inert=!0,b=Ki(n,E(),k,0,()=>{Gl(n,"outrostart")},()=>{Gl(n,"outroend"),te==null||te()})},stop:()=>{k==null||k.abort(),b==null||b.abort()}},K=$t;if(((U=K.nodes).t??(U.t=[])).push(Y),Hi){var X=l;if(!X){for(var ne=K.parent;ne&&(ne.f&eo)!==0;)for(;(ne=ne.parent)&&(ne.f&ns)===0;);X=!ne||(ne.f&Fs)!==0}X&&Ic(()=>{Fo(()=>Y.in())})}}function Ki(a,n,r,o,l,_){var f=o===1,v=!1;if(Cd(n)){var g;return Qo(()=>{if(!v){var q=n({direction:f?"in":"out"});g=Ki(a,q,r,o,l,_)}}),{abort:()=>{v=!0,g==null||g.abort()},deactivate:()=>g==null?void 0:g.deactivate(),reset:()=>g==null?void 0:g.reset(),t:()=>(g==null?void 0:g.t())??1-o}}r==null||r.deactivate();const{delay:k=0,duration:b=0,css:E,tick:Y,easing:K=If}=n??{};var X,ne=()=>1-o;function U(){ne=()=>o,Y==null||Y(o,1-o),_()}function te(){l();var q=(r==null?void 0:r.t())??1-o;r==null||r.abort();var O=o-q,ue=b*Math.abs(O);if(!ue){if(E&&!f){var ce=Ti(E(o,1-o));X=a.animate([ce],{duration:0,fill:"forwards"})}U();return}var ve=[],ye=!1;if(E)for(var fe=Math.ceil(ue/16.666666666666668),$e=0;$e<=fe;$e+=1){var be=q+O*K($e/fe),W=Ti(E(be,1-be));ve.push(W),ye||(ye=W.overflow==="hidden")}ye&&(a.style.overflow="hidden"),ne=()=>{var Qe=X.currentTime;return q+O*K(Qe/ue)},Y&&Nf(()=>{if(X.playState!=="running")return!1;var Qe=ne();return Y(Qe,1-Qe),!0}),X=a.animate(ve,{duration:ue,fill:"forwards"}),X.onfinish=U}return!b&&!k?te():Qo(()=>{if(!v){var q=[];if(f&&r===void 0&&(Y&&Y(0,1),E)){var O=Ti(E(0,1));q.push(O,O)}X=a.animate(q,{duration:k,fill:"forwards"}),X.onfinish=()=>{X.cancel(),te()}}}),{abort:()=>{v=!0,X&&(X.cancel(),X.effect=null,X.onfinish=Ri)},deactivate:()=>{_=Ri},reset:()=>{o===0&&(Y==null||Y(1,0))},t:()=>ne()}}function le(a,n,r,o,l,_){var f=a[Li];if(f!==r||f===void 0||eu){var v=Ef(r,o,_);v==null?ru(a,"class"):n?a.className=v:Ac(a,"class",v),a[Li]=r}else if(_&&l!==_)for(var g in _){var k=!!_[g];(l==null||k!==!!l[g])&&B_(a,g,k)}return _}function Mi(a,n={},r,o){for(var l in r){var _=r[l];n[l]!==_&&(r[l]==null?q_(a,l):D_(a,l,_,o))}}function Pa(a,n,r,o){var l=a[Ci];if(l!==n||eu){var _=Tf(n,o);_==null?ru(a,"style"):U_(a,_),a[Ci]=n}else o&&(Array.isArray(o)?(Mi(a,r==null?void 0:r[0],o[0]),Mi(a,r==null?void 0:r[1],o[1],"important")):Mi(a,r,o));return o}const Ff=Symbol("is custom element"),Df=Symbol("is html");function he(a,n,r,o){var l=qf(a),_=l[n];_!==(l[n]=r)&&(r==null?ru(a,n):typeof r!="string"&&Uf(a).has(n)?a[n]=r:Ac(a,n,r))}function qf(a){return a[Kl]??(a[Kl]={[Ff]:Rc(a).includes("-"),[Df]:a.namespaceURI===Kd})}var Uu=new Map;function Uf(a){var n=N_(a,"is"),r=n||Rc(a),o=Uu.get(r);if(o)return o;o=new Set,(!customElements||!(n||r.includes("-"))||customElements.get(n||r.toLowerCase()))&&Uu.set(r,o);for(var l,_=a,f=Element.prototype;f!==_;){l=Ad(_);for(var v in l)l[v].set&&v!=="innerHTML"&&v!=="textContent"&&v!=="innerText"&&o.add(v);_=ac(_)}return o}function Ai(a,n){return a===n||(a==null?void 0:a[Ko])===n}function As(a=nu(),n,r,o){var l=ba.r,_=$t;return Ic(()=>{var f,v;return z_(()=>{f=v,v=[],Fo(()=>{Ai(r(...v),a)||(n(a,...v),f&&Ai(r(...f),a)&&n(null,...f))})}),()=>{let g=_;for(;g!==l&&g.parent!==null&&g.parent.f&Jo;)g=g.parent;const k=()=>{v&&Ai(r(...v),a)&&n(null,...v)},b=g.teardown;g.teardown=()=>{k(),b==null||b()}}}),a}let Vl=!1;function Bf(a){var n=Vl;try{return Vl=!1,[a(),Vl]}finally{Vl=n}}function St(a,n,r,o){var ue;var l=!0,_=(r&$d)!==0,f=(r&Hd)!==0,v=o,g=!0,k=void 0,b=()=>f&&l?(k??(k=Zo(o)),e(k)):(g&&(g=!1,v=f?Fo(o):o),v);let E;if(_){var Y=Ko in a||qd in a;E=((ue=Vs(a,n))==null?void 0:ue.set)??(Y&&n in a?ce=>a[n]=ce:void 0)}var K,X=!1;_?[K,X]=Bf(()=>a[n]):K=a[n],K===void 0&&o!==void 0&&(K=b(),E&&(r_(),E(K)));var ne;if(ne=()=>{var ce=a[n];return ce===void 0?b():(g=!0,ce)},(r&Vd)===0)return ne;if(E){var U=a.$$legacy;return(function(ce,ve){return arguments.length>0?((!ve||U||X)&&E(ve?ne():ce),ce):ne()})}var te=!1,q=((r&Gd)!==0?Zo:vc)(()=>(te=!1,ne()));_&&e(q);var O=$t;return(function(ce,ve){if(arguments.length>0){const ye=ve?e(q):_?qr(ce):ce;return m(q,ye),te=!0,v!==void 0&&(v=ye),ce}return Rs&&te||(O.f&oa)!==0?q.v:e(q)})}function Ls(a){ba===null&&_c(),Ar(()=>{const n=Fo(a);if(typeof n=="function")return n})}function qs(a){ba===null&&_c(),Ls(()=>()=>Fo(a))}E_();const jf="5";var ec;typeof window<"u"&&((ec=globalThis.__svelte??(globalThis.__svelte={})).v??(ec.v=new Set)).add(jf);function id(a){const n=a-1;return n*n*n+1}function Bu(a){const n=typeof a=="string"&&a.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return n?[parseFloat(n[1]),n[2]||"px"]:[a,"px"]}function co(a,n,r){return Number.isNaN(n)?"":`${a}: ${r*n}px;`}function Yf(a,{delay:n=0,duration:r=400,easing:o=id,x:l=0,y:_=0,opacity:f=0}={}){const v=getComputedStyle(a),g=+v.opacity,k=v.transform==="none"?"":v.transform,b=g*(1-f),[E,Y]=Bu(l),[K,X]=Bu(_);return{delay:n,duration:r,easing:o,css:(ne,U)=>`
			transform: ${k} translate(${(1-ne)*E}${Y}, ${(1-ne)*K}${X});
			opacity: ${g-b*U}`}}function aa(a,{delay:n=0,duration:r=400,easing:o=id,axis:l="y"}={}){const _=getComputedStyle(a),f=+_.opacity,v=l==="y"?"height":"width",g=parseFloat(_[v]),k=l==="y"?["top","bottom"]:["left","right"],b=k.map(te=>`${te[0].toUpperCase()}${te.slice(1)}`),E=parseFloat(_[`padding${b[0]}`]),Y=parseFloat(_[`padding${b[1]}`]),K=parseFloat(_[`margin${b[0]}`]),X=parseFloat(_[`margin${b[1]}`]),ne=parseFloat(_[`border${b[0]}Width`]),U=parseFloat(_[`border${b[1]}Width`]);return{delay:n,duration:r,easing:o,css:te=>`overflow: hidden;opacity: ${Math.min(te*20,1)*f};`+co(v,g,te)+co(`padding-${k[0]}`,E,te)+co(`padding-${k[1]}`,Y,te)+co(`margin-${k[0]}`,K,te)+co(`margin-${k[1]}`,X,te)+co(`border-${k[0]}-width`,ne,te)+co(`border-${k[1]}-width`,U,te)+`min-${v}: 0`}}function Gf(a){const n=a-1;return n*n*n+1}const Vf="modulepreload",$f=function(a){return"/greipr/"+a},ju={},Hf=function(n,r,o){let l=Promise.resolve();if(r&&r.length>0){let f=function(k){return Promise.all(k.map(b=>Promise.resolve(b).then(E=>({status:"fulfilled",value:E}),E=>({status:"rejected",reason:E}))))};document.getElementsByTagName("link");const v=document.querySelector("meta[property=csp-nonce]"),g=(v==null?void 0:v.nonce)||(v==null?void 0:v.getAttribute("nonce"));l=f(r.map(k=>{if(k=$f(k),k in ju)return;ju[k]=!0;const b=k.endsWith(".css"),E=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${k}"]${E}`))return;const Y=document.createElement("link");if(Y.rel=b?"stylesheet":Vf,b||(Y.as="script"),Y.crossOrigin="",Y.href=k,g&&Y.setAttribute("nonce",g),document.head.appendChild(Y),b)return new Promise((K,X)=>{Y.addEventListener("load",K),Y.addEventListener("error",()=>X(new Error(`Unable to preload CSS for ${k}`)))})}))}function _(f){const v=new Event("vite:preloadError",{cancelable:!0});if(v.payload=f,window.dispatchEvent(v),!v.defaultPrevented)throw f}return l.then(f=>{for(const v of f||[])v.status==="rejected"&&_(v.reason);return n().catch(_)})};function $l(a){throw new Error('Could not dynamically require "'+a+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Ho={exports:{}},zf=Ho.exports,Yu;function Kf(){return Yu||(Yu=1,(function(a,n){(function(r,o){o(n)})(zf,(function(r){var o=typeof document<"u"?document.currentScript:null;r.LuaReturn=void 0,(function($){$[$.Ok=0]="Ok",$[$.Yield=1]="Yield",$[$.ErrorRun=2]="ErrorRun",$[$.ErrorSyntax=3]="ErrorSyntax",$[$.ErrorMem=4]="ErrorMem",$[$.ErrorErr=5]="ErrorErr",$[$.ErrorFile=6]="ErrorFile"})(r.LuaReturn||(r.LuaReturn={}));const l=4,_=-1,f=1e6,v=-f-1e3;r.LuaType=void 0,(function($){$[$.None=-1]="None",$[$.Nil=0]="Nil",$[$.Boolean=1]="Boolean",$[$.LightUserdata=2]="LightUserdata",$[$.Number=3]="Number",$[$.String=4]="String",$[$.Table=5]="Table",$[$.Function=6]="Function",$[$.Userdata=7]="Userdata",$[$.Thread=8]="Thread"})(r.LuaType||(r.LuaType={})),r.LuaEventCodes=void 0,(function($){$[$.Call=0]="Call",$[$.Ret=1]="Ret",$[$.Line=2]="Line",$[$.Count=3]="Count",$[$.TailCall=4]="TailCall"})(r.LuaEventCodes||(r.LuaEventCodes={})),r.LuaEventMasks=void 0,(function($){$[$.Call=1]="Call",$[$.Ret=2]="Ret",$[$.Line=4]="Line",$[$.Count=8]="Count"})(r.LuaEventMasks||(r.LuaEventMasks={})),r.LuaLibraries=void 0,(function($){$.Base="_G",$.Coroutine="coroutine",$.Table="table",$.IO="io",$.OS="os",$.String="string",$.UTF8="utf8",$.Math="math",$.Debug="debug",$.Package="package"})(r.LuaLibraries||(r.LuaLibraries={}));class g extends Error{}class k{constructor(i,c){this.target=i,this.options=c}}function b($,i){return new k($,i)}class E extends Number{}class Y extends Array{}const K=1e3;class X{constructor(i,c,C,N){this.closed=!1,this.lua=i,this.typeExtensions=c,this.address=C,this.parent=N}newThread(){const i=this.lua.lua_newthread(this.address);if(!i)throw new Error("lua_newthread returned a null pointer");return new X(this.lua,this.typeExtensions,i,this.parent||this)}resetThread(){this.assertOk(this.lua.lua_resetthread(this.address))}loadString(i,c){const C=this.lua.module.lengthBytesUTF8(i),N=C+1,P=this.lua.module._malloc(N);try{this.lua.module.stringToUTF8(i,P,N),this.assertOk(this.lua.luaL_loadbufferx(this.address,P,C,c??P,null))}finally{this.lua.module._free(P)}}loadFile(i){this.assertOk(this.lua.luaL_loadfilex(this.address,i,null))}resume(i=0){const c=this.lua.module._malloc(l);try{return this.lua.module.setValue(c,0,"i32"),{result:this.lua.lua_resume(this.address,null,i,c),resultCount:this.lua.module.getValue(c,"i32")}}finally{this.lua.module._free(c)}}getTop(){return this.lua.lua_gettop(this.address)}setTop(i){this.lua.lua_settop(this.address,i)}remove(i){return this.lua.lua_remove(this.address,i)}setField(i,c,C){i=this.lua.lua_absindex(this.address,i),this.pushValue(C),this.lua.lua_setfield(this.address,i,c)}async run(i=0,c){const C=this.timeout;try{(c==null?void 0:c.timeout)!==void 0&&this.setTimeout(Date.now()+c.timeout);let N=this.resume(i);for(;N.result===r.LuaReturn.Yield;){if(this.timeout&&Date.now()>this.timeout)throw N.resultCount>0&&this.pop(N.resultCount),new g("thread timeout exceeded");if(N.resultCount>0){const P=this.getValue(-1);this.pop(N.resultCount),P===Promise.resolve(P)?await P:await new Promise(B=>setImmediate(B))}else await new Promise(P=>setImmediate(P));N=this.resume(0)}return this.assertOk(N.result),this.getStackValues()}finally{(c==null?void 0:c.timeout)!==void 0&&this.setTimeout(C)}}runSync(i=0){const c=this.getTop()-i-1;return this.assertOk(this.lua.lua_pcallk(this.address,i,_,0,0,null)),this.getStackValues(c)}pop(i=1){this.lua.lua_pop(this.address,i)}call(i,...c){const C=this.lua.lua_getglobal(this.address,i);if(C!==r.LuaType.Function)throw new Error(`A function of type '${C}' was pushed, expected is ${r.LuaType.Function}`);for(const P of c)this.pushValue(P);const N=this.getTop()-c.length-1;return this.lua.lua_callk(this.address,c.length,_,0,null),this.getStackValues(N)}getStackValues(i=0){const c=this.getTop()-i,C=new Y(c);for(let N=0;N<c;N++)C[N]=this.getValue(i+N+1);return C}stateToThread(i){var c;return i===((c=this.parent)===null||c===void 0?void 0:c.address)?this.parent:new X(this.lua,this.typeExtensions,i,this.parent||this)}pushValue(i,c){const C=this.getValueDecorations(i),N=C.target;if(N instanceof X){this.lua.lua_pushthread(N.address)===1||this.lua.lua_xmove(N.address,this.address,1);return}const P=this.getTop();switch(typeof N){case"undefined":this.lua.lua_pushnil(this.address);break;case"number":Number.isInteger(N)?this.lua.lua_pushinteger(this.address,BigInt(N)):this.lua.lua_pushnumber(this.address,N);break;case"string":this.lua.lua_pushstring(this.address,N);break;case"boolean":this.lua.lua_pushboolean(this.address,N?1:0);break;default:if(!this.typeExtensions.find(B=>B.extension.pushValue(this,C,c)))throw new Error(`The type '${typeof N}' is not supported by Lua`)}if(C.options.metatable&&this.setMetatable(-1,C.options.metatable),this.getTop()!==P+1)throw new Error(`pushValue expected stack size ${P+1}, got ${this.getTop()}`)}setMetatable(i,c){if(i=this.lua.lua_absindex(this.address,i),this.lua.lua_getmetatable(this.address,i)){this.pop(1);const C=this.getMetatableName(i);throw new Error(`data already has associated metatable: ${C||"unknown name"}`)}this.pushValue(c),this.lua.lua_setmetatable(this.address,i)}getMetatableName(i){const c=this.lua.luaL_getmetafield(this.address,i,"__name");if(c===r.LuaType.Nil)return;if(c!==r.LuaType.String){this.pop(1);return}const C=this.lua.lua_tolstring(this.address,-1,null);return this.pop(1),C}getValue(i,c,C){i=this.lua.lua_absindex(this.address,i);const N=c??this.lua.lua_type(this.address,i);switch(N){case r.LuaType.None:return;case r.LuaType.Nil:return null;case r.LuaType.Number:return this.lua.lua_tonumberx(this.address,i,null);case r.LuaType.String:return this.lua.lua_tolstring(this.address,i,null);case r.LuaType.Boolean:return!!this.lua.lua_toboolean(this.address,i);case r.LuaType.Thread:return this.stateToThread(this.lua.lua_tothread(this.address,i));default:{let P;(N===r.LuaType.Table||N===r.LuaType.Userdata)&&(P=this.getMetatableName(i));const B=this.typeExtensions.find(Te=>Te.extension.isType(this,i,N,P));return B?B.extension.getValue(this,i,C):(console.warn(`The type '${this.lua.lua_typename(this.address,N)}' returned is not supported on JS`),new E(this.lua.lua_topointer(this.address,i)))}}}close(){this.isClosed()||(this.hookFunctionPointer&&this.lua.module.removeFunction(this.hookFunctionPointer),this.closed=!0)}setTimeout(i){i&&i>0?(this.hookFunctionPointer||(this.hookFunctionPointer=this.lua.module.addFunction(()=>{Date.now()>i&&(this.pushValue(new g("thread timeout exceeded")),this.lua.lua_error(this.address))},"vii")),this.lua.lua_sethook(this.address,this.hookFunctionPointer,r.LuaEventMasks.Count,K),this.timeout=i):this.hookFunctionPointer&&(this.hookFunctionPointer=void 0,this.timeout=void 0,this.lua.lua_sethook(this.address,null,0,0))}getTimeout(){return this.timeout}getPointer(i){return new E(this.lua.lua_topointer(this.address,i))}isClosed(){var i;return!this.address||this.closed||!!(!((i=this.parent)===null||i===void 0)&&i.isClosed())}indexToString(i){const c=this.lua.luaL_tolstring(this.address,i,null);return this.pop(),c}dumpStack(i=console.log){const c=this.getTop();for(let C=1;C<=c;C++){const N=this.lua.lua_type(this.address,C),P=this.lua.lua_typename(this.address,N),B=this.getPointer(C),Te=this.indexToString(C),Se=this.getValue(C,N);i(C,P,B,Te,Se)}}assertOk(i){if(i!==r.LuaReturn.Ok&&i!==r.LuaReturn.Yield){const c=r.LuaReturn[i],C=new Error(`Lua Error(${c}/${i})`);if(this.getTop()>0)if(i===r.LuaReturn.ErrorMem)C.message=this.lua.lua_tolstring(this.address,-1,null);else{const N=this.getValue(-1);N instanceof Error&&(C.stack=N.stack),C.message=this.indexToString(-1)}if(i!==r.LuaReturn.ErrorMem)try{this.lua.luaL_traceback(this.address,this.address,null,1);const N=this.lua.lua_tolstring(this.address,-1,null);N.trim()!=="stack traceback:"&&(C.message=`${C.message}
${N}`),this.pop(1)}catch(N){console.warn("Failed to generate stack trace",N)}throw C}}getValueDecorations(i){return i instanceof k?i:new k(i,{})}}class ne extends X{constructor(i,c){if(c){const C={memoryUsed:0},N=i.module.addFunction((B,Te,Se,re)=>{if(re===0)return Te&&(C.memoryUsed-=Se,i.module._free(Te)),0;const pe=Te?re-Se:re,Ce=C.memoryUsed+pe;if(re>Se&&C.memoryMax&&Ce>C.memoryMax)return 0;const Ke=i.module._realloc(Te,re);return Ke&&(C.memoryUsed=Ce),Ke},"iiiii"),P=i.lua_newstate(N,null);if(!P)throw i.module.removeFunction(N),new Error("lua_newstate returned a null pointer");super(i,[],P),this.memoryStats=C,this.allocatorFunctionPointer=N}else super(i,[],i.luaL_newstate());if(this.isClosed())throw new Error("Global state could not be created (probably due to lack of memory)")}close(){if(!this.isClosed()){super.close(),this.lua.lua_close(this.address),this.allocatorFunctionPointer&&this.lua.module.removeFunction(this.allocatorFunctionPointer);for(const i of this.typeExtensions)i.extension.close()}}registerTypeExtension(i,c){this.typeExtensions.push({extension:c,priority:i}),this.typeExtensions.sort((C,N)=>N.priority-C.priority)}loadLibrary(i){switch(i){case r.LuaLibraries.Base:this.lua.luaopen_base(this.address);break;case r.LuaLibraries.Coroutine:this.lua.luaopen_coroutine(this.address);break;case r.LuaLibraries.Table:this.lua.luaopen_table(this.address);break;case r.LuaLibraries.IO:this.lua.luaopen_io(this.address);break;case r.LuaLibraries.OS:this.lua.luaopen_os(this.address);break;case r.LuaLibraries.String:this.lua.luaopen_string(this.address);break;case r.LuaLibraries.UTF8:this.lua.luaopen_string(this.address);break;case r.LuaLibraries.Math:this.lua.luaopen_math(this.address);break;case r.LuaLibraries.Debug:this.lua.luaopen_debug(this.address);break;case r.LuaLibraries.Package:this.lua.luaopen_package(this.address);break}this.lua.lua_setglobal(this.address,i)}get(i){const c=this.lua.lua_getglobal(this.address,i),C=this.getValue(-1,c);return this.pop(),C}set(i,c){this.pushValue(c),this.lua.lua_setglobal(this.address,i)}getTable(i,c){const C=this.getTop(),N=this.lua.lua_getglobal(this.address,i);try{if(N!==r.LuaType.Table)throw new TypeError(`Unexpected type in ${i}. Expected ${r.LuaType[r.LuaType.Table]}. Got ${r.LuaType[N]}.`);c(C+1)}finally{this.getTop()!==C+1&&console.warn(`getTable: expected stack size ${C} got ${this.getTop()}`),this.setTop(C)}}getMemoryUsed(){return this.getMemoryStatsRef().memoryUsed}getMemoryMax(){return this.getMemoryStatsRef().memoryMax}setMemoryMax(i){this.getMemoryStatsRef().memoryMax=i}getMemoryStatsRef(){if(!this.memoryStats)throw new Error("Memory allocations is not being traced, please build engine with { traceAllocations: true }");return this.memoryStats}}class U{constructor(i,c){this.thread=i,this.name=c}isType(i,c,C,N){return C===r.LuaType.Userdata&&N===this.name}getValue(i,c,C){const N=i.lua.luaL_testudata(i.address,c,this.name);if(!N)throw new Error(`data does not have the expected metatable: ${this.name}`);const P=i.lua.module.getValue(N,"*");return i.lua.getRef(P)}pushValue(i,c,C){const{target:N}=c,P=i.lua.ref(N),B=i.lua.lua_newuserdatauv(i.address,l,0);if(i.lua.module.setValue(B,P,"*"),r.LuaType.Nil===i.lua.luaL_getmetatable(i.address,this.name))throw i.pop(2),new Error(`metatable not found: ${this.name}`);return i.lua.lua_setmetatable(i.address,-2),!0}}class te extends U{constructor(i,c){if(super(i,"js_error"),this.gcPointer=i.lua.module.addFunction(C=>{const N=i.lua.luaL_checkudata(C,1,this.name),P=i.lua.module.getValue(N,"*");return i.lua.unref(P),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const C=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,C,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,C,"__gc"),i.pushValue((N,P)=>P==="message"?N.message:null),i.lua.lua_setfield(i.address,C,"__index"),i.pushValue(N=>N.message),i.lua.lua_setfield(i.address,C,"__tostring")}i.lua.lua_pop(i.address,1),c&&i.set("Error",{create:C=>{if(C&&typeof C!="string")throw new Error("message must be a string");return new Error(C)}})}pushValue(i,c){return c.target instanceof Error?super.pushValue(i,c):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function q($,i){return new te($,i)}class O{constructor(i){this.count=i}}function ue($,i){return new k($,i)}class ce extends U{constructor(i,c){super(i,"js_function"),this.functionRegistry=typeof FinalizationRegistry<"u"?new FinalizationRegistry(C=>{this.thread.isClosed()||this.thread.lua.luaL_unref(this.thread.address,v,C)}):void 0,this.options=c,this.callbackContext=i.newThread(),this.callbackContextIndex=this.thread.lua.luaL_ref(i.address,v),this.functionRegistry||console.warn("FunctionTypeExtension: FinalizationRegistry not found. Memory leaks likely."),this.gcPointer=i.lua.module.addFunction(C=>{i.lua.luaL_checkudata(C,1,this.name);const N=i.lua.luaL_checkudata(C,1,this.name),P=i.lua.module.getValue(N,"*");return i.lua.unref(P),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)&&(i.lua.lua_pushstring(i.address,"__gc"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_settable(i.address,-3),i.lua.lua_pushstring(i.address,"__metatable"),i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_settable(i.address,-3)),i.lua.lua_pop(i.address,1),this.functionWrapper=i.lua.module.addFunction(C=>{const N=i.stateToThread(C),P=i.lua.luaL_checkudata(C,i.lua.lua_upvalueindex(1),this.name),B=i.lua.module.getValue(P,"*"),{target:Te,options:Se}=i.lua.getRef(B),re=N.getTop(),pe=[];if(Se.receiveThread&&pe.push(N),Se.receiveArgsQuantity)pe.push(re);else for(let Ce=1;Ce<=re;Ce++){const Ke=N.getValue(Ce);(Ce!==1||!(Se!=null&&Se.self)||Ke!==Se.self)&&pe.push(Ke)}try{const Ce=Te.apply(Se==null?void 0:Se.self,pe);if(Ce===void 0)return 0;if(Ce instanceof O)return Ce.count;if(Ce instanceof Y){for(const Ke of Ce)N.pushValue(Ke);return Ce.length}else return N.pushValue(Ce),1}catch(Ce){if(Ce===1/0)throw Ce;return N.pushValue(Ce),N.lua.lua_error(N.address)}},"ii")}close(){this.thread.lua.module.removeFunction(this.gcPointer),this.thread.lua.module.removeFunction(this.functionWrapper),this.callbackContext.close(),this.callbackContext.lua.luaL_unref(this.callbackContext.address,v,this.callbackContextIndex)}isType(i,c,C){return C===r.LuaType.Function}pushValue(i,c){if(typeof c.target!="function")return!1;const C=i.lua.ref(c),N=i.lua.lua_newuserdatauv(i.address,l,0);if(i.lua.module.setValue(N,C,"*"),r.LuaType.Nil===i.lua.luaL_getmetatable(i.address,this.name))throw i.pop(1),i.lua.unref(C),new Error(`metatable not found: ${this.name}`);return i.lua.lua_setmetatable(i.address,-2),i.lua.lua_pushcclosure(i.address,this.functionWrapper,1),!0}getValue(i,c){var C;i.lua.lua_pushvalue(i.address,c);const N=i.lua.luaL_ref(i.address,v),P=(...B)=>{var Te;if(this.callbackContext.isClosed()){console.warn("Tried to call a function after closing lua state");return}const Se=this.callbackContext.newThread();try{const re=Se.lua.lua_rawgeti(Se.address,v,BigInt(N));if(re!==r.LuaType.Function){const Ce=Se.lua.luaL_getmetafield(Se.address,-1,"__call");if(Se.pop(),Ce!==r.LuaType.Function)throw new Error(`A value of type '${re}' was pushed but it is not callable`)}for(const Ce of B)Se.pushValue(Ce);!((Te=this.options)===null||Te===void 0)&&Te.functionTimeout&&Se.setTimeout(Date.now()+this.options.functionTimeout);const pe=Se.lua.lua_pcallk(Se.address,B.length,1,0,0,null);if(pe===r.LuaReturn.Yield)throw new Error("cannot yield in callbacks from javascript");return Se.assertOk(pe),Se.getTop()>0?Se.getValue(-1):void 0}finally{Se.close(),this.callbackContext.pop()}};return(C=this.functionRegistry)===null||C===void 0||C.register(P,N),P}}function ve($,i){return new ce($,i)}class ye extends U{constructor(i){if(super(i,"js_null"),this.gcPointer=i.lua.module.addFunction(c=>{const C=i.lua.luaL_checkudata(c,1,this.name),N=i.lua.module.getValue(C,"*");return i.lua.unref(N),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const c=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,c,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,c,"__gc"),i.pushValue(()=>null),i.lua.lua_setfield(i.address,c,"__index"),i.pushValue(()=>"null"),i.lua.lua_setfield(i.address,c,"__tostring"),i.pushValue((C,N)=>C===N),i.lua.lua_setfield(i.address,c,"__eq")}i.lua.lua_pop(i.address,1),super.pushValue(i,new k({},{})),i.lua.lua_setglobal(i.address,"null")}getValue(i,c){if(!i.lua.luaL_testudata(i.address,c,this.name))throw new Error(`data does not have the expected metatable: ${this.name}`);return null}pushValue(i,c){return(c==null?void 0:c.target)!==null?!1:(i.lua.lua_getglobal(i.address,"null"),!0)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function fe($){return new ye($)}class $e extends U{constructor(i,c){if(super(i,"js_promise"),this.gcPointer=i.lua.module.addFunction(C=>{const N=i.lua.luaL_checkudata(C,1,this.name),P=i.lua.module.getValue(N,"*");return i.lua.unref(P),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const C=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,C,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,C,"__gc");const N=P=>{if(Promise.resolve(P)!==P&&typeof P.then!="function")throw new Error("promise method called without self instance");return!0};i.pushValue({next:(P,...B)=>N(P)&&P.then(...B),catch:(P,...B)=>N(P)&&P.catch(...B),finally:(P,...B)=>N(P)&&P.finally(...B),await:ue((P,B)=>{if(N(B),P.address===i.address)throw new Error("cannot await in the main thread");let Te;const Se=B.then(pe=>{Te={status:"fulfilled",value:pe}}).catch(pe=>{Te={status:"rejected",value:pe}}),re=this.thread.lua.module.addFunction(pe=>{if(!Te)return i.lua.lua_yieldk(P.address,0,0,re);this.thread.lua.module.removeFunction(re);const Ce=i.stateToThread(pe);if(Te.status==="rejected")return Ce.pushValue(Te.value||new Error("promise rejected with no error")),this.thread.lua.lua_error(pe);if(Te.value instanceof O)return Te.value.count;if(Te.value instanceof Y){for(const Ke of Te.value)Ce.pushValue(Ke);return Te.value.length}else return Ce.pushValue(Te.value),1},"iiii");return P.pushValue(Se),new O(i.lua.lua_yieldk(P.address,1,0,re))},{receiveThread:!0})}),i.lua.lua_setfield(i.address,C,"__index"),i.pushValue((P,B)=>P===B),i.lua.lua_setfield(i.address,C,"__eq")}i.lua.lua_pop(i.address,1),c&&i.set("Promise",{create:C=>new Promise(C),all:C=>{if(!Array.isArray(C))throw new Error("argument must be an array of promises");return Promise.all(C.map(N=>Promise.resolve(N)))},resolve:C=>Promise.resolve(C)})}close(){this.thread.lua.module.removeFunction(this.gcPointer)}pushValue(i,c){return Promise.resolve(c.target)!==c.target&&typeof c.target.then!="function"?!1:super.pushValue(i,c)}}function be($,i){return new $e($,i)}function W($,i){return new k($,i||{})}class Qe extends U{constructor(i){if(super(i,"js_proxy"),this.gcPointer=i.lua.module.addFunction(c=>{const C=i.lua.luaL_checkudata(c,1,this.name),N=i.lua.module.getValue(C,"*");return i.lua.unref(N),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const c=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,c,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,c,"__gc"),i.pushValue((C,N)=>{switch(typeof N){case"number":N=N-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}const P=C[N];return typeof P=="function"?ue(P,{self:C}):P}),i.lua.lua_setfield(i.address,c,"__index"),i.pushValue((C,N,P)=>{switch(typeof N){case"number":N=N-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}C[N]=P}),i.lua.lua_setfield(i.address,c,"__newindex"),i.pushValue(C=>{var N,P;return(P=(N=C.toString)===null||N===void 0?void 0:N.call(C))!==null&&P!==void 0?P:typeof C}),i.lua.lua_setfield(i.address,c,"__tostring"),i.pushValue(C=>C.length||0),i.lua.lua_setfield(i.address,c,"__len"),i.pushValue(C=>{const N=Object.getOwnPropertyNames(C);let P=0;return Y.of(()=>{const B=Y.of(N[P],C[N[P]]);return P++,B},C,null)}),i.lua.lua_setfield(i.address,c,"__pairs"),i.pushValue((C,N)=>C===N),i.lua.lua_setfield(i.address,c,"__eq"),i.pushValue((C,...N)=>(N[0]===C&&N.shift(),C(...N))),i.lua.lua_setfield(i.address,c,"__call")}i.lua.lua_pop(i.address,1)}isType(i,c,C,N){return C===r.LuaType.Userdata&&N===this.name}getValue(i,c){const C=i.lua.lua_touserdata(i.address,c),N=i.lua.module.getValue(C,"*");return i.lua.getRef(N)}pushValue(i,c){var C;const{target:N,options:P}=c;if(P.proxy===void 0){if(N==null||typeof N!="object"&&!(typeof N=="function"&&((C=N.prototype)===null||C===void 0?void 0:C.constructor)===N&&N.toString().startsWith("class "))||Promise.resolve(N)===N||typeof N.then=="function")return!1}else if(P.proxy===!1)return!1;return P.metatable&&!(P.metatable instanceof k)?(c.options.metatable=W(P.metatable,{proxy:!1}),!1):super.pushValue(i,c)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function ln($){return new Qe($)}class Ne extends U{constructor(i){super(i,"js_table")}close(){}isType(i,c,C){return C===r.LuaType.Table}getValue(i,c,C){const N=C||new Map,P=i.lua.lua_topointer(i.address,c);let B=N.get(P);if(!B){const Te=this.readTableKeys(i,c);B=Te.length>0&&Te.every((re,pe)=>re===String(pe+1))?[]:{},N.set(P,B),this.readTableValues(i,c,N,B)}return B}pushValue(i,{target:c},C){if(typeof c!="object"||c===null)return!1;const N=C||new Map,P=N.get(c);if(P!==void 0)return i.lua.lua_rawgeti(i.address,v,BigInt(P)),!0;try{const B=i.getTop()+1,Te=(Se,re)=>{i.lua.lua_createtable(i.address,Se,re);const pe=i.lua.luaL_ref(i.address,v);N.set(c,pe),i.lua.lua_rawgeti(i.address,v,BigInt(pe))};if(Array.isArray(c)){Te(c.length,0);for(let Se=0;Se<c.length;Se++)i.pushValue(Se+1,N),i.pushValue(c[Se],N),i.lua.lua_settable(i.address,B)}else{Te(0,Object.getOwnPropertyNames(c).length);for(const Se in c)i.pushValue(Se,N),i.pushValue(c[Se],N),i.lua.lua_settable(i.address,B)}}finally{if(C===void 0)for(const B of N.values())i.lua.luaL_unref(i.address,v,B)}return!0}readTableKeys(i,c){const C=[];for(i.lua.lua_pushnil(i.address);i.lua.lua_next(i.address,c);){const N=i.indexToString(-2);C.push(N),i.pop()}return C}readTableValues(i,c,C,N){const P=Array.isArray(N);for(i.lua.lua_pushnil(i.address);i.lua.lua_next(i.address,c);){const B=i.indexToString(-2),Te=i.getValue(-1,void 0,C);P?N.push(Te):N[B]=Te,i.pop()}}}function Dn($){return new Ne($)}function Nn($){return new k($,{reference:!0})}class Ln extends U{constructor(i){if(super(i,"js_userdata"),this.gcPointer=i.lua.module.addFunction(c=>{const C=i.lua.luaL_checkudata(c,1,this.name),N=i.lua.module.getValue(C,"*");return i.lua.unref(N),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const c=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,c,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,c,"__gc")}i.lua.lua_pop(i.address,1)}isType(i,c,C,N){return C===r.LuaType.Userdata&&N===this.name}getValue(i,c){const C=i.lua.lua_touserdata(i.address,c),N=i.lua.module.getValue(C,"*");return i.lua.getRef(N)}pushValue(i,c){return c.options.reference?super.pushValue(i,c):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Jn($){return new Ln($)}class Kn{constructor(i,{openStandardLibs:c=!0,injectObjects:C=!1,enableProxy:N=!0,traceAllocations:P=!1,functionTimeout:B=void 0}={}){this.cmodule=i,this.global=new ne(this.cmodule,P),this.global.registerTypeExtension(0,Dn(this.global)),this.global.registerTypeExtension(0,ve(this.global,{functionTimeout:B})),this.global.registerTypeExtension(1,be(this.global,C)),C&&this.global.registerTypeExtension(5,fe(this.global)),N?this.global.registerTypeExtension(3,ln(this.global)):this.global.registerTypeExtension(1,q(this.global,C)),this.global.registerTypeExtension(4,Jn(this.global)),c&&this.cmodule.luaL_openlibs(this.global.address)}doString(i){return this.callByteCode(c=>c.loadString(i))}doFile(i){return this.callByteCode(c=>c.loadFile(i))}doStringSync(i){return this.global.loadString(i),this.global.runSync()[0]}doFileSync(i){return this.global.loadFile(i),this.global.runSync()[0]}async callByteCode(i){const c=this.global.newThread(),C=this.global.getTop();try{i(c);const N=await c.run(0);return N.length>0?(this.cmodule.lua_xmove(c.address,this.global.address,N.length),this.global.getValue(this.global.getTop()-N.length+1)):void 0}finally{this.global.remove(C)}}}var un=(()=>{var $=typeof document>"u"&&typeof location>"u"?$l("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:o&&o.src||new URL("index.js",document.baseURI).href;return(async function(i={}){var c=i,C,N;c.ready=new Promise((t,s)=>{C=t,N=s}),"_malloc _free _realloc _luaL_checkversion_ _luaL_getmetafield _luaL_callmeta _luaL_tolstring _luaL_argerror _luaL_typeerror _luaL_checklstring _luaL_optlstring _luaL_checknumber _luaL_optnumber _luaL_checkinteger _luaL_optinteger _luaL_checkstack _luaL_checktype _luaL_checkany _luaL_newmetatable _luaL_setmetatable _luaL_testudata _luaL_checkudata _luaL_where _luaL_fileresult _luaL_execresult _luaL_ref _luaL_unref _luaL_loadfilex _luaL_loadbufferx _luaL_loadstring _luaL_newstate _luaL_len _luaL_addgsub _luaL_gsub _luaL_setfuncs _luaL_getsubtable _luaL_traceback _luaL_requiref _luaL_buffinit _luaL_prepbuffsize _luaL_addlstring _luaL_addstring _luaL_addvalue _luaL_pushresult _luaL_pushresultsize _luaL_buffinitsize _lua_newstate _lua_close _lua_newthread _lua_resetthread _lua_atpanic _lua_version _lua_absindex _lua_gettop _lua_settop _lua_pushvalue _lua_rotate _lua_copy _lua_checkstack _lua_xmove _lua_isnumber _lua_isstring _lua_iscfunction _lua_isinteger _lua_isuserdata _lua_type _lua_typename _lua_tonumberx _lua_tointegerx _lua_toboolean _lua_tolstring _lua_rawlen _lua_tocfunction _lua_touserdata _lua_tothread _lua_topointer _lua_arith _lua_rawequal _lua_compare _lua_pushnil _lua_pushnumber _lua_pushinteger _lua_pushlstring _lua_pushstring _lua_pushcclosure _lua_pushboolean _lua_pushlightuserdata _lua_pushthread _lua_getglobal _lua_gettable _lua_getfield _lua_geti _lua_rawget _lua_rawgeti _lua_rawgetp _lua_createtable _lua_newuserdatauv _lua_getmetatable _lua_getiuservalue _lua_setglobal _lua_settable _lua_setfield _lua_seti _lua_rawset _lua_rawseti _lua_rawsetp _lua_setmetatable _lua_setiuservalue _lua_callk _lua_pcallk _lua_load _lua_dump _lua_yieldk _lua_resume _lua_status _lua_isyieldable _lua_setwarnf _lua_warning _lua_error _lua_next _lua_concat _lua_len _lua_stringtonumber _lua_getallocf _lua_setallocf _lua_toclose _lua_closeslot _lua_getstack _lua_getinfo _lua_getlocal _lua_setlocal _lua_getupvalue _lua_setupvalue _lua_upvalueid _lua_upvaluejoin _lua_sethook _lua_gethook _lua_gethookmask _lua_gethookcount _lua_setcstacklimit _luaopen_base _luaopen_coroutine _luaopen_table _luaopen_io _luaopen_os _luaopen_string _luaopen_utf8 _luaopen_math _luaopen_debug _luaopen_package _luaL_openlibs _memory ___indirect_function_table _fflush onRuntimeInitialized".split(" ").forEach(t=>{Object.getOwnPropertyDescriptor(c.ready,t)||Object.defineProperty(c.ready,t,{get:()=>je("You are getting "+t+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js"),set:()=>je("You are setting "+t+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js")})});var P=Object.assign({},c),B="./this.program",Te=(t,s)=>{throw s},Se=typeof window=="object",re=typeof importScripts=="function",pe=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",Ce=!Se&&!pe&&!re;if(c.ENVIRONMENT)throw Error("Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)");var Ke="",ke,Ie,Be;if(pe){if(typeof process>"u"||!process.release||process.release.name!=="node")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var fn=process.versions.node,qn=fn.split(".").slice(0,3);if(qn=1e4*qn[0]+100*qn[1]+1*qn[2].split("-")[0],16e4>qn)throw Error("This emscripten-generated code requires node v16.0.0 (detected v"+fn+")");const{createRequire:t}=await Hf(async()=>{const{createRequire:s}=await Promise.resolve().then(()=>Dg);return{createRequire:s}},void 0);var Vn=t(typeof document>"u"&&typeof location>"u"?$l("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:o&&o.src||new URL("index.js",document.baseURI).href),gr=Vn("fs"),Rr=Vn("path");re?Ke=Rr.dirname(Ke)+"/":Ke=Vn("url").fileURLToPath(new URL("./",typeof document>"u"&&typeof location>"u"?$l("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:o&&o.src||new URL("index.js",document.baseURI).href)),ke=(s,u)=>(s=Pn(s)?new URL(s):Rr.normalize(s),gr.readFileSync(s,u?void 0:"utf8")),Be=s=>(s=ke(s,!0),s.buffer||(s=new Uint8Array(s)),_e(s.buffer),s),Ie=(s,u,p,T=!0)=>{s=Pn(s)?new URL(s):Rr.normalize(s),gr.readFile(s,T?void 0:"utf8",(G,ee)=>{G?p(G):u(T?ee.buffer:ee)})},!c.thisProgram&&1<process.argv.length&&(B=process.argv[1].replace(/\\/g,"/")),process.argv.slice(2),Te=(s,u)=>{throw process.exitCode=s,u},c.inspect=()=>"[Emscripten Module object]"}else if(Ce){if(typeof process=="object"&&typeof Vn=="function"||typeof window=="object"||typeof importScripts=="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");typeof read<"u"&&(ke=read),Be=t=>typeof readbuffer=="function"?new Uint8Array(readbuffer(t)):(t=read(t,"binary"),_e(typeof t=="object"),t),Ie=(t,s)=>{setTimeout(()=>s(Be(t)))},typeof clearTimeout>"u"&&(globalThis.clearTimeout=()=>{}),typeof setTimeout>"u"&&(globalThis.setTimeout=t=>typeof t=="function"?t():je()),typeof quit=="function"&&(Te=(t,s)=>{throw setTimeout(()=>{if(!(s instanceof at)){let u=s;s&&typeof s=="object"&&s.stack&&(u=[s,s.stack]),_t(`exiting due to exception: ${u}`)}quit(t)}),s}),typeof print<"u"&&(typeof console>"u"&&(console={}),console.log=print,console.warn=console.error=typeof printErr<"u"?printErr:print)}else if(Se||re){if(re?Ke=self.location.href:typeof document<"u"&&document.currentScript&&(Ke=document.currentScript.src),$&&(Ke=$),Ke.indexOf("blob:")!==0?Ke=Ke.substr(0,Ke.replace(/[?#].*/,"").lastIndexOf("/")+1):Ke="",typeof window!="object"&&typeof importScripts!="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");ke=t=>{var s=new XMLHttpRequest;return s.open("GET",t,!1),s.send(null),s.responseText},re&&(Be=t=>{var s=new XMLHttpRequest;return s.open("GET",t,!1),s.responseType="arraybuffer",s.send(null),new Uint8Array(s.response)}),Ie=(t,s,u)=>{var p=new XMLHttpRequest;p.open("GET",t,!0),p.responseType="arraybuffer",p.onload=()=>{p.status==200||p.status==0&&p.response?s(p.response):u()},p.onerror=u,p.send(null)}}else throw Error("environment detection error");var br=console.log.bind(console),_t=console.error.bind(console);Object.assign(c,P),P=null,Ye("ENVIRONMENT"),Ye("GL_MAX_TEXTURE_IMAGE_UNITS"),Ye("SDL_canPlayWithWebAudio"),Ye("SDL_numSimultaneouslyQueuedBuffers"),Ye("INITIAL_MEMORY"),Ye("wasmMemory"),Ye("arguments"),Ye("buffer"),Ye("canvas"),Ye("doNotCaptureKeyboard"),Ye("dynamicLibraries"),Ye("elementPointerLock"),Ye("extraStackTrace"),Ye("forcedAspectRatio"),Ye("instantiateWasm"),Ye("keyboardListeningElement"),Ye("freePreloadedMediaOnUse"),Ye("loadSplitModule"),Ye("logReadFiles"),Ye("mainScriptUrlOrBlob"),Ye("mem"),Ye("monitorRunDependencies"),Ye("noExitRuntime"),Ye("noInitialRun"),Ye("onAbort"),Ye("onCustomMessage"),Ye("onExit"),Ye("onFree"),Ye("onFullScreen"),Ye("onMalloc"),Ye("onRealloc"),Ye("onRuntimeInitialized"),Ye("postMainLoop"),Ye("postRun"),Ye("preInit"),Ye("preMainLoop"),Ye("preinitializedWebGLContext"),Ye("memoryInitializerRequest"),Ye("preloadPlugins"),Ye("print"),Ye("printErr"),Ye("quit"),Ye("setStatus"),Ye("statusMessage"),Ye("stderr"),Ye("stdin"),Ye("stdout"),Ye("thisProgram"),Ye("wasm"),Ye("wasmBinary"),Ye("websocket"),Ye("fetchSettings"),Qn("arguments","arguments_"),Qn("thisProgram","thisProgram"),Qn("quit","quit_"),_e(typeof c.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),_e(typeof c.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),_e(typeof c.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),_e(typeof c.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),_e(typeof c.read>"u","Module.read option was removed (modify read_ in JS)"),_e(typeof c.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),_e(typeof c.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),_e(typeof c.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),_e(typeof c.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),Qn("asm","wasmExports"),Qn("read","read_"),Qn("readAsync","readAsync"),Qn("readBinary","readBinary"),Qn("setWindowTitle","setWindowTitle"),_e(!Ce,"shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable."),Qn("wasmBinary","wasmBinary"),typeof WebAssembly!="object"&&je("no native wasm support detected");var ge,Re=!1;function _e(t,s){t||je("Assertion failed"+(s?": "+s:""))}var Tn,bt,et,z,we,$n,ft,sr;function It(){var t=ge.buffer;c.HEAP8=Tn=new Int8Array(t),c.HEAP16=et=new Int16Array(t),c.HEAPU8=bt=new Uint8Array(t),c.HEAPU16=new Uint16Array(t),c.HEAP32=z=new Int32Array(t),c.HEAPU32=we=new Uint32Array(t),c.HEAPF32=$n=new Float32Array(t),c.HEAPF64=sr=new Float64Array(t),c.HEAP64=ft=new BigInt64Array(t),c.HEAPU64=new BigUint64Array(t)}_e(!c.STACK_SIZE,"STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),_e(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support"),_e(!c.wasmMemory,"Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),_e(!c.INITIAL_MEMORY,"Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");function cr(){if(!Re){var t=jr();t==0&&(t+=4);var s=we[t>>2],u=we[t+4>>2];s==34821223&&u==2310721022||je(`Stack overflow! Stack cookie has been overwritten at ${en(t)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${en(u)} ${en(s)}`),we[0]!=1668509029&&je("Runtime error: The application has corrupted its heap memory area (address zero)!")}}var xe=new Int16Array(1),cn=new Int8Array(xe.buffer);if(xe[0]=25459,cn[0]!==115||cn[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)";var J=[],Ee=[],Xe=[],Oe=!1;_e(Math.imul,"This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),_e(Math.fround,"This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),_e(Math.clz32,"This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),_e(Math.trunc,"This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");var Ue=0,kn=null,sn=null,rn={};function Un(t){for(var s=t;;){if(!rn[t])return t;t=s+Math.random()}}function We(t){Ue++,t?(_e(!rn[t]),rn[t]=1,kn===null&&typeof setInterval<"u"&&(kn=setInterval(()=>{if(Re)clearInterval(kn),kn=null;else{var s=!1,u;for(u in rn)s||(s=!0,_t("still waiting on run dependencies:")),_t(`dependency: ${u}`);s&&_t("(end of list)")}},1e4))):_t("warning: run dependency added without ID")}function Ze(t){Ue--,t?(_e(rn[t]),delete rn[t]):_t("warning: run dependency removed without ID"),Ue==0&&(kn!==null&&(clearInterval(kn),kn=null),sn&&(t=sn,sn=null,t()))}function je(t){throw t="Aborted("+t+")",_t(t),Re=!0,t=new WebAssembly.RuntimeError(t),N(t),t}var wn=t=>t.startsWith("data:application/octet-stream;base64,"),Pn=t=>t.startsWith("file://");function F(t){return function(){_e(Oe,`native function \`${t}\` called before runtime initialization`);var s=Me[t];return _e(s,`exported native function \`${t}\` not found`),s.apply(null,arguments)}}var En;if(c.locateFile){if(En="glue.wasm",!wn(En)){var an=En;En=c.locateFile?c.locateFile(an,Ke):Ke+an}}else En=new URL("glue.wasm",typeof document>"u"&&typeof location>"u"?$l("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:o&&o.src||new URL("index.js",document.baseURI).href).href;function pt(t){if(Be)return Be(t);throw"both async and sync fetching of the wasm failed"}function Ht(t){if(Se||re){if(typeof fetch=="function"&&!Pn(t))return fetch(t,{credentials:"same-origin"}).then(s=>{if(!s.ok)throw"failed to load wasm binary file at '"+t+"'";return s.arrayBuffer()}).catch(()=>pt(t));if(Ie)return new Promise((s,u)=>{Ie(t,p=>s(new Uint8Array(p)),u)})}return Promise.resolve().then(()=>pt(t))}function Ft(t,s,u){return Ht(t).then(p=>WebAssembly.instantiate(p,s)).then(p=>p).then(u,p=>{_t(`failed to asynchronously prepare wasm: ${p}`),Pn(En)&&_t(`warning: Loading from a file URI (${En}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),je(p)})}function Et(t,s){var u=En;return typeof WebAssembly.instantiateStreaming!="function"||wn(u)||Pn(u)||pe||typeof fetch!="function"?Ft(u,t,s):fetch(u,{credentials:"same-origin"}).then(p=>WebAssembly.instantiateStreaming(p,t).then(s,function(T){return _t(`wasm streaming compile failed: ${T}`),_t("falling back to ArrayBuffer instantiation"),Ft(u,t,s)}))}function Qn(t,s){Object.getOwnPropertyDescriptor(c,t)||Object.defineProperty(c,t,{configurable:!0,get(){je(`\`Module.${t}\` has been replaced by \`${s}\` (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)`)}})}function Ye(t){Object.getOwnPropertyDescriptor(c,t)&&je(`\`Module.${t}\` was supplied but \`${t}\` not included in INCOMING_MODULE_JS_API`)}function Gt(t){return t==="FS_createPath"||t==="FS_createDataFile"||t==="FS_createPreloadedFile"||t==="FS_unlink"||t==="addRunDependency"||t==="FS_createLazyFile"||t==="FS_createDevice"||t==="removeRunDependency"}function mt(t,s){typeof globalThis<"u"&&Object.defineProperty(globalThis,t,{configurable:!0,get(){dn(`\`${t}\` is not longer defined by emscripten. ${s}`)}})}mt("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),mt("asm","Please use wasmExports instead");function Yn(t){Object.getOwnPropertyDescriptor(c,t)||Object.defineProperty(c,t,{configurable:!0,get(){var s=`'${t}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;Gt(t)&&(s+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),je(s)}})}function at(t){this.name="ExitStatus",this.message=`Program terminated with exit(${t})`,this.status=t}var en=t=>(_e(typeof t=="number"),"0x"+(t>>>0).toString(16).padStart(8,"0")),dn=t=>{Hn||(Hn={}),Hn[t]||(Hn[t]=1,pe&&(t="warning: "+t),_t(t))},Hn,_n=(t,s)=>{for(var u=0,p=t.length-1;0<=p;p--){var T=t[p];T==="."?t.splice(p,1):T===".."?(t.splice(p,1),u++):u&&(t.splice(p,1),u--)}if(s)for(;u;u--)t.unshift("..");return t},on=t=>{var s=t.charAt(0)==="/",u=t.substr(-1)==="/";return(t=_n(t.split("/").filter(p=>!!p),!s).join("/"))||s||(t="."),t&&u&&(t+="/"),(s?"/":"")+t},Bn=t=>{var s=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(t).slice(1);return t=s[0],s=s[1],!t&&!s?".":(s&&(s=s.substr(0,s.length-1)),t+s)},vn=t=>{if(t==="/")return"/";t=on(t),t=t.replace(/\/$/,"");var s=t.lastIndexOf("/");return s===-1?t:t.substr(s+1)},nt=(t,s)=>on(t+"/"+s),Dt=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return u=>crypto.getRandomValues(u);if(pe)try{var t=Vn("crypto");if(t.randomFillSync)return u=>t.randomFillSync(u);var s=t.randomBytes;return u=>(u.set(s(u.byteLength)),u)}catch{}je("no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };")},qt=t=>(qt=Dt())(t);function Rn(){for(var t="",s=!1,u=arguments.length-1;-1<=u&&!s;u--){if(s=0<=u?arguments[u]:S.cwd(),typeof s!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!s)return"";t=s+"/"+t,s=s.charAt(0)==="/"}return t=_n(t.split("/").filter(p=>!!p),!s).join("/"),(s?"/":"")+t||"."}var ut=(t,s)=>{function u(ee){for(var Le=0;Le<ee.length&&ee[Le]==="";Le++);for(var nn=ee.length-1;0<=nn&&ee[nn]==="";nn--);return Le>nn?[]:ee.slice(Le,nn-Le+1)}t=Rn(t).substr(1),s=Rn(s).substr(1),t=u(t.split("/")),s=u(s.split("/"));for(var p=Math.min(t.length,s.length),T=p,G=0;G<p;G++)if(t[G]!==s[G]){T=G;break}for(p=[],G=T;G<t.length;G++)p.push("..");return p=p.concat(s.slice(T)),p.join("/")},yn=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,Xn=(t,s)=>{for(var u=s+NaN,p=s;t[p]&&!(p>=u);)++p;if(16<p-s&&t.buffer&&yn)return yn.decode(t.subarray(s,p));for(u="";s<p;){var T=t[s++];if(T&128){var G=t[s++]&63;if((T&224)==192)u+=String.fromCharCode((T&31)<<6|G);else{var ee=t[s++]&63;(T&240)==224?T=(T&15)<<12|G<<6|ee:((T&248)!=240&&dn("Invalid UTF-8 leading byte "+en(T)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),T=(T&7)<<18|G<<12|ee<<6|t[s++]&63),65536>T?u+=String.fromCharCode(T):(T-=65536,u+=String.fromCharCode(55296|T>>10,56320|T&1023))}}else u+=String.fromCharCode(T)}return u},Zt=[],Vt=t=>{for(var s=0,u=0;u<t.length;++u){var p=t.charCodeAt(u);127>=p?s++:2047>=p?s+=2:55296<=p&&57343>=p?(s+=4,++u):s+=3}return s},Ct=(t,s,u,p)=>{if(_e(typeof t=="string",`stringToUTF8Array expects a string (got ${typeof t})`),!(0<p))return 0;var T=u;p=u+p-1;for(var G=0;G<t.length;++G){var ee=t.charCodeAt(G);if(55296<=ee&&57343>=ee){var Le=t.charCodeAt(++G);ee=65536+((ee&1023)<<10)|Le&1023}if(127>=ee){if(u>=p)break;s[u++]=ee}else{if(2047>=ee){if(u+1>=p)break;s[u++]=192|ee>>6}else{if(65535>=ee){if(u+2>=p)break;s[u++]=224|ee>>12}else{if(u+3>=p)break;1114111<ee&&dn("Invalid Unicode code point "+en(ee)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),s[u++]=240|ee>>18,s[u++]=128|ee>>12&63}s[u++]=128|ee>>6&63}s[u++]=128|ee&63}}return s[u]=0,u-T};function $r(t,s){var u=Array(Vt(t)+1);return t=Ct(t,u,0,u.length),s&&(u.length=t),u}var zt=[];function or(t,s){zt[t]={input:[],output:[],K:s},Ha(t,ua)}var ua={open(t){var s=zt[t.node.rdev];if(!s)throw new S.g(43);t.tty=s,t.seekable=!1},close(t){t.tty.K.fsync(t.tty)},fsync(t){t.tty.K.fsync(t.tty)},read(t,s,u,p){if(!t.tty||!t.tty.K.ra)throw new S.g(60);for(var T=0,G=0;G<p;G++){try{var ee=t.tty.K.ra(t.tty)}catch{throw new S.g(29)}if(ee===void 0&&T===0)throw new S.g(6);if(ee==null)break;T++,s[u+G]=ee}return T&&(t.node.timestamp=Date.now()),T},write(t,s,u,p){if(!t.tty||!t.tty.K.ia)throw new S.g(60);try{for(var T=0;T<p;T++)t.tty.K.ia(t.tty,s[u+T])}catch{throw new S.g(29)}return p&&(t.node.timestamp=Date.now()),T}},ca={ra(){e:{if(!Zt.length){var t=null;if(pe){var s=Buffer.alloc(256),u=0,p=process.stdin.fd;try{u=gr.readSync(p,s)}catch(T){if(T.toString().includes("EOF"))u=0;else throw T}0<u?t=s.slice(0,u).toString("utf-8"):t=null}else typeof window<"u"&&typeof window.prompt=="function"?(t=window.prompt("Input: "),t!==null&&(t+=`
`)):typeof readline=="function"&&(t=readline(),t!==null&&(t+=`
`));if(!t){t=null;break e}Zt=$r(t,!0)}t=Zt.shift()}return t},ia(t,s){s===null||s===10?(br(Xn(t.output,0)),t.output=[]):s!=0&&t.output.push(s)},fsync(t){t.output&&0<t.output.length&&(br(Xn(t.output,0)),t.output=[])},Ia(){return{ab:25856,cb:5,$a:191,bb:35387,Za:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Ja(){return 0},Ka(){return[24,80]}},rs={ia(t,s){s===null||s===10?(_t(Xn(t.output,0)),t.output=[]):s!=0&&t.output.push(s)},fsync(t){t.output&&0<t.output.length&&(_t(Xn(t.output,0)),t.output=[])}},as=()=>{je("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")};function ss(t,s){var u=t.m?t.m.length:0;u>=s||(s=Math.max(s,u*(1048576>u?2:1.125)>>>0),u!=0&&(s=Math.max(s,256)),u=t.m,t.m=new Uint8Array(s),0<t.o&&t.m.set(u.subarray(0,t.o),0))}var Mn={G:null,s(){return Mn.createNode(null,"/",16895,0)},createNode(t,s,u,p){if((u&61440)===24576||S.isFIFO(u))throw new S.g(63);return Mn.G||(Mn.G={dir:{node:{C:Mn.h.C,v:Mn.h.v,lookup:Mn.h.lookup,J:Mn.h.J,rename:Mn.h.rename,unlink:Mn.h.unlink,rmdir:Mn.h.rmdir,readdir:Mn.h.readdir,symlink:Mn.h.symlink},stream:{D:Mn.l.D}},file:{node:{C:Mn.h.C,v:Mn.h.v},stream:{D:Mn.l.D,read:Mn.l.read,write:Mn.l.write,T:Mn.l.T,S:Mn.l.S,V:Mn.l.V}},link:{node:{C:Mn.h.C,v:Mn.h.v,readlink:Mn.h.readlink},stream:{}},na:{node:{C:Mn.h.C,v:Mn.h.v},stream:S.Da}}),u=S.createNode(t,s,u,p),Pr(u.mode)?(u.h=Mn.G.dir.node,u.l=Mn.G.dir.stream,u.m={}):S.isFile(u.mode)?(u.h=Mn.G.file.node,u.l=Mn.G.file.stream,u.o=0,u.m=null):(u.mode&61440)===40960?(u.h=Mn.G.link.node,u.l=Mn.G.link.stream):(u.mode&61440)===8192&&(u.h=Mn.G.na.node,u.l=Mn.G.na.stream),u.timestamp=Date.now(),t&&(t.m[s]=u,t.timestamp=u.timestamp),u},lb(t){return t.m?t.m.subarray?t.m.subarray(0,t.o):new Uint8Array(t.m):new Uint8Array(0)},h:{C(t){var s={};return s.dev=(t.mode&61440)===8192?t.id:1,s.ino=t.id,s.mode=t.mode,s.nlink=1,s.uid=0,s.gid=0,s.rdev=t.rdev,Pr(t.mode)?s.size=4096:S.isFile(t.mode)?s.size=t.o:(t.mode&61440)===40960?s.size=t.link.length:s.size=0,s.atime=new Date(t.timestamp),s.mtime=new Date(t.timestamp),s.ctime=new Date(t.timestamp),s.Ba=4096,s.blocks=Math.ceil(s.size/s.Ba),s},v(t,s){if(s.mode!==void 0&&(t.mode=s.mode),s.timestamp!==void 0&&(t.timestamp=s.timestamp),s.size!==void 0&&(s=s.size,t.o!=s))if(s==0)t.m=null,t.o=0;else{var u=t.m;t.m=new Uint8Array(s),u&&t.m.set(u.subarray(0,Math.min(s,t.o))),t.o=s}},lookup(){throw S.da[44]},J(t,s,u,p){return Mn.createNode(t,s,u,p)},rename(t,s,u){if(Pr(t.mode)){try{var p=Ia(s,u)}catch{}if(p)for(var T in p.m)throw new S.g(55)}delete t.parent.m[t.name],t.parent.timestamp=Date.now(),t.name=u,s.m[u]=t,s.timestamp=t.parent.timestamp,t.parent=s},unlink(t,s){delete t.m[s],t.timestamp=Date.now()},rmdir(t,s){var u=Ia(t,s),p;for(p in u.m)throw new S.g(55);delete t.m[s],t.timestamp=Date.now()},readdir(t){var s=[".",".."],u;for(u in t.m)t.m.hasOwnProperty(u)&&s.push(u);return s},symlink(t,s,u){return t=Mn.createNode(t,s,41471,0),t.link=u,t},readlink(t){if((t.mode&61440)!==40960)throw new S.g(28);return t.link}},l:{read(t,s,u,p,T){var G=t.node.m;if(T>=t.node.o)return 0;if(t=Math.min(t.node.o-T,p),_e(0<=t),8<t&&G.subarray)s.set(G.subarray(T,T+t),u);else for(p=0;p<t;p++)s[u+p]=G[T+p];return t},write(t,s,u,p,T,G){if(_e(!(s instanceof ArrayBuffer)),s.buffer===Tn.buffer&&(G=!1),!p)return 0;if(t=t.node,t.timestamp=Date.now(),s.subarray&&(!t.m||t.m.subarray)){if(G)return _e(T===0,"canOwn must imply no weird position inside the file"),t.m=s.subarray(u,u+p),t.o=p;if(t.o===0&&T===0)return t.m=s.slice(u,u+p),t.o=p;if(T+p<=t.o)return t.m.set(s.subarray(u,u+p),T),p}if(ss(t,T+p),t.m.subarray&&s.subarray)t.m.set(s.subarray(u,u+p),T);else for(G=0;G<p;G++)t.m[T+G]=s[u+G];return t.o=Math.max(t.o,T+p),p},D(t,s,u){if(u===1?s+=t.position:u===2&&S.isFile(t.node.mode)&&(s+=t.node.o),0>s)throw new S.g(28);return s},T(t,s,u){ss(t.node,s+u),t.node.o=Math.max(t.node.o,s+u)},S(t,s,u,p,T){if(!S.isFile(t.node.mode))throw new S.g(43);if(t=t.node.m,T&2||t.buffer!==Tn.buffer){if((0<u||u+s<t.length)&&(t.subarray?t=t.subarray(u,u+s):t=Array.prototype.slice.call(t,u,u+s)),u=!0,s=as(),!s)throw new S.g(48);Tn.set(t,s)}else u=!1,s=t.byteOffset;return{Ra:s,Aa:u}},V(t,s,u,p){return Mn.l.write(t,s,0,p,u,!1),0}}},ms=(t,s,u)=>{var p=Un(`al ${t}`);Ie(t,T=>{_e(T,`Loading data file "${t}" failed (no arrayBuffer).`),s(new Uint8Array(T)),p&&Ze(p)},()=>{if(u)u();else throw`Loading data file "${t}" failed.`}),p&&We(p)},$a=[],ao=(t,s,u,p)=>{typeof Browser<"u"&&Browser.R();var T=!1;return $a.forEach(G=>{!T&&G.canHandle(s)&&(G.handle(t,s,u,p),T=!0)}),T},hs=(t,s)=>{var u=0;return t&&(u|=365),s&&(u|=146),u},tt={0:"Success",1:"Arg list too long",2:"Permission denied",3:"Address already in use",4:"Address not available",5:"Address family not supported by protocol family",6:"No more processes",7:"Socket already connected",8:"Bad file number",9:"Trying to read unreadable message",10:"Mount device busy",11:"Operation canceled",12:"No children",13:"Connection aborted",14:"Connection refused",15:"Connection reset by peer",16:"File locking deadlock error",17:"Destination address required",18:"Math arg out of domain of func",19:"Quota exceeded",20:"File exists",21:"Bad address",22:"File too large",23:"Host is unreachable",24:"Identifier removed",25:"Illegal byte sequence",26:"Connection already in progress",27:"Interrupted system call",28:"Invalid argument",29:"I/O error",30:"Socket is already connected",31:"Is a directory",32:"Too many symbolic links",33:"Too many open files",34:"Too many links",35:"Message too long",36:"Multihop attempted",37:"File or path name too long",38:"Network interface is not configured",39:"Connection reset by network",40:"Network is unreachable",41:"Too many open files in system",42:"No buffer space available",43:"No such device",44:"No such file or directory",45:"Exec format error",46:"No record locks available",47:"The link has been severed",48:"Not enough core",49:"No message of desired type",50:"Protocol not available",51:"No space left on device",52:"Function not implemented",53:"Socket is not connected",54:"Not a directory",55:"Directory not empty",56:"State not recoverable",57:"Socket operation on non-socket",59:"Not a typewriter",60:"No such device or address",61:"Value too large for defined data type",62:"Previous owner died",63:"Not super-user",64:"Broken pipe",65:"Protocol error",66:"Unknown protocol",67:"Protocol wrong type for socket",68:"Math result not representable",69:"Read only file system",70:"Illegal seek",71:"No such process",72:"Stale file handle",73:"Connection timed out",74:"Text file busy",75:"Cross-device link",100:"Device not a stream",101:"Bad font file fmt",102:"Invalid slot",103:"Invalid request code",104:"No anode",105:"Block device required",106:"Channel number out of range",107:"Level 3 halted",108:"Level 3 reset",109:"Link number out of range",110:"Protocol driver not attached",111:"No CSI structure available",112:"Level 2 halted",113:"Invalid exchange",114:"Invalid request descriptor",115:"Exchange full",116:"No data (for no delay io)",117:"Timer expired",118:"Out of streams resources",119:"Machine is not on the network",120:"Package not installed",121:"The object is remote",122:"Advertise error",123:"Srmount error",124:"Communication error on send",125:"Cross mount point (not really error)",126:"Given log. name not unique",127:"f.d. invalid for this operation",128:"Remote address changed",129:"Can   access a needed shared lib",130:"Accessing a corrupted shared lib",131:".lib section in a.out corrupted",132:"Attempting to link in too many libs",133:"Attempting to exec a shared library",135:"Streams pipe error",136:"Too many users",137:"Socket type not supported",138:"Not supported",139:"Protocol family not supported",140:"Can't send after socket shutdown",141:"Too many references",142:"Host is down",148:"No medium (in tape drive)",156:"Level 2 not synchronized"},Ur={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},Aa=t=>t.replace(/\b_Z[\w\d_]+/g,function(s){return dn("warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling"),s===s?s:s+" ["+s+"]"});function Ha(t,s){S.pa[t]={l:s}}function Pr(t){return(t&61440)===16384}function Ia(t,s){var u;if(u=(u=V(t,"x"))?u:t.h.lookup?0:2)throw new S.g(u,t);for(u=S.F[Us(t.id,s)];u;u=u.N){var p=u.name;if(u.parent.id===t.id&&p===s)return u}return S.lookup(t,s)}function dr(t,s={}){if(t=Rn(t),!t)return{path:"",node:null};if(s=Object.assign({ba:!0,ka:0},s),8<s.ka)throw new S.g(32);t=t.split("/").filter(ee=>!!ee);for(var u=S.root,p="/",T=0;T<t.length;T++){var G=T===t.length-1;if(G&&s.parent)break;if(u=Ia(u,t[T]),p=on(p+"/"+t[T]),u.A&&(!G||G&&s.ba)&&(u=u.A.root),!G||s.B){for(G=0;(u.mode&61440)===40960;)if(u=S.readlink(p),p=Rn(Bn(p),u),u=dr(p,{ka:s.ka+1}).node,40<G++)throw new S.g(32)}}return{path:p,node:u}}function ka(t){for(var s;;){if(S.Z(t))return t=t.s.ua,s?t[t.length-1]!=="/"?`${t}/${s}`:t+s:t;s=s?`${t.name}/${s}`:t.name,t=t.parent}}function Us(t,s){for(var u=0,p=0;p<s.length;p++)u=(u<<5)-u+s.charCodeAt(p)|0;return(t+u>>>0)%S.F.length}function yo(t){var s=Us(t.parent.id,t.name);t.N=S.F[s],S.F[s]=t}function x(t){var s=Us(t.parent.id,t.name);if(S.F[s]===t)S.F[s]=t.N;else for(s=S.F[s];s;){if(s.N===t){s.N=t.N;break}s=s.N}}function j(t){var s=["r","w","rw"][t&3];return t&512&&(s+="w"),s}function V(t,s){if(S.ta)return 0;if(!s.includes("r")||t.mode&292){if(s.includes("w")&&!(t.mode&146)||s.includes("x")&&!(t.mode&73))return 2}else return 2;return 0}function Ge(t,s){try{return Ia(t,s),20}catch{}return V(t,"wx")}function gn(t,s,u){try{var p=Ia(t,s)}catch(T){return T.u}if(t=V(t,"wx"))return t;if(u){if(!Pr(p.mode))return 54;if(S.Z(p)||ka(p)===S.cwd())return 10}else if(Pr(p.mode))return 31;return 0}function st(){for(var t=0;t<=S.xa;t++)if(!S.streams[t])return t;throw new S.g(33)}function ct(t){if(t=S.qa(t),!t)throw new S.g(8);return t}function lr(t,s=-1){return S.X||(S.X=function(){this.I={}},S.X.prototype={},Object.defineProperties(S.X.prototype,{object:{get(){return this.node},set(u){this.node=u}},flags:{get(){return this.I.flags},set(u){this.I.flags=u}},position:{get(){return this.I.position},set(u){this.I.position=u}}})),t=Object.assign(new S.X,t),s==-1&&(s=st()),t.fd=s,S.streams[s]=t}function Br(t){var s=[];for(t=[t];t.length;){var u=t.pop();s.push(u),t.push.apply(t,u.U)}return s}function ot(t,s,u){return typeof u>"u"&&(u=s,s=438),S.J(t,s|8192,u)}function _r(){S.g||(S.g=function(t,s){this.name="ErrnoError",this.node=s,this.Sa=function(u){this.u=u;for(var p in Ur)if(Ur[p]===u){this.code=p;break}},this.Sa(t),this.message=tt[t],this.stack&&(Object.defineProperty(this,"stack",{value:Error().stack,writable:!0}),this.stack=Aa(this.stack))},S.g.prototype=Error(),S.g.prototype.constructor=S.g,[44].forEach(t=>{S.da[t]=new S.g(t),S.da[t].stack="<generic error, no stack>"}))}function Yr(t,s){try{var u=dr(t,{B:!s});t=u.path}catch{}var p={Z:!1,exists:!1,error:0,name:null,path:null,object:null,Oa:!1,Qa:null,Pa:null};try{u=dr(t,{parent:!0}),p.Oa=!0,p.Qa=u.path,p.Pa=u.node,p.name=vn(t),u=dr(t,{B:!s}),p.exists=!0,p.path=u.path,p.object=u.node,p.name=u.node.name,p.Z=u.path==="/"}catch(T){p.error=T.u}return p}function er(t,s,u,p){return t=typeof t=="string"?t:ka(t),s=on(t+"/"+s),S.create(s,hs(u,p))}function yr(t){if(!(t.La||t.Ma||t.link||t.m)){if(typeof XMLHttpRequest<"u")throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");if(ke)try{t.m=$r(ke(t.url),!0),t.o=t.m.length}catch{throw new S.g(29)}else throw Error("Cannot load without read() or XMLHttpRequest.")}}var S={root:null,U:[],pa:{},streams:[],Na:1,F:null,oa:"/",Y:!1,ta:!0,g:null,da:{},Fa:null,W:0,createNode(t,s,u,p){return _e(typeof t=="object"),t=new S.wa(t,s,u,p),yo(t),t},Z(t){return t===t.parent},isFile(t){return(t&61440)===32768},isFIFO(t){return(t&61440)===4096},isSocket(t){return(t&49152)===49152},xa:4096,qa:t=>S.streams[t],Da:{open(t){t.l=S.Ga(t.node.rdev).l,t.l.open&&t.l.open(t)},D(){throw new S.g(70)}},ha:t=>t>>8,nb:t=>t&255,M:(t,s)=>t<<8|s,Ga:t=>S.pa[t],va(t,s){function u(ee){return _e(0<S.W),S.W--,s(ee)}function p(ee){if(ee){if(!p.Ea)return p.Ea=!0,u(ee)}else++G>=T.length&&u(null)}typeof t=="function"&&(s=t,t=!1),S.W++,1<S.W&&_t(`warning: ${S.W} FS.syncfs operations in flight at once, probably just doing extra work`);var T=Br(S.root.s),G=0;T.forEach(ee=>{if(!ee.type.va)return p(null);ee.type.va(ee,t,p)})},s(t,s,u){if(typeof t=="string")throw t;var p=u==="/",T=!u;if(p&&S.root)throw new S.g(10);if(!p&&!T){var G=dr(u,{ba:!1});if(u=G.path,G=G.node,G.A)throw new S.g(10);if(!Pr(G.mode))throw new S.g(54)}return s={type:t,rb:s,ua:u,U:[]},t=t.s(s),t.s=s,s.root=t,p?S.root=t:G&&(G.A=s,G.s&&G.s.U.push(s)),t},xb(t){if(t=dr(t,{ba:!1}),!t.node.A)throw new S.g(28);t=t.node;var s=t.A,u=Br(s);Object.keys(S.F).forEach(p=>{for(p=S.F[p];p;){var T=p.N;u.includes(p.s)&&x(p),p=T}}),t.A=null,s=t.s.U.indexOf(s),_e(s!==-1),t.s.U.splice(s,1)},lookup(t,s){return t.h.lookup(t,s)},J(t,s,u){var p=dr(t,{parent:!0}).node;if(t=vn(t),!t||t==="."||t==="..")throw new S.g(28);var T=Ge(p,t);if(T)throw new S.g(T);if(!p.h.J)throw new S.g(63);return p.h.J(p,t,s,u)},create(t,s){return S.J(t,(s!==void 0?s:438)&4095|32768,0)},mkdir(t,s){return S.J(t,(s!==void 0?s:511)&1023|16384,0)},ob(t,s){t=t.split("/");for(var u="",p=0;p<t.length;++p)if(t[p]){u+="/"+t[p];try{S.mkdir(u,s)}catch(T){if(T.u!=20)throw T}}},symlink(t,s){if(!Rn(t))throw new S.g(44);var u=dr(s,{parent:!0}).node;if(!u)throw new S.g(44);s=vn(s);var p=Ge(u,s);if(p)throw new S.g(p);if(!u.h.symlink)throw new S.g(63);return u.h.symlink(u,s,t)},rename(t,s){var u=Bn(t),p=Bn(s),T=vn(t),G=vn(s),ee=dr(t,{parent:!0}),Le=ee.node;if(ee=dr(s,{parent:!0}),ee=ee.node,!Le||!ee)throw new S.g(44);if(Le.s!==ee.s)throw new S.g(75);var nn=Ia(Le,T);if(t=ut(t,p),t.charAt(0)!==".")throw new S.g(28);if(t=ut(s,u),t.charAt(0)!==".")throw new S.g(55);try{var Fe=Ia(ee,G)}catch{}if(nn!==Fe){if(s=Pr(nn.mode),T=gn(Le,T,s))throw new S.g(T);if(T=Fe?gn(ee,G,s):Ge(ee,G))throw new S.g(T);if(!Le.h.rename)throw new S.g(63);if(nn.A||Fe&&Fe.A)throw new S.g(10);if(ee!==Le&&(T=V(Le,"w")))throw new S.g(T);x(nn);try{Le.h.rename(nn,ee,G)}catch(De){throw De}finally{yo(nn)}}},rmdir(t){var s=dr(t,{parent:!0}).node;t=vn(t);var u=Ia(s,t),p=gn(s,t,!0);if(p)throw new S.g(p);if(!s.h.rmdir)throw new S.g(63);if(u.A)throw new S.g(10);s.h.rmdir(s,t),x(u)},readdir(t){if(t=dr(t,{B:!0}).node,!t.h.readdir)throw new S.g(54);return t.h.readdir(t)},unlink(t){var s=dr(t,{parent:!0}).node;if(!s)throw new S.g(44);t=vn(t);var u=Ia(s,t),p=gn(s,t,!1);if(p)throw new S.g(p);if(!s.h.unlink)throw new S.g(63);if(u.A)throw new S.g(10);s.h.unlink(s,t),x(u)},readlink(t){if(t=dr(t).node,!t)throw new S.g(44);if(!t.h.readlink)throw new S.g(28);return Rn(ka(t.parent),t.h.readlink(t))},stat(t,s){if(t=dr(t,{B:!s}).node,!t)throw new S.g(44);if(!t.h.C)throw new S.g(63);return t.h.C(t)},lstat(t){return S.stat(t,!0)},chmod(t,s,u){if(t=typeof t=="string"?dr(t,{B:!u}).node:t,!t.h.v)throw new S.g(63);t.h.v(t,{mode:s&4095|t.mode&-4096,timestamp:Date.now()})},lchmod(t,s){S.chmod(t,s,!0)},fchmod(t,s){t=ct(t),S.chmod(t.node,s)},chown(t,s,u,p){if(t=typeof t=="string"?dr(t,{B:!p}).node:t,!t.h.v)throw new S.g(63);t.h.v(t,{timestamp:Date.now()})},lchown(t,s,u){S.chown(t,s,u,!0)},fchown(t,s,u){t=ct(t),S.chown(t.node,s,u)},truncate(t,s){if(0>s)throw new S.g(28);if(t=typeof t=="string"?dr(t,{B:!0}).node:t,!t.h.v)throw new S.g(63);if(Pr(t.mode))throw new S.g(31);if(!S.isFile(t.mode))throw new S.g(28);var u=V(t,"w");if(u)throw new S.g(u);t.h.v(t,{size:s,timestamp:Date.now()})},kb(t,s){if(t=ct(t),(t.flags&2097155)===0)throw new S.g(28);S.truncate(t.node,s)},yb(t,s,u){t=dr(t,{B:!0}).node,t.h.v(t,{timestamp:Math.max(s,u)})},open(t,s,u){if(t==="")throw new S.g(44);if(typeof s=="string"){var p={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[s];if(typeof p>"u")throw Error(`Unknown file open mode: ${s}`);s=p}if(u=s&64?(typeof u>"u"?438:u)&4095|32768:0,typeof t=="object")var T=t;else{t=on(t);try{T=dr(t,{B:!(s&131072)}).node}catch{}}if(p=!1,s&64)if(T){if(s&128)throw new S.g(20)}else T=S.J(t,u,0),p=!0;if(!T)throw new S.g(44);if((T.mode&61440)===8192&&(s&=-513),s&65536&&!Pr(T.mode))throw new S.g(54);if(!p&&(u=T?(T.mode&61440)===40960?32:Pr(T.mode)&&(j(s)!=="r"||s&512)?31:V(T,j(s)):44))throw new S.g(u);return s&512&&!p&&S.truncate(T,0),s&=-131713,T=lr({node:T,path:ka(T),flags:s,seekable:!0,position:0,l:T.l,Xa:[],error:!1}),T.l.open&&T.l.open(T),!c.logReadFiles||s&1||(S.ja||(S.ja={}),t in S.ja||(S.ja[t]=1)),T},close(t){if(t.fd===null)throw new S.g(8);t.ea&&(t.ea=null);try{t.l.close&&t.l.close(t)}catch(s){throw s}finally{S.streams[t.fd]=null}t.fd=null},D(t,s,u){if(t.fd===null)throw new S.g(8);if(!t.seekable||!t.l.D)throw new S.g(70);if(u!=0&&u!=1&&u!=2)throw new S.g(28);return t.position=t.l.D(t,s,u),t.Xa=[],t.position},read(t,s,u,p,T){if(_e(0<=u),0>p||0>T)throw new S.g(28);if(t.fd===null)throw new S.g(8);if((t.flags&2097155)===1)throw new S.g(8);if(Pr(t.node.mode))throw new S.g(31);if(!t.l.read)throw new S.g(28);var G=typeof T<"u";if(!G)T=t.position;else if(!t.seekable)throw new S.g(70);return s=t.l.read(t,s,u,p,T),G||(t.position+=s),s},write(t,s,u,p,T,G){if(_e(0<=u),0>p||0>T)throw new S.g(28);if(t.fd===null)throw new S.g(8);if((t.flags&2097155)===0)throw new S.g(8);if(Pr(t.node.mode))throw new S.g(31);if(!t.l.write)throw new S.g(28);t.seekable&&t.flags&1024&&S.D(t,0,2);var ee=typeof T<"u";if(!ee)T=t.position;else if(!t.seekable)throw new S.g(70);return s=t.l.write(t,s,u,p,T,G),ee||(t.position+=s),s},T(t,s,u){if(t.fd===null)throw new S.g(8);if(0>s||0>=u)throw new S.g(28);if((t.flags&2097155)===0)throw new S.g(8);if(!S.isFile(t.node.mode)&&!Pr(t.node.mode))throw new S.g(43);if(!t.l.T)throw new S.g(138);t.l.T(t,s,u)},S(t,s,u,p,T){if((p&2)!==0&&(T&2)===0&&(t.flags&2097155)!==2)throw new S.g(2);if((t.flags&2097155)===1)throw new S.g(2);if(!t.l.S)throw new S.g(43);return t.l.S(t,s,u,p,T)},V(t,s,u,p,T){return _e(0<=u),t.l.V?t.l.V(t,s,u,p,T):0},qb:()=>0,fa(t,s,u){if(!t.l.fa)throw new S.g(59);return t.l.fa(t,s,u)},readFile(t,s={}){if(s.flags=s.flags||0,s.encoding=s.encoding||"binary",s.encoding!=="utf8"&&s.encoding!=="binary")throw Error(`Invalid encoding type "${s.encoding}"`);var u,p=S.open(t,s.flags);t=S.stat(t).size;var T=new Uint8Array(t);return S.read(p,T,0,t,0),s.encoding==="utf8"?u=Xn(T,0):s.encoding==="binary"&&(u=T),S.close(p),u},writeFile(t,s,u={}){if(u.flags=u.flags||577,t=S.open(t,u.flags,u.mode),typeof s=="string"){var p=new Uint8Array(Vt(s)+1);s=Ct(s,p,0,p.length),S.write(t,p,0,s,void 0,u.Ca)}else if(ArrayBuffer.isView(s))S.write(t,s,0,s.byteLength,void 0,u.Ca);else throw Error("Unsupported data type");S.close(t)},cwd:()=>S.oa,chdir(t){if(t=dr(t,{B:!0}),t.node===null)throw new S.g(44);if(!Pr(t.node.mode))throw new S.g(54);var s=V(t.node,"x");if(s)throw new S.g(s);S.oa=t.path},R(t,s,u){_e(!S.R.Y,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),S.R.Y=!0,_r(),c.stdin=t||c.stdin,c.stdout=s||c.stdout,c.stderr=u||c.stderr,c.stdin?S.L("/dev","stdin",c.stdin):S.symlink("/dev/tty","/dev/stdin"),c.stdout?S.L("/dev","stdout",null,c.stdout):S.symlink("/dev/tty","/dev/stdout"),c.stderr?S.L("/dev","stderr",null,c.stderr):S.symlink("/dev/tty1","/dev/stderr"),t=S.open("/dev/stdin",0),s=S.open("/dev/stdout",1),u=S.open("/dev/stderr",1),_e(t.fd===0,`invalid handle for stdin (${t.fd})`),_e(s.fd===1,`invalid handle for stdout (${s.fd})`),_e(u.fd===2,`invalid handle for stderr (${u.fd})`)},sb(){S.R.Y=!1,xn(0);for(var t=0;t<S.streams.length;t++){var s=S.streams[t];s&&S.close(s)}},jb(t,s){return t=Yr(t,s),t.exists?t.object:null},hb(t,s){for(t=typeof t=="string"?t:ka(t),s=s.split("/").reverse();s.length;){var u=s.pop();if(u){var p=on(t+"/"+u);try{S.mkdir(p)}catch{}t=p}}return p},L(t,s,u,p){t=nt(typeof t=="string"?t:ka(t),s),s=hs(!!u,!!p),S.L.ha||(S.L.ha=64);var T=S.M(S.L.ha++,0);return Ha(T,{open(G){G.seekable=!1},close(){p&&p.buffer&&p.buffer.length&&p(10)},read(G,ee,Le,nn){for(var Fe=0,De=0;De<nn;De++){try{var Pe=u()}catch{throw new S.g(29)}if(Pe===void 0&&Fe===0)throw new S.g(6);if(Pe==null)break;Fe++,ee[Le+De]=Pe}return Fe&&(G.node.timestamp=Date.now()),Fe},write(G,ee,Le,nn){for(var Fe=0;Fe<nn;Fe++)try{p(ee[Le+Fe])}catch{throw new S.g(29)}return nn&&(G.node.timestamp=Date.now()),Fe}}),ot(t,s,T)},fb(t,s,u,p,T){function G(){this.ga=!1,this.I=[]}function ee(Pe,tn,H,qe,Je){if(Pe=Pe.node.m,Je>=Pe.length)return 0;if(qe=Math.min(Pe.length-Je,qe),_e(0<=qe),Pe.slice)for(var An=0;An<qe;An++)tn[H+An]=Pe[Je+An];else for(An=0;An<qe;An++)tn[H+An]=Pe.get(Je+An);return qe}if(G.prototype.get=function(Pe){if(!(Pe>this.length-1||0>Pe)){var tn=Pe%this.chunkSize;return this.sa(Pe/this.chunkSize|0)[tn]}},G.prototype.Ha=function(Pe){this.sa=Pe},G.prototype.ma=function(){var Pe=new XMLHttpRequest;if(Pe.open("HEAD",u,!1),Pe.send(null),!(200<=Pe.status&&300>Pe.status||Pe.status===304))throw Error("Couldn't load "+u+". Status: "+Pe.status);var tn=Number(Pe.getResponseHeader("Content-length")),H,qe=(H=Pe.getResponseHeader("Accept-Ranges"))&&H==="bytes";Pe=(H=Pe.getResponseHeader("Content-Encoding"))&&H==="gzip";var Je=1048576;qe||(Je=tn);var An=this;An.Ha(tr=>{var pn=tr*Je,Gn=(tr+1)*Je-1;if(Gn=Math.min(Gn,tn-1),typeof An.I[tr]>"u"){var Tt=An.I;if(pn>Gn)throw Error("invalid range ("+pn+", "+Gn+") or no bytes requested!");if(Gn>tn-1)throw Error("only "+tn+" bytes available! programmer error!");var wt=new XMLHttpRequest;if(wt.open("GET",u,!1),tn!==Je&&wt.setRequestHeader("Range","bytes="+pn+"-"+Gn),wt.responseType="arraybuffer",wt.overrideMimeType&&wt.overrideMimeType("text/plain; charset=x-user-defined"),wt.send(null),!(200<=wt.status&&300>wt.status||wt.status===304))throw Error("Couldn't load "+u+". Status: "+wt.status);pn=wt.response!==void 0?new Uint8Array(wt.response||[]):$r(wt.responseText||"",!0),Tt[tr]=pn}if(typeof An.I[tr]>"u")throw Error("doXHR failed!");return An.I[tr]}),(Pe||!tn)&&(Je=tn=1,Je=tn=this.sa(0).length,br("LazyFiles on gzip forces download of the whole file when length is accessed")),this.za=tn,this.ya=Je,this.ga=!0},typeof XMLHttpRequest<"u"){if(!re)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var Le=new G;Object.defineProperties(Le,{length:{get:function(){return this.ga||this.ma(),this.za}},chunkSize:{get:function(){return this.ga||this.ma(),this.ya}}});var nn=void 0}else nn=u,Le=void 0;var Fe=er(t,s,p,T);Le?Fe.m=Le:nn&&(Fe.m=null,Fe.url=nn),Object.defineProperties(Fe,{o:{get:function(){return this.m.length}}});var De={};return Object.keys(Fe.l).forEach(Pe=>{var tn=Fe.l[Pe];De[Pe]=function(){return yr(Fe),tn.apply(null,arguments)}}),De.read=(Pe,tn,H,qe,Je)=>(yr(Fe),ee(Pe,tn,H,qe,Je)),De.S=(Pe,tn,H)=>{yr(Fe);var qe=as();if(!qe)throw new S.g(48);return ee(Pe,Tn,qe,tn,H),{Ra:qe,Aa:!0}},Fe.l=De,Fe},Ya(){je("FS.absolutePath has been removed; use PATH_FS.resolve instead")},eb(){je("FS.createFolder has been removed; use FS.mkdir instead")},gb(){je("FS.createLink has been removed; use FS.symlink instead")},mb(){je("FS.joinPath has been removed; use PATH.join instead")},pb(){je("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},vb(){je("FS.standardizePath has been removed; use PATH.normalize instead")}},ht=t=>(_e(typeof t=="number",`UTF8ToString expects a number (got ${typeof t})`),t?Xn(bt,t):"");function Ir(t,s){if(s.charAt(0)==="/")return s;if(t=t===-100?S.cwd():ct(t).path,s.length==0)throw new S.g(44);return on(t+"/"+s)}var fr=void 0;function Ut(){_e(fr!=null);var t=z[+fr>>2];return fr+=4,t}var pr=(t,s,u)=>(_e(typeof u=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Ct(t,bt,s,u)),Fr=t=>t%4===0&&(t%100!==0||t%400===0),Hr=[0,31,60,91,121,152,182,213,244,274,305,335],kr=[0,31,59,90,120,151,181,212,243,273,304,334],In=t=>{var s=Vt(t)+1,u=vt(s);return u&&pr(t,u,s),u},Ot={},wr=()=>{if(!mr){var t={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:B||"./this.program"},s;for(s in Ot)Ot[s]===void 0?delete t[s]:t[s]=Ot[s];var u=[];for(s in t)u.push(`${s}=${t[s]}`);mr=u}return mr},mr,nr=[31,29,31,30,31,30,31,31,30,31,30,31],lt=[31,28,31,30,31,30,31,31,30,31,30,31],Nt=(t,s)=>{_e(0<=t.length,"writeArrayToMemory array must have a length (should be an array or typed array)"),Tn.set(t,s)},xr=[],Bt,Lr=t=>{var s=xr[t];return s||(t>=xr.length&&(xr.length=t+1),xr[t]=s=Bt.get(t)),_e(Bt.get(t)==s,"JavaScript-side Wasm function table mirror is out of date!"),s},d=t=>{var s=c["_"+t];return _e(s,"Cannot call unknown function "+t+", make sure it is exported"),s},y,R=[];function ie(t,s,u,p){t||(t=this),this.parent=t,this.s=t.s,this.A=null,this.id=S.Na++,this.name=s,this.mode=u,this.h={},this.l={},this.rdev=p}Object.defineProperties(ie.prototype,{read:{get:function(){return(this.mode&365)===365},set:function(t){t?this.mode|=365:this.mode&=-366}},write:{get:function(){return(this.mode&146)===146},set:function(t){t?this.mode|=146:this.mode&=-147}},Ma:{get:function(){return Pr(this.mode)}},La:{get:function(){return(this.mode&61440)===8192}}}),S.wa=ie,S.ib=(t,s,u,p,T,G,ee,Le,nn,Fe)=>{function De(H){function qe(Je){if(Fe&&Fe(),!Le){var An=t,tr=s;if(An&&(An=typeof An=="string"?An:ka(An),tr=s?on(An+"/"+s):An),An=hs(p,T),tr=S.create(tr,An),Je){if(typeof Je=="string"){for(var pn=Array(Je.length),Gn=0,Tt=Je.length;Gn<Tt;++Gn)pn[Gn]=Je.charCodeAt(Gn);Je=pn}S.chmod(tr,An|146),pn=S.open(tr,577),S.write(pn,Je,0,Je.length,0,nn),S.close(pn),S.chmod(tr,An)}}G&&G(),Ze(tn)}ao(H,Pe,qe,()=>{ee&&ee(),Ze(tn)})||qe(H)}var Pe=s?Rn(on(t+"/"+s)):t,tn=Un(`cp ${Pe}`);We(tn),typeof u=="string"?ms(u,H=>De(H),ee):De(u)},_r(),S.F=Array(4096),S.s(Mn,{},"/"),S.mkdir("/tmp"),S.mkdir("/home"),S.mkdir("/home/web_user"),(function(){S.mkdir("/dev"),Ha(S.M(1,3),{read:()=>0,write:(p,T,G,ee)=>ee}),ot("/dev/null",S.M(1,3)),or(S.M(5,0),ca),or(S.M(6,0),rs),ot("/dev/tty",S.M(5,0)),ot("/dev/tty1",S.M(6,0));var t=new Uint8Array(1024),s=0,u=()=>(s===0&&(s=qt(t).byteLength),t[--s]);S.L("/dev","random",u),S.L("/dev","urandom",u),S.mkdir("/dev/shm"),S.mkdir("/dev/shm/tmp")})(),(function(){S.mkdir("/proc");var t=S.mkdir("/proc/self");S.mkdir("/proc/self/fd"),S.s({s(){var s=S.createNode(t,"fd",16895,73);return s.h={lookup(u,p){var T=ct(+p);return u={parent:null,s:{ua:"fake"},h:{readlink:()=>T.path}},u.parent=u}},s}},{},"/proc/self/fd")})(),S.Fa={MEMFS:Mn};var me={__syscall_dup3:function(t,s,u){try{var p=ct(t);if(_e(!u),p.fd===s)return-28;var T=S.qa(s);return T&&S.close(T),lr(p,s).fd}catch(G){if(typeof S>"u"||G.name!=="ErrnoError")throw G;return-G.u}},__syscall_fcntl64:function(t,s,u){fr=u;try{var p=ct(t);switch(s){case 0:var T=Ut();if(0>T)return-28;for(;S.streams[T];)T++;return lr(p,T).fd;case 1:case 2:return 0;case 3:return p.flags;case 4:return T=Ut(),p.flags|=T,0;case 5:return T=Ut(),et[T+0>>1]=2,0;case 6:case 7:return 0;case 16:case 8:return-28;case 9:return z[Ve()>>2]=28,-1;default:return-28}}catch(G){if(typeof S>"u"||G.name!=="ErrnoError")throw G;return-G.u}},__syscall_ioctl:function(t,s,u){fr=u;try{var p=ct(t);switch(s){case 21509:return p.tty?0:-59;case 21505:if(!p.tty)return-59;if(p.tty.K.Ia){t=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var T=Ut();z[T>>2]=25856,z[T+4>>2]=5,z[T+8>>2]=191,z[T+12>>2]=35387;for(var G=0;32>G;G++)Tn[T+G+17>>0]=t[G]||0}return 0;case 21510:case 21511:case 21512:return p.tty?0:-59;case 21506:case 21507:case 21508:if(!p.tty)return-59;if(p.tty.K.Ja)for(T=Ut(),t=[],G=0;32>G;G++)t.push(Tn[T+G+17>>0]);return 0;case 21519:return p.tty?(T=Ut(),z[T>>2]=0):-59;case 21520:return p.tty?-28:-59;case 21531:return T=Ut(),S.fa(p,s,T);case 21523:return p.tty?(p.tty.K.Ka&&(G=[24,80],T=Ut(),et[T>>1]=G[0],et[T+2>>1]=G[1]),0):-59;case 21524:return p.tty?0:-59;case 21515:return p.tty?0:-59;default:return-28}}catch(ee){if(typeof S>"u"||ee.name!=="ErrnoError")throw ee;return-ee.u}},__syscall_openat:function(t,s,u,p){fr=p;try{s=ht(s),s=Ir(t,s);var T=p?Ut():0;return S.open(s,u,T).fd}catch(G){if(typeof S>"u"||G.name!=="ErrnoError")throw G;return-G.u}},__syscall_readlinkat:function(t,s,u,p){try{if(s=ht(s),s=Ir(t,s),0>=p)return-28;var T=S.readlink(s),G=Math.min(p,Vt(T)),ee=Tn[u+G];return pr(T,u,p+1),Tn[u+G]=ee,G}catch(Le){if(typeof S>"u"||Le.name!=="ErrnoError")throw Le;return-Le.u}},__syscall_renameat:function(t,s,u,p){try{return s=ht(s),p=ht(p),s=Ir(t,s),p=Ir(u,p),S.rename(s,p),0}catch(T){if(typeof S>"u"||T.name!=="ErrnoError")throw T;return-T.u}},__syscall_rmdir:function(t){try{return t=ht(t),S.rmdir(t),0}catch(s){if(typeof S>"u"||s.name!=="ErrnoError")throw s;return-s.u}},__syscall_unlinkat:function(t,s,u){try{return s=ht(s),s=Ir(t,s),u===0?S.unlink(s):u===512?S.rmdir(s):je("Invalid flags passed to unlinkat"),0}catch(p){if(typeof S>"u"||p.name!=="ErrnoError")throw p;return-p.u}},_emscripten_get_now_is_monotonic:()=>1,_emscripten_throw_longjmp:()=>{throw 1/0},_gmtime_js:function(t,s){t=-9007199254740992>t||9007199254740992<t?NaN:Number(t),t=new Date(1e3*t),z[s>>2]=t.getUTCSeconds(),z[s+4>>2]=t.getUTCMinutes(),z[s+8>>2]=t.getUTCHours(),z[s+12>>2]=t.getUTCDate(),z[s+16>>2]=t.getUTCMonth(),z[s+20>>2]=t.getUTCFullYear()-1900,z[s+24>>2]=t.getUTCDay(),z[s+28>>2]=(t.getTime()-Date.UTC(t.getUTCFullYear(),0,1,0,0,0,0))/864e5|0},_localtime_js:function(t,s){t=-9007199254740992>t||9007199254740992<t?NaN:Number(t),t=new Date(1e3*t),z[s>>2]=t.getSeconds(),z[s+4>>2]=t.getMinutes(),z[s+8>>2]=t.getHours(),z[s+12>>2]=t.getDate(),z[s+16>>2]=t.getMonth(),z[s+20>>2]=t.getFullYear()-1900,z[s+24>>2]=t.getDay(),z[s+28>>2]=(Fr(t.getFullYear())?Hr:kr)[t.getMonth()]+t.getDate()-1|0,z[s+36>>2]=-(60*t.getTimezoneOffset());var u=new Date(t.getFullYear(),6,1).getTimezoneOffset(),p=new Date(t.getFullYear(),0,1).getTimezoneOffset();z[s+32>>2]=(u!=p&&t.getTimezoneOffset()==Math.min(p,u))|0},_mktime_js:function(t){var s=new Date(z[t+20>>2]+1900,z[t+16>>2],z[t+12>>2],z[t+8>>2],z[t+4>>2],z[t>>2],0),u=z[t+32>>2],p=s.getTimezoneOffset(),T=new Date(s.getFullYear(),6,1).getTimezoneOffset(),G=new Date(s.getFullYear(),0,1).getTimezoneOffset(),ee=Math.min(G,T);return 0>u?z[t+32>>2]=+(T!=G&&ee==p):0<u!=(ee==p)&&(T=Math.max(G,T),s.setTime(s.getTime()+6e4*((0<u?ee:T)-p))),z[t+24>>2]=s.getDay(),z[t+28>>2]=(Fr(s.getFullYear())?Hr:kr)[s.getMonth()]+s.getDate()-1|0,z[t>>2]=s.getSeconds(),z[t+4>>2]=s.getMinutes(),z[t+8>>2]=s.getHours(),z[t+12>>2]=s.getDate(),z[t+16>>2]=s.getMonth(),z[t+20>>2]=s.getYear(),t=s.getTime(),isNaN(t)?(z[Ve()>>2]=61,t=-1):t/=1e3,BigInt(t)},_tzset_js:(t,s,u)=>{function p(nn){return(nn=nn.toTimeString().match(/\(([A-Za-z ]+)\)$/))?nn[1]:"GMT"}var T=new Date().getFullYear(),G=new Date(T,0,1),ee=new Date(T,6,1);T=G.getTimezoneOffset();var Le=ee.getTimezoneOffset();we[t>>2]=60*Math.max(T,Le),z[s>>2]=+(T!=Le),t=p(G),s=p(ee),t=In(t),s=In(s),Le<T?(we[u>>2]=t,we[u+4>>2]=s):(we[u>>2]=s,we[u+4>>2]=t)},abort:()=>{je("native code called abort()")},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_resize_heap:t=>{var s=bt.length;if(t>>>=0,_e(t>s),2147483648<t)return _t(`Cannot enlarge memory, requested ${t} bytes, but the limit is ${2147483648} bytes!`),!1;for(var u=1;4>=u;u*=2){var p=s*(1+.2/u);p=Math.min(p,t+100663296);var T=Math;p=Math.max(t,p),T=T.min.call(T,2147483648,p+(65536-p%65536)%65536);e:{p=T;var G=ge.buffer,ee=(p-G.byteLength+65535)/65536;try{ge.grow(ee),It();var Le=1;break e}catch(nn){_t(`growMemory: Attempted to grow heap from ${G.byteLength} bytes to ${p} bytes, but got error: ${nn}`)}Le=void 0}if(Le)return!0}return _t(`Failed to grow the heap from ${s} bytes to ${T} bytes, not enough memory!`),!1},environ_get:(t,s)=>{var u=0;return wr().forEach((p,T)=>{var G=s+u;for(T=we[t+4*T>>2]=G,G=0;G<p.length;++G)_e(p.charCodeAt(G)===(p.charCodeAt(G)&255)),Tn[T++>>0]=p.charCodeAt(G);Tn[T>>0]=0,u+=p.length+1}),0},environ_sizes_get:(t,s)=>{var u=wr();we[t>>2]=u.length;var p=0;return u.forEach(T=>p+=T.length+1),we[s>>2]=p,0},exit:t=>{Wt(),Re=!0,Te(t,new at(t))},fd_close:function(t){try{var s=ct(t);return S.close(s),0}catch(u){if(typeof S>"u"||u.name!=="ErrnoError")throw u;return u.u}},fd_read:function(t,s,u,p){try{e:{var T=ct(t);t=s;for(var G,ee=s=0;ee<u;ee++){var Le=we[t>>2],nn=we[t+4>>2];t+=8;var Fe=S.read(T,Tn,Le,nn,G);if(0>Fe){var De=-1;break e}if(s+=Fe,Fe<nn)break;typeof G<"u"&&(G+=Fe)}De=s}return we[p>>2]=De,0}catch(Pe){if(typeof S>"u"||Pe.name!=="ErrnoError")throw Pe;return Pe.u}},fd_seek:function(t,s,u,p){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s);try{if(isNaN(s))return 61;var T=ct(t);return S.D(T,s,u),ft[p>>3]=BigInt(T.position),T.ea&&s===0&&u===0&&(T.ea=null),0}catch(G){if(typeof S>"u"||G.name!=="ErrnoError")throw G;return G.u}},fd_write:function(t,s,u,p){try{e:{var T=ct(t);t=s;for(var G,ee=s=0;ee<u;ee++){var Le=we[t>>2],nn=we[t+4>>2];t+=8;var Fe=S.write(T,Tn,Le,nn,G);if(0>Fe){var De=-1;break e}s+=Fe,typeof G<"u"&&(G+=Fe)}De=s}return we[p>>2]=De,0}catch(Pe){if(typeof S>"u"||Pe.name!=="ErrnoError")throw Pe;return Pe.u}},invoke_vii:it,strftime:(t,s,u,p)=>{function T(H,qe,Je){for(H=typeof H=="number"?H.toString():H||"";H.length<qe;)H=Je[0]+H;return H}function G(H,qe){return T(H,qe,"0")}function ee(H,qe){function Je(tr){return 0>tr?-1:0<tr?1:0}var An;return(An=Je(H.getFullYear()-qe.getFullYear()))===0&&(An=Je(H.getMonth()-qe.getMonth()))===0&&(An=Je(H.getDate()-qe.getDate())),An}function Le(H){switch(H.getDay()){case 0:return new Date(H.getFullYear()-1,11,29);case 1:return H;case 2:return new Date(H.getFullYear(),0,3);case 3:return new Date(H.getFullYear(),0,2);case 4:return new Date(H.getFullYear(),0,1);case 5:return new Date(H.getFullYear()-1,11,31);case 6:return new Date(H.getFullYear()-1,11,30)}}function nn(H){var qe=H.O;for(H=new Date(new Date(H.P+1900,0,1).getTime());0<qe;){var Je=H.getMonth(),An=(Fr(H.getFullYear())?nr:lt)[Je];if(qe>An-H.getDate())qe-=An-H.getDate()+1,H.setDate(1),11>Je?H.setMonth(Je+1):(H.setMonth(0),H.setFullYear(H.getFullYear()+1));else{H.setDate(H.getDate()+qe);break}}return Je=new Date(H.getFullYear()+1,0,4),qe=Le(new Date(H.getFullYear(),0,4)),Je=Le(Je),0>=ee(qe,H)?0>=ee(Je,H)?H.getFullYear()+1:H.getFullYear():H.getFullYear()-1}var Fe=we[p+40>>2];p={Va:z[p>>2],Ua:z[p+4>>2],$:z[p+8>>2],la:z[p+12>>2],aa:z[p+16>>2],P:z[p+20>>2],H:z[p+24>>2],O:z[p+28>>2],wb:z[p+32>>2],Ta:z[p+36>>2],Wa:Fe?ht(Fe):""},u=ht(u),Fe={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var De in Fe)u=u.replace(new RegExp(De,"g"),Fe[De]);var Pe="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),tn="January February March April May June July August September October November December".split(" ");Fe={"%a":H=>Pe[H.H].substring(0,3),"%A":H=>Pe[H.H],"%b":H=>tn[H.aa].substring(0,3),"%B":H=>tn[H.aa],"%C":H=>G((H.P+1900)/100|0,2),"%d":H=>G(H.la,2),"%e":H=>T(H.la,2," "),"%g":H=>nn(H).toString().substring(2),"%G":H=>nn(H),"%H":H=>G(H.$,2),"%I":H=>(H=H.$,H==0?H=12:12<H&&(H-=12),G(H,2)),"%j":H=>{for(var qe=0,Je=0;Je<=H.aa-1;qe+=(Fr(H.P+1900)?nr:lt)[Je++]);return G(H.la+qe,3)},"%m":H=>G(H.aa+1,2),"%M":H=>G(H.Ua,2),"%n":()=>`
`,"%p":H=>0<=H.$&&12>H.$?"AM":"PM","%S":H=>G(H.Va,2),"%t":()=>"	","%u":H=>H.H||7,"%U":H=>G(Math.floor((H.O+7-H.H)/7),2),"%V":H=>{var qe=Math.floor((H.O+7-(H.H+6)%7)/7);if(2>=(H.H+371-H.O-2)%7&&qe++,qe)qe==53&&(Je=(H.H+371-H.O)%7,Je==4||Je==3&&Fr(H.P)||(qe=1));else{qe=52;var Je=(H.H+7-H.O-1)%7;(Je==4||Je==5&&Fr(H.P%400-1))&&qe++}return G(qe,2)},"%w":H=>H.H,"%W":H=>G(Math.floor((H.O+7-(H.H+6)%7)/7),2),"%y":H=>(H.P+1900).toString().substring(2),"%Y":H=>H.P+1900,"%z":H=>{H=H.Ta;var qe=0<=H;return H=Math.abs(H)/60,(qe?"+":"-")+("0000"+(H/60*100+H%60)).slice(-4)},"%Z":H=>H.Wa,"%%":()=>"%"},u=u.replace(/%%/g,"\0\0");for(De in Fe)u.includes(De)&&(u=u.replace(new RegExp(De,"g"),Fe[De](p)));return u=u.replace(/\0\0/g,"%"),De=$r(u,!1),De.length>s?0:(Nt(De,t),De.length-1)},system:t=>{if(pe){if(!t)return 1;if(t=ht(t),!t.length)return 0;t=Vn("child_process").ub(t,[],{tb:!0,stdio:"inherit"});var s=(u,p)=>u<<8|p;return t.status===null?s(0,(u=>{switch(u){case"SIGHUP":return 1;case"SIGQUIT":return 3;case"SIGFPE":return 8;case"SIGKILL":return 9;case"SIGALRM":return 14;case"SIGTERM":return 15}return 2})(t.signal)):t.status<<8|0}return t?(z[Ve()>>2]=52,-1):0}},Me=(function(){var t={env:me,wasi_snapshot_preview1:me};We("wasm-instantiate");var s=c;return Et(t,function(u){_e(c===s,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),s=null,Me=u.instance.exports,ge=Me.memory,_e(ge,"memory not found in wasm exports"),It(),Bt=Me.__indirect_function_table,_e(Bt,"table not found in wasm exports"),Ee.unshift(Me.__wasm_call_ctors),Ze("wasm-instantiate")}).catch(N),{}})();c._lua_checkstack=F("lua_checkstack"),c._lua_xmove=F("lua_xmove"),c._lua_atpanic=F("lua_atpanic"),c._lua_version=F("lua_version"),c._lua_absindex=F("lua_absindex"),c._lua_gettop=F("lua_gettop"),c._lua_settop=F("lua_settop"),c._lua_closeslot=F("lua_closeslot"),c._lua_rotate=F("lua_rotate"),c._lua_copy=F("lua_copy"),c._lua_pushvalue=F("lua_pushvalue"),c._lua_type=F("lua_type"),c._lua_typename=F("lua_typename"),c._lua_iscfunction=F("lua_iscfunction"),c._lua_isinteger=F("lua_isinteger"),c._lua_isnumber=F("lua_isnumber"),c._lua_isstring=F("lua_isstring"),c._lua_isuserdata=F("lua_isuserdata"),c._lua_rawequal=F("lua_rawequal"),c._lua_arith=F("lua_arith"),c._lua_compare=F("lua_compare"),c._lua_stringtonumber=F("lua_stringtonumber"),c._lua_tonumberx=F("lua_tonumberx"),c._lua_tointegerx=F("lua_tointegerx"),c._lua_toboolean=F("lua_toboolean"),c._lua_tolstring=F("lua_tolstring"),c._lua_rawlen=F("lua_rawlen"),c._lua_tocfunction=F("lua_tocfunction"),c._lua_touserdata=F("lua_touserdata"),c._lua_tothread=F("lua_tothread"),c._lua_topointer=F("lua_topointer"),c._lua_pushnil=F("lua_pushnil"),c._lua_pushnumber=F("lua_pushnumber"),c._lua_pushinteger=F("lua_pushinteger"),c._lua_pushlstring=F("lua_pushlstring"),c._lua_pushstring=F("lua_pushstring"),c._lua_pushcclosure=F("lua_pushcclosure"),c._lua_pushboolean=F("lua_pushboolean"),c._lua_pushlightuserdata=F("lua_pushlightuserdata"),c._lua_pushthread=F("lua_pushthread"),c._lua_getglobal=F("lua_getglobal"),c._lua_gettable=F("lua_gettable"),c._lua_getfield=F("lua_getfield"),c._lua_geti=F("lua_geti"),c._lua_rawget=F("lua_rawget"),c._lua_rawgeti=F("lua_rawgeti"),c._lua_rawgetp=F("lua_rawgetp"),c._lua_createtable=F("lua_createtable"),c._lua_getmetatable=F("lua_getmetatable"),c._lua_getiuservalue=F("lua_getiuservalue"),c._lua_setglobal=F("lua_setglobal"),c._lua_settable=F("lua_settable"),c._lua_setfield=F("lua_setfield"),c._lua_seti=F("lua_seti"),c._lua_rawset=F("lua_rawset"),c._lua_rawsetp=F("lua_rawsetp"),c._lua_rawseti=F("lua_rawseti"),c._lua_setmetatable=F("lua_setmetatable"),c._lua_setiuservalue=F("lua_setiuservalue"),c._lua_callk=F("lua_callk"),c._lua_pcallk=F("lua_pcallk"),c._lua_load=F("lua_load"),c._lua_dump=F("lua_dump"),c._lua_status=F("lua_status"),c._lua_error=F("lua_error"),c._lua_next=F("lua_next"),c._lua_toclose=F("lua_toclose"),c._lua_concat=F("lua_concat"),c._lua_len=F("lua_len"),c._lua_getallocf=F("lua_getallocf"),c._lua_setallocf=F("lua_setallocf"),c._lua_setwarnf=F("lua_setwarnf"),c._lua_warning=F("lua_warning"),c._lua_newuserdatauv=F("lua_newuserdatauv"),c._lua_getupvalue=F("lua_getupvalue"),c._lua_setupvalue=F("lua_setupvalue"),c._lua_upvalueid=F("lua_upvalueid"),c._lua_upvaluejoin=F("lua_upvaluejoin"),c._luaL_traceback=F("luaL_traceback"),c._lua_getstack=F("lua_getstack"),c._lua_getinfo=F("lua_getinfo"),c._luaL_buffinit=F("luaL_buffinit"),c._luaL_addstring=F("luaL_addstring"),c._luaL_prepbuffsize=F("luaL_prepbuffsize"),c._luaL_addvalue=F("luaL_addvalue"),c._luaL_pushresult=F("luaL_pushresult"),c._luaL_argerror=F("luaL_argerror"),c._luaL_typeerror=F("luaL_typeerror"),c._luaL_getmetafield=F("luaL_getmetafield"),c._luaL_where=F("luaL_where"),c._luaL_fileresult=F("luaL_fileresult");var Ve=F("__errno_location");c._luaL_execresult=F("luaL_execresult"),c._luaL_newmetatable=F("luaL_newmetatable"),c._luaL_setmetatable=F("luaL_setmetatable"),c._luaL_testudata=F("luaL_testudata"),c._luaL_checkudata=F("luaL_checkudata"),c._luaL_optlstring=F("luaL_optlstring"),c._luaL_checklstring=F("luaL_checklstring"),c._luaL_checkstack=F("luaL_checkstack"),c._luaL_checktype=F("luaL_checktype"),c._luaL_checkany=F("luaL_checkany"),c._luaL_checknumber=F("luaL_checknumber"),c._luaL_optnumber=F("luaL_optnumber"),c._luaL_checkinteger=F("luaL_checkinteger"),c._luaL_optinteger=F("luaL_optinteger"),c._luaL_setfuncs=F("luaL_setfuncs"),c._luaL_addlstring=F("luaL_addlstring"),c._luaL_pushresultsize=F("luaL_pushresultsize"),c._luaL_buffinitsize=F("luaL_buffinitsize"),c._luaL_ref=F("luaL_ref"),c._luaL_unref=F("luaL_unref"),c._luaL_loadfilex=F("luaL_loadfilex"),c._luaL_loadbufferx=F("luaL_loadbufferx"),c._luaL_loadstring=F("luaL_loadstring"),c._luaL_callmeta=F("luaL_callmeta"),c._luaL_len=F("luaL_len"),c._luaL_tolstring=F("luaL_tolstring"),c._luaL_getsubtable=F("luaL_getsubtable"),c._luaL_requiref=F("luaL_requiref"),c._luaL_addgsub=F("luaL_addgsub"),c._luaL_gsub=F("luaL_gsub"),c._luaL_newstate=F("luaL_newstate"),c._lua_newstate=F("lua_newstate"),c._free=F("free"),c._realloc=F("realloc");var xn=c._fflush=F("fflush");c._luaL_checkversion_=F("luaL_checkversion_"),c._luaopen_base=F("luaopen_base"),c._luaopen_coroutine=F("luaopen_coroutine"),c._lua_newthread=F("lua_newthread"),c._lua_yieldk=F("lua_yieldk"),c._lua_isyieldable=F("lua_isyieldable"),c._lua_resetthread=F("lua_resetthread"),c._lua_resume=F("lua_resume"),c._luaopen_debug=F("luaopen_debug"),c._lua_gethookmask=F("lua_gethookmask"),c._lua_gethook=F("lua_gethook"),c._lua_gethookcount=F("lua_gethookcount"),c._lua_getlocal=F("lua_getlocal"),c._lua_sethook=F("lua_sethook"),c._lua_setlocal=F("lua_setlocal"),c._lua_setcstacklimit=F("lua_setcstacklimit");var vt=c._malloc=F("malloc");c._luaL_openlibs=F("luaL_openlibs"),c._luaopen_package=F("luaopen_package"),c._luaopen_table=F("luaopen_table"),c._luaopen_io=F("luaopen_io"),c._luaopen_os=F("luaopen_os"),c._luaopen_string=F("luaopen_string"),c._luaopen_math=F("luaopen_math"),c._luaopen_utf8=F("luaopen_utf8"),c._lua_close=F("lua_close");var jn=F("setThrew"),hr=()=>(hr=Me.emscripten_stack_init)(),jr=()=>(jr=Me.emscripten_stack_get_end)(),ir=F("stackSave"),vr=F("stackRestore"),Cn=F("stackAlloc");function it(t,s,u){var p=ir();try{Lr(t)(s,u)}catch(T){if(vr(p),T!==T+0)throw T;jn(1,0)}}c.ENV=Ot,c.ccall=(t,s,u,p)=>{var T={string:Fe=>{var De=0;if(Fe!=null&&Fe!==0){De=Vt(Fe)+1;var Pe=Cn(De);pr(Fe,Pe,De),De=Pe}return De},array:Fe=>{var De=Cn(Fe.length);return Nt(Fe,De),De}};t=d(t);var G=[],ee=0;if(_e(s!=="array",'Return type should not be "array".'),p)for(var Le=0;Le<p.length;Le++){var nn=T[u[Le]];nn?(ee===0&&(ee=ir()),G[Le]=nn(p[Le])):G[Le]=p[Le]}return u=t.apply(null,G),u=(function(Fe){return ee!==0&&vr(ee),s==="string"?ht(Fe):s==="boolean"?!!Fe:Fe})(u)},c.addFunction=(t,s)=>{if(_e(typeof t<"u"),!y){y=new WeakMap;var u=Bt.length;if(y)for(var p=0;p<0+u;p++){var T=Lr(p);T&&y.set(T,p)}}if(u=y.get(t)||0)return u;if(R.length)u=R.pop();else{try{Bt.grow(1)}catch(Le){throw Le instanceof RangeError?"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.":Le}u=Bt.length-1}try{p=u,Bt.set(p,t),xr[p]=Bt.get(p)}catch(Le){if(!(Le instanceof TypeError))throw Le;if(_e(typeof s<"u","Missing signature argument to addFunction: "+t),typeof WebAssembly.Function=="function"){p=WebAssembly.Function,T={i:"i32",j:"i64",f:"f32",d:"f64",e:"externref",p:"i32"};for(var G={parameters:[],results:s[0]=="v"?[]:[T[s[0]]]},ee=1;ee<s.length;++ee)_e(s[ee]in T,"invalid signature char: "+s[ee]),G.parameters.push(T[s[ee]]);s=new p(G,t)}else{for(p=[1],T=s.slice(0,1),s=s.slice(1),G={i:127,p:127,j:126,f:125,d:124,e:111},p.push(96),ee=s.length,_e(16384>ee),128>ee?p.push(ee):p.push(ee%128|128,ee>>7),ee=0;ee<s.length;++ee)_e(s[ee]in G,"invalid signature char: "+s[ee]),p.push(G[s[ee]]);T=="v"?p.push(0):p.push(1,G[T]),s=[0,97,115,109,1,0,0,0,1],T=p.length,_e(16384>T),128>T?s.push(T):s.push(T%128|128,T>>7),s.push.apply(s,p),s.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),s=new WebAssembly.Module(new Uint8Array(s)),s=new WebAssembly.Instance(s,{e:{f:t}}).exports.f}p=u,Bt.set(p,s),xr[p]=Bt.get(p)}return y.set(t,u),u},c.removeFunction=t=>{y.delete(Lr(t)),Bt.set(t,null),xr[t]=Bt.get(t),R.push(t)},c.setValue=function(t,s,u="i8"){switch(u.endsWith("*")&&(u="*"),u){case"i1":Tn[t>>0]=s;break;case"i8":Tn[t>>0]=s;break;case"i16":et[t>>1]=s;break;case"i32":z[t>>2]=s;break;case"i64":ft[t>>3]=BigInt(s);break;case"float":$n[t>>2]=s;break;case"double":sr[t>>3]=s;break;case"*":we[t>>2]=s;break;default:je(`invalid type for setValue: ${u}`)}},c.getValue=function(t,s="i8"){switch(s.endsWith("*")&&(s="*"),s){case"i1":return Tn[t>>0];case"i8":return Tn[t>>0];case"i16":return et[t>>1];case"i32":return z[t>>2];case"i64":return ft[t>>3];case"float":return $n[t>>2];case"double":return sr[t>>3];case"*":return we[t>>2];default:je(`invalid type for getValue: ${s}`)}},c.stringToUTF8=pr,c.lengthBytesUTF8=Vt,c.stringToNewUTF8=In,c.FS=S,"writeI53ToI64 writeI53ToI64Clamped writeI53ToI64Signaling writeI53ToU64Clamped writeI53ToU64Signaling readI53FromI64 readI53FromU64 convertI32PairToI53 convertI32PairToI53Checked convertU32PairToI53 inetPton4 inetNtop4 inetPton6 inetNtop6 readSockaddr writeSockaddr getHostByName getCallstack emscriptenLog convertPCtoSourceLocation readEmAsmArgs jstoi_q jstoi_s listenOnce autoResumeAudioContext getDynCaller dynCall handleException runtimeKeepalivePush runtimeKeepalivePop callUserCallback maybeExit asmjsMangle handleAllocatorInit HandleAllocator getNativeTypeSize STACK_SIZE STACK_ALIGN POINTER_SIZE ASSERTIONS cwrap reallyNegative unSign strLen reSign formatString intArrayToString AsciiToString UTF16ToString stringToUTF16 lengthBytesUTF16 UTF32ToString stringToUTF32 lengthBytesUTF32 registerKeyEventCallback maybeCStringToJsString findEventTarget findCanvasEventTarget getBoundingClientRect fillMouseEventData registerMouseEventCallback registerWheelEventCallback registerUiEventCallback registerFocusEventCallback fillDeviceOrientationEventData registerDeviceOrientationEventCallback fillDeviceMotionEventData registerDeviceMotionEventCallback screenOrientation fillOrientationChangeEventData registerOrientationChangeEventCallback fillFullscreenChangeEventData registerFullscreenChangeEventCallback JSEvents_requestFullscreen JSEvents_resizeCanvasForFullscreen registerRestoreOldStyle hideEverythingExceptGivenElement restoreHiddenElements setLetterbox softFullscreenResizeWebGLRenderTarget doRequestFullscreen fillPointerlockChangeEventData registerPointerlockChangeEventCallback registerPointerlockErrorEventCallback requestPointerLock fillVisibilityChangeEventData registerVisibilityChangeEventCallback registerTouchEventCallback fillGamepadEventData registerGamepadEventCallback registerBeforeUnloadEventCallback fillBatteryEventData battery registerBatteryEventCallback setCanvasElementSize getCanvasElementSize jsStackTrace stackTrace checkWasiClock wasiRightsToMuslOFlags wasiOFlagsToMuslOFlags createDyncallWrapper safeSetTimeout setImmediateWrapped clearImmediateWrapped polyfillSetImmediate getPromise makePromise idsToPromises makePromiseCallback setMainLoop getSocketFromFD getSocketAddress FS_unlink FS_mkdirTree _setNetworkCallback".split(" ").forEach(function(t){typeof globalThis>"u"||Object.getOwnPropertyDescriptor(globalThis,t)||Object.defineProperty(globalThis,t,{configurable:!0,get(){var s=`\`${t}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,u=t;u.startsWith("_")||(u="$"+t),s+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${u}')`,Gt(t)&&(s+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),dn(s)}}),Yn(t)}),"run addOnPreRun addOnInit addOnPreMain addOnExit addOnPostRun addRunDependency removeRunDependency FS_createFolder FS_createPath FS_createLazyFile FS_createLink FS_createDevice FS_readFile out err callMain abort wasmMemory wasmExports stackAlloc stackSave stackRestore getTempRet0 setTempRet0 writeStackCookie checkStackCookie MAX_INT53 MIN_INT53 bigintToI53Checked ptrToString zeroMemory exitJS getHeapMax growMemory MONTH_DAYS_REGULAR MONTH_DAYS_LEAP MONTH_DAYS_REGULAR_CUMULATIVE MONTH_DAYS_LEAP_CUMULATIVE isLeapYear ydayFromDate arraySum addDays ERRNO_CODES ERRNO_MESSAGES setErrNo DNS Protocols Sockets initRandomFill randomFill timers warnOnce UNWIND_CACHE readEmAsmArgsArray getExecutableName keepRuntimeAlive asyncLoad alignMemory mmapAlloc wasmTable noExitRuntime getCFunc uleb128Encode sigToWasmTypes generateFuncType convertJsFunctionToWasm freeTableIndexes functionsInTableMap getEmptyTableSlot updateTableMap getFunctionAddress PATH PATH_FS UTF8Decoder UTF8ArrayToString UTF8ToString stringToUTF8Array intArrayFromString stringToAscii UTF16Decoder stringToUTF8OnStack writeArrayToMemory JSEvents specialHTMLTargets currentFullscreenStrategy restoreOldWindowedStyle demangle demangleAll ExitStatus getEnvStrings doReadv doWritev promiseMap Browser wget SYSCALLS preloadPlugins FS_createPreloadedFile FS_modeStringToFlags FS_getMode FS_stdin_getChar_buffer FS_stdin_getChar FS_createDataFile MEMFS TTY PIPEFS SOCKFS".split(" ").forEach(Yn);var Kt;sn=function t(){Kt||Xt(),Kt||(sn=t)};function Xt(){if(!(0<Ue)){hr();var t=jr();if(_e((t&3)==0),t==0&&(t+=4),we[t>>2]=34821223,we[t+4>>2]=2310721022,we[0]=1668509029,c.preRun)for(typeof c.preRun=="function"&&(c.preRun=[c.preRun]);c.preRun.length;)t=c.preRun.shift(),J.unshift(t);for(;0<J.length;)J.shift()(c);if(!(0<Ue)){if(!Kt&&(Kt=!0,c.calledRun=!0,!Re)){for(_e(!Oe),Oe=!0,cr(),c.noFSInit||S.R.Y||S.R(),S.ta=!1;0<Ee.length;)Ee.shift()(c);for(C(c),_e(!c._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),cr();0<Xe.length;)Xe.shift()(c)}cr()}}}function Wt(){var t=br,s=_t,u=!1;br=_t=()=>{u=!0};try{xn(0),["stdout","stderr"].forEach(function(p){(p=Yr("/dev/"+p))&&(p=zt[p.object.rdev])&&p.output&&p.output.length&&(u=!0)})}catch{}br=t,_t=s,u&&dn("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}return Xt(),i.ready})})();class Ae{static async initialize(i,c){const C=await un({locateFile:(N,P)=>i||P+N,preRun:N=>{typeof c=="object"&&Object.entries(c).forEach(([P,B])=>N.ENV[P]=B)}});return new Ae(C)}constructor(i){this.referenceTracker=new WeakMap,this.referenceMap=new Map,this.availableReferences=[],this.module=i,this.luaL_checkversion_=this.cwrap("luaL_checkversion_",null,["number","number","number"]),this.luaL_getmetafield=this.cwrap("luaL_getmetafield","number",["number","number","string"]),this.luaL_callmeta=this.cwrap("luaL_callmeta","number",["number","number","string"]),this.luaL_tolstring=this.cwrap("luaL_tolstring","string",["number","number","number"]),this.luaL_argerror=this.cwrap("luaL_argerror","number",["number","number","string"]),this.luaL_typeerror=this.cwrap("luaL_typeerror","number",["number","number","string"]),this.luaL_checklstring=this.cwrap("luaL_checklstring","string",["number","number","number"]),this.luaL_optlstring=this.cwrap("luaL_optlstring","string",["number","number","string","number"]),this.luaL_checknumber=this.cwrap("luaL_checknumber","number",["number","number"]),this.luaL_optnumber=this.cwrap("luaL_optnumber","number",["number","number","number"]),this.luaL_checkinteger=this.cwrap("luaL_checkinteger","number",["number","number"]),this.luaL_optinteger=this.cwrap("luaL_optinteger","number",["number","number","number"]),this.luaL_checkstack=this.cwrap("luaL_checkstack",null,["number","number","string"]),this.luaL_checktype=this.cwrap("luaL_checktype",null,["number","number","number"]),this.luaL_checkany=this.cwrap("luaL_checkany",null,["number","number"]),this.luaL_newmetatable=this.cwrap("luaL_newmetatable","number",["number","string"]),this.luaL_setmetatable=this.cwrap("luaL_setmetatable",null,["number","string"]),this.luaL_testudata=this.cwrap("luaL_testudata","number",["number","number","string"]),this.luaL_checkudata=this.cwrap("luaL_checkudata","number",["number","number","string"]),this.luaL_where=this.cwrap("luaL_where",null,["number","number"]),this.luaL_fileresult=this.cwrap("luaL_fileresult","number",["number","number","string"]),this.luaL_execresult=this.cwrap("luaL_execresult","number",["number","number"]),this.luaL_ref=this.cwrap("luaL_ref","number",["number","number"]),this.luaL_unref=this.cwrap("luaL_unref",null,["number","number","number"]),this.luaL_loadfilex=this.cwrap("luaL_loadfilex","number",["number","string","string"]),this.luaL_loadbufferx=this.cwrap("luaL_loadbufferx","number",["number","string|number","number","string|number","string"]),this.luaL_loadstring=this.cwrap("luaL_loadstring","number",["number","string"]),this.luaL_newstate=this.cwrap("luaL_newstate","number",[]),this.luaL_len=this.cwrap("luaL_len","number",["number","number"]),this.luaL_addgsub=this.cwrap("luaL_addgsub",null,["number","string","string","string"]),this.luaL_gsub=this.cwrap("luaL_gsub","string",["number","string","string","string"]),this.luaL_setfuncs=this.cwrap("luaL_setfuncs",null,["number","number","number"]),this.luaL_getsubtable=this.cwrap("luaL_getsubtable","number",["number","number","string"]),this.luaL_traceback=this.cwrap("luaL_traceback",null,["number","number","string","number"]),this.luaL_requiref=this.cwrap("luaL_requiref",null,["number","string","number","number"]),this.luaL_buffinit=this.cwrap("luaL_buffinit",null,["number","number"]),this.luaL_prepbuffsize=this.cwrap("luaL_prepbuffsize","string",["number","number"]),this.luaL_addlstring=this.cwrap("luaL_addlstring",null,["number","string","number"]),this.luaL_addstring=this.cwrap("luaL_addstring",null,["number","string"]),this.luaL_addvalue=this.cwrap("luaL_addvalue",null,["number"]),this.luaL_pushresult=this.cwrap("luaL_pushresult",null,["number"]),this.luaL_pushresultsize=this.cwrap("luaL_pushresultsize",null,["number","number"]),this.luaL_buffinitsize=this.cwrap("luaL_buffinitsize","string",["number","number","number"]),this.lua_newstate=this.cwrap("lua_newstate","number",["number","number"]),this.lua_close=this.cwrap("lua_close",null,["number"]),this.lua_newthread=this.cwrap("lua_newthread","number",["number"]),this.lua_resetthread=this.cwrap("lua_resetthread","number",["number"]),this.lua_atpanic=this.cwrap("lua_atpanic","number",["number","number"]),this.lua_version=this.cwrap("lua_version","number",["number"]),this.lua_absindex=this.cwrap("lua_absindex","number",["number","number"]),this.lua_gettop=this.cwrap("lua_gettop","number",["number"]),this.lua_settop=this.cwrap("lua_settop",null,["number","number"]),this.lua_pushvalue=this.cwrap("lua_pushvalue",null,["number","number"]),this.lua_rotate=this.cwrap("lua_rotate",null,["number","number","number"]),this.lua_copy=this.cwrap("lua_copy",null,["number","number","number"]),this.lua_checkstack=this.cwrap("lua_checkstack","number",["number","number"]),this.lua_xmove=this.cwrap("lua_xmove",null,["number","number","number"]),this.lua_isnumber=this.cwrap("lua_isnumber","number",["number","number"]),this.lua_isstring=this.cwrap("lua_isstring","number",["number","number"]),this.lua_iscfunction=this.cwrap("lua_iscfunction","number",["number","number"]),this.lua_isinteger=this.cwrap("lua_isinteger","number",["number","number"]),this.lua_isuserdata=this.cwrap("lua_isuserdata","number",["number","number"]),this.lua_type=this.cwrap("lua_type","number",["number","number"]),this.lua_typename=this.cwrap("lua_typename","string",["number","number"]),this.lua_tonumberx=this.cwrap("lua_tonumberx","number",["number","number","number"]),this.lua_tointegerx=this.cwrap("lua_tointegerx","number",["number","number","number"]),this.lua_toboolean=this.cwrap("lua_toboolean","number",["number","number"]),this.lua_tolstring=this.cwrap("lua_tolstring","string",["number","number","number"]),this.lua_rawlen=this.cwrap("lua_rawlen","number",["number","number"]),this.lua_tocfunction=this.cwrap("lua_tocfunction","number",["number","number"]),this.lua_touserdata=this.cwrap("lua_touserdata","number",["number","number"]),this.lua_tothread=this.cwrap("lua_tothread","number",["number","number"]),this.lua_topointer=this.cwrap("lua_topointer","number",["number","number"]),this.lua_arith=this.cwrap("lua_arith",null,["number","number"]),this.lua_rawequal=this.cwrap("lua_rawequal","number",["number","number","number"]),this.lua_compare=this.cwrap("lua_compare","number",["number","number","number","number"]),this.lua_pushnil=this.cwrap("lua_pushnil",null,["number"]),this.lua_pushnumber=this.cwrap("lua_pushnumber",null,["number","number"]),this.lua_pushinteger=this.cwrap("lua_pushinteger",null,["number","number"]),this.lua_pushlstring=this.cwrap("lua_pushlstring","string",["number","string|number","number"]),this.lua_pushstring=this.cwrap("lua_pushstring","string",["number","string|number"]),this.lua_pushcclosure=this.cwrap("lua_pushcclosure",null,["number","number","number"]),this.lua_pushboolean=this.cwrap("lua_pushboolean",null,["number","number"]),this.lua_pushlightuserdata=this.cwrap("lua_pushlightuserdata",null,["number","number"]),this.lua_pushthread=this.cwrap("lua_pushthread","number",["number"]),this.lua_getglobal=this.cwrap("lua_getglobal","number",["number","string"]),this.lua_gettable=this.cwrap("lua_gettable","number",["number","number"]),this.lua_getfield=this.cwrap("lua_getfield","number",["number","number","string"]),this.lua_geti=this.cwrap("lua_geti","number",["number","number","number"]),this.lua_rawget=this.cwrap("lua_rawget","number",["number","number"]),this.lua_rawgeti=this.cwrap("lua_rawgeti","number",["number","number","number"]),this.lua_rawgetp=this.cwrap("lua_rawgetp","number",["number","number","number"]),this.lua_createtable=this.cwrap("lua_createtable",null,["number","number","number"]),this.lua_newuserdatauv=this.cwrap("lua_newuserdatauv","number",["number","number","number"]),this.lua_getmetatable=this.cwrap("lua_getmetatable","number",["number","number"]),this.lua_getiuservalue=this.cwrap("lua_getiuservalue","number",["number","number","number"]),this.lua_setglobal=this.cwrap("lua_setglobal",null,["number","string"]),this.lua_settable=this.cwrap("lua_settable",null,["number","number"]),this.lua_setfield=this.cwrap("lua_setfield",null,["number","number","string"]),this.lua_seti=this.cwrap("lua_seti",null,["number","number","number"]),this.lua_rawset=this.cwrap("lua_rawset",null,["number","number"]),this.lua_rawseti=this.cwrap("lua_rawseti",null,["number","number","number"]),this.lua_rawsetp=this.cwrap("lua_rawsetp",null,["number","number","number"]),this.lua_setmetatable=this.cwrap("lua_setmetatable","number",["number","number"]),this.lua_setiuservalue=this.cwrap("lua_setiuservalue","number",["number","number","number"]),this.lua_callk=this.cwrap("lua_callk",null,["number","number","number","number","number"]),this.lua_pcallk=this.cwrap("lua_pcallk","number",["number","number","number","number","number","number"]),this.lua_load=this.cwrap("lua_load","number",["number","number","number","string","string"]),this.lua_dump=this.cwrap("lua_dump","number",["number","number","number","number"]),this.lua_yieldk=this.cwrap("lua_yieldk","number",["number","number","number","number"]),this.lua_resume=this.cwrap("lua_resume","number",["number","number","number","number"]),this.lua_status=this.cwrap("lua_status","number",["number"]),this.lua_isyieldable=this.cwrap("lua_isyieldable","number",["number"]),this.lua_setwarnf=this.cwrap("lua_setwarnf",null,["number","number","number"]),this.lua_warning=this.cwrap("lua_warning",null,["number","string","number"]),this.lua_error=this.cwrap("lua_error","number",["number"]),this.lua_next=this.cwrap("lua_next","number",["number","number"]),this.lua_concat=this.cwrap("lua_concat",null,["number","number"]),this.lua_len=this.cwrap("lua_len",null,["number","number"]),this.lua_stringtonumber=this.cwrap("lua_stringtonumber","number",["number","string"]),this.lua_getallocf=this.cwrap("lua_getallocf","number",["number","number"]),this.lua_setallocf=this.cwrap("lua_setallocf",null,["number","number","number"]),this.lua_toclose=this.cwrap("lua_toclose",null,["number","number"]),this.lua_closeslot=this.cwrap("lua_closeslot",null,["number","number"]),this.lua_getstack=this.cwrap("lua_getstack","number",["number","number","number"]),this.lua_getinfo=this.cwrap("lua_getinfo","number",["number","string","number"]),this.lua_getlocal=this.cwrap("lua_getlocal","string",["number","number","number"]),this.lua_setlocal=this.cwrap("lua_setlocal","string",["number","number","number"]),this.lua_getupvalue=this.cwrap("lua_getupvalue","string",["number","number","number"]),this.lua_setupvalue=this.cwrap("lua_setupvalue","string",["number","number","number"]),this.lua_upvalueid=this.cwrap("lua_upvalueid","number",["number","number","number"]),this.lua_upvaluejoin=this.cwrap("lua_upvaluejoin",null,["number","number","number","number","number"]),this.lua_sethook=this.cwrap("lua_sethook",null,["number","number","number","number"]),this.lua_gethook=this.cwrap("lua_gethook","number",["number"]),this.lua_gethookmask=this.cwrap("lua_gethookmask","number",["number"]),this.lua_gethookcount=this.cwrap("lua_gethookcount","number",["number"]),this.lua_setcstacklimit=this.cwrap("lua_setcstacklimit","number",["number","number"]),this.luaopen_base=this.cwrap("luaopen_base","number",["number"]),this.luaopen_coroutine=this.cwrap("luaopen_coroutine","number",["number"]),this.luaopen_table=this.cwrap("luaopen_table","number",["number"]),this.luaopen_io=this.cwrap("luaopen_io","number",["number"]),this.luaopen_os=this.cwrap("luaopen_os","number",["number"]),this.luaopen_string=this.cwrap("luaopen_string","number",["number"]),this.luaopen_utf8=this.cwrap("luaopen_utf8","number",["number"]),this.luaopen_math=this.cwrap("luaopen_math","number",["number"]),this.luaopen_debug=this.cwrap("luaopen_debug","number",["number"]),this.luaopen_package=this.cwrap("luaopen_package","number",["number"]),this.luaL_openlibs=this.cwrap("luaL_openlibs",null,["number"])}lua_remove(i,c){this.lua_rotate(i,c,-1),this.lua_pop(i,1)}lua_pop(i,c){this.lua_settop(i,-c-1)}luaL_getmetatable(i,c){return this.lua_getfield(i,v,c)}lua_yield(i,c){return this.lua_yieldk(i,c,0,null)}lua_upvalueindex(i){return v-i}ref(i){const c=this.referenceTracker.get(i);if(c)return c.refCount++,c.index;const C=this.availableReferences.pop(),N=C===void 0?this.referenceMap.size+1:C;return this.referenceMap.set(N,i),this.referenceTracker.set(i,{refCount:1,index:N}),this.lastRefIndex=N,N}unref(i){const c=this.referenceMap.get(i);if(c===void 0)return;const C=this.referenceTracker.get(c);if(C===void 0){this.referenceTracker.delete(c),this.availableReferences.push(i);return}C.refCount--,C.refCount<=0&&(this.referenceTracker.delete(c),this.referenceMap.delete(i),this.availableReferences.push(i))}getRef(i){return this.referenceMap.get(i)}getLastRefIndex(){return this.lastRefIndex}printRefs(){for(const[i,c]of this.referenceMap.entries())console.log(i,c)}cwrap(i,c,C){return C.some(P=>P==="string|number")?(...P)=>{const B=[],Te=C.map((Se,re)=>{var pe;if(Se==="string|number"){if(typeof P[re]=="number")return"number";if(((pe=P[re])===null||pe===void 0?void 0:pe.length)>1024){const Ce=this.module.stringToNewUTF8(P[re]);return P[re]=Ce,B.push(Ce),"number"}else return"string"}return Se});try{return this.module.ccall(i,c,Te,P)}finally{for(const Se of B)this.module._free(Se)}}:(...P)=>this.module.ccall(i,c,C,P)}}var He="1.16.0";class ze{constructor(i,c){var C;i===void 0&&(typeof window=="object"&&typeof window.document<"u"||typeof self=="object"&&((C=self==null?void 0:self.constructor)===null||C===void 0?void 0:C.name)==="DedicatedWorkerGlobalScope")&&(i=`https://unpkg.com/wasmoon@${He}/dist/glue.wasm`),this.luaWasmPromise=Ae.initialize(i,c)}async mountFile(i,c){this.mountFileSync(await this.getLuaModule(),i,c)}mountFileSync(i,c,C){const N=c.lastIndexOf("/"),P=c.substring(N+1),B=c.substring(0,c.length-P.length-1);if(B.length>0){const Te=B.split("/").reverse();let Se="";for(;Te.length;){const re=Te.pop();if(!re)continue;const pe=`${Se}/${re}`;try{i.module.FS.mkdir(pe)}catch{}Se=pe}}i.module.FS.writeFile(c,C)}async createEngine(i={}){return new Kn(await this.getLuaModule(),i)}async getLuaModule(){return this.luaWasmPromise}}r.Decoration=k,r.LUAI_MAXSTACK=f,r.LUA_MULTRET=_,r.LUA_REGISTRYINDEX=v,r.LuaEngine=Kn,r.LuaFactory=ze,r.LuaGlobal=ne,r.LuaMultiReturn=Y,r.LuaRawResult=O,r.LuaThread=X,r.LuaTimeoutError=g,r.LuaTypeExtension=U,r.LuaWasm=Ae,r.PointerSize=l,r.decorate=b,r.decorateFunction=ue,r.decorateProxy=W,r.decorateUserdata=Nn}))})(Ho,Ho.exports)),Ho.exports}var Xf=Kf();const Wf="/greipr/assets/glue-Dlydm7r2.wasm",Jf=`-- Verified Digitakt II MIDI CC / SysEx parameter catalog.
-- Sources:
--   - overcontrol/digitakt-parameters.js & overcontrol/mappings.json
--   - Digitakt II User Manual OS 1.15A (Appendix B)

local M = {}

local SOUND_SCALE = 1 / 256

-- Sections ordered for fast E2 navigation on norns.
M.SECTIONS = {
  { id = "Source",  short = "Src",    is_fx = false },
  { id = "Filter",  short = "Flt",    is_fx = false },
  { id = "Amp",     short = "Amp",    is_fx = false },
  { id = "FX",      short = "FX",     is_fx = false },
  { id = "LFO 1",   short = "LFO1",   is_fx = false },
  { id = "LFO 2",   short = "LFO2",   is_fx = false },
  { id = "LFO 3",   short = "LFO3",   is_fx = false },
  { id = "Trig",    short = "Trg",    is_fx = false },
  { id = "Track",   short = "Trk",    is_fx = false },
  { id = "Delay",   short = "Delay",  is_fx = true },
  { id = "Reverb",  short = "Reverb", is_fx = true },
  { id = "Chorus",  short = "Chorus", is_fx = true },
  { id = "Mixer",   short = "Mixer",  is_fx = true },
}

local function encode_nrpn(pair)
  if not pair then return nil end
  return ((pair[1] & 0x7F) << 7) | (pair[2] & 0x7F)
end

local TOGGLE_VALUES = {
  { short = "OFF", label = "OFF" },
  { short = "ON",  label = "ON" },
}

local PLAY_MODE_VALUES = {
  { short = "REV",  label = "Reverse" },
  { short = "REVL", label = "Rev Loop" },
  { short = "FWDL", label = "Fwd Loop" },
  { short = "FWD",  label = "Forward" },
}

local SAMPLE_BANK_VALUES = {
  { short = "BNKA", label = "Bank A" },
  { short = "BNKB", label = "Bank B" },
  { short = "BNKC", label = "Bank C" },
  { short = "BNKD", label = "Bank D" },
  { short = "BNKE", label = "Bank E" },
  { short = "BNKF", label = "Bank F" },
  { short = "BNKG", label = "Bank G" },
  { short = "BNKH", label = "Bank H" },
}

local AMP_MODE_VALUES = {
  { short = "AHD",  label = "AHD" },
  { short = "ADSR", label = "ADSR" },
}

local SRR_ROUTING_VALUES = {
  { short = "PRE",  label = "PRE Filter" },
  { short = "POST", label = "POST Filter" },
}

local LFO_WAVEFORM_VALUES = {
  { short = "TRI", label = "Triangle" },
  { short = "SIN", label = "Sine" },
  { short = "SQR", label = "Square" },
  { short = "SAW", label = "Saw" },
  { short = "EXP", label = "Exponential" },
  { short = "RMP", label = "Ramp" },
  { short = "RND", label = "Random" },
}

local LFO_TRIG_VALUES = {
  { short = "FREE", label = "Free" },
  { short = "TRG",  label = "Trig" },
  { short = "HLD",  label = "Hold" },
  { short = "ONE",  label = "One" },
  { short = "HLF",  label = "Half" },
}

local LFO_MULT_VALUES = {
  { short = "B1",   label = "BPM 1" },
  { short = "B2",   label = "BPM 2" },
  { short = "B4",   label = "BPM 4" },
  { short = "B8",   label = "BPM 8" },
  { short = "B16",  label = "BPM 16" },
  { short = "B32",  label = "BPM 32" },
  { short = "B64",  label = "BPM 64" },
  { short = "B128", label = "BPM 128" },
  { short = "B256", label = "BPM 256" },
  { short = "B512", label = "BPM 512" },
  { short = "B1K",  label = "BPM 1K" },
  { short = "B2K",  label = "BPM 2K" },
  { short = "x1",   label = "1" },
  { short = "x2",   label = "2" },
  { short = "x4",   label = "4" },
  { short = "x8",   label = "8" },
  { short = "x16",  label = "16" },
  { short = "x32",  label = "32" },
  { short = "x64",  label = "64" },
  { short = "x128", label = "128" },
  { short = "x256", label = "256" },
  { short = "x512", label = "512" },
  { short = "x1K",  label = "1K" },
  { short = "x2K",  label = "2K" },
}

local COMP_RATIO_VALUES = {
  { short = "1.5",  label = "1.5:1" },
  { short = "2:1",  label = "2:1" },
  { short = "3:1",  label = "3:1" },
  { short = "4:1",  label = "4:1" },
  { short = "6:1",  label = "6:1" },
  { short = "8:1",  label = "8:1" },
  { short = "16:1", label = "16:1" },
  { short = "20:1", label = "20:1" },
}

local SEG_SIZE_VALUES = {
  { short = "1/32", label = "1/32" },
  { short = "1/16", label = "1/16" },
  { short = "1/8",  label = "1/8" },
}

local BARS_VALUES = {
  { short = "1B", label = "1 Bar" },
  { short = "2B", label = "2 Bars" },
  { short = "4B", label = "4 Bars" },
  { short = "8B", label = "8 Bars" },
}

local GRID_VALUES = {
  { short = "4",  label = "4 Slices" },
  { short = "8",  label = "8 Slices" },
  { short = "16", label = "16 Slices" },
  { short = "32", label = "32 Slices" },
  { short = "64", label = "64 Slices" },
}

local LEGACY_FLT_VALUES = {
  { short = "LP",  label = "Lowpass" },
  { short = "HP",  label = "Highpass" },
  { short = "OFF", label = "Off" },
}

M.SOURCE_MACHINES = { "oneshot", "werp", "stretch", "repitch", "grid", "slice" }
M.SOURCE_MACHINE_LABELS = {
  oneshot = "ONESHOT",
  werp = "WERP",
  stretch = "STRETCH",
  repitch = "REPITCH",
  grid = "GRID",
  slice = "SLICE",
}

M.FILTER_MACHINES = { "multi", "lp4", "eq", "comb_neg", "comb_pos", "legacy" }
M.FILTER_MACHINE_LABELS = {
  multi = "MULTI",
  lp4 = "LP4",
  eq = "EQ",
  comb_neg = "COMB-",
  comb_pos = "COMB+",
  legacy = "LEGACY",
}

local function format_slice_num(v, full)
  if v == 0 then return full and "Random" or "RND" end
  return tostring(v)
end

local function format_plus_one(v)
  return tostring(v + 1)
end

local function format_zero_off(v)
  if v == 0 then return "OFF" end
  return tostring(v)
end

local TUNE_SPEC = { label = "Tune", min = 4, max = 124, display_offset = -64, display_style = "tune" }
local SOURCE_TUNE_SPECS = {
  oneshot = TUNE_SPEC,
  werp = TUNE_SPEC,
  stretch = TUNE_SPEC,
  repitch = { label = "N/A", na = true },
  grid = TUNE_SPEC,
  slice = TUNE_SPEC,
}

local SOURCE_DATA_E_SPECS = {
  oneshot = { label = "Start", min = 0, max = 120 },
  werp = { label = "Seg Size", min = 0, max = 2, values = SEG_SIZE_VALUES },
  stretch = { label = "Start", min = 0, max = 120 },
  repitch = { label = "Start", min = 0, max = 120 },
  grid = { label = "Slice", min = 0, max = 64, format_fn = format_slice_num },
  slice = { label = "Slice", min = 0, max = 64, format_fn = format_slice_num },
}

local SOURCE_DATA_F_SPECS = {
  oneshot = { label = "Length", min = 0, max = 120 },
  werp = { label = "Seg Mode", min = 0, max = 3, values = PLAY_MODE_VALUES },
  stretch = { label = "Length", min = 0, max = 120 },
  repitch = { label = "Length", min = 0, max = 120 },
  grid = { label = "Len", min = 0, max = 63, format_fn = format_plus_one },
  slice = { label = "Len", min = 0, max = 63, format_fn = format_plus_one },
}

local SOURCE_DATA_G_SPECS = {
  oneshot = { label = "Loop Pos", min = 0, max = 120, format_fn = format_zero_off },
  werp = { label = "Bars", min = 0, max = 3, values = BARS_VALUES },
  stretch = { label = "Bars", min = 0, max = 3, values = BARS_VALUES },
  repitch = { label = "Bars", min = 0, max = 3, values = BARS_VALUES },
  grid = { label = "Grid", min = 0, max = 4, values = GRID_VALUES },
  slice = { label = "N/A", na = true },
}

local FLT_FREQ_STD = { label = "Frequency", min = 0, max = 127 }
local FLT_FREQ_COMB = { label = "Comb Freq", min = 0, max = 127 }
local FILTER_FREQ_SPECS = {
  multi = FLT_FREQ_STD,
  lp4 = FLT_FREQ_STD,
  eq = FLT_FREQ_STD,
  comb_neg = FLT_FREQ_COMB,
  comb_pos = FLT_FREQ_COMB,
  legacy = FLT_FREQ_STD,
}

local FLT_RESO_STD = { label = "Resonance", min = 0, max = 127 }
local FLT_FDBK_COMB = { label = "Feedback", min = 0, max = 127 }
local FILTER_DATA_F_SPECS = {
  multi = FLT_RESO_STD,
  lp4 = FLT_RESO_STD,
  eq = { label = "EQ Gain", min = 0, max = 127, display_offset = -64 },
  comb_neg = FLT_FDBK_COMB,
  comb_pos = FLT_FDBK_COMB,
  legacy = FLT_RESO_STD,
}

local FLT_LP_COMB = { label = "Lowpass", min = 0, max = 127 }
local FILTER_DATA_G_SPECS = {
  multi = { label = "Type/Morph", min = 0, max = 127 },
  lp4 = { label = "N/A", na = true },
  eq = { label = "EQ Q", min = 0, max = 127 },
  comb_neg = FLT_LP_COMB,
  comb_pos = FLT_LP_COMB,
  legacy = { label = "Type", min = 0, max = 2, values = LEGACY_FLT_VALUES },
}

local function format_lfo_dest(v, full)
  if v == 0 then return full and "None" or "NONE" end
  return tostring(v)
end

local function format_comp_sc_source(v, full)
  if v == 0 then return full and "Main LR" or "MAIN" end
  if v >= 1 and v <= 16 then
    return full and ("Track " .. tostring(v)) or ("T" .. tostring(v))
  end
  return tostring(v)
end

-- Helper to construct a parameter record concisely.
local function p(section, id, label, short, cc, opts)
  opts = opts or {}
  local kind = opts.kind or "continuous"
  local values = opts.values
  if kind == "toggle" and not values then
    values = TOGGLE_VALUES
  end
  local min_v = opts.min
  local max_v = opts.max
  if kind == "toggle" then
    if min_v == nil then min_v = 0 end
    if max_v == nil then max_v = 1 end
  elseif values then
    if min_v == nil then min_v = 0 end
    if max_v == nil then max_v = min_v + #values - 1 end
  else
    if min_v == nil then min_v = 0 end
    if max_v == nil then max_v = 127 end
  end
  return {
    section = section,
    id = id,
    label = label,
    short = short,
    cc = cc,
    nrpn = encode_nrpn(opts.nrpn),
    alt_nrpn = encode_nrpn(opts.alt_nrpn),
    kind = kind,
    is_fx = opts.is_fx == true,
    min = min_v,
    max = max_v,
    values = values,
    display_offset = opts.display_offset or 0,
    display_style = opts.display_style,
    format_fn = opts.format_fn,
    machine_dependent = opts.machine_dependent == true,
    machine_group = opts.machine_group,
    machine_specs = opts.machine_specs,
    sysex = opts.sysex,
  }
end

local function s_u16(offset)
  return { scope = "sound", offset = offset, encoding = "u16be", scale = SOUND_SCALE }
end

local function s_u8(offset, mask, shift)
  return { scope = "sound", offset = offset, encoding = "u8", scale = 1, mask = mask, shift = shift }
end

local function s_bit(offset, mask)
  return { scope = "sound", offset = offset, encoding = "bitfield", mask = mask or 1, scale = 1 }
end

local function k_u16(offset)
  return { scope = "kit", offset = offset, encoding = "u16be", scale = SOUND_SCALE }
end

local function k_u8(offset)
  return { scope = "kit", offset = offset, encoding = "u8", scale = 1 }
end

local function k_bit(offset, mask)
  return { scope = "kit", offset = offset, encoding = "bitfield", mask = mask or 1, scale = 1 }
end

M.PARAMETERS = {
  -- Source (B.3)
  p("Source", "source.tune",         "Tune",         "Tune",     16, { nrpn = { 1, 0 }, min = 4, max = 124, display_offset = -64, display_style = "tune", machine_group = "source", machine_specs = SOURCE_TUNE_SPECS, sysex = s_u16(94) }),
  p("Source", "source.playMode",     "Play mode",    "PlayMd",   17, { nrpn = { 1, 1 }, kind = "enum", values = PLAY_MODE_VALUES, sysex = s_u16(98) }),
  p("Source", "source.sample.slot",  "Sample slot",  "SmpSlot",  19, { nrpn = { 1, 8 }, sysex = s_u8(101, 0x7F) }),
  p("Source", "source.sample.bank",  "Sample bank",  "SmpBank",  24, { nrpn = { 1, 9 }, kind = "enum", values = SAMPLE_BANK_VALUES, sysex = s_u8(101, 0x80, 7) }),
  p("Source", "source.dataE",        "Data E",       "Src E",    20, { nrpn = { 1, 4 }, machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_E_SPECS, sysex = s_u16(106) }),
  p("Source", "source.dataF",        "Data F",       "Src F",    21, { nrpn = { 1, 5 }, machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_F_SPECS, sysex = s_u16(108) }),
  p("Source", "source.dataG",        "Data G",       "Src G",    22, { nrpn = { 1, 6 }, machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_G_SPECS, sysex = s_u16(110) }),
  p("Source", "source.sample.level", "Sample level", "Src Lvl",  23, { nrpn = { 1, 7 }, sysex = s_u16(112) }),

  -- Filter (B.4)
  p("Filter", "filter.frequency",        "Frequency",     "Flt Frq",  74, { nrpn = { 1, 20 }, machine_group = "filter", machine_specs = FILTER_FREQ_SPECS, sysex = s_u16(116) }),
  p("Filter", "filter.dataF",            "Reso / Data F", "Flt Res",  75, { nrpn = { 1, 21 }, machine_dependent = true, machine_group = "filter", machine_specs = FILTER_DATA_F_SPECS, sysex = s_u16(118) }),
  p("Filter", "filter.dataG",            "Type / Data G", "Flt Typ",  76, { nrpn = { 1, 22 }, machine_dependent = true, machine_group = "filter", machine_specs = FILTER_DATA_G_SPECS, sysex = s_u16(114) }),
  p("Filter", "filter.envelope.depth",   "Env depth",     "Flt Dep",  77, { nrpn = { 1, 23 }, display_offset = -64, sysex = s_u8(120) }),
  p("Filter", "filter.envelope.attack",  "Env attack",    "Flt Atk",  70, { nrpn = { 1, 16 }, sysex = s_u16(124) }),
  p("Filter", "filter.envelope.decay",   "Env decay",     "Flt Dec",  71, { nrpn = { 1, 17 }, sysex = s_u16(126) }),
  p("Filter", "filter.envelope.sustain", "Env sustain",   "Flt Sus",  72, { nrpn = { 1, 18 }, sysex = s_u16(128) }),
  p("Filter", "filter.envelope.release", "Env release",   "Flt Rel",  73, { nrpn = { 1, 19 }, sysex = s_u16(130) }),
  p("Filter", "filter.envelope.delay",   "Env delay",     "Flt Dly",  91, { sysex = s_u16(122) }),
  p("Filter", "filter.keyTracking",      "Key tracking",  "KeyTrk",   92, { nrpn = { 1, 69 }, sysex = s_u16(132) }),
  p("Filter", "filter.base",             "Base",          "Flt Bas",  26, { nrpn = { 1, 51 }, sysex = s_u8(134) }),
  p("Filter", "filter.width",            "Width",         "Flt Wid",  27, { nrpn = { 1, 52 }, sysex = s_u8(136) }),
  p("Filter", "filter.envelope.reset",   "Env reset",     "Flt Rst", 111, { nrpn = { 1, 68 }, kind = "toggle", sysex = s_u8(138) }),

  -- Amp (B.5)
  p("Amp", "amp.volume",             "Volume",            "Amp Vol",  89, { nrpn = { 1, 39 }, sysex = s_u16(160) }),
  p("Amp", "amp.pan",                "Pan",               "Amp Pan",  90, { nrpn = { 1, 38 }, display_offset = -64, display_style = "pan", sysex = s_u16(158) }),
  p("Amp", "amp.mode",               "Mode",              "Amp Mod",  87, { nrpn = { 1, 40 }, kind = "enum", values = AMP_MODE_VALUES, sysex = s_u8(162) }),
  p("Amp", "amp.envelope.attack",    "Attack",            "Amp Atk",  79, { nrpn = { 1, 30 }, sysex = s_u16(142) }),
  p("Amp", "amp.envelope.hold",      "Hold",              "Amp Hld",  80, { nrpn = { 1, 31 }, sysex = s_u16(144) }),
  p("Amp", "amp.envelope.decay",     "Decay",             "Amp Dec",  81, { nrpn = { 1, 32 }, sysex = s_u16(146) }),
  p("Amp", "amp.envelope.sustain",   "Sustain",           "Amp Sus",  82, { nrpn = { 1, 33 }, sysex = s_u16(148) }),
  p("Amp", "amp.envelope.release",   "Release",           "Amp Rel",  83, { nrpn = { 1, 34 }, sysex = s_u16(150) }),
  p("Amp", "amp.envelope.reset",     "Env reset",         "Amp Rst",  88, { nrpn = { 1, 41 }, kind = "toggle", sysex = s_bit(164, 1) }),
  p("Amp", "amp.delaySend",          "Delay send",        "Dly Snd",  84, { nrpn = { 1, 36 }, sysex = s_u16(154) }),
  p("Amp", "amp.reverbSend",         "Reverb send",       "Rev Snd",  85, { nrpn = { 1, 37 }, sysex = s_u16(156) }),
  p("Amp", "amp.chorusSend",         "Chorus send",       "Chr Snd",  12, { nrpn = { 1, 35 }, sysex = s_u16(152) }),
  p("Amp", "amp.portamento.enabled", "Portamento on/off", "Porta",    65, { nrpn = { 3, 8 }, kind = "toggle", sysex = s_u8(166) }),
  p("Amp", "amp.portamento.time",    "Portamento time",   "PrtTime",   9, { nrpn = { 3, 7 }, sysex = s_u8(168) }),

  -- Track FX (B.7)
  p("FX", "fx.bitReduction",        "Bit reduction", "BitRed", 54, { sysex = s_u8(170) }),
  p("FX", "fx.sampleRateReduction", "SRR",           "SRR",    55, { sysex = s_u8(172) }),
  p("FX", "fx.srrRouting",          "SRR routing",   "SRR Rte",56, { kind = "enum", values = SRR_ROUTING_VALUES, sysex = s_u8(174) }),
  p("FX", "fx.overdrive",           "Overdrive",     "Ovdrv",  57, { sysex = s_u8(176) }),

  -- LFO 1 (B.8)
  p("LFO 1", "lfo1.speed",       "Speed",       "L1 Spd",  102, { display_offset = -64, sysex = s_u16(30) }),
  p("LFO 1", "lfo1.multiplier",  "Multiplier",  "L1 Mul",  103, { kind = "enum", values = LFO_MULT_VALUES, sysex = s_u8(38) }),
  p("LFO 1", "lfo1.fade",        "Fade",        "L1 Fad",  104, { display_offset = -64, sysex = s_u16(46) }),
  p("LFO 1", "lfo1.destination", "Destination", "L1 Dst",  105, { kind = "enum", format_fn = format_lfo_dest, sysex = s_u8(54) }),
  p("LFO 1", "lfo1.waveform",    "Waveform",    "L1 Wav",  106, { kind = "enum", values = LFO_WAVEFORM_VALUES, sysex = s_u8(62) }),
  p("LFO 1", "lfo1.startPhase",  "Start phase", "L1 Phs",  107, { sysex = s_u16(70) }),
  p("LFO 1", "lfo1.trigMode",    "Trig mode",   "L1 Trg",  108, { kind = "enum", values = LFO_TRIG_VALUES, sysex = s_u8(78) }),
  p("LFO 1", "lfo1.depth",       "Depth",       "L1 Dep",  109, { display_offset = -64, sysex = s_u16(86) }),

  -- LFO 2 (B.8)
  p("LFO 2", "lfo2.speed",       "Speed",       "L2 Spd",  112, { display_offset = -64, sysex = s_u16(32) }),
  p("LFO 2", "lfo2.multiplier",  "Multiplier",  "L2 Mul",  113, { kind = "enum", values = LFO_MULT_VALUES, sysex = s_u16(40) }),
  p("LFO 2", "lfo2.fade",        "Fade",        "L2 Fad",  114, { display_offset = -64, sysex = s_u16(48) }),
  p("LFO 2", "lfo2.destination", "Destination", "L2 Dst",  115, { kind = "enum", format_fn = format_lfo_dest, sysex = s_u8(56) }),
  p("LFO 2", "lfo2.waveform",    "Waveform",    "L2 Wav",  116, { kind = "enum", values = LFO_WAVEFORM_VALUES, sysex = s_u8(64) }),
  p("LFO 2", "lfo2.startPhase",  "Start phase", "L2 Phs",  117, { sysex = s_u16(72) }),
  p("LFO 2", "lfo2.trigMode",    "Trig mode",   "L2 Trg",  118, { kind = "enum", values = LFO_TRIG_VALUES, sysex = s_u8(80) }),
  p("LFO 2", "lfo2.depth",       "Depth",       "L2 Dep",  119, { display_offset = -64, sysex = s_u16(88) }),

  -- LFO 3 (B.8)
  p("LFO 3", "lfo3.speed",       "Speed",       "L3 Spd",   78, { display_offset = -64, sysex = s_u16(34) }),
  p("LFO 3", "lfo3.multiplier",  "Multiplier",  "L3 Mul",   52, { kind = "enum", values = LFO_MULT_VALUES, sysex = s_u8(42) }),
  p("LFO 3", "lfo3.fade",        "Fade",        "L3 Fad",   53, { display_offset = -64, sysex = s_u16(50) }),
  p("LFO 3", "lfo3.destination", "Destination", "L3 Dst",   28, { kind = "enum", format_fn = format_lfo_dest, sysex = s_u8(58) }),
  p("LFO 3", "lfo3.waveform",    "Waveform",    "L3 Wav",   29, { kind = "enum", values = LFO_WAVEFORM_VALUES, sysex = s_u8(66) }),
  p("LFO 3", "lfo3.startPhase",  "Start phase", "L3 Phs",   30, { sysex = s_u16(74) }),
  p("LFO 3", "lfo3.trigMode",    "Trig mode",   "L3 Trg",   31, { kind = "enum", values = LFO_TRIG_VALUES, sysex = s_u8(82) }),
  p("LFO 3", "lfo3.depth",       "Depth",       "L3 Dep",   86, { display_offset = -64, sysex = s_u16(90) }),

  -- Trig (B.2)
  p("Trig", "trigger.note",           "Note",           "Note",    3, { kind = "note", sysex = { scope = "pattern", offset = 1152, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.velocity",       "Velocity",       "Vel",     4, { sysex = { scope = "pattern", offset = 1153, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.length",         "Length",         "Len",     5, { sysex = { scope = "pattern", offset = 1154, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.filter.restart", "Filter trig",    "FltTrg", 13, { kind = "toggle", sysex = { scope = "pattern", offset = 1155, encoding = "bitfield", mask = 2, activeLow = true, scale = 1 } }),
  p("Trig", "trigger.lfo.restart",    "LFO restart",    "LfoTrg", 14, { kind = "toggle", sysex = { scope = "pattern", offset = 1155, encoding = "bitfield", mask = 4, activeLow = true, scale = 1 } }),

  -- Track (B.1)
  -- Hardware note: DT2 manual lists NRPN 1/100 for Track Level, but DT2 ignores incoming NRPN 1/100 (CC 95 works).
  p("Track", "track.level",       "Level",        "Level",  95,  { nrpn = { 1, 100 }, sysex = { scope = "kit", offset = 28, trackStride = 2, encoding = "u8", scale = 1 } }),
  p("Track", "track.mute",        "Global mute",  "GlbMut", 94,  { nrpn = { 1, 108 }, alt_nrpn = { 1, 101 }, kind = "toggle", sysex = { scope = "settings", offset = 12, encoding = "u16be_track_bit" } }),
  p("Track", "track.patternMute", "Pattern mute", "PatMut", 110, { nrpn = { 1, 109 }, kind = "toggle", sysex = { scope = "pattern", offset = 88756, encoding = "u16be_track_bit" } }),

  -- Global Send FX: Delay (B.9, on FX Control Channel)
  p("Delay", "delay.time",       "Delay time",  "Dly Time", 21, { is_fx = true, sysex = k_u16(17824) }),
  p("Delay", "delay.pingpong",   "Pingpong",    "Pingpong", 22, { is_fx = true, kind = "toggle", sysex = k_bit(17826, 1) }),
  p("Delay", "delay.width",      "Width",       "Dly Wid",  23, { is_fx = true, display_offset = -64, sysex = k_u16(17828) }),
  p("Delay", "delay.feedback",   "Feedback",    "Dly Fdbk", 24, { is_fx = true, sysex = k_u16(17830) }),
  p("Delay", "delay.hpf",        "HP filter",   "Dly HPF",  25, { is_fx = true, sysex = k_u16(17832) }),
  p("Delay", "delay.lpf",        "LP filter",   "Dly LPF",  26, { is_fx = true, sysex = k_u16(17834) }),
  p("Delay", "delay.reverbSend", "Reverb send", "Dly->Rev", 27, { is_fx = true, sysex = k_u16(17836) }),
  p("Delay", "delay.mix",        "Mix volume",  "Dly Mix",  28, { is_fx = true, sysex = k_u16(17838) }),

  -- Global Send FX: Reverb (B.9, on FX Control Channel)
  p("Reverb", "reverb.predelay",  "Predelay",     "Rev Pre",  29, { is_fx = true, sysex = k_u16(17842) }),
  p("Reverb", "reverb.decay",     "Decay time",   "Rev Dec",  30, { is_fx = true, sysex = k_u16(17844) }),
  p("Reverb", "reverb.shelfFreq", "Shelf freq",   "Rev ShF",  31, { is_fx = true, sysex = k_u16(17846) }),
  p("Reverb", "reverb.shelfGain", "Shelf gain",   "Rev ShG",  89, { is_fx = true, display_offset = -64, sysex = k_u16(17848) }),
  p("Reverb", "reverb.hpf",       "HP filter",    "Rev HPF",  90, { is_fx = true, sysex = k_u16(17850) }),
  p("Reverb", "reverb.lpf",       "LP filter",    "Rev LPF",  91, { is_fx = true, sysex = k_u16(17852) }),
  p("Reverb", "reverb.mix",       "Mix volume",   "Rev Mix",  92, { is_fx = true, sysex = k_u16(17854) }),

  -- Global Send FX: Chorus (B.9, on FX Control Channel)
  p("Chorus", "chorus.depth",      "Depth",       "Chr Dep",  16, { is_fx = true, sysex = k_u16(17810) }),
  p("Chorus", "chorus.speed",      "Speed",       "Chr Spd",   9, { is_fx = true, sysex = k_u16(17812) }),
  p("Chorus", "chorus.hpf",        "HP filter",   "Chr HPF",  70, { is_fx = true, sysex = k_u16(17814) }),
  p("Chorus", "chorus.width",      "Width",       "Chr Wid",  71, { is_fx = true, sysex = k_u16(17816) }),
  p("Chorus", "chorus.delaySend",  "Delay send",  "Chr->Dly", 12, { is_fx = true, sysex = k_u16(17818) }),
  p("Chorus", "chorus.reverbSend", "Reverb send", "Chr->Rev", 13, { is_fx = true, sysex = k_u16(17820) }),
  p("Chorus", "chorus.mix",        "Mix volume",  "Chr Mix",  14, { is_fx = true, sysex = k_u16(17822) }),

  -- Global Mixer: Compressor, External In, Master Overdrive (B.10 & Misc, on FX Control Channel)
  p("Mixer", "comp.threshold",    "Comp thresh",   "Cmp Thr",  111, { is_fx = true, sysex = k_u16(17882) }),
  p("Mixer", "comp.attack",       "Comp attack",   "Cmp Atk",  112, { is_fx = true, sysex = k_u16(17884) }),
  p("Mixer", "comp.release",      "Comp release",  "Cmp Rel",  113, { is_fx = true, sysex = k_u16(17886) }),
  p("Mixer", "comp.makeup",       "Comp makeup",   "Cmp Gain", 114, { is_fx = true, sysex = k_u16(17888) }),
  p("Mixer", "comp.ratio",        "Comp ratio",    "Cmp Rat",  115, { is_fx = true, kind = "enum", values = COMP_RATIO_VALUES, sysex = k_u8(17890) }),
  p("Mixer", "comp.scSource",     "SC source",     "SC Src",   116, { is_fx = true, kind = "enum", format_fn = format_comp_sc_source, sysex = k_u8(17892) }),
  p("Mixer", "comp.scFilter",     "SC filter",     "SC Flt",   117, { is_fx = true, display_offset = -64, sysex = k_u16(17894) }),
  p("Mixer", "comp.mix",          "Comp mix",      "Cmp Mix",  118, { is_fx = true, sysex = k_u16(17896) }),
  p("Mixer", "comp.patternVol",   "Pattern vol",   "Pat Vol",  119, { is_fx = true, sysex = k_u16(17898) }),
  p("Mixer", "ext.dualMono",      "Ext dual mono", "DualMono",  82, { is_fx = true, kind = "toggle", sysex = k_bit(17878, 1) }),
  p("Mixer", "ext.inL_level",     "Ext L/LR lvl",  "InL Lvl",   72, { is_fx = true, sysex = k_u16(17858) }),
  p("Mixer", "ext.inL_pan",       "Ext L/LR pan",  "InL Pan",   74, { is_fx = true, display_offset = -64, display_style = "pan", sysex = k_u16(17862) }),
  p("Mixer", "ext.inR_level",     "Ext R lvl",     "InR Lvl",   73, { is_fx = true, sysex = k_u16(17860) }),
  p("Mixer", "ext.inR_pan",       "Ext R pan",     "InR Pan",   75, { is_fx = true, display_offset = -64, display_style = "pan", sysex = k_u16(17864) }),
  p("Mixer", "master.overdrive",  "Master ovdrv",  "Mst Ovd",   17, { is_fx = true, sysex = k_u16(17880) }),
}

M.BY_ID = {}
M.BY_SECTION = {}
M.BY_TRACK_CC = {}
M.BY_FX_CC = {}
M.BY_TRACK_NRPN = {}
M.BY_FX_NRPN = {}

for _, sec in ipairs(M.SECTIONS) do
  M.BY_SECTION[sec.id] = {}
end

for _, param in ipairs(M.PARAMETERS) do
  M.BY_ID[param.id] = param
  table.insert(M.BY_SECTION[param.section], param)
  if param.is_fx then
    M.BY_FX_CC[param.cc] = M.BY_FX_CC[param.cc] or {}
    table.insert(M.BY_FX_CC[param.cc], param)
    if param.nrpn then
      M.BY_FX_NRPN[param.nrpn] = M.BY_FX_NRPN[param.nrpn] or {}
      table.insert(M.BY_FX_NRPN[param.nrpn], param)
    end
    if param.alt_nrpn then
      M.BY_FX_NRPN[param.alt_nrpn] = M.BY_FX_NRPN[param.alt_nrpn] or {}
      table.insert(M.BY_FX_NRPN[param.alt_nrpn], param)
    end
  else
    M.BY_TRACK_CC[param.cc] = M.BY_TRACK_CC[param.cc] or {}
    table.insert(M.BY_TRACK_CC[param.cc], param)
    if param.nrpn then
      M.BY_TRACK_NRPN[param.nrpn] = M.BY_TRACK_NRPN[param.nrpn] or {}
      table.insert(M.BY_TRACK_NRPN[param.nrpn], param)
    end
    if param.alt_nrpn then
      M.BY_TRACK_NRPN[param.alt_nrpn] = M.BY_TRACK_NRPN[param.alt_nrpn] or {}
      table.insert(M.BY_TRACK_NRPN[param.alt_nrpn], param)
    end
  end
end

local NOTE_NAMES = { "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B" }

local function clamp_int(v, lo, hi)
  if v < lo then return lo end
  if v > hi then return hi end
  return math.floor(v + 0.5)
end

-- Returns the valid integer domain [min, max] for a DT2 or SYS parameter spec.
function M.domain(param)
  if not param then return 0, 127 end
  local lo = tonumber(param.min) or 0
  local hi = tonumber(param.max) or 127
  if lo > hi then lo, hi = hi, lo end
  return lo, hi
end

function M.clamp_value(param, val)
  if val == nil then return nil end
  local lo, hi = M.domain(param)
  return clamp_int(tonumber(val) or lo, lo, hi)
end

function M.normalize(param, val)
  if val == nil then return 0 end
  local lo, hi = M.domain(param)
  if hi <= lo then return 0 end
  local clamped = clamp_int(tonumber(val) or lo, lo, hi)
  return (clamped - lo) / (hi - lo)
end

function M.is_discrete_list(param)
  return param ~= nil and type(param.values) == "table" and #param.values > 0
end

-- Returns (labels, values) for discrete toggle/enum options within [lo..hi].
function M.option_labels(param, lo, hi)
  if not M.is_discrete_list(param) then return {}, {} end
  local dlo, dhi = M.domain(param)
  local rlo = clamp_int(tonumber(lo) or dlo, dlo, dhi)
  local rhi = clamp_int(tonumber(hi) or dhi, dlo, dhi)
  if rlo > rhi then rlo, rhi = rhi, rlo end
  local labels, vals = {}, {}
  for v = rlo, rhi do
    local entry = param.values[(v - dlo) + 1]
    labels[#labels + 1] = entry and (entry.label or entry.short) or tostring(v)
    vals[#vals + 1] = v
  end
  return labels, vals
end

local function format_note(v, full)
  local n = clamp_int(v, 0, 127)
  local oct = math.floor(n / 12)
  local name = NOTE_NAMES[(n % 12) + 1] .. tostring(oct)
  if full then
    return string.format("%s (%d)", name, n)
  end
  return name
end

local function format_core(param, raw_val, full)
  if raw_val == nil then return "--" end
  local v = M.clamp_value(param, raw_val)
  if not param then return tostring(v) end
  if M.is_discrete_list(param) then
    local lo = M.domain(param)
    local entry = param.values[(v - lo) + 1]
    if entry then
      return full and (entry.label or entry.short) or (entry.short or entry.label)
    end
  elseif param.kind == "toggle" then
    return v > 0 and "ON" or "OFF"
  elseif param.kind == "note" then
    return format_note(v, full)
  end
  if param.format_fn then
    return param.format_fn(v, full)
  end
  local offset = param.display_offset or 0
  if offset ~= 0 then
    local signed = v + offset
    if param.display_style == "pan" then
      if signed == 0 then return "C" end
      if signed < 0 then return "L" .. tostring(-signed) end
      return "R" .. tostring(signed)
    elseif param.display_style == "tune" and full and (signed % 12 == 0) then
      local oct = signed // 12
      local base = signed > 0 and ("+" .. signed) or tostring(signed)
      local oct_s = oct > 0 and ("+" .. oct .. "o") or (tostring(oct) .. "o")
      return string.format("%s (%s)", base, oct_s)
    end
    return signed > 0 and ("+" .. signed) or tostring(signed)
  end
  return tostring(v)
end

function M.format_short(param, raw_val)
  return format_core(param, raw_val, false)
end

function M.format_value(param, raw_val)
  return format_core(param, raw_val, false)
end

function M.format_label(param, raw_val)
  return format_core(param, raw_val, true)
end

-- Returns an ordered list of per-machine parameter views for Guided Editor, or nil.
function M.machine_views(param)
  if not param or not param.machine_specs then return nil end
  local order = (param.machine_group == "filter") and M.FILTER_MACHINES or M.SOURCE_MACHINES
  local labels = (param.machine_group == "filter") and M.FILTER_MACHINE_LABELS or M.SOURCE_MACHINE_LABELS
  local out = {}
  for _, mid in ipairs(order) do
    local spec = param.machine_specs[mid]
    if spec then
      out[#out + 1] = {
        machine = mid,
        machine_label = labels[mid] or string.upper(mid),
        label = spec.label or param.label,
        min = spec.min or 0,
        max = spec.max or 127,
        values = spec.values,
        display_offset = spec.display_offset or 0,
        display_style = spec.display_style,
        format_fn = spec.format_fn,
        na = spec.na == true,
      }
    end
  end
  return #out > 0 and out or nil
end

return M
`,Qf=`-- Pure MIDI parsing, NRPN decoding, relative encoder math, curves, and feedback builders.
-- Intentionally free of norns globals so it runs under desktop Lua 5.3/5.4 tests.

local M = {}

function M.clamp(value, min, max)
  min = min or 0
  max = max or 1
  if value < min then return min end
  if value > max then return max end
  return value
end

function M.round(value)
  return math.floor(value + 0.5)
end

function M.parse_midi(bytes)
  if not bytes or #bytes == 0 then
    return { type = "other", channel = 1, number = 0, value = 0, normalized = 0 }
  end
  local status = bytes[1] or 0
  if status >= 0xF8 then
    return { type = "realtime", status = status, channel = 1, number = 0, value = 0, normalized = 0 }
  end
  if status == 0xF0 then
    return { type = "sysex", channel = 1, number = 0, value = 0, normalized = 0 }
  end
  local kind = status & 0xF0
  local channel = (status & 0x0F) + 1
  local number = bytes[2] or 0
  local value = bytes[3] or 0

  if kind == 0xB0 then
    return { type = "cc", channel = channel, number = number, value = value, normalized = value / 127 }
  elseif kind == 0x90 then
    if value == 0 then
      return { type = "noteoff", channel = channel, number = number, value = 0, normalized = 0 }
    end
    return { type = "note", channel = channel, number = number, value = value, normalized = value / 127 }
  elseif kind == 0x80 then
    return { type = "noteoff", channel = channel, number = number, value = value, normalized = value / 127 }
  elseif kind == 0xE0 then
    local raw14 = number | (value << 7)
    return { type = "pitchbend", channel = channel, number = 0, value = raw14, normalized = raw14 / 16383 }
  elseif kind == 0xD0 then
    return { type = "channel-pressure", channel = channel, number = 0, value = number, normalized = number / 127 }
  elseif kind == 0xA0 then
    return { type = "poly-pressure", channel = channel, number = number, value = value, normalized = value / 127 }
  elseif kind == 0xC0 then
    return { type = "program", channel = channel, number = 0, value = number, normalized = number / 127 }
  end
  return { type = "other", channel = channel, number = number, value = value, normalized = 0 }
end

-- Per-port stateful NRPN decoder (isolates interleaved messages across ports/channels).
local Decoder = {}
Decoder.__index = Decoder

function Decoder.new()
  return setmetatable({ channels = {} }, Decoder)
end

local function make_nrpn_event(channel, state)
  local data_lsb = state.data_lsb or 0
  local value = (state.data_msb << 7) | data_lsb
  return {
    type = "nrpn",
    channel = channel,
    number = (state.nrpn_msb << 7) | state.nrpn_lsb,
    value = value,
    normalized = value / 16383,
  }
end

function Decoder:decode(bytes)
  local event = M.parse_midi(bytes)
  if event.type ~= "cc" then
    return event
  end
  local state = self.channels[event.channel]
  if not state then
    state = {}
    self.channels[event.channel] = state
  end

  if event.number == 99 then
    state.nrpn_msb = event.value
    state.data_msb = nil
    state.data_lsb = nil
    return nil
  elseif event.number == 98 then
    state.nrpn_lsb = event.value
    state.data_msb = nil
    state.data_lsb = nil
    return nil
  elseif event.number == 101 or event.number == 100 then
    state.nrpn_msb = nil
    state.nrpn_lsb = nil
    state.data_msb = nil
    state.data_lsb = nil
    return event
  elseif event.number == 6 then
    if state.nrpn_msb == nil or state.nrpn_lsb == nil then
      return event
    end
    state.data_msb = event.value
    state.data_lsb = 0
    return make_nrpn_event(event.channel, state)
  elseif event.number == 38 then
    if state.data_msb ~= nil and state.nrpn_msb ~= nil and state.nrpn_lsb ~= nil then
      state.data_lsb = event.value
      return make_nrpn_event(event.channel, state)
    end
    return event
  end
  return event
end

M.Decoder = Decoder

M.SOURCE_MODES = {
  "pickup",
  "absolute",
  "scale",
  "glide",
  "toggle",
  "set",
  "nudge",
}

M.REL_FORMATS = {
  "twos-complement",
  "binary-offset",
  "sign-magnitude",
  "relative-1",
}

M.REL_MODES = {
  "absolute",
  "toggle",
  "nudge",
}

M.NOTE_MODES = {
  "toggle",
  "set",
  "nudge",
  "glide",
  "absolute",
}

M.TOUCH_GATE_TYPES = {
  "none",
  "timeout",
  "cc",
  "cc:2cm",
  "cc:bof",
  "cc:smg",
  "note",
  "pitchbend",
  "channel-pressure",
  "poly-pressure",
}

local GATE_ENC_FMT = {
  ["cc:2cm"] = "twos-complement",
  ["cc:bof"] = "binary-offset",
  ["cc:smg"] = "sign-magnitude",
}

function M.gate_enc_fmt(gate_type)
  return GATE_ENC_FMT[gate_type]
end

M.MODE_SHORT = {
  ["absolute"]        = "abs",
  ["pickup"]          = "pck",
  ["scale"]           = "scl",
  ["glide"]           = "gld",
  ["twos-complement"] = "r2c",
  ["binary-offset"]   = "rbo",
  ["sign-magnitude"]  = "rsm",
  ["relative-1"]      = "r1",
  ["toggle"]          = "tog",
  ["set"]             = "set",
  ["nudge"]           = "ndg",
}

function M.is_button_mode(mode)
  return mode == "toggle"
    or mode == "set"
    or mode == "momentary"
    or mode == "trigger"
    or mode == "nudge"
    or mode == "glide"
    or mode == "attractor"
end

function M.is_pressure_event(event)
  return event ~= nil and (event.type == "poly-pressure" or event.type == "channel-pressure")
end

function M.is_relative_mode(mode)
  return mode == "twos-complement"
    or mode == "binary-offset"
    or mode == "sign-magnitude"
    or mode == "relative-1"
end

function M.is_relative_src(source)
  return source ~= nil and source.type == "cc" and M.is_relative_mode(source.enc_fmt)
end

function M.relative_delta(value, mode)
  if mode == "twos-complement" then
    return value > 63 and (value - 128) or value
  elseif mode == "binary-offset" then
    return value - 64
  elseif mode == "sign-magnitude" then
    return (value & 0x40) ~= 0 and -(value & 0x3F) or (value & 0x3F)
  elseif mode == "relative-1" then
    if value == 127 then return -1 end
    if value == 1 then return 1 end
    return 0
  end
  return 0
end

function M.is_relative_candidate(value)
  return value == 1 or value == 2 or value == 126 or value == 127
    or value == 62 or value == 63 or value == 65 or value == 66
end

-- Detects whether a sequence of >=3 CC values looks like a relative encoder
-- rather than a single coincidental value from an absolute pot.
function M.suggest_relative_mode(samples)
  if not samples or #samples < 3 then return nil end
  local all_2c, all_bin = true, true
  for i = 1, #samples do
    local v = samples[i]
    if not (v == 1 or v == 2 or v == 126 or v == 127) then all_2c = false end
    if not (v == 62 or v == 63 or v == 65 or v == 66) then all_bin = false end
  end
  if all_2c then return "twos-complement" end
  if all_bin then return "binary-offset" end
  return nil
end

function M.has_gate(source)
  return source ~= nil and source.gate_type ~= nil and source.gate_type ~= "none"
end

function M.has_ext_gate(source)
  return source ~= nil and source.gate_type ~= nil and source.gate_type ~= "none" and source.gate_type ~= "timeout"
end

function M.matches_touch_gate(port_id, event, source)
  if not event or not source then return false end
  local gt = source.gate_type
  if not gt or gt == "none" or gt == "timeout" then return false end
  local gport = (source.gate_port ~= nil) and source.gate_port or source.port
  if gport ~= nil and tonumber(gport) ~= tonumber(port_id) then return false end
  local gch = tonumber(source.gate_channel or source.channel)
  if not gch or tonumber(event.channel) ~= gch then return false end
  local g_fmt = GATE_ENC_FMT[gt]
  local exp_type = g_fmt and "cc" or gt
  local type_match = (event.type == exp_type) or (gt == "note" and event.type == "noteoff")
  if not type_match then return false end
  if gt == "pitchbend" or gt == "channel-pressure" then return true end
  return tonumber(event.number) == tonumber(source.gate_number or 0)
end

function M.is_gate_pressed(event, gate_type)
  if not event then return false end
  local g_fmt = GATE_ENC_FMT[gate_type]
  if g_fmt then
    return M.relative_delta(event.value or 0, g_fmt) > 0
  end
  if gate_type == "note" then
    return event.type == "note" and (event.value or 0) > 0
  elseif gate_type == "pitchbend" then
    return (event.value or 8192) > 8192
  end
  return (event.value or 0) > 0
end

function M.matches_source(port_id, event, source)
  if not event or not source or not source.type or source.type == "none" then
    return false
  end
  if M.matches_touch_gate(port_id, event, source) then
    return true
  end
  if source.port ~= nil and tonumber(source.port) ~= tonumber(port_id) then
    return false
  end
  if not source.channel then return false end
  local type_match = (event.type == source.type)
    or (source.type == "note" and event.type == "noteoff")
  if not type_match or tonumber(event.channel) ~= tonumber(source.channel) then
    return false
  end
  if source.type == "pitchbend" or source.type == "channel-pressure" then
    return true
  end
  return tonumber(event.number) == tonumber(source.number)
end

function M.transform_normalized(value, target)
  local src = target.invert and (1 - value) or value
  local curved = src
  if target.curve == "exponential" then
    curved = src * src
  elseif target.curve == "logarithmic" then
    curved = math.sqrt(M.clamp(src, 0, 1))
  end
  return M.clamp(curved, 0, 1)
end

function M.target_value(normalized, target)
  local low = tonumber(target.min or 0)
  local high = tonumber(target.max or 127)
  return M.round(low + M.transform_normalized(normalized, target) * (high - low))
end

-- Computes the next target value for a button \`nudge\` step (supports pos/neg and wrap cycling).
function M.nudge_value(current, min_v, max_v, step, invert, cycle)
  local lo = math.floor(tonumber(min_v) or 0)
  local hi = math.floor(tonumber(max_v) or 127)
  if lo > hi then lo, hi = hi, lo end
  local dir = invert and -1 or 1
  local sz = math.max(1, math.floor(tonumber(step) or 1))
  if current == nil then
    return (dir > 0) and lo or hi
  end
  if lo == hi then return lo end
  local cur = math.floor(tonumber(current) + 0.5)
  if cycle then
    local raw = cur + dir * sz
    return lo + ((raw - lo) % (hi - lo + 1))
  end
  return M.clamp(cur + dir * sz, lo, hi)
end

-- Computes shaped integer value along [start_val -> goal_val] for progress in [0..1].
function M.glide_value(start_val, goal_val, progress, curve)
  local p = M.clamp(tonumber(progress) or 0, 0, 1)
  local shaped = p
  if curve == "exponential" then
    shaped = p * p
  elseif curve == "logarithmic" then
    shaped = math.sqrt(p)
  end
  local s = tonumber(start_val) or 0
  local g = tonumber(goal_val) or 127
  return M.clamp(M.round(s + shaped * (g - s)), 0, 127)
end
M.attractor_value = M.glide_value

-- Soft proportional catch-up ("scale" mode) in normalized [0..1] effective parameter space.
function M.scale_step(phys_norm, state, anchor_norm)
  local phys = M.clamp(tonumber(phys_norm) or 0, 0, 1)
  if anchor_norm == nil then
    local st = state or {}
    st.armed = true
    st.last_phys = phys
    st.virt_norm = phys
    return phys, st
  end
  local anc = M.clamp(tonumber(anchor_norm), 0, 1)
  local st = state
  if not st then
    st = {
      armed = math.abs(phys - anc) <= (1 / 127),
      last_phys = phys,
      virt_norm = anc,
    }
    local out = st.armed and phys or anc
    st.virt_norm = out
    return out, st
  end
  if st.armed then
    st.last_phys = phys
    st.virt_norm = phys
    return phys, st
  end
  local prev_phys = st.last_phys or phys
  local prev_virt = st.virt_norm or anc
  local dp = phys - prev_phys
  local next_virt = prev_virt
  if dp < 0 then
    if prev_phys <= 0 then
      next_virt = 0
    else
      next_virt = M.clamp(prev_virt + dp * (prev_virt / prev_phys), 0, 1)
    end
  elseif dp > 0 then
    if prev_phys >= 1 then
      next_virt = 1
    else
      next_virt = M.clamp(prev_virt + dp * ((1 - prev_virt) / (1 - prev_phys)), 0, 1)
    end
  end
  st.last_phys = phys
  if math.abs(phys - next_virt) <= (1 / 127) then
    st.armed = true
    st.virt_norm = phys
    return phys, st
  end
  st.virt_norm = next_virt
  return next_virt, st
end

function M.cc_message(channel, cc, value)
  return {
    0xB0 | (((tonumber(channel) or 1) - 1) & 0x0F),
    tonumber(cc) & 0x7F,
    M.clamp(M.round(value), 0, 127),
  }
end

function M.feedback_messages(source, value)
  local channel = tonumber(source.channel) or 1
  local norm = M.clamp(value, 0, 127) / 127
  if source.type == "nrpn" then
    local num = tonumber(source.number)
    local data14 = M.round(norm * 16383)
    return {
      M.cc_message(channel, 99, (num >> 7) & 0x7F),
      M.cc_message(channel, 98, num & 0x7F),
      M.cc_message(channel, 6, (data14 >> 7) & 0x7F),
      M.cc_message(channel, 38, data14 & 0x7F),
    }
  elseif source.type == "pitchbend" then
    local data14 = M.round(norm * 16383)
    return {
      { 0xE0 | ((channel - 1) & 0x0F), data14 & 0x7F, (data14 >> 7) & 0x7F },
    }
  elseif source.type == "channel-pressure" then
    return {
      { 0xD0 | ((channel - 1) & 0x0F), M.round(norm * 127) },
    }
  elseif source.type == "poly-pressure" then
    return {
      { 0xA0 | ((channel - 1) & 0x0F), tonumber(source.number) & 0x7F, M.round(norm * 127) },
    }
  elseif source.type == "program" then
    return {
      { 0xC0 | ((channel - 1) & 0x0F), M.round(norm * 127) },
    }
  elseif source.type == "note" then
    local scaled = M.round(norm * tonumber(source.max or 127))
    return {
      { 0x90 | ((channel - 1) & 0x0F), tonumber(source.number) & 0x7F, M.clamp(scaled, 0, 127) },
    }
  end
  local scaled = M.round(norm * tonumber(source.max or 127))
  return { M.cc_message(channel, source.number, scaled) }
end

M.FEEDBACK_MODES = { "value", "gate", "range" }

function M.build_feedback_rule_messages(rule, value, prev_lit_note, src_min, src_max)
  local dest = rule and (rule.dest or rule) or nil
  if not rule or not dest then return {}, prev_lit_note end
  local smin = tonumber(src_min) or 0
  local smax = tonumber(src_max) or 127
  if smin > smax then smin, smax = smax, smin end
  local val = M.clamp(tonumber(value) or smin, smin, smax)
  local fb_mode = rule.fb_mode or "value"

  if fb_mode == "range" then
    local lo = tonumber(rule.min) or 0
    local hi = tonumber(rule.max) or 127
    if lo > hi then lo, hi = hi, lo end
    local matched = (val >= lo and val <= hi)
    if rule.invert then matched = not matched end
    if not matched then
      return {}, nil
    end
    local out_v = M.clamp(tonumber(rule.out_val) or 127, 0, 127)
    local lit = (dest.type == "note" and out_v > 0) and ((tonumber(dest.number) or 0) & 0x7F) or nil
    local msg_dest = { port = dest.port, type = dest.type, channel = dest.channel, number = dest.number }
    return M.feedback_messages(msg_dest, out_v), lit
  elseif fb_mode == "gate" then
    local thresh = tonumber(rule.threshold) or 1
    local active = (val >= thresh)
    if rule.invert then active = not active end
    local out_v = active and (tonumber(rule.max) or 127) or (tonumber(rule.min) or 0)
    local msg_dest = { port = dest.port, type = dest.type, channel = dest.channel, number = dest.number }
    return M.feedback_messages(msg_dest, out_v), nil
  end

  local norm = (smax > smin) and M.clamp((val - smin) / (smax - smin), 0, 1) or 0
  if rule.invert then norm = 1 - norm end
  local lo = tonumber(rule.min) or 0
  local hi = tonumber(rule.max) or 127
  local out_v = M.round(lo + norm * (hi - lo))
  local msg_dest = { port = dest.port, type = dest.type, channel = dest.channel, number = dest.number }
  return M.feedback_messages(msg_dest, out_v), nil
end

function M.format_source(source)
  if not source or not source.type or source.type == "none" then return "---" end
  local port_prefix = source.port and ("P" .. tostring(source.port) .. " ") or ""
  if source.type == "cc" then
    return string.format("%sCC%d c%d", port_prefix, source.number or 0, source.channel or 1)
  elseif source.type == "note" then
    return string.format("%sN%d c%d", port_prefix, source.number or 0, source.channel or 1)
  elseif source.type == "nrpn" then
    return string.format("%sNRPN%d c%d", port_prefix, source.number or 0, source.channel or 1)
  elseif source.type == "pitchbend" then
    return string.format("%sPB c%d", port_prefix, source.channel or 1)
  elseif source.type == "channel-pressure" then
    return string.format("%sAT c%d", port_prefix, source.channel or 1)
  elseif source.type == "poly-pressure" then
    return string.format("%sPAT%d c%d", port_prefix, source.number or 0, source.channel or 1)
  elseif source.type == "program" then
    return string.format("%sPC c%d", port_prefix, source.channel or 1)
  end
  return port_prefix .. tostring(source.type)
end

function M.format_source_compact(source)
  if not source or not source.type or source.type == "none" then return "---" end
  local p = source.port and (tostring(source.port) .. ":") or ""
  local ch = tonumber(source.channel) or 1
  local ch_sfx = ch ~= 1 and ("." .. ch) or ""
  if source.type == "cc" then
    return string.format("%sC%d%s", p, source.number or 0, ch_sfx)
  elseif source.type == "note" then
    return string.format("%sN%d%s", p, source.number or 0, ch_sfx)
  elseif source.type == "nrpn" then
    return string.format("%sR%d%s", p, source.number or 0, ch_sfx)
  elseif source.type == "pitchbend" then
    return string.format("%sPB%s", p, ch_sfx)
  elseif source.type == "channel-pressure" then
    return string.format("%sAT%s", p, ch_sfx)
  elseif source.type == "poly-pressure" then
    return string.format("%sPA%d%s", p, source.number or 0, ch_sfx)
  elseif source.type == "program" then
    return string.format("%sPC%s", p, ch_sfx)
  end
  return p .. tostring(source.type)
end

function M.fingerprint(port_id, bytes)
  local n = #bytes
  if n == 3 then
    return port_id .. ":" .. bytes[1] .. ":" .. bytes[2] .. ":" .. bytes[3]
  elseif n == 2 then
    return port_id .. ":" .. bytes[1] .. ":" .. bytes[2]
  elseif n == 1 then
    return port_id .. ":" .. bytes[1]
  end
  local parts = { tostring(port_id) }
  for i = 1, n do
    parts[i + 1] = tostring(bytes[i])
  end
  return table.concat(parts, ":")
end

return M
`,Zf=`-- Read-only Elektron Digitakt II SysEx protocol & dump decoder.
-- Only builds API queries (0x01, 0x02) and read-only dump requests (0x60..0x6e).
-- Contains NO SysEx dump-write (0x5n) code path.

local M = {}

M.ELECTRON_MFR = { 0x00, 0x20, 0x3C }
M.FAMILY_DIGITAKT_II = 0x14
M.PRODUCT_ID_DIGITAKT_II = 42

M.API_TAG = 0x10
M.API_DEVICE = 0x01
M.API_VERSION = 0x02
M.API_RESPONSE = 0x80

M.PATTERN_KIT_REQUEST = 0x60
M.PATTERN_KIT_RESPONSE = 0x50
M.KIT_REQUEST = 0x62
M.KIT_RESPONSE = 0x52
M.PROJECT_SETTINGS_REQUEST = 0x64
M.PROJECT_SETTINGS_RESPONSE = 0x54
M.ACTIVE_PATTERN_KIT_REQUEST = 0x68
M.ACTIVE_PATTERN_KIT_RESPONSE = 0x58
M.ACTIVE_KIT_REQUEST = 0x6A
M.ACTIVE_KIT_RESPONSE = 0x5A
M.KIT_TRACK_SOUND_REQUEST = 0x6B
M.KIT_TRACK_SOUND_RESPONSE = 0x5B

M.PROJECT_SETTINGS_VERSION = 2
M.SETTINGS_ACTIVE_TRACK_OFF = 7
M.SETTINGS_ACTIVE_PATTERN_OFF = 11
M.SETTINGS_AUTO_CH_OFF = 27
M.SETTINGS_TRACK_CH_START = 28
M.SETTINGS_FX_CH_OFF = 44
M.SETTINGS_PROG_CH_IN_CH_OFF = 45
M.SETTINGS_PROG_CH_OUT_CH_OFF = 46
M.SETTINGS_INPUT_FROM_OFF = 49
M.SETTINGS_OUTPUT_TO_OFF = 50
M.SETTINGS_PARAM_OUTPUT_OFF = 51
M.SETTINGS_CLOCK_RX_OFF = 52
M.SETTINGS_CLOCK_TX_OFF = 53
M.SETTINGS_TRANSPORT_RX_OFF = 54
M.SETTINGS_TRANSPORT_TX_OFF = 55
M.SETTINGS_PROG_CH_RX_OFF = 56
M.SETTINGS_PROG_CH_TX_OFF = 57
M.SETTINGS_TRIG_KEY_DEST_OFF = 62
M.SETTINGS_ENCODER_DEST_OFF = 64
M.SETTINGS_MUTE_DEST_OFF = 65
M.SETTINGS_OUTPUT_CH_OFF = 66

M.PATTERN_SIZE = 89088
M.KIT_MAGIC = 0xBEEFBACE
M.SOUND_MAGIC_HEAD = 0xBEEFBACE
M.SOUND_MAGIC_FOOT = 0xBACEF00C
M.SOUND_WRAPPER = 5

local PATTERN_TRACK_START = 4
local PATTERN_TRACK_SIZE = 1184

local KIT_SPECS = {
  [3] = { size = 10240, sounds_offset = 60, sound_size = 341 },
  [4] = { size = 22528, sounds_offset = 60, sound_size = 1109 },
}

function M.uint14(value)
  return { (value >> 7) & 0x7F, value & 0x7F }
end

function M.checksum14(bytes, start_idx, end_idx)
  local sum = 0
  start_idx = start_idx or 1
  end_idx = end_idx or #bytes
  for i = start_idx, end_idx do
    sum = (sum + bytes[i]) & 0x3FFF
  end
  return sum
end

function M.encode7(bytes)
  local out = {}
  local len = #bytes
  local i = 1
  while i <= len do
    local head = 0
    local group = {}
    for bit = 0, 6 do
      if i + bit <= len then
        local b = bytes[i + bit]
        head = head | ((b & 0x80) >> (bit + 1))
        group[#group + 1] = b & 0x7F
      end
    end
    out[#out + 1] = head
    for j = 1, #group do
      out[#out + 1] = group[j]
    end
    i = i + 7
  end
  return out
end

function M.decoded7_len(enc_start, enc_end)
  local span = enc_end - enc_start + 1
  if span <= 0 then return 0 end
  local rem = span % 8
  if rem == 1 then
    return nil, "invalid 7-bit data: trailing header byte without data"
  end
  local extra = rem > 0 and (rem - 1) or 0
  return (span // 8) * 7 + extra
end

function M.decode7(bytes, start_idx, end_idx)
  start_idx = start_idx or 1
  end_idx = end_idx or #bytes
  local dec_len, err = M.decoded7_len(start_idx, end_idx)
  if not dec_len then return nil, err end
  if dec_len == 0 then return {} end
  local out = {}
  local out_idx = 0
  local i = start_idx
  while i <= end_idx do
    local head = bytes[i]
    local limit = math.min(i + 7, end_idx)
    for k = i + 1, limit do
      local shift = k - i
      out_idx = out_idx + 1
      out[out_idx] = (bytes[k] & 0x7F) | ((head << shift) & 0x80)
    end
    i = i + 8
  end
  return out
end

-- O(1) random-access read of a single 8-bit byte (0-based decoded offset) directly
-- from a 7-bit encoded SysEx frame without allocating the full decoded payload.
function M.decode7_byte(raw, enc_start, enc_end, raw_off0)
  if raw_off0 < 0 then return nil end
  local group = raw_off0 // 7
  local rem = raw_off0 % 7
  local head_idx = enc_start + group * 8
  local data_idx = head_idx + 1 + rem
  if data_idx > enc_end then return nil end
  local head = raw[head_idx]
  local data = raw[data_idx]
  if not head or not data then return nil end
  return (data & 0x7F) | ((head << (rem + 1)) & 0x80)
end

function M.build_api_request(message_id, api_id)
  local body = {
    (message_id >> 8) & 0xFF,
    message_id & 0xFF,
    0,
    0,
    api_id & 0xFF,
  }
  local encoded = M.encode7(body)
  local msg = { 0xF0, M.ELECTRON_MFR[1], M.ELECTRON_MFR[2], M.ELECTRON_MFR[3], M.API_TAG, 0x00 }
  for i = 1, #encoded do
    msg[#msg + 1] = encoded[i]
  end
  msg[#msg + 1] = 0xF7
  return msg
end

function M.build_dump_request(dump_type, slot)
  assert(type(dump_type) == "number" and dump_type >= 0x60 and dump_type <= 0x6E,
    "refusing non-read dump opcode")
  slot = math.max(0, math.min(127, math.floor(slot or 0)))
  local msg = {
    0xF0,
    M.ELECTRON_MFR[1], M.ELECTRON_MFR[2], M.ELECTRON_MFR[3],
    M.FAMILY_DIGITAKT_II,
    0x00,
    dump_type,
    0x01,
    0x01,
    slot,
    0x00, 0x00, -- uint14(0)
    0x00, 0x05, -- uint14(5)
    0xF7,
  }
  return msg
end

local function read_c_string(bytes, start_idx, max_idx)
  local chars = {}
  local i = start_idx or 1
  local limit = max_idx or #bytes
  while i <= limit and bytes[i] ~= 0 do
    chars[#chars + 1] = string.char(bytes[i])
    i = i + 1
  end
  return table.concat(chars), i + 1
end

function M.parse_frame(raw, opts)
  local n = #raw
  if n < 6 or raw[1] ~= 0xF0 or raw[n] ~= 0xF7 then
    return { kind = "invalid" }
  end
  if raw[2] ~= M.ELECTRON_MFR[1] or raw[3] ~= M.ELECTRON_MFR[2] or raw[4] ~= M.ELECTRON_MFR[3] then
    return { kind = "foreign" }
  end

  -- Elektron API response (0x10 0x00 ...)
  if raw[5] == M.API_TAG and raw[6] == 0x00 then
    local body, err = M.decode7(raw, 7, n - 1)
    if not body or #body < 5 then
      return { kind = "invalid", error = err }
    end
    local args = {}
    for i = 6, #body do
      args[#args + 1] = body[i]
    end
    return {
      kind = "api",
      message_id = (body[1] << 8) | body[2],
      response_id = (body[3] << 8) | body[4],
      api_id = body[5],
      args = args,
    }
  end

  -- Dump response (e.g. Pattern+Kit 0x50, Kit 0x52, Active Kit Track Sound 0x5B)
  if raw[6] == 0x00 and n >= 15 then
    local enc_start = 11
    local enc_end = n - 5
    local enc_len = enc_end - enc_start + 1
    local expected_sum = ((raw[n - 4] & 0x7F) << 7) | (raw[n - 3] & 0x7F)
    local expected_count = ((raw[n - 2] & 0x7F) << 7) | (raw[n - 1] & 0x7F)
    local checksum_ok = M.checksum14(raw, enc_start, enc_end) == expected_sum
    local count_ok = ((enc_len + 5) & 0x3FFF) == expected_count

    if not checksum_ok or not count_ok then
      return {
        kind = "dump",
        family = raw[5],
        type = raw[7],
        slot = raw[10],
        checksum_ok = checksum_ok,
        count_ok = count_ok,
      }
    end

    local dec_len, err = M.decoded7_len(enc_start, enc_end)
    if not dec_len then
      return {
        kind = "dump",
        family = raw[5],
        type = raw[7],
        slot = raw[10],
        checksum_ok = checksum_ok,
        count_ok = false,
        error = err,
      }
    end

    if opts and opts.lazy then
      return {
        kind = "dump",
        family = raw[5],
        type = raw[7],
        slot = raw[10],
        checksum_ok = checksum_ok,
        count_ok = true,
        decoded_len = dec_len,
        raw = raw,
        enc_start = enc_start,
        enc_end = enc_end,
      }
    end

    local payload, dec_err = M.decode7(raw, enc_start, enc_end)
    return {
      kind = "dump",
      family = raw[5],
      type = raw[7],
      slot = raw[10],
      checksum_ok = checksum_ok,
      count_ok = count_ok and (payload ~= nil),
      decoded_len = payload and #payload or 0,
      payload = payload,
      error = dec_err,
    }
  end

  return { kind = "unknown" }
end

function M.parse_device_args(args)
  if not args or #args < 2 then
    return nil, "", {}
  end
  local product_id = args[1]
  local count = args[2] or 0
  local ids_end = 2 + count
  if #args < ids_end then
    return product_id, "", {}
  end
  local supported_ids = {}
  for i = 3, ids_end do
    supported_ids[#supported_ids + 1] = args[i]
  end
  local name = read_c_string(args, ids_end + 1)
  return product_id, name, supported_ids
end

function M.parse_version_args(args)
  if not args or #args == 0 then
    return "", ""
  end
  local build, next_idx = read_c_string(args, 1)
  local version = read_c_string(args, next_idx)
  return build, version
end

local function make_reader(frame_or_payload)
  if type(frame_or_payload) == "table" and frame_or_payload.sparse then
    local sp = frame_or_payload.sparse
    local dec_len = frame_or_payload.decoded_len or 0
    local function u8(off0)
      if off0 < 0 or off0 >= dec_len then return nil end
      return sp[off0]
    end
    local function u16be(off0)
      local hi = u8(off0)
      local lo = u8(off0 + 1)
      if not hi or not lo then return nil end
      return (hi << 8) | lo
    end
    local function u32be(off0)
      local b0, b1, b2, b3 = u8(off0), u8(off0 + 1), u8(off0 + 2), u8(off0 + 3)
      if not b0 or not b1 or not b2 or not b3 then return nil end
      return (b0 << 24) | (b1 << 16) | (b2 << 8) | b3
    end
    return { len = dec_len, u8 = u8, u16be = u16be, u32be = u32be, sound_foot_off = frame_or_payload.sound_foot_off }
  end

  if type(frame_or_payload) == "table" and frame_or_payload.raw then
    local raw = frame_or_payload.raw
    local enc_start = frame_or_payload.enc_start
    local enc_end = frame_or_payload.enc_end
    local dec_len = frame_or_payload.decoded_len or 0
    local function u8(off0)
      if off0 < 0 or off0 >= dec_len then return nil end
      return M.decode7_byte(raw, enc_start, enc_end, off0)
    end
    local function u16be(off0)
      local hi = u8(off0)
      local lo = u8(off0 + 1)
      if not hi or not lo then return nil end
      return (hi << 8) | lo
    end
    local function u32be(off0)
      local b0, b1, b2, b3 = u8(off0), u8(off0 + 1), u8(off0 + 2), u8(off0 + 3)
      if not b0 or not b1 or not b2 or not b3 then return nil end
      return (b0 << 24) | (b1 << 16) | (b2 << 8) | b3
    end
    return { len = dec_len, u8 = u8, u16be = u16be, u32be = u32be }
  end

  local payload = type(frame_or_payload) == "table" and frame_or_payload.payload or frame_or_payload
  if not payload then return nil end
  local len = #payload
  local function u8(off0)
    if off0 < 0 or off0 >= len then return nil end
    return payload[off0 + 1]
  end
  local function u16be(off0)
    local hi, lo = u8(off0), u8(off0 + 1)
    if not hi or not lo then return nil end
    return (hi << 8) | lo
  end
  local function u32be(off0)
    local b0, b1, b2, b3 = u8(off0), u8(off0 + 1), u8(off0 + 2), u8(off0 + 3)
    if not b0 or not b1 or not b2 or not b3 then return nil end
    return (b0 << 24) | (b1 << 16) | (b2 << 8) | b3
  end
  return { len = len, u8 = u8, u16be = u16be, u32be = u32be }
end

local function eval_bit(set, active_low)
  if active_low then return not set end
  return set
end

local function clamp_param_val(param, val)
  local lo = (param and tonumber(param.min)) or 0
  local hi = (param and tonumber(param.max)) or 127
  if lo > hi then lo, hi = hi, lo end
  if val < lo then return lo end
  if val > hi then return hi end
  return val
end

local function read_param_at(reader, base0, param, track)
  local sx = param and param.sysex
  if not sx or not reader then return nil end
  local pos0 = base0 + sx.offset
  if sx.encoding == "u16be" then
    local stored = reader.u16be(pos0)
    if not stored then return nil end
    return clamp_param_val(param, math.floor(stored * (sx.scale or (1 / 256)) + 0.5))
  elseif sx.encoding == "u16be_track_bit" then
    local raw = reader.u16be(pos0)
    if not raw then return nil end
    local mask = 1 << ((track or 1) - 1)
    local set = (raw & mask) ~= 0
    return eval_bit(set, sx.activeLow) and 1 or 0
  elseif sx.encoding == "bitfield" then
    local raw = reader.u8(pos0)
    if not raw then return nil end
    local set = (raw & sx.mask) ~= 0
    return eval_bit(set, sx.activeLow) and 1 or 0
  else
    local raw = reader.u8(pos0)
    if not raw then return nil end
    if sx.mask then raw = raw & sx.mask end
    if sx.shift then raw = raw >> sx.shift end
    return clamp_param_val(param, raw)
  end
end

local function param_byte_width(sx)
  return (sx.encoding == "u16be" or sx.encoding == "u16be_track_bit") and 2 or 1
end

local function validate_kit_header(reader, kit_base0)
  if reader.len < kit_base0 + 8 then
    return nil, "truncated kit"
  end
  if reader.u32be(kit_base0) ~= M.KIT_MAGIC then
    return nil, "missing kit magic 0xBEEFBACE"
  end
  local kit_ver = reader.u32be(kit_base0 + 4)
  local spec = KIT_SPECS[kit_ver]
  if not spec then
    return nil, "unsupported kit v" .. tostring(kit_ver)
  end
  if reader.len < kit_base0 + spec.size then
    return nil, "truncated kit v" .. tostring(kit_ver)
  end
  return spec
end

local function measure_sound_size(reader, sound_base0, max_size)
  if reader.sound_foot_off and reader.sound_foot_off >= sound_base0 + 31 then
    return (reader.sound_foot_off - sound_base0) + 1
  end
  local min_off = sound_base0 + 28
  local limit = math.min(reader.len - 4, sound_base0 + (max_size or reader.len) - 4)
  for off = min_off, limit do
    if reader.u32be(off) == M.SOUND_MAGIC_FOOT then
      return (off - sound_base0) + 4
    end
  end
  return nil
end

local function sound_struct_valid(reader, sound_base0, sound_size)
  if reader.u32be(sound_base0) ~= M.SOUND_MAGIC_HEAD then
    return false
  end
  if sound_size then
    return reader.u32be(sound_base0 + sound_size - 4) == M.SOUND_MAGIC_FOOT
  end
  return measure_sound_size(reader, sound_base0) ~= nil
end

-- Reads a single parameter value (0..127) from an unpacked 8-bit Pattern+Kit payload
-- or lazy dump frame. Assumes Kit v4 when given a bare payload array.
function M.read_param_from_payload(frame_or_payload, track, param)
  local sx = param and param.sysex
  if not sx or not frame_or_payload then return nil end
  local reader = make_reader(frame_or_payload)
  if not reader then return nil end

  local base0
  if sx.scope == "sound" then
    local spec = validate_kit_header(reader, M.PATTERN_SIZE)
    local sound_size = spec and spec.sound_size or 1109
    local sounds_off = spec and spec.sounds_offset or 60
    base0 = M.PATTERN_SIZE + sounds_off + (track - 1) * sound_size
  elseif sx.scope == "pattern" then
    base0 = (sx.encoding == "u16be_track_bit") and 0 or (PATTERN_TRACK_START + (track - 1) * PATTERN_TRACK_SIZE)
  elseif sx.scope == "kit" then
    base0 = sx.trackStride and (M.PATTERN_SIZE + (track - 1) * sx.trackStride) or M.PATTERN_SIZE
  elseif sx.scope == "settings" then
    base0 = 0
  else
    return nil
  end
  return read_param_at(reader, base0, param, track)
end

local function extract_kit_and_sound(reader, kit_base0, kit_spec, parameters, needed_keys, values)
  local sound_valid = {}
  for _, param in ipairs(parameters) do
    local sx = param.sysex
    if sx then
      if sx.scope == "sound" then
        if sx.offset + param_byte_width(sx) <= kit_spec.sound_size - 4 then
          for track = 1, 16 do
            local key = track .. ":" .. param.id
            if not needed_keys or needed_keys[key] then
              local sbase = kit_base0 + kit_spec.sounds_offset + (track - 1) * kit_spec.sound_size
              if sound_valid[track] == nil then
                sound_valid[track] = sound_struct_valid(reader, sbase, kit_spec.sound_size)
              end
              if sound_valid[track] then
                local v = read_param_at(reader, sbase, param)
                if v ~= nil then values[key] = v end
              end
            end
          end
        end
      elseif sx.scope == "kit" then
        if sx.trackStride then
          for track = 1, 16 do
            local key = track .. ":" .. param.id
            if not needed_keys or needed_keys[key] then
              local koff = (track - 1) * sx.trackStride + sx.offset
              if koff + param_byte_width(sx) <= kit_spec.size then
                local v = read_param_at(reader, kit_base0 + (track - 1) * sx.trackStride, param)
                if v ~= nil then values[key] = v end
              end
            end
          end
        else
          local key = "FX:" .. param.id
          if (not needed_keys or needed_keys[key]) and sx.offset + param_byte_width(sx) <= kit_spec.size then
            local v = read_param_at(reader, kit_base0, param)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end
  end
end

-- Extracts mapped (or all) track values directly from a dump frame (0x50, 0x52, 0x54, 0x5B)
-- with magic/version validation and O(1) sparse decoding when frame.raw is present.
-- Returns values_table, nil OR nil, error_message.
function M.extract_values_from_frame(frame, parameters, needed_keys)
  if not frame or frame.kind ~= "dump" then
    return nil, "not a dump frame"
  end
  local reader = make_reader(frame)
  if not reader then
    return nil, "empty dump"
  end

  local values = {}
  local dump_type = frame.type

  if dump_type == M.PATTERN_KIT_RESPONSE or dump_type == M.ACTIVE_PATTERN_KIT_RESPONSE then
    if reader.len < M.PATTERN_SIZE + 8 then
      return nil, "truncated pattern+kit"
    end
    local pat_ver = reader.u32be(0)
    if pat_ver ~= 3 and pat_ver ~= 4 then
      return nil, "unsupported pattern v" .. tostring(pat_ver)
    end
    local kit_spec, err = validate_kit_header(reader, M.PATTERN_SIZE)
    if not kit_spec then
      return nil, err
    end

    extract_kit_and_sound(reader, M.PATTERN_SIZE, kit_spec, parameters, needed_keys, values)
    for _, param in ipairs(parameters) do
      local sx = param.sysex
      if sx and sx.scope == "pattern" then
        for track = 1, 16 do
          local key = track .. ":" .. param.id
          if not needed_keys or needed_keys[key] then
            local pbase = (sx.encoding == "u16be_track_bit") and 0 or (PATTERN_TRACK_START + (track - 1) * PATTERN_TRACK_SIZE)
            local v = read_param_at(reader, pbase, param, track)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end
    return values
  elseif dump_type == M.KIT_RESPONSE or dump_type == M.ACTIVE_KIT_RESPONSE then
    local kit_spec, err = validate_kit_header(reader, 0)
    if not kit_spec then
      return nil, err
    end
    extract_kit_and_sound(reader, 0, kit_spec, parameters, needed_keys, values)
    return values
  elseif dump_type == M.PROJECT_SETTINGS_RESPONSE then
    if reader.len < 45 then
      return nil, "truncated settings"
    end
    local ver = reader.u32be(0)
    if ver ~= M.PROJECT_SETTINGS_VERSION then
      return nil, "unsupported settings v" .. tostring(ver)
    end
    for _, param in ipairs(parameters) do
      local sx = param.sysex
      if sx and sx.scope == "settings" and sx.offset + param_byte_width(sx) <= reader.len then
        for track = 1, 16 do
          local key = track .. ":" .. param.id
          if not needed_keys or needed_keys[key] then
            local v = read_param_at(reader, 0, param, track)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end
    return values
  elseif dump_type == M.KIT_TRACK_SOUND_RESPONSE then
    local track = (frame.slot or 0) + 1
    if track < 1 or track > 16 then
      return nil, "invalid track index"
    end
    local sound_base0 = nil
    if reader.len >= M.SOUND_WRAPPER + 32 and reader.u32be(M.SOUND_WRAPPER) == M.SOUND_MAGIC_HEAD then
      sound_base0 = M.SOUND_WRAPPER
    elseif reader.len >= 32 and reader.u32be(0) == M.SOUND_MAGIC_HEAD then
      sound_base0 = 0
    end
    if not sound_base0 then
      return nil, "missing sound magic 0xBEEFBACE"
    end
    local sound_size = measure_sound_size(reader, sound_base0)
    if not sound_size then
      return nil, "missing sound foot 0xBACEF00C"
    end
    for _, param in ipairs(parameters) do
      local sx = param.sysex
      if sx and sx.scope == "sound" then
        local key = track .. ":" .. param.id
        if not needed_keys or needed_keys[key] then
          if sx.offset + param_byte_width(sx) <= sound_size - 4 then
            local v = read_param_at(reader, sound_base0, param)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end
    return values
  end

  return nil, "unsupported dump type"
end

function M.extract_all_track_values(payload, parameters)
  local values, err = M.extract_values_from_frame({
    kind = "dump",
    type = M.PATTERN_KIT_RESPONSE,
    payload = payload,
  }, parameters, nil)
  if values then return values end
  -- Fallback for synthetic test payloads without full kit magic
  local out = {}
  for _, param in ipairs(parameters) do
    if param.sysex then
      for track = 1, 16 do
        local v = M.read_param_from_payload(payload, track, param)
        if v ~= nil then
          out[track .. ":" .. param.id] = v
        end
      end
    end
  end
  return out, err
end

function M.format_slot(slot)
  slot = math.max(0, math.min(127, math.floor(slot or 0)))
  local bank = string.char(string.byte("A") + (slot // 16))
  local num = (slot % 16) + 1
  return string.format("%s%02d", bank, num)
end

local function decode_midi_channel(raw_byte)
  if raw_byte == nil then return nil end
  if raw_byte == 0xFF then return 0 end
  if raw_byte >= 0 and raw_byte <= 15 then return raw_byte + 1 end
  return nil
end

local function decode_prog_channel(raw_byte)
  if raw_byte == nil then return nil end
  if raw_byte == 0xFF then return "auto" end
  if raw_byte >= 0 and raw_byte <= 15 then return raw_byte + 1 end
  return nil
end

local DEST_NAMES = { [0] = "int", [1] = "int+ext", [2] = "ext" }
local IO_NAMES = { [0] = "disabled", [1] = "midi", [2] = "usb", [3] = "midi+usb" }

-- Reads Digitakt II MIDI CONFIG (CHANNELS, PORT CONFIG, SYNC) from a 0x54 Project Settings frame.
-- Verified against DT2 hardware dumps:
--   off 27 = Auto Ch, off 28..43 = Track 1..16 Ch, off 44 = FX Control Ch,
--   off 49..57 = Input From, Output To, Param Output, Clock/Transport/ProgCh Rx/Tx,
--   off 62/64/65/66 = Trig Key Dest, Encoder Dest, Mute Dest, Output Ch.
function M.extract_midi_channels_from_settings(frame)
  if not frame or frame.kind ~= "dump" or frame.type ~= M.PROJECT_SETTINGS_RESPONSE then
    return nil, "not a 0x54 settings dump"
  end
  if not frame.checksum_ok or not frame.count_ok then
    return nil, "corrupt 0x54 dump"
  end
  local reader = make_reader(frame)
  if not reader or reader.len < 45 then
    return nil, "truncated 0x54 settings"
  end
  local ver = reader.u32be(0)
  if ver ~= M.PROJECT_SETTINGS_VERSION then
    return nil, "unsupported settings v" .. tostring(ver)
  end

  local auto_ch = decode_midi_channel(reader.u8(M.SETTINGS_AUTO_CH_OFF))
  local fx_ch = decode_midi_channel(reader.u8(M.SETTINGS_FX_CH_OFF))
  if auto_ch == nil or fx_ch == nil then
    return nil, "invalid auto/fx channel byte"
  end

  local track_channels = {}
  for t = 1, 16 do
    local ch = decode_midi_channel(reader.u8(M.SETTINGS_TRACK_CH_START + (t - 1)))
    if ch == nil then
      return nil, "invalid track channel byte"
    end
    track_channels[t] = ch
  end

  local out = {
    version = ver,
    track_channels = track_channels,
    auto_channel = auto_ch,
    fx_channel = fx_ch,
  }

  if reader.len >= 47 then
    out.prog_ch_in_ch = decode_prog_channel(reader.u8(M.SETTINGS_PROG_CH_IN_CH_OFF))
    out.prog_ch_out_ch = decode_prog_channel(reader.u8(M.SETTINGS_PROG_CH_OUT_CH_OFF))
  end

  if reader.len >= 67 then
    local enc_raw = reader.u8(M.SETTINGS_ENCODER_DEST_OFF)
    local trig_raw = reader.u8(M.SETTINGS_TRIG_KEY_DEST_OFF)
    local mute_raw = reader.u8(M.SETTINGS_MUTE_DEST_OFF)
    local out_ch_raw = reader.u8(M.SETTINGS_OUTPUT_CH_OFF)
    local param_out_raw = reader.u8(M.SETTINGS_PARAM_OUTPUT_OFF)
    local in_from_raw = reader.u8(M.SETTINGS_INPUT_FROM_OFF)
    local out_to_raw = reader.u8(M.SETTINGS_OUTPUT_TO_OFF)

    out.port_config = {
      encoder_dest = DEST_NAMES[enc_raw] or enc_raw,
      encoder_tx_enabled = (enc_raw ~= nil and enc_raw >= 1),
      trig_dest = DEST_NAMES[trig_raw] or trig_raw,
      trig_tx_enabled = (trig_raw ~= nil and trig_raw >= 1),
      mute_dest = DEST_NAMES[mute_raw] or mute_raw,
      mute_tx_enabled = (mute_raw ~= nil and mute_raw >= 1),
      output_ch = (out_ch_raw == 0 and "auto") or (out_ch_raw == 1 and "trk") or out_ch_raw,
      param_output = (param_out_raw == 0 and "nrpn") or (param_out_raw == 1 and "cc") or param_out_raw,
      input_from = IO_NAMES[in_from_raw] or in_from_raw,
      output_to = IO_NAMES[out_to_raw] or out_to_raw,
    }
    out.sync = {
      clock_rx = reader.u8(M.SETTINGS_CLOCK_RX_OFF) == 1,
      clock_tx = reader.u8(M.SETTINGS_CLOCK_TX_OFF) == 1,
      transport_rx = reader.u8(M.SETTINGS_TRANSPORT_RX_OFF) == 1,
      transport_tx = reader.u8(M.SETTINGS_TRANSPORT_TX_OFF) == 1,
      prog_ch_rx = reader.u8(M.SETTINGS_PROG_CH_RX_OFF) == 1,
      prog_ch_tx = reader.u8(M.SETTINGS_PROG_CH_TX_OFF) == 1,
    }
  end

  return out
end

M.extract_midi_config_from_settings = M.extract_midi_channels_from_settings

-- Reads the active pattern slot index (0..127 -> A01..H16) from a 0x54 Project Settings frame.
-- Verified against DT2 hardware dumps across A01 -> A02 -> A05 (settings+11: 0x00 -> 0x01 -> 0x04).
function M.extract_active_pattern_from_settings(frame)
  if not frame or frame.kind ~= "dump" or frame.type ~= M.PROJECT_SETTINGS_RESPONSE then
    return nil
  end
  if not frame.checksum_ok or not frame.count_ok then
    return nil
  end
  local reader = make_reader(frame)
  if not reader or reader.len <= M.SETTINGS_ACTIVE_PATTERN_OFF then
    return nil
  end
  if reader.u32be(0) ~= M.PROJECT_SETTINGS_VERSION then
    return nil
  end
  local slot = reader.u8(M.SETTINGS_ACTIVE_PATTERN_OFF)
  if slot and slot >= 0 and slot <= 127 then
    return slot
  end
  return nil
end

-- Verified against DT2 OS 1.17 hardware dumps across Tracks 1..16 (settings+7 & settings+88: 0x00..0x0F).
function M.extract_active_track_from_settings(frame)
  if not frame or frame.kind ~= "dump" or frame.type ~= M.PROJECT_SETTINGS_RESPONSE then
    return nil
  end
  if not frame.checksum_ok or not frame.count_ok then
    return nil
  end
  local reader = make_reader(frame)
  if not reader or reader.len <= M.SETTINGS_ACTIVE_TRACK_OFF then
    return nil
  end
  if reader.u32be(0) ~= M.PROJECT_SETTINGS_VERSION then
    return nil
  end
  local idx = reader.u8(M.SETTINGS_ACTIVE_TRACK_OFF)
  if idx and idx >= 0 and idx <= 15 then
    return idx + 1
  end
  return nil
end

-- Precomputes a sparse 0-based byte offset watch map (plus filtered parameter list)
-- so StreamParser captures only required bytes on the fly without buffering 128 KB.
function M.build_watch_map(dump_type, parameters, needed_keys, track_hint)
  local watch = {}
  local params_out = {}

  local function mark_range(off0, len)
    for i = 0, len - 1 do
      watch[off0 + i] = true
    end
  end

  local is_pat_kit_type = (dump_type == M.PATTERN_KIT_RESPONSE or dump_type == M.ACTIVE_PATTERN_KIT_RESPONSE)
  local is_kit_type = (dump_type == M.KIT_RESPONSE or dump_type == M.ACTIVE_KIT_RESPONSE)

  if is_pat_kit_type then
    mark_range(0, 4) -- pat_ver
    mark_range(M.PATTERN_SIZE, 8) -- KIT_MAGIC + kit_ver
  elseif is_kit_type then
    mark_range(0, 8) -- KIT_MAGIC + kit_ver
  elseif dump_type == M.PROJECT_SETTINGS_RESPONSE then
    mark_range(0, 4) -- PROJECT_SETTINGS_VERSION
    mark_range(M.SETTINGS_ACTIVE_TRACK_OFF, 1) -- active track index (0..15)
    mark_range(M.SETTINGS_ACTIVE_PATTERN_OFF, 1) -- active pattern slot (0..127)
    mark_range(M.SETTINGS_AUTO_CH_OFF, 40) -- Track/Auto/FX channels (27..44) + Port Config & Sync (49..66)
  elseif dump_type == M.KIT_TRACK_SOUND_RESPONSE then
    mark_range(0, 4)
    mark_range(M.SOUND_WRAPPER, 4)
  else
    return { watch = watch, params = params_out }
  end

  local kit_base = is_pat_kit_type and M.PATTERN_SIZE or 0
  local sound_guards_added = {}

  local function mark_sound_guard(track, spec_ver, spec)
    local gk = spec_ver * 32 + track
    if sound_guards_added[gk] then return end
    sound_guards_added[gk] = true
    local sbase = kit_base + spec.sounds_offset + (track - 1) * spec.sound_size
    mark_range(sbase, 4)
    mark_range(sbase + spec.sound_size - 4, 4)
  end

  for _, param in ipairs(parameters or {}) do
    local sx = param.sysex
    if sx then
      local w = param_byte_width(sx)
      local used = false

      if sx.scope == "sound" and (is_pat_kit_type or is_kit_type or dump_type == M.KIT_TRACK_SOUND_RESPONSE) then
        if dump_type == M.KIT_TRACK_SOUND_RESPONSE then
          local t_lo = track_hint or 1
          local t_hi = track_hint or 16
          for track = t_lo, t_hi do
            if not needed_keys or needed_keys[track .. ":" .. param.id] then
              used = true
              mark_range(sx.offset, w)
              mark_range(M.SOUND_WRAPPER + sx.offset, w)
            end
          end
        else
          for track = 1, 16 do
            if not needed_keys or needed_keys[track .. ":" .. param.id] then
              used = true
              for spec_ver, spec in pairs(KIT_SPECS) do
                if sx.offset + w <= spec.sound_size - 4 then
                  mark_sound_guard(track, spec_ver, spec)
                  local sbase = kit_base + spec.sounds_offset + (track - 1) * spec.sound_size
                  mark_range(sbase + sx.offset, w)
                end
              end
            end
          end
        end
      elseif sx.scope == "kit" and (is_pat_kit_type or is_kit_type) then
        if sx.trackStride then
          for track = 1, 16 do
            if not needed_keys or needed_keys[track .. ":" .. param.id] then
              used = true
              mark_range(kit_base + (track - 1) * sx.trackStride + sx.offset, w)
            end
          end
        elseif not needed_keys or needed_keys["FX:" .. param.id] then
          used = true
          mark_range(kit_base + sx.offset, w)
        end
      elseif sx.scope == "pattern" and is_pat_kit_type then
        for track = 1, 16 do
          if not needed_keys or needed_keys[track .. ":" .. param.id] then
            used = true
            local pbase = (sx.encoding == "u16be_track_bit") and 0 or (PATTERN_TRACK_START + (track - 1) * PATTERN_TRACK_SIZE)
            mark_range(pbase + sx.offset, w)
          end
        end
      elseif sx.scope == "settings" and dump_type == M.PROJECT_SETTINGS_RESPONSE then
        for track = 1, 16 do
          if not needed_keys or needed_keys[track .. ":" .. param.id] then
            used = true
            mark_range(sx.offset, w)
            break
          end
        end
      end

      if used then
        params_out[#params_out + 1] = param
      end
    end
  end

  return { watch = watch, params = params_out }
end

-- Streaming SysEx accumulator for fragmented MIDI callbacks (0xF0..0xF7).
-- When opts.streaming or opts.get_stream_spec is enabled, parses 128 KB dumps in a
-- single zero-buffer pass (early header reject + incremental checksum + sparse capture).
local MAX_SYSEX_BYTES = 262144
local StreamParser = {}
StreamParser.__index = StreamParser

function StreamParser.new(opts)
  return setmetatable({ buffer = nil, opts = opts, last_abort = nil }, StreamParser)
end

function StreamParser:reset()
  self.buffer = nil
  self.last_abort = nil
end

function StreamParser:is_active()
  return self.buffer ~= nil
end

local function make_streaming_state()
  return {
    mode = "header",
    hdr = { 0xF0 },
    hdr_len = 1,
    raw_len = 1,
    buf = nil,
    family = nil,
    dump_type = nil,
    slot = nil,
    r1 = 0, r2 = 0, r3 = 0, r4 = 0, rlen = 0,
    sum14 = 0,
    enc_len = 0,
    gpos = 0,
    ghead = 0,
    dec_off = 0,
    sig32 = 0,
    foot_off = nil,
    track_foot = false,
    sparse = nil,
    watch = nil,
    params = nil,
  }
end

local function finish_stream_frame(st)
  if st.mode == "skip" then
    return {
      kind = "dump",
      skipped = true,
      family = st.family,
      type = st.dump_type,
      slot = st.slot,
      raw_len = (st.raw_len or 0) + 1,
    }
  end
  local rlen = st.rlen
  local expected_sum = ((st.r1 & 0x7F) << 7) | (st.r2 & 0x7F)
  local expected_cnt = ((st.r3 & 0x7F) << 7) | (st.r4 & 0x7F)
  local checksum_ok = (rlen == 4) and (st.sum14 == expected_sum)
  local count_ok = (rlen == 4) and (((st.enc_len + 5) & 0x3FFF) == expected_cnt) and (st.gpos ~= 1)
  local valid = checksum_ok and count_ok
  return {
    kind = "dump",
    streaming = true,
    family = st.family,
    type = st.dump_type,
    slot = st.slot,
    checksum_ok = checksum_ok,
    count_ok = count_ok,
    decoded_len = st.dec_off,
    raw_len = (st.raw_len or 0) + 1,
    sparse = valid and st.sparse or nil,
    sound_foot_off = valid and st.foot_off or nil,
    params = st.params,
  }
end

local EMPTY_FRAMES = {}

local function append_frame(completed, frame)
  if not completed then
    return { frame }
  end
  completed[#completed + 1] = frame
  return completed
end

function StreamParser:push_streaming(bytes)
  local opts = self.opts or {}
  local max_bytes = opts.max_bytes or MAX_SYSEX_BYTES
  local get_spec = opts.get_stream_spec
  local completed = nil
  local leftover = nil
  local n = #bytes
  local st = self.buffer

  local i = 1
  while i <= n do
    if st and st.mode == "drop" then
      while i <= n do
        local b = bytes[i]
        if b < 0x80 or b >= 0xF8 then
          i = i + 1
        elseif b == 0xF7 then
          st = nil
          i = i + 1
          break
        elseif b == 0xF0 then
          st = make_streaming_state()
          i = i + 1
          break
        else
          st = nil
          leftover = {}
          for j = i, n do leftover[#leftover + 1] = bytes[j] end
          i = n + 1
          break
        end
      end
    elseif st and st.mode == "skip" then
      local raw_len = st.raw_len
      while i <= n do
        local b = bytes[i]
        if b < 0x80 then
          raw_len = raw_len + 1
          if raw_len >= max_bytes then
            st = { mode = "drop" }
            i = i + 1
            break
          end
          i = i + 1
        elseif b >= 0xF8 then
          i = i + 1
        elseif b == 0xF7 then
          completed = append_frame(completed, finish_stream_frame(st))
          st = nil
          i = i + 1
          break
        elseif b == 0xF0 then
          st = make_streaming_state()
          i = i + 1
          break
        else
          st = nil
          leftover = {}
          for j = i, n do leftover[#leftover + 1] = bytes[j] end
          i = n + 1
          break
        end
      end
      if st and st.mode == "skip" then
        st.raw_len = raw_len
      end
    elseif st and st.mode == "stream" then
      -- Tight register-cached inner loop for dump payloads
      local r1, r2, r3, r4 = st.r1, st.r2, st.r3, st.r4
      local rlen = st.rlen
      local sum14 = st.sum14
      local enc_len = st.enc_len
      local gpos = st.gpos
      local ghead = st.ghead
      local dec_off = st.dec_off
      local raw_len = st.raw_len
      local watch = st.watch
      local sparse = st.sparse
      local track_foot = st.track_foot
      local sig32 = st.sig32
      local foot_off = st.foot_off

      while i <= n do
        local b = bytes[i]
        if b < 0x80 then
          raw_len = raw_len + 1
          if raw_len >= max_bytes then
            st = { mode = "drop" }
            i = i + 1
            break
          end
          if rlen < 4 then
            rlen = rlen + 1
            if rlen == 1 then r1 = b
            elseif rlen == 2 then r2 = b
            elseif rlen == 3 then r3 = b
            else r4 = b end
          else
            local pb = r1
            r1, r2, r3, r4 = r2, r3, r4, b
            sum14 = (sum14 + pb) & 0x3FFF
            enc_len = enc_len + 1
            if gpos == 0 then
              ghead = pb
              gpos = 1
            else
              if track_foot then
                local v = (pb & 0x7F) | ((ghead << gpos) & 0x80)
                if watch[dec_off] then sparse[dec_off] = v end
                sig32 = ((sig32 << 8) | v) & 0xFFFFFFFF
                if not foot_off and dec_off >= 31 and sig32 == M.SOUND_MAGIC_FOOT then
                  foot_off = dec_off
                  sparse[dec_off - 3] = (sig32 >> 24) & 0xFF
                  sparse[dec_off - 2] = (sig32 >> 16) & 0xFF
                  sparse[dec_off - 1] = (sig32 >> 8) & 0xFF
                  sparse[dec_off] = sig32 & 0xFF
                end
              elseif watch[dec_off] then
                sparse[dec_off] = (pb & 0x7F) | ((ghead << gpos) & 0x80)
              end
              dec_off = dec_off + 1
              gpos = gpos + 1
              if gpos == 8 then gpos = 0 end
            end
          end
          i = i + 1
        elseif b >= 0xF8 then
          i = i + 1
        elseif b == 0xF7 then
          st.r1, st.r2, st.r3, st.r4 = r1, r2, r3, r4
          st.rlen = rlen
          st.sum14 = sum14
          st.enc_len = enc_len
          st.gpos = gpos
          st.ghead = ghead
          st.dec_off = dec_off
          st.raw_len = raw_len
          st.sig32 = sig32
          st.foot_off = foot_off
          completed = append_frame(completed, finish_stream_frame(st))
          st = nil
          i = i + 1
          break
        elseif b == 0xF0 then
          local abort_info = { reason = "nested_sysex", mode = st.mode, dump_type = st.dump_type, slot = st.slot, raw_len = raw_len }
          self.last_abort = abort_info
          if opts.on_abort then opts.on_abort(abort_info) end
          st = make_streaming_state()
          i = i + 1
          break
        else
          -- Channel/common status aborts incomplete SysEx; preserve remaining bytes.
          local abort_info = { reason = "channel_status", status = b, mode = st.mode, dump_type = st.dump_type, slot = st.slot, raw_len = raw_len }
          self.last_abort = abort_info
          if opts.on_abort then opts.on_abort(abort_info) end
          st = nil
          leftover = {}
          for j = i, n do leftover[#leftover + 1] = bytes[j] end
          i = n + 1
          break
        end
      end

      if st and st.mode == "stream" then
        st.r1, st.r2, st.r3, st.r4 = r1, r2, r3, r4
        st.rlen = rlen
        st.sum14 = sum14
        st.enc_len = enc_len
        st.gpos = gpos
        st.ghead = ghead
        st.dec_off = dec_off
        st.raw_len = raw_len
        st.sig32 = sig32
        st.foot_off = foot_off
      end
    else
      local b = bytes[i]
      if b >= 0xF8 then
        i = i + 1
      elseif b == 0xF0 then
        if st then
          local abort_info = { reason = "nested_sysex", mode = st.mode, dump_type = st.dump_type, slot = st.slot, raw_len = st.raw_len }
          self.last_abort = abort_info
          if opts.on_abort then opts.on_abort(abort_info) end
        end
        st = make_streaming_state()
        i = i + 1
      elseif st then
        if b == 0xF7 then
          if st.mode == "header" then
            st.hdr[#st.hdr + 1] = 0xF7
            completed = append_frame(completed, M.parse_frame(st.hdr, opts))
          elseif st.mode == "raw" then
            st.buf[#st.buf + 1] = 0xF7
            completed = append_frame(completed, M.parse_frame(st.buf, opts))
          else -- skip
            completed = append_frame(completed, finish_stream_frame(st))
          end
          st = nil
          i = i + 1
        elseif b >= 0x80 then
          local abort_info = { reason = "channel_status", status = b, mode = st.mode, dump_type = st.dump_type, slot = st.slot, raw_len = st.raw_len }
          self.last_abort = abort_info
          if opts.on_abort then opts.on_abort(abort_info) end
          st = nil
          leftover = {}
          for j = i, n do leftover[#leftover + 1] = bytes[j] end
          break
        elseif st.raw_len >= max_bytes then
          st = nil
          i = i + 1
        else
          st.raw_len = st.raw_len + 1
          if st.mode == "header" then
            st.hdr_len = st.hdr_len + 1
            st.hdr[st.hdr_len] = b
            if st.hdr_len == 10 then
              local h = st.hdr
              if h[2] == M.ELECTRON_MFR[1] and h[3] == M.ELECTRON_MFR[2] and h[4] == M.ELECTRON_MFR[3]
                and h[5] == M.FAMILY_DIGITAKT_II and h[6] == 0x00 then
                st.family = h[5]
                st.dump_type = h[7]
                st.slot = h[10]
                local spec = nil
                if get_spec then
                  spec = get_spec(st.family, st.dump_type, st.slot)
                elseif opts.watch_parameters then
                  local th = (st.dump_type == M.KIT_TRACK_SOUND_RESPONSE) and ((st.slot or 0) + 1) or nil
                  spec = M.build_watch_map(st.dump_type, opts.watch_parameters, opts.needed_keys, th)
                end
                if spec == false then
                  st.mode = "skip"
                  st.hdr = nil
                elseif type(spec) == "table" and spec.watch then
                  st.mode = "stream"
                  st.hdr = nil
                  st.watch = spec.watch
                  st.params = spec.params
                  st.track_foot = (st.dump_type == M.KIT_TRACK_SOUND_RESPONSE)
                  st.sparse = {}
                else
                  st.mode = "raw"
                  st.buf = st.hdr
                  st.hdr = nil
                end
              else
                st.mode = "raw"
                st.buf = st.hdr
                st.hdr = nil
              end
            end
          elseif st.mode == "raw" then
            st.buf[#st.buf + 1] = b
          end
          i = i + 1
        end
      else
        leftover = {}
        for j = i, n do leftover[#leftover + 1] = bytes[j] end
        break
      end
    end
  end

  self.buffer = st
  return completed or EMPTY_FRAMES, leftover
end

function StreamParser:push(bytes)
  if self.opts and (self.opts.streaming or self.opts.get_stream_spec) then
    return self:push_streaming(bytes)
  end
  local completed = {}
  local leftover = nil
  for i = 1, #bytes do
    local b = bytes[i]
    if b >= 0xF8 then
      -- Ignore MIDI clock / active sensing inside SysEx.
    elseif b == 0xF0 then
      self.buffer = { 0xF0 }
    elseif self.buffer == "drop" then
      if b == 0xF7 then
        self.buffer = nil
      elseif b >= 0x80 then
        self.buffer = nil
        leftover = {}
        for j = i, #bytes do
          leftover[#leftover + 1] = bytes[j]
        end
        break
      end
    elseif self.buffer then
      if b == 0xF7 then
        self.buffer[#self.buffer + 1] = 0xF7
        completed[#completed + 1] = M.parse_frame(self.buffer, self.opts)
        self.buffer = nil
      elseif b >= 0x80 then
        -- Unexpected channel/common status aborts incomplete SysEx; preserve remaining bytes.
        self.buffer = nil
        leftover = {}
        for j = i, #bytes do
          leftover[#leftover + 1] = bytes[j]
        end
        break
      elseif #self.buffer >= MAX_SYSEX_BYTES then
        -- Drop runaway/unterminated SysEx streams until EOX or next status.
        self.buffer = "drop"
      else
        self.buffer[#self.buffer + 1] = b
      end
    elseif b < 0xF8 then
      leftover = {}
      for j = i, #bytes do
        leftover[#leftover + 1] = bytes[j]
      end
      break
    end
  end
  return completed, leftover
end

M.StreamParser = StreamParser

return M
`,ep=`-- Deterministic half-duplex SysEx transport channel for Elektron Digitakt II.
-- Guarantees:
--   * Explicit channel lifecycle (CLOSED / IDLE / QUIET_WAIT / TX_WAIT_FIRST_BYTE / RX_STREAMING / DRAINING / COOLDOWN)
--   * Strictly 1 atomic SysEx step in flight at any time
--   * Priority queue with coalescing, in-place upgrade, and inter-step preemption
--   * Separate first-byte and byte-stall timeouts + instant channel-MIDI abort detection
--   * Mandatory DRAINING phase after any error/abort/cancel so stale tail bytes never poison the next request
--   * Zero norns globals; fully injectable clock & MIDI transport for unit/fuzz tests.

local M = {}
M.__index = M

M.FSM = {
  CLOSED = "CLOSED",
  IDLE = "IDLE",
  QUIET_WAIT = "QUIET_WAIT",
  TX_WAIT_FIRST_BYTE = "TX_WAIT_FIRST_BYTE",
  RX_STREAMING = "RX_STREAMING",
  DRAINING = "DRAINING",
  COOLDOWN = "COOLDOWN",
}

local DEFAULT_CONFIG = {
  inter_step_gap_ms = 30,
  inter_job_gap_ms = 120,
  drain_quiet_ms = 200,
  max_drain_ms = 1500,
  first_byte_timeout_ms = 800,
  rx_stall_timeout_ms = 500,
  max_rx_ms = 8000,
  midi_quiet_ms = 70,
}

local function merge_config(cfg)
  local out = {}
  for k, v in pairs(DEFAULT_CONFIG) do out[k] = v end
  if type(cfg) == "table" then
    for k, v in pairs(cfg) do out[k] = v end
  end
  return out
end

function M.new(deps)
  assert(deps and deps.sysex, "SyncChannel requires deps.sysex")
  local self = setmetatable({
    sx = deps.sysex,
    send_midi = deps.send_midi or function() end,
    now_ms = deps.now_ms or function() return math.floor(os.clock() * 1000) end,
    get_stream_spec = deps.get_stream_spec,
    on_event = deps.on_event or function() end,
    on_unsolicited = deps.on_unsolicited,
    config = merge_config(deps.config),

    fsm = M.FSM.CLOSED,
    paused = false,
    next_job_id = 1,
    next_msg_id = 20000,
    queue = {},
    active = nil,

    cooldown_until = 0,
    drain_started_at = 0,
    drain_last_sysex_at = 0,
    last_ch_midi_at = nil,
    last_done_at = nil,

    stats = {
      tx_reqs = 0,
      rx_ok = 0,
      rx_corrupt = 0,
      rx_aborted_midi = 0,
      rx_aborted_nested = 0,
      rx_timeout_first = 0,
      rx_timeout_stall = 0,
      rx_unsolicited = 0,
      ch_midi_during_rx = 0,
      drained = 0,
      upgraded = 0,
      coalesced = 0,
      preempted = 0,
      last_rtt_ms = nil,
      avg_rtt_ms = nil,
      rtt_samples = 0,
      last_dump_bytes = 0,
    },
  }, M)

  self.parser = self.sx.StreamParser.new({
    streaming = true,
    get_stream_spec = function(family, dump_type, slot)
      return self:_on_stream_header(family, dump_type, slot)
    end,
    on_abort = function(info)
      self:_on_stream_abort(info)
    end,
  })

  return self
end

function M:_emit(kind, data)
  if self.on_event then
    self.on_event(kind, data)
  end
end

function M:_set_fsm(next_fsm, reason)
  if self.fsm == next_fsm then return end
  local prev = self.fsm
  self.fsm = next_fsm
  self:_emit("fsm", { prev = prev, fsm = next_fsm, reason = reason })
end

function M:_take_msg_id()
  local id = self.next_msg_id
  self.next_msg_id = (id >= 0xFFFF) and 20000 or (id + 1)
  return id
end

function M:_record_rtt(rtt_ms)
  self.stats.last_rtt_ms = rtt_ms
  local n = self.stats.rtt_samples + 1
  self.stats.rtt_samples = n
  if not self.stats.avg_rtt_ms then
    self.stats.avg_rtt_ms = rtt_ms
  else
    -- Exponential moving average (alpha = 0.25)
    self.stats.avg_rtt_ms = math.floor(self.stats.avg_rtt_ms * 0.75 + rtt_ms * 0.25 + 0.5)
  end
end

function M:is_open()
  return self.fsm ~= M.FSM.CLOSED
end

function M:is_rx_active()
  return self.fsm == M.FSM.RX_STREAMING
end

function M:open()
  if self.fsm ~= M.FSM.CLOSED then return false end
  self.parser:reset()
  self.active = nil
  self.paused = false
  self.cooldown_until = 0
  self:_set_fsm(M.FSM.IDLE, "open")
  return true
end

function M:close(opts)
  if self.fsm == M.FSM.CLOSED then return false end
  local clear_queue = (opts == nil) or (opts.clear_queue ~= false)
  if self.active then
    local act = self.active
    self.active = nil
    if act.job.on_fail then
      act.job.on_fail("closed", act.job)
    end
    self:_emit("job_fail", { job = act.job, reason = "closed" })
  end
  if clear_queue then
    self.queue = {}
  end
  self.parser:reset()
  self.paused = false
  self:_set_fsm(M.FSM.CLOSED, "close")
  return true
end

function M:pause()
  self.paused = true
  if self.fsm == M.FSM.QUIET_WAIT then
    self:_set_fsm(M.FSM.IDLE, "pause")
  end
end

function M:resume()
  self.paused = false
end

function M:set_config(patch)
  if type(patch) ~= "table" then return end
  for k, v in pairs(patch) do
    if DEFAULT_CONFIG[k] ~= nil then
      self.config[k] = v
    end
  end
end

function M:cancel(key_or_id)
  local removed = 0
  local next_q = {}
  for _, j in ipairs(self.queue) do
    if j.key == key_or_id or j.id == key_or_id then
      removed = removed + 1
    else
      next_q[#next_q + 1] = j
    end
  end
  self.queue = next_q

  if self.active and (self.active.job.key == key_or_id or self.active.job.id == key_or_id) then
    self.active.superseded = true
    removed = removed + 1
    if self.fsm == M.FSM.TX_WAIT_FIRST_BYTE or self.fsm == M.FSM.RX_STREAMING then
      self:_enter_draining(self.now_ms(), "cancelled")
    end
  end
  return removed
end

function M:enqueue(job)
  if self.fsm == M.FSM.CLOSED then
    return nil, "rejected_closed"
  end
  assert(type(job) == "table" and job.key, "SyncChannel:enqueue requires job.key")
  local now = self.now_ms()
  local entry = {
    id = self.next_job_id,
    key = job.key,
    priority = job.priority or 2,
    not_before_ms = job.not_before_ms or (now + (job.debounce_ms or 0)),
    quiet_midi = job.quiet_midi == true,
    silent = job.silent == true,
    interruptible = job.interruptible == true,
    max_retries = (job.max_retries ~= nil) and job.max_retries or 1,
    supersedes_keys = job.supersedes_keys,
    upgrade_dump_type = job.upgrade_dump_type,
    steps = job.steps,
    build_steps = job.build_steps,
    on_step_ok = job.on_step_ok,
    on_done = job.on_done,
    on_fail = job.on_fail,
    meta = job.meta,
  }
  self.next_job_id = self.next_job_id + 1

  -- 1. Check in-place upgrade of an in-flight lower-priority step (e.g. track_poll 0x54 -> manual/settings 0x54)
  if self.active and not self.active.superseded
    and (self.fsm == M.FSM.TX_WAIT_FIRST_BYTE or self.fsm == M.FSM.RX_STREAMING)
    and entry.upgrade_dump_type ~= nil
    and self.active.step and self.active.step.kind == "dump"
    and self.active.step.expected_type == entry.upgrade_dump_type
    and entry.priority < self.active.job.priority then
    local act = self.active
    act.job.priority = entry.priority
    act.job.silent = act.job.silent and entry.silent
    act.job.max_retries = math.max(act.job.max_retries or 0, entry.max_retries or 0)
    act.retries_left = math.max(act.retries_left or 0, entry.max_retries or 0)
    local prev_step_ok = act.job.on_step_ok
    local new_step_ok = entry.on_step_ok
    act.job.on_step_ok = function(frame, step, j)
      if prev_step_ok then prev_step_ok(frame, step, j) end
      if new_step_ok then new_step_ok(frame, step, j) end
    end
    local prev_done = act.job.on_done
    local new_done = entry.on_done
    act.job.on_done = function(j)
      if prev_done then prev_done(j) end
      if new_done then new_done(j) end
    end
    local prev_fail = act.job.on_fail
    local new_fail = entry.on_fail
    act.job.on_fail = function(reason, j)
      if prev_fail then prev_fail(reason, j) end
      if new_fail then new_fail(reason, j) end
    end
    self.stats.upgraded = self.stats.upgraded + 1
    self:_emit("job_upgraded", { active = act.job, by = entry })
    return act.job.id, "upgraded"
  end

  -- 2. Supersede lower-priority queued keys if requested
  if entry.supersedes_keys then
    local kept = {}
    for _, qj in ipairs(self.queue) do
      if not entry.supersedes_keys[qj.key] then
        kept[#kept + 1] = qj
      end
    end
    self.queue = kept
    if self.active and entry.supersedes_keys[self.active.job.key] then
      self.active.superseded = true
    end
  end

  -- 3. Coalesce by key
  for i, qj in ipairs(self.queue) do
    if qj.key == entry.key then
      self.queue[i] = entry
      self.stats.coalesced = self.stats.coalesced + 1
      self:_emit("job_coalesced", { job = entry, replaced = qj.id })
      return entry.id, "coalesced"
    end
  end

  self.queue[#self.queue + 1] = entry
  self:_emit("job_queued", { job = entry })

  -- Fast-path immediate start if channel is IDLE and job has no debounce/midi wait
  if self.fsm == M.FSM.IDLE and not self.paused and now >= entry.not_before_ms then
    self:_try_start_next_job(now)
    if self.active and self.active.job.id == entry.id then
      return entry.id, "started"
    end
  end
  return entry.id, "queued"
end

function M:_pick_ready_job(now)
  local best_idx = nil
  local best = nil
  for i, j in ipairs(self.queue) do
    if now >= (j.not_before_ms or 0) then
      if not best or j.priority < best.priority or (j.priority == best.priority and j.id < best.id) then
        best = j
        best_idx = i
      end
    end
  end
  return best_idx, best
end

function M:_has_preempting_job(now, cur_job)
  local _, best = self:_pick_ready_job(now)
  if not best then return false end
  return best.priority < cur_job.priority or best.key == cur_job.key
end

function M:_try_start_next_job(now)
  if self.paused then return false end
  local idx, job = self:_pick_ready_job(now)
  if not job then
    if self.fsm == M.FSM.QUIET_WAIT then
      self:_set_fsm(M.FSM.IDLE, "queue_empty")
    end
    return false
  end

  -- Enforce quiet conditions (parser idle + midi_quiet_ms for quiet_midi jobs)
  if self.parser:is_active() then
    self:_set_fsm(M.FSM.QUIET_WAIT, "parser_busy")
    return false
  end
  if job.quiet_midi and self.last_ch_midi_at and (now - self.last_ch_midi_at) < self.config.midi_quiet_ms then
    self:_set_fsm(M.FSM.QUIET_WAIT, "midi_busy")
    return false
  end

  table.remove(self.queue, idx)
  local steps = job.steps
  if type(job.build_steps) == "function" then
    steps = job.build_steps(job)
  end
  if not steps or #steps == 0 then
    if job.on_done then job.on_done(job) end
    self:_emit("job_ok", { job = job, steps = 0 })
    self:_set_fsm(M.FSM.IDLE, "empty_job")
    return true
  end

  self.active = {
    job = job,
    steps = steps,
    step_idx = 1,
    step = nil,
    retries_left = job.max_retries or 0,
    tx_at = 0,
    rx_started_at = 0,
    last_rx_byte_at = 0,
    rx_bytes = 0,
    superseded = false,
  }
  self:_start_current_step(now)
  return true
end

function M:_start_current_step(now)
  local act = self.active
  if not act then return end
  local step = act.steps[act.step_idx]
  if not step then
    self:_finish_active_job(now)
    return
  end
  act.step = step
  act.tx_at = now
  act.rx_started_at = 0
  act.last_rx_byte_at = now
  act.rx_bytes = 0

  local pkt
  if step.kind == "api" then
    step.msg_id = self:_take_msg_id()
    pkt = self.sx.build_api_request(step.msg_id, step.api_id)
  else
    pkt = self.sx.build_dump_request(step.request_type, step.expected_slot or 0)
  end

  self.stats.tx_reqs = self.stats.tx_reqs + 1
  self:_set_fsm(M.FSM.TX_WAIT_FIRST_BYTE, step.label or step.kind)
  self:_emit("step_tx", { job = act.job, step = step, step_idx = act.step_idx, total_steps = #act.steps })
  self.send_midi(pkt)
end

function M:_finish_active_job(now)
  local act = self.active
  self.active = nil
  self.last_done_at = now
  self.cooldown_until = now + self.config.inter_job_gap_ms
  self:_set_fsm(M.FSM.COOLDOWN, "job_done")
  if act then
    if act.job.on_done then act.job.on_done(act.job) end
    self:_emit("job_ok", { job = act.job, steps = #act.steps })
  end
end

function M:_enter_draining(now, reason)
  local act = self.active
  self.drain_started_at = now
  self.drain_last_sysex_at = now
  self:_set_fsm(M.FSM.DRAINING, reason)

  if not act then return end
  if not act.superseded and (act.retries_left or 0) > 0 then
    act.retries_left = act.retries_left - 1
    act.pending_retry = true
    self:_emit("step_retry", { job = act.job, step = act.step, reason = reason, retries_left = act.retries_left })
  else
    self.active = nil
    self.last_done_at = now
    local fail_reason = act.superseded and "superseded" or reason
    if act.job.on_fail then act.job.on_fail(fail_reason, act.job) end
    self:_emit("job_fail", { job = act.job, step = act.step, reason = fail_reason })
  end
end

function M:_on_stream_header(family, dump_type, slot)
  if self.fsm ~= M.FSM.TX_WAIT_FIRST_BYTE or not self.active or not self.active.step then
    return false
  end
  local step = self.active.step
  if step.kind ~= "dump" then
    return false
  end
  if family ~= self.sx.FAMILY_DIGITAKT_II then
    return false
  end
  if dump_type ~= step.expected_type then
    return false
  end
  if step.expected_slot ~= nil and slot ~= step.expected_slot then
    return false
  end

  local now = self.now_ms()
  self.active.rx_started_at = now
  self.active.last_rx_byte_at = now
  self:_set_fsm(M.FSM.RX_STREAMING, step.label or "dump")

  if self.get_stream_spec then
    return self.get_stream_spec(family, dump_type, slot, step, self.active.job)
  end
  return nil
end

function M:_on_stream_abort(info)
  if self.fsm ~= M.FSM.RX_STREAMING and self.fsm ~= M.FSM.TX_WAIT_FIRST_BYTE then
    return
  end
  if not self.active then return end
  -- Ignore aborts of skipped unsolicited frames while waiting for our own first byte
  if info and info.mode == "skip" then
    return
  end
  if info and info.reason == "channel_status" then
    self.stats.rx_aborted_midi = self.stats.rx_aborted_midi + 1
  else
    self.stats.rx_aborted_nested = self.stats.rx_aborted_nested + 1
  end
  self:_enter_draining(self.now_ms(), info and info.reason or "aborted")
end

function M:_handle_frame(frame, now)
  if not frame or frame.skipped then
    if frame and frame.skipped and self.fsm == M.FSM.IDLE then
      self.stats.rx_unsolicited = self.stats.rx_unsolicited + 1
    end
    return
  end

  if self.fsm == M.FSM.CLOSED or self.fsm == M.FSM.DRAINING then
    return
  end

  local act = self.active
  if not act or not act.step then
    self.stats.rx_unsolicited = self.stats.rx_unsolicited + 1
    if self.on_unsolicited then
      self.on_unsolicited(frame)
    end
    self:_emit("unsolicited", { frame = frame })
    return
  end

  local step = act.step
  if step.kind == "api" then
    if frame.kind ~= "api" or frame.response_id ~= step.msg_id or frame.api_id ~= (step.api_id + self.sx.API_RESPONSE) then
      return
    end
    local rtt = math.max(0, now - act.tx_at)
    self:_record_rtt(rtt)
    self.stats.rx_ok = self.stats.rx_ok + 1
    self.stats.last_dump_bytes = frame.raw_len or 0
    if act.job.on_step_ok then act.job.on_step_ok(frame, step, act.job) end
    self:_emit("step_ok", { job = act.job, step = step, frame = frame, rtt_ms = rtt })
  elseif step.kind == "dump" then
    if frame.kind ~= "dump" or frame.family ~= self.sx.FAMILY_DIGITAKT_II then
      return
    end
    if frame.type ~= step.expected_type or (step.expected_slot ~= nil and frame.slot ~= step.expected_slot) then
      return
    end
    if not frame.checksum_ok or not frame.count_ok then
      self.stats.rx_corrupt = self.stats.rx_corrupt + 1
      self:_enter_draining(now, "corrupt_dump")
      return
    end
    local rtt = math.max(0, now - act.tx_at)
    self:_record_rtt(rtt)
    self.stats.rx_ok = self.stats.rx_ok + 1
    self.stats.last_dump_bytes = frame.raw_len or act.rx_bytes or 0
    if act.job.on_step_ok then
      local ok, err = act.job.on_step_ok(frame, step, act.job)
      if ok == false then
        self.stats.rx_corrupt = self.stats.rx_corrupt + 1
        self:_enter_draining(now, err or "decode_error")
        return
      end
    end
    self:_emit("step_ok", { job = act.job, step = step, frame = frame, rtt_ms = rtt })
  end

  -- Step succeeded: advance or finish job via COOLDOWN
  if act.superseded then
    self.active = nil
    self.stats.preempted = self.stats.preempted + 1
    self.last_done_at = now
    self.cooldown_until = now + self.config.inter_job_gap_ms
    self:_set_fsm(M.FSM.COOLDOWN, "superseded_done")
    if act.job.on_fail then act.job.on_fail("superseded", act.job) end
    self:_emit("job_fail", { job = act.job, reason = "superseded" })
    return
  end

  act.step_idx = act.step_idx + 1
  act.step = nil
  act.retries_left = act.job.max_retries or 0
  if act.step_idx <= #act.steps then
    self.cooldown_until = now + self.config.inter_step_gap_ms
    self:_set_fsm(M.FSM.COOLDOWN, "inter_step")
  else
    self:_finish_active_job(now)
  end
end

function M:on_midi(bytes)
  if not bytes or #bytes == 0 then return nil end
  if #bytes == 1 and bytes[1] >= 0xF8 then
    -- Single realtime byte (clock / active sensing): transparent
    return nil
  end

  local now = self.now_ms()
  local has_syx_start = false
  local has_ch_status = false
  local parser_was_active = self.parser:is_active()

  for i = 1, #bytes do
    local b = bytes[i]
    if b == 0xF0 then
      has_syx_start = true
    elseif b >= 0x80 and b < 0xF0 then
      has_ch_status = true
    end
  end

  if has_ch_status and self.fsm == M.FSM.RX_STREAMING then
    self.stats.ch_midi_during_rx = self.stats.ch_midi_during_rx + 1
  end

  local in_sysex = has_syx_start or parser_was_active
  if in_sysex then
    if self.fsm == M.FSM.DRAINING then
      self.drain_last_sysex_at = now
    elseif self.active and (self.fsm == M.FSM.RX_STREAMING or self.fsm == M.FSM.TX_WAIT_FIRST_BYTE) then
      self.active.last_rx_byte_at = now
      self.active.rx_bytes = self.active.rx_bytes + #bytes
    end

    local frames, leftover = self.parser:push(bytes)
    for _, frame in ipairs(frames) do
      self:_handle_frame(frame, now)
    end
    if leftover and #leftover > 0 then
      for i = 1, #leftover do
        local b = leftover[i]
        if b >= 0x80 and b < 0xF0 then
          self.last_ch_midi_at = now
          break
        end
      end
      return leftover
    end
    return nil
  end

  if has_ch_status then
    self.last_ch_midi_at = now
  end
  return bytes
end

function M:tick(now)
  now = now or self.now_ms()
  if self.fsm == M.FSM.CLOSED then
    return
  end

  if self.fsm == M.FSM.DRAINING then
    local quiet_ok = (not self.parser:is_active()) and ((now - self.drain_last_sysex_at) >= self.config.drain_quiet_ms)
    local cap_hit = (now - self.drain_started_at) >= self.config.max_drain_ms
    if quiet_ok or cap_hit then
      self.parser:reset()
      self.stats.drained = self.stats.drained + 1
      self.cooldown_until = now + self.config.inter_job_gap_ms
      self:_set_fsm(M.FSM.COOLDOWN, cap_hit and "drain_cap" or "drain_quiet")
    end
    return
  end

  if self.fsm == M.FSM.COOLDOWN then
    if now < self.cooldown_until then
      return
    end
    if self.active then
      local act = self.active
      if act.pending_retry then
        act.pending_retry = false
        self:_start_current_step(now)
        return
      end
      if act.job.interruptible and self:_has_preempting_job(now, act.job) then
        self.active = nil
        self.stats.preempted = self.stats.preempted + 1
        if act.job.on_fail then act.job.on_fail("preempted", act.job) end
        self:_emit("job_fail", { job = act.job, reason = "preempted" })
        self:_set_fsm(M.FSM.IDLE, "preempted")
      else
        self:_start_current_step(now)
        return
      end
    else
      self:_set_fsm(M.FSM.IDLE, "cooldown_done")
    end
  end

  if self.fsm == M.FSM.TX_WAIT_FIRST_BYTE then
    if self.active and (now - self.active.tx_at) >= self.config.first_byte_timeout_ms then
      self.stats.rx_timeout_first = self.stats.rx_timeout_first + 1
      self:_enter_draining(now, "first_byte_timeout")
    end
    return
  end

  if self.fsm == M.FSM.RX_STREAMING then
    if self.active then
      local stall = (now - self.active.last_rx_byte_at) >= self.config.rx_stall_timeout_ms
      local too_long = (now - self.active.rx_started_at) >= self.config.max_rx_ms
      if stall or too_long then
        self.stats.rx_timeout_stall = self.stats.rx_timeout_stall + 1
        self.parser:reset()
        self:_enter_draining(now, stall and "rx_stall" or "max_rx_timeout")
      end
    end
    return
  end

  if self.fsm == M.FSM.IDLE or self.fsm == M.FSM.QUIET_WAIT then
    self:_try_start_next_job(now)
  end
end

function M:queue_summary()
  local out = {}
  for i, j in ipairs(self.queue) do
    out[i] = { id = j.id, key = j.key, priority = j.priority, not_before_ms = j.not_before_ms }
  end
  return out
end

function M:state()
  return {
    fsm = self.fsm,
    open = self:is_open(),
    paused = self.paused,
    rx_active = self:is_rx_active(),
    in_flight = self.active and {
      id = self.active.job.id,
      key = self.active.job.key,
      priority = self.active.job.priority,
      step_idx = self.active.step_idx,
      total_steps = #self.active.steps,
      step_label = self.active.step and self.active.step.label or nil,
      rx_bytes = self.active.rx_bytes,
    } or nil,
    queue = self:queue_summary(),
    stats = self.stats,
  }
end

return M
`,np=`-- High-level Digitakt II sync orchestrator built on top of lib/sync_channel.lua.
-- Manages:
--   * Boot probe (API_DEVICE -> API_VERSION -> 0x64 Project Settings)
--   * Auto-detection of OUTPUT CH = TRK vs AUTO
--   * TRK mode: zero background polling, debounced Program Change sync + Manual sync
--   * AUTO mode: gated adaptive 0x64 polling with backoff + debounced 0x6B on active_track change + PC & Manual sync
--   * Clean UI snapshot & ring-buffer event log for hardware telemetry.

local SyncChannel = (type(include) == "function") and include("lib/sync_channel") or require("lib.sync_channel")

local M = {}
M.__index = M

M.SCOPES = { "t1", "t4", "t8", "t16", "kit", "pat" }
M.POLL_MODES = { "off", "1000ms", "500ms", "250ms", "1/4", "1/8", "1/16" }

local DEFAULT_WATCH_IDS = {
  "filter.frequency",
  "filter.resonance",
  "track.level",
  "track.mute",
}

local PRIORITY = {
  BOOT = 0,
  MANUAL = 1,
  PC = 2,
  TRACK_SYNC = 3,
  TRACK_POLL = 4,
}

local DEFAULT_ENGINE_CFG = {
  pc_debounce_ms = 200,
  manual_debounce_ms = 40,
  track_debounce_ms = 120,
  poll_backoff_base_ms = 500,
  poll_backoff_max_ms = 4000,
  log_limit = 32,
}

local function merge(base, patch)
  local out = {}
  for k, v in pairs(base) do out[k] = v end
  if type(patch) == "table" then
    for k, v in pairs(patch) do out[k] = v end
  end
  return out
end

function M.new(deps)
  assert(deps and deps.sysex, "SyncEngine requires deps.sysex")
  local self = setmetatable({
    sx = deps.sysex,
    dt2 = deps.dt2_params,
    now_ms = deps.now_ms or function() return math.floor(os.clock() * 1000) end,
    get_bpm = deps.get_bpm or function() return 120 end,
    on_change = deps.on_change or function() end,
    on_log = deps.on_log,
    cfg = merge(DEFAULT_ENGINE_CFG, deps.config),

    watch_all = deps.watch_all == true,
    watch_ids = deps.watch_ids or DEFAULT_WATCH_IDS,

    connected = false,
    identity = { verified = false, name = nil, os_version = nil, product_id = nil },
    midi_config = nil,
    detected_mode = nil, -- "trk" | "auto"
    mode_override = "detect", -- "detect" | "trk" | "auto"
    sync_scope = deps.sync_scope or "t4",
    poll_mode = deps.poll_mode or "1/8",
    external_poll_gate = true,

    active_track = 1,
    active_pattern = 0,
    track_synced = false,
    last_status = "CLOSED",
    last_error = nil,

    poll_fail_streak = 0,
    backoff_ms = 0,
    next_poll_at = 0,

    params = {},
    midi_stats = { ch_msgs = 0, pc_msgs = 0 },
    log = {},
  }, M)

  self.channel = SyncChannel.new({
    sysex = self.sx,
    send_midi = deps.send_midi,
    now_ms = self.now_ms,
    config = deps.channel_config,
    get_stream_spec = function(family, dump_type, slot, step)
      return self:_build_stream_spec(family, dump_type, slot, step)
    end,
    on_event = function(kind, data)
      self:_on_channel_event(kind, data)
    end,
  })

  return self
end

function M:_log(fmt, ...)
  local msg = select("#", ...) > 0 and string.format(fmt, ...) or tostring(fmt)
  local ts = self.now_ms()
  self.log[#self.log + 1] = { ts = ts, msg = msg }
  if #self.log > self.cfg.log_limit then
    table.remove(self.log, 1)
  end
  if self.on_log then
    self.on_log(string.format("[%d] %s", math.floor(ts), msg))
  end
end

function M:_notify(reason)
  if self.on_change then
    self.on_change(reason)
  end
end

function M:_on_channel_event(kind, data)
  if kind == "step_ok" then
    local lbl = (data.step and data.step.label) or "?"
    if not (data.job and data.job.silent) then
      self:_log("OK %s (%dms %dB)", lbl, data.rtt_ms or 0, (data.frame and data.frame.raw_len) or 0)
    end
  elseif kind == "step_retry" then
    local lbl = (data.step and data.step.label) or "?"
    self:_log("RETRY %s (%s) left=%d", lbl, tostring(data.reason), data.retries_left or 0)
  elseif kind == "job_fail" then
    local key = (data.job and data.job.key) or "?"
    if not (data.job and data.job.silent) then
      self.last_error = tostring(data.reason)
      self.last_status = "ERR: " .. tostring(data.reason)
      self:_log("FAIL %s: %s", key, tostring(data.reason))
    elseif data.reason ~= "superseded" then
      self:_log("BG-FAIL %s: %s", key, tostring(data.reason))
    end
  elseif kind == "job_ok" then
    if data.job and data.job.key ~= "track_poll" then
      local interval = self:_poll_interval_ms()
      if interval then
        self.next_poll_at = math.max(self.next_poll_at or 0, self.now_ms() + interval)
      end
    end
  elseif kind == "job_upgraded" then
    self:_log("UPGRADE %s <- %s", data.active.key, data.by.key)
  end
  self:_notify(kind)
end

function M:effective_mode()
  if self.mode_override == "trk" or self.mode_override == "auto" then
    return self.mode_override
  end
  return self.detected_mode or "trk"
end

function M:_needed_keys_for_tracks(tracks)
  if self.watch_all or not self.dt2 then
    return nil
  end
  local keys = {}
  for _, trk in ipairs(tracks) do
    for _, pid in ipairs(self.watch_ids) do
      keys[tostring(trk) .. ":" .. pid] = true
    end
  end
  return keys
end

function M:_build_stream_spec(family, dump_type, slot, step)
  if family ~= self.sx.FAMILY_DIGITAKT_II then
    return false
  end
  if not self.dt2 then
    return nil
  end
  local track_hint = (dump_type == self.sx.KIT_TRACK_SOUND_RESPONSE) and ((slot or 0) + 1) or nil
  local needed = step and step.needed_keys or nil
  return self.sx.build_watch_map(dump_type, self.dt2.PARAMETERS, needed, track_hint)
end

function M:_apply_dump_frame(frame, step)
  if self.dt2 then
    local params = frame.params or self.dt2.PARAMETERS
    local values, err = self.sx.extract_values_from_frame(frame, params, step and step.needed_keys or nil)
    if not values then
      return false, err or "extract_failed"
    end
    for k, v in pairs(values) do
      self.params[k] = v
    end
  end

  if frame.type == self.sx.PROJECT_SETTINGS_RESPONSE then
    local mcfg = self.sx.extract_midi_config_from_settings(frame)
    if mcfg then
      self.midi_config = mcfg
      local new_mode = (mcfg.port_config and mcfg.port_config.output_ch == "auto") and "auto" or "trk"
      if self.detected_mode ~= new_mode then
        self:_log("MODE %s -> %s", tostring(self.detected_mode or "?"), string.upper(new_mode))
        self.detected_mode = new_mode
        if self:effective_mode() == "trk" then
          self.channel:cancel("track_poll")
          self.channel:cancel("track_sync")
        end
      end
    end
    local ap = self.sx.extract_active_pattern_from_settings(frame)
    if ap ~= nil then
      self.active_pattern = ap
    end
    local at = self.sx.extract_active_track_from_settings(frame)
    if at ~= nil then
      local prev = self.active_track
      self.active_track = at
      if prev ~= at then
        self:_log("TRK %02d -> %02d", prev or 0, at)
        if self:effective_mode() == "auto" then
          self.track_synced = false
          self:_schedule_track_sync(at)
        end
      end
    end
  elseif frame.type == self.sx.KIT_TRACK_SOUND_RESPONSE then
    local trk = (frame.slot or 0) + 1
    if trk == self.active_track then
      self.track_synced = true
    end
  elseif frame.type == self.sx.ACTIVE_KIT_RESPONSE or frame.type == self.sx.ACTIVE_PATTERN_KIT_RESPONSE then
    self.track_synced = true
  end

  return true
end

function M:_make_settings_step(label)
  local tracks = { self.active_track or 1 }
  return {
    kind = "dump",
    label = label or "0x64 SET",
    request_type = self.sx.PROJECT_SETTINGS_REQUEST,
    expected_type = self.sx.PROJECT_SETTINGS_RESPONSE,
    expected_slot = 0,
    needed_keys = self:_needed_keys_for_tracks(tracks),
  }
end

function M:_make_track_step(trk)
  return {
    kind = "dump",
    label = string.format("0x6B T%02d", trk),
    request_type = self.sx.KIT_TRACK_SOUND_REQUEST,
    expected_type = self.sx.KIT_TRACK_SOUND_RESPONSE,
    expected_slot = trk - 1,
    needed_keys = self:_needed_keys_for_tracks({ trk }),
  }
end

function M:_build_scope_steps(scope, custom_tracks)
  local sc = scope or self.sync_scope or "t4"
  local steps = {}
  if sc == "settings" then
    steps[1] = self:_make_settings_step("0x64 SET")
    return steps
  elseif sc == "kit" then
    local all = {}
    for t = 1, 16 do all[t] = t end
    steps[1] = {
      kind = "dump",
      label = "0x6A KIT",
      request_type = self.sx.ACTIVE_KIT_REQUEST,
      expected_type = self.sx.ACTIVE_KIT_RESPONSE,
      expected_slot = nil,
      needed_keys = self:_needed_keys_for_tracks(all),
    }
    return steps
  elseif sc == "pat" then
    local all = {}
    for t = 1, 16 do all[t] = t end
    steps[1] = {
      kind = "dump",
      label = "0x68 PAT",
      request_type = self.sx.ACTIVE_PATTERN_KIT_REQUEST,
      expected_type = self.sx.ACTIVE_PATTERN_KIT_RESPONSE,
      expected_slot = nil,
      needed_keys = self:_needed_keys_for_tracks(all),
    }
    return steps
  end

  local tracks = custom_tracks
  if not tracks then
    if sc == "t1" then
      tracks = { self.active_track or 1 }
    elseif sc == "t4" then
      tracks = { 1, 2, 3, 4 }
    elseif sc == "t8" then
      tracks = { 1, 2, 3, 4, 5, 6, 7, 8 }
    else
      tracks = {}
      for t = 1, 16 do tracks[t] = t end
    end
  end
  for _, trk in ipairs(tracks) do
    steps[#steps + 1] = self:_make_track_step(trk)
  end
  return steps
end

function M:_schedule_track_sync(trk)
  return self.channel:enqueue({
    key = "track_sync",
    priority = PRIORITY.TRACK_SYNC,
    debounce_ms = self.cfg.track_debounce_ms,
    silent = true,
    interruptible = true,
    max_retries = 1,
    supersedes_keys = { track_poll = true },
    build_steps = function()
      return { self:_make_track_step(self.active_track or trk) }
    end,
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self:_log("TRK T%02d SYNCED", self.active_track or trk)
      self:_notify("track_synced")
    end,
    on_fail = function()
      self:_notify("track_sync_fail")
    end,
  })
end

function M:open(opts)
  local opened = self.channel:open()
  if not opened then return false end
  self.last_status = "OPEN"
  self.last_error = nil
  self.poll_fail_streak = 0
  self.backoff_ms = 0
  self.next_poll_at = self.now_ms()
  self:_log("CHANNEL OPEN")
  if not (opts and opts.skip_boot) then
    self:boot_probe()
  end
  self:_notify("open")
  return true
end

function M:close()
  local closed = self.channel:close({ clear_queue = true })
  if not closed then return false end
  self.track_synced = false
  self.last_status = "CLOSED"
  self:_log("CHANNEL CLOSED")
  self:_notify("close")
  return true
end

function M:set_connected(is_conn)
  local next_c = is_conn == true
  if self.connected == next_c then return end
  self.connected = next_c
  if next_c then
    self:_log("DT2 CONNECTED")
    if not self.channel:is_open() then
      self:open()
    end
  else
    self:_log("DT2 DISCONNECTED")
    self:close()
  end
end

function M:boot_probe()
  return self.channel:enqueue({
    key = "boot",
    priority = PRIORITY.BOOT,
    debounce_ms = 0,
    silent = false,
    interruptible = false,
    max_retries = 2,
    supersedes_keys = { track_poll = true, track_sync = true },
    steps = {
      { kind = "api", api_id = self.sx.API_DEVICE, label = "API DEV" },
      { kind = "api", api_id = self.sx.API_VERSION, label = "API VER" },
      self:_make_settings_step("BOOT 0x64"),
    },
    on_step_ok = function(frame, step)
      if step.kind == "api" then
        if step.api_id == self.sx.API_DEVICE then
          local pid, name = self.sx.parse_device_args(frame.args)
          self.identity.product_id = pid
          self.identity.name = name
          self.identity.verified = (pid == self.sx.PRODUCT_ID_DIGITAKT_II)
        elseif step.api_id == self.sx.API_VERSION then
          local _, ver = self.sx.parse_version_args(frame.args)
          self.identity.os_version = ver
        end
        return true
      end
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.last_status = "READY (" .. string.upper(self:effective_mode()) .. ")"
      self.last_error = nil
      self:_log("BOOT OK %s OS %s [%s]",
        tostring(self.identity.name or "DT2"),
        tostring(self.identity.os_version or "?"),
        string.upper(self:effective_mode()))
      if self:effective_mode() == "auto" then
        self.track_synced = false
        self:_schedule_track_sync(self.active_track)
      else
        self:sync_manual({ scope = self.sync_scope })
      end
      self:_notify("boot_ok")
    end,
    on_fail = function(reason)
      self.last_error = tostring(reason)
      self.last_status = "BOOT ERR"
      self:_notify("boot_fail")
    end,
  })
end

function M:sync_settings(opts)
  opts = opts or {}
  return self.channel:enqueue({
    key = "settings",
    priority = PRIORITY.MANUAL,
    debounce_ms = 0,
    silent = opts.silent == true,
    interruptible = false,
    max_retries = 1,
    upgrade_dump_type = self.sx.PROJECT_SETTINGS_RESPONSE,
    supersedes_keys = { track_poll = true },
    build_steps = function()
      return { self:_make_settings_step("GET 0x64") }
    end,
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.last_status = "SET OK (" .. string.upper(self:effective_mode()) .. ")"
      self.last_error = nil
      self:_notify("settings_ok")
    end,
  })
end

function M:sync_manual(opts)
  opts = opts or {}
  local scope = opts.scope or self.sync_scope
  local refresh_settings = opts.refresh_settings == true
  return self.channel:enqueue({
    key = "manual_sync",
    priority = PRIORITY.MANUAL,
    debounce_ms = opts.immediate and 0 or self.cfg.manual_debounce_ms,
    silent = false,
    interruptible = true,
    max_retries = 1,
    upgrade_dump_type = (scope == "settings") and self.sx.PROJECT_SETTINGS_RESPONSE or nil,
    supersedes_keys = { pc_sync = true, track_sync = true, track_poll = true },
    build_steps = function()
      local steps = {}
      if refresh_settings and scope ~= "settings" then
        steps[#steps + 1] = self:_make_settings_step("0x64 SET")
      end
      for _, s in ipairs(self:_build_scope_steps(scope, opts.tracks)) do
        steps[#steps + 1] = s
      end
      return steps
    end,
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.last_status = "SYNC OK (" .. string.upper(scope) .. ")"
      self.last_error = nil
      self:_notify("sync_ok")
    end,
  })
end

function M:schedule_pc_sync(slot)
  if slot ~= nil then
    self.active_pattern = slot
  end
  self:_log("PC -> %s", self.sx.format_slot(self.active_pattern))
  return self.channel:enqueue({
    key = "pc_sync",
    priority = PRIORITY.PC,
    debounce_ms = self.cfg.pc_debounce_ms,
    silent = false,
    interruptible = true,
    max_retries = 1,
    supersedes_keys = { track_sync = true, track_poll = true },
    build_steps = function()
      if self:effective_mode() == "auto" then
        return {
          self:_make_settings_step("PC 0x64"),
          self:_make_track_step(self.active_track or 1),
        }
      end
      return self:_build_scope_steps(self.sync_scope)
    end,
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.last_status = "PC " .. self.sx.format_slot(self.active_pattern) .. " OK"
      self.last_error = nil
      self:_notify("pc_sync_ok")
    end,
  })
end

function M:_poll_interval_ms()
  local mode = self.poll_mode
  if not mode or mode == "off" then return nil end
  if mode == "1000ms" then return 1000 end
  if mode == "500ms" then return 500 end
  if mode == "250ms" then return 250 end
  local bpm = tonumber(self.get_bpm and self.get_bpm()) or 120
  if bpm <= 0 then bpm = 120 end
  if mode == "1/4" then return math.floor(60000 / bpm + 0.5) end
  if mode == "1/8" then return math.floor(30000 / bpm + 0.5) end
  if mode == "1/16" then return math.floor(15000 / bpm + 0.5) end
  return nil
end

function M:is_poll_gate_open()
  if not self.channel:is_open() then return false end
  if self:effective_mode() ~= "auto" then return false end
  if not self.external_poll_gate then return false end
  if not self:_poll_interval_ms() then return false end
  return true
end

function M:_maybe_schedule_poll(now)
  if not self:is_poll_gate_open() then return end
  if self.channel.fsm ~= SyncChannel.FSM.IDLE then return end
  if #self.channel.queue > 0 then return end
  if now < (self.next_poll_at or 0) then return end

  local interval = self:_poll_interval_ms()
  if not interval then return end

  self.channel:enqueue({
    key = "track_poll",
    priority = PRIORITY.TRACK_POLL,
    debounce_ms = 0,
    quiet_midi = true,
    silent = true,
    interruptible = true,
    max_retries = 0,
    steps = { self:_make_settings_step("POLL 0x64") },
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.poll_fail_streak = 0
      self.backoff_ms = 0
      self.next_poll_at = self.now_ms() + (self:_poll_interval_ms() or interval)
    end,
    on_fail = function(reason)
      if reason == "superseded" or reason == "preempted" or reason == "closed" then
        self.next_poll_at = self.now_ms() + (self:_poll_interval_ms() or interval)
        return
      end
      self.poll_fail_streak = self.poll_fail_streak + 1
      local b = self.cfg.poll_backoff_base_ms * (2 ^ math.min(self.poll_fail_streak - 1, 3))
      self.backoff_ms = math.min(b, self.cfg.poll_backoff_max_ms)
      self.next_poll_at = self.now_ms() + self.backoff_ms
    end,
  })
end

function M:on_midi(bytes)
  local leftover = self.channel:on_midi(bytes)
  if not leftover or #leftover == 0 then
    return
  end
  local status = leftover[1]
  if status >= 0x80 and status < 0xF0 then
    self.midi_stats.ch_msgs = self.midi_stats.ch_msgs + 1
    local msg_type = status & 0xF0
    if msg_type == 0xC0 and #leftover >= 2 then
      self.midi_stats.pc_msgs = self.midi_stats.pc_msgs + 1
      local slot = leftover[2] & 0x7F
      if self.channel:is_open() then
        self:schedule_pc_sync(slot)
      end
    end
  end
end

function M:tick(now)
  now = now or self.now_ms()
  self.channel:tick(now)
  self:_maybe_schedule_poll(now)
end

function M:set_scope(scope)
  self.sync_scope = scope
  self:_notify("config")
end

function M:set_poll_mode(mode)
  self.poll_mode = mode
  self.next_poll_at = self.now_ms()
  if mode == "off" then
    self.channel:cancel("track_poll")
  end
  self:_notify("config")
end

function M:set_poll_gate(open)
  self.external_poll_gate = open == true
  if not self.external_poll_gate then
    self.channel:cancel("track_poll")
  end
  self:_log("POLL GATE %s", self.external_poll_gate and "OPEN" or "CLOSED")
  self:_notify("config")
end

function M:set_mode_override(mode)
  self.mode_override = mode or "detect"
  if self:effective_mode() == "trk" then
    self.channel:cancel("track_poll")
    self.channel:cancel("track_sync")
  end
  self:_notify("config")
end

function M:set_gap_ms(ms)
  self.channel:set_config({ inter_job_gap_ms = ms })
  self:_notify("config")
end

function M:snapshot()
  local ch = self.channel:state()
  local trk = self.active_track or 1
  local pfx = tostring(trk) .. ":"
  return {
    connected = self.connected,
    identity = self.identity,
    mode = self:effective_mode(),
    detected_mode = self.detected_mode,
    mode_override = self.mode_override,
    active_track = trk,
    active_pattern = self.active_pattern,
    pattern_label = self.sx.format_slot(self.active_pattern or 0),
    track_synced = self.track_synced,
    sync_scope = self.sync_scope,
    poll_mode = self.poll_mode,
    poll_gate_open = self:is_poll_gate_open(),
    external_poll_gate = self.external_poll_gate,
    backoff_ms = self.backoff_ms,
    gap_ms = self.channel.config.inter_job_gap_ms,
    last_status = self.last_status,
    last_error = self.last_error,
    fsm = ch.fsm,
    open = ch.open,
    rx_active = ch.rx_active,
    in_flight = ch.in_flight,
    queue = ch.queue,
    stats = ch.stats,
    midi_stats = self.midi_stats,
    live_params = {
      flt = self.params[pfx .. "filter.frequency"],
      res = self.params[pfx .. "filter.resonance"],
      lvl = self.params[pfx .. "track.level"],
      mut = self.params[pfx .. "track.mute"],
    },
    log = self.log,
  }
end

return M
`,tp=`-- Digitakt II SysEx synchronization, API identity, and 0x54 MIDI diagnostics for greipr.

local M = {}

local API_TIMEOUT_MS = 5000
local API_RETRIES = 2
local DUMP_STALL_MS = 5000
local RX_STALL_MS = 600
local DUMP_RETRIES = 1
local INTER_DUMP_GAP_MS = 120
local INTER_TRACK_GAP_MS = 30
local DRAIN_QUIET_MS = 200
local MAX_DRAIN_MS = 1500
local TRACK_SYNC_DEBOUNCE_MS = 120
local POLL_FAIL_BACKOFF_MS = 1000
local MIDI_BUSY_WINDOW_MS = 70

local function record_rtt(r, rtt_ms)
  if not r.sync_stats then return end
  r.sync_stats.last_rtt_ms = rtt_ms
  local n = (r.sync_stats.rtt_samples or 0) + 1
  r.sync_stats.rtt_samples = n
  if not r.sync_stats.avg_rtt_ms then
    r.sync_stats.avg_rtt_ms = rtt_ms
  else
    r.sync_stats.avg_rtt_ms = math.floor(r.sync_stats.avg_rtt_ms * 0.75 + rtt_ms * 0.25 + 0.5)
  end
end

function M.is_draining(r, now)
  return (r.sync_drain_until or 0) > 0 and now < r.sync_drain_until
end

function M.enter_draining(r, now, reason)
  r.sync_drain_started_at = now
  r.sync_drain_until = now + DRAIN_QUIET_MS
  if r.sync_stats then
    r.sync_stats.drained = (r.sync_stats.drained or 0) + 1
  end
end

function M.on_sysex_rx_activity(r, byte_count)
  local now = r.now_ms()
  if (r.sync_drain_until or 0) > 0 then
    r.sync_drain_until = math.min((r.sync_drain_started_at or now) + MAX_DRAIN_MS, now + DRAIN_QUIET_MS)
  end
  local p = r.pending_sync
  if p and not p.pending_retry then
    if not p.rx_started_at then
      p.rx_started_at = now
    end
    p.last_rx_at = now
  end
end

function M.on_sysex_abort(r, info)
  local p = r.pending_sync
  if not p or p.pending_retry then return end
  if info and info.mode == "skip" then return end
  local now = r.now_ms()
  if r.sync_stats then
    r.sync_stats.rx_aborted_midi = (r.sync_stats.rx_aborted_midi or 0) + 1
  end
  M.enter_draining(r, now, info and info.reason or "aborted")
  if (p.retries_left or 0) > 0 then
    p.pending_retry = true
    p.last_rx_at = nil
    p.rx_started_at = nil
  else
    M.fail_pending_sync(r, now, "Sync aborted", 1100, "sync_error")
  end
end

local function sync_gap_ready(r, now)
  if M.is_draining(r, now) then return false end
  return (now - (r.last_sync_done_at or -INTER_DUMP_GAP_MS)) >= INTER_DUMP_GAP_MS
end

local function sync_queue_empty(q)
  return not q or (not q.identify and not q.follow_up and not q.settings and not q.snapshot and not q.track_change)
end

local function start_identify(r)
  r.pending_api = {}
  r.identity.status = "Identifying..."
  M.send_api_request(r, r.sx.API_DEVICE, API_RETRIES, function(args)
    local pid, name, supported_ids = r.sx.parse_device_args(args)
    r.identity.product_id = pid
    r.identity.name = name
    r.identity.supported_ids = supported_ids or {}
    r.identity.verified = (pid == r.sx.PRODUCT_ID_DIGITAKT_II)

    M.send_api_request(r, r.sx.API_VERSION, API_RETRIES, function(vargs)
      local build, ver = r.sx.parse_version_args(vargs)
      r.identity.build = build
      r.identity.os_version = ver
      r.identity.status = string.format("%s OS %s", name or ("ID " .. tostring(pid)), ver or "?")
      r.on_change("identified")
    end)
  end)
end

function M.take_msg_id(r)
  local id = r.next_msg_id
  r.next_msg_id = (id >= 0xFFFF) and 20000 or (id + 1)
  return id
end

function M.send_api_request(r, api_id, retries, callback)
  local msg_id = M.take_msg_id(r)
  local now = r.now_ms()
  r.pending_api[msg_id] = {
    api_id = api_id,
    expires_at = now + API_TIMEOUT_MS,
    retries_left = retries or 0,
    callback = callback,
  }
  r.send_midi(r.config.dt2_port, r.sx.build_api_request(msg_id, api_id))
  return msg_id
end

function M.request_identify(r)
  local now = r.now_ms()
  r.sync_queue = r.sync_queue or {}
  if r.pending_sync ~= nil or not sync_gap_ready(r, now) then
    r.identity.status = "Identifying..."
    r.sync_queue.identify = {
      run_at = math.max(now, (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS),
    }
    return
  end
  r.sync_queue.identify = nil
  start_identify(r)
end

local function is_output_ch_auto(r)
  local pc = r and r.dt2_midi_config and r.dt2_midi_config.port_config
  return pc ~= nil and pc.output_ch == "auto"
end

local function has_current_track_target(r)
  for _, m in ipairs(r and r.mappings or {}) do
    if m.enabled ~= false then
      for _, t in ipairs(m.targets or {}) do
        if t and t.track == "current" then return true end
      end
    end
  end
  for _, rule in ipairs(r and r.feedback_rules or {}) do
    if rule.enabled ~= false and rule.source and rule.source.track == "current" then
      return true
    end
  end
  return false
end

local function needs_active_track_poll(r)
  if not r or not r.dt2_midi_config then return false end
  return is_output_ch_auto(r) or has_current_track_target(r)
end

local function poll_active_track_ms(r)
  local mode = r and r.config and r.config.active_track_poll or "off"
  if mode == "off" then return nil end
  local bpm = (r and r.get_bpm and tonumber(r.get_bpm())) or 120
  if not bpm or bpm <= 0 then bpm = 120 end
  if mode == "1/4" then return 60000 / bpm end
  if mode == "1/8" then return 30000 / bpm end
  if mode == "1/16" then return 15000 / bpm end
  return nil
end

local function collect_from_target_list(r, target_list)
  local needed_keys = {}
  local sound_tracks = {}
  local seen_tracks = {}
  local has_sound, has_kit, has_pattern, has_settings = false, false, false, false
  local active_trk = tonumber(r and r.active_track)
  local out_auto = is_output_ch_auto(r)

  local function record_target(t)
    if not t then return end
    if r.meta and (r.meta.is_meta_target(t) or r.meta.is_sys_source(t)) then return end
    local param = r.dt2.BY_ID[t.parameter_id]
    if param and param.sysex then
      local sc = param.sysex.scope
      if sc == "kit" and not param.sysex.trackStride then
        needed_keys["FX:" .. param.id] = true
        has_kit = true
      else
        local trk = t.track
        if trk == "current" or (trk == "auto" and out_auto) then
          if active_trk and active_trk >= 1 and active_trk <= 16 then
            trk = active_trk
          else
            has_settings = true
          end
        end
        if type(trk) == "number" and trk >= 1 and trk <= 16 then
          local key = tostring(trk) .. ":" .. param.id
          needed_keys[key] = true
          if sc == "sound" then
            has_sound = true
            if not seen_tracks[trk] then
              seen_tracks[trk] = true
              sound_tracks[#sound_tracks + 1] = trk
            end
          elseif sc == "kit" then
            has_kit = true
          elseif sc == "pattern" then
            has_pattern = true
          elseif sc == "settings" then
            has_settings = true
          end
        end
      end
    end
  end

  for _, t in ipairs(target_list or {}) do
    record_target(t)
  end
  table.sort(sound_tracks)
  return {
    needed_keys = needed_keys,
    sound_tracks = sound_tracks,
    has_sound = has_sound,
    has_kit = has_kit,
    has_pattern = has_pattern,
    has_settings = has_settings,
  }
end

function M.collect_sync_targets(r)
  local list = {}
  for _, m in ipairs(r.mappings) do
    if m.enabled then
      for _, t in ipairs(m.targets or {}) do
        list[#list + 1] = t
      end
    end
  end
  for _, rule in ipairs(r.feedback_rules or {}) do
    if rule.enabled and rule.source then
      list[#list + 1] = rule.source
    end
  end
  return collect_from_target_list(r, list)
end

function M.dispatch_pending_sync(r, now)
  local p = r.pending_sync
  if not p then return end
  p.tx_at = now
  p.rx_started_at = nil
  p.last_rx_at = nil
  p.pending_retry = nil
  p.expires_at = now + DUMP_STALL_MS
  r.sync_pending_until = (p.silent) and 0 or p.expires_at
  if not p.silent and r.broadcast_sys_feedback then
    r:broadcast_sys_feedback("sys.syncing")
  end
  if p.kind == "active" then
    local tracks = {}
    for t, flag in pairs(p.pending_tracks) do
      if flag then tracks[#tracks + 1] = t end
    end
    table.sort(tracks)
    p.track_queue = tracks
    p.next_track_at = nil
    local trk = tracks[1]
    p.current_track = trk
    if trk then
      r.send_midi(r.config.dt2_port, r.sx.build_dump_request(r.sx.KIT_TRACK_SOUND_REQUEST, trk - 1))
    end
  else
    r.send_midi(r.config.dt2_port, r.sx.build_dump_request(p.request_type, p.expected_slot or 0))
  end
end

function M.retry_pending_sync(r, now)
  local p = r.pending_sync
  if not p or (p.retries_left or 0) <= 0 then
    return false
  end
  p.retries_left = p.retries_left - 1
  M.dispatch_pending_sync(r, now)
  return true
end

function M.fail_pending_sync(r, now, status_msg, flash_ms, event_name)
  local was_poll = r.pending_sync and r.pending_sync.track_poll == true
  local was_silent = r.pending_sync and r.pending_sync.silent == true
  local is_boot = r.boot_check_pending == true
  r.pending_sync = nil
  r.active_track_syncing = nil
  r.sync_pending_until = 0
  r.last_sync_done_at = now
  if was_poll then
    r.poll_fail_streak = (r.poll_fail_streak or 0) + 1
    local mult = math.min(4, 2 ^ (r.poll_fail_streak - 1))
    r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + POLL_FAIL_BACKOFF_MS * mult)
    return
  end
  r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + INTER_DUMP_GAP_MS)
  if was_silent and not is_boot then
    return
  end
  if r.broadcast_sys_feedback then
    r:broadcast_sys_feedback("sys.syncing")
  end
  r.sync_flash_until = now + (flash_ms or 1100)
  r.sync_flash_ok = false
  r.last_sync_status = status_msg or "Sync failed"
  r.boot_sync_failed = true
  r.boot_sync_error = string.upper(tostring(r.last_sync_status))
  if r.boot_check_pending then
    r.boot_check_pending = false
    r.boot_needs_settings = true
  end
  r.on_change(event_name or "sync_error")
end

function M.check_timeouts(r)
  local now = r.now_ms()
  if r.learn and r.learn.active and r.learn.probe_deadline and now >= r.learn.probe_deadline then
    r:finish_learn_probe(nil)
  end
  if r.flush_pending_morph then
    r:flush_pending_morph(now)
  end
  if r.pending_pc_sync_at and now >= r.pending_pc_sync_at then
    r.pending_pc_sync_at = nil
    r.last_pc_sync_at = now
    M.request_snapshot(r)
  end

  if (r.sync_drain_until or 0) > 0 then
    local parser_active = r.sysex_parser and r.sysex_parser.is_active and r.sysex_parser:is_active()
    local cap_hit = (now - (r.sync_drain_started_at or now)) >= MAX_DRAIN_MS
    if (not parser_active and now >= r.sync_drain_until) or cap_hit then
      if r.sysex_parser and r.sysex_parser.reset then
        r.sysex_parser:reset()
      end
      r.sync_drain_until = 0
      r.sync_drain_started_at = 0
      r.last_sync_done_at = now
    else
      return
    end
  end

  r.sync_queue = r.sync_queue or {}
  local q = r.sync_queue

  if r.pending_sync ~= nil then
    if r.pending_sync.pending_retry and sync_gap_ready(r, now) then
      if not M.retry_pending_sync(r, now) then
        M.fail_pending_sync(r, now, "Sync failed", 1100, "sync_error")
      end
      return
    elseif r.pending_sync.kind == "active" and r.pending_sync.next_track_at and now >= r.pending_sync.next_track_at then
      M.dispatch_pending_sync(r, now)
    end
  elseif sync_gap_ready(r, now) then
    if q.identify and now >= (q.identify.run_at or 0) then
      q.identify = nil
      start_identify(r)
      return
    elseif q.follow_up and now >= (q.follow_up.run_at or 0) then
      local fu = q.follow_up
      q.follow_up = nil
      r.pending_sync = fu.req
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_progress")
      return
    elseif q.settings and now >= (q.settings.run_at or 0) then
      local sjob = q.settings
      q.settings = nil
      M.request_settings(r, sjob.opts)
      return
    elseif q.snapshot and now >= (q.snapshot.run_at or 0) then
      local snap = q.snapshot
      q.snapshot = nil
      if snap.targets then
        M.sync_target_list(r, snap.targets, snap.opts)
      else
        M.request_snapshot(r, snap.slot, snap.opts)
      end
      return
    elseif q.track_change and now >= (q.track_change.run_at or 0) then
      local tc = q.track_change
      q.track_change = nil
      local at = tc.track
      r.active_track_syncing = at
      r.pending_sync = {
        kind = "active",
        pending_tracks = { [at] = true },
        needed_keys = nil,
        extracted_count = 0,
        retries_left = (tc.track_poll == true) and 0 or DUMP_RETRIES,
        silent = true,
        track_poll = tc.track_poll == true,
      }
      M.dispatch_pending_sync(r, now)
      return
    end
  end

  local poll_ms = poll_active_track_ms(r)
  if poll_ms and needs_active_track_poll(r)
    and r.pending_sync == nil and sync_queue_empty(q)
    and not r.pending_pc_sync_at and not r.boot_check_pending
    and not r.boot_no_dt2 and r:is_dt2_connected() then
    if now >= (r.next_active_track_poll_at or 0) and sync_gap_ready(r, now) then
      local last_midi = r.last_dt2_midi_at or (r.last_dt2_raw_event and r.last_dt2_raw_event.timestamp_ms)
      if last_midi and (now - last_midi) < MIDI_BUSY_WINDOW_MS then
        r.next_active_track_poll_at = now + 30
      else
        r.next_active_track_poll_at = now + poll_ms
        M.request_settings(r, { silent = true, track_poll = true })
      end
    end
  end

  local expired_api = {}
  for id, waiter in pairs(r.pending_api) do
    if now > waiter.expires_at then
      expired_api[#expired_api + 1] = { id = id, waiter = waiter }
    end
  end
  local failed_api = false
  for _, item in ipairs(expired_api) do
    r.pending_api[item.id] = nil
    if (item.waiter.retries_left or 0) > 0 then
      M.send_api_request(r, item.waiter.api_id, item.waiter.retries_left - 1, item.waiter.callback)
    else
      failed_api = true
    end
  end
  if failed_api and r.identity.status == "Identifying..." then
    r.identity.status = "Timeout (no reply)"
    r.on_change("identify_timeout")
  end

  if r.pending_sync and not r.pending_sync.pending_retry then
    local rx_stalled = r.pending_sync.last_rx_at and ((now - r.pending_sync.last_rx_at) >= RX_STALL_MS)
    local expired = r.pending_sync.expires_at and (now > r.pending_sync.expires_at)
    if rx_stalled or expired then
      if r.sync_stats then
        r.sync_stats.rx_timeout = (r.sync_stats.rx_timeout or 0) + 1
      end
      if rx_stalled and r.sysex_parser and r.sysex_parser.reset then
        r.sysex_parser:reset()
        M.enter_draining(r, now, "rx_stall")
        if (r.pending_sync.retries_left or 0) > 0 then
          r.pending_sync.pending_retry = true
          r.pending_sync.last_rx_at = nil
          r.pending_sync.rx_started_at = nil
          return
        end
        M.fail_pending_sync(r, now, "Sync timeout", 1100, "sync_timeout")
        return
      end
      if not M.retry_pending_sync(r, now) then
        M.fail_pending_sync(r, now, "Sync timeout", 1100, "sync_timeout")
      end
    end
  elseif (r.sync_pending_until or 0) > 0 and now > r.sync_pending_until then
    M.fail_pending_sync(r, now, "Sync timeout", 1100, "sync_timeout")
  end
end

function M.get_sysex_stream_spec(r, family, dump_type, slot)
  if family ~= r.sx.FAMILY_DIGITAKT_II then
    return false
  end
  if dump_type ~= r.sx.PATTERN_KIT_RESPONSE
    and dump_type ~= r.sx.ACTIVE_PATTERN_KIT_RESPONSE
    and dump_type ~= r.sx.KIT_RESPONSE
    and dump_type ~= r.sx.ACTIVE_KIT_RESPONSE
    and dump_type ~= r.sx.KIT_TRACK_SOUND_RESPONSE
    and dump_type ~= r.sx.PROJECT_SETTINGS_RESPONSE then
    return false
  end

  local pending = r.pending_sync
  local track_hint = (dump_type == r.sx.KIT_TRACK_SOUND_RESPONSE) and ((slot or 0) + 1) or nil
  local needed = nil
  if pending then
    if pending.kind == "dump" then
      if dump_type ~= pending.expected_type or (pending.expected_slot ~= nil and slot ~= pending.expected_slot) then
        return false
      end
      if pending.stream_spec then
        return pending.stream_spec
      end
      needed = pending.needed_keys
    elseif pending.kind == "active" then
      if dump_type ~= r.sx.KIT_TRACK_SOUND_RESPONSE or not track_hint or not pending.pending_tracks[track_hint] then
        return false
      end
      pending.stream_specs = pending.stream_specs or {}
      if pending.stream_specs[track_hint] then
        return pending.stream_specs[track_hint]
      end
      needed = pending.needed_keys
    end
  elseif (#r.mappings > 0 or #(r.feedback_rules or {}) > 0) then
    needed = M.collect_sync_targets(r).needed_keys
  end

  local spec = r.sx.build_watch_map(dump_type, r.dt2.PARAMETERS, needed, track_hint)
  if pending then
    if pending.kind == "dump" then
      pending.stream_spec = spec
    elseif pending.kind == "active" and track_hint then
      pending.stream_specs[track_hint] = spec
    end
  end
  return spec
end

function M.apply_settings_frame(r, frame)
  local mcfg = r.sx.extract_midi_config_from_settings(frame)
  if not mcfg then return false end
  r.config.auto_channel = mcfg.auto_channel
  r.config.fx_channel = mcfg.fx_channel
  for t = 1, 16 do
    r.config.track_channels[t] = mcfg.track_channels[t]
  end
  r.dt2_midi_config = mcfg
  return true
end

function M.handle_sysex(r, frame)
  if not frame or frame.skipped then
    return
  end
  if frame.kind == "api" and frame.response_id and frame.response_id > 0 then
    local waiter = r.pending_api[frame.response_id]
    if waiter and frame.api_id == waiter.api_id + r.sx.API_RESPONSE then
      r.pending_api[frame.response_id] = nil
      waiter.callback(frame.args)
    end
    return
  end
  if frame.kind ~= "dump" or frame.family ~= r.sx.FAMILY_DIGITAKT_II then
    return
  end

  local is_pat_kit = (frame.type == r.sx.PATTERN_KIT_RESPONSE or frame.type == r.sx.ACTIVE_PATTERN_KIT_RESPONSE)
  local is_kit = (frame.type == r.sx.KIT_RESPONSE or frame.type == r.sx.ACTIVE_KIT_RESPONSE)
  local is_track_sound = (frame.type == r.sx.KIT_TRACK_SOUND_RESPONSE)
  local is_settings = (frame.type == r.sx.PROJECT_SETTINGS_RESPONSE)
  if not (is_pat_kit or is_kit or is_track_sound or is_settings) then
    return
  end

  local pending = r.pending_sync
  if pending then
    if pending.kind == "dump" then
      if frame.type ~= pending.expected_type or (pending.expected_slot ~= nil and frame.slot ~= pending.expected_slot) then
        return
      end
    elseif pending.kind == "active" then
      if not is_track_sound then return end
      local trk = (frame.slot or -1) + 1
      if not pending.pending_tracks[trk] then
        return
      end
    end
  end

  local now = r.now_ms()
  if M.is_draining(r, now) then
    return
  end
  if not frame.checksum_ok or not frame.count_ok then
    if not pending then
      return
    end
    if r.sync_stats then
      r.sync_stats.rx_corrupt = (r.sync_stats.rx_corrupt or 0) + 1
    end
    M.enter_draining(r, now, "corrupt_dump")
    if (pending.retries_left or 0) > 0 then
      pending.pending_retry = true
      pending.last_rx_at = nil
      pending.rx_started_at = nil
      return
    end
    M.fail_pending_sync(r, now, "Corrupt dump!", 1400, "sync_error")
    return
  end

  local needed = pending and pending.needed_keys or nil
  if not needed and (#r.mappings > 0 or #(r.feedback_rules or {}) > 0) then
    needed = M.collect_sync_targets(r).needed_keys
  end

  local extract_params = frame.params or r.dt2.PARAMETERS
  local values, err = r.sx.extract_values_from_frame(frame, extract_params, needed)
  if not values then
    if not pending then
      return
    end
    if (pending.retries_left or 0) > 0 and M.retry_pending_sync(r, now) then
      return
    end
    M.fail_pending_sync(r, now, err or "Bad dump!", 1400, "sync_error")
    return
  end

  local count = 0
  local active_prefix = r.active_track and (tostring(r.active_track) .. ":") or nil
  local out_auto = is_output_ch_auto(r)
  for key, val in pairs(values) do
    r:set_param_state(key, val, true)
    if out_auto and active_prefix and is_track_sound and key:sub(1, #active_prefix) == active_prefix then
      local pid = key:sub(#active_prefix + 1)
      if pid ~= "" then
        r:set_param_state("AUTO:" .. pid, val, true)
      end
    end
    count = count + 1
  end
  if pending and pending.merge_lstsnc and r.snapshots and r.snapshots[0] and r.snapshots[0].values then
    local ls = r.snapshots[0]
    for key, val in pairs(values) do
      if ls.values[key] == nil then
        ls.values[key] = r.mc.clamp(r.mc.round(val), 0, 127)
        ls.count = (ls.count or 0) + 1
      end
    end
  end

  local at_changed = false
  if is_settings then
    M.apply_settings_frame(r, frame)
    local ap = r.sx.extract_active_pattern_from_settings(frame)
    if ap ~= nil then
      r.last_sync_slot = ap
    end
    local prev_at = r.active_track
    local at = r.sx.extract_active_track_from_settings(frame)
    if at ~= nil then
      r.active_track = at
      at_changed = (prev_at ~= at)
    end
  end

  if is_pat_kit then
    r:capture_snapshot(0, true, true)
  end

  if r.sync_stats then
    r.sync_stats.rx_ok = (r.sync_stats.rx_ok or 0) + 1
    if pending and pending.tx_at then
      record_rtt(r, math.max(0, now - pending.tx_at))
    end
  end

  if pending and pending.kind == "active" then
    local trk = (frame.slot or 0) + 1
    pending.pending_tracks[trk] = nil
    if pending.track_queue then
      local next_q = {}
      for _, t in ipairs(pending.track_queue) do
        if t ~= trk then next_q[#next_q + 1] = t end
      end
      pending.track_queue = next_q
    end
    pending.extracted_count = (pending.extracted_count or 0) + count
    if next(pending.pending_tracks) ~= nil then
      -- Preempt multi-track active sync cleanly between steps if a newer full snapshot is queued
      if r.sync_queue and r.sync_queue.snapshot and not r.sync_queue.snapshot.targets then
        r.pending_sync = nil
        r.active_track_syncing = nil
        r.sync_pending_until = 0
        r.last_sync_done_at = now
        r.on_change("sync_progress")
        return
      end
      pending.next_track_at = now + INTER_TRACK_GAP_MS
      pending.expires_at = now + INTER_TRACK_GAP_MS + DUMP_STALL_MS
      r.sync_pending_until = pending.silent and 0 or pending.expires_at
      if not pending.silent then
        r.on_change("sync_progress")
      end
      return
    end
    count = pending.extracted_count
  end

  local total_count = (pending and pending.accum_count or 0) + count
  if pending and pending.follow_up and not pending.superseded then
    local next_p = pending.follow_up
    next_p.accum_count = total_count
    if is_track_sound then
      r.last_sync_kind = "active"
      next_p.primary_status_prefix = "ACT"
    elseif not is_settings then
      r.last_sync_kind = "slot"
      r.last_sync_slot = frame.slot
      next_p.primary_status_prefix = r.sx.format_slot(frame.slot)
    end
    r.pending_sync = nil
    r.sync_pending_until = 0
    r.last_sync_done_at = now
    r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + INTER_DUMP_GAP_MS)
    if not pending.silent then
      r.last_sync_status = "Syncing Settings..."
    end
    r.sync_queue = r.sync_queue or {}
    r.sync_queue.follow_up = {
      req = next_p,
      run_at = now + INTER_DUMP_GAP_MS,
    }
    if not pending.silent then
      r.on_change("sync_progress")
    end
    return
  end

  r.pending_sync = nil
  r.active_track_syncing = nil
  r.sync_pending_until = 0
  r.last_sync_done_at = now
  r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + INTER_DUMP_GAP_MS)
  if pending and pending.track_poll then
    r.poll_fail_streak = 0
  end
  if at_changed and r.refresh_all_feedback then
    r:refresh_all_feedback()
  end
  r.sync_queue = r.sync_queue or {}
  if at_changed and (is_output_ch_auto(r) or has_current_track_target(r)) and r.active_track and not r.sync_queue.snapshot and not (pending and pending.superseded) then
    local at = r.active_track
    r.active_track_syncing = at
    r.sync_queue.track_change = {
      track = at,
      run_at = math.max(now + TRACK_SYNC_DEBOUNCE_MS, now + INTER_DUMP_GAP_MS),
      track_poll = pending and pending.track_poll == true,
    }
    r.on_change("active_track_changed")
    return
  end
  if pending and pending.track_poll then
    if at_changed or is_track_sound then
      r.on_change("active_track_changed")
    end
    return
  end
  if r.broadcast_sys_feedback then
    r:broadcast_sys_feedback("sys.syncing")
  end
  r.sync_flash_until = now + 1400
  r.sync_flash_ok = true
  r.boot_no_dt2 = false
  r.boot_sync_failed = false
  r.boot_sync_error = nil
  if pending and pending.primary_status_prefix then
    r.last_sync_status = string.format("%s (%d)", pending.primary_status_prefix, total_count)
  elseif is_track_sound then
    r.last_sync_kind = "active"
    r.last_sync_status = string.format("ACT (%d)", total_count)
  elseif is_settings then
    r.last_sync_kind = "settings"
    r.last_sync_status = string.format("SET (%d)", total_count)
  else
    r.last_sync_kind = "slot"
    r.last_sync_slot = frame.slot
    r.last_sync_status = string.format("%s (%d)", r.sx.format_slot(frame.slot), total_count)
  end
  if not is_pat_kit and not (pending and pending.silent) then
    r:capture_snapshot(0, false, false)
  end
  if r.boot_check_pending then
    r.boot_check_pending = false
    if not M.get_diagnostics(r).ok then
      r.boot_needs_settings = true
    end
  end
  r.on_change("sync_ok")
  if is_settings and pending and pending.sync_on_ok and M.get_diagnostics(r).ok then
    M.maybe_startup_sync(r)
  end
end

function M.get_diagnostics(r)
  local mcfg = r.dt2_midi_config
  local connected = r:is_dt2_connected()
  local cur_name = r.port_name(r.config.dt2_port)
  if r.boot_no_dt2 or (not connected and (cur_name == nil or cur_name == "none" or not mcfg)) then
    return { ready = false, ok = false, connected = false, issues = { "DT2 NOT CONNECTED" } }
  end
  if not mcfg then
    if r.boot_sync_failed then
      local msg = r.boot_sync_error or "SYNC TIMEOUT"
      return { ready = false, ok = false, connected = true, error = true, issues = { msg } }
    end
    return { ready = false, ok = false, connected = true, issues = { "NEED 0x54 SYNC (K3)" } }
  end
  local issues = {}
  if r.boot_sync_failed and r.boot_sync_error then
    issues[#issues + 1] = r.boot_sync_error
  end
  local pc = mcfg.port_config or {}
  local sc = mcfg.sync or {}
  if pc.encoder_tx_enabled == false then issues[#issues + 1] = "ENC DEST=INT" end
  if pc.trig_tx_enabled == false then issues[#issues + 1] = "TRIG DEST=INT" end
  if pc.mute_tx_enabled == false then issues[#issues + 1] = "MUTE DEST=INT" end
  if pc.output_ch and pc.output_ch ~= "trk" then issues[#issues + 1] = "OUT CH=AUTO" end
  if pc.output_to and pc.output_to ~= "usb" and pc.output_to ~= "midi+usb" then
    issues[#issues + 1] = "OUT=NO USB"
  end
  if pc.input_from and pc.input_from ~= "usb" and pc.input_from ~= "midi+usb" then
    issues[#issues + 1] = "IN=NO USB"
  end
  if r.config.sync_on_pc and not sc.prog_ch_tx then
    issues[#issues + 1] = "PC SEND=OFF"
  end
  local auto_ch = mcfg.auto_channel or 0
  local fx_ch = mcfg.fx_channel or 0
  local uses_fx, uses_auto = false, false
  for _, m in ipairs(r.mappings or {}) do
    for _, t in ipairs(m.targets or {}) do
      if t.track == "auto" then uses_auto = true end
      local p = r.dt2.BY_ID[t.parameter_id]
      if p and p.is_fx then uses_fx = true end
    end
  end
  for _, rule in ipairs(r.feedback_rules or {}) do
    if rule.source then
      if rule.source.track == "auto" then uses_auto = true end
      local p = r.dt2.BY_ID[rule.source.parameter_id]
      if p and p.is_fx then uses_fx = true end
    end
  end
  if auto_ch > 0 then
    local tc = mcfg.track_channels or {}
    for t = 1, 16 do
      if tc[t] == auto_ch then
        issues[#issues + 1] = string.format("AUTO=T%d CH", t)
        break
      end
    end
    if fx_ch > 0 and fx_ch == auto_ch then
      issues[#issues + 1] = "AUTO=FX CH"
    end
  else
    if uses_auto then issues[#issues + 1] = "AUTO CH=OFF" end
    if mcfg.prog_ch_out_ch == "auto" then issues[#issues + 1] = "PC CH=AUTO/OFF" end
  end
  if uses_fx then
    if fx_ch == 0 then
      issues[#issues + 1] = "FX CH=OFF"
    else
      local tc = mcfg.track_channels or {}
      for t = 1, 16 do
        if tc[t] == fx_ch then
          issues[#issues + 1] = string.format("FX=T%d CH", t)
          break
        end
      end
    end
  end
  return {
    ready = true,
    ok = (#issues == 0),
    connected = true,
    issues = issues,
  }
end

function M.request_settings(r, opts)
  local now = r.now_ms()
  local is_poll = opts and opts.track_poll == true
  local silent = opts and opts.silent == true
  r.sync_queue = r.sync_queue or {}

  if r.pending_sync ~= nil then
    if not is_poll and r.pending_sync.track_poll then
      -- Upgrade in-flight poll 0x64 instead of sending a duplicate 0x64
      r.pending_sync.track_poll = false
      r.pending_sync.silent = silent
      r.pending_sync.sync_on_ok = (opts and opts.sync_on_ok == true)
      if not r.pending_sync.silent then
        r.last_sync_status = "Syncing Settings..."
      end
      return true
    elseif is_poll then
      return false
    elseif opts and opts.force then
      -- Queue high-priority settings instead of clobbering active transfer
      local prev = r.sync_queue.settings
      local merged_opts = {
        silent = prev and (prev.opts.silent and silent) or silent,
        sync_on_ok = (opts.sync_on_ok == true) or (prev and prev.opts.sync_on_ok == true) or false,
      }
      r.sync_queue.settings = {
        opts = merged_opts,
        run_at = math.max(now, (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS),
      }
      if not silent then
        r.last_sync_status = "Syncing Settings..."
      end
      return true
    else
      return false
    end
  end

  if not is_poll and not sync_gap_ready(r, now) then
    r.sync_queue.settings = {
      opts = opts,
      run_at = (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS,
    }
    if not silent then
      r.last_sync_status = "Syncing Settings..."
    end
    return true
  end

  r.sync_queue.settings = nil
  r.boot_sync_failed = false
  r.boot_sync_error = nil
  local has_mappings = (#r.mappings > 0) or (#(r.feedback_rules or {}) > 0)
  local info = has_mappings and M.collect_sync_targets(r) or nil
  r.pending_sync = {
    kind = "dump",
    request_type = r.sx.PROJECT_SETTINGS_REQUEST,
    expected_type = r.sx.PROJECT_SETTINGS_RESPONSE,
    expected_slot = 0,
    needed_keys = info and info.needed_keys or nil,
    retries_left = is_poll and 0 or DUMP_RETRIES,
    silent = silent,
    track_poll = is_poll,
    sync_on_ok = opts and opts.sync_on_ok == true,
  }
  if not silent then
    r.sync_flash_until = 0
    r.sync_flash_ok = nil
    r.last_sync_status = "Syncing Settings..."
  end
  M.dispatch_pending_sync(r, now)
  if not silent then
    r.on_change("sync_requested")
  end
  return true
end

function M.maybe_startup_sync(r, opts)
  if not r:is_dt2_connected() then
    return false
  end
  if r.config.startup_sync == "always"
    or (r.config.startup_sync == "needed" and r:needs_snapshot_sync()) then
    M.request_snapshot(r, nil, opts)
    return true
  end
  return false
end

function M.run_startup_check(r)
  r.boot_sync_failed = false
  r.boot_sync_error = nil
  r.boot_needs_settings = false
  r:ensure_dt2_port()
  if not r:is_dt2_connected() then
    r.boot_no_dt2 = true
    r.boot_check_pending = false
    r.boot_needs_settings = true
    r.last_sync_status = "DT2 not found"
    r.on_change("boot_no_dt2")
    return false, "not_connected"
  end
  r.boot_no_dt2 = false
  r.boot_check_pending = true
  if not M.maybe_startup_sync(r, { refresh_settings = true }) then
    M.request_settings(r, { silent = true, force = true })
  end
  return true, "checking"
end

function M.request_snapshot(r, slot, opts)
  local now = r.now_ms()
  r.sync_queue = r.sync_queue or {}
  if r.pending_sync ~= nil or not sync_gap_ready(r, now) then
    if r.pending_sync and r.pending_sync.track_poll then
      r.pending_sync.superseded = true
    end
    r.sync_queue.track_change = nil
    r.active_track_syncing = nil
    r.sync_queue.snapshot = {
      slot = slot,
      opts = opts,
      run_at = math.max(now, (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS),
    }
    r.last_sync_status = "Syncing..."
    r.on_change("sync_requested")
    return
  end
  r.sync_queue.snapshot = nil
  r.sync_queue.track_change = nil
  r.active_track_syncing = nil
  r.boot_sync_failed = false
  r.boot_sync_error = nil
  r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + INTER_DUMP_GAP_MS)
  local mode = (opts and opts.mode) or r.config.sync_mode or "smart"
  local force_full = opts and opts.force_full == true
  local info = M.collect_sync_targets(r)
  local has_mappings = (info.needed_keys ~= nil and next(info.needed_keys) ~= nil)
  local use_active_buf = (slot == nil)
  local need_settings_cfg = info.has_settings
    or (opts and opts.refresh_settings == true)
    or (use_active_buf and not r.dt2_midi_config)
    or (not has_mappings)

  local function make_settings_req()
    return {
      kind = "dump",
      request_type = r.sx.PROJECT_SETTINGS_REQUEST,
      expected_type = r.sx.PROJECT_SETTINGS_RESPONSE,
      expected_slot = 0,
      needed_keys = has_mappings and info.needed_keys or nil,
      retries_left = DUMP_RETRIES,
    }
  end

  r.sync_flash_until = 0
  r.sync_flash_ok = nil

  if not force_full and mode == "active" then
    local tracks = info.sound_tracks
    if #tracks == 0 and not has_mappings then
      tracks = {}
      for t = 1, 16 do tracks[t] = t end
    end
    if #tracks > 0 then
      local pending_tracks = {}
      for _, t in ipairs(tracks) do pending_tracks[t] = true end
      r.pending_sync = {
        kind = "active",
        pending_tracks = pending_tracks,
        needed_keys = has_mappings and info.needed_keys or nil,
        extracted_count = 0,
        follow_up = (info.has_settings or need_settings_cfg) and make_settings_req() or nil,
        retries_left = DUMP_RETRIES,
      }
      r.last_sync_status = string.format("Syncing ACT (%d)...", #tracks)
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif (info.has_settings or need_settings_cfg) and not info.has_kit and not info.has_pattern then
      r.pending_sync = make_settings_req()
      r.last_sync_status = "Syncing Settings..."
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif not info.has_kit and not info.has_pattern then
      r.pending_sync = nil
      r.sync_pending_until = 0
      r.sync_flash_until = now + 900
      r.sync_flash_ok = true
      r.last_sync_status = "No SysEx targets"
      r.boot_check_pending = false
      r.on_change("sync_ok")
      return
    end
  end

  if not force_full and mode == "smart" and has_mappings then
    if not info.has_pattern and not info.has_kit and #info.sound_tracks > 0 and #info.sound_tracks <= 8 then
      local pending_tracks = {}
      for _, t in ipairs(info.sound_tracks) do pending_tracks[t] = true end
      r.pending_sync = {
        kind = "active",
        pending_tracks = pending_tracks,
        needed_keys = info.needed_keys,
        extracted_count = 0,
        follow_up = (info.has_settings or need_settings_cfg) and make_settings_req() or nil,
        retries_left = DUMP_RETRIES,
      }
      r.last_sync_status = string.format("Syncing ACT (%d)...", #info.sound_tracks)
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif not info.has_pattern and (info.has_kit or info.has_sound) then
      r.pending_sync = {
        kind = "dump",
        request_type = use_active_buf and r.sx.ACTIVE_KIT_REQUEST or r.sx.KIT_REQUEST,
        expected_type = use_active_buf and r.sx.ACTIVE_KIT_RESPONSE or r.sx.KIT_RESPONSE,
        expected_slot = use_active_buf and nil or slot,
        needed_keys = info.needed_keys,
        follow_up = (info.has_settings or need_settings_cfg) and make_settings_req() or nil,
        retries_left = DUMP_RETRIES,
      }
      r.last_sync_status = use_active_buf and "Syncing Kit..." or ("Syncing Kit " .. r.sx.format_slot(slot) .. "...")
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif not info.has_pattern and not info.has_kit and not info.has_sound and (info.has_settings or need_settings_cfg) then
      r.pending_sync = make_settings_req()
      r.last_sync_status = "Syncing Settings..."
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif not info.has_pattern and not info.has_kit and not info.has_sound and not info.has_settings and not need_settings_cfg then
      r.pending_sync = nil
      r.sync_pending_until = 0
      r.sync_flash_until = now + 900
      r.sync_flash_ok = true
      r.last_sync_status = "No SysEx targets"
      r.boot_check_pending = false
      r.on_change("sync_ok")
      return
    end
  end

  r.pending_sync = {
    kind = "dump",
    request_type = use_active_buf and r.sx.ACTIVE_PATTERN_KIT_REQUEST or r.sx.PATTERN_KIT_REQUEST,
    expected_type = use_active_buf and r.sx.ACTIVE_PATTERN_KIT_RESPONSE or r.sx.PATTERN_KIT_RESPONSE,
    expected_slot = use_active_buf and nil or slot,
    needed_keys = has_mappings and info.needed_keys or nil,
    follow_up = need_settings_cfg and make_settings_req() or nil,
    retries_left = DUMP_RETRIES,
  }
  r.last_sync_status = use_active_buf and "Syncing Active..." or ("Syncing " .. r.sx.format_slot(slot) .. "...")
  M.dispatch_pending_sync(r, now)
  r.on_change("sync_requested")
end

-- Runs a quiet, minimal SysEx sync strictly for \`targets\` (e.g., on CTRL/FDBK Draft SAVE).
function M.sync_target_list(r, targets, opts)
  local dt2_p = r.config.dt2_port or 1
  local pname = r.port_name and r.port_name(dt2_p) or nil
  if r.is_dt2_connected and not r:is_dt2_connected() and (not pname or pname == "" or pname == "none") then
    return false, "no_dt2"
  end
  local info = collect_from_target_list(r, targets)
  if not info.needed_keys or next(info.needed_keys) == nil then
    return false, "no_targets"
  end

  local now = r.now_ms()
  r.sync_queue = r.sync_queue or {}
  if r.pending_sync ~= nil or not sync_gap_ready(r, now) then
    if not r.sync_queue.snapshot then
      r.sync_queue.snapshot = {
        targets = targets,
        opts = opts,
        run_at = math.max(now, (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS),
      }
    end
    return true, "queued"
  end

  local silent = (opts == nil or opts.silent ~= false)
  local function make_settings_req()
    return {
      kind = "dump",
      request_type = r.sx.PROJECT_SETTINGS_REQUEST,
      expected_type = r.sx.PROJECT_SETTINGS_RESPONSE,
      expected_slot = 0,
      needed_keys = info.needed_keys,
      retries_left = DUMP_RETRIES,
      silent = silent,
      merge_lstsnc = true,
    }
  end

  if info.has_pattern then
    r.pending_sync = {
      kind = "dump",
      request_type = r.sx.ACTIVE_PATTERN_KIT_REQUEST,
      expected_type = r.sx.ACTIVE_PATTERN_KIT_RESPONSE,
      expected_slot = nil,
      needed_keys = info.needed_keys,
      follow_up = info.has_settings and make_settings_req() or nil,
      retries_left = DUMP_RETRIES,
      silent = silent,
      merge_lstsnc = true,
    }
  elseif info.has_kit then
    r.pending_sync = {
      kind = "dump",
      request_type = r.sx.ACTIVE_KIT_REQUEST,
      expected_type = r.sx.ACTIVE_KIT_RESPONSE,
      expected_slot = nil,
      needed_keys = info.needed_keys,
      follow_up = info.has_settings and make_settings_req() or nil,
      retries_left = DUMP_RETRIES,
      silent = silent,
      merge_lstsnc = true,
    }
  elseif info.has_sound and #info.sound_tracks > 0 then
    local pending_tracks = {}
    for _, t in ipairs(info.sound_tracks) do pending_tracks[t] = true end
    r.pending_sync = {
      kind = "active",
      pending_tracks = pending_tracks,
      needed_keys = info.needed_keys,
      extracted_count = 0,
      follow_up = info.has_settings and make_settings_req() or nil,
      retries_left = DUMP_RETRIES,
      silent = silent,
      merge_lstsnc = true,
    }
  elseif info.has_settings then
    r.pending_sync = make_settings_req()
  else
    return false, "no_targets"
  end

  M.dispatch_pending_sync(r, now)
  if not silent then
    r.on_change("sync_requested")
  end
  return true, "started"
end

return M
`,rp=`-- Feedback & echo-guard engine for greipr.
-- Manages controller LED/CC feedback rules, range note tracking, and loop suppression.

local M = {}

local ECHO_TTL_MS = 120

function M.is_echo(r, port_id, bytes)
  local now = r.now_ms()
  local fp = r.mc.fingerprint(port_id, bytes)
  local until_ms = r.echo_guard[fp]
  if until_ms and now <= until_ms then
    r.echo_guard[fp] = nil
    return true
  end
  if until_ms ~= nil then
    r.echo_guard[fp] = nil
  end
  return false
end

function M.record_echo(r, port_id, bytes)
  local fp = r.mc.fingerprint(port_id, bytes)
  r.echo_guard[fp] = r.now_ms() + ECHO_TTL_MS
end

function M.clear_rule_runtime(r, rule)
  if not rule then return end
  r.feedback_lit_notes[rule.id] = nil
  r.feedback_lit_notes[tostring(rule.id) .. ":set"] = nil
  for i = 2, #(rule.dests or {}) do
    r.feedback_lit_notes[tostring(rule.id) .. ":" .. tostring(i)] = nil
  end
  r.feedback_activity[rule.id] = nil
end

function M.dest_matches_origin(dst, origin_source)
  if not origin_source or not dst or dst.type == "note" then return false end
  if origin_source.type == "cc" and origin_source.enc_fmt ~= nil then
    return false
  end
  return (origin_source.port == nil or tonumber(dst.port) == tonumber(origin_source.port))
    and dst.type == origin_source.type
    and tonumber(dst.channel) == tonumber(origin_source.channel)
    and tonumber(dst.number) == tonumber(origin_source.number)
end

function M.send_rule(r, rule, value, origin_source)
  if not rule or not rule.enabled then return 0 end
  local targets = (type(rule.dests) == "table" and #rule.dests > 0) and rule.dests or nil
  if not targets then return 0 end

  local src_spec = (r.meta and r.meta.resolve_spec) and r.meta.resolve_spec(r.dt2, rule.source)
    or (rule.source and rule.source.parameter_id and r.dt2 and r.dt2.BY_ID[rule.source.parameter_id])
  local smin, smax = 0, 127
  if r.dt2 and r.dt2.domain then
    smin, smax = r.dt2.domain(src_spec)
  end

  local next_range_notes = {}
  local outgoing = {}
  local total_sent = 0

  for idx, d in ipairs(targets) do
    local port_id = tonumber(d.port)
    if port_id and port_id ~= r.config.dt2_port and not M.dest_matches_origin(d, origin_source) then
      local pkey = (idx == 1) and rule.id or (tostring(rule.id) .. ":" .. tostring(idx))
      local prev_lit = (type(r.feedback_lit_notes[pkey]) == "number") and r.feedback_lit_notes[pkey] or nil
      local msgs, next_lit = r.mc.build_feedback_rule_messages(d, value, prev_lit, smin, smax)
      r.feedback_lit_notes[pkey] = next_lit
      if next_lit ~= nil and d.fb_mode == "range" then
        local ch = tonumber(d.channel) or 1
        local nkey = port_id .. ":" .. ch .. ":" .. next_lit
        next_range_notes[nkey] = { port = port_id, ch = ch, note = next_lit }
      end
      for _, bytes in ipairs(msgs) do
        outgoing[#outgoing + 1] = { port = port_id, bytes = bytes }
      end
    end
  end

  local set_key = tostring(rule.id) .. ":set"
  local prev_set = r.feedback_lit_notes[set_key] or {}
  for nkey, info in pairs(prev_set) do
    if not next_range_notes[nkey] then
      local off_bytes = { 0x80 | ((info.ch - 1) & 0x0F), info.note & 0x7F, 0 }
      M.record_echo(r, info.port, off_bytes)
      r.send_midi(info.port, off_bytes)
      total_sent = total_sent + 1
    end
  end
  r.feedback_lit_notes[set_key] = next_range_notes

  for _, pkt in ipairs(outgoing) do
    M.record_echo(r, pkt.port, pkt.bytes)
    r.send_midi(pkt.port, pkt.bytes)
    total_sent = total_sent + 1
  end
  if total_sent > 0 then
    r.feedback_activity[rule.id] = r.now_ms()
  end
  return total_sent
end

function M.refresh_all(r)
  local count = 0
  for _, rule in ipairs(r.feedback_rules) do
    if rule.enabled and rule.source then
      local val
      if r.meta and r.meta.is_sys_source(rule.source) then
        val = r.meta.get_sys_value(r, rule.source.parameter_id)
      else
        local sk = r:state_key(rule.source)
        val = sk and r.param_state[sk]
      end
      if val ~= nil then
        if M.send_rule(r, rule, val) > 0 then
          count = count + 1
        end
      end
    end
  end
  return count
end

function M.broadcast(r, key, value, origin_source)
  if not key then return end
  for _, rule in ipairs(r.feedback_rules) do
    if rule.enabled and rule.source and not (r.meta and r.meta.is_sys_source(rule.source))
      and r:state_key(rule.source) == key then
      M.send_rule(r, rule, value, origin_source)
    end
  end
end

function M.broadcast_sys(r, state_id)
  if not state_id or not r.meta then return end
  local val = r.meta.get_sys_value(r, state_id)
  if val == nil then return end
  for _, rule in ipairs(r.feedback_rules) do
    if rule.enabled and rule.source and r.meta.is_sys_source(rule.source)
      and rule.source.parameter_id == state_id then
      M.send_rule(r, rule, val, nil)
    end
  end
end

return M
`,ap=`-- Mapping mode evaluation & glide engine for greipr.
-- Evaluates all 7 input modes (pickup, absolute, scale, glide, toggle, set, nudge)
-- plus relative encoders and tempo-synced glides.

local M = {}

function M.clear_mapping_runtime(r, m)
  if not m then return end
  local function clear_key(k)
    r.pickup_state[k] = nil
    r.scale_state[k] = nil
    if r.rel_base then r.rel_base[k] = nil end
    r.enc_accum[k] = nil
    r.button_held[k] = nil
    r.momentary_prev[k] = nil
    if r.meta_prev then r.meta_prev[k] = nil end
    r.attractor_state[k] = nil
    r.last_ctrl_norm[k] = nil
  end
  clear_key(m.id)
  if r.touch_gate_held then r.touch_gate_held[m.id] = nil end
  if r.gate_deadlines then r.gate_deadlines[m.id] = nil end
  for i = 1, #(m.targets or {}) do
    clear_key(tostring(m.id) .. ":" .. tostring(i))
  end
end

function M.disarm_pickups_for(r, key, except_pkey)
  if not key then return end
  local val = r.param_state[key]
  for _, m in ipairs(r.mappings) do
    for idx, t in ipairs(m.targets) do
      local mode = t.mode or m.source.mode or "absolute"
      if r:state_key(t) == key then
        local pkey = (idx == 1) and m.id or (tostring(m.id) .. ":" .. tostring(idx))
        if pkey ~= except_pkey then
          if r.rel_base then r.rel_base[pkey] = nil end
          if mode == "pickup" then
            local ps = r.pickup_state[pkey]
            if ps then ps.armed = false end
          elseif mode == "scale" then
            local ss = r.scale_state and r.scale_state[pkey]
            if ss and val ~= nil then
              local pdef = r.dt2 and r.dt2.BY_ID[t.parameter_id] or nil
              local pmin, pmax = r.dt2 and r.dt2.domain(pdef) or 0, 127
              local lo = r.mc.clamp(tonumber(t.min) or pmin, pmin, pmax)
              local hi = r.mc.clamp(tonumber(t.max) or pmax, pmin, pmax)
              ss.armed = false
              ss.virt_norm = (hi ~= lo) and r.mc.clamp((val - lo) / (hi - lo), 0, 1) or 0
            end
          elseif mode == "glide" or mode == "attractor" then
            local ast = r.attractor_state[pkey]
            if ast and ast.phase == "return" then
              r.attractor_state[pkey] = nil
            end
          end
        end
      end
    end
  end
end

local function close_gate_for_mapping(r, mapping, now)
  local changed = false
  for idx, target in ipairs(mapping.targets or {}) do
    local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
    if r.pickup_state then r.pickup_state[pkey] = nil end
    if r.scale_state then r.scale_state[pkey] = nil end
    if r.rel_base then r.rel_base[pkey] = nil end
    local ast = r.attractor_state and r.attractor_state[pkey]
    if ast then
      ast.latched = false
      if r.momentary_prev then r.momentary_prev[pkey] = nil end
      if target.attr_return == true then
        local key = r:state_key(target)
        local cur = (key and r.param_state[key] ~= nil) and r.param_state[key] or ast.last_sent
        if cur == ast.base_val then
          r.attractor_state[pkey] = nil
        else
          ast.phase = "return"
          ast.start_val = cur
          ast.goal_val = ast.base_val
          ast.progress = 0
          ast.last_tick_at = now
          ast.last_sent = cur
          ast.done = false
          changed = true
        end
      else
        r.attractor_state[pkey] = nil
      end
    elseif (target.mom == true or target.attr_return == true) and r.momentary_prev and r.momentary_prev[pkey] ~= nil then
      local prev = r.momentary_prev[pkey]
      r.momentary_prev[pkey] = nil
      if r:send_target(target, prev, mapping.source, pkey) ~= nil then
        changed = true
      end
    end
  end
  return changed
end

function M.route_mapping(r, mapping, event)
  local mc = r.mc
  local recorded_mru = false

  local src_rel_fmt = mc.is_relative_src(mapping.source) and mapping.source.enc_fmt or nil
  local gt = mapping.source.gate_type or "none"
  local has_ext_gate = (gt ~= "none" and gt ~= "timeout")
  local is_tmo_gate = (gt == "timeout")
  local has_gate = has_ext_gate or is_tmo_gate
  if has_ext_gate then
    local is_gate_ev = mc.matches_touch_gate(event.port or mapping.source.port, event, mapping.source)
    if is_gate_ev then
      local gt_tmo = tonumber(mapping.source.gate_timeout_ms) or 0
      local is_press = (gt_tmo > 0) or mc.is_gate_pressed(event, gt)
      local was_held = (r.touch_gate_held and r.touch_gate_held[mapping.id]) == true
      if r.touch_gate_held then r.touch_gate_held[mapping.id] = is_press end
      local now = r.now_ms()
      if is_press and gt_tmo > 0 and r.gate_deadlines then
        r.gate_deadlines[mapping.id] = { mapping = mapping, deadline = now + gt_tmo }
      elseif not is_press and r.gate_deadlines then
        r.gate_deadlines[mapping.id] = nil
      end
      if is_press and not was_held then
        for idx, target in ipairs(mapping.targets or {}) do
          local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
          local key = r:state_key(target)
          local av = key and r.param_state[key] or nil
          if (target.mom == true or target.attr_return == true) and av ~= nil and r.momentary_prev then
            r.momentary_prev[pkey] = av
          end
          if target.range_rel == true and av ~= nil and r.rel_base then
            r.rel_base[pkey] = av
          end
        end
      elseif (not is_press) and was_held then
        close_gate_for_mapping(r, mapping, now)
      end
      return
    elseif not (r.touch_gate_held and r.touch_gate_held[mapping.id] == true) then
      return
    end
  elseif is_tmo_gate then
    local now = r.now_ms()
    local prev_gd = r.gate_deadlines and r.gate_deadlines[mapping.id]
    if prev_gd and now >= prev_gd.deadline then
      r.gate_deadlines[mapping.id] = nil
      if r.touch_gate_held then r.touch_gate_held[mapping.id] = false end
      close_gate_for_mapping(r, mapping, now)
    end
    local was_held = (r.touch_gate_held and r.touch_gate_held[mapping.id]) == true
    if r.touch_gate_held then r.touch_gate_held[mapping.id] = true end
    if r.gate_deadlines then
      local tmo = tonumber(mapping.source.gate_timeout_ms) or 300
      r.gate_deadlines[mapping.id] = { mapping = mapping, deadline = now + tmo }
    end
    if not was_held then
      for idx, target in ipairs(mapping.targets or {}) do
        local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
        local key = r:state_key(target)
        local av = key and r.param_state[key] or nil
        if (target.mom == true or target.attr_return == true) and av ~= nil and r.momentary_prev then
          r.momentary_prev[pkey] = av
        end
      end
    end
  end
  for idx, target in ipairs(mapping.targets) do
    if r.meta and r.meta.is_meta_target(target) then
      r.meta.route_target(r, mapping, target, idx, event)
      goto next_target
    end
    local mode = target.mode or mapping.source.mode or "absolute"
    if not target.parameter_id then
      goto next_target
    end
    if r.is_target_track_syncing and r:is_target_track_syncing(target) then
      goto next_target
    end
    local is_rel = (src_rel_fmt ~= nil)
    local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
    r.last_ctrl_norm[pkey] = (not is_rel) and event.normalized or nil
    local key = r:state_key(target)
    local out_val = nil
    local waiting_pickup = false
    local scaling_hold = false
    local anchor_val = r.param_state[key]

    local param_def = r.dt2.BY_ID[target.parameter_id]
    local pmin, pmax = r.dt2.domain(param_def)
    local is_rel_range = (target.range_rel == true) and (not is_rel) and (mode ~= "nudge")
    local lo, hi
    if is_rel_range then
      local base = r.rel_base and r.rel_base[pkey] or nil
      if base == nil then
        if anchor_val == nil then
          goto next_target
        end
        base = anchor_val
        if r.rel_base then r.rel_base[pkey] = base end
      end
      local span = math.max(0, pmax - pmin)
      lo = base + mc.clamp(tonumber(target.min) or 0, -span, span)
      hi = base + mc.clamp(tonumber(target.max) or 0, -span, span)
    else
      lo = mc.clamp(tonumber(target.min) or pmin, pmin, pmax)
      hi = mc.clamp(tonumber(target.max) or pmax, pmin, pmax)
    end
    local eff_target = { min = lo, max = hi, curve = target.curve, invert = target.invert }

    if is_rel then
      local delta = mc.relative_delta(event.value, src_rel_fmt)
      r.last_ctrl_norm[pkey] = nil
      if mode == "toggle" then
        if delta ~= 0 then
          local want_on = (delta > 0)
          if target.invert then want_on = not want_on end
          out_val = want_on and hi or lo
        end
      elseif mode == "nudge" then
        if delta ~= 0 then
          local neg = (delta < 0)
          if target.invert then neg = not neg end
          out_val = mc.nudge_value(
            anchor_val,
            lo,
            hi,
            target.nudge_step or 1,
            neg,
            target.nudge_cycle == true
          )
        end
      else
        local current = anchor_val
        if current == nil and r.config.rel_fallback == "center" then
          current = math.floor((pmin + pmax) / 2)
          r.param_state[key] = current
        end
        if current ~= nil and delta ~= 0 then
          local dir = target.invert and -1 or 1
          local scale = tonumber(target.enc_scale) or 1
          local acc = (r.enc_accum[pkey] or 0) + (delta * dir * scale)
          local step_int = (acc >= 0) and math.floor(acc) or math.ceil(acc)
          r.enc_accum[pkey] = acc - step_int
          if step_int ~= 0 then
            local rlo, rhi = math.min(lo, hi), math.max(lo, hi)
            out_val = mc.clamp(current + step_int, rlo, rhi)
          end
        end
      end
    elseif (mode == "glide" or mode == "attractor") and has_gate and mapping.source.type ~= "note" then
      local now = r.now_ms()
      local goal = mc.clamp(mc.target_value(event.normalized, eff_target), pmin, pmax)
      local ast = r.attractor_state[pkey]
      if ast and ast.latched then
        out_val = goal
        ast.last_sent = goal
        ast.goal_val = goal
      elseif not ast then
        if anchor_val ~= nil then
          local base = (r.momentary_prev and r.momentary_prev[pkey]) or anchor_val
          local reached = (anchor_val == goal)
          r.attractor_state[pkey] = {
            mapping = mapping,
            target = target,
            idx = idx,
            pkey = pkey,
            phase = "hold",
            base_val = base,
            start_val = anchor_val,
            goal_val = goal,
            progress = reached and 1 or 0,
            last_tick_at = now,
            last_sent = anchor_val,
            done = reached,
            latched = reached,
            track_pos = true,
          }
          scaling_hold = true
        end
      else
        if ast.phase == "return" or ast.goal_val ~= goal then
          local cur = (anchor_val ~= nil) and anchor_val or (ast.last_sent or ast.start_val)
          if cur == goal then
            ast.phase = "hold"
            ast.start_val = cur
            ast.goal_val = goal
            ast.progress = 1
            ast.last_sent = cur
            ast.done = true
            ast.latched = true
          else
            ast.phase = "hold"
            ast.start_val = cur
            ast.goal_val = goal
            ast.progress = 0
            ast.last_tick_at = now
            ast.last_sent = cur
            ast.done = false
            ast.latched = false
          end
        end
        scaling_hold = true
      end
    elseif mc.is_button_mode(mode) then
      local on_val = mc.clamp(target.invert and lo or hi, pmin, pmax)
      local off_val = mc.clamp(target.invert and hi or lo, pmin, pmax)
      local is_note = (event.type == "note" or event.type == "noteoff")
      local is_press = is_note and (event.type == "note") or ((not is_note) and (event.value or 0) > 0)
      local is_release = is_note and (event.type == "noteoff") or ((not is_note) and (event.value or 0) == 0)

      if mode == "set" or mode == "momentary" or mode == "trigger" then
        local is_mom = (mode == "momentary") or (mode == "set" and target.mom == true)
        if is_mom then
          if is_press then
            if r.button_held[pkey] then
              r.last_ctrl_norm[pkey] = 1
              out_val = on_val
            elseif anchor_val ~= nil then
              r.momentary_prev[pkey] = anchor_val
              r.button_held[pkey] = true
              r.last_ctrl_norm[pkey] = 1
              out_val = on_val
            else
              r.last_ctrl_norm[pkey] = nil
            end
          elseif is_release then
            if r.button_held[pkey] then
              r.last_ctrl_norm[pkey] = 0
              r.button_held[pkey] = false
              out_val = r.momentary_prev[pkey]
              r.momentary_prev[pkey] = nil
            else
              r.last_ctrl_norm[pkey] = nil
            end
          end
        else
          r.last_ctrl_norm[pkey] = nil
          if is_press and (is_note or not r.button_held[pkey]) then
            r.button_held[pkey] = true
            out_val = mc.clamp(math.floor(hi + 0.5), pmin, pmax)
          elseif is_release then
            r.button_held[pkey] = false
          end
        end
      elseif mode == "nudge" then
        r.last_ctrl_norm[pkey] = nil
        if is_press and (is_note or not r.button_held[pkey]) then
          r.button_held[pkey] = true
          out_val = mc.nudge_value(
            anchor_val,
            lo,
            hi,
            target.nudge_step or 1,
            target.invert == true,
            target.nudge_cycle == true
          )
        elseif is_release then
          r.button_held[pkey] = false
        end
      elseif mode == "glide" or mode == "attractor" then
        local goal = mc.clamp(math.floor(hi + 0.5), pmin, pmax)
        local now = r.now_ms()
        if is_press then
          if not r.button_held[pkey] then
            local prev_ast = r.attractor_state[pkey]
            local cur = (anchor_val ~= nil) and anchor_val or (prev_ast and prev_ast.last_sent or nil)
            if cur == nil then
              r.last_ctrl_norm[pkey] = nil
            else
              r.button_held[pkey] = true
              r.last_ctrl_norm[pkey] = 1
              local base = (prev_ast and prev_ast.phase == "return") and prev_ast.base_val or cur
              r.attractor_state[pkey] = {
                mapping = mapping,
                target = target,
                idx = idx,
                pkey = pkey,
                phase = "hold",
                base_val = base,
                start_val = cur,
                goal_val = goal,
                progress = (cur == goal) and 1 or 0,
                last_tick_at = now,
                last_sent = cur,
                done = (cur == goal),
              }
              scaling_hold = true
            end
          else
            r.last_ctrl_norm[pkey] = 1
          end
        elseif is_release then
          if r.button_held[pkey] then
            r.last_ctrl_norm[pkey] = 0
            r.button_held[pkey] = false
            local ast = r.attractor_state[pkey]
            if ast and target.attr_return == true then
              local cur = (anchor_val ~= nil) and anchor_val or ast.last_sent
              if cur == ast.base_val then
                r.attractor_state[pkey] = nil
              else
                ast.phase = "return"
                ast.start_val = cur
                ast.goal_val = ast.base_val
                ast.progress = 0
                ast.last_tick_at = now
                ast.last_sent = cur
                ast.done = false
              end
            else
              r.attractor_state[pkey] = nil
            end
          else
            r.last_ctrl_norm[pkey] = nil
          end
        end
      else -- "toggle"
        r.last_ctrl_norm[pkey] = nil
        if is_press and (is_note or not r.button_held[pkey]) then
          r.button_held[pkey] = true
          if anchor_val == nil then
            out_val = on_val
          elseif param_def and param_def.kind == "toggle" then
            local is_on = anchor_val > 0
            out_val = (is_on ~= (target.invert == true)) and off_val or on_val
          else
            out_val = (math.abs(anchor_val - on_val) <= math.abs(anchor_val - off_val)) and off_val or on_val
          end
        elseif is_release then
          r.button_held[pkey] = false
        end
      end
    elseif mode == "scale" then
      if not r.config.armed then
        scaling_hold = true
      else
        local phys_eff = mc.transform_normalized(event.normalized, eff_target)
        local anc_eff = (anchor_val ~= nil and hi ~= lo) and mc.clamp((anchor_val - lo) / (hi - lo), 0, 1) or nil
        local out_eff, ss = mc.scale_step(phys_eff, r.scale_state[pkey], anc_eff)
        r.scale_state[pkey] = ss
        local candidate = mc.round(lo + out_eff * (hi - lo))
        if ss.armed or anchor_val == nil or candidate ~= anchor_val then
          out_val = candidate
        else
          scaling_hold = true
        end
      end
    elseif mode == "pickup" then
      if not r.config.armed then
        waiting_pickup = (anchor_val ~= nil)
      else
        local ps = r.pickup_state[pkey]
        if not ps then
          ps = { armed = (anchor_val == nil), last_norm = event.normalized }
          r.pickup_state[pkey] = ps
        end
        if ps.armed or anchor_val == nil then
          ps.armed = true
          ps.last_norm = event.normalized
          out_val = mc.target_value(event.normalized, eff_target)
        else
          local cand = mc.target_value(event.normalized, eff_target)
          local prev_norm = ps.last_norm or event.normalized
          local prev_cand = mc.target_value(prev_norm, eff_target)
          local tol = (pmax - pmin >= 4) and 1 or 0
          local crossed = math.abs(cand - anchor_val) <= tol
            or ((prev_cand - anchor_val) * (cand - anchor_val) <= 0)
          ps.last_norm = event.normalized
          if crossed then
            ps.armed = true
            out_val = cand
          else
            waiting_pickup = true
          end
        end
      end
    else
      if event.type ~= "noteoff" then
        out_val = mc.target_value(event.normalized, eff_target)
      end
    end

    local param = param_def
    if out_val ~= nil then
      out_val = mc.clamp(out_val, pmin, pmax)
      local sent = r:send_target(target, out_val, mapping.source, pkey)
      if sent ~= nil then
        if not recorded_mru then
          r:record_mru(mapping.id, r.dt2.normalize(param, sent))
          recorded_mru = true
        end
        if idx == 1 then
          r.last_activity = {
            mapping_id = mapping.id,
            source_text = mc.format_source(mapping.source),
            target_text = r:format_target(target),
            value = sent,
            param = param,
            mode = mode,
            pickup_waiting = false,
            anchor = sent,
            physical_norm = event.normalized,
            timestamp_ms = r.now_ms(),
          }
        end
      end
    elseif waiting_pickup or scaling_hold then
      if not recorded_mru then
        r:record_mru(mapping.id, anchor_val and r.dt2.normalize(param, anchor_val) or nil)
        recorded_mru = true
      end
      if idx == 1 then
        r.last_activity = {
          mapping_id = mapping.id,
          source_text = mc.format_source(mapping.source),
          target_text = r:format_target(target),
          value = anchor_val,
          param = param,
          mode = mode,
          pickup_waiting = waiting_pickup,
          anchor = anchor_val,
          physical_norm = event.normalized,
          timestamp_ms = r.now_ms(),
        }
      end
    end
    ::next_target::
  end
end

function M.tick_attractors(r)
  local now = r.now_ms()
  local changed = false
  if r.gate_deadlines and next(r.gate_deadlines) ~= nil then
    local expired = {}
    for id, gd in pairs(r.gate_deadlines) do
      if now >= gd.deadline then
        expired[#expired + 1] = id
      end
    end
    for _, id in ipairs(expired) do
      local gd = r.gate_deadlines[id]
      r.gate_deadlines[id] = nil
      if r.touch_gate_held then r.touch_gate_held[id] = false end
      if gd and gd.mapping and close_gate_for_mapping(r, gd.mapping, now) then
        changed = true
      end
    end
  end
  if not r.attractor_state or next(r.attractor_state) == nil then
    if changed then r.on_change("gate_timeout") end
    return changed
  end
  local raw_bpm = tonumber(r.get_bpm and r.get_bpm()) or 120
  local bpm = r.mc.clamp(raw_bpm, 20, 300)
  local full_ms = function(beats)
    return (math.max(0.25, tonumber(beats) or 8) / bpm) * 60000
  end
  local completed = {}

  for pkey, ast in pairs(r.attractor_state) do
    if not ast.done then
      local dt = math.max(0, now - (ast.last_tick_at or now))
      ast.last_tick_at = now
      local pdef = r.dt2 and r.dt2.BY_ID[ast.target.parameter_id]
      local pmin, pmax = r.dt2.domain(pdef)
      local span = math.abs(ast.goal_val - ast.start_val)
      if span <= 0 then
        ast.progress = 1
      else
        local seg_ms = math.max(1, full_ms(ast.target.attr_beats) * (span / math.max(1, pmax - pmin)))
        ast.progress = math.min(1, (ast.progress or 0) + (dt / seg_ms))
      end

      local next_v = r.mc.glide_value(ast.start_val, ast.goal_val, ast.progress, ast.target.curve)
      if next_v ~= ast.last_sent or (ast.progress >= 1 and ast.last_sent ~= ast.goal_val) then
        if ast.progress >= 1 then next_v = ast.goal_val end
        local sent = r:send_target(ast.target, next_v, ast.mapping.source, ast.pkey)
        if sent ~= nil then
          ast.last_sent = sent
          r:record_mru(ast.mapping.id, r.dt2.normalize(pdef, sent))
          if ast.idx == 1 then
            r.last_activity = {
              mapping_id = ast.mapping.id,
              source_text = r.mc.format_source(ast.mapping.source),
              target_text = r:format_target(ast.target),
              value = sent,
              param = r.dt2.BY_ID[ast.target.parameter_id],
              mode = "glide",
              pickup_waiting = false,
              anchor = sent,
              physical_norm = (ast.phase == "hold") and 1 or 0,
              timestamp_ms = now,
            }
          end
          changed = true
        end
      end

      if ast.progress >= 1 then
        if ast.phase == "return" then
          completed[#completed + 1] = pkey
        else
          ast.done = true
          if ast.track_pos then
            ast.latched = true
          end
        end
      end
    end
  end

  for _, k in ipairs(completed) do
    r.attractor_state[k] = nil
  end
  if changed then
    r.on_change("glide")
  end
  return changed
end

function M.mode_needs_sync(mc, mode, rel_fallback, is_rel_src, target)
  return mode == "pickup"
    or mode == "scale"
    or mode == "momentary"
    or (mode == "set" and target and target.mom == true)
    or mode == "glide"
    or mode == "attractor"
    or (target and target.attr_return == true)
    or (target and target.range_rel == true)
    or ((is_rel_src or mc.is_relative_mode(mode)) and mode ~= "toggle" and mode ~= "nudge" and rel_fallback == "wait")
end

return M
`,sp=`-- System meta-action engine & observable system states for greipr.
-- Allows MIDI controllers to trigger live system operations (Snapshots, Arm/Safe,
-- DT2 Sync, Push Feedback, Panic Reset) as \`SYS\` targets inside \`CTRL\` mappings,
-- and exposes live system state (\`SYS:*\`) to \`FDBK\` LED rules without polluting DT2 param_state.

local M = {}

local function clamp_int(v, lo, hi)
  v = tonumber(v) or lo
  if v < lo then return lo end
  if v > hi then return hi end
  return math.floor(v + 0.5)
end

M.LOAD_SLOT_OPTS = { "cur", 0, 1, 2, 3, 4 }
M.LOAD_SLOT_SHORT = { cur = "CUR", [0] = "LS", [1] = "S1", [2] = "S2", [3] = "S3", [4] = "S4" }
M.LOAD_SLOT_LABELS = { "Current", "Last Sync", "Slot 1", "Slot 2", "Slot 3", "Slot 4" }

M.SAVE_SLOT_OPTS = { "cur", 1, 2, 3, 4 }
M.SAVE_SLOT_SHORT = { cur = "CUR", [1] = "S1", [2] = "S2", [3] = "S3", [4] = "S4" }
M.SAVE_SLOT_LABELS = { "Current", "Slot 1", "Slot 2", "Slot 3", "Slot 4" }

M.SELECT_SLOT_OPTS = { 1, 2, 3, 4 }
M.SELECT_SLOT_SHORT = { [1] = "S1", [2] = "S2", [3] = "S3", [4] = "S4" }
M.SELECT_SLOT_LABELS = { "Slot 1", "Slot 2", "Slot 3", "Slot 4" }

M.ARM_VAL_OPTS = { "safe", "arm" }
M.ARM_VAL_SHORT = { safe = "SAFE", arm = "ARM" }
M.ARM_VAL_LABELS = { "SAFE", "ARM" }

M.SYNC_MODE_OPTS = { "cur", "smart", "active", "full" }
M.SYNC_MODE_SHORT = { cur = "CUR", smart = "SMRT", active = "ACT", full = "FULL" }
M.SYNC_MODE_LABELS = { "Current", "Smart", "Active", "Full" }

M.MORPH_TYPE_OPTS = { "cont", "all" }
M.MORPH_TYPE_SHORT = { cont = "CONT", all = "ALL" }
M.MORPH_TYPE_LABELS = { "Continuous", "All Params" }

M.ACTIONS = {
  {
    id = "meta.snap_load",
    short = "LOAD",
    label = "Load Snap",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = "cur",
    default_arg2 = false,
    allow_in_safe = false,
  },
  {
    id = "meta.snap_save",
    short = "SAVE",
    label = "Save Snap",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = "cur",
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.snap_slot",
    short = "SLOT",
    label = "Select Slot",
    modes = { "trigger", "nudge", "absolute" },
    default_mode = "trigger",
    default_arg = 1,
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.arm",
    short = "ARM",
    label = "Arm / Safe",
    modes = { "toggle", "set" },
    default_mode = "toggle",
    default_arg = "safe",
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.sync",
    short = "SYNC",
    label = "Sync DT2",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = "cur",
    default_arg2 = true,
    allow_in_safe = true,
  },
  {
    id = "meta.push_fdbk",
    short = "PUSH",
    label = "Push Fdbk",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = nil,
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.panic",
    short = "PNC",
    label = "Panic Reset",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = nil,
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.morph",
    short = "MRPH",
    label = "Morph Snap",
    modes = { "absolute", "pickup" },
    default_mode = "absolute",
    default_arg = "cur",
    default_arg2 = "cont",
    allow_in_safe = false,
  },
}

M.BY_ID = {}
for _, a in ipairs(M.ACTIONS) do
  M.BY_ID[a.id] = a
end

local SYS_TOGGLE_VALUES = {
  { short = "OFF", label = "OFF" },
  { short = "ON",  label = "ON" },
}

local SYS_ARM_VALUES = {
  { short = "SAFE", label = "SAFE" },
  { short = "ARM",  label = "ARM" },
}

local SYS_SLOT_VALUES = {
  { short = "S1", label = "Slot 1" },
  { short = "S2", label = "Slot 2" },
  { short = "S3", label = "Slot 3" },
  { short = "S4", label = "Slot 4" },
}

M.SYS_STATES = {
  { id = "sys.armed",     short = "ARM",  label = "Armed State", kind = "toggle",     min = 0, max = 1,   values = SYS_ARM_VALUES },
  { id = "sys.snap_slot", short = "SLOT", label = "Snap Slot",   kind = "enum",       min = 1, max = 4,   values = SYS_SLOT_VALUES },
  { id = "sys.syncing",   short = "SYNC", label = "Sync Active", kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.snap_1",    short = "S1",   label = "Snap 1 Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.snap_2",    short = "S2",   label = "Snap 2 Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.snap_3",    short = "S3",   label = "Snap 3 Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.snap_4",    short = "S4",   label = "Snap 4 Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.lstsnc",    short = "LSNC", label = "LstSnc Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.morph",     short = "MRPH", label = "Morph Pos",   kind = "continuous", min = 0, max = 127 },
}

M.SYS_BY_ID = {}
for _, s in ipairs(M.SYS_STATES) do
  M.SYS_BY_ID[s.id] = s
end

function M.is_meta_target(t)
  if not t then return false end
  if t.parameter_id ~= nil and M.BY_ID[t.parameter_id] ~= nil then
    return true
  end
  return t.track == "sys" and (t.parameter_id == nil or M.SYS_BY_ID[t.parameter_id] == nil)
end

function M.is_sys_source(src)
  if not src then return false end
  if src.parameter_id ~= nil and M.SYS_BY_ID[src.parameter_id] ~= nil then
    return true
  end
  return src.track == "sys" and (src.parameter_id == nil or M.BY_ID[src.parameter_id] == nil)
end

-- Resolves the parameter specification for either a DT2 param or a SYS:* state.
function M.resolve_spec(dt2, tbl)
  if not tbl or not tbl.parameter_id then return nil end
  if M.is_sys_source(tbl) then
    return M.SYS_BY_ID[tbl.parameter_id]
  end
  return dt2 and dt2.BY_ID and dt2.BY_ID[tbl.parameter_id] or nil
end

function M.sys_state_key(state_id)
  if not state_id then return nil end
  return "SYS:" .. tostring(state_id)
end

function M.get_sys_value(r, state_id)
  if not r or not state_id then return nil end
  if state_id == "sys.armed" then
    return (r.config and r.config.armed) and 1 or 0
  elseif state_id == "sys.snap_slot" then
    return clamp_int(r.active_snap_slot or 1, 1, 4)
  elseif state_id == "sys.syncing" then
    return (r.pending_sync ~= nil and not r.pending_sync.silent) and 1 or 0
  elseif state_id == "sys.snap_1" then
    return (r.snapshots and r.snapshots[1] ~= nil) and 1 or 0
  elseif state_id == "sys.snap_2" then
    return (r.snapshots and r.snapshots[2] ~= nil) and 1 or 0
  elseif state_id == "sys.snap_3" then
    return (r.snapshots and r.snapshots[3] ~= nil) and 1 or 0
  elseif state_id == "sys.snap_4" then
    return (r.snapshots and r.snapshots[4] ~= nil) and 1 or 0
  elseif state_id == "sys.lstsnc" then
    return (r.snapshots and r.snapshots[0] ~= nil) and 1 or 0
  elseif state_id == "sys.morph" then
    return clamp_int((r.morph and r.morph.pos or 0) * 127, 0, 127)
  end
  return nil
end

function M.mode_allowed(action_def, mode)
  if not action_def or not mode then return false end
  for _, m in ipairs(action_def.modes or {}) do
    if m == mode then return true end
  end
  return false
end

function M.normalize_target(t)
  if not t then return t end
  local def = (t.parameter_id and M.BY_ID[t.parameter_id]) or M.ACTIONS[1]
  t.track = "sys"
  t.parameter_id = def.id
  if def.id == "meta.arm" then
    if t.mode == "momentary" then
      t.mode = "set"
      if t.mom == nil then t.mom = true end
    elseif t.mode == "trigger" or t.mode == "gate" then
      t.mode = "set"
    end
    t.mom = (t.mom == true)
  end
  if not M.mode_allowed(def, t.mode) then
    t.mode = def.default_mode
  end
  if def.id == "meta.snap_load" then
    local valid = false
    for _, v in ipairs(M.LOAD_SLOT_OPTS) do
      if v == t.meta_arg then valid = true break end
    end
    if not valid then t.meta_arg = def.default_arg end
  elseif def.id == "meta.snap_save" then
    local valid = false
    for _, v in ipairs(M.SAVE_SLOT_OPTS) do
      if v == t.meta_arg then valid = true break end
    end
    if not valid then t.meta_arg = def.default_arg end
  elseif def.id == "meta.snap_slot" then
    local n = tonumber(t.meta_arg)
    t.meta_arg = (n and n >= 1 and n <= 4) and math.floor(n) or def.default_arg
  elseif def.id == "meta.arm" then
    if t.meta_arg ~= "arm" and t.meta_arg ~= "safe" then
      t.meta_arg = def.default_arg
    end
  elseif def.id == "meta.sync" then
    local valid = false
    for _, v in ipairs(M.SYNC_MODE_OPTS) do
      if v == t.meta_arg then valid = true break end
    end
    if not valid then t.meta_arg = def.default_arg end
    if t.meta_arg2 == nil then t.meta_arg2 = def.default_arg2 end
  elseif def.id == "meta.panic" then
    if t.meta_arg2 == nil then t.meta_arg2 = def.default_arg2 end
  elseif def.id == "meta.morph" then
    local valid = false
    for _, v in ipairs(M.LOAD_SLOT_OPTS) do
      if v == t.meta_arg then valid = true break end
    end
    if not valid then t.meta_arg = def.default_arg end
    if t.meta_arg2 ~= "cont" and t.meta_arg2 ~= "all" then
      t.meta_arg2 = def.default_arg2
    end
    t.curve = t.curve or "linear"
  end
  return t
end

function M.format_target(t)
  if not t then return "SYS ---" end
  local def = M.BY_ID[t.parameter_id]
  if not def then return "SYS ---" end
  if def.id == "meta.snap_load" then
    local lbl = M.LOAD_SLOT_SHORT[t.meta_arg] or "CUR"
    return "SYS Load " .. lbl
  elseif def.id == "meta.snap_save" then
    local lbl = M.SAVE_SLOT_SHORT[t.meta_arg] or "CUR"
    return "SYS Save " .. lbl
  elseif def.id == "meta.snap_slot" then
    if (t.mode or def.default_mode) == "trigger" then
      local lbl = M.SELECT_SLOT_SHORT[tonumber(t.meta_arg) or 1] or "S1"
      return "SYS Slot " .. lbl
    end
    return "SYS Slot"
  elseif def.id == "meta.arm" then
    local mode = t.mode or def.default_mode
    if mode == "trigger" then
      return (t.meta_arg == "arm") and "SYS Arm" or "SYS Safe"
    end
    return "SYS Arm/Safe"
  elseif def.id == "meta.sync" then
    return "SYS Sync"
  elseif def.id == "meta.push_fdbk" then
    return "SYS Push"
  elseif def.id == "meta.panic" then
    return "SYS Panic"
  elseif def.id == "meta.morph" then
    local lbl = M.LOAD_SLOT_SHORT[t.meta_arg] or "CUR"
    return "SYS Morph " .. lbl
  end
  return "SYS " .. (def.short or def.id)
end

function M.format_sys_source(src)
  if not src then return "SYS ---" end
  local def = M.SYS_BY_ID[src.parameter_id]
  if not def then return "SYS ---" end
  return "SYS " .. def.short
end

-- Suggests a matching FDBK source rule when mirroring a SYS CTRL mapping.
function M.mirror_sys_source(target)
  if not target or not M.is_meta_target(target) then return nil end
  local id = target.parameter_id
  if id == "meta.arm" then
    return {
      source = { track = "sys", parameter_id = "sys.armed" },
      fb_mode = "gate",
      min = 0,
      max = 127,
      threshold = 1,
    }
  elseif id == "meta.snap_slot" then
    local mode = target.mode or "trigger"
    local slot = clamp_int(target.meta_arg or 1, 1, 4)
    if mode == "trigger" then
      return {
        source = { track = "sys", parameter_id = "sys.snap_slot" },
        fb_mode = "range",
        min = slot,
        max = slot,
        out_val = 127,
      }
    end
    return {
      source = { track = "sys", parameter_id = "sys.snap_slot" },
      fb_mode = "value",
      min = 0,
      max = 127,
    }
  elseif id == "meta.snap_load" or id == "meta.snap_save" then
    local arg = target.meta_arg
    if arg == 0 then
      return {
        source = { track = "sys", parameter_id = "sys.lstsnc" },
        fb_mode = "gate",
        min = 0,
        max = 127,
        threshold = 1,
      }
    elseif type(arg) == "number" and arg >= 1 and arg <= 4 then
      return {
        source = { track = "sys", parameter_id = "sys.snap_" .. tostring(math.floor(arg)) },
        fb_mode = "gate",
        min = 0,
        max = 127,
        threshold = 1,
      }
    end
    return {
      source = { track = "sys", parameter_id = "sys.snap_slot" },
      fb_mode = "value",
      min = 0,
      max = 127,
    }
  elseif id == "meta.sync" then
    return {
      source = { track = "sys", parameter_id = "sys.syncing" },
      fb_mode = "gate",
      min = 0,
      max = 127,
      threshold = 1,
    }
  elseif id == "meta.morph" then
    return {
      source = { track = "sys", parameter_id = "sys.morph" },
      fb_mode = "value",
      min = 0,
      max = 127,
    }
  end
  return nil
end

local function resolve_slot(r, arg, allow_zero)
  if arg == "cur" or arg == nil then
    return clamp_int(r.active_snap_slot or 1, 1, 4)
  end
  local n = tonumber(arg)
  if n == 0 and allow_zero then return 0 end
  return clamp_int(n or 1, 1, 4)
end

-- Evaluates and executes a single meta-action target triggered by controller MIDI.
-- Emits \`r:emit_meta_event(...)\` only when executed from controller MIDI so UI toasts
-- fire exclusively for controller-initiated meta actions.
function M.route_target(r, mapping, target, idx, event)
  local def = target and target.parameter_id and M.BY_ID[target.parameter_id]
  if not def then return false end

  local mode = target.mode or def.default_mode
  if not M.mode_allowed(def, mode) then
    mode = def.default_mode
  end

  local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
  local rel_fmt = (r.mc and r.mc.is_relative_src and r.mc.is_relative_src(mapping.source)) and mapping.source.enc_fmt or nil
  local rel_delta = rel_fmt and r.mc.relative_delta(event.value, rel_fmt) or 0
  local is_note = (event.type == "note" or event.type == "noteoff")
  local is_press = is_note and (event.type == "note") or ((not is_note) and (event.value or 0) > 0)
  local is_release = is_note and (event.type == "noteoff") or ((not is_note) and (event.value or 0) == 0)
  local rising_edge = (rel_fmt ~= nil and rel_delta ~= 0) or (is_press and (is_note or not r.button_held[pkey]))

  if def.id == "meta.snap_load" then
    if rising_edge then
      r.button_held[pkey] = true
      local slot = resolve_slot(r, target.meta_arg, true)
      local lbl = (slot == 0) and "LSTSNC" or ("S" .. slot)
      local snap = r.snapshots and r.snapshots[slot]
      if not snap then
        r:emit_meta_event(def.id, lbl .. " EMPTY", false, false)
        return true
      end
      if not r.config.armed then
        r:emit_meta_event(def.id, "SAFE: NOT SENT", false, false)
        return true
      end
      local n = r:recall_snapshot(slot)
      r:emit_meta_event(def.id, "LOAD " .. lbl .. " (" .. n .. ")", true, false)
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.snap_save" then
    if rising_edge then
      r.button_held[pkey] = true
      local slot = resolve_slot(r, target.meta_arg, false)
      local snap = r:capture_snapshot(slot)
      if not snap or (snap.count or 0) == 0 then
        r:clear_snapshot(slot)
        r:emit_meta_event(def.id, "NO DATA - SYNC", false, false)
        return true
      end
      r:emit_meta_event(def.id, "SAVED S" .. slot .. " (" .. snap.count .. ")", true, true)
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.snap_slot" then
    if mode == "absolute" then
      if event.type == "noteoff" then return false end
      local norm = r.mc.clamp(tonumber(event.normalized) or 0, 0, 1)
      if target.invert then norm = 1 - norm end
      local next_slot = clamp_int(math.floor(norm * 4) + 1, 1, 4)
      if next_slot ~= (r.active_snap_slot or 1) then
        r:set_active_snap_slot(next_slot)
        r:emit_meta_event(def.id, "SLOT S" .. next_slot, true, true)
        return true
      end
      return false
    elseif mode == "nudge" then
      if rising_edge then
        if not rel_fmt then r.button_held[pkey] = true end
        local cur = clamp_int(r.active_snap_slot or 1, 1, 4)
        local step = clamp_int(tonumber(target.nudge_step) or 1, 1, 3)
        local dir = target.invert and -1 or 1
        if rel_fmt and rel_delta < 0 then dir = -dir end
        local nxt
        if target.nudge_cycle == true then
          nxt = 1 + (((cur - 1) + dir * step) % 4)
        else
          nxt = clamp_int(cur + dir * step, 1, 4)
        end
        r:set_active_snap_slot(nxt)
        r:emit_meta_event(def.id, "SLOT S" .. nxt, true, true)
        return true
      elseif is_release then
        r.button_held[pkey] = false
      end
      return false
    else -- "trigger"
      if rising_edge then
        r.button_held[pkey] = true
        local nxt = resolve_slot(r, target.meta_arg, false)
        r:set_active_snap_slot(nxt)
        r:emit_meta_event(def.id, "SLOT S" .. nxt, true, true)
        return true
      elseif is_release then
        r.button_held[pkey] = false
      end
      return false
    end
  elseif def.id == "meta.arm" then
    local target_armed = (target.meta_arg == "arm")
    if rel_fmt and rel_delta ~= 0 and (mode == "toggle" or mode == "gate") then
      local nxt = (rel_delta > 0)
      if mode == "gate" and not target_armed then nxt = not nxt end
      r:set_armed(nxt)
      r:emit_meta_event(def.id, nxt and "ARMED" or "SAFE MODE", true, true)
      return true
    end
    if mode == "toggle" then
      if rising_edge then
        r.button_held[pkey] = true
        local nxt = not r.config.armed
        r:set_armed(nxt)
        r:emit_meta_event(def.id, nxt and "ARMED" or "SAFE MODE", true, true)
        return true
      elseif is_release then
        r.button_held[pkey] = false
      end
      return false
    elseif mode == "set" or mode == "trigger" or mode == "momentary" then
      local is_mom = (mode == "momentary") or (mode == "set" and target.mom == true)
      if is_mom then
        if is_press then
          if not r.button_held[pkey] then
            r.meta_prev[pkey] = (r.config.armed == true)
            r.button_held[pkey] = true
            if r.config.armed ~= target_armed then
              r:set_armed(target_armed)
            end
            r:emit_meta_event(def.id, target_armed and "ARMED" or "SAFE MODE", true, true)
            return true
          end
        elseif is_release then
          if r.button_held[pkey] then
            local prev = r.meta_prev[pkey]
            r.button_held[pkey] = false
            r.meta_prev[pkey] = nil
            if prev ~= nil then
              r:set_armed(prev)
              r:emit_meta_event(def.id, prev and "ARMED" or "SAFE MODE", true, true)
              return true
            end
          end
        end
      else
        if rising_edge then
          r.button_held[pkey] = true
          r:set_armed(target_armed)
          r:emit_meta_event(def.id, target_armed and "ARMED" or "SAFE MODE", true, true)
          return true
        elseif is_release then
          r.button_held[pkey] = false
        end
      end
      return false
    elseif mode == "gate" then
      if is_press then
        r.button_held[pkey] = true
        if r.config.armed ~= target_armed then
          r:set_armed(target_armed)
          r:emit_meta_event(def.id, target_armed and "ARMED" or "SAFE MODE", true, true)
          return true
        end
      elseif is_release then
        r.button_held[pkey] = false
        local off_armed = not target_armed
        if r.config.armed ~= off_armed then
          r:set_armed(off_armed)
          r:emit_meta_event(def.id, off_armed and "ARMED" or "SAFE MODE", true, true)
          return true
        end
      end
      return false
    end
  elseif def.id == "meta.sync" then
    if rising_edge then
      r.button_held[pkey] = true
      local dt2_p = r.config.dt2_port or 1
      local pname = r.port_name and r.port_name(dt2_p) or nil
      if r.is_dt2_connected and not r:is_dt2_connected() and (not pname or pname == "" or pname == "none") then
        r:emit_meta_event(def.id, "DT2 NOT FOUND", false, false)
        return true
      end
      local was_busy = (r.pending_sync ~= nil)
      local sync_mode = (target.meta_arg and target.meta_arg ~= "cur") and target.meta_arg or nil
      r:request_snapshot(nil, {
        mode = sync_mode,
        refresh_settings = (target.meta_arg2 == true),
      })
      r:emit_meta_event(def.id, was_busy and "SYNC QUEUED" or "SYNCING...", true, false)
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.push_fdbk" then
    if rising_edge then
      r.button_held[pkey] = true
      local n = r:refresh_all_feedback()
      r:emit_meta_event(def.id, "PUSH: " .. n, true, false)
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.panic" then
    if rising_edge then
      r.button_held[pkey] = true
      local want_ls = (target.meta_arg2 == true)
      local res = r:panic_reset({ recall_lstsnc = want_ls })
      if want_ls and not r.config.armed then
        r:emit_meta_event(def.id, "PANIC (SAFE)", false, false)
      elseif want_ls and res.recalled > 0 then
        r:emit_meta_event(def.id, "PANIC+LS (" .. res.recalled .. ")", true, false)
      else
        r:emit_meta_event(def.id, "PANIC RESET", true, false)
      end
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.morph" then
    if event.type == "noteoff" then return false end
    local slot = resolve_slot(r, target.meta_arg, true)
    local lbl = (slot == 0) and "LS" or ("S" .. slot)
    if rel_fmt then
      if rel_delta == 0 then return false end
      local step_d = target.invert and -rel_delta or rel_delta
      local ok, reason = r:step_morph(step_d, slot, {
        curve = target.curve or "linear",
        discrete_mode = target.meta_arg2 or "cont",
        origin_source = mapping.source,
        from_controller = true,
      })
      if ok then
        local pct = math.floor((r.morph and r.morph.pos or 0) * 100 + 0.5)
        r:emit_meta_event(def.id, string.format("MRPH %s %d%%", lbl, pct), true, false)
        return true
      elseif reason == "safe" then
        r:emit_meta_event(def.id, "SAFE: NOT SENT", false, false)
      elseif reason == "empty" then
        r:emit_meta_event(def.id, lbl .. " EMPTY", false, false)
      end
      return false
    end
    local phys = r.mc.clamp(tonumber(event.normalized) or 0, 0, 1)
    if target.invert then phys = 1 - phys end
    if mode == "pickup" then
      local cur_pos = (r.morph and r.morph.target_slot == slot) and (r.morph.pos or 0) or 0
      local ps = r.pickup_state[pkey]
      if not ps then
        ps = { armed = math.abs(phys - cur_pos) <= (1 / 127), last_norm = phys }
        r.pickup_state[pkey] = ps
      end
      if not ps.armed then
        local prev = ps.last_norm or phys
        local crossed = math.abs(phys - cur_pos) <= (1 / 127) or ((prev - cur_pos) * (phys - cur_pos) <= 0)
        ps.last_norm = phys
        if crossed then
          ps.armed = true
        else
          return false
        end
      else
        ps.last_norm = phys
      end
    end
    local ok, reason = r:set_morph(phys, {
      slot = slot,
      curve = target.curve or "linear",
      discrete_mode = target.meta_arg2 or "cont",
      origin_source = mapping.source,
      from_controller = true,
    })
    if ok then
      local pct = math.floor(phys * 100 + 0.5)
      r:emit_meta_event(def.id, string.format("MRPH %s %d%%", lbl, pct), true, false)
      return true
    elseif reason == "safe" then
      r:emit_meta_event(def.id, "SAFE: NOT SENT", false, false)
    elseif reason == "empty" then
      r:emit_meta_event(def.id, lbl .. " EMPTY", false, false)
    end
    return false
  end

  return false
end

return M
`,op=`-- Declarative profile validator for greipr.
-- Used both at runtime (on profile import / load) and by the CLI profile-validation tool.

local M = {}

local VALID_SRC_TYPES = {
  none = true,
  cc = true,
  touch = true,
  note = true,
  nrpn = true,
  pitchbend = true,
  ["channel-pressure"] = true,
  ["poly-pressure"] = true,
}

local VALID_FB_TYPES = {
  cc = true,
  note = true,
  nrpn = true,
  pitchbend = true,
  ["channel-pressure"] = true,
  ["poly-pressure"] = true,
  program = true,
}

local VALID_CURVES = {
  linear = true,
  exponential = true,
  logarithmic = true,
}

local function make_set(list)
  local s = {}
  for _, v in ipairs(list or {}) do s[v] = true end
  return s
end

local function is_int_in(v, lo, hi)
  local n = tonumber(v)
  return n ~= nil and n >= lo and n <= hi and math.floor(n) == n
end

local function target_state_key(dt2, meta, t)
  if not t or not t.parameter_id then return nil end
  if meta and (meta.is_meta_target(t) or meta.is_sys_source(t)) then return nil end
  local p = dt2 and dt2.BY_ID[t.parameter_id]
  if not p then return nil end
  if p.is_fx then return "FX:" .. t.parameter_id end
  if t.track == "auto" then return "AUTO:" .. t.parameter_id end
  if t.track == "current" then return "CUR:" .. t.parameter_id end
  return tostring(t.track) .. ":" .. t.parameter_id
end

function M.validate(data, deps)
  local errors = {}
  local warnings = {}
  local dt2 = deps and deps.dt2_params
  local mc = deps and deps.midi_core
  local meta = deps and deps.meta_engine
  local max_snap = (deps and deps.max_snap_params) or 24

  local function err(msg) errors[#errors + 1] = msg end
  local function warn(msg) warnings[#warnings + 1] = msg end

  if type(data) ~= "table" then
    err("Profile must be a YAML mapping")
    return { ok = false, errors = errors, warnings = warnings, stats = { mappings = 0, feedback_rules = 0, snap_keys = 0 } }
  end

  if data.schema ~= nil and data.schema ~= 1 and data.schema ~= 2 then
    err("Unsupported schema: " .. tostring(data.schema))
  end
  if data.mappings ~= nil and type(data.mappings) ~= "table" then
    err("mappings must be a table")
  end
  if data.feedback_rules ~= nil and type(data.feedback_rules) ~= "table" then
    err("feedback_rules must be a table")
  end

  local valid_modes = make_set(mc and mc.SOURCE_MODES or {})
  valid_modes["gate"] = true
  valid_modes["momentary"] = true
  valid_modes["trigger"] = true
  valid_modes["touch"] = true
  valid_modes["attractor"] = true
  valid_modes["aftertouch"] = true
  local valid_gate_types = make_set(mc and mc.TOUCH_GATE_TYPES or { "none", "cc", "note", "pitchbend", "channel-pressure", "poly-pressure" })
  local valid_rel_fmts = make_set(mc and mc.REL_FORMATS or {})
  local valid_fb_modes = make_set(mc and mc.FEEDBACK_MODES or { "value", "gate", "range" })

  local snap_keys = {}
  local snap_count = 0
  local snap_exclude = type(data.snap_exclude) == "table" and data.snap_exclude or {}
  local seen_sources = {}
  local mappings = type(data.mappings) == "table" and data.mappings or {}

  for i, m in ipairs(mappings) do
    local pfx = string.format("M%d: ", i)
    if type(m) ~= "table" then
      err(pfx .. "mapping must be a table")
    else
      local src = m.source
      if type(src) ~= "table" then
        err(pfx .. "missing source table")
      else
        local stype = src.type or "none"
        if not VALID_SRC_TYPES[stype] then
          err(pfx .. "invalid source.type '" .. tostring(stype) .. "'")
        elseif stype ~= "none" then
          if src.channel ~= nil and not is_int_in(src.channel, 1, 16) then
            err(pfx .. "source.channel must be 1..16")
          end
          if stype == "nrpn" then
            if src.number ~= nil and not is_int_in(src.number, 0, 16383) then
              err(pfx .. "NRPN source.number must be 0..16383")
            end
          elseif stype ~= "pitchbend" and stype ~= "channel-pressure" then
            if src.number ~= nil and not is_int_in(src.number, 0, 127) then
              err(pfx .. "source.number must be 0..127")
            end
          end
          local sk = string.format("%s:%s:%s:%s", tostring(src.port_name or src.port or "ANY"), stype, tostring(src.channel or 1), tostring(src.number or 0))
          if seen_sources[sk] then
            warn(pfx .. "duplicate source (" .. sk .. ") also used by M" .. seen_sources[sk])
          else
            seen_sources[sk] = i
          end
        end
        if src.enc_fmt ~= nil then
          if stype ~= "cc" then
            err(pfx .. "source.enc_fmt is only valid when source.type == 'cc'")
          elseif not valid_rel_fmts[src.enc_fmt] then
            err(pfx .. "invalid source.enc_fmt '" .. tostring(src.enc_fmt) .. "'")
          end
        end
        if src.mode ~= nil and not valid_modes[src.mode] then
          err(pfx .. "invalid source.mode '" .. tostring(src.mode) .. "'")
        end
        if src.gate_type ~= nil and not valid_gate_types[src.gate_type] then
          err(pfx .. "invalid source.gate_type '" .. tostring(src.gate_type) .. "'")
        end
        if src.gate_channel ~= nil and not is_int_in(src.gate_channel, 1, 16) then
          err(pfx .. "source.gate_channel must be 1..16")
        end
        if src.gate_number ~= nil and not is_int_in(src.gate_number, 0, 127) then
          err(pfx .. "source.gate_number must be 0..127")
        end
      end

      if type(m.targets) ~= "table" or #m.targets == 0 then
        err(pfx .. "targets must be a non-empty array")
      else
        local count_snap = (m.enabled ~= false and m.snap_include ~= false)
        for j, t in ipairs(m.targets) do
          local tpfx = string.format("M%d.D%d: ", i, j)
          if type(t) ~= "table" then
            err(tpfx .. "target must be a table")
          else
            local pid = t.parameter_id
            if pid ~= nil then
              local is_meta = (meta and meta.BY_ID[pid] ~= nil) or (t.track == "sys")
              if is_meta then
                if not (meta and meta.BY_ID[pid]) then
                  err(tpfx .. "unknown meta parameter_id '" .. tostring(pid) .. "'")
                elseif t.mode ~= nil and not meta.mode_allowed(meta.BY_ID[pid], t.mode) then
                  err(tpfx .. "mode '" .. tostring(t.mode) .. "' not allowed for " .. pid)
                end
              else
                local pdef = dt2 and dt2.BY_ID[pid]
                if not pdef then
                  err(tpfx .. "unknown parameter_id '" .. tostring(pid) .. "'")
                else
                  if pdef.is_fx then
                    if t.track ~= nil and t.track ~= "fx" then
                      warn(tpfx .. "FX parameter '" .. pid .. "' should use track='fx'")
                    end
                  elseif t.track ~= "auto" and t.track ~= "current" and not is_int_in(t.track, 1, 16) then
                    err(tpfx .. "track must be 1..16, 'auto', or 'current'")
                  end
                  if t.mode ~= nil and not valid_modes[t.mode] then
                    err(tpfx .. "invalid target.mode '" .. tostring(t.mode) .. "'")
                  end
                  if dt2.domain then
                    local pmin, pmax = dt2.domain(pdef)
                    local rlo, rhi = pmin, pmax
                    if t.range_rel == true then
                      local span = math.max(0, pmax - pmin)
                      rlo, rhi = -span, span
                    end
                    if t.min ~= nil and not is_int_in(t.min, rlo, rhi) then
                      err(tpfx .. string.format("target.min (%s) must be in %d..%d for '%s'", tostring(t.min), rlo, rhi, pid))
                    end
                    if t.max ~= nil and not is_int_in(t.max, rlo, rhi) then
                      err(tpfx .. string.format("target.max (%s) must be in %d..%d for '%s'", tostring(t.max), rlo, rhi, pid))
                    end
                  end
                  if count_snap then
                    local sk = target_state_key(dt2, meta, t)
                    if sk and not snap_exclude[sk] and not snap_keys[sk] then
                      snap_keys[sk] = true
                      snap_count = snap_count + 1
                    end
                  end
                end
              end
            end
            if t.curve ~= nil and not VALID_CURVES[t.curve] then
              err(tpfx .. "invalid curve '" .. tostring(t.curve) .. "'")
            end
          end
        end
      end
    end
  end

  if snap_count > max_snap then
    err(string.format("Snapshot parameter limit exceeded (%d/%d); set snap_include=false on extra mappings", snap_count, max_snap))
  end

  local fdbks = type(data.feedback_rules) == "table" and data.feedback_rules or {}
  for i, rule in ipairs(fdbks) do
    local pfx = string.format("F%d: ", i)
    if type(rule) ~= "table" then
      err(pfx .. "feedback rule must be a table")
    else
      local src = rule.source
      local src_spec = nil
      if type(src) ~= "table" or not src.parameter_id then
        err(pfx .. "missing source.parameter_id")
      else
        local is_sys = (src.track == "sys") or (meta and meta.SYS_BY_ID[src.parameter_id] ~= nil)
        if is_sys then
          if not (meta and meta.SYS_BY_ID[src.parameter_id]) then
            err(pfx .. "unknown SYS feedback state '" .. tostring(src.parameter_id) .. "'")
          else
            src_spec = meta.SYS_BY_ID[src.parameter_id]
          end
        elseif not (dt2 and dt2.BY_ID[src.parameter_id]) then
          err(pfx .. "unknown feedback parameter_id '" .. tostring(src.parameter_id) .. "'")
        else
          src_spec = dt2.BY_ID[src.parameter_id]
        end
      end

      local dests = (type(rule.dests) == "table" and #rule.dests > 0) and rule.dests or (rule.dest and { rule.dest } or {})
      if #dests == 0 then
        err(pfx .. "missing dests")
      else
        local smin, smax = 0, 127
        if src_spec and dt2 and dt2.domain then
          smin, smax = dt2.domain(src_spec)
        end
        for j, d in ipairs(dests) do
          local dpfx = string.format("F%d.D%d: ", i, j)
          if type(d) ~= "table" then
            err(dpfx .. "dest must be a table")
          else
            local dtype = d.type or "cc"
            if not VALID_FB_TYPES[dtype] then
              err(dpfx .. "invalid dest.type '" .. tostring(dtype) .. "'")
            end
            if d.channel ~= nil and not is_int_in(d.channel, 1, 16) then
              err(dpfx .. "dest.channel must be 1..16")
            end
            local fbm = d.fb_mode or rule.fb_mode or "value"
            if not valid_fb_modes[fbm] then
              err(dpfx .. "invalid fb_mode '" .. tostring(fbm) .. "'")
            elseif src_spec and dt2 and dt2.domain then
              if fbm == "range" then
                local rmin = (d.min ~= nil) and d.min or rule.min
                local rmax = (d.max ~= nil) and d.max or rule.max
                if rmin ~= nil and not is_int_in(rmin, smin, smax) then
                  err(dpfx .. string.format("range min (%s) must be in %d..%d for '%s'", tostring(rmin), smin, smax, src.parameter_id))
                end
                if rmax ~= nil and not is_int_in(rmax, smin, smax) then
                  err(dpfx .. string.format("range max (%s) must be in %d..%d for '%s'", tostring(rmax), smin, smax, src.parameter_id))
                end
                if rmin ~= nil and rmax ~= nil and tonumber(rmin) and tonumber(rmax) and tonumber(rmin) > tonumber(rmax) then
                  err(dpfx .. "range min cannot exceed max")
                end
              elseif fbm == "gate" then
                local thr = (d.threshold ~= nil) and d.threshold or rule.threshold
                if thr ~= nil and not is_int_in(thr, smin, smax) then
                  err(dpfx .. string.format("threshold (%s) must be in %d..%d for '%s'", tostring(thr), smin, smax, src.parameter_id))
                end
              end
            end
          end
        end
      end
    end
  end

  return {
    ok = (#errors == 0),
    errors = errors,
    warnings = warnings,
    stats = {
      mappings = #mappings,
      feedback_rules = #fdbks,
      snap_keys = snap_count,
      max_snap_params = max_snap,
    },
  }
end

return M
`,lp=`-- Compact pure-Lua YAML 1.2 (Core Schema) parser and serializer for greipr.
-- Zero external dependencies; compatible with Lua 5.3 (monome norns) and Lua 5.4.
--
-- Supports:
--   - Block mappings & sequences (including 0-indented sequences under mapping keys)
--   - Flow sequences ([...]) & flow mappings ({...}), single- and multi-line
--   - Single/double quoted strings with escapes, plain scalars, block scalars (|, >)
--   - Integers (dec/hex), floats, booleans (true/false), null (~, null, empty)
--   - Comments (#), document markers (--- / ...)
--   - Anchors (&name), aliases (*name), and merge keys (<<: *name)

local M = {}

local function trim(s)
  return (s:gsub("^%s+", ""):gsub("%s+$", ""))
end

local function deepcopy(v, seen)
  if type(v) ~= "table" then return v end
  seen = seen or {}
  if seen[v] then return seen[v] end
  local out = {}
  seen[v] = out
  for k, val in pairs(v) do
    out[deepcopy(k, seen)] = deepcopy(val, seen)
  end
  return out
end

-- ============================================================================
-- DECODER
-- ============================================================================

local function parse_double_quoted(s, pos, line_no)
  -- s[pos] == '"'
  local n = #s
  local i = pos + 1
  local out = {}
  while i <= n do
    local c = s:sub(i, i)
    if c == '"' then
      return table.concat(out), i + 1
    elseif c == "\\\\" then
      i = i + 1
      if i > n then
        return nil, nil, string.format("yaml: line %d: unterminated escape in double-quoted string", line_no)
      end
      local esc = s:sub(i, i)
      if esc == '"' then out[#out + 1] = '"'
      elseif esc == "\\\\" then out[#out + 1] = "\\\\"
      elseif esc == "/" then out[#out + 1] = "/"
      elseif esc == "n" then out[#out + 1] = "\\n"
      elseif esc == "r" then out[#out + 1] = "\\r"
      elseif esc == "t" then out[#out + 1] = "\\t"
      elseif esc == "b" then out[#out + 1] = "\\b"
      elseif esc == "f" then out[#out + 1] = "\\f"
      elseif esc == "0" then out[#out + 1] = "\\0"
      elseif esc == "a" then out[#out + 1] = "\\a"
      elseif esc == "v" then out[#out + 1] = "\\v"
      elseif esc == "e" then out[#out + 1] = "\\27"
      elseif esc == " " then out[#out + 1] = " "
      elseif esc == "x" then
        local hex = s:sub(i + 1, i + 2)
        if not hex:match("^[0-9a-fA-F][0-9a-fA-F]$") then
          return nil, nil, string.format("yaml: line %d: invalid \\\\x escape", line_no)
        end
        out[#out + 1] = string.char(tonumber(hex, 16))
        i = i + 2
      elseif esc == "u" or esc == "U" then
        local len = (esc == "u") and 4 or 8
        local hex = s:sub(i + 1, i + len)
        if #hex ~= len or not hex:match("^[0-9a-fA-F]+$") then
          return nil, nil, string.format("yaml: line %d: invalid \\\\%s escape", line_no, esc)
        end
        local cp = tonumber(hex, 16)
        if utf8 and utf8.char then
          local ok, ch = pcall(utf8.char, cp)
          out[#out + 1] = ok and ch or "?"
        elseif cp < 128 then
          out[#out + 1] = string.char(cp)
        else
          out[#out + 1] = "?"
        end
        i = i + len
      else
        out[#out + 1] = esc
      end
      i = i + 1
    else
      out[#out + 1] = c
      i = i + 1
    end
  end
  return nil, nil, string.format("yaml: line %d: unterminated double-quoted string", line_no)
end

local function parse_single_quoted(s, pos, line_no)
  -- s[pos] == "'"
  local n = #s
  local i = pos + 1
  local out = {}
  while i <= n do
    local c = s:sub(i, i)
    if c == "'" then
      if s:sub(i + 1, i + 1) == "'" then
        out[#out + 1] = "'"
        i = i + 2
      else
        return table.concat(out), i + 1
      end
    else
      out[#out + 1] = c
      i = i + 1
    end
  end
  return nil, nil, string.format("yaml: line %d: unterminated single-quoted string", line_no)
end

-- Strips an unquoted inline comment (\`#\` at start or preceded by whitespace).
local function strip_inline_comment(s)
  local n = #s
  local i = 1
  local in_sq, in_dq = false, false
  while i <= n do
    local c = s:sub(i, i)
    if in_dq then
      if c == "\\\\" then
        i = i + 1
      elseif c == '"' then
        in_dq = false
      end
    elseif in_sq then
      if c == "'" then
        if s:sub(i + 1, i + 1) == "'" then
          i = i + 1
        else
          in_sq = false
        end
      end
    else
      if c == '"' then
        in_dq = true
      elseif c == "'" then
        in_sq = true
      elseif c == "#" then
        if i == 1 or s:sub(i - 1, i - 1):match("%s") then
          return trim(s:sub(1, i - 1))
        end
      end
    end
    i = i + 1
  end
  return trim(s)
end

-- Finds the index of the mapping key/value separator \`:\` outside quotes and flow brackets.
-- A valid YAML mapping separator is \`:\` followed by whitespace or end of string.
local function find_mapping_colon(s)
  local n = #s
  local i = 1
  local in_sq, in_dq = false, false
  local depth = 0
  while i <= n do
    local c = s:sub(i, i)
    if in_dq then
      if c == "\\\\" then
        i = i + 1
      elseif c == '"' then
        in_dq = false
      end
    elseif in_sq then
      if c == "'" then
        if s:sub(i + 1, i + 1) == "'" then
          i = i + 1
        else
          in_sq = false
        end
      end
    else
      if c == '"' then
        in_dq = true
      elseif c == "'" then
        in_sq = true
      elseif c == "[" or c == "{" then
        depth = depth + 1
      elseif c == "]" or c == "}" then
        if depth > 0 then depth = depth - 1 end
      elseif c == "#" and (i == 1 or s:sub(i - 1, i - 1):match("%s")) then
        return nil
      elseif c == ":" and depth == 0 then
        local nxt = s:sub(i + 1, i + 1)
        if nxt == "" or nxt == " " or nxt == "\\t" then
          return i
        end
      end
    end
    i = i + 1
  end
  return nil
end

local function is_yaml_number(s)
  return s:match("^[+-]?[0-9]+$") ~= nil
      or s:match("^0x[0-9a-fA-F]+$") ~= nil
      or s:match("^[+-]?[0-9]+%.[0-9]+$") ~= nil
      or s:match("^[+-]?[0-9]+%.[0-9]+[eE][+-]?[0-9]+$") ~= nil
      or s:match("^[+-]?[0-9]+%.$") ~= nil
      or s:match("^[+-]?[0-9]+%.[eE][+-]?[0-9]+$") ~= nil
      or s:match("^[+-]?%.[0-9]+$") ~= nil
      or s:match("^[+-]?%.[0-9]+[eE][+-]?[0-9]+$") ~= nil
      or s:match("^[+-]?[0-9]+[eE][+-]?[0-9]+$") ~= nil
end

local function parse_plain_scalar(s)
  if s == "" or s == "null" or s == "Null" or s == "NULL" or s == "~" then
    return nil
  elseif s == "true" or s == "True" or s == "TRUE" then
    return true
  elseif s == "false" or s == "False" or s == "FALSE" then
    return false
  elseif s == ".inf" or s == "+.inf" or s == ".Inf" or s == ".INF" then
    return math.huge
  elseif s == "-.inf" or s == "-.Inf" or s == "-.INF" then
    return -math.huge
  elseif s == ".nan" or s == ".NaN" or s == ".NAN" then
    return 0 / 0
  end
  if is_yaml_number(s) then
    return tonumber(s)
  end
  return s
end

local function parse_scalar_token(raw, line_no, anchors)
  local s = strip_inline_comment(raw)
  if s == "" then return nil, nil end

  -- Handle alias *name
  if s:sub(1, 1) == "*" then
    local aname = s:match("^%*([%w_%-]+)$")
    if not aname then
      return nil, string.format("yaml: line %d: invalid alias '%s'", line_no, s)
    end
    if not anchors or anchors[aname] == nil then
      return nil, string.format("yaml: line %d: unknown alias '*%s'", line_no, aname)
    end
    return deepcopy(anchors[aname]), nil
  end

  -- Handle optional anchor &name <scalar>
  local anchor_name = nil
  if s:sub(1, 1) == "&" then
    local aname, rest = s:match("^&([%w_%-]+)%s*(.*)$")
    if not aname then
      return nil, string.format("yaml: line %d: invalid anchor '%s'", line_no, s)
    end
    anchor_name = aname
    s = trim(rest)
    if s == "" then
      return nil, nil
    end
  end

  local val, next_pos, err
  local first = s:sub(1, 1)
  if first == '"' then
    val, next_pos, err = parse_double_quoted(s, 1, line_no)
    if err then return nil, err end
    local trailing = trim(s:sub(next_pos))
    if trailing ~= "" then
      return nil, string.format("yaml: line %d: unexpected trailing content '%s'", line_no, trailing)
    end
  elseif first == "'" then
    val, next_pos, err = parse_single_quoted(s, 1, line_no)
    if err then return nil, err end
    local trailing = trim(s:sub(next_pos))
    if trailing ~= "" then
      return nil, string.format("yaml: line %d: unexpected trailing content '%s'", line_no, trailing)
    end
  else
    val = parse_plain_scalar(s)
  end

  if anchor_name and anchors then
    anchors[anchor_name] = deepcopy(val)
  end
  return val, nil
end

-- Flow parser for [...] and {...}
local function parse_flow(str, line_no, anchors)
  local n = #str
  local pos = 1

  local function skip_ws()
    while pos <= n do
      local c = str:sub(pos, pos)
      if c == " " or c == "\\t" or c == "\\n" or c == "\\r" then
        pos = pos + 1
      elseif c == "#" then
        while pos <= n and str:sub(pos, pos) ~= "\\n" do
          pos = pos + 1
        end
      else
        break
      end
    end
  end

  local parse_value

  local function parse_flow_seq()
    pos = pos + 1 -- skip '['
    local arr = {}
    skip_ws()
    if pos <= n and str:sub(pos, pos) == "]" then
      pos = pos + 1
      return arr
    end
    while pos <= n do
      skip_ws()
      if pos <= n and str:sub(pos, pos) == "]" then
        pos = pos + 1
        return arr
      end
      local v, err = parse_value(",]")
      if err then return nil, err end
      arr[#arr + 1] = v
      skip_ws()
      local c = str:sub(pos, pos)
      if c == "," then
        pos = pos + 1
      elseif c == "]" then
        pos = pos + 1
        return arr
      else
        return nil, string.format("yaml: line %d: expected ',' or ']' in flow sequence", line_no)
      end
    end
    return nil, string.format("yaml: line %d: unterminated flow sequence '['", line_no)
  end

  local function parse_flow_map()
    pos = pos + 1 -- skip '{'
    local map = {}
    skip_ws()
    if pos <= n and str:sub(pos, pos) == "}" then
      pos = pos + 1
      return map
    end
    while pos <= n do
      skip_ws()
      if pos <= n and str:sub(pos, pos) == "}" then
        pos = pos + 1
        return map
      end
      local k, err = parse_value(":,}")
      if err then return nil, err end
      if k == nil then
        return nil, string.format("yaml: line %d: empty key in flow mapping", line_no)
      end
      skip_ws()
      local c = str:sub(pos, pos)
      local v = nil
      if c == ":" then
        pos = pos + 1
        skip_ws()
        local nc = str:sub(pos, pos)
        if nc ~= "," and nc ~= "}" and nc ~= "" then
          v, err = parse_value(",}")
          if err then return nil, err end
        end
      else
        return nil, string.format("yaml: line %d: expected ':' after key in flow mapping", line_no)
      end
      if k == "<<" and type(v) == "table" then
        for mk, mv in pairs(v) do
          if map[mk] == nil then map[mk] = deepcopy(mv) end
        end
      else
        map[k] = v
      end
      skip_ws()
      c = str:sub(pos, pos)
      if c == "," then
        pos = pos + 1
      elseif c == "}" then
        pos = pos + 1
        return map
      else
        return nil, string.format("yaml: line %d: expected ',' or '}' in flow mapping", line_no)
      end
    end
    return nil, string.format("yaml: line %d: unterminated flow mapping '{'", line_no)
  end

  parse_value = function(stop_chars)
    skip_ws()
    if pos > n then return nil end

    -- Optional anchor inside flow
    local anchor_name = nil
    if str:sub(pos, pos) == "&" then
      local s_end = str:find("[%s,%]}:]", pos + 1) or (n + 1)
      anchor_name = str:sub(pos + 1, s_end - 1)
      pos = s_end
      skip_ws()
    end

    local c = str:sub(pos, pos)
    local val, err
    if c == "[" then
      val, err = parse_flow_seq()
    elseif c == "{" then
      val, err = parse_flow_map()
    elseif c == '"' then
      local np
      val, np, err = parse_double_quoted(str, pos, line_no)
      if not err then pos = np end
    elseif c == "'" then
      local np
      val, np, err = parse_single_quoted(str, pos, line_no)
      if not err then pos = np end
    elseif c == "*" then
      local s_end = str:find("[%s,%]}#]", pos + 1) or (n + 1)
      local aname = str:sub(pos + 1, s_end - 1)
      pos = s_end
      if not anchors or anchors[aname] == nil then
        return nil, string.format("yaml: line %d: unknown alias '*%s'", line_no, aname)
      end
      val = deepcopy(anchors[aname])
    else
      local start_pos = pos
      while pos <= n do
        local ch = str:sub(pos, pos)
        if ch == "#" and (pos == start_pos or str:sub(pos - 1, pos - 1):match("%s")) then
          break
        elseif stop_chars:find(ch, 1, true) then
          if ch == ":" then
            -- In flow mappings, ':' only terminates key if followed by ws, ',', '}', or EOF
            local nxt = str:sub(pos + 1, pos + 1)
            if nxt == "" or nxt == " " or nxt == "\\t" or nxt == "\\n" or nxt == "\\r" or nxt == "," or nxt == "}" then
              break
            end
          else
            break
          end
        end
        pos = pos + 1
      end
      local raw = trim(str:sub(start_pos, pos - 1))
      val = parse_plain_scalar(raw)
    end
    if err then return nil, err end
    if anchor_name and anchors then
      anchors[anchor_name] = deepcopy(val)
    end
    return val, nil
  end

  skip_ws()
  local val, err = parse_value("")
  if err then return nil, err end
  skip_ws()
  if pos <= n then
    return nil, string.format("yaml: line %d: unexpected trailing token '%s' after flow collection", line_no, str:sub(pos))
  end
  return val, nil
end

-- Checks whether a flow collection string has balanced brackets/braces outside quotes.
local function flow_bracket_delta(s)
  local n = #s
  local i = 1
  local in_sq, in_dq = false, false
  local delta = 0
  while i <= n do
    local c = s:sub(i, i)
    if in_dq then
      if c == "\\\\" then i = i + 1
      elseif c == '"' then in_dq = false end
    elseif in_sq then
      if c == "'" then
        if s:sub(i + 1, i + 1) == "'" then i = i + 1
        else in_sq = false end
      end
    else
      if c == '"' then in_dq = true
      elseif c == "'" then in_sq = true
      elseif c == "#" and (i == 1 or s:sub(i - 1, i - 1):match("%s")) then
        break
      elseif c == "[" or c == "{" then
        delta = delta + 1
      elseif c == "]" or c == "}" then
        delta = delta - 1
      end
    end
    i = i + 1
  end
  return delta
end

function M.decode(text)
  if type(text) ~= "string" then
    return nil, "yaml: input must be a string"
  end
  -- Strip UTF-8 BOM
  if text:sub(1, 3) == "\\239\\187\\191" then
    text = text:sub(4)
  end
  text = text:gsub("\\r\\n", "\\n"):gsub("\\r", "\\n")

  local raw_lines = {}
  do
    local start = 1
    while true do
      local nl = text:find("\\n", start, true)
      if nl then
        raw_lines[#raw_lines + 1] = text:sub(start, nl - 1)
        start = nl + 1
      else
        raw_lines[#raw_lines + 1] = text:sub(start)
        break
      end
    end
  end

  local lines = {}
  for ln, raw in ipairs(raw_lines) do
    local lead = raw:match("^(%s*)")
    local rest = raw:sub(#lead + 1)
    if rest ~= "" and rest:sub(1, 1) ~= "#" then
      if lead:find("\\t", 1, true) then
        return nil, string.format("yaml: line %d: tabs are not allowed for indentation", ln)
      end
      if #lead == 0 and (rest == "---" or rest:match("^%-%-%-%s+") or rest:match("^%-%-%-%s*#")) then
        -- Document start marker; ignore (if nothing parsed yet)
      elseif #lead == 0 and (rest == "..." or rest:match("^%.%.%.%s+") or rest:match("^%.%.%.%s*#")) then
        -- Document end marker
        break
      else
        lines[#lines + 1] = { indent = #lead, text = rest, raw = raw, ln = ln }
      end
    end
  end

  if #lines == 0 then
    return nil, nil
  end

  local idx = 1
  local anchors = {}

  local function peek()
    return lines[idx]
  end

  local function is_seq_item(txt)
    return txt == "-" or txt:sub(1, 2) == "- " or txt:sub(1, 2) == "-\\t"
  end

  local function collect_flow_text(first_text, first_ln)
    local buf = { first_text }
    local balance = flow_bracket_delta(first_text)
    while balance > 0 and idx <= #lines do
      local nxt = lines[idx]
      idx = idx + 1
      buf[#buf + 1] = nxt.text
      balance = balance + flow_bracket_delta(nxt.text)
    end
    if balance ~= 0 then
      return nil, string.format("yaml: line %d: unbalanced flow brackets", first_ln)
    end
    return table.concat(buf, "\\n"), nil
  end

  local function parse_block_scalar(header, parent_indent, start_raw_ln)
    local style = header:sub(1, 1) -- '|' or '>'
    local chomp = header:sub(2, 2) -- '-', '+', or ''
    local out = {}
    local block_indent = nil
    local raw_i = start_raw_ln + 1
    while raw_i <= #raw_lines do
      local raw = raw_lines[raw_i]
      local lead = raw:match("^( *)")
      local content = raw:sub(#lead + 1)
      if content == "" then
        out[#out + 1] = ""
        raw_i = raw_i + 1
      else
        if block_indent == nil then
          if #lead <= parent_indent then break end
          block_indent = #lead
        end
        if #lead < block_indent then break end
        out[#out + 1] = raw:sub(block_indent + 1)
        raw_i = raw_i + 1
      end
    end
    -- Advance significant-lines index past consumed raw lines
    while idx <= #lines and lines[idx].ln < raw_i do
      idx = idx + 1
    end
    -- Trim trailing blank lines for strip/clip
    local trailing_blanks = 0
    while #out > 0 and out[#out] == "" do
      out[#out] = nil
      trailing_blanks = trailing_blanks + 1
    end
    local joined
    if style == "|" then
      joined = table.concat(out, "\\n")
    else
      -- Folded scalar: join non-empty consecutive lines with space
      local parts = {}
      for i, l in ipairs(out) do
        if i == 1 then
          parts[#parts + 1] = l
        elseif l == "" or out[i - 1] == "" then
          parts[#parts + 1] = "\\n" .. l
        else
          parts[#parts + 1] = " " .. l
        end
      end
      joined = table.concat(parts)
    end
    if chomp == "-" then
      return joined
    elseif chomp == "+" then
      return joined .. string.rep("\\n", trailing_blanks + 1)
    else
      return (#out > 0) and (joined .. "\\n") or ""
    end
  end

  local parse_node
  local parse_mapping
  local parse_sequence

  local function parse_inline_or_nested(val_str, parent_indent, ln)
    local cleaned = strip_inline_comment(val_str)

    -- Leading anchor on nested block collection (e.g. "defaults: &def")
    local anchor_name = nil
    if cleaned:sub(1, 1) == "&" then
      local aname, rest = cleaned:match("^&([%w_%-]+)%s*(.*)$")
      if not aname then
        return nil, string.format("yaml: line %d: invalid anchor '%s'", ln, cleaned)
      end
      anchor_name = aname
      cleaned = trim(rest)
    end

    if cleaned == "" then
      local nxt = peek()
      if nxt and (nxt.indent > parent_indent or (nxt.indent == parent_indent and is_seq_item(nxt.text))) then
        local v, err = parse_node(nxt.indent)
        if err then return nil, err end
        if anchor_name then anchors[anchor_name] = deepcopy(v) end
        return v, nil
      end
      return nil, nil
    end

    -- Block scalar | or >
    if cleaned:match("^[|>][+-]?$") then
      local v = parse_block_scalar(cleaned, parent_indent, ln)
      if anchor_name then anchors[anchor_name] = v end
      return v, nil
    end

    -- Flow collection
    local first = cleaned:sub(1, 1)
    if first == "[" or first == "{" then
      local flow_src, ferr = collect_flow_text(cleaned, ln)
      if ferr then return nil, ferr end
      local v, perr = parse_flow(flow_src, ln, anchors)
      if perr then return nil, perr end
      if anchor_name then anchors[anchor_name] = deepcopy(v) end
      return v, nil
    end

    -- Inline scalar / alias
    local v, err = parse_scalar_token(cleaned, ln, anchors)
    if err then return nil, err end
    if anchor_name then anchors[anchor_name] = deepcopy(v) end
    return v, nil
  end

  parse_mapping = function(base_indent, first_virtual_line)
    local map = {}
    local merge_sources = nil

    local function consume_line(line)
      local colon = find_mapping_colon(line.text)
      if not colon then
        return string.format("yaml: line %d: expected mapping 'key: value', got '%s'", line.ln, line.text)
      end
      local raw_key = trim(line.text:sub(1, colon - 1))
      local raw_val = trim(line.text:sub(colon + 1))
      if raw_key == "" then
        return string.format("yaml: line %d: empty mapping key", line.ln)
      end
      local key, kerr = parse_scalar_token(raw_key, line.ln, anchors)
      if kerr then return kerr end
      if key == nil then
        return string.format("yaml: line %d: null mapping key not supported", line.ln)
      end

      local val, verr = parse_inline_or_nested(raw_val, base_indent, line.ln)
      if verr then return verr end

      if key == "<<" then
        merge_sources = merge_sources or {}
        if type(val) == "table" then
          if #val > 0 and type(val[1]) == "table" then
            for _, src in ipairs(val) do merge_sources[#merge_sources + 1] = src end
          else
            merge_sources[#merge_sources + 1] = val
          end
        end
      else
        map[key] = val
      end
      return nil
    end

    if first_virtual_line then
      local err = consume_line(first_virtual_line)
      if err then return nil, err end
    end

    while true do
      local nxt = peek()
      if not nxt or nxt.indent < base_indent then break end
      if nxt.indent > base_indent then
        return nil, string.format("yaml: line %d: unexpected indentation (expected %d, got %d)", nxt.ln, base_indent, nxt.indent)
      end
      if is_seq_item(nxt.text) then
        break
      end
      idx = idx + 1
      local err = consume_line(nxt)
      if err then return nil, err end
    end

    if merge_sources then
      for _, src in ipairs(merge_sources) do
        if type(src) == "table" then
          for mk, mv in pairs(src) do
            if map[mk] == nil then
              map[mk] = deepcopy(mv)
            end
          end
        end
      end
    end
    return map, nil
  end

  parse_sequence = function(base_indent)
    local arr = {}
    while true do
      local nxt = peek()
      if not nxt or nxt.indent < base_indent then break end
      if nxt.indent > base_indent then
        return nil, string.format("yaml: line %d: unexpected indentation in sequence (expected %d, got %d)", nxt.ln, base_indent, nxt.indent)
      end
      if not is_seq_item(nxt.text) then break end
      idx = idx + 1

      local after_dash = nxt.text:sub(2)
      local sp = after_dash:match("^(%s*)") or ""
      local rest = after_dash:sub(#sp + 1)
      local rest_clean = strip_inline_comment(rest)

      if rest_clean == "" then
        local child = peek()
        if child and child.indent > base_indent then
          local v, err = parse_node(child.indent)
          if err then return nil, err end
          arr[#arr + 1] = v
        else
          arr[#arr + 1] = nil
        end
      else
        local content_col = base_indent + 1 + #sp
        if is_seq_item(rest) then
          -- Nested inline sequence item: "- - a"
          local sub_line = { indent = content_col, text = rest, raw = nxt.raw, ln = nxt.ln }
          idx = idx - 1
          lines[idx] = sub_line
          local v, err = parse_sequence(content_col)
          if err then return nil, err end
          arr[#arr + 1] = v
        elseif rest_clean:sub(1, 1) ~= "[" and rest_clean:sub(1, 1) ~= "{" and find_mapping_colon(rest) then
          -- Inline mapping starting on same line as "-": "- name: Foo"
          local virt = { indent = content_col, text = rest, raw = nxt.raw, ln = nxt.ln }
          local v, err = parse_mapping(content_col, virt)
          if err then return nil, err end
          arr[#arr + 1] = v
        else
          local v, err = parse_inline_or_nested(rest, base_indent, nxt.ln)
          if err then return nil, err end
          arr[#arr + 1] = v
        end
      end
    end
    return arr, nil
  end

  parse_node = function(expected_indent)
    local nxt = peek()
    if not nxt then return nil, nil end
    local ind = expected_indent or nxt.indent
    if is_seq_item(nxt.text) then
      return parse_sequence(ind)
    end
    local clean = strip_inline_comment(nxt.text)
    local first = clean:sub(1, 1)
    if first == "[" or first == "{" then
      idx = idx + 1
      local flow_src, ferr = collect_flow_text(clean, nxt.ln)
      if ferr then return nil, ferr end
      return parse_flow(flow_src, nxt.ln, anchors)
    end
    if find_mapping_colon(nxt.text) then
      return parse_mapping(ind, nil)
    end
    idx = idx + 1
    return parse_scalar_token(nxt.text, nxt.ln, anchors)
  end

  local root, err = parse_node(lines[1].indent)
  if err then return nil, err end
  if idx <= #lines then
    return nil, string.format("yaml: line %d: unexpected trailing content '%s'", lines[idx].ln, lines[idx].text)
  end
  return root, nil
end

-- ============================================================================
-- ENCODER
-- ============================================================================

local RESERVED_WORDS = {
  ["true"] = true, ["false"] = true, ["null"] = true, ["~"] = true,
  ["yes"] = true, ["no"] = true, ["on"] = true, ["off"] = true,
  ["y"] = true, ["n"] = true,
  [".inf"] = true, ["+.inf"] = true, ["-.inf"] = true, [".nan"] = true,
}

local function needs_quoting(s)
  if s == "" then return true end
  if s:match("^%s") or s:match("%s$") then return true end
  if RESERVED_WORDS[s:lower()] then return true end
  -- Looks numeric (int, float, hex)
  if is_yaml_number(s) then
    return true
  end
  -- Starts with YAML indicator
  if s:sub(1, 1) == "-" or s:sub(1, 1) == "?" or s:sub(1, 1) == ":" then
    return true
  end
  -- Contains characters unsafe in unquoted YAML scalars/keys
  if s:find('[:#%{%}%[%],&%*!|>\\'"%%@\`\\\\?\\n\\r\\t]') then
    return true
  end
  -- Control characters
  if s:find("[%z\\1-\\31\\127]") then
    return true
  end
  return false
end

local function quote_string(s)
  local escaped = s:gsub('[\\\\"\\n\\r\\t\\b\\f%z\\1-\\31]', function(c)
    if c == "\\\\" then return "\\\\\\\\"
    elseif c == '"' then return '\\\\"'
    elseif c == "\\n" then return "\\\\n"
    elseif c == "\\r" then return "\\\\r"
    elseif c == "\\t" then return "\\\\t"
    elseif c == "\\b" then return "\\\\b"
    elseif c == "\\f" then return "\\\\f"
    elseif c == "\\0" then return "\\\\0"
    else return string.format("\\\\x%02x", string.byte(c))
    end
  end)
  return '"' .. escaped .. '"'
end

local function format_string(s)
  if needs_quoting(s) then
    return quote_string(s)
  end
  return s
end

local function format_number(v)
  if v ~= v then return ".nan" end
  if v == math.huge then return ".inf" end
  if v == -math.huge then return "-.inf" end
  if math.type and math.type(v) == "integer" then
    return string.format("%d", v)
  end
  if v % 1 == 0 and math.abs(v) < 9007199254740992 then
    return string.format("%.0f", v)
  end
  return tostring(v)
end

local function format_scalar(v)
  local t = type(v)
  if t == "nil" then return "null"
  elseif t == "boolean" then return v and "true" or "false"
  elseif t == "number" then return format_number(v)
  elseif t == "string" then return format_string(v)
  end
  return quote_string(tostring(v))
end

local function format_key(k)
  if type(k) == "number" then
    return format_number(k)
  elseif type(k) == "boolean" then
    return k and '"true"' or '"false"'
  end
  return format_string(tostring(k))
end

local function is_pure_sequence(tbl, parent_key, opts)
  if opts and opts.force_map_keys and parent_key and opts.force_map_keys[parent_key] then
    return false
  end
  local count = 0
  local max_i = 0
  for k in pairs(tbl) do
    if type(k) ~= "number" or k < 1 or k % 1 ~= 0 then
      return false
    end
    count = count + 1
    if k > max_i then max_i = k end
  end
  if count == 0 then
    return opts and opts.empty_seq_keys and parent_key and opts.empty_seq_keys[parent_key] == true or false
  end
  return count == max_i
end

local function ordered_keys(tbl, parent_key, opts)
  local keys = {}
  local seen = {}
  local pref = nil
  if opts and opts.key_order then
    if type(opts.key_order) == "function" then
      pref = opts.key_order(parent_key, tbl)
    elseif type(opts.key_order) == "table" then
      pref = opts.key_order[parent_key or "_root"] or opts.key_order["_default"]
    end
  end
  if type(pref) == "table" then
    for _, k in ipairs(pref) do
      if tbl[k] ~= nil and not seen[k] then
        keys[#keys + 1] = k
        seen[k] = true
      end
    end
  end
  local rest = {}
  for k in pairs(tbl) do
    if not seen[k] then
      rest[#rest + 1] = k
    end
  end
  table.sort(rest, function(a, b)
    local ta, tb = type(a), type(b)
    if ta == "number" and tb == "number" then return a < b end
    return tostring(a) < tostring(b)
  end)
  for _, k in ipairs(rest) do
    keys[#keys + 1] = k
  end
  return keys
end

local function is_empty_table(tbl)
  return next(tbl) == nil
end

function M.encode(value, opts)
  opts = opts or {}
  local step = opts.indent or 2
  local out = {}

  local function emit_node(v, level, parent_key, inline_first)
    local pad = string.rep(" ", level)
    if type(v) ~= "table" then
      out[#out + 1] = (inline_first and "" or pad) .. format_scalar(v) .. "\\n"
      return
    end

    if is_empty_table(v) then
      local empty_tok = is_pure_sequence(v, parent_key, opts) and "[]" or "{}"
      out[#out + 1] = (inline_first and "" or pad) .. empty_tok .. "\\n"
      return
    end

    if is_pure_sequence(v, parent_key, opts) then
      for i = 1, #v do
        local item = v[i]
        local prefix = (i == 1 and inline_first) and "- " or (pad .. "- ")
        if type(item) ~= "table" then
          out[#out + 1] = prefix .. format_scalar(item) .. "\\n"
        elseif is_empty_table(item) then
          out[#out + 1] = prefix .. "{}\\n"
        else
          out[#out + 1] = prefix
          emit_node(item, level + 2, parent_key and (parent_key .. "_item") or nil, true)
        end
      end
      return
    end

    -- Mapping
    local keys = ordered_keys(v, parent_key, opts)
    for i, k in ipairs(keys) do
      local val = v[k]
      local line_pad = (i == 1 and inline_first) and "" or pad
      local kstr = format_key(k)
      local child_ctx = type(k) == "string" and k or (parent_key and (parent_key .. "_entry") or nil)
      -- Avoid treating snapshots[i].targets as an empty sequence if empty
      if parent_key == "snapshots_entry" and k == "targets" then
        child_ctx = "snapshot_targets"
      end
      if type(val) ~= "table" then
        out[#out + 1] = line_pad .. kstr .. ": " .. format_scalar(val) .. "\\n"
      elseif is_empty_table(val) then
        local empty_tok = is_pure_sequence(val, child_ctx, opts) and "[]" or "{}"
        out[#out + 1] = line_pad .. kstr .. ": " .. empty_tok .. "\\n"
      else
        out[#out + 1] = line_pad .. kstr .. ":\\n"
        emit_node(val, level + step, child_ctx, false)
      end
    end
  end

  emit_node(value, 0, nil, false)
  return table.concat(out)
end

function M.load_file(path)
  local f, err = io.open(path, "r")
  if not f then return nil, err end
  local content = f:read("*a")
  f:close()
  return M.decode(content)
end

function M.save_file(value, path, opts)
  local encoded, err = M.encode(value, opts)
  if not encoded then return false, err end
  local tmp = path .. ".tmp"
  local f, ferr = io.open(tmp, "w")
  if not f then return false, ferr end
  f:write(encoded)
  f:close()
  local ok_ren, ren_err = os.rename(tmp, path)
  if not ok_ren then return false, ren_err end
  return true
end

return M
`,ip=`-- Persistent storage for greipr config, session, and YAML mapping profiles.
-- Internal runtime files (config.lua, session.lua) use norns tab.save / tab.load
-- with a pure-Lua fallback for desktop tests.
-- User-facing mapping profiles are stored and imported strictly as YAML (.yaml / .yml).

local M = {}

local function load_local(rel_path, mod_name)
  local info = debug.getinfo(1, "S")
  local src = info and info.source or ""
  if string.sub(src, 1, 1) == "@" then
    local dir = string.match(src, "^@(.+)/[^/]+%.lua$")
    if dir then
      local chunk, err = loadfile(dir .. "/" .. rel_path .. ".lua")
      if chunk then return chunk() end
      error("greipr: failed loading " .. rel_path .. ": " .. tostring(err))
    end
  end
  return require(mod_name)
end

local yaml = load_local("yaml", "lib.yaml")

local PROFILE_YAML_OPTS = {
  indent = 2,
  force_map_keys = { snapshots = true, values = true, snapshot_targets = true, snap_exclude = true },
  empty_seq_keys = { mappings = true, feedback_rules = true, targets = true, dests = true },
  key_order = {
    _root = { "schema", "updated_at", "mappings", "feedback_rules", "snapshots", "snap_exclude" },
    mappings_item = { "id", "name", "enabled", "snap_include", "source", "targets" },
    source = {
      "port_name", "port", "type", "enc_fmt", "channel", "number", "mode",
      "gate_type", "gate_port", "gate_channel", "gate_number", "gate_timeout_ms",
      "track", "parameter_id",
    },
    targets_item = {
      "track", "parameter_id", "mode", "min", "max", "range_rel", "curve", "invert",
      "mom", "enc_scale", "nudge_step", "nudge_cycle", "attr_beats", "attr_return",
      "meta_arg", "meta_arg2",
    },
    feedback_rules_item = { "id", "name", "enabled", "source", "dests", "dest", "fb_mode", "min", "max", "out_val", "threshold", "invert" },
    dests_item = { "port_name", "port", "type", "channel", "number", "fb_mode", "min", "max", "out_val", "threshold", "invert" },
    dest = { "port_name", "port", "type", "channel", "number", "fb_mode", "min", "max", "out_val", "threshold", "invert" },
    snapshots_entry = { "ts", "count", "values", "targets" },
  },
}

local function has_norns_tab()
  return type(_G.tab) == "table" and type(_G.tab.save) == "function" and type(_G.tab.load) == "function"
end

local function make_dir(path)
  if type(_G.util) == "table" and type(_G.util.make_dir) == "function" then
    _G.util.make_dir(path)
  else
    os.execute(string.format('mkdir -p %q', path))
  end
end

local function file_exists(path)
  local f = io.open(path, "r")
  if f then
    f:close()
    return true
  end
  return false
end

local function serialize_value(v, indent)
  indent = indent or ""
  local t = type(v)
  if t == "number" or t == "boolean" then
    return tostring(v)
  elseif t == "string" then
    return string.format("%q", v)
  elseif t == "table" then
    local parts = { "{\\n" }
    local next_indent = indent .. "  "
    local is_array = (#v > 0)
    if is_array then
      for i = 1, #v do
        parts[#parts + 1] = next_indent .. serialize_value(v[i], next_indent) .. ",\\n"
      end
    end
    local keys = {}
    for k in pairs(v) do
      if not (is_array and type(k) == "number" and k >= 1 and k <= #v and k % 1 == 0) then
        keys[#keys + 1] = k
      end
    end
    table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
    for _, k in ipairs(keys) do
      local key_str
      if type(k) == "string" and string.match(k, "^[%a_][%w_]*$") then
        key_str = k
      else
        key_str = "[" .. serialize_value(k) .. "]"
      end
      parts[#parts + 1] = next_indent .. key_str .. " = " .. serialize_value(v[k], next_indent) .. ",\\n"
    end
    parts[#parts + 1] = indent .. "}"
    return table.concat(parts)
  end
  return "nil"
end

local function save_table(tbl, path)
  local tmp = path .. ".tmp"
  if has_norns_tab() then
    local ok = pcall(_G.tab.save, tbl, tmp)
    if ok and file_exists(tmp) then
      os.rename(tmp, path)
      return true
    end
  end
  local f, err = io.open(tmp, "w")
  if not f then return false, err end
  f:write("return " .. serialize_value(tbl) .. "\\n")
  f:close()
  local ok_ren, ren_err = os.rename(tmp, path)
  if not ok_ren then return false, ren_err end
  return true
end

local function load_table(path)
  if not file_exists(path) then return nil end
  if has_norns_tab() then
    local ok, res = pcall(_G.tab.load, path)
    if ok and type(res) == "table" then return res end
  end
  local chunk = loadfile(path, "t", {})
  if not chunk then return nil end
  local ok, res = pcall(chunk)
  if ok and type(res) == "table" then return res end
  return nil
end

local function load_yaml_table(path)
  if not file_exists(path) then return nil, "File not found" end
  local data, err = yaml.load_file(path)
  if err then return nil, err end
  if type(data) ~= "table" then
    return nil, "Profile YAML root must be a mapping"
  end
  return data, nil
end

local function match_yaml_basename(filename)
  return string.match(filename, "^(.+)%.[yY][aA]?[mM][lL]$")
end

M.PROFILE_YAML_OPTS = PROFILE_YAML_OPTS

function M.encode_profile_yaml(data)
  return yaml.encode(data, PROFILE_YAML_OPTS)
end

function M.decode_profile_yaml(str)
  local data, err = yaml.decode(str)
  if err then return nil, err end
  if type(data) ~= "table" then
    return nil, "Profile YAML root must be a mapping"
  end
  return data, nil
end

function M.new(base_dir)
  local root = base_dir
  if not root then
    if type(_G._path) == "table" and _G._path.data then
      root = _G._path.data .. "greipr"
    else
      root = "/tmp/greipr_data"
    end
  end
  local profiles_dir = root .. "/profiles"
  local import_dir = root .. "/import"

  local store = {}
  local dirs_ready = false

  function store.ensure_dirs()
    if dirs_ready then return end
    make_dir(root)
    make_dir(profiles_dir)
    make_dir(import_dir)
    dirs_ready = true
  end

  function store.encode_profile_yaml(data)
    return M.encode_profile_yaml(data)
  end

  function store.decode_profile_yaml(str)
    return M.decode_profile_yaml(str)
  end

  function store.load_profile_file(path)
    return load_yaml_table(path)
  end

  function store.save_config(cfg)
    store.ensure_dirs()
    return save_table(cfg, root .. "/config.lua")
  end

  function store.load_config()
    return load_table(root .. "/config.lua")
  end

  function store.save_session(session_tbl)
    store.ensure_dirs()
    return save_table(session_tbl, root .. "/session.lua")
  end

  function store.load_session()
    return load_table(root .. "/session.lua")
  end

  function store.profile_path(name)
    local safe = tostring(name or "profile"):gsub("[^%w_%-]", "_")
    if safe == "" then safe = "profile" end
    return profiles_dir .. "/" .. safe .. ".yaml", safe
  end

  local function resolve_existing_profile_path(name)
    local path, safe = store.profile_path(name)
    if file_exists(path) then return path, safe end
    local yml_path = profiles_dir .. "/" .. safe .. ".yml"
    if file_exists(yml_path) then return yml_path, safe end
    return path, safe
  end

  function store.save_profile(name, data)
    store.ensure_dirs()
    local path, safe = store.profile_path(name)
    local copy = {}
    for k, v in pairs(data or {}) do copy[k] = v end
    copy.updated_at = tonumber(copy.updated_at) or os.time()
    yaml.save_file(copy, path, PROFILE_YAML_OPTS)
    local legacy_yml = profiles_dir .. "/" .. safe .. ".yml"
    if file_exists(legacy_yml) then
      os.remove(legacy_yml)
    end
    return safe
  end

  function store.load_profile(name)
    local path = resolve_existing_profile_path(name)
    return load_yaml_table(path)
  end

  function store.delete_profile(name)
    local path, safe = store.profile_path(name)
    local yml_path = profiles_dir .. "/" .. safe .. ".yml"
    local removed = false
    if file_exists(path) then
      os.remove(path)
      removed = true
    end
    if file_exists(yml_path) then
      os.remove(yml_path)
      removed = true
    end
    return removed
  end

  local function scan_dir(dir)
    local files = {}
    if type(_G.util) == "table" and type(_G.util.scandir) == "function" then
      files = _G.util.scandir(dir) or {}
    else
      local handle = io.popen(string.format('ls -1 %q 2>/dev/null', dir))
      if handle then
        for line in handle:lines() do
          files[#files + 1] = line
        end
        handle:close()
      end
    end
    return files
  end

  -- Validates and imports a standalone .yaml / .yml profile file into profiles/<name>.yaml.
  function store.validate_and_import_file(src_path, target_name, validator_fn)
    store.ensure_dirs()
    local data, load_err = load_yaml_table(src_path)
    if not data then
      return false, { ok = false, errors = { load_err or "Invalid YAML profile or unreadable file" }, warnings = {} }
    end
    if validator_fn then
      local report = validator_fn(data)
      if not report or not report.ok then
        return false, report or { ok = false, errors = { "Validation failed" }, warnings = {} }
      end
      local safe = store.save_profile(target_name, data)
      return true, { name = safe, report = report }
    end
    local safe = store.save_profile(target_name, data)
    return true, { name = safe, report = { ok = true, errors = {}, warnings = {} } }
  end

  -- Scans import/*.yaml and import/*.yml, validates each file, moves valid ones into profiles/, and logs errors to .err.txt.
  function store.import_inbox(validator_fn)
    store.ensure_dirs()
    local files = scan_dir(import_dir)
    local imported, failed = {}, {}
    for _, line in ipairs(files) do
      local name = match_yaml_basename(line)
      if name then
        local src_path = import_dir .. "/" .. line
        local ok, res = store.validate_and_import_file(src_path, name, validator_fn)
        if ok then
          os.remove(src_path)
          os.remove(src_path .. ".err.txt")
          imported[#imported + 1] = res.name
        else
          local f = io.open(src_path .. ".err.txt", "w")
          if f then
            f:write(table.concat((res and res.errors) or { "Validation failed" }, "\\n") .. "\\n")
            f:close()
          end
          failed[#failed + 1] = { file = line, errors = (res and res.errors) or {} }
        end
      end
    end
    return imported, failed
  end

  function store.list_profile_entries(sort_mode)
    store.ensure_dirs()
    local entries = {}
    local seen = {}
    local files = scan_dir(profiles_dir)
    for _, line in ipairs(files) do
      local name = match_yaml_basename(line)
      if name and not seen[name] then
        seen[name] = true
        local path = resolve_existing_profile_path(name)
        local tbl = load_yaml_table(path)
        entries[#entries + 1] = {
          name = name,
          updated_at = (tbl and tonumber(tbl.updated_at)) or 0,
        }
      end
    end

    sort_mode = sort_mode or "date_desc"
    table.sort(entries, function(a, b)
      if sort_mode == "date_desc" then
        if a.updated_at ~= b.updated_at then return a.updated_at > b.updated_at end
        return a.name > b.name
      elseif sort_mode == "date_asc" then
        if a.updated_at ~= b.updated_at then return a.updated_at < b.updated_at end
        return a.name < b.name
      elseif sort_mode == "name_desc" then
        return a.name > b.name
      else
        return a.name < b.name
      end
    end)
    return entries
  end

  function store.list_profiles(sort_mode)
    local entries = store.list_profile_entries(sort_mode)
    local names = {}
    for i, e in ipairs(entries) do
      names[i] = e.name
    end
    return names
  end

  function store.generate_profile_name(now_ts)
    local base = os.date("%y%m%d%H%M", now_ts or os.time())
    local existing = {}
    for _, name in ipairs(store.list_profiles()) do
      existing[name] = true
    end
    if not existing[base] then
      return base
    end
    local n = 2
    while existing[base .. "_" .. n] do
      n = n + 1
    end
    return base .. "_" .. n
  end

  return store
end

return M
`,up=`-- Core routing engine: MIDI Learn, multi-port controller routing,
-- macros, pickup soft-takeover, relative encoders, echo guard, and SysEx sync.
-- Designed to run identically on norns and in standalone Lua unit tests.

local M = {}

local function load_local(rel_path, mod_name)
  local info = debug.getinfo(1, "S")
  local src = info and info.source or ""
  if string.sub(src, 1, 1) == "@" then
    local dir = string.match(src, "^@(.+)/[^/]+%.lua$")
    if dir then
      local chunk, err = loadfile(dir .. "/" .. rel_path .. ".lua")
      if chunk then return chunk() end
      error("greipr: failed loading " .. rel_path .. ": " .. tostring(err))
    end
  end
  return require(mod_name)
end

local feedback_engine = load_local("feedback_engine", "lib.feedback_engine")
local mode_engine = load_local("mode_engine", "lib.mode_engine")
local dt2_sync = load_local("dt2_sync", "lib.dt2_sync")
local meta_engine = load_local("meta_engine", "lib.meta_engine")
local profile_validator = load_local("profile_validator", "lib.profile_validator")

local PC_SYNC_DEBOUNCE_MS = 120
local MORPH_MIN_INTERVAL_MS = 25
local LEARN_REL_PROBE_MS = 300
M.MAX_SNAP_PARAMS = 24

local Router = {}
Router.__index = Router

local function default_track_channels()
  local ch = {}
  for t = 1, 16 do ch[t] = t end
  return ch
end

local function default_config()
  return {
    dt2_port = 1,
    armed = true,
    auto_channel = 10,
    fx_channel = 0, -- 0 = off by default (avoid colliding with Track 16)
    passthrough = "notes", -- "off" | "notes" | "all"
    sync_on_pc = true,
    startup_sync = "needed", -- "needed" | "always" | "off"
    sync_mode = "smart", -- "smart" | "active" | "full"
    rel_fallback = "center", -- "center" | "wait"
    active_track_poll = "off", -- "off" | "1/4" | "1/8" | "1/16"
    active_profile = nil,
    track_channels = default_track_channels(),
  }
end

local function clone_target(t, dt2)
  local step = math.floor(tonumber(t.nudge_step) or 1)
  if step < 1 then step = 1 elseif step > 64 then step = 64 end
  if meta_engine.is_meta_target(t) then
    return meta_engine.normalize_target({
      track = "sys",
      parameter_id = t.parameter_id,
      mode = t.mode,
      mom = t.mom,
      meta_arg = t.meta_arg,
      meta_arg2 = t.meta_arg2,
      curve = t.curve or "linear",
      invert = t.invert == true,
      nudge_step = step,
      nudge_cycle = t.nudge_cycle == true,
    })
  end
  local pdef = (dt2 and t.parameter_id) and dt2.BY_ID[t.parameter_id] or nil
  local pmin, pmax = 0, 127
  if pdef and dt2.domain then
    pmin, pmax = dt2.domain(pdef)
  end
  local range_rel = (t.range_rel == true)
  local span = math.max(0, pmax - pmin)
  local lo, hi
  if range_rel then
    lo = math.max(-span, math.min(span, tonumber(t.min) or 0))
    hi = math.max(-span, math.min(span, tonumber(t.max) or 0))
  else
    lo = math.max(pmin, math.min(pmax, tonumber(t.min) or pmin))
    hi = math.max(pmin, math.min(pmax, tonumber(t.max) or pmax))
  end
  local beats = tonumber(t.attr_beats) or 8
  if beats <= 0 then beats = 8 end
  local mode = t.mode
  local mom = (t.mom == true)
  local attr_return = (t.attr_return == true)
  if mode == "momentary" then
    mode = "set"
    if t.mom == nil then mom = true end
  elseif mode == "trigger" then
    mode = "set"
  elseif mode == "attractor" then
    mode = "glide"
  elseif mode == "touch" then
    mode = "scale"
  elseif mode == "aftertouch" then
    mode = "scale"
    if t.attr_return == nil then attr_return = true end
  end
  return {
    track = t.track or (t.parameter_id and 1 or nil),
    parameter_id = t.parameter_id,
    min = lo,
    max = hi,
    range_rel = range_rel,
    curve = t.curve or "linear",
    invert = t.invert == true,
    mode = mode,
    mom = mom,
    enc_scale = tonumber(t.enc_scale) or 1,
    nudge_step = step,
    nudge_cycle = t.nudge_cycle == true,
    attr_beats = beats,
    attr_return = attr_return,
  }
end

local function clone_mapping(m, next_id, dt2)
  local src = m.source or {}
  local orig_src_type = src.type or "none"
  local orig_src_mode = src.mode
  local had_touch_mode = (orig_src_mode == "touch")
  local had_aftertouch_mode = (orig_src_mode == "aftertouch")
  local targets = {}
  for i, t in ipairs(m.targets or {}) do
    if t.mode == "touch" then had_touch_mode = true end
    if t.mode == "aftertouch" then had_aftertouch_mode = true end
    targets[i] = clone_target(t, dt2)
  end
  local src_type = (orig_src_type == "touch") and "cc" or orig_src_type
  local has_src = (src_type ~= "none")
  local src_mode = orig_src_mode or (orig_src_type == "touch" and "scale" or "absolute")
  if src_mode == "momentary" or src_mode == "trigger" then
    src_mode = "set"
  elseif src_mode == "attractor" then
    src_mode = "glide"
  elseif src_mode == "touch" or src_mode == "aftertouch" then
    src_mode = "scale"
  end
  local gate_type = has_src and (src.gate_type or "none") or nil
  local gate_ch = has_src and (tonumber(src.gate_channel) or tonumber(src.channel) or 1) or nil
  local gate_num = has_src and (tonumber(src.gate_number) or 0) or nil
  local gate_tmo = has_src and (tonumber(src.gate_timeout_ms) or ((gate_type == "timeout") and (orig_src_type == "touch" and 150 or 300) or 0)) or nil
  if has_src and had_touch_mode and (gate_type == nil or gate_type == "none") then
    gate_type = "timeout"
    gate_tmo = (gate_tmo and gate_tmo > 0) and gate_tmo or 150
  end
  if has_src and had_aftertouch_mode and (gate_type == nil or gate_type == "none") then
    if orig_src_type == "note" then
      src_type = "poly-pressure"
      gate_type = "note"
      gate_ch = tonumber(src.channel) or 1
      gate_num = tonumber(src.number) or 0
    elseif orig_src_type == "cc" then
      src_type = "channel-pressure"
      gate_type = "cc"
      gate_ch = tonumber(src.channel) or 1
      gate_num = tonumber(src.number) or 0
    end
  end
  local is_rel_src = (src_type == "cc") and (src.enc_fmt ~= nil)
  if not is_rel_src then
    for _, t in ipairs(targets) do
      if not meta_engine.is_meta_target(t) then
        local tm = t.mode or src_mode
        if t.invert == true and (tm == "absolute" or tm == "pickup" or tm == "scale" or tm == "glide" or tm == "toggle") then
          if t.min ~= nil and t.max ~= nil and t.min < t.max then
            t.min, t.max = t.max, t.min
            t.invert = false
          end
        end
      end
    end
  end
  return {
    id = next_id or m.id,
    name = m.name or "Mapping",
    enabled = m.enabled ~= false,
    snap_include = m.snap_include ~= false,
    source = {
      port = src.port,
      port_name = src.port_name,
      type = src_type,
      enc_fmt = (src_type == "cc") and src.enc_fmt or nil,
      channel = (src.channel and tonumber(src.channel)) or (has_src and 1 or nil),
      number = (src.number and tonumber(src.number)) or (has_src and 0 or nil),
      mode = src_mode,
      gate_type = gate_type,
      gate_port = (has_src and src.gate_port ~= nil) and tonumber(src.gate_port) or nil,
      gate_channel = gate_ch,
      gate_number = gate_num,
      gate_timeout_ms = gate_tmo,
    },
    targets = targets,
  }
end

local function clone_feedback_dest(d, parent_rule, src_spec, dt2)
  local pr = parent_rule or {}
  local dst = (d and d.dest) or d or {}
  local fb_mode = (d and d.fb_mode) or pr.fb_mode or "value"
  if fb_mode == "k2-led" then fb_mode = "gate" end
  local smin, smax = 0, 127
  if src_spec and dt2 and dt2.domain then
    smin, smax = dt2.domain(src_spec)
  end
  local min_v = tonumber((d and d.min) or pr.min)
  local max_v = tonumber((d and d.max) or pr.max)
  if fb_mode == "range" then
    min_v = math.max(smin, math.min(smax, min_v or smin))
    max_v = math.max(min_v, math.min(smax, max_v or smax))
  else
    min_v = math.max(0, math.min(127, min_v or 0))
    max_v = math.max(0, math.min(127, max_v or 127))
  end
  local thresh_v = tonumber((d and d.threshold) or pr.threshold) or ((smin == 0 and smax == 1) and 1 or math.max(smin, 1))
  if fb_mode == "gate" then
    thresh_v = math.max(smin, math.min(smax, thresh_v))
  end
  return {
    port = dst.port,
    port_name = dst.port_name,
    type = dst.type or "cc",
    channel = tonumber(dst.channel) or 1,
    number = tonumber(dst.number) or 0,
    fb_mode = fb_mode,
    min = min_v,
    max = max_v,
    out_val = tonumber((d and d.out_val) or pr.out_val) or 127,
    threshold = thresh_v,
    invert = ((d and d.invert ~= nil) and d.invert or pr.invert) == true,
  }
end

local function clone_feedback_rule(r, next_id, dt2)
  local src = r.source or {}
  local src_spec = meta_engine.resolve_spec(dt2, src)
  local dests = {}
  if type(r.dests) == "table" and #r.dests > 0 then
    for i, d in ipairs(r.dests) do
      dests[i] = clone_feedback_dest(d, r, src_spec, dt2)
    end
  else
    dests[1] = clone_feedback_dest(r.dest or {}, r, src_spec, dt2)
  end
  local d1 = dests[1]
  return {
    id = next_id or r.id,
    name = r.name or "Feedback",
    enabled = r.enabled ~= false,
    source = {
      track = src.track or 1,
      parameter_id = src.parameter_id or "filter.frequency",
    },
    dest = {
      port = d1.port,
      type = d1.type,
      channel = d1.channel,
      number = d1.number,
    },
    dests = dests,
    fb_mode = d1.fb_mode,
    min = d1.min,
    max = d1.max,
    out_val = d1.out_val,
    threshold = d1.threshold,
    invert = d1.invert,
  }
end

function M.new(deps)
  assert(deps and deps.dt2_params and deps.midi_core and deps.sysex, "missing required modules")
  local self = setmetatable({
    dt2 = deps.dt2_params,
    mc = deps.midi_core,
    sx = deps.sysex,
    meta = meta_engine,
    MAX_SNAP_PARAMS = M.MAX_SNAP_PARAMS,
    send_midi = deps.send_midi or function() end,
    now_ms = deps.now_ms or function() return os.clock() * 1000 end,
    get_bpm = deps.get_bpm or function() return 120 end,
    port_name = deps.port_name or function(p) return "Port " .. tostring(p) end,
    find_dt2_port = deps.find_dt2_port,
    unassigned_devices = deps.unassigned_devices or function() return {} end,
    on_change = deps.on_change or function() end,

    config = default_config(),
    mappings = {},
    next_mapping_id = 1,
    feedback_rules = {},
    next_feedback_id = 1,
    feedback_lit_notes = {},
    feedback_activity = {},

    decoders = {},
    sysex_parser = nil,
    param_state = {},
    track_machines = {},
    pickup_state = {},
    scale_state = {},
    rel_base = {},
    touch_state = {},
    touch_gate_held = {},
    touch_last_pos = {},
    gate_deadlines = {},
    enc_accum = {},
    button_held = {},
    momentary_prev = {},
    meta_prev = {},
    attractor_state = {},
    last_ctrl_norm = {},
    echo_guard = {},
    port_activity = {},
    last_dt2_raw_event = nil,
    last_dt2_midi_at = nil,
    last_activity = nil,
    last_routed_mapping_idx = nil,
    last_routed_event = nil,
    last_meta_seq = 0,
    last_meta_event = nil,
    active_snap_slot = 1,
    pending_pc_sync_at = nil,
    mru_slots = {}, -- up to 12 mapping IDs in stable visual rows
    mru_times = {}, -- mapping_id -> timestamp_ms
    mru_seq = {}, -- mapping_id -> monotonic trigger counter
    mru_source_norm = {}, -- mapping_id -> last physical source norm (0..1)
    mru_seq_counter = 0,
    snapshots = {}, -- [0]=LSTSNC auto full-sync, [1..4]=user scene snapshots
    snap_exclude = {}, -- param state_key -> true (excluded from S1..S4 snapshots)
    morph = {
      active = false,
      pos = 0,
      target_slot = nil,
      base = nil,
      diff_keys = nil,
      last_send_ms = 0,
      pending_pos = nil,
      pending_opts = nil,
      safe_warned = false,
    },
    dirty = false,

    -- Identity / Sync state
    identity = {
      verified = false,
      product_id = nil,
      name = nil,
      supported_ids = {},
      os_version = nil,
      build = nil,
      status = "Not identified",
    },
    pending_api = {},
    pending_sync = nil,
    sync_queue = {},
    poll_fail_streak = 0,
    sync_drain_until = 0,
    sync_drain_started_at = 0,
    sync_stats = {
      rx_ok = 0,
      rx_corrupt = 0,
      rx_aborted_midi = 0,
      rx_timeout = 0,
      drained = 0,
      last_rtt_ms = nil,
      avg_rtt_ms = nil,
      rtt_samples = 0,
    },
    next_msg_id = 20000,
    last_sync_slot = nil,
    last_sync_kind = nil,
    last_sync_status = "No sync yet",
    dt2_midi_config = nil,
    active_track = nil,
    active_track_syncing = nil,
    next_active_track_poll_at = 0,
    sync_pending_until = 0,
    sync_flash_until = 0,
    sync_flash_ok = nil,
    boot_check_pending = false,
    boot_needs_settings = false,
    boot_no_dt2 = false,
    boot_sync_failed = false,
    boot_sync_error = nil,

    -- MIDI Learn state
    learn = {
      active = false,
      detect_relative = false,
      on_capture = nil,
      on_dt2 = nil,
      audition_target = nil,
      audition_mode = "absolute",
      audition_source = nil,
      rel_samples = {},
      rel_suggestion = nil,
      probe_event = nil,
      probe_deadline = nil,
    },
  }, Router)
  self.sysex_parser = deps.sysex.StreamParser.new({
    lazy = true,
    streaming = true,
    get_stream_spec = function(family, dump_type, slot)
      return self:get_sysex_stream_spec(family, dump_type, slot)
    end,
    on_abort = function(info)
      dt2_sync.on_sysex_abort(self, info)
    end,
  })
  return self
end

function Router:get_decoder(port_id)
  local dec = self.decoders[port_id]
  if not dec then
    dec = self.mc.Decoder.new()
    self.decoders[port_id] = dec
  end
  return dec
end

function Router:resolve_target_channel(target)
  if not target or not target.parameter_id then return nil, nil end
  local param = self.dt2.BY_ID[target.parameter_id]
  if not param then return nil, nil end
  if param.is_fx then
    local ch = tonumber(self.config.fx_channel) or 0
    if ch < 1 or ch > 16 then return nil, param end
    return ch, param
  end
  if target.track == "auto" then
    local ch = tonumber(self.config.auto_channel) or 0
    if ch < 1 or ch > 16 then return nil, param end
    return ch, param
  end
  if target.track == "current" then
    local at = tonumber(self.active_track)
    if at and at >= 1 and at <= 16 then
      local ch = tonumber((self.config.track_channels and self.config.track_channels[at]) or at) or 0
      if ch >= 1 and ch <= 16 then return ch, param end
    end
    local ch = tonumber(self.config.auto_channel) or 0
    if ch < 1 or ch > 16 then return nil, param end
    return ch, param
  end
  local t = tonumber(target.track)
  if not t or t < 1 or t > 16 then return nil, param end
  local ch = tonumber((self.config.track_channels and self.config.track_channels[t]) or t) or 0
  if ch < 1 or ch > 16 then return nil, param end
  return ch, param
end

function Router:tracks_for_channel(ch)
  local tracks = {}
  local tc = self.config.track_channels
  for t = 1, 16 do
    local mapped = tonumber((tc and tc[t]) or t) or 0
    if mapped == ch then
      tracks[#tracks + 1] = t
    end
  end
  return tracks
end

function Router:reset_track_channels()
  self.config.track_channels = default_track_channels()
end

function Router:state_key(target)
  if not target or not target.parameter_id then return nil end
  if meta_engine.is_meta_target(target) then return nil end
  if meta_engine.is_sys_source(target) then
    return meta_engine.sys_state_key(target.parameter_id)
  end
  local param = self.dt2.BY_ID[target.parameter_id]
  if param and param.is_fx then
    return "FX:" .. target.parameter_id
  end
  if target.track == "auto" then
    return "AUTO:" .. target.parameter_id
  end
  if target.track == "current" then
    local at = tonumber(self.active_track)
    if at and at >= 1 and at <= 16 then
      return tostring(at) .. ":" .. target.parameter_id
    end
    return "CUR:" .. target.parameter_id
  end
  return tostring(target.track) .. ":" .. target.parameter_id
end

function Router:format_target(target)
  if not target or not target.parameter_id then return "---" end
  if meta_engine.is_meta_target(target) then
    return meta_engine.format_target(target)
  end
  if meta_engine.is_sys_source(target) then
    return meta_engine.format_sys_source(target)
  end
  local param = self.dt2.BY_ID[target.parameter_id]
  local short = param and param.short or target.parameter_id
  if param and param.is_fx then
    return "FX " .. short
  end
  if target.track == "auto" then
    return "Auto " .. short
  end
  if target.track == "current" then
    return "Cur " .. short
  end
  return "T" .. tostring(target.track) .. " " .. short
end

function Router:build_mapping_name(targets)
  if not targets or #targets == 0 then return "Empty" end
  if #targets == 1 and not targets[1].parameter_id then return "Empty" end
  local first = self:format_target(targets[1])
  if #targets > 1 then
    return first .. " +" .. (#targets - 1)
  end
  return first
end

function Router:record_mru(mapping_id, _norm_val)
  if not mapping_id or mapping_id <= 0 then return end
  local now = self.now_ms()
  self.mru_times[mapping_id] = now
  self.mru_seq_counter = (self.mru_seq_counter or 0) + 1
  self.mru_seq[mapping_id] = self.mru_seq_counter

  for _, id in ipairs(self.mru_slots) do
    if id == mapping_id then return end
  end
  if #self.mru_slots < 12 then
    self.mru_slots[#self.mru_slots + 1] = mapping_id
    return
  end
  -- Evict the oldest slot so existing lines never jump vertically.
  local oldest_idx, oldest_ts = 1, self.mru_times[self.mru_slots[1]] or 0
  for i = 2, #self.mru_slots do
    local ts = self.mru_times[self.mru_slots[i]] or 0
    if ts < oldest_ts then
      oldest_ts = ts
      oldest_idx = i
    end
  end
  self.mru_slots[oldest_idx] = mapping_id
end

function Router:get_mru_entries()
  local by_id = {}
  for idx, m in ipairs(self.mappings) do
    by_id[m.id] = { mapping = m, index = idx }
  end
  local entries = {}
  local kept_slots = {}
  for _, id in ipairs(self.mru_slots) do
    local rec = by_id[id]
    if rec then
      kept_slots[#kept_slots + 1] = id
      entries[#entries + 1] = {
        mapping = rec.mapping,
        index = rec.index,
        last_hit_ms = self.mru_times[id] or 0,
      }
    end
  end
  self.mru_slots = kept_slots
  -- Backfill up to 12 from configured mappings if MRU isn't full yet
  if #entries < 12 then
    local seen = {}
    for _, id in ipairs(kept_slots) do seen[id] = true end
    for idx, m in ipairs(self.mappings) do
      if #entries >= 12 then break end
      if not seen[m.id] then
        entries[#entries + 1] = {
          mapping = m,
          index = idx,
          last_hit_ms = self.mru_times[m.id] or 0,
        }
      end
    end
  end
  return entries
end

-- Returns up to \`limit\` most recently triggered mappings, newest first.
function Router:get_recent_entries(limit)
  limit = limit or 4
  local list = {}
  for idx, m in ipairs(self.mappings) do
    local ts = self.mru_times[m.id]
    local seq = self.mru_seq[m.id] or 0
    if ts and ts > 0 and seq > 0 then
      list[#list + 1] = {
        mapping = m,
        index = idx,
        last_hit_ms = ts,
        seq = seq,
      }
    end
  end
  table.sort(list, function(a, b)
    if a.last_hit_ms ~= b.last_hit_ms then
      return a.last_hit_ms > b.last_hit_ms
    end
    return a.seq > b.seq
  end)
  if #list > limit then
    local trimmed = {}
    for i = 1, limit do trimmed[i] = list[i] end
    return trimmed
  end
  return list
end

function Router:is_snap_excluded(key)
  if not key then return false end
  return self.snap_exclude ~= nil and self.snap_exclude[key] == true
end

function Router:set_snap_excluded(key, excluded)
  if type(key) ~= "string" or key == "" then return false, "invalid" end
  self.snap_exclude = self.snap_exclude or {}
  local want = (excluded == true)
  local prev = (self.snap_exclude[key] == true)
  if want == prev then return true, "unchanged" end
  if not want then
    if self:count_snapshot_keys() >= M.MAX_SNAP_PARAMS then
      return false, "limit"
    end
    self.snap_exclude[key] = nil
  else
    self.snap_exclude[key] = true
  end
  self.dirty = true
  self.on_change("snap_exclude_changed")
  return true, "ok"
end

function Router:toggle_snap_excluded(key)
  return self:set_snap_excluded(key, not self:is_snap_excluded(key))
end

-- Auto-excludes newly introduced destination keys on \`mapping\` if including them
-- would exceed MAX_SNAP_PARAMS (24), keeping all existing snapshot params intact.
function Router:enforce_snap_limit_for(mapping, mapping_idx)
  local auto_excluded = {}
  if not mapping or mapping.enabled == false or mapping.snap_include == false then
    return auto_excluded
  end
  self.snap_exclude = self.snap_exclude or {}
  local used_keys = {}
  local used_count = 0
  for i, m in ipairs(self.mappings or {}) do
    if i ~= mapping_idx and m.enabled ~= false and m.snap_include ~= false then
      for _, t in ipairs(m.targets or {}) do
        if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
          local k = self:state_key(t)
          if k and not self.snap_exclude[k] and not used_keys[k] then
            used_keys[k] = true
            used_count = used_count + 1
          end
        end
      end
    end
  end

  local seen_new = {}
  for _, t in ipairs(mapping.targets or {}) do
    if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
      local k = self:state_key(t)
      if k and not used_keys[k] and not self.snap_exclude[k] and not seen_new[k] then
        seen_new[k] = true
        if used_count < M.MAX_SNAP_PARAMS then
          used_keys[k] = true
          used_count = used_count + 1
        else
          self.snap_exclude[k] = true
          auto_excluded[#auto_excluded + 1] = k
        end
      end
    end
  end
  if #auto_excluded > 0 then
    self.on_change("snap_exclude_changed")
  end
  return auto_excluded
end

function Router:count_snapshot_keys(override_mapping, replace_idx)
  local keys = {}
  local count = 0
  local excl = self.snap_exclude or {}
  local function add_mapping(m)
    if not m or m.enabled == false or m.snap_include == false then return end
    for _, t in ipairs(m.targets or {}) do
      if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
        local k = self:state_key(t)
        if k and not excl[k] and not keys[k] then
          keys[k] = true
          count = count + 1
        end
      end
    end
  end
  for i, m in ipairs(self.mappings or {}) do
    if replace_idx and i == replace_idx then
      add_mapping(override_mapping)
    else
      add_mapping(m)
    end
  end
  if override_mapping and not replace_idx then
    add_mapping(override_mapping)
  end
  return count
end

function Router:capture_snapshot(slot_idx, include_all, silent)
  local values = {}
  local targets = {}
  local count = 0
  local excl = self.snap_exclude or {}
  local function record_target(t)
    if not t or meta_engine.is_meta_target(t) or meta_engine.is_sys_source(t) then return end
    local k = self:state_key(t)
    if slot_idx ~= 0 and k and excl[k] then return end
    if k and values[k] == nil and self.param_state[k] ~= nil then
      values[k] = self.param_state[k]
      targets[k] = clone_target(t)
      count = count + 1
    end
  end
  for _, m in ipairs(self.mappings) do
    if m.enabled ~= false and (slot_idx == 0 or m.snap_include ~= false) then
      for _, t in ipairs(m.targets or {}) do
        record_target(t)
      end
    end
  end
  if slot_idx == 0 then
    for _, fb in ipairs(self.feedback_rules or {}) do
      record_target(fb.source)
    end
    -- For full-sync (LSTSNC slot 0) or fallback when no mapped params have cached values yet
    if include_all or count == 0 then
      for k, v in pairs(self.param_state) do
        if values[k] == nil then
          values[k] = v
          count = count + 1
        end
      end
    end
  end
  self.snapshots[slot_idx] = {
    values = values,
    targets = targets,
    count = count,
    ts = self.now_ms(),
  }
  if slot_idx >= 1 then
    self.dirty = true
  end
  if slot_idx == 0 then
    self:broadcast_sys_feedback("sys.lstsnc")
  elseif slot_idx >= 1 and slot_idx <= 4 then
    self:broadcast_sys_feedback("sys.snap_" .. tostring(slot_idx))
  end
  if self.morph and self.morph.target_slot == slot_idx then
    self:reset_morph()
  end
  if not silent then
    self.on_change("snapshot_captured")
  end
  return self.snapshots[slot_idx]
end

local function parse_param_key(key)
  if type(key) ~= "string" then return nil, nil end
  local trk_s, pid = string.match(key, "^([^:]+):(.+)$")
  if not trk_s or not pid then return nil, nil end
  local up = string.upper(trk_s)
  if up == "FX" then return "fx", pid end
  if up == "AUTO" then return "auto", pid end
  if up == "CUR" or up == "CURRENT" then return "current", pid end
  return tonumber(trk_s), pid
end

function Router:recall_snapshot(slot_idx)
  local snap = self.snapshots[slot_idx]
  if not snap or not snap.values then return 0 end
  self:reset_morph()
  local sent_count = 0
  for k, v in pairs(snap.values) do
    local t = snap.targets and snap.targets[k]
    if t then
      if self:send_target(t, v, nil) ~= nil then
        sent_count = sent_count + 1
      end
    else
      local trk, pid = parse_param_key(k)
      if trk and pid and self.dt2.BY_ID[pid] then
        if self:send_target({ track = trk, parameter_id = pid }, v, nil) ~= nil then
          sent_count = sent_count + 1
        end
      else
        self:set_param_state(k, v, true)
        sent_count = sent_count + 1
      end
    end
  end
  self.on_change("snapshot_recalled")
  return sent_count
end

function Router:clear_snapshot(slot_idx)
  if not self.snapshots[slot_idx] then return false end
  self.snapshots[slot_idx] = nil
  if slot_idx >= 1 then
    self.dirty = true
  end
  if slot_idx == 0 then
    self:broadcast_sys_feedback("sys.lstsnc")
  elseif slot_idx >= 1 and slot_idx <= 4 then
    self:broadcast_sys_feedback("sys.snap_" .. tostring(slot_idx))
  end
  if self.morph and self.morph.target_slot == slot_idx then
    self:reset_morph()
  end
  self.on_change("snapshot_cleared")
  return true
end

function Router:set_armed(val)
  local nxt = (val == true)
  local changed = (self.config.armed ~= nxt)
  self.config.armed = nxt
  self:broadcast_sys_feedback("sys.armed")
  if changed then
    self.on_change("armed_changed")
  end
  return self.config.armed
end

function Router:set_active_snap_slot(slot)
  local s = math.floor(tonumber(slot) or 1)
  if s < 1 then s = 1 elseif s > 4 then s = 4 end
  local changed = (self.active_snap_slot ~= s)
  self.active_snap_slot = s
  self:broadcast_sys_feedback("sys.snap_slot")
  if changed then
    self.on_change("snap_slot_changed")
  end
  return self.active_snap_slot
end

-- Records a controller-triggered meta-action event (used by UI for toasts & debounced saves).
function Router:emit_meta_event(action_id, toast, ok, need_save)
  self.last_meta_seq = (self.last_meta_seq or 0) + 1
  self.last_meta_event = {
    seq = self.last_meta_seq,
    action = action_id,
    toast = toast,
    ok = ok == true,
    need_save = need_save == true,
    timestamp_ms = self.now_ms(),
  }
  self.on_change("meta_action")
end

-- Clears stuck button holds, active attractors, and pickup/scale states; optionally recalls LSTSNC.
function Router:panic_reset(opts)
  local want_ls = opts and opts.recall_lstsnc == true
  local restored = 0
  if self.config.armed and not want_ls then
    for _, m in ipairs(self.mappings or {}) do
      for idx, t in ipairs(m.targets or {}) do
        if t.parameter_id and not meta_engine.is_meta_target(t) then
          local pkey = (idx == 1) and m.id or (tostring(m.id) .. ":" .. tostring(idx))
          local prev = self.momentary_prev[pkey]
          if prev ~= nil and (self.button_held[pkey] or self.touch_gate_held[m.id]) then
            if self:send_target(t, prev, nil) ~= nil then
              restored = restored + 1
            end
          end
        end
      end
    end
  end
  self.attractor_state = {}
  self.momentary_prev = {}
  self.meta_prev = {}
  self.button_held = {}
  self.pickup_state = {}
  self.scale_state = {}
  self.rel_base = {}
  self.touch_gate_held = {}
  self.gate_deadlines = {}
  self.enc_accum = {}
  local recalled = 0
  if want_ls and self.config.armed and self.snapshots and self.snapshots[0] then
    recalled = self:recall_snapshot(0)
  end
  self:reset_morph()
  self.on_change("panic_reset")
  return { restored = restored, recalled = recalled }
end

local function is_discrete_morph_param(pdef)
  if not pdef then return false end
  return pdef.kind == "toggle" or pdef.kind == "enum" or pdef.id == "source.sample.slot"
end

function Router:reset_morph()
  local m = self.morph
  if not m then return end
  local was_nonzero = (m.pos or 0) > 0
  m.active = false
  m.pos = 0
  m.target_slot = nil
  m.base = nil
  m.diff_keys = nil
  m.pending_pos = nil
  m.pending_opts = nil
  m.safe_warned = false
  if was_nonzero then
    self:broadcast_sys_feedback("sys.morph")
  end
end

function Router:apply_morph_now(pos, opts, now)
  local m = self.morph
  if not m or not m.diff_keys then return 0 end
  local curve = (opts and opts.curve) or "linear"
  local disc_mode = (opts and opts.discrete_mode) or "cont"
  local origin_source = opts and opts.origin_source or nil
  local shaped = self.mc.transform_normalized(pos, { curve = curve, invert = false })
  local sent_count = 0

  for _, entry in ipairs(m.diff_keys) do
    local next_v = nil
    if entry.is_discrete then
      if disc_mode == "all" then
        next_v = (shaped >= 0.5) and entry.target_v or entry.base_v
      end
    else
      next_v = self.mc.clamp(self.mc.round(entry.base_v + shaped * (entry.target_v - entry.base_v)), 0, 127)
    end
    if next_v ~= nil and next_v ~= self.param_state[entry.key] then
      if self:send_target(entry.target, next_v, origin_source) ~= nil then
        sent_count = sent_count + 1
      end
    end
  end

  m.last_send_ms = now
  m.pending_pos = nil
  m.pending_opts = nil
  m.pos = pos
  if pos <= 0 then
    m.active = false
    m.base = nil
    m.diff_keys = nil
    m.target_slot = nil
  else
    m.active = true
  end
  self:broadcast_sys_feedback("sys.morph")
  if sent_count > 0 then
    self.on_change("morph")
  end
  return sent_count
end

function Router:set_morph(pos, opts)
  opts = opts or {}
  local p = self.mc.clamp(tonumber(pos) or 0, 0, 1)
  local slot = opts.slot
  if slot == "cur" or slot == nil then
    slot = self.active_snap_slot or 1
  end
  local snap = self.snapshots and self.snapshots[slot]
  if not snap or not snap.values then
    return false, "empty"
  end

  if not self.config.armed then
    if not self.morph.safe_warned then
      self.morph.safe_warned = true
      return false, "safe"
    end
    return false, "safe_quiet"
  end
  self.morph.safe_warned = false

  local m = self.morph
  if m.target_slot ~= slot or not m.base or not m.diff_keys then
    local base = {}
    local diffs = {}
    for k, target_v in pairs(snap.values) do
      local bv = self.param_state[k]
      if bv ~= nil and bv ~= target_v then
        local t = snap.targets and snap.targets[k]
        if not t then
          local trk, pid = parse_param_key(k)
          if trk and pid and self.dt2.BY_ID[pid] then
            t = { track = trk, parameter_id = pid }
          end
        end
        if t and t.parameter_id then
          local pdef = self.dt2.BY_ID[t.parameter_id]
          base[k] = bv
          diffs[#diffs + 1] = {
            key = k,
            target = t,
            base_v = bv,
            target_v = target_v,
            is_discrete = is_discrete_morph_param(pdef),
          }
        end
      end
    end
    m.target_slot = slot
    m.base = base
    m.diff_keys = diffs
  end

  local now = self.now_ms()
  local is_edge = (p <= 0 or p >= 1)
  if (not is_edge) and m.last_send_ms > 0 and (now - m.last_send_ms) < MORPH_MIN_INTERVAL_MS then
    m.pending_pos = p
    m.pending_opts = opts
    m.pos = p
    m.active = (p > 0)
    self:broadcast_sys_feedback("sys.morph")
    return true, "coalesced"
  end

  self:apply_morph_now(p, opts, now)
  return true, "sent"
end

function Router:step_morph(delta_steps, slot, opts)
  opts = opts or {}
  opts.slot = slot
  local cur = (self.morph and self.morph.target_slot == slot) and (self.morph.pos or 0) or 0
  local next_p = self.mc.clamp(cur + (tonumber(delta_steps) or 0) / 32, 0, 1)
  return self:set_morph(next_p, opts)
end

function Router:flush_pending_morph(now)
  local m = self.morph
  if not m or m.pending_pos == nil then return false end
  now = now or self.now_ms()
  if (now - (m.last_send_ms or 0)) < MORPH_MIN_INTERVAL_MS then
    return false
  end
  if not self.config.armed then
    m.pending_pos = nil
    m.pending_opts = nil
    return false
  end
  self:apply_morph_now(m.pending_pos, m.pending_opts or {}, now)
  return true
end

function Router:mark_dirty()
  self.dirty = true
end

function Router:clear_dirty()
  self.dirty = false
end

function Router:add_mapping(spec)
  local id = self.next_mapping_id
  self.next_mapping_id = self.next_mapping_id + 1
  local mapping = clone_mapping(spec, id, self.dt2)
  if not spec.name or spec.name == "" then
    mapping.name = self:build_mapping_name(mapping.targets)
  end
  self.mappings[#self.mappings + 1] = mapping
  self.pickup_state[mapping.id] = nil
  self.dirty = true
  self.on_change("mapping_added")
  return mapping
end

function Router:clone_mapping_copy(m)
  if not m then return nil end
  return clone_mapping(m, m.id, self.dt2)
end

function Router:replace_mapping(index, spec)
  local existing = self.mappings[index]
  if not existing or not spec then return nil end
  self:clear_mapping_runtime(existing)
  local mapping = clone_mapping(spec, existing.id, self.dt2)
  if not spec.name or spec.name == "" then
    mapping.name = self:build_mapping_name(mapping.targets)
  end
  self.mappings[index] = mapping
  self.dirty = true
  self.on_change("mapping_updated")
  return mapping
end

function Router:clear_mapping_runtime(m)
  mode_engine.clear_mapping_runtime(self, m)
end

function Router:clear_feedback_runtime(rule)
  feedback_engine.clear_rule_runtime(self, rule)
end

function Router:delete_mapping(index)
  local m = self.mappings[index]
  if not m then return false end
  self:stop_learn()
  self:clear_mapping_runtime(m)
  self.mru_times[m.id] = nil
  self.mru_seq[m.id] = nil
  table.remove(self.mappings, index)
  self.dirty = true
  self.on_change("mapping_deleted")
  return true
end

function Router:toggle_mapping(index)
  local m = self.mappings[index]
  if not m then return false end
  m.enabled = not m.enabled
  if not m.enabled then
    self:clear_mapping_runtime(m)
  end
  self.dirty = true
  self.on_change("mapping_toggled")
  return true
end

function Router:build_feedback_name(rule)
  if not rule then return "Feedback" end
  local src_s = self:format_target(rule.source)
  local primary = (rule.dests and rule.dests[1]) or rule.dest
  local dst_s = self.mc.format_source_compact(primary)
  local base = src_s .. ">" .. dst_s
  if rule.dests and #rule.dests > 1 then
    return base .. " +" .. (#rule.dests - 1)
  end
  return base
end

function Router:add_feedback_rule(spec)
  local id = self.next_feedback_id
  self.next_feedback_id = self.next_feedback_id + 1
  local rule = clone_feedback_rule(spec, id, self.dt2)
  if not spec.name or spec.name == "" then
    rule.name = self:build_feedback_name(rule)
  end
  self.feedback_rules[#self.feedback_rules + 1] = rule
  self.dirty = true
  self.on_change("feedback_added")
  return rule
end

function Router:clone_feedback_copy(rule)
  if not rule then return nil end
  return clone_feedback_rule(rule, rule.id, self.dt2)
end

function Router:replace_feedback_rule(index, spec)
  local existing = self.feedback_rules[index]
  if not existing or not spec then return nil end
  self:clear_feedback_runtime(existing)
  local rule = clone_feedback_rule(spec, existing.id, self.dt2)
  if not spec.name or spec.name == "" then
    rule.name = self:build_feedback_name(rule)
  end
  self.feedback_rules[index] = rule
  self.dirty = true
  self.on_change("feedback_updated")
  return rule
end

function Router:delete_feedback_rule(index)
  local rule = self.feedback_rules[index]
  if not rule then return false end
  self:stop_learn()
  self:clear_feedback_runtime(rule)
  table.remove(self.feedback_rules, index)
  self.dirty = true
  self.on_change("feedback_deleted")
  return true
end

function Router:toggle_feedback_rule(index)
  local rule = self.feedback_rules[index]
  if not rule then return false end
  rule.enabled = not rule.enabled
  self.dirty = true
  self.on_change("feedback_toggled")
  return true
end

function Router:load_profile_data(data)
  self:stop_learn()
  self.mappings = {}
  self.feedback_rules = {}
  self.snapshots = {}
  self.snap_exclude = {}
  self.pickup_state = {}
  self.scale_state = {}
  self.rel_base = {}
  self.touch_gate_held = {}
  self.gate_deadlines = {}
  self.enc_accum = {}
  self.button_held = {}
  self.momentary_prev = {}
  self.meta_prev = {}
  self.attractor_state = {}
  self.last_ctrl_norm = {}
  self.feedback_lit_notes = {}
  self.feedback_activity = {}
  self.mru_slots = {}
  self.mru_times = {}
  self.mru_seq = {}
  self.mru_source_norm = {}
  local max_id = 0

  for _, raw in ipairs((data and data.mappings) or {}) do
    if raw.source and raw.targets and #raw.targets > 0 then
      local valid_targets = {}
      for _, t in ipairs(raw.targets) do
        if t.parameter_id == nil or self.dt2.BY_ID[t.parameter_id] or meta_engine.BY_ID[t.parameter_id] then
          valid_targets[#valid_targets + 1] = clone_target(t, self.dt2)
        end
      end
      if #valid_targets > 0 then
        local m = clone_mapping({
          id = raw.id or (max_id + 1),
          name = raw.name,
          enabled = raw.enabled,
          snap_include = raw.snap_include,
          source = raw.source,
          targets = valid_targets,
        }, nil, self.dt2)
        if not m.name or m.name == "" then
          m.name = self:build_mapping_name(m.targets)
        end
        if m.id > max_id then max_id = m.id end
        self.mappings[#self.mappings + 1] = m
      end
    end
  end
  self.next_mapping_id = max_id + 1

  local max_fb_id = 0
  for _, raw_fb in ipairs((data and data.feedback_rules) or {}) do
      local has_dest = (raw_fb.dest ~= nil) or (type(raw_fb.dests) == "table" and #raw_fb.dests > 0)
      local valid_src = raw_fb.source and (self.dt2.BY_ID[raw_fb.source.parameter_id] or meta_engine.SYS_BY_ID[raw_fb.source.parameter_id])
      if valid_src and has_dest then
        local r = clone_feedback_rule({
          id = raw_fb.id or (max_fb_id + 1),
          name = raw_fb.name,
          enabled = raw_fb.enabled,
          source = raw_fb.source,
          dest = raw_fb.dest,
          dests = raw_fb.dests,
          fb_mode = raw_fb.fb_mode,
          min = raw_fb.min,
          max = raw_fb.max,
          out_val = raw_fb.out_val,
          threshold = raw_fb.threshold,
          invert = raw_fb.invert,
        }, nil, self.dt2)
        if not r.name or r.name == "" then
          r.name = self:build_feedback_name(r)
        end
        if r.id > max_fb_id then max_fb_id = r.id end
        self.feedback_rules[#self.feedback_rules + 1] = r
      end
    end
    self.next_feedback_id = max_fb_id + 1

  if data and type(data.snapshots) == "table" then
    for idx, raw_snap in pairs(data.snapshots) do
      local si = tonumber(idx)
      if si and type(raw_snap) == "table" and type(raw_snap.values) == "table" then
        local vals, tgts, cnt = {}, {}, 0
        for k, v in pairs(raw_snap.values) do
          vals[k] = tonumber(v) or 0
          cnt = cnt + 1
        end
        if type(raw_snap.targets) == "table" then
          for k, t in pairs(raw_snap.targets) do
            if self.dt2.BY_ID[t.parameter_id] then
              tgts[k] = clone_target(t)
            end
          end
        end
        self.snapshots[si] = { values = vals, targets = tgts, count = cnt, ts = raw_snap.ts or 0 }
      end
    end
  end

  if data and type(data.snap_exclude) == "table" then
    for k, v in pairs(data.snap_exclude) do
      if type(k) == "string" and v == true then
        self.snap_exclude[k] = true
      end
    end
  end

  self.dirty = false
  self:reset_morph()
  self:resolve_port_bindings()
  self:refresh_all_feedback()
  self.on_change("profile_loaded")
end

-- Rebinds controller port indices by saved device name when USB enumeration order changes.
function Router:resolve_port_bindings()
  if not self.port_name then return false end
  local by_name = {}
  for p = 1, 16 do
    if p ~= self.config.dt2_port then
      local name = self.port_name(p)
      if name and name ~= "" and name ~= "none" and not by_name[name] then
        by_name[name] = p
      end
    end
  end
  local changed = false
  for _, m in ipairs(self.mappings or {}) do
    local s = m.source
    if s and s.port_name and by_name[s.port_name] and s.port ~= by_name[s.port_name] then
      s.port = by_name[s.port_name]
      changed = true
    end
  end
  for _, rule in ipairs(self.feedback_rules or {}) do
    for _, d in ipairs(rule.dests or {}) do
      if d.port_name and by_name[d.port_name] and d.port ~= by_name[d.port_name] then
        d.port = by_name[d.port_name]
        changed = true
      end
    end
    if rule.dest and rule.dest.port_name and by_name[rule.dest.port_name] then
      rule.dest.port = by_name[rule.dest.port_name]
    end
  end
  return changed
end

function Router:validate_profile_data(data)
  return profile_validator.validate(data, {
    dt2_params = self.dt2,
    midi_core = self.mc,
    meta_engine = meta_engine,
    max_snap_params = M.MAX_SNAP_PARAMS,
  })
end

function Router:export_profile_data()
  local out = { schema = 2, mappings = {}, feedback_rules = {}, snapshots = {} }
  for i, m in ipairs(self.mappings) do
    out.mappings[i] = clone_mapping(m)
  end
  for i, r in ipairs(self.feedback_rules) do
    out.feedback_rules[i] = clone_feedback_rule(r)
  end
  for si, snap in pairs(self.snapshots or {}) do
    if type(si) == "number" and si >= 1 then
      local vals, tgts = {}, {}
      for k, v in pairs(snap.values or {}) do vals[k] = v end
      for k, t in pairs(snap.targets or {}) do tgts[k] = clone_target(t) end
      out.snapshots[si] = { values = vals, targets = tgts, count = snap.count or 0, ts = snap.ts or 0 }
    end
  end
  if self.snap_exclude and next(self.snap_exclude) ~= nil then
    local excl = {}
    for k, v in pairs(self.snap_exclude) do
      if v == true then excl[k] = true end
    end
    out.snap_exclude = excl
  end
  return out
end

function Router:apply_config(cfg)
  if not cfg then return end
  for k, v in pairs(cfg) do
    if k == "track_channels" and type(v) == "table" then
      local tc = default_track_channels()
      for t = 1, 16 do
        local ch = tonumber(v[t])
        if ch and ch >= 0 and ch <= 16 then
          tc[t] = math.floor(ch)
        end
      end
      self.config.track_channels = tc
    elseif k == "dt2_port" or k == "sync_slot" then
      -- Ignore stale saved port indices or legacy manual sync_slot (DT2 reports active slot via 0x54/0x58/0x5A).
    elseif k == "active_profile" or self.config[k] ~= nil then
      self.config[k] = v
    end
  end
  self:ensure_dt2_port()
  self:broadcast_sys_feedback("sys.armed")
end

function Router:export_config()
  local out = {}
  for k, v in pairs(self.config) do
    if k == "track_channels" and type(v) == "table" then
      local tc = {}
      for t = 1, 16 do tc[t] = v[t] end
      out.track_channels = tc
    else
      out[k] = v
    end
  end
  if self.snap_exclude and next(self.snap_exclude) ~= nil then
    local excl = {}
    for k, v in pairs(self.snap_exclude) do
      if v == true then excl[k] = true end
    end
    out.snap_exclude = excl
  end
  return out
end

function Router:is_echo(port_id, bytes)
  return feedback_engine.is_echo(self, port_id, bytes)
end

function Router:record_echo(port_id, bytes)
  feedback_engine.record_echo(self, port_id, bytes)
end

function Router:disarm_pickups_for(key, except_pkey)
  mode_engine.disarm_pickups_for(self, key, except_pkey)
end

function Router:send_feedback_rule(rule, value, origin_source)
  return feedback_engine.send_rule(self, rule, value, origin_source)
end

function Router:refresh_all_feedback()
  return feedback_engine.refresh_all(self)
end

function Router:broadcast_feedback(key, value, origin_source)
  feedback_engine.broadcast(self, key, value, origin_source)
end

function Router:broadcast_sys_feedback(state_id)
  feedback_engine.broadcast_sys(self, state_id)
end

function Router:set_param_state(key, value, propagate_feedback)
  local v = self.mc.clamp(self.mc.round(value), 0, 127)
  if self.param_state[key] == v then return end
  self.param_state[key] = v
  self:disarm_pickups_for(key)
  if propagate_feedback then
    self:broadcast_feedback(key, v, nil)
  end
end

function Router:is_target_track_syncing(target)
  local syncing = tonumber(self.active_track_syncing)
  if not syncing or not target or not target.parameter_id then return false end
  local param = self.dt2.BY_ID[target.parameter_id]
  if param and param.is_fx then return false end
  if target.track == "current" or target.track == "auto" then return true end
  return tonumber(target.track) == syncing
end

function Router:send_target(target, value, origin_source, owner_pkey)
  if self:is_target_track_syncing(target) then return nil end
  local channel, param = self:resolve_target_channel(target)
  if not channel or not param then return nil end
  local v = self.dt2.clamp_value(param, self.mc.round(value))
  if not self.config.armed then
    return v, param
  end
  local key = self:state_key(target)
  local prev = self.param_state[key]
  self.param_state[key] = v
  self:disarm_pickups_for(key, owner_pkey)
  self.send_midi(self.config.dt2_port, self.mc.cc_message(channel, param.cc, v))
  if prev ~= v then
    self:broadcast_feedback(key, v, origin_source)
  end
  return v, param
end

function Router:route_mapping(mapping, event)
  if mapping and mapping.id and mapping.id > 0 and event then
    local is_rel = mapping.source and mapping.source.enc_fmt ~= nil
    if not is_rel then
      if event.type == "note_off" then
        self.mru_source_norm[mapping.id] = 0
      elseif event.normalized ~= nil then
        self.mru_source_norm[mapping.id] = event.normalized
      end
    end
  end
  mode_engine.route_mapping(self, mapping, event)
end

function Router:start_learn(on_capture, opts)
  self.learn.active = true
  self.learn.keep_active = false
  self.learn.detect_relative = (opts and opts.detect_relative == true)
  self.learn.gate_learn = (opts and opts.gate_learn == true)
  self.learn.on_capture = on_capture
  self.learn.on_dt2 = nil
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.learn.probe_event = nil
  self.learn.probe_deadline = nil
  self.last_dt2_raw_event = nil
  self.on_change("learn_started")
end

function Router:start_dt2_learn(on_dt2)
  self.learn.active = true
  self.learn.keep_active = false
  self.learn.on_capture = nil
  self.learn.on_dt2 = on_dt2
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.last_dt2_raw_event = nil
  self.on_change("learn_started")
end

function Router:start_two_way_learn(opts)
  opts = opts or {}
  self.learn.active = true
  self.learn.keep_active = true
  self.learn.on_capture = opts.on_ctrl
  self.learn.on_dt2 = opts.on_dt2
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.last_dt2_raw_event = nil
  self.on_change("learn_started")
end

function Router:stop_learn()
  self.learn.active = false
  self.learn.keep_active = false
  self.learn.detect_relative = false
  self.learn.on_capture = nil
  self.learn.on_dt2 = nil
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.learn.probe_event = nil
  self.learn.probe_deadline = nil
  self.on_change("learn_stopped")
end

function Router:finish_learn_probe(enc_fmt)
  local l = self.learn
  if not l.active or not l.probe_event then return false end
  local evt = l.probe_event
  evt.enc_fmt = enc_fmt
  local cb = l.on_capture
  l.active = false
  l.detect_relative = false
  l.on_capture = nil
  l.probe_event = nil
  l.probe_deadline = nil
  l.rel_samples = {}
  l.rel_suggestion = enc_fmt
  if cb then cb(evt) end
  self.on_change("learn_captured")
  return true
end

function Router:set_audition(target, mode, source)
  self.learn.audition_target = target
  self.learn.audition_mode = mode or "absolute"
  if source ~= nil then
    self.learn.audition_source = source
  end
end

function Router:get_sysex_stream_spec(family, dump_type, slot)
  return dt2_sync.get_sysex_stream_spec(self, family, dump_type, slot)
end

function Router:handle_dt2_sysex(frame)
  dt2_sync.handle_sysex(self, frame)
end

function Router:is_sysex_rx_active()
  return self.sysex_parser ~= nil and self.sysex_parser:is_active()
end

function Router:handle_dt2_midi(bytes)
  if not bytes or #bytes == 0 then return end
  -- SysEx framing (can span multiple packets or arrive alongside leading realtime bytes)
  local has_syx_start = false
  if self.sysex_parser.buffer == nil then
    for i = 1, #bytes do
      local b = bytes[i]
      if b == 0xF0 then
        has_syx_start = true
        break
      elseif b < 0xF8 then
        break
      end
    end
  end
  local in_sysex = has_syx_start or (self.sysex_parser.buffer ~= nil)
  if in_sysex then
    dt2_sync.on_sysex_rx_activity(self, #bytes)
    local frames, leftover = self.sysex_parser:push(bytes)
    for _, frame in ipairs(frames) do
      self:handle_dt2_sysex(frame)
    end
    if not leftover or #leftover == 0 then
      return
    end
    bytes = leftover
  end

  local event = self:get_decoder(self.config.dt2_port):decode(bytes)
  if not event or event.type == "realtime" or event.type == "other" then return end

  self.last_dt2_midi_at = self.now_ms()

  if event.type ~= "noteoff" then
    self.last_dt2_raw_event = {
      port = self.config.dt2_port,
      type = event.type,
      channel = event.channel,
      number = event.number,
      value = event.value,
      timestamp_ms = self.now_ms(),
    }
    if self.learn.active then
      self.on_change("dt2_during_learn")
    end
  end

  if event.type == "program" and self.config.sync_on_pc then
    self.last_sync_slot = event.value
    self.pending_pc_sync_at = self.now_ms() + PC_SYNC_DEBOUNCE_MS
    return
  end

  if event.type == "cc" or event.type == "nrpn" then
    local val7 = event.type == "nrpn" and ((event.value >> 7) & 0x7F) or event.value
    local fx_map = event.type == "nrpn" and self.dt2.BY_FX_NRPN or self.dt2.BY_FX_CC
    local trk_map = event.type == "nrpn" and self.dt2.BY_TRACK_NRPN or self.dt2.BY_TRACK_CC
    local learned_target = nil

    if self.config.fx_channel and event.channel == self.config.fx_channel then
      local fx_list = fx_map[event.number]
      if fx_list then
        for _, param in ipairs(fx_list) do
          local norm_val = (param.kind == "toggle") and (val7 > 0 and 1 or 0) or self.dt2.clamp_value(param, val7)
          self:set_param_state("FX:" .. param.id, norm_val, true)
        end
        if fx_list[1] then
          learned_target = { track = "fx", parameter_id = fx_list[1].id, param = fx_list[1], value = val7 }
        end
      end
    end

    local trk_list = trk_map[event.number]
    if trk_list then
      local mapped_tracks = self:tracks_for_channel(event.channel)
      for _, t in ipairs(mapped_tracks) do
        for _, param in ipairs(trk_list) do
          local norm_val = (param.kind == "toggle") and (val7 > 0 and 1 or 0) or self.dt2.clamp_value(param, val7)
          self:set_param_state(tostring(t) .. ":" .. param.id, norm_val, true)
        end
      end
      if not learned_target and #mapped_tracks > 0 and trk_list[1] then
        learned_target = { track = mapped_tracks[1], parameter_id = trk_list[1].id, param = trk_list[1], value = val7 }
      end
    end

    if self.config.auto_channel and event.channel == self.config.auto_channel and trk_list then
      local at = tonumber(self.active_track)
      for _, param in ipairs(trk_list) do
        local norm_val = (param.kind == "toggle") and (val7 > 0 and 1 or 0) or self.dt2.clamp_value(param, val7)
        self:set_param_state("AUTO:" .. param.id, norm_val, true)
        if at and at >= 1 and at <= 16 then
          self:set_param_state(tostring(at) .. ":" .. param.id, norm_val, true)
        end
      end
      if not learned_target and trk_list[1] then
        learned_target = { track = "auto", parameter_id = trk_list[1].id, param = trk_list[1], value = val7 }
      end
    end

    if self.learn.active and self.learn.on_dt2 and learned_target then
      local cb = self.learn.on_dt2
      if not self.learn.keep_active then
        self.learn.active = false
        self.learn.on_dt2 = nil
      end
      cb(learned_target)
      self.on_change("learn_captured")
    end
    self.on_change("dt2_cc")
  end
end

local function should_passthrough(mode, event_type)
  if mode == "all" then return true end
  if mode == "notes" then
    return event_type == "note"
      or event_type == "noteoff"
      or event_type == "pitchbend"
      or event_type == "channel-pressure"
      or event_type == "poly-pressure"
  end
  return false
end

function Router:has_nrpn_mapping(port_id)
  for _, m in ipairs(self.mappings) do
    if m.enabled and m.source.type == "nrpn"
      and (m.source.port == nil or tonumber(m.source.port) == tonumber(port_id)) then
      return true
    end
  end
  return false
end

function Router:find_mappings_by_source(source)
  local hits = {}
  if not source then return hits end
  for idx, m in ipairs(self.mappings) do
    if tonumber(m.source.port) == tonumber(source.port)
      and m.source.type == source.type
      and tonumber(m.source.channel) == tonumber(source.channel)
      and tonumber(m.source.number) == tonumber(source.number) then
      hits[#hits + 1] = idx
    end
  end
  return hits
end

function Router:list_connected_controllers()
  local list = {}
  for p = 1, 16 do
    if p ~= self.config.dt2_port then
      local name = self.port_name(p)
      if name and name ~= "none" and name ~= "" then
        list[#list + 1] = { port = p, name = name }
      end
    end
  end
  return list
end

-- Processes an incoming MIDI packet from \`port_id\`.
-- Returns true if the message was consumed by greipr (useful for mod .event chaining).
function Router:on_midi(port_id, bytes)
  if not bytes or #bytes == 0 then return false end
  if #bytes == 1 and bytes[1] >= 0xF8 then
    -- Single realtime byte (clock / active sensing): ignore without lighting up UI.
    return false
  end

  if bytes[1] < 0xF8 then
    self.port_activity[port_id] = self.now_ms()
  end

  if port_id == self.config.dt2_port then
    self:handle_dt2_midi(bytes)
    return false
  end
  if bytes[1] >= 0xF8 then
    return false
  end

  if self:is_echo(port_id, bytes) then
    return true
  end

  local event = self:get_decoder(port_id):decode(bytes)
  if event == nil then
    -- Incomplete NRPN prefix (CC 99 / CC 98): forward raw when passthrough=all and no NRPN learn/mapping uses it
    if not self.learn.active and not self:has_nrpn_mapping(port_id)
      and self.config.armed and self.config.passthrough == "all" then
      self.send_midi(self.config.dt2_port, bytes)
    end
    return false
  end
  if event.type == "other" then
    return false
  end

  if event.type ~= "noteoff" then
    self.last_raw_event = {
      port = port_id,
      type = event.type,
      channel = event.channel,
      number = event.number,
      value = event.value,
      normalized = event.normalized,
    }
  end

  -- Active MIDI Learn capture
  if self.learn.active and event.type ~= "noteoff" and self.learn.on_capture then
    local captured = {
      port = port_id,
      type = event.type,
      channel = event.channel,
      number = event.number,
      value = event.value,
      normalized = event.normalized,
    }
    if not self.learn.keep_active then
      if self.learn.detect_relative then
        local pe = self.learn.probe_event
        local same_cc = pe and event.type == "cc" and pe.type == "cc"
          and pe.port == port_id and pe.channel == event.channel and pe.number == event.number
        if (not self.learn.gate_learn) and pe and (not same_cc) and pe.port == port_id and pe.channel == event.channel then
          -- Detect paired Touchstrip (Gate + Position CC) arriving together on the same port/channel
          local gate_evt, pos_evt
          if event.type == "cc" and (pe.type ~= "cc" or pe.value == 127 or pe.value == 0) then
            gate_evt, pos_evt = pe, captured
          elseif pe.type == "cc" and event.type ~= "cc" then
            gate_evt, pos_evt = captured, pe
          end
          if gate_evt and pos_evt and gate_evt.type ~= "nrpn" then
            pos_evt.type = "cc"
            pos_evt.enc_fmt = nil
            pos_evt.gate_type = gate_evt.type
            pos_evt.gate_channel = gate_evt.channel
            pos_evt.gate_number = gate_evt.number
            self.learn.probe_event = pos_evt
            self:finish_learn_probe(nil)
            return true
          end
        end
        if event.type == "cc" then
          if not pe or not same_cc then
            if self.mc.is_relative_candidate(event.value) then
              self.learn.probe_event = captured
              self.learn.rel_samples = { event.value }
              self.learn.probe_deadline = self.now_ms() + LEARN_REL_PROBE_MS
              self.on_change("learn_probing")
              return true
            end
          else
            local s = self.learn.rel_samples
            s[#s + 1] = event.value
            self.learn.probe_deadline = self.now_ms() + LEARN_REL_PROBE_MS
            local sug = self.mc.suggest_relative_mode(s)
            if sug then
              self:finish_learn_probe(sug)
              return true
            elseif #s >= 4 or not self.mc.is_relative_candidate(event.value) then
              self:finish_learn_probe(nil)
              return true
            end
            return true
          end
        end
      end
      self.learn.active = false
      self.learn.detect_relative = false
      self.learn.probe_event = nil
      self.learn.probe_deadline = nil
      local cb = self.learn.on_capture
      self.learn.on_capture = nil
      self.learn.rel_samples = event.type == "cc" and { event.value } or {}
      self.learn.rel_suggestion = nil
      if cb then cb(captured) end
    else
      if event.type == "cc" then
        local s = self.learn.rel_samples
        s[#s + 1] = event.value
        if #s > 6 then table.remove(s, 1) end
        self.learn.rel_suggestion = self.mc.suggest_relative_mode(s)
      end
      self.learn.on_capture(captured)
      if self.learn.audition_target and self.learn.audition_source
        and self.mc.matches_source(port_id, event, self.learn.audition_source) then
        local temp_mapping = {
          id = -1,
          enabled = true,
          feedback = false,
          source = {
            port = port_id,
            type = event.type,
            channel = event.channel,
            number = event.number,
            mode = self.learn.audition_mode or "absolute",
          },
          targets = { self.learn.audition_target },
        }
        self:route_mapping(temp_mapping, event)
      end
    end
    self.on_change("learn_captured")
    return true
  end

  -- Live audition while picking target in Quick Learn (filtered strictly to learned source)
  if self.learn.audition_target and event.type ~= "noteoff" then
    if not self.learn.audition_source or self.mc.matches_source(port_id, event, self.learn.audition_source) then
      if event.type == "cc" then
        local samples = self.learn.rel_samples
        samples[#samples + 1] = event.value
        if #samples > 6 then table.remove(samples, 1) end
        self.learn.rel_suggestion = self.mc.suggest_relative_mode(samples)
      end
      local temp_mapping = {
        id = -1,
        enabled = true,
        feedback = false,
        source = {
          port = port_id,
          type = event.type,
          channel = event.channel,
          number = event.number,
          mode = self.learn.audition_mode or "absolute",
        },
        targets = { self.learn.audition_target },
      }
      self:route_mapping(temp_mapping, event)
      self.on_change("audition")
      return true
    end
  end

  -- Match configured mappings
  local matched = false
  local last_matched_idx = nil
  for idx, m in ipairs(self.mappings) do
    if m.enabled and self.mc.matches_source(port_id, event, m.source) then
      matched = true
      last_matched_idx = idx
      event.port = port_id
      self:route_mapping(m, event)
    end
  end

  if matched then
    self.last_routed_mapping_idx = last_matched_idx
    self.last_routed_event = event
    self.last_routed_seq = (self.last_routed_seq or 0) + 1
    if self.last_activity and last_matched_idx then
      self.last_activity.mapping_index = last_matched_idx
    end
    self.on_change("routed")
    return true
  end

  -- Unmapped message passthrough to Digitakt II
  if self.config.armed and should_passthrough(self.config.passthrough, event.type) then
    self.send_midi(self.config.dt2_port, bytes)
    return false
  end

  return false
end

function Router:take_msg_id() return dt2_sync.take_msg_id(self) end
function Router:send_api_request(api_id, retries, cb) return dt2_sync.send_api_request(self, api_id, retries, cb) end
function Router:request_identify() dt2_sync.request_identify(self) end
function Router:collect_sync_targets() return dt2_sync.collect_sync_targets(self) end
function Router:dispatch_pending_sync(now) dt2_sync.dispatch_pending_sync(self, now) end
function Router:retry_pending_sync(now) return dt2_sync.retry_pending_sync(self, now) end
function Router:tick_attractors() return mode_engine.tick_attractors(self) end
function Router:fail_pending_sync(now, msg, flash_ms, ev) dt2_sync.fail_pending_sync(self, now, msg, flash_ms, ev) end
function Router:check_timeouts() dt2_sync.check_timeouts(self) end

function Router:needs_snapshot_sync()
  local rf = self.config.rel_fallback
  for _, m in ipairs(self.mappings) do
    if m.enabled then
      local is_rel_src = self.mc.is_relative_src(m.source)
      local targets = m.targets or {}
      local all_meta = (#targets > 0)
      for _, t in ipairs(targets) do
        if not meta_engine.is_meta_target(t) then
          all_meta = false
          if mode_engine.mode_needs_sync(self.mc, t.mode or m.source.mode, rf, is_rel_src, t) then return true end
        end
      end
      if not all_meta and mode_engine.mode_needs_sync(self.mc, m.source.mode, rf, is_rel_src) then
        return true
      end
    end
  end
  return false
end

function Router:apply_dt2_settings_frame(frame) return dt2_sync.apply_settings_frame(self, frame) end
function Router:get_dt2_diagnostics() return dt2_sync.get_diagnostics(self) end
function Router:request_settings(opts) return dt2_sync.request_settings(self, opts) end
function Router:maybe_startup_sync(opts) return dt2_sync.maybe_startup_sync(self, opts) end
function Router:run_startup_check() return dt2_sync.run_startup_check(self) end
function Router:request_snapshot(slot, opts) dt2_sync.request_snapshot(self, slot, opts) end
function Router:sync_targets(targets, opts) return dt2_sync.sync_target_list(self, targets, opts) end

local function is_dt_name(name)
  return type(name) == "string" and string.find(string.lower(name), "digitakt", 1, true) ~= nil
end

function Router:auto_detect_dt2_port()
  for p = 1, 16 do
    if is_dt_name(self.port_name(p)) then
      self.config.dt2_port = p
      return p
    end
  end
  if self.find_dt2_port then
    local fallback = self.find_dt2_port()
    if fallback then
      self.config.dt2_port = fallback
      return fallback
    end
  end
  return nil
end

function Router:is_dt2_connected()
  local cur = self.config.dt2_port
  if cur and is_dt_name(self.port_name(cur)) then
    return true, cur
  end
  local detected = self:auto_detect_dt2_port()
  if detected then
    return true, detected
  end
  return false, nil
end

function Router:ensure_dt2_port()
  local cur = self.config.dt2_port
  if cur and cur <= 16 and is_dt_name(self.port_name(cur)) then
    self.boot_no_dt2 = false
    self:resolve_port_bindings()
    return cur
  end
  local detected = self:auto_detect_dt2_port()
  if detected then
    self.boot_no_dt2 = false
    self:resolve_port_bindings()
    return detected
  end
  self.config.dt2_port = self.config.dt2_port or 1
  self:resolve_port_bindings()
  return self.config.dt2_port
end

return M
`,cp=`-- Web / PWA Runtime Adapter for Greipr (runs inside Lua 5.4 WASM via wasmoon).
-- Bridges the unmodified norns core (\`lib/*.lua\`) to JavaScript via deterministic JSON
-- snapshots/commands and zero-allocation fast paths for MIDI TX/RX.

local dt2_params = require("lib.dt2_params")
local midi_core = require("lib.midi_core")
local sysex = require("lib.sysex")
local router_mod = require("lib.router")
local meta_engine = require("lib.meta_engine")
local storage = require("lib.storage")

local M = {}

-- =============================================================================
-- Minimal deterministic JSON encoder / decoder (handles arrays vs objects cleanly)
-- =============================================================================

local ESC_MAP = {
  ["\\\\"] = "\\\\\\\\",
  ['"'] = '\\\\"',
  ["\\b"] = "\\\\b",
  ["\\f"] = "\\\\f",
  ["\\n"] = "\\\\n",
  ["\\r"] = "\\\\r",
  ["\\t"] = "\\\\t",
}

local function encode_str(s)
  return '"' .. string.gsub(s, '[\\\\"%z\\1-\\31]', function(c)
    return ESC_MAP[c] or string.format("\\\\u%04x", string.byte(c))
  end) .. '"'
end

local function is_seq_array(t)
  if getmetatable(t) and getmetatable(t).__jsontype == "array" then
    return true
  end
  if getmetatable(t) and getmetatable(t).__jsontype == "object" then
    return false
  end
  local max_i = 0
  local count = 0
  for k in pairs(t) do
    if type(k) == "number" and k >= 1 and k % 1 == 0 then
      if k > max_i then max_i = k end
      count = count + 1
    else
      return false
    end
  end
  return count > 0 and max_i == count
end

local ARRAY_MT = { __jsontype = "array" }
local OBJECT_MT = { __jsontype = "object" }

local function as_array(t)
  return setmetatable(t or {}, ARRAY_MT)
end

local function as_object(t)
  return setmetatable(t or {}, OBJECT_MT)
end

local function encode_json(v)
  local tv = type(v)
  if v == nil then
    return "null"
  elseif tv == "boolean" then
    return v and "true" or "false"
  elseif tv == "number" then
    if v ~= v or v == math.huge or v == -math.huge then
      return "null"
    end
    if math.type and math.type(v) == "integer" then
      return tostring(v)
    end
    return string.format("%.10g", v)
  elseif tv == "string" then
    return encode_str(v)
  elseif tv == "table" then
    if is_seq_array(v) then
      local parts = {}
      for i = 1, #v do
        parts[i] = encode_json(v[i])
      end
      return "[" .. table.concat(parts, ",") .. "]"
    else
      local parts = {}
      for k, val in pairs(v) do
        if val ~= nil and (type(k) == "string" or type(k) == "number") then
          parts[#parts + 1] = encode_str(tostring(k)) .. ":" .. encode_json(val)
        end
      end
      return "{" .. table.concat(parts, ",") .. "}"
    end
  end
  return "null"
end

-- Simple RFC 8259 JSON decoder
local function decode_json(str)
  if type(str) ~= "string" then return nil end
  local pos = 1
  local len = #str

  local function skip_ws()
    while pos <= len do
      local b = string.byte(str, pos)
      if b == 32 or b == 9 or b == 10 or b == 13 then
        pos = pos + 1
      else
        break
      end
    end
  end

  local parse_value

  local function parse_string()
    pos = pos + 1 -- skip opening "
    local out = {}
    while pos <= len do
      local c = string.sub(str, pos, pos)
      if c == '"' then
        pos = pos + 1
        return table.concat(out)
      elseif c == "\\\\" then
        pos = pos + 1
        local esc = string.sub(str, pos, pos)
        if esc == '"' or esc == "\\\\" or esc == "/" then
          out[#out + 1] = esc
        elseif esc == "b" then
          out[#out + 1] = "\\b"
        elseif esc == "f" then
          out[#out + 1] = "\\f"
        elseif esc == "n" then
          out[#out + 1] = "\\n"
        elseif esc == "r" then
          out[#out + 1] = "\\r"
        elseif esc == "t" then
          out[#out + 1] = "\\t"
        elseif esc == "u" then
          local hex = string.sub(str, pos + 1, pos + 4)
          local code = tonumber(hex, 16) or 32
          pos = pos + 4
          if utf8 and utf8.char then
            out[#out + 1] = utf8.char(code)
          elseif code < 128 then
            out[#out + 1] = string.char(code)
          else
            out[#out + 1] = "?"
          end
        end
        pos = pos + 1
      else
        out[#out + 1] = c
        pos = pos + 1
      end
    end
    return table.concat(out)
  end

  local function parse_number()
    local start = pos
    local s = string.match(str, "^-?%d+%.?%d*[eE]?[+-]?%d*", start)
    pos = start + #s
    return tonumber(s)
  end

  local function parse_array()
    pos = pos + 1 -- skip [
    local arr = {}
    skip_ws()
    if string.sub(str, pos, pos) == "]" then
      pos = pos + 1
      return arr
    end
    while pos <= len do
      skip_ws()
      arr[#arr + 1] = parse_value()
      skip_ws()
      local c = string.sub(str, pos, pos)
      if c == "," then
        pos = pos + 1
      elseif c == "]" then
        pos = pos + 1
        return arr
      else
        break
      end
    end
    return arr
  end

  local function parse_object()
    pos = pos + 1 -- skip {
    local obj = {}
    skip_ws()
    if string.sub(str, pos, pos) == "}" then
      pos = pos + 1
      return obj
    end
    while pos <= len do
      skip_ws()
      if string.sub(str, pos, pos) ~= '"' then break end
      local key = parse_string()
      skip_ws()
      if string.sub(str, pos, pos) == ":" then pos = pos + 1 end
      skip_ws()
      local val = parse_value()
      obj[key] = val
      skip_ws()
      local c = string.sub(str, pos, pos)
      if c == "," then
        pos = pos + 1
      elseif c == "}" then
        pos = pos + 1
        return obj
      else
        break
      end
    end
    return obj
  end

  parse_value = function()
    skip_ws()
    local c = string.sub(str, pos, pos)
    if c == '"' then
      return parse_string()
    elseif c == "{" then
      return parse_object()
    elseif c == "[" then
      return parse_array()
    elseif c == "t" and string.sub(str, pos, pos + 3) == "true" then
      pos = pos + 4
      return true
    elseif c == "f" and string.sub(str, pos, pos + 4) == "false" then
      pos = pos + 5
      return false
    elseif c == "n" and string.sub(str, pos, pos + 3) == "null" then
      pos = pos + 4
      return nil
    else
      return parse_number()
    end
  end

  return parse_value()
end

-- Normalize JSON-decoded profile data (string snapshot keys "1".."4" -> numeric 1..4)
local function normalize_profile_from_json(data)
  if type(data) ~= "table" then
    return { schema = 2, mappings = {}, feedback_rules = {}, snapshots = {} }
  end
  local snaps = {}
  if type(data.snapshots) == "table" then
    for k, v in pairs(data.snapshots) do
      local nk = tonumber(k)
      if nk and nk >= 1 and type(v) == "table" then
        snaps[nk] = v
      end
    end
  end
  return {
    schema = tonumber(data.schema) or 2,
    updated_at = tonumber(data.updated_at),
    mappings = type(data.mappings) == "table" and data.mappings or {},
    feedback_rules = type(data.feedback_rules) == "table" and data.feedback_rules or {},
    snapshots = snaps,
    snap_exclude = type(data.snap_exclude) == "table" and data.snap_exclude or nil,
  }
end

-- =============================================================================
-- Runtime instance factory
-- =============================================================================

local GLIDE_RATES = {
  { beats = 0.25, label = "1/4" },
  { beats = 0.5,  label = "1/2" },
  { beats = 1,    label = "1b" },
  { beats = 2,    label = "2b" },
  { beats = 4,    label = "4b" },
  { beats = 8,    label = "8b" },
  { beats = 16,   label = "16b" },
}

local ENC_SCALES = {
  { scale = 0.25, label = "/4" },
  { scale = 0.5,  label = "/2" },
  { scale = 1,    label = "x1" },
  { scale = 2,    label = "x2" },
  { scale = 4,    label = "x4" },
  { scale = 12,   label = "x12" },
}

function M.create(host)
  host = host or {}
  local learn_mode = nil
  local reading_settings = false
  local last_sync_at = nil

  local function send_midi(port_id, bytes)
    if not bytes or #bytes == 0 then return end
    local n = #bytes
    if n <= 3 and host.send_midi_short then
      host.send_midi_short(port_id, bytes[1] or 0, bytes[2] or 0, bytes[3] or 0, n)
    elseif host.send_midi_hex then
      local hex = {}
      for i = 1, n do
        hex[i] = string.format("%02X", (bytes[i] or 0) & 0xFF)
      end
      host.send_midi_hex(port_id, table.concat(hex))
    end
  end

  local router = router_mod.new({
    dt2_params = dt2_params,
    midi_core = midi_core,
    sysex = sysex,
    send_midi = send_midi,
    port_name = function(port_id)
      if host.port_name then
        return host.port_name(port_id) or "none"
      end
      return "none"
    end,
    find_dt2_port = function()
      if host.find_dt2_port then
        return host.find_dt2_port()
      end
      return nil
    end,
    unassigned_devices = function()
      return {}
    end,
    now_ms = function()
      if host.now_ms then
        return host.now_ms()
      end
      return math.floor(os.clock() * 1000)
    end,
    get_bpm = function()
      if host.get_bpm then
        return host.get_bpm() or 120
      end
      return 120
    end,
    on_change = function(reason)
      if reason == "sync_ok" or reason == "sync_timeout" or reason == "sync_error" then
        reading_settings = false
        if reason == "sync_ok" then
          last_sync_at = host.now_ms and host.now_ms() or 0
        end
      elseif reason == "learn_stopped" or reason == "learn_captured" then
        if not router or not router.learn or not router.learn.active then
          learn_mode = nil
        end
      end
      if host.on_change then
        host.on_change(reason or "change")
      end
    end,
  })

  local api = { router = router }

  -- ---------------------------------------------------------------------------
  -- Fast MIDI RX
  -- ---------------------------------------------------------------------------

  function api.on_midi_short(port_id, b1, b2, b3, len)
    if len == 1 then
      return router:on_midi(port_id, { b1 })
    elseif len == 2 then
      return router:on_midi(port_id, { b1, b2 })
    else
      return router:on_midi(port_id, { b1, b2, b3 })
    end
  end

  local HEX_NIB = {}
  for i = 0, 9 do HEX_NIB[48 + i] = i end
  for i = 0, 5 do
    HEX_NIB[65 + i] = 10 + i
    HEX_NIB[97 + i] = 10 + i
  end

  function api.on_midi_hex(port_id, hex_str)
    if type(hex_str) ~= "string" then return false end
    local n = #hex_str
    if n < 2 then return false end
    local bytes = {}
    local bi = 0
    for i = 1, n - 1, 2 do
      local hi = HEX_NIB[string.byte(hex_str, i)] or 0
      local lo = HEX_NIB[string.byte(hex_str, i + 1)] or 0
      bi = bi + 1
      bytes[bi] = (hi << 4) | lo
    end
    return router:on_midi(port_id, bytes)
  end

  function api.tick()
    router:check_timeouts()
    router:tick_attractors()
    router:flush_pending_morph()
  end

  -- ---------------------------------------------------------------------------
  -- Catalog & Formatting
  -- ---------------------------------------------------------------------------

  function api.get_catalog_json()
    local sections = as_array({})
    for _, sec in ipairs(dt2_params.SECTIONS) do
      local params = as_array({})
      for _, p in ipairs(dt2_params.BY_SECTION[sec.id] or {}) do
        local pmin, pmax = dt2_params.domain(p)
        local vals = nil
        if dt2_params.is_discrete_list(p) then
          vals = as_array({})
          for i, entry in ipairs(p.values) do
            vals[i] = { short = entry.short or entry.label, label = entry.label or entry.short }
          end
        end
        local mviews = dt2_params.machine_views(p)
        local machines = nil
        if mviews then
          machines = as_array({})
          for i, mv in ipairs(mviews) do
            local mvals = nil
            if type(mv.values) == "table" and #mv.values > 0 then
              mvals = as_array({})
              for j, me in ipairs(mv.values) do
                mvals[j] = { short = me.short or me.label, label = me.label or me.short }
              end
            end
            machines[i] = {
              machine = mv.machine,
              machine_label = mv.machine_label,
              label = mv.label,
              min = mv.min,
              max = mv.max,
              values = mvals,
              display_offset = mv.display_offset or 0,
              display_style = mv.display_style,
              na = mv.na == true,
            }
          end
        end
        params[#params + 1] = {
          id = p.id,
          section = p.section,
          label = p.label,
          short = p.short,
          cc = p.cc,
          is_fx = p.is_fx == true,
          kind = p.kind or "continuous",
          min = pmin,
          max = pmax,
          display_offset = p.display_offset or 0,
          display_style = p.display_style,
          values = vals,
          machine_dependent = p.machine_dependent == true,
          machine_group = p.machine_group,
          machines = machines,
        }
      end
      sections[#sections + 1] = {
        id = sec.id,
        label = sec.label or sec.id,
        is_fx = sec.is_fx == true,
        params = params,
      }
    end

    local meta_actions = as_array({})
    for i, a in ipairs(meta_engine.ACTIONS) do
      meta_actions[i] = {
        id = a.id,
        short = a.short,
        label = a.label,
        modes = as_array(a.modes),
        default_mode = a.default_mode,
        default_arg = a.default_arg,
        default_arg2 = a.default_arg2,
        allow_in_safe = a.allow_in_safe == true,
      }
    end

    local sys_states = as_array({})
    for i, s in ipairs(meta_engine.SYS_STATES) do
      local vals = nil
      if type(s.values) == "table" and #s.values > 0 then
        vals = as_array({})
        for j, entry in ipairs(s.values) do
          vals[j] = { short = entry.short, label = entry.label }
        end
      end
      sys_states[i] = {
        id = s.id,
        short = s.short,
        label = s.label,
        kind = s.kind,
        min = s.min,
        max = s.max,
        values = vals,
      }
    end

    return encode_json({
      dt2_sections = sections,
      meta_actions = meta_actions,
      sys_states = sys_states,
      glide_rates = as_array(GLIDE_RATES),
      enc_scales = as_array(ENC_SCALES),
    })
  end

  function api.format_param_value(param_id, raw_val, machine_id)
    if raw_val == nil then return "--" end
    local sys_def = meta_engine.SYS_BY_ID[param_id]
    if sys_def then
      return dt2_params.format_label(sys_def, raw_val)
    end
    local p = dt2_params.BY_ID[param_id]
    if not p then return tostring(raw_val) end
    if machine_id and machine_id ~= "" and p.machine_specs and p.machine_specs[machine_id] then
      return dt2_params.format_label(p.machine_specs[machine_id], raw_val)
    end
    return dt2_params.format_label(p, raw_val)
  end

  -- ---------------------------------------------------------------------------
  -- Snapshot builder
  -- ---------------------------------------------------------------------------

  local function format_target_short(t)
    if meta_engine.is_meta_target(t) then
      return meta_engine.format_target(t)
    end
    local p = dt2_params.BY_ID[t.parameter_id]
    local pname = p and p.short or tostring(t.parameter_id or "?")
    local tprefix
    if t.track == "fx" then
      tprefix = "FX"
    elseif t.track == "auto" then
      tprefix = "AUT"
    elseif t.track == "current" then
      tprefix = "CUR"
    else
      tprefix = "T" .. tostring(t.track or 1)
    end
    return tprefix .. " " .. pname
  end

  local function get_target_telemetry(m, t, ti)
    local pkey = (ti == 1) and m.id or (tostring(m.id) .. ":" .. tostring(ti))
    local ps = router.pickup_state and router.pickup_state[pkey] or nil
    local waiting_pickup = false
    local anchor_norm = nil
    local raw_val = nil
    local formatted = "--"
    local norm = nil
    local bipolar = false
    local section = ""

    if t then
      if meta_engine.is_meta_target(t) then
        section = "sys"
        formatted = meta_engine.format_target(t)
        if t.parameter_id == "meta.morph" and router.morph then
          norm = router.morph.pos or 0
          formatted = string.format("%d%%", math.floor(norm * 100 + 0.5))
        elseif t.parameter_id == "meta.arm" then
          raw_val = router.config.armed and 1 or 0
          norm = raw_val
          formatted = router.config.armed and "ARM" or "SAFE"
        elseif t.parameter_id == "meta.snap_slot" then
          raw_val = router.active_snap_slot or 1
          norm = (raw_val - 1) / 3
          formatted = "S" .. tostring(raw_val)
        end
      else
        local key = router:state_key(t)
        local p = dt2_params.BY_ID[t.parameter_id]
        if key and router.param_state then
          raw_val = router.param_state[key]
        end
        if p then
          section = p.section or ""
          bipolar = (p.display_offset or 0) ~= 0
          if raw_val ~= nil then
            formatted = dt2_params.format_short(p, raw_val)
            norm = dt2_params.normalize(p, raw_val)
          end
        elseif raw_val ~= nil then
          formatted = tostring(raw_val)
          norm = raw_val / 127
        end
        if ps and t.mode == "pickup" and ps.armed == false and raw_val ~= nil then
          waiting_pickup = true
          anchor_norm = norm
          if ps.last_phys ~= nil then
            norm = ps.last_phys
          end
        end
      end
    end

    return raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm, section
  end

  local function get_mapping_telemetry(m)
    local t1 = m.targets and m.targets[1] or nil
    local gate_open = router.gate_state and router.gate_state[m.id] == true or false
    local raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm = get_target_telemetry(m, t1, 1)
    return raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm, gate_open
  end

  function api.get_snapshot_json()
    local now = router.now_ms()

    local track_channels = as_array({})
    for t = 1, 16 do
      track_channels[t] = (router.config.track_channels and router.config.track_channels[t]) or t
    end

    local cfg = {
      dt2_port = router.config.dt2_port,
      armed = router.config.armed == true,
      auto_channel = router.config.auto_channel or 10,
      fx_channel = router.config.fx_channel or 0,
      passthrough = router.config.passthrough or "notes",
      sync_on_pc = router.config.sync_on_pc == true,
      startup_sync = router.config.startup_sync or "needed",
      sync_mode = router.config.sync_mode or "smart",
      rel_fallback = router.config.rel_fallback or "center",
      active_track_poll = router.config.active_track_poll or "off",
      active_profile = router.config.active_profile,
      track_channels = track_channels,
    }

    local mappings_out = as_array({})
    local idx_by_id = {}
    for i, m in ipairs(router.mappings or {}) do
      idx_by_id[m.id] = i - 1
      local raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm, gate_open = get_mapping_telemetry(m)
      local t_labels = as_array({})
      local targets_arr = as_array({})
      for ti, t in ipairs(m.targets or {}) do
        t_labels[ti] = format_target_short(t)
        targets_arr[ti] = t
      end
      local mru_hit = (router.mru_times and router.mru_times[m.id]) or nil
      mappings_out[i] = {
        id = m.id,
        name = m.name or "",
        enabled = m.enabled ~= false,
        snap_include = m.snap_include ~= false,
        source = m.source,
        targets = targets_arr,
        source_label = midi_core.format_source(m.source),
        source_compact = midi_core.format_source_compact(m.source),
        target_labels = t_labels,
        primary_val = raw_val,
        primary_formatted = formatted,
        primary_norm = norm,
        primary_bipolar = bipolar,
        waiting_pickup = waiting_pickup,
        anchor_norm = anchor_norm,
        gate_open = gate_open,
        last_hit_ms = mru_hit,
      }
    end

    -- Build MRU-12 list (newest triggered first via router:get_recent_entries, backfilled from enabled mappings)
    local mru_out = as_array({})
    local seen_ids = {}
    local function push_mru_mapping(m, hit_ms)
      if #mru_out >= 12 or seen_ids[m.id] then return end
      seen_ids[m.id] = true
      local raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm = get_mapping_telemetry(m)
      local t1 = m.targets and m.targets[1] or nil
      local tcount = #(m.targets or {})
      local t_labels = {}
      local t_telemetry = as_array({})
      local first_section = ""
      for ti, t in ipairs(m.targets or {}) do
        t_labels[ti] = format_target_short(t)
        local _traw, tfmt, tnorm, tbip, twait, tanc, tsec = get_target_telemetry(m, t, ti)
        if ti == 1 then first_section = tsec end
        t_telemetry[ti] = {
          track = t.track,
          parameter_id = t.parameter_id,
          section = tsec,
          norm = tnorm,
          formatted_val = tfmt,
          bipolar = tbip,
          waiting_pickup = twait,
          anchor_norm = tanc,
        }
      end
      local src_norm = (router.last_ctrl_norm and router.last_ctrl_norm[m.id])
        or (router.mru_source_norm and router.mru_source_norm[m.id])
        or nil
      if src_norm == nil and m.source and m.source.enc_fmt ~= nil then
        src_norm = norm
      end
      mru_out[#mru_out + 1] = {
        mapping_id = m.id,
        mapping_index = idx_by_id[m.id] or 0,
        name = m.name or "",
        label = (t1 and format_target_short(t1)) or (m.name or ("M" .. tostring(m.id))),
        formatted_val = formatted,
        raw_val = raw_val,
        norm = norm,
        source_norm = src_norm,
        bipolar = bipolar,
        waiting_pickup = waiting_pickup,
        anchor_norm = anchor_norm,
        is_macro = tcount > 1,
        macro_count = tcount,
        target_preview = table.concat(t_labels, " + "),
        targets = t_telemetry,
        section = first_section,
        last_hit_ms = hit_ms or 0,
        source_compact = midi_core.format_source_compact(m.source),
        source = m.source,
        track = t1 and t1.track or nil,
        param_id = t1 and t1.parameter_id or nil,
      }
    end

    local recent = router:get_recent_entries(12)
    for _, entry in ipairs(recent or {}) do
      local m = entry.mapping
      if m and m.enabled ~= false then
        push_mru_mapping(m, entry.last_hit_ms)
      end
    end
    for _, m in ipairs(router.mappings or {}) do
      if m.enabled ~= false then
        push_mru_mapping(m, 0)
      end
    end

    -- Feedback rules
    local fdbk_out = as_array({})
    for i, rule in ipairs(router.feedback_rules or {}) do
      local src = rule.source or {}
      local src_val = nil
      local src_formatted = "--"
      local smin, smax = 0, 127
      local src_label = ""
      if meta_engine.is_sys_source(src) then
        local sdef = meta_engine.SYS_BY_ID[src.parameter_id]
        src_val = meta_engine.get_sys_value(router, src.parameter_id)
        if sdef then
          smin, smax = dt2_params.domain(sdef)
          src_formatted = dt2_params.format_short(sdef, src_val)
          src_label = "SYS " .. sdef.short
        end
      else
        local key = router:state_key(src)
        local p = dt2_params.BY_ID[src.parameter_id]
        if key and router.param_state then
          src_val = router.param_state[key]
        end
        if p then
          smin, smax = dt2_params.domain(p)
          src_formatted = dt2_params.format_short(p, src_val)
        end
        src_label = format_target_short(src)
      end

      local dst_labels = as_array({})
      local dests_arr = as_array({})
      for di, d in ipairs(rule.dests or {}) do
        dests_arr[di] = d
        dst_labels[di] = string.format(
          "P%s %s%d ch%d [%s]",
          tostring(d.port or "*"),
          d.type == "note" and "N" or "CC",
          tonumber(d.number) or 0,
          tonumber(d.channel) or 1,
          string.upper(string.sub(d.mode or "val", 1, 3))
        )
      end

      fdbk_out[i] = {
        id = rule.id,
        name = rule.name or "",
        enabled = rule.enabled ~= false,
        source = src,
        dests = dests_arr,
        src_label = src_label,
        src_val = src_val,
        src_formatted = src_formatted,
        src_min = smin,
        src_max = smax,
        dst_labels = dst_labels,
      }
    end

    -- Snapshots (0 = LS, 1..4 = S1..S4)
    local snaps_out = as_array({})
    for slot = 0, 4 do
      local s = router.snapshots and router.snapshots[slot] or nil
      local cnt = (s and s.count) or 0
      snaps_out[slot + 1] = {
        slot = slot,
        label = (slot == 0) and "LS" or ("S" .. tostring(slot)),
        filled = (s ~= nil and cnt > 0),
        count = cnt,
        ts = (s and s.ts) or 0,
      }
    end

    -- Diagnostics
    local diag = router:get_dt2_diagnostics() or {}
    local mcfg = router.dt2_midi_config
    local diag_out = {
      ready = diag.ready == true,
      ok = diag.ok == true,
      connected = diag.connected ~= false,
      error = diag.error,
      issues = as_array(diag.issues or {}),
      auto_channel = mcfg and mcfg.auto_channel or nil,
      fx_channel = mcfg and mcfg.fx_channel or nil,
      port_config = mcfg and mcfg.port_config or nil,
    }

    local sq = router.sync_queue
    local queue_active = sq ~= nil and (
      (sq.follow_up ~= nil and not (sq.follow_up.req and sq.follow_up.req.silent))
      or (sq.snapshot ~= nil and not (sq.snapshot.opts and sq.snapshot.opts.silent))
      or (sq.settings ~= nil and not (sq.settings.opts and sq.settings.opts.silent))
    )
    local sync_active = (router.pending_sync ~= nil and not router.pending_sync.silent)
      or queue_active
      or ((router.sync_pending_until or 0) > now)
    local sync_fsm = (router.sync_channel and router.sync_channel.fsm) or "IDLE"

    local port_activity = as_object({})
    for p, ts in pairs(router.port_activity or {}) do
      port_activity[tostring(p)] = ts
    end

    -- Collect unique DT2 destination parameters across all enabled mappings for Snapshot Scope UI
    local snap_params_map = {}
    local snap_params = as_array({})
    local excl = router.snap_exclude or {}
    for _, m in ipairs(router.mappings or {}) do
      if m.enabled ~= false then
        local m_is_watch = (m.source and m.source.type == "none") == true
        for _, t in ipairs(m.targets or {}) do
          if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
            local k = router:state_key(t)
            if k then
              local existing = snap_params_map[k]
              if not existing then
                local p = dt2_params.BY_ID[t.parameter_id]
                local raw_v = router.param_state and router.param_state[k]
                local fmt_v = p and dt2_params.format_short(p, raw_v) or (raw_v ~= nil and tostring(raw_v) or "--")
                local entry = {
                  key = k,
                  track = t.track,
                  parameter_id = t.parameter_id,
                  label = format_target_short(t),
                  section = (p and p.section) or "",
                  formatted_val = fmt_v,
                  excluded = (excl[k] == true) or (m.snap_include == false),
                  is_watch = m_is_watch,
                }
                snap_params_map[k] = entry
                snap_params[#snap_params + 1] = entry
              else
                if not m_is_watch then existing.is_watch = false end
                if m.snap_include ~= false and excl[k] ~= true then existing.excluded = false end
              end
            end
          end
        end
      end
    end

    local dt2_info = router.dt2_device_info or {}

    return encode_json({
      now_ms = now,
      config = cfg,
      dirty = router.dirty == true,
      active_track = router.active_track,
      active_snap_slot = router.active_snap_slot or 1,
      dt2_connected = router:is_dt2_connected() == true,
      dt2_device_info = {
        name = dt2_info.name or router.dt2_name,
        os = dt2_info.os or router.dt2_os,
        build = dt2_info.build or router.dt2_build,
      },
      sync = {
        active = sync_active,
        status = router.last_sync_status or "",
        fsm = sync_fsm,
        reading_settings = reading_settings,
        last_sync_at = last_sync_at,
      },
      diagnostics = diag_out,
      morph = {
        active = (router.morph and router.morph.target_slot ~= nil) == true,
        target_slot = router.morph and router.morph.target_slot or nil,
        pos = (router.morph and router.morph.pos) or 0,
      },
      learn = {
        active = router.learn and router.learn.active == true or false,
        mode = (router.learn and router.learn.active) and learn_mode or nil,
        probing = (router.learn and router.learn.probe_event ~= nil) == true,
        rel_suggestion = router.learn and router.learn.rel_suggestion or nil,
      },
      snapshots = snaps_out,
      mappings = mappings_out,
      mru = mru_out,
      feedback_rules = fdbk_out,
      port_activity = port_activity,
      last_routed_seq = router.last_routed_seq or 0,
      last_routed_mapping_id = router.last_routed_mapping_id,
      last_meta_seq = router.last_meta_seq or 0,
      last_meta_event = router.last_meta_event,
      snap_param_count = router:count_snapshot_keys(),
      max_snap_params = router_mod.MAX_SNAP_PARAMS or 24,
      snap_params = snap_params,
    })
  end

  -- ---------------------------------------------------------------------------
  -- Commands: Config, Sync, Snapshots, Morph, Live Touch
  -- ---------------------------------------------------------------------------

  function api.apply_config_json(cfg_json)
    local cfg = decode_json(cfg_json)
    if type(cfg) == "table" then
      router:apply_config(cfg)
      router:ensure_dt2_port()
      router:resolve_port_bindings()
    end
  end

  function api.export_config_json()
    return encode_json(router:export_config())
  end

  function api.set_armed(val)
    router:set_armed(val == true)
  end

  function api.set_active_snap_slot(slot)
    router:set_active_snap_slot(tonumber(slot) or 1)
  end

  function api.capture_snapshot(slot)
    local snap = router:capture_snapshot(tonumber(slot) or 1)
    return snap and snap.count or 0
  end

  function api.recall_snapshot(slot)
    return router:recall_snapshot(tonumber(slot) or 1) or 0
  end

  function api.clear_snapshot(slot)
    router:clear_snapshot(tonumber(slot) or 1)
  end

  function api.set_snap_excluded(key, excluded)
    local ok, reason = router:set_snap_excluded(key, excluded == true)
    return encode_json({ ok = ok == true, reason = reason or "" })
  end

  function api.toggle_snap_excluded(key)
    local ok, reason = router:toggle_snap_excluded(key)
    return encode_json({ ok = ok == true, reason = reason or "" })
  end

  function api.set_morph(pos, slot)
    router:set_morph(tonumber(pos) or 0, { slot = slot })
  end

  function api.reset_morph()
    router:reset_morph()
  end

  function api.panic_reset()
    router:panic_reset()
  end

  function api.request_identify()
    router:request_identify()
  end

  function api.request_settings(run_sync)
    reading_settings = true
    router:request_settings({
      on_done = function(ok)
        reading_settings = false
        if ok and run_sync then
          router:request_snapshot(router.config.sync_slot or 0)
        end
      end,
    })
  end

  function api.request_snapshot(mode)
    local opts = {}
    if mode and mode ~= "" then
      opts.mode = mode
    end
    router:request_snapshot(router.config.sync_slot or 0, opts)
  end

  function api.run_startup_check()
    router:ensure_dt2_port()
    router:resolve_port_bindings()
    router:run_startup_check()
  end

  function api.on_ports_changed()
    router:ensure_dt2_port()
    router:resolve_port_bindings()
    if host.on_change then host.on_change("ports_changed") end
  end

  -- Direct touch manipulation from LIVE screen (norm in 0..1)
  function api.touch_set_mapping_norm(index0, norm)
    local m = router.mappings and router.mappings[(tonumber(index0) or 0) + 1]
    if not m or m.enabled == false then return false end
    local n = midi_core.clamp(tonumber(norm) or 0, 0, 1)
    for ti, t in ipairs(m.targets or {}) do
      if meta_engine.is_meta_target(t) then
        if t.parameter_id == "meta.morph" then
          router:set_morph(n, { slot = t.meta_arg })
        end
      else
        local out_val = midi_core.target_value(n, t)
        local pkey = tostring(m.id) .. ":" .. tostring(ti)
        router:send_target(t, out_val, nil, pkey)
      end
    end
    router:record_mru(m.id, n)
    if host.on_change then host.on_change("touch_live") end
    return true
  end

  -- ---------------------------------------------------------------------------
  -- Commands: Mappings (CTRL)
  -- ---------------------------------------------------------------------------

  function api.add_mapping_json(spec_json)
    local spec = decode_json(spec_json)
    local m = router:add_mapping(spec or {})
    local excluded = router:enforce_snap_limit_for(m, #router.mappings)
    return encode_json({ mapping = m, auto_excluded = as_array(excluded) })
  end

  function api.replace_mapping_json(index0, spec_json)
    local spec = decode_json(spec_json)
    local idx1 = (tonumber(index0) or 0) + 1
    local m = router:replace_mapping(idx1, spec or {})
    local excluded = router:enforce_snap_limit_for(m, idx1)
    return encode_json({ mapping = m, auto_excluded = as_array(excluded) })
  end

  function api.delete_mapping(index0)
    return router:delete_mapping((tonumber(index0) or 0) + 1) == true
  end

  function api.toggle_mapping(index0)
    return router:toggle_mapping((tonumber(index0) or 0) + 1) == true
  end

  function api.reorder_mapping(from0, to0)
    local list = router.mappings
    local f = (tonumber(from0) or 0) + 1
    local t = (tonumber(to0) or 0) + 1
    if not list or f < 1 or f > #list or t < 1 or t > #list or f == t then
      return false
    end
    local item = table.remove(list, f)
    table.insert(list, t, item)
    router:mark_dirty()
    if host.on_change then host.on_change("mapping_reordered") end
    return true
  end

  function api.dup_mapping_next_track(index0)
    local src = router.mappings and router.mappings[(tonumber(index0) or 0) + 1]
    if not src then return nil end
    local copy = router:clone_mapping_copy(src)
    copy.id = nil
    local shifted = false
    for _, t in ipairs(copy.targets or {}) do
      if type(t.track) == "number" and t.track >= 1 and t.track < 16 then
        t.track = t.track + 1
        shifted = true
      end
    end
    if shifted then
      copy.name = string.upper(router:build_mapping_name(copy.targets))
    else
      copy.name = string.upper(copy.name or "MAP") .. " COPY"
    end
    local added = router:add_mapping(copy)
    return encode_json(added)
  end

  function api.mirror_mapping_to_fdbk(index0)
    local m = router.mappings and router.mappings[(tonumber(index0) or 0) + 1]
    if not m or not m.source or m.source.type == "none" then return nil end
    local t1 = m.targets and m.targets[1]
    if not t1 then return nil end
    local src
    if meta_engine.is_meta_target(t1) then
      src = meta_engine.mirror_sys_source(t1)
      if not src then return nil end
    else
      src = { track = t1.track, parameter_id = t1.parameter_id }
    end
    local dst_type = (m.source.type == "note") and "note" or "cc"
    local is_toggle = (t1.mode == "toggle")
      or (t1.parameter_id and dt2_params.BY_ID[t1.parameter_id] and dt2_params.BY_ID[t1.parameter_id].kind == "toggle")
    local rule = router:add_feedback_rule({
      enabled = true,
      source = src,
      dests = {
        {
          port = m.source.port,
          port_name = m.source.port_name,
          type = dst_type,
          channel = m.source.channel or 1,
          number = m.source.number or 0,
          mode = is_toggle and "gate" or "value",
          min = 0,
          max = 127,
          threshold = 1,
          out_val = 127,
          invert = false,
        },
      },
    })
    return encode_json(rule)
  end

  -- ---------------------------------------------------------------------------
  -- Commands: Feedback (FDBK)
  -- ---------------------------------------------------------------------------

  function api.add_feedback_json(spec_json)
    local spec = decode_json(spec_json)
    local r = router:add_feedback_rule(spec or {})
    return encode_json(r)
  end

  function api.replace_feedback_json(index0, spec_json)
    local spec = decode_json(spec_json)
    local r = router:replace_feedback_rule((tonumber(index0) or 0) + 1, spec or {})
    return encode_json(r)
  end

  function api.delete_feedback(index0)
    return router:delete_feedback_rule((tonumber(index0) or 0) + 1) == true
  end

  function api.toggle_feedback(index0)
    return router:toggle_feedback_rule((tonumber(index0) or 0) + 1) == true
  end

  function api.dup_feedback_next_track(index0)
    local src = router.feedback_rules and router.feedback_rules[(tonumber(index0) or 0) + 1]
    if not src then return nil end
    local copy_src = {}
    for k, v in pairs(src.source or {}) do copy_src[k] = v end
    local shifted = false
    if type(copy_src.track) == "number" and copy_src.track >= 1 and copy_src.track < 16 then
      copy_src.track = copy_src.track + 1
      shifted = true
    end
    local copy_dests = {}
    for i, d in ipairs(src.dests or {}) do
      local cd = {}
      for k, v in pairs(d) do cd[k] = v end
      copy_dests[i] = cd
    end
    local copy_name
    if shifted then
      copy_name = nil
    else
      copy_name = (src.name and src.name ~= "") and (string.upper(src.name) .. " COPY") or nil
    end
    local added = router:add_feedback_rule({
      name = copy_name,
      enabled = src.enabled ~= false,
      source = copy_src,
      dests = copy_dests,
    })
    return encode_json(added)
  end

  function api.preview_feedback_json(rule_json, test_val)
    local rule = decode_json(rule_json)
    if type(rule) ~= "table" then return end
    router:send_feedback_rule(rule, tonumber(test_val) or 127)
  end

  function api.refresh_all_feedback()
    return router:refresh_all_feedback() or 0
  end

  -- ---------------------------------------------------------------------------
  -- Commands: MIDI Learn
  -- ---------------------------------------------------------------------------

  function api.start_learn(mode)
    learn_mode = mode
    if mode == "src" or mode == "fdbk_dst" then
      router:start_learn(function(captured)
        learn_mode = nil
        if host.on_learn_capture then
          local payload = {
            kind = "src",
            port = captured.port,
            port_name = router.port_name and router.port_name(captured.port) or nil,
            type = captured.type,
            enc_fmt = captured.enc_fmt,
            channel = captured.channel,
            number = captured.number,
            gate_type = captured.gate_type,
            gate_channel = captured.gate_channel,
            gate_number = captured.gate_number,
          }
          host.on_learn_capture(encode_json(payload))
        end
      end, { detect_relative = (mode == "src") })
    elseif mode == "gate" then
      router:start_learn(function(captured)
        learn_mode = nil
        if host.on_learn_capture then
          local payload = {
            kind = "gate",
            port = captured.port,
            port_name = router.port_name and router.port_name(captured.port) or nil,
            type = captured.type,
            enc_fmt = captured.enc_fmt,
            channel = captured.channel,
            number = captured.number,
          }
          host.on_learn_capture(encode_json(payload))
        end
      end, { detect_relative = true, gate_learn = true })
    elseif mode == "dst" or mode == "fdbk_src" then
      router:start_dt2_learn(function(learned)
        learn_mode = nil
        if host.on_learn_capture then
          local payload = {
            kind = "dst",
            track = learned.track,
            parameter_id = learned.parameter_id,
            value = learned.value,
          }
          host.on_learn_capture(encode_json(payload))
        end
      end)
    end
  end

  function api.stop_learn()
    learn_mode = nil
    router:stop_learn()
  end

  -- ---------------------------------------------------------------------------
  -- Commands: Profiles (.yaml parse/serialize + JSON load/export + validate)
  -- ---------------------------------------------------------------------------

  function api.load_profile_json(profile_json, active_name, dirty_flag)
    local raw = decode_json(profile_json)
    local data = normalize_profile_from_json(raw)
    if active_name ~= nil then
      router.config.active_profile = (active_name ~= "") and active_name or nil
    end
    router:load_profile_data(data)
    router.dirty = (dirty_flag == true)
  end

  function api.export_profile_json()
    local data = router:export_profile_data()
    data.updated_at = math.floor((router.now_ms() or 0) / 1000)
    -- Ensure arrays stay JSON arrays even when empty
    data.mappings = as_array(data.mappings or {})
    data.feedback_rules = as_array(data.feedback_rules or {})
    data.snapshots = as_object(data.snapshots or {})
    if data.snap_exclude then
      data.snap_exclude = as_object(data.snap_exclude)
    end
    return encode_json(data)
  end

  function api.clear_dirty()
    router:clear_dirty()
  end

  function api.set_active_profile_name(name)
    router.config.active_profile = (name and name ~= "") and name or nil
    if host.on_change then host.on_change("profile_renamed") end
  end

  function api.validate_profile_json(profile_json)
    local raw = decode_json(profile_json)
    local data = normalize_profile_from_json(raw)
    local report = router:validate_profile_data(data)
    return encode_json({
      ok = report.ok == true,
      errors = as_array(report.errors or {}),
      warnings = as_array(report.warnings or {}),
    })
  end

  function api.parse_yaml_profile(yaml_source)
    if type(yaml_source) ~= "string" or yaml_source == "" then
      return encode_json({
        ok = false,
        errors = as_array({ "Empty YAML source" }),
        warnings = as_array({}),
      })
    end
    local res, decode_err = storage.decode_profile_yaml(yaml_source)
    if not res then
      return encode_json({
        ok = false,
        errors = as_array({ tostring(decode_err or "Invalid YAML profile") }),
        warnings = as_array({}),
      })
    end
    local report = router:validate_profile_data(res)
    res.mappings = as_array(res.mappings or {})
    res.feedback_rules = as_array(res.feedback_rules or {})
    res.snapshots = as_object(res.snapshots or {})
    if type(res.snap_exclude) == "table" then
      res.snap_exclude = as_object(res.snap_exclude)
    end
    return encode_json({
      ok = report.ok == true,
      errors = as_array(report.errors or {}),
      warnings = as_array(report.warnings or {}),
      data = res,
    })
  end

  function api.serialize_yaml_profile(profile_json)
    local raw = decode_json(profile_json)
    local data = normalize_profile_from_json(raw)
    return storage.encode_profile_yaml(data)
  end

  return api
end

return M
`,dp=[["lib.dt2_params",Jf],["lib.midi_core",Qf],["lib.sysex",Zf],["lib.sync_channel",ep],["lib.sync_engine",np],["lib.dt2_sync",tp],["lib.feedback_engine",rp],["lib.mode_engine",ap],["lib.meta_engine",sp],["lib.profile_validator",op],["lib.yaml",lp],["lib.storage",ip],["lib.router",up],["web_runtime",cp]],_p=Array.from({length:256},(a,n)=>n.toString(16).padStart(2,"0").toUpperCase());function fp(a){const n=new Array(a.length);for(let r=0;r<a.length;r++)n[r]=_p[a[r]];return n.join("")}function pp(a){const n=Math.floor(a.length/2),r=new Uint8Array(n);for(let o=0;o<n;o++)r[o]=parseInt(a.slice(o*2,o*2+2),16)&255;return r}class fu{constructor(n,r){mn(this,"lua");mn(this,"api");mn(this,"catalogCache",null);this.lua=n,this.api=r}static async create(n){const r=typeof window<"u"?Wf:void 0,l=await new Xf.LuaFactory(r).createEngine();for(const[f,v]of dp)l.global.set("__mod_src",v),l.doStringSync(`
        local src = __mod_src
        package.preload[${JSON.stringify(f)}] = function()
          local fn, err = load(src, ${JSON.stringify(f)})
          if not fn then error("Failed compiling " .. ${JSON.stringify(f)} .. ": " .. tostring(err)) end
          return fn()
        end
      `);l.doStringSync("__mod_src = nil"),l.global.set("__greipr_host",{send_midi_short:(f,v,g,k,b)=>{n.sendMidiShort(f,v,g,k,b)},send_midi_hex:(f,v)=>{n.sendMidiBytes(f,pp(v))},port_name:f=>n.portName(f),find_dt2_port:()=>n.findDt2Port()??void 0,now_ms:()=>n.nowMs(),get_bpm:()=>n.getBpm(),on_change:f=>n.onChange(f),on_learn_capture:f=>{try{n.onLearnCapture(JSON.parse(f))}catch(v){console.error("Failed parsing learn capture",v)}}}),l.doStringSync(`
      local web_runtime = require("web_runtime")
      __greipr_api = web_runtime.create(__greipr_host)
    `);const _=l.global.get("__greipr_api");return new fu(l,_)}destroy(){this.lua.global.close()}getCatalog(){if(!this.catalogCache){const n=this.api.get_catalog_json();this.catalogCache=JSON.parse(n)}return this.catalogCache}getSnapshot(){const n=this.api.get_snapshot_json();return JSON.parse(n)}formatParamValue(n,r,o){return this.api.format_param_value(n,r??void 0,o??"")}onMidi(n,r){return r.length===0?!1:r.length<=3?!!this.api.on_midi_short(n,r[0]??0,r[1]??0,r[2]??0,r.length):!!this.api.on_midi_hex(n,fp(r))}tick(){this.api.tick()}applyConfig(n){this.api.apply_config_json(JSON.stringify(n))}exportConfig(){return JSON.parse(this.api.export_config_json())}setArmed(n){this.api.set_armed(n)}setActiveSnapSlot(n){this.api.set_active_snap_slot(n)}captureSnapshot(n){return Number(this.api.capture_snapshot(n)??0)}recallSnapshot(n){return Number(this.api.recall_snapshot(n)??0)}clearSnapshot(n){this.api.clear_snapshot(n)}setSnapExcluded(n,r){return JSON.parse(this.api.set_snap_excluded(n,r))}toggleSnapExcluded(n){return JSON.parse(this.api.toggle_snap_excluded(n))}setMorph(n,r){this.api.set_morph(n,r??void 0)}resetMorph(){this.api.reset_morph()}panicReset(){this.api.panic_reset()}requestIdentify(){this.api.request_identify()}requestSettings(n=!1){this.api.request_settings(n)}requestSnapshot(n){this.api.request_snapshot(n??"")}runStartupCheck(){this.api.run_startup_check()}onPortsChanged(){this.api.on_ports_changed()}touchSetMappingNorm(n,r){return!!this.api.touch_set_mapping_norm(n,r)}addMapping(n){return JSON.parse(this.api.add_mapping_json(JSON.stringify(n)))}replaceMapping(n,r){return JSON.parse(this.api.replace_mapping_json(n,JSON.stringify(r)))}deleteMapping(n){return!!this.api.delete_mapping(n)}toggleMapping(n){return!!this.api.toggle_mapping(n)}reorderMapping(n,r){return!!this.api.reorder_mapping(n,r)}dupMappingNextTrack(n){const r=this.api.dup_mapping_next_track(n);return r?JSON.parse(r):null}mirrorMappingToFdbk(n){const r=this.api.mirror_mapping_to_fdbk(n);return r?JSON.parse(r):null}addFeedback(n){return JSON.parse(this.api.add_feedback_json(JSON.stringify(n)))}replaceFeedback(n,r){return JSON.parse(this.api.replace_feedback_json(n,JSON.stringify(r)))}deleteFeedback(n){return!!this.api.delete_feedback(n)}toggleFeedback(n){return!!this.api.toggle_feedback(n)}dupFeedbackNextTrack(n){const r=this.api.dup_feedback_next_track(n);return r?JSON.parse(r):null}previewFeedback(n,r=127){this.api.preview_feedback_json(JSON.stringify(n),r)}refreshAllFeedback(){return Number(this.api.refresh_all_feedback()??0)}startLearn(n){this.api.start_learn(n)}stopLearn(){this.api.stop_learn()}loadProfile(n,r,o=!1){this.api.load_profile_json(JSON.stringify(n),r??"",o)}exportProfile(){return JSON.parse(this.api.export_profile_json())}clearDirty(){this.api.clear_dirty()}setActiveProfileName(n){this.api.set_active_profile_name(n??"")}validateProfile(n){return JSON.parse(this.api.validate_profile_json(JSON.stringify(n)))}parseYamlProfile(n){return JSON.parse(this.api.parse_yaml_profile(n))}serializeYamlProfile(n){return this.api.serialize_yaml_profile(JSON.stringify(n))}}function Gu(a){return a.toLowerCase().includes("digitakt")}function Vu(a){const n=(a??"").trim();return n?n.replace(/\s+(in|out|input|output|midi\s*in|midi\s*out)$/i,"").trim()||n:"Unnamed MIDI"}class mp{constructor(n){mn(this,"access",null);mn(this,"status","idle");mn(this,"errorMessage",null);mn(this,"callbacks");mn(this,"slotMap",new Map);mn(this,"allDevices",[]);mn(this,"inputBySlot",new Map);mn(this,"outputBySlot",new Map);mn(this,"savedNameToSlot",new Map);this.callbacks=n}getStatus(){return{status:this.status,error:this.errorMessage}}isSupported(){return typeof navigator<"u"&&typeof navigator.requestMIDIAccess=="function"}loadSavedBindings(n){if(this.savedNameToSlot.clear(),!!n)for(const[r,o]of Object.entries(n))o>=0&&o<=16&&this.savedNameToSlot.set(r,o)}exportSavedBindings(){const n={};for(const[r,o]of this.savedNameToSlot.entries())n[r]=o;return n}async connect(){if(!this.isSupported())return this.setStatus("unsupported","Web MIDI API is not available in this browser. Use Chrome/Edge/Brave (Desktop or Android USB-OTG) or Web MIDI Browser on iOS/iPadOS."),!1;this.setStatus("connecting");try{return this.access=await navigator.requestMIDIAccess({sysex:!0}),this.access.onstatechange=()=>{this.rescanPorts()},this.setStatus("ready"),this.rescanPorts(),!0}catch(n){const r=n instanceof Error?n.message:String(n),o=n instanceof DOMException&&(n.name==="SecurityError"||n.name==="NotAllowedError");return this.setStatus(o?"denied":"error",r),!1}}attachAccess(n){this.access=n,this.access.onstatechange=()=>this.rescanPorts(),this.setStatus("ready"),this.rescanPorts()}setStatus(n,r){this.status=n,this.errorMessage=r??null,this.callbacks.onStatusChanged(n,r)}rescanPorts(){if(!this.access)return;for(const b of this.inputBySlot.values())b.onmidimessage=null;this.inputBySlot.clear(),this.outputBySlot.clear();const n=new Map;for(const b of this.access.inputs.values()){if(b.state!=="connected")continue;const E=Vu(b.name),Y=n.get(E)??{name:E,input:null,output:null,isDt2:Gu(E)};Y.input||(Y.input=b),n.set(E,Y)}for(const b of this.access.outputs.values()){if(b.state!=="connected")continue;const E=Vu(b.name),Y=n.get(E)??{name:E,input:null,output:null,isDt2:Gu(E)};Y.output||(Y.output=b),n.set(E,Y)}const r=new Set,o=new Map,l=[],_=(b,E)=>{var K,X;r.add(E),this.savedNameToSlot.set(b.name,E);const Y=this.slotMap.get(E);o.set(E,{slot:E,name:b.name,inputId:((K=b.input)==null?void 0:K.id)??null,outputId:((X=b.output)==null?void 0:X.id)??null,connected:!0,isDt2:b.isDt2,lastActivityMs:(Y==null?void 0:Y.lastActivityMs)??0}),b.input&&(this.inputBySlot.set(E,b.input),b.input.onmidimessage=ne=>{const U=ne.data;if(!U||U.length===0)return;if(U.length===1&&U[0]===248){this.callbacks.onClockTick(performance.now());return}if(U.length===1&&U[0]===254)return;const te=this.slotMap.get(E);te&&(te.lastActivityMs=performance.now()),this.callbacks.onMidiMessage(E,U)}),b.output&&this.outputBySlot.set(E,b.output)},f=b=>{var E,Y;b.input&&(b.input.onmidimessage=null),l.push({slot:null,name:b.name,inputId:((E=b.input)==null?void 0:E.id)??null,outputId:((Y=b.output)==null?void 0:Y.id)??null,connected:!0,isDt2:b.isDt2,lastActivityMs:0})},v=Array.from(n.values()).sort((b,E)=>b.isDt2!==E.isDt2?b.isDt2?-1:1:b.name.localeCompare(E.name)),g=[];for(const b of v){const E=this.savedNameToSlot.get(b.name);E===0?f(b):E!==void 0&&E>=1&&E<=16&&!r.has(E)?_(b,E):E===void 0&&b.isDt2&&!r.has(1)?_(b,1):g.push(b)}for(const b of g){const E=b.isDt2?1:2;let Y=null;for(let K=E;K<=16;K++)if(!r.has(K)){Y=K;break}Y===null&&!r.has(1)&&(Y=1),Y!==null?_(b,Y):f(b)}this.slotMap=o;const k=Array.from(o.values()).sort((b,E)=>(b.slot??99)-(E.slot??99));l.sort((b,E)=>b.name.localeCompare(E.name)),this.allDevices=[...k,...l],this.callbacks.onPortsChanged(this.getSlots())}reassignSlot(n,r){if(r===null||r===0){this.savedNameToSlot.set(n,0),this.rescanPorts();return}if(r<1||r>16)return;const o=this.slotMap.get(r),l=this.savedNameToSlot.get(n);this.savedNameToSlot.set(n,r),o&&o.name!==n&&(l&&l>=1&&l<=16?this.savedNameToSlot.set(o.name,l):this.savedNameToSlot.delete(o.name)),this.rescanPorts()}getSlots(){return this.allDevices}getPortName(n){var r;return((r=this.slotMap.get(n))==null?void 0:r.name)??"none"}findDt2Slot(){for(const n of this.slotMap.values())if(n.isDt2&&n.connected&&n.slot!==null)return n.slot;return null}sendShort(n,r,o,l,_){const f=this.outputBySlot.get(n);if(!f)return;const v=_===1?[r]:_===2?[r,o]:[r,o,l];try{f.send(v);const g=this.slotMap.get(n);g&&(g.lastActivityMs=performance.now())}catch(g){console.warn(`MIDI TX short failed on slot ${n}`,g)}}sendBytes(n,r){const o=this.outputBySlot.get(n);if(o)try{o.send(r);const l=this.slotMap.get(n);l&&(l.lastActivityMs=performance.now())}catch(l){console.warn(`MIDI TX sysex failed on slot ${n}`,l)}}destroy(){for(const n of this.inputBySlot.values())n.onmidimessage=null;this.access&&(this.access.onstatechange=null),this.inputBySlot.clear(),this.outputBySlot.clear(),this.slotMap.clear(),this.allDevices=[]}}class hp{constructor(){mn(this,"manualBpm",120);mn(this,"clockBpm",null);mn(this,"lastTickMs",null);mn(this,"smoothedDeltaMs",null);mn(this,"tickCount",0);mn(this,"tapTimes",[]);mn(this,"source","auto")}getSource(){return this.source}setSource(n){this.source=n}setManualBpm(n){const r=Math.max(30,Math.min(300,Math.round(n*10)/10));this.manualBpm=r}getManualBpm(){return this.manualBpm}isClockLocked(n){return this.source==="auto"&&this.clockBpm!==null&&this.lastTickMs!==null&&n-this.lastTickMs<1e3}getBpm(n=performance.now()){return this.isClockLocked(n)&&this.clockBpm!==null?this.clockBpm:this.manualBpm}onClockTick(n){if(this.lastTickMs!==null){const r=n-this.lastTickMs;if(r>=5&&r<=200){if(this.smoothedDeltaMs===null?this.smoothedDeltaMs=r:this.smoothedDeltaMs=this.smoothedDeltaMs*.92+r*.08,this.tickCount+=1,this.tickCount>=6&&this.smoothedDeltaMs>0){const o=6e4/(this.smoothedDeltaMs*24);o>=30&&o<=300&&(this.clockBpm=Math.round(o*10)/10)}}else this.smoothedDeltaMs=null,this.tickCount=0}this.lastTickMs=n}tap(n=performance.now()){if(this.tapTimes.length>0&&n-this.tapTimes[this.tapTimes.length-1]>2e3&&(this.tapTimes=[]),this.tapTimes.push(n),this.tapTimes.length>6&&this.tapTimes.shift(),this.tapTimes.length>=2){let r=0;for(let l=1;l<this.tapTimes.length;l++)r+=this.tapTimes[l]-this.tapTimes[l-1];const o=r/(this.tapTimes.length-1);o>150&&o<2500&&this.setManualBpm(6e4/o)}return this.manualBpm}}class vp{constructor(){mn(this,"sentinel",null);mn(this,"wanted",!1);mn(this,"boundVis");this.boundVis=()=>{document.visibilityState==="visible"&&this.wanted&&this.acquire()},typeof document<"u"&&document.addEventListener("visibilitychange",this.boundVis)}get isSupported(){return typeof navigator<"u"&&"wakeLock"in navigator}get isActive(){return this.sentinel!==null&&!this.sentinel.released}async setWanted(n){this.wanted=n,n?await this.acquire():await this.release()}async acquire(){if(!(!this.isSupported||this.isActive))try{this.sentinel=await navigator.wakeLock.request("screen"),this.sentinel.addEventListener("release",()=>{this.sentinel=null})}catch{}}async release(){if(this.sentinel){try{await this.sentinel.release()}catch{}this.sentinel=null}}destroy(){typeof document<"u"&&document.removeEventListener("visibilitychange",this.boundVis),this.release()}}const $u="greipr-pwa-db",gp=1,js="kv",Wa="profiles";class bp{constructor(){mn(this,"dbPromise",null);mn(this,"memoryKv",new Map);mn(this,"memoryProfiles",new Map)}get hasIdb(){return typeof indexedDB<"u"}openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=new Promise((n,r)=>{const o=indexedDB.open($u,gp);o.onupgradeneeded=()=>{const l=o.result;l.objectStoreNames.contains(js)||l.createObjectStore(js),l.objectStoreNames.contains(Wa)||l.createObjectStore(Wa,{keyPath:"name"})},o.onsuccess=()=>n(o.result),o.onerror=()=>r(o.error)}),this.dbPromise)}async kvGet(n){if(!this.hasIdb)return this.memoryKv.get(n)??null;const r=await this.openDb();return new Promise((o,l)=>{const f=r.transaction(js,"readonly").objectStore(js).get(n);f.onsuccess=()=>o(f.result??null),f.onerror=()=>l(f.error)})}async kvSet(n,r){if(!this.hasIdb){this.memoryKv.set(n,structuredClone(r));return}const o=await this.openDb();return new Promise((l,_)=>{const f=o.transaction(js,"readwrite");f.objectStore(js).put(r,n),f.oncomplete=()=>l(),f.onerror=()=>_(f.error)})}async loadConfig(){return this.kvGet("config")}async saveConfig(n){await this.kvSet("config",n)}async loadSession(){return this.kvGet("session")}async saveSession(n){await this.kvSet("session",n)}sanitizeName(n){return(n||"PROFILE").replace(/[^a-zA-Z0-9 _+-]/g,"_").trim().toUpperCase().slice(0,32)||"PROFILE"}sanitizeFilename(n){return(n||"PROFILE").replace(/[^a-zA-Z0-9_-]/g,"_").toUpperCase().slice(0,40)||"PROFILE"}async saveProfile(n,r){const o=this.sanitizeName(n),l=Math.floor(Date.now()/1e3),_={name:o,updated_at:l,data:{...r,updated_at:l}};if(!this.hasIdb)return this.memoryProfiles.set(o,structuredClone(_)),o;const f=await this.openDb();return await new Promise((v,g)=>{const k=f.transaction(Wa,"readwrite");k.objectStore(Wa).put(_),k.oncomplete=()=>v(),k.onerror=()=>g(k.error)}),o}async loadProfile(n){const r=this.sanitizeName(n),o=n&&n!==r?[n,r]:[r];if(!this.hasIdb){for(const _ of o){const f=this.memoryProfiles.get(_);if(f)return structuredClone(f.data)}return null}const l=await this.openDb();for(const _ of o){const f=await new Promise((v,g)=>{const b=l.transaction(Wa,"readonly").objectStore(Wa).get(_);b.onsuccess=()=>v(b.result),b.onerror=()=>g(b.error)});if(f!=null&&f.data)return f.data}return null}async deleteProfile(n){const r=this.sanitizeName(n),o=n&&n!==r?[n,r]:[r];if(!this.hasIdb){let _=!1;for(const f of o)this.memoryProfiles.delete(f)&&(_=!0);return _}const l=await this.openDb();return await new Promise((_,f)=>{const v=l.transaction(Wa,"readwrite"),g=v.objectStore(Wa);for(const k of o)g.delete(k);v.oncomplete=()=>_(),v.onerror=()=>f(v.error)}),!0}async listProfiles(n="date_desc"){let r;if(!this.hasIdb)r=Array.from(this.memoryProfiles.values());else{const l=await this.openDb();r=await new Promise((_,f)=>{const g=l.transaction(Wa,"readonly").objectStore(Wa).getAll();g.onsuccess=()=>_(g.result??[]),g.onerror=()=>f(g.error)})}const o=r.map(l=>{var _,f,v,g,k,b;return{name:l.name,updated_at:l.updated_at||((_=l.data)==null?void 0:_.updated_at)||0,mapping_count:((v=(f=l.data)==null?void 0:f.mappings)==null?void 0:v.length)??0,feedback_count:((k=(g=l.data)==null?void 0:g.feedback_rules)==null?void 0:k.length)??0,snapshot_count:Object.keys(((b=l.data)==null?void 0:b.snapshots)??{}).length}});return o.sort((l,_)=>n==="date_desc"?_.updated_at-l.updated_at||_.name.localeCompare(l.name):n==="date_asc"?l.updated_at-_.updated_at||l.name.localeCompare(_.name):n==="name_desc"?_.name.localeCompare(l.name):l.name.localeCompare(_.name)),o}async generateProfileName(){const n=new Date,r=f=>String(f).padStart(2,"0"),o=String(n.getFullYear()).slice(-2)+r(n.getMonth()+1)+r(n.getDate())+r(n.getHours())+r(n.getMinutes()),l=new Set((await this.listProfiles()).map(f=>f.name));if(!l.has(o))return o;let _=2;for(;l.has(`${o}_${_}`);)_++;return`${o}_${_}`}async exportBackupBundle(){const n=await this.loadConfig(),r=await this.listProfiles("name_asc"),o={};for(const l of r){const _=await this.loadProfile(l.name);_&&(o[l.name]=_)}return JSON.stringify({app:"greipr-web",schema:1,exported_at:new Date().toISOString(),config:n,profiles:o},null,2)}async clearAllData(){if(this.memoryKv.clear(),this.memoryProfiles.clear(),this.hasIdb){try{const n=await this.openDb();await new Promise((r,o)=>{const l=n.transaction([js,Wa],"readwrite");l.objectStore(js).clear(),l.objectStore(Wa).clear(),l.oncomplete=()=>r(),l.onerror=()=>o(l.error)}),n.close()}catch{}this.dbPromise=null,await new Promise(n=>{const r=indexedDB.deleteDatabase($u);r.onsuccess=()=>n(),r.onerror=()=>n(),r.onblocked=()=>n()})}try{typeof localStorage<"u"&&localStorage.clear(),typeof sessionStorage<"u"&&sessionStorage.clear()}catch{}}}const yp={info:12,ok:18,warn:[22,45,22],err:[35,45,35,45,35]};let Hl=null;function kp(){return typeof navigator>"u"?!1:/iPhone|iPod/i.test(navigator.userAgent||"")}function wp(){if(typeof document>"u"||!document.body)return null;if(Hl&&Hl.isConnected)return Hl;const a="greipr-ios-haptic-switch",n=document.getElementById(a);n&&n.remove();const r=document.createElement("input");r.type="checkbox",r.id=a,r.setAttribute("switch",""),r.setAttribute("aria-hidden","true"),r.tabIndex=-1;const o=document.createElement("label");return o.htmlFor=a,o.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"fixed",top:"0",left:"0",width:"1px",height:"1px",opacity:"0",pointerEvents:"none",margin:"0"}),Object.assign(o.style,{position:"fixed",top:"0",left:"0",width:"1px",height:"1px",opacity:"0",pointerEvents:"none",overflow:"hidden"}),document.body.appendChild(r),document.body.appendChild(o),Hl=o,o}function xp(a="info"){var n;try{if(typeof navigator<"u"&&typeof navigator.vibrate=="function"){navigator.vibrate(yp[a]??14);return}kp()&&((n=wp())==null||n.click())}catch{}}function Sp(a){return new Worker("/greipr/assets/ticker.worker-CZmLURYL.js",{name:a==null?void 0:a.name})}var cl,dl,_l,fl,pl,ml,hl,vl,gl,bl,yl,kl,wl,xl,Sl,El,Tl,Ml,Al,Rl,Ll,Cl,Ol,Nl;class Ep{constructor(){bn(this,cl,de(!1));bn(this,dl,de(null));bn(this,_l,de(null));bn(this,fl,de(null));bn(this,pl,de("idle"));bn(this,ml,de(null));bn(this,hl,de(qr([])));bn(this,vl,de(120));bn(this,gl,de(!1));bn(this,bl,de("auto"));bn(this,yl,de(!1));bn(this,kl,de("LIVE"));bn(this,wl,de(!1));bn(this,xl,de(!1));bn(this,Sl,de(!1));bn(this,El,de(!1));bn(this,Tl,de(qr([])));bn(this,Ml,de("date_desc"));bn(this,Al,de(null));bn(this,Rl,de(null));bn(this,Ll,de(null));bn(this,Cl,de(null));bn(this,Ol,de(null));bn(this,Nl,de(null));mn(this,"draftLeaveGuard",null);mn(this,"engine",null);mn(this,"midi",null);mn(this,"clock",new hp);mn(this,"wakeLock",new vp);mn(this,"storage",new bp);mn(this,"worker",null);mn(this,"fallbackTimer",null);mn(this,"rafPending",!1);mn(this,"saveTimer",null);mn(this,"toastTimer",null);mn(this,"toastSeq",0);mn(this,"learnHandler",null);mn(this,"lastMetaSeq",0)}get ready(){return e(Q(this,cl))}set ready(n){m(Q(this,cl),n,!0)}get bootError(){return e(Q(this,dl))}set bootError(n){m(Q(this,dl),n,!0)}get catalog(){return e(Q(this,_l))}set catalog(n){m(Q(this,_l),n,!0)}get snapshot(){return e(Q(this,fl))}set snapshot(n){m(Q(this,fl),n,!0)}get midiStatus(){return e(Q(this,pl))}set midiStatus(n){m(Q(this,pl),n,!0)}get midiError(){return e(Q(this,ml))}set midiError(n){m(Q(this,ml),n,!0)}get ports(){return e(Q(this,hl))}set ports(n){m(Q(this,hl),n,!0)}get bpm(){return e(Q(this,vl))}set bpm(n){m(Q(this,vl),n,!0)}get clockLocked(){return e(Q(this,gl))}set clockLocked(n){m(Q(this,gl),n,!0)}get clockSource(){return e(Q(this,bl))}set clockSource(n){m(Q(this,bl),n,!0)}get wakeLockActive(){return e(Q(this,yl))}set wakeLockActive(n){m(Q(this,yl),n,!0)}get activeTab(){return e(Q(this,kl))}set activeTab(n){m(Q(this,kl),n,!0)}get settingsOpen(){return e(Q(this,wl))}set settingsOpen(n){m(Q(this,wl),n,!0)}get hideBottomBar(){return e(Q(this,xl))}set hideBottomBar(n){m(Q(this,xl),n,!0)}get liveTouchMode(){return e(Q(this,Sl))}set liveTouchMode(n){m(Q(this,Sl),n,!0)}get morphStripOpen(){return e(Q(this,El))}set morphStripOpen(n){m(Q(this,El),n,!0)}get profiles(){return e(Q(this,Tl))}set profiles(n){m(Q(this,Tl),n,!0)}get profileSort(){return e(Q(this,Ml))}set profileSort(n){m(Q(this,Ml),n,!0)}get selectedMappingIdx(){return e(Q(this,Al))}set selectedMappingIdx(n){m(Q(this,Al),n,!0)}get selectedFeedbackIdx(){return e(Q(this,Rl))}set selectedFeedbackIdx(n){m(Q(this,Rl),n,!0)}get toast(){return e(Q(this,Ll))}set toast(n){m(Q(this,Ll),n,!0)}get confirmDialog(){return e(Q(this,Cl))}set confirmDialog(n){m(Q(this,Cl),n,!0)}get numpad(){return e(Q(this,Ol))}set numpad(n){m(Q(this,Ol),n,!0)}get selectPicker(){return e(Q(this,Nl))}set selectPicker(n){m(Q(this,Nl),n,!0)}async init(){var n,r,o;if(!this.engine)try{this.midi=new mp({onMidiMessage:(v,g)=>{var k;(k=this.engine)==null||k.onMidi(v,g)},onClockTick:v=>{this.clock.onClockTick(v)},onPortsChanged:v=>{var g;this.ports=v,(g=this.engine)==null||g.onPortsChanged(),this.scheduleSnapshot(),this.scheduleSave()},onStatusChanged:(v,g)=>{this.midiStatus=v,this.midiError=g??null}}),this.engine=await fu.create({sendMidiShort:(v,g,k,b,E)=>{var Y;(Y=this.midi)==null||Y.sendShort(v,g,k,b,E)},sendMidiBytes:(v,g)=>{var k;(k=this.midi)==null||k.sendBytes(v,g)},portName:v=>{var g;return((g=this.midi)==null?void 0:g.getPortName(v))??"none"},findDt2Port:()=>{var v;return((v=this.midi)==null?void 0:v.findDt2Slot())??null},nowMs:()=>Math.floor(performance.now()),getBpm:()=>this.clock.getBpm(performance.now()),onChange:v=>{this.scheduleSnapshot(),(v==="sync_ok"||v==="mapping_added"||v==="mapping_replaced"||v==="mapping_deleted"||v==="mapping_toggled"||v==="mapping_reordered"||v==="feedback_added"||v==="feedback_replaced"||v==="feedback_deleted"||v==="feedback_toggled"||v==="snapshot_captured"||v==="snapshot_cleared"||v==="snap_exclude_changed"||v==="config_applied"||v==="profile_loaded")&&this.scheduleSave()},onLearnCapture:v=>{this.learnHandler&&this.learnHandler(v),this.scheduleSnapshot()}}),this.catalog=this.engine.getCatalog();const[l,_]=await Promise.all([this.storage.loadConfig(),this.storage.loadSession()]);_!=null&&_.port_bindings&&this.midi.loadSavedBindings(_.port_bindings),l&&this.engine.applyConfig(l);let f=await this.storage.listProfiles(this.profileSort);if(f.length===0&&!(_!=null&&_.profile_data)){const v=await this.storage.generateProfileName(),g={schema:2,mappings:[],feedback_rules:[],snapshots:{}},k=await this.storage.saveProfile(v,g);this.engine.loadProfile(g,k,!1),f=await this.storage.listProfiles(this.profileSort),await this.persistSession()}this.profiles=f,_!=null&&_.profile_data&&(this.engine.loadProfile(_.profile_data,_.active_profile,_.dirty),(n=_.ui)!=null&&n.tab&&["LIVE","CTRL","FBCK","PRFL"].includes(_.ui.tab)&&(this.activeTab=_.ui.tab),typeof((r=_.ui)==null?void 0:r.touchMode)=="boolean"&&(this.liveTouchMode=_.ui.touchMode)),await this.midi.connect(),this.ports=this.midi.getSlots(),this.engine.onPortsChanged(),this.startTicker(),this.refreshSnapshotNow(),(o=this.snapshot)!=null&&o.dt2_connected&&this.engine.runStartupCheck(),this.syncWakeLock(),this.ready=!0}catch(l){this.bootError=l instanceof Error?l.message:String(l),console.error("Greipr Web boot failed:",l)}}startTicker(){let n=0;const r=()=>{var o,l;if((o=this.engine)==null||o.tick(),n++,n>=8){n=0;const _=performance.now();this.bpm=this.clock.getBpm(_),this.clockLocked=this.clock.isClockLocked(_),this.wakeLockActive=this.wakeLock.isActive,((l=this.snapshot)!=null&&l.sync.active||this.activeTab==="LIVE")&&this.scheduleSnapshot()}};try{this.worker=new Sp,this.worker.onmessage=r,this.worker.postMessage({type:"start",intervalMs:25})}catch{this.fallbackTimer=setInterval(r,25)}}scheduleSnapshot(){this.rafPending||(this.rafPending=!0,typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>{this.rafPending=!1,this.refreshSnapshotNow()}):setTimeout(()=>{this.rafPending=!1,this.refreshSnapshotNow()},16))}refreshSnapshotNow(){var r;if(!this.engine)return;const n=this.engine.getSnapshot();this.snapshot=n,n.last_meta_seq>this.lastMetaSeq&&(this.lastMetaSeq=n.last_meta_seq,(r=n.last_meta_event)!=null&&r.toast&&this.showToast(n.last_meta_event.toast,n.last_meta_event.ok===!1?"warn":"ok"))}scheduleSave(){this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.persistSession()},400)}async persistSession(){var o,l;if(!this.engine)return;const n=this.engine.exportConfig(),r=this.engine.exportProfile();await this.storage.saveConfig(n),await this.storage.saveSession({schema:1,active_profile:n.active_profile,dirty:((o=this.snapshot)==null?void 0:o.dirty)??!1,profile_data:r,port_bindings:(l=this.midi)==null?void 0:l.exportSavedBindings(),ui:{tab:this.activeTab,touchMode:this.liveTouchMode}})}async syncWakeLock(){var r;const n=((r=this.snapshot)==null?void 0:r.config.armed)??!1;await this.wakeLock.setWanted(n),this.wakeLockActive=this.wakeLock.isActive}showToast(n,r="info",o=2200){this.toastSeq+=1,this.toast={id:this.toastSeq,text:n,tone:r},xp(r),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null},o)}dismissToast(){this.toastTimer&&(clearTimeout(this.toastTimer),this.toastTimer=null),this.toast=null}askConfirm(n){this.confirmDialog=n}closeConfirm(){this.confirmDialog=null}openNumpad(n){this.selectPicker=null,this.numpad=n}closeNumpad(){this.numpad=null}openSelect(n){this.numpad=null,this.selectPicker=n}closeSelect(){this.selectPicker=null}setTab(n){var l;if(!this.settingsOpen&&this.activeTab===n)return;const r=()=>{this.numpad=null,this.selectPicker=null,this.settingsOpen=!1,this.activeTab=n,this.scheduleSave()},o=((l=this.draftLeaveGuard)==null?void 0:l.call(this))??null;if(o){this.askConfirm({title:o.title,message:o.message,confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{o.onDiscard(),this.draftLeaveGuard=null,r()}});return}r()}toggleSettings(){var n;if(!this.settingsOpen){const r=((n=this.draftLeaveGuard)==null?void 0:n.call(this))??null;if(r){this.askConfirm({title:r.title,message:r.message,confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{r.onDiscard(),this.draftLeaveGuard=null,this.numpad=null,this.selectPicker=null,this.settingsOpen=!0}});return}}this.numpad=null,this.selectPicker=null,this.settingsOpen=!this.settingsOpen}setLiveTouchMode(n){this.liveTouchMode=n,this.scheduleSave()}async reconnectMidi(){var r;if(!this.midi)return;await this.midi.connect()?(this.ports=this.midi.getSlots(),(r=this.engine)==null||r.onPortsChanged(),this.refreshSnapshotNow(),this.showToast("MIDI Connected","ok")):this.showToast(this.midiError||"MIDI access unavailable","err",3500)}reassignPortSlot(n,r){var o;(o=this.midi)==null||o.reassignSlot(n,r&&r>=1?r:null),this.scheduleSave()}setClockSource(n){this.clock.setSource(n),this.clockSource=n,this.bpm=this.clock.getBpm(performance.now()),this.clockLocked=this.clock.isClockLocked(performance.now())}setManualBpm(n){this.clock.setManualBpm(n),this.bpm=this.clock.getBpm(performance.now())}tapTempo(){const n=this.clock.tap(performance.now());this.clock.setSource("manual"),this.clockSource="manual",this.bpm=n,this.clockLocked=!1}setArmed(n){var r;(r=this.engine)==null||r.setArmed(n),this.refreshSnapshotNow(),this.syncWakeLock(),this.scheduleSave(),this.showToast(n?"OUTPUT ARMED":"SAFE MODE (MUTED)",n?"ok":"warn")}updateConfig(n){var r;(r=this.engine)==null||r.applyConfig(n),this.refreshSnapshotNow(),this.scheduleSave()}requestIdentify(){var n;(n=this.engine)==null||n.requestIdentify(),this.showToast("Identifying Digitakt II...","info")}requestSettings(n=!1){var r;(r=this.engine)==null||r.requestSettings(n),this.showToast("Reading DT2 0x54 Settings...","info")}requestSync(n){var r,o;if(!((r=this.snapshot)!=null&&r.dt2_connected)){this.showToast("Digitakt II not connected","warn");return}(o=this.engine)==null||o.requestSnapshot(n),this.refreshSnapshotNow()}panicReset(){var n;(n=this.engine)==null||n.panicReset(),this.refreshSnapshotNow(),this.showToast("PANIC RESET","warn")}selectSnapSlot(n){var r;(r=this.engine)==null||r.setActiveSnapSlot(n),this.refreshSnapshotNow()}recallSnapshot(n){if(!this.engine)return;const r=this.engine.recallSnapshot(n);this.refreshSnapshotNow();const o=n===0?"LS":`S${n}`;r>0?this.showToast(`LOAD ${o} (${r})`,"ok"):this.showToast(`${o} empty`,"warn")}captureSnapshot(n){if(!this.engine||n<1||n>4)return;const r=this.engine.captureSnapshot(n);this.refreshSnapshotNow(),this.scheduleSave(),r>0?this.showToast(`SAVED S${n} (${r} params)`,"ok"):this.showToast(`S${n} empty (0 params — SYNC DT2 first)`,"warn",2600)}clearSnapshot(n){!this.engine||n<1||n>4||(this.engine.clearSnapshot(n),this.refreshSnapshotNow(),this.scheduleSave(),this.showToast(`CLEARED S${n}`,"info"))}toggleSnapExcluded(n){var o;if(!this.engine)return!1;const r=this.engine.toggleSnapExcluded(n);if(this.refreshSnapshotNow(),!r.ok&&r.reason==="limit"){const l=((o=this.snapshot)==null?void 0:o.max_snap_params)??24;return this.showToast(`Snapshot limit full (${l}/${l}) — exclude another param first`,"warn",3500),!1}return this.scheduleSave(),r.ok}setMorph(n,r){var o,l;(l=this.engine)==null||l.setMorph(n,r??((o=this.snapshot)==null?void 0:o.active_snap_slot)??1),this.scheduleSnapshot()}resetMorph(){var n;(n=this.engine)==null||n.resetMorph(),this.refreshSnapshotNow()}touchSetMappingNorm(n,r){var o;(o=this.engine)==null||o.touchSetMappingNorm(n,r),this.scheduleSnapshot()}formatParamValue(n,r,o){var l;return((l=this.engine)==null?void 0:l.formatParamValue(n,r,o))??String(r??"--")}addMapping(n){var o;if(!this.engine)return null;const r=this.engine.addMapping(n);return this.refreshSnapshotNow(),this.selectedMappingIdx=(((o=this.snapshot)==null?void 0:o.mappings.length)??1)-1,this.scheduleSave(),r}replaceMapping(n,r){if(!this.engine)return null;const o=this.engine.replaceMapping(n,r);return this.refreshSnapshotNow(),this.scheduleSave(),o}deleteMapping(n){var o;if(!this.engine)return;this.engine.deleteMapping(n),this.refreshSnapshotNow();const r=((o=this.snapshot)==null?void 0:o.mappings.length)??0;r===0||this.selectedMappingIdx===n?this.selectedMappingIdx=null:this.selectedMappingIdx!==null&&this.selectedMappingIdx>n?this.selectedMappingIdx=Math.min(this.selectedMappingIdx-1,r-1):this.selectedMappingIdx!==null&&this.selectedMappingIdx>=r&&(this.selectedMappingIdx=r-1),this.scheduleSave(),this.showToast("Mapping deleted","info")}deleteMappings(n){var _;if(!this.engine||n.length===0)return;const r=Array.from(new Set(n)).sort((f,v)=>v-f);let o=0;for(const f of r)this.engine.deleteMapping(f)&&(o+=1);this.refreshSnapshotNow();const l=((_=this.snapshot)==null?void 0:_.mappings.length)??0;l===0?this.selectedMappingIdx=null:this.selectedMappingIdx!==null&&this.selectedMappingIdx>=l&&(this.selectedMappingIdx=l-1),this.scheduleSave(),this.showToast(`Deleted ${o} mapping${o===1?"":"s"}`,"info")}setMappingsEnabled(n,r){if(!this.engine||!this.snapshot||n.length===0)return;let o=0;for(const l of Array.from(new Set(n))){const _=this.snapshot.mappings[l];_&&_.enabled!==r&&(this.engine.toggleMapping(l),o+=1)}this.refreshSnapshotNow(),this.scheduleSave(),o>0&&this.showToast(`${r?"Enabled":"Disabled"} ${o} mapping${o===1?"":"s"}`,"ok")}toggleMapping(n){var r;(r=this.engine)==null||r.toggleMapping(n),this.refreshSnapshotNow(),this.scheduleSave()}reorderMapping(n,r){this.engine&&this.engine.reorderMapping(n,r)&&(this.selectedMappingIdx===n&&(this.selectedMappingIdx=r),this.refreshSnapshotNow(),this.scheduleSave())}dupMappingNextTrack(n){var o;if(!this.engine)return;const r=this.engine.dupMappingNextTrack(n);r&&(this.refreshSnapshotNow(),this.selectedMappingIdx=(((o=this.snapshot)==null?void 0:o.mappings.length)??1)-1,this.scheduleSave(),this.showToast(`Duplicated: ${r.name}`,"ok"))}mirrorMappingToFdbk(n){var o;if(!this.engine)return;const r=this.engine.mirrorMappingToFdbk(n);r?(this.refreshSnapshotNow(),this.selectedFeedbackIdx=(((o=this.snapshot)==null?void 0:o.feedback_rules.length)??1)-1,this.scheduleSave(),this.showToast(`Mirrored to FDBK: ${r.name}`,"ok")):this.showToast("Cannot mirror this mapping to FDBK","warn")}addFeedback(n){var o;if(!this.engine)return null;const r=this.engine.addFeedback(n);return this.refreshSnapshotNow(),this.selectedFeedbackIdx=(((o=this.snapshot)==null?void 0:o.feedback_rules.length)??1)-1,this.scheduleSave(),r}replaceFeedback(n,r){if(!this.engine)return null;const o=this.engine.replaceFeedback(n,r);return this.refreshSnapshotNow(),this.scheduleSave(),o}deleteFeedback(n){var o;if(!this.engine)return;this.engine.deleteFeedback(n),this.refreshSnapshotNow();const r=((o=this.snapshot)==null?void 0:o.feedback_rules.length)??0;r===0||this.selectedFeedbackIdx===n?this.selectedFeedbackIdx=null:this.selectedFeedbackIdx!==null&&this.selectedFeedbackIdx>n?this.selectedFeedbackIdx=Math.min(this.selectedFeedbackIdx-1,r-1):this.selectedFeedbackIdx!==null&&this.selectedFeedbackIdx>=r&&(this.selectedFeedbackIdx=r-1),this.scheduleSave(),this.showToast("Feedback rule deleted","info")}deleteFeedbacks(n){var _;if(!this.engine||n.length===0)return;const r=Array.from(new Set(n)).sort((f,v)=>v-f);let o=0;for(const f of r)this.engine.deleteFeedback(f)&&(o+=1);this.refreshSnapshotNow();const l=((_=this.snapshot)==null?void 0:_.feedback_rules.length)??0;l===0?this.selectedFeedbackIdx=null:this.selectedFeedbackIdx!==null&&this.selectedFeedbackIdx>=l&&(this.selectedFeedbackIdx=l-1),this.scheduleSave(),this.showToast(`Deleted ${o} feedback rule${o===1?"":"s"}`,"info")}setFeedbacksEnabled(n,r){if(!this.engine||!this.snapshot||n.length===0)return;let o=0;for(const l of Array.from(new Set(n))){const _=this.snapshot.feedback_rules[l];_&&_.enabled!==r&&(this.engine.toggleFeedback(l),o+=1)}this.refreshSnapshotNow(),this.scheduleSave(),o>0&&this.showToast(`${r?"Enabled":"Disabled"} ${o} rule${o===1?"":"s"}`,"ok")}dupFeedbackNextTrack(n){var o;if(!this.engine)return;const r=this.engine.dupFeedbackNextTrack(n);r&&(this.refreshSnapshotNow(),this.selectedFeedbackIdx=(((o=this.snapshot)==null?void 0:o.feedback_rules.length)??1)-1,this.scheduleSave(),this.showToast(`Duplicated: ${r.name||"LED Rule"}`,"ok"))}toggleFeedback(n){var r;(r=this.engine)==null||r.toggleFeedback(n),this.refreshSnapshotNow(),this.scheduleSave()}previewFeedback(n,r=127){var o;(o=this.engine)==null||o.previewFeedback(n,r)}pushAllFeedback(){if(!this.engine)return;const n=this.engine.refreshAllFeedback();this.showToast(`PUSHED ${n} LEDs`,"ok")}startLearn(n,r){var o;this.learnHandler=r,(o=this.engine)==null||o.startLearn(n),this.refreshSnapshotNow()}stopLearn(){var n;this.learnHandler=null,(n=this.engine)==null||n.stopLearn(),this.refreshSnapshotNow()}async refreshProfilesList(){this.profiles=await this.storage.listProfiles(this.profileSort)}async setProfileSort(n){this.profileSort=n,await this.refreshProfilesList()}async createNewProfile(n){if(!this.engine)return;const r=n!=null&&n.trim()?this.storage.sanitizeName(n.trim()):await this.storage.generateProfileName(),o={schema:2,mappings:[],feedback_rules:[],snapshots:{}},l=await this.storage.saveProfile(r,o);this.engine.loadProfile(o,l,!1),this.selectedMappingIdx=null,this.selectedFeedbackIdx=null,await this.refreshProfilesList(),this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Created ${l}`,"ok")}async loadProfileByName(n){if(!this.engine)return;const r=await this.storage.loadProfile(n);if(!r){this.showToast(`Profile "${n}" not found`,"err");return}this.engine.loadProfile(r,n,!1),this.selectedMappingIdx=r.mappings.length>0?0:null,this.selectedFeedbackIdx=r.feedback_rules.length>0?0:null,this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Loaded ${n}`,"ok")}async saveActiveProfile(){var l;if(!this.engine)return;const n=((l=this.snapshot)==null?void 0:l.config.active_profile)||await this.storage.generateProfileName(),r=this.engine.exportProfile(),o=await this.storage.saveProfile(n,r);this.engine.setActiveProfileName(o),this.engine.clearDirty(),await this.refreshProfilesList(),this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Saved ${o}`,"ok")}async cloneProfile(n,r){if(!this.engine)return;const o=n?await this.storage.loadProfile(n):this.engine.exportProfile();if(!o)return;const l=r!=null&&r.trim()?this.storage.sanitizeName(r.trim()):await this.storage.generateProfileName(),_=await this.storage.saveProfile(l,o);await this.refreshProfilesList(),this.showToast(`Cloned -> ${_}`,"ok")}async renameProfile(n,r){var _;if(!this.engine)return;const o=this.storage.sanitizeName(r.trim());if(!o||o===n)return;const l=await this.storage.loadProfile(n);l&&(await this.storage.saveProfile(o,l),await this.storage.deleteProfile(n),((_=this.snapshot)==null?void 0:_.config.active_profile)===n&&(this.engine.setActiveProfileName(o),this.refreshSnapshotNow(),await this.persistSession()),await this.refreshProfilesList(),this.showToast(`Renamed -> ${o}`,"ok"))}async deleteProfileByName(n){var r;if(((r=this.snapshot)==null?void 0:r.config.active_profile)===n){this.showToast("Active profile is locked","warn");return}await this.storage.deleteProfile(n),await this.refreshProfilesList(),this.showToast(`Deleted ${n}`,"info")}async deleteProfilesByNames(n){var l;const r=(l=this.snapshot)==null?void 0:l.config.active_profile,o=Array.from(new Set(n)).filter(_=>_&&_!==r);if(o.length!==0){for(const _ of o)await this.storage.deleteProfile(_);await this.refreshProfilesList(),this.showToast(`Deleted ${o.length} profile${o.length===1?"":"s"}`,"info")}}async importYamlProfile(n,r){if(!this.engine)return{ok:!1,errors:["Engine not ready"],warnings:[]};const o=this.engine.parseYamlProfile(r);if(!o.ok||!o.data)return{ok:!1,errors:o.errors,warnings:o.warnings};const l=n.replace(/\.ya?ml$/i,""),_=await this.storage.saveProfile(l,o.data);return await this.refreshProfilesList(),this.showToast(`Imported ${_}.yaml`,"ok"),{ok:!0,errors:[],warnings:o.warnings,savedName:_}}async exportProfileAsYaml(n){var _;if(!this.engine)return null;const r=n||((_=this.snapshot)==null?void 0:_.config.active_profile)||"greipr_profile",o=n?await this.storage.loadProfile(n):this.engine.exportProfile();if(!o)return null;const l=this.engine.serializeYamlProfile(o);return{filename:`${this.storage.sanitizeFilename(r)}.yaml`,content:l}}async exportFullBackup(){return this.storage.exportBackupBundle()}async resetAllAppData(){this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=null),await this.storage.clearAllData(),typeof window<"u"&&window.location.reload()}injectDemoMidi(n,r){var o;(o=this.engine)==null||o.onMidi(n,new Uint8Array(r)),this.refreshSnapshotNow()}destroy(){var n,r;this.worker&&(this.worker.postMessage({type:"stop"}),this.worker.terminate(),this.worker=null),this.fallbackTimer&&(clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.wakeLock.destroy(),(n=this.midi)==null||n.destroy(),(r=this.engine)==null||r.destroy(),this.engine=null}}cl=new WeakMap,dl=new WeakMap,_l=new WeakMap,fl=new WeakMap,pl=new WeakMap,ml=new WeakMap,hl=new WeakMap,vl=new WeakMap,gl=new WeakMap,bl=new WeakMap,yl=new WeakMap,kl=new WeakMap,wl=new WeakMap,xl=new WeakMap,Sl=new WeakMap,El=new WeakMap,Tl=new WeakMap,Ml=new WeakMap,Al=new WeakMap,Rl=new WeakMap,Ll=new WeakMap,Cl=new WeakMap,Ol=new WeakMap,Nl=new WeakMap;const M=new Ep;var Tp=D('<span class="hold-fill svelte-a9bmwz"></span>'),Mp=D('<button type="button"><!> <span class="hold-content svelte-a9bmwz"><!></span></button>');function vi(a,n){la(n,!0);let r=St(n,"holdMs",3,360),o=St(n,"class",3,""),l=St(n,"disabled",3,!1),_=St(n,"title",3,""),f=de(!1),v=de(0),g=0,k=0,b=!1;function E(){if(!e(f))return;const ue=performance.now()-g;if(ue>=r()){m(f,!1),b=!0,m(v,0),n.onTrigger();return}const ce=Math.min(140,r()*.3);m(v,ue<=ce?0:Math.min(1,(ue-ce)/(r()-ce)),!0),k=requestAnimationFrame(E)}function Y(ue){l()||(ue.preventDefault(),m(f,!0),b=!1,m(v,0),g=performance.now(),k=requestAnimationFrame(E))}function K(){k&&cancelAnimationFrame(k),e(f)&&!b&&n.onTap&&n.onTap(),m(f,!1),m(v,0)}function X(){k&&cancelAnimationFrame(k),m(f,!1),m(v,0)}var ne=Mp(),U=w(ne);{var te=ue=>{var ce=Tp();let ve;Z(()=>ve=Pa(ce,"",ve,{width:`${e(v)*100}%`})),A(ue,ce)};oe(U,ue=>{e(v)>0&&ue(te)})}var q=h(U,2),O=w(q);Cf(O,()=>n.children),Z(()=>{le(ne,1,`hold-btn ${o()??""}`,"svelte-a9bmwz"),ne.disabled=l(),he(ne,"title",_())}),I("pointerdown",ne,Y),I("pointerup",ne,K),Lt("pointerleave",ne,X),Lt("pointercancel",ne,X),I("contextmenu",ne,ue=>ue.preventDefault()),A(a,ne),ia()}Va(["pointerdown","pointerup","contextmenu"]);var Ap=D('<button type="button"> </button>'),Rp=D('<div class="modal-backdrop svelte-1efofyg" role="dialog" aria-modal="true"><div class="modal-card svelte-1efofyg"><div class="modal-title svelte-1efofyg"> </div> <div class="modal-msg svelte-1efofyg"> </div> <div class="modal-actions svelte-1efofyg"><button type="button">CANCEL</button> <!> <button type="button"> </button></div></div></div>');function Lp(a,n){la(n,!0);const r=L(()=>M.confirmDialog);async function o(){if(!e(r))return;const g=e(r).onConfirm;M.closeConfirm(),await g()}async function l(){var k;if(!((k=e(r))!=null&&k.onSecondary))return;const g=e(r).onSecondary;M.closeConfirm(),await g()}var _=Mr(),f=hn(_);{var v=g=>{var k=Rp(),b=w(k),E=w(b),Y=ae(E,!0),K=h(E,2),X=ae(K,!0),ne=h(K,2),U=w(ne),te=h(U,2);{var q=ce=>{var ve=Ap(),ye=ae(ve,!0);Z(()=>{le(ve,1,Nu(e(r).secondaryDanger?"danger":"")),se(ye,e(r).secondaryLabel)}),I("click",ve,l),A(ce,ve)};oe(te,ce=>{e(r).secondaryLabel&&e(r).onSecondary&&ce(q)})}var O=h(te,2),ue=ae(O,!0);Z(()=>{he(k,"aria-label",e(r).title),se(Y,e(r).title),se(X,e(r).message),le(O,1,Nu(e(r).danger?"danger":"primary")),se(ue,e(r).confirmLabel??"CONFIRM")}),I("click",U,()=>M.closeConfirm()),I("click",O,o),A(g,k)};oe(f,g=>{e(r)&&g(v)})}A(a,_),ia()}Va(["click"]);var Cp=D('<div role="status" aria-live="polite"><div class="sync-badge svelte-1h196cd"><span class="spinner svelte-1h196cd"></span> <span> </span></div></div>');function Op(a,n){la(n,!0);const r=220,o=150;let l=de(!1),_=de(!1),f=de("SYNCING DT2..."),v=null,g=null;function k(){v&&(clearTimeout(v),v=null),g&&(clearTimeout(g),g=null)}Ar(()=>{n.active?(k(),n.status?m(f,n.status.toUpperCase(),!0):e(_)||m(f,"SYNCING DT2..."),m(_,!0),m(l,!0)):e(_)&&!v&&(v=setTimeout(()=>{v=null,m(l,!1),g=setTimeout(()=>{g=null,m(_,!1)},o)},r))}),Ar(()=>()=>k());var b=Mr(),E=hn(b);{var Y=K=>{var X=Cp();let ne;var U=w(X),te=h(w(U),2),q=ae(te,!0);Z(()=>{ne=le(X,1,"sync-scrim svelte-1h196cd",null,ne,{"is-visible":e(l)}),se(q,e(f))}),A(K,X)};oe(E,K=>{e(_)&&K(Y)})}A(a,b),ia()}var Np=D('<div class="numpad-mode-bar svelte-yuzpsb" role="tablist" aria-label="Entry mode"><button type="button" role="tab">NUMPAD</button> <button type="button" role="tab">GUIDED</button></div>'),Hu=D("<span> </span>"),Pp=D('<span class="nd-slot svelte-yuzpsb"><!></span>'),Ip=D('<span class="range-err svelte-yuzpsb"> </span>'),Fp=D('<span class="numpad-label svelte-yuzpsb"> <strong class="fmt-hint svelte-yuzpsb"> </strong></span>'),Dp=D('<span class="numpad-label svelte-yuzpsb"> </span>'),qp=D('<button type="button" title="Toggle positive / negative sign"> </button>'),Up=D('<button type="button"> </button>'),Bp=D('<div class="guided-na svelte-yuzpsb"> </div>'),jp=D('<button type="button"><span class="go-label truncate svelte-yuzpsb"> </span> <span class="go-raw tabular svelte-yuzpsb"> </span></button>'),Yp=D('<div class="guided-enums svelte-yuzpsb"></div>'),Gp=D('<button type="button"><span class="gp-pct svelte-yuzpsb"> </span> <span class="gp-val tabular svelte-yuzpsb"> </span></button>'),Vp=D('<div class="guided-cont svelte-yuzpsb"><div class="guided-param-title svelte-yuzpsb"><span> </span> <span class="tabular"> </span></div> <div class="guided-presets svelte-yuzpsb"></div></div>'),$p=D('<div class="guided-body svelte-yuzpsb"><div class="guided-machines svelte-yuzpsb"></div> <div class="guided-content scroll-y svelte-yuzpsb"><!></div> <div class="guided-actions svelte-yuzpsb"><button type="button" class="nkey nkey-cancel svelte-yuzpsb">CANCEL</button> <button type="button" class="nkey nkey-ok svelte-yuzpsb">OK</button></div></div>'),Hp=D('<div class="numpad-grid svelte-yuzpsb" role="group" aria-label="Numeric ortholinear keypad"><button type="button" class="nkey svelte-yuzpsb">0</button> <button type="button" class="nkey svelte-yuzpsb">1</button> <button type="button" class="nkey svelte-yuzpsb">2</button> <button type="button" class="nkey svelte-yuzpsb">3</button> <button type="button" class="nkey svelte-yuzpsb">4</button> <button type="button" class="nkey svelte-yuzpsb">5</button> <button type="button" class="nkey svelte-yuzpsb">6</button> <button type="button" class="nkey svelte-yuzpsb">7</button> <button type="button" class="nkey svelte-yuzpsb">8</button> <button type="button" class="nkey svelte-yuzpsb">9</button> <button type="button" class="nkey nkey-fn svelte-yuzpsb" aria-label="Backspace">BKSP</button> <button type="button" class="nkey nkey-fn svelte-yuzpsb">CLR</button> <button type="button" class="nkey nkey-cancel svelte-yuzpsb">CANCEL</button> <button type="button" class="nkey nkey-ok svelte-yuzpsb">OK</button></div>'),zp=D('<div class="numpad-stage svelte-yuzpsb" role="dialog" aria-modal="true"><!> <div role="slider" tabindex="0" title="Drag anywhere in value area to adjust"><button type="button" class="disp-step disp-dec svelte-yuzpsb">−</button> <div class="disp-center svelte-yuzpsb"><span aria-hidden="true">▴</span> <div class="numpad-digits tabular svelte-yuzpsb"><!> <!></div> <div class="numpad-caption svelte-yuzpsb"><!></div> <!> <span aria-hidden="true">▾</span></div> <button type="button" class="disp-step disp-inc svelte-yuzpsb">+</button></div> <!></div>');function Kp(a,n){la(n,!0);let r=St(n,"digits",19,()=>Math.max(3,String(Math.max(Math.abs(n.min),Math.abs(n.max))).length)),o=St(n,"guidedParam",3,null),l=St(n,"formatValue",3,void 0);const _=L(()=>n.min<0),f=L(()=>{var J;return((J=o())==null?void 0:J.machines)??[]}),v=L(()=>e(f).length>0);let g=de("numpad"),k=de(0);const b=L(()=>e(f)[e(k)]??null);let E=de(""),Y=de(1),K=de(!0);const X=L(()=>Math.max(r(),String(Math.max(Math.abs(n.min),Math.abs(n.max))).length));Ar(()=>{const J=Math.max(n.min,Math.min(n.max,Math.round(n.value)));m(Y,J<0?-1:1,!0),m(E,String(Math.abs(J)),!0),m(K,!0),m(g,"numpad"),m(k,0)});const ne=L(()=>{if(e(E).length===0)return null;const J=Number(e(E));return Number.isFinite(J)?J===0?0:e(Y)*J:null}),U=L(()=>e(g)==="guided"&&e(b)&&!e(b).na?e(b).min:n.min),te=L(()=>e(g)==="guided"&&e(b)&&!e(b).na?e(b).max:n.max),q=L(()=>e(ne)!==null&&Number.isFinite(e(ne))&&e(ne)>=e(U)&&e(ne)<=e(te)),O=L(()=>e(ne)!==null&&Number.isFinite(e(ne))?Math.max(e(U),Math.min(e(te),Math.round(e(ne)))):e(U)),ue=L(()=>{if(e(g)==="guided"&&o()&&e(b))return M.formatParamValue(o().id,e(O),e(b).machine);if(l()){const J=l()(e(O));if(J!==String(e(O)))return J}return null});let ce=de("none"),ve=de(qr([])),ye=Number.NaN,fe="";const $e=L(()=>{const J=e(E).length>0?e(E):"",Ee=Math.max(0,r()-J.length);return"0".repeat(Ee)+J});Ar(()=>{const J=e($e),Ee=e(ne)??0;if(fe===""||fe.length!==J.length){m(ve,Array.from({length:J.length},()=>0),!0),m(ce,"none"),fe=J,ye=Ee;return}if(J!==fe){m(ce,Ee>=ye?"up":"down",!0);const Xe=e(ve).slice();for(let Oe=0;Oe<J.length;Oe++)J[Oe]!==fe[Oe]&&(Xe[Oe]=(Xe[Oe]??0)+1);m(ve,Xe,!0),fe=J,ye=Ee}});const be=L(()=>{const J=e(E).length>0?e(E):"",Ee=Math.max(0,r()-J.length),Xe=e($e);let Oe=!1;return Xe.split("").map((Ue,kn)=>{const sn=kn===Xe.length-1,rn=kn<Ee;return!rn&&Ue!=="0"&&(Oe=!0),{ch:Ue,isLeadingZero:rn||!Oe&&!sn&&Ue==="0",key:e(ve)[kn]??0}})});function W(J){const Ee=Math.max(e(U),Math.min(e(te),Math.round(J)));m(K,!1),m(Y,Ee<0?-1:1,!0),m(E,String(Math.abs(Ee)),!0)}function Qe(){e(_)&&(m(K,!1),m(Y,e(Y)===1?-1:1,!0),e(E)===""&&m(E,"0"))}function ln(J){const Ee=e(ne)!==null&&Number.isFinite(e(ne))?Math.round(e(ne)):e(U);W(Ee+J)}function Ne(J){if(e(K)){m(E,J,!0),m(K,!1);return}if(e(E)==="0"){m(E,J,!0);return}e(E).length>=e(X)||m(E,e(E)+J)}function Dn(){m(K,!1),e(E).length<=1?(m(E,""),m(Y,1)):m(E,e(E).slice(0,-1),!0)}function Nn(){m(K,!1),m(E,""),m(Y,1)}function Ln(){!e(q)||e(ne)===null||n.onConfirm(e(ne))}let Jn=null,Kn=null;function un(){Jn&&(clearTimeout(Jn),Jn=null),Kn&&(clearInterval(Kn),Kn=null)}function Ae(J,Ee){Ee.preventDefault(),Ee.stopPropagation(),J(),un(),Jn=setTimeout(()=>{Kn=setInterval(J,65)},320)}function He(J){Ae(Dn,J)}let ze=!1,$=de(!1),i=de(null),c=0,C=0,N=0,P=-1;const B=L(()=>{const J=Math.max(1,e(te)-e(U));return J<=20?14:J<=140?5.5:1.5});function Te(J){var Ee;(Ee=J.target)!=null&&Ee.closest("button")||(J.preventDefault(),ze=!0,m($,!1),m(i,null),c=J.clientX,C=J.clientY,N=e(O),P=J.pointerId,J.currentTarget.setPointerCapture(J.pointerId))}function Se(J){if(!ze||J.pointerId!==P)return;const Ee=J.clientX-c,Xe=C-J.clientY,Oe=Math.abs(Xe)>=Math.abs(Ee)?Xe:Ee;if(!e($)&&Math.hypot(Ee,Xe)>=6&&m($,!0),!e($))return;const kn=e(te)-e(U)>500&&Math.abs(Oe)>80?3:1,sn=Math.trunc(Oe/e(B)*kn),rn=Math.max(e(U),Math.min(e(te),N+sn));(rn!==e(O)||e(E)===""||!e(q))&&(m(i,rn>=e(O)?"up":"down",!0),W(rn))}function re(J){!ze||J.pointerId!==P||(ze=!1,m($,!1),m(i,null),P=-1)}function pe(J){if(!(J.metaKey||J.ctrlKey||J.altKey)){if(J.key==="Escape"){J.preventDefault(),J.stopPropagation(),n.onCancel();return}if(J.key==="Enter"){J.preventDefault(),J.stopPropagation(),Ln();return}if(J.key==="Backspace"){J.preventDefault(),J.stopPropagation(),Dn();return}if(J.key==="ArrowUp"||J.key==="ArrowRight"||J.key==="+"){J.preventDefault(),J.stopPropagation(),ln(1);return}if(J.key==="ArrowDown"||J.key==="ArrowLeft"||J.key==="-"){J.preventDefault(),J.stopPropagation(),ln(-1);return}/^[0-9]$/.test(J.key)&&(J.preventDefault(),J.stopPropagation(),Ne(J.key))}}Ls(()=>{window.addEventListener("keydown",pe,!0)}),qs(()=>{un(),window.removeEventListener("keydown",pe,!0)});function Ce(J){const Ee=String(Math.abs(J)).padStart(r(),"0");return J<0?`-${Ee}`:Ee}var Ke=zp(),ke=w(Ke);{var Ie=J=>{var Ee=Np(),Xe=w(Ee);let Oe;var Ue=h(Xe,2);let kn;Z(()=>{he(Xe,"aria-selected",e(g)==="numpad"),Oe=le(Xe,1,"mode-tab svelte-yuzpsb",null,Oe,{active:e(g)==="numpad"}),he(Ue,"aria-selected",e(g)==="guided"),kn=le(Ue,1,"mode-tab svelte-yuzpsb",null,kn,{active:e(g)==="guided"})}),I("click",Xe,()=>m(g,"numpad")),I("click",Ue,()=>{m(g,"guided"),e(b)&&!e(b).na&&W(Math.max(e(b).min,Math.min(e(b).max,e(O))))}),A(J,Ee)};oe(ke,J=>{e(v)&&J(Ie)})}var Be=h(ke,2);let fn;var qn=w(Be),Vn=h(qn,2),gr=w(Vn);let Rr;var br=h(gr,2),_t=w(br);{var ge=J=>{var Ee=Hu();let Xe;var Oe=ae(Ee,!0);Z(()=>{Xe=le(Ee,1,"nd-sign svelte-yuzpsb",null,Xe,{dim:e(ne)===0||e(E).length===0}),se(Oe,e(Y)<0?"−":"+")}),A(J,Ee)};oe(_t,J=>{e(_)&&J(ge)})}var Re=h(_t,2);rt(Re,17,()=>e(be),ar,(J,Ee)=>{var Xe=Pp(),Oe=w(Xe);Is(Oe,()=>e(Ee).key,Ue=>{var kn=Hu();let sn;var rn=ae(kn,!0);Z(()=>{sn=le(kn,1,"nd-char svelte-yuzpsb",null,sn,{dim:e(Ee).isLeadingZero||e(E).length===0,"roll-up":e(ce)==="up"&&e(Ee).key>0,"roll-down":e(ce)==="down"&&e(Ee).key>0}),se(rn,e(Ee).ch)}),A(Ue,kn)}),A(J,Xe)});var _e=h(br,2),Tn=w(_e);{var bt=J=>{var Ee=Ip(),Xe=ae(Ee);Z((Oe,Ue)=>se(Xe,`${n.title??""} · ${Oe??""}..${Ue??""}`),[()=>Ce(e(U)),()=>Ce(e(te))]),A(J,Ee)},et=J=>{var Ee=Fp(),Xe=w(Ee),Oe=h(Xe),Ue=ae(Oe,!0);Z(()=>{se(Xe,`${n.title??""} · `),se(Ue,e(ue))}),A(J,Ee)},z=J=>{var Ee=Dp(),Xe=ae(Ee,!0);Z(()=>se(Xe,n.title)),A(J,Ee)};oe(Tn,J=>{!e(q)&&e(E).length>0?J(bt):e(ue)?J(et,1):J(z,-1)})}var we=h(_e,2);{var $n=J=>{var Ee=qp();let Xe;var Oe=ae(Ee);Z(()=>{Xe=le(Ee,1,"sign-toggle-btn svelte-yuzpsb",null,Xe,{"is-neg":e(Y)<0}),se(Oe,`SIGN: ${e(Y)<0?"−":"+"}`)}),I("click",Ee,Qe),A(J,Ee)};oe(we,J=>{e(_)&&e(g)==="numpad"&&J($n)})}var ft=h(we,2);let sr;var It=h(Vn,2),cr=h(Be,2);{var xe=J=>{var Ee=$p(),Xe=w(Ee);rt(Xe,23,()=>e(f),We=>We.machine,(We,Ze,je)=>{var wn=Up();let Pn;var F=ae(wn,!0);Z(()=>{Pn=le(wn,1,"gm-tab svelte-yuzpsb",null,Pn,{active:e(je)===e(k)}),se(F,e(Ze).machine_label)}),I("click",wn,()=>{m(k,e(je),!0),e(Ze).na||W(Math.max(e(Ze).min,Math.min(e(Ze).max,e(O))))}),A(We,wn)});var Oe=h(Xe,2),Ue=w(Oe);{var kn=We=>{var Ze=Mr(),je=hn(Ze);{var wn=En=>{var an=Bp(),pt=ae(an);Z(Ht=>se(pt,`NOT USED ON ${Ht??""}`),[()=>e(b).machine_label.toUpperCase()]),A(En,an)},Pn=En=>{var an=Yp();rt(an,21,()=>e(b).values,ar,(pt,Ht,Ft)=>{const Et=L(()=>e(b).min+Ft);var Qn=jp();let Ye;var Gt=w(Qn),mt=ae(Gt,!0),Yn=h(Gt,2),at=ae(Yn,!0);Z(en=>{Ye=le(Qn,1,"guided-opt svelte-yuzpsb",null,Ye,{active:e(O)===e(Et)}),se(mt,e(Ht).label||e(Ht).short),se(at,en)},[()=>String(e(Et)).padStart(3,"0")]),I("click",Qn,()=>W(e(Et))),A(pt,Qn)}),A(En,an)},F=En=>{var an=Vp(),pt=w(an),Ht=w(pt),Ft=ae(Ht,!0),Et=h(Ht,2),Qn=ae(Et),Ye=h(pt,2);rt(Ye,20,()=>[0,.25,.5,.75,1],ar,(Gt,mt)=>{const Yn=L(()=>Math.round(e(b).min+(e(b).max-e(b).min)*mt));var at=Gp();let en;var dn=w(at),Hn=ae(dn),_n=h(dn,2),on=ae(_n,!0);Z((Bn,vn)=>{en=le(at,1,"guided-preset svelte-yuzpsb",null,en,{active:e(O)===e(Yn)}),se(Hn,`${Bn??""}%`),se(on,vn)},[()=>Math.round(mt*100),()=>o()?M.formatParamValue(o().id,e(Yn),e(b).machine):e(Yn)]),I("click",at,()=>W(e(Yn))),A(Gt,at)}),Z(Gt=>{se(Ft,Gt),se(Qn,`${e(b).min??""}..${e(b).max??""}`)},[()=>e(b).label.toUpperCase()]),A(En,an)};oe(je,En=>{e(b).na?En(wn):e(b).values&&e(b).values.length>0?En(Pn,1):En(F,-1)})}A(We,Ze)};oe(Ue,We=>{e(b)&&We(kn)})}var sn=h(Oe,2),rn=w(sn),Un=h(rn,2);Z(We=>Un.disabled=We,[()=>{var We;return!e(q)||!!((We=e(b))!=null&&We.na)}]),I("click",rn,function(...We){var Ze;(Ze=n.onCancel)==null||Ze.apply(this,We)}),I("click",Un,Ln),A(J,Ee)},cn=J=>{var Ee=Hp(),Xe=w(Ee),Oe=h(Xe,2),Ue=h(Oe,2),kn=h(Ue,2),sn=h(kn,2),rn=h(sn,2),Un=h(rn,2),We=h(Un,2),Ze=h(We,2),je=h(Ze,2),wn=h(je,2),Pn=h(wn,2),F=h(Pn,2),En=h(F,2);Z(()=>En.disabled=!e(q)),I("pointerdown",Xe,an=>{an.preventDefault(),Ne("0")}),I("pointerdown",Oe,an=>{an.preventDefault(),Ne("1")}),I("pointerdown",Ue,an=>{an.preventDefault(),Ne("2")}),I("pointerdown",kn,an=>{an.preventDefault(),Ne("3")}),I("pointerdown",sn,an=>{an.preventDefault(),Ne("4")}),I("pointerdown",rn,an=>{an.preventDefault(),Ne("5")}),I("pointerdown",Un,an=>{an.preventDefault(),Ne("6")}),I("pointerdown",We,an=>{an.preventDefault(),Ne("7")}),I("pointerdown",Ze,an=>{an.preventDefault(),Ne("8")}),I("pointerdown",je,an=>{an.preventDefault(),Ne("9")}),I("pointerdown",wn,He),I("pointerup",wn,un),Lt("pointerleave",wn,un),Lt("pointercancel",wn,un),I("pointerdown",Pn,an=>{an.preventDefault(),Nn()}),I("click",F,function(...an){var pt;(pt=n.onCancel)==null||pt.apply(this,an)}),I("click",En,Ln),A(J,Ee)};oe(cr,J=>{e(g)==="guided"&&e(v)?J(xe):J(cn,-1)})}Z(()=>{he(Ke,"aria-label",n.title),fn=le(Be,1,"numpad-display svelte-yuzpsb",null,fn,{invalid:!e(q)&&e(E).length>0,fresh:e(K),scrubbing:e($)}),he(Be,"aria-label",n.title),he(Be,"aria-valuemin",e(U)),he(Be,"aria-valuemax",e(te)),he(Be,"aria-valuenow",e(O)),qn.disabled=e(q)&&e(O)<=e(U),he(qn,"aria-label",`Decrease ${n.title??""}`),Rr=le(gr,1,"vert-arrow svelte-yuzpsb",null,Rr,{lit:e($)&&e(i)==="up"}),sr=le(ft,1,"vert-arrow svelte-yuzpsb",null,sr,{lit:e($)&&e(i)==="down"}),It.disabled=e(q)&&e(O)>=e(te),he(It,"aria-label",`Increase ${n.title??""}`)}),I("pointerdown",Be,Te),I("pointermove",Be,Se),I("pointerup",Be,re),Lt("pointercancel",Be,re),I("contextmenu",Be,J=>J.preventDefault()),I("pointerdown",qn,J=>Ae(()=>ln(-1),J)),I("pointerup",qn,un),Lt("pointerleave",qn,un),Lt("pointercancel",qn,un),I("contextmenu",qn,J=>J.preventDefault()),I("pointerdown",It,J=>Ae(()=>ln(1),J)),I("pointerup",It,un),Lt("pointerleave",It,un),Lt("pointercancel",It,un),I("contextmenu",It,J=>J.preventDefault()),A(a,Ke),ia()}Va(["click","pointerdown","pointermove","pointerup","contextmenu"]);var Xp=D('<button type="button" role="option"><span class="opt-code tabular svelte-19f4smy"> </span> <span class="opt-label truncate svelte-19f4smy"> </span></button>'),Wp=D('<div class="select-stage svelte-19f4smy" role="dialog" aria-modal="true"><div class="select-list scroll-y svelte-19f4smy" role="listbox"><!> <button type="button" class="select-item select-back svelte-19f4smy"><span class="back-label svelte-19f4smy">← BACK</span></button></div></div>');function Jp(a,n){la(n,!0);function r(v){v.metaKey||v.ctrlKey||v.altKey||v.key==="Escape"&&(v.preventDefault(),v.stopPropagation(),n.onCancel())}Ls(()=>{window.addEventListener("keydown",r,!0)}),qs(()=>{window.removeEventListener("keydown",r,!0)});var o=Wp(),l=w(o),_=w(l);rt(_,17,()=>n.options,v=>v.value,(v,g)=>{const k=L(()=>e(g).value===n.value);var b=Xp();let E;var Y=w(b),K=ae(Y,!0),X=h(Y,2),ne=ae(X,!0);Z(()=>{E=le(b,1,"select-item svelte-19f4smy",null,E,{selected:e(k)}),he(b,"aria-selected",e(k)),se(K,e(g).code),se(ne,e(g).label)}),I("click",b,()=>n.onSelect(e(g).value)),A(v,b)});var f=h(_,2);Z(()=>{he(o,"aria-label",n.title),he(l,"aria-label",n.title)}),I("click",f,function(...v){var g;(g=n.onCancel)==null||g.apply(this,v)}),A(a,o),ia()}Va(["click"]);function Qp(a,n,r){var l,_;if(n&&r>.005)return 7;if(!a)return 0;if(a.macro_count>=4)return 7;if(a.macro_count>=2)return 6;switch(a.section||((_=(l=a.targets)==null?void 0:l[0])==null?void 0:_.section)||""){case"Filter":return 0;case"Source":case"Trig":return 1;case"Amp":case"Track":return 2;case"LFO 1":case"LFO 2":case"LFO 3":return 3;case"Delay":case"Reverb":case"Chorus":return 4;case"FX":case"Mixer":return 5;case"sys":return 7;default:return 0}}const Zp=`
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,em=`
precision highp float;

uniform vec2  u_res;
uniform float u_time;
uniform float u_modeA;
uniform float u_modeB;
uniform float u_mix;
uniform vec4  u_vals;      // damped target norms v0..v3
uniform float u_src;       // damped source physical norm
uniform float u_lag;       // slower trailing value for echo/inertia
uniform float u_energy;    // kinetic velocity burst 0..1
uniform float u_dither;    // pixel size of dither cells

const float PI = 3.14159265359;
const float TAU = 6.28318530718;

// Exact 3-color Marathon LIVE palette
const vec3 COL_BLACK = vec3(0.027, 0.043, 0.008); // #070b02 (--stage-bg)
const vec3 COL_WHITE = vec3(0.84,  0.86,  0.82);  // crisp optical off-white
const vec3 COL_LIME  = vec3(0.753, 0.996, 0.016); // #c0fe04 (Acid Lime)

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

// Procedural 8x8 Bayer ordered dithering matrix (returns 0.0 .. 0.984375)
float bayer2(vec2 p) {
  vec2 f = floor(mod(p, 2.0));
  return mod(2.0 * f.x + f.y + 2.0 * f.x * f.y, 4.0) * 0.25;
}

float bayer4(vec2 p) {
  return bayer2(p * 0.5) * 0.25 + bayer2(p);
}

float bayer8(vec2 p) {
  return bayer4(p * 0.5) * 0.25 + bayer2(p);
}

// -----------------------------------------------------------------------------
// Mode 0: FRESNEL IRIS (Filter)
// Optical concentric refraction rings with sweeping caustic lens crest
// -----------------------------------------------------------------------------
vec2 modeIris(vec2 p, float t) {
  float v0 = u_vals.x;
  float v1 = u_vals.y;
  float e  = u_energy;

  vec2 q = p * rot(t * 0.09 + v0 * 0.65);
  float r = length(q);
  float ang = atan(q.y, q.x);

  // Anamorphic optical warp
  float warp = 0.08 * sin(ang * 3.0 + t * 0.7) * (0.4 + v0 * 0.9);
  float rw = r + warp;

  float freq = mix(10.0, 26.0, v0);
  float phase = rw * freq - t * (0.9 + e * 1.4) - v0 * 5.0;
  float rings = 0.5 + 0.5 * cos(phase);
  rings = pow(rings, 1.35);

  // Aperture ring that opens/closes with filter cutoff
  float aperture = mix(0.24, 0.88, v0);
  float lensEdge = exp(-abs(rw - aperture) * 14.0);
  float innerShade = smoothstep(aperture + 0.55, 0.0, rw);

  // Optical refraction slices
  float caustic = 0.5 + 0.5 * cos(ang * 6.0 - rw * 12.0 + t * 0.6 + v1 * 3.0);
  float lum = rings * (0.28 + 0.46 * innerShade) + lensEdge * 0.45;
  lum *= smoothstep(1.45, 0.15, r);

  float accent = lensEdge * (0.52 + 0.45 * e) + pow(rings * caustic, 3.0) * (0.22 + 0.45 * e) * smoothstep(1.1, 0.2, r);
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 1: STEPPED MONOLITHS (Source / Trig)
// Isometric precision-sliced geometric pillars rising & shifting with value
// -----------------------------------------------------------------------------
vec2 modeMonolith(vec2 p, float t) {
  float v0 = u_vals.x;
  float e  = u_energy;

  // Isometric projection coordinates
  vec2 q = p * 2.4;
  vec2 iso = vec2(q.x * 0.866 + q.y * 0.5, -q.x * 0.866 + q.y * 0.5);
  float scale = mix(1.3, 2.5, v0);
  iso *= scale;
  iso += vec2(t * 0.14, -t * 0.11);

  vec2 cell = floor(iso);
  vec2 f = fract(iso) - 0.5;

  // Deterministic pillar height modulated by traveling wave & v0
  float wave = sin(cell.x * 0.75 + t * 0.65 + v0 * 4.5) * cos(cell.y * 0.75 - t * 0.52);
  float h = 0.5 + 0.5 * wave;
  float stepH = floor(h * 5.0) / 5.0;

  // Stepped diamond facet SDF
  float d = max(abs(f.x), abs(f.y));
  float slice = smoothstep(0.46, 0.42, d);
  float bevel = smoothstep(0.42, 0.18, d);
  float rim = smoothstep(0.46, 0.41, d) - smoothstep(0.38, 0.33, d);

  // Shading across left/right faces of each stepped prism
  float face = step(f.y, f.x) * 0.28 + 0.72;
  float vig = smoothstep(1.45, 0.18, length(p));

  float lum = slice * (0.16 + 0.62 * stepH * face + 0.15 * bevel) * vig;
  float topCrest = smoothstep(0.68 - e * 0.18, 0.96, h) * slice;
  float accent = (topCrest * (0.48 + 0.45 * e) + rim * (0.18 + 0.55 * e) * stepH) * vig;
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 2: KINETIC MOIRE LOUVERS (Amp / Track)
// Overlapping optical blinds creating sweeping moire interference bands
// -----------------------------------------------------------------------------
vec2 modeLouvers(vec2 p, float t) {
  float v0 = u_vals.x;
  float src = u_src;
  float e = u_energy;

  // Grating A: steady precision vertical-tilted louvers
  vec2 pA = p * rot(0.18 + sin(t * 0.15) * 0.08);
  float gA = 0.5 + 0.5 * sin(pA.x * 34.0 + t * 0.55);

  // Grating B: tilted & scaled by parameter value (creating optical moire)
  float tilt = mix(-0.42, 0.42, v0) + 0.14 * cos(t * 0.22);
  vec2 pB = p * rot(tilt);
  float density = mix(24.0, 44.0, v0);
  float gB = 0.5 + 0.5 * sin(pB.x * density - t * 0.45 + src * 4.0);

  // Shutter openness driven by level/mute
  float shutter = smoothstep(0.08, 0.92, v0);
  float moire = gA * gB;
  float bands = 0.5 + 0.5 * cos((pA.x - pB.x) * 14.0 + t * 0.7);

  float vig = smoothstep(1.5, 0.15, length(p));
  float lum = mix(gA * 0.28, moire * 0.88 + bands * 0.18, 0.35 + 0.65 * shutter) * vig;

  // Crisp optical lime peaks where both gratings align constructively
  float peak = smoothstep(0.76 - e * 0.16, 0.99, moire);
  float accent = peak * (0.35 + 0.65 * e + 0.25 * shutter) * vig;
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 3: TWISTED RIBBON (LFO 1 / 2 / 3)
// Spatial twisted ribbon / harmonic Lissajous wave ribbons in perspective
// -----------------------------------------------------------------------------
vec2 modeRibbon(vec2 p, float t) {
  float v0 = u_vals.x;
  float e  = u_energy;

  vec2 q = p * rot(0.25 * sin(t * 0.2));
  float twist = mix(2.2, 7.5, v0);
  float amp = mix(0.22, 0.56, v0);

  float lum = 0.0;
  float accent = 0.0;

  // 5 layered harmonic ribbon strands
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float ph = fi * 0.62 + t * (0.75 + e * 0.65);
    float waveY = sin(q.x * twist + ph) * amp * cos(q.x * 1.4 - t * 0.35 + fi * 0.4);
    float width = 0.028 + 0.045 * (0.5 + 0.5 * cos(q.x * twist * 0.5 + ph));
    float d = abs(q.y - waveY);
    float body = smoothstep(width, width * 0.15, d);
    float edge = smoothstep(width * 1.3, width * 0.75, d) - smoothstep(width * 0.75, width * 0.3, d);

    float depthShade = 0.45 + 0.55 * (fi / 4.0);
    lum = max(lum, body * depthShade * 0.78);
    accent = max(accent, edge * (0.35 + 0.55 * e) + body * step(3.5, fi) * (0.28 + 0.45 * e));
  }

  // Subtle geometric horizon scanlines
  float scan = 0.5 + 0.5 * sin(q.y * 42.0);
  lum += scan * 0.08 * smoothstep(1.3, 0.1, length(p));
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 4: ECHO FRAMES (Delay / Reverb / Chorus)
// Perspective nested geometric frames with trailing inertia echo
// -----------------------------------------------------------------------------
vec2 modeEcho(vec2 p, float t) {
  float v0 = u_vals.x;
  float lag = u_lag;
  float e = u_energy;

  float lum = 0.0;
  float accent = 0.0;

  for (int i = 0; i < 7; i++) {
    float fi = float(i) / 6.0;
    // Inner frames lag behind outer frames — literal visual delay tail
    float valMix = mix(v0, lag, fi);
    float angle = (fi - 0.5) * mix(0.25, 1.35, valMix) + t * 0.14 * (1.0 - fi * 0.5);
    vec2 q = p * rot(angle);

    float sz = mix(0.95, 0.14, fi) * (0.85 + 0.25 * valMix);
    vec2 b = abs(q) - vec2(sz);
    float d = abs(max(b.x, b.y));

    float thick = mix(0.022, 0.011, fi);
    float frame = smoothstep(thick * 2.2, thick * 0.2, d);
    float halo = exp(-d * 18.0) * 0.22;

    float fade = 1.0 - fi * 0.45;
    lum = max(lum, (frame * 0.82 + halo) * fade);

    // Leading edge frame & trailing delta flash acid lime
    float delta = abs(v0 - lag);
    float leadGlow = frame * (smoothstep(0.45, 0.0, fi) * (0.28 + 0.55 * e) + delta * 1.4);
    accent = max(accent, leadGlow);
  }

  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 5: FRACTURED GRID (Track FX / Mixer)
// Quantized Swiss optical grid breaking into stepped halftone cells
// -----------------------------------------------------------------------------
vec2 modeGrid(vec2 p, float t) {
  float v0 = u_vals.x;
  float e = u_energy;

  // Quantization steps increase with overdrive / bit reduction / comp
  float cells = mix(6.0, 18.0, v0);
  vec2 q = p * rot(0.08 * sin(t * 0.25));
  vec2 cid = floor(q * cells);
  vec2 cf = fract(q * cells) - 0.5;

  // Displaced wave across quantized blocks
  float shift = sin(cid.x * 0.6 + t * 0.9) * cos(cid.y * 0.6 - t * 0.7) * (0.18 + 0.42 * v0);
  float cellEnergy = 0.5 + 0.5 * sin((cid.x - cid.y) * 0.45 + t * 1.1 + v0 * 5.0);

  // Diagonal hatch / box inside each cell scaled by energy
  float box = max(abs(cf.x + shift * 0.2), abs(cf.y - shift * 0.2));
  float dotSz = mix(0.14, 0.44, cellEnergy * (0.4 + 0.6 * v0));
  float fill = smoothstep(dotSz + 0.04, dotSz - 0.04, box);

  // Hairline structural grid lines
  float gridLine = smoothstep(0.46, 0.5, max(abs(cf.x), abs(cf.y)));
  float vig = smoothstep(1.5, 0.15, length(p));

  float lum = (fill * 0.68 + gridLine * 0.24) * vig;
  float hotCell = smoothstep(0.78 - e * 0.22, 0.98, cellEnergy) * fill;
  float accent = (hotCell * (0.45 + 0.55 * e) + gridLine * e * 0.35) * vig;
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 6: POLARITY INTERFERENCE (Macros: 2-3 targets)
// Multi-center optical wave interference driven simultaneously by v0, v1, v2
// -----------------------------------------------------------------------------
vec2 modePolarity(vec2 p, float t) {
  float v0 = u_vals.x;
  float v1 = u_vals.y;
  float v2 = u_vals.z;
  float e  = u_energy;

  float rad = 0.42;
  vec2 c0 = vec2(cos(t * 0.26), sin(t * 0.26)) * rad * (0.45 + 0.75 * v0);
  vec2 c1 = vec2(cos(t * 0.26 + 2.094), sin(t * 0.26 + 2.094)) * rad * (0.45 + 0.75 * v1);
  vec2 c2 = vec2(cos(t * 0.26 + 4.188), sin(t * 0.26 + 4.188)) * rad * (0.45 + 0.75 * v2);

  float d0 = length(p - c0);
  float d1 = length(p - c1);
  float d2 = length(p - c2);

  float w0 = cos(d0 * mix(12.0, 24.0, v0) - t * 1.1);
  float w1 = cos(d1 * mix(12.0, 24.0, v1) - t * 1.0);
  float w2 = cos(d2 * mix(10.0, 20.0, v2) + t * 0.85);

  float sum = (w0 + w1 + w2 * 0.7) / 2.7;
  float field = 0.5 + 0.5 * sum;

  // Crisp focal rings around each macro target node
  float rings = exp(-abs(d0 - 0.18) * 24.0) + exp(-abs(d1 - 0.18) * 24.0) + exp(-abs(d2 - 0.14) * 24.0) * 0.7;
  float vig = smoothstep(1.55, 0.12, length(p));

  float lum = (pow(field, 1.3) * 0.76 + rings * 0.35) * vig;
  float ridge = smoothstep(0.74 - e * 0.16, 0.96, field);
  float accent = (ridge * (0.42 + 0.58 * e) + rings * (0.28 + 0.45 * e)) * vig;
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 7: HYPER-LATTICE (Macros 4+ targets & Snapshot Morph)
// Rotating 3D/4D geometric lattice warped by all four axes v0..v3
// -----------------------------------------------------------------------------
vec2 modeLattice(vec2 p, float t) {
  float v0 = u_vals.x;
  float v1 = u_vals.y;
  float v2 = u_vals.z;
  float v3 = u_vals.w;
  float e  = u_energy;

  // Perspective ray-like layered lattice planes
  float lum = 0.0;
  float accent = 0.0;

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float z = 0.75 + fi * 0.48;
    float spin = t * (0.12 + 0.04 * fi) + (v0 - 0.5) * (0.8 + fi * 0.35) + (v1 - 0.5) * 0.5;
    vec2 q = (p * z) * rot(spin);

    // Shear driven by v2/v3
    q.x += q.y * (v2 - 0.5) * 0.45;
    q.y += sin(q.x * 2.5 + v3 * TAU) * 0.08 * (0.3 + v0);

    float density = mix(3.2, 6.4, v0);
    vec2 g = abs(fract(q * density + 0.5) - 0.5);
    float line = min(g.x, g.y);
    float diag = abs(g.x - g.y) * 0.707;

    float wire = smoothstep(0.065, 0.012, line);
    float crossWire = smoothstep(0.045, 0.01, diag) * (0.25 + 0.75 * v0);
    float node = smoothstep(0.11, 0.03, length(g));

    float layerFade = 1.0 - fi * 0.2;
    lum = max(lum, (wire * 0.62 + crossWire * 0.38) * layerFade);
    accent = max(accent, (node * (0.45 + 0.55 * e) + wire * step(fi, 0.5) * (0.25 + 0.55 * v0)) * layerFade);
  }

  float vig = smoothstep(1.55, 0.1, length(p));
  return vec2(clamp(lum * vig, 0.0, 1.0), clamp(accent * vig, 0.0, 1.0));
}

vec2 evalMode(float modeIdx, vec2 p, float t) {
  if (modeIdx < 0.5) return modeIris(p, t);
  if (modeIdx < 1.5) return modeMonolith(p, t);
  if (modeIdx < 2.5) return modeLouvers(p, t);
  if (modeIdx < 3.5) return modeRibbon(p, t);
  if (modeIdx < 4.5) return modeEcho(p, t);
  if (modeIdx < 5.5) return modeGrid(p, t);
  if (modeIdx < 6.5) return modePolarity(p, t);
  return modeLattice(p, t);
}

void main() {
  // Ordered 8x8 Bayer threshold & snapped pixel grid for crisp chunky dither cells
  float cell = max(1.0, u_dither);
  vec2 ditherCoord = floor(gl_FragCoord.xy / cell);
  vec2 snappedPx = (ditherCoord + 0.5) * cell;
  vec2 uv = (snappedPx - 0.5 * u_res) / min(u_res.x, u_res.y);
  // Subtle aspect framing so geometry fills both portrait & landscape cleanly
  vec2 p = uv * 1.85;

  float b = bayer8(ditherCoord);

  vec2 field;
  if (u_mix <= 0.001) {
    field = evalMode(u_modeA, p, u_time);
  } else if (u_mix >= 0.999) {
    field = evalMode(u_modeB, p, u_time);
  } else {
    vec2 fA = evalMode(u_modeA, p, u_time);
    vec2 fB = evalMode(u_modeB, p, u_time);
    // Dithered dissolve transition: pixels materialize cleanly across Bayer threshold
    float sweep = clamp(u_mix * 1.25 - (uv.y + 0.5) * 0.25, 0.0, 1.0);
    float mask = step(b, sweep);
    field = mix(fA, fB, mask);
  }

  // Soft resting dim when idle so active motion pops vividly
  float intensity = mix(0.68, 1.0, u_energy);
  float lum = clamp(field.x * intensity, 0.0, 1.0);
  float acc = clamp(field.y * (0.52 + 0.48 * u_energy), 0.0, 1.0);

  // 3-color ordered Bayer quantization: Black -> White -> Acid Lime
  vec3 col = (lum > b) ? COL_WHITE : COL_BLACK;
  if (acc > b) {
    col = COL_LIME;
  }

  gl_FragColor = vec4(col, 1.0);
}
`;var nm=D('<canvas class="visuals-canvas svelte-znr8sb"></canvas>'),tm=D('<div aria-hidden="true"><!></div>');function rm(a,n){la(n,!0);let r=St(n,"mode",3,0),o=St(n,"values",19,()=>[.5,.5,.5,.5]),l=St(n,"sourceNorm",3,.5),_=St(n,"hitSeq",3,0),f=St(n,"active",3,!0),v=de(null),g=de(!1),k=0,b=0,E=0,Y=0,K=!1,X=[.5,.5,.5,.5],ne=[.5,.5,.5,.5],U=.5,te=.5,q=.5,O=.15,ue=-1;Ar(()=>{const be=Math.max(0,Math.min(7,Math.floor(r())));be!==k&&(K?(b=Y>.5?E:b,E=be,Y=0):(b=k,E=be,Y=0,K=!0),k=be,O=Math.min(1,O+.42))}),Ar(()=>{let be=0;for(let Qe=0;Qe<4;Qe++){const ln=Number.isFinite(o()[Qe])?Math.max(0,Math.min(1,o()[Qe])):.5;be+=Math.abs(ln-X[Qe]),X[Qe]=ln}const W=Number.isFinite(l())?Math.max(0,Math.min(1,l())):.5;be+=Math.abs(W-U)*.6,U=W,be>.004&&(O=Math.min(1,O+Math.min(.45,be*2.4)))}),Ar(()=>{ue!==-1&&_()!==ue&&(O=Math.min(1,O+.35)),ue=_()});function ce(be,W,Qe){const ln=be.createShader(W);return ln?(be.shaderSource(ln,Qe),be.compileShader(ln),be.getShaderParameter(ln,be.COMPILE_STATUS)?ln:(console.warn("[LiveVisuals] Shader compile error:",be.getShaderInfoLog(ln)),be.deleteShader(ln),null)):null}Ls(()=>{const be=e(v);if(!be)return;b=Math.max(0,Math.min(7,Math.floor(r()))),E=b,k=b,Y=0,K=!1;const W=be.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"})||be.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!W){m(g,!0);return}const Qe=ce(W,W.VERTEX_SHADER,Zp),ln=ce(W,W.FRAGMENT_SHADER,em);if(!Qe||!ln){m(g,!0);return}const Ne=W.createProgram();if(!Ne){m(g,!0);return}if(W.attachShader(Ne,Qe),W.attachShader(Ne,ln),W.linkProgram(Ne),!W.getProgramParameter(Ne,W.LINK_STATUS)){console.warn("[LiveVisuals] Program link error:",W.getProgramInfoLog(Ne)),m(g,!0);return}W.useProgram(Ne);const Dn=W.createBuffer();W.bindBuffer(W.ARRAY_BUFFER,Dn),W.bufferData(W.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),W.STATIC_DRAW);const Nn=W.getAttribLocation(Ne,"a_pos");W.enableVertexAttribArray(Nn),W.vertexAttribPointer(Nn,2,W.FLOAT,!1,0,0);const Ln=W.getUniformLocation(Ne,"u_res"),Jn=W.getUniformLocation(Ne,"u_time"),Kn=W.getUniformLocation(Ne,"u_modeA"),un=W.getUniformLocation(Ne,"u_modeB"),Ae=W.getUniformLocation(Ne,"u_mix"),He=W.getUniformLocation(Ne,"u_vals"),ze=W.getUniformLocation(Ne,"u_src"),$=W.getUniformLocation(Ne,"u_lag"),i=W.getUniformLocation(Ne,"u_energy"),c=W.getUniformLocation(Ne,"u_dither");let C=1,N=1,P=1;const B=()=>{const ke=be.getBoundingClientRect();P=Math.min(window.devicePixelRatio||1,1.5);const Ie=Math.max(1,Math.round(ke.width*P)),Be=Math.max(1,Math.round(ke.height*P));(Ie!==C||Be!==N)&&(C=Ie,N=Be,be.width=C,be.height=N,W.viewport(0,0,C,N))};B();const Te=typeof ResizeObserver<"u"?new ResizeObserver(B):null;Te==null||Te.observe(be);let Se=0,re=!1,pe=performance.now(),Ce=0;const Ke=ke=>{if(re)return;if(Se=requestAnimationFrame(Ke),!f()||document.hidden){pe=ke;return}const Ie=Math.min(.06,Math.max(.001,(ke-pe)/1e3));pe=ke;const Be=1-Math.exp(-Ie*12),fn=1-Math.exp(-Ie*2.4);for(let Vn=0;Vn<4;Vn++)ne[Vn]+=(X[Vn]-ne[Vn])*Be;te+=(U-te)*Be,q+=(ne[0]-q)*fn,O=Math.max(0,O-Ie*.42),Ce+=Ie*(.55+O*1.15),K&&(Y+=Ie/.68,Y>=1&&(b=E,Y=0,K=!1));const qn=Math.max(4,Math.round(P*2));W.uniform2f(Ln,C,N),W.uniform1f(Jn,Ce),W.uniform1f(Kn,b),W.uniform1f(un,E),W.uniform1f(Ae,K?Y:0),W.uniform4f(He,ne[0],ne[1],ne[2],ne[3]),W.uniform1f(ze,te),W.uniform1f($,q),W.uniform1f(i,O),W.uniform1f(c,qn),W.drawArrays(W.TRIANGLES,0,6)};return Se=requestAnimationFrame(Ke),()=>{re=!0,cancelAnimationFrame(Se),Te==null||Te.disconnect(),W.deleteBuffer(Dn),W.deleteProgram(Ne),W.deleteShader(Qe),W.deleteShader(ln)}});var ve=tm();let ye;var fe=w(ve);{var $e=be=>{var W=nm();As(W,Qe=>m(v,Qe),()=>e(v)),A(be,W)};oe(fe,be=>{e(g)||be($e)})}Z(()=>ye=le(ve,1,"visuals-host svelte-znr8sb",null,ye,{fallback:e(g)})),A(a,ve),ia()}var am=D('<div class="marquee-track svelte-16pn0fb"><span class="marquee-chunk svelte-16pn0fb"> </span> <span class="marquee-gap svelte-16pn0fb" aria-hidden="true">·</span> <span class="marquee-chunk svelte-16pn0fb" aria-hidden="true"> </span> <span class="marquee-gap svelte-16pn0fb" aria-hidden="true">·</span></div>'),sm=D('<span class="marquee-static svelte-16pn0fb"> </span>'),om=D('<div><span class="marquee-measure svelte-16pn0fb" aria-hidden="true"> </span> <!></div>');function lm(a,n){la(n,!0);let r=St(n,"speedPxPerSec",3,34),o=St(n,"class",3,""),l=de(null),_=de(null),f=de(!1),v=de(8);function g(){if(!e(l)||!e(_))return;const U=e(l).clientWidth,te=e(_).scrollWidth,q=U>0&&te>U+2;m(f,q,!0),q&&m(v,Math.max(4,(te+32)/Math.max(12,r())),!0)}Ls(()=>{if(g(),!e(l)||typeof ResizeObserver>"u")return;const U=new ResizeObserver(()=>g());return U.observe(e(l)),()=>U.disconnect()}),Ar(()=>{n.text,queueMicrotask(g)});var k=om();let b;var E=w(k),Y=ae(E,!0);As(E,U=>m(_,U),()=>e(_));var K=h(E,2);{var X=U=>{var te=am();let q;var O=w(te),ue=ae(O,!0),ce=h(O,4),ve=ae(ce,!0);Z(()=>{q=Pa(te,"",q,{"--dur":`${e(v)??""}s`}),se(ue,n.text),se(ve,n.text)}),A(U,te)},ne=U=>{var te=sm(),q=ae(te,!0);Z(()=>se(q,n.text)),A(U,te)};oe(K,U=>{e(f)?U(X):U(ne,-1)})}As(k,U=>m(l,U),()=>e(l)),Z(()=>{b=le(k,1,`marquee-wrap ${o()??""}`,"svelte-16pn0fb",b,{"is-over":e(f)}),se(Y,n.text)}),A(a,k),ia()}const im={Source:"SRC",Filter:"FLT",Amp:"AMP",FX:"TFX","LFO 1":"LF1","LFO 2":"LF2","LFO 3":"LF3",Trig:"TRG",Track:"TRK",Delay:"DLY",Reverb:"REV",Chorus:"CHR",Mixer:"MIX",sys:"SYS"},um={Source:"Source",Filter:"Filter",Amp:"Amp",FX:"Track FX","LFO 1":"LFO 1","LFO 2":"LFO 2","LFO 3":"LFO 3",Trig:"Trig",Track:"Track",Delay:"Delay",Reverb:"Reverb",Chorus:"Chorus",Mixer:"Mixer",sys:"System"},cm={"source.tune":"TUN","source.playMode":"PLY","source.sample.slot":"SLT","source.sample.bank":"BNK","source.dataE":"DTE","source.dataF":"DTF","source.dataG":"DTG","source.sample.level":"LVL","filter.frequency":"FRQ","filter.dataF":"RES","filter.dataG":"TYP","filter.envelope.depth":"DEP","filter.envelope.attack":"ATK","filter.envelope.decay":"DEC","filter.envelope.sustain":"SUS","filter.envelope.release":"REL","filter.envelope.delay":"DLY","filter.keyTracking":"KTR","filter.base":"BAS","filter.width":"WID","filter.envelope.reset":"RST","amp.volume":"VOL","amp.pan":"PAN","amp.mode":"MOD","amp.envelope.attack":"ATK","amp.envelope.hold":"HLD","amp.envelope.decay":"DEC","amp.envelope.sustain":"SUS","amp.envelope.release":"REL","amp.envelope.reset":"RST","amp.delaySend":"DLY","amp.reverbSend":"REV","amp.chorusSend":"CHR","amp.portamento.enabled":"PRT","amp.portamento.time":"PTM","fx.bitReduction":"BIT","fx.sampleRateReduction":"SRR","fx.srrRouting":"RTE","fx.overdrive":"OVD","lfo1.speed":"SPD","lfo1.multiplier":"MUL","lfo1.fade":"FAD","lfo1.destination":"DST","lfo1.waveform":"WAV","lfo1.startPhase":"PHS","lfo1.trigMode":"TRG","lfo1.depth":"DEP","lfo2.speed":"SPD","lfo2.multiplier":"MUL","lfo2.fade":"FAD","lfo2.destination":"DST","lfo2.waveform":"WAV","lfo2.startPhase":"PHS","lfo2.trigMode":"TRG","lfo2.depth":"DEP","lfo3.speed":"SPD","lfo3.multiplier":"MUL","lfo3.fade":"FAD","lfo3.destination":"DST","lfo3.waveform":"WAV","lfo3.startPhase":"PHS","lfo3.trigMode":"TRG","lfo3.depth":"DEP","trigger.note":"NOT","trigger.velocity":"VEL","trigger.length":"LEN","trigger.filter.restart":"FTR","trigger.lfo.restart":"LTR","track.level":"LVL","track.mute":"GMT","track.patternMute":"PMT","delay.time":"TIM","delay.pingpong":"PNG","delay.width":"WID","delay.feedback":"FBK","delay.hpf":"HPF","delay.lpf":"LPF","delay.reverbSend":"REV","delay.mix":"MIX","reverb.predelay":"PRE","reverb.decay":"DEC","reverb.shelfFreq":"SHF","reverb.shelfGain":"SHG","reverb.hpf":"HPF","reverb.lpf":"LPF","reverb.mix":"MIX","chorus.depth":"DEP","chorus.speed":"SPD","chorus.hpf":"HPF","chorus.width":"WID","chorus.delaySend":"DLY","chorus.reverbSend":"REV","chorus.mix":"MIX","comp.threshold":"THR","comp.attack":"ATK","comp.release":"REL","comp.makeup":"MUP","comp.ratio":"RAT","comp.scSource":"SCS","comp.scFilter":"SCF","comp.mix":"CMX","comp.patternVol":"PVL","ext.dualMono":"DMO","ext.inL_level":"ILL","ext.inL_pan":"ILP","ext.inR_level":"IRL","ext.inR_pan":"IRP","master.overdrive":"OVD","meta.snap_load":"LOD","meta.snap_save":"SAV","meta.snap_slot":"SLT","meta.arm":"ARM","meta.sync":"SNC","meta.push_fdbk":"PSH","meta.panic":"PNC","meta.morph":"MRP","sys.armed":"ARM","sys.snap_slot":"SLT","sys.syncing":"SNC","sys.snap_1":"SN1","sys.snap_2":"SN2","sys.snap_3":"SN3","sys.snap_4":"SN4","sys.lstsnc":"LSN","sys.morph":"MRP"},dm={"source.tune":"Tune","source.playMode":"Play Mode","source.sample.slot":"Sample Slot","source.sample.bank":"Sample Bank","source.dataE":"Data E","source.dataF":"Data F","source.dataG":"Data G","source.sample.level":"Sample Level","filter.frequency":"Frequency","filter.dataF":"Resonance / Data F","filter.dataG":"Type / Data G","filter.envelope.depth":"Env Depth","filter.envelope.attack":"Env Attack","filter.envelope.decay":"Env Decay","filter.envelope.sustain":"Env Sustain","filter.envelope.release":"Env Release","filter.envelope.delay":"Env Delay","filter.keyTracking":"Key Tracking","filter.base":"Base","filter.width":"Width","filter.envelope.reset":"Env Reset","amp.volume":"Volume","amp.pan":"Pan","amp.mode":"Mode","amp.envelope.attack":"Attack","amp.envelope.hold":"Hold","amp.envelope.decay":"Decay","amp.envelope.sustain":"Sustain","amp.envelope.release":"Release","amp.envelope.reset":"Env Reset","amp.delaySend":"Delay Send","amp.reverbSend":"Reverb Send","amp.chorusSend":"Chorus Send","amp.portamento.enabled":"Portamento On/Off","amp.portamento.time":"Portamento Time","fx.bitReduction":"Bit Reduction","fx.sampleRateReduction":"Sample Rate Reduction","fx.srrRouting":"SRR Routing","fx.overdrive":"Overdrive","lfo1.speed":"Speed","lfo1.multiplier":"Multiplier","lfo1.fade":"Fade","lfo1.destination":"Destination","lfo1.waveform":"Waveform","lfo1.startPhase":"Start Phase","lfo1.trigMode":"Trig Mode","lfo1.depth":"Depth","lfo2.speed":"Speed","lfo2.multiplier":"Multiplier","lfo2.fade":"Fade","lfo2.destination":"Destination","lfo2.waveform":"Waveform","lfo2.startPhase":"Start Phase","lfo2.trigMode":"Trig Mode","lfo2.depth":"Depth","lfo3.speed":"Speed","lfo3.multiplier":"Multiplier","lfo3.fade":"Fade","lfo3.destination":"Destination","lfo3.waveform":"Waveform","lfo3.startPhase":"Start Phase","lfo3.trigMode":"Trig Mode","lfo3.depth":"Depth","trigger.note":"Note","trigger.velocity":"Velocity","trigger.length":"Length","trigger.filter.restart":"Filter Trig","trigger.lfo.restart":"LFO Restart","track.level":"Level","track.mute":"Global Mute","track.patternMute":"Pattern Mute","delay.time":"Delay Time","delay.pingpong":"Pingpong","delay.width":"Width","delay.feedback":"Feedback","delay.hpf":"HP Filter","delay.lpf":"LP Filter","delay.reverbSend":"Reverb Send","delay.mix":"Mix Volume","reverb.predelay":"Predelay","reverb.decay":"Decay Time","reverb.shelfFreq":"Shelf Freq","reverb.shelfGain":"Shelf Gain","reverb.hpf":"HP Filter","reverb.lpf":"LP Filter","reverb.mix":"Mix Volume","chorus.depth":"Depth","chorus.speed":"Speed","chorus.hpf":"HP Filter","chorus.width":"Width","chorus.delaySend":"Delay Send","chorus.reverbSend":"Reverb Send","chorus.mix":"Mix Volume","comp.threshold":"Comp Threshold","comp.attack":"Comp Attack","comp.release":"Comp Release","comp.makeup":"Comp Makeup","comp.ratio":"Comp Ratio","comp.scSource":"Sidechain Source","comp.scFilter":"Sidechain Filter","comp.mix":"Comp Mix","comp.patternVol":"Pattern Volume","ext.dualMono":"Ext Dual Mono","ext.inL_level":"Ext In L/LR Level","ext.inL_pan":"Ext In L/LR Pan","ext.inR_level":"Ext In R Level","ext.inR_pan":"Ext In R Pan","master.overdrive":"Master Overdrive","meta.snap_load":"Load Snapshot","meta.snap_save":"Save Snapshot","meta.snap_slot":"Select Snapshot Slot","meta.arm":"Arm / Safe","meta.sync":"Sync Digitakt II","meta.push_fdbk":"Push Feedback LEDs","meta.panic":"Panic Reset","meta.morph":"Morph Snapshot","sys.armed":"Armed State","sys.snap_slot":"Active Snapshot Slot","sys.syncing":"Sync Active","sys.snap_1":"Snapshot 1 Filled","sys.snap_2":"Snapshot 2 Filled","sys.snap_3":"Snapshot 3 Filled","sys.snap_4":"Snapshot 4 Filled","sys.lstsnc":"Last Sync Filled","sys.morph":"Morph Position"};function Zl(a){const n=a.replace(/[^A-Za-z0-9]/g,"").toUpperCase();return n?n.slice(0,3):"PRM"}function _s(a){return a?im[a]??Zl(a):"PRM"}function ii(a,n){return a?um[a]??n??a:n??""}function Vr(a,n){if(!a)return Zl(n??"");const r=cm[a];if(r)return r;if(n){const l=n.trim().split(/\s+/);return Zl(l[l.length-1]||n)}const o=a.split(".");return Zl(o[o.length-1]||a)}function mo(a,n){return a?dm[a]??n??a:n??""}var _m=D('<div class="scope-empty svelte-1pme8qr">No destination parameters yet. Add mappings or watch targets in <strong>CNTR</strong>.</div>'),fm=D('<button type="button" title="Double-tap to include / exclude from snapshots"><div class="scope-row-left svelte-1pme8qr"><span></span> <div class="scope-row-info svelte-1pme8qr"><span class="scope-label svelte-1pme8qr"> </span> <span class="scope-meta svelte-1pme8qr"> <!></span></div></div> <div class="scope-row-right svelte-1pme8qr"><span class="tabular scope-val svelte-1pme8qr"> </span> <span class="scope-state svelte-1pme8qr"> </span></div></button>'),pm=D('<div class="scope-grid svelte-1pme8qr"></div>'),mm=D('<header class="subnav svelte-1pme8qr"><div class="subnav-primary svelte-1pme8qr"><div class="subnav-left svelte-1pme8qr"><button type="button" class="subnav-btn back-always svelte-1pme8qr" aria-label="Back to Live">←</button> <span class="subnav-title subnav-title-pad truncate svelte-1pme8qr">SNAPSHOT SCOPE</span></div> <div class="subnav-actions svelte-1pme8qr"><div> </div></div></div> <div class="scope-hint-row svelte-1pme8qr"><span class="scope-hint-text truncate svelte-1pme8qr">DOUBLE-TAP PARAMETER TO INCLUDE / EXCLUDE</span> <div class="scope-budget-bar svelte-1pme8qr"><div></div></div></div></header> <section class="scope-wrap scroll-y svelte-1pme8qr"><div class="scope-panel svelte-1pme8qr"><!></div></section>',1),hm=D('<span class="safe-txt svelte-1pme8qr">· SAFE</span>'),vm=D('<span class="hold-fill svelte-1pme8qr"></span>'),gm=D('<span class="pull-grip svelte-1pme8qr" aria-hidden="true">▾</span>'),bm=D('<div aria-hidden="true"> </div>'),ym=D('<div class="snap-col svelte-1pme8qr"><div aria-hidden="true"><span class="dock-ghost-lbl svelte-1pme8qr"> </span></div> <div aria-hidden="true"><div class="snap-rail-line svelte-1pme8qr"></div> <div></div></div> <button type="button"><!> <span class="snap-btn-inner svelte-1pme8qr"><span class="slot-lbl"> </span> <span></span></span> <!></button> <!></div>'),km=D('<span class="mru-bar-center svelte-1pme8qr"></span>'),wm=D('<span class="mru-pickup-anchor svelte-1pme8qr"></span>'),xm=D("<div><!> <span></span> <!></div>"),Sm=D('<div><div class="mru-head svelte-1pme8qr"><span class="mru-src tabular svelte-1pme8qr"> </span> <span class="mru-arrow svelte-1pme8qr" aria-hidden="true">→</span> <div class="mru-dest-wrap svelte-1pme8qr"><!></div> <span class="mru-val tabular svelte-1pme8qr"> </span></div> <div class="mru-bars svelte-1pme8qr" aria-hidden="true"><div class="mru-bar-track is-src svelte-1pme8qr"><span class="mru-bar-fill is-src svelte-1pme8qr"></span></div> <!></div></div>'),Em=D('<div class="mru-hud svelte-1pme8qr" aria-label="Recent triggered mappings"></div>'),Tm=D('<header class="subnav svelte-1pme8qr"><div><div class="subnav-left svelte-1pme8qr"><div class="live-title-stack svelte-1pme8qr"><span class="subnav-title truncate svelte-1pme8qr">SNAPSHOTS<!></span> <span class="subnav-subtitle truncate svelte-1pme8qr">2×TAP LOAD · HOLD SAVE · DRAG ▼ MORPH</span></div></div> <div class="subnav-actions svelte-1pme8qr"><button type="button" class="subnav-btn scope-btn svelte-1pme8qr">CHANGE SCOPE</button></div></div></header> <div class="live-stage svelte-1pme8qr"><!> <div class="snap-faders-row svelte-1pme8qr"></div> <div class="live-canvas svelte-1pme8qr"><!></div></div>',1),Mm=D('<div class="live-page svelte-1pme8qr"><!></div>');function Am(a,n){la(n,!0);const r=850,o=160,l=10,_=320,f=L(()=>M.snapshot),v=L(()=>{var ge;return((ge=e(f))==null?void 0:ge.snapshots)??[]}),g=L(()=>{var ge;return((ge=e(f))==null?void 0:ge.snap_params)??[]}),k=L(()=>{var ge;return((ge=e(f))==null?void 0:ge.active_snap_slot)??1}),b=L(()=>{var ge;return((ge=e(f))==null?void 0:ge.config.armed)??!0}),E=L(()=>{var ge;return(((ge=e(f))==null?void 0:ge.mru)??[]).slice(0,4)}),Y=L(()=>e(E)[0]??null);let K=de(!1),X=de(null),ne=de(220),U=de(null),te=de(0),q=de(null),O=de(null),ue=de(0),ce=0,ve=0,ye=!1,fe=-1,$e=null,be=0,W=0,Qe=0,ln=0,Ne=!1,Dn=!1,Nn=-1,Ln=0,Jn=null,Kn="",un=0,Ae=null;function He(){Jn!==null&&(clearTimeout(Jn),Jn=null)}function ze(){Ae!==null&&(clearTimeout(Ae),Ae=null)}function $(){if(!e(X))return;const ge=e(X).getBoundingClientRect().height;ge>0&&m(ne,Math.max(150,Math.min(340,Math.round((ge-48)*.52))),!0)}Ls(()=>{var Re;if((Re=e(f))!=null&&Re.morph.active&&e(f).morph.target_slot!==null&&e(f).morph.pos>0&&(m(U,e(f).morph.target_slot,!0),m(te,e(f).morph.pos,!0)),$(),!e(X)||typeof ResizeObserver>"u")return;const ge=new ResizeObserver(()=>$());return ge.observe(e(X)),()=>ge.disconnect()}),qs(()=>{i(),He(),ze()});function i(){ce&&(cancelAnimationFrame(ce),ce=0),m(O,null),m(ue,0)}function c(ge=!0){m(U,null),m(te,0),m(q,null),ge&&M.resetMorph()}function C(ge){const Re=performance.now();if(Kn===ge&&Re-un<340){ze(),Kn="",un=0,M.toggleSnapExcluded(ge);return}Kn=ge,un=Re,ze(),Ae=setTimeout(()=>{Ae=null,M.showToast("2×tap parameter to include / exclude","info",1400)},340)}const N=L(()=>e(U)!==null&&e(te)>.005),P=L(()=>Qp(e(Y),e(N),e(te))),B=L(()=>{var Tn,bt,et;if(e(N)){const z=Math.max(0,Math.min(1,e(te)));return[z,z*1.45%1,1-z,.2+z*.7]}const ge=((Tn=e(Y))==null?void 0:Tn.norm)??((bt=e(Y))==null?void 0:bt.source_norm)??.5,Re=((et=e(Y))==null?void 0:et.targets)??[],_e=(z,we)=>{var ft;const $n=(ft=Re[z])==null?void 0:ft.norm;return $n??we};return[_e(0,ge),_e(1,ge),_e(2,1-ge*.6),_e(3,ge*.8)]}),Te=L(()=>{var ge,Re;return e(N)?e(te):((ge=e(Y))==null?void 0:ge.source_norm)??((Re=e(Y))==null?void 0:Re.norm)??.5});function Se(ge){return String(Math.max(0,Math.floor(ge))).padStart(2,"0")}function re(ge){const Re=ge.source;if(!Re)return(ge.source_compact||"---").toUpperCase();if(Re.type==="none")return"WATCH";const _e=Re.port?`P${Se(Re.port)}`:"P**";return Re.type==="cc"?Re.enc_fmt==="twos-complement"||Re.enc_fmt==="relative-1"?`${_e} 2CM${Se(Re.number)}`:Re.enc_fmt==="binary-offset"?`${_e} BOF${Se(Re.number)}`:Re.enc_fmt==="sign-magnitude"?`${_e} SMG${Se(Re.number)}`:`${_e} CC${Se(Re.number)}`:Re.type==="note"?`${_e} NT${Se(Re.number)}`:Re.type==="nrpn"?`${_e} NR${Re.number}`:Re.type==="pitchbend"?`${_e} PB`:Re.type==="channel-pressure"?`${_e} CAT`:Re.type==="poly-pressure"?`${_e} PAT${Se(Re.number)}`:`${_e} ${String(Re.type).toUpperCase()}`}function pe(ge){const Re=ge.targets??[];return Re.length===0?ge.label.toUpperCase():Re.map(_e=>_e.track==="sys"?`SYS · ${Vr(_e.parameter_id)}`:`${_e.track==="fx"?"FX":_e.track==="current"?"CUR":_e.track==="auto"?"AUT":`T${Se(Number(_e.track))}`} · ${_s(_e.section)} · ${Vr(_e.parameter_id)}`).join("   /   ")}function Ce(ge,Re){if(ge==null||!Number.isFinite(ge))return{left:0,width:0};const _e=Math.max(0,Math.min(1,ge));return Re?_e>=.5?{left:50,width:(_e-.5)*100}:{left:_e*100,width:(.5-_e)*100}:{left:0,width:_e*100}}function Ke(ge){return`${ge.track==="fx"?"FX":ge.track==="current"?"CUR":ge.track==="auto"?"AUT":`T${String(Number(ge.track)).padStart(2,"0")}`} · ${_s(ge.section)} · ${Vr(ge.parameter_id)}`}function ke(ge){return!!(ge.filled&&ge.count>0)}function Ie(ge){ge.slot<=0||(M.selectSnapSlot(ge.slot),ke(ge)?M.askConfirm({title:`SNAPSHOT S${ge.slot}`,message:`Overwrite S${ge.slot} with current Digitakt II parameter values, or clear this slot?`,confirmLabel:"OVERWRITE",onConfirm:()=>{M.captureSnapshot(ge.slot),c(!0)},secondaryLabel:"CLEAR",secondaryDanger:!0,onSecondary:()=>{M.clearSnapshot(ge.slot),c(!0)}}):(M.captureSnapshot(ge.slot),c(!0)))}function Be(ge){i(),m(O,ge.slot,!0),m(ue,0),ve=performance.now(),ye=!1;const Re=()=>{if(e(O)!==ge.slot||Ne)return;const _e=performance.now()-ve;if(_e>=r){ye=!0,i(),Ie(ge);return}m(ue,_e<=o?0:Math.min(1,(_e-o)/(r-o)),!0),ce=requestAnimationFrame(Re)};ce=requestAnimationFrame(Re)}function fn(ge,Re){ge.preventDefault(),He(),ge.currentTarget.setPointerCapture(ge.pointerId),fe=ge.pointerId,$e=Re.slot,be=ge.clientX,W=ge.clientY,Qe=e(U)===Re.slot?e(te):0,ln=ge.clientY-Qe*e(ne),Ne=!1,ye=!1,Dn=!1,Re.slot>0&&Be(Re)}function qn(ge,Re){if(ge.pointerId!==fe||$e!==Re.slot||ye)return;const _e=ge.clientX-be,Tn=ge.clientY-W;if(!Ne){if(!ke(Re)){Math.hypot(_e,Tn)>l&&i();return}const bt=Math.abs(Tn)>=l,et=Qe>0||Tn>0;bt&&et?(i(),Ne=!0,m(q,Re.slot,!0),Nn=-1,e(U)!==Re.slot&&(m(U,Re.slot,!0),m(te,0),Qe=0),ln=ge.clientY-Qe*e(ne),!e(b)&&!Dn&&(Dn=!0,M.showToast("SAFE MODE — hold SAFE to arm output","warn",1800))):Math.abs(_e)>l*1.5&&i()}if(Ne){const bt=Math.max(0,Math.min(1,(ge.clientY-ln)/e(ne)));m(U,Re.slot,!0),m(te,bt,!0),M.setMorph(bt,Re.slot)}}function Vn(ge,Re,_e){var we;if(ge.pointerId!==fe||$e!==Re.slot)return;const Tn=ge.currentTarget;(we=Tn.hasPointerCapture)!=null&&we.call(Tn,ge.pointerId)&&Tn.releasePointerCapture(ge.pointerId);const bt=Ne,et=ye;if(i(),fe=-1,$e=null,Ne=!1,m(q,null),et||_e)return;if(bt){e(U)===Re.slot&&e(te)<=.015&&c(!0);return}if(!ke(Re)){He(),Nn=-1,Ln=0,M.showToast(Re.slot===0?"LS empty — run SYNC first":`Hold ${Re.label} to save snapshot`,"info",1600);return}const z=performance.now();if(Nn===Re.slot&&z-Ln<_)He(),Nn=-1,Ln=0,M.selectSnapSlot(Re.slot),M.recallSnapshot(Re.slot),c(!0);else{Nn=Re.slot,Ln=z,He();const $n=Re.slot===0?"2×tap to load · Drag down to morph":"2×tap to load · Hold to overwrite · Drag to morph";Jn=setTimeout(()=>{Jn=null,M.showToast($n,"info",1600)},_)}}var gr=Mm(),Rr=w(gr);{var br=ge=>{const Re=L(()=>{var rn;return((rn=e(f))==null?void 0:rn.snap_param_count)??0}),_e=L(()=>{var rn;return((rn=e(f))==null?void 0:rn.max_snap_params)??24});var Tn=mm(),bt=hn(Tn),et=w(bt),z=w(et),we=w(z),$n=h(z,2),ft=w($n);let sr;var It=ae(ft),cr=h(et,2),xe=h(w(cr),2),cn=w(xe);let J,Ee;var Xe=h(bt,2),Oe=w(Xe),Ue=w(Oe);{var kn=rn=>{var Un=_m();A(rn,Un)},sn=rn=>{var Un=pm();rt(Un,21,()=>e(g),We=>We.key,(We,Ze)=>{var je=fm();let wn;var Pn=w(je),F=w(Pn);let En;var an=h(F,2),pt=w(an),Ht=ae(pt,!0),Ft=h(pt,2),Et=w(Ft),Qn=h(Et);{var Ye=dn=>{var Hn=Wo("• WATCH");A(dn,Hn)};oe(Qn,dn=>{e(Ze).is_watch&&dn(Ye)})}var Gt=h(Pn,2),mt=w(Gt),Yn=ae(mt,!0),at=h(mt,2),en=ae(at,!0);Z((dn,Hn,_n)=>{wn=le(je,1,"scope-row svelte-1pme8qr",null,wn,{excluded:e(Ze).excluded}),En=le(F,1,"scope-dot svelte-1pme8qr",null,En,{on:!e(Ze).excluded}),se(Ht,dn),se(Et,`${Hn??""} · ${_n??""}`),se(Yn,e(Ze).formatted_val),se(en,e(Ze).excluded?"EXCLUDED":"INCLUDED")},[()=>Ke(e(Ze)),()=>ii(e(Ze).section),()=>mo(e(Ze).parameter_id)]),I("click",je,()=>C(e(Ze).key)),I("keydown",je,dn=>{(dn.key==="Enter"||dn.key===" ")&&(dn.preventDefault(),M.toggleSnapExcluded(e(Ze).key))}),A(We,je)}),A(rn,Un)};oe(Ue,rn=>{e(g).length===0?rn(kn):rn(sn,-1)})}Z(rn=>{sr=le(ft,1,"subnav-meter-cell svelte-1pme8qr",null,sr,{full:e(Re)>=e(_e),over:e(Re)>e(_e)}),se(It,`${e(Re)??""}/${e(_e)??""}`),J=le(cn,1,"scope-budget-fill svelte-1pme8qr",null,J,{over:e(Re)>e(_e)}),Ee=Pa(cn,"",Ee,{width:rn})},[()=>`${Math.min(100,e(Re)/Math.max(1,e(_e))*100)}%`]),I("click",we,()=>m(K,!1)),A(ge,Tn)},_t=ge=>{var Re=Tm(),_e=hn(Re),Tn=w(_e);let bt;var et=w(Tn),z=w(et),we=w(z),$n=h(w(we));{var ft=Oe=>{var Ue=hm();A(Oe,Ue)};oe($n,Oe=>{e(b)||Oe(ft)})}var sr=h(et,2),It=ae(sr),cr=h(_e,2),xe=w(cr);{let Oe=L(()=>{var kn;return((kn=e(f))==null?void 0:kn.last_routed_seq)??0}),Ue=L(()=>!e(K));rm(xe,{get mode(){return e(P)},get values(){return e(B)},get sourceNorm(){return e(Te)},get hitSeq(){return e(Oe)},get active(){return e(Ue)}})}var cn=h(xe,2);rt(cn,23,()=>e(v),Oe=>Oe.slot,(Oe,Ue,kn)=>{const sn=L(()=>ke(e(Ue))),rn=L(()=>e(Ue).slot===e(k)&&e(U)===null),Un=L(()=>e(sn)&&e(U)===e(Ue).slot&&e(te)>0),We=L(()=>e(sn)&&e(q)===e(Ue).slot),Ze=L(()=>e(O)===e(Ue).slot),je=L(()=>e(sn)&&e(U)===e(Ue).slot?e(te):0),wn=L(()=>e(je)*e(ne)),Pn=L(()=>Math.round(e(je)*100)),F=L(()=>e(kn)===e(v).length-1);var En=ym(),an=w(En),pt=w(an),Ht=ae(pt,!0),Ft=h(an,2);let Et,Qn;var Ye=h(w(Ft),2);let Gt,mt;var Yn=h(Ft,2);let at,en;var dn=w(Yn);{var Hn=yn=>{var Xn=vm();let Zt;Z(()=>Zt=Pa(Xn,"",Zt,{width:`${e(ue)*100}%`})),A(yn,Xn)};oe(dn,yn=>{e(Ze)&&e(ue)>0&&yn(Hn)})}var _n=h(dn,2),on=w(_n),Bn=ae(on,!0),vn=h(on,2);let nt;var Dt=h(_n,2);{var qt=yn=>{var Xn=gm();A(yn,Xn)};oe(Dt,yn=>{e(sn)&&yn(qt)})}var Rn=h(Yn,2);{var ut=yn=>{var Xn=bm();let Zt,Vt;var Ct=ae(Xn);Z(()=>{Zt=le(Xn,1,"morph-pct-badge tabular svelte-1pme8qr",null,Zt,{"side-left":e(F),"no-anim":e(We),dragging:e(We)}),Vt=Pa(Xn,"",Vt,{transform:`translateY(${e(wn)??""}px)`}),se(Ct,`${e(Pn)??""}%`)}),A(yn,Xn)};oe(Rn,yn=>{(e(Un)||e(We))&&yn(ut)})}Z(()=>{le(an,1,`snap-dock slot-dock-${e(kn)??""}`,"svelte-1pme8qr"),se(Ht,e(Ue).label),Et=le(Ft,1,"snap-track svelte-1pme8qr",null,Et,{"is-filled":e(sn),"is-active":e(Un)||e(We)}),Qn=Pa(Ft,"",Qn,{height:`${e(ne)??""}px`}),Gt=le(Ye,1,"snap-ribbon svelte-1pme8qr",null,Gt,{"no-anim":e(We)}),mt=Pa(Ye,"",mt,{height:`${e(wn)??""}px`}),at=le(Yn,1,`snap-fader-btn slot-step-${e(kn)??""}`,"svelte-1pme8qr",at,{filled:e(sn),selected:e(rn),pulled:e(Un),dragging:e(We),holding:e(Ze)&&e(ue)>0,"no-anim":e(We)}),he(Yn,"title",e(Ue).slot===0?e(sn)?"Double-tap: load Last Sync • Drag down: morph":"Last Sync empty — run SYNC first":e(sn)?"Double-tap: load • Hold: overwrite/clear • Drag down: morph":"Empty slot — hold to capture snapshot"),en=Pa(Yn,"",en,{transform:`translateY(${e(wn)??""}px)`}),se(Bn,e(Ue).label),nt=le(vn,1,"slot-dot svelte-1pme8qr",null,nt,{on:e(sn)})}),I("pointerdown",Yn,yn=>fn(yn,e(Ue))),I("pointermove",Yn,yn=>qn(yn,e(Ue))),I("pointerup",Yn,yn=>Vn(yn,e(Ue),!1)),Lt("pointercancel",Yn,yn=>Vn(yn,e(Ue),!0)),Lt("lostpointercapture",Yn,yn=>Vn(yn,e(Ue),!0)),I("contextmenu",Yn,yn=>yn.preventDefault()),A(Oe,En)});var J=h(cn,2),Ee=w(J);{var Xe=Oe=>{var Ue=Em();rt(Ue,23,()=>e(E),kn=>kn.mapping_id,(kn,sn,rn)=>{const Un=L(()=>e(rn)===0&&e(sn).last_hit_ms>0),We=L(()=>Ce(e(sn).source_norm,!1)),Ze=L(()=>e(sn).targets&&e(sn).targets.length>0?e(sn).targets:[{track:e(sn).track??"",parameter_id:e(sn).param_id??"",section:e(sn).section??"",norm:e(sn).norm,formatted_val:e(sn).formatted_val,bipolar:e(sn).bipolar,waiting_pickup:e(sn).waiting_pickup,anchor_norm:e(sn).anchor_norm}]);var je=Sm();let wn;var Pn=w(je),F=w(Pn),En=ae(F,!0),an=h(F,4),pt=w(an);{let Yn=L(()=>pe(e(sn)));lm(pt,{get text(){return e(Yn)}})}var Ht=h(an,2),Ft=ae(Ht,!0),Et=h(Pn,2),Qn=w(Et),Ye=w(Qn);let Gt;var mt=h(Qn,2);rt(mt,17,()=>e(Ze),ar,(Yn,at)=>{const en=L(()=>Ce(e(at).norm,e(at).bipolar));var dn=xm();let Hn;var _n=w(dn);{var on=Rn=>{var ut=km();A(Rn,ut)};oe(_n,Rn=>{e(at).bipolar&&Rn(on)})}var Bn=h(_n,2);let vn,nt;var Dt=h(Bn,2);{var qt=Rn=>{var ut=wm();let yn;Z(Xn=>yn=Pa(ut,"",yn,{left:Xn}),[()=>`${Math.max(0,Math.min(100,e(at).anchor_norm*100))}%`]),A(Rn,ut)};oe(Dt,Rn=>{e(at).waiting_pickup&&e(at).anchor_norm!==null&&Rn(qt)})}Z(()=>{Hn=le(dn,1,"mru-bar-track is-dst svelte-1pme8qr",null,Hn,{"is-pickup":e(at).waiting_pickup}),vn=le(Bn,1,"mru-bar-fill is-dst svelte-1pme8qr",null,vn,{"is-pickup":e(at).waiting_pickup}),nt=Pa(Bn,"",nt,{left:`${e(en).left??""}%`,width:`${e(en).width??""}%`})}),A(Yn,dn)}),Z(Yn=>{wn=le(je,1,"mru-row svelte-1pme8qr",null,wn,{"is-latest":e(Un),"is-idle":e(sn).last_hit_ms===0}),se(En,Yn),se(Ft,e(sn).formatted_val),Gt=Pa(Ye,"",Gt,{left:`${e(We).left??""}%`,width:`${e(We).width??""}%`})},[()=>re(e(sn))]),A(kn,je)}),A(Oe,Ue)};oe(Ee,Oe=>{e(E).length>0&&Oe(Xe)})}As(cr,Oe=>m(X,Oe),()=>e(X)),Z(()=>{var Oe,Ue;bt=le(Tn,1,"subnav-primary svelte-1pme8qr",null,bt,{"is-safe-mode":!e(b)}),he(It,"title",`Choose which destination parameters are included in snapshots (${((Oe=e(f))==null?void 0:Oe.snap_param_count)??0??""}/${((Ue=e(f))==null?void 0:Ue.max_snap_params)??24??""})`)}),I("click",It,()=>m(K,!0)),A(ge,Re)};oe(Rr,ge=>{e(K)?ge(br):ge(_t,-1)})}A(a,gr),ia()}Va(["click","keydown","pointerdown","pointermove","pointerup","contextmenu"]);var zu=D("<span> </span>"),Rm=D('<span class="digit-slot svelte-8ae3s2"><!></span>'),Lm=D('<div role="button"><button type="button" class="step-btn step-dec svelte-8ae3s2">−</button> <div class="stepper-center svelte-8ae3s2"><span aria-hidden="true">▴</span> <div class="value-stack svelte-8ae3s2"><span><!> <!></span> <span class="stepper-label truncate svelte-8ae3s2"> </span></div> <span aria-hidden="true">▾</span></div> <button type="button" class="step-btn step-inc svelte-8ae3s2">+</button></div>');function Wr(a,n){la(n,!0);let r=St(n,"step",3,1),o=St(n,"digits",19,()=>Math.max(3,String(Math.max(Math.abs(n.min),Math.abs(n.max))).length)),l=St(n,"disabled",3,!1),_=St(n,"guidedParam",3,null),f=St(n,"formatValue",3,void 0);const v=L(()=>n.min<0),g=L(()=>Math.max(n.min,Math.min(n.max,Math.round(n.value)))),k=L(()=>e(v)?e(g)<0?"−":e(g)>0?"+":" ":""),b=L(()=>String(Math.abs(e(g))).padStart(o(),"0"));let E=de("none"),Y=de(qr([])),K=Number.NaN,X="";Ar(()=>{const ke=e(b),Ie=e(g);if(X===""||X.length!==ke.length){m(Y,Array.from({length:ke.length},()=>0),!0),m(E,"none"),X=ke,K=Ie;return}if(ke!==X){m(E,Ie>=K?"up":"down",!0);const Be=e(Y).slice();for(let fn=0;fn<ke.length;fn++)ke[fn]!==X[fn]&&(Be[fn]=(Be[fn]??0)+1);m(Y,Be,!0),X=ke,K=Ie}});const ne=L(()=>{const ke=e(b).split("");let Ie=!1;return ke.map((Be,fn)=>{const qn=fn===ke.length-1;return Be!=="0"&&(Ie=!0),{ch:Be,isLeadingZero:!Ie&&!qn&&Be==="0",key:e(Y)[fn]??0}})});function U(ke){const Ie=Math.max(n.min,Math.min(n.max,Math.round(ke)));Ie!==e(g)&&n.onchange(Ie)}let te=null,q=null;function O(){te&&(clearTimeout(te),te=null),q&&(clearInterval(q),q=null)}function ue(ke,Ie){l()||(Ie.preventDefault(),Ie.stopPropagation(),U(e(g)+ke*r()),O(),te=setTimeout(()=>{q=setInterval(()=>{U(e(g)+ke*r())},65)},320))}let ce=!1,ve=de(!1),ye=de(null),fe=!1,$e=0,be=0,W=0,Qe=-1;function ln(){l()||M.openNumpad({title:n.label,value:e(g),min:n.min,max:n.max,digits:o(),guidedParam:_(),formatValue:f(),onConfirm:ke=>U(ke)})}const Ne=L(()=>{const ke=Math.max(1,(n.max-n.min)/Math.max(1,r()));return ke<=20?14:ke<=160?5.5:1.5});function Dn(ke){var Ie;l()||(Ie=ke.target)!=null&&Ie.closest("button")||(ce=!0,m(ve,!1),fe=!1,m(ye,null),$e=ke.clientX,be=ke.clientY,W=e(g),Qe=ke.pointerId,ke.currentTarget.setPointerCapture(ke.pointerId))}function Nn(ke){if(!ce||ke.pointerId!==Qe)return;const Ie=ke.clientX-$e,Be=be-ke.clientY,fn=Math.abs(Be)>=Math.abs(Ie)?Be:Ie;if(!e(ve)&&Math.hypot(Ie,Be)>=6&&(m(ve,!0),fe=!0),!e(ve))return;const Vn=(n.max-n.min)/Math.max(1,r())>500&&Math.abs(fn)>80?3:1,gr=Math.trunc(fn/e(Ne)*Vn),Rr=Math.max(n.min,Math.min(n.max,W+gr*r()));Rr!==e(g)&&(m(ye,Rr>e(g)?"up":"down",!0),U(Rr))}function Ln(ke){var fn;if(!ce||ke.pointerId!==Qe)return;const Ie=ke.currentTarget;(fn=Ie.hasPointerCapture)!=null&&fn.call(Ie,ke.pointerId)&&Ie.releasePointerCapture(ke.pointerId);const Be=e(ve);ce=!1,m(ve,!1),m(ye,null),Qe=-1,Be&&Ie.blur()}function Jn(ke){var Ie;if(!l()&&!((Ie=ke.target)!=null&&Ie.closest("button"))){if(fe){fe=!1;return}ln()}}function Kn(ke){var Be;const Ie=ke.currentTarget;Qe>=0&&((Be=Ie.hasPointerCapture)!=null&&Be.call(Ie,Qe))&&Ie.releasePointerCapture(Qe),ce=!1,m(ve,!1),m(ye,null),Qe=-1,Ie.blur()}qs(()=>{O()});var un=Lm();let Ae;var He=w(un),ze=h(He,2),$=w(ze);let i;var c=h($,2),C=w(c);let N;var P=w(C);{var B=ke=>{var Ie=zu();let Be;var fn=ae(Ie,!0);Z(()=>{Be=le(Ie,1,"sign-char svelte-8ae3s2",null,Be,{dim:e(g)===0}),se(fn,e(k))}),A(ke,Ie)};oe(P,ke=>{e(v)&&ke(B)})}var Te=h(P,2);rt(Te,17,()=>e(ne),ar,(ke,Ie)=>{var Be=Rm(),fn=w(Be);Is(fn,()=>e(Ie).key,qn=>{var Vn=zu();let gr;var Rr=ae(Vn,!0);Z(()=>{gr=le(Vn,1,"digit-char svelte-8ae3s2",null,gr,{dim:e(Ie).isLeadingZero,"roll-up":e(E)==="up"&&e(Ie).key>0,"roll-down":e(E)==="down"&&e(Ie).key>0}),se(Rr,e(Ie).ch)}),A(qn,Vn)}),A(ke,Be)});var Se=h(C,2),re=ae(Se,!0),pe=h(c,2);let Ce;var Ke=h(ze,2);Z(()=>{Ae=le(un,1,"stepper-card svelte-8ae3s2",null,Ae,{scrubbing:e(ve),disabled:l()}),he(un,"tabindex",l()?-1:0),he(un,"aria-disabled",l()),he(un,"aria-label",l()?`${n.label}: disabled`:`${n.label}: ${e(b)}. Tap for keypad or drag to adjust.`),he(un,"title",l()?`${n.label} unavailable for current type`:"Tap for keypad • Drag up/down or left/right to adjust"),He.disabled=l()||e(g)<=n.min,he(He,"aria-label",`Decrease ${n.label??""}`),i=le($,1,"vert-arrow svelte-8ae3s2",null,i,{lit:e(ve)&&e(ye)==="up"}),N=le(C,1,"odometer tabular svelte-8ae3s2",null,N,{"compact-digits":o()>=4||e(v)}),se(re,n.label),Ce=le(pe,1,"vert-arrow svelte-8ae3s2",null,Ce,{lit:e(ve)&&e(ye)==="down"}),Ke.disabled=l()||e(g)>=n.max,he(Ke,"aria-label",`Increase ${n.label??""}`)}),I("pointerdown",un,Dn),I("pointermove",un,Nn),I("pointerup",un,Ln),Lt("pointercancel",un,Kn),Lt("lostpointercapture",un,Kn),I("click",un,Jn),I("contextmenu",un,ke=>ke.preventDefault()),I("keydown",un,ke=>{l()||(ke.key==="Enter"||ke.key===" "?(ke.preventDefault(),ln()):ke.key==="ArrowUp"||ke.key==="ArrowRight"?(ke.preventDefault(),U(e(g)+r())):(ke.key==="ArrowDown"||ke.key==="ArrowLeft")&&(ke.preventDefault(),U(e(g)-r())))}),I("pointerdown",He,ke=>ue(-1,ke)),I("pointerup",He,O),Lt("pointerleave",He,O),Lt("pointercancel",He,O),I("contextmenu",He,ke=>ke.preventDefault()),I("pointerdown",Ke,ke=>ue(1,ke)),I("pointerup",Ke,O),Lt("pointerleave",Ke,O),Lt("pointercancel",Ke,O),I("contextmenu",Ke,ke=>ke.preventDefault()),A(a,un),ia()}Va(["pointerdown","pointermove","pointerup","click","contextmenu","keydown"]);var Cm=D("<span> </span>"),Om=D('<div role="button"><span aria-hidden="true">▴</span> <div class="value-stack svelte-1aubavm"><span class="code-slot svelte-1aubavm"><!></span> <span class="option-label truncate svelte-1aubavm"> </span></div> <span aria-hidden="true">▾</span></div>');function Qt(a,n){la(n,!0);let r=St(n,"disabled",3,!1);const o=L(()=>{const Ae=n.options.findIndex(He=>He.value===n.value);return Ae>=0?Ae:0}),l=L(()=>n.options[e(o)]??n.options[0]??null),_=L(()=>{var Ae;return((Ae=e(l))==null?void 0:Ae.code)??"----"});let f=de("none"),v=de(0),g=-1,k="";Ar(()=>{const Ae=e(o),He=e(_);if(k===""){g=Ae,k=He,m(f,"none");return}He!==k&&(m(f,Ae>=g?"up":"down",!0),m(v,e(v)+1),g=Ae,k=He)});function b(Ae){if(r()||n.options.length===0)return;const He=Math.max(0,Math.min(n.options.length-1,Ae)),ze=n.options[He];ze&&ze.value!==n.value&&n.onchange(ze.value)}function E(){r()||n.options.length===0||M.openSelect({title:n.label,value:n.value,options:n.options,onSelect:Ae=>{Ae!==n.value&&n.onchange(Ae)}})}let Y=!1,K=de(!1),X=de(null),ne=!1,U=0,te=0,q=0,O=-1;const ue=22;function ce(Ae){r()||(Y=!0,m(K,!1),ne=!1,m(X,null),U=Ae.clientX,te=Ae.clientY,q=e(o),O=Ae.pointerId,Ae.currentTarget.setPointerCapture(Ae.pointerId))}function ve(Ae){if(!Y||Ae.pointerId!==O)return;const He=Ae.clientX-U,ze=te-Ae.clientY,$=Math.abs(ze)>=Math.abs(He)?ze:He;if(!e(K)&&Math.hypot(He,ze)>=6&&(m(K,!0),ne=!0),!e(K))return;const i=Math.trunc($/ue),c=Math.max(0,Math.min(n.options.length-1,q+i));c!==e(o)&&(m(X,c>e(o)?"up":"down",!0),b(c))}function ye(Ae){var $;if(!Y||Ae.pointerId!==O)return;const He=Ae.currentTarget;($=He.hasPointerCapture)!=null&&$.call(He,Ae.pointerId)&&He.releasePointerCapture(Ae.pointerId);const ze=e(K);Y=!1,m(K,!1),m(X,null),O=-1,ze&&He.blur()}function fe(){if(!r()){if(ne){ne=!1;return}E()}}function $e(Ae){var ze;const He=Ae.currentTarget;O>=0&&((ze=He.hasPointerCapture)!=null&&ze.call(He,O))&&He.releasePointerCapture(O),Y=!1,m(K,!1),m(X,null),O=-1,He.blur()}var be=Om();let W;var Qe=w(be);let ln;var Ne=h(Qe,2),Dn=w(Ne),Nn=w(Dn);Is(Nn,()=>e(v),Ae=>{var He=Cm();let ze;var $=ae(He,!0);Z(()=>{ze=le(He,1,"code-val tabular svelte-1aubavm",null,ze,{"roll-up":e(f)==="up"&&e(v)>0,"roll-down":e(f)==="down"&&e(v)>0}),se($,e(_))}),A(Ae,He)});var Ln=h(Dn,2),Jn=ae(Ln,!0),Kn=h(Ne,2);let un;Z(()=>{var Ae;W=le(be,1,"option-card svelte-1aubavm",null,W,{scrubbing:e(K),disabled:r()}),he(be,"tabindex",r()?-1:0),he(be,"aria-disabled",r()),he(be,"aria-label",r()?`${n.label}: disabled`:`${n.label}: ${((Ae=e(l))==null?void 0:Ae.label)??e(_)}. Tap for list or drag to switch.`),he(be,"title",r()?`${n.label} unavailable`:"Tap for list • Drag up/down or left/right to switch"),ln=le(Qe,1,"vert-arrow svelte-1aubavm",null,ln,{lit:e(K)&&e(X)==="up"}),se(Jn,n.label),un=le(Kn,1,"vert-arrow svelte-1aubavm",null,un,{lit:e(K)&&e(X)==="down"})}),I("pointerdown",be,ce),I("pointermove",be,ve),I("pointerup",be,ye),Lt("pointercancel",be,$e),Lt("lostpointercapture",be,$e),I("click",be,fe),I("contextmenu",be,Ae=>Ae.preventDefault()),I("keydown",be,Ae=>{r()||(Ae.key==="Enter"||Ae.key===" "?(Ae.preventDefault(),E()):Ae.key==="ArrowUp"||Ae.key==="ArrowRight"?(Ae.preventDefault(),b(e(o)+1)):(Ae.key==="ArrowDown"||Ae.key==="ArrowLeft")&&(Ae.preventDefault(),b(e(o)-1)))}),A(a,be),ia()}Va(["pointerdown","pointermove","pointerup","click","contextmenu","keydown"]);var Nm=du('<line stroke="#4a4a4a" stroke-width="1"></line>'),Pm=D('<div aria-label="Transfer curve preview"><svg class="curve-circle-svg svelte-152zii0"><line stroke="#262626" stroke-dasharray="2 3"></line><line stroke="#262626" stroke-dasharray="2 3"></line><!><path fill="none" stroke-width="2.4" stroke-linecap="round"></path><circle r="2.6"></circle><circle r="2.8"></circle></svg></div>'),Im=du('<line stroke="#444444" stroke-width="1"></line>'),Fm=du('<line stroke="#92e1e6" stroke-opacity="0.35" stroke-width="1"></line><circle r="3.5" fill="#92e1e6"></circle>',1),Dm=D('<span class="inv svelte-152zii0">INV</span>'),qm=D('<span class="rel svelte-152zii0">REL Δ</span>'),Um=D('<div class="curve-box svelte-152zii0"><svg class="curve-svg svelte-152zii0" aria-label="Transfer curve preview"><rect fill="#080808" stroke="#262626" stroke-width="1"></rect><line stroke="#1c1c1c" stroke-dasharray="2 3"></line><line stroke="#1c1c1c" stroke-dasharray="2 3"></line><!><circle r="2.8"></circle><circle r="2.8"></circle><path fill="none" stroke-width="2" stroke-linecap="round"></path><!></svg> <div class="curve-meta svelte-152zii0"><span> </span> <!> <!></div></div>');function Bm(a,n){let r=St(n,"domainMin",3,0),o=St(n,"domainMax",3,127),l=St(n,"curve",3,"linear"),_=St(n,"rangeRel",3,!1),f=St(n,"liveNorm",3,null),v=St(n,"circular",3,!1),g=St(n,"dimmed",3,!1);const k=L(()=>v()?80:160),b=L(()=>v()?80:84),E=L(()=>v()?15:10);function Y(ce){const ve=Math.max(0,Math.min(1,ce));return l()==="exponential"?ve*ve:l()==="logarithmic"?Math.sqrt(ve):ve}function K(ce){const ve=_()?-(o()-r()):r(),ye=_()?o()-r():o(),fe=Math.max(1,ye-ve),$e=Math.max(0,Math.min(1,(ce-ve)/fe));return e(b)-e(E)-$e*(e(b)-e(E)*2)}const X=L(()=>{const ve=[];for(let ye=0;ye<=32;ye++){const fe=ye/32,$e=Y(fe),be=n.min+(n.max-n.min)*$e,W=e(E)+fe*(e(k)-e(E)*2),Qe=K(be);ve.push(`${ye===0?"M":"L"}${W.toFixed(1)},${Qe.toFixed(1)}`)}return ve.join(" ")}),ne=L(()=>n.min>n.max),U=L(()=>_()?K(0):null);var te=Mr(),q=hn(te);{var O=ce=>{var ve=Pm();let ye;var fe=w(ve),$e=w(fe),be=h($e),W=h(be);{var Qe=Nn=>{var Ln=Nm();Z(()=>{he(Ln,"x1",e(E)),he(Ln,"y1",e(U)),he(Ln,"x2",e(k)-e(E)),he(Ln,"y2",e(U))}),A(Nn,Ln)};oe(W,Nn=>{e(U)!==null&&Nn(Qe)})}var ln=h(W),Ne=h(ln),Dn=h(Ne);Z((Nn,Ln)=>{ye=le(ve,1,"curve-circle svelte-152zii0",null,ye,{dimmed:g()}),he(fe,"viewBox",`0 0 ${e(k)??""} ${e(b)??""}`),he($e,"x1",e(k)/2),he($e,"y1",e(E)),he($e,"x2",e(k)/2),he($e,"y2",e(b)-e(E)),he(be,"x1",e(E)),he(be,"y1",e(b)/2),he(be,"x2",e(k)-e(E)),he(be,"y2",e(b)/2),he(ln,"d",e(X)),he(ln,"stroke",e(ne)?"#fbe601":"var(--section-accent)"),he(Ne,"cx",e(E)),he(Ne,"cy",Nn),he(Ne,"fill",e(ne)?"#fbe601":"#8a8a8a"),he(Dn,"cx",e(k)-e(E)),he(Dn,"cy",Ln),he(Dn,"fill",e(ne)?"#fbe601":"#ffffff")},[()=>K(n.min),()=>K(n.max)]),A(ce,ve)},ue=ce=>{var ve=Um(),ye=w(ve),fe=w(ye),$e=h(fe),be=h($e),W=h(be);{var Qe=i=>{var c=Im();Z(()=>{he(c,"x1",e(E)),he(c,"y1",e(U)),he(c,"x2",e(k)-e(E)),he(c,"y2",e(U))}),A(i,c)};oe(W,i=>{e(U)!==null&&i(Qe)})}var ln=h(W),Ne=h(ln),Dn=h(Ne),Nn=h(Dn);{var Ln=i=>{const c=L(()=>e(b)-e(E)-Math.max(0,Math.min(1,f()))*(e(b)-e(E)*2));var C=Fm(),N=hn(C),P=h(N);Z(()=>{he(N,"x1",e(E)),he(N,"y1",e(c)),he(N,"x2",e(k)-e(E)),he(N,"y2",e(c)),he(P,"cx",e(k)-e(E)),he(P,"cy",e(c))}),A(i,C)};oe(Nn,i=>{f()!==null&&i(Ln)})}var Jn=h(ye,2),Kn=w(Jn),un=ae(Kn,!0),Ae=h(Kn,2);{var He=i=>{var c=Dm();A(i,c)};oe(Ae,i=>{e(ne)&&i(He)})}var ze=h(Ae,2);{var $=i=>{var c=qm();A(i,c)};oe(ze,i=>{_()&&i($)})}Z((i,c)=>{he(ye,"viewBox",`0 0 ${e(k)??""} ${e(b)??""}`),he(fe,"x",e(E)),he(fe,"y",e(E)),he(fe,"width",e(k)-e(E)*2),he(fe,"height",e(b)-e(E)*2),he($e,"x1",e(k)/2),he($e,"y1",e(E)),he($e,"x2",e(k)/2),he($e,"y2",e(b)-e(E)),he(be,"x1",e(E)),he(be,"y1",e(b)/2),he(be,"x2",e(k)-e(E)),he(be,"y2",e(b)/2),he(ln,"cx",e(E)),he(ln,"cy",i),he(ln,"fill",e(ne)?"#fbe601":"#8a8a8a"),he(Ne,"cx",e(k)-e(E)),he(Ne,"cy",c),he(Ne,"fill",e(ne)?"#fbe601":"#ffffff"),he(Dn,"d",e(X)),he(Dn,"stroke",e(ne)?"#fbe601":"#ffffff"),se(un,l()==="exponential"?"EXP":l()==="logarithmic"?"LOG":"LIN")},[()=>K(n.min),()=>K(n.max)]),A(ce,ve)};oe(q,ce=>{v()?ce(O):ce(ue,-1)})}A(a,te)}var jm=D('<div class="ortho-sub svelte-1hcvd3r"> </div>'),Ym=D('<span class="placeholder svelte-1hcvd3r"> </span><span class="caret svelte-1hcvd3r"></span>',1),Gm=D('<span class="typed svelte-1hcvd3r"> </span><span class="caret svelte-1hcvd3r"></span>',1),Vm=D('<button type="button" class="compact ghost clr-btn svelte-1hcvd3r">CLR</button>'),$m=D('<button type="button" class="key key-bksp svelte-1hcvd3r" aria-label="Backspace">⌫</button>'),Hm=D('<button type="button"> </button>'),zm=D('<div class="ortho-wrap svelte-1hcvd3r"><div class="ortho-inner svelte-1hcvd3r"><div class="ortho-head svelte-1hcvd3r"><div><div class="ortho-title svelte-1hcvd3r"> </div> <!></div> <span class="ortho-count tabular svelte-1hcvd3r"> </span></div> <div class="display-box svelte-1hcvd3r" aria-live="polite"><div class="display-text svelte-1hcvd3r"><!></div> <!></div> <div class="ortho-grid svelte-1hcvd3r" role="group" aria-label="On-screen ortholinear keyboard"><!> <button type="button" class="key key-cancel svelte-1hcvd3r">CANCEL</button> <button type="button" class="key key-space svelte-1hcvd3r">SPACE</button> <button type="button" class="key key-ok svelte-1hcvd3r"> </button></div></div></div>');function pu(a,n){la(n,!0);let r=St(n,"subtitle",3,""),o=St(n,"initialValue",3,""),l=St(n,"placeholder",3,"TYPE NAME..."),_=St(n,"allowEmpty",3,!1),f=St(n,"maxLength",3,32),v=St(n,"confirmLabel",3,"OK"),g=de("");Ar(()=>{m(g,o().toUpperCase().slice(0,f()),!0)});const k=[["1","2","3","4","5","6","7","8","9","0"],["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L","-"],["Z","X","C","V","B","N","M","+","_","BKSP"]],b=/^[A-Z0-9 +_-]$/;let E=null,Y=null;function K(P){e(g).length>=f()||m(g,e(g)+P)}function X(){e(g).length!==0&&m(g,e(g).slice(0,-1),!0)}function ne(){m(g,"")}function U(){E&&(clearTimeout(E),E=null),Y&&(clearInterval(Y),Y=null)}function te(P){P.preventDefault(),X(),U(),E=setTimeout(()=>{Y=setInterval(X,70)},340)}const q=L(()=>e(g).trim().toUpperCase()),O=L(()=>_()||e(q).length>0);function ue(){e(O)&&n.onConfirm(e(q))}function ce(P){if(P.metaKey||P.ctrlKey||P.altKey)return;if(P.key==="Escape"){P.preventDefault(),P.stopPropagation(),n.onCancel();return}if(P.key==="Enter"){P.preventDefault(),P.stopPropagation(),ue();return}if(P.key==="Backspace"){P.preventDefault(),P.stopPropagation(),X();return}const B=P.key.toUpperCase();B.length===1&&b.test(B)&&(P.preventDefault(),P.stopPropagation(),K(B))}Ls(()=>{window.addEventListener("keydown",ce,!0)}),qs(()=>{U(),window.removeEventListener("keydown",ce,!0)});var ve=zm(),ye=w(ve),fe=w(ye),$e=w(fe),be=w($e),W=ae(be,!0),Qe=h(be,2);{var ln=P=>{var B=jm(),Te=ae(B,!0);Z(()=>se(Te,r())),A(P,B)};oe(Qe,P=>{r()&&P(ln)})}var Ne=h($e,2),Dn=ae(Ne),Nn=h(fe,2),Ln=w(Nn),Jn=w(Ln);{var Kn=P=>{var B=Ym(),Te=hn(B),Se=ae(Te,!0);Z(()=>se(Se,l())),A(P,B)},un=P=>{var B=Gm(),Te=hn(B),Se=ae(Te,!0);Z(()=>se(Se,e(g))),A(P,B)};oe(Jn,P=>{e(g).length===0?P(Kn):P(un,-1)})}var Ae=h(Ln,2);{var He=P=>{var B=Vm();I("click",B,ne),A(P,B)};oe(Ae,P=>{e(g).length>0&&P(He)})}var ze=h(Nn,2),$=w(ze);rt($,17,()=>k,ar,(P,B)=>{var Te=Mr(),Se=hn(Te);rt(Se,17,()=>e(B),ar,(re,pe)=>{var Ce=Mr(),Ke=hn(Ce);{var ke=Be=>{var fn=$m();I("pointerdown",fn,te),I("pointerup",fn,U),Lt("pointerleave",fn,U),Lt("pointercancel",fn,U),A(Be,fn)},Ie=Be=>{var fn=Hm();let qn;var Vn=ae(fn,!0);Z(()=>{qn=le(fn,1,"key svelte-1hcvd3r",null,qn,{"key-sym":e(pe)==="-"||e(pe)==="+"||e(pe)==="_"}),se(Vn,e(pe))}),I("pointerdown",fn,gr=>{gr.preventDefault(),K(e(pe))}),A(Be,fn)};oe(Ke,Be=>{e(pe)==="BKSP"?Be(ke):Be(Ie,-1)})}A(re,Ce)}),A(P,Te)});var i=h($,2),c=h(i,2),C=h(c,2),N=ae(C,!0);Z(()=>{se(W,n.title),se(Dn,`${e(g).length??""}/${f()??""}`),C.disabled=!e(O),se(N,v())}),I("click",i,function(...P){var B;(B=n.onCancel)==null||B.apply(this,P)}),I("pointerdown",c,P=>{P.preventDefault(),K(" ")}),I("click",C,ue),A(a,ve),ia()}Va(["click","pointerdown","pointerup"]);var Km=D('<span class="hdr-flt-badge tabular svelte-1l0tawc"> </span>'),Xm=D('<span class="subnav-title truncate svelte-1l0tawc">CONTROL MAPPINGS</span> <span class="hdr-hold-cue svelte-1l0tawc"><!> <span aria-hidden="true">▾</span></span>',1),Wm=D('<span class="filter-label svelte-1l0tawc">FILTER LIST</span>'),Jm=D('<button type="button" class="active-chip svelte-1l0tawc"><span> </span><span class="chip-x svelte-1l0tawc">×</span></button>'),Qm=D('<button type="button" class="filter-act-btn fstep-2 svelte-1l0tawc">CLEAR</button>'),Zm=D('<div class="filter-inline svelte-1l0tawc"><div class="filter-chips-wrap svelte-1l0tawc"><!></div> <div class="filter-actions svelte-1l0tawc"><button type="button" class="filter-act-btn fstep-1 svelte-1l0tawc">+ ADD</button> <!></div></div>'),xo=D('<button type="button"> </button>'),eh=D('<span class="filter-empty svelte-1l0tawc">NO CC MAPPINGS YET</span>'),nh=D('<span class="filter-empty svelte-1l0tawc">NO NOTE MAPPINGS YET</span>'),th=D('<div class="picker-cats svelte-1l0tawc"><!> <button type="button" class="cat-done svelte-1l0tawc" title="Close filter picker">DONE</button></div> <div class="picker-values svelte-1l0tawc"><!></div>',1),rh=D('<div class="subnav-left svelte-1l0tawc"><button type="button" class="subnav-btn subnav-back-always svelte-1l0tawc" aria-label="Exit select mode">←</button> <span class="subnav-title subnav-title-pad truncate svelte-1l0tawc"> </span></div> <div class="subnav-actions svelte-1l0tawc"><button type="button" class="subnav-btn step-1 svelte-1l0tawc" title="Select or deselect all mappings matching current filter"> </button> <button type="button" class="subnav-btn step-2 svelte-1l0tawc"> </button> <button type="button" class="subnav-btn svc-danger svelte-1l0tawc">DEL</button></div>',1),ah=D('<div class="subnav-left svelte-1l0tawc"><span class="batch-label svelte-1l0tawc">EDIT LIST</span></div> <div class="subnav-actions svelte-1l0tawc"><button type="button" class="subnav-btn select-trigger svelte-1l0tawc" title="Start batch edit for filtered mappings">START</button></div>',1),sh=D('<div class="subnav-drawer svelte-1l0tawc"><div><!></div> <div><!></div></div>'),oh=D('<div class="empty-list svelte-1l0tawc"> </div>'),lh=D('<button type="button"><span class="led-bar svelte-1l0tawc"></span></button>'),ih=D('<span class="row-hold-fill svelte-1l0tawc"></span>'),uh=D("<span> </span>"),Ku=D('<span class="dest-code truncate svelte-1l0tawc"> </span>'),ch=D('<span class="row-draft-badge svelte-1l0tawc">DRAFT</span>'),dh=D('<div class="row-edit-meta svelte-1l0tawc" aria-hidden="true"><!> <span class="row-edit-arrow svelte-1l0tawc">▸</span></div>'),_h=D('<div class="row-actions svelte-1l0tawc"><button type="button" class="ra-btn ra-clone svelte-1l0tawc">CLONE</button> <button type="button" class="ra-btn ra-del svelte-1l0tawc">DEL</button></div>'),fh=D('<article><div class="map-row-shell svelte-1l0tawc"><!> <div role="button" tabindex="0"><!> <!> <div class="map-src svelte-1l0tawc"><span class="src-code svelte-1l0tawc"> </span> <span class="src-arrow svelte-1l0tawc">→</span></div> <div class="map-dests svelte-1l0tawc"></div> <!></div></div> <!></article>'),ph=D('<article class="map-item draft-row svelte-1l0tawc" data-draft-row="true"><div class="map-row-shell svelte-1l0tawc"><div class="led-bypass-btn draft-led svelte-1l0tawc" aria-hidden="true"><span class="led-bar svelte-1l0tawc"></span></div> <div class="map-row draft-card-row svelte-1l0tawc" role="status" aria-label="New mapping draft"><div class="map-src svelte-1l0tawc"><span class="src-code svelte-1l0tawc"> </span> <span class="src-arrow svelte-1l0tawc">→</span></div> <div class="map-dests svelte-1l0tawc"></div> <div class="row-edit-meta svelte-1l0tawc" aria-hidden="true"><span class="row-draft-badge svelte-1l0tawc">DRAFT</span> <span class="row-edit-arrow svelte-1l0tawc">▸</span></div></div></div></article>'),mh=D('<div class="hud-legend svelte-1l0tawc" aria-hidden="true"> </div> <!> <!>',1),hh=D('<div class="empty-detail svelte-1l0tawc"><div class="empty-title svelte-1l0tawc">SELECT OR CREATE A MAPPING</div> <button type="button" class="primary">+ NEW MAPPING</button></div>'),vh=D('<span class="dirty-star svelte-1l0tawc">*</span>'),gh=D(`<div class="info-strip svelte-1l0tawc">WATCH ONLY — tracks destination parameter(s) for S1..S4
                    snapshots without a MIDI controller input.</div>`),Xu=D('<span class="learn-main svelte-1l0tawc"> </span> <span class="learn-sub svelte-1l0tawc">ESC</span>',1),bh=D('<span class="learn-main svelte-1l0tawc">LEARN</span> <span class="learn-sub svelte-1l0tawc">VAL</span>',1),yh=D('<div class="collapse-body svelte-1l0tawc"><div class="source-quad svelte-1l0tawc"><!> <!> <!> <!> <button type="button" title="Learn Value Source from MIDI controller"><!></button></div></div>'),kh=D('<span class="learn-main svelte-1l0tawc">LEARN</span> <span class="learn-sub svelte-1l0tawc">GATE</span>',1),wh=D('<div class="collapse-body svelte-1l0tawc"><div class="source-quad svelte-1l0tawc"><!> <!> <!> <!> <button type="button" title="Learn Gate Source from MIDI controller"><!></button></div></div>'),xh=D('<div data-panel="value"><button type="button" class="collapse-head svelte-1l0tawc"><span class="collapse-title svelte-1l0tawc">VALUE</span> <span class="collapse-right svelte-1l0tawc"><span class="collapse-summary tabular truncate svelte-1l0tawc"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></div> <div data-panel="gate"><button type="button" class="collapse-head svelte-1l0tawc"><span class="collapse-title svelte-1l0tawc">GATE</span> <span class="collapse-right svelte-1l0tawc"><span class="collapse-summary tabular truncate svelte-1l0tawc"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></div>',1),Sh=D('<span class="dest-center-count tabular svelte-1l0tawc"> </span>'),Eh=D('<span><span class="dest-center-val truncate svelte-1l0tawc"> </span> <!></span>'),Th=D("<span><!></span>"),Mh=D('<button type="button" class="dest-strip-act act-del svelte-1l0tawc" title="Remove current destination" aria-label="Remove current destination">−</button>'),Ah=D('<span class="learn-main svelte-1l0tawc">TURN</span> <span class="learn-sub svelte-1l0tawc">ESC</span>',1),Rh=D('<span class="learn-main svelte-1l0tawc">LEARN</span> <span class="learn-sub svelte-1l0tawc">DST</span>',1),Lh=D('<div class="collapse-body svelte-1l0tawc"><div class="source-quad svelte-1l0tawc"><!> <!> <!> <!> <button type="button" title="Learn DT2 destination parameter"><!></button></div></div>'),zl=D('<div class="shaping-steppers svelte-1l0tawc"><!></div>'),Ch=D('<div class="shaping-steppers svelte-1l0tawc"><!></div> <button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">MOMENTARY</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>',1),Oh=D('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">RELATIVE DELTA (dMIN / dMAX)</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Nh=D('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">ON RELEASE: RETURN BACK</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Ph=D('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">INVERT DIRECTION</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Ih=D('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">INVERT TOGGLE</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Fh=D('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">MOMENTARY (RESTORE ON RELEASE)</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Dh=D('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">CYCLE WRAP</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button> <button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">DIRECTION: DOWN (−)</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>',1),qh=D('<!> <div class="source-quad svelte-1l0tawc"><!> <!> <!> <!> <div class="curve-center-badge svelte-1l0tawc" aria-hidden="true"><!></div></div> <!> <!> <!> <!> <!>',1),Uh=D('<div class="collapse-body svelte-1l0tawc"><div class="shaping-stack svelte-1l0tawc"><!></div></div>'),Bh=D('<div data-panel="target"><button type="button" class="collapse-head svelte-1l0tawc"><span class="collapse-title svelte-1l0tawc">TARGET</span> <span class="collapse-right svelte-1l0tawc"><span class="collapse-summary tabular truncate svelte-1l0tawc"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></div> <div data-panel="shaping"><button type="button" class="collapse-head svelte-1l0tawc"><span class="collapse-title svelte-1l0tawc"> </span> <span class="collapse-right svelte-1l0tawc"><span class="collapse-summary tabular truncate svelte-1l0tawc"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></div>',1),jh=D('<div class="detail-body scroll-y svelte-1l0tawc"><div class="inspector-grid svelte-1l0tawc"><section class="surface-block surface-src svelte-1l0tawc"><div class="surface-stack svelte-1l0tawc"><button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">NO MIDI SOURCE</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button> <!></div> <div class="surface-rail svelte-1l0tawc" aria-hidden="true"><span class="surface-rail-label svelte-1l0tawc">SOURCE</span></div></section> <section class="surface-block surface-dest svelte-1l0tawc"><div class="surface-stack svelte-1l0tawc"><div class="dest-carousel svelte-1l0tawc"><button type="button" class="dest-nav-btn svelte-1l0tawc" aria-label="Previous destination">◂</button> <button type="button" class="dest-center-btn svelte-1l0tawc" title="Tap for destinations list • Swipe left/right to switch"><!> <!></button> <button type="button" class="dest-nav-btn svelte-1l0tawc" aria-label="Next destination">▸</button> <!> <button type="button" class="dest-strip-act act-add svelte-1l0tawc" title="Add destination" aria-label="Add destination">+</button></div> <!></div> <div class="surface-rail svelte-1l0tawc" aria-hidden="true"><span class="surface-rail-label svelte-1l0tawc">DEST</span></div></section></div></div>'),Yh=D('<header class="subnav svelte-1l0tawc"><div><div class="subnav-left svelte-1l0tawc"><button type="button"> </button> <button type="button" class="name-trigger svelte-1l0tawc" title="Tap to rename mapping"><span class="subnav-title truncate svelte-1l0tawc"> <!></span> <span class="rename-glyph svelte-1l0tawc" aria-hidden="true">✎</span></button></div> <div class="subnav-actions svelte-1l0tawc"><button type="button" class="subnav-btn svc-save svelte-1l0tawc">SAVE</button></div></div></header> <!>',1),Gh=D('<div><section class="list-pane svelte-1l0tawc"><header class="subnav svelte-1l0tawc"><div class="subnav-primary svelte-1l0tawc"><div class="subnav-left svelte-1l0tawc"><!></div> <div class="subnav-actions svelte-1l0tawc"><button type="button" title="Follow MIDI: auto-select mapping when moving physical controller">FOLLOW</button> <button type="button" class="subnav-btn svc-accent svelte-1l0tawc">+ NEW</button></div></div> <!></header> <div class="list-body scroll-y svelte-1l0tawc"><!></div></section> <section class="detail-pane svelte-1l0tawc"><!></section></div>');function Vh(a,n){la(n,!0);const r=L(()=>M.snapshot),o=L(()=>M.catalog),l=L(()=>{var d;return((d=e(r))==null?void 0:d.mappings)??[]}),_=L(()=>{var d;return(d=e(r))==null?void 0:d.learn});let f=de(qr([])),v=de(!1),g=de("port"),k=de(!1),b=de(!0);function E(){e(k)?(m(k,!1),m(v,!1),e(te)&&Et()):m(k,!0)}let Y=de("list"),K=de(qr(typeof window<"u"?window.matchMedia("(max-width: 859px)").matches:!0)),X=de(qr(typeof window<"u"?window.matchMedia("(orientation: landscape)").matches:!1));const ne=L(()=>e(X)||!e(K));let U=de(null);Ls(()=>{const d=window.matchMedia("(max-width: 859px)"),y=window.matchMedia("(orientation: landscape)"),R=()=>{m(K,d.matches,!0),m(X,y.matches,!0)};return R(),d.addEventListener("change",R),y.addEventListener("change",R),M.draftLeaveGuard=()=>e(ve)?{title:"DISCARD DRAFT?",message:"You have unsaved edits in the current mapping draft. Discard changes?",onDiscard:()=>{M.stopLearn(),m(ve,!1),m(ue,!1)}}:null,()=>{d.removeEventListener("change",R),y.removeEventListener("change",R)}}),Ar(()=>{M.hideBottomBar=!e(X)&&(e(K)&&e(Y)==="detail"||e(ve))}),qs(()=>{M.hideBottomBar=!1,M.draftLeaveGuard=null,$r(),Ct&&(clearTimeout(Ct),Ct=null)});let te=de(!1),q=de(qr([])),O=de(null),ue=de(!1),ce=de(null),ve=de(!1),ye=de(0),fe=de(0),$e=de("none"),be=de(0),W=de(null),Qe=de(null);function ln(d){m(W,e(W)===d?null:d,!0)}Ar(()=>{const d=e(W),y=e(Qe);if(!d||!y)return;const R=setTimeout(()=>{const ie=y.querySelector(`[data-panel="${d}"]`);if(!ie)return;const me=y.getBoundingClientRect(),Me=ie.getBoundingClientRect();if(Me.top<me.top||Me.bottom>me.bottom){const Ve=y.scrollTop+(Me.top-me.top);y.scrollTo({top:Math.max(0,Ve),behavior:"smooth"})}},160);return()=>clearTimeout(R)});let Ne=de(!1),Dn=null,Nn=0;Ar(()=>{if(!(!e(r)||!e(b)||e(ve))&&e(r).last_routed_seq>Nn&&e(r).last_routed_mapping_id!==null){Nn=e(r).last_routed_seq;const d=e(l).findIndex(y=>y.id===e(r).last_routed_mapping_id);d>=0&&(M.selectedMappingIdx=d)}});let Ln="";function Jn(d){return JSON.stringify({id:d.id,name:d.name,enabled:d.enabled,snap_include:d.snap_include,source:d.source,targets:d.targets})}Ar(()=>{const d=M.selectedMappingIdx;if(!(e(ve)||e(ue)))if(d!==null&&e(l)[d]){const y=e(l)[d],R=Jn(y),ie=e(O)!==null&&e(ce)===d&&e(O).id===y.id;if(ie&&R===Ln)return;un(d,ie)}else m(O,null),m(ce,null),Ln=""});function Kn(d){return JSON.parse(JSON.stringify({id:d.id,name:d.name,enabled:d.enabled,snap_include:d.snap_include,source:d.source,targets:d.targets}))}function un(d,y=!1){const R=e(l)[d];if(!R)return;const ie=Kn(R);Ln=Jn(R),m(O,ie,!0),m(ue,!1),m(ce,d,!0),m(ve,!1),m(Ne,!1),y?m(fe,Math.max(0,Math.min(e(fe),Math.max(0,ie.targets.length-1))),!0):(m(ye,e(ye)+1),Dn=null,m(fe,0),m(W,null))}function Ae(d){if(!e(ue)&&e(ce)===d&&e(O)!==null){m(Y,"detail");return}if(e(ve)){M.askConfirm({title:"DISCARD DRAFT?",message:"You have unsaved edits in the current mapping draft. Discard changes?",confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{M.stopLearn(),m(ve,!1),m(ue,!1),M.selectedMappingIdx=d,un(d),m(Y,"detail")}});return}M.stopLearn(),M.selectedMappingIdx=d,un(d),m(Y,"detail")}function He(d="pickup"){return{track:"",parameter_id:"",mode:d,min:0,max:127,range_rel:!1,curve:"linear",invert:!1,mom:!1,enc_scale:1,nudge_step:1,nudge_cycle:!1,attr_beats:8,attr_return:!1}}function ze(){if(e(ve)){M.showToast("Save or Cancel current draft first","warn");return}e(te)&&Et(),M.stopLearn(),Dn=null,m(O,{id:0,name:"",enabled:!0,snap_include:!0,source:{port:null,port_name:null,type:"cc",enc_fmt:null,channel:1,number:0,gate_type:"none",gate_timeout_ms:0},targets:[He("pickup")]},!0),m(ye,e(ye)+1),m(ue,!0),m(ce,null),m(ve,!0),m(Ne,!1),m(fe,0),m(W,null),m(Y,"detail")}function $(){M.stopLearn(),M.selectedMappingIdx=null,m(O,null),m(ce,null),m(ue,!1),m(ve,!1),m(Ne,!1),m(W,null),Ln="",m(Y,"list")}function i(){const d=e(ue);M.stopLearn(),m(ve,!1),m(ue,!1),m(Ne,!1),M.selectedMappingIdx!==null&&e(l)[M.selectedMappingIdx]?(un(M.selectedMappingIdx),d&&m(Y,"list")):(M.selectedMappingIdx=null,m(O,null),m(ce,null),m(W,null),Ln="",m(Y,"list")),M.showToast(d?"New mapping cancelled":"Changes reverted","info")}function c(d){return!d||d.track===""||d.track==="sys"||!d.parameter_id?null:d.track==="fx"?`FX:${d.parameter_id}`:d.track==="auto"?`AUTO:${d.parameter_id}`:d.track==="current"?`CUR:${d.parameter_id}`:`${d.track}:${d.parameter_id}`}const C=L(()=>{const d=c(e(B));if(!d||!e(r))return null;const y=e(r).snap_param_count,R=e(r).max_snap_params,ie=e(r).snap_params.find(me=>me.key===d);return ie?{key:d,state:ie.excluded?"excluded":"included",used:y,limit:R}:y>=R?{key:d,state:"limit_full",used:y,limit:R}:{key:d,state:"will_include",used:y,limit:R}});function N(){var ie,me;if(!e(O))return;const d=e(O).targets.filter(Me=>Me.track!==""&&Me.parameter_id!=="");if(d.length===0){M.showToast("Pick or Learn a Destination first","warn");return}const y={...e(O),name:(e(O).name.trim()||Vn(d)).toUpperCase(),targets:d};M.stopLearn();const R=((ie=M.snapshot)==null?void 0:ie.max_snap_params)??24;if(e(ue)||e(ce)===null){const Me=M.addMapping(y);m(ue,!1),m(ve,!1);const Ve=(((me=M.snapshot)==null?void 0:me.mappings.length)??1)-1;m(ce,Ve),M.selectedMappingIdx=Ve,un(Ve);const xn=(Me==null?void 0:Me.auto_excluded)??[];xn.length>0?M.showToast(`Saved — ${xn.length} dest excluded from snapshots (${R}/${R} limit)`,"warn",4500):M.showToast("Mapping created","ok")}else{const Me=M.replaceMapping(e(ce),y);m(ve,!1),un(e(ce),!0);const Ve=(Me==null?void 0:Me.auto_excluded)??[];Ve.length>0?M.showToast(`Saved — ${Ve.length} dest excluded from snapshots (${R}/${R} limit)`,"warn",4500):M.showToast("Mapping saved","ok")}}function P(d){e(O)&&(d(e(O)),m(ve,!0))}const B=L(()=>{var d,y;return((d=e(O))==null?void 0:d.targets[e(fe)])??((y=e(O))==null?void 0:y.targets[0])??null}),Te=L(()=>{if(!e(o)||!e(B)||e(B).track==="sys")return null;for(const d of e(o).dt2_sections){const y=d.params.find(R=>R.id===e(B).parameter_id);if(y)return y}return null}),Se=L(()=>!e(o)||!e(B)||e(B).track!=="sys"?null:e(o).meta_actions.find(d=>d.id===e(B).parameter_id)??null),re=L(()=>{var d,y;return!!(((d=e(O))==null?void 0:d.source.type)==="cc"&&((y=e(O))!=null&&y.source.enc_fmt))}),pe=L(()=>{var d;return!!((d=e(O))!=null&&d.source.gate_type&&e(O).source.gate_type!=="none")});function Ce(d){if(d.type==="cc"&&d.enc_fmt){if(d.enc_fmt==="twos-complement"||d.enc_fmt==="relative-1")return"2cm";if(d.enc_fmt==="binary-offset")return"bof";if(d.enc_fmt==="sign-magnitude")return"smg"}return d.type}function Ke(d){e(O)&&(d&&e(O).source.type!=="none"?(Dn=JSON.parse(JSON.stringify(e(O).source)),M.stopLearn(),P(y=>{y.source={port:null,port_name:null,type:"none",enc_fmt:null,channel:1,number:0,gate_type:"none",gate_timeout_ms:0},y.snap_include=!0}),(e(W)==="value"||e(W)==="gate"||e(W)==="shaping")&&m(W,null)):!d&&e(O).source.type==="none"&&P(y=>{Dn&&Dn.type!=="none"?y.source=JSON.parse(JSON.stringify(Dn)):y.source={port:null,port_name:null,type:"cc",enc_fmt:null,channel:1,number:0,gate_type:"none",gate_timeout_ms:0};for(const R of y.targets){if(R.track==="sys"||R.track==="")continue;const ie=Ie(y.source,R);ie.includes(R.mode)||(R.mode=ie[0])}}))}function ke(d){P(y=>{d==="2cm"?(y.source.type="cc",y.source.enc_fmt="twos-complement"):d==="bof"?(y.source.type="cc",y.source.enc_fmt="binary-offset"):d==="smg"?(y.source.type="cc",y.source.enc_fmt="sign-magnitude"):(y.source.type=d,y.source.enc_fmt=null);for(const R of y.targets){if(R.track==="sys")continue;const ie=Ie(y.source,R);ie.includes(R.mode)||(R.mode=ie[0])}})}function Ie(d,y){var R;if(y.track==="sys"){const ie=(R=e(o))==null?void 0:R.meta_actions.find(me=>me.id===y.parameter_id);return(ie==null?void 0:ie.modes)??["trigger"]}return d.type==="none"?["absolute"]:d.type==="cc"&&d.enc_fmt?["absolute","toggle","nudge"]:d.type==="note"?["toggle","set","nudge","glide","absolute"]:["pickup","absolute","scale","glide","toggle","set","nudge"]}function Be(d,y){return d==="absolute"?y.type==="note"?"VEL":y.type==="cc"&&y.enc_fmt?"REL":"ABS":{pickup:"PCK",scale:"SCL",glide:"GLD",toggle:"TOG",set:"SET",nudge:"NDG",trigger:"TRG"}[d]??d.toUpperCase()}function fn(d){var y;if((y=e(_))!=null&&y.active&&e(_).mode===d){M.stopLearn();return}M.startLearn(d,R=>{if(d==="src"){P(me=>{if(me.source.port=R.port??me.source.port,me.source.port_name=R.port_name??me.source.port_name,me.source.type=R.type??"cc",me.source.enc_fmt=R.enc_fmt??null,me.source.channel=R.channel??1,me.source.number=R.number??0,R.gate_type){me.source.gate_type=R.gate_type,me.source.gate_channel=R.gate_channel??R.channel??1,me.source.gate_number=R.gate_number??0,m(W,"gate");for(const Me of me.targets)Me.track!=="sys"&&(Me.mode="scale")}else if(R.type==="note")for(const Me of me.targets)Me.track!=="sys"&&(Me.mode="toggle");else if(R.enc_fmt)for(const Me of me.targets)Me.track!=="sys"&&(Me.mode="absolute")});const ie=R.gate_type?"PAIRED POS+GATE":R.enc_fmt?`SRC: ${R.enc_fmt.toUpperCase()}`:`SRC LEARNED (CH${R.channel} #${R.number})`;M.showToast(ie,"ok")}else d==="gate"?(P(ie=>{const me=R.type==="cc"&&R.enc_fmt==="twos-complement"?"2cm":R.type==="cc"&&R.enc_fmt==="binary-offset"?"bof":R.type==="cc"&&R.enc_fmt==="sign-magnitude"?"smg":R.type??"cc";ie.source.gate_type=me,ie.source.gate_port=R.port??null,ie.source.gate_port_name=R.port_name??null,ie.source.gate_channel=R.channel??1,ie.source.gate_number=R.number??0,m(W,"gate")}),M.showToast(`GATE LEARNED (CH${R.channel} #${R.number})`,"ok")):d==="dst"&&R.parameter_id&&(P(ie=>{const me=ie.targets[e(fe)];me&&(me.track=R.track??1,me.parameter_id=R.parameter_id,qn(me),e(ue)&&(ie.name=Vn(ie.targets)))}),M.showToast(`DST: ${R.track} ${R.parameter_id}`,"ok"))})}function qn(d){if(!e(o))return;if(d.track==="sys"){const R=e(o).meta_actions.find(ie=>ie.id===d.parameter_id)??e(o).meta_actions[0];R&&(d.parameter_id=R.id,d.mode=R.default_mode,d.meta_arg=R.default_arg,d.meta_arg2=R.default_arg2);return}let y;for(const R of e(o).dt2_sections)if(y=R.params.find(ie=>ie.id===d.parameter_id),y)break;y&&(d.range_rel=!1,d.min=y.min,d.max=y.max)}function Vn(d){var Me,Ve;if(!d.length)return"MAPPING";const y=d[0],R=y.track==="sys"?"SYS":y.track==="fx"?"FX":y.track==="auto"?"AUT":y.track==="current"?"CUR":`T${y.track}`,ie=e(cr).get(y.parameter_id),me=y.track==="sys"?Vr(y.parameter_id,(Ve=(Me=e(o))==null?void 0:Me.meta_actions.find(xn=>xn.id===y.parameter_id))==null?void 0:Ve.short):`${_s(ie==null?void 0:ie.section)} ${Vr(y.parameter_id,ie==null?void 0:ie.short)}`;return d.length>1?`${R} ${me} +${d.length-1}`:`${R} ${me}`}function gr(){P(d=>{const y=d.source.type==="note"?"toggle":d.source.type==="cc"&&d.source.enc_fmt?"absolute":"pickup";d.targets.push(He(y)),m($e,"left"),m(be,e(be)+1),m(fe,d.targets.length-1)})}function Rr(d){!e(O)||e(O).targets.length<=1||P(y=>{y.targets.splice(d,1),m($e,"right"),m(be,e(be)+1),m(fe,Math.max(0,Math.min(e(fe),y.targets.length-1)),!0)})}function br(d){if(!e(O))return;const y=Math.max(0,Math.min(e(O).targets.length-1,d));y!==e(fe)&&(m($e,y>e(fe)?"left":"right",!0),m(be,e(be)+1),m(fe,y,!0))}function _t(d){var Me;if(!d.track||!d.parameter_id)return"UNASSIGNED";if(d.track==="sys"){const Ve=(Me=e(o))==null?void 0:Me.meta_actions.find(xn=>xn.id===d.parameter_id);return`SYS · ${Vr(d.parameter_id,Ve==null?void 0:Ve.short)}`}const y=d.track==="fx"?"FX":d.track==="current"?"CUR":d.track==="auto"?"AUT":`T${xe(Number(d.track))}`,R=e(cr).get(d.parameter_id),ie=_s(R==null?void 0:R.section),me=Vr(d.parameter_id,R==null?void 0:R.short);return`${y} · ${ie} · ${me}`}function ge(d){var ie;if(!d.track||!d.parameter_id)return"Unassigned";if(d.track==="sys"){const me=(ie=e(o))==null?void 0:ie.meta_actions.find(Me=>Me.id===d.parameter_id);return`SYS — ${mo(d.parameter_id,me==null?void 0:me.label)}`}const y=d.track==="fx"?"FX":d.track==="current"?"Active Track":d.track==="auto"?"Auto Ch":`Track ${d.track}`,R=e(cr).get(d.parameter_id);return R?`${y} — ${ii(R.section)}: ${mo(R.id,R.label)}`:`${y} — ${d.parameter_id}`}function Re(){if(!e(O))return;const d=e(O).targets.map((y,R)=>({value:String(R),code:xe(R+1),label:ge(y)}));M.openSelect({title:"DESTINATIONS",value:String(e(fe)),options:d,onSelect:y=>{var ie;const R=Number(y);!Number.isNaN(R)&&R>=0&&R<(((ie=e(O))==null?void 0:ie.targets.length)??0)&&br(R)}})}let _e=!1,Tn=0,bt=-1,et=!1;function z(d){_e=!0,et=!1,Tn=d.clientX,bt=d.pointerId,d.currentTarget.setPointerCapture(d.pointerId)}function we(d){if(!_e||d.pointerId!==bt||!e(O)||e(O).targets.length<=1)return;const y=d.clientX-Tn;Math.abs(y)>=34&&(et=!0,Tn=d.clientX,br(e(fe)+(y<0?1:-1)))}function $n(d){!_e||d.pointerId!==bt||(_e=!1,bt=-1)}function ft(){if(et){et=!1;return}Re()}function sr(d){P(y=>{var xn;const R=y.targets[e(fe)];if(!R||!e(o))return;if(!d){R.track="",R.parameter_id="";return}const ie=d==="fx"||d==="auto"||d==="current"||d==="sys"?d:Number(d),me=R.track==="fx",Me=R.track==="sys",Ve=R.track===""||!R.parameter_id;if(R.track=ie,ie==="sys")R.parameter_id=((xn=e(o).meta_actions[0])==null?void 0:xn.id)??"meta.snap_load",qn(R);else if(ie==="fx"&&(!me||Ve)){const vt=e(o).dt2_sections.find(jn=>jn.is_fx);vt!=null&&vt.params[0]&&(R.parameter_id=vt.params[0].id,qn(R))}else ie!=="fx"&&(me||Me||Ve)&&(R.parameter_id="filter.frequency",R.mode=Ie(y.source,R)[0],qn(R))})}function It(){P(d=>{const y=d.targets[e(fe)];if(!y||!e(Te))return;const R=Math.max(1,e(Te).max-e(Te).min);y.range_rel=!y.range_rel,y.range_rel?(y.min=0,y.max=Math.min(32,R)):(y.min=e(Te).min,y.max=e(Te).max)})}const cr=L(()=>{const d=new Map;if(!e(o))return d;for(const y of e(o).dt2_sections)for(const R of y.params)d.set(R.id,R);return d});function xe(d){return String(Math.max(0,Math.floor(d))).padStart(2,"0")}function cn(d){if(d.type==="none")return"WATCH";const y=d.port?`P${d.port}: `:"P*: ";return d.type==="cc"?d.enc_fmt==="twos-complement"||d.enc_fmt==="relative-1"?`${y}2CM${xe(d.number)}`:d.enc_fmt==="binary-offset"?`${y}BOF${xe(d.number)}`:d.enc_fmt==="sign-magnitude"?`${y}SMG${xe(d.number)}`:`${y}CC${xe(d.number)}`:d.type==="note"?`${y}NT${xe(d.number)}`:d.type==="nrpn"?`${y}NR${d.number}`:d.type==="pitchbend"?`${y}PB`:d.type==="channel-pressure"?`${y}CAT`:d.type==="poly-pressure"?`${y}PAT${xe(d.number)}`:`${y}${String(d.type).toUpperCase()}`}function J(d){var Ve;const y=d.port?`P${xe(d.port)}`:"ANY",R=`CH${xe(d.channel||1)}`,ie=Ce(d),me=((Ve=Mn.find(xn=>xn.value===ie))==null?void 0:Ve.code)??ie.toUpperCase();if(d.type==="pitchbend"||d.type==="channel-pressure")return`${y} · ${R} · ${me}`;const Me=d.type==="nrpn"?String(d.number||0).padStart(5,"0"):String(d.number||0).padStart(3,"0");return`${y} · ${R} · ${me} ${Me}`}function Ee(d){var Me;const y=d.gate_type??"none";if(y==="none")return"NONE";const R=((Me=ms.find(Ve=>Ve.value===y))==null?void 0:Me.code)??y.toUpperCase();if(y==="timeout"){const Ve=String(d.gate_timeout_ms??300).padStart(4,"0");return`${R} · ${Ve}MS`}const ie=`CH${xe(d.gate_channel??d.channel??1)}`;if(y==="pitchbend"||y==="channel-pressure")return`${ie} · ${R}`;const me=String(d.gate_number??0).padStart(3,"0");return`${ie} · ${R} ${me}`}function Xe(d){const y=d;P(R=>{R.source.gate_type=y,y==="timeout"&&!(R.source.gate_timeout_ms&&R.source.gate_timeout_ms>0)&&(R.source.gate_timeout_ms=300)})}function Oe(d){var Me;if(!d.track||!d.parameter_id)return"---";if(d.track==="sys"){const Ve=(Me=e(o))==null?void 0:Me.meta_actions.find(xn=>xn.id===d.parameter_id);return`SYS: ${Vr(d.parameter_id,Ve==null?void 0:Ve.short)}`}const y=e(cr).get(d.parameter_id),R=_s(y==null?void 0:y.section),ie=Vr(d.parameter_id,y==null?void 0:y.short);return d.track==="fx"?`FX|${R}|${ie}`:`${d.track==="current"?"CUR":d.track==="auto"?"AUT":`T${d.track}`}: ${R}: ${ie}`}function Ue(d,y,R){const ie=`${d}:${y}`;e(f).some(Me=>Me.id===ie)?m(f,e(f).filter(Me=>Me.id!==ie),!0):m(f,[...e(f),{id:ie,category:d,value:y,label:R}],!0)}function kn(d){m(f,e(f).filter(y=>y.id!==d),!0)}function sn(){m(f,[],!0),m(v,!1)}function rn(d,y){return e(f).some(R=>R.id===`${d}:${y}`)}const Un=L(()=>{const d=new Set([1,2,3,4]);for(const y of M.ports)y.slot!==null&&d.add(y.slot);for(const y of e(l))y.source.port&&d.add(y.source.port);return Array.from(d).sort((y,R)=>y-R)}),We=L(()=>{const d=new Set;for(const y of e(l))y.source.type==="cc"&&d.add(y.source.number);return Array.from(d).sort((y,R)=>y-R)}),Ze=L(()=>{const d=new Set;for(const y of e(l))y.source.type==="note"&&d.add(y.source.number);return Array.from(d).sort((y,R)=>y-R)}),je=[...Array.from({length:16},(d,y)=>[`T${y+1}`,`T${y+1}`]),["CUR","CUR"],["AUT","AUT"],["FX","FX"],["DLY","DLY"],["REV","REV"],["CHR","CHR"],["MIX","MIX"],["SYS","SYS"]],wn=[["CAT","CAT"],["PAT","PAT"],["PB","PB"],["REL","REL"],["GATE","GATE"],["MACRO","MACRO"]];function Pn(d,y){if(y.category==="port")return String(d.source.port??"")===y.value;if(y.category==="cc")return d.source.type==="cc"&&String(d.source.number)===y.value;if(y.category==="note")return d.source.type==="note"&&String(d.source.number)===y.value;if(y.category==="tracks"){if(y.value==="CUR")return d.targets.some(R=>R.track==="current");if(y.value==="AUT")return d.targets.some(R=>R.track==="auto");if(y.value==="FX")return d.targets.some(R=>R.track==="fx");if(y.value==="SYS")return d.targets.some(R=>R.track==="sys");if(["DLY","REV","CHR","MIX"].includes(y.value))return d.targets.some(R=>{const ie=e(cr).get(R.parameter_id);return ie?_s(ie.section)===y.value:!1});if(y.value.startsWith("T")){const R=Number(y.value.slice(1));return d.targets.some(ie=>ie.track===R)}return!1}return y.category==="aftrtch"?y.value==="CAT"?d.source.type==="channel-pressure":y.value==="PAT"?d.source.type==="poly-pressure":y.value==="PB"?d.source.type==="pitchbend":y.value==="REL"?d.source.type==="cc"&&!!d.source.enc_fmt:y.value==="GATE"?!!(d.source.gate_type&&d.source.gate_type!=="none"):y.value==="MACRO"?d.targets.length>1:!1:!0}const F=L(()=>{if(e(f).length===0)return e(l).map((y,R)=>({m:y,index:R}));const d=new Map;for(const y of e(f)){const R=d.get(y.category)??[];R.push(y),d.set(y.category,R)}return e(l).map((y,R)=>({m:y,index:R})).filter(({m:y})=>{for(const R of d.values())if(!R.some(ie=>Pn(y,ie)))return!1;return!0})}),En=L(()=>e(ne)&&!e(te)&&e(ue)&&e(O)!==null);Ar(()=>{const d=e(ne),y=e(En),R=e(ce),ie=e(U);if(!d||!ie||!y&&R===null)return;const me=requestAnimationFrame(()=>{const Me=y?ie.querySelector('[data-draft-row="true"]'):ie.querySelector(`[data-map-index="${R}"]`);Me==null||Me.scrollIntoView({block:"nearest",behavior:"smooth"})});return()=>cancelAnimationFrame(me)});const an=L(()=>e(F).filter(({m:d})=>e(q).includes(d.id))),pt=L(()=>e(F).length>0&&e(an).length===e(F).length),Ht=L(()=>e(an).some(({m:d})=>!d.enabled));function Ft(){$r(),m(_n,null),m(te,!0),m(q,[],!0)}function Et(){m(te,!1),m(q,[],!0)}function Qn(d){e(q).includes(d)?m(q,e(q).filter(y=>y!==d),!0):m(q,[...e(q),d],!0)}function Ye(){const d=e(F).map(({m:y})=>y.id);e(pt)?m(q,e(q).filter(y=>!d.includes(y)),!0):m(q,Array.from(new Set([...e(q),...d])),!0)}function Gt(){const d=e(an).map(({index:y})=>y);d.length!==0&&M.setMappingsEnabled(d,e(Ht))}function mt(){const d=e(an).map(({index:R})=>R);if(d.length===0)return;const y=d.length;M.askConfirm({title:`DELETE ${y} MAPPING${y===1?"":"S"}?`,message:`Permanently delete ${y} selected mapping${y===1?"":"s"}?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{M.deleteMappings(d),Et()}})}function Yn(){m(b,!e(b)),M.showToast(e(b)?"Follow MIDI ON — selects touched control":"Follow MIDI OFF","info",1600)}function at(d){var ie;m(Ne,!1);const y=d.trim().toUpperCase(),R=(((ie=e(O))==null?void 0:ie.name)||"").trim().toUpperCase();y!==R&&P(me=>{me.name=y})}const en=550,dn=140,Hn=10;let _n=de(null),on=de(null),Bn=de(0),vn=0,nt=0,Dt=!1,qt=-1,Rn=null,ut=0,yn=0,Xn=!1,Zt=-1,Vt=0,Ct=null;function $r(){vn&&(cancelAnimationFrame(vn),vn=0),m(on,null),m(Bn,0)}function zt(d){const y=e(l)[d];if(!y)return;if(e(te)){Qn(y.id);return}e(_n)!==null&&e(_n)!==y.id&&m(_n,null);const R=performance.now(),ie=e(K)&&!e(X);if(Zt===d&&R-Vt<320){Ct&&(clearTimeout(Ct),Ct=null),Zt=-1,Vt=0,M.toggleMapping(d);return}Zt=d,Vt=R,ie?(Ct&&clearTimeout(Ct),Ct=setTimeout(()=>{Ct=null,m(_n,null),Ae(d)},240)):(m(_n,null),Ae(d))}function or(d,y){if(d.button!==0&&d.pointerType==="mouse"||($r(),Rn=y,qt=d.pointerId,ut=d.clientX,yn=d.clientY,Xn=!1,Dt=!1,e(te)))return;m(on,y,!0),m(Bn,0),nt=performance.now();const R=()=>{if(e(on)!==y||Xn)return;const ie=performance.now()-nt;if(ie>=en){Dt=!0,$r(),Ct&&(clearTimeout(Ct),Ct=null),Zt=-1,Vt=0,m(_n,e(_n)===y?null:y,!0);return}m(Bn,ie<=dn?0:Math.min(1,(ie-dn)/(en-dn)),!0),vn=requestAnimationFrame(R)};vn=requestAnimationFrame(R)}function ua(d,y){Rn!==y||d.pointerId!==qt||!Xn&&Math.hypot(d.clientX-ut,d.clientY-yn)>Hn&&(Xn=!0,$r())}function ca(d,y,R){if(Rn!==y||d.pointerId!==qt)return;const ie=Xn,me=Dt;$r(),Rn=null,qt=-1,Xn=!1,!(me||ie)&&zt(R)}function rs(d){Rn===d&&($r(),Rn=null,qt=-1,Xn=!1)}function as(d){var Ve;const y=e(l)[d];if(!y)return;const R=Kn(y),ie=(R.name||"").trim().toUpperCase(),me={name:ie?`${ie} COPY`:"",enabled:R.enabled,snap_include:R.snap_include,source:R.source,targets:R.targets},Me=M.addMapping(me);if(Me)if(Me.auto_excluded.length>0){const xn=((Ve=M.snapshot)==null?void 0:Ve.max_snap_params)??24;M.showToast(`Cloned • Snapshot limit (${xn}) reached — excluded from snapshot`,"warn",3600)}else M.showToast(`Cloned: ${Me.mapping.name||"MAPPING"}`,"ok")}function ss(d){const y=e(l)[d];if(!y)return;const R=y.name||`M${d+1}`;M.askConfirm({title:"DELETE MAPPING?",message:`Permanently delete "${R}"?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{e(ce)===d?(M.stopLearn(),m(ve,!1),m(ue,!1),m(O,null),m(ce,null),m(Ne,!1),m(W,null),Ln="",m(Y,"list")):e(ce)!==null&&d<e(ce)&&m(ce,e(ce)-1),M.deleteMapping(d)}})}const Mn=[{value:"cc",code:"CCAB",label:"CC (Absolute)"},{value:"2cm",code:"2CMR",label:"2CM Relative (1 / 127)"},{value:"bof",code:"BOFR",label:"BOF Relative (65 / 63)"},{value:"smg",code:"SMGR",label:"SMG Relative (1 / 65)"},{value:"note",code:"NOTE",label:"Note"},{value:"nrpn",code:"NRPN",label:"NRPN (14-bit)"},{value:"pitchbend",code:"BEND",label:"Pitch Bend"},{value:"channel-pressure",code:"CHAF",label:"Channel Aftertouch (CAT)"},{value:"poly-pressure",code:"PLAF",label:"Polyphonic Aftertouch (PAT)"}],ms=[{value:"none",code:"NONE",label:"None (Off)"},{value:"timeout",code:"TMO",label:"Activity Timeout"},{value:"cc",code:"CCAB",label:"CC (Absolute)"},{value:"note",code:"NOTE",label:"Note"},{value:"2cm",code:"2CMR",label:"2CM Relative (1 / 127)"},{value:"bof",code:"BOFR",label:"BOF Relative (65 / 63)"},{value:"smg",code:"SMGR",label:"SMG Relative (1 / 65)"},{value:"pitchbend",code:"BEND",label:"Pitch Bend"},{value:"channel-pressure",code:"CHAF",label:"Channel Aftertouch (CAT)"},{value:"poly-pressure",code:"PLAF",label:"Polyphonic Aftertouch (PAT)"}],$a=[{value:"",code:"----",label:"Unassigned (Select or LEARN DST)"},{value:"current",code:"CUR",label:"Active Track (Current)"},{value:"auto",code:"AUT",label:"Auto Channel"},{value:"fx",code:"FX",label:"Global FX Channel"},{value:"sys",code:"SYS",label:"System Meta Action"},...Array.from({length:16},(d,y)=>({value:String(y+1),code:`T${xe(y+1)}`,label:`Track ${y+1}`}))],ao={pickup:"Pickup (Soft Takeover)",absolute:"Absolute (Direct)",scale:"Scale (Proportional)",glide:"Glide (Beat Ramp)",toggle:"Toggle (Min / Max)",set:"Set (Jump to Value)",nudge:"Nudge (Step +/-)",trigger:"Trigger (Fire Action)"},hs=[{value:"linear",code:"LIN",label:"Linear"},{value:"exponential",code:"EXP",label:"Exponential"},{value:"logarithmic",code:"LOG",label:"Logarithmic"}],tt=[{value:"stay",code:"STAY",label:"Stay at Target"},{value:"back",code:"BACK",label:"Return to Previous"}],Ur=[{value:"cur",code:"CUR",label:"Current Slot"},{value:"0",code:"LS",label:"LS (Last Sync)"},{value:"1",code:"S01",label:"Slot 1"},{value:"2",code:"S02",label:"Slot 2"},{value:"3",code:"S03",label:"Slot 3"},{value:"4",code:"S04",label:"Slot 4"}],Aa=[{value:"cur",code:"CUR",label:"Current Slot"},{value:"1",code:"S01",label:"Slot 1"},{value:"2",code:"S02",label:"Slot 2"},{value:"3",code:"S03",label:"Slot 3"},{value:"4",code:"S04",label:"Slot 4"}],Ha=[{value:"1",code:"S01",label:"Slot 1"},{value:"2",code:"S02",label:"Slot 2"},{value:"3",code:"S03",label:"Slot 3"},{value:"4",code:"S04",label:"Slot 4"}],Pr=[{value:"arm",code:"ARM",label:"Arm Output"},{value:"safe",code:"SAFE",label:"Safe Mode (Mute)"}],Ia=[{value:"cur",code:"CUR",label:"Current Setting"},{value:"smart",code:"SMRT",label:"Smart Sync"},{value:"active",code:"ACTV",label:"Active Track"},{value:"full",code:"FULL",label:"Full Sync"}],dr=L(()=>{var y;const d=[{value:"0",code:"ANY",label:"Any Controller"}];for(const R of M.ports)R.slot!==null&&!R.isDt2&&d.push({value:String(R.slot),code:`P${xe(R.slot)}`,label:R.name});return(y=e(O))!=null&&y.source.port&&!M.ports.some(R=>{var ie;return R.slot===((ie=e(O))==null?void 0:ie.source.port)})&&d.push({value:String(e(O).source.port),code:`P${xe(e(O).source.port)}`,label:`${e(O).source.port_name||"Offline"} (Offline)`}),d}),ka=L(()=>{if(!e(o)||!e(B))return[];const d=e(B).track==="fx";return e(o).dt2_sections.filter(y=>y.is_fx===d)}),Us=L(()=>!e(B)||e(B).track===""||e(B).track==="sys"||e(ka).length===0?null:e(ka).find(d=>d.params.some(y=>y.id===e(B).parameter_id))??e(ka)[0]),yo=L(()=>!e(B)||e(B).track===""?[{value:"",code:"---",label:"Select Track First"}]:e(B).track==="sys"?[{value:"sys",code:"SYS",label:"System Meta Actions"}]:e(ka).map(d=>({value:d.id,code:_s(d.id),label:ii(d.id,d.label)}))),x=L(()=>{if(!e(B)||!e(o)||e(B).track==="")return[{value:"",code:"---",label:"Select Track First"}];if(e(B).track==="sys")return e(o).meta_actions.map(y=>({value:y.id,code:Vr(y.id,y.short),label:mo(y.id,y.label)}));const d=e(Us);return d?d.params.map(y=>({value:y.id,code:Vr(y.id,y.short),label:`${mo(y.id,y.label)} (CC ${y.cc})`})):[{value:"",code:"---",label:"No Parameters"}]}),j=L(()=>!e(O)||!e(B)||e(B).track===""?[{value:"pickup",code:"----",label:"Select Track First"}]:e(O).source.type==="none"?[{value:"absolute",code:"WTCH",label:"Watch Only (Snapshots)"}]:Ie(e(O).source,e(B)).map(d=>{let y=ao[d]??d.toUpperCase();return d==="absolute"&&(e(O).source.type==="note"?y="Velocity (Note Velocity)":e(re)&&(y="Relative (Encoder Delta)")),{value:d,code:Be(d,e(O).source),label:y}})),V=L(()=>{var d;return(((d=e(o))==null?void 0:d.glide_rates)??[]).map(y=>({value:String(y.beats),code:y.label.toUpperCase(),label:`Glide Rate: ${y.label}`}))}),Ge=L(()=>{var d;return(((d=e(o))==null?void 0:d.enc_scales)??[]).map(y=>({value:String(y.scale),code:y.label.toUpperCase(),label:`Encoder Step: ${y.label}`}))}),gn=L(()=>{if(!e(B)||e(B).track!=="sys"||!e(Se))return!1;const d=e(Se).id;return d==="meta.snap_load"||d==="meta.morph"||d==="meta.snap_save"||d==="meta.sync"||d==="meta.snap_slot"&&e(B).mode==="trigger"||d==="meta.arm"&&e(B).mode==="set"}),st=L(()=>!e(O)||!e(B)||e(O).source.type==="none"?!0:e(B).track==="sys"?!(e(gn)&&e(Se)):!e(Te));Ar(()=>{e(W)==="shaping"&&e(st)&&m(W,null)});function ct(d){const y=e(ka).find(R=>R.id===d);!y||!y.params[0]||P(R=>{const ie=R.targets[e(fe)];ie&&(ie.parameter_id=y.params[0].id,qn(ie))})}function lr(d,y){var Ve;if(!d.track||!d.parameter_id)return"UNASSIGNED";if(d.track==="sys"){const xn=(Ve=e(o))==null?void 0:Ve.meta_actions.find(jn=>jn.id===d.parameter_id),vt=Vr(d.parameter_id,xn==null?void 0:xn.short);return y.type==="none"?`SYS · ${vt}`:`SYS · ${vt} · ${Be(d.mode,y)}`}const R=d.track==="fx"?"FX":d.track==="current"?"CUR":d.track==="auto"?"AUT":`T${xe(Number(d.track))}`,ie=e(cr).get(d.parameter_id),me=_s(ie==null?void 0:ie.section),Me=Vr(d.parameter_id,ie==null?void 0:ie.short);return y.type==="none"?`${R} · ${me} · ${Me}`:`${R} · ${me} · ${Me} · ${Be(d.mode,y)}`}function Br(d){var Me,Ve,xn,vt;if(((Me=e(O))==null?void 0:Me.source.type)==="none")return"WATCH ONLY";if(!d.track||!d.parameter_id)return"NONE";if(d.track==="sys"&&e(Se)){if(!e(gn))return"NO ARGS";const jn=e(Se).id;if(jn==="meta.snap_load"||jn==="meta.morph"||jn==="meta.snap_save"){const hr=String(d.meta_arg??"cur");return`SLOT ${hr==="cur"?"CUR":hr==="0"?"LS":`S${xe(Number(hr))}`}`}return jn==="meta.snap_slot"?`SLOT S${xe(Number(d.meta_arg??1))}`:jn==="meta.arm"?`${d.meta_arg==="arm"?"ARM":"SAFE"}${d.mom?" · MOM":""}`:jn==="meta.sync"?`MODE ${String(d.meta_arg??"cur").toUpperCase()}`:"NO ARGS"}if(!e(Te))return"NONE";const R=d.mode==="set"||d.mode==="glide"&&(!e(pe)||((Ve=e(O))==null?void 0:Ve.source.type)==="note")?_r(d.max):`${_r(d.min)}..${_r(d.max)}`;if(d.mode==="nudge")return`${R} · STEP ${d.nudge_step??1}`;const ie=((xn=hs.find(jn=>jn.value===(d.curve??"linear")))==null?void 0:xn.code)??"LIN";return["pickup","absolute","scale"].includes(d.mode)&&!e(re)||d.mode==="glide"&&(!e(pe)||((vt=e(O))==null?void 0:vt.source.type)==="note")?`${R} · ${ie}`:R}const ot=L(()=>{if(!e(Te)||!e(B))return{lo:0,hi:127};if(e(B).range_rel){const d=Math.max(1,e(Te).max-e(Te).min);return{lo:-d,hi:d}}return{lo:e(Te).min,hi:e(Te).max}});function _r(d){return!e(B)||!e(Te)?String(d):e(B).range_rel?d>0?`+${d}`:String(d):M.formatParamValue(e(Te).id,d)}var Yr=Gh();let er;var yr=w(Yr),S=w(yr),ht=w(S),Ir=w(ht),fr=w(Ir);vi(fr,{class:"subnav-title-hold",holdMs:500,onTrigger:E,onTap:()=>M.showToast(e(k)?"Hold title to hide filter & edit":"Hold title for filter & batch edit","info",1400),title:"Hold to show or hide Filter & Edit List",children:(d,y)=>{var R=Xm(),ie=h(hn(R),2),me=w(ie);{var Me=vt=>{var jn=Km(),hr=ae(jn,!0);Z(()=>se(hr,e(f).length)),A(vt,jn)};oe(me,vt=>{!e(k)&&e(f).length>0&&vt(Me)})}var Ve=h(me,2);let xn;Z(()=>xn=le(Ve,1,"hdr-chevron svelte-1l0tawc",null,xn,{open:e(k)})),A(d,R)},$$slots:{default:!0}});var Ut=h(Ir,2),pr=w(Ut);let Fr;var Hr=h(pr,2),kr=h(ht,2);{var In=d=>{var y=sh(),R=w(y);let ie;var me=w(R);{var Me=ir=>{var vr=Zm(),Cn=w(vr),it=w(Cn);{var Kt=p=>{var T=Wm();A(p,T)},Xt=p=>{var T=Mr(),G=hn(T);rt(G,17,()=>e(f),ee=>ee.id,(ee,Le)=>{var nn=Jm(),Fe=w(nn),De=ae(Fe,!0);Z(()=>{he(nn,"title",`Remove ${e(Le).label??""} filter`),se(De,e(Le).label)}),I("click",nn,()=>kn(e(Le).id)),A(ee,nn)}),A(p,T)};oe(it,p=>{e(f).length===0?p(Kt):p(Xt,-1)})}var Wt=h(Cn,2),t=w(Wt),s=h(t,2);{var u=p=>{var T=Qm();I("click",T,sn),A(p,T)};oe(s,p=>{e(f).length>0&&p(u)})}I("click",t,()=>m(v,!0)),A(ir,vr)},Ve=ir=>{var vr=th(),Cn=hn(vr),it=w(Cn);rt(it,16,()=>[["port","PORT"],["tracks","TRACKS"],["cc","CCXX"],["note","NTXX"],["aftrtch","AFTRTCH"]],ar,(G,ee)=>{var Le=L(()=>zo(ee,2));let nn=()=>e(Le)[0],Fe=()=>e(Le)[1];var De=xo();let Pe;var tn=ae(De,!0);Z(()=>{Pe=le(De,1,"cat-tab svelte-1l0tawc",null,Pe,{active:e(g)===nn()}),se(tn,Fe())}),I("click",De,()=>m(g,nn(),!0)),A(G,De)});var Kt=h(it,2),Xt=h(Cn,2),Wt=w(Xt);{var t=G=>{var ee=Mr(),Le=hn(ee);rt(Le,17,()=>e(Un),ar,(nn,Fe)=>{var De=xo();let Pe;var tn=ae(De,!0);Z(H=>{Pe=le(De,1,"val-chip svelte-1l0tawc",null,Pe,{selected:H}),se(tn,e(Fe))},[()=>rn("port",String(e(Fe)))]),I("click",De,()=>Ue("port",String(e(Fe)),`P${e(Fe)}`)),A(nn,De)}),A(G,ee)},s=G=>{var ee=Mr(),Le=hn(ee);rt(Le,17,()=>je,ar,(nn,Fe)=>{var De=L(()=>zo(e(Fe),2));let Pe=()=>e(De)[0],tn=()=>e(De)[1];var H=xo();let qe;var Je=ae(H,!0);Z(An=>{qe=le(H,1,"val-chip svelte-1l0tawc",null,qe,{selected:An}),se(Je,tn())},[()=>rn("tracks",Pe())]),I("click",H,()=>Ue("tracks",Pe(),tn())),A(nn,H)}),A(G,ee)},u=G=>{var ee=Mr(),Le=hn(ee);{var nn=De=>{var Pe=eh();A(De,Pe)},Fe=De=>{var Pe=Mr(),tn=hn(Pe);rt(tn,17,()=>e(We),ar,(H,qe)=>{var Je=xo();let An;var tr=ae(Je,!0);Z((pn,Gn)=>{An=le(Je,1,"val-chip svelte-1l0tawc",null,An,{selected:pn}),se(tr,Gn)},[()=>rn("cc",String(e(qe))),()=>xe(e(qe))]),I("click",Je,()=>Ue("cc",String(e(qe)),`CC${xe(e(qe))}`)),A(H,Je)}),A(De,Pe)};oe(Le,De=>{e(We).length===0?De(nn):De(Fe,-1)})}A(G,ee)},p=G=>{var ee=Mr(),Le=hn(ee);{var nn=De=>{var Pe=nh();A(De,Pe)},Fe=De=>{var Pe=Mr(),tn=hn(Pe);rt(tn,17,()=>e(Ze),ar,(H,qe)=>{var Je=xo();let An;var tr=ae(Je,!0);Z((pn,Gn)=>{An=le(Je,1,"val-chip svelte-1l0tawc",null,An,{selected:pn}),se(tr,Gn)},[()=>rn("note",String(e(qe))),()=>xe(e(qe))]),I("click",Je,()=>Ue("note",String(e(qe)),`NT${xe(e(qe))}`)),A(H,Je)}),A(De,Pe)};oe(Le,De=>{e(Ze).length===0?De(nn):De(Fe,-1)})}A(G,ee)},T=G=>{var ee=Mr(),Le=hn(ee);rt(Le,17,()=>wn,ar,(nn,Fe)=>{var De=L(()=>zo(e(Fe),2));let Pe=()=>e(De)[0],tn=()=>e(De)[1];var H=xo();let qe;var Je=ae(H,!0);Z(An=>{qe=le(H,1,"val-chip svelte-1l0tawc",null,qe,{selected:An}),se(Je,tn())},[()=>rn("aftrtch",Pe())]),I("click",H,()=>Ue("aftrtch",Pe(),tn())),A(nn,H)}),A(G,ee)};oe(Wt,G=>{e(g)==="port"?G(t):e(g)==="tracks"?G(s,1):e(g)==="cc"?G(u,2):e(g)==="note"?G(p,3):e(g)==="aftrtch"&&G(T,4)})}I("click",Kt,()=>m(v,!1)),A(ir,vr)};oe(me,ir=>{e(v)?ir(Ve,-1):ir(Me)})}var xn=h(R,2);let vt;var jn=w(xn);{var hr=ir=>{var vr=rh(),Cn=hn(vr),it=w(Cn),Kt=h(it,2),Xt=ae(Kt),Wt=h(Cn,2),t=w(Wt),s=ae(t,!0),u=h(t,2),p=ae(u,!0),T=h(u,2);Z(()=>{se(Xt,`${e(an).length??""} SEL`),t.disabled=e(F).length===0,se(s,e(pt)?"NONE":"ALL"),u.disabled=e(an).length===0,se(p,e(Ht)?"ENABLE":"DISABLE"),T.disabled=e(an).length===0}),I("click",it,Et),I("click",t,Ye),I("click",u,Gt),I("click",T,mt),A(ir,vr)},jr=ir=>{var vr=ah(),Cn=h(hn(vr),2),it=ae(Cn);Z(()=>it.disabled=e(F).length===0),I("click",it,Ft),A(ir,vr)};oe(jn,ir=>{e(te)?ir(hr):ir(jr,-1)})}Z(()=>{ie=le(R,1,"subnav-context filter-bar svelte-1l0tawc",null,ie,{picking:e(v)}),vt=le(xn,1,"subnav-select-row svelte-1l0tawc",null,vt,{active:e(te)})}),Qr(3,y,()=>aa,()=>({duration:150})),A(d,y)};oe(kr,d=>{e(k)&&d(In)})}var Ot=h(S,2),wr=w(Ot);{var mr=d=>{var y=oh(),R=ae(y,!0);Z(()=>se(R,e(l).length===0?`No mappings yet.
Tap + NEW to start.`:"No mappings match active filters.")),A(d,y)},nr=d=>{var y=mh(),R=hn(y),ie=ae(R,!0),me=h(R,2);rt(me,17,()=>e(F),({m:xn,index:vt})=>xn.id,(xn,vt)=>{let jn=()=>e(vt).m,hr=()=>e(vt).index;const jr=L(()=>e(ne)&&!e(te)&&!e(ue)&&e(ce)===hr()),ir=L(()=>e(jr)&&e(ve)),vr=L(()=>e(ir)&&e(O)?e(O):jn()),Cn=L(()=>e(te)&&e(q).includes(jn().id)),it=L(()=>{var pn;return((pn=e(r))==null?void 0:pn.last_routed_mapping_id)===jn().id&&e(r).now_ms-(jn().last_hit_ms??0)<900}),Kt=L(()=>!e(te)&&e(_n)===jn().id),Xt=L(()=>e(on)===jn().id);var Wt=fh();let t;var s=w(Wt),u=w(s);{var p=pn=>{var Gn=lh();let Tt;Z(()=>{Tt=le(Gn,1,"led-bypass-btn svelte-1l0tawc",null,Tt,{on:jn().enabled}),he(Gn,"title",jn().enabled?"Enabled — tap LED to bypass":"Bypassed — tap LED to enable"),he(Gn,"aria-label",jn().enabled?"Disable mapping":"Enable mapping")}),I("click",Gn,()=>M.toggleMapping(hr())),A(pn,Gn)};oe(u,pn=>{e(te)||pn(p)})}var T=h(u,2);let G;var ee=w(T);{var Le=pn=>{var Gn=ih();let Tt;Z(()=>Tt=Pa(Gn,"",Tt,{width:`${e(Bn)*100}%`})),A(pn,Gn)};oe(ee,pn=>{e(Xt)&&e(Bn)>0&&pn(Le)})}var nn=h(ee,2);{var Fe=pn=>{var Gn=uh();let Tt;var wt=ae(Gn,!0);Z(()=>{Tt=le(Gn,1,"select-check svelte-1l0tawc",null,Tt,{checked:e(Cn)}),se(wt,e(Cn)?"✓":"")}),A(pn,Gn)};oe(nn,pn=>{e(te)&&pn(Fe)})}var De=h(nn,2),Pe=w(De),tn=ae(Pe,!0),H=h(De,2);rt(H,21,()=>e(vr).targets,ar,(pn,Gn)=>{var Tt=Ku(),wt=ae(Tt,!0);Z(Ra=>se(wt,Ra),[()=>Oe(e(Gn))]),A(pn,Tt)});var qe=h(H,2);{var Je=pn=>{var Gn=dh(),Tt=w(Gn);{var wt=Ra=>{var vs=ch();A(Ra,vs)};oe(Tt,Ra=>{e(ir)&&Ra(wt)})}A(pn,Gn)};oe(qe,pn=>{e(jr)&&pn(Je)})}var An=h(s,2);{var tr=pn=>{var Gn=_h(),Tt=w(Gn),wt=h(Tt,2);I("click",Tt,()=>{m(_n,null),as(hr())}),I("click",wt,()=>{m(_n,null),ss(hr())}),Qr(3,Gn,()=>aa,()=>({duration:140})),A(pn,Gn)};oe(An,pn=>{e(Kt)&&pn(tr)})}Z(pn=>{t=le(Wt,1,"map-item svelte-1l0tawc",null,t,{selected:e(Cn),editing:e(jr),dirty:e(ir),hot:e(it),expanded:e(Kt)}),he(Wt,"data-map-index",hr()),G=le(T,1,"map-row svelte-1l0tawc",null,G,{disabled:!jn().enabled}),he(T,"aria-current",e(jr)?"true":void 0),he(T,"title",e(te)?"Tap to select / deselect":"Tap to edit • Double-tap to toggle • Hold for Clone / Del"),se(tn,pn)},[()=>cn(e(vr).source)]),I("pointerdown",T,pn=>or(pn,jn().id)),I("pointermove",T,pn=>ua(pn,jn().id)),I("pointerup",T,pn=>ca(pn,jn().id,hr())),Lt("pointercancel",T,()=>rs(jn().id)),Lt("pointerleave",T,()=>rs(jn().id)),I("contextmenu",T,pn=>pn.preventDefault()),I("keydown",T,pn=>{pn.key==="Enter"?zt(hr()):pn.key===" "&&!e(te)&&(pn.preventDefault(),M.toggleMapping(hr()))}),A(xn,Wt)});var Me=h(me,2);{var Ve=xn=>{var vt=ph(),jn=w(vt),hr=h(w(jn),2),jr=w(hr),ir=w(jr),vr=ae(ir,!0),Cn=h(jr,2);rt(Cn,21,()=>e(O).targets,ar,(it,Kt)=>{var Xt=Ku(),Wt=ae(Xt,!0);Z(t=>se(Wt,t),[()=>Oe(e(Kt))]),A(it,Xt)}),Z(it=>se(vr,it),[()=>cn(e(O).source)]),A(xn,vt)};oe(Me,xn=>{e(En)&&e(O)&&xn(Ve)})}Z(()=>se(ie,e(te)?"TAP ROW TO SELECT  ·  SCOPED TO FILTER":"TAP EDIT  ·  2×TAP BYPASS  ·  HOLD FOR EXTRA ACTIONS")),A(d,y)};oe(wr,d=>{e(F).length===0&&!e(En)?d(mr):d(nr,-1)})}As(Ot,d=>m(U,d),()=>e(U));var lt=h(yr,2),Nt=w(lt);{var xr=d=>{var y=hh(),R=h(w(y),2);I("click",R,ze),A(d,y)},Bt=d=>{{let y=L(()=>e(O).name?`CURRENT: ${e(O).name.toUpperCase()}`:"LEAVE EMPTY FOR AUTO NAME"),R=L(()=>(e(O).name||"").toUpperCase());pu(d,{title:"RENAME MAPPING",get subtitle(){return e(y)},get initialValue(){return e(R)},placeholder:"AUTO NAME...",allowEmpty:!0,confirmLabel:"OK",onConfirm:at,onCancel:()=>m(Ne,!1)})}},Lr=d=>{var y=Yh(),R=hn(y),ie=w(R);let me;var Me=w(ie),Ve=w(Me);let xn;var vt=ae(Ve,!0),jn=h(Ve,2),hr=w(jn),jr=w(hr),ir=h(jr);{var vr=Xt=>{var Wt=vh();A(Xt,Wt)};oe(ir,Xt=>{e(ve)&&Xt(vr)})}var Cn=h(Me,2),it=ae(Cn),Kt=h(R,2);Is(Kt,()=>e(ye),Xt=>{var Wt=jh(),t=w(Wt),s=w(t),u=w(s),p=w(u);let T;var G=h(w(p),2);let ee;var Le=h(p,2);{var nn=Mt=>{var Sr=gh();A(Mt,Sr)},Fe=Mt=>{var Sr=xh(),ea=hn(Sr);let da;var _a=w(ea),Fa=h(w(_a),2),Da=w(Fa),ur=ae(Da,!0),At=h(Da,2);let rr;var zr=h(_a,2);{var La=os=>{var pa=yh(),oo=w(pa),lo=w(oo);{let Pt=L(()=>String(e(O).source.port??0));Qt(lo,{label:"PORT",get value(){return e(Pt)},get options(){return e(dr)},onchange:Jt=>{const ta=Number(Jt),xa=M.ports.find(Yt=>Yt.slot===ta);P(Yt=>{Yt.source.port=ta===0?null:ta,Yt.source.port_name=(xa==null?void 0:xa.name)??null})}})}var ko=h(lo,2);{let Pt=L(()=>Ce(e(O).source));Qt(ko,{label:"TYPE",get value(){return e(Pt)},get options(){return Mn},onchange:Jt=>ke(Jt)})}var ma=h(ko,2);{let Pt=L(()=>e(O).source.channel||1);Wr(ma,{label:"CHANNEL",get value(){return e(Pt)},min:1,max:16,digits:3,onchange:Jt=>P(ta=>ta.source.channel=Jt)})}var Ca=h(ma,2);{let Pt=L(()=>e(O).source.type==="note"?"NOTE #":e(O).source.type==="nrpn"?"NRPN #":"CC #"),Jt=L(()=>e(O).source.number||0),ta=L(()=>e(O).source.type==="nrpn"?16383:127),xa=L(()=>e(O).source.type==="nrpn"?5:3),Yt=L(()=>e(O).source.type==="pitchbend"||e(O).source.type==="channel-pressure");Wr(Ca,{get label(){return e(Pt)},get value(){return e(Jt)},min:0,get max(){return e(ta)},get digits(){return e(xa)},get disabled(){return e(Yt)},onchange:Wn=>P(Rt=>Rt.source.number=Wn)})}var gs=h(Ca,2);let bs;var Cs=w(gs);{var Os=Pt=>{var Jt=Xu(),ta=hn(Jt),xa=ae(ta,!0);Z(()=>se(xa,e(_).probing?"PROB":"STOP")),A(Pt,Jt)},wa=Pt=>{var Jt=bh();A(Pt,Jt)};oe(Cs,Pt=>{var Jt;(Jt=e(_))!=null&&Jt.active&&e(_).mode==="src"?Pt(Os):Pt(wa,-1)})}Z(()=>{var Pt,Jt;return bs=le(gs,1,"learn-center-btn amber svelte-1l0tawc",null,bs,{solid:((Pt=e(_))==null?void 0:Pt.active)&&e(_).mode==="src","pulse-amber":((Jt=e(_))==null?void 0:Jt.active)&&e(_).mode==="src"})}),I("click",gs,()=>fn("src")),Qr(3,pa,()=>aa,()=>({duration:140})),A(os,pa)};oe(zr,os=>{e(W)==="value"&&os(La)})}var za=h(ea,2);let so;var jt=w(za),Kr=h(w(jt),2),Gr=w(Kr),Xr=ae(Gr,!0),Ka=h(Gr,2);let fa;var na=h(jt,2);{var ql=os=>{const pa=L(()=>e(O).source.gate_type??"none"),oo=L(()=>e(pa)==="none"),lo=L(()=>!e(oo)&&e(pa)!=="timeout"),ko=L(()=>e(lo)&&e(pa)!=="pitchbend"&&e(pa)!=="channel-pressure");var ma=wh(),Ca=w(ma),gs=w(Ca);Qt(gs,{label:"TYPE",get value(){return e(pa)},get options(){return ms},onchange:Yt=>Xe(Yt)});var bs=h(gs,2);{let Yt=L(()=>e(O).source.gate_timeout_ms??(e(pa)==="timeout"?300:0)),Wn=L(()=>e(pa)==="timeout"?100:0);Wr(bs,{label:"TIMEOUT MS",get value(){return e(Yt)},get min(){return e(Wn)},max:1500,step:10,digits:4,get disabled(){return e(oo)},onchange:Rt=>P(gt=>gt.source.gate_timeout_ms=Rt)})}var Cs=h(bs,2);{let Yt=L(()=>e(O).source.gate_channel??e(O).source.channel??1),Wn=L(()=>!e(lo));Wr(Cs,{label:"CHANNEL",get value(){return e(Yt)},min:1,max:16,digits:3,get disabled(){return e(Wn)},onchange:Rt=>P(gt=>gt.source.gate_channel=Rt)})}var Os=h(Cs,2);{let Yt=L(()=>e(pa)==="note"?"NOTE #":"CC #"),Wn=L(()=>e(O).source.gate_number??0),Rt=L(()=>!e(ko));Wr(Os,{get label(){return e(Yt)},get value(){return e(Wn)},min:0,max:127,digits:3,get disabled(){return e(Rt)},onchange:gt=>P(Cr=>Cr.source.gate_number=gt)})}var wa=h(Os,2);let Pt;var Jt=w(wa);{var ta=Yt=>{var Wn=Xu(),Rt=hn(Wn),gt=ae(Rt,!0);Z(()=>se(gt,e(_).probing?"PROB":"STOP")),A(Yt,Wn)},xa=Yt=>{var Wn=kh();A(Yt,Wn)};oe(Jt,Yt=>{var Wn;(Wn=e(_))!=null&&Wn.active&&e(_).mode==="gate"?Yt(ta):Yt(xa,-1)})}Z(()=>{var Yt,Wn;return Pt=le(wa,1,"learn-center-btn amber svelte-1l0tawc",null,Pt,{solid:((Yt=e(_))==null?void 0:Yt.active)&&e(_).mode==="gate","pulse-amber":((Wn=e(_))==null?void 0:Wn.active)&&e(_).mode==="gate"})}),I("click",wa,()=>fn("gate")),Qr(3,ma,()=>aa,()=>({duration:140})),A(os,ma)};oe(na,os=>{e(W)==="gate"&&os(ql)})}Z((os,pa)=>{da=le(ea,1,"collapse-group svelte-1l0tawc",null,da,{open:e(W)==="value"}),he(_a,"aria-expanded",e(W)==="value"),se(ur,os),rr=le(At,0,"collapse-chevron svelte-1l0tawc",null,rr,{open:e(W)==="value"}),so=le(za,1,"collapse-group svelte-1l0tawc",null,so,{open:e(W)==="gate"}),he(jt,"aria-expanded",e(W)==="gate"),se(Xr,pa),fa=le(Ka,0,"collapse-chevron svelte-1l0tawc",null,fa,{open:e(W)==="gate"})},[()=>J(e(O).source),()=>Ee(e(O).source)]),I("click",_a,()=>ln("value")),I("click",jt,()=>ln("gate")),A(Mt,Sr)};oe(Le,Mt=>{e(O).source.type==="none"?Mt(nn):Mt(Fe,-1)})}var De=h(s,2),Pe=w(De),tn=w(Pe),H=w(tn),qe=h(H,2),Je=w(qe);Is(Je,()=>e(be),Mt=>{var Sr=Eh();let ea;var da=w(Sr),_a=ae(da,!0),Fa=h(da,2);{var Da=ur=>{var At=Sh(),rr=ae(At);Z((zr,La)=>se(rr,`${zr??""}/${La??""}`),[()=>xe(e(fe)+1),()=>xe(e(O).targets.length)]),A(ur,At)};oe(Fa,ur=>{e(O).targets.length>1&&ur(Da)})}Z(ur=>{ea=le(Sr,1,"dest-center-top svelte-1l0tawc",null,ea,{"slide-left":e($e)==="left"&&e(be)>0,"slide-right":e($e)==="right"&&e(be)>0}),se(_a,ur)},[()=>e(B)?_t(e(B)):"UNASSIGNED"]),A(Mt,Sr)});var An=h(Je,2);{var tr=Mt=>{var Sr=Th();let ea;var da=w(Sr);{var _a=ur=>{var At=Wo("INCLUDED IN SNAPSHOT");A(ur,At)},Fa=ur=>{var At=Wo("EXCLUDED FROM SNAPSHOT");A(ur,At)},Da=ur=>{var At=Wo("SNAPSHOT LIMIT FULL");A(ur,At)};oe(da,ur=>{e(C).state==="included"||e(C).state==="will_include"?ur(_a):e(C).state==="excluded"?ur(Fa,1):ur(Da,-1)})}Z(()=>ea=le(Sr,1,"dest-center-snap truncate svelte-1l0tawc",null,ea,{"is-included":e(C).state==="included"||e(C).state==="will_include","is-limit":e(C).state==="limit_full"})),A(Mt,Sr)};oe(An,Mt=>{e(C)&&Mt(tr)})}var pn=h(qe,2),Gn=h(pn,2);{var Tt=Mt=>{var Sr=Mh();I("click",Sr,()=>Rr(e(fe))),A(Mt,Sr)};oe(Gn,Mt=>{e(O).targets.length>1&&Mt(Tt)})}var wt=h(Gn,2),Ra=h(tn,2);{var vs=Mt=>{var Sr=Mr(),ea=hn(Sr);Is(ea,()=>`${e(O).id}-${e(fe)}`,da=>{var _a=Bh(),Fa=hn(_a);let Da;var ur=w(Fa),At=h(w(ur),2),rr=w(At),zr=ae(rr,!0),La=h(rr,2);let za;var so=h(ur,2);{var jt=ma=>{var Ca=Lh(),gs=w(Ca),bs=w(gs);{let Wn=L(()=>String(e(B).track));Qt(bs,{label:"TRACK",get value(){return e(Wn)},get options(){return $a},onchange:Rt=>sr(Rt)})}var Cs=h(bs,2);{let Wn=L(()=>{var gt;return e(B).track==="sys"?"sys":((gt=e(Us))==null?void 0:gt.id)??""}),Rt=L(()=>e(B).track===""||e(B).track==="sys");Qt(Cs,{label:"SECTION",get value(){return e(Wn)},get options(){return e(yo)},get disabled(){return e(Rt)},onchange:gt=>ct(gt)})}var Os=h(Cs,2);{let Wn=L(()=>e(B).track==="sys"?"ACTION":"PARAM"),Rt=L(()=>e(B).track==="");Qt(Os,{get label(){return e(Wn)},get value(){return e(B).parameter_id},get options(){return e(x)},get disabled(){return e(Rt)},onchange:gt=>P(Cr=>{const ha=Cr.targets[e(fe)];ha.parameter_id=gt,qn(ha)})})}var wa=h(Os,2);{let Wn=L(()=>e(O).source.type==="none"?"absolute":e(B).mode),Rt=L(()=>e(O).source.type==="none"||e(B).track==="");Qt(wa,{label:"MODE",get value(){return e(Wn)},get options(){return e(j)},get disabled(){return e(Rt)},onchange:gt=>P(Cr=>{Cr.targets[e(fe)].mode=gt})})}var Pt=h(wa,2);let Jt;var ta=w(Pt);{var xa=Wn=>{var Rt=Ah();A(Wn,Rt)},Yt=Wn=>{var Rt=Rh();A(Wn,Rt)};oe(ta,Wn=>{var Rt;(Rt=e(_))!=null&&Rt.active&&e(_).mode==="dst"?Wn(xa):Wn(Yt,-1)})}Z(()=>{var Wn,Rt;return Jt=le(Pt,1,"learn-center-btn amber svelte-1l0tawc",null,Jt,{solid:((Wn=e(_))==null?void 0:Wn.active)&&e(_).mode==="dst","pulse-amber":((Rt=e(_))==null?void 0:Rt.active)&&e(_).mode==="dst"})}),I("click",Pt,()=>fn("dst")),Qr(3,Ca,()=>aa,()=>({duration:140})),A(ma,Ca)};oe(so,ma=>{e(W)==="target"&&ma(jt)})}var Kr=h(Fa,2);let Gr;var Xr=w(Kr),Ka=w(Xr),fa=ae(Ka,!0),na=h(Ka,2),ql=w(na),os=ae(ql,!0),pa=h(ql,2);let oo;var lo=h(Xr,2);{var ko=ma=>{var Ca=Uh(),gs=w(Ca),bs=w(gs);{var Cs=wa=>{var Pt=Mr(),Jt=hn(Pt);{var ta=gt=>{var Cr=zl(),ha=w(Cr);{let ls=L(()=>String(e(B).meta_arg??"cur"));Qt(ha,{label:"TARGET SLOT",get value(){return e(ls)},get options(){return Ur},onchange:ra=>P(qa=>{qa.targets[e(fe)].meta_arg=ra==="cur"?"cur":Number(ra)})})}A(gt,Cr)},xa=gt=>{var Cr=zl(),ha=w(Cr);{let ls=L(()=>String(e(B).meta_arg??"cur"));Qt(ha,{label:"SAVE SLOT",get value(){return e(ls)},get options(){return Aa},onchange:ra=>P(qa=>{qa.targets[e(fe)].meta_arg=ra==="cur"?"cur":Number(ra)})})}A(gt,Cr)},Yt=gt=>{var Cr=zl(),ha=w(Cr);{let ls=L(()=>String(e(B).meta_arg??1));Qt(ha,{label:"SELECT SLOT",get value(){return e(ls)},get options(){return Ha},onchange:ra=>P(qa=>{qa.targets[e(fe)].meta_arg=Number(ra)})})}A(gt,Cr)},Wn=gt=>{var Cr=Ch(),ha=hn(Cr),ls=w(ha);{let Bs=L(()=>e(B).meta_arg==="arm"?"arm":"safe");Qt(ls,{label:"SET VALUE",get value(){return e(Bs)},get options(){return Pr},onchange:qo=>P(Uo=>{Uo.targets[e(fe)].meta_arg=qo})})}var ra=h(ha,2);let qa;var Ul=h(w(ra),2);let Do;Z((Bs,qo,Uo)=>{he(ra,"aria-checked",Bs),qa=le(ra,1,"toggle-row svelte-1l0tawc",null,qa,{on:qo}),Do=le(Ul,1,"toggle-track svelte-1l0tawc",null,Do,{on:Uo})},[()=>!!e(B).mom,()=>!!e(B).mom,()=>!!e(B).mom]),I("click",ra,()=>P(Bs=>Bs.targets[e(fe)].mom=!Bs.targets[e(fe)].mom)),A(gt,Cr)},Rt=gt=>{var Cr=zl(),ha=w(Cr);{let ls=L(()=>String(e(B).meta_arg??"cur"));Qt(ha,{label:"SYNC MODE",get value(){return e(ls)},get options(){return Ia},onchange:ra=>P(qa=>{qa.targets[e(fe)].meta_arg=ra})})}A(gt,Cr)};oe(Jt,gt=>{e(Se).id==="meta.snap_load"||e(Se).id==="meta.morph"?gt(ta):e(Se).id==="meta.snap_save"?gt(xa,1):e(Se).id==="meta.snap_slot"&&e(B).mode==="trigger"?gt(Yt,2):e(Se).id==="meta.arm"&&e(B).mode==="set"?gt(Wn,3):e(Se).id==="meta.sync"&&gt(Rt,4)})}A(wa,Pt)},Os=wa=>{const Pt=L(()=>e(B).mode==="set"||e(B).mode==="glide"&&(!e(pe)||e(O).source.type==="note")),Jt=L(()=>["pickup","absolute","scale"].includes(e(B).mode)&&!e(re)||e(B).mode==="glide"&&(!e(pe)||e(O).source.type==="note")),ta=L(()=>e(B).mode==="glide"),xa=L(()=>e(pe)&&["pickup","absolute","scale"].includes(e(B).mode)),Yt=L(()=>e(re)&&e(B).mode==="absolute"),Wn=L(()=>e(B).mode==="nudge"),Rt=L(()=>e(Te).machines&&!e(B).range_rel?e(Te):null),gt=L(()=>Math.max(3,String(Math.max(Math.abs(e(ot).lo),Math.abs(e(ot).hi))).length));var Cr=qh(),ha=hn(Cr);{var ls=Fn=>{var On=Oh();let dt;var Or=h(w(On),2);let Nr;Z((Er,Oa,Xa)=>{he(On,"aria-checked",Er),dt=le(On,1,"toggle-row svelte-1l0tawc",null,dt,{on:Oa}),Nr=le(Or,1,"toggle-track svelte-1l0tawc",null,Nr,{on:Xa})},[()=>!!e(B).range_rel,()=>!!e(B).range_rel,()=>!!e(B).range_rel]),I("click",On,It),A(Fn,On)};oe(ha,Fn=>{!e(re)&&e(B).mode!=="nudge"&&Fn(ls)})}var ra=h(ha,2),qa=w(ra);{let Fn=L(()=>e(B).range_rel?"dMIN":"MIN");Wr(qa,{get label(){return e(Fn)},get value(){return e(B).min},get min(){return e(ot).lo},get max(){return e(ot).hi},get digits(){return e(gt)},get disabled(){return e(Pt)},get guidedParam(){return e(Rt)},formatValue:_r,onchange:On=>P(dt=>dt.targets[e(fe)].min=On)})}var Ul=h(qa,2);{let Fn=L(()=>e(Pt)?e(B).range_rel?e(B).mode==="set"?"dVAL":"dTGT":e(B).mode==="set"?"VAL":"TARGET":e(B).range_rel?"dMAX":"MAX");Wr(Ul,{get label(){return e(Fn)},get value(){return e(B).max},get min(){return e(ot).lo},get max(){return e(ot).hi},get digits(){return e(gt)},get guidedParam(){return e(Rt)},formatValue:_r,onchange:On=>P(dt=>dt.targets[e(fe)].max=On)})}var Do=h(Ul,2);{var Bs=Fn=>{{let On=L(()=>String(e(B).enc_scale??1));Qt(Fn,{label:"ENC STEP",get value(){return e(On)},get options(){return e(Ge)},onchange:dt=>P(Or=>Or.targets[e(fe)].enc_scale=Number(dt))})}},qo=Fn=>{{let On=L(()=>e(B).nudge_step??1),dt=L(()=>Math.min(64,Math.max(1,e(Te).max-e(Te).min)));Wr(Fn,{label:"NUDGE STEP",get value(){return e(On)},min:1,get max(){return e(dt)},digits:3,onchange:Or=>P(Nr=>Nr.targets[e(fe)].nudge_step=Or)})}},Uo=Fn=>{{let On=L(()=>e(B).curve??"linear"),dt=L(()=>!e(Jt));Qt(Fn,{label:"CURVE",get value(){return e(On)},get options(){return hs},get disabled(){return e(dt)},onchange:Or=>P(Nr=>Nr.targets[e(fe)].curve=Or)})}};oe(Do,Fn=>{e(Yt)?Fn(Bs):e(Wn)?Fn(qo,1):Fn(Uo,-1)})}var mu=h(Do,2);{var ud=Fn=>{{let On=L(()=>String(e(B).attr_beats??8));Qt(Fn,{label:"GLIDE RATE",get value(){return e(On)},get options(){return e(V)},onchange:dt=>P(Or=>Or.targets[e(fe)].attr_beats=Number(dt))})}},cd=Fn=>{{let On=L(()=>e(B).attr_return?"back":"stay"),dt=L(()=>!e(xa));Qt(Fn,{label:"ON RELEASE",get value(){return e(On)},get options(){return tt},get disabled(){return e(dt)},onchange:Or=>P(Nr=>Nr.targets[e(fe)].attr_return=Or==="back")})}};oe(mu,Fn=>{e(ta)?Fn(ud):Fn(cd,-1)})}var dd=h(mu,2),_d=w(dd);{let Fn=L(()=>!e(Jt)),On=L(()=>e(Pt)?e(ot).lo:e(B).min),dt=L(()=>e(B).curve??"linear");Bm(_d,{circular:!0,get dimmed(){return e(Fn)},get min(){return e(On)},get max(){return e(B).max},get domainMin(){return e(Te).min},get domainMax(){return e(Te).max},get curve(){return e(dt)},get rangeRel(){return e(B).range_rel}})}var hu=h(ra,2);{var fd=Fn=>{var On=Nh();let dt;var Or=h(w(On),2);let Nr;Z((Er,Oa,Xa)=>{he(On,"aria-checked",Er),dt=le(On,1,"toggle-row svelte-1l0tawc",null,dt,{on:Oa}),Nr=le(Or,1,"toggle-track svelte-1l0tawc",null,Nr,{on:Xa})},[()=>!!e(B).attr_return,()=>!!e(B).attr_return,()=>!!e(B).attr_return]),I("click",On,()=>P(Er=>Er.targets[e(fe)].attr_return=!Er.targets[e(fe)].attr_return)),A(Fn,On)};oe(hu,Fn=>{e(B).mode==="glide"&&Fn(fd)})}var vu=h(hu,2);{var pd=Fn=>{var On=Ph();let dt;var Or=h(w(On),2);let Nr;Z((Er,Oa,Xa)=>{he(On,"aria-checked",Er),dt=le(On,1,"toggle-row svelte-1l0tawc",null,dt,{on:Oa}),Nr=le(Or,1,"toggle-track svelte-1l0tawc",null,Nr,{on:Xa})},[()=>!!e(B).invert,()=>!!e(B).invert,()=>!!e(B).invert]),I("click",On,()=>P(Er=>Er.targets[e(fe)].invert=!Er.targets[e(fe)].invert)),A(Fn,On)};oe(vu,Fn=>{e(re)&&e(B).mode==="absolute"&&Fn(pd)})}var gu=h(vu,2);{var md=Fn=>{var On=Ih();let dt;var Or=h(w(On),2);let Nr;Z((Er,Oa,Xa)=>{he(On,"aria-checked",Er),dt=le(On,1,"toggle-row svelte-1l0tawc",null,dt,{on:Oa}),Nr=le(Or,1,"toggle-track svelte-1l0tawc",null,Nr,{on:Xa})},[()=>!!e(B).invert,()=>!!e(B).invert,()=>!!e(B).invert]),I("click",On,()=>P(Er=>Er.targets[e(fe)].invert=!Er.targets[e(fe)].invert)),A(Fn,On)};oe(gu,Fn=>{e(B).mode==="toggle"&&Fn(md)})}var bu=h(gu,2);{var hd=Fn=>{var On=Fh();let dt;var Or=h(w(On),2);let Nr;Z((Er,Oa,Xa)=>{he(On,"aria-checked",Er),dt=le(On,1,"toggle-row svelte-1l0tawc",null,dt,{on:Oa}),Nr=le(Or,1,"toggle-track svelte-1l0tawc",null,Nr,{on:Xa})},[()=>!!e(B).mom,()=>!!e(B).mom,()=>!!e(B).mom]),I("click",On,()=>P(Er=>Er.targets[e(fe)].mom=!Er.targets[e(fe)].mom)),A(Fn,On)};oe(bu,Fn=>{e(B).mode==="set"&&Fn(hd)})}var vd=h(bu,2);{var gd=Fn=>{var On=Dh(),dt=hn(On);let Or;var Nr=h(w(dt),2);let Er;var Oa=h(dt,2);let Xa;var bd=h(w(Oa),2);let yu;Z((io,yd,kd,wd,xd,Sd)=>{he(dt,"aria-checked",io),Or=le(dt,1,"toggle-row svelte-1l0tawc",null,Or,{on:yd}),Er=le(Nr,1,"toggle-track svelte-1l0tawc",null,Er,{on:kd}),he(Oa,"aria-checked",wd),Xa=le(Oa,1,"toggle-row svelte-1l0tawc",null,Xa,{on:xd}),yu=le(bd,1,"toggle-track svelte-1l0tawc",null,yu,{on:Sd})},[()=>!!e(B).nudge_cycle,()=>!!e(B).nudge_cycle,()=>!!e(B).nudge_cycle,()=>!!e(B).invert,()=>!!e(B).invert,()=>!!e(B).invert]),I("click",dt,()=>P(io=>io.targets[e(fe)].nudge_cycle=!io.targets[e(fe)].nudge_cycle)),I("click",Oa,()=>P(io=>io.targets[e(fe)].invert=!io.targets[e(fe)].invert)),A(Fn,On)};oe(vd,Fn=>{e(B).mode==="nudge"&&Fn(gd)})}A(wa,Cr)};oe(bs,wa=>{e(B).track==="sys"&&e(Se)?wa(Cs):e(Te)&&wa(Os,1)})}Qr(3,Ca,()=>aa,()=>({duration:140})),A(ma,Ca)};oe(lo,ma=>{e(W)==="shaping"&&!e(st)&&ma(ko)})}Z((ma,Ca)=>{Da=le(Fa,1,"collapse-group svelte-1l0tawc",null,Da,{open:e(W)==="target"}),he(ur,"aria-expanded",e(W)==="target"),se(zr,ma),za=le(La,0,"collapse-chevron svelte-1l0tawc",null,za,{open:e(W)==="target"}),Gr=le(Kr,1,"collapse-group svelte-1l0tawc",null,Gr,{open:e(W)==="shaping"&&!e(st)}),Xr.disabled=e(st),he(Xr,"aria-expanded",e(W)==="shaping"&&!e(st)),se(fa,e(B).track==="sys"?"ACTION":"SHAPING"),se(os,Ca),oo=le(pa,0,"collapse-chevron svelte-1l0tawc",null,oo,{open:e(W)==="shaping"&&!e(st)})},[()=>lr(e(B),e(O).source),()=>Br(e(B))]),I("click",ur,()=>ln("target")),I("click",Xr,()=>ln("shaping")),A(da,_a)}),A(Mt,Sr)};oe(Ra,Mt=>{e(B)&&e(o)&&Mt(vs)})}As(Wt,Mt=>m(Qe,Mt),()=>e(Qe)),Z(()=>{he(p,"aria-checked",e(O).source.type==="none"),T=le(p,1,"toggle-row svelte-1l0tawc",null,T,{on:e(O).source.type==="none"}),ee=le(G,1,"toggle-track svelte-1l0tawc",null,ee,{on:e(O).source.type==="none"}),H.disabled=e(fe)<=0,pn.disabled=e(fe)>=e(O).targets.length-1}),I("click",p,()=>{var Mt;return Ke(((Mt=e(O))==null?void 0:Mt.source.type)!=="none")}),I("click",H,()=>br(e(fe)-1)),I("pointerdown",qe,z),I("pointermove",qe,we),I("pointerup",qe,$n),Lt("pointercancel",qe,$n),I("click",qe,ft),I("contextmenu",qe,Mt=>Mt.preventDefault()),I("click",pn,()=>br(e(fe)+1)),I("click",wt,gr),A(Xt,Wt)}),Z(()=>{me=le(ie,1,"subnav-primary svelte-1l0tawc",null,me,{"is-dirty":e(ve)}),xn=le(Ve,1,"subnav-btn detail-lead-btn svelte-1l0tawc",null,xn,{"is-cancel":e(ve)}),he(Ve,"aria-label",e(ve)?"Cancel edits":e(X)?"Close mapping editor":"Back to mappings list"),se(vt,e(ve)?"CANCEL":e(X)?"CLOSE":"← BACK"),se(jr,e(O).name||(e(ue)?"NEW MAPPING":`M${(e(ce)??0)+1}`)),it.disabled=!e(ve)}),I("click",Ve,()=>{e(ve)?i():e(X)?$():m(Y,"list")}),I("click",jn,()=>m(Ne,!0)),I("click",it,N),A(d,y)};oe(Nt,d=>{e(O)?e(Ne)?d(Bt,1):d(Lr,-1):d(xr)})}Z(()=>{er=le(Yr,1,"ctrl-shell svelte-1l0tawc",null,er,{"show-detail":e(Y)==="detail"}),Fr=le(pr,1,"subnav-btn step-1 svelte-1l0tawc",null,Fr,{"follow-on":e(b)})}),I("click",pr,Yn),I("click",Hr,ze),A(a,Yr),ia()}Va(["click","pointerdown","pointermove","pointerup","contextmenu","keydown"]);var $h=D('<span class="hdr-flt-badge tabular svelte-1qq7y6g"> </span>'),Hh=D('<span class="subnav-title truncate svelte-1qq7y6g">FEEDBACK MAPPINGS</span> <span class="hdr-hold-cue svelte-1qq7y6g"><!> <span aria-hidden="true">▾</span></span>',1),zh=D('<span class="filter-label svelte-1qq7y6g">FILTER LIST</span>'),Kh=D('<button type="button" class="active-chip svelte-1qq7y6g"><span> </span><span class="chip-x svelte-1qq7y6g">×</span></button>'),Xh=D('<button type="button" class="filter-act-btn fstep-2 svelte-1qq7y6g">CLEAR</button>'),Wh=D('<div class="filter-inline svelte-1qq7y6g"><div class="filter-chips-wrap svelte-1qq7y6g"><!></div> <div class="filter-actions svelte-1qq7y6g"><button type="button" class="filter-act-btn fstep-1 svelte-1qq7y6g">+ ADD</button> <!></div></div>'),jo=D('<button type="button"> </button>'),Jh=D('<span class="filter-empty svelte-1qq7y6g">NO CC LED RULES YET</span>'),Qh=D('<span class="filter-empty svelte-1qq7y6g">NO NOTE LED RULES YET</span>'),Zh=D('<div class="picker-cats svelte-1qq7y6g"><!> <button type="button" class="cat-done svelte-1qq7y6g" title="Close filter picker">DONE</button></div> <div class="picker-values svelte-1qq7y6g"><!></div>',1),ev=D('<div class="subnav-left svelte-1qq7y6g"><button type="button" class="subnav-btn subnav-back-always svelte-1qq7y6g" aria-label="Exit batch edit">←</button> <span class="subnav-title subnav-title-pad truncate svelte-1qq7y6g"> </span></div> <div class="subnav-actions svelte-1qq7y6g"><button type="button" class="subnav-btn step-1 svelte-1qq7y6g" title="Select or deselect all rules matching current filter"> </button> <button type="button" class="subnav-btn step-2 svelte-1qq7y6g"> </button> <button type="button" class="subnav-btn svc-danger svelte-1qq7y6g">DEL</button></div>',1),nv=D('<div class="subnav-left svelte-1qq7y6g"><span class="batch-label svelte-1qq7y6g">EDIT LIST</span></div> <div class="subnav-actions svelte-1qq7y6g"><button type="button" class="subnav-btn select-trigger svelte-1qq7y6g" title="Start batch edit for filtered feedback rules">START</button></div>',1),tv=D('<div class="subnav-drawer svelte-1qq7y6g"><div><!></div> <div><!></div></div>'),rv=D('<div class="empty-list svelte-1qq7y6g"> </div>'),av=D('<button type="button"><span class="led-bar svelte-1qq7y6g"></span></button>'),sv=D('<span class="row-hold-fill svelte-1qq7y6g"></span>'),ov=D("<span> </span>"),Wu=D('<span class="dest-code truncate svelte-1qq7y6g"> </span>'),lv=D('<span class="row-draft-badge svelte-1qq7y6g">DRAFT</span>'),iv=D('<div class="row-edit-meta svelte-1qq7y6g" aria-hidden="true"><!> <span class="row-edit-arrow svelte-1qq7y6g">▸</span></div>'),uv=D('<div class="row-actions svelte-1qq7y6g"><button type="button" class="ra-btn ra-clone svelte-1qq7y6g">CLONE</button> <button type="button" class="ra-btn ra-del svelte-1qq7y6g">DEL</button></div>'),cv=D('<article><div class="rule-row-shell svelte-1qq7y6g"><!> <div role="button" tabindex="0"><!> <!> <div class="rule-src svelte-1qq7y6g"><span class="src-code svelte-1qq7y6g"> </span> <span class="arrow svelte-1qq7y6g">→</span></div> <div class="rule-dests svelte-1qq7y6g"></div> <!></div></div> <!></article>'),dv=D('<article class="rule-item draft-row svelte-1qq7y6g" data-draft-row="true"><div class="rule-row-shell svelte-1qq7y6g"><div class="led-bypass-btn draft-led svelte-1qq7y6g" aria-hidden="true"><span class="led-bar svelte-1qq7y6g"></span></div> <div class="rule-row draft-card-row svelte-1qq7y6g" role="status" aria-label="New feedback rule draft"><div class="rule-src svelte-1qq7y6g"><span class="src-code svelte-1qq7y6g"> </span> <span class="arrow svelte-1qq7y6g">→</span></div> <div class="rule-dests svelte-1qq7y6g"></div> <div class="row-edit-meta svelte-1qq7y6g" aria-hidden="true"><span class="row-draft-badge svelte-1qq7y6g">DRAFT</span> <span class="row-edit-arrow svelte-1qq7y6g">▸</span></div></div></div></article>'),_v=D('<div class="hud-legend svelte-1qq7y6g" aria-hidden="true"> </div> <!> <!>',1),fv=D('<div class="empty-detail svelte-1qq7y6g"><div class="empty-title svelte-1qq7y6g">SELECT OR CREATE A FEEDBACK RULE</div> <button type="button" class="primary">+ NEW RULE</button></div>'),pv=D('<span class="dirty-star svelte-1qq7y6g">*</span>'),mv=D('<span class="learn-main svelte-1qq7y6g">TURN</span> <span class="learn-sub svelte-1qq7y6g">ESC</span>',1),hv=D('<span class="learn-main svelte-1qq7y6g">LEARN</span> <span class="learn-sub svelte-1qq7y6g">DT2</span>',1),vv=D('<div class="collapse-body svelte-1qq7y6g"><div class="source-quad svelte-1qq7y6g"><!> <!> <!> <div class="now-tile svelte-1qq7y6g" aria-label="Live parameter value and domain"><span class="now-val tabular truncate svelte-1qq7y6g"> </span> <span class="now-lbl tabular truncate svelte-1qq7y6g"> </span></div> <button type="button" title="Learn DT2 source parameter"><!></button></div></div>'),gv=D('<span class="dest-center-count tabular svelte-1qq7y6g"> </span>'),bv=D('<span><span class="dest-center-val truncate svelte-1qq7y6g"> </span> <!></span>'),yv=D('<span class="dest-center-sub truncate svelte-1qq7y6g"> </span>'),kv=D('<button type="button" class="dest-strip-act act-del svelte-1qq7y6g" title="Remove current LED destination" aria-label="Remove current LED destination">−</button>'),wv=D('<span class="learn-main svelte-1qq7y6g">PRESS</span> <span class="learn-sub svelte-1qq7y6g">ESC</span>',1),xv=D('<span class="learn-main svelte-1qq7y6g">LEARN</span> <span class="learn-sub svelte-1qq7y6g">LED</span>',1),Sv=D('<div class="collapse-body svelte-1qq7y6g"><div class="source-quad svelte-1qq7y6g"><!> <!> <!> <!> <button type="button" title="Learn LED output from MIDI controller"><!></button></div></div>'),Ju=D("<!> <!>",1),Ev=D('<div class="collapse-body svelte-1qq7y6g"><div class="shaping-stack svelte-1qq7y6g"><div class="source-quad svelte-1qq7y6g"><!> <!> <!></div> <button type="button" role="switch"><span class="toggle-label svelte-1qq7y6g">INVERT LED</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1qq7y6g"></span></span></button></div></div>'),Tv=D('<div data-panel="midi"><button type="button" class="collapse-head svelte-1qq7y6g"><span class="collapse-title svelte-1qq7y6g">MIDI OUT</span> <span class="collapse-right svelte-1qq7y6g"><span class="collapse-summary tabular truncate svelte-1qq7y6g"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></div> <div data-panel="shaping"><button type="button" class="collapse-head svelte-1qq7y6g"><span class="collapse-title svelte-1qq7y6g">SHAPING</span> <span class="collapse-right svelte-1qq7y6g"><span class="collapse-summary tabular truncate svelte-1qq7y6g"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></div>',1),Mv=D('<div class="detail-body scroll-y svelte-1qq7y6g"><div class="inspector-grid svelte-1qq7y6g"><section class="surface-block surface-src svelte-1qq7y6g"><div class="surface-stack svelte-1qq7y6g"><div data-panel="source"><button type="button" class="collapse-head svelte-1qq7y6g"><span class="collapse-title svelte-1qq7y6g">PARAM</span> <span class="collapse-right svelte-1qq7y6g"><span class="collapse-summary tabular truncate svelte-1qq7y6g"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></div></div> <div class="surface-rail svelte-1qq7y6g" aria-hidden="true"><span class="surface-rail-label svelte-1qq7y6g">SOURCE</span></div></section> <section class="surface-block surface-dest svelte-1qq7y6g"><div class="surface-stack svelte-1qq7y6g"><div class="dest-carousel svelte-1qq7y6g"><button type="button" class="dest-nav-btn svelte-1qq7y6g" aria-label="Previous LED destination">◂</button> <button type="button" class="dest-center-btn svelte-1qq7y6g" title="Tap for LED destinations list • Swipe left/right to switch"><!> <!></button> <button type="button" class="dest-nav-btn svelte-1qq7y6g" aria-label="Next LED destination">▸</button> <!> <button type="button" class="dest-strip-act act-add svelte-1qq7y6g" title="Add LED destination" aria-label="Add LED destination">+</button></div> <!> <button type="button" class="test-led-row svelte-1qq7y6g"><span>TEST LED</span> <span class="test-led-sub svelte-1qq7y6g">PULSE</span></button></div> <div class="surface-rail svelte-1qq7y6g" aria-hidden="true"><span class="surface-rail-label svelte-1qq7y6g">DEST</span></div></section></div></div>'),Av=D('<header class="subnav svelte-1qq7y6g"><div><div class="subnav-left svelte-1qq7y6g"><button type="button"> </button> <button type="button" class="name-trigger svelte-1qq7y6g" title="Tap to rename feedback rule"><span class="subnav-title truncate svelte-1qq7y6g"> <!></span> <span class="rename-glyph svelte-1qq7y6g" aria-hidden="true">✎</span></button></div> <div class="subnav-actions svelte-1qq7y6g"><button type="button" class="subnav-btn svc-save svelte-1qq7y6g">SAVE</button></div></div></header> <!>',1),Rv=D('<div><section class="list-pane svelte-1qq7y6g"><header class="subnav svelte-1qq7y6g"><div class="subnav-primary svelte-1qq7y6g"><div class="subnav-left svelte-1qq7y6g"><!></div> <div class="subnav-actions svelte-1qq7y6g"><button type="button" class="subnav-btn step-1 svelte-1qq7y6g" title="Push all current LED states to controllers">PUSH</button> <button type="button" class="subnav-btn svc-accent svelte-1qq7y6g">+ NEW</button></div></div> <!></header> <div class="list-body scroll-y svelte-1qq7y6g"><!></div></section> <section class="detail-pane svelte-1qq7y6g"><!></section></div>');function Lv(a,n){la(n,!0);const r=L(()=>M.snapshot),o=L(()=>M.catalog),l=L(()=>{var x;return((x=e(r))==null?void 0:x.feedback_rules)??[]}),_=L(()=>{var x;return(x=e(r))==null?void 0:x.learn});let f=de(qr([])),v=de(!1),g=de("port"),k=de(!1),b=de(!1),E=de(qr([]));function Y(){e(k)?(m(k,!1),m(v,!1),e(b)&&F()):m(k,!0)}let K=de("list"),X=de(qr(typeof window<"u"?window.matchMedia("(max-width: 859px)").matches:!0)),ne=de(qr(typeof window<"u"?window.matchMedia("(orientation: landscape)").matches:!1));const U=L(()=>e(ne)||!e(X));let te=de(null),q=de(null),O=de(!1),ue=de(null),ce=de(!1),ve=de(0),ye=de(0),fe=de("none"),$e=de(0),be=de(!1),W=de(null),Qe=de(null);function ln(x){m(W,e(W)===x?null:x,!0)}Ls(()=>{const x=window.matchMedia("(max-width: 859px)"),j=window.matchMedia("(orientation: landscape)"),V=()=>{m(X,x.matches,!0),m(ne,j.matches,!0)};return V(),x.addEventListener("change",V),j.addEventListener("change",V),M.draftLeaveGuard=()=>e(ce)?{title:"DISCARD DRAFT?",message:"Discard unsaved edits to this feedback rule?",onDiscard:()=>{M.stopLearn(),m(ce,!1),m(O,!1)}}:null,()=>{x.removeEventListener("change",V),j.removeEventListener("change",V)}}),Ar(()=>{M.hideBottomBar=!e(ne)&&(e(X)&&e(K)==="detail"||e(ce))}),qs(()=>{M.hideBottomBar=!1,M.draftLeaveGuard=null,ut(),Rn&&(clearTimeout(Rn),Rn=null)}),Ar(()=>{const x=e(W),j=e(Qe);if(!x||!j)return;const V=setTimeout(()=>{const Ge=j.querySelector(`[data-panel="${x}"]`);if(!Ge)return;const gn=j.getBoundingClientRect(),st=Ge.getBoundingClientRect();if(st.top<gn.top||st.bottom>gn.bottom){const ct=j.scrollTop+(st.top-gn.top);j.scrollTo({top:Math.max(0,ct),behavior:"smooth"})}},160);return()=>clearTimeout(V)});let Ne="";function Dn(x){return JSON.stringify({id:x.id,name:x.name,enabled:x.enabled,source:x.source,dests:x.dests})}Ar(()=>{const x=M.selectedFeedbackIdx;if(!(e(ce)||e(O)))if(x!==null&&e(l)[x]){const j=e(l)[x],V=Dn(j),Ge=e(q)!==null&&e(ue)===x&&e(q).id===j.id;if(Ge&&V===Ne)return;Nn(x,Ge)}else m(q,null),m(ue,null),Ne=""});function Nn(x,j=!1){const V=e(l)[x];if(!V)return;const Ge=JSON.parse(JSON.stringify({id:V.id,name:V.name,enabled:V.enabled,source:V.source,dests:V.dests}));Ne=Dn(V),m(q,Ge,!0),m(O,!1),m(ue,x,!0),m(ce,!1),m(be,!1),j?m(ye,Math.max(0,Math.min(e(ye),Math.max(0,Ge.dests.length-1))),!0):(m(ve,e(ve)+1),m(ye,0),m(W,null))}function Ln(x){if(!e(O)&&e(ue)===x&&e(q)!==null){m(K,"detail");return}if(e(ce)){M.askConfirm({title:"DISCARD DRAFT?",message:"Discard unsaved edits to this feedback rule?",confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{M.stopLearn(),m(ce,!1),m(O,!1),M.selectedFeedbackIdx=x,Nn(x),m(K,"detail")}});return}M.stopLearn(),M.selectedFeedbackIdx=x,Nn(x),m(K,"detail")}function Jn(){return{port:null,port_name:null,type:"note",channel:1,number:0,mode:"gate",min:0,max:127,threshold:1,out_val:127,invert:!1}}function Kn(){if(e(ce)){M.showToast("Save or Cancel current draft first","warn");return}e(b)&&F(),M.stopLearn(),m(q,{id:0,name:"",enabled:!0,source:{track:"",parameter_id:""},dests:[Jn()]},!0),m(ve,e(ve)+1),m(O,!0),m(ue,null),m(ce,!0),m(be,!1),m(ye,0),m(W,null),m(K,"detail")}function un(){M.stopLearn(),M.selectedFeedbackIdx=null,m(q,null),m(ue,null),m(O,!1),m(ce,!1),m(be,!1),m(W,null),Ne="",m(K,"list")}function Ae(){const x=e(O);M.stopLearn(),m(ce,!1),m(O,!1),m(be,!1),M.selectedFeedbackIdx!==null&&e(l)[M.selectedFeedbackIdx]?(Nn(M.selectedFeedbackIdx),x&&m(K,"list")):(M.selectedFeedbackIdx=null,m(q,null),m(ue,null),m(W,null),Ne="",m(K,"list")),M.showToast(x?"New rule cancelled":"Changes reverted","info")}function He(){var j;if(!e(q))return;if(!e(q).source.track||!e(q).source.parameter_id){M.showToast("Pick or Learn a DT2 / SYS Source first","warn");return}M.stopLearn();const x={...e(q),name:(e(q).name||"").trim().toUpperCase()};if(e(O)||e(ue)===null){M.addFeedback(x),m(O,!1),m(ce,!1);const V=(((j=M.snapshot)==null?void 0:j.feedback_rules.length)??1)-1;m(ue,V),M.selectedFeedbackIdx=V,Nn(V),M.showToast("Feedback rule created","ok")}else M.replaceFeedback(e(ue),x),m(ce,!1),Nn(e(ue),!0),M.showToast("Feedback rule saved","ok")}function ze(x){e(q)&&(x(e(q)),m(ce,!0))}const $=L(()=>{var x,j;return((x=e(q))==null?void 0:x.dests[e(ye)])??((j=e(q))==null?void 0:j.dests[0])??null}),i=L(()=>{if(!e(o)||!e(q))return null;if(e(q).source.track==="sys")return e(o).sys_states.find(x=>x.id===e(q).source.parameter_id)??null;for(const x of e(o).dt2_sections){const j=x.params.find(V=>V.id===e(q).source.parameter_id);if(j)return j}return null}),c=L(()=>{var x;return((x=e(i))==null?void 0:x.min)??0}),C=L(()=>{var x;return((x=e(i))==null?void 0:x.max)??127}),N=L(()=>{if(!e(o)||!e(q))return[];const x=e(q).source.track==="fx";return e(o).dt2_sections.filter(j=>j.is_fx===x)});function P(x){var j;if((j=e(_))!=null&&j.active&&e(_).mode===x){M.stopLearn();return}M.startLearn(x,V=>{x==="fdbk_src"&&V.parameter_id?(ze(Ge=>{Ge.source.track=V.track??1,Ge.source.parameter_id=V.parameter_id}),M.showToast(`FDBK SRC: ${V.track} ${V.parameter_id}`,"ok")):x==="fdbk_dst"&&(ze(Ge=>{const gn=Ge.dests[e(ye)];gn&&(gn.port=V.port??gn.port,gn.port_name=V.port_name??gn.port_name,gn.type=V.type==="note"?"note":"cc",gn.channel=V.channel??1,gn.number=V.number??0)}),M.showToast(`LED DST LEARNED (CH${V.channel} #${V.number})`,"ok"))})}function B(){ze(x=>{x.dests.push(Jn()),m(fe,"left"),m($e,e($e)+1),m(ye,x.dests.length-1)})}function Te(x){!e(q)||e(q).dests.length<=1||ze(j=>{j.dests.splice(x,1),m(fe,"right"),m($e,e($e)+1),m(ye,Math.max(0,Math.min(e(ye),j.dests.length-1)),!0)})}function Se(x){if(!e(q))return;const j=Math.max(0,Math.min(e(q).dests.length-1,x));j!==e(ye)&&(m(fe,j>e(ye)?"left":"right",!0),m($e,e($e)+1),m(ye,j,!0))}const re=L(()=>{const x=new Map;if(!e(o))return x;for(const j of e(o).dt2_sections)for(const V of j.params)x.set(V.id,V);return x}),pe=[{value:"",code:"---",label:"Unassigned (Select or LEARN DT2)"},{value:"sys",code:"SYS",label:"System Greipr State"},{value:"current",code:"CUR",label:"Active Track (Current)"},{value:"auto",code:"AUT",label:"Auto Channel"},{value:"fx",code:"FX",label:"Global FX Channel"},...Array.from({length:16},(x,j)=>({value:String(j+1),code:`T${xe(j+1)}`,label:`Track ${j+1}`}))],Ce=[{value:"note",code:"NOTE",label:"Note (LED Pad / Button)"},{value:"cc",code:"CCAB",label:"CC (LED Ring / Meter)"}],Ke=[{value:"value",code:"VAL",label:"Value — Scale 0..127"},{value:"gate",code:"GAT",label:"Gate — On/Off Threshold"},{value:"range",code:"RNG",label:"Range — Active Window"}],ke=L(()=>!e(q)||e(q).source.track===""||e(q).source.track==="sys"||e(N).length===0?null:e(N).find(x=>x.params.some(j=>j.id===e(q).source.parameter_id))??e(N)[0]),Ie=L(()=>!e(q)||e(q).source.track===""?[{value:"",code:"---",label:"Select Track First"}]:e(q).source.track==="sys"?[{value:"sys",code:"SYS",label:"System Greipr States"}]:e(N).map(x=>({value:x.id,code:_s(x.id),label:ii(x.id,x.label)}))),Be=L(()=>{if(!e(q)||!e(o)||e(q).source.track==="")return[{value:"",code:"---",label:"Select Track First"}];if(e(q).source.track==="sys")return e(o).sys_states.map(j=>({value:j.id,code:Vr(j.id,j.short),label:mo(j.id,j.label)}));const x=e(ke);return x?x.params.map(j=>({value:j.id,code:Vr(j.id,j.short),label:`${mo(j.id,j.label)} (CC ${j.cc})`})):[{value:"",code:"---",label:"No Parameters"}]}),fn=L(()=>{var j;const x=[{value:"0",code:"NONE",label:"None (Output Disabled)"}];for(const V of M.ports)V.slot!==null&&!V.isDt2&&x.push({value:String(V.slot),code:`P${xe(V.slot)}`,label:V.name});return(j=e($))!=null&&j.port&&!M.ports.some(V=>{var Ge;return V.slot===((Ge=e($))==null?void 0:Ge.port)})&&x.push({value:String(e($).port),code:`P${xe(e($).port)}`,label:`${e($).port_name||"Offline"} (Offline)`}),x});function qn(x){if(!e(o))return;if(!x){ze(V=>{V.source.track="",V.source.parameter_id=""});return}const j=x==="fx"||x==="auto"||x==="current"||x==="sys"?x:Number(x);ze(V=>{var Ge;if(V.source.track=j,j==="sys")V.source.parameter_id=((Ge=e(o).sys_states[0])==null?void 0:Ge.id)??"sys.armed";else if(j==="fx"){const gn=e(o).dt2_sections.find(st=>st.is_fx);gn!=null&&gn.params[0]&&(V.source.parameter_id=gn.params[0].id)}else(!V.source.parameter_id||V.source.parameter_id.startsWith("sys."))&&(V.source.parameter_id="track.mute")})}function Vn(x){const j=e(N).find(V=>V.id===x);!j||!j.params[0]||ze(V=>{V.source.parameter_id=j.params[0].id})}function gr(x){ze(j=>{const V=j.dests[e(ye)];V&&(V.mode=x,x==="range"?(V.min=e(c),V.max=e(C)):(V.min=0,V.max=127))})}function Rr(x){var st;if(!x.source.track||!x.source.parameter_id)return"UNASSIGNED";if(x.source.track==="sys"){const ct=(st=e(o))==null?void 0:st.sys_states.find(lr=>lr.id===x.source.parameter_id);return`SYS · ${Vr(x.source.parameter_id,ct==null?void 0:ct.short)}`}const j=x.source.track==="fx"?"FX":x.source.track==="current"?"CUR":x.source.track==="auto"?"AUT":`T${xe(Number(x.source.track))}`,V=e(re).get(x.source.parameter_id),Ge=_s(V==null?void 0:V.section),gn=Vr(x.source.parameter_id,V==null?void 0:V.short);return`${j} · ${Ge} · ${gn}`}function br(x){var st;if(!x.source.track||!x.source.parameter_id)return"---";if(x.source.track==="sys"){const ct=(st=e(o))==null?void 0:st.sys_states.find(lr=>lr.id===x.source.parameter_id);return`SYS: ${Vr(x.source.parameter_id,ct==null?void 0:ct.short)}`}const j=e(re).get(x.source.parameter_id),V=_s(j==null?void 0:j.section),Ge=Vr(x.source.parameter_id,j==null?void 0:j.short);return x.source.track==="fx"?`FX|${V}|${Ge}`:`${x.source.track==="current"?"CUR":x.source.track==="auto"?"AUT":`T${x.source.track}`}: ${V}: ${Ge}`}function _t(x){const j=x.port?String(x.port):"*",V=x.type==="note"?"N":"CC",Ge=Number(x.number??0),gn=Number(x.channel??1),st=(x.mode??"val").slice(0,3).toUpperCase();return`P${j} ${V}${Ge} ch${gn} [${st}]`}function ge(x){const j=x.port?`P${xe(x.port)}`:"NONE",V=x.type==="note"?"NT":"CC",Ge=String(x.number||0).padStart(3,"0");return`${j} · ${V}${Ge}`}function Re(x){const j=x.port?`P${xe(x.port)}`:"No Port",V=x.type==="note"?"Note":"CC",Ge=`CH${xe(x.channel||1)}`,gn=String(x.number||0).padStart(3,"0"),st=x.mode==="value"?"VAL":x.mode==="range"?"RNG":"GAT";return`${j} · ${Ge} · ${V} ${gn} (${st})`}function _e(x){const j=x.port?`P${xe(x.port)}`:"NONE",V=`CH${xe(x.channel||1)}`,Ge=x.type==="note"?"NOTE":"CCAB",gn=String(x.number||0).padStart(3,"0");return`${j} · ${V} · ${Ge} ${gn}`}function Tn(x){const j=x.invert?" · INV":"";return x.mode==="value"?`VAL · ${x.min}..${x.max}${j}`:x.mode==="range"?`RNG · ${x.min}..${x.max}${j}`:`GAT · THR ${x.threshold??1}${j}`}function bt(){if(!e(q))return;const x=e(q).dests.map((j,V)=>({value:String(V),code:xe(V+1),label:Re(j)}));M.openSelect({title:"LED DESTINATIONS",value:String(e(ye)),options:x,onSelect:j=>{var Ge;const V=Number(j);!Number.isNaN(V)&&V>=0&&V<(((Ge=e(q))==null?void 0:Ge.dests.length)??0)&&Se(V)}})}let et=!1,z=0,we=-1,$n=!1;function ft(x){et=!0,$n=!1,z=x.clientX,we=x.pointerId,x.currentTarget.setPointerCapture(x.pointerId)}function sr(x){if(!et||x.pointerId!==we||!e(q)||e(q).dests.length<=1)return;const j=x.clientX-z;Math.abs(j)>=34&&($n=!0,z=x.clientX,Se(e(ye)+(j<0?1:-1)))}function It(x){!et||x.pointerId!==we||(et=!1,we=-1)}function cr(){if($n){$n=!1;return}bt()}function xe(x){return String(Math.max(0,Math.floor(x))).padStart(2,"0")}const cn=[...Array.from({length:16},(x,j)=>[String(j+1),`T${j+1}`]),["current","CUR"],["auto","AUT"],["fx","FX"],["sys","SYS"]],J=L(()=>{const x=new Set([1,2,3,4]);for(const j of e(l))for(const V of j.dests)V.port&&V.port>0&&x.add(V.port);return Array.from(x).sort((j,V)=>j-V)}),Ee=L(()=>{const x=new Set;for(const j of e(l))for(const V of j.dests)V.type==="cc"&&V.number!==void 0&&x.add(V.number);return Array.from(x).sort((j,V)=>j-V)}),Xe=L(()=>{const x=new Set;for(const j of e(l))for(const V of j.dests)V.type==="note"&&V.number!==void 0&&x.add(V.number);return Array.from(x).sort((j,V)=>j-V)});function Oe(x,j){return e(f).some(V=>V.category===x&&V.value===j)}function Ue(x,j,V){const Ge=`${x}:${j}`;e(f).some(gn=>gn.id===Ge)?m(f,e(f).filter(gn=>gn.id!==Ge),!0):m(f,[...e(f),{id:Ge,category:x,value:j,label:V}],!0)}function kn(x){m(f,e(f).filter(j=>j.id!==x),!0)}function sn(){m(f,[],!0)}function rn(x,j){if(j.category==="port"){const V=Number(j.value);return x.dests.some(Ge=>(Ge.port??0)===V)}return j.category==="tracks"?String(x.source.track)===j.value:j.category==="cc"?x.dests.some(V=>V.type==="cc"&&String(V.number??0)===j.value):j.category==="note"?x.dests.some(V=>V.type==="note"&&String(V.number??0)===j.value):!0}const Un=L(()=>{if(e(f).length===0)return e(l).map((j,V)=>({r:j,index:V}));const x=new Map;for(const j of e(f)){const V=x.get(j.category)??[];V.push(j),x.set(j.category,V)}return e(l).map((j,V)=>({r:j,index:V})).filter(({r:j})=>{for(const V of x.values())if(!V.some(Ge=>rn(j,Ge)))return!1;return!0})}),We=L(()=>e(U)&&!e(b)&&e(O)&&e(q)!==null);Ar(()=>{const x=e(U),j=e(We),V=e(ue),Ge=e(te);if(!x||!Ge||!j&&V===null)return;const gn=requestAnimationFrame(()=>{const st=j?Ge.querySelector('[data-draft-row="true"]'):Ge.querySelector(`[data-rule-index="${V}"]`);st==null||st.scrollIntoView({block:"nearest",behavior:"smooth"})});return()=>cancelAnimationFrame(gn)});const Ze=L(()=>e(Un).filter(({r:x})=>e(E).includes(x.id))),je=L(()=>e(Un).length>0&&e(Ze).length===e(Un).length),wn=L(()=>e(Ze).some(({r:x})=>!x.enabled));function Pn(){ut(),m(mt,null),m(b,!0),m(E,[],!0)}function F(){m(b,!1),m(E,[],!0)}function En(x){e(E).includes(x)?m(E,e(E).filter(j=>j!==x),!0):m(E,[...e(E),x],!0)}function an(){const x=e(Un).map(({r:j})=>j.id);e(je)?m(E,e(E).filter(j=>!x.includes(j)),!0):m(E,Array.from(new Set([...e(E),...x])),!0)}function pt(){const x=e(Ze).map(({index:j})=>j);x.length!==0&&M.setFeedbacksEnabled(x,e(wn))}function Ht(){const x=e(Ze).map(({index:V})=>V);if(x.length===0)return;const j=x.length;M.askConfirm({title:`DELETE ${j} RULE${j===1?"":"S"}?`,message:`Permanently delete ${j} selected feedback rule${j===1?"":"s"}?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{M.deleteFeedbacks(x),F()}})}const Ft=L(()=>!e(q)||e(q).dests.length===0?{enabled:!1,reason:"Add an LED destination first"}:e(q).dests.some(j=>j.port!==null&&j.port!==void 0)?{enabled:!0,reason:"Send test LED pulse to controller"}:{enabled:!1,reason:"Select a MIDI output port on an LED destination first"});function Et(x){var Ge;m(be,!1);const j=x.trim().toUpperCase(),V=(((Ge=e(q))==null?void 0:Ge.name)||"").trim().toUpperCase();j!==V&&ze(gn=>{gn.name=j})}const Qn=550,Ye=140,Gt=10;let mt=de(null),Yn=de(null),at=de(0),en=0,dn=0,Hn=!1,_n=-1,on=null,Bn=0,vn=0,nt=!1,Dt=-1,qt=0,Rn=null;function ut(){en&&(cancelAnimationFrame(en),en=0),m(Yn,null),m(at,0)}function yn(x){const j=e(l)[x];if(!j)return;if(e(b)){En(j.id);return}e(mt)!==null&&e(mt)!==j.id&&m(mt,null);const V=performance.now(),Ge=e(X)&&!e(ne);if(Dt===x&&V-qt<320){Rn&&(clearTimeout(Rn),Rn=null),Dt=-1,qt=0,M.toggleFeedback(x);return}Dt=x,qt=V,Ge?(Rn&&clearTimeout(Rn),Rn=setTimeout(()=>{Rn=null,m(mt,null),Ln(x)},240)):(m(mt,null),Ln(x))}function Xn(x,j){if(x.button!==0&&x.pointerType==="mouse"||(ut(),on=j,_n=x.pointerId,Bn=x.clientX,vn=x.clientY,nt=!1,Hn=!1,e(b)))return;m(Yn,j,!0),m(at,0),dn=performance.now();const V=()=>{if(e(Yn)!==j||nt)return;const Ge=performance.now()-dn;if(Ge>=Qn){Hn=!0,ut(),Rn&&(clearTimeout(Rn),Rn=null),Dt=-1,qt=0,m(mt,e(mt)===j?null:j,!0);return}m(at,Ge<=Ye?0:Math.min(1,(Ge-Ye)/(Qn-Ye)),!0),en=requestAnimationFrame(V)};en=requestAnimationFrame(V)}function Zt(x,j){on!==j||x.pointerId!==_n||!nt&&Math.hypot(x.clientX-Bn,x.clientY-vn)>Gt&&(nt=!0,ut())}function Vt(x,j,V){if(on!==j||x.pointerId!==_n)return;const Ge=nt,gn=Hn;ut(),on=null,_n=-1,nt=!1,!(gn||Ge)&&yn(V)}function Ct(x){on===x&&(ut(),on=null,_n=-1,nt=!1)}function $r(x){const j=e(l)[x];if(!j)return;const V=JSON.parse(JSON.stringify({name:j.name,enabled:j.enabled,source:j.source,dests:j.dests})),Ge=(V.name||"").trim().toUpperCase();V.name=Ge?`${Ge} COPY`:"";const gn=M.addFeedback(V);gn&&M.showToast(`Cloned: ${gn.name||"RULE"}`,"ok")}function zt(x){const j=e(l)[x];if(!j)return;const V=j.name||`F${x+1}`;M.askConfirm({title:"DELETE FEEDBACK RULE?",message:`Permanently delete "${V}"?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{e(ue)===x?(M.stopLearn(),m(ce,!1),m(O,!1),m(q,null),m(ue,null),m(be,!1),m(W,null),Ne="",m(K,"list")):e(ue)!==null&&x<e(ue)&&m(ue,e(ue)-1),M.deleteFeedback(x)}})}var or=Rv();let ua;var ca=w(or),rs=w(ca),as=w(rs),ss=w(as),Mn=w(ss);vi(Mn,{class:"subnav-title-hold",holdMs:500,onTrigger:Y,onTap:()=>M.showToast(e(k)?"Hold title to hide filter & edit":"Hold title for filter & batch edit","info",1400),title:"Hold to show or hide Filter & Edit List",children:(x,j)=>{var V=Hh(),Ge=h(hn(V),2),gn=w(Ge);{var st=Br=>{var ot=$h(),_r=ae(ot,!0);Z(()=>se(_r,e(f).length)),A(Br,ot)};oe(gn,Br=>{!e(k)&&e(f).length>0&&Br(st)})}var ct=h(gn,2);let lr;Z(()=>lr=le(ct,1,"hdr-chevron svelte-1qq7y6g",null,lr,{open:e(k)})),A(x,V)},$$slots:{default:!0}});var ms=h(ss,2),$a=w(ms),ao=h($a,2),hs=h(as,2);{var tt=x=>{var j=tv(),V=w(j);let Ge;var gn=w(V);{var st=er=>{var yr=Wh(),S=w(yr),ht=w(S);{var Ir=kr=>{var In=zh();A(kr,In)},fr=kr=>{var In=Mr(),Ot=hn(In);rt(Ot,17,()=>e(f),wr=>wr.id,(wr,mr)=>{var nr=Kh(),lt=w(nr),Nt=ae(lt,!0);Z(()=>{he(nr,"title",`Remove ${e(mr).label??""} filter`),se(Nt,e(mr).label)}),I("click",nr,()=>kn(e(mr).id)),A(wr,nr)}),A(kr,In)};oe(ht,kr=>{e(f).length===0?kr(Ir):kr(fr,-1)})}var Ut=h(S,2),pr=w(Ut),Fr=h(pr,2);{var Hr=kr=>{var In=Xh();I("click",In,sn),A(kr,In)};oe(Fr,kr=>{e(f).length>0&&kr(Hr)})}I("click",pr,()=>m(v,!0)),A(er,yr)},ct=er=>{var yr=Zh(),S=hn(yr),ht=w(S);rt(ht,16,()=>[["port","PORT"],["tracks","TRACKS"],["cc","CCXX"],["note","NTXX"]],ar,(In,Ot)=>{var wr=L(()=>zo(Ot,2));let mr=()=>e(wr)[0],nr=()=>e(wr)[1];var lt=jo();let Nt;var xr=ae(lt,!0);Z(()=>{Nt=le(lt,1,"cat-tab svelte-1qq7y6g",null,Nt,{active:e(g)===mr()}),se(xr,nr())}),I("click",lt,()=>m(g,mr(),!0)),A(In,lt)});var Ir=h(ht,2),fr=h(S,2),Ut=w(fr);{var pr=In=>{var Ot=Mr(),wr=hn(Ot);rt(wr,17,()=>e(J),ar,(mr,nr)=>{var lt=jo();let Nt;var xr=ae(lt,!0);Z(Bt=>{Nt=le(lt,1,"val-chip svelte-1qq7y6g",null,Nt,{selected:Bt}),se(xr,e(nr))},[()=>Oe("port",String(e(nr)))]),I("click",lt,()=>Ue("port",String(e(nr)),`P${e(nr)}`)),A(mr,lt)}),A(In,Ot)},Fr=In=>{var Ot=Mr(),wr=hn(Ot);rt(wr,17,()=>cn,ar,(mr,nr)=>{var lt=L(()=>zo(e(nr),2));let Nt=()=>e(lt)[0],xr=()=>e(lt)[1];var Bt=jo();let Lr;var d=ae(Bt,!0);Z(y=>{Lr=le(Bt,1,"val-chip svelte-1qq7y6g",null,Lr,{selected:y}),se(d,xr())},[()=>Oe("tracks",Nt())]),I("click",Bt,()=>Ue("tracks",Nt(),xr())),A(mr,Bt)}),A(In,Ot)},Hr=In=>{var Ot=Mr(),wr=hn(Ot);{var mr=lt=>{var Nt=Jh();A(lt,Nt)},nr=lt=>{var Nt=Mr(),xr=hn(Nt);rt(xr,17,()=>e(Ee),ar,(Bt,Lr)=>{var d=jo();let y;var R=ae(d,!0);Z((ie,me)=>{y=le(d,1,"val-chip svelte-1qq7y6g",null,y,{selected:ie}),se(R,me)},[()=>Oe("cc",String(e(Lr))),()=>xe(e(Lr))]),I("click",d,()=>Ue("cc",String(e(Lr)),`CC${xe(e(Lr))}`)),A(Bt,d)}),A(lt,Nt)};oe(wr,lt=>{e(Ee).length===0?lt(mr):lt(nr,-1)})}A(In,Ot)},kr=In=>{var Ot=Mr(),wr=hn(Ot);{var mr=lt=>{var Nt=Qh();A(lt,Nt)},nr=lt=>{var Nt=Mr(),xr=hn(Nt);rt(xr,17,()=>e(Xe),ar,(Bt,Lr)=>{var d=jo();let y;var R=ae(d,!0);Z((ie,me)=>{y=le(d,1,"val-chip svelte-1qq7y6g",null,y,{selected:ie}),se(R,me)},[()=>Oe("note",String(e(Lr))),()=>xe(e(Lr))]),I("click",d,()=>Ue("note",String(e(Lr)),`NT${xe(e(Lr))}`)),A(Bt,d)}),A(lt,Nt)};oe(wr,lt=>{e(Xe).length===0?lt(mr):lt(nr,-1)})}A(In,Ot)};oe(Ut,In=>{e(g)==="port"?In(pr):e(g)==="tracks"?In(Fr,1):e(g)==="cc"?In(Hr,2):e(g)==="note"&&In(kr,3)})}I("click",Ir,()=>m(v,!1)),A(er,yr)};oe(gn,er=>{e(v)?er(ct,-1):er(st)})}var lr=h(V,2);let Br;var ot=w(lr);{var _r=er=>{var yr=ev(),S=hn(yr),ht=w(S),Ir=h(ht,2),fr=ae(Ir),Ut=h(S,2),pr=w(Ut),Fr=ae(pr,!0),Hr=h(pr,2),kr=ae(Hr,!0),In=h(Hr,2);Z(()=>{se(fr,`${e(Ze).length??""} SEL`),pr.disabled=e(Un).length===0,se(Fr,e(je)?"NONE":"ALL"),Hr.disabled=e(Ze).length===0,se(kr,e(wn)?"ENABLE":"DISABLE"),In.disabled=e(Ze).length===0}),I("click",ht,F),I("click",pr,an),I("click",Hr,pt),I("click",In,Ht),A(er,yr)},Yr=er=>{var yr=nv(),S=h(hn(yr),2),ht=ae(S);Z(()=>ht.disabled=e(Un).length===0),I("click",ht,Pn),A(er,yr)};oe(ot,er=>{e(b)?er(_r):er(Yr,-1)})}Z(()=>{Ge=le(V,1,"subnav-context filter-bar svelte-1qq7y6g",null,Ge,{picking:e(v)}),Br=le(lr,1,"subnav-select-row svelte-1qq7y6g",null,Br,{active:e(b)})}),Qr(3,j,()=>aa,()=>({duration:150})),A(x,j)};oe(hs,x=>{e(k)&&x(tt)})}var Ur=h(rs,2),Aa=w(Ur);{var Ha=x=>{var j=rv(),V=ae(j,!0);Z(()=>se(V,e(l).length===0?`No feedback rules yet.
Tap + NEW or mirror from CNTR.`:"No rules match active filters.")),A(x,j)},Pr=x=>{var j=_v(),V=hn(j),Ge=ae(V,!0),gn=h(V,2);rt(gn,17,()=>e(Un),({r:lr,index:Br})=>lr.id,(lr,Br)=>{let ot=()=>e(Br).r,_r=()=>e(Br).index;const Yr=L(()=>e(U)&&!e(b)&&!e(O)&&e(ue)===_r()),er=L(()=>e(Yr)&&e(ce)),yr=L(()=>e(er)&&e(q)?e(q):ot()),S=L(()=>e(er)&&e(q)?e(q).dests.map(_t):ot().dst_labels),ht=L(()=>e(b)&&e(E).includes(ot().id)),Ir=L(()=>!e(b)&&e(mt)===ot().id),fr=L(()=>e(Yn)===ot().id);var Ut=cv();let pr;var Fr=w(Ut),Hr=w(Fr);{var kr=me=>{var Me=av();let Ve;Z(()=>{Ve=le(Me,1,"led-bypass-btn svelte-1qq7y6g",null,Ve,{on:ot().enabled}),he(Me,"title",ot().enabled?"Enabled — tap LED to bypass":"Bypassed — tap LED to enable"),he(Me,"aria-label",ot().enabled?"Disable feedback rule":"Enable feedback rule")}),I("click",Me,()=>M.toggleFeedback(_r())),A(me,Me)};oe(Hr,me=>{e(b)||me(kr)})}var In=h(Hr,2);let Ot;var wr=w(In);{var mr=me=>{var Me=sv();let Ve;Z(()=>Ve=Pa(Me,"",Ve,{width:`${e(at)*100}%`})),A(me,Me)};oe(wr,me=>{e(fr)&&e(at)>0&&me(mr)})}var nr=h(wr,2);{var lt=me=>{var Me=ov();let Ve;var xn=ae(Me,!0);Z(()=>{Ve=le(Me,1,"select-check svelte-1qq7y6g",null,Ve,{checked:e(ht)}),se(xn,e(ht)?"✓":"")}),A(me,Me)};oe(nr,me=>{e(b)&&me(lt)})}var Nt=h(nr,2),xr=w(Nt),Bt=ae(xr,!0),Lr=h(Nt,2);rt(Lr,21,()=>e(S),ar,(me,Me)=>{var Ve=Wu(),xn=ae(Ve,!0);Z(()=>se(xn,e(Me))),A(me,Ve)});var d=h(Lr,2);{var y=me=>{var Me=iv(),Ve=w(Me);{var xn=vt=>{var jn=lv();A(vt,jn)};oe(Ve,vt=>{e(er)&&vt(xn)})}A(me,Me)};oe(d,me=>{e(Yr)&&me(y)})}var R=h(Fr,2);{var ie=me=>{var Me=uv(),Ve=w(Me),xn=h(Ve,2);I("click",Ve,()=>{m(mt,null),$r(_r())}),I("click",xn,()=>{m(mt,null),zt(_r())}),Qr(3,Me,()=>aa,()=>({duration:140})),A(me,Me)};oe(R,me=>{e(Ir)&&me(ie)})}Z(me=>{pr=le(Ut,1,"rule-item svelte-1qq7y6g",null,pr,{selected:e(ht),editing:e(Yr),dirty:e(er),expanded:e(Ir)}),he(Ut,"data-rule-index",_r()),Ot=le(In,1,"rule-row svelte-1qq7y6g",null,Ot,{disabled:!ot().enabled}),he(In,"aria-current",e(Yr)?"true":void 0),he(In,"title",e(b)?"Tap to select / deselect":"Tap to edit • Double-tap to toggle • Hold for Clone / Del"),se(Bt,me)},[()=>br(e(yr))]),I("pointerdown",In,me=>Xn(me,ot().id)),I("pointermove",In,me=>Zt(me,ot().id)),I("pointerup",In,me=>Vt(me,ot().id,_r())),Lt("pointercancel",In,()=>Ct(ot().id)),Lt("pointerleave",In,()=>Ct(ot().id)),I("contextmenu",In,me=>me.preventDefault()),I("keydown",In,me=>{me.key==="Enter"?yn(_r()):me.key===" "&&!e(b)&&(me.preventDefault(),M.toggleFeedback(_r()))}),A(lr,Ut)});var st=h(gn,2);{var ct=lr=>{var Br=dv(),ot=w(Br),_r=h(w(ot),2),Yr=w(_r),er=w(Yr),yr=ae(er,!0),S=h(Yr,2);rt(S,21,()=>e(q).dests,ar,(ht,Ir)=>{var fr=Wu(),Ut=ae(fr,!0);Z(pr=>se(Ut,pr),[()=>_t(e(Ir))]),A(ht,fr)}),Z(ht=>se(yr,ht),[()=>br(e(q))]),A(lr,Br)};oe(st,lr=>{e(We)&&e(q)&&lr(ct)})}Z(()=>se(Ge,e(b)?"TAP ROW TO SELECT  ·  SCOPED TO FILTER":"TAP EDIT  ·  2×TAP BYPASS  ·  HOLD FOR EXTRA ACTIONS")),A(x,j)};oe(Aa,x=>{e(Un).length===0&&!e(We)?x(Ha):x(Pr,-1)})}As(Ur,x=>m(te,x),()=>e(te));var Ia=h(ca,2),dr=w(Ia);{var ka=x=>{var j=fv(),V=h(w(j),2);I("click",V,Kn),A(x,j)},Us=x=>{{let j=L(()=>e(q).name?`CURRENT: ${e(q).name.toUpperCase()}`:"LEAVE EMPTY FOR AUTO NAME"),V=L(()=>(e(q).name||"").toUpperCase());pu(x,{title:"RENAME FEEDBACK RULE",get subtitle(){return e(j)},get initialValue(){return e(V)},placeholder:"AUTO NAME...",allowEmpty:!0,confirmLabel:"OK",onConfirm:Et,onCancel:()=>m(be,!1)})}},yo=x=>{var j=Av(),V=hn(j),Ge=w(V);let gn;var st=w(Ge),ct=w(st);let lr;var Br=ae(ct,!0),ot=h(ct,2),_r=w(ot),Yr=w(_r),er=h(Yr);{var yr=fr=>{var Ut=pv();A(fr,Ut)};oe(er,fr=>{e(ce)&&fr(yr)})}var S=h(st,2),ht=ae(S),Ir=h(V,2);Is(Ir,()=>e(ve),fr=>{var Ut=Mv(),pr=w(Ut),Fr=w(pr),Hr=w(Fr),kr=w(Hr);let In;var Ot=w(kr),wr=h(w(Ot),2),mr=w(wr),nr=ae(mr,!0),lt=h(mr,2);let Nt;var xr=h(Ot,2);{var Bt=Cn=>{const it=L(()=>!e(O)&&e(ue)!==null?e(l)[e(ue)]:null);var Kt=vv(),Xt=w(Kt),Wt=w(Xt);{let tn=L(()=>String(e(q).source.track));Qt(Wt,{label:"TRACK",get value(){return e(tn)},get options(){return pe},onchange:H=>qn(H)})}var t=h(Wt,2);{let tn=L(()=>{var qe;return e(q).source.track==="sys"?"sys":((qe=e(ke))==null?void 0:qe.id)??""}),H=L(()=>e(q).source.track===""||e(q).source.track==="sys");Qt(t,{label:"SECTION",get value(){return e(tn)},get options(){return e(Ie)},get disabled(){return e(H)},onchange:qe=>Vn(qe)})}var s=h(t,2);{let tn=L(()=>e(q).source.track==="sys"?"STATE":"PARAM"),H=L(()=>e(q).source.track==="");Qt(s,{get label(){return e(tn)},get value(){return e(q).source.parameter_id},get options(){return e(Be)},get disabled(){return e(H)},onchange:qe=>ze(Je=>Je.source.parameter_id=qe)})}var u=h(s,2),p=w(u),T=ae(p,!0),G=h(p,2),ee=ae(G,!0),Le=h(u,2);let nn;var Fe=w(Le);{var De=tn=>{var H=mv();A(tn,H)},Pe=tn=>{var H=hv();A(tn,H)};oe(Fe,tn=>{var H;(H=e(_))!=null&&H.active&&e(_).mode==="fdbk_src"?tn(De):tn(Pe,-1)})}Z(()=>{var tn,H;se(T,e(it)?e(it).src_formatted:"---"),se(ee,e(q).source.track?`NOW · ${e(c)}..${e(C)}`:"DOMAIN"),nn=le(Le,1,"learn-center-btn amber svelte-1qq7y6g",null,nn,{solid:((tn=e(_))==null?void 0:tn.active)&&e(_).mode==="fdbk_src","pulse-amber":((H=e(_))==null?void 0:H.active)&&e(_).mode==="fdbk_src"})}),I("click",Le,()=>P("fdbk_src")),Qr(3,Kt,()=>aa,()=>({duration:140})),A(Cn,Kt)};oe(xr,Cn=>{e(W)==="source"&&e(o)&&Cn(Bt)})}var Lr=h(Fr,2),d=w(Lr),y=w(d),R=w(y),ie=h(R,2),me=w(ie);Is(me,()=>e($e),Cn=>{var it=bv();let Kt;var Xt=w(it),Wt=ae(Xt,!0),t=h(Xt,2);{var s=u=>{var p=gv(),T=ae(p);Z((G,ee)=>se(T,`${G??""}/${ee??""}`),[()=>xe(e(ye)+1),()=>xe(e(q).dests.length)]),A(u,p)};oe(t,u=>{e(q).dests.length>1&&u(s)})}Z(u=>{Kt=le(it,1,"dest-center-top svelte-1qq7y6g",null,Kt,{"slide-left":e(fe)==="left"&&e($e)>0,"slide-right":e(fe)==="right"&&e($e)>0}),se(Wt,u)},[()=>e($)?ge(e($)):"NONE"]),A(Cn,it)});var Me=h(me,2);{var Ve=Cn=>{var it=yv(),Kt=ae(it,!0);Z(Xt=>se(Kt,Xt),[()=>Tn(e($))]),A(Cn,it)};oe(Me,Cn=>{e($)&&Cn(Ve)})}var xn=h(ie,2),vt=h(xn,2);{var jn=Cn=>{var it=kv();I("click",it,()=>Te(e(ye))),A(Cn,it)};oe(vt,Cn=>{e(q).dests.length>1&&Cn(jn)})}var hr=h(vt,2),jr=h(y,2);{var ir=Cn=>{var it=Mr(),Kt=hn(it);Is(Kt,()=>`${e(q).id}-${e(ye)}`,Xt=>{var Wt=Tv(),t=hn(Wt);let s;var u=w(t),p=h(w(u),2),T=w(p),G=ae(T,!0),ee=h(T,2);let Le;var nn=h(u,2);{var Fe=Tt=>{var wt=Sv(),Ra=w(wt),vs=w(Ra);{let At=L(()=>String(e($).port??0));Qt(vs,{label:"PORT",get value(){return e(At)},get options(){return e(fn)},onchange:rr=>{const zr=Number(rr),La=M.ports.find(za=>za.slot===zr);ze(za=>{za.dests[e(ye)].port=zr===0?null:zr,za.dests[e(ye)].port_name=(La==null?void 0:La.name)??null})}})}var Mt=h(vs,2);Qt(Mt,{label:"TYPE",get value(){return e($).type},get options(){return Ce},onchange:At=>ze(rr=>rr.dests[e(ye)].type=At)});var Sr=h(Mt,2);{let At=L(()=>e($).channel||1);Wr(Sr,{label:"CHANNEL",get value(){return e(At)},min:1,max:16,digits:3,onchange:rr=>ze(zr=>zr.dests[e(ye)].channel=rr)})}var ea=h(Sr,2);{let At=L(()=>e($).type==="note"?"NOTE #":"CC #"),rr=L(()=>e($).number||0);Wr(ea,{get label(){return e(At)},get value(){return e(rr)},min:0,max:127,digits:3,onchange:zr=>ze(La=>La.dests[e(ye)].number=zr)})}var da=h(ea,2);let _a;var Fa=w(da);{var Da=At=>{var rr=wv();A(At,rr)},ur=At=>{var rr=xv();A(At,rr)};oe(Fa,At=>{var rr;(rr=e(_))!=null&&rr.active&&e(_).mode==="fdbk_dst"?At(Da):At(ur,-1)})}Z(()=>{var At,rr;return _a=le(da,1,"learn-center-btn amber svelte-1qq7y6g",null,_a,{solid:((At=e(_))==null?void 0:At.active)&&e(_).mode==="fdbk_dst","pulse-amber":((rr=e(_))==null?void 0:rr.active)&&e(_).mode==="fdbk_dst"})}),I("click",da,()=>P("fdbk_dst")),Qr(3,wt,()=>aa,()=>({duration:140})),A(Tt,wt)};oe(nn,Tt=>{e(W)==="midi"&&Tt(Fe)})}var De=h(t,2);let Pe;var tn=w(De),H=h(w(tn),2),qe=w(H),Je=ae(qe,!0),An=h(qe,2);let tr;var pn=h(tn,2);{var Gn=Tt=>{const wt=L(()=>e(i)&&"cc"in e(i)&&e(i).machines?e(i):null),Ra=L(()=>Math.max(3,String(Math.max(Math.abs(e(c)),Math.abs(e(C)))).length));var vs=Ev(),Mt=w(vs),Sr=w(Mt),ea=w(Sr);Qt(ea,{label:"MODE",get value(){return e($).mode},get options(){return Ke},onchange:jt=>gr(jt)});var da=h(ea,2);{var _a=jt=>{{let Kr=L(()=>Math.max(e(c),Math.min(e(C),e($).threshold??1)));Wr(jt,{label:"THRESHOLD",get value(){return e(Kr)},get min(){return e(c)},get max(){return e(C)},get digits(){return e(Ra)},get guidedParam(){return e(wt)},formatValue:Gr=>{var Xr;return M.formatParamValue(((Xr=e(q))==null?void 0:Xr.source.parameter_id)??"",Gr)},onchange:Gr=>ze(Xr=>Xr.dests[e(ye)].threshold=Gr)})}},Fa=jt=>{{let Kr=L(()=>e($).out_val??127);Wr(jt,{label:"LIT OUT",get value(){return e(Kr)},min:0,max:127,digits:3,onchange:Gr=>ze(Xr=>Xr.dests[e(ye)].out_val=Gr)})}},Da=jt=>{{let Kr=L(()=>e($).threshold??1);Wr(jt,{label:"THRESHOLD",get value(){return e(Kr)},get min(){return e(c)},get max(){return e(C)},get digits(){return e(Ra)},disabled:!0,onchange:()=>{}})}};oe(da,jt=>{e($).mode==="gate"?jt(_a):e($).mode==="range"?jt(Fa,1):jt(Da,-1)})}var ur=h(da,2);{var At=jt=>{var Kr=Ju(),Gr=hn(Kr);{let Ka=L(()=>Math.max(e(c),Math.min(e(C),e($).min)));Wr(Gr,{label:"SRC MIN",get value(){return e(Ka)},get min(){return e(c)},get max(){return e(C)},get digits(){return e(Ra)},get guidedParam(){return e(wt)},formatValue:fa=>{var na;return M.formatParamValue(((na=e(q))==null?void 0:na.source.parameter_id)??"",fa)},onchange:fa=>ze(na=>na.dests[e(ye)].min=fa)})}var Xr=h(Gr,2);{let Ka=L(()=>Math.max(e(c),Math.min(e(C),e($).max)));Wr(Xr,{label:"SRC MAX",get value(){return e(Ka)},get min(){return e(c)},get max(){return e(C)},get digits(){return e(Ra)},get guidedParam(){return e(wt)},formatValue:fa=>{var na;return M.formatParamValue(((na=e(q))==null?void 0:na.source.parameter_id)??"",fa)},onchange:fa=>ze(na=>na.dests[e(ye)].max=fa)})}A(jt,Kr)},rr=jt=>{var Kr=Ju(),Gr=hn(Kr);{let Ka=L(()=>e($).mode==="gate"?"OFF OUT":"OUT MIN");Wr(Gr,{get label(){return e(Ka)},get value(){return e($).min},min:0,max:127,digits:3,onchange:fa=>ze(na=>na.dests[e(ye)].min=fa)})}var Xr=h(Gr,2);{let Ka=L(()=>e($).mode==="gate"?"ON OUT":"OUT MAX");Wr(Xr,{get label(){return e(Ka)},get value(){return e($).max},min:0,max:127,digits:3,onchange:fa=>ze(na=>na.dests[e(ye)].max=fa)})}A(jt,Kr)};oe(ur,jt=>{e($).mode==="range"?jt(At):jt(rr,-1)})}var zr=h(Sr,2);let La;var za=h(w(zr),2);let so;Z((jt,Kr,Gr)=>{he(zr,"aria-checked",jt),La=le(zr,1,"toggle-row svelte-1qq7y6g",null,La,{on:Kr}),so=le(za,1,"toggle-track svelte-1qq7y6g",null,so,{on:Gr})},[()=>!!e($).invert,()=>!!e($).invert,()=>!!e($).invert]),I("click",zr,()=>ze(jt=>jt.dests[e(ye)].invert=!jt.dests[e(ye)].invert)),Qr(3,vs,()=>aa,()=>({duration:140})),A(Tt,vs)};oe(pn,Tt=>{e(W)==="shaping"&&Tt(Gn)})}Z((Tt,wt)=>{s=le(t,1,"collapse-group svelte-1qq7y6g",null,s,{open:e(W)==="midi"}),he(u,"aria-expanded",e(W)==="midi"),se(G,Tt),Le=le(ee,0,"collapse-chevron svelte-1qq7y6g",null,Le,{open:e(W)==="midi"}),Pe=le(De,1,"collapse-group svelte-1qq7y6g",null,Pe,{open:e(W)==="shaping"}),he(tn,"aria-expanded",e(W)==="shaping"),se(Je,wt),tr=le(An,0,"collapse-chevron svelte-1qq7y6g",null,tr,{open:e(W)==="shaping"})},[()=>_e(e($)),()=>Tn(e($))]),I("click",u,()=>ln("midi")),I("click",tn,()=>ln("shaping")),A(Xt,Wt)}),A(Cn,it)};oe(jr,Cn=>{e($)&&Cn(ir)})}var vr=h(jr,2);As(Ut,Cn=>m(Qe,Cn),()=>e(Qe)),Z(Cn=>{In=le(kr,1,"collapse-group svelte-1qq7y6g",null,In,{open:e(W)==="source"}),he(Ot,"aria-expanded",e(W)==="source"),se(nr,Cn),Nt=le(lt,0,"collapse-chevron svelte-1qq7y6g",null,Nt,{open:e(W)==="source"}),R.disabled=e(ye)<=0,xn.disabled=e(ye)>=e(q).dests.length-1,vr.disabled=!e(Ft).enabled,he(vr,"title",e(Ft).reason)},[()=>Rr(e(q))]),I("click",Ot,()=>ln("source")),I("click",R,()=>Se(e(ye)-1)),I("pointerdown",ie,ft),I("pointermove",ie,sr),I("pointerup",ie,It),Lt("pointercancel",ie,It),I("click",ie,cr),I("contextmenu",ie,Cn=>Cn.preventDefault()),I("click",xn,()=>Se(e(ye)+1)),I("click",hr,B),I("click",vr,()=>{var Cn;return e(q)&&M.previewFeedback(e(q),((Cn=e($))==null?void 0:Cn.mode)==="range"?e($).min:e(C))}),A(fr,Ut)}),Z(()=>{gn=le(Ge,1,"subnav-primary svelte-1qq7y6g",null,gn,{"is-dirty":e(ce)}),lr=le(ct,1,"subnav-btn detail-lead-btn svelte-1qq7y6g",null,lr,{"is-cancel":e(ce)}),he(ct,"aria-label",e(ce)?"Cancel edits":e(ne)?"Close feedback editor":"Back to feedback list"),se(Br,e(ce)?"CANCEL":e(ne)?"CLOSE":"← BACK"),se(Yr,e(q).name||(e(O)?"NEW RULE":`F${(e(ue)??0)+1}`)),ht.disabled=!e(ce)}),I("click",ct,()=>{e(ce)?Ae():e(ne)?un():m(K,"list")}),I("click",ot,()=>m(be,!0)),I("click",ht,He),A(x,j)};oe(dr,x=>{e(q)?e(be)?x(Us,1):x(yo,-1):x(ka)})}Z(()=>{ua=le(or,1,"fdbk-shell svelte-1qq7y6g",null,ua,{"show-detail":e(K)==="detail"}),$a.disabled=e(l).length===0}),I("click",$a,()=>M.pushAllFeedback()),I("click",ao,Kn),A(a,or),ia()}Va(["click","pointerdown","pointermove","pointerup","contextmenu","keydown"]);var Cv=D('<span class="hdr-flt-badge svelte-1s9rvhp">FLT</span>'),Ov=D('<span class="subnav-title truncate svelte-1s9rvhp">PROFILES</span> <span class="hdr-hold-cue svelte-1s9rvhp"><!> <span aria-hidden="true">▾</span></span>',1),Nv=D('<span class="dirty-star svelte-1s9rvhp">*</span>'),Pv=D('<span class="rename-glyph svelte-1s9rvhp" aria-hidden="true">✎</span>'),Iv=D('<button type="button" class="active-chip svelte-1s9rvhp" title="Tap to clear name filter"><span class="truncate svelte-1s9rvhp"> </span> <span class="chip-x svelte-1s9rvhp">×</span></button>'),Fv=D('<span class="filter-label truncate svelte-1s9rvhp">FILTER LIST</span>'),Dv=D('<button type="button" class="subnav-btn step-1 svelte-1s9rvhp" title="Clear name filter">CLEAR</button>'),qv=D('<div class="subnav-left svelte-1s9rvhp"><button type="button" class="subnav-btn step-1 svelte-1s9rvhp">CANCEL</button> <span class="meta-label tabular truncate svelte-1s9rvhp"> </span></div> <div class="subnav-actions svelte-1s9rvhp"><button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Select or deselect all currently visible profiles"> </button> <button type="button" class="subnav-btn svc-danger svelte-1s9rvhp">DEL</button></div>',1),Uv=D('<div class="subnav-left svelte-1s9rvhp"><span class="meta-label truncate svelte-1s9rvhp">EDIT LIST</span></div> <div class="subnav-actions svelte-1s9rvhp"><button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Select multiple profiles to delete">START</button></div>',1),Bv=D('<div class="subnav-drawer svelte-1s9rvhp"><div class="subnav-filter-row svelte-1s9rvhp"><div class="filter-chips-wrap svelte-1s9rvhp"><!></div> <div class="subnav-actions svelte-1s9rvhp"><!> <button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Filter profiles by name">FIND</button> <button type="button" class="subnav-btn step-3 svelte-1s9rvhp" title="Change profile sort order"> </button></div></div> <div><!></div></div>'),Qu=D("<li> </li>"),jv=D('<ul class="report-list err-list svelte-1s9rvhp"></ul>'),Yv=D('<ul class="report-list warn-list svelte-1s9rvhp"></ul>'),Gv=D('<div><div class="report-head svelte-1s9rvhp"><strong class="truncate svelte-1s9rvhp"> </strong> <button type="button" class="report-close svelte-1s9rvhp" aria-label="Dismiss report">×</button></div> <!> <!></div>'),Vv=D('<span>NO OTHER PROFILES SAVED</span> <span class="empty-sub svelte-1s9rvhp">Tap <strong>+ NEW</strong>, <strong>IMPORT</strong>, or drop a <code>.yaml</code> file here.</span>',1),$v=D('<span> </span> <button type="button" class="clear-empty-btn svelte-1s9rvhp">CLEAR FILTER</button>',1),Hv=D('<div class="empty-profiles svelte-1s9rvhp"><!></div>'),zv=D('<span class="row-hold-fill svelte-1s9rvhp"></span>'),Kv=D("<span> </span>"),Xv=D('<span class="row-rename-glyph svelte-1s9rvhp" aria-hidden="true">✎</span>'),Wv=D('<div class="profile-actions svelte-1s9rvhp"><button type="button" class="pa-btn pa-step-2 svelte-1s9rvhp">CLONE</button> <button type="button" class="pa-btn pa-step-3 svelte-1s9rvhp">.YAML</button> <button type="button" class="pa-btn pa-del svelte-1s9rvhp">DEL</button></div>'),Jv=D('<article><div class="profile-head svelte-1s9rvhp" role="button" tabindex="0"><!> <div class="profile-head-main svelte-1s9rvhp"><!> <div class="profile-head-left svelte-1s9rvhp"><span class="profile-name-row svelte-1s9rvhp"><strong class="profile-name truncate svelte-1s9rvhp"> </strong> <!></span> <span class="profile-date tabular svelte-1s9rvhp"> </span></div></div> <span class="profile-counts tabular svelte-1s9rvhp"> </span></div> <!></article>'),Qv=D('<div class="hud-legend svelte-1s9rvhp" aria-hidden="true"> </div> <div class="profile-list svelte-1s9rvhp"></div>',1),Zv=D('<div class="drop-overlay svelte-1s9rvhp" aria-hidden="true"><span>DROP .YAML PROFILE TO IMPORT</span></div>'),eg=D('<header class="subnav svelte-1s9rvhp"><div class="subnav-primary svelte-1s9rvhp"><div class="subnav-left svelte-1s9rvhp"><!></div> <div class="subnav-actions svelte-1s9rvhp"><button type="button" class="subnav-btn step-1 svelte-1s9rvhp" title="Export full JSON backup of all profiles">BACKUP</button> <button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Import .yaml profile">IMPORT</button> <button type="button" class="subnav-btn svc-accent svelte-1s9rvhp">+ NEW</button></div></div> <div><button type="button" class="active-name-trigger svelte-1s9rvhp"><span class="active-title-line truncate svelte-1s9rvhp"><span class="active-name-txt truncate svelte-1s9rvhp"> </span><!> <!></span> <span class="active-meta-line tabular svelte-1s9rvhp"> </span></button> <div class="subnav-actions svelte-1s9rvhp"><button type="button" class="subnav-btn svc-save svelte-1s9rvhp" title="Save active profile">SAVE</button> <button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Clone active profile">CLONE</button> <button type="button" class="subnav-btn step-3 svelte-1s9rvhp" title="Export active profile as .yaml">.YAML</button></div></div> <!></header> <section class="prfl-body scroll-y svelte-1s9rvhp"><!> <!></section> <!>',1),ng=D('<div role="region" aria-label="Profiles manager"><input type="file" accept=".yaml,.yml,text/yaml,application/x-yaml,text/plain" class="hidden-input svelte-1s9rvhp"/> <!></div>');function tg(a,n){la(n,!0);const r=L(()=>M.snapshot),o=L(()=>{var z;return((z=e(r))==null?void 0:z.config.active_profile)??null}),l=L(()=>{var z;return((z=e(r))==null?void 0:z.dirty)??!1}),_=L(()=>M.profiles.filter(z=>z.name!==e(o)));let f=de("");const v=L(()=>{const z=e(f).trim().toUpperCase();return z?e(_).filter(we=>we.name.toUpperCase().includes(z)):e(_)});let g=de(!1),k=de(!1),b=de(qr([]));function E(){e(g)?(m(g,!1),e(k)&&ln()):m(g,!0)}const Y=L(()=>e(v).filter(z=>e(b).includes(z.name))),K=L(()=>e(v).length>0&&e(Y).length===e(v).length);let X=de(null),ne=de(!1),U=de(null),te=de(null);const q=[{value:"date_desc",code:"DATE ↓",label:"Newest First (Date ↓)"},{value:"date_asc",code:"DATE ↑",label:"Oldest First (Date ↑)"},{value:"name_asc",code:"A – Z",label:"Name Ascending (A–Z)"},{value:"name_desc",code:"Z – A",label:"Name Descending (Z–A)"}],O=L(()=>{var z;return((z=q.find(we=>we.value===M.profileSort))==null?void 0:z.code)??"DATE ↓"});Ar(()=>{M.hideBottomBar=e(X)!==null}),qs(()=>{M.hideBottomBar=!1,fn(),Be&&(clearTimeout(Be),Be=null)});function ue(z){return z?new Date(z*1e3).toLocaleDateString(void 0,{month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"}):"—"}function ce(){M.openSelect({title:"SORT PROFILES",value:M.profileSort,options:q,onSelect:z=>{M.setProfileSort(z)}})}function ve(z){e(l)?M.askConfirm({title:"UNSAVED CHANGES",message:`Current profile "${e(o)??"Untitled"}" has unsaved changes. Load "${z}" anyway?`,confirmLabel:"LOAD",danger:!0,onConfirm:()=>M.loadProfileByName(z)}):M.loadProfileByName(z)}function ye(){e(l)?M.askConfirm({title:"UNSAVED CHANGES",message:"Create a blank profile and discard unsaved changes in the active session?",confirmLabel:"CONTINUE",danger:!0,onConfirm:()=>{m(X,{kind:"new"},!0)}}):m(X,{kind:"new"},!0)}function fe(z){m(X,{kind:"rename",oldName:z},!0)}function $e(z){m(X,{kind:"clone",sourceName:z},!0)}function be(){m(X,{kind:"filter"},!0)}function W(){m(f,"")}function Qe(){fn(),qn(),m(C,null),m(k,!0),m(b,[],!0)}function ln(){m(k,!1),m(b,[],!0)}function Ne(z){e(b).includes(z)?m(b,e(b).filter(we=>we!==z),!0):m(b,[...e(b),z],!0)}function Dn(){const z=e(v).map(we=>we.name);e(K)?m(b,e(b).filter(we=>!z.includes(we)),!0):m(b,Array.from(new Set([...e(b),...z])),!0)}function Nn(){const z=e(Y).map($n=>$n.name);if(z.length===0)return;const we=z.length;M.askConfirm({title:`DELETE ${we} PROFILE${we===1?"":"S"}?`,message:`Permanently delete ${we} selected profile${we===1?"":"s"} from local browser storage?`,confirmLabel:"DELETE",danger:!0,onConfirm:async()=>{await M.deleteProfilesByNames(z),ln()}})}async function Ln(z){const we=e(X);m(X,null),we&&(we.kind==="filter"?m(f,z.trim().toUpperCase(),!0):we.kind==="new"?await M.createNewProfile(z):we.kind==="clone"?await M.cloneProfile(we.sourceName,z):await M.renameProfile(we.oldName,z))}function Jn(z){if(z===e(o)){M.showToast("Active profile is locked","warn");return}M.askConfirm({title:`DELETE "${z}"?`,message:"This profile will be permanently removed from local browser storage.",confirmLabel:"DELETE",danger:!0,onConfirm:()=>M.deleteProfileByName(z)})}function Kn(z,we,$n="text/plain;charset=utf-8"){const ft=new Blob([we],{type:$n}),sr=URL.createObjectURL(ft),It=document.createElement("a");It.href=sr,It.download=z,It.click(),setTimeout(()=>URL.revokeObjectURL(sr),1e3)}async function un(z){const we=await M.exportProfileAsYaml(z);we&&(Kn(we.filename,we.content,"text/yaml;charset=utf-8"),M.showToast(`Exported ${we.filename}`,"ok"))}async function Ae(){const z=await M.exportFullBackup(),we=new Date().toISOString().slice(0,10);Kn(`greipr-backup-${we}.json`,z,"application/json"),M.showToast("Backup exported","ok")}async function He(z){if(!(!z||z.length===0)){m(U,null);for(const we of Array.from(z)){const $n=await we.text(),ft=await M.importYamlProfile(we.name,$n);m(U,{file:we.name,report:ft},!0)}}}const ze=550,$=140,i=270,c=10;let C=de(null),N=de(null),P=de(0),B=0,Te=0,Se=!1,re=null,pe=-1,Ce=0,Ke=0,ke=!1,Ie="",Be=null;function fn(){B&&(cancelAnimationFrame(B),B=0),m(N,null),m(P,0)}function qn(){Be&&(clearTimeout(Be),Be=null),Ie=""}function Vn(z,we){if(z.button!==0&&z.pointerType==="mouse"||(fn(),re=we,pe=z.pointerId,Ce=z.clientX,Ke=z.clientY,ke=!1,Se=!1,e(k)))return;m(N,we,!0),m(P,0),Te=performance.now();const $n=()=>{if(e(N)!==we||ke)return;const ft=performance.now()-Te;if(ft>=ze){Se=!0,fn(),qn(),m(C,e(C)===we?null:we,!0);return}m(P,ft<=$?0:Math.min(1,(ft-$)/(ze-$)),!0),B=requestAnimationFrame($n)};B=requestAnimationFrame($n)}function gr(z,we){re!==we||z.pointerId!==pe||!ke&&Math.hypot(z.clientX-Ce,z.clientY-Ke)>c&&(ke=!0,fn())}function Rr(z,we){if(re!==we||z.pointerId!==pe)return;const $n=ke,ft=Se;if(fn(),re=null,pe=-1,ke=!1,!(ft||$n)){if(e(k)){Ne(we);return}Ie===we&&Be!==null?(qn(),m(C,null),ve(we)):(qn(),Ie=we,Be=setTimeout(()=>{Be=null,Ie="",fe(we)},i))}}function br(z){re===z&&(fn(),re=null,pe=-1,ke=!1)}const _t=L(()=>{var z;return((z=e(r))==null?void 0:z.snapshots.filter(we=>we.slot>0&&we.filled).length)??0});var ge=ng();let Re;var _e=w(ge);As(_e,z=>m(te,z),()=>e(te));var Tn=h(_e,2);{var bt=z=>{{let we=L(()=>e(X).kind==="new"?"NEW PROFILE":e(X).kind==="clone"?"CLONE PROFILE":e(X).kind==="filter"?"FILTER PROFILES":"RENAME PROFILE"),$n=L(()=>e(X).kind==="rename"?`CURRENT: ${e(X).oldName.toUpperCase()}`:e(X).kind==="clone"?`SOURCE: ${(e(X).sourceName||e(o)||"CURRENT").toUpperCase()} • EMPTY FOR AUTO`:e(X).kind==="filter"?"MATCH BY NAME SUBSTRING • EMPTY TO CLEAR":"LEAVE EMPTY FOR DATE-TIME NAME"),ft=L(()=>e(X).kind==="rename"?e(X).oldName.toUpperCase():e(X).kind==="filter"?e(f):""),sr=L(()=>e(X).kind==="rename"?"ENTER NEW NAME...":e(X).kind==="filter"?"TYPE NAME FILTER...":"AUTO DATE-TIME..."),It=L(()=>e(X).kind!=="rename");pu(z,{get title(){return e(we)},get subtitle(){return e($n)},get initialValue(){return e(ft)},get placeholder(){return e(sr)},get allowEmpty(){return e(It)},confirmLabel:"OK",onConfirm:cr=>void Ln(cr),onCancel:()=>m(X,null)})}},et=z=>{var we=eg(),$n=hn(we),ft=w($n),sr=w(ft),It=w(sr);vi(It,{class:"subnav-title-hold",holdMs:500,onTrigger:E,onTap:()=>M.showToast(e(g)?"Hold title to hide filter & edit":"Hold title for filter & batch edit","info",1400),title:"Hold to show or hide Filter & Edit List",children:(en,dn)=>{var Hn=Ov(),_n=h(hn(Hn),2),on=w(_n);{var Bn=Dt=>{var qt=Cv();A(Dt,qt)};oe(on,Dt=>{!e(g)&&e(f)&&Dt(Bn)})}var vn=h(on,2);let nt;Z(()=>nt=le(vn,1,"hdr-chevron svelte-1s9rvhp",null,nt,{open:e(g)})),A(en,Hn)},$$slots:{default:!0}});var cr=h(sr,2),xe=w(cr),cn=h(xe,2),J=h(cn,2),Ee=h(ft,2);let Xe;var Oe=w(Ee),Ue=w(Oe),kn=w(Ue),sn=ae(kn,!0),rn=h(kn);{var Un=en=>{var dn=Nv();A(en,dn)};oe(rn,en=>{e(l)&&en(Un)})}var We=h(rn,2);{var Ze=en=>{var dn=Pv();A(en,dn)};oe(We,en=>{e(o)&&en(Ze)})}var je=h(Ue,2),wn=ae(je),Pn=h(Oe,2),F=w(Pn),En=h(F,2),an=h(En,2),pt=h(Ee,2);{var Ht=en=>{var dn=Bv(),Hn=w(dn),_n=w(Hn),on=w(_n);{var Bn=zt=>{var or=Iv(),ua=w(or),ca=ae(ua,!0);Z(()=>se(ca,e(f))),I("click",or,W),A(zt,or)},vn=zt=>{var or=Fv();A(zt,or)};oe(on,zt=>{e(f)?zt(Bn):zt(vn,-1)})}var nt=h(_n,2),Dt=w(nt);{var qt=zt=>{var or=Dv();I("click",or,W),A(zt,or)};oe(Dt,zt=>{e(f)&&zt(qt)})}var Rn=h(Dt,2),ut=h(Rn,2),yn=ae(ut,!0),Xn=h(Hn,2);let Zt;var Vt=w(Xn);{var Ct=zt=>{var or=qv(),ua=hn(or),ca=w(ua),rs=h(ca,2),as=ae(rs),ss=h(ua,2),Mn=w(ss),ms=ae(Mn,!0),$a=h(Mn,2);Z(()=>{se(as,`${e(Y).length??""} SEL`),Mn.disabled=e(v).length===0,se(ms,e(K)?"NONE":"ALL"),$a.disabled=e(Y).length===0}),I("click",ca,ln),I("click",Mn,Dn),I("click",$a,Nn),A(zt,or)},$r=zt=>{var or=Uv(),ua=h(hn(or),2),ca=ae(ua);Z(()=>ca.disabled=e(v).length===0),I("click",ca,Qe),A(zt,or)};oe(Vt,zt=>{e(k)?zt(Ct):zt($r,-1)})}Z(()=>{se(yn,e(O)),Zt=le(Xn,1,"subnav-select-row svelte-1s9rvhp",null,Zt,{active:e(k)})}),I("click",Rn,be),I("click",ut,ce),Qr(3,dn,()=>aa,()=>({duration:150})),A(en,dn)};oe(pt,en=>{e(g)&&en(Ht)})}var Ft=h($n,2),Et=w(Ft);{var Qn=en=>{var dn=Gv();let Hn;var _n=w(dn),on=w(_n),Bn=ae(on),vn=h(on,2),nt=h(_n,2);{var Dt=ut=>{var yn=jv();rt(yn,21,()=>e(U).report.errors,ar,(Xn,Zt)=>{var Vt=Qu(),Ct=ae(Vt,!0);Z(()=>se(Ct,e(Zt))),A(Xn,Vt)}),A(ut,yn)};oe(nt,ut=>{e(U).report.errors.length>0&&ut(Dt)})}var qt=h(nt,2);{var Rn=ut=>{var yn=Yv();rt(yn,21,()=>e(U).report.warnings,ar,(Xn,Zt)=>{var Vt=Qu(),Ct=ae(Vt,!0);Z(()=>se(Ct,e(Zt))),A(Xn,Vt)}),A(ut,yn)};oe(qt,ut=>{e(U).report.warnings.length>0&&ut(Rn)})}Z(()=>{Hn=le(dn,1,"report-banner svelte-1s9rvhp",null,Hn,{err:!e(U).report.ok}),se(Bn,`${e(U).report.ok?"IMPORTED:":"VALIDATION FAILED:"}
              ${e(U).file??""}`)}),I("click",vn,()=>m(U,null)),A(en,dn)};oe(Et,en=>{e(U)&&en(Qn)})}var Ye=h(Et,2);{var Gt=en=>{var dn=Hv(),Hn=w(dn);{var _n=Bn=>{var vn=Vv();A(Bn,vn)},on=Bn=>{var vn=$v(),nt=hn(vn),Dt=ae(nt),qt=h(nt,2);Z(()=>se(Dt,`NO PROFILES MATCH "${e(f)??""}"`)),I("click",qt,W),A(Bn,vn)};oe(Hn,Bn=>{e(_).length===0?Bn(_n):Bn(on,-1)})}A(en,dn)},mt=en=>{var dn=Qv(),Hn=hn(dn),_n=ae(Hn,!0),on=h(Hn,2);rt(on,21,()=>e(v),Bn=>Bn.name,(Bn,vn)=>{const nt=L(()=>e(k)&&e(b).includes(e(vn).name)),Dt=L(()=>!e(k)&&e(C)===e(vn).name),qt=L(()=>!e(k)&&e(N)===e(vn).name);var Rn=Jv();let ut;var yn=w(Rn),Xn=w(yn);{var Zt=tt=>{var Ur=zv();let Aa;Z(()=>Aa=Pa(Ur,"",Aa,{width:`${e(P)*100}%`})),A(tt,Ur)};oe(Xn,tt=>{e(qt)&&e(P)>0&&tt(Zt)})}var Vt=h(Xn,2),Ct=w(Vt);{var $r=tt=>{var Ur=Kv();let Aa;var Ha=ae(Ur,!0);Z(()=>{Aa=le(Ur,1,"select-check svelte-1s9rvhp",null,Aa,{checked:e(nt)}),se(Ha,e(nt)?"✓":"")}),A(tt,Ur)};oe(Ct,tt=>{e(k)&&tt($r)})}var zt=h(Ct,2),or=w(zt),ua=w(or),ca=ae(ua,!0),rs=h(ua,2);{var as=tt=>{var Ur=Xv();A(tt,Ur)};oe(rs,tt=>{e(k)||tt(as)})}var ss=h(or,2),Mn=ae(ss,!0),ms=h(Vt,2),$a=ae(ms),ao=h(yn,2);{var hs=tt=>{var Ur=Wv(),Aa=w(Ur),Ha=h(Aa,2),Pr=h(Ha,2);I("click",Aa,()=>{m(C,null),$e(e(vn).name)}),I("click",Ha,()=>{m(C,null),un(e(vn).name)}),I("click",Pr,()=>{m(C,null),Jn(e(vn).name)}),Qr(3,Ur,()=>aa,()=>({duration:140})),A(tt,Ur)};oe(ao,tt=>{e(Dt)&&tt(hs)})}Z(tt=>{ut=le(Rn,1,"profile-item svelte-1s9rvhp",null,ut,{expanded:e(Dt),selected:e(nt)}),he(yn,"title",e(k)?"Tap to select / deselect":"Tap: rename • Double-tap: load • Hold: clone / export / delete"),se(ca,e(vn).name),se(Mn,tt),se($a,`${e(vn).mapping_count??""}M · ${e(vn).feedback_count??""}F · ${e(vn).snapshot_count??""}S`)},[()=>ue(e(vn).updated_at)]),I("pointerdown",yn,tt=>Vn(tt,e(vn).name)),I("pointermove",yn,tt=>gr(tt,e(vn).name)),I("pointerup",yn,tt=>Rr(tt,e(vn).name)),Lt("pointercancel",yn,()=>br(e(vn).name)),Lt("pointerleave",yn,()=>br(e(vn).name)),I("contextmenu",yn,tt=>tt.preventDefault()),I("keydown",yn,tt=>{if(e(k)){(tt.key==="Enter"||tt.key===" ")&&(tt.preventDefault(),Ne(e(vn).name));return}tt.key==="Enter"?ve(e(vn).name):tt.key===" "&&(tt.preventDefault(),m(C,e(C)===e(vn).name?null:e(vn).name,!0))}),A(Bn,Rn)}),Z(()=>se(_n,e(k)?"TAP ROW TO SELECT  ·  SCOPED TO FILTER":"TAP RENAME  ·  2×TAP LOAD  ·  HOLD FOR EXTRA ACTIONS")),A(en,dn)};oe(Ye,en=>{e(v).length===0?en(Gt):en(mt,-1)})}var Yn=h(Ft,2);{var at=en=>{var dn=Zv();A(en,dn)};oe(Yn,en=>{e(ne)&&en(at)})}Z(en=>{var dn,Hn;Xe=le(Ee,1,"subnav-active-row svelte-1s9rvhp",null,Xe,{"is-dirty":e(l)}),Oe.disabled=!e(o),he(Oe,"title",e(o)?"Tap to rename active profile":"Save profile to name it"),se(sn,e(o)??"UNTITLED"),se(wn,`${((dn=e(r))==null?void 0:dn.mappings.length)??0??""}M · ${((Hn=e(r))==null?void 0:Hn.feedback_rules.length)??0??""}F
            · ${e(_t)??""}/4S`),F.disabled=en},[()=>!e(l)&&!!e(o)]),I("click",xe,Ae),I("click",cn,()=>{var en;return(en=e(te))==null?void 0:en.click()}),I("click",J,ye),I("click",Oe,()=>e(o)&&fe(e(o))),I("click",F,()=>M.saveActiveProfile()),I("click",En,()=>$e()),I("click",an,()=>un()),A(z,we)};oe(Tn,z=>{e(X)?z(bt):z(et,-1)})}Z(()=>Re=le(ge,1,"prfl-shell svelte-1s9rvhp",null,Re,{dragover:e(ne)})),Lt("dragover",ge,z=>{z.preventDefault(),m(ne,!0)}),Lt("dragleave",ge,z=>{z.currentTarget===z.target&&m(ne,!1)}),Lt("drop",ge,z=>{var we;z.preventDefault(),m(ne,!1),He(((we=z.dataTransfer)==null?void 0:we.files)??null)}),I("change",_e,z=>void He(z.target.files)),A(a,ge),ia()}Va(["change","click","pointerdown","pointermove","pointerup","contextmenu","keydown"]);var rg=D('<span class="header-warn-tag svelte-71v60x"> </span>'),ag=D('<div class="status-box warn svelte-71v60x"><div class="status-title svelte-71v60x"> </div> <div class="status-desc svelte-71v60x"> </div></div> <button type="button" class="flush-row-btn amber svelte-71v60x"><span>RETRY MIDI ACCESS</span> <span class="row-sub svelte-71v60x">RECONNECT</span></button>',1),sg=D('<div class="info-bar ok svelte-71v60x"><span> </span> <span class="tabular"> </span></div>'),og=D(`<div class="empty-bar svelte-71v60x">NO USB MIDI DEVICES DETECTED — CONNECT DIGITAKT II /
                  CONTROLLERS VIA USB</div>`),lg=D('<span class="ptag cyan svelte-71v60x">DT2</span>'),ig=D('<span class="ptag svelte-71v60x">IN</span>'),ug=D('<span class="ptag svelte-71v60x">OUT</span>'),cg=D('<span class="ptag dim svelte-71v60x">OFF</span>'),dg=D('<div><div class="port-meta svelte-71v60x"><span class="port-name truncate svelte-71v60x"> </span> <span class="port-tags svelte-71v60x"><!> <!> <!> <!></span></div> <button type="button"> </button></div>'),_g=D('<div class="ports-list svelte-71v60x"></div>'),fg=D('<div class="collapse-body svelte-71v60x"><div class="panel-stack svelte-71v60x"><!> <!> <!> <button type="button" class="flush-row-btn svelte-71v60x"><span>IDENTIFY DT2</span> <span class="row-sub svelte-71v60x">SYSEX ID</span></button></div></div>'),pg=D(`<div class="status-box ok svelte-71v60x">DT2 MIDI OK — USB I/O, Encoder Dest, Trig Key Dest & Mute
                    Dest verified.</div>`),mg=D("<li> </li>"),hg=D('<div class="status-box err svelte-71v60x"><div class="status-title svelte-71v60x"> </div> <ul class="issue-list svelte-71v60x"></ul> <div class="status-desc svelte-71v60x">Check Digitakt II: <strong>SETTINGS → MIDI CONFIG → PORT CONFIG</strong></div></div>'),vg=D('<div class="empty-bar svelte-71v60x">0x54 PROJECT SETTINGS NOT READ YET — TAP GET 0x54 + SYNC</div>'),gg=D('<div class="trk-cell svelte-71v60x"><span class="trk-num svelte-71v60x"> </span> <span class="trk-ch tabular svelte-71v60x"> </span></div>'),bg=D('<div class="trk-grid svelte-71v60x"></div>'),yg=D('<div class="meta-grid svelte-71v60x"><div class="meta-cell svelte-71v60x"><span class="meta-val tabular svelte-71v60x"> </span> <span class="meta-lbl svelte-71v60x">AUTO CH</span></div> <div class="meta-cell svelte-71v60x"><span class="meta-val tabular svelte-71v60x"> </span> <span class="meta-lbl svelte-71v60x">FX CH</span></div> <div class="meta-cell svelte-71v60x"><span class="meta-val svelte-71v60x"> </span> <span class="meta-lbl svelte-71v60x">OUT CH</span></div> <div class="meta-cell svelte-71v60x"><span class="meta-val svelte-71v60x"> </span> <span class="meta-lbl svelte-71v60x">USB I/O</span></div></div> <!>',1),kg=D("<!> <!>",1),wg=D('<div class="collapse-body svelte-71v60x"><div class="panel-stack svelte-71v60x"><button type="button" class="flush-row-btn accent svelte-71v60x"><span> </span> <span class="row-sub svelte-71v60x">READ DT2</span></button> <!></div></div>'),xg=D('<div class="collapse-body svelte-71v60x"><div class="panel-stack svelte-71v60x"><div class="steppers-grid svelte-71v60x"><!> <!> <!> <!> <!></div> <button type="button" role="switch"><span class="toggle-label svelte-71v60x">SYNC ON PROGRAM CHANGE</span> <span aria-hidden="true"><span class="toggle-thumb svelte-71v60x"></span></span></button></div></div>'),Sg=D('<div class="collapse-body svelte-71v60x"><div class="panel-stack svelte-71v60x"><div class="steppers-grid svelte-71v60x"><!> <!></div> <button type="button" class="flush-row-btn tap-tempo-btn svelte-71v60x"><span>TAP TEMPO</span> <span class="row-sub tabular svelte-71v60x"> </span></button> <div class="info-bar svelte-71v60x"><span> </span> <span> </span></div> <button type="button" class="flush-row-btn danger svelte-71v60x"><span>RESET ALL DATA</span> <span class="row-sub svelte-71v60x">WIPE STORAGE</span></button></div></div>'),Eg=D('<div class="settings-page svelte-71v60x"><header class="subnav svelte-71v60x"><div class="subnav-primary svelte-71v60x"><div class="subnav-left svelte-71v60x"><span class="subnav-title subnav-title-pad truncate svelte-71v60x">SETTINGS</span> <!></div> <div class="subnav-actions svelte-71v60x"><button type="button" class="subnav-btn step-1 svelte-71v60x" title="Rescan USB MIDI ports">RESCAN</button> <button type="button" class="subnav-btn svc-danger svelte-71v60x" title="Send MIDI Panic / Reset router state">PANIC</button></div></div></header> <div class="settings-body scroll-y svelte-71v60x"><div class="settings-stack svelte-71v60x"><section data-panel="ports"><button type="button" class="collapse-head svelte-71v60x"><span class="collapse-title svelte-71v60x">MIDI PORTS</span> <span class="collapse-right svelte-71v60x"><span> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></section> <section data-panel="dt2"><button type="button" class="collapse-head svelte-71v60x"><span class="collapse-title svelte-71v60x">DT2 CONFIG (0x54)</span> <span class="collapse-right svelte-71v60x"><span> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></section> <section data-panel="engine"><button type="button" class="collapse-head svelte-71v60x"><span class="collapse-title svelte-71v60x">ENGINE</span> <span class="collapse-right svelte-71v60x"><span class="collapse-summary tabular truncate svelte-71v60x"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></section> <section data-panel="clock"><button type="button" class="collapse-head svelte-71v60x"><span class="collapse-title svelte-71v60x">CLOCK & SYSTEM</span> <span class="collapse-right svelte-71v60x"><span class="collapse-summary tabular truncate svelte-71v60x"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></section></div></div></div>');function Tg(a,n){la(n,!0);const r=L(()=>M.snapshot),o=L(()=>{var xe;return(xe=e(r))==null?void 0:xe.config}),l=L(()=>{var xe;return(xe=e(r))==null?void 0:xe.diagnostics}),_=L(()=>{var xe;return(xe=e(r))==null?void 0:xe.dt2_device_info});let f=de(null),v=de(null);function g(xe){m(f,e(f)===xe?null:xe,!0)}Ar(()=>{const xe=e(f),cn=e(v);if(!xe||!cn)return;const J=setTimeout(()=>{const Ee=cn.querySelector(`[data-panel="${xe}"]`);if(!Ee)return;const Xe=cn.getBoundingClientRect(),Oe=Ee.getBoundingClientRect();if(Oe.top<Xe.top||Oe.bottom>Xe.bottom){const Ue=cn.scrollTop+(Oe.top-Xe.top);cn.scrollTo({top:Math.max(0,Ue),behavior:"smooth"})}},160);return()=>clearTimeout(J)});function k(xe){return String(Math.max(0,Math.floor(xe))).padStart(2,"0")}const b=[{value:"0",code:"NONE",label:"None (Unassigned / Disabled)"},...Array.from({length:16},(xe,cn)=>({value:String(cn+1),code:`P${k(cn+1)}`,label:`Port Slot ${cn+1}`}))],E=[{value:"smart",code:"SMRT",label:"Smart Sync (Active + Mapped)"},{value:"active",code:"ACTV",label:"Active Track Only"},{value:"full",code:"FULL",label:"Full Sync (All 16 Tracks)"}],Y=[{value:"needed",code:"NEED",label:"Needed (When Missing)"},{value:"always",code:"ALWS",label:"Always On Boot"},{value:"off",code:"OFF",label:"Off (Manual Only)"}],K=[{value:"off",code:"OFF",label:"Off"},{value:"1/4",code:"1/4",label:"1/4 Note"},{value:"1/8",code:"1/8",label:"1/8 Note"},{value:"1/16",code:"1/16",label:"1/16 Note"}],X=[{value:"center",code:"CNTR",label:"Center (64)"},{value:"wait",code:"WAIT",label:"Wait For Sync"}],ne=[{value:"off",code:"OFF",label:"Off (Block Unmapped)"},{value:"notes",code:"NOTE",label:"Notes Only"},{value:"all",code:"ALL",label:"All Messages"}],U=[{value:"auto",code:"AUTO",label:"Auto (MIDI Clock 0xF8)"},{value:"manual",code:"MANL",label:"Manual BPM"}];function te(xe,cn){M.openSelect({title:xe.toUpperCase(),value:String(cn??0),options:b,onSelect:J=>{const Ee=Number(J);M.reassignPortSlot(xe,Ee===0?null:Ee)}})}const q=L(()=>M.ports.filter(xe=>xe.slot!==null).length),O=L(()=>{var cn;if(M.midiStatus==="unsupported"||M.midiStatus==="denied"||M.midiStatus==="error")return`MIDI ${M.midiStatus.toUpperCase()}`;const xe=(cn=e(r))!=null&&cn.dt2_connected?"DT2 OK":"NO DT2";return`${e(q)}/${M.ports.length} · ${xe}`}),ue=L(()=>e(l)?e(l).issues.length>0?`${e(l).issues.length} ISSUES`:e(l).ready&&e(l).ok?"VERIFIED OK":"NOT READ":"UNKNOWN"),ce=L(()=>{var Ee,Xe;if(!e(o))return"---";const xe=((Ee=E.find(Oe=>Oe.value===e(o).sync_mode))==null?void 0:Ee.code)??e(o).sync_mode.toUpperCase(),cn=e(o).sync_on_pc?"PC ON":"PC OFF",J=((Xe=ne.find(Oe=>Oe.value===e(o).passthrough))==null?void 0:Xe.code)??e(o).passthrough.toUpperCase();return`${xe} · ${cn} · PT ${J}`}),ve=L(()=>`${Math.round(M.bpm)} BPM · ${M.clockLocked?"0xF8":M.clockSource==="auto"?"AUTO":"MANL"}`);var ye=Eg(),fe=w(ye),$e=w(fe),be=w($e),W=h(w(be),2);{var Qe=xe=>{var cn=rg(),J=ae(cn);Z(()=>{var Ee;return se(J,`${((Ee=e(l))==null?void 0:Ee.issues.length)??""} ISSUES`)}),A(xe,cn)};oe(W,xe=>{var cn;(((cn=e(l))==null?void 0:cn.issues.length)??0)>0&&xe(Qe)})}var ln=h(be,2),Ne=w(ln),Dn=h(Ne,2),Nn=h(fe,2),Ln=w(Nn),Jn=w(Ln);let Kn;var un=w(Jn),Ae=h(w(un),2),He=w(Ae);let ze;var $=ae(He,!0),i=h(He,2);let c;var C=h(un,2);{var N=xe=>{var cn=fg(),J=w(cn),Ee=w(J);{var Xe=We=>{var Ze=ag(),je=hn(Ze),wn=w(je),Pn=ae(wn),F=h(wn,2),En=ae(F,!0),an=h(je,2);Z(pt=>{se(Pn,`WEB MIDI: ${pt??""}`),se(En,M.midiError||"MIDI permissions required with SysEx enabled.")},[()=>M.midiStatus.toUpperCase()]),I("click",an,()=>M.reconnectMidi()),A(We,Ze)};oe(Ee,We=>{(M.midiStatus==="unsupported"||M.midiStatus==="denied"||M.midiStatus==="error")&&We(Xe)})}var Oe=h(Ee,2);{var Ue=We=>{var Ze=sg(),je=w(Ze),wn=ae(je,!0),Pn=h(je,2),F=ae(Pn);Z(()=>{se(wn,e(_).name??"DIGITAKT II"),se(F,`OS ${e(_).os??"?"??""}${e(_).build?` (${e(_).build})`:""}`)}),A(We,Ze)};oe(Oe,We=>{var Ze,je;((Ze=e(_))!=null&&Ze.name||(je=e(_))!=null&&je.os)&&We(Ue)})}var kn=h(Oe,2);{var sn=We=>{var Ze=og();A(We,Ze)},rn=We=>{var Ze=_g();rt(Ze,21,()=>M.ports,je=>je.name,(je,wn)=>{var Pn=dg();let F;var En=w(Pn),an=w(En),pt=ae(an,!0),Ht=h(an,2),Ft=w(Ht);{var Et=_n=>{var on=lg();A(_n,on)};oe(Ft,_n=>{e(wn).isDt2&&_n(Et)})}var Qn=h(Ft,2);{var Ye=_n=>{var on=ig();A(_n,on)};oe(Qn,_n=>{e(wn).inputId&&_n(Ye)})}var Gt=h(Qn,2);{var mt=_n=>{var on=ug();A(_n,on)};oe(Gt,_n=>{e(wn).outputId&&_n(mt)})}var Yn=h(Gt,2);{var at=_n=>{var on=cg();A(_n,on)};oe(Yn,_n=>{e(wn).slot===null&&_n(at)})}var en=h(En,2);let dn;var Hn=ae(en,!0);Z(_n=>{F=le(Pn,1,"port-row svelte-71v60x",null,F,{unassigned:e(wn).slot===null}),se(pt,e(wn).name),dn=le(en,1,"slot-pick-btn tabular svelte-71v60x",null,dn,{"is-none":e(wn).slot===null}),he(en,"aria-label",`Port slot for ${e(wn).name??""}`),se(Hn,_n)},[()=>e(wn).slot===null?"NONE":`P${k(e(wn).slot)}`]),I("click",en,()=>te(e(wn).name,e(wn).slot)),A(je,Pn)}),A(We,Ze)};oe(kn,We=>{M.ports.length===0?We(sn):We(rn,-1)})}var Un=h(kn,2);Z(()=>{var We;return Un.disabled=!((We=e(r))!=null&&We.dt2_connected)}),I("click",Un,()=>M.requestIdentify()),Qr(3,cn,()=>aa,()=>({duration:140})),A(xe,cn)};oe(C,xe=>{e(f)==="ports"&&xe(N)})}var P=h(Jn,2);let B;var Te=w(P),Se=h(w(Te),2),re=w(Se);let pe;var Ce=ae(re,!0),Ke=h(re,2);let ke;var Ie=h(Te,2);{var Be=xe=>{var cn=wg(),J=w(cn),Ee=w(J),Xe=w(Ee),Oe=ae(Xe,!0),Ue=h(Ee,2);{var kn=sn=>{var rn=kg(),Un=hn(rn);{var We=F=>{var En=pg();A(F,En)},Ze=F=>{var En=hg(),an=w(En),pt=ae(an),Ht=h(an,2);rt(Ht,21,()=>e(l).issues,ar,(Ft,Et)=>{var Qn=mg(),Ye=ae(Qn,!0);Z(()=>se(Ye,e(Et))),A(Ft,Qn)}),Z(()=>se(pt,`DT2 MIDI CONFIG ISSUES (${e(l).issues.length??""})`)),A(F,En)},je=F=>{var En=vg();A(F,En)};oe(Un,F=>{e(l).ready&&e(l).ok?F(We):e(l).issues.length>0?F(Ze,1):e(l).ready||F(je,2)})}var wn=h(Un,2);{var Pn=F=>{var En=yg(),an=hn(En),pt=w(an),Ht=w(pt),Ft=ae(Ht,!0),Et=h(pt,2),Qn=w(Et),Ye=ae(Qn,!0),Gt=h(Et,2),mt=w(Gt),Yn=ae(mt,!0),at=h(Gt,2),en=w(at),dn=ae(en,!0),Hn=h(an,2);{var _n=on=>{var Bn=bg();rt(Bn,21,()=>e(o).track_channels,ar,(vn,nt,Dt)=>{var qt=gg(),Rn=w(qt),ut=ae(Rn),yn=h(Rn,2),Xn=ae(yn,!0);Z((Zt,Vt)=>{se(ut,`T${Zt??""}`),se(Xn,Vt)},[()=>k(Dt+1),()=>e(nt)>0?k(e(nt)):"--"]),A(vn,qt)}),A(on,Bn)};oe(Hn,on=>{var Bn;(Bn=e(o))!=null&&Bn.track_channels&&on(_n)})}Z((on,Bn,vn,nt)=>{se(Ft,on),se(Ye,Bn),se(Yn,vn),se(dn,nt)},[()=>{var on;return(on=e(o))!=null&&on.auto_channel?k(e(o).auto_channel):"--"},()=>{var on;return(on=e(o))!=null&&on.fx_channel?k(e(o).fx_channel):"--"},()=>{var on;return(((on=e(l).port_config)==null?void 0:on.output_ch)??"--").toUpperCase()},()=>{var on;return(((on=e(l).port_config)==null?void 0:on.output_to)??"--").toUpperCase()}]),A(F,En)};oe(wn,F=>{(e(l).port_config||e(o))&&F(Pn)})}A(sn,rn)};oe(Ue,sn=>{e(l)&&sn(kn)})}Z(()=>{var sn,rn;Ee.disabled=!((sn=e(r))!=null&&sn.dt2_connected),se(Oe,(rn=e(r))!=null&&rn.sync.reading_settings?"READING 0x54...":"GET 0x54 + SYNC")}),I("click",Ee,()=>M.requestSettings(!0)),Qr(3,cn,()=>aa,()=>({duration:140})),A(xe,cn)};oe(Ie,xe=>{e(f)==="dt2"&&xe(Be)})}var fn=h(P,2);let qn;var Vn=w(fn),gr=h(w(Vn),2),Rr=w(gr),br=ae(Rr,!0),_t=h(Rr,2);let ge;var Re=h(Vn,2);{var _e=xe=>{var cn=xg(),J=w(cn),Ee=w(J),Xe=w(Ee);Qt(Xe,{label:"SYNC MODE",get value(){return e(o).sync_mode},get options(){return E},onchange:je=>M.updateConfig({sync_mode:je})});var Oe=h(Xe,2);Qt(Oe,{label:"BOOT SYNC",get value(){return e(o).startup_sync},get options(){return Y},onchange:je=>M.updateConfig({startup_sync:je})});var Ue=h(Oe,2);Qt(Ue,{label:"TRK POLL",get value(){return e(o).active_track_poll},get options(){return K},onchange:je=>M.updateConfig({active_track_poll:je})});var kn=h(Ue,2);Qt(kn,{label:"REL INIT",get value(){return e(o).rel_fallback},get options(){return X},onchange:je=>M.updateConfig({rel_fallback:je})});var sn=h(kn,2);Qt(sn,{label:"PASSTHRU",get value(){return e(o).passthrough},get options(){return ne},onchange:je=>M.updateConfig({passthrough:je})});var rn=h(Ee,2);let Un;var We=h(w(rn),2);let Ze;Z(()=>{he(rn,"aria-checked",e(o).sync_on_pc),Un=le(rn,1,"toggle-row svelte-71v60x",null,Un,{on:e(o).sync_on_pc}),Ze=le(We,1,"toggle-track svelte-71v60x",null,Ze,{on:e(o).sync_on_pc})}),I("click",rn,()=>M.updateConfig({sync_on_pc:!e(o).sync_on_pc})),Qr(3,cn,()=>aa,()=>({duration:140})),A(xe,cn)};oe(Re,xe=>{e(f)==="engine"&&e(o)&&xe(_e)})}var Tn=h(fn,2);let bt;var et=w(Tn),z=h(w(et),2),we=w(z),$n=ae(we,!0),ft=h(we,2);let sr;var It=h(et,2);{var cr=xe=>{var cn=Sg(),J=w(cn),Ee=w(J),Xe=w(Ee);Qt(Xe,{label:"CLOCK SRC",get value(){return M.clockSource},get options(){return U},onchange:Pn=>M.setClockSource(Pn)});var Oe=h(Xe,2);{let Pn=L(()=>Math.round(M.bpm));Wr(Oe,{label:"BPM",get value(){return e(Pn)},min:40,max:240,digits:3,onchange:F=>{M.setClockSource("manual"),M.setManualBpm(F)}})}var Ue=h(Ee,2),kn=h(w(Ue),2),sn=ae(kn),rn=h(Ue,2),Un=w(rn),We=ae(Un),Ze=h(Un,2),je=ae(Ze),wn=h(rn,2);Z((Pn,F)=>{se(sn,`${Pn??""} BPM`),se(We,`WAKE LOCK: ${M.wakeLockActive?"ACTIVE":"OFF"}`),se(je,`SYNC FSM: ${F??""}`)},[()=>M.bpm.toFixed(1),()=>{var Pn;return(((Pn=e(r))==null?void 0:Pn.sync.fsm)??"IDLE").toUpperCase()}]),I("click",Ue,()=>M.tapTempo()),I("click",wn,()=>M.askConfirm({title:"RESET ALL APP DATA?",message:"This will permanently delete all saved profiles, settings, MIDI port bindings, and the current session, then reload the app.",confirmLabel:"WIPE ALL",danger:!0,onConfirm:()=>M.resetAllAppData()})),Qr(3,cn,()=>aa,()=>({duration:140})),A(xe,cn)};oe(It,xe=>{e(f)==="clock"&&xe(cr)})}As(Nn,xe=>m(v,xe),()=>e(v)),Z(xe=>{var cn;Kn=le(Jn,1,"collapse-group svelte-71v60x",null,Kn,{open:e(f)==="ports"}),he(un,"aria-expanded",e(f)==="ports"),ze=le(He,1,"collapse-summary tabular truncate svelte-71v60x",null,ze,{"is-warn":M.midiStatus==="denied"||M.midiStatus==="unsupported"||M.midiStatus==="error"}),se($,e(O)),c=le(i,0,"collapse-chevron svelte-71v60x",null,c,{open:e(f)==="ports"}),B=le(P,1,"collapse-group svelte-71v60x",null,B,{open:e(f)==="dt2"}),he(Te,"aria-expanded",e(f)==="dt2"),pe=le(re,1,"collapse-summary tabular truncate svelte-71v60x",null,pe,{"is-ok":xe,"is-warn":(((cn=e(l))==null?void 0:cn.issues.length)??0)>0}),se(Ce,e(ue)),ke=le(Ke,0,"collapse-chevron svelte-71v60x",null,ke,{open:e(f)==="dt2"}),qn=le(fn,1,"collapse-group svelte-71v60x",null,qn,{open:e(f)==="engine"}),Vn.disabled=!e(o),he(Vn,"aria-expanded",e(f)==="engine"),se(br,e(ce)),ge=le(_t,0,"collapse-chevron svelte-71v60x",null,ge,{open:e(f)==="engine"}),bt=le(Tn,1,"collapse-group svelte-71v60x",null,bt,{open:e(f)==="clock"}),he(et,"aria-expanded",e(f)==="clock"),se($n,e(ve)),sr=le(ft,0,"collapse-chevron svelte-71v60x",null,sr,{open:e(f)==="clock"})},[()=>{var xe,cn;return!!((xe=e(l))!=null&&xe.ready&&((cn=e(l))!=null&&cn.ok))}]),I("click",Ne,()=>M.reconnectMidi()),I("click",Dn,()=>M.panicReset()),I("click",un,()=>g("ports")),I("click",Te,()=>g("dt2")),I("click",Vn,()=>g("engine")),I("click",et,()=>g("clock")),A(a,ye),ia()}Va(["click"]);var Mg=D('<span class="dirty-mark svelte-1n46o8q">*</span>'),Ag=D('<span class="diag-badge svelte-1n46o8q"> </span>'),Rg=D('<span class="dt2-dot svelte-1n46o8q" title="Digitakt II not connected"></span>'),Lg=D('<div class="boot-state err svelte-1n46o8q"><div class="boot-title svelte-1n46o8q">ENGINE BOOT ERROR</div> <p> </p></div>'),Cg=D('<div class="boot-state svelte-1n46o8q"><div class="boot-title svelte-1n46o8q">LOADING GREIPR WASM CORE...</div></div>'),Og=D('<button type="button"><span class="bottom-btn-lbl svelte-1n46o8q"> </span></button>'),Ng=D('<div class="bottom-dock svelte-1n46o8q"><nav class="bottom-bar svelte-1n46o8q" aria-label="Primary navigation"></nav></div>'),Pg=D('<button type="button" aria-label="Dismiss notification"><span class="toast-text truncate svelte-1n46o8q" role="status" aria-live="polite"> </span></button>'),Ig=D('<div class="app-shell svelte-1n46o8q"><header class="topbar svelte-1n46o8q"><button type="button" title="Manage profiles"><span class="profiles-btn-title svelte-1n46o8q">PROFILES</span> <span class="profiles-btn-sub truncate svelte-1n46o8q"> <!></span></button> <div class="topbar-actions svelte-1n46o8q"><button type="button" title="Read-only SysEx sync from Digitakt II"> </button> <!> <button type="button" aria-label="Settings and Diagnostics"><span>STNG</span> <!></button></div></header> <div class="body-stage svelte-1n46o8q"><main class="screen-stage svelte-1n46o8q"><!></main> <!> <!> <!> <!></div> <!> <!></div>');function Fg(a,n){la(n,!0);const r=[{id:"CTRL",label:"CNTR",theme:"cntr"},{id:"FBCK",label:"FDBK",theme:"fdbk"},{id:"LIVE",label:"LIVE",theme:"live"}],o=L(()=>M.snapshot),l=L(()=>{var re;return((re=e(o))==null?void 0:re.config.armed)??!0}),_=L(()=>{var re,pe;return((pe=(re=e(o))==null?void 0:re.diagnostics.issues)==null?void 0:pe.length)??0}),f=L(()=>!M.settingsOpen&&M.activeTab==="PRFL"),v=L(()=>M.settingsOpen?"neutral":M.activeTab==="CTRL"?"cntr":M.activeTab==="FBCK"?"fdbk":M.activeTab==="LIVE"?"live":"neutral");let g=de(qr(typeof window<"u"?window.matchMedia("(orientation: landscape)").matches:!1));const k=L(()=>e(g)||!M.hideBottomBar||M.settingsOpen);function b(re){var Ce,Ke;const pe=(Ce=re.target)==null?void 0:Ce.tagName;if(!(pe==="INPUT"||pe==="TEXTAREA"||pe==="SELECT")){if(re.key==="Escape"){M.confirmDialog?M.closeConfirm():M.numpad?M.closeNumpad():M.selectPicker?M.closeSelect():(Ke=e(o))!=null&&Ke.learn.active?M.stopLearn():M.settingsOpen&&M.toggleSettings();return}if((re.metaKey||re.ctrlKey)&&re.key.toLowerCase()==="s"){re.preventDefault(),M.saveActiveProfile();return}!re.metaKey&&!re.ctrlKey&&!re.altKey&&e(k)&&(re.key==="1"?M.setTab("CTRL"):re.key==="2"?M.setTab("FBCK"):re.key==="3"?M.setTab("LIVE"):re.key==="4"&&M.setTab("PRFL"))}}Ls(()=>{M.init(),window.addEventListener("keydown",b);const re=window.matchMedia("(orientation: landscape)"),pe=()=>{m(g,re.matches,!0)};return pe(),re.addEventListener("change",pe),()=>{re.removeEventListener("change",pe)}}),qs(()=>{window.removeEventListener("keydown",b)});var E=Ig(),Y=w(E),K=w(Y);let X;var ne=h(w(K),2),U=w(ne),te=h(U);{var q=re=>{var pe=Mg();A(re,pe)};oe(te,re=>{var pe;(pe=e(o))!=null&&pe.dirty&&re(q)})}var O=h(K,2),ue=w(O);let ce;var ve=ae(ue,!0),ye=h(ue,2);{let re=L(()=>e(l)?"is-armed":"is-safe");vi(ye,{get class(){return`top-action arm-btn ${e(re)??""}`},holdMs:800,onTrigger:()=>M.setArmed(!e(l)),onTap:()=>M.showToast("Hold to toggle ARMD / SAFE","info",1400),title:"Hold to switch ARMD / SAFE",children:(pe,Ce)=>{var Ke=Wo();Z(()=>se(Ke,e(l)?"ARMD":"SAFE")),A(pe,Ke)},$$slots:{default:!0}})}var fe=h(ye,2);let $e;var be=h(w(fe),2);{var W=re=>{var pe=Ag(),Ce=ae(pe,!0);Z(()=>se(Ce,e(_))),A(re,pe)},Qe=re=>{var pe=Rg();A(re,pe)};oe(be,re=>{var pe;e(_)>0?re(W):(pe=e(o))!=null&&pe.dt2_connected||re(Qe,1)})}var ln=h(Y,2),Ne=w(ln),Dn=w(Ne);{var Nn=re=>{var pe=Lg(),Ce=h(w(pe),2),Ke=ae(Ce,!0);Z(()=>se(Ke,M.bootError)),A(re,pe)},Ln=re=>{var pe=Cg();A(re,pe)},Jn=re=>{Tg(re,{})},Kn=re=>{Am(re,{})},un=re=>{Vh(re,{})},Ae=re=>{Lv(re,{})},He=re=>{tg(re,{})};oe(Dn,re=>{M.bootError?re(Nn):M.ready?M.settingsOpen?re(Jn,2):M.activeTab==="LIVE"?re(Kn,3):M.activeTab==="CTRL"?re(un,4):M.activeTab==="FBCK"?re(Ae,5):M.activeTab==="PRFL"&&re(He,6):re(Ln,1)})}var ze=h(Ne,2);{var $=re=>{var pe=Ng(),Ce=w(pe);rt(Ce,21,()=>r,ar,(Ke,ke)=>{var Ie=Og();let Be;var fn=w(Ie),qn=ae(fn,!0);Z(()=>{Be=le(Ie,1,`bottom-btn tab-${e(ke).theme??""}`,"svelte-1n46o8q",Be,{active:!M.settingsOpen&&M.activeTab===e(ke).id}),se(qn,e(ke).label)}),I("click",Ie,()=>M.setTab(e(ke).id)),A(Ke,Ie)}),A(re,pe)};oe(ze,re=>{e(k)&&re($)})}var i=h(ze,2);{var c=re=>{var pe=Pg(),Ce=w(pe),Ke=ae(Ce,!0);Z(()=>{le(pe,1,`toast-overlay ${M.toast.tone??""}`,"svelte-1n46o8q"),se(Ke,M.toast.text)}),I("click",pe,()=>M.dismissToast()),Qr(3,pe,()=>Yf,()=>({y:64,duration:210,opacity:1,easing:Gf})),A(re,pe)};oe(i,re=>{M.toast&&re(c)})}var C=h(i,2);{var N=re=>{Kp(re,{get title(){return M.numpad.title},get value(){return M.numpad.value},get min(){return M.numpad.min},get max(){return M.numpad.max},get digits(){return M.numpad.digits},get guidedParam(){return M.numpad.guidedParam},get formatValue(){return M.numpad.formatValue},onConfirm:pe=>{var Ke;const Ce=(Ke=M.numpad)==null?void 0:Ke.onConfirm;M.closeNumpad(),Ce==null||Ce(pe)},onCancel:()=>M.closeNumpad()})};oe(C,re=>{M.numpad&&re(N)})}var P=h(C,2);{var B=re=>{Jp(re,{get title(){return M.selectPicker.title},get value(){return M.selectPicker.value},get options(){return M.selectPicker.options},onSelect:pe=>{var Ke;const Ce=(Ke=M.selectPicker)==null?void 0:Ke.onSelect;M.closeSelect(),Ce==null||Ce(pe)},onCancel:()=>M.closeSelect()})};oe(P,re=>{M.selectPicker&&re(B)})}var Te=h(ln,2);Lp(Te,{});var Se=h(Te,2);{let re=L(()=>{var Ce;return((Ce=e(o))==null?void 0:Ce.sync.active)??!1}),pe=L(()=>{var Ce;return((Ce=e(o))==null?void 0:Ce.sync.status)??""});Op(Se,{get active(){return e(re)},get status(){return e(pe)}})}Z(re=>{var pe,Ce;he(E,"data-section",e(v)),X=le(K,1,"profiles-top-btn svelte-1n46o8q",null,X,{"active-prfl":e(f)}),se(U,re),ce=le(ue,1,"top-action sync-btn svelte-1n46o8q",null,ce,{"is-syncing":(pe=e(o))==null?void 0:pe.sync.active}),se(ve,(Ce=e(o))!=null&&Ce.sync.active?"SYNC...":"SYNC"),$e=le(fe,1,"top-action stng-btn svelte-1n46o8q",null,$e,{"active-stng":M.settingsOpen,"has-warn":!M.settingsOpen&&(e(_)>0||M.midiStatus==="unsupported"||M.midiStatus==="denied")})},[()=>{var re;return(((re=e(o))==null?void 0:re.config.active_profile)??"UNTITLED").toUpperCase()}]),I("click",K,()=>M.setTab("PRFL")),I("click",ue,()=>M.requestSync()),I("click",fe,()=>M.toggleSettings()),A(a,E),ia()}Va(["click"]);bf(Fg,{target:document.getElementById("app")});const Dg=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));
