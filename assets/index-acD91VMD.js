var n_=Object.defineProperty;var Ku=a=>{throw TypeError(a)};var t_=(a,n,r)=>n in a?n_(a,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):a[n]=r;var pn=(a,n,r)=>t_(a,typeof n!="symbol"?n+"":n,r),Hi=(a,n,r)=>n.has(a)||Ku("Cannot "+r);var se=(a,n,r)=>(Hi(a,n,"read from private field"),r?r.call(a):n.get(a)),bn=(a,n,r)=>n.has(a)?Ku("Cannot add the same private member more than once"):n instanceof WeakSet?n.add(a):n.set(a,r),Ba=(a,n,r,l)=>(Hi(a,n,"write to private field"),l?l.call(a,r):n.set(a,r),r),ot=(a,n,r)=>(Hi(a,n,"access private method"),r);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))l(o);new MutationObserver(o=>{for(const d of o)if(d.type==="childList")for(const p of d.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&l(p)}).observe(document,{childList:!0,subtree:!0});function r(o){const d={};return o.integrity&&(d.integrity=o.integrity),o.referrerPolicy&&(d.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?d.credentials="include":o.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function l(o){if(o.ep)return;o.ep=!0;const d=r(o);fetch(o.href,d)}})();const Rc=!1;var Lc=Array.isArray,r_=Array.prototype.indexOf,Jl=Array.prototype.includes,Di=Array.from,Cc=Object.defineProperty,il=Object.getOwnPropertyDescriptor,a_=Object.getOwnPropertyDescriptors,s_=Object.prototype,l_=Array.prototype,Oc=Object.getPrototypeOf,zu=Object.isExtensible;function o_(a){return typeof a=="function"}const ru=()=>{};function i_(a){for(var n=0;n<a.length;n++)a[n]()}function u_(){var a,n,r=new Promise((l,o)=>{a=l,n=o});return{promise:r,resolve:a,reject:n}}function co(a,n){if(Array.isArray(a))return a;if(!(Symbol.iterator in Object(a))){const l=Math.min(n,a.length);return Array.from({length:l},(o,d)=>a[d])}const r=[];for(const l of a)if(r.push(l),r.length===n)break;return r}const It=2,Nl=4,Mu=8,c_=1<<24,ys=16,us=32,el=64,Nc=128,Au=256,Ea=512,Na=1024,ma=2048,Ja=4096,Ya=8192,Ma=16384,nl=32768,mo=1<<25,bl=65536,Ti=1<<17,d_=1<<18,Qo=1<<19,__=1<<20,ja=1<<25,Kl=1<<21,pl=1<<22,cs=1<<23,f_=1<<27,ks=1<<26,_o=Symbol("$state"),Pc=Symbol("component"),p_=Symbol("legacy props"),bi=Symbol("attributes"),au=Symbol("class"),su=Symbol("style"),so=Symbol("text"),Bb=Symbol("hmr anchor"),m_=1,h_=2,Ic=4,v_=8,g_=16,b_=1,y_=4,k_=8,w_=16,x_=1,S_=2,T_=4,Fc=1,Dc={},$a=Symbol("uninitialized"),E_="http://www.w3.org/1999/xhtml";function M_(){console.warn("https://svelte.dev/e/derived_inert")}function A_(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function qc(a){return a===this.v}function R_(a,n){return a!=a?n==n:a!==n||a!==null&&typeof a=="object"||typeof a=="function"}function Uc(a){return!R_(a,this.v)}function Bc(a){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function L_(a,n,r){throw new Error("https://svelte.dev/e/each_key_duplicate")}function C_(a){throw new Error("https://svelte.dev/e/effect_in_teardown")}function O_(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function N_(a){throw new Error("https://svelte.dev/e/effect_orphan")}function P_(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function $c(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function I_(a){throw new Error("https://svelte.dev/e/props_invalid_value")}function F_(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function D_(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function q_(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function U_(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let jc=!1,B_=!1,Ru=!1,Bl=[];function $_(){var a=Bl;Bl=[],i_(a)}function ho(a){if(Bl.length===0){var n=Bl;queueMicrotask(()=>{n===Bl&&$_()})}Bl.push(a)}const j_=-7169;function gs(a,n){a.f=a.f&j_|n}function Zo(a){(a.f&Ea)!==0||a.edges===null?gs(a,Na):gs(a,Ja)}let Ia=null;function Ei(a){Ia=a}function ga(a,n=!1,r){Ia={p:Ia,i:!1,c:null,e:null,s:a,x:null,r:er,l:null}}function ba(a){var n=Ia,r=n.e;if(r!==null){n.e=null;for(var l of r)id(l)}return n.i=!0,Ia=n.p,Lu(a)}function Lu(a={}){return Cc(a,Pc,{value:!0}),a}function Yc(){return!0}let Gc=null;function Y_(a,n,r,l){var o=n.map(vo);{l(o);return}}function G_(a){for(;a.merged!==null;)a=a.merged;return a}function vo(a){var n=It|ma;return er!==null&&(er.f|=Qo),{ctx:Ia,deps:null,dv:null,edges:null,effects:null,equals:qc,f:n,fn:a,reactions:null,rv:0,v:$a,wv:0,parent:er,ac:null}}const Xu=Symbol("obsolete");function L(a){const n=vo(a);return hd(n),n}function Vc(a){const n=vo(a);return n.equals=Uc,n}function V_(a){var n=a.effects;if(n!==null){a.effects=null;for(var r=0;r<n.length;r+=1)Os(n[r])}}function qi(a){var n=er,r=a.parent;if(!Gs&&r!==null&&a.v!==$a&&(r.f&(Ma|Ya))!==0)return M_(),Zo(a),a.v;kl(r);try{return V_(a),yd(a)}finally{kl(n)}}function go(a){var n=a;if(qu(n)){var r=va==null?void 0:va.records,l=r==null?void 0:r.get(n);l!==void 0&&Ci(l.deps,l.dv)?(r.delete(n),xd(n,l)):qi(n)}}function Mi(a){var k;var n=os,r=n.get(a);if(r!==void 0||Pa!==null&&(a.f&Ea)===0&&(r=Cf(a),r!==void 0))return r;var l=ko,o=va,d=_t.get(a),p=d??a,v=d===void 0?(a.f&ks)!==0:d.assigned,g=o.get_record(a);return v&&!Du((g??a).deps,p.wv)?r=p:g!==void 0&&Ci(g.deps,g.dv)?r=g:d===void 0&&!v&&a.dv!==null&&Ci(a.deps,a.dv)?r=a:(qi(a),r=((k=o.records)==null?void 0:k.get(a))??a),(a.f&Ea)!==0?n.set(a,r):Pa!==null&&Of(a,r,l),r}function H_(a){var n;if(a.effects!==null)for(const r of a.effects)(r.teardown||(r.f&f_)!==0)&&((n=r.teardown)==null||n.call(r),r.fn!==null&&(r.teardown=ru),Uu(r),Nu(r))}function Hc(a){if(a.effects!==null)for(const n of a.effects)n.teardown&&n.fn!==null&&wo(n)}let ml=null,Dl=null,Tr=null,di=null,qt=null;function lu(a){qt=a}function Ai(a){var n=qt={reverted_values:new Map(qt==null?void 0:qt.reverted_values),derived_cache:new Map,parent:qt};for(const[r,l]of a??[])n.reverted_values.set(r,l);return n}function Kc(a){for(var n=qt;n!==null;n=n.parent)n.reverted_values.delete(a),n.derived_cache.clear()}let _t=null,os=null,va=null,ou=null;var Ki=new Set;let fo=null,yi=null;var Wu=0,Sl=null,zi=0;let K_=1,Xi=null;var xo,So,hs,Is,$l,Ms,As,cl,dl,Su,Pi,En,iu,ki,zc,uu,Xc,z_,Wc,Jc,Qc,cu,lo,El,X_,du,_u,fu,W_,oo;const Ii=class Ii{constructor(){bn(this,En);pn(this,"id",K_++);pn(this,"started",!1);pn(this,"linked",!0);pn(this,"prev",null);pn(this,"next",null);pn(this,"async_deriveds",new Map);pn(this,"current",new Map);pn(this,"previous",new Map);pn(this,"records",null);pn(this,"folded",[]);bn(this,xo,new Map);bn(this,So,new Map);bn(this,hs,new Map);bn(this,Is,[]);bn(this,$l,null);bn(this,Ms,new Map);bn(this,As,[]);bn(this,cl,new Set);bn(this,dl,new Set);pn(this,"is_fork",!1);pn(this,"merged",null);pn(this,"merge_requests",new Set);bn(this,Su,!1);bn(this,Pi,!1);Dl===null?ml=Dl=this:(Dl.next=this,this.prev=Dl),Dl=this}is_skipped(n){for(var r=n;r!==null;r=r.parent)if(ot(this,En,ki).call(this,r))return!0;return!1}is_blocked_by(n,r=null){return!1}is_boundary_ready(n){return!0}skip_effect(n){se(this,cl).add(n),se(this,dl).delete(n)}unskip_effect(n){(se(this,cl).delete(n)||!se(this,dl).has(n)&&((n.f&ja)!==0||this.folded.some(r=>se(r,cl).has(n))))&&this.revalidate_branch(n),se(this,dl).add(n)}unskip_new_effect(n){se(this,dl).add(n)}revalidate_branch(n){for(var r=n.first;r!==null;r=r.next){var l=r.f;(l&(Ma|Ya))===0&&!ot(this,En,ki).call(this,r)&&((l&(us|el|Ti))===0&&r.fn!==null&&this.schedule(r,Ja),this.revalidate_branch(r))}}capture(n,r,l,o=!1,d=null){var p=this.previous.get(n),v=ef(this,n);p===void 0&&(p=v==null?void 0:v.previous.get(n),p===void 0&&(n.v!==$a||(n.f&(It|pl))===0)&&(p={v:n.v,wv:n.wv,e:(n.f&cs)!==0,assigned:(n.f&ks)!==0}),p!==void 0&&this.previous.set(n,p)),Gs?Kc(n):p!==void 0&&(qt==null||qt.reverted_values.set(n,p),qt==null||qt.derived_cache.clear());var g={v:r,wv:l?n.wv:Fu(),e:o,assigned:(n.f&It)!==0,async:(n.f&pl)!==0};this.current.set(n,g),_i&&(ul??(ul=new Set)).add(n),_t==null||_t.set(n,g),l&&Iu(),os==null||os.delete(n),!this.is_fork&&v!==null&&v.previous.set(n,g),!this.is_fork&&!l&&v===null&&nf(n,g),l||(Sl=null,zi=0,this.mark(n,ma,d),Sl=null)}deactivate(){Tr=di=_t=os=va=null}flush(){var r;var n=Ai(this.previous);try{if(ot(this,En,uu).call(this),Ki.size>0)for(const l of Ki)Ki.delete(l),l.linked&&!se(l,Pi)&&ot(r=l,En,uu).call(r)}finally{Wu=0,ou=null,fo=null,yi=null,qt=n.parent,this.deactivate()}}discard(){var n;ot(this,En,du).call(this,se(this,So));for(const r of this.async_deriveds.values())r.reject(Xu);ot(this,En,oo).call(this),(n=se(this,$l))==null||n.resolve()}commit_writes(){}increment(n){}decrement(n){}oncommit(n){se(this,xo).set(n,vs!=null&&vs.size?vs:null)}ondiscard(n){se(this,So).set(n,vs!=null&&vs.size?vs:null)}settled(){return(se(this,$l)??Ba(this,$l,u_())).promise}static ensure(){if(Tr===null){const n=Tr=new Ii;di===null&&ho(()=>{n.started||n.flush()})}return Tr}activate(){Tr=this,va=this,Xi!==this.id&&(Xi=null);{_t=os=null;return}}get_record(n){var o,d;for(var r=(o=this.records)==null?void 0:o.get(n),l=this.folded.length;r===void 0&&l--;)r=(d=this.folded[l].records)==null?void 0:d.get(n);return r}mark(n,r,l=null){var o=n.reactions;if(o!==null){var d=o.length;if(zi+=d,zi>1e5&&Sl===null&&(Sl=new Set),Sl!==null){if(Sl.has(n))return;Sl.add(n)}for(var p=0;p<d;p++){var v=o[p],g=v.f,k=(g&ma)===0;if((g&It)!==0){k&&gs(v,r);var b=v;os==null||os.delete(b),this.mark(b,Ja,l)}else if(k){var T=v;(g&ys)!==0&&ls!==null&&(gs(T,r),ls.add(T)),l!==null?(gs(T,r),l.push(T)):this.schedule(T,r)}}}}schedule(n,r){if(ou=n,va!==null&&va!==this&&n!==Pt){ot(this,En,lo).call(this,n,(n.f&Kl)!==0?r:Ja);return}if(di!==this&&Pt===null){if(this.prev!==null||this.next!==null||this.is_fork){ot(this,En,lo).call(this,n,Ja);return}r=Ja}ot(this,En,_u).call(this,n,r)}};xo=new WeakMap,So=new WeakMap,hs=new WeakMap,Is=new WeakMap,$l=new WeakMap,Ms=new WeakMap,As=new WeakMap,cl=new WeakMap,dl=new WeakMap,Su=new WeakMap,Pi=new WeakMap,En=new WeakSet,iu=function(){return!1},ki=function(n){return se(this,cl).has(n)||(n.f&ja)!==0&&!se(this,dl).has(n)},zc=function(){var n=[];for(const d of se(this,As))if(!((d.f&Ma)!==0||(d.f&(ma|Ja))===0)){for(var r=d,l=!1;r.parent!==null;){r=r.parent;var o=r.f;if((o&(el|us))!==0){if((o&Na)===0){l=!0;break}r.f^=Na}}l||n.push(r)}return Ba(this,As,[]),n},uu=function(){var r;for(var n=this;n!==null;)n=ot(r=n,En,Xc).call(r)},Xc=function(){var K,Y,F,fe;if(Tr=di=this,se(this,Is).length>0){for(const ie of se(this,Is)){var n=se(this,hs).get(ie)??0;n<=1?se(this,hs).delete(ie):se(this,hs).set(ie,n-1)}se(this,Is).length=0}if(qt==null||qt.derived_cache.clear(),this.started=!0,Xi=this.id,se(this,Ms).size>0){for(const[ie,D]of se(this,Ms))ot(this,En,_u).call(this,ie,D);se(this,Ms).clear()}this.activate();for(var r=fo=[],l=[],o=yi=[];se(this,As).length>0;){Wu++>1e3&&(ot(this,En,oo).call(this),Q_());for(const ie of ot(this,En,zc).call(this))try{ot(this,En,Wc).call(this,ie,r,l)}catch(D){throw pu(ie,!0),ot(this,En,iu).call(this)||this.discard(),D}if(se(this,As).length>0){for(const ie of l)se(this,As).push(ie);for(const ie of r)se(this,As).push(ie);l.length=0,r.length=0}}if(Tr=null,o.length>0){var d=Ii.ensure();for(const ie of o)(ie.f&Na)===0&&d.schedule(ie,Ja)}if(fo=null,yi=null,this.merge_requests.size>0){const ie=Array.from(this.merge_requests,G_).filter(D=>D!==this&&D.linked&&!D.is_fork).sort((D,pe)=>D.id-pe.id);if(this.merge_requests.clear(),ie.length>0){ot(this,En,El).call(this,l),ot(this,En,El).call(this,r);for(var p=this,v=ie.length;v--;){var g=ie[v];g!==p&&(ot(K=g,En,cu).call(K,p),p=g)}return p}}if(ot(this,En,iu).call(this)){ot(this,En,El).call(this,l),ot(this,En,El).call(this,r);for(const ie of se(this,cl))pu(ie);return o.length>0?Tr:null}const k=ot(this,En,Jc).call(this);if(k)return ot(this,En,El).call(this,l),ot(this,En,El).call(this,r),ot(Y=k,En,cu).call(Y,this),k;ot(this,En,fu).call(this,!0),ot(this,En,du).call(this,se(this,xo));var b=_i,T=ul;try{_i=!0;var q=Ju(l);Ju(r,q)}finally{_i=b,ul=T}(F=se(this,$l))==null||F.resolve();var j=Tr;if(se(this,hs).size===0&&(se(this,As).length===0||j!==null)&&ot(this,En,oo).call(this),j!==null&&qt!==null)for(const[ie,D]of qt.reverted_values)((fe=j.previous.get(ie))==null?void 0:fe.wv)!==D.wv&&qt.reverted_values.delete(ie);return j},z_=function(n){},Wc=function(n,r,l){n.f^=Na;for(var o=n.first;o!==null;){var d=o.f,p=(d&(us|el))!==0,v=p&&(d&Na)!==0,g=v||(d&(Ya|Ti))!==0||ot(this,En,ki).call(this,o);if(!g&&o.fn!==null){p?o.f^=Na:(d&Nl)!==0?r.push(o):qu(o)&&wo(o);var k=o.first;if(k!==null){o=k;continue}}for(;o!==null;){var b=o.next;if(b!==null){o=b;break}o=o.parent}}},Jc=function(){for(var n=this.prev;n!==null;n=n.prev)if(!n.is_fork&&ot(this,En,Qc).call(this,n))return n;return null},Qc=function(n){for(const r of this.current.keys())if(n.current.has(r))return!0;return!1},cu=function(n){var l,o,d;for(const p of n.merge_requests)this.merge_requests.add(p);n.merge_requests.clear();for(const[p,v]of n.current){if(!this.previous.has(p)){const g=n.previous.get(p);g&&this.previous.set(p,g)}this.current.set(p,v)}for(const[p,v]of n.async_deriveds){const g=this.async_deriveds.get(p);g&&g!==v&&v.promise.then(g.resolve,g.reject),this.async_deriveds.set(p,v)}for(const[p,v]of n.records??[])(p.f&ys)===0&&((l=this.records)==null||l.get(p),(this.records??(this.records=new Map)).set(p,v),(o=n.records)==null||o.delete(p));if(n.async_deriveds.clear(),se(n,hs).size>0){for(const[p,v]of se(n,hs))se(this,hs).set(p,(se(this,hs).get(p)??0)+v);se(n,hs).clear()}if(se(n,Is).length>0){for(const p of se(n,Is))se(this,Is).push(p);se(n,Is).length=0}if(se(n,Ms).size>0){for(const[p,v]of se(n,Ms))ot(this,En,lo).call(this,p,v);se(n,Ms).clear()}const r=()=>n.discard();this.oncommit(r),this.ondiscard(r),n.merged=this,ot(d=n,En,oo).call(d)},lo=function(n,r){(r===ma||se(this,Ms).get(n)!==ma)&&se(this,Ms).set(n,r)},El=function(n){for(var r=0;r<n.length;r+=1){var l=n[r],o=l.f&(ma|Ja);o!==0&&(ot(this,En,lo).call(this,l,l.dv===null?Ja:o),gs(l,Na))}},X_=function(){},du=function(n){Ql(()=>{for(const[l,o]of n){if(o===null){l(this);continue}var r=Ai();for(const[d,p]of o)r.reverted_values.has(d)&&r.reverted_values.set(d,p);try{l(this)}finally{qt=r.parent}}}),n.clear()},_u=function(n,r){(n.f&ma)===0&&gs(n,r),se(this,As).push(n)},fu=function(n=!1){var o,d;var r=this.records;if(r!==null){this.records=null;for(const[p,v]of r)if((p.f&(It|Ma))===0){var l=(p.f&pl)!==0&&rc(v)&&!rc(p);if(n&&!l&&(xd(p,v),(p.f&pl)!==0))for(let g=ml;g!==null;g=g.next)g!==this&&!((o=g.records)!=null&&o.has(p))&&((d=g.async_deriveds.get(p))==null||d.reject(Xu));Df(p)}}},W_=function(){},oo=function(){if(this.linked){var n=this.prev,r=this.next;n===null?ml=r:n.next=r,r===null?Dl=n:r.prev=n,this.linked=!1,ot(this,En,fu).call(this)}};let yl=Ii,J_=null;function Q_(){try{P_()}catch(a){Bi(a,ou)}}var _i=!1,ul=null;let ls=null,vs=null;function Z_(a){if((a.f&(Nl|nl))!==Nl)return!1;for(var n=a.b;n!==null;n=n.parent)if(n.is_pending)return n.defer_effect(a),!0;return!1}function Ju(a,n=null){var r=a.length;if(r===0)return n;for(var l=0;l<r;){var o=a[l++];if((o.f&(Ma|Ya))===0&&!(Tr!=null&&Tr.is_skipped(o))&&!Z_(o)&&qu(o)){ls=new Set;var d=yo;if(wo(o),o.edges===null&&o.first===null&&o.nodes===null&&o.teardown===null&&o.ac===null&&dd(o),(ls==null?void 0:ls.size)>0){var p=qt;n!==null&&Ai(n);var v=vs;vs=new Map(n);try{for(const k of ls){if((k.f&(Ma|Ya))!==0||Tr!=null&&Tr.is_skipped(k))continue;const b=[k];let T=k.parent;for(;T!==null;)ls.has(T)&&(ls.delete(T),b.push(T)),T=T.parent;for(let q=b.length-1;q>=0;q--){const j=b[q];(j.f&(Ma|Ya))!==0||Tr!=null&&Tr.is_skipped(j)||wo(j)}}}finally{vs=v,ls==null||ls.clear(),qt=p}}if(yo!==d&&Tr!==null&&ul!==null)for(const k of ul){var g=Tr.current.get(k);g!==void 0&&g.wv>d&&(n??(n=new Map)).set(k,g)}}ul==null||ul.clear()}return ls=null,n}function ef(a,n){for(var r=a.next;r!==null&&(r.is_fork||!r.current.has(n));)r=r.next;return r}function nf(a,n){Iu(),a.v=n.v,a.wv=n.wv,a.f=n.e?a.f|cs:a.f&~cs,(a.f&It)!==0&&(a.f|=ks,Zo(a))}function pu(a,n=!1){if(!(!n&&(a.f&us)!==0&&(a.f&Na)!==0)){gs(a,Na);for(var r=a.first;r!==null;)pu(r,n),r=r.next}}function Ri(a,n){var r={f:0,v:a,reactions:null,equals:qc,rv:0,wv:0};return r}function de(a,n){const r=Ri(a);return hd(r),r}function tf(a,n=!1,r=!0){const l=Ri(a);return n||(l.equals=Uc),l}function wi(a){Pt!==null&&(!Cs||(Pt.f&Ti)!==0)&&Yc()&&(Pt.f&(It|ys|pl|Ti))!==0&&(Bs===null||!Bs.has(a))&&q_()}function f(a,n,r=!1){return wi(a),ll(a,n,r)}function ll(a,n,r=!1){let l=r?Ir(n):n;return mu(a,l,yi)}function mu(a,n,r=null){var l=a.equals(n)&&(a.f&cs)===0,o=_t==null?void 0:_t.get(a);if(!l||o!==void 0&&(o.e||!a.equals.call(o,n))){var d=yl.ensure();(a.f&(It|ma|ks))===(It|ma)&&qi(a),d.capture(a,n,l,!1,r),er!==null&&(er.f&Na)!==0&&(er.f&(us|el))===0&&(ms===null?Rf([a]):ms.push(a))}else Gs&&Kc(a);return n}function Qu(a){ll(a,a.v+1)}function Wi(a){return((_t==null?void 0:_t.get(a))??a).v}function Zu(a){var n=Gs&&a.wv<=$i?qt==null?void 0:qt.reverted_values.get(a):void 0;return(n??(_t==null?void 0:_t.get(a))??a).v}function Ir(a){if(typeof a!="object"||a===null||_o in a||Pc in a)return a;const n=Oc(a);if(n!==s_&&n!==l_)return a;var r=new Map,l=Lc(a),o=de(0),d=Ol,p=g=>{if(Ol===d)return g();var k=Pt,b=Ol;Ys(null),tc(d);var T=g();return Ys(k),tc(b),T};l&&r.set("length",de(a.length));var v=(g,k)=>p(()=>{var b=k!=null&&k.writable?k.value:$a,T=de(b);try{T.v=Ir(b)}catch{}return T});return new Proxy(a,{defineProperty(g,k,b){(!("value"in b)||b.configurable===!1||b.enumerable===!1||b.writable===!1)&&F_(),wi(o);var T=r.get(k);return T===void 0?p(()=>{var q=de(b.value);return r.set(k,q),q}):ll(T,b.value,!0),!0},deleteProperty(g,k){wi(o);var b=r.get(k);return b===void 0&&k in g&&(b=v(k,il(g,k)),r.set(k,b)),b!==void 0&&(ll(b,$a),Qu(o)),!0},get(g,k,b){var K;if(k===_o)return a;var T=r.get(k),q=k in g;if(T===void 0&&(!q||(K=il(g,k))!=null&&K.writable)&&(T=p(()=>{var Y=Ir(q?g[k]:$a),F=de(Y);return F}),r.set(k,T)),T!==void 0){var j=e(T);return j===$a?void 0:j}return Reflect.get(g,k,b)},getOwnPropertyDescriptor(g,k){var j;(j=this.has)==null||j.call(this,g,k);var b=Reflect.getOwnPropertyDescriptor(g,k),T=r.get(k);if(T!==void 0){var q=e(T);if(q===$a)return;if(b&&"value"in b)b.value=q;else return{enumerable:!0,configurable:!0,value:q,writable:!0}}return b},has(g,k){var j;if(k===_o)return!0;var b=r.get(k),T=b===void 0&&Reflect.has(g,k);if(b!==void 0||(er!==null||Pt!==null)&&(!T||(j=il(g,k))!=null&&j.writable)){b===void 0&&(b=p(()=>{var K=T?Ir(g[k]):$a,Y=de(K);return Y}),r.set(k,b));var q=e(b);return q!==$a}return T},set(g,k,b,T){wi(o);var q=r.get(k),j=k in g;if(l&&k==="length")for(var K=b;K<Wi(q);K+=1){var Y=r.get(K+"");Y===void 0&&K in g&&(Y=v(K+"",il(g,K)),r.set(K+"",Y)),Y!==void 0&&ll(Y,$a)}var F=il(g,k);if(q===void 0)(!j||F!=null&&F.writable)&&(q=v(k,F),ll(q,Ir(b)),r.set(k,q));else{j=Wi(q)!==$a;var fe=p(()=>Ir(b));ll(q,fe)}if(F!=null&&F.set&&F.set.call(T,b),!j){if(l&&typeof k=="string"){var ie=r.get("length"),D=Number(k);Number.isInteger(D)&&D>=Wi(ie)&&ll(ie,D+1)}Qu(o)}return!0},ownKeys(g){e(o);var k=Reflect.ownKeys(g).filter(q=>{var j=r.get(q);return j===void 0||Zu(j)!==$a});for(var[b,T]of r)Zu(T)!==$a&&!(b in g)&&k.push(b);return k},setPrototypeOf(){D_()}})}var ec,Zc=$c,ed=$c;function rf(){if(ec===void 0){ec=window;var a=Element.prototype,n=Node.prototype,r=Text.prototype;Zc=il(n,"firstChild").get,ed=il(n,"nextSibling").get,zu(a)&&(a[au]=void 0,a[bi]=null,a[su]=void 0,a.__e=void 0),zu(r)&&(r[so]=void 0)}}function af(a){return document.createTextNode(a)}function zl(){return document.createTextNode("")}function Us(a){return Zc.call(a)}function ei(a){return ed.call(a)}function y(a,n){return Us(a)}function yn(a,n=!1){{var r=Us(a);return uf(r)&&ld(r)===""?ei(r):r}}function ee(a,n=!1){return Us(a)}function h(a,n=1,r=!1){let l=a;for(;n--;)l=ei(l);return l}function sf(a){a.textContent=""}function nd(){if(vs===null)return!1;var a=er.f;return(a&nl)!==0}function lf(a,n,r){return r?document.createElement(a,{is:r}):document.createElement(a)}function bo(){return document.createDocumentFragment()}function of(a=""){return document.createComment(a)}function td(a,n,r=""){if(n.startsWith("xlink:")){a.setAttributeNS("http://www.w3.org/1999/xlink",n,r);return}return a.setAttribute(n,r)}function uf(a){return a instanceof Comment}function rd(a){return a.nodeName}function Cu(a){return a.lastChild}function ad(a){return a.parentNode}function tl(a,n){return a.appendChild(n)}function Ui(a,n){a.before(n)}function sd(a){a.remove()}function cf(a,n){return a.removeChild(n)}function df(a,n){a.nodeValue=n}function ld(a){return a.nodeValue}function _f(a,n){return a.getAttribute(n)}function Ou(a,n){a.removeAttribute(n)}function ff(a,n){a.innerHTML=n}function od(a,n){return document.importNode(a,n)}function pf(a,n,r,l){a.addEventListener(n,r,l)}function mf(a,n,r,l){a.removeEventListener(n,r,l)}function hf(a,n,r,l){a.style.setProperty(n,r,l)}function vf(a,n){a.style.removeProperty(n)}function gf(a,n){a.style.cssText=n}function bf(a,n,r){a.classList.toggle(n,r)}function yf(a){var n=er;if(n===null)return a;if((n.f&nl)===0&&(n.f&Nl)===0)throw a;Bi(a,n)}function Bi(a,n){if(a===Dc)throw a;if(!(n!==null&&(n.f&Ma)!==0)){for(;n!==null;){if((n.f&Nc)!==0&&(n.f&(Ma|mo))===0){if((n.f&nl)===0)throw a;try{n.b.error(a);return}catch(r){a=r}}n=n.parent}throw a}}function kf(a){er===null&&(Pt===null&&N_(),O_()),Gs&&C_()}function wf(a,n){var r=n.last;r===null?n.last=n.first=a:(r.next=a,a.prev=r,n.last=a)}function wl(a,n){var r=er;r!==null&&(r.f&Ya)!==0&&(a|=Ya);var l={ctx:Ia,deps:null,dv:null,edges:null,nodes:null,f:a|ma|Ea,first:null,fn:n,last:null,next:null,parent:r,b:r&&r.b,prev:null,teardown:null,wv:0,ac:null,r:Gc},o=l;if((a&Nl)!==0)fo!==null?fo.push(l):yl.ensure().schedule(l,ma);else if(n!==null){try{wo(l)}catch(p){throw Os(l),p}o.edges===null&&o.teardown===null&&o.nodes===null&&o.first===o.last&&(o.f&Qo)===0&&(o=o.first,(a&ys)!==0&&(a&bl)!==0&&o!==null&&(o.f|=bl))}if(o!==null&&(o.parent=r,r!==null&&wf(o,r),Pt!==null&&(Pt.f&It)!==0&&(a&el)===0)){var d=Pt;(d.effects??(d.effects=[])).push(o)}return l}function xf(){return Pt!==null&&!Cs}function Sf(a){const n=wl(Mu,null);return gs(n,Na),n.teardown=a,n}function cr(a){kf();var n=er.f,r=!Pt&&(n&us)!==0&&Ia!==null&&!Ia.i;if(r){var l=Ia;(l.e??(l.e=[])).push(a)}else return id(a)}function id(a){return wl(Nl|__,a)}function Tf(a){yl.ensure();const n=wl(el|Qo,a);return(r={})=>new Promise(l=>{r.outro?Xl(n,()=>{Os(n),l(void 0)}):(Os(n),l(void 0))})}function ud(a){return wl(Nl,a)}function Ef(a,n=0){return wl(Mu|n,a)}function V(a,n=[],r=[],l=[]){Y_(l,n,r,o=>{wl(Mu,()=>{a(...o.map(e))})})}function ni(a,n=0){var r=wl(ys|n,a);return r}function hl(a){return wl(us|Qo,a)}function cd(a){var n=a.teardown;if(n!==null){const r=Gs,l=$i,o=qt,d=Pt;nc(!0),Ys(null);try{n.call(null)}catch(p){Bi(p,a.parent)}finally{nc(r,l),lu(o),Ys(d)}}}function Nu(a,n=!1){var r=a.first;for(a.first=a.last=null;r!==null;){var l=r.next;(r.f&el)!==0?r.parent=null:Os(r,n),r=l}}function Mf(a){for(var n=a.first;n!==null;){var r=n.next;(n.f&us)===0&&Os(n),n=r}}function Os(a,n=!0){var r=!1;try{(n||(a.f&d_)!==0)&&a.nodes!==null&&a.nodes.end!==null&&(Af(a.nodes.start,a.nodes.end),r=!0),a.f|=mo,Nu(a,n&&!r),Uu(a);var l=a.nodes&&a.nodes.t;if(l!==null)for(const d of l)d.stop();cd(a)}finally{}a.f^=mo,a.f|=Ma;var o=a.parent;o!==null&&o.first!==null&&dd(a),a.next=a.prev=a.teardown=a.ctx=a.deps=a.dv=a.edges=a.fn=a.nodes=a.ac=a.b=a.r=null}function Af(a,n){for(;a!==null;){var r=a===n?null:ei(a);sd(a),a=r}}function dd(a){var n=a.parent,r=a.prev,l=a.next;r!==null&&(r.next=l),l!==null&&(l.prev=r),n!==null&&(n.first===a&&(n.first=l),n.last===a&&(n.last=r))}function Xl(a,n,r=!0){var l=[];a.f|=Au,_d(a,l,!0);var o=()=>{r&&Os(a),n&&n()},d=l.length;if(d>0){var p=qt,v=()=>{if(!--d){var k=qt;try{p&&(p.derived_cache.clear(),lu(p)),o()}finally{p&&lu(k)}}};for(var g of l)g.out(v)}else o()}function _d(a,n,r){if((a.f&Ya)===0){a.f^=Ya;var l=a.nodes&&a.nodes.t;if(l!==null)for(const v of l)(v.is_global||r)&&n.push(v);for(var o=a.first;o!==null;){var d=o.next;if((o.f&el)===0){var p=(o.f&bl)!==0||(o.f&us)!==0&&(a.f&ys)!==0;_d(o,n,p?r:!1)}o=d}}}function Li(a){a.f&=~Au,fd(a,!0)}function fd(a,n){if((a.f&Au)===0&&(a.f&Ya)!==0){a.f^=Ya;var r=jc;((a.f&Na)===0||r)&&yl.ensure().schedule(a,Ja);for(var l=a.first;l!==null;){var o=l.next,d=(l.f&bl)!==0||(l.f&us)!==0;fd(l,d?n:!1),l=o}var p=a.nodes&&a.nodes.t;if(p!==null)for(const v of p)(v.is_global||n)&&v.in()}}function pd(a,n){if(a.nodes)try{for(var r=a.nodes.start,l=a.nodes.end;r!==null;){var o=r===l?null:ei(r);tl(n,r),r=o}}finally{}}function Pu(a){var n=Pt,r=er;Ys(null),kl(null);try{return a()}finally{Ys(n),kl(r)}}let Gs=!1,$i=0;function nc(a,n=yo){Gs=a,$i=n}let md={v:void 0,wv:0,e:!1,assigned:!1},Pt=null,Cs=!1;function Ys(a){Pt=a}let er=null;function kl(a){er=a}let Bs=null;function hd(a){Pt!==null&&((Pt.f&Kl)!==0||(Pt.f&It)!==0)&&(Bs??(Bs=new Set)).add(a)}let Gr=null,is=0,vl=null,ms=null;function Rf(a){ms=a}let yo=1,Ml=0,Ol=Ml;function tc(a){Ol=a}let $s=0,Pa=null,ko=0;function Iu(){$s!==0&&(Pa==null||Pa.clear(),ko++)}function Lf(){$s=0,Pa=null}function Cf(a){if(Pa!==null){var n=Pa.get(a);if(n&&n.entry.wv===n.wv)return n.entry}}function Of(a,n,r){Pa!==null&&r===ko&&Pa.set(a,{entry:n,wv:n.wv})}function Fu(a=!1){return a||Iu(),++yo}function vd(a){return _t===null?(go(a),a.wv):(a.f&It)!==0?Mi(a).wv:(_t.get(a)??a).wv}function Ci(a,n){if(a!==null){$s!==0&&_t!==null&&($s+=n.length,$s>1e5&&(Pa??(Pa=new Map)));for(var r=0;r<n.length;r++)if(vd(a[r])!==n[r])return!1}return!0}function Du(a,n,r=null){if(a!==null)for(var l=0;l<a.length;l++){var o=a[l];if((o.f&It)===0){if(vd(o)>n)return!0;continue}var d=o;if(_t===null?go(o):d=Mi(o),d.wv>n){var p=d===o?(o.f&ks)!==0:!("dv"in d);if(p)return!0;if(r===null)r=new Set;else if(r.has(d))continue;if(Du(d.deps,n,r))return!0;r.add(d)}}return!1}function gd(a){return(a.f&(ys|pl))!==0&&(va==null?void 0:va.get_record(a))||a}function qu(a){var n=a.f;if((n&(ma|Ja))===0)return!1;if((n&ks)!==0){if(Du(a.deps,a.wv))return!0}else{if((n&ma)!==0)return!0;var r=gd(a),l=r.deps,o=r.dv;if(o===null)return!0;if(_t===null){var d=$s!==0,p=ko;if(d&&($s+=o.length,$s>1e5&&(Pa??(Pa=new Map),(n&Ea)===0&&Pa.get(a)===null)))return!1;for(var v=0,g=o.length;v<g;v++){var k=l[v];if(go(k),k.wv!==o[v])return!0}d&&(n&(Ea|It))===It&&p===ko&&(Pa==null||Pa.set(a,null))}else if(!Ci(l,o))return!0}return(n&Ea)!==0&&gs(a,Na),!1}function bd(a,n,r){var l=a.reactions;if(l!==null&&!(Bs!==null&&Bs.has(a)))for(var o=0;o<l.length;o++){var d=l[o];if((d.f&It)!==0){var p=d;if(r??(r=new Set),r.has(p))continue;r.add(p),bd(p,n,r)}else if(n===d){var v=Tr;v.schedule(n,r===void 0?ma:Ja)}}}let ol=null;function rc({deps:a,dv:n}){return n===null||n.some((r,l)=>a[l].wv!==r)}function Nf(a){return(a&pl)===0&&(a&(ys|nl))!==(ys|nl)?!1:va!==null&&va===Tr}function yd(a){var n=Gr,r=is,l=vl,o=ms,d=Pt,p=Bs,v=Ia,g=Cs,k=Ol,b=a.f;Gr=null,is=0,vl=null,ms=null,Pt=(b&(us|el))===0?a:null,Bs=null,Ei(a.ctx),Cs=!1,Ol=++Ml;var T=ol;ol=null;try{a.f|=Kl;var q=a.fn,j=q();if(a.f|=nl,ac(a,b,j,!1),Yc()&&ms!==null&&!Cs&&(Gr!==null||is>0)&&(a.f&(It|Ja|ma))===0)for(var K=0;K<ms.length;K++)bd(ms[K],a);if(d!==null&&d!==a){if(Ml++,d.deps!==null)for(let F=0;F<r;F+=1)d.deps[F].rv=Ml;if(n!==null)for(const F of n)F.rv=Ml;ms!==null&&(o===null?o=ms:o.push(...ms))}return j}catch(F){var Y=F;try{Y=yf(F)}finally{ac(a,b,Y,Y===F)}return Y}finally{ol==null||ol.signal,a.f^=Kl,Gr=n,is=r,vl=l,ms=o,Pt=d,Bs=p,Ei(v),Cs=g,Ol=k,ol=T}}function ac(a,n,r,l){var o=a.deps,d=is+(Gr===null?0:Gr.length),p=a.dv;if((a.f&Ma)===0){if((n&It)!==0&&Gs){for(var v=0,g=0;g<d;g++){var k=g<is?o[g]:Gr[g-is];v=Math.max(v,Ad(k))}md={v:r,wv:v,e:l,assigned:(n&ks)!==0};return}if((n&It)!==0&&_t===null&&ml!==null&&ml.next!==null&&wd(a,n),Gr===null&&_t===null&&p!==null&&d===(o==null?void 0:o.length)&&a.edges===o&&(n&(ys|pl))===0){for(var b=0;b<d;b++)p[b]=o[b].wv;p.length!==d&&(p.length=d),(n&It)!==0&&kd(a,r,l);return}Pf(a,n,d,r,l)}}function kd(a,n,r){var l=a.f&~ks;(r||(l&cs)!==0||!a.equals(n))&&(a.v=n,a.wv=Fu(!0),l=r?l|cs:l&~cs),a.f=l,Zo(a)}function Pf(a,n,r,l,o){var D,pe,ke;var d=Nf(n);if(_t!==null&&(n&It)!==0){var p=_t.get(a);p!==void 0&&p.wv!==a.wv&&(d=!0)}var v=a.deps,g=v;(Gr!==null||is!==(v==null?void 0:v.length))&&(g=is===0?Gr:v.slice(0,is).concat(Gr??[]));for(var k=!d&&_t===null&&a.dv!==null?a.dv:[],b=0;b<r;b++){var T=g[b];k[b]=If(T),_t!==null&&(n&It)!==0&&(k[b]!==T.wv||(T.f&(It|Na))===It)&&(d=!0)}k.length!==r&&(k.length=r),!d&&_t!==null&&(n&It)!==0&&wd(a,n);var q=d||Sd(a),j=xf()&&(a.f&Ea)!==0,K=a.edges;if(d&&K!==null){if(Gr!==null){a.edges=K=K.slice();for(T of Gr)Jl.call(K,T)||(K.push(T),j&&(T.reactions??(T.reactions=[])).push(a))}}else if(!q&&K===v){if(K!==null)for(b=is;b<K.length;b++)Oi(a,K[b]);if(j&&Gr!==null)for(T of Gr)(T.reactions??(T.reactions=[])).push(a);a.edges=g}else{var Y=new Set(g);if(q)for(var F=ml;F!==null;F=F.next)for(T of((pe=(D=F.records)==null?void 0:D.get(a))==null?void 0:pe.deps)??[])Y.add(T);var fe=q?Array.from(Y):g;for(T of K??[])Y.delete(T)||Oi(a,T);if(j)for(T of Y)(T.reactions??(T.reactions=[])).push(a);a.edges=fe}if(d){var ie=va;(ie.records??(ie.records=new Map)).set(a,(n&It)!==0?{deps:g,dv:k,v:l,e:o,wv:Ff(a,ie,l,o),ac:ol}:{deps:g,dv:k,ac:ol})}else a.deps=g,a.dv=k,(n&It)!==0&&(kd(a,l,o),(ke=va==null?void 0:va.records)==null||ke.delete(a))}function wd(a,n){var d;var r=a.dv;if(!(r===null||r.length===0||(n&ks)!==0))for(var l,o=ml;o!==null;o=o.next)o!==va&&!((d=o.records)!=null&&d.has(a))&&(l??(l={deps:a.deps,dv:r.slice(),v:a.v,wv:a.wv,e:(n&cs)!==0}),(o.records??(o.records=new Map)).set(a,l))}function If(a){if(_t===null)return a.wv;if((a.f&It)!==0){var n=os,r=n.get(a);return r!==void 0?r.wv:(vl==null?void 0:vl.get(a))??-1}return(_t.get(a)??a).wv}function Ff(a,n,r,l){if(!l){var o=n.get_record(a);if(o!==void 0&&!o.e&&a.equals.call(o,r))return o.wv;if((a.f&cs)===0&&a.equals(r))return a.wv}return Fu(!0)}function xd(a,n){if(a.deps=n.deps,a.dv=(a.f&It)!==0?n.dv.slice():n.dv,(a.f&It)!==0){var r=a;r.v=n.v,r.wv=n.wv,r.f=(n.e?r.f|cs:r.f&~cs)&~ks,Zo(r)}a.ac=n.ac??null,n.ac=null}function Sd(a){var r;for(var n=ml;n!==null;n=n.next)if((r=n.records)!=null&&r.has(a))return!0;return!1}function Df(a){var n=a.edges,r=a.deps;if(!(n===r||Sd(a))){for(var l of n)(r===null||!Jl.call(r,l))&&Oi(a,l);a.edges=r}}function Td(a,n){var r=a.reactions??(a.reactions=[]);Jl.call(r,n)||r.push(n)}function Oi(a,n){let r=n.reactions;if(r!==null){var l=r_.call(r,a);if(l!==-1){var o=r.length-1;o===0?r=n.reactions=null:(r[l]=r[o],r.pop())}}if(r===null&&(n.f&It)!==0&&(Gr===null||!Jl.call(Gr,n))){var d=n;(d.f&Ea)!==0&&(d.f^=Ea,os==null||os.delete(d)),d.v!==$a&&Zo(d),H_(d),Uu(d)}}function Uu(a){var n=a.edges;if(n!==null)for(var r=0;r<n.length;r++)Oi(a,n[r])}function wo(a){var n=a.f;if((n&Ma)===0){gs(a,Na);var r=er;er=a;try{(n&(ys|c_))!==0?Mf(a):Nu(a),cd(a);var l=yd(a);a.teardown=typeof l=="function"?l:null,a.wv=yo;var o;Rc&&B_&&(a.f&ma)!==0&&a.edges}finally{er=r}}}function e(a){var n=a.f,r=(n&It)!==0,l=!1,o=null;if(Pt!==null&&!Cs){var d=er!==null&&(er.f&Ma)!==0;if(!d&&(Bs===null||!Bs.has(a))){l=r&&(a.f&Ea)===0&&(Pt.f&Ea)!==0;var p=Pt.deps;if((Pt.f&Kl)!==0)a.rv<Ml&&(a.rv=Ml,Gr===null&&p!==null&&p[is]===a?is++:Gr===null?Gr=[a]:Gr.push(a));else{o=Pt;var v=Pt.edges;(v===null||!Jl.call(v,a))&&(Pt.edges=v===null?[a]:[...v,a]),Td(a,Pt)}}}if(Gs){var g=Md(a);if(g!==void 0){if(g.e)throw g.v;return g.v}}var k;if(r){var b=a,T=(b.f&nl)===0;if(l&&(b.f|=Ea),(n&Ea)===0&&!T&&$s===0){$s=1;try{_t===null?go(b):k=Mi(b)}finally{Lf()}}else _t===null?go(b):k=Mi(b);if(k!==void 0&&(b.f&Ea)===0&&Pt!==null&&!Cs&&(Pt.f&Kl)!==0){var q=(vl??(vl=new Map)).get(b);vl.set(b,q===void 0||q===k.wv?k.wv:-1)}l&&!T&&(Hc(b),Ed(b))}else _t!==null&&(k=_t.get(a));if(o!==null&&qf(o,a,k===void 0?a.wv:k.wv),k!==void 0&&k!==a){if(k.e)throw k.v;return k.v}if((a.f&cs)!==0)throw a.v;return a.v}function qf(a,n,r){var l=gd(a),o=l.deps;l.dv!==null&&(o===null||!Jl.call(o,n))&&(l.deps=o===null?[n]:[...o,n],l.dv.push(r))}function Ed(a){if(a.f|=Ea,a.edges!==null)for(const n of a.edges)Td(n,a),(n.f&It)!==0&&(n.f&Ea)===0&&(Hc(n),Ed(n))}function Md(a){var n=a.wv>$i||qt==null?void 0:qt.reverted_values.get(a);if((a.f&It)===0)return n;var r=a,l=(qt??Ai()).derived_cache,o=l.get(r);if(o!==void 0)return o;var d=n??(_t==null?void 0:_t.get(r)),p=d===void 0?(r.f&ks)!==0:d.assigned,v=d===void 0&&!p?r.dv:null,g=r.deps??[],k=p||v!==null,b=(v==null?void 0:v.length)??g.length;d??(d={v:r.v,wv:r.wv,e:(r.f&cs)!==0,assigned:(r.f&ks)!==0});for(var T=0;k&&T<b;T++){var q=Ad(g[T]);k=v===null?q<=d.wv:q===v[T]}return k?o=d:(qi(r),o=md,d.wv<o.wv&&!d.e&&!o.e&&r.equals.call(d,o.v)&&(o.wv=d.wv)),l.set(r,o),o}function Ad(a){return(Md(a)??(_t==null?void 0:_t.get(a))??a).wv}function Ql(a){var n=Cs;try{return Cs=!0,a()}finally{Cs=n}}const Uf=["touchstart","touchmove"];function Bf(a){return Uf.includes(a)}const Al=Symbol("events"),xi=Symbol("propagation stopped at"),Rd=new Set,hu=new Set;function $f(a,n,r,l={}){function o(...d){var p=d[0];if(l.capture||vu.call(n,p),l.capture||p[xi]!==n)return Pu(()=>r==null?void 0:r.call(this,p))}return pf(n,a,o,l),o}function kt(a,n,r,l,o){var d={capture:l,passive:o},p=$f(a,n,r,d);(n===document.body||n===window||n===document||n instanceof HTMLMediaElement)&&Sf(()=>{mf(n,a,p,d)})}function P(a,n,r){(n[Al]??(n[Al]={}))[a]=r}function Za(a){for(var n=0;n<a.length;n++)Rd.add(a[n]);for(var r of hu)r(a)}const fi=new Map;function jf(a){var n=new Set,r=l=>{for(var o=0;o<l.length;o++){var d=l[o];if(!n.has(d)){n.add(d);var p=Bf(d);for(const k of[a,document]){var v=fi.get(k);v===void 0&&(v=new Map,fi.set(k,v));var g=v.get(d);g===void 0?(k.addEventListener(d,vu,{passive:p}),v.set(d,1)):v.set(d,g+1)}}}};return r(Di(Rd)),hu.add(r),()=>{for(var l of n)for(const p of[a,document]){var o=fi.get(p),d=o.get(l);--d==0?(p.removeEventListener(l,vu),o.delete(l),o.size===0&&fi.delete(p)):o.set(l,d)}hu.delete(r)}}let Ji=null,Qi=!1;function vu(a){var F,fe;var n=this,r=a.cancelBubble;if(!(r&&a[xi]===n)){r||delete a[xi];var l=n.ownerDocument,o=a.type,d=((F=a.composedPath)==null?void 0:F.call(a))||[],p=d[0]||a.target;Ji=a,Qi||(Qi=!0,setTimeout(()=>{Qi=!1,Ji=null}));var v=0,g=Ji===a&&a[Al];if(g){var k=d.indexOf(g);if(k!==-1&&(n===document||n===window)){a[Al]=n;return}var b=d.indexOf(n);if(b===-1)return;k<=b&&(v=k)}if(p=d[v]||a.target,p!==n){Cc(a,"currentTarget",{configurable:!0,get(){return p||l}});var T=Pt,q=er;Ys(null),kl(null);try{for(var j,K=[];p!==null&&p!==n;){try{var Y=(fe=p[Al])==null?void 0:fe[o];Y!=null&&(!p.disabled||a.target===p)&&Y.call(p,a)}catch(ie){j?K.push(ie):j=ie}if(a.cancelBubble){r||(a[xi]=n);break}v++,p=v<d.length?d[v]:null}if(j){for(let ie of K)queueMicrotask(()=>{throw ie});throw j}}finally{p=null,a[Al]=n,delete a.currentTarget,Ys(T),kl(q)}}}}var Mc;const Zi=((Mc=globalThis==null?void 0:globalThis.window)==null?void 0:Mc.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:a=>a});function Yf(a){return(Zi==null?void 0:Zi.createHTML(a))??a}function Ld(a){var n=lf("template");return ff(n,Yf(a.replaceAll("<!>","<!---->"))),n.content}function Wl(a,n){var r=er;r.nodes===null&&(r.nodes={start:a,end:n,a:null,t:null})}function O(a,n){var r=(n&Fc)!==0,l,o=!a.startsWith("<!>");return()=>{l===void 0&&(l=Ld(o?a:"<!>"+a),r||(l=Us(l)));var d=od(l,!0);if(r){var p=Us(d),v=Cu(d);Wl(p,v)}else Wl(d,d);return d}}function Gf(a,n,r="svg"){var l=!a.startsWith("<!>"),o=(n&Fc)!==0,d=`<${r}>${l?a:"<!>"+a}</${r}>`,p;return()=>{if(!p){var v=Ld(d),g=Us(v);if(o)for(p=bo();Us(g);)tl(p,Us(g));else p=Us(g)}var k=od(p,!0);if(o){var b=Us(k),T=Cu(k);Wl(b,T)}else Wl(k,k);return k}}function ti(a,n){return Gf(a,n,"svg")}function po(a=""){{var n=af(a+"");return Wl(n,n),n}}function Er(){var a=bo(),n=of(""),r=zl();return tl(a,n),tl(a,r),Wl(n,r),a}function S(a,n){a!==null&&Ui(a,n)}var Vf=bl|Qo,_l,Tu,fl,jl,Fs,Yl,Gl,Ll,Vl,Eu,Hl,Fa,Kf,zf,Cd,gu,Xf,bu,Od,Wf;class Hf{constructor(n,r,l,o){bn(this,Fa);pn(this,"parent");pn(this,"is_pending",!1);pn(this,"transform_error");bn(this,_l);bn(this,Tu,null);bn(this,fl);bn(this,jl);bn(this,Fs);bn(this,Yl,null);bn(this,Gl,null);bn(this,Ll,null);bn(this,Vl,null);pn(this,"local_pending_count",0);bn(this,Eu,!1);bn(this,Hl,[]);pn(this,"effect_pending",null);pn(this,"effect_pending_subscriber",null);var d;Ba(this,_l,n),Ba(this,fl,r),Ba(this,jl,p=>{var v=er;v.b=this,v.f|=Nc,l(p)}),this.parent=er.b,this.transform_error=o??((d=this.parent)==null?void 0:d.transform_error)??(p=>p),Ba(this,Fs,ni(()=>{ot(this,Fa,bu).call(this)},Vf))}defer_effect(n){se(this,Hl).push(n)}is_ready(n){return n.is_boundary_ready(se(this,Yl))}reveal(){if(this.is_pending=!1,se(this,Gl)&&Xl(se(this,Gl),()=>{Ba(this,Gl,null)}),se(this,Vl))try{Ui(se(this,_l),se(this,Vl)),Ba(this,Vl,null)}finally{}}queue_effects(n){for(const r of se(this,Hl))gs(r,ma),n.push(r);se(this,Hl).length=0}update_effect_pending(n){}error(n){throw n}}_l=new WeakMap,Tu=new WeakMap,fl=new WeakMap,jl=new WeakMap,Fs=new WeakMap,Yl=new WeakMap,Gl=new WeakMap,Ll=new WeakMap,Vl=new WeakMap,Eu=new WeakMap,Hl=new WeakMap,Fa=new WeakSet,Kf=function(){try{Ba(this,Yl,hl(()=>se(this,jl).call(this,se(this,_l))))}catch(n){this.error(n)}},zf=function(n){const r=se(this,fl).failed,{reset:l,invoke_onerror:o}=ot(this,Fa,Cd).call(this,n);ho(o),r&&Ba(this,Ll,hl(()=>{r(se(this,_l),()=>n,()=>l)}))},Cd=function(n){var r=!1,l=!1;const o=()=>{if(!ot(this,Fa,gu).call(this)){if(r){A_();return}r=!0,l&&U_(),se(this,Ll)!==null&&Xl(se(this,Ll),()=>{Ba(this,Ll,null)}),ot(this,Fa,Od).call(this,()=>{ot(this,Fa,bu).call(this)})}};return{reset:o,invoke_onerror:()=>{var p,v;if(!ot(this,Fa,gu).call(this))try{l=!0,(v=(p=se(this,fl)).onerror)==null||v.call(p,n,o),l=!1}catch(g){Bi(g,se(this,Fs)&&se(this,Fs).parent)}}}},gu=function(){return(se(this,Fs).f&(Ma|mo))!==0},Xf=function(){se(this,fl).pending},bu=function(){try{this.local_pending_count=0,Ba(this,Yl,hl(()=>{se(this,jl).call(this,se(this,_l))}));const l=jc?se(this,fl).pending:void 0;var n=yl.ensure(),r;l&&this.is_ready(n)}catch(l){this.error(l)}},Od=function(n){var r=er,l=Pt,o=Ia;kl(se(this,Fs)),Ys(se(this,Fs)),Ei(se(this,Fs).ctx);try{return yl.ensure(),n()}finally{kl(r),Ys(l),Ei(o)}},Wf=function(n){};let yu=!0;function Q(a,n){var r=n==null?"":typeof n=="object"?`${n}`:n;r!==(a[so]??(a[so]=ld(a)))&&(a[so]=r,df(a,`${r}`))}function Jf(a,n){return Qf(a,n)}function Qf(a,n){return Zf(a,n)}function Zf(a,{target:n,anchor:r,props:l={},events:o,context:d,intro:p=!0,transformError:v,renderer:g}){var k=void 0,b=Tf(()=>{var T=r??tl(n,zl());new Hf(T,{pending:()=>{}},j=>{ga({});var K=Ia;d&&(K.c=d),o&&(l.$$events=o),yu=p,k=a(j,l)||Lu(),yu=!0,ba()},v);var q=g?null:jf(n);return()=>{if(q==null||q(),T!==r){var j=ad(T);j&&cf(j,T)}}});return ep.set(k,b),k}let ep=new WeakMap;var Ds,qs,Rs,Cl,To,Fi,Eo,Mo;class Bu{constructor(n,r=!0){pn(this,"anchor");bn(this,Ds,new Map);bn(this,qs,new Map);bn(this,Rs,new Map);bn(this,Cl,new Set);bn(this,To,!0);bn(this,Fi,null);bn(this,Eo,n=>{if(se(this,Ds).has(n))try{var r=se(this,Ds).get(n),l=se(this,qs).get(r);if(l)Li(l),se(this,Cl).delete(r);else{var o=se(this,Rs).get(r);o&&(Li(o.effect),se(this,qs).set(r,o.effect),se(this,Rs).delete(r),sd(Cu(o.fragment)),Ui(this.anchor,o.fragment),l=o.effect,l.f&=~ja)}se(this,Mo).call(this,n);for(const[d,p]of se(this,qs)){if(d===r||se(this,Cl).has(d))continue;const v=()=>{if(Array.from(se(this,Ds).values()).includes(d)){var k=bo();pd(p,k),tl(k,zl()),se(this,Rs).set(d,{effect:p,fragment:k})}else Os(p);se(this,Cl).delete(d),se(this,qs).delete(d)};se(this,To)||!l?(se(this,Cl).add(d),Xl(p,v,!1)):v()}}finally{}});bn(this,Mo,n=>{for(const l of se(this,Ds).keys())(l===n||!l.linked)&&se(this,Ds).delete(l);const r=Array.from(se(this,Ds).values());for(const[l,o]of se(this,Rs))r.includes(l)||(Os(o.effect),se(this,Rs).delete(l))});this.anchor=n,Ba(this,To,r),Ba(this,Fi,Gc)}ensure(n,r){var l=Tr,o=nd();if(r&&!se(this,qs).has(n)&&!se(this,Rs).has(n))if(o){var d=bo(),p=zl();tl(d,p);var v=hl(()=>r(p));v.f|=ja,l.unskip_new_effect(v),se(this,Rs).set(n,{effect:v,fragment:d})}else se(this,qs).set(n,hl(()=>r(this.anchor)));if(se(this,Ds).set(l,n),o){for(const[g,k]of se(this,qs))g===n?l.unskip_effect(k):l.skip_effect(k);for(const[g,k]of se(this,Rs))g===n?l.unskip_effect(k.effect):l.skip_effect(k.effect);l.oncommit(se(this,Eo)),l.ondiscard(se(this,Mo))}else se(this,Eo).call(this,l)}}Ds=new WeakMap,qs=new WeakMap,Rs=new WeakMap,Cl=new WeakMap,To=new WeakMap,Fi=new WeakMap,Eo=new WeakMap,Mo=new WeakMap;function X(a,n,r=!1){var l=new Bu(a),o=r?bl:0;function d(p,v){l.ensure(p,v)}ni(()=>{var p=!1;n((v,g=0)=>{p=!0,d(g,v)}),p||d(-1,null)},o)}const np=Symbol("NaN");function js(a,n,r){var l=new Bu(a);ni(()=>{var o=n();o!==o&&(o=np),l.ensure(o,r)})}function Nd(a){var n,r,l="";if(typeof a=="string"||typeof a=="number")l+=a;else if(typeof a=="object")if(Array.isArray(a)){var o=a.length;for(n=0;n<o;n++)a[n]&&(r=Nd(a[n]))&&(l&&(l+=" "),l+=r)}else for(r in a)a[r]&&(l&&(l+=" "),l+=r);return l}function tp(){for(var a,n,r=0,l="",o=arguments.length;r<o;r++)(a=arguments[r])&&(n=Nd(a))&&(l&&(l+=" "),l+=n);return l}function sc(a){return typeof a=="object"?tp(a):a??""}const lc=[...` 	
\r\f \v\uFEFF`];function rp(a,n,r){var l=a==null?"":""+a;if(n&&(l=l?l+" "+n:n),r){for(var o of Object.keys(r))if(r[o])l=l?l+" "+o:o;else if(l.length)for(var d=o.length,p=0;(p=l.indexOf(o,p))>=0;){var v=p+d;(p===0||lc.includes(l[p-1]))&&(v===l.length||lc.includes(l[v]))?l=(p===0?"":l.substring(0,p))+l.substring(v+1):p=v}}return l===""?null:l}function oc(a,n=!1){var r=n?" !important;":";",l="";for(var o of Object.keys(a)){var d=a[o];d!=null&&d!==""&&(l+=" "+o+": "+d+r)}return l}function ap(a,n){if(n){var r="",l,o;return Array.isArray(n)?(l=n[0],o=n[1]):l=n,l&&(r+=oc(l)),o&&(r+=oc(o,!0)),r=r.trim(),r===""?null:r}return String(a)}function ur(a,n){return n}function sp(a,n,r){for(var l=[],o=n.length,d,p=0;p<o;p++){let b=n[p];Xl(b,()=>{if(d){if(d.pending.delete(b),d.done.add(b),d.pending.size===0){var T=a.outrogroups;ku(a,Di(d.done)),T.delete(d),T.size===0&&(a.outrogroups=null)}}else l.push(b)},!1)}if(l.length===o){var v=r!==null&&a.pending.size===0;if(v){var g=r,k=ad(g);sf(k),tl(k,g),a.items.clear()}ku(a,n,!v)}else{d={pending:new Set(n),done:new Set(l)};for(const b of l)d.pending.delete(b);(a.outrogroups??(a.outrogroups=new Set)).add(d)}}function Pd(a){var n=new Set;for(const r of a.pending.values())for(const l of r)n.add(a.items.get(l).e);return n}function ku(a,n,r=!0){for(var l=a.pending.size>0?Pd(a):void 0,o=0;o<n.length;o++){var d=n[o];if(l!=null&&l.has(d)){d.f|=ja;const p=bo();pd(d,p),d!==a.effect.last&&(Es(a,d.prev,d.next),Es(a,a.effect.last,d),Es(a,d,null))}else Os(n[o],r)}}function lp(a,n){if(a.outrogroups!==null){for(const r of a.outrogroups)if(r.pending.has(n)||r.done.has(n))return!0}return!1}var ic=new WeakMap,uc={};function cc(){var a=ic.get(uc);if(a)return a;var n=zl();return ic.set(uc,n),n}function vt(a,n,r,l,o,d=null){var p=a,v=new Map,g=(n&Ic)!==0;if(g){var k=a;p=tl(k,zl())}var b=null,T=Vc(()=>{var D=r();return Lc(D)?D:D==null?[]:Di(D)}),q=new Map,j=!0;function K(D){if((ie.effect.f&Ma)===0){try{ie.pending.delete(D);var pe=e(T);ie.fallback=b,op(ie,pe,p,n,l),b!==null&&(pe.length===0?(b.f&ja)===0?Li(b):(b.f^=ja,io(b,null,p)):Xl(b,()=>{b=null}))}finally{}F()}}function Y(D){ie.pending.delete(D),(ie.effect.f&Ma)===0&&F()}function F(){for(var D,pe=ie.effect.last;pe!==null;){var ke=pe.prev;if((pe.f&us)!==0&&pe!==b){if((pe.f&ja)===0)break;D??(D=Pd(ie)),!D.has(pe)&&!lp(ie,pe)&&Os(pe)}pe=ke}}var fe=ni(()=>{for(var D=e(T),pe=D.length,ke=new Set,ae=Tr,Ie=nd(),$=0;$<pe;$+=1){var He=D[$],he=l(He,$),le=j?null:v.get(he);le?(le.v&&mu(le.v,He),le.i&&mu(le.i,$),Ie&&ae.unskip_effect(le.e)):(le=ip(v,j?p:cc(),He,he,$,o,n,r),j||(le.e.f|=ja,Ie&&ae.unskip_new_effect(le.e)),v.set(he,le)),ke.add(he)}if(pe===0&&d&&!b&&(j?b=hl(()=>d(p)):(b=hl(()=>d(cc())),b.f|=ja,Ie&&ae.unskip_new_effect(b))),Ie&&b!==null&&(pe===0?ae.unskip_effect(b):ae.skip_effect(b)),pe>ke.size&&L_(),!j)if(q.set(ae,ke),Ie){for(const[De,we]of v)ke.has(De)||ae.skip_effect(we.e);ae.oncommit(K),ae.ondiscard(Y)}else K(ae);e(T)}),ie={effect:fe,flags:n,items:v,pending:q,outrogroups:null,fallback:b};j=!1}function to(a){for(;a!==null&&(a.f&us)===0;)a=a.next;return a}function op(a,n,r,l,o){var le,De,we,be,Ke,qe,Oe,We,sn,Ge;var d=(l&v_)!==0,p=n.length,v=a.items,g=to(a.effect.first),k,b=null,T,q=[],j=[],K,Y,F,fe;if(d)for(fe=0;fe<p;fe+=1)K=n[fe],Y=o(K,fe),F=v.get(Y).e,(F.f&ja)===0&&((De=(le=F.nodes)==null?void 0:le.a)==null||De.measure(),(T??(T=new Set)).add(F));for(fe=0;fe<p;fe+=1){if(K=n[fe],Y=o(K,fe),F=v.get(Y).e,a.outrogroups!==null)for(const cn of a.outrogroups)cn.pending.delete(F),cn.done.delete(F);if((F.f&Ya)!==0&&(Li(F),d&&((be=(we=F.nodes)==null?void 0:we.a)==null||be.unfix(),(T??(T=new Set)).delete(F))),(F.f&ja)!==0)if(F.f^=ja,F===g)io(F,null,r);else{var ie=b?b.next:g;F===a.effect.last&&(a.effect.last=F.prev),F.prev&&(F.prev.next=F.next),F.next&&(F.next.prev=F.prev),Es(a,b,F),Es(a,F,ie),io(F,ie,r),b=F,q=[],j=[],g=to(b.next);continue}if(F!==g){if(k!==void 0&&k.has(F)){if(q.length<j.length){var D=j[0],pe;b=D.prev;var ke=q[0],ae=q[q.length-1];for(pe=0;pe<q.length;pe+=1)io(q[pe],D,r);for(pe=0;pe<j.length;pe+=1)k.delete(j[pe]);Es(a,ke.prev,ae.next),Es(a,b,ke),Es(a,ae,D),g=D,b=ae,fe-=1,q=[],j=[]}else k.delete(F),io(F,g,r),Es(a,F.prev,F.next),Es(a,F,b===null?a.effect.first:b.next),Es(a,b,F),b=F;continue}for(q=[],j=[];g!==null&&g!==F;)(k??(k=new Set)).add(g),j.push(g),g=to(g.next);if(g===null)continue}(F.f&ja)===0&&q.push(F),b=F,g=to(F.next)}if(a.outrogroups!==null){for(const cn of a.outrogroups)cn.pending.size===0&&(ku(a,Di(cn.done)),(Ke=a.outrogroups)==null||Ke.delete(cn));a.outrogroups.size===0&&(a.outrogroups=null)}if(g!==null||k!==void 0){var Ie=[];if(k!==void 0)for(F of k)(F.f&Ya)===0&&Ie.push(F);for(;g!==null;)(g.f&Ya)===0&&g!==a.fallback&&Ie.push(g),g=to(g.next);var $=Ie.length;if($>0){var He=(l&Ic)!==0&&p===0?r:null;if(d){for(fe=0;fe<$;fe+=1){var he=(qe=Ie[fe].nodes)==null?void 0:qe.a;he==null||he.measure(),he==null||he.capture_size()}for(fe=0;fe<$;fe+=1)(We=(Oe=Ie[fe].nodes)==null?void 0:Oe.a)==null||We.set_position();for(fe=0;fe<$;fe+=1)(Ge=(sn=Ie[fe].nodes)==null?void 0:sn.a)==null||Ge.set_transform()}sp(a,Ie,He)}}d&&ho(()=>{var cn,Ae;if(T!==void 0)for(F of T)(Ae=(cn=F.nodes)==null?void 0:cn.a)==null||Ae.apply()})}function ip(a,n,r,l,o,d,p,v){var g=(p&m_)!==0?(p&g_)===0?tf(r,!1,!1):Ri(r):null,k=(p&h_)!==0?Ri(o):null;return{v:g,i:k,e:hl(()=>(d(n,g??r,k??o,v),()=>{a.delete(l)}))}}function io(a,n,r){if(a.nodes)for(var l=a.nodes.start,o=a.nodes.end,d=n&&(n.f&ja)===0?n.nodes.start:r;l!==null;){var p=ei(l);if(Ui(d,l),l===o)return;l=p}}function Es(a,n,r){n===null?a.effect.first=r:n.next=r,r===null?a.effect.last=n:r.prev=n}function Id(a,n,...r){var l=new Bu(a);ni(()=>{const o=n()??null;l.ensure(o,o&&(d=>o(d,...r)))},bl)}const up=()=>performance.now(),Zs={tick:a=>requestAnimationFrame(a),now:()=>up(),tasks:new Set};function Fd(){const a=Zs.now();Zs.tasks.forEach(n=>{n.c(a)||(Zs.tasks.delete(n),n.f())}),Zs.tasks.size!==0&&Zs.tick(Fd)}function cp(a){let n;return Zs.tasks.size===0&&Zs.tick(Fd),{promise:new Promise(r=>{Zs.tasks.add(n={c:a,f:r})}),abort(){Zs.tasks.delete(n)}}}function pi(a,n){Pu(()=>{a.dispatchEvent(new CustomEvent(n))})}function dp(a){if(a==="float")return"cssFloat";if(a==="offset")return"cssOffset";if(a.startsWith("--"))return a;const n=a.split("-");return n.length===1?n[0]:n[0]+n.slice(1).map(r=>r[0].toUpperCase()+r.slice(1)).join("")}function eu(a){const n={},r=a.split(";");for(const l of r){const[o,d]=l.split(":");if(!o||d===void 0)break;const p=dp(o.trim());n[p]=d.trim()}return n}const _p=a=>a;function Vr(a,n,r,l){var D;var o=(a&x_)!==0,d=(a&S_)!==0,p=o&&d,v=(a&T_)!==0,g=p?"both":o?"in":"out",k,b=n.inert,T=n.style.overflow,q,j;function K(){return Pu(()=>k??(k=r()(n,(l==null?void 0:l())??{},{direction:g})))}var Y={is_global:v,in(){var pe;if(n.inert=b,!o){j==null||j.abort(),(pe=j==null?void 0:j.reset)==null||pe.call(j);return}d||q==null||q.abort(),q=wu(n,K(),j,1,()=>{pi(n,"introstart")},()=>{pi(n,"introend"),q==null||q.abort(),q=k=void 0,n.style.overflow=T})},out(pe){if(!d){pe==null||pe(),k=void 0;return}n.inert=!0,j=wu(n,K(),q,0,()=>{pi(n,"outrostart")},()=>{pi(n,"outroend"),pe==null||pe()})},stop:()=>{q==null||q.abort(),j==null||j.abort()}},F=er;if(((D=F.nodes).t??(D.t=[])).push(Y),o&&yu){var fe=v;if(!fe){for(var ie=F.parent;ie&&(ie.f&bl)!==0;)for(;(ie=ie.parent)&&(ie.f&ys)===0;);fe=!ie||(ie.f&nl)!==0}fe&&ud(()=>{Ql(()=>Y.in())})}}function wu(a,n,r,l,o,d){var p=l===1,v=!1;if(o_(n)){var g;return ho(()=>{if(!v){var ie=n({direction:p?"in":"out"});g=wu(a,ie,r,l,o,d)}}),{abort:()=>{v=!0,g==null||g.abort()},deactivate:()=>g==null?void 0:g.deactivate(),reset:()=>g==null?void 0:g.reset(),t:()=>(g==null?void 0:g.t())??1-l}}r==null||r.deactivate();const{delay:k=0,duration:b=0,css:T,tick:q,easing:j=_p}=n??{};var K,Y=()=>1-l;function F(){Y=()=>l,q==null||q(l,1-l),d()}function fe(){o();var ie=(r==null?void 0:r.t())??1-l;r==null||r.abort();var D=l-ie,pe=b*Math.abs(D);if(!pe){if(T&&!p){var ke=eu(T(l,1-l));K=a.animate([ke],{duration:0,fill:"forwards"})}F();return}var ae=[],Ie=!1;if(T)for(var $=Math.ceil(pe/16.666666666666668),He=0;He<=$;He+=1){var he=ie+D*j(He/$),le=eu(T(he,1-he));ae.push(le),Ie||(Ie=le.overflow==="hidden")}Ie&&(a.style.overflow="hidden"),Y=()=>{var De=K.currentTime;return ie+D*j(De/pe)},q&&cp(()=>{if(K.playState!=="running")return!1;var De=Y();return q(De,1-De),!0}),K=a.animate(ae,{duration:pe,fill:"forwards"}),K.onfinish=F}return!b&&!k?fe():ho(()=>{if(!v){var ie=[];if(p&&r===void 0&&(q&&q(0,1),T)){var D=eu(T(0,1));ie.push(D,D)}K=a.animate(ie,{duration:k,fill:"forwards"}),K.onfinish=()=>{K.cancel(),fe()}}}),{abort:()=>{v=!0,K&&(K.cancel(),K.effect=null,K.onfinish=ru)},deactivate:()=>{d=ru},reset:()=>{l===0&&(q==null||q(1,0))},t:()=>Y()}}function te(a,n,r,l,o,d){var p=a[au];if(p!==r||p===void 0||Ru){var v=rp(r,l,d);v==null?Ou(a,"class"):n?a.className=v:td(a,"class",v),a[au]=r}else if(d&&o!==d)for(var g in d){var k=!!d[g];(o==null||k!==!!o[g])&&bf(a,g,k)}return d}function nu(a,n={},r,l){for(var o in r){var d=r[o];n[o]!==d&&(r[o]==null?vf(a,o):hf(a,o,d,l))}}function Qa(a,n,r,l){var o=a[su];if(o!==n||Ru){var d=ap(n,l);d==null?Ou(a,"style"):gf(a,d),a[su]=n}else l&&(Array.isArray(l)?(nu(a,r==null?void 0:r[0],l[0]),nu(a,r==null?void 0:r[1],l[1],"important")):nu(a,r,l));return l}const fp=Symbol("is custom element"),pp=Symbol("is html");function ce(a,n,r,l){var o=mp(a),d=o[n];d!==(o[n]=r)&&(r==null?Ou(a,n):typeof r!="string"&&hp(a).has(n)?a[n]=r:td(a,n,r))}function mp(a){return a[bi]??(a[bi]={[fp]:rd(a).includes("-"),[pp]:a.namespaceURI===E_})}var dc=new Map;function hp(a){var n=_f(a,"is"),r=n||rd(a),l=dc.get(r);if(l)return l;l=new Set,(!customElements||!(n||r.includes("-"))||customElements.get(n||r.toLowerCase()))&&dc.set(r,l);for(var o,d=a,p=Element.prototype;p!==d;){o=a_(d);for(var v in o)o[v].set&&v!=="innerHTML"&&v!=="textContent"&&v!=="innerText"&&l.add(v);d=Oc(d)}return l}function tu(a,n){return a===n||(a==null?void 0:a[_o])===n}function gl(a=Lu(),n,r,l){var o=Ia.r,d=er;return ud(()=>{var p,v;return Ef(()=>{p=v,v=[],Ql(()=>{tu(r(...v),a)||(n(a,...v),p&&tu(r(...p),a)&&n(null,...p))})}),()=>{let g=d;for(;g!==o&&g.parent!==null&&g.parent.f&mo;)g=g.parent;const k=()=>{v&&tu(r(...v),a)&&n(null,...v)},b=g.teardown;g.teardown=()=>{k(),b==null||b()}}}),a}let mi=!1;function vp(a){var n=mi;try{return mi=!1,[a(),mi]}finally{mi=n}}function Rt(a,n,r,l){var pe;var o=!0,d=(r&k_)!==0,p=(r&w_)!==0,v=l,g=!0,k=void 0,b=()=>p&&o?(k??(k=vo(l)),e(k)):(g&&(g=!1,v=p?Ql(l):l),v);let T;if(d){var q=_o in a||p_ in a;T=((pe=il(a,n))==null?void 0:pe.set)??(q&&n in a?ke=>a[n]=ke:void 0)}var j,K=!1;d?[j,K]=vp(()=>a[n]):j=a[n],j===void 0&&l!==void 0&&(j=b(),T&&(I_(),T(j)));var Y;if(Y=()=>{var ke=a[n];return ke===void 0?b():(g=!0,ke)},(r&y_)===0)return Y;if(T){var F=a.$$legacy;return(function(ke,ae){return arguments.length>0?((!ae||F||K)&&T(ae?Y():ke),ke):Y()})}var fe=!1,ie=((r&b_)!==0?vo:Vc)(()=>(fe=!1,Y()));d&&e(ie);var D=er;return(function(ke,ae){if(arguments.length>0){const Ie=ae?e(ie):d?Ir(ke):ke;return f(ie,Ie),fe=!0,v!==void 0&&(v=Ie),ke}return Gs&&fe||(D.f&Ma)!==0?ie.v:e(ie)})}function Vs(a){Ia===null&&Bc(),cr(()=>{const n=Ql(a);if(typeof n=="function")return n})}function Hs(a){Ia===null&&Bc(),Vs(()=>()=>Ql(a))}rf();const gp="5";var Ac;typeof window<"u"&&((Ac=globalThis.__svelte??(globalThis.__svelte={})).v??(Ac.v=new Set)).add(gp);function Dd(a){const n=a-1;return n*n*n+1}function _c(a){const n=typeof a=="string"&&a.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return n?[parseFloat(n[1]),n[2]||"px"]:[a,"px"]}function Tl(a,n,r){return Number.isNaN(n)?"":`${a}: ${r*n}px;`}function xu(a,{delay:n=0,duration:r=400,easing:l=Dd,x:o=0,y:d=0,opacity:p=0}={}){const v=getComputedStyle(a),g=+v.opacity,k=v.transform==="none"?"":v.transform,b=g*(1-p),[T,q]=_c(o),[j,K]=_c(d);return{delay:n,duration:r,easing:l,css:(Y,F)=>`
			transform: ${k} translate(${(1-Y)*T}${q}, ${(1-Y)*j}${K});
			opacity: ${g-b*F}`}}function ha(a,{delay:n=0,duration:r=400,easing:l=Dd,axis:o="y"}={}){const d=getComputedStyle(a),p=+d.opacity,v=o==="y"?"height":"width",g=parseFloat(d[v]),k=o==="y"?["top","bottom"]:["left","right"],b=k.map(fe=>`${fe[0].toUpperCase()}${fe.slice(1)}`),T=parseFloat(d[`padding${b[0]}`]),q=parseFloat(d[`padding${b[1]}`]),j=parseFloat(d[`margin${b[0]}`]),K=parseFloat(d[`margin${b[1]}`]),Y=parseFloat(d[`border${b[0]}Width`]),F=parseFloat(d[`border${b[1]}Width`]);return{delay:n,duration:r,easing:l,css:fe=>`overflow: hidden;opacity: ${Math.min(fe*20,1)*p};`+Tl(v,g,fe)+Tl(`padding-${k[0]}`,T,fe)+Tl(`padding-${k[1]}`,q,fe)+Tl(`margin-${k[0]}`,j,fe)+Tl(`margin-${k[1]}`,K,fe)+Tl(`border-${k[0]}-width`,Y,fe)+Tl(`border-${k[1]}-width`,F,fe)+`min-${v}: 0`}}function bp(a){return a*a*a}function qd(a){const n=a-1;return n*n*n+1}const yp="modulepreload",kp=function(a){return"/greipr/"+a},fc={},wp=function(n,r,l){let o=Promise.resolve();if(r&&r.length>0){let p=function(k){return Promise.all(k.map(b=>Promise.resolve(b).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};document.getElementsByTagName("link");const v=document.querySelector("meta[property=csp-nonce]"),g=(v==null?void 0:v.nonce)||(v==null?void 0:v.getAttribute("nonce"));o=p(r.map(k=>{if(k=kp(k),k in fc)return;fc[k]=!0;const b=k.endsWith(".css"),T=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${k}"]${T}`))return;const q=document.createElement("link");if(q.rel=b?"stylesheet":yp,b||(q.as="script"),q.crossOrigin="",q.href=k,g&&q.setAttribute("nonce",g),document.head.appendChild(q),b)return new Promise((j,K)=>{q.addEventListener("load",j),q.addEventListener("error",()=>K(new Error(`Unable to preload CSS for ${k}`)))})}))}function d(p){const v=new Event("vite:preloadError",{cancelable:!0});if(v.payload=p,window.dispatchEvent(v),!v.defaultPrevented)throw p}return o.then(p=>{for(const v of p||[])v.status==="rejected"&&d(v.reason);return n().catch(d)})};function hi(a){throw new Error('Could not dynamically require "'+a+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var uo={exports:{}},xp=uo.exports,pc;function Sp(){return pc||(pc=1,(function(a,n){(function(r,l){l(n)})(xp,(function(r){var l=typeof document<"u"?document.currentScript:null;r.LuaReturn=void 0,(function(Z){Z[Z.Ok=0]="Ok",Z[Z.Yield=1]="Yield",Z[Z.ErrorRun=2]="ErrorRun",Z[Z.ErrorSyntax=3]="ErrorSyntax",Z[Z.ErrorMem=4]="ErrorMem",Z[Z.ErrorErr=5]="ErrorErr",Z[Z.ErrorFile=6]="ErrorFile"})(r.LuaReturn||(r.LuaReturn={}));const o=4,d=-1,p=1e6,v=-p-1e3;r.LuaType=void 0,(function(Z){Z[Z.None=-1]="None",Z[Z.Nil=0]="Nil",Z[Z.Boolean=1]="Boolean",Z[Z.LightUserdata=2]="LightUserdata",Z[Z.Number=3]="Number",Z[Z.String=4]="String",Z[Z.Table=5]="Table",Z[Z.Function=6]="Function",Z[Z.Userdata=7]="Userdata",Z[Z.Thread=8]="Thread"})(r.LuaType||(r.LuaType={})),r.LuaEventCodes=void 0,(function(Z){Z[Z.Call=0]="Call",Z[Z.Ret=1]="Ret",Z[Z.Line=2]="Line",Z[Z.Count=3]="Count",Z[Z.TailCall=4]="TailCall"})(r.LuaEventCodes||(r.LuaEventCodes={})),r.LuaEventMasks=void 0,(function(Z){Z[Z.Call=1]="Call",Z[Z.Ret=2]="Ret",Z[Z.Line=4]="Line",Z[Z.Count=8]="Count"})(r.LuaEventMasks||(r.LuaEventMasks={})),r.LuaLibraries=void 0,(function(Z){Z.Base="_G",Z.Coroutine="coroutine",Z.Table="table",Z.IO="io",Z.OS="os",Z.String="string",Z.UTF8="utf8",Z.Math="math",Z.Debug="debug",Z.Package="package"})(r.LuaLibraries||(r.LuaLibraries={}));class g extends Error{}class k{constructor(i,c){this.target=i,this.options=c}}function b(Z,i){return new k(Z,i)}class T extends Number{}class q extends Array{}const j=1e3;class K{constructor(i,c,R,N){this.closed=!1,this.lua=i,this.typeExtensions=c,this.address=R,this.parent=N}newThread(){const i=this.lua.lua_newthread(this.address);if(!i)throw new Error("lua_newthread returned a null pointer");return new K(this.lua,this.typeExtensions,i,this.parent||this)}resetThread(){this.assertOk(this.lua.lua_resetthread(this.address))}loadString(i,c){const R=this.lua.module.lengthBytesUTF8(i),N=R+1,ne=this.lua.module._malloc(N);try{this.lua.module.stringToUTF8(i,ne,N),this.assertOk(this.lua.luaL_loadbufferx(this.address,ne,R,c??ne,null))}finally{this.lua.module._free(ne)}}loadFile(i){this.assertOk(this.lua.luaL_loadfilex(this.address,i,null))}resume(i=0){const c=this.lua.module._malloc(o);try{return this.lua.module.setValue(c,0,"i32"),{result:this.lua.lua_resume(this.address,null,i,c),resultCount:this.lua.module.getValue(c,"i32")}}finally{this.lua.module._free(c)}}getTop(){return this.lua.lua_gettop(this.address)}setTop(i){this.lua.lua_settop(this.address,i)}remove(i){return this.lua.lua_remove(this.address,i)}setField(i,c,R){i=this.lua.lua_absindex(this.address,i),this.pushValue(R),this.lua.lua_setfield(this.address,i,c)}async run(i=0,c){const R=this.timeout;try{(c==null?void 0:c.timeout)!==void 0&&this.setTimeout(Date.now()+c.timeout);let N=this.resume(i);for(;N.result===r.LuaReturn.Yield;){if(this.timeout&&Date.now()>this.timeout)throw N.resultCount>0&&this.pop(N.resultCount),new g("thread timeout exceeded");if(N.resultCount>0){const ne=this.getValue(-1);this.pop(N.resultCount),ne===Promise.resolve(ne)?await ne:await new Promise(Re=>setImmediate(Re))}else await new Promise(ne=>setImmediate(ne));N=this.resume(0)}return this.assertOk(N.result),this.getStackValues()}finally{(c==null?void 0:c.timeout)!==void 0&&this.setTimeout(R)}}runSync(i=0){const c=this.getTop()-i-1;return this.assertOk(this.lua.lua_pcallk(this.address,i,d,0,0,null)),this.getStackValues(c)}pop(i=1){this.lua.lua_pop(this.address,i)}call(i,...c){const R=this.lua.lua_getglobal(this.address,i);if(R!==r.LuaType.Function)throw new Error(`A function of type '${R}' was pushed, expected is ${r.LuaType.Function}`);for(const ne of c)this.pushValue(ne);const N=this.getTop()-c.length-1;return this.lua.lua_callk(this.address,c.length,d,0,null),this.getStackValues(N)}getStackValues(i=0){const c=this.getTop()-i,R=new q(c);for(let N=0;N<c;N++)R[N]=this.getValue(i+N+1);return R}stateToThread(i){var c;return i===((c=this.parent)===null||c===void 0?void 0:c.address)?this.parent:new K(this.lua,this.typeExtensions,i,this.parent||this)}pushValue(i,c){const R=this.getValueDecorations(i),N=R.target;if(N instanceof K){this.lua.lua_pushthread(N.address)===1||this.lua.lua_xmove(N.address,this.address,1);return}const ne=this.getTop();switch(typeof N){case"undefined":this.lua.lua_pushnil(this.address);break;case"number":Number.isInteger(N)?this.lua.lua_pushinteger(this.address,BigInt(N)):this.lua.lua_pushnumber(this.address,N);break;case"string":this.lua.lua_pushstring(this.address,N);break;case"boolean":this.lua.lua_pushboolean(this.address,N?1:0);break;default:if(!this.typeExtensions.find(Re=>Re.extension.pushValue(this,R,c)))throw new Error(`The type '${typeof N}' is not supported by Lua`)}if(R.options.metatable&&this.setMetatable(-1,R.options.metatable),this.getTop()!==ne+1)throw new Error(`pushValue expected stack size ${ne+1}, got ${this.getTop()}`)}setMetatable(i,c){if(i=this.lua.lua_absindex(this.address,i),this.lua.lua_getmetatable(this.address,i)){this.pop(1);const R=this.getMetatableName(i);throw new Error(`data already has associated metatable: ${R||"unknown name"}`)}this.pushValue(c),this.lua.lua_setmetatable(this.address,i)}getMetatableName(i){const c=this.lua.luaL_getmetafield(this.address,i,"__name");if(c===r.LuaType.Nil)return;if(c!==r.LuaType.String){this.pop(1);return}const R=this.lua.lua_tolstring(this.address,-1,null);return this.pop(1),R}getValue(i,c,R){i=this.lua.lua_absindex(this.address,i);const N=c??this.lua.lua_type(this.address,i);switch(N){case r.LuaType.None:return;case r.LuaType.Nil:return null;case r.LuaType.Number:return this.lua.lua_tonumberx(this.address,i,null);case r.LuaType.String:return this.lua.lua_tolstring(this.address,i,null);case r.LuaType.Boolean:return!!this.lua.lua_toboolean(this.address,i);case r.LuaType.Thread:return this.stateToThread(this.lua.lua_tothread(this.address,i));default:{let ne;(N===r.LuaType.Table||N===r.LuaType.Userdata)&&(ne=this.getMetatableName(i));const Re=this.typeExtensions.find(Ne=>Ne.extension.isType(this,i,N,ne));return Re?Re.extension.getValue(this,i,R):(console.warn(`The type '${this.lua.lua_typename(this.address,N)}' returned is not supported on JS`),new T(this.lua.lua_topointer(this.address,i)))}}}close(){this.isClosed()||(this.hookFunctionPointer&&this.lua.module.removeFunction(this.hookFunctionPointer),this.closed=!0)}setTimeout(i){i&&i>0?(this.hookFunctionPointer||(this.hookFunctionPointer=this.lua.module.addFunction(()=>{Date.now()>i&&(this.pushValue(new g("thread timeout exceeded")),this.lua.lua_error(this.address))},"vii")),this.lua.lua_sethook(this.address,this.hookFunctionPointer,r.LuaEventMasks.Count,j),this.timeout=i):this.hookFunctionPointer&&(this.hookFunctionPointer=void 0,this.timeout=void 0,this.lua.lua_sethook(this.address,null,0,0))}getTimeout(){return this.timeout}getPointer(i){return new T(this.lua.lua_topointer(this.address,i))}isClosed(){var i;return!this.address||this.closed||!!(!((i=this.parent)===null||i===void 0)&&i.isClosed())}indexToString(i){const c=this.lua.luaL_tolstring(this.address,i,null);return this.pop(),c}dumpStack(i=console.log){const c=this.getTop();for(let R=1;R<=c;R++){const N=this.lua.lua_type(this.address,R),ne=this.lua.lua_typename(this.address,N),Re=this.getPointer(R),Ne=this.indexToString(R),Le=this.getValue(R,N);i(R,ne,Re,Ne,Le)}}assertOk(i){if(i!==r.LuaReturn.Ok&&i!==r.LuaReturn.Yield){const c=r.LuaReturn[i],R=new Error(`Lua Error(${c}/${i})`);if(this.getTop()>0)if(i===r.LuaReturn.ErrorMem)R.message=this.lua.lua_tolstring(this.address,-1,null);else{const N=this.getValue(-1);N instanceof Error&&(R.stack=N.stack),R.message=this.indexToString(-1)}if(i!==r.LuaReturn.ErrorMem)try{this.lua.luaL_traceback(this.address,this.address,null,1);const N=this.lua.lua_tolstring(this.address,-1,null);N.trim()!=="stack traceback:"&&(R.message=`${R.message}
${N}`),this.pop(1)}catch(N){console.warn("Failed to generate stack trace",N)}throw R}}getValueDecorations(i){return i instanceof k?i:new k(i,{})}}class Y extends K{constructor(i,c){if(c){const R={memoryUsed:0},N=i.module.addFunction((Re,Ne,Le,oe)=>{if(oe===0)return Ne&&(R.memoryUsed-=Le,i.module._free(Ne)),0;const ge=Ne?oe-Le:oe,Be=R.memoryUsed+ge;if(oe>Le&&R.memoryMax&&Be>R.memoryMax)return 0;const ye=i.module._realloc(Ne,oe);return ye&&(R.memoryUsed=Be),ye},"iiiii"),ne=i.lua_newstate(N,null);if(!ne)throw i.module.removeFunction(N),new Error("lua_newstate returned a null pointer");super(i,[],ne),this.memoryStats=R,this.allocatorFunctionPointer=N}else super(i,[],i.luaL_newstate());if(this.isClosed())throw new Error("Global state could not be created (probably due to lack of memory)")}close(){if(!this.isClosed()){super.close(),this.lua.lua_close(this.address),this.allocatorFunctionPointer&&this.lua.module.removeFunction(this.allocatorFunctionPointer);for(const i of this.typeExtensions)i.extension.close()}}registerTypeExtension(i,c){this.typeExtensions.push({extension:c,priority:i}),this.typeExtensions.sort((R,N)=>N.priority-R.priority)}loadLibrary(i){switch(i){case r.LuaLibraries.Base:this.lua.luaopen_base(this.address);break;case r.LuaLibraries.Coroutine:this.lua.luaopen_coroutine(this.address);break;case r.LuaLibraries.Table:this.lua.luaopen_table(this.address);break;case r.LuaLibraries.IO:this.lua.luaopen_io(this.address);break;case r.LuaLibraries.OS:this.lua.luaopen_os(this.address);break;case r.LuaLibraries.String:this.lua.luaopen_string(this.address);break;case r.LuaLibraries.UTF8:this.lua.luaopen_string(this.address);break;case r.LuaLibraries.Math:this.lua.luaopen_math(this.address);break;case r.LuaLibraries.Debug:this.lua.luaopen_debug(this.address);break;case r.LuaLibraries.Package:this.lua.luaopen_package(this.address);break}this.lua.lua_setglobal(this.address,i)}get(i){const c=this.lua.lua_getglobal(this.address,i),R=this.getValue(-1,c);return this.pop(),R}set(i,c){this.pushValue(c),this.lua.lua_setglobal(this.address,i)}getTable(i,c){const R=this.getTop(),N=this.lua.lua_getglobal(this.address,i);try{if(N!==r.LuaType.Table)throw new TypeError(`Unexpected type in ${i}. Expected ${r.LuaType[r.LuaType.Table]}. Got ${r.LuaType[N]}.`);c(R+1)}finally{this.getTop()!==R+1&&console.warn(`getTable: expected stack size ${R} got ${this.getTop()}`),this.setTop(R)}}getMemoryUsed(){return this.getMemoryStatsRef().memoryUsed}getMemoryMax(){return this.getMemoryStatsRef().memoryMax}setMemoryMax(i){this.getMemoryStatsRef().memoryMax=i}getMemoryStatsRef(){if(!this.memoryStats)throw new Error("Memory allocations is not being traced, please build engine with { traceAllocations: true }");return this.memoryStats}}class F{constructor(i,c){this.thread=i,this.name=c}isType(i,c,R,N){return R===r.LuaType.Userdata&&N===this.name}getValue(i,c,R){const N=i.lua.luaL_testudata(i.address,c,this.name);if(!N)throw new Error(`data does not have the expected metatable: ${this.name}`);const ne=i.lua.module.getValue(N,"*");return i.lua.getRef(ne)}pushValue(i,c,R){const{target:N}=c,ne=i.lua.ref(N),Re=i.lua.lua_newuserdatauv(i.address,o,0);if(i.lua.module.setValue(Re,ne,"*"),r.LuaType.Nil===i.lua.luaL_getmetatable(i.address,this.name))throw i.pop(2),new Error(`metatable not found: ${this.name}`);return i.lua.lua_setmetatable(i.address,-2),!0}}class fe extends F{constructor(i,c){if(super(i,"js_error"),this.gcPointer=i.lua.module.addFunction(R=>{const N=i.lua.luaL_checkudata(R,1,this.name),ne=i.lua.module.getValue(N,"*");return i.lua.unref(ne),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const R=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,R,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,R,"__gc"),i.pushValue((N,ne)=>ne==="message"?N.message:null),i.lua.lua_setfield(i.address,R,"__index"),i.pushValue(N=>N.message),i.lua.lua_setfield(i.address,R,"__tostring")}i.lua.lua_pop(i.address,1),c&&i.set("Error",{create:R=>{if(R&&typeof R!="string")throw new Error("message must be a string");return new Error(R)}})}pushValue(i,c){return c.target instanceof Error?super.pushValue(i,c):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function ie(Z,i){return new fe(Z,i)}class D{constructor(i){this.count=i}}function pe(Z,i){return new k(Z,i)}class ke extends F{constructor(i,c){super(i,"js_function"),this.functionRegistry=typeof FinalizationRegistry<"u"?new FinalizationRegistry(R=>{this.thread.isClosed()||this.thread.lua.luaL_unref(this.thread.address,v,R)}):void 0,this.options=c,this.callbackContext=i.newThread(),this.callbackContextIndex=this.thread.lua.luaL_ref(i.address,v),this.functionRegistry||console.warn("FunctionTypeExtension: FinalizationRegistry not found. Memory leaks likely."),this.gcPointer=i.lua.module.addFunction(R=>{i.lua.luaL_checkudata(R,1,this.name);const N=i.lua.luaL_checkudata(R,1,this.name),ne=i.lua.module.getValue(N,"*");return i.lua.unref(ne),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)&&(i.lua.lua_pushstring(i.address,"__gc"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_settable(i.address,-3),i.lua.lua_pushstring(i.address,"__metatable"),i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_settable(i.address,-3)),i.lua.lua_pop(i.address,1),this.functionWrapper=i.lua.module.addFunction(R=>{const N=i.stateToThread(R),ne=i.lua.luaL_checkudata(R,i.lua.lua_upvalueindex(1),this.name),Re=i.lua.module.getValue(ne,"*"),{target:Ne,options:Le}=i.lua.getRef(Re),oe=N.getTop(),ge=[];if(Le.receiveThread&&ge.push(N),Le.receiveArgsQuantity)ge.push(oe);else for(let Be=1;Be<=oe;Be++){const ye=N.getValue(Be);(Be!==1||!(Le!=null&&Le.self)||ye!==Le.self)&&ge.push(ye)}try{const Be=Ne.apply(Le==null?void 0:Le.self,ge);if(Be===void 0)return 0;if(Be instanceof D)return Be.count;if(Be instanceof q){for(const ye of Be)N.pushValue(ye);return Be.length}else return N.pushValue(Be),1}catch(Be){if(Be===1/0)throw Be;return N.pushValue(Be),N.lua.lua_error(N.address)}},"ii")}close(){this.thread.lua.module.removeFunction(this.gcPointer),this.thread.lua.module.removeFunction(this.functionWrapper),this.callbackContext.close(),this.callbackContext.lua.luaL_unref(this.callbackContext.address,v,this.callbackContextIndex)}isType(i,c,R){return R===r.LuaType.Function}pushValue(i,c){if(typeof c.target!="function")return!1;const R=i.lua.ref(c),N=i.lua.lua_newuserdatauv(i.address,o,0);if(i.lua.module.setValue(N,R,"*"),r.LuaType.Nil===i.lua.luaL_getmetatable(i.address,this.name))throw i.pop(1),i.lua.unref(R),new Error(`metatable not found: ${this.name}`);return i.lua.lua_setmetatable(i.address,-2),i.lua.lua_pushcclosure(i.address,this.functionWrapper,1),!0}getValue(i,c){var R;i.lua.lua_pushvalue(i.address,c);const N=i.lua.luaL_ref(i.address,v),ne=(...Re)=>{var Ne;if(this.callbackContext.isClosed()){console.warn("Tried to call a function after closing lua state");return}const Le=this.callbackContext.newThread();try{const oe=Le.lua.lua_rawgeti(Le.address,v,BigInt(N));if(oe!==r.LuaType.Function){const Be=Le.lua.luaL_getmetafield(Le.address,-1,"__call");if(Le.pop(),Be!==r.LuaType.Function)throw new Error(`A value of type '${oe}' was pushed but it is not callable`)}for(const Be of Re)Le.pushValue(Be);!((Ne=this.options)===null||Ne===void 0)&&Ne.functionTimeout&&Le.setTimeout(Date.now()+this.options.functionTimeout);const ge=Le.lua.lua_pcallk(Le.address,Re.length,1,0,0,null);if(ge===r.LuaReturn.Yield)throw new Error("cannot yield in callbacks from javascript");return Le.assertOk(ge),Le.getTop()>0?Le.getValue(-1):void 0}finally{Le.close(),this.callbackContext.pop()}};return(R=this.functionRegistry)===null||R===void 0||R.register(ne,N),ne}}function ae(Z,i){return new ke(Z,i)}class Ie extends F{constructor(i){if(super(i,"js_null"),this.gcPointer=i.lua.module.addFunction(c=>{const R=i.lua.luaL_checkudata(c,1,this.name),N=i.lua.module.getValue(R,"*");return i.lua.unref(N),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const c=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,c,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,c,"__gc"),i.pushValue(()=>null),i.lua.lua_setfield(i.address,c,"__index"),i.pushValue(()=>"null"),i.lua.lua_setfield(i.address,c,"__tostring"),i.pushValue((R,N)=>R===N),i.lua.lua_setfield(i.address,c,"__eq")}i.lua.lua_pop(i.address,1),super.pushValue(i,new k({},{})),i.lua.lua_setglobal(i.address,"null")}getValue(i,c){if(!i.lua.luaL_testudata(i.address,c,this.name))throw new Error(`data does not have the expected metatable: ${this.name}`);return null}pushValue(i,c){return(c==null?void 0:c.target)!==null?!1:(i.lua.lua_getglobal(i.address,"null"),!0)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function $(Z){return new Ie(Z)}class He extends F{constructor(i,c){if(super(i,"js_promise"),this.gcPointer=i.lua.module.addFunction(R=>{const N=i.lua.luaL_checkudata(R,1,this.name),ne=i.lua.module.getValue(N,"*");return i.lua.unref(ne),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const R=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,R,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,R,"__gc");const N=ne=>{if(Promise.resolve(ne)!==ne&&typeof ne.then!="function")throw new Error("promise method called without self instance");return!0};i.pushValue({next:(ne,...Re)=>N(ne)&&ne.then(...Re),catch:(ne,...Re)=>N(ne)&&ne.catch(...Re),finally:(ne,...Re)=>N(ne)&&ne.finally(...Re),await:pe((ne,Re)=>{if(N(Re),ne.address===i.address)throw new Error("cannot await in the main thread");let Ne;const Le=Re.then(ge=>{Ne={status:"fulfilled",value:ge}}).catch(ge=>{Ne={status:"rejected",value:ge}}),oe=this.thread.lua.module.addFunction(ge=>{if(!Ne)return i.lua.lua_yieldk(ne.address,0,0,oe);this.thread.lua.module.removeFunction(oe);const Be=i.stateToThread(ge);if(Ne.status==="rejected")return Be.pushValue(Ne.value||new Error("promise rejected with no error")),this.thread.lua.lua_error(ge);if(Ne.value instanceof D)return Ne.value.count;if(Ne.value instanceof q){for(const ye of Ne.value)Be.pushValue(ye);return Ne.value.length}else return Be.pushValue(Ne.value),1},"iiii");return ne.pushValue(Le),new D(i.lua.lua_yieldk(ne.address,1,0,oe))},{receiveThread:!0})}),i.lua.lua_setfield(i.address,R,"__index"),i.pushValue((ne,Re)=>ne===Re),i.lua.lua_setfield(i.address,R,"__eq")}i.lua.lua_pop(i.address,1),c&&i.set("Promise",{create:R=>new Promise(R),all:R=>{if(!Array.isArray(R))throw new Error("argument must be an array of promises");return Promise.all(R.map(N=>Promise.resolve(N)))},resolve:R=>Promise.resolve(R)})}close(){this.thread.lua.module.removeFunction(this.gcPointer)}pushValue(i,c){return Promise.resolve(c.target)!==c.target&&typeof c.target.then!="function"?!1:super.pushValue(i,c)}}function he(Z,i){return new He(Z,i)}function le(Z,i){return new k(Z,i||{})}class De extends F{constructor(i){if(super(i,"js_proxy"),this.gcPointer=i.lua.module.addFunction(c=>{const R=i.lua.luaL_checkudata(c,1,this.name),N=i.lua.module.getValue(R,"*");return i.lua.unref(N),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const c=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,c,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,c,"__gc"),i.pushValue((R,N)=>{switch(typeof N){case"number":N=N-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}const ne=R[N];return typeof ne=="function"?pe(ne,{self:R}):ne}),i.lua.lua_setfield(i.address,c,"__index"),i.pushValue((R,N,ne)=>{switch(typeof N){case"number":N=N-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}R[N]=ne}),i.lua.lua_setfield(i.address,c,"__newindex"),i.pushValue(R=>{var N,ne;return(ne=(N=R.toString)===null||N===void 0?void 0:N.call(R))!==null&&ne!==void 0?ne:typeof R}),i.lua.lua_setfield(i.address,c,"__tostring"),i.pushValue(R=>R.length||0),i.lua.lua_setfield(i.address,c,"__len"),i.pushValue(R=>{const N=Object.getOwnPropertyNames(R);let ne=0;return q.of(()=>{const Re=q.of(N[ne],R[N[ne]]);return ne++,Re},R,null)}),i.lua.lua_setfield(i.address,c,"__pairs"),i.pushValue((R,N)=>R===N),i.lua.lua_setfield(i.address,c,"__eq"),i.pushValue((R,...N)=>(N[0]===R&&N.shift(),R(...N))),i.lua.lua_setfield(i.address,c,"__call")}i.lua.lua_pop(i.address,1)}isType(i,c,R,N){return R===r.LuaType.Userdata&&N===this.name}getValue(i,c){const R=i.lua.lua_touserdata(i.address,c),N=i.lua.module.getValue(R,"*");return i.lua.getRef(N)}pushValue(i,c){var R;const{target:N,options:ne}=c;if(ne.proxy===void 0){if(N==null||typeof N!="object"&&!(typeof N=="function"&&((R=N.prototype)===null||R===void 0?void 0:R.constructor)===N&&N.toString().startsWith("class "))||Promise.resolve(N)===N||typeof N.then=="function")return!1}else if(ne.proxy===!1)return!1;return ne.metatable&&!(ne.metatable instanceof k)?(c.options.metatable=le(ne.metatable,{proxy:!1}),!1):super.pushValue(i,c)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function we(Z){return new De(Z)}class be extends F{constructor(i){super(i,"js_table")}close(){}isType(i,c,R){return R===r.LuaType.Table}getValue(i,c,R){const N=R||new Map,ne=i.lua.lua_topointer(i.address,c);let Re=N.get(ne);if(!Re){const Ne=this.readTableKeys(i,c);Re=Ne.length>0&&Ne.every((oe,ge)=>oe===String(ge+1))?[]:{},N.set(ne,Re),this.readTableValues(i,c,N,Re)}return Re}pushValue(i,{target:c},R){if(typeof c!="object"||c===null)return!1;const N=R||new Map,ne=N.get(c);if(ne!==void 0)return i.lua.lua_rawgeti(i.address,v,BigInt(ne)),!0;try{const Re=i.getTop()+1,Ne=(Le,oe)=>{i.lua.lua_createtable(i.address,Le,oe);const ge=i.lua.luaL_ref(i.address,v);N.set(c,ge),i.lua.lua_rawgeti(i.address,v,BigInt(ge))};if(Array.isArray(c)){Ne(c.length,0);for(let Le=0;Le<c.length;Le++)i.pushValue(Le+1,N),i.pushValue(c[Le],N),i.lua.lua_settable(i.address,Re)}else{Ne(0,Object.getOwnPropertyNames(c).length);for(const Le in c)i.pushValue(Le,N),i.pushValue(c[Le],N),i.lua.lua_settable(i.address,Re)}}finally{if(R===void 0)for(const Re of N.values())i.lua.luaL_unref(i.address,v,Re)}return!0}readTableKeys(i,c){const R=[];for(i.lua.lua_pushnil(i.address);i.lua.lua_next(i.address,c);){const N=i.indexToString(-2);R.push(N),i.pop()}return R}readTableValues(i,c,R,N){const ne=Array.isArray(N);for(i.lua.lua_pushnil(i.address);i.lua.lua_next(i.address,c);){const Re=i.indexToString(-2),Ne=i.getValue(-1,void 0,R);ne?N.push(Ne):N[Re]=Ne,i.pop()}}}function Ke(Z){return new be(Z)}function qe(Z){return new k(Z,{reference:!0})}class Oe extends F{constructor(i){if(super(i,"js_userdata"),this.gcPointer=i.lua.module.addFunction(c=>{const R=i.lua.luaL_checkudata(c,1,this.name),N=i.lua.module.getValue(R,"*");return i.lua.unref(N),r.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const c=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,c,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,c,"__gc")}i.lua.lua_pop(i.address,1)}isType(i,c,R,N){return R===r.LuaType.Userdata&&N===this.name}getValue(i,c){const R=i.lua.lua_touserdata(i.address,c),N=i.lua.module.getValue(R,"*");return i.lua.getRef(N)}pushValue(i,c){return c.options.reference?super.pushValue(i,c):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function We(Z){return new Oe(Z)}class sn{constructor(i,{openStandardLibs:c=!0,injectObjects:R=!1,enableProxy:N=!0,traceAllocations:ne=!1,functionTimeout:Re=void 0}={}){this.cmodule=i,this.global=new Y(this.cmodule,ne),this.global.registerTypeExtension(0,Ke(this.global)),this.global.registerTypeExtension(0,ae(this.global,{functionTimeout:Re})),this.global.registerTypeExtension(1,he(this.global,R)),R&&this.global.registerTypeExtension(5,$(this.global)),N?this.global.registerTypeExtension(3,we(this.global)):this.global.registerTypeExtension(1,ie(this.global,R)),this.global.registerTypeExtension(4,We(this.global)),c&&this.cmodule.luaL_openlibs(this.global.address)}doString(i){return this.callByteCode(c=>c.loadString(i))}doFile(i){return this.callByteCode(c=>c.loadFile(i))}doStringSync(i){return this.global.loadString(i),this.global.runSync()[0]}doFileSync(i){return this.global.loadFile(i),this.global.runSync()[0]}async callByteCode(i){const c=this.global.newThread(),R=this.global.getTop();try{i(c);const N=await c.run(0);return N.length>0?(this.cmodule.lua_xmove(c.address,this.global.address,N.length),this.global.getValue(this.global.getTop()-N.length+1)):void 0}finally{this.global.remove(R)}}}var Ge=(()=>{var Z=typeof document>"u"&&typeof location>"u"?hi("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:l&&l.src||new URL("index.js",document.baseURI).href;return(async function(i={}){var c=i,R,N;c.ready=new Promise((t,s)=>{R=t,N=s}),"_malloc _free _realloc _luaL_checkversion_ _luaL_getmetafield _luaL_callmeta _luaL_tolstring _luaL_argerror _luaL_typeerror _luaL_checklstring _luaL_optlstring _luaL_checknumber _luaL_optnumber _luaL_checkinteger _luaL_optinteger _luaL_checkstack _luaL_checktype _luaL_checkany _luaL_newmetatable _luaL_setmetatable _luaL_testudata _luaL_checkudata _luaL_where _luaL_fileresult _luaL_execresult _luaL_ref _luaL_unref _luaL_loadfilex _luaL_loadbufferx _luaL_loadstring _luaL_newstate _luaL_len _luaL_addgsub _luaL_gsub _luaL_setfuncs _luaL_getsubtable _luaL_traceback _luaL_requiref _luaL_buffinit _luaL_prepbuffsize _luaL_addlstring _luaL_addstring _luaL_addvalue _luaL_pushresult _luaL_pushresultsize _luaL_buffinitsize _lua_newstate _lua_close _lua_newthread _lua_resetthread _lua_atpanic _lua_version _lua_absindex _lua_gettop _lua_settop _lua_pushvalue _lua_rotate _lua_copy _lua_checkstack _lua_xmove _lua_isnumber _lua_isstring _lua_iscfunction _lua_isinteger _lua_isuserdata _lua_type _lua_typename _lua_tonumberx _lua_tointegerx _lua_toboolean _lua_tolstring _lua_rawlen _lua_tocfunction _lua_touserdata _lua_tothread _lua_topointer _lua_arith _lua_rawequal _lua_compare _lua_pushnil _lua_pushnumber _lua_pushinteger _lua_pushlstring _lua_pushstring _lua_pushcclosure _lua_pushboolean _lua_pushlightuserdata _lua_pushthread _lua_getglobal _lua_gettable _lua_getfield _lua_geti _lua_rawget _lua_rawgeti _lua_rawgetp _lua_createtable _lua_newuserdatauv _lua_getmetatable _lua_getiuservalue _lua_setglobal _lua_settable _lua_setfield _lua_seti _lua_rawset _lua_rawseti _lua_rawsetp _lua_setmetatable _lua_setiuservalue _lua_callk _lua_pcallk _lua_load _lua_dump _lua_yieldk _lua_resume _lua_status _lua_isyieldable _lua_setwarnf _lua_warning _lua_error _lua_next _lua_concat _lua_len _lua_stringtonumber _lua_getallocf _lua_setallocf _lua_toclose _lua_closeslot _lua_getstack _lua_getinfo _lua_getlocal _lua_setlocal _lua_getupvalue _lua_setupvalue _lua_upvalueid _lua_upvaluejoin _lua_sethook _lua_gethook _lua_gethookmask _lua_gethookcount _lua_setcstacklimit _luaopen_base _luaopen_coroutine _luaopen_table _luaopen_io _luaopen_os _luaopen_string _luaopen_utf8 _luaopen_math _luaopen_debug _luaopen_package _luaL_openlibs _memory ___indirect_function_table _fflush onRuntimeInitialized".split(" ").forEach(t=>{Object.getOwnPropertyDescriptor(c.ready,t)||Object.defineProperty(c.ready,t,{get:()=>ln("You are getting "+t+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js"),set:()=>ln("You are setting "+t+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js")})});var ne=Object.assign({},c),Re="./this.program",Ne=(t,s)=>{throw s},Le=typeof window=="object",oe=typeof importScripts=="function",ge=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",Be=!Le&&!ge&&!oe;if(c.ENVIRONMENT)throw Error("Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)");var ye="",z,ve,Te;if(ge){if(typeof process>"u"||!process.release||process.release.name!=="node")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var hn=process.versions.node,dn=hn.split(".").slice(0,3);if(dn=1e4*dn[0]+100*dn[1]+1*dn[2].split("-")[0],16e4>dn)throw Error("This emscripten-generated code requires node v16.0.0 (detected v"+hn+")");const{createRequire:t}=await wp(async()=>{const{createRequire:s}=await Promise.resolve().then(()=>qb);return{createRequire:s}},void 0);var Zn=t(typeof document>"u"&&typeof location>"u"?hi("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:l&&l.src||new URL("index.js",document.baseURI).href),xt=Zn("fs"),yr=Zn("path");oe?ye=yr.dirname(ye)+"/":ye=Zn("url").fileURLToPath(new URL("./",typeof document>"u"&&typeof location>"u"?hi("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:l&&l.src||new URL("index.js",document.baseURI).href)),z=(s,u)=>(s=Mn(s)?new URL(s):yr.normalize(s),xt.readFileSync(s,u?void 0:"utf8")),Te=s=>(s=z(s,!0),s.buffer||(s=new Uint8Array(s)),Ye(s.buffer),s),ve=(s,u,m,x=!0)=>{s=Mn(s)?new URL(s):yr.normalize(s),xt.readFile(s,x?void 0:"utf8",(I,re)=>{I?m(I):u(x?re.buffer:re)})},!c.thisProgram&&1<process.argv.length&&(Re=process.argv[1].replace(/\\/g,"/")),process.argv.slice(2),Ne=(s,u)=>{throw process.exitCode=s,u},c.inspect=()=>"[Emscripten Module object]"}else if(Be){if(typeof process=="object"&&typeof Zn=="function"||typeof window=="object"||typeof importScripts=="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");typeof read<"u"&&(z=read),Te=t=>typeof readbuffer=="function"?new Uint8Array(readbuffer(t)):(t=read(t,"binary"),Ye(typeof t=="object"),t),ve=(t,s)=>{setTimeout(()=>s(Te(t)))},typeof clearTimeout>"u"&&(globalThis.clearTimeout=()=>{}),typeof setTimeout>"u"&&(globalThis.setTimeout=t=>typeof t=="function"?t():ln()),typeof quit=="function"&&(Ne=(t,s)=>{throw setTimeout(()=>{if(!(s instanceof at)){let u=s;s&&typeof s=="object"&&s.stack&&(u=[s,s.stack]),gt(`exiting due to exception: ${u}`)}quit(t)}),s}),typeof print<"u"&&(typeof console>"u"&&(console={}),console.log=print,console.warn=console.error=typeof printErr<"u"?printErr:print)}else if(Le||oe){if(oe?ye=self.location.href:typeof document<"u"&&document.currentScript&&(ye=document.currentScript.src),Z&&(ye=Z),ye.indexOf("blob:")!==0?ye=ye.substr(0,ye.replace(/[?#].*/,"").lastIndexOf("/")+1):ye="",typeof window!="object"&&typeof importScripts!="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");z=t=>{var s=new XMLHttpRequest;return s.open("GET",t,!1),s.send(null),s.responseText},oe&&(Te=t=>{var s=new XMLHttpRequest;return s.open("GET",t,!1),s.responseType="arraybuffer",s.send(null),new Uint8Array(s.response)}),ve=(t,s,u)=>{var m=new XMLHttpRequest;m.open("GET",t,!0),m.responseType="arraybuffer",m.onload=()=>{m.status==200||m.status==0&&m.response?s(m.response):u()},m.onerror=u,m.send(null)}}else throw Error("environment detection error");var St=console.log.bind(console),gt=console.error.bind(console);Object.assign(c,ne),ne=null,Se("ENVIRONMENT"),Se("GL_MAX_TEXTURE_IMAGE_UNITS"),Se("SDL_canPlayWithWebAudio"),Se("SDL_numSimultaneouslyQueuedBuffers"),Se("INITIAL_MEMORY"),Se("wasmMemory"),Se("arguments"),Se("buffer"),Se("canvas"),Se("doNotCaptureKeyboard"),Se("dynamicLibraries"),Se("elementPointerLock"),Se("extraStackTrace"),Se("forcedAspectRatio"),Se("instantiateWasm"),Se("keyboardListeningElement"),Se("freePreloadedMediaOnUse"),Se("loadSplitModule"),Se("logReadFiles"),Se("mainScriptUrlOrBlob"),Se("mem"),Se("monitorRunDependencies"),Se("noExitRuntime"),Se("noInitialRun"),Se("onAbort"),Se("onCustomMessage"),Se("onExit"),Se("onFree"),Se("onFullScreen"),Se("onMalloc"),Se("onRealloc"),Se("onRuntimeInitialized"),Se("postMainLoop"),Se("postRun"),Se("preInit"),Se("preMainLoop"),Se("preinitializedWebGLContext"),Se("memoryInitializerRequest"),Se("preloadPlugins"),Se("print"),Se("printErr"),Se("quit"),Se("setStatus"),Se("statusMessage"),Se("stderr"),Se("stdin"),Se("stdout"),Se("thisProgram"),Se("wasm"),Se("wasmBinary"),Se("websocket"),Se("fetchSettings"),en("arguments","arguments_"),en("thisProgram","thisProgram"),en("quit","quit_"),Ye(typeof c.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),Ye(typeof c.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),Ye(typeof c.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),Ye(typeof c.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),Ye(typeof c.read>"u","Module.read option was removed (modify read_ in JS)"),Ye(typeof c.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),Ye(typeof c.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),Ye(typeof c.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),Ye(typeof c.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),en("asm","wasmExports"),en("read","read_"),en("readAsync","readAsync"),en("readBinary","readBinary"),en("setWindowTitle","setWindowTitle"),Ye(!Be,"shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable."),en("wasmBinary","wasmBinary"),typeof WebAssembly!="object"&&ln("no native wasm support detected");var Mr,Hr=!1;function Ye(t,s){t||ln("Assertion failed"+(s?": "+s:""))}var bt,sa,la,J,Ee,ft,Yt,dr;function Lt(){var t=Mr.buffer;c.HEAP8=bt=new Int8Array(t),c.HEAP16=la=new Int16Array(t),c.HEAPU8=sa=new Uint8Array(t),c.HEAPU16=new Uint16Array(t),c.HEAP32=J=new Int32Array(t),c.HEAPU32=Ee=new Uint32Array(t),c.HEAPF32=ft=new Float32Array(t),c.HEAPF64=dr=new Float64Array(t),c.HEAP64=Yt=new BigInt64Array(t),c.HEAPU64=new BigUint64Array(t)}Ye(!c.STACK_SIZE,"STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),Ye(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support"),Ye(!c.wasmMemory,"Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),Ye(!c.INITIAL_MEMORY,"Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");function Kr(){if(!Hr){var t=Jt();t==0&&(t+=4);var s=Ee[t>>2],u=Ee[t+4>>2];s==34821223&&u==2310721022||ln(`Stack overflow! Stack cookie has been overwritten at ${Wn(t)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Wn(u)} ${Wn(s)}`),Ee[0]!=1668509029&&ln("Runtime error: The application has corrupted its heap memory area (address zero)!")}}var Jr=new Int16Array(1),Qr=new Int8Array(Jr.buffer);if(Jr[0]=25459,Qr[0]!==115||Qr[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)";var _e=[],xe=[],Qe=[],H=!1;Ye(Math.imul,"This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),Ye(Math.fround,"This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),Ye(Math.clz32,"This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),Ye(Math.trunc,"This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");var me=0,Fe=null,tn=null,Ue={};function Hn(t){for(var s=t;;){if(!Ue[t])return t;t=s+Math.random()}}function Nn(t){me++,t?(Ye(!Ue[t]),Ue[t]=1,Fe===null&&typeof setInterval<"u"&&(Fe=setInterval(()=>{if(Hr)clearInterval(Fe),Fe=null;else{var s=!1,u;for(u in Ue)s||(s=!0,gt("still waiting on run dependencies:")),gt(`dependency: ${u}`);s&&gt("(end of list)")}},1e4))):gt("warning: run dependency added without ID")}function Gn(t){me--,t?(Ye(Ue[t]),delete Ue[t]):gt("warning: run dependency removed without ID"),me==0&&(Fe!==null&&(clearInterval(Fe),Fe=null),tn&&(t=tn,tn=null,t()))}function ln(t){throw t="Aborted("+t+")",gt(t),Hr=!0,t=new WebAssembly.RuntimeError(t),N(t),t}var Tn=t=>t.startsWith("data:application/octet-stream;base64,"),Mn=t=>t.startsWith("file://");function B(t){return function(){Ye(H,`native function \`${t}\` called before runtime initialization`);var s=ua[t];return Ye(s,`exported native function \`${t}\` not found`),s.apply(null,arguments)}}var Pn;if(c.locateFile){if(Pn="glue.wasm",!Tn(Pn)){var _n=Pn;Pn=c.locateFile?c.locateFile(_n,ye):ye+_n}}else Pn=new URL("glue.wasm",typeof document>"u"&&typeof location>"u"?hi("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:l&&l.src||new URL("index.js",document.baseURI).href).href;function qn(t){if(Te)return Te(t);throw"both async and sync fetching of the wasm failed"}function ct(t){if(Le||oe){if(typeof fetch=="function"&&!Mn(t))return fetch(t,{credentials:"same-origin"}).then(s=>{if(!s.ok)throw"failed to load wasm binary file at '"+t+"'";return s.arrayBuffer()}).catch(()=>qn(t));if(ve)return new Promise((s,u)=>{ve(t,m=>s(new Uint8Array(m)),u)})}return Promise.resolve().then(()=>qn(t))}function Ct(t,s,u){return ct(t).then(m=>WebAssembly.instantiate(m,s)).then(m=>m).then(u,m=>{gt(`failed to asynchronously prepare wasm: ${m}`),Mn(Pn)&&gt(`warning: Loading from a file URI (${Pn}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),ln(m)})}function zn(t,s){var u=Pn;return typeof WebAssembly.instantiateStreaming!="function"||Tn(u)||Mn(u)||ge||typeof fetch!="function"?Ct(u,t,s):fetch(u,{credentials:"same-origin"}).then(m=>WebAssembly.instantiateStreaming(m,t).then(s,function(x){return gt(`wasm streaming compile failed: ${x}`),gt("falling back to ArrayBuffer instantiation"),Ct(u,t,s)}))}function en(t,s){Object.getOwnPropertyDescriptor(c,t)||Object.defineProperty(c,t,{configurable:!0,get(){ln(`\`Module.${t}\` has been replaced by \`${s}\` (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)`)}})}function Se(t){Object.getOwnPropertyDescriptor(c,t)&&ln(`\`Module.${t}\` was supplied but \`${t}\` not included in INCOMING_MODULE_JS_API`)}function Ze(t){return t==="FS_createPath"||t==="FS_createDataFile"||t==="FS_createPreloadedFile"||t==="FS_unlink"||t==="addRunDependency"||t==="FS_createLazyFile"||t==="FS_createDevice"||t==="removeRunDependency"}function kn(t,s){typeof globalThis<"u"&&Object.defineProperty(globalThis,t,{configurable:!0,get(){Xn(`\`${t}\` is not longer defined by emscripten. ${s}`)}})}kn("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),kn("asm","Please use wasmExports instead");function Kn(t){Object.getOwnPropertyDescriptor(c,t)||Object.defineProperty(c,t,{configurable:!0,get(){var s=`'${t}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;Ze(t)&&(s+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),ln(s)}})}function at(t){this.name="ExitStatus",this.message=`Program terminated with exit(${t})`,this.status=t}var Wn=t=>(Ye(typeof t=="number"),"0x"+(t>>>0).toString(16).padStart(8,"0")),Xn=t=>{In||(In={}),In[t]||(In[t]=1,ge&&(t="warning: "+t),gt(t))},In,xn=(t,s)=>{for(var u=0,m=t.length-1;0<=m;m--){var x=t[m];x==="."?t.splice(m,1):x===".."?(t.splice(m,1),u++):u&&(t.splice(m,1),u--)}if(s)for(;u;u--)t.unshift("..");return t},An=t=>{var s=t.charAt(0)==="/",u=t.substr(-1)==="/";return(t=xn(t.split("/").filter(m=>!!m),!s).join("/"))||s||(t="."),t&&u&&(t+="/"),(s?"/":"")+t},st=t=>{var s=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(t).slice(1);return t=s[0],s=s[1],!t&&!s?".":(s&&(s=s.substr(0,s.length-1)),t+s)},rn=t=>{if(t==="/")return"/";t=An(t),t=t.replace(/\/$/,"");var s=t.lastIndexOf("/");return s===-1?t:t.substr(s+1)},vn=(t,s)=>An(t+"/"+s),et=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return u=>crypto.getRandomValues(u);if(ge)try{var t=Zn("crypto");if(t.randomFillSync)return u=>t.randomFillSync(u);var s=t.randomBytes;return u=>(u.set(s(u.byteLength)),u)}catch{}ln("no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };")},gn=t=>(gn=et())(t);function Jn(){for(var t="",s=!1,u=arguments.length-1;-1<=u&&!s;u--){if(s=0<=u?arguments[u]:M.cwd(),typeof s!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!s)return"";t=s+"/"+t,s=s.charAt(0)==="/"}return t=xn(t.split("/").filter(m=>!!m),!s).join("/"),(s?"/":"")+t||"."}var nr=(t,s)=>{function u(re){for(var Ce=0;Ce<re.length&&re[Ce]==="";Ce++);for(var Xe=re.length-1;0<=Xe&&re[Xe]==="";Xe--);return Ce>Xe?[]:re.slice(Ce,Xe-Ce+1)}t=Jn(t).substr(1),s=Jn(s).substr(1),t=u(t.split("/")),s=u(s.split("/"));for(var m=Math.min(t.length,s.length),x=m,I=0;I<m;I++)if(t[I]!==s[I]){x=I;break}for(m=[],I=x;I<t.length;I++)m.push("..");return m=m.concat(s.slice(x)),m.join("/")},yt=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,fn=(t,s)=>{for(var u=s+NaN,m=s;t[m]&&!(m>=u);)++m;if(16<m-s&&t.buffer&&yt)return yt.decode(t.subarray(s,m));for(u="";s<m;){var x=t[s++];if(x&128){var I=t[s++]&63;if((x&224)==192)u+=String.fromCharCode((x&31)<<6|I);else{var re=t[s++]&63;(x&240)==224?x=(x&15)<<12|I<<6|re:((x&248)!=240&&Xn("Invalid UTF-8 leading byte "+Wn(x)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),x=(x&7)<<18|I<<12|re<<6|t[s++]&63),65536>x?u+=String.fromCharCode(x):(x-=65536,u+=String.fromCharCode(55296|x>>10,56320|x&1023))}}else u+=String.fromCharCode(x)}return u},Rn=[],Ln=t=>{for(var s=0,u=0;u<t.length;++u){var m=t.charCodeAt(u);127>=m?s++:2047>=m?s+=2:55296<=m&&57343>=m?(s+=4,++u):s+=3}return s},lt=(t,s,u,m)=>{if(Ye(typeof t=="string",`stringToUTF8Array expects a string (got ${typeof t})`),!(0<m))return 0;var x=u;m=u+m-1;for(var I=0;I<t.length;++I){var re=t.charCodeAt(I);if(55296<=re&&57343>=re){var Ce=t.charCodeAt(++I);re=65536+((re&1023)<<10)|Ce&1023}if(127>=re){if(u>=m)break;s[u++]=re}else{if(2047>=re){if(u+1>=m)break;s[u++]=192|re>>6}else{if(65535>=re){if(u+2>=m)break;s[u++]=224|re>>12}else{if(u+3>=m)break;1114111<re&&Xn("Invalid Unicode code point "+Wn(re)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),s[u++]=240|re>>18,s[u++]=128|re>>12&63}s[u++]=128|re>>6&63}s[u++]=128|re&63}}return s[u]=0,u-x};function tr(t,s){var u=Array(Ln(t)+1);return t=lt(t,u,0,u.length),s&&(u.length=t),u}var Ft=[];function Vt(t,s){Ft[t]={input:[],output:[],K:s},nt(t,Ur)}var Ur={open(t){var s=Ft[t.node.rdev];if(!s)throw new M.g(43);t.tty=s,t.seekable=!1},close(t){t.tty.K.fsync(t.tty)},fsync(t){t.tty.K.fsync(t.tty)},read(t,s,u,m){if(!t.tty||!t.tty.K.ra)throw new M.g(60);for(var x=0,I=0;I<m;I++){try{var re=t.tty.K.ra(t.tty)}catch{throw new M.g(29)}if(re===void 0&&x===0)throw new M.g(6);if(re==null)break;x++,s[u+I]=re}return x&&(t.node.timestamp=Date.now()),x},write(t,s,u,m){if(!t.tty||!t.tty.K.ia)throw new M.g(60);try{for(var x=0;x<m;x++)t.tty.K.ia(t.tty,s[u+x])}catch{throw new M.g(29)}return m&&(t.node.timestamp=Date.now()),x}},ya={ra(){e:{if(!Rn.length){var t=null;if(ge){var s=Buffer.alloc(256),u=0,m=process.stdin.fd;try{u=xt.readSync(m,s)}catch(x){if(x.toString().includes("EOF"))u=0;else throw x}0<u?t=s.slice(0,u).toString("utf-8"):t=null}else typeof window<"u"&&typeof window.prompt=="function"?(t=window.prompt("Input: "),t!==null&&(t+=`
`)):typeof readline=="function"&&(t=readline(),t!==null&&(t+=`
`));if(!t){t=null;break e}Rn=tr(t,!0)}t=Rn.shift()}return t},ia(t,s){s===null||s===10?(St(fn(t.output,0)),t.output=[]):s!=0&&t.output.push(s)},fsync(t){t.output&&0<t.output.length&&(St(fn(t.output,0)),t.output=[])},Ia(){return{ab:25856,cb:5,$a:191,bb:35387,Za:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Ja(){return 0},Ka(){return[24,80]}},pt={ia(t,s){s===null||s===10?(gt(fn(t.output,0)),t.output=[]):s!=0&&t.output.push(s)},fsync(t){t.output&&0<t.output.length&&(gt(fn(t.output,0)),t.output=[])}},Ar=()=>{ln("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")};function zr(t,s){var u=t.m?t.m.length:0;u>=s||(s=Math.max(s,u*(1048576>u?2:1.125)>>>0),u!=0&&(s=Math.max(s,256)),u=t.m,t.m=new Uint8Array(s),0<t.o&&t.m.set(u.subarray(0,t.o),0))}var on={G:null,s(){return on.createNode(null,"/",16895,0)},createNode(t,s,u,m){if((u&61440)===24576||M.isFIFO(u))throw new M.g(63);return on.G||(on.G={dir:{node:{C:on.h.C,v:on.h.v,lookup:on.h.lookup,J:on.h.J,rename:on.h.rename,unlink:on.h.unlink,rmdir:on.h.rmdir,readdir:on.h.readdir,symlink:on.h.symlink},stream:{D:on.l.D}},file:{node:{C:on.h.C,v:on.h.v},stream:{D:on.l.D,read:on.l.read,write:on.l.write,T:on.l.T,S:on.l.S,V:on.l.V}},link:{node:{C:on.h.C,v:on.h.v,readlink:on.h.readlink},stream:{}},na:{node:{C:on.h.C,v:on.h.v},stream:M.Da}}),u=M.createNode(t,s,u,m),un(u.mode)?(u.h=on.G.dir.node,u.l=on.G.dir.stream,u.m={}):M.isFile(u.mode)?(u.h=on.G.file.node,u.l=on.G.file.stream,u.o=0,u.m=null):(u.mode&61440)===40960?(u.h=on.G.link.node,u.l=on.G.link.stream):(u.mode&61440)===8192&&(u.h=on.G.na.node,u.l=on.G.na.stream),u.timestamp=Date.now(),t&&(t.m[s]=u,t.timestamp=u.timestamp),u},lb(t){return t.m?t.m.subarray?t.m.subarray(0,t.o):new Uint8Array(t.m):new Uint8Array(0)},h:{C(t){var s={};return s.dev=(t.mode&61440)===8192?t.id:1,s.ino=t.id,s.mode=t.mode,s.nlink=1,s.uid=0,s.gid=0,s.rdev=t.rdev,un(t.mode)?s.size=4096:M.isFile(t.mode)?s.size=t.o:(t.mode&61440)===40960?s.size=t.link.length:s.size=0,s.atime=new Date(t.timestamp),s.mtime=new Date(t.timestamp),s.ctime=new Date(t.timestamp),s.Ba=4096,s.blocks=Math.ceil(s.size/s.Ba),s},v(t,s){if(s.mode!==void 0&&(t.mode=s.mode),s.timestamp!==void 0&&(t.timestamp=s.timestamp),s.size!==void 0&&(s=s.size,t.o!=s))if(s==0)t.m=null,t.o=0;else{var u=t.m;t.m=new Uint8Array(s),u&&t.m.set(u.subarray(0,Math.min(s,t.o))),t.o=s}},lookup(){throw M.da[44]},J(t,s,u,m){return on.createNode(t,s,u,m)},rename(t,s,u){if(un(t.mode)){try{var m=Fn(s,u)}catch{}if(m)for(var x in m.m)throw new M.g(55)}delete t.parent.m[t.name],t.parent.timestamp=Date.now(),t.name=u,s.m[u]=t,s.timestamp=t.parent.timestamp,t.parent=s},unlink(t,s){delete t.m[s],t.timestamp=Date.now()},rmdir(t,s){var u=Fn(t,s),m;for(m in u.m)throw new M.g(55);delete t.m[s],t.timestamp=Date.now()},readdir(t){var s=[".",".."],u;for(u in t.m)t.m.hasOwnProperty(u)&&s.push(u);return s},symlink(t,s,u){return t=on.createNode(t,s,41471,0),t.link=u,t},readlink(t){if((t.mode&61440)!==40960)throw new M.g(28);return t.link}},l:{read(t,s,u,m,x){var I=t.node.m;if(x>=t.node.o)return 0;if(t=Math.min(t.node.o-x,m),Ye(0<=t),8<t&&I.subarray)s.set(I.subarray(x,x+t),u);else for(m=0;m<t;m++)s[u+m]=I[x+m];return t},write(t,s,u,m,x,I){if(Ye(!(s instanceof ArrayBuffer)),s.buffer===bt.buffer&&(I=!1),!m)return 0;if(t=t.node,t.timestamp=Date.now(),s.subarray&&(!t.m||t.m.subarray)){if(I)return Ye(x===0,"canOwn must imply no weird position inside the file"),t.m=s.subarray(u,u+m),t.o=m;if(t.o===0&&x===0)return t.m=s.slice(u,u+m),t.o=m;if(x+m<=t.o)return t.m.set(s.subarray(u,u+m),x),m}if(zr(t,x+m),t.m.subarray&&s.subarray)t.m.set(s.subarray(u,u+m),x);else for(I=0;I<m;I++)t.m[x+I]=s[u+I];return t.o=Math.max(t.o,x+m),m},D(t,s,u){if(u===1?s+=t.position:u===2&&M.isFile(t.node.mode)&&(s+=t.node.o),0>s)throw new M.g(28);return s},T(t,s,u){zr(t.node,s+u),t.node.o=Math.max(t.node.o,s+u)},S(t,s,u,m,x){if(!M.isFile(t.node.mode))throw new M.g(43);if(t=t.node.m,x&2||t.buffer!==bt.buffer){if((0<u||u+s<t.length)&&(t.subarray?t=t.subarray(u,u+s):t=Array.prototype.slice.call(t,u,u+s)),u=!0,s=Ar(),!s)throw new M.g(48);bt.set(t,s)}else u=!1,s=t.byteOffset;return{Ra:s,Aa:u}},V(t,s,u,m){return on.l.write(t,s,0,m,u,!1),0}}},Br=(t,s,u)=>{var m=Hn(`al ${t}`);ve(t,x=>{Ye(x,`Loading data file "${t}" failed (no arrayBuffer).`),s(new Uint8Array(x)),m&&Gn(m)},()=>{if(u)u();else throw`Loading data file "${t}" failed.`}),m&&Nn(m)},Zr=[],Ga=(t,s,u,m)=>{typeof Browser<"u"&&Browser.R();var x=!1;return Zr.forEach(I=>{!x&&I.canHandle(s)&&(I.handle(t,s,u,m),x=!0)}),x},Da=(t,s)=>{var u=0;return t&&(u|=365),s&&(u|=146),u},es={0:"Success",1:"Arg list too long",2:"Permission denied",3:"Address already in use",4:"Address not available",5:"Address family not supported by protocol family",6:"No more processes",7:"Socket already connected",8:"Bad file number",9:"Trying to read unreadable message",10:"Mount device busy",11:"Operation canceled",12:"No children",13:"Connection aborted",14:"Connection refused",15:"Connection reset by peer",16:"File locking deadlock error",17:"Destination address required",18:"Math arg out of domain of func",19:"Quota exceeded",20:"File exists",21:"Bad address",22:"File too large",23:"Host is unreachable",24:"Identifier removed",25:"Illegal byte sequence",26:"Connection already in progress",27:"Interrupted system call",28:"Invalid argument",29:"I/O error",30:"Socket is already connected",31:"Is a directory",32:"Too many symbolic links",33:"Too many open files",34:"Too many links",35:"Message too long",36:"Multihop attempted",37:"File or path name too long",38:"Network interface is not configured",39:"Connection reset by network",40:"Network is unreachable",41:"Too many open files in system",42:"No buffer space available",43:"No such device",44:"No such file or directory",45:"Exec format error",46:"No record locks available",47:"The link has been severed",48:"Not enough core",49:"No message of desired type",50:"Protocol not available",51:"No space left on device",52:"Function not implemented",53:"Socket is not connected",54:"Not a directory",55:"Directory not empty",56:"State not recoverable",57:"Socket operation on non-socket",59:"Not a typewriter",60:"No such device or address",61:"Value too large for defined data type",62:"Previous owner died",63:"Not super-user",64:"Broken pipe",65:"Protocol error",66:"Unknown protocol",67:"Protocol wrong type for socket",68:"Math result not representable",69:"Read only file system",70:"Illegal seek",71:"No such process",72:"Stale file handle",73:"Connection timed out",74:"Text file busy",75:"Cross-device link",100:"Device not a stream",101:"Bad font file fmt",102:"Invalid slot",103:"Invalid request code",104:"No anode",105:"Block device required",106:"Channel number out of range",107:"Level 3 halted",108:"Level 3 reset",109:"Link number out of range",110:"Protocol driver not attached",111:"No CSI structure available",112:"Level 2 halted",113:"Invalid exchange",114:"Invalid request descriptor",115:"Exchange full",116:"No data (for no delay io)",117:"Timer expired",118:"Out of streams resources",119:"Machine is not on the network",120:"Package not installed",121:"The object is remote",122:"Advertise error",123:"Srmount error",124:"Communication error on send",125:"Cross mount point (not really error)",126:"Given log. name not unique",127:"f.d. invalid for this operation",128:"Remote address changed",129:"Can   access a needed shared lib",130:"Accessing a corrupted shared lib",131:".lib section in a.out corrupted",132:"Attempting to link in too many libs",133:"Attempting to exec a shared library",135:"Streams pipe error",136:"Too many users",137:"Socket type not supported",138:"Not supported",139:"Protocol family not supported",140:"Can't send after socket shutdown",141:"Too many references",142:"Host is down",148:"No medium (in tape drive)",156:"Level 2 not synchronized"},ws={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},Ks=t=>t.replace(/\b_Z[\w\d_]+/g,function(s){return Xn("warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling"),s===s?s:s+" ["+s+"]"});function nt(t,s){M.pa[t]={l:s}}function un(t){return(t&61440)===16384}function Fn(t,s){var u;if(u=(u=G(t,"x"))?u:t.h.lookup?0:2)throw new M.g(u,t);for(u=M.F[Aa(t.id,s)];u;u=u.N){var m=u.name;if(u.parent.id===t.id&&m===s)return u}return M.lookup(t,s)}function it(t,s={}){if(t=Jn(t),!t)return{path:"",node:null};if(s=Object.assign({ba:!0,ka:0},s),8<s.ka)throw new M.g(32);t=t.split("/").filter(re=>!!re);for(var u=M.root,m="/",x=0;x<t.length;x++){var I=x===t.length-1;if(I&&s.parent)break;if(u=Fn(u,t[x]),m=An(m+"/"+t[x]),u.A&&(!I||I&&s.ba)&&(u=u.A.root),!I||s.B){for(I=0;(u.mode&61440)===40960;)if(u=M.readlink(m),m=Jn(st(m),u),u=it(m,{ka:s.ka+1}).node,40<I++)throw new M.g(32)}}return{path:m,node:u}}function $r(t){for(var s;;){if(M.Z(t))return t=t.s.ua,s?t[t.length-1]!=="/"?`${t}/${s}`:t+s:t;s=s?`${t.name}/${s}`:t.name,t=t.parent}}function Aa(t,s){for(var u=0,m=0;m<s.length;m++)u=(u<<5)-u+s.charCodeAt(m)|0;return(t+u>>>0)%M.F.length}function xs(t){var s=Aa(t.parent.id,t.name);t.N=M.F[s],M.F[s]=t}function A(t){var s=Aa(t.parent.id,t.name);if(M.F[s]===t)M.F[s]=t.N;else for(s=M.F[s];s;){if(s.N===t){s.N=t.N;break}s=s.N}}function U(t){var s=["r","w","rw"][t&3];return t&512&&(s+="w"),s}function G(t,s){if(M.ta)return 0;if(!s.includes("r")||t.mode&292){if(s.includes("w")&&!(t.mode&146)||s.includes("x")&&!(t.mode&73))return 2}else return 2;return 0}function $e(t,s){try{return Fn(t,s),20}catch{}return G(t,"wx")}function Ve(t,s,u){try{var m=Fn(t,s)}catch(x){return x.u}if(t=G(t,"wx"))return t;if(u){if(!un(m.mode))return 54;if(M.Z(m)||$r(m)===M.cwd())return 10}else if(un(m.mode))return 31;return 0}function mt(){for(var t=0;t<=M.xa;t++)if(!M.streams[t])return t;throw new M.g(33)}function Cn(t){if(t=M.qa(t),!t)throw new M.g(8);return t}function vr(t,s=-1){return M.X||(M.X=function(){this.I={}},M.X.prototype={},Object.defineProperties(M.X.prototype,{object:{get(){return this.node},set(u){this.node=u}},flags:{get(){return this.I.flags},set(u){this.I.flags=u}},position:{get(){return this.I.position},set(u){this.I.position=u}}})),t=Object.assign(new M.X,t),s==-1&&(s=mt()),t.fd=s,M.streams[s]=t}function oa(t){var s=[];for(t=[t];t.length;){var u=t.pop();s.push(u),t.push.apply(t,u.U)}return s}function Ra(t,s,u){return typeof u>"u"&&(u=s,s=438),M.J(t,s|8192,u)}function ns(){M.g||(M.g=function(t,s){this.name="ErrnoError",this.node=s,this.Sa=function(u){this.u=u;for(var m in ws)if(ws[m]===u){this.code=m;break}},this.Sa(t),this.message=es[t],this.stack&&(Object.defineProperty(this,"stack",{value:Error().stack,writable:!0}),this.stack=Ks(this.stack))},M.g.prototype=Error(),M.g.prototype.constructor=M.g,[44].forEach(t=>{M.da[t]=new M.g(t),M.da[t].stack="<generic error, no stack>"}))}function Ss(t,s){try{var u=it(t,{B:!s});t=u.path}catch{}var m={Z:!1,exists:!1,error:0,name:null,path:null,object:null,Oa:!1,Qa:null,Pa:null};try{u=it(t,{parent:!0}),m.Oa=!0,m.Qa=u.path,m.Pa=u.node,m.name=rn(t),u=it(t,{B:!s}),m.exists=!0,m.path=u.path,m.object=u.node,m.name=u.node.name,m.Z=u.path==="/"}catch(x){m.error=x.u}return m}function jr(t,s,u,m){return t=typeof t=="string"?t:$r(t),s=An(t+"/"+s),M.create(s,Da(u,m))}function rr(t){if(!(t.La||t.Ma||t.link||t.m)){if(typeof XMLHttpRequest<"u")throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");if(z)try{t.m=tr(z(t.url),!0),t.o=t.m.length}catch{throw new M.g(29)}else throw Error("Cannot load without read() or XMLHttpRequest.")}}var M={root:null,U:[],pa:{},streams:[],Na:1,F:null,oa:"/",Y:!1,ta:!0,g:null,da:{},Fa:null,W:0,createNode(t,s,u,m){return Ye(typeof t=="object"),t=new M.wa(t,s,u,m),xs(t),t},Z(t){return t===t.parent},isFile(t){return(t&61440)===32768},isFIFO(t){return(t&61440)===4096},isSocket(t){return(t&49152)===49152},xa:4096,qa:t=>M.streams[t],Da:{open(t){t.l=M.Ga(t.node.rdev).l,t.l.open&&t.l.open(t)},D(){throw new M.g(70)}},ha:t=>t>>8,nb:t=>t&255,M:(t,s)=>t<<8|s,Ga:t=>M.pa[t],va(t,s){function u(re){return Ye(0<M.W),M.W--,s(re)}function m(re){if(re){if(!m.Ea)return m.Ea=!0,u(re)}else++I>=x.length&&u(null)}typeof t=="function"&&(s=t,t=!1),M.W++,1<M.W&&gt(`warning: ${M.W} FS.syncfs operations in flight at once, probably just doing extra work`);var x=oa(M.root.s),I=0;x.forEach(re=>{if(!re.type.va)return m(null);re.type.va(re,t,m)})},s(t,s,u){if(typeof t=="string")throw t;var m=u==="/",x=!u;if(m&&M.root)throw new M.g(10);if(!m&&!x){var I=it(u,{ba:!1});if(u=I.path,I=I.node,I.A)throw new M.g(10);if(!un(I.mode))throw new M.g(54)}return s={type:t,rb:s,ua:u,U:[]},t=t.s(s),t.s=s,s.root=t,m?M.root=t:I&&(I.A=s,I.s&&I.s.U.push(s)),t},xb(t){if(t=it(t,{ba:!1}),!t.node.A)throw new M.g(28);t=t.node;var s=t.A,u=oa(s);Object.keys(M.F).forEach(m=>{for(m=M.F[m];m;){var x=m.N;u.includes(m.s)&&A(m),m=x}}),t.A=null,s=t.s.U.indexOf(s),Ye(s!==-1),t.s.U.splice(s,1)},lookup(t,s){return t.h.lookup(t,s)},J(t,s,u){var m=it(t,{parent:!0}).node;if(t=rn(t),!t||t==="."||t==="..")throw new M.g(28);var x=$e(m,t);if(x)throw new M.g(x);if(!m.h.J)throw new M.g(63);return m.h.J(m,t,s,u)},create(t,s){return M.J(t,(s!==void 0?s:438)&4095|32768,0)},mkdir(t,s){return M.J(t,(s!==void 0?s:511)&1023|16384,0)},ob(t,s){t=t.split("/");for(var u="",m=0;m<t.length;++m)if(t[m]){u+="/"+t[m];try{M.mkdir(u,s)}catch(x){if(x.u!=20)throw x}}},symlink(t,s){if(!Jn(t))throw new M.g(44);var u=it(s,{parent:!0}).node;if(!u)throw new M.g(44);s=rn(s);var m=$e(u,s);if(m)throw new M.g(m);if(!u.h.symlink)throw new M.g(63);return u.h.symlink(u,s,t)},rename(t,s){var u=st(t),m=st(s),x=rn(t),I=rn(s),re=it(t,{parent:!0}),Ce=re.node;if(re=it(s,{parent:!0}),re=re.node,!Ce||!re)throw new M.g(44);if(Ce.s!==re.s)throw new M.g(75);var Xe=Fn(Ce,x);if(t=nr(t,m),t.charAt(0)!==".")throw new M.g(28);if(t=nr(s,u),t.charAt(0)!==".")throw new M.g(55);try{var Me=Fn(re,I)}catch{}if(Xe!==Me){if(s=un(Xe.mode),x=Ve(Ce,x,s))throw new M.g(x);if(x=Me?Ve(re,I,s):$e(re,I))throw new M.g(x);if(!Ce.h.rename)throw new M.g(63);if(Xe.A||Me&&Me.A)throw new M.g(10);if(re!==Ce&&(x=G(Ce,"w")))throw new M.g(x);A(Xe);try{Ce.h.rename(Xe,re,I)}catch(je){throw je}finally{xs(Xe)}}},rmdir(t){var s=it(t,{parent:!0}).node;t=rn(t);var u=Fn(s,t),m=Ve(s,t,!0);if(m)throw new M.g(m);if(!s.h.rmdir)throw new M.g(63);if(u.A)throw new M.g(10);s.h.rmdir(s,t),A(u)},readdir(t){if(t=it(t,{B:!0}).node,!t.h.readdir)throw new M.g(54);return t.h.readdir(t)},unlink(t){var s=it(t,{parent:!0}).node;if(!s)throw new M.g(44);t=rn(t);var u=Fn(s,t),m=Ve(s,t,!1);if(m)throw new M.g(m);if(!s.h.unlink)throw new M.g(63);if(u.A)throw new M.g(10);s.h.unlink(s,t),A(u)},readlink(t){if(t=it(t).node,!t)throw new M.g(44);if(!t.h.readlink)throw new M.g(28);return Jn($r(t.parent),t.h.readlink(t))},stat(t,s){if(t=it(t,{B:!s}).node,!t)throw new M.g(44);if(!t.h.C)throw new M.g(63);return t.h.C(t)},lstat(t){return M.stat(t,!0)},chmod(t,s,u){if(t=typeof t=="string"?it(t,{B:!u}).node:t,!t.h.v)throw new M.g(63);t.h.v(t,{mode:s&4095|t.mode&-4096,timestamp:Date.now()})},lchmod(t,s){M.chmod(t,s,!0)},fchmod(t,s){t=Cn(t),M.chmod(t.node,s)},chown(t,s,u,m){if(t=typeof t=="string"?it(t,{B:!m}).node:t,!t.h.v)throw new M.g(63);t.h.v(t,{timestamp:Date.now()})},lchown(t,s,u){M.chown(t,s,u,!0)},fchown(t,s,u){t=Cn(t),M.chown(t.node,s,u)},truncate(t,s){if(0>s)throw new M.g(28);if(t=typeof t=="string"?it(t,{B:!0}).node:t,!t.h.v)throw new M.g(63);if(un(t.mode))throw new M.g(31);if(!M.isFile(t.mode))throw new M.g(28);var u=G(t,"w");if(u)throw new M.g(u);t.h.v(t,{size:s,timestamp:Date.now()})},kb(t,s){if(t=Cn(t),(t.flags&2097155)===0)throw new M.g(28);M.truncate(t.node,s)},yb(t,s,u){t=it(t,{B:!0}).node,t.h.v(t,{timestamp:Math.max(s,u)})},open(t,s,u){if(t==="")throw new M.g(44);if(typeof s=="string"){var m={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[s];if(typeof m>"u")throw Error(`Unknown file open mode: ${s}`);s=m}if(u=s&64?(typeof u>"u"?438:u)&4095|32768:0,typeof t=="object")var x=t;else{t=An(t);try{x=it(t,{B:!(s&131072)}).node}catch{}}if(m=!1,s&64)if(x){if(s&128)throw new M.g(20)}else x=M.J(t,u,0),m=!0;if(!x)throw new M.g(44);if((x.mode&61440)===8192&&(s&=-513),s&65536&&!un(x.mode))throw new M.g(54);if(!m&&(u=x?(x.mode&61440)===40960?32:un(x.mode)&&(U(s)!=="r"||s&512)?31:G(x,U(s)):44))throw new M.g(u);return s&512&&!m&&M.truncate(x,0),s&=-131713,x=vr({node:x,path:$r(x),flags:s,seekable:!0,position:0,l:x.l,Xa:[],error:!1}),x.l.open&&x.l.open(x),!c.logReadFiles||s&1||(M.ja||(M.ja={}),t in M.ja||(M.ja[t]=1)),x},close(t){if(t.fd===null)throw new M.g(8);t.ea&&(t.ea=null);try{t.l.close&&t.l.close(t)}catch(s){throw s}finally{M.streams[t.fd]=null}t.fd=null},D(t,s,u){if(t.fd===null)throw new M.g(8);if(!t.seekable||!t.l.D)throw new M.g(70);if(u!=0&&u!=1&&u!=2)throw new M.g(28);return t.position=t.l.D(t,s,u),t.Xa=[],t.position},read(t,s,u,m,x){if(Ye(0<=u),0>m||0>x)throw new M.g(28);if(t.fd===null)throw new M.g(8);if((t.flags&2097155)===1)throw new M.g(8);if(un(t.node.mode))throw new M.g(31);if(!t.l.read)throw new M.g(28);var I=typeof x<"u";if(!I)x=t.position;else if(!t.seekable)throw new M.g(70);return s=t.l.read(t,s,u,m,x),I||(t.position+=s),s},write(t,s,u,m,x,I){if(Ye(0<=u),0>m||0>x)throw new M.g(28);if(t.fd===null)throw new M.g(8);if((t.flags&2097155)===0)throw new M.g(8);if(un(t.node.mode))throw new M.g(31);if(!t.l.write)throw new M.g(28);t.seekable&&t.flags&1024&&M.D(t,0,2);var re=typeof x<"u";if(!re)x=t.position;else if(!t.seekable)throw new M.g(70);return s=t.l.write(t,s,u,m,x,I),re||(t.position+=s),s},T(t,s,u){if(t.fd===null)throw new M.g(8);if(0>s||0>=u)throw new M.g(28);if((t.flags&2097155)===0)throw new M.g(8);if(!M.isFile(t.node.mode)&&!un(t.node.mode))throw new M.g(43);if(!t.l.T)throw new M.g(138);t.l.T(t,s,u)},S(t,s,u,m,x){if((m&2)!==0&&(x&2)===0&&(t.flags&2097155)!==2)throw new M.g(2);if((t.flags&2097155)===1)throw new M.g(2);if(!t.l.S)throw new M.g(43);return t.l.S(t,s,u,m,x)},V(t,s,u,m,x){return Ye(0<=u),t.l.V?t.l.V(t,s,u,m,x):0},qb:()=>0,fa(t,s,u){if(!t.l.fa)throw new M.g(59);return t.l.fa(t,s,u)},readFile(t,s={}){if(s.flags=s.flags||0,s.encoding=s.encoding||"binary",s.encoding!=="utf8"&&s.encoding!=="binary")throw Error(`Invalid encoding type "${s.encoding}"`);var u,m=M.open(t,s.flags);t=M.stat(t).size;var x=new Uint8Array(t);return M.read(m,x,0,t,0),s.encoding==="utf8"?u=fn(x,0):s.encoding==="binary"&&(u=x),M.close(m),u},writeFile(t,s,u={}){if(u.flags=u.flags||577,t=M.open(t,u.flags,u.mode),typeof s=="string"){var m=new Uint8Array(Ln(s)+1);s=lt(s,m,0,m.length),M.write(t,m,0,s,void 0,u.Ca)}else if(ArrayBuffer.isView(s))M.write(t,s,0,s.byteLength,void 0,u.Ca);else throw Error("Unsupported data type");M.close(t)},cwd:()=>M.oa,chdir(t){if(t=it(t,{B:!0}),t.node===null)throw new M.g(44);if(!un(t.node.mode))throw new M.g(54);var s=G(t.node,"x");if(s)throw new M.g(s);M.oa=t.path},R(t,s,u){Ye(!M.R.Y,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),M.R.Y=!0,ns(),c.stdin=t||c.stdin,c.stdout=s||c.stdout,c.stderr=u||c.stderr,c.stdin?M.L("/dev","stdin",c.stdin):M.symlink("/dev/tty","/dev/stdin"),c.stdout?M.L("/dev","stdout",null,c.stdout):M.symlink("/dev/tty","/dev/stdout"),c.stderr?M.L("/dev","stderr",null,c.stderr):M.symlink("/dev/tty1","/dev/stderr"),t=M.open("/dev/stdin",0),s=M.open("/dev/stdout",1),u=M.open("/dev/stderr",1),Ye(t.fd===0,`invalid handle for stdin (${t.fd})`),Ye(s.fd===1,`invalid handle for stdout (${s.fd})`),Ye(u.fd===2,`invalid handle for stderr (${u.fd})`)},sb(){M.R.Y=!1,ts(0);for(var t=0;t<M.streams.length;t++){var s=M.streams[t];s&&M.close(s)}},jb(t,s){return t=Ss(t,s),t.exists?t.object:null},hb(t,s){for(t=typeof t=="string"?t:$r(t),s=s.split("/").reverse();s.length;){var u=s.pop();if(u){var m=An(t+"/"+u);try{M.mkdir(m)}catch{}t=m}}return m},L(t,s,u,m){t=vn(typeof t=="string"?t:$r(t),s),s=Da(!!u,!!m),M.L.ha||(M.L.ha=64);var x=M.M(M.L.ha++,0);return nt(x,{open(I){I.seekable=!1},close(){m&&m.buffer&&m.buffer.length&&m(10)},read(I,re,Ce,Xe){for(var Me=0,je=0;je<Xe;je++){try{var Pe=u()}catch{throw new M.g(29)}if(Pe===void 0&&Me===0)throw new M.g(6);if(Pe==null)break;Me++,re[Ce+je]=Pe}return Me&&(I.node.timestamp=Date.now()),Me},write(I,re,Ce,Xe){for(var Me=0;Me<Xe;Me++)try{m(re[Ce+Me])}catch{throw new M.g(29)}return Xe&&(I.node.timestamp=Date.now()),Me}}),Ra(t,s,x)},fb(t,s,u,m,x){function I(){this.ga=!1,this.I=[]}function re(Pe,wn,W,an,nn){if(Pe=Pe.node.m,nn>=Pe.length)return 0;if(an=Math.min(Pe.length-nn,an),Ye(0<=an),Pe.slice)for(var mn=0;mn<an;mn++)wn[W+mn]=Pe[nn+mn];else for(mn=0;mn<an;mn++)wn[W+mn]=Pe.get(nn+mn);return an}if(I.prototype.get=function(Pe){if(!(Pe>this.length-1||0>Pe)){var wn=Pe%this.chunkSize;return this.sa(Pe/this.chunkSize|0)[wn]}},I.prototype.Ha=function(Pe){this.sa=Pe},I.prototype.ma=function(){var Pe=new XMLHttpRequest;if(Pe.open("HEAD",u,!1),Pe.send(null),!(200<=Pe.status&&300>Pe.status||Pe.status===304))throw Error("Couldn't load "+u+". Status: "+Pe.status);var wn=Number(Pe.getResponseHeader("Content-length")),W,an=(W=Pe.getResponseHeader("Accept-Ranges"))&&W==="bytes";Pe=(W=Pe.getResponseHeader("Content-Encoding"))&&W==="gzip";var nn=1048576;an||(nn=wn);var mn=this;mn.Ha(Bn=>{var tt=Bn*nn,Tt=(Bn+1)*nn-1;if(Tt=Math.min(Tt,wn-1),typeof mn.I[Bn]>"u"){var xr=mn.I;if(tt>Tt)throw Error("invalid range ("+tt+", "+Tt+") or no bytes requested!");if(Tt>wn-1)throw Error("only "+wn+" bytes available! programmer error!");var Qt=new XMLHttpRequest;if(Qt.open("GET",u,!1),wn!==nn&&Qt.setRequestHeader("Range","bytes="+tt+"-"+Tt),Qt.responseType="arraybuffer",Qt.overrideMimeType&&Qt.overrideMimeType("text/plain; charset=x-user-defined"),Qt.send(null),!(200<=Qt.status&&300>Qt.status||Qt.status===304))throw Error("Couldn't load "+u+". Status: "+Qt.status);tt=Qt.response!==void 0?new Uint8Array(Qt.response||[]):tr(Qt.responseText||"",!0),xr[Bn]=tt}if(typeof mn.I[Bn]>"u")throw Error("doXHR failed!");return mn.I[Bn]}),(Pe||!wn)&&(nn=wn=1,nn=wn=this.sa(0).length,St("LazyFiles on gzip forces download of the whole file when length is accessed")),this.za=wn,this.ya=nn,this.ga=!0},typeof XMLHttpRequest<"u"){if(!oe)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var Ce=new I;Object.defineProperties(Ce,{length:{get:function(){return this.ga||this.ma(),this.za}},chunkSize:{get:function(){return this.ga||this.ma(),this.ya}}});var Xe=void 0}else Xe=u,Ce=void 0;var Me=jr(t,s,m,x);Ce?Me.m=Ce:Xe&&(Me.m=null,Me.url=Xe),Object.defineProperties(Me,{o:{get:function(){return this.m.length}}});var je={};return Object.keys(Me.l).forEach(Pe=>{var wn=Me.l[Pe];je[Pe]=function(){return rr(Me),wn.apply(null,arguments)}}),je.read=(Pe,wn,W,an,nn)=>(rr(Me),re(Pe,wn,W,an,nn)),je.S=(Pe,wn,W)=>{rr(Me);var an=Ar();if(!an)throw new M.g(48);return re(Pe,bt,an,wn,W),{Ra:an,Aa:!0}},Me.l=je,Me},Ya(){ln("FS.absolutePath has been removed; use PATH_FS.resolve instead")},eb(){ln("FS.createFolder has been removed; use FS.mkdir instead")},gb(){ln("FS.createLink has been removed; use FS.symlink instead")},mb(){ln("FS.joinPath has been removed; use PATH.join instead")},pb(){ln("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},vb(){ln("FS.standardizePath has been removed; use PATH.normalize instead")}},Vn=t=>(Ye(typeof t=="number",`UTF8ToString expects a number (got ${typeof t})`),t?fn(sa,t):"");function _r(t,s){if(s.charAt(0)==="/")return s;if(t=t===-100?M.cwd():Cn(t).path,s.length==0)throw new M.g(44);return An(t+"/"+s)}var ar=void 0;function Ut(){Ye(ar!=null);var t=J[+ar>>2];return ar+=4,t}var Xt=(t,s,u)=>(Ye(typeof u=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),lt(t,sa,s,u)),Wt=t=>t%4===0&&(t%100!==0||t%400===0),sr=[0,31,60,91,121,152,182,213,244,274,305,335],Ht=[0,31,59,90,120,151,181,212,243,273,304,334],Bt=t=>{var s=Ln(t)+1,u=zs(s);return u&&Xt(t,u,s),u},kr={},Yr=()=>{if(!Dt){var t={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:Re||"./this.program"},s;for(s in kr)kr[s]===void 0?delete t[s]:t[s]=kr[s];var u=[];for(s in t)u.push(`${s}=${t[s]}`);Dt=u}return Dt},Dt,ir=[31,29,31,30,31,30,31,31,30,31,30,31],ia=[31,28,31,30,31,30,31,31,30,31,30,31],Gt=(t,s)=>{Ye(0<=t.length,"writeArrayToMemory array must have a length (should be an array or typed array)"),bt.set(t,s)},fr=[],Un,pr=t=>{var s=fr[t];return s||(t>=fr.length&&(fr.length=t+1),fr[t]=s=Un.get(t)),Ye(Un.get(t)==s,"JavaScript-side Wasm function table mirror is out of date!"),s},ka=t=>{var s=c["_"+t];return Ye(s,"Cannot call unknown function "+t+", make sure it is exported"),s},wr,Rr=[];function Xr(t,s,u,m){t||(t=this),this.parent=t,this.s=t.s,this.A=null,this.id=M.Na++,this.name=s,this.mode=u,this.h={},this.l={},this.rdev=m}Object.defineProperties(Xr.prototype,{read:{get:function(){return(this.mode&365)===365},set:function(t){t?this.mode|=365:this.mode&=-366}},write:{get:function(){return(this.mode&146)===146},set:function(t){t?this.mode|=146:this.mode&=-147}},Ma:{get:function(){return un(this.mode)}},La:{get:function(){return(this.mode&61440)===8192}}}),M.wa=Xr,M.ib=(t,s,u,m,x,I,re,Ce,Xe,Me)=>{function je(W){function an(nn){if(Me&&Me(),!Ce){var mn=t,Bn=s;if(mn&&(mn=typeof mn=="string"?mn:$r(mn),Bn=s?An(mn+"/"+s):mn),mn=Da(m,x),Bn=M.create(Bn,mn),nn){if(typeof nn=="string"){for(var tt=Array(nn.length),Tt=0,xr=nn.length;Tt<xr;++Tt)tt[Tt]=nn.charCodeAt(Tt);nn=tt}M.chmod(Bn,mn|146),tt=M.open(Bn,577),M.write(tt,nn,0,nn.length,0,Xe),M.close(tt),M.chmod(Bn,mn)}}I&&I(),Gn(wn)}Ga(W,Pe,an,()=>{re&&re(),Gn(wn)})||an(W)}var Pe=s?Jn(An(t+"/"+s)):t,wn=Hn(`cp ${Pe}`);Nn(wn),typeof u=="string"?Br(u,W=>je(W),re):je(u)},ns(),M.F=Array(4096),M.s(on,{},"/"),M.mkdir("/tmp"),M.mkdir("/home"),M.mkdir("/home/web_user"),(function(){M.mkdir("/dev"),nt(M.M(1,3),{read:()=>0,write:(m,x,I,re)=>re}),Ra("/dev/null",M.M(1,3)),Vt(M.M(5,0),ya),Vt(M.M(6,0),pt),Ra("/dev/tty",M.M(5,0)),Ra("/dev/tty1",M.M(6,0));var t=new Uint8Array(1024),s=0,u=()=>(s===0&&(s=gn(t).byteLength),t[--s]);M.L("/dev","random",u),M.L("/dev","urandom",u),M.mkdir("/dev/shm"),M.mkdir("/dev/shm/tmp")})(),(function(){M.mkdir("/proc");var t=M.mkdir("/proc/self");M.mkdir("/proc/self/fd"),M.s({s(){var s=M.createNode(t,"fd",16895,73);return s.h={lookup(u,m){var x=Cn(+m);return u={parent:null,s:{ua:"fake"},h:{readlink:()=>x.path}},u.parent=u}},s}},{},"/proc/self/fd")})(),M.Fa={MEMFS:on};var wa={__syscall_dup3:function(t,s,u){try{var m=Cn(t);if(Ye(!u),m.fd===s)return-28;var x=M.qa(s);return x&&M.close(x),vr(m,s).fd}catch(I){if(typeof M>"u"||I.name!=="ErrnoError")throw I;return-I.u}},__syscall_fcntl64:function(t,s,u){ar=u;try{var m=Cn(t);switch(s){case 0:var x=Ut();if(0>x)return-28;for(;M.streams[x];)x++;return vr(m,x).fd;case 1:case 2:return 0;case 3:return m.flags;case 4:return x=Ut(),m.flags|=x,0;case 5:return x=Ut(),la[x+0>>1]=2,0;case 6:case 7:return 0;case 16:case 8:return-28;case 9:return J[Va()>>2]=28,-1;default:return-28}}catch(I){if(typeof M>"u"||I.name!=="ErrnoError")throw I;return-I.u}},__syscall_ioctl:function(t,s,u){ar=u;try{var m=Cn(t);switch(s){case 21509:return m.tty?0:-59;case 21505:if(!m.tty)return-59;if(m.tty.K.Ia){t=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var x=Ut();J[x>>2]=25856,J[x+4>>2]=5,J[x+8>>2]=191,J[x+12>>2]=35387;for(var I=0;32>I;I++)bt[x+I+17>>0]=t[I]||0}return 0;case 21510:case 21511:case 21512:return m.tty?0:-59;case 21506:case 21507:case 21508:if(!m.tty)return-59;if(m.tty.K.Ja)for(x=Ut(),t=[],I=0;32>I;I++)t.push(bt[x+I+17>>0]);return 0;case 21519:return m.tty?(x=Ut(),J[x>>2]=0):-59;case 21520:return m.tty?-28:-59;case 21531:return x=Ut(),M.fa(m,s,x);case 21523:return m.tty?(m.tty.K.Ka&&(I=[24,80],x=Ut(),la[x>>1]=I[0],la[x+2>>1]=I[1]),0):-59;case 21524:return m.tty?0:-59;case 21515:return m.tty?0:-59;default:return-28}}catch(re){if(typeof M>"u"||re.name!=="ErrnoError")throw re;return-re.u}},__syscall_openat:function(t,s,u,m){ar=m;try{s=Vn(s),s=_r(t,s);var x=m?Ut():0;return M.open(s,u,x).fd}catch(I){if(typeof M>"u"||I.name!=="ErrnoError")throw I;return-I.u}},__syscall_readlinkat:function(t,s,u,m){try{if(s=Vn(s),s=_r(t,s),0>=m)return-28;var x=M.readlink(s),I=Math.min(m,Ln(x)),re=bt[u+I];return Xt(x,u,m+1),bt[u+I]=re,I}catch(Ce){if(typeof M>"u"||Ce.name!=="ErrnoError")throw Ce;return-Ce.u}},__syscall_renameat:function(t,s,u,m){try{return s=Vn(s),m=Vn(m),s=_r(t,s),m=_r(u,m),M.rename(s,m),0}catch(x){if(typeof M>"u"||x.name!=="ErrnoError")throw x;return-x.u}},__syscall_rmdir:function(t){try{return t=Vn(t),M.rmdir(t),0}catch(s){if(typeof M>"u"||s.name!=="ErrnoError")throw s;return-s.u}},__syscall_unlinkat:function(t,s,u){try{return s=Vn(s),s=_r(t,s),u===0?M.unlink(s):u===512?M.rmdir(s):ln("Invalid flags passed to unlinkat"),0}catch(m){if(typeof M>"u"||m.name!=="ErrnoError")throw m;return-m.u}},_emscripten_get_now_is_monotonic:()=>1,_emscripten_throw_longjmp:()=>{throw 1/0},_gmtime_js:function(t,s){t=-9007199254740992>t||9007199254740992<t?NaN:Number(t),t=new Date(1e3*t),J[s>>2]=t.getUTCSeconds(),J[s+4>>2]=t.getUTCMinutes(),J[s+8>>2]=t.getUTCHours(),J[s+12>>2]=t.getUTCDate(),J[s+16>>2]=t.getUTCMonth(),J[s+20>>2]=t.getUTCFullYear()-1900,J[s+24>>2]=t.getUTCDay(),J[s+28>>2]=(t.getTime()-Date.UTC(t.getUTCFullYear(),0,1,0,0,0,0))/864e5|0},_localtime_js:function(t,s){t=-9007199254740992>t||9007199254740992<t?NaN:Number(t),t=new Date(1e3*t),J[s>>2]=t.getSeconds(),J[s+4>>2]=t.getMinutes(),J[s+8>>2]=t.getHours(),J[s+12>>2]=t.getDate(),J[s+16>>2]=t.getMonth(),J[s+20>>2]=t.getFullYear()-1900,J[s+24>>2]=t.getDay(),J[s+28>>2]=(Wt(t.getFullYear())?sr:Ht)[t.getMonth()]+t.getDate()-1|0,J[s+36>>2]=-(60*t.getTimezoneOffset());var u=new Date(t.getFullYear(),6,1).getTimezoneOffset(),m=new Date(t.getFullYear(),0,1).getTimezoneOffset();J[s+32>>2]=(u!=m&&t.getTimezoneOffset()==Math.min(m,u))|0},_mktime_js:function(t){var s=new Date(J[t+20>>2]+1900,J[t+16>>2],J[t+12>>2],J[t+8>>2],J[t+4>>2],J[t>>2],0),u=J[t+32>>2],m=s.getTimezoneOffset(),x=new Date(s.getFullYear(),6,1).getTimezoneOffset(),I=new Date(s.getFullYear(),0,1).getTimezoneOffset(),re=Math.min(I,x);return 0>u?J[t+32>>2]=+(x!=I&&re==m):0<u!=(re==m)&&(x=Math.max(I,x),s.setTime(s.getTime()+6e4*((0<u?re:x)-m))),J[t+24>>2]=s.getDay(),J[t+28>>2]=(Wt(s.getFullYear())?sr:Ht)[s.getMonth()]+s.getDate()-1|0,J[t>>2]=s.getSeconds(),J[t+4>>2]=s.getMinutes(),J[t+8>>2]=s.getHours(),J[t+12>>2]=s.getDate(),J[t+16>>2]=s.getMonth(),J[t+20>>2]=s.getYear(),t=s.getTime(),isNaN(t)?(J[Va()>>2]=61,t=-1):t/=1e3,BigInt(t)},_tzset_js:(t,s,u)=>{function m(Xe){return(Xe=Xe.toTimeString().match(/\(([A-Za-z ]+)\)$/))?Xe[1]:"GMT"}var x=new Date().getFullYear(),I=new Date(x,0,1),re=new Date(x,6,1);x=I.getTimezoneOffset();var Ce=re.getTimezoneOffset();Ee[t>>2]=60*Math.max(x,Ce),J[s>>2]=+(x!=Ce),t=m(I),s=m(re),t=Bt(t),s=Bt(s),Ce<x?(Ee[u>>2]=t,Ee[u+4>>2]=s):(Ee[u>>2]=s,Ee[u+4>>2]=t)},abort:()=>{ln("native code called abort()")},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_resize_heap:t=>{var s=sa.length;if(t>>>=0,Ye(t>s),2147483648<t)return gt(`Cannot enlarge memory, requested ${t} bytes, but the limit is ${2147483648} bytes!`),!1;for(var u=1;4>=u;u*=2){var m=s*(1+.2/u);m=Math.min(m,t+100663296);var x=Math;m=Math.max(t,m),x=x.min.call(x,2147483648,m+(65536-m%65536)%65536);e:{m=x;var I=Mr.buffer,re=(m-I.byteLength+65535)/65536;try{Mr.grow(re),Lt();var Ce=1;break e}catch(Xe){gt(`growMemory: Attempted to grow heap from ${I.byteLength} bytes to ${m} bytes, but got error: ${Xe}`)}Ce=void 0}if(Ce)return!0}return gt(`Failed to grow the heap from ${s} bytes to ${x} bytes, not enough memory!`),!1},environ_get:(t,s)=>{var u=0;return Yr().forEach((m,x)=>{var I=s+u;for(x=Ee[t+4*x>>2]=I,I=0;I<m.length;++I)Ye(m.charCodeAt(I)===(m.charCodeAt(I)&255)),bt[x++>>0]=m.charCodeAt(I);bt[x>>0]=0,u+=m.length+1}),0},environ_sizes_get:(t,s)=>{var u=Yr();Ee[t>>2]=u.length;var m=0;return u.forEach(x=>m+=x.length+1),Ee[s>>2]=m,0},exit:t=>{ze(),Hr=!0,Ne(t,new at(t))},fd_close:function(t){try{var s=Cn(t);return M.close(s),0}catch(u){if(typeof M>"u"||u.name!=="ErrnoError")throw u;return u.u}},fd_read:function(t,s,u,m){try{e:{var x=Cn(t);t=s;for(var I,re=s=0;re<u;re++){var Ce=Ee[t>>2],Xe=Ee[t+4>>2];t+=8;var Me=M.read(x,bt,Ce,Xe,I);if(0>Me){var je=-1;break e}if(s+=Me,Me<Xe)break;typeof I<"u"&&(I+=Me)}je=s}return Ee[m>>2]=je,0}catch(Pe){if(typeof M>"u"||Pe.name!=="ErrnoError")throw Pe;return Pe.u}},fd_seek:function(t,s,u,m){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s);try{if(isNaN(s))return 61;var x=Cn(t);return M.D(x,s,u),Yt[m>>3]=BigInt(x.position),x.ea&&s===0&&u===0&&(x.ea=null),0}catch(I){if(typeof M>"u"||I.name!=="ErrnoError")throw I;return I.u}},fd_write:function(t,s,u,m){try{e:{var x=Cn(t);t=s;for(var I,re=s=0;re<u;re++){var Ce=Ee[t>>2],Xe=Ee[t+4>>2];t+=8;var Me=M.write(x,bt,Ce,Xe,I);if(0>Me){var je=-1;break e}s+=Me,typeof I<"u"&&(I+=Me)}je=s}return Ee[m>>2]=je,0}catch(Pe){if(typeof M>"u"||Pe.name!=="ErrnoError")throw Pe;return Pe.u}},invoke_vii:w,strftime:(t,s,u,m)=>{function x(W,an,nn){for(W=typeof W=="number"?W.toString():W||"";W.length<an;)W=nn[0]+W;return W}function I(W,an){return x(W,an,"0")}function re(W,an){function nn(Bn){return 0>Bn?-1:0<Bn?1:0}var mn;return(mn=nn(W.getFullYear()-an.getFullYear()))===0&&(mn=nn(W.getMonth()-an.getMonth()))===0&&(mn=nn(W.getDate()-an.getDate())),mn}function Ce(W){switch(W.getDay()){case 0:return new Date(W.getFullYear()-1,11,29);case 1:return W;case 2:return new Date(W.getFullYear(),0,3);case 3:return new Date(W.getFullYear(),0,2);case 4:return new Date(W.getFullYear(),0,1);case 5:return new Date(W.getFullYear()-1,11,31);case 6:return new Date(W.getFullYear()-1,11,30)}}function Xe(W){var an=W.O;for(W=new Date(new Date(W.P+1900,0,1).getTime());0<an;){var nn=W.getMonth(),mn=(Wt(W.getFullYear())?ir:ia)[nn];if(an>mn-W.getDate())an-=mn-W.getDate()+1,W.setDate(1),11>nn?W.setMonth(nn+1):(W.setMonth(0),W.setFullYear(W.getFullYear()+1));else{W.setDate(W.getDate()+an);break}}return nn=new Date(W.getFullYear()+1,0,4),an=Ce(new Date(W.getFullYear(),0,4)),nn=Ce(nn),0>=re(an,W)?0>=re(nn,W)?W.getFullYear()+1:W.getFullYear():W.getFullYear()-1}var Me=Ee[m+40>>2];m={Va:J[m>>2],Ua:J[m+4>>2],$:J[m+8>>2],la:J[m+12>>2],aa:J[m+16>>2],P:J[m+20>>2],H:J[m+24>>2],O:J[m+28>>2],wb:J[m+32>>2],Ta:J[m+36>>2],Wa:Me?Vn(Me):""},u=Vn(u),Me={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var je in Me)u=u.replace(new RegExp(je,"g"),Me[je]);var Pe="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),wn="January February March April May June July August September October November December".split(" ");Me={"%a":W=>Pe[W.H].substring(0,3),"%A":W=>Pe[W.H],"%b":W=>wn[W.aa].substring(0,3),"%B":W=>wn[W.aa],"%C":W=>I((W.P+1900)/100|0,2),"%d":W=>I(W.la,2),"%e":W=>x(W.la,2," "),"%g":W=>Xe(W).toString().substring(2),"%G":W=>Xe(W),"%H":W=>I(W.$,2),"%I":W=>(W=W.$,W==0?W=12:12<W&&(W-=12),I(W,2)),"%j":W=>{for(var an=0,nn=0;nn<=W.aa-1;an+=(Wt(W.P+1900)?ir:ia)[nn++]);return I(W.la+an,3)},"%m":W=>I(W.aa+1,2),"%M":W=>I(W.Ua,2),"%n":()=>`
`,"%p":W=>0<=W.$&&12>W.$?"AM":"PM","%S":W=>I(W.Va,2),"%t":()=>"	","%u":W=>W.H||7,"%U":W=>I(Math.floor((W.O+7-W.H)/7),2),"%V":W=>{var an=Math.floor((W.O+7-(W.H+6)%7)/7);if(2>=(W.H+371-W.O-2)%7&&an++,an)an==53&&(nn=(W.H+371-W.O)%7,nn==4||nn==3&&Wt(W.P)||(an=1));else{an=52;var nn=(W.H+7-W.O-1)%7;(nn==4||nn==5&&Wt(W.P%400-1))&&an++}return I(an,2)},"%w":W=>W.H,"%W":W=>I(Math.floor((W.O+7-(W.H+6)%7)/7),2),"%y":W=>(W.P+1900).toString().substring(2),"%Y":W=>W.P+1900,"%z":W=>{W=W.Ta;var an=0<=W;return W=Math.abs(W)/60,(an?"+":"-")+("0000"+(W/60*100+W%60)).slice(-4)},"%Z":W=>W.Wa,"%%":()=>"%"},u=u.replace(/%%/g,"\0\0");for(je in Me)u.includes(je)&&(u=u.replace(new RegExp(je,"g"),Me[je](m)));return u=u.replace(/\0\0/g,"%"),je=tr(u,!1),je.length>s?0:(Gt(je,t),je.length-1)},system:t=>{if(ge){if(!t)return 1;if(t=Vn(t),!t.length)return 0;t=Zn("child_process").ub(t,[],{tb:!0,stdio:"inherit"});var s=(u,m)=>u<<8|m;return t.status===null?s(0,(u=>{switch(u){case"SIGHUP":return 1;case"SIGQUIT":return 3;case"SIGFPE":return 8;case"SIGKILL":return 9;case"SIGALRM":return 14;case"SIGTERM":return 15}return 2})(t.signal)):t.status<<8|0}return t?(J[Va()>>2]=52,-1):0}},ua=(function(){var t={env:wa,wasi_snapshot_preview1:wa};Nn("wasm-instantiate");var s=c;return zn(t,function(u){Ye(c===s,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),s=null,ua=u.instance.exports,Mr=ua.memory,Ye(Mr,"memory not found in wasm exports"),Lt(),Un=ua.__indirect_function_table,Ye(Un,"table not found in wasm exports"),xe.unshift(ua.__wasm_call_ctors),Gn("wasm-instantiate")}).catch(N),{}})();c._lua_checkstack=B("lua_checkstack"),c._lua_xmove=B("lua_xmove"),c._lua_atpanic=B("lua_atpanic"),c._lua_version=B("lua_version"),c._lua_absindex=B("lua_absindex"),c._lua_gettop=B("lua_gettop"),c._lua_settop=B("lua_settop"),c._lua_closeslot=B("lua_closeslot"),c._lua_rotate=B("lua_rotate"),c._lua_copy=B("lua_copy"),c._lua_pushvalue=B("lua_pushvalue"),c._lua_type=B("lua_type"),c._lua_typename=B("lua_typename"),c._lua_iscfunction=B("lua_iscfunction"),c._lua_isinteger=B("lua_isinteger"),c._lua_isnumber=B("lua_isnumber"),c._lua_isstring=B("lua_isstring"),c._lua_isuserdata=B("lua_isuserdata"),c._lua_rawequal=B("lua_rawequal"),c._lua_arith=B("lua_arith"),c._lua_compare=B("lua_compare"),c._lua_stringtonumber=B("lua_stringtonumber"),c._lua_tonumberx=B("lua_tonumberx"),c._lua_tointegerx=B("lua_tointegerx"),c._lua_toboolean=B("lua_toboolean"),c._lua_tolstring=B("lua_tolstring"),c._lua_rawlen=B("lua_rawlen"),c._lua_tocfunction=B("lua_tocfunction"),c._lua_touserdata=B("lua_touserdata"),c._lua_tothread=B("lua_tothread"),c._lua_topointer=B("lua_topointer"),c._lua_pushnil=B("lua_pushnil"),c._lua_pushnumber=B("lua_pushnumber"),c._lua_pushinteger=B("lua_pushinteger"),c._lua_pushlstring=B("lua_pushlstring"),c._lua_pushstring=B("lua_pushstring"),c._lua_pushcclosure=B("lua_pushcclosure"),c._lua_pushboolean=B("lua_pushboolean"),c._lua_pushlightuserdata=B("lua_pushlightuserdata"),c._lua_pushthread=B("lua_pushthread"),c._lua_getglobal=B("lua_getglobal"),c._lua_gettable=B("lua_gettable"),c._lua_getfield=B("lua_getfield"),c._lua_geti=B("lua_geti"),c._lua_rawget=B("lua_rawget"),c._lua_rawgeti=B("lua_rawgeti"),c._lua_rawgetp=B("lua_rawgetp"),c._lua_createtable=B("lua_createtable"),c._lua_getmetatable=B("lua_getmetatable"),c._lua_getiuservalue=B("lua_getiuservalue"),c._lua_setglobal=B("lua_setglobal"),c._lua_settable=B("lua_settable"),c._lua_setfield=B("lua_setfield"),c._lua_seti=B("lua_seti"),c._lua_rawset=B("lua_rawset"),c._lua_rawsetp=B("lua_rawsetp"),c._lua_rawseti=B("lua_rawseti"),c._lua_setmetatable=B("lua_setmetatable"),c._lua_setiuservalue=B("lua_setiuservalue"),c._lua_callk=B("lua_callk"),c._lua_pcallk=B("lua_pcallk"),c._lua_load=B("lua_load"),c._lua_dump=B("lua_dump"),c._lua_status=B("lua_status"),c._lua_error=B("lua_error"),c._lua_next=B("lua_next"),c._lua_toclose=B("lua_toclose"),c._lua_concat=B("lua_concat"),c._lua_len=B("lua_len"),c._lua_getallocf=B("lua_getallocf"),c._lua_setallocf=B("lua_setallocf"),c._lua_setwarnf=B("lua_setwarnf"),c._lua_warning=B("lua_warning"),c._lua_newuserdatauv=B("lua_newuserdatauv"),c._lua_getupvalue=B("lua_getupvalue"),c._lua_setupvalue=B("lua_setupvalue"),c._lua_upvalueid=B("lua_upvalueid"),c._lua_upvaluejoin=B("lua_upvaluejoin"),c._luaL_traceback=B("luaL_traceback"),c._lua_getstack=B("lua_getstack"),c._lua_getinfo=B("lua_getinfo"),c._luaL_buffinit=B("luaL_buffinit"),c._luaL_addstring=B("luaL_addstring"),c._luaL_prepbuffsize=B("luaL_prepbuffsize"),c._luaL_addvalue=B("luaL_addvalue"),c._luaL_pushresult=B("luaL_pushresult"),c._luaL_argerror=B("luaL_argerror"),c._luaL_typeerror=B("luaL_typeerror"),c._luaL_getmetafield=B("luaL_getmetafield"),c._luaL_where=B("luaL_where"),c._luaL_fileresult=B("luaL_fileresult");var Va=B("__errno_location");c._luaL_execresult=B("luaL_execresult"),c._luaL_newmetatable=B("luaL_newmetatable"),c._luaL_setmetatable=B("luaL_setmetatable"),c._luaL_testudata=B("luaL_testudata"),c._luaL_checkudata=B("luaL_checkudata"),c._luaL_optlstring=B("luaL_optlstring"),c._luaL_checklstring=B("luaL_checklstring"),c._luaL_checkstack=B("luaL_checkstack"),c._luaL_checktype=B("luaL_checktype"),c._luaL_checkany=B("luaL_checkany"),c._luaL_checknumber=B("luaL_checknumber"),c._luaL_optnumber=B("luaL_optnumber"),c._luaL_checkinteger=B("luaL_checkinteger"),c._luaL_optinteger=B("luaL_optinteger"),c._luaL_setfuncs=B("luaL_setfuncs"),c._luaL_addlstring=B("luaL_addlstring"),c._luaL_pushresultsize=B("luaL_pushresultsize"),c._luaL_buffinitsize=B("luaL_buffinitsize"),c._luaL_ref=B("luaL_ref"),c._luaL_unref=B("luaL_unref"),c._luaL_loadfilex=B("luaL_loadfilex"),c._luaL_loadbufferx=B("luaL_loadbufferx"),c._luaL_loadstring=B("luaL_loadstring"),c._luaL_callmeta=B("luaL_callmeta"),c._luaL_len=B("luaL_len"),c._luaL_tolstring=B("luaL_tolstring"),c._luaL_getsubtable=B("luaL_getsubtable"),c._luaL_requiref=B("luaL_requiref"),c._luaL_addgsub=B("luaL_addgsub"),c._luaL_gsub=B("luaL_gsub"),c._luaL_newstate=B("luaL_newstate"),c._lua_newstate=B("lua_newstate"),c._free=B("free"),c._realloc=B("realloc");var ts=c._fflush=B("fflush");c._luaL_checkversion_=B("luaL_checkversion_"),c._luaopen_base=B("luaopen_base"),c._luaopen_coroutine=B("luaopen_coroutine"),c._lua_newthread=B("lua_newthread"),c._lua_yieldk=B("lua_yieldk"),c._lua_isyieldable=B("lua_isyieldable"),c._lua_resetthread=B("lua_resetthread"),c._lua_resume=B("lua_resume"),c._luaopen_debug=B("luaopen_debug"),c._lua_gethookmask=B("lua_gethookmask"),c._lua_gethook=B("lua_gethook"),c._lua_gethookcount=B("lua_gethookcount"),c._lua_getlocal=B("lua_getlocal"),c._lua_sethook=B("lua_sethook"),c._lua_setlocal=B("lua_setlocal"),c._lua_setcstacklimit=B("lua_setcstacklimit");var zs=c._malloc=B("malloc");c._luaL_openlibs=B("luaL_openlibs"),c._luaopen_package=B("luaopen_package"),c._luaopen_table=B("luaopen_table"),c._luaopen_io=B("luaopen_io"),c._luaopen_os=B("luaopen_os"),c._luaopen_string=B("luaopen_string"),c._luaopen_math=B("luaopen_math"),c._luaopen_utf8=B("luaopen_utf8"),c._lua_close=B("lua_close");var Ha=B("setThrew"),Qn=()=>(Qn=ua.emscripten_stack_init)(),Jt=()=>(Jt=ua.emscripten_stack_get_end)(),Lr=B("stackSave"),La=B("stackRestore"),_=B("stackAlloc");function w(t,s,u){var m=Lr();try{pr(t)(s,u)}catch(x){if(La(m),x!==x+0)throw x;Ha(1,0)}}c.ENV=kr,c.ccall=(t,s,u,m)=>{var x={string:Me=>{var je=0;if(Me!=null&&Me!==0){je=Ln(Me)+1;var Pe=_(je);Xt(Me,Pe,je),je=Pe}return je},array:Me=>{var je=_(Me.length);return Gt(Me,je),je}};t=ka(t);var I=[],re=0;if(Ye(s!=="array",'Return type should not be "array".'),m)for(var Ce=0;Ce<m.length;Ce++){var Xe=x[u[Ce]];Xe?(re===0&&(re=Lr()),I[Ce]=Xe(m[Ce])):I[Ce]=m[Ce]}return u=t.apply(null,I),u=(function(Me){return re!==0&&La(re),s==="string"?Vn(Me):s==="boolean"?!!Me:Me})(u)},c.addFunction=(t,s)=>{if(Ye(typeof t<"u"),!wr){wr=new WeakMap;var u=Un.length;if(wr)for(var m=0;m<0+u;m++){var x=pr(m);x&&wr.set(x,m)}}if(u=wr.get(t)||0)return u;if(Rr.length)u=Rr.pop();else{try{Un.grow(1)}catch(Ce){throw Ce instanceof RangeError?"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.":Ce}u=Un.length-1}try{m=u,Un.set(m,t),fr[m]=Un.get(m)}catch(Ce){if(!(Ce instanceof TypeError))throw Ce;if(Ye(typeof s<"u","Missing signature argument to addFunction: "+t),typeof WebAssembly.Function=="function"){m=WebAssembly.Function,x={i:"i32",j:"i64",f:"f32",d:"f64",e:"externref",p:"i32"};for(var I={parameters:[],results:s[0]=="v"?[]:[x[s[0]]]},re=1;re<s.length;++re)Ye(s[re]in x,"invalid signature char: "+s[re]),I.parameters.push(x[s[re]]);s=new m(I,t)}else{for(m=[1],x=s.slice(0,1),s=s.slice(1),I={i:127,p:127,j:126,f:125,d:124,e:111},m.push(96),re=s.length,Ye(16384>re),128>re?m.push(re):m.push(re%128|128,re>>7),re=0;re<s.length;++re)Ye(s[re]in I,"invalid signature char: "+s[re]),m.push(I[s[re]]);x=="v"?m.push(0):m.push(1,I[x]),s=[0,97,115,109,1,0,0,0,1],x=m.length,Ye(16384>x),128>x?s.push(x):s.push(x%128|128,x>>7),s.push.apply(s,m),s.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),s=new WebAssembly.Module(new Uint8Array(s)),s=new WebAssembly.Instance(s,{e:{f:t}}).exports.f}m=u,Un.set(m,s),fr[m]=Un.get(m)}return wr.set(t,u),u},c.removeFunction=t=>{wr.delete(pr(t)),Un.set(t,null),fr[t]=Un.get(t),Rr.push(t)},c.setValue=function(t,s,u="i8"){switch(u.endsWith("*")&&(u="*"),u){case"i1":bt[t>>0]=s;break;case"i8":bt[t>>0]=s;break;case"i16":la[t>>1]=s;break;case"i32":J[t>>2]=s;break;case"i64":Yt[t>>3]=BigInt(s);break;case"float":ft[t>>2]=s;break;case"double":dr[t>>3]=s;break;case"*":Ee[t>>2]=s;break;default:ln(`invalid type for setValue: ${u}`)}},c.getValue=function(t,s="i8"){switch(s.endsWith("*")&&(s="*"),s){case"i1":return bt[t>>0];case"i8":return bt[t>>0];case"i16":return la[t>>1];case"i32":return J[t>>2];case"i64":return Yt[t>>3];case"float":return ft[t>>2];case"double":return dr[t>>3];case"*":return Ee[t>>2];default:ln(`invalid type for getValue: ${s}`)}},c.stringToUTF8=Xt,c.lengthBytesUTF8=Ln,c.stringToNewUTF8=Bt,c.FS=M,"writeI53ToI64 writeI53ToI64Clamped writeI53ToI64Signaling writeI53ToU64Clamped writeI53ToU64Signaling readI53FromI64 readI53FromU64 convertI32PairToI53 convertI32PairToI53Checked convertU32PairToI53 inetPton4 inetNtop4 inetPton6 inetNtop6 readSockaddr writeSockaddr getHostByName getCallstack emscriptenLog convertPCtoSourceLocation readEmAsmArgs jstoi_q jstoi_s listenOnce autoResumeAudioContext getDynCaller dynCall handleException runtimeKeepalivePush runtimeKeepalivePop callUserCallback maybeExit asmjsMangle handleAllocatorInit HandleAllocator getNativeTypeSize STACK_SIZE STACK_ALIGN POINTER_SIZE ASSERTIONS cwrap reallyNegative unSign strLen reSign formatString intArrayToString AsciiToString UTF16ToString stringToUTF16 lengthBytesUTF16 UTF32ToString stringToUTF32 lengthBytesUTF32 registerKeyEventCallback maybeCStringToJsString findEventTarget findCanvasEventTarget getBoundingClientRect fillMouseEventData registerMouseEventCallback registerWheelEventCallback registerUiEventCallback registerFocusEventCallback fillDeviceOrientationEventData registerDeviceOrientationEventCallback fillDeviceMotionEventData registerDeviceMotionEventCallback screenOrientation fillOrientationChangeEventData registerOrientationChangeEventCallback fillFullscreenChangeEventData registerFullscreenChangeEventCallback JSEvents_requestFullscreen JSEvents_resizeCanvasForFullscreen registerRestoreOldStyle hideEverythingExceptGivenElement restoreHiddenElements setLetterbox softFullscreenResizeWebGLRenderTarget doRequestFullscreen fillPointerlockChangeEventData registerPointerlockChangeEventCallback registerPointerlockErrorEventCallback requestPointerLock fillVisibilityChangeEventData registerVisibilityChangeEventCallback registerTouchEventCallback fillGamepadEventData registerGamepadEventCallback registerBeforeUnloadEventCallback fillBatteryEventData battery registerBatteryEventCallback setCanvasElementSize getCanvasElementSize jsStackTrace stackTrace checkWasiClock wasiRightsToMuslOFlags wasiOFlagsToMuslOFlags createDyncallWrapper safeSetTimeout setImmediateWrapped clearImmediateWrapped polyfillSetImmediate getPromise makePromise idsToPromises makePromiseCallback setMainLoop getSocketFromFD getSocketAddress FS_unlink FS_mkdirTree _setNetworkCallback".split(" ").forEach(function(t){typeof globalThis>"u"||Object.getOwnPropertyDescriptor(globalThis,t)||Object.defineProperty(globalThis,t,{configurable:!0,get(){var s=`\`${t}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,u=t;u.startsWith("_")||(u="$"+t),s+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${u}')`,Ze(t)&&(s+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Xn(s)}}),Kn(t)}),"run addOnPreRun addOnInit addOnPreMain addOnExit addOnPostRun addRunDependency removeRunDependency FS_createFolder FS_createPath FS_createLazyFile FS_createLink FS_createDevice FS_readFile out err callMain abort wasmMemory wasmExports stackAlloc stackSave stackRestore getTempRet0 setTempRet0 writeStackCookie checkStackCookie MAX_INT53 MIN_INT53 bigintToI53Checked ptrToString zeroMemory exitJS getHeapMax growMemory MONTH_DAYS_REGULAR MONTH_DAYS_LEAP MONTH_DAYS_REGULAR_CUMULATIVE MONTH_DAYS_LEAP_CUMULATIVE isLeapYear ydayFromDate arraySum addDays ERRNO_CODES ERRNO_MESSAGES setErrNo DNS Protocols Sockets initRandomFill randomFill timers warnOnce UNWIND_CACHE readEmAsmArgsArray getExecutableName keepRuntimeAlive asyncLoad alignMemory mmapAlloc wasmTable noExitRuntime getCFunc uleb128Encode sigToWasmTypes generateFuncType convertJsFunctionToWasm freeTableIndexes functionsInTableMap getEmptyTableSlot updateTableMap getFunctionAddress PATH PATH_FS UTF8Decoder UTF8ArrayToString UTF8ToString stringToUTF8Array intArrayFromString stringToAscii UTF16Decoder stringToUTF8OnStack writeArrayToMemory JSEvents specialHTMLTargets currentFullscreenStrategy restoreOldWindowedStyle demangle demangleAll ExitStatus getEnvStrings doReadv doWritev promiseMap Browser wget SYSCALLS preloadPlugins FS_createPreloadedFile FS_modeStringToFlags FS_getMode FS_stdin_getChar_buffer FS_stdin_getChar FS_createDataFile MEMFS TTY PIPEFS SOCKFS".split(" ").forEach(Kn);var C;tn=function t(){C||ue(),C||(tn=t)};function ue(){if(!(0<me)){Qn();var t=Jt();if(Ye((t&3)==0),t==0&&(t+=4),Ee[t>>2]=34821223,Ee[t+4>>2]=2310721022,Ee[0]=1668509029,c.preRun)for(typeof c.preRun=="function"&&(c.preRun=[c.preRun]);c.preRun.length;)t=c.preRun.shift(),_e.unshift(t);for(;0<_e.length;)_e.shift()(c);if(!(0<me)){if(!C&&(C=!0,c.calledRun=!0,!Hr)){for(Ye(!H),H=!0,Kr(),c.noFSInit||M.R.Y||M.R(),M.ta=!1;0<xe.length;)xe.shift()(c);for(R(c),Ye(!c._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Kr();0<Qe.length;)Qe.shift()(c)}Kr()}}}function ze(){var t=St,s=gt,u=!1;St=gt=()=>{u=!0};try{ts(0),["stdout","stderr"].forEach(function(m){(m=Ss("/dev/"+m))&&(m=Ft[m.object.rdev])&&m.output&&m.output.length&&(u=!0)})}catch{}St=t,gt=s,u&&Xn("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}return ue(),i.ready})})();class cn{static async initialize(i,c){const R=await Ge({locateFile:(N,ne)=>i||ne+N,preRun:N=>{typeof c=="object"&&Object.entries(c).forEach(([ne,Re])=>N.ENV[ne]=Re)}});return new cn(R)}constructor(i){this.referenceTracker=new WeakMap,this.referenceMap=new Map,this.availableReferences=[],this.module=i,this.luaL_checkversion_=this.cwrap("luaL_checkversion_",null,["number","number","number"]),this.luaL_getmetafield=this.cwrap("luaL_getmetafield","number",["number","number","string"]),this.luaL_callmeta=this.cwrap("luaL_callmeta","number",["number","number","string"]),this.luaL_tolstring=this.cwrap("luaL_tolstring","string",["number","number","number"]),this.luaL_argerror=this.cwrap("luaL_argerror","number",["number","number","string"]),this.luaL_typeerror=this.cwrap("luaL_typeerror","number",["number","number","string"]),this.luaL_checklstring=this.cwrap("luaL_checklstring","string",["number","number","number"]),this.luaL_optlstring=this.cwrap("luaL_optlstring","string",["number","number","string","number"]),this.luaL_checknumber=this.cwrap("luaL_checknumber","number",["number","number"]),this.luaL_optnumber=this.cwrap("luaL_optnumber","number",["number","number","number"]),this.luaL_checkinteger=this.cwrap("luaL_checkinteger","number",["number","number"]),this.luaL_optinteger=this.cwrap("luaL_optinteger","number",["number","number","number"]),this.luaL_checkstack=this.cwrap("luaL_checkstack",null,["number","number","string"]),this.luaL_checktype=this.cwrap("luaL_checktype",null,["number","number","number"]),this.luaL_checkany=this.cwrap("luaL_checkany",null,["number","number"]),this.luaL_newmetatable=this.cwrap("luaL_newmetatable","number",["number","string"]),this.luaL_setmetatable=this.cwrap("luaL_setmetatable",null,["number","string"]),this.luaL_testudata=this.cwrap("luaL_testudata","number",["number","number","string"]),this.luaL_checkudata=this.cwrap("luaL_checkudata","number",["number","number","string"]),this.luaL_where=this.cwrap("luaL_where",null,["number","number"]),this.luaL_fileresult=this.cwrap("luaL_fileresult","number",["number","number","string"]),this.luaL_execresult=this.cwrap("luaL_execresult","number",["number","number"]),this.luaL_ref=this.cwrap("luaL_ref","number",["number","number"]),this.luaL_unref=this.cwrap("luaL_unref",null,["number","number","number"]),this.luaL_loadfilex=this.cwrap("luaL_loadfilex","number",["number","string","string"]),this.luaL_loadbufferx=this.cwrap("luaL_loadbufferx","number",["number","string|number","number","string|number","string"]),this.luaL_loadstring=this.cwrap("luaL_loadstring","number",["number","string"]),this.luaL_newstate=this.cwrap("luaL_newstate","number",[]),this.luaL_len=this.cwrap("luaL_len","number",["number","number"]),this.luaL_addgsub=this.cwrap("luaL_addgsub",null,["number","string","string","string"]),this.luaL_gsub=this.cwrap("luaL_gsub","string",["number","string","string","string"]),this.luaL_setfuncs=this.cwrap("luaL_setfuncs",null,["number","number","number"]),this.luaL_getsubtable=this.cwrap("luaL_getsubtable","number",["number","number","string"]),this.luaL_traceback=this.cwrap("luaL_traceback",null,["number","number","string","number"]),this.luaL_requiref=this.cwrap("luaL_requiref",null,["number","string","number","number"]),this.luaL_buffinit=this.cwrap("luaL_buffinit",null,["number","number"]),this.luaL_prepbuffsize=this.cwrap("luaL_prepbuffsize","string",["number","number"]),this.luaL_addlstring=this.cwrap("luaL_addlstring",null,["number","string","number"]),this.luaL_addstring=this.cwrap("luaL_addstring",null,["number","string"]),this.luaL_addvalue=this.cwrap("luaL_addvalue",null,["number"]),this.luaL_pushresult=this.cwrap("luaL_pushresult",null,["number"]),this.luaL_pushresultsize=this.cwrap("luaL_pushresultsize",null,["number","number"]),this.luaL_buffinitsize=this.cwrap("luaL_buffinitsize","string",["number","number","number"]),this.lua_newstate=this.cwrap("lua_newstate","number",["number","number"]),this.lua_close=this.cwrap("lua_close",null,["number"]),this.lua_newthread=this.cwrap("lua_newthread","number",["number"]),this.lua_resetthread=this.cwrap("lua_resetthread","number",["number"]),this.lua_atpanic=this.cwrap("lua_atpanic","number",["number","number"]),this.lua_version=this.cwrap("lua_version","number",["number"]),this.lua_absindex=this.cwrap("lua_absindex","number",["number","number"]),this.lua_gettop=this.cwrap("lua_gettop","number",["number"]),this.lua_settop=this.cwrap("lua_settop",null,["number","number"]),this.lua_pushvalue=this.cwrap("lua_pushvalue",null,["number","number"]),this.lua_rotate=this.cwrap("lua_rotate",null,["number","number","number"]),this.lua_copy=this.cwrap("lua_copy",null,["number","number","number"]),this.lua_checkstack=this.cwrap("lua_checkstack","number",["number","number"]),this.lua_xmove=this.cwrap("lua_xmove",null,["number","number","number"]),this.lua_isnumber=this.cwrap("lua_isnumber","number",["number","number"]),this.lua_isstring=this.cwrap("lua_isstring","number",["number","number"]),this.lua_iscfunction=this.cwrap("lua_iscfunction","number",["number","number"]),this.lua_isinteger=this.cwrap("lua_isinteger","number",["number","number"]),this.lua_isuserdata=this.cwrap("lua_isuserdata","number",["number","number"]),this.lua_type=this.cwrap("lua_type","number",["number","number"]),this.lua_typename=this.cwrap("lua_typename","string",["number","number"]),this.lua_tonumberx=this.cwrap("lua_tonumberx","number",["number","number","number"]),this.lua_tointegerx=this.cwrap("lua_tointegerx","number",["number","number","number"]),this.lua_toboolean=this.cwrap("lua_toboolean","number",["number","number"]),this.lua_tolstring=this.cwrap("lua_tolstring","string",["number","number","number"]),this.lua_rawlen=this.cwrap("lua_rawlen","number",["number","number"]),this.lua_tocfunction=this.cwrap("lua_tocfunction","number",["number","number"]),this.lua_touserdata=this.cwrap("lua_touserdata","number",["number","number"]),this.lua_tothread=this.cwrap("lua_tothread","number",["number","number"]),this.lua_topointer=this.cwrap("lua_topointer","number",["number","number"]),this.lua_arith=this.cwrap("lua_arith",null,["number","number"]),this.lua_rawequal=this.cwrap("lua_rawequal","number",["number","number","number"]),this.lua_compare=this.cwrap("lua_compare","number",["number","number","number","number"]),this.lua_pushnil=this.cwrap("lua_pushnil",null,["number"]),this.lua_pushnumber=this.cwrap("lua_pushnumber",null,["number","number"]),this.lua_pushinteger=this.cwrap("lua_pushinteger",null,["number","number"]),this.lua_pushlstring=this.cwrap("lua_pushlstring","string",["number","string|number","number"]),this.lua_pushstring=this.cwrap("lua_pushstring","string",["number","string|number"]),this.lua_pushcclosure=this.cwrap("lua_pushcclosure",null,["number","number","number"]),this.lua_pushboolean=this.cwrap("lua_pushboolean",null,["number","number"]),this.lua_pushlightuserdata=this.cwrap("lua_pushlightuserdata",null,["number","number"]),this.lua_pushthread=this.cwrap("lua_pushthread","number",["number"]),this.lua_getglobal=this.cwrap("lua_getglobal","number",["number","string"]),this.lua_gettable=this.cwrap("lua_gettable","number",["number","number"]),this.lua_getfield=this.cwrap("lua_getfield","number",["number","number","string"]),this.lua_geti=this.cwrap("lua_geti","number",["number","number","number"]),this.lua_rawget=this.cwrap("lua_rawget","number",["number","number"]),this.lua_rawgeti=this.cwrap("lua_rawgeti","number",["number","number","number"]),this.lua_rawgetp=this.cwrap("lua_rawgetp","number",["number","number","number"]),this.lua_createtable=this.cwrap("lua_createtable",null,["number","number","number"]),this.lua_newuserdatauv=this.cwrap("lua_newuserdatauv","number",["number","number","number"]),this.lua_getmetatable=this.cwrap("lua_getmetatable","number",["number","number"]),this.lua_getiuservalue=this.cwrap("lua_getiuservalue","number",["number","number","number"]),this.lua_setglobal=this.cwrap("lua_setglobal",null,["number","string"]),this.lua_settable=this.cwrap("lua_settable",null,["number","number"]),this.lua_setfield=this.cwrap("lua_setfield",null,["number","number","string"]),this.lua_seti=this.cwrap("lua_seti",null,["number","number","number"]),this.lua_rawset=this.cwrap("lua_rawset",null,["number","number"]),this.lua_rawseti=this.cwrap("lua_rawseti",null,["number","number","number"]),this.lua_rawsetp=this.cwrap("lua_rawsetp",null,["number","number","number"]),this.lua_setmetatable=this.cwrap("lua_setmetatable","number",["number","number"]),this.lua_setiuservalue=this.cwrap("lua_setiuservalue","number",["number","number","number"]),this.lua_callk=this.cwrap("lua_callk",null,["number","number","number","number","number"]),this.lua_pcallk=this.cwrap("lua_pcallk","number",["number","number","number","number","number","number"]),this.lua_load=this.cwrap("lua_load","number",["number","number","number","string","string"]),this.lua_dump=this.cwrap("lua_dump","number",["number","number","number","number"]),this.lua_yieldk=this.cwrap("lua_yieldk","number",["number","number","number","number"]),this.lua_resume=this.cwrap("lua_resume","number",["number","number","number","number"]),this.lua_status=this.cwrap("lua_status","number",["number"]),this.lua_isyieldable=this.cwrap("lua_isyieldable","number",["number"]),this.lua_setwarnf=this.cwrap("lua_setwarnf",null,["number","number","number"]),this.lua_warning=this.cwrap("lua_warning",null,["number","string","number"]),this.lua_error=this.cwrap("lua_error","number",["number"]),this.lua_next=this.cwrap("lua_next","number",["number","number"]),this.lua_concat=this.cwrap("lua_concat",null,["number","number"]),this.lua_len=this.cwrap("lua_len",null,["number","number"]),this.lua_stringtonumber=this.cwrap("lua_stringtonumber","number",["number","string"]),this.lua_getallocf=this.cwrap("lua_getallocf","number",["number","number"]),this.lua_setallocf=this.cwrap("lua_setallocf",null,["number","number","number"]),this.lua_toclose=this.cwrap("lua_toclose",null,["number","number"]),this.lua_closeslot=this.cwrap("lua_closeslot",null,["number","number"]),this.lua_getstack=this.cwrap("lua_getstack","number",["number","number","number"]),this.lua_getinfo=this.cwrap("lua_getinfo","number",["number","string","number"]),this.lua_getlocal=this.cwrap("lua_getlocal","string",["number","number","number"]),this.lua_setlocal=this.cwrap("lua_setlocal","string",["number","number","number"]),this.lua_getupvalue=this.cwrap("lua_getupvalue","string",["number","number","number"]),this.lua_setupvalue=this.cwrap("lua_setupvalue","string",["number","number","number"]),this.lua_upvalueid=this.cwrap("lua_upvalueid","number",["number","number","number"]),this.lua_upvaluejoin=this.cwrap("lua_upvaluejoin",null,["number","number","number","number","number"]),this.lua_sethook=this.cwrap("lua_sethook",null,["number","number","number","number"]),this.lua_gethook=this.cwrap("lua_gethook","number",["number"]),this.lua_gethookmask=this.cwrap("lua_gethookmask","number",["number"]),this.lua_gethookcount=this.cwrap("lua_gethookcount","number",["number"]),this.lua_setcstacklimit=this.cwrap("lua_setcstacklimit","number",["number","number"]),this.luaopen_base=this.cwrap("luaopen_base","number",["number"]),this.luaopen_coroutine=this.cwrap("luaopen_coroutine","number",["number"]),this.luaopen_table=this.cwrap("luaopen_table","number",["number"]),this.luaopen_io=this.cwrap("luaopen_io","number",["number"]),this.luaopen_os=this.cwrap("luaopen_os","number",["number"]),this.luaopen_string=this.cwrap("luaopen_string","number",["number"]),this.luaopen_utf8=this.cwrap("luaopen_utf8","number",["number"]),this.luaopen_math=this.cwrap("luaopen_math","number",["number"]),this.luaopen_debug=this.cwrap("luaopen_debug","number",["number"]),this.luaopen_package=this.cwrap("luaopen_package","number",["number"]),this.luaL_openlibs=this.cwrap("luaL_openlibs",null,["number"])}lua_remove(i,c){this.lua_rotate(i,c,-1),this.lua_pop(i,1)}lua_pop(i,c){this.lua_settop(i,-c-1)}luaL_getmetatable(i,c){return this.lua_getfield(i,v,c)}lua_yield(i,c){return this.lua_yieldk(i,c,0,null)}lua_upvalueindex(i){return v-i}ref(i){const c=this.referenceTracker.get(i);if(c)return c.refCount++,c.index;const R=this.availableReferences.pop(),N=R===void 0?this.referenceMap.size+1:R;return this.referenceMap.set(N,i),this.referenceTracker.set(i,{refCount:1,index:N}),this.lastRefIndex=N,N}unref(i){const c=this.referenceMap.get(i);if(c===void 0)return;const R=this.referenceTracker.get(c);if(R===void 0){this.referenceTracker.delete(c),this.availableReferences.push(i);return}R.refCount--,R.refCount<=0&&(this.referenceTracker.delete(c),this.referenceMap.delete(i),this.availableReferences.push(i))}getRef(i){return this.referenceMap.get(i)}getLastRefIndex(){return this.lastRefIndex}printRefs(){for(const[i,c]of this.referenceMap.entries())console.log(i,c)}cwrap(i,c,R){return R.some(ne=>ne==="string|number")?(...ne)=>{const Re=[],Ne=R.map((Le,oe)=>{var ge;if(Le==="string|number"){if(typeof ne[oe]=="number")return"number";if(((ge=ne[oe])===null||ge===void 0?void 0:ge.length)>1024){const Be=this.module.stringToNewUTF8(ne[oe]);return ne[oe]=Be,Re.push(Be),"number"}else return"string"}return Le});try{return this.module.ccall(i,c,Ne,ne)}finally{for(const Le of Re)this.module._free(Le)}}:(...ne)=>this.module.ccall(i,c,R,ne)}}var Ae="1.16.0";class Je{constructor(i,c){var R;i===void 0&&(typeof window=="object"&&typeof window.document<"u"||typeof self=="object"&&((R=self==null?void 0:self.constructor)===null||R===void 0?void 0:R.name)==="DedicatedWorkerGlobalScope")&&(i=`https://unpkg.com/wasmoon@${Ae}/dist/glue.wasm`),this.luaWasmPromise=cn.initialize(i,c)}async mountFile(i,c){this.mountFileSync(await this.getLuaModule(),i,c)}mountFileSync(i,c,R){const N=c.lastIndexOf("/"),ne=c.substring(N+1),Re=c.substring(0,c.length-ne.length-1);if(Re.length>0){const Ne=Re.split("/").reverse();let Le="";for(;Ne.length;){const oe=Ne.pop();if(!oe)continue;const ge=`${Le}/${oe}`;try{i.module.FS.mkdir(ge)}catch{}Le=ge}}i.module.FS.writeFile(c,R)}async createEngine(i={}){return new sn(await this.getLuaModule(),i)}async getLuaModule(){return this.luaWasmPromise}}r.Decoration=k,r.LUAI_MAXSTACK=p,r.LUA_MULTRET=d,r.LUA_REGISTRYINDEX=v,r.LuaEngine=sn,r.LuaFactory=Je,r.LuaGlobal=Y,r.LuaMultiReturn=q,r.LuaRawResult=D,r.LuaThread=K,r.LuaTimeoutError=g,r.LuaTypeExtension=F,r.LuaWasm=cn,r.PointerSize=o,r.decorate=b,r.decorateFunction=pe,r.decorateProxy=le,r.decorateUserdata=qe}))})(uo,uo.exports)),uo.exports}var Tp=Sp();const Ep="/greipr/assets/glue-Dlydm7r2.wasm",Mp=`-- Verified Digitakt II MIDI CC / SysEx parameter catalog.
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
`,Ap=`-- Pure MIDI parsing, NRPN decoding, relative encoder math, curves, and feedback builders.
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
`,Rp=`-- Read-only Elektron Digitakt II SysEx protocol & dump decoder.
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
`,Lp=`-- Deterministic half-duplex SysEx transport channel for Elektron Digitakt II.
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
`,Cp=`-- High-level Digitakt II sync orchestrator built on top of lib/sync_channel.lua.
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
`,Op=`-- Digitakt II SysEx synchronization, API identity, and 0x54 MIDI diagnostics for greipr.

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
  if r.flush_pending_recall then
    r:flush_pending_recall(now)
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
  if pending then
    if pending.kind == "dump" then
      if dump_type ~= pending.expected_type or (pending.expected_slot ~= nil and slot ~= pending.expected_slot) then
        return false
      end
      if pending.stream_spec then
        return pending.stream_spec
      end
    elseif pending.kind == "active" then
      if dump_type ~= r.sx.KIT_TRACK_SOUND_RESPONSE or not track_hint or not pending.pending_tracks[track_hint] then
        return false
      end
      pending.stream_specs = pending.stream_specs or {}
      if pending.stream_specs[track_hint] then
        return pending.stream_specs[track_hint]
      end
    end
  end

  -- Always capture all known parameters from incoming dumps into the sparse watch map
  -- so \`last_sync_pool\` can instantaneously supply values when new mappings are added later.
  local spec = r.sx.build_watch_map(dump_type, r.dt2.PARAMETERS, nil, track_hint)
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
  local filter_needed = (needed ~= nil and next(needed) ~= nil)

  local extract_params = frame.params or r.dt2.PARAMETERS
  -- Extract ALL known parameters from this dump so \`last_sync_pool\` caches the full frame
  local values, err = r.sx.extract_values_from_frame(frame, extract_params, nil)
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
  local is_track_poll = (pending and pending.track_poll == true)
  local is_merge_only = (pending and pending.merge_lstsnc == true)
  local update_pool = (not is_track_poll) and (is_pat_kit or is_merge_only or not (pending and pending.silent))
  local pool = nil
  if update_pool then
    r.last_sync_pool = r.last_sync_pool or {}
    pool = r.last_sync_pool
  end

  for key, val in pairs(values) do
    local clamped = r.mc.clamp(r.mc.round(val), 0, 127)
    if pool then
      if (not is_merge_only) or pool[key] == nil then
        pool[key] = clamped
      end
      if out_auto and active_prefix and is_track_sound and key:sub(1, #active_prefix) == active_prefix then
        local pid = key:sub(#active_prefix + 1)
        if pid ~= "" and ((not is_merge_only) or pool["AUTO:" .. pid] == nil) then
          pool["AUTO:" .. pid] = clamped
        end
      end
    end
    if (not filter_needed) or needed[key] then
      r:set_param_state(key, val, true)
      if out_auto and active_prefix and is_track_sound and key:sub(1, #active_prefix) == active_prefix then
        local pid = key:sub(#active_prefix + 1)
        if pid ~= "" then
          r:set_param_state("AUTO:" .. pid, val, true)
        end
      end
      count = count + 1
    end
  end
  if is_merge_only and r.snapshots and r.snapshots[0] then
    r:rebuild_lstsnc(true, false)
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

  if is_pat_kit and not is_merge_only then
    r:rebuild_lstsnc(true, true)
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
    r:rebuild_lstsnc(false, true)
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
    if r.pending_sync and r.pending_sync.silent and r.pending_sync.merge_lstsnc and not r.pending_sync.rx_started_at then
      -- Explicit SYNC supersedes an unanswered background merge_lstsnc request
      r.pending_sync = nil
    else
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
  -- Fresh explicit/PC sync resets the ephemeral dump pool so stale data from previous patterns is not retained
  r.last_sync_pool = {}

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
`,Np=`-- Feedback & echo-guard engine for greipr.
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
`,Pp=`-- Mapping mode evaluation & glide engine for greipr.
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
`,Ip=`-- System meta-action engine & observable system states for greipr.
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
`,Fp=`-- Declarative profile validator for greipr.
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

  -- Global snapshot parameter cap was removed (recall/morph use batched TX).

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
`,Dp=`-- Compact pure-Lua YAML 1.2 (Core Schema) parser and serializer for greipr.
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
`,qp=`-- Persistent storage for greipr config, session, and YAML mapping profiles.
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
  force_map_keys = { snapshots = true, values = true, snapshot_targets = true, excluded = true, snap_exclude = true },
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
    snapshots_entry = { "ts", "count", "values", "targets", "excluded" },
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
`,Up=`-- Core routing engine: MIDI Learn, multi-port controller routing,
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
local RECALL_BATCH_INTERVAL_MS = 15
local LEARN_REL_PROBE_MS = 300
M.SNAP_TX_BATCH_SIZE = 24
M.MAX_SNAP_PARAMS = 24 -- deprecated; kept only for legacy callers, no longer enforced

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
    SNAP_TX_BATCH_SIZE = M.SNAP_TX_BATCH_SIZE,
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
    last_snap_recall = nil,
    last_snap_recall_seq = 0,
    snapshots = {}, -- [0]=LSTSNC projected from last_sync_pool, [1..4]=user scene snapshots
    last_sync_pool = {}, -- ephemeral full-dump cache from last sync (key -> 0..127)
    snap_exclude = {}, -- legacy unused (per-snapshot excluded lives in snapshots[slot].excluded)
    recall_queue = nil, -- batched recall TX queue ({ items, idx, last_send_ms, slot })
    morph = {
      active = false,
      pos = 0,
      target_slot = nil,
      base = nil,
      diff_keys = nil,
      cursor = 1,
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
  self.snap_exclude[key] = want and true or nil
  self.dirty = true
  self.on_change("snap_exclude_changed")
  return true, "ok"
end

function Router:toggle_snap_excluded(key)
  return self:set_snap_excluded(key, not self:is_snap_excluded(key))
end

-- Legacy no-op: global snapshot parameter cap was removed in favor of batched TX (SNAP_TX_BATCH_SIZE).
function Router:enforce_snap_limit_for(_mapping, _mapping_idx)
  return {}
end

function Router:count_snapshot_keys(override_mapping, replace_idx)
  local keys = {}
  local count = 0
  local function add_mapping(m)
    if not m or m.enabled == false then return end
    for _, t in ipairs(m.targets or {}) do
      if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
        local k = self:state_key(t)
        if k and not keys[k] then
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

-- Projects ephemeral \`last_sync_pool\` onto current enabled mappings & feedback rules into slot 0 (LS).
-- When \`last_sync_pool\` is populated, adding/enabling a mapping immediately pulls its value from the
-- cached sync dump (and seeds param_state if missing) without requiring a new full SysEx dump.
function Router:rebuild_lstsnc(silent, update_ts)
  local pool = self.last_sync_pool
  if not pool or next(pool) == nil then
    return self.snapshots and self.snapshots[0] or nil
  end
  local values = {}
  local targets = {}
  local count = 0
  local has_any_targets = false
  local function record_from_pool(t)
    if not t or meta_engine.is_meta_target(t) or meta_engine.is_sys_source(t) then return end
    local k = self:state_key(t)
    if not k then return end
    has_any_targets = true
    local pv = pool[k]
    if pv ~= nil and values[k] == nil then
      values[k] = pv
      targets[k] = clone_target(t)
      count = count + 1
      if self.param_state[k] == nil then
        self:set_param_state(k, pv, true)
      end
    end
  end
  for _, m in ipairs(self.mappings or {}) do
    if m.enabled ~= false then
      for _, t in ipairs(m.targets or {}) do
        record_from_pool(t)
      end
    end
  end
  for _, fb in ipairs(self.feedback_rules or {}) do
    if fb.enabled ~= false then
      record_from_pool(fb.source)
    end
  end
  -- Empty profile fallback: preserve pool entries so LS is usable even before creating mappings
  if not has_any_targets then
    for k, v in pairs(pool) do
      values[k] = v
      count = count + 1
    end
  end
  local prev_ts = self.snapshots and self.snapshots[0] and self.snapshots[0].ts or 0
  if count == 0 and has_any_targets then
    self.snapshots[0] = nil
  else
    self.snapshots[0] = {
      values = values,
      targets = targets,
      excluded = {},
      count = count,
      ts = (update_ts or prev_ts == 0) and self.now_ms() or prev_ts,
    }
  end
  self:broadcast_sys_feedback("sys.lstsnc")
  if self.morph and self.morph.target_slot == 0 then
    self:reset_morph()
  end
  if not silent then
    self.on_change("snapshot_captured")
  end
  return self.snapshots[0]
end

function Router:capture_snapshot(slot_idx, include_all, silent)
  local values = {}
  local targets = {}
  local count = 0
  local function record_target(t)
    if not t or meta_engine.is_meta_target(t) or meta_engine.is_sys_source(t) then return end
    local k = self:state_key(t)
    if k and values[k] == nil and self.param_state[k] ~= nil then
      values[k] = self.param_state[k]
      targets[k] = clone_target(t)
      count = count + 1
    end
  end
  for _, m in ipairs(self.mappings) do
    if m.enabled ~= false then
      for _, t in ipairs(m.targets or {}) do
        record_target(t)
      end
    end
  end
  if slot_idx == 0 then
    for _, fb in ipairs(self.feedback_rules or {}) do
      if fb.enabled ~= false then
        record_target(fb.source)
      end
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
    self.last_sync_pool = self.last_sync_pool or {}
    for k, v in pairs(values) do
      self.last_sync_pool[k] = v
    end
  end
  self.snapshots[slot_idx] = {
    values = values,
    targets = targets,
    excluded = {},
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

function Router:is_snapshot_key_excluded(slot_idx, key)
  local snap = self.snapshots and self.snapshots[slot_idx]
  if not snap or not snap.excluded or not key then return false end
  return snap.excluded[key] == true
end

function Router:set_snapshot_key_excluded(slot_idx, key, excluded)
  if type(slot_idx) ~= "number" or slot_idx < 1 or slot_idx > 4 then return false, "invalid_slot" end
  local snap = self.snapshots and self.snapshots[slot_idx]
  if not snap or not snap.values or snap.values[key] == nil then return false, "missing_key" end
  snap.excluded = snap.excluded or {}
  local want = (excluded == true)
  local prev = (snap.excluded[key] == true)
  if want == prev then return true, "unchanged" end
  snap.excluded[key] = want and true or nil
  self.dirty = true
  if self.morph and self.morph.target_slot == slot_idx then
    self:reset_morph()
  end
  self.on_change("snapshot_updated")
  return true, "ok"
end

function Router:toggle_snapshot_key_excluded(slot_idx, key)
  return self:set_snapshot_key_excluded(slot_idx, key, not self:is_snapshot_key_excluded(slot_idx, key))
end

function Router:remove_snapshot_key(slot_idx, key)
  if type(slot_idx) ~= "number" or slot_idx < 1 or slot_idx > 4 then return false end
  local snap = self.snapshots and self.snapshots[slot_idx]
  if not snap or not snap.values or snap.values[key] == nil then return false end
  snap.values[key] = nil
  if snap.targets then snap.targets[key] = nil end
  if snap.excluded then snap.excluded[key] = nil end
  local cnt = 0
  for _ in pairs(snap.values) do cnt = cnt + 1 end
  snap.count = cnt
  if cnt == 0 then
    self:clear_snapshot(slot_idx)
    return true
  end
  self.dirty = true
  if self.morph and self.morph.target_slot == slot_idx then
    self:reset_morph()
  end
  self.on_change("snapshot_updated")
  return true
end

function Router:snapshot_active_count(slot_idx)
  local snap = self.snapshots and self.snapshots[slot_idx]
  if not snap or not snap.values then return 0 end
  local excl = (slot_idx >= 1) and snap.excluded or nil
  local cnt = 0
  for k in pairs(snap.values) do
    if not (excl and excl[k] == true) then
      cnt = cnt + 1
    end
  end
  return cnt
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

function Router:send_snapshot_entry(entry)
  if entry.target then
    return self:send_target(entry.target, entry.value, nil) ~= nil
  end
  local trk, pid = parse_param_key(entry.key)
  if trk and pid and self.dt2.BY_ID[pid] then
    return self:send_target({ track = trk, parameter_id = pid }, entry.value, nil) ~= nil
  end
  self:set_param_state(entry.key, entry.value, true)
  return true
end

function Router:recall_snapshot(slot_idx)
  local snap = self.snapshots[slot_idx]
  if not snap or not snap.values then return 0 end
  self:reset_morph()
  self.recall_queue = nil

  local excl = (slot_idx >= 1) and snap.excluded or nil
  local items = {}
  for k, v in pairs(snap.values) do
    if not (excl and excl[k] == true) then
      items[#items + 1] = {
        key = k,
        value = v,
        target = snap.targets and snap.targets[k] or nil,
      }
    end
  end
  if #items == 0 then return 0 end
  table.sort(items, function(a, b) return a.key < b.key end)

  local batch = M.SNAP_TX_BATCH_SIZE or 24
  local first_n = math.min(#items, batch)
  local sent_count = 0
  for i = 1, first_n do
    if self:send_snapshot_entry(items[i]) then
      sent_count = sent_count + 1
    end
  end

  local queued_tail = 0
  if #items > first_n and self.config.armed then
    self.recall_queue = {
      items = items,
      idx = first_n + 1,
      last_send_ms = self.now_ms(),
      slot = slot_idx,
    }
    queued_tail = #items - first_n
  end

  local total = sent_count + queued_tail
  if total > 0 then
    self.last_snap_recall_seq = (self.last_snap_recall_seq or 0) + 1
    self.last_snap_recall = {
      slot = slot_idx,
      label = (slot_idx == 0) and "LS" or ("S" .. tostring(slot_idx)),
      count = total,
      seq = self.last_snap_recall_seq,
    }
  end

  self.on_change("snapshot_recalled")
  return total
end

function Router:flush_pending_recall(now)
  local q = self.recall_queue
  if not q then return false end
  if not self.config.armed then
    self.recall_queue = nil
    return false
  end
  now = now or self.now_ms()
  if (now - (q.last_send_ms or 0)) < RECALL_BATCH_INTERVAL_MS then
    return false
  end
  local batch = M.SNAP_TX_BATCH_SIZE or 24
  local sent = 0
  local items = q.items
  local idx = q.idx or 1
  local n = #items
  while idx <= n and sent < batch do
    self:send_snapshot_entry(items[idx])
    idx = idx + 1
    sent = sent + 1
  end
  q.idx = idx
  q.last_send_ms = now
  if idx > n then
    self.recall_queue = nil
    self.on_change("snapshot_recalled")
  end
  return sent > 0
end

function Router:clear_snapshot(slot_idx)
  if not self.snapshots[slot_idx] then return false end
  self.snapshots[slot_idx] = nil
  if slot_idx == 0 then
    self.last_sync_pool = {}
  elseif slot_idx >= 1 then
    self.dirty = true
  end
  if self.recall_queue and self.recall_queue.slot == slot_idx then
    self.recall_queue = nil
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
  self.recall_queue = nil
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
  m.cursor = 1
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
  local batch = M.SNAP_TX_BATCH_SIZE or 24
  local diffs = m.diff_keys
  local n = #diffs
  local sent_count = 0
  local any_remaining = false

  if n > 0 then
    local start_idx = m.cursor or 1
    if start_idx < 1 or start_idx > n then start_idx = 1 end
    local next_cursor = start_idx
    for step = 0, n - 1 do
      local idx = ((start_idx - 1 + step) % n) + 1
      local entry = diffs[idx]
      local next_v = nil
      if entry.is_discrete then
        if disc_mode == "all" then
          next_v = (shaped >= 0.5) and entry.target_v or entry.base_v
        end
      else
        next_v = self.mc.clamp(self.mc.round(entry.base_v + shaped * (entry.target_v - entry.base_v)), 0, 127)
      end
      if next_v ~= nil and next_v ~= self.param_state[entry.key] then
        if sent_count < batch then
          if self:send_target(entry.target, next_v, origin_source) ~= nil then
            sent_count = sent_count + 1
          end
          next_cursor = (idx % n) + 1
        else
          any_remaining = true
          break
        end
      end
    end
    m.cursor = next_cursor
  end

  m.last_send_ms = now
  if any_remaining then
    m.pending_pos = pos
    m.pending_opts = opts
  else
    m.pending_pos = nil
    m.pending_opts = nil
  end
  m.pos = pos
  if pos <= 0 and not any_remaining then
    m.active = false
    m.base = nil
    m.diff_keys = nil
    m.cursor = 1
    m.target_slot = nil
  else
    m.active = (pos > 0) or any_remaining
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
  if slot >= 1 and self:snapshot_active_count(slot) == 0 then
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
  self.recall_queue = nil

  local m = self.morph
  if m.target_slot ~= slot or not m.base or not m.diff_keys then
    local base = {}
    local diffs = {}
    local excl = (slot >= 1) and snap.excluded or nil
    for k, target_v in pairs(snap.values) do
      if not (excl and excl[k] == true) then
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
    end
    table.sort(diffs, function(a, b) return a.key < b.key end)
    m.target_slot = slot
    m.base = base
    m.diff_keys = diffs
    m.cursor = 1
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
  self:rebuild_lstsnc(true)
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
  self:rebuild_lstsnc(true)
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
  self:rebuild_lstsnc(true)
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
  self:rebuild_lstsnc(true)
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
  self:rebuild_lstsnc(true)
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
  self:rebuild_lstsnc(true)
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
  self:rebuild_lstsnc(true)
  self.on_change("feedback_deleted")
  return true
end

function Router:toggle_feedback_rule(index)
  local rule = self.feedback_rules[index]
  if not rule then return false end
  rule.enabled = not rule.enabled
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("feedback_toggled")
  return true
end

function Router:load_profile_data(data)
  self:stop_learn()
  self.mappings = {}
  self.feedback_rules = {}
  self.snapshots = {}
  self.last_sync_pool = {}
  self.snap_exclude = {}
  self.recall_queue = nil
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
  self.last_snap_recall = nil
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
        local vals, tgts, excl, cnt = {}, {}, {}, 0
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
        if type(raw_snap.excluded) == "table" then
          for k, v in pairs(raw_snap.excluded) do
            if type(k) == "string" and v == true and vals[k] ~= nil then
              excl[k] = true
            end
          end
        end
        self.snapshots[si] = { values = vals, targets = tgts, excluded = excl, count = cnt, ts = raw_snap.ts or 0 }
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
      local vals, tgts, excl = {}, {}, {}
      for k, v in pairs(snap.values or {}) do vals[k] = v end
      for k, t in pairs(snap.targets or {}) do tgts[k] = clone_target(t) end
      local has_excl = false
      for k, v in pairs(snap.excluded or {}) do
        if v == true and vals[k] ~= nil then
          excl[k] = true
          has_excl = true
        end
      end
      local entry = { values = vals, targets = tgts, count = snap.count or 0, ts = snap.ts or 0 }
      if has_excl then
        entry.excluded = excl
      end
      out.snapshots[si] = entry
    end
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

function Router:start_dt2_learn(on_dt2, opts)
  self.learn.active = true
  self.learn.keep_active = (opts and opts.keep_active == true)
  self.learn.detect_relative = false
  self.learn.gate_learn = false
  self.learn.on_capture = nil
  self.learn.on_dt2 = on_dt2
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.learn.probe_event = nil
  self.learn.probe_deadline = nil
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
`,Bp=`-- Web / PWA Runtime Adapter for Greipr (runs inside Lua 5.4 WASM via wasmoon).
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

  local router
  router = router_mod.new({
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
      elseif reason == "snapshot_recalled" then
        if router then
          router.mru_slots = {}
          router.mru_times = {}
          router.mru_seq = {}
          router.mru_source_norm = {}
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
    router:flush_pending_recall()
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

    -- Helper to parse snapshot state key into (track, parameter_id)
    local function parse_snap_key(key)
      if type(key) ~= "string" then return nil, nil end
      local trk_s, pid = string.match(key, "^([^:]+):(.+)$")
      if not trk_s or not pid then return nil, nil end
      local up = string.upper(trk_s)
      if up == "FX" then return "fx", pid end
      if up == "AUTO" then return "auto", pid end
      if up == "CUR" or up == "CURRENT" then return "current", pid end
      return tonumber(trk_s), pid
    end

    local function snap_track_order(trk)
      if trk == "fx" then return 0 end
      if type(trk) == "number" then return trk end
      if trk == "auto" then return 17 end
      if trk == "current" then return 18 end
      return 99
    end

    -- Snapshots (0 = LS, 1..4 = S1..S4)
    local snaps_out = as_array({})
    for slot = 0, 4 do
      local s = router.snapshots and router.snapshots[slot] or nil
      local excl = (slot >= 1 and s and s.excluded) or nil
      local entries = as_array({})
      local active_cnt = 0
      if s and type(s.values) == "table" then
        for k, raw_v in pairs(s.values) do
          local t = s.targets and s.targets[k] or nil
          local trk, pid
          if t then
            trk, pid = t.track, t.parameter_id
          else
            trk, pid = parse_snap_key(k)
          end
          local p = pid and dt2_params.BY_ID[pid] or nil
          local fmt_v = p and dt2_params.format_short(p, raw_v) or tostring(raw_v)
          local is_excl = (excl ~= nil and excl[k] == true)
          if not is_excl then active_cnt = active_cnt + 1 end
          local lbl = t and format_target_short(t)
            or (trk and pid and format_target_short({ track = trk, parameter_id = pid }))
            or tostring(k)
          entries[#entries + 1] = {
            key = k,
            track = trk or 1,
            parameter_id = pid or tostring(k),
            label = lbl,
            section = (p and p.section) or "",
            value = raw_v,
            formatted_val = fmt_v,
            excluded = is_excl,
            _ord = snap_track_order(trk),
          }
        end
        table.sort(entries, function(a, b)
          if a._ord ~= b._ord then return a._ord < b._ord end
          if a.section ~= b.section then return a.section < b.section end
          return a.parameter_id < b.parameter_id
        end)
        for i = 1, #entries do entries[i]._ord = nil end
      end
      local cnt = #entries
      snaps_out[slot + 1] = {
        slot = slot,
        label = (slot == 0) and "LS" or ("S" .. tostring(slot)),
        filled = (s ~= nil and cnt > 0),
        count = cnt,
        active_count = active_cnt,
        ts = (s and s.ts) or 0,
        entries = entries,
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
      last_snap_recall = router.last_snap_recall,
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

  function api.set_snapshot_key_excluded(slot, key, excluded)
    local ok, reason = router:set_snapshot_key_excluded(tonumber(slot) or 1, key, excluded == true)
    return encode_json({ ok = ok == true, reason = reason or "" })
  end

  function api.toggle_snapshot_key_excluded(slot, key)
    local ok, reason = router:toggle_snapshot_key_excluded(tonumber(slot) or 1, key)
    return encode_json({ ok = ok == true, reason = reason or "" })
  end

  function api.remove_snapshot_key(slot, key)
    return router:remove_snapshot_key(tonumber(slot) or 1, key) == true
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

  local function sync_missing_from_pool(targets)
    if not targets or not router.sync_targets then return end
    local pool = router.last_sync_pool
    if not pool or next(pool) == nil then return end
    local missing = {}
    for _, t in ipairs(targets) do
      if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
        local k = router:state_key(t)
        if k and pool[k] == nil then
          missing[#missing + 1] = t
        end
      end
    end
    if #missing > 0 then
      router:sync_targets(missing, { silent = true })
    end
  end

  function api.add_mapping_json(spec_json)
    local spec = decode_json(spec_json)
    local m = router:add_mapping(spec or {})
    if m and m.enabled ~= false then
      sync_missing_from_pool(m.targets)
    end
    return encode_json({ mapping = m, auto_excluded = as_array({}) })
  end

  function api.replace_mapping_json(index0, spec_json)
    local spec = decode_json(spec_json)
    local idx1 = (tonumber(index0) or 0) + 1
    local m = router:replace_mapping(idx1, spec or {})
    if m and m.enabled ~= false then
      sync_missing_from_pool(m.targets)
    end
    return encode_json({ mapping = m, auto_excluded = as_array({}) })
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
    if added and added.enabled ~= false then
      sync_missing_from_pool(added.targets)
    end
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
    if r and r.enabled ~= false and r.source and not meta_engine.is_sys_source(r.source) then
      sync_missing_from_pool({ r.source })
    end
    return encode_json(r)
  end

  function api.replace_feedback_json(index0, spec_json)
    local spec = decode_json(spec_json)
    local r = router:replace_feedback_rule((tonumber(index0) or 0) + 1, spec or {})
    if r and r.enabled ~= false and r.source and not meta_engine.is_sys_source(r.source) then
      sync_missing_from_pool({ r.source })
    end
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
    elseif mode == "watch_bulk" then
      router:start_dt2_learn(function(learned)
        if host.on_learn_capture then
          local payload = {
            kind = "dst",
            track = learned.track,
            parameter_id = learned.parameter_id,
            value = learned.value,
          }
          host.on_learn_capture(encode_json(payload))
        end
      end, { keep_active = true })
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
    for _, s in pairs(data.snapshots) do
      if type(s) == "table" then
        if type(s.values) == "table" then s.values = as_object(s.values) end
        if type(s.targets) == "table" then s.targets = as_object(s.targets) end
        if type(s.excluded) == "table" then s.excluded = as_object(s.excluded) end
      end
    end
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
    for _, s in pairs(res.snapshots) do
      if type(s) == "table" then
        if type(s.values) == "table" then s.values = as_object(s.values) end
        if type(s.targets) == "table" then s.targets = as_object(s.targets) end
        if type(s.excluded) == "table" then s.excluded = as_object(s.excluded) end
      end
    end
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
`,$p=[["lib.dt2_params",Mp],["lib.midi_core",Ap],["lib.sysex",Rp],["lib.sync_channel",Lp],["lib.sync_engine",Cp],["lib.dt2_sync",Op],["lib.feedback_engine",Np],["lib.mode_engine",Pp],["lib.meta_engine",Ip],["lib.profile_validator",Fp],["lib.yaml",Dp],["lib.storage",qp],["lib.router",Up],["web_runtime",Bp]],jp=Array.from({length:256},(a,n)=>n.toString(16).padStart(2,"0").toUpperCase());function Yp(a){const n=new Array(a.length);for(let r=0;r<a.length;r++)n[r]=jp[a[r]];return n.join("")}function Gp(a){const n=Math.floor(a.length/2),r=new Uint8Array(n);for(let l=0;l<n;l++)r[l]=parseInt(a.slice(l*2,l*2+2),16)&255;return r}class $u{constructor(n,r){pn(this,"lua");pn(this,"api");pn(this,"catalogCache",null);this.lua=n,this.api=r}static async create(n){const r=typeof window<"u"?Ep:void 0,o=await new Tp.LuaFactory(r).createEngine();for(const[p,v]of $p)o.global.set("__mod_src",v),o.doStringSync(`
        local src = __mod_src
        package.preload[${JSON.stringify(p)}] = function()
          local fn, err = load(src, ${JSON.stringify(p)})
          if not fn then error("Failed compiling " .. ${JSON.stringify(p)} .. ": " .. tostring(err)) end
          return fn()
        end
      `);o.doStringSync("__mod_src = nil"),o.global.set("__greipr_host",{send_midi_short:(p,v,g,k,b)=>{n.sendMidiShort(p,v,g,k,b)},send_midi_hex:(p,v)=>{n.sendMidiBytes(p,Gp(v))},port_name:p=>n.portName(p),find_dt2_port:()=>n.findDt2Port()??void 0,now_ms:()=>n.nowMs(),get_bpm:()=>n.getBpm(),on_change:p=>n.onChange(p),on_learn_capture:p=>{try{n.onLearnCapture(JSON.parse(p))}catch(v){console.error("Failed parsing learn capture",v)}}}),o.doStringSync(`
      local web_runtime = require("web_runtime")
      __greipr_api = web_runtime.create(__greipr_host)
    `);const d=o.global.get("__greipr_api");return new $u(o,d)}destroy(){this.lua.global.close()}getCatalog(){if(!this.catalogCache){const n=this.api.get_catalog_json();this.catalogCache=JSON.parse(n)}return this.catalogCache}getSnapshot(){const n=this.api.get_snapshot_json();return JSON.parse(n)}formatParamValue(n,r,l){return this.api.format_param_value(n,r??void 0,l??"")}onMidi(n,r){return r.length===0?!1:r.length<=3?!!this.api.on_midi_short(n,r[0]??0,r[1]??0,r[2]??0,r.length):!!this.api.on_midi_hex(n,Yp(r))}tick(){this.api.tick()}applyConfig(n){this.api.apply_config_json(JSON.stringify(n))}exportConfig(){return JSON.parse(this.api.export_config_json())}setArmed(n){this.api.set_armed(n)}setActiveSnapSlot(n){this.api.set_active_snap_slot(n)}captureSnapshot(n){return Number(this.api.capture_snapshot(n)??0)}recallSnapshot(n){return Number(this.api.recall_snapshot(n)??0)}clearSnapshot(n){this.api.clear_snapshot(n)}setSnapshotKeyExcluded(n,r,l){return JSON.parse(this.api.set_snapshot_key_excluded(n,r,l))}toggleSnapshotKeyExcluded(n,r){return JSON.parse(this.api.toggle_snapshot_key_excluded(n,r))}removeSnapshotKey(n,r){return!!this.api.remove_snapshot_key(n,r)}setSnapExcluded(n,r){return JSON.parse(this.api.set_snap_excluded(n,r))}toggleSnapExcluded(n){return JSON.parse(this.api.toggle_snap_excluded(n))}setMorph(n,r){this.api.set_morph(n,r??void 0)}resetMorph(){this.api.reset_morph()}panicReset(){this.api.panic_reset()}requestIdentify(){this.api.request_identify()}requestSettings(n=!1){this.api.request_settings(n)}requestSnapshot(n){this.api.request_snapshot(n??"")}runStartupCheck(){this.api.run_startup_check()}onPortsChanged(){this.api.on_ports_changed()}touchSetMappingNorm(n,r){return!!this.api.touch_set_mapping_norm(n,r)}addMapping(n){return JSON.parse(this.api.add_mapping_json(JSON.stringify(n)))}replaceMapping(n,r){return JSON.parse(this.api.replace_mapping_json(n,JSON.stringify(r)))}deleteMapping(n){return!!this.api.delete_mapping(n)}toggleMapping(n){return!!this.api.toggle_mapping(n)}reorderMapping(n,r){return!!this.api.reorder_mapping(n,r)}dupMappingNextTrack(n){const r=this.api.dup_mapping_next_track(n);return r?JSON.parse(r):null}mirrorMappingToFdbk(n){const r=this.api.mirror_mapping_to_fdbk(n);return r?JSON.parse(r):null}addFeedback(n){return JSON.parse(this.api.add_feedback_json(JSON.stringify(n)))}replaceFeedback(n,r){return JSON.parse(this.api.replace_feedback_json(n,JSON.stringify(r)))}deleteFeedback(n){return!!this.api.delete_feedback(n)}toggleFeedback(n){return!!this.api.toggle_feedback(n)}dupFeedbackNextTrack(n){const r=this.api.dup_feedback_next_track(n);return r?JSON.parse(r):null}previewFeedback(n,r=127){this.api.preview_feedback_json(JSON.stringify(n),r)}refreshAllFeedback(){return Number(this.api.refresh_all_feedback()??0)}startLearn(n){this.api.start_learn(n)}stopLearn(){this.api.stop_learn()}loadProfile(n,r,l=!1){this.api.load_profile_json(JSON.stringify(n),r??"",l)}exportProfile(){return JSON.parse(this.api.export_profile_json())}clearDirty(){this.api.clear_dirty()}setActiveProfileName(n){this.api.set_active_profile_name(n??"")}validateProfile(n){return JSON.parse(this.api.validate_profile_json(JSON.stringify(n)))}parseYamlProfile(n){return JSON.parse(this.api.parse_yaml_profile(n))}serializeYamlProfile(n){return this.api.serialize_yaml_profile(JSON.stringify(n))}}function mc(a){return a.toLowerCase().includes("digitakt")}function hc(a){const n=(a??"").trim();return n?n.replace(/\s+(in|out|input|output|midi\s*in|midi\s*out)$/i,"").trim()||n:"Unnamed MIDI"}class Vp{constructor(n){pn(this,"access",null);pn(this,"status","idle");pn(this,"errorMessage",null);pn(this,"callbacks");pn(this,"slotMap",new Map);pn(this,"allDevices",[]);pn(this,"inputBySlot",new Map);pn(this,"outputBySlot",new Map);pn(this,"savedNameToSlot",new Map);this.callbacks=n}getStatus(){return{status:this.status,error:this.errorMessage}}isSupported(){return typeof navigator<"u"&&typeof navigator.requestMIDIAccess=="function"}loadSavedBindings(n){if(this.savedNameToSlot.clear(),!!n)for(const[r,l]of Object.entries(n))l>=0&&l<=16&&this.savedNameToSlot.set(r,l)}exportSavedBindings(){const n={};for(const[r,l]of this.savedNameToSlot.entries())n[r]=l;return n}async connect(){if(!this.isSupported())return this.setStatus("unsupported","Web MIDI API is not available in this browser. Use Chrome/Edge/Brave (Desktop or Android USB-OTG) or Web MIDI Browser on iOS/iPadOS."),!1;this.setStatus("connecting");try{return this.access=await navigator.requestMIDIAccess({sysex:!0}),this.access.onstatechange=()=>{this.rescanPorts()},this.setStatus("ready"),this.rescanPorts(),!0}catch(n){const r=n instanceof Error?n.message:String(n),l=n instanceof DOMException&&(n.name==="SecurityError"||n.name==="NotAllowedError");return this.setStatus(l?"denied":"error",r),!1}}attachAccess(n){this.access=n,this.access.onstatechange=()=>this.rescanPorts(),this.setStatus("ready"),this.rescanPorts()}setStatus(n,r){this.status=n,this.errorMessage=r??null,this.callbacks.onStatusChanged(n,r)}rescanPorts(){if(!this.access)return;for(const b of this.inputBySlot.values())b.onmidimessage=null;this.inputBySlot.clear(),this.outputBySlot.clear();const n=new Map;for(const b of this.access.inputs.values()){if(b.state!=="connected")continue;const T=hc(b.name),q=n.get(T)??{name:T,input:null,output:null,isDt2:mc(T)};q.input||(q.input=b),n.set(T,q)}for(const b of this.access.outputs.values()){if(b.state!=="connected")continue;const T=hc(b.name),q=n.get(T)??{name:T,input:null,output:null,isDt2:mc(T)};q.output||(q.output=b),n.set(T,q)}const r=new Set,l=new Map,o=[],d=(b,T)=>{var j,K;r.add(T),this.savedNameToSlot.set(b.name,T);const q=this.slotMap.get(T);l.set(T,{slot:T,name:b.name,inputId:((j=b.input)==null?void 0:j.id)??null,outputId:((K=b.output)==null?void 0:K.id)??null,connected:!0,isDt2:b.isDt2,lastActivityMs:(q==null?void 0:q.lastActivityMs)??0}),b.input&&(this.inputBySlot.set(T,b.input),b.input.onmidimessage=Y=>{const F=Y.data;if(!F||F.length===0)return;if(F.length===1&&F[0]===248){this.callbacks.onClockTick(performance.now());return}if(F.length===1&&F[0]===254)return;const fe=this.slotMap.get(T);fe&&(fe.lastActivityMs=performance.now()),this.callbacks.onMidiMessage(T,F)}),b.output&&this.outputBySlot.set(T,b.output)},p=b=>{var T,q;b.input&&(b.input.onmidimessage=null),o.push({slot:null,name:b.name,inputId:((T=b.input)==null?void 0:T.id)??null,outputId:((q=b.output)==null?void 0:q.id)??null,connected:!0,isDt2:b.isDt2,lastActivityMs:0})},v=Array.from(n.values()).sort((b,T)=>b.isDt2!==T.isDt2?b.isDt2?-1:1:b.name.localeCompare(T.name)),g=[];for(const b of v){const T=this.savedNameToSlot.get(b.name);T===0?p(b):T!==void 0&&T>=1&&T<=16&&!r.has(T)?d(b,T):T===void 0&&b.isDt2&&!r.has(1)?d(b,1):g.push(b)}for(const b of g){const T=b.isDt2?1:2;let q=null;for(let j=T;j<=16;j++)if(!r.has(j)){q=j;break}q===null&&!r.has(1)&&(q=1),q!==null?d(b,q):p(b)}this.slotMap=l;const k=Array.from(l.values()).sort((b,T)=>(b.slot??99)-(T.slot??99));o.sort((b,T)=>b.name.localeCompare(T.name)),this.allDevices=[...k,...o],this.callbacks.onPortsChanged(this.getSlots())}reassignSlot(n,r){if(r===null||r===0){this.savedNameToSlot.set(n,0),this.rescanPorts();return}if(r<1||r>16)return;const l=this.slotMap.get(r),o=this.savedNameToSlot.get(n);this.savedNameToSlot.set(n,r),l&&l.name!==n&&(o&&o>=1&&o<=16?this.savedNameToSlot.set(l.name,o):this.savedNameToSlot.delete(l.name)),this.rescanPorts()}getSlots(){return this.allDevices}getPortName(n){var r;return((r=this.slotMap.get(n))==null?void 0:r.name)??"none"}findDt2Slot(){for(const n of this.slotMap.values())if(n.isDt2&&n.connected&&n.slot!==null)return n.slot;return null}sendShort(n,r,l,o,d){const p=this.outputBySlot.get(n);if(!p)return;const v=d===1?[r]:d===2?[r,l]:[r,l,o];try{p.send(v);const g=this.slotMap.get(n);g&&(g.lastActivityMs=performance.now())}catch(g){console.warn(`MIDI TX short failed on slot ${n}`,g)}}sendBytes(n,r){const l=this.outputBySlot.get(n);if(l)try{l.send(r);const o=this.slotMap.get(n);o&&(o.lastActivityMs=performance.now())}catch(o){console.warn(`MIDI TX sysex failed on slot ${n}`,o)}}destroy(){for(const n of this.inputBySlot.values())n.onmidimessage=null;this.access&&(this.access.onstatechange=null),this.inputBySlot.clear(),this.outputBySlot.clear(),this.slotMap.clear(),this.allDevices=[]}}class Hp{constructor(){pn(this,"manualBpm",120);pn(this,"clockBpm",null);pn(this,"lastTickMs",null);pn(this,"smoothedDeltaMs",null);pn(this,"tickCount",0);pn(this,"tapTimes",[]);pn(this,"source","auto")}getSource(){return this.source}setSource(n){this.source=n}setManualBpm(n){const r=Math.max(30,Math.min(300,Math.round(n*10)/10));this.manualBpm=r}getManualBpm(){return this.manualBpm}isClockLocked(n){return this.source==="auto"&&this.clockBpm!==null&&this.lastTickMs!==null&&n-this.lastTickMs<1e3}getBpm(n=performance.now()){return this.isClockLocked(n)&&this.clockBpm!==null?this.clockBpm:this.manualBpm}onClockTick(n){if(this.lastTickMs!==null){const r=n-this.lastTickMs;if(r>=5&&r<=200){if(this.smoothedDeltaMs===null?this.smoothedDeltaMs=r:this.smoothedDeltaMs=this.smoothedDeltaMs*.92+r*.08,this.tickCount+=1,this.tickCount>=6&&this.smoothedDeltaMs>0){const l=6e4/(this.smoothedDeltaMs*24);l>=30&&l<=300&&(this.clockBpm=Math.round(l*10)/10)}}else this.smoothedDeltaMs=null,this.tickCount=0}this.lastTickMs=n}tap(n=performance.now()){if(this.tapTimes.length>0&&n-this.tapTimes[this.tapTimes.length-1]>2e3&&(this.tapTimes=[]),this.tapTimes.push(n),this.tapTimes.length>6&&this.tapTimes.shift(),this.tapTimes.length>=2){let r=0;for(let o=1;o<this.tapTimes.length;o++)r+=this.tapTimes[o]-this.tapTimes[o-1];const l=r/(this.tapTimes.length-1);l>150&&l<2500&&this.setManualBpm(6e4/l)}return this.manualBpm}}class Kp{constructor(){pn(this,"sentinel",null);pn(this,"wanted",!1);pn(this,"boundVis");this.boundVis=()=>{document.visibilityState==="visible"&&this.wanted&&this.acquire()},typeof document<"u"&&document.addEventListener("visibilitychange",this.boundVis)}get isSupported(){return typeof navigator<"u"&&"wakeLock"in navigator}get isActive(){return this.sentinel!==null&&!this.sentinel.released}async setWanted(n){this.wanted=n,n?await this.acquire():await this.release()}async acquire(){if(!(!this.isSupported||this.isActive))try{this.sentinel=await navigator.wakeLock.request("screen"),this.sentinel.addEventListener("release",()=>{this.sentinel=null})}catch{}}async release(){if(this.sentinel){try{await this.sentinel.release()}catch{}this.sentinel=null}}destroy(){typeof document<"u"&&document.removeEventListener("visibilitychange",this.boundVis),this.release()}}const vc="greipr-pwa-db",zp=1,sl="kv",ps="profiles";class Xp{constructor(){pn(this,"dbPromise",null);pn(this,"memoryKv",new Map);pn(this,"memoryProfiles",new Map)}get hasIdb(){return typeof indexedDB<"u"}openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=new Promise((n,r)=>{const l=indexedDB.open(vc,zp);l.onupgradeneeded=()=>{const o=l.result;o.objectStoreNames.contains(sl)||o.createObjectStore(sl),o.objectStoreNames.contains(ps)||o.createObjectStore(ps,{keyPath:"name"})},l.onsuccess=()=>n(l.result),l.onerror=()=>r(l.error)}),this.dbPromise)}async kvGet(n){if(!this.hasIdb)return this.memoryKv.get(n)??null;const r=await this.openDb();return new Promise((l,o)=>{const p=r.transaction(sl,"readonly").objectStore(sl).get(n);p.onsuccess=()=>l(p.result??null),p.onerror=()=>o(p.error)})}async kvSet(n,r){if(!this.hasIdb){this.memoryKv.set(n,structuredClone(r));return}const l=await this.openDb();return new Promise((o,d)=>{const p=l.transaction(sl,"readwrite");p.objectStore(sl).put(r,n),p.oncomplete=()=>o(),p.onerror=()=>d(p.error)})}async loadConfig(){return this.kvGet("config")}async saveConfig(n){await this.kvSet("config",n)}async loadSession(){return this.kvGet("session")}async saveSession(n){await this.kvSet("session",n)}sanitizeName(n){return(n||"PROFILE").replace(/[^a-zA-Z0-9 _+-]/g,"_").trim().toUpperCase().slice(0,32)||"PROFILE"}sanitizeFilename(n){return(n||"PROFILE").replace(/[^a-zA-Z0-9_-]/g,"_").toUpperCase().slice(0,40)||"PROFILE"}async saveProfile(n,r){const l=this.sanitizeName(n),o=Math.floor(Date.now()/1e3),d={name:l,updated_at:o,data:{...r,updated_at:o}};if(!this.hasIdb)return this.memoryProfiles.set(l,structuredClone(d)),l;const p=await this.openDb();return await new Promise((v,g)=>{const k=p.transaction(ps,"readwrite");k.objectStore(ps).put(d),k.oncomplete=()=>v(),k.onerror=()=>g(k.error)}),l}async loadProfile(n){const r=this.sanitizeName(n),l=n&&n!==r?[n,r]:[r];if(!this.hasIdb){for(const d of l){const p=this.memoryProfiles.get(d);if(p)return structuredClone(p.data)}return null}const o=await this.openDb();for(const d of l){const p=await new Promise((v,g)=>{const b=o.transaction(ps,"readonly").objectStore(ps).get(d);b.onsuccess=()=>v(b.result),b.onerror=()=>g(b.error)});if(p!=null&&p.data)return p.data}return null}async deleteProfile(n){const r=this.sanitizeName(n),l=n&&n!==r?[n,r]:[r];if(!this.hasIdb){let d=!1;for(const p of l)this.memoryProfiles.delete(p)&&(d=!0);return d}const o=await this.openDb();return await new Promise((d,p)=>{const v=o.transaction(ps,"readwrite"),g=v.objectStore(ps);for(const k of l)g.delete(k);v.oncomplete=()=>d(),v.onerror=()=>p(v.error)}),!0}async listProfiles(n="date_desc"){let r;if(!this.hasIdb)r=Array.from(this.memoryProfiles.values());else{const o=await this.openDb();r=await new Promise((d,p)=>{const g=o.transaction(ps,"readonly").objectStore(ps).getAll();g.onsuccess=()=>d(g.result??[]),g.onerror=()=>p(g.error)})}const l=r.map(o=>{var d,p,v,g,k,b;return{name:o.name,updated_at:o.updated_at||((d=o.data)==null?void 0:d.updated_at)||0,mapping_count:((v=(p=o.data)==null?void 0:p.mappings)==null?void 0:v.length)??0,feedback_count:((k=(g=o.data)==null?void 0:g.feedback_rules)==null?void 0:k.length)??0,snapshot_count:Object.keys(((b=o.data)==null?void 0:b.snapshots)??{}).length}});return l.sort((o,d)=>n==="date_desc"?d.updated_at-o.updated_at||d.name.localeCompare(o.name):n==="date_asc"?o.updated_at-d.updated_at||o.name.localeCompare(d.name):n==="name_desc"?d.name.localeCompare(o.name):o.name.localeCompare(d.name)),l}async generateProfileName(){const n=new Date,r=p=>String(p).padStart(2,"0"),l=String(n.getFullYear()).slice(-2)+r(n.getMonth()+1)+r(n.getDate())+r(n.getHours())+r(n.getMinutes()),o=new Set((await this.listProfiles()).map(p=>p.name));if(!o.has(l))return l;let d=2;for(;o.has(`${l}_${d}`);)d++;return`${l}_${d}`}async exportBackupBundle(){const n=await this.loadConfig(),r=await this.listProfiles("name_asc"),l={};for(const o of r){const d=await this.loadProfile(o.name);d&&(l[o.name]=d)}return JSON.stringify({app:"greipr-web",schema:1,exported_at:new Date().toISOString(),config:n,profiles:l},null,2)}async clearAllData(){if(this.memoryKv.clear(),this.memoryProfiles.clear(),this.hasIdb){try{const n=await this.openDb();await new Promise((r,l)=>{const o=n.transaction([sl,ps],"readwrite");o.objectStore(sl).clear(),o.objectStore(ps).clear(),o.oncomplete=()=>r(),o.onerror=()=>l(o.error)}),n.close()}catch{}this.dbPromise=null,await new Promise(n=>{const r=indexedDB.deleteDatabase(vc);r.onsuccess=()=>n(),r.onerror=()=>n(),r.onblocked=()=>n()})}try{typeof localStorage<"u"&&localStorage.clear(),typeof sessionStorage<"u"&&sessionStorage.clear()}catch{}}}const Wp={info:12,ok:18,warn:[22,45,22],err:[35,45,35,45,35]};let vi=null;function Jp(){return typeof navigator>"u"?!1:/iPhone|iPod/i.test(navigator.userAgent||"")}function Qp(){if(typeof document>"u"||!document.body)return null;if(vi&&vi.isConnected)return vi;const a="greipr-ios-haptic-switch",n=document.getElementById(a);n&&n.remove();const r=document.createElement("input");r.type="checkbox",r.id=a,r.setAttribute("switch",""),r.setAttribute("aria-hidden","true"),r.tabIndex=-1;const l=document.createElement("label");return l.htmlFor=a,l.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"fixed",top:"0",left:"0",width:"1px",height:"1px",opacity:"0",pointerEvents:"none",margin:"0"}),Object.assign(l.style,{position:"fixed",top:"0",left:"0",width:"1px",height:"1px",opacity:"0",pointerEvents:"none",overflow:"hidden"}),document.body.appendChild(r),document.body.appendChild(l),vi=l,l}function Zp(a="info"){var n;try{if(typeof navigator<"u"&&typeof navigator.vibrate=="function"){navigator.vibrate(Wp[a]??14);return}Jp()&&((n=Qp())==null||n.click())}catch{}}function em(a){return new Worker("/greipr/assets/ticker.worker-CZmLURYL.js",{name:a==null?void 0:a.name})}var Ao,Ro,Lo,Co,Oo,No,Po,Io,Fo,Do,qo,Uo,Bo,$o,jo,Yo,Go,Vo,Ho,Ko,zo,Xo,Wo,Jo;class nm{constructor(){bn(this,Ao,de(!1));bn(this,Ro,de(null));bn(this,Lo,de(null));bn(this,Co,de(null));bn(this,Oo,de("idle"));bn(this,No,de(null));bn(this,Po,de(Ir([])));bn(this,Io,de(120));bn(this,Fo,de(!1));bn(this,Do,de("auto"));bn(this,qo,de(!1));bn(this,Uo,de("LIVE"));bn(this,Bo,de(!1));bn(this,$o,de(!1));bn(this,jo,de(!1));bn(this,Yo,de(!1));bn(this,Go,de(Ir([])));bn(this,Vo,de("date_desc"));bn(this,Ho,de(null));bn(this,Ko,de(null));bn(this,zo,de(null));bn(this,Xo,de(null));bn(this,Wo,de(null));bn(this,Jo,de(null));pn(this,"draftLeaveGuard",null);pn(this,"engine",null);pn(this,"midi",null);pn(this,"clock",new Hp);pn(this,"wakeLock",new Kp);pn(this,"storage",new Xp);pn(this,"worker",null);pn(this,"fallbackTimer",null);pn(this,"rafPending",!1);pn(this,"saveTimer",null);pn(this,"toastTimer",null);pn(this,"toastSeq",0);pn(this,"learnHandler",null);pn(this,"lastMetaSeq",0)}get ready(){return e(se(this,Ao))}set ready(n){f(se(this,Ao),n,!0)}get bootError(){return e(se(this,Ro))}set bootError(n){f(se(this,Ro),n,!0)}get catalog(){return e(se(this,Lo))}set catalog(n){f(se(this,Lo),n,!0)}get snapshot(){return e(se(this,Co))}set snapshot(n){f(se(this,Co),n,!0)}get midiStatus(){return e(se(this,Oo))}set midiStatus(n){f(se(this,Oo),n,!0)}get midiError(){return e(se(this,No))}set midiError(n){f(se(this,No),n,!0)}get ports(){return e(se(this,Po))}set ports(n){f(se(this,Po),n,!0)}get bpm(){return e(se(this,Io))}set bpm(n){f(se(this,Io),n,!0)}get clockLocked(){return e(se(this,Fo))}set clockLocked(n){f(se(this,Fo),n,!0)}get clockSource(){return e(se(this,Do))}set clockSource(n){f(se(this,Do),n,!0)}get wakeLockActive(){return e(se(this,qo))}set wakeLockActive(n){f(se(this,qo),n,!0)}get activeTab(){return e(se(this,Uo))}set activeTab(n){f(se(this,Uo),n,!0)}get settingsOpen(){return e(se(this,Bo))}set settingsOpen(n){f(se(this,Bo),n,!0)}get hideBottomBar(){return e(se(this,$o))}set hideBottomBar(n){f(se(this,$o),n,!0)}get liveTouchMode(){return e(se(this,jo))}set liveTouchMode(n){f(se(this,jo),n,!0)}get morphStripOpen(){return e(se(this,Yo))}set morphStripOpen(n){f(se(this,Yo),n,!0)}get profiles(){return e(se(this,Go))}set profiles(n){f(se(this,Go),n,!0)}get profileSort(){return e(se(this,Vo))}set profileSort(n){f(se(this,Vo),n,!0)}get selectedMappingIdx(){return e(se(this,Ho))}set selectedMappingIdx(n){f(se(this,Ho),n,!0)}get selectedFeedbackIdx(){return e(se(this,Ko))}set selectedFeedbackIdx(n){f(se(this,Ko),n,!0)}get toast(){return e(se(this,zo))}set toast(n){f(se(this,zo),n,!0)}get confirmDialog(){return e(se(this,Xo))}set confirmDialog(n){f(se(this,Xo),n,!0)}get numpad(){return e(se(this,Wo))}set numpad(n){f(se(this,Wo),n,!0)}get selectPicker(){return e(se(this,Jo))}set selectPicker(n){f(se(this,Jo),n,!0)}async init(){var n,r,l;if(!this.engine)try{this.midi=new Vp({onMidiMessage:(v,g)=>{var k;(k=this.engine)==null||k.onMidi(v,g)},onClockTick:v=>{this.clock.onClockTick(v)},onPortsChanged:v=>{var g;this.ports=v,(g=this.engine)==null||g.onPortsChanged(),this.scheduleSnapshot(),this.scheduleSave()},onStatusChanged:(v,g)=>{this.midiStatus=v,this.midiError=g??null}}),this.engine=await $u.create({sendMidiShort:(v,g,k,b,T)=>{var q;(q=this.midi)==null||q.sendShort(v,g,k,b,T)},sendMidiBytes:(v,g)=>{var k;(k=this.midi)==null||k.sendBytes(v,g)},portName:v=>{var g;return((g=this.midi)==null?void 0:g.getPortName(v))??"none"},findDt2Port:()=>{var v;return((v=this.midi)==null?void 0:v.findDt2Slot())??null},nowMs:()=>Math.floor(performance.now()),getBpm:()=>this.clock.getBpm(performance.now()),onChange:v=>{this.scheduleSnapshot(),(v==="sync_ok"||v==="mapping_added"||v==="mapping_replaced"||v==="mapping_deleted"||v==="mapping_toggled"||v==="mapping_reordered"||v==="feedback_added"||v==="feedback_replaced"||v==="feedback_deleted"||v==="feedback_toggled"||v==="snapshot_captured"||v==="snapshot_cleared"||v==="snapshot_updated"||v==="snap_exclude_changed"||v==="config_applied"||v==="profile_loaded")&&this.scheduleSave()},onLearnCapture:v=>{this.learnHandler&&this.learnHandler(v),this.scheduleSnapshot()}}),this.catalog=this.engine.getCatalog();const[o,d]=await Promise.all([this.storage.loadConfig(),this.storage.loadSession()]);d!=null&&d.port_bindings&&this.midi.loadSavedBindings(d.port_bindings),o&&this.engine.applyConfig(o);let p=await this.storage.listProfiles(this.profileSort);if(p.length===0&&!(d!=null&&d.profile_data)){const v=await this.storage.generateProfileName(),g={schema:2,mappings:[],feedback_rules:[],snapshots:{}},k=await this.storage.saveProfile(v,g);this.engine.loadProfile(g,k,!1),p=await this.storage.listProfiles(this.profileSort),await this.persistSession()}this.profiles=p,d!=null&&d.profile_data&&(this.engine.loadProfile(d.profile_data,d.active_profile,d.dirty),(n=d.ui)!=null&&n.tab&&["LIVE","CTRL","FBCK","PRFL"].includes(d.ui.tab)&&(this.activeTab=d.ui.tab),typeof((r=d.ui)==null?void 0:r.touchMode)=="boolean"&&(this.liveTouchMode=d.ui.touchMode)),await this.midi.connect(),this.ports=this.midi.getSlots(),this.engine.onPortsChanged(),this.startTicker(),this.refreshSnapshotNow(),(l=this.snapshot)!=null&&l.dt2_connected&&this.engine.runStartupCheck(),this.syncWakeLock(),this.ready=!0}catch(o){this.bootError=o instanceof Error?o.message:String(o),console.error("Greipr Web boot failed:",o)}}startTicker(){let n=0;const r=()=>{var l,o;if((l=this.engine)==null||l.tick(),n++,n>=8){n=0;const d=performance.now();this.bpm=this.clock.getBpm(d),this.clockLocked=this.clock.isClockLocked(d),this.wakeLockActive=this.wakeLock.isActive,((o=this.snapshot)!=null&&o.sync.active||this.activeTab==="LIVE")&&this.scheduleSnapshot()}};try{this.worker=new em,this.worker.onmessage=r,this.worker.postMessage({type:"start",intervalMs:25})}catch{this.fallbackTimer=setInterval(r,25)}}scheduleSnapshot(){this.rafPending||(this.rafPending=!0,typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>{this.rafPending=!1,this.refreshSnapshotNow()}):setTimeout(()=>{this.rafPending=!1,this.refreshSnapshotNow()},16))}refreshSnapshotNow(){var r,l;if(!this.engine)return;const n=this.engine.getSnapshot();if(this.snapshot=n,n.last_meta_seq>this.lastMetaSeq){this.lastMetaSeq=n.last_meta_seq;const o=((r=n.last_meta_event)==null?void 0:r.action_id)==="meta.snap_load"&&n.last_meta_event.ok!==!1&&this.activeTab==="LIVE"&&!this.settingsOpen;(l=n.last_meta_event)!=null&&l.toast&&!o&&this.showToast(n.last_meta_event.toast,n.last_meta_event.ok===!1?"warn":"ok")}}scheduleSave(){this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.persistSession()},400)}async persistSession(){var l,o;if(!this.engine)return;const n=this.engine.exportConfig(),r=this.engine.exportProfile();await this.storage.saveConfig(n),await this.storage.saveSession({schema:1,active_profile:n.active_profile,dirty:((l=this.snapshot)==null?void 0:l.dirty)??!1,profile_data:r,port_bindings:(o=this.midi)==null?void 0:o.exportSavedBindings(),ui:{tab:this.activeTab,touchMode:this.liveTouchMode}})}async syncWakeLock(){var r;const n=((r=this.snapshot)==null?void 0:r.config.armed)??!1;await this.wakeLock.setWanted(n),this.wakeLockActive=this.wakeLock.isActive}showToast(n,r="info",l=2200){this.toastSeq+=1,this.toast={id:this.toastSeq,text:n,tone:r},Zp(r),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null},l)}dismissToast(){this.toastTimer&&(clearTimeout(this.toastTimer),this.toastTimer=null),this.toast=null}askConfirm(n){this.confirmDialog=n}closeConfirm(){this.confirmDialog=null}openNumpad(n){this.selectPicker=null,this.numpad=n}closeNumpad(){this.numpad=null}openSelect(n){this.numpad=null,this.selectPicker=n}closeSelect(){this.selectPicker=null}setTab(n){var o;if(!this.settingsOpen&&this.activeTab===n)return;const r=()=>{this.numpad=null,this.selectPicker=null,this.settingsOpen=!1,this.activeTab=n,this.scheduleSave()},l=((o=this.draftLeaveGuard)==null?void 0:o.call(this))??null;if(l){this.askConfirm({title:l.title,message:l.message,confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{l.onDiscard(),this.draftLeaveGuard=null,r()}});return}r()}toggleSettings(){var n;if(!this.settingsOpen){const r=((n=this.draftLeaveGuard)==null?void 0:n.call(this))??null;if(r){this.askConfirm({title:r.title,message:r.message,confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{r.onDiscard(),this.draftLeaveGuard=null,this.numpad=null,this.selectPicker=null,this.settingsOpen=!0}});return}}this.numpad=null,this.selectPicker=null,this.settingsOpen=!this.settingsOpen}setLiveTouchMode(n){this.liveTouchMode=n,this.scheduleSave()}async reconnectMidi(){var r;if(!this.midi)return;await this.midi.connect()?(this.ports=this.midi.getSlots(),(r=this.engine)==null||r.onPortsChanged(),this.refreshSnapshotNow(),this.showToast("MIDI Connected","ok")):this.showToast(this.midiError||"MIDI access unavailable","err",3500)}reassignPortSlot(n,r){var l;(l=this.midi)==null||l.reassignSlot(n,r&&r>=1?r:null),this.scheduleSave()}setClockSource(n){this.clock.setSource(n),this.clockSource=n,this.bpm=this.clock.getBpm(performance.now()),this.clockLocked=this.clock.isClockLocked(performance.now())}setManualBpm(n){this.clock.setManualBpm(n),this.bpm=this.clock.getBpm(performance.now())}tapTempo(){const n=this.clock.tap(performance.now());this.clock.setSource("manual"),this.clockSource="manual",this.bpm=n,this.clockLocked=!1}setArmed(n){var r;(r=this.engine)==null||r.setArmed(n),this.refreshSnapshotNow(),this.syncWakeLock(),this.scheduleSave(),this.showToast(n?"OUTPUT ARMED":"SAFE MODE (MUTED)",n?"ok":"warn")}updateConfig(n){var r;(r=this.engine)==null||r.applyConfig(n),this.refreshSnapshotNow(),this.scheduleSave()}requestIdentify(){var n;(n=this.engine)==null||n.requestIdentify(),this.showToast("Identifying Digitakt II...","info")}requestSettings(n=!1){var r;(r=this.engine)==null||r.requestSettings(n),this.showToast("Reading DT2 0x54 Settings...","info")}requestSync(n){var r,l;if(!((r=this.snapshot)!=null&&r.dt2_connected)){this.showToast("Digitakt II not connected","warn");return}(l=this.engine)==null||l.requestSnapshot(n),this.refreshSnapshotNow()}panicReset(){var n;(n=this.engine)==null||n.panicReset(),this.refreshSnapshotNow(),this.showToast("PANIC RESET","warn")}selectSnapSlot(n){var r;(r=this.engine)==null||r.setActiveSnapSlot(n),this.refreshSnapshotNow()}recallSnapshot(n){if(!this.engine)return;const r=this.engine.recallSnapshot(n);if(this.refreshSnapshotNow(),r<=0){const l=n===0?"LS":`S${n}`;this.showToast(`${l} empty`,"warn")}}captureSnapshot(n){if(!this.engine||n<1||n>4)return;const r=this.engine.captureSnapshot(n);this.refreshSnapshotNow(),this.scheduleSave(),r>0?this.showToast(`SAVED S${n} (${r} params)`,"ok"):this.showToast(`S${n} empty (0 params — SYNC DT2 first)`,"warn",2600)}clearSnapshot(n){!this.engine||n<1||n>4||(this.engine.clearSnapshot(n),this.refreshSnapshotNow(),this.scheduleSave(),this.showToast(`CLEARED S${n}`,"info"))}toggleSnapshotKeyExcluded(n,r){if(!this.engine||n<1||n>4)return!1;const l=this.engine.toggleSnapshotKeyExcluded(n,r);return this.refreshSnapshotNow(),l.ok&&this.scheduleSave(),l.ok}setSnapshotKeyExcluded(n,r,l){if(!this.engine||n<1||n>4)return!1;const o=this.engine.setSnapshotKeyExcluded(n,r,l);return this.refreshSnapshotNow(),o.ok&&this.scheduleSave(),o.ok}removeSnapshotKey(n,r){if(!this.engine||n<1||n>4)return!1;const l=this.engine.removeSnapshotKey(n,r);return this.refreshSnapshotNow(),l&&this.scheduleSave(),l}toggleSnapExcluded(n){if(!this.engine)return!1;const r=this.engine.toggleSnapExcluded(n);return this.refreshSnapshotNow(),this.scheduleSave(),r.ok}setMorph(n,r){var l,o;(o=this.engine)==null||o.setMorph(n,r??((l=this.snapshot)==null?void 0:l.active_snap_slot)??1),this.scheduleSnapshot()}resetMorph(){var n;(n=this.engine)==null||n.resetMorph(),this.refreshSnapshotNow()}touchSetMappingNorm(n,r){var l;(l=this.engine)==null||l.touchSetMappingNorm(n,r),this.scheduleSnapshot()}formatParamValue(n,r,l){var o;return((o=this.engine)==null?void 0:o.formatParamValue(n,r,l))??String(r??"--")}addMapping(n){var l;if(!this.engine)return null;const r=this.engine.addMapping(n);return this.refreshSnapshotNow(),this.selectedMappingIdx=(((l=this.snapshot)==null?void 0:l.mappings.length)??1)-1,this.scheduleSave(),r}replaceMapping(n,r){if(!this.engine)return null;const l=this.engine.replaceMapping(n,r);return this.refreshSnapshotNow(),this.scheduleSave(),l}deleteMapping(n){var l;if(!this.engine)return;this.engine.deleteMapping(n),this.refreshSnapshotNow();const r=((l=this.snapshot)==null?void 0:l.mappings.length)??0;r===0||this.selectedMappingIdx===n?this.selectedMappingIdx=null:this.selectedMappingIdx!==null&&this.selectedMappingIdx>n?this.selectedMappingIdx=Math.min(this.selectedMappingIdx-1,r-1):this.selectedMappingIdx!==null&&this.selectedMappingIdx>=r&&(this.selectedMappingIdx=r-1),this.scheduleSave(),this.showToast("Mapping deleted","info")}deleteMappings(n){var d;if(!this.engine||n.length===0)return;const r=Array.from(new Set(n)).sort((p,v)=>v-p);let l=0;for(const p of r)this.engine.deleteMapping(p)&&(l+=1);this.refreshSnapshotNow();const o=((d=this.snapshot)==null?void 0:d.mappings.length)??0;o===0?this.selectedMappingIdx=null:this.selectedMappingIdx!==null&&this.selectedMappingIdx>=o&&(this.selectedMappingIdx=o-1),this.scheduleSave(),this.showToast(`Deleted ${l} mapping${l===1?"":"s"}`,"info")}setMappingsEnabled(n,r){if(!this.engine||!this.snapshot||n.length===0)return;let l=0;for(const o of Array.from(new Set(n))){const d=this.snapshot.mappings[o];d&&d.enabled!==r&&(this.engine.toggleMapping(o),l+=1)}this.refreshSnapshotNow(),this.scheduleSave(),l>0&&this.showToast(`${r?"Enabled":"Disabled"} ${l} mapping${l===1?"":"s"}`,"ok")}toggleMapping(n){var r;(r=this.engine)==null||r.toggleMapping(n),this.refreshSnapshotNow(),this.scheduleSave()}reorderMapping(n,r){this.engine&&this.engine.reorderMapping(n,r)&&(this.selectedMappingIdx===n&&(this.selectedMappingIdx=r),this.refreshSnapshotNow(),this.scheduleSave())}dupMappingNextTrack(n){var l;if(!this.engine)return;const r=this.engine.dupMappingNextTrack(n);r&&(this.refreshSnapshotNow(),this.selectedMappingIdx=(((l=this.snapshot)==null?void 0:l.mappings.length)??1)-1,this.scheduleSave(),this.showToast(`Duplicated: ${r.name}`,"ok"))}mirrorMappingToFdbk(n){var l;if(!this.engine)return;const r=this.engine.mirrorMappingToFdbk(n);r?(this.refreshSnapshotNow(),this.selectedFeedbackIdx=(((l=this.snapshot)==null?void 0:l.feedback_rules.length)??1)-1,this.scheduleSave(),this.showToast(`Mirrored to FDBK: ${r.name}`,"ok")):this.showToast("Cannot mirror this mapping to FDBK","warn")}addFeedback(n){var l;if(!this.engine)return null;const r=this.engine.addFeedback(n);return this.refreshSnapshotNow(),this.selectedFeedbackIdx=(((l=this.snapshot)==null?void 0:l.feedback_rules.length)??1)-1,this.scheduleSave(),r}replaceFeedback(n,r){if(!this.engine)return null;const l=this.engine.replaceFeedback(n,r);return this.refreshSnapshotNow(),this.scheduleSave(),l}deleteFeedback(n){var l;if(!this.engine)return;this.engine.deleteFeedback(n),this.refreshSnapshotNow();const r=((l=this.snapshot)==null?void 0:l.feedback_rules.length)??0;r===0||this.selectedFeedbackIdx===n?this.selectedFeedbackIdx=null:this.selectedFeedbackIdx!==null&&this.selectedFeedbackIdx>n?this.selectedFeedbackIdx=Math.min(this.selectedFeedbackIdx-1,r-1):this.selectedFeedbackIdx!==null&&this.selectedFeedbackIdx>=r&&(this.selectedFeedbackIdx=r-1),this.scheduleSave(),this.showToast("Feedback rule deleted","info")}deleteFeedbacks(n){var d;if(!this.engine||n.length===0)return;const r=Array.from(new Set(n)).sort((p,v)=>v-p);let l=0;for(const p of r)this.engine.deleteFeedback(p)&&(l+=1);this.refreshSnapshotNow();const o=((d=this.snapshot)==null?void 0:d.feedback_rules.length)??0;o===0?this.selectedFeedbackIdx=null:this.selectedFeedbackIdx!==null&&this.selectedFeedbackIdx>=o&&(this.selectedFeedbackIdx=o-1),this.scheduleSave(),this.showToast(`Deleted ${l} feedback rule${l===1?"":"s"}`,"info")}setFeedbacksEnabled(n,r){if(!this.engine||!this.snapshot||n.length===0)return;let l=0;for(const o of Array.from(new Set(n))){const d=this.snapshot.feedback_rules[o];d&&d.enabled!==r&&(this.engine.toggleFeedback(o),l+=1)}this.refreshSnapshotNow(),this.scheduleSave(),l>0&&this.showToast(`${r?"Enabled":"Disabled"} ${l} rule${l===1?"":"s"}`,"ok")}dupFeedbackNextTrack(n){var l;if(!this.engine)return;const r=this.engine.dupFeedbackNextTrack(n);r&&(this.refreshSnapshotNow(),this.selectedFeedbackIdx=(((l=this.snapshot)==null?void 0:l.feedback_rules.length)??1)-1,this.scheduleSave(),this.showToast(`Duplicated: ${r.name||"LED Rule"}`,"ok"))}toggleFeedback(n){var r;(r=this.engine)==null||r.toggleFeedback(n),this.refreshSnapshotNow(),this.scheduleSave()}previewFeedback(n,r=127){var l;(l=this.engine)==null||l.previewFeedback(n,r)}pushAllFeedback(){if(!this.engine)return;const n=this.engine.refreshAllFeedback();this.showToast(`PUSHED ${n} LEDs`,"ok")}startLearn(n,r){var l;this.learnHandler=r,(l=this.engine)==null||l.startLearn(n),this.refreshSnapshotNow()}stopLearn(){var n;this.learnHandler=null,(n=this.engine)==null||n.stopLearn(),this.refreshSnapshotNow()}async refreshProfilesList(){this.profiles=await this.storage.listProfiles(this.profileSort)}async setProfileSort(n){this.profileSort=n,await this.refreshProfilesList()}async createNewProfile(n){if(!this.engine)return;const r=n!=null&&n.trim()?this.storage.sanitizeName(n.trim()):await this.storage.generateProfileName(),l={schema:2,mappings:[],feedback_rules:[],snapshots:{}},o=await this.storage.saveProfile(r,l);this.engine.loadProfile(l,o,!1),this.selectedMappingIdx=null,this.selectedFeedbackIdx=null,await this.refreshProfilesList(),this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Created ${o}`,"ok")}async loadProfileByName(n){if(!this.engine)return;const r=await this.storage.loadProfile(n);if(!r){this.showToast(`Profile "${n}" not found`,"err");return}this.engine.loadProfile(r,n,!1),this.selectedMappingIdx=r.mappings.length>0?0:null,this.selectedFeedbackIdx=r.feedback_rules.length>0?0:null,this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Loaded ${n}`,"ok")}async saveActiveProfile(){var o;if(!this.engine)return;const n=((o=this.snapshot)==null?void 0:o.config.active_profile)||await this.storage.generateProfileName(),r=this.engine.exportProfile(),l=await this.storage.saveProfile(n,r);this.engine.setActiveProfileName(l),this.engine.clearDirty(),await this.refreshProfilesList(),this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Saved ${l}`,"ok")}async cloneProfile(n,r){if(!this.engine)return;const l=n?await this.storage.loadProfile(n):this.engine.exportProfile();if(!l)return;const o=r!=null&&r.trim()?this.storage.sanitizeName(r.trim()):await this.storage.generateProfileName(),d=await this.storage.saveProfile(o,l);await this.refreshProfilesList(),this.showToast(`Cloned -> ${d}`,"ok")}async renameProfile(n,r){var d;if(!this.engine)return;const l=this.storage.sanitizeName(r.trim());if(!l||l===n)return;const o=await this.storage.loadProfile(n);o&&(await this.storage.saveProfile(l,o),await this.storage.deleteProfile(n),((d=this.snapshot)==null?void 0:d.config.active_profile)===n&&(this.engine.setActiveProfileName(l),this.refreshSnapshotNow(),await this.persistSession()),await this.refreshProfilesList(),this.showToast(`Renamed -> ${l}`,"ok"))}async deleteProfileByName(n){var r;if(((r=this.snapshot)==null?void 0:r.config.active_profile)===n){this.showToast("Active profile is locked","warn");return}await this.storage.deleteProfile(n),await this.refreshProfilesList(),this.showToast(`Deleted ${n}`,"info")}async deleteProfilesByNames(n){var o;const r=(o=this.snapshot)==null?void 0:o.config.active_profile,l=Array.from(new Set(n)).filter(d=>d&&d!==r);if(l.length!==0){for(const d of l)await this.storage.deleteProfile(d);await this.refreshProfilesList(),this.showToast(`Deleted ${l.length} profile${l.length===1?"":"s"}`,"info")}}async importYamlProfile(n,r){if(!this.engine)return{ok:!1,errors:["Engine not ready"],warnings:[]};const l=this.engine.parseYamlProfile(r);if(!l.ok||!l.data)return{ok:!1,errors:l.errors,warnings:l.warnings};const o=n.replace(/\.ya?ml$/i,""),d=await this.storage.saveProfile(o,l.data);return await this.refreshProfilesList(),this.showToast(`Imported ${d}.yaml`,"ok"),{ok:!0,errors:[],warnings:l.warnings,savedName:d}}async exportProfileAsYaml(n){var d;if(!this.engine)return null;const r=n||((d=this.snapshot)==null?void 0:d.config.active_profile)||"greipr_profile",l=n?await this.storage.loadProfile(n):this.engine.exportProfile();if(!l)return null;const o=this.engine.serializeYamlProfile(l);return{filename:`${this.storage.sanitizeFilename(r)}.yaml`,content:o}}async exportFullBackup(){return this.storage.exportBackupBundle()}async resetAllAppData(){this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=null),await this.storage.clearAllData(),typeof window<"u"&&window.location.reload()}injectDemoMidi(n,r){var l;(l=this.engine)==null||l.onMidi(n,new Uint8Array(r)),this.refreshSnapshotNow()}destroy(){var n,r;this.worker&&(this.worker.postMessage({type:"stop"}),this.worker.terminate(),this.worker=null),this.fallbackTimer&&(clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.wakeLock.destroy(),(n=this.midi)==null||n.destroy(),(r=this.engine)==null||r.destroy(),this.engine=null}}Ao=new WeakMap,Ro=new WeakMap,Lo=new WeakMap,Co=new WeakMap,Oo=new WeakMap,No=new WeakMap,Po=new WeakMap,Io=new WeakMap,Fo=new WeakMap,Do=new WeakMap,qo=new WeakMap,Uo=new WeakMap,Bo=new WeakMap,$o=new WeakMap,jo=new WeakMap,Yo=new WeakMap,Go=new WeakMap,Vo=new WeakMap,Ho=new WeakMap,Ko=new WeakMap,zo=new WeakMap,Xo=new WeakMap,Wo=new WeakMap,Jo=new WeakMap;const E=new nm;var tm=O('<span class="hold-fill svelte-a9bmwz"></span>'),rm=O('<button type="button"><!> <span class="hold-content svelte-a9bmwz"><!></span></button>');function ji(a,n){ga(n,!0);let r=Rt(n,"holdMs",3,360),l=Rt(n,"class",3,""),o=Rt(n,"disabled",3,!1),d=Rt(n,"title",3,""),p=de(!1),v=de(0),g=0,k=0,b=!1;function T(){if(!e(p))return;const pe=performance.now()-g;if(pe>=r()){f(p,!1),b=!0,f(v,0),n.onTrigger();return}const ke=Math.min(140,r()*.3);f(v,pe<=ke?0:Math.min(1,(pe-ke)/(r()-ke)),!0),k=requestAnimationFrame(T)}function q(pe){o()||(pe.preventDefault(),f(p,!0),b=!1,f(v,0),g=performance.now(),k=requestAnimationFrame(T))}function j(){k&&cancelAnimationFrame(k),e(p)&&!b&&n.onTap&&n.onTap(),f(p,!1),f(v,0)}function K(){k&&cancelAnimationFrame(k),f(p,!1),f(v,0)}var Y=rm(),F=y(Y);{var fe=pe=>{var ke=tm();let ae;V(()=>ae=Qa(ke,"",ae,{width:`${e(v)*100}%`})),S(pe,ke)};X(F,pe=>{e(v)>0&&pe(fe)})}var ie=h(F,2),D=y(ie);Id(D,()=>n.children),V(()=>{te(Y,1,`hold-btn ${l()??""}`,"svelte-a9bmwz"),Y.disabled=o(),ce(Y,"title",d())}),P("pointerdown",Y,q),P("pointerup",Y,j),kt("pointerleave",Y,K),kt("pointercancel",Y,K),P("contextmenu",Y,pe=>pe.preventDefault()),S(a,Y),ba()}Za(["pointerdown","pointerup","contextmenu"]);var am=O('<button type="button"> </button>'),sm=O('<div class="modal-backdrop svelte-1efofyg" role="dialog" aria-modal="true"><div class="modal-card svelte-1efofyg"><div class="modal-title svelte-1efofyg"> </div> <div class="modal-msg svelte-1efofyg"> </div> <div class="modal-actions svelte-1efofyg"><button type="button">CANCEL</button> <!> <button type="button"> </button></div></div></div>');function lm(a,n){ga(n,!0);const r=L(()=>E.confirmDialog);async function l(){if(!e(r))return;const g=e(r).onConfirm;E.closeConfirm(),await g()}async function o(){var k;if(!((k=e(r))!=null&&k.onSecondary))return;const g=e(r).onSecondary;E.closeConfirm(),await g()}var d=Er(),p=yn(d);{var v=g=>{var k=sm(),b=y(k),T=y(b),q=ee(T,!0),j=h(T,2),K=ee(j,!0),Y=h(j,2),F=y(Y),fe=h(F,2);{var ie=ke=>{var ae=am(),Ie=ee(ae,!0);V(()=>{te(ae,1,sc(e(r).secondaryDanger?"danger":"")),Q(Ie,e(r).secondaryLabel)}),P("click",ae,o),S(ke,ae)};X(fe,ke=>{e(r).secondaryLabel&&e(r).onSecondary&&ke(ie)})}var D=h(fe,2),pe=ee(D,!0);V(()=>{ce(k,"aria-label",e(r).title),Q(q,e(r).title),Q(K,e(r).message),te(D,1,sc(e(r).danger?"danger":"primary")),Q(pe,e(r).confirmLabel??"CONFIRM")}),P("click",F,()=>E.closeConfirm()),P("click",D,l),S(g,k)};X(p,g=>{e(r)&&g(v)})}S(a,d),ba()}Za(["click"]);var om=O('<div role="status" aria-live="polite"><div class="sync-badge svelte-1h196cd"><span class="spinner svelte-1h196cd"></span> <span> </span></div></div>');function im(a,n){ga(n,!0);const r=220,l=150;let o=de(!1),d=de(!1),p=de("SYNCING DT2..."),v=null,g=null;function k(){v&&(clearTimeout(v),v=null),g&&(clearTimeout(g),g=null)}cr(()=>{n.active?(k(),n.status?f(p,n.status.toUpperCase(),!0):e(d)||f(p,"SYNCING DT2..."),f(d,!0),f(o,!0)):e(d)&&!v&&(v=setTimeout(()=>{v=null,f(o,!1),g=setTimeout(()=>{g=null,f(d,!1)},l)},r))}),cr(()=>()=>k());var b=Er(),T=yn(b);{var q=j=>{var K=om();let Y;var F=y(K),fe=h(y(F),2),ie=ee(fe,!0);V(()=>{Y=te(K,1,"sync-scrim svelte-1h196cd",null,Y,{"is-visible":e(o)}),Q(ie,e(p))}),S(j,K)};X(T,j=>{e(d)&&j(q)})}S(a,b),ba()}var um=O('<div role="presentation" aria-hidden="true"><div class="sa-thumb svelte-1h9s0rc" role="presentation"></div></div>'),cm=O('<div><div class="sa-viewport svelte-1h9s0rc"><div class="sa-content svelte-1h9s0rc"><!></div></div> <!></div>');function bs(a,n){ga(n,!0);let r=Rt(n,"viewport",15,null),l=Rt(n,"class",3,""),o=de(null),d=de(null),p=de(!1),v=de(0),g=de(0),k=de(!1),b=de(!1),T=null,q=-1,j=0,K=0;const Y=28,F=2;function fe(){const be=r();if(!be)return;const Ke=be.clientHeight,qe=be.scrollHeight;if(qe<=Ke+1||Ke<=0){f(p,!1),f(v,0),f(g,0);return}const Oe=Math.max(0,Ke-F*2),We=Ke/qe,sn=Math.max(Y,Math.min(Oe,Math.round(Oe*We))),Ge=Math.max(1,qe-Ke),cn=Math.max(0,Oe-sn),Ae=be.scrollTop/Ge*cn;f(p,!0),f(v,sn,!0),f(g,Math.max(0,Math.min(cn,Ae)),!0)}function ie(){f(k,!0),T&&clearTimeout(T),T=setTimeout(()=>{f(k,!1),T=null},750)}function D(){fe(),ie()}cr(()=>{const be=r(),Ke=e(o);if(!be||(fe(),typeof ResizeObserver>"u"))return;const qe=new ResizeObserver(()=>fe());return qe.observe(be),Ke&&qe.observe(Ke),()=>qe.disconnect()});function pe(be){if(!r())return;be.preventDefault(),be.stopPropagation(),be.currentTarget.setPointerCapture(be.pointerId),q=be.pointerId,f(b,!0),j=be.clientY,K=r().scrollTop}function ke(be){var sn;if(!e(b)||be.pointerId!==q||!r())return;const Ke=((sn=e(d))==null?void 0:sn.clientHeight)??Math.max(1,r().clientHeight-F*2),qe=Math.max(1,Ke-e(v)),Oe=Math.max(1,r().scrollHeight-r().clientHeight),We=be.clientY-j;r(r().scrollTop=Math.max(0,Math.min(Oe,K+We/qe*Oe)),!0)}function ae(be){var qe;if(be.pointerId!==q)return;const Ke=be.currentTarget;(qe=Ke.hasPointerCapture)!=null&&qe.call(Ke,be.pointerId)&&Ke.releasePointerCapture(be.pointerId),f(b,!1),q=-1}function Ie(be){var Ge;if(!r()||!e(d)||(Ge=be.target)!=null&&Ge.closest(".sa-thumb"))return;be.preventDefault(),be.stopPropagation();const Ke=e(d).getBoundingClientRect(),qe=be.clientY-Ke.top,Oe=Math.max(1,Ke.height-e(v)),We=Math.max(1,r().scrollHeight-r().clientHeight),sn=Math.max(0,Math.min(1,(qe-e(v)/2)/Oe));r(r().scrollTop=sn*We,!0),ie()}Hs(()=>{T&&(clearTimeout(T),T=null)});var $=cm(),He=y($),he=y(He),le=y(he);Id(le,()=>n.children),gl(he,be=>f(o,be),()=>e(o)),gl(He,be=>r(be),()=>r());var De=h(He,2);{var we=be=>{var Ke=um();let qe;var Oe=y(Ke);let We;gl(Ke,sn=>f(d,sn),()=>e(d)),V(()=>{qe=te(Ke,1,"sa-track svelte-1h9s0rc",null,qe,{scrolling:e(k),dragging:e(b)}),We=Qa(Oe,"",We,{height:`${e(v)??""}px`,transform:`translate3d(0, ${e(g)??""}px, 0)`})}),P("pointerdown",Ke,Ie),P("pointerdown",Oe,pe),P("pointermove",Oe,ke),P("pointerup",Oe,ae),kt("pointercancel",Oe,ae),kt("lostpointercapture",Oe,ae),S(be,Ke)};X(De,be=>{e(p)&&be(we)})}V(()=>te($,1,`sa-root ${l()??""}`,"svelte-1h9s0rc")),kt("scroll",He,D),S(a,$),ba()}Za(["pointerdown","pointermove","pointerup"]);var dm=O('<div class="numpad-mode-bar svelte-yuzpsb" role="tablist" aria-label="Entry mode"><button type="button" role="tab">NUMPAD</button> <button type="button" role="tab">GUIDED</button></div>'),gc=O("<span> </span>"),_m=O('<span class="nd-slot svelte-yuzpsb"><!></span>'),fm=O('<span class="range-err svelte-yuzpsb"> </span>'),pm=O('<span class="numpad-label svelte-yuzpsb"> <strong class="fmt-hint svelte-yuzpsb"> </strong></span>'),mm=O('<span class="numpad-label svelte-yuzpsb"> </span>'),hm=O('<button type="button" title="Toggle positive / negative sign"> </button>'),vm=O('<button type="button"> </button>'),gm=O('<div class="guided-na svelte-yuzpsb"> </div>'),bm=O('<button type="button"><span class="go-label truncate svelte-yuzpsb"> </span> <span class="go-raw tabular svelte-yuzpsb"> </span></button>'),ym=O('<div class="guided-enums svelte-yuzpsb"></div>'),km=O('<button type="button"><span class="gp-pct svelte-yuzpsb"> </span> <span class="gp-val tabular svelte-yuzpsb"> </span></button>'),wm=O('<div class="guided-cont svelte-yuzpsb"><div class="guided-param-title svelte-yuzpsb"><span> </span> <span class="tabular"> </span></div> <div class="guided-presets svelte-yuzpsb"></div></div>'),xm=O('<div class="guided-content svelte-yuzpsb"><!></div>'),Sm=O('<div class="guided-body svelte-yuzpsb"><div class="guided-machines svelte-yuzpsb"></div> <!> <div class="guided-actions svelte-yuzpsb"><button type="button" class="nkey nkey-cancel svelte-yuzpsb">CANCEL</button> <button type="button" class="nkey nkey-ok svelte-yuzpsb">OK</button></div></div>'),Tm=O('<div class="numpad-grid svelte-yuzpsb" role="group" aria-label="Numeric ortholinear keypad"><button type="button" class="nkey svelte-yuzpsb">0</button> <button type="button" class="nkey svelte-yuzpsb">1</button> <button type="button" class="nkey svelte-yuzpsb">2</button> <button type="button" class="nkey svelte-yuzpsb">3</button> <button type="button" class="nkey svelte-yuzpsb">4</button> <button type="button" class="nkey svelte-yuzpsb">5</button> <button type="button" class="nkey svelte-yuzpsb">6</button> <button type="button" class="nkey svelte-yuzpsb">7</button> <button type="button" class="nkey svelte-yuzpsb">8</button> <button type="button" class="nkey svelte-yuzpsb">9</button> <button type="button" class="nkey nkey-fn svelte-yuzpsb" aria-label="Backspace">BKSP</button> <button type="button" class="nkey nkey-fn svelte-yuzpsb">CLR</button> <button type="button" class="nkey nkey-cancel svelte-yuzpsb">CANCEL</button> <button type="button" class="nkey nkey-ok svelte-yuzpsb">OK</button></div>'),Em=O('<div class="numpad-stage svelte-yuzpsb" role="dialog" aria-modal="true"><!> <div role="slider" tabindex="0" title="Drag anywhere in value area to adjust"><button type="button" class="disp-step disp-dec svelte-yuzpsb">−</button> <div class="disp-center svelte-yuzpsb"><span aria-hidden="true">▴</span> <div class="numpad-digits tabular svelte-yuzpsb"><!> <!></div> <div class="numpad-caption svelte-yuzpsb"><!></div> <!> <span aria-hidden="true">▾</span></div> <button type="button" class="disp-step disp-inc svelte-yuzpsb">+</button></div> <!></div>');function Mm(a,n){ga(n,!0);let r=Rt(n,"digits",19,()=>Math.max(3,String(Math.max(Math.abs(n.min),Math.abs(n.max))).length)),l=Rt(n,"guidedParam",3,null),o=Rt(n,"formatValue",3,void 0);const d=L(()=>n.min<0),p=L(()=>{var _e;return((_e=l())==null?void 0:_e.machines)??[]}),v=L(()=>e(p).length>0);let g=de("numpad"),k=de(0);const b=L(()=>e(p)[e(k)]??null);let T=de(""),q=de(1),j=de(!0);const K=L(()=>Math.max(r(),String(Math.max(Math.abs(n.min),Math.abs(n.max))).length));cr(()=>{const _e=Math.max(n.min,Math.min(n.max,Math.round(n.value)));f(q,_e<0?-1:1,!0),f(T,String(Math.abs(_e)),!0),f(j,!0),f(g,"numpad"),f(k,0)});const Y=L(()=>{if(e(T).length===0)return null;const _e=Number(e(T));return Number.isFinite(_e)?_e===0?0:e(q)*_e:null}),F=L(()=>e(g)==="guided"&&e(b)&&!e(b).na?e(b).min:n.min),fe=L(()=>e(g)==="guided"&&e(b)&&!e(b).na?e(b).max:n.max),ie=L(()=>e(Y)!==null&&Number.isFinite(e(Y))&&e(Y)>=e(F)&&e(Y)<=e(fe)),D=L(()=>e(Y)!==null&&Number.isFinite(e(Y))?Math.max(e(F),Math.min(e(fe),Math.round(e(Y)))):e(F)),pe=L(()=>{if(e(g)==="guided"&&l()&&e(b))return E.formatParamValue(l().id,e(D),e(b).machine);if(o()){const _e=o()(e(D));if(_e!==String(e(D)))return _e}return null});let ke=de("none"),ae=de(Ir([])),Ie=Number.NaN,$="";const He=L(()=>{const _e=e(T).length>0?e(T):"",xe=Math.max(0,r()-_e.length);return"0".repeat(xe)+_e});cr(()=>{const _e=e(He),xe=e(Y)??0;if($===""||$.length!==_e.length){f(ae,Array.from({length:_e.length},()=>0),!0),f(ke,"none"),$=_e,Ie=xe;return}if(_e!==$){f(ke,xe>=Ie?"up":"down",!0);const Qe=e(ae).slice();for(let H=0;H<_e.length;H++)_e[H]!==$[H]&&(Qe[H]=(Qe[H]??0)+1);f(ae,Qe,!0),$=_e,Ie=xe}});const he=L(()=>{const _e=e(T).length>0?e(T):"",xe=Math.max(0,r()-_e.length),Qe=e(He);let H=!1;return Qe.split("").map((me,Fe)=>{const tn=Fe===Qe.length-1,Ue=Fe<xe;return!Ue&&me!=="0"&&(H=!0),{ch:me,isLeadingZero:Ue||!H&&!tn&&me==="0",key:e(ae)[Fe]??0}})});function le(_e){const xe=Math.max(e(F),Math.min(e(fe),Math.round(_e)));f(j,!1),f(q,xe<0?-1:1,!0),f(T,String(Math.abs(xe)),!0)}function De(){e(d)&&(f(j,!1),f(q,e(q)===1?-1:1,!0),e(T)===""&&f(T,"0"))}function we(_e){const xe=e(Y)!==null&&Number.isFinite(e(Y))?Math.round(e(Y)):e(F);le(xe+_e)}function be(_e){if(e(j)){f(T,_e,!0),f(j,!1);return}if(e(T)==="0"){f(T,_e,!0);return}e(T).length>=e(K)||f(T,e(T)+_e)}function Ke(){f(j,!1),e(T).length<=1?(f(T,""),f(q,1)):f(T,e(T).slice(0,-1),!0)}function qe(){f(j,!1),f(T,""),f(q,1)}function Oe(){!e(ie)||e(Y)===null||n.onConfirm(e(Y))}let We=null,sn=null;function Ge(){We&&(clearTimeout(We),We=null),sn&&(clearInterval(sn),sn=null)}function cn(_e,xe){xe.preventDefault(),xe.stopPropagation(),_e(),Ge(),We=setTimeout(()=>{sn=setInterval(_e,65)},320)}function Ae(_e){cn(Ke,_e)}let Je=!1,Z=de(!1),i=de(null),c=0,R=0,N=0,ne=-1;const Re=L(()=>{const _e=Math.max(1,e(fe)-e(F));return _e<=20?14:_e<=140?5.5:1.5});function Ne(_e){var xe;(xe=_e.target)!=null&&xe.closest("button")||(_e.preventDefault(),Je=!0,f(Z,!1),f(i,null),c=_e.clientX,R=_e.clientY,N=e(D),ne=_e.pointerId,_e.currentTarget.setPointerCapture(_e.pointerId))}function Le(_e){if(!Je||_e.pointerId!==ne)return;const xe=_e.clientX-c,Qe=R-_e.clientY,H=Math.abs(Qe)>=Math.abs(xe)?Qe:xe;if(!e(Z)&&Math.hypot(xe,Qe)>=6&&f(Z,!0),!e(Z))return;const Fe=e(fe)-e(F)>500&&Math.abs(H)>80?3:1,tn=Math.trunc(H/e(Re)*Fe),Ue=Math.max(e(F),Math.min(e(fe),N+tn));(Ue!==e(D)||e(T)===""||!e(ie))&&(f(i,Ue>=e(D)?"up":"down",!0),le(Ue))}function oe(_e){!Je||_e.pointerId!==ne||(Je=!1,f(Z,!1),f(i,null),ne=-1)}function ge(_e){if(!(_e.metaKey||_e.ctrlKey||_e.altKey)){if(_e.key==="Escape"){_e.preventDefault(),_e.stopPropagation(),n.onCancel();return}if(_e.key==="Enter"){_e.preventDefault(),_e.stopPropagation(),Oe();return}if(_e.key==="Backspace"){_e.preventDefault(),_e.stopPropagation(),Ke();return}if(_e.key==="ArrowUp"||_e.key==="ArrowRight"||_e.key==="+"){_e.preventDefault(),_e.stopPropagation(),we(1);return}if(_e.key==="ArrowDown"||_e.key==="ArrowLeft"||_e.key==="-"){_e.preventDefault(),_e.stopPropagation(),we(-1);return}/^[0-9]$/.test(_e.key)&&(_e.preventDefault(),_e.stopPropagation(),be(_e.key))}}Vs(()=>{window.addEventListener("keydown",ge,!0)}),Hs(()=>{Ge(),window.removeEventListener("keydown",ge,!0)});function Be(_e){const xe=String(Math.abs(_e)).padStart(r(),"0");return _e<0?`-${xe}`:xe}var ye=Em(),z=y(ye);{var ve=_e=>{var xe=dm(),Qe=y(xe);let H;var me=h(Qe,2);let Fe;V(()=>{ce(Qe,"aria-selected",e(g)==="numpad"),H=te(Qe,1,"mode-tab svelte-yuzpsb",null,H,{active:e(g)==="numpad"}),ce(me,"aria-selected",e(g)==="guided"),Fe=te(me,1,"mode-tab svelte-yuzpsb",null,Fe,{active:e(g)==="guided"})}),P("click",Qe,()=>f(g,"numpad")),P("click",me,()=>{f(g,"guided"),e(b)&&!e(b).na&&le(Math.max(e(b).min,Math.min(e(b).max,e(D))))}),S(_e,xe)};X(z,_e=>{e(v)&&_e(ve)})}var Te=h(z,2);let hn;var dn=y(Te),Zn=h(dn,2),xt=y(Zn);let yr;var St=h(xt,2),gt=y(St);{var Mr=_e=>{var xe=gc();let Qe;var H=ee(xe,!0);V(()=>{Qe=te(xe,1,"nd-sign svelte-yuzpsb",null,Qe,{dim:e(Y)===0||e(T).length===0}),Q(H,e(q)<0?"−":"+")}),S(_e,xe)};X(gt,_e=>{e(d)&&_e(Mr)})}var Hr=h(gt,2);vt(Hr,17,()=>e(he),ur,(_e,xe)=>{var Qe=_m(),H=y(Qe);js(H,()=>e(xe).key,me=>{var Fe=gc();let tn;var Ue=ee(Fe,!0);V(()=>{tn=te(Fe,1,"nd-char svelte-yuzpsb",null,tn,{dim:e(xe).isLeadingZero||e(T).length===0,"roll-up":e(ke)==="up"&&e(xe).key>0,"roll-down":e(ke)==="down"&&e(xe).key>0}),Q(Ue,e(xe).ch)}),S(me,Fe)}),S(_e,Qe)});var Ye=h(St,2),bt=y(Ye);{var sa=_e=>{var xe=fm(),Qe=ee(xe);V((H,me)=>Q(Qe,`${n.title??""} · ${H??""}..${me??""}`),[()=>Be(e(F)),()=>Be(e(fe))]),S(_e,xe)},la=_e=>{var xe=pm(),Qe=y(xe),H=h(Qe),me=ee(H,!0);V(()=>{Q(Qe,`${n.title??""} · `),Q(me,e(pe))}),S(_e,xe)},J=_e=>{var xe=mm(),Qe=ee(xe,!0);V(()=>Q(Qe,n.title)),S(_e,xe)};X(bt,_e=>{!e(ie)&&e(T).length>0?_e(sa):e(pe)?_e(la,1):_e(J,-1)})}var Ee=h(Ye,2);{var ft=_e=>{var xe=hm();let Qe;var H=ee(xe);V(()=>{Qe=te(xe,1,"sign-toggle-btn svelte-yuzpsb",null,Qe,{"is-neg":e(q)<0}),Q(H,`SIGN: ${e(q)<0?"−":"+"}`)}),P("click",xe,De),S(_e,xe)};X(Ee,_e=>{e(d)&&e(g)==="numpad"&&_e(ft)})}var Yt=h(Ee,2);let dr;var Lt=h(Zn,2),Kr=h(Te,2);{var Jr=_e=>{var xe=Sm(),Qe=y(xe);vt(Qe,23,()=>e(p),Ue=>Ue.machine,(Ue,Hn,Nn)=>{var Gn=vm();let ln;var Tn=ee(Gn,!0);V(()=>{ln=te(Gn,1,"gm-tab svelte-yuzpsb",null,ln,{active:e(Nn)===e(k)}),Q(Tn,e(Hn).machine_label)}),P("click",Gn,()=>{f(k,e(Nn),!0),e(Hn).na||le(Math.max(e(Hn).min,Math.min(e(Hn).max,e(D))))}),S(Ue,Gn)});var H=h(Qe,2);bs(H,{children:(Ue,Hn)=>{var Nn=xm(),Gn=y(Nn);{var ln=Tn=>{var Mn=Er(),B=yn(Mn);{var Pn=ct=>{var Ct=gm(),zn=ee(Ct);V(en=>Q(zn,`NOT USED ON ${en??""}`),[()=>e(b).machine_label.toUpperCase()]),S(ct,Ct)},_n=ct=>{var Ct=ym();vt(Ct,21,()=>e(b).values,ur,(zn,en,Se)=>{const Ze=L(()=>e(b).min+Se);var kn=bm();let Kn;var at=y(kn),Wn=ee(at,!0),Xn=h(at,2),In=ee(Xn,!0);V(xn=>{Kn=te(kn,1,"guided-opt svelte-yuzpsb",null,Kn,{active:e(D)===e(Ze)}),Q(Wn,e(en).label||e(en).short),Q(In,xn)},[()=>String(e(Ze)).padStart(3,"0")]),P("click",kn,()=>le(e(Ze))),S(zn,kn)}),S(ct,Ct)},qn=ct=>{var Ct=wm(),zn=y(Ct),en=y(zn),Se=ee(en,!0),Ze=h(en,2),kn=ee(Ze),Kn=h(zn,2);vt(Kn,20,()=>[0,.25,.5,.75,1],ur,(at,Wn)=>{const Xn=L(()=>Math.round(e(b).min+(e(b).max-e(b).min)*Wn));var In=km();let xn;var An=y(In),st=ee(An),rn=h(An,2),vn=ee(rn,!0);V((et,gn)=>{xn=te(In,1,"guided-preset svelte-yuzpsb",null,xn,{active:e(D)===e(Xn)}),Q(st,`${et??""}%`),Q(vn,gn)},[()=>Math.round(Wn*100),()=>l()?E.formatParamValue(l().id,e(Xn),e(b).machine):e(Xn)]),P("click",In,()=>le(e(Xn))),S(at,In)}),V(at=>{Q(Se,at),Q(kn,`${e(b).min??""}..${e(b).max??""}`)},[()=>e(b).label.toUpperCase()]),S(ct,Ct)};X(B,ct=>{e(b).na?ct(Pn):e(b).values&&e(b).values.length>0?ct(_n,1):ct(qn,-1)})}S(Tn,Mn)};X(Gn,Tn=>{e(b)&&Tn(ln)})}S(Ue,Nn)},$$slots:{default:!0}});var me=h(H,2),Fe=y(me),tn=h(Fe,2);V(Ue=>tn.disabled=Ue,[()=>{var Ue;return!e(ie)||!!((Ue=e(b))!=null&&Ue.na)}]),P("click",Fe,function(...Ue){var Hn;(Hn=n.onCancel)==null||Hn.apply(this,Ue)}),P("click",tn,Oe),S(_e,xe)},Qr=_e=>{var xe=Tm(),Qe=y(xe),H=h(Qe,2),me=h(H,2),Fe=h(me,2),tn=h(Fe,2),Ue=h(tn,2),Hn=h(Ue,2),Nn=h(Hn,2),Gn=h(Nn,2),ln=h(Gn,2),Tn=h(ln,2),Mn=h(Tn,2),B=h(Mn,2),Pn=h(B,2);V(()=>Pn.disabled=!e(ie)),P("pointerdown",Qe,_n=>{_n.preventDefault(),be("0")}),P("pointerdown",H,_n=>{_n.preventDefault(),be("1")}),P("pointerdown",me,_n=>{_n.preventDefault(),be("2")}),P("pointerdown",Fe,_n=>{_n.preventDefault(),be("3")}),P("pointerdown",tn,_n=>{_n.preventDefault(),be("4")}),P("pointerdown",Ue,_n=>{_n.preventDefault(),be("5")}),P("pointerdown",Hn,_n=>{_n.preventDefault(),be("6")}),P("pointerdown",Nn,_n=>{_n.preventDefault(),be("7")}),P("pointerdown",Gn,_n=>{_n.preventDefault(),be("8")}),P("pointerdown",ln,_n=>{_n.preventDefault(),be("9")}),P("pointerdown",Tn,Ae),P("pointerup",Tn,Ge),kt("pointerleave",Tn,Ge),kt("pointercancel",Tn,Ge),P("pointerdown",Mn,_n=>{_n.preventDefault(),qe()}),P("click",B,function(..._n){var qn;(qn=n.onCancel)==null||qn.apply(this,_n)}),P("click",Pn,Oe),S(_e,xe)};X(Kr,_e=>{e(g)==="guided"&&e(v)?_e(Jr):_e(Qr,-1)})}V(()=>{ce(ye,"aria-label",n.title),hn=te(Te,1,"numpad-display svelte-yuzpsb",null,hn,{invalid:!e(ie)&&e(T).length>0,fresh:e(j),scrubbing:e(Z)}),ce(Te,"aria-label",n.title),ce(Te,"aria-valuemin",e(F)),ce(Te,"aria-valuemax",e(fe)),ce(Te,"aria-valuenow",e(D)),dn.disabled=e(ie)&&e(D)<=e(F),ce(dn,"aria-label",`Decrease ${n.title??""}`),yr=te(xt,1,"vert-arrow svelte-yuzpsb",null,yr,{lit:e(Z)&&e(i)==="up"}),dr=te(Yt,1,"vert-arrow svelte-yuzpsb",null,dr,{lit:e(Z)&&e(i)==="down"}),Lt.disabled=e(ie)&&e(D)>=e(fe),ce(Lt,"aria-label",`Increase ${n.title??""}`)}),P("pointerdown",Te,Ne),P("pointermove",Te,Le),P("pointerup",Te,oe),kt("pointercancel",Te,oe),P("contextmenu",Te,_e=>_e.preventDefault()),P("pointerdown",dn,_e=>cn(()=>we(-1),_e)),P("pointerup",dn,Ge),kt("pointerleave",dn,Ge),kt("pointercancel",dn,Ge),P("contextmenu",dn,_e=>_e.preventDefault()),P("pointerdown",Lt,_e=>cn(()=>we(1),_e)),P("pointerup",Lt,Ge),kt("pointerleave",Lt,Ge),kt("pointercancel",Lt,Ge),P("contextmenu",Lt,_e=>_e.preventDefault()),S(a,ye),ba()}Za(["click","pointerdown","pointermove","pointerup","contextmenu"]);var Am=O('<button type="button" role="option"><span class="opt-code tabular svelte-19f4smy"> </span> <span class="opt-label truncate svelte-19f4smy"> </span></button>'),Rm=O('<div class="select-list svelte-19f4smy" role="listbox"><!> <button type="button" class="select-item select-back svelte-19f4smy"><span class="back-label svelte-19f4smy">← BACK</span></button></div>'),Lm=O('<div class="select-stage svelte-19f4smy" role="dialog" aria-modal="true"><!></div>');function Cm(a,n){ga(n,!0);function r(d){d.metaKey||d.ctrlKey||d.altKey||d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),n.onCancel())}Vs(()=>{window.addEventListener("keydown",r,!0)}),Hs(()=>{window.removeEventListener("keydown",r,!0)});var l=Lm(),o=y(l);bs(o,{children:(d,p)=>{var v=Rm(),g=y(v);vt(g,17,()=>n.options,b=>b.value,(b,T)=>{const q=L(()=>e(T).value===n.value);var j=Am();let K;var Y=y(j),F=ee(Y,!0),fe=h(Y,2),ie=ee(fe,!0);V(()=>{K=te(j,1,"select-item svelte-19f4smy",null,K,{selected:e(q)}),ce(j,"aria-selected",e(q)),Q(F,e(T).code),Q(ie,e(T).label)}),P("click",j,()=>n.onSelect(e(T).value)),S(b,j)});var k=h(g,2);V(()=>ce(v,"aria-label",n.title)),P("click",k,function(...b){var T;(T=n.onCancel)==null||T.apply(this,b)}),S(d,v)},$$slots:{default:!0}}),V(()=>ce(l,"aria-label",n.title)),S(a,l),ba()}Za(["click"]);function Om(a,n,r){var o,d;if(n&&r>.005)return 7;if(!a)return 0;if(a.macro_count>=4)return 7;if(a.macro_count>=2)return 6;switch(a.section||((d=(o=a.targets)==null?void 0:o[0])==null?void 0:d.section)||""){case"Filter":return 0;case"Source":case"Trig":return 1;case"Amp":case"Track":return 2;case"LFO 1":case"LFO 2":case"LFO 3":return 3;case"Delay":case"Reverb":case"Chorus":return 4;case"FX":case"Mixer":return 5;case"sys":return 7;default:return 0}}const Nm=`
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,Pm=`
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
`;var Im=O('<canvas class="visuals-canvas svelte-znr8sb"></canvas>'),Fm=O('<div aria-hidden="true"><!></div>');function Dm(a,n){ga(n,!0);let r=Rt(n,"mode",3,0),l=Rt(n,"values",19,()=>[.5,.5,.5,.5]),o=Rt(n,"sourceNorm",3,.5),d=Rt(n,"hitSeq",3,0),p=Rt(n,"active",3,!0),v=de(null),g=de(!1),k=0,b=0,T=0,q=0,j=!1,K=[.5,.5,.5,.5],Y=[.5,.5,.5,.5],F=.5,fe=.5,ie=.5,D=.15,pe=-1;cr(()=>{const he=Math.max(0,Math.min(7,Math.floor(r())));he!==k&&(j?(b=q>.5?T:b,T=he,q=0):(b=k,T=he,q=0,j=!0),k=he,D=Math.min(1,D+.42))}),cr(()=>{let he=0;for(let De=0;De<4;De++){const we=Number.isFinite(l()[De])?Math.max(0,Math.min(1,l()[De])):.5;he+=Math.abs(we-K[De]),K[De]=we}const le=Number.isFinite(o())?Math.max(0,Math.min(1,o())):.5;he+=Math.abs(le-F)*.6,F=le,he>.004&&(D=Math.min(1,D+Math.min(.45,he*2.4)))}),cr(()=>{pe!==-1&&d()!==pe&&(D=Math.min(1,D+.35)),pe=d()});function ke(he,le,De){const we=he.createShader(le);return we?(he.shaderSource(we,De),he.compileShader(we),he.getShaderParameter(we,he.COMPILE_STATUS)?we:(console.warn("[LiveVisuals] Shader compile error:",he.getShaderInfoLog(we)),he.deleteShader(we),null)):null}Vs(()=>{const he=e(v);if(!he)return;b=Math.max(0,Math.min(7,Math.floor(r()))),T=b,k=b,q=0,j=!1;const le=he.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"})||he.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!le){f(g,!0);return}const De=ke(le,le.VERTEX_SHADER,Nm),we=ke(le,le.FRAGMENT_SHADER,Pm);if(!De||!we){f(g,!0);return}const be=le.createProgram();if(!be){f(g,!0);return}if(le.attachShader(be,De),le.attachShader(be,we),le.linkProgram(be),!le.getProgramParameter(be,le.LINK_STATUS)){console.warn("[LiveVisuals] Program link error:",le.getProgramInfoLog(be)),f(g,!0);return}le.useProgram(be);const Ke=le.createBuffer();le.bindBuffer(le.ARRAY_BUFFER,Ke),le.bufferData(le.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),le.STATIC_DRAW);const qe=le.getAttribLocation(be,"a_pos");le.enableVertexAttribArray(qe),le.vertexAttribPointer(qe,2,le.FLOAT,!1,0,0);const Oe=le.getUniformLocation(be,"u_res"),We=le.getUniformLocation(be,"u_time"),sn=le.getUniformLocation(be,"u_modeA"),Ge=le.getUniformLocation(be,"u_modeB"),cn=le.getUniformLocation(be,"u_mix"),Ae=le.getUniformLocation(be,"u_vals"),Je=le.getUniformLocation(be,"u_src"),Z=le.getUniformLocation(be,"u_lag"),i=le.getUniformLocation(be,"u_energy"),c=le.getUniformLocation(be,"u_dither");let R=1,N=1,ne=1;const Re=()=>{const z=he.getBoundingClientRect();ne=Math.min(window.devicePixelRatio||1,1.5);const ve=Math.max(1,Math.round(z.width*ne)),Te=Math.max(1,Math.round(z.height*ne));(ve!==R||Te!==N)&&(R=ve,N=Te,he.width=R,he.height=N,le.viewport(0,0,R,N))};Re();const Ne=typeof ResizeObserver<"u"?new ResizeObserver(Re):null;Ne==null||Ne.observe(he);let Le=0,oe=!1,ge=performance.now(),Be=0;const ye=z=>{if(oe)return;if(Le=requestAnimationFrame(ye),!p()||document.hidden){ge=z;return}const ve=Math.min(.06,Math.max(.001,(z-ge)/1e3));ge=z;const Te=1-Math.exp(-ve*12),hn=1-Math.exp(-ve*2.4);for(let Zn=0;Zn<4;Zn++)Y[Zn]+=(K[Zn]-Y[Zn])*Te;fe+=(F-fe)*Te,ie+=(Y[0]-ie)*hn,D=Math.max(0,D-ve*.42),Be+=ve*(.55+D*1.15),j&&(q+=ve/.68,q>=1&&(b=T,q=0,j=!1));const dn=Math.max(4,Math.round(ne*2));le.uniform2f(Oe,R,N),le.uniform1f(We,Be),le.uniform1f(sn,b),le.uniform1f(Ge,T),le.uniform1f(cn,j?q:0),le.uniform4f(Ae,Y[0],Y[1],Y[2],Y[3]),le.uniform1f(Je,fe),le.uniform1f(Z,ie),le.uniform1f(i,D),le.uniform1f(c,dn),le.drawArrays(le.TRIANGLES,0,6)};return Le=requestAnimationFrame(ye),()=>{oe=!0,cancelAnimationFrame(Le),Ne==null||Ne.disconnect(),le.deleteBuffer(Ke),le.deleteProgram(be),le.deleteShader(De),le.deleteShader(we)}});var ae=Fm();let Ie;var $=y(ae);{var He=he=>{var le=Im();gl(le,De=>f(v,De),()=>e(v)),S(he,le)};X($,he=>{e(g)||he(He)})}V(()=>Ie=te(ae,1,"visuals-host svelte-znr8sb",null,Ie,{fallback:e(g)})),S(a,ae),ba()}var qm=O('<div class="marquee-track svelte-16pn0fb"><span class="marquee-chunk svelte-16pn0fb"> </span> <span class="marquee-gap svelte-16pn0fb" aria-hidden="true">·</span> <span class="marquee-chunk svelte-16pn0fb" aria-hidden="true"> </span> <span class="marquee-gap svelte-16pn0fb" aria-hidden="true">·</span></div>'),Um=O('<span class="marquee-static svelte-16pn0fb"> </span>'),Bm=O('<div><span class="marquee-measure svelte-16pn0fb" aria-hidden="true"> </span> <!></div>');function $m(a,n){ga(n,!0);let r=Rt(n,"speedPxPerSec",3,34),l=Rt(n,"class",3,""),o=de(null),d=de(null),p=de(!1),v=de(8);function g(){if(!e(o)||!e(d))return;const F=e(o).clientWidth,fe=e(d).scrollWidth,ie=F>0&&fe>F+2;f(p,ie,!0),ie&&f(v,Math.max(4,(fe+32)/Math.max(12,r())),!0)}Vs(()=>{if(g(),!e(o)||typeof ResizeObserver>"u")return;const F=new ResizeObserver(()=>g());return F.observe(e(o)),()=>F.disconnect()}),cr(()=>{n.text,queueMicrotask(g)});var k=Bm();let b;var T=y(k),q=ee(T,!0);gl(T,F=>f(d,F),()=>e(d));var j=h(T,2);{var K=F=>{var fe=qm();let ie;var D=y(fe),pe=ee(D,!0),ke=h(D,4),ae=ee(ke,!0);V(()=>{ie=Qa(fe,"",ie,{"--dur":`${e(v)??""}s`}),Q(pe,n.text),Q(ae,n.text)}),S(F,fe)},Y=F=>{var fe=Um(),ie=ee(fe,!0);V(()=>Q(ie,n.text)),S(F,fe)};X(j,F=>{e(p)?F(K):F(Y,-1)})}gl(k,F=>f(o,F),()=>e(o)),V(()=>{b=te(k,1,`marquee-wrap ${l()??""}`,"svelte-16pn0fb",b,{"is-over":e(p)}),Q(q,n.text)}),S(a,k),ba()}const jm={Source:"SRC",Filter:"FLT",Amp:"AMP",FX:"TFX","LFO 1":"LF1","LFO 2":"LF2","LFO 3":"LF3",Trig:"TRG",Track:"TRK",Delay:"DLY",Reverb:"REV",Chorus:"CHR",Mixer:"MIX",sys:"SYS"},Ym={Source:"Source",Filter:"Filter",Amp:"Amp",FX:"Track FX","LFO 1":"LFO 1","LFO 2":"LFO 2","LFO 3":"LFO 3",Trig:"Trig",Track:"Track",Delay:"Delay",Reverb:"Reverb",Chorus:"Chorus",Mixer:"Mixer",sys:"System"},Gm={"source.tune":"TUN","source.playMode":"PLY","source.sample.slot":"SLT","source.sample.bank":"BNK","source.dataE":"DTE","source.dataF":"DTF","source.dataG":"DTG","source.sample.level":"LVL","filter.frequency":"FRQ","filter.dataF":"RES","filter.dataG":"TYP","filter.envelope.depth":"DEP","filter.envelope.attack":"ATK","filter.envelope.decay":"DEC","filter.envelope.sustain":"SUS","filter.envelope.release":"REL","filter.envelope.delay":"DLY","filter.keyTracking":"KTR","filter.base":"BAS","filter.width":"WID","filter.envelope.reset":"RST","amp.volume":"VOL","amp.pan":"PAN","amp.mode":"MOD","amp.envelope.attack":"ATK","amp.envelope.hold":"HLD","amp.envelope.decay":"DEC","amp.envelope.sustain":"SUS","amp.envelope.release":"REL","amp.envelope.reset":"RST","amp.delaySend":"DLY","amp.reverbSend":"REV","amp.chorusSend":"CHR","amp.portamento.enabled":"PRT","amp.portamento.time":"PTM","fx.bitReduction":"BIT","fx.sampleRateReduction":"SRR","fx.srrRouting":"RTE","fx.overdrive":"OVD","lfo1.speed":"SPD","lfo1.multiplier":"MUL","lfo1.fade":"FAD","lfo1.destination":"DST","lfo1.waveform":"WAV","lfo1.startPhase":"PHS","lfo1.trigMode":"TRG","lfo1.depth":"DEP","lfo2.speed":"SPD","lfo2.multiplier":"MUL","lfo2.fade":"FAD","lfo2.destination":"DST","lfo2.waveform":"WAV","lfo2.startPhase":"PHS","lfo2.trigMode":"TRG","lfo2.depth":"DEP","lfo3.speed":"SPD","lfo3.multiplier":"MUL","lfo3.fade":"FAD","lfo3.destination":"DST","lfo3.waveform":"WAV","lfo3.startPhase":"PHS","lfo3.trigMode":"TRG","lfo3.depth":"DEP","trigger.note":"NOT","trigger.velocity":"VEL","trigger.length":"LEN","trigger.filter.restart":"FTR","trigger.lfo.restart":"LTR","track.level":"LVL","track.mute":"GMT","track.patternMute":"PMT","delay.time":"TIM","delay.pingpong":"PNG","delay.width":"WID","delay.feedback":"FBK","delay.hpf":"HPF","delay.lpf":"LPF","delay.reverbSend":"REV","delay.mix":"MIX","reverb.predelay":"PRE","reverb.decay":"DEC","reverb.shelfFreq":"SHF","reverb.shelfGain":"SHG","reverb.hpf":"HPF","reverb.lpf":"LPF","reverb.mix":"MIX","chorus.depth":"DEP","chorus.speed":"SPD","chorus.hpf":"HPF","chorus.width":"WID","chorus.delaySend":"DLY","chorus.reverbSend":"REV","chorus.mix":"MIX","comp.threshold":"THR","comp.attack":"ATK","comp.release":"REL","comp.makeup":"MUP","comp.ratio":"RAT","comp.scSource":"SCS","comp.scFilter":"SCF","comp.mix":"CMX","comp.patternVol":"PVL","ext.dualMono":"DMO","ext.inL_level":"ILL","ext.inL_pan":"ILP","ext.inR_level":"IRL","ext.inR_pan":"IRP","master.overdrive":"OVD","meta.snap_load":"LOD","meta.snap_save":"SAV","meta.snap_slot":"SLT","meta.arm":"ARM","meta.sync":"SNC","meta.push_fdbk":"PSH","meta.panic":"PNC","meta.morph":"MRP","sys.armed":"ARM","sys.snap_slot":"SLT","sys.syncing":"SNC","sys.snap_1":"SN1","sys.snap_2":"SN2","sys.snap_3":"SN3","sys.snap_4":"SN4","sys.lstsnc":"LSN","sys.morph":"MRP"},Vm={"source.tune":"Tune","source.playMode":"Play Mode","source.sample.slot":"Sample Slot","source.sample.bank":"Sample Bank","source.dataE":"Data E","source.dataF":"Data F","source.dataG":"Data G","source.sample.level":"Sample Level","filter.frequency":"Frequency","filter.dataF":"Resonance / Data F","filter.dataG":"Type / Data G","filter.envelope.depth":"Env Depth","filter.envelope.attack":"Env Attack","filter.envelope.decay":"Env Decay","filter.envelope.sustain":"Env Sustain","filter.envelope.release":"Env Release","filter.envelope.delay":"Env Delay","filter.keyTracking":"Key Tracking","filter.base":"Base","filter.width":"Width","filter.envelope.reset":"Env Reset","amp.volume":"Volume","amp.pan":"Pan","amp.mode":"Mode","amp.envelope.attack":"Attack","amp.envelope.hold":"Hold","amp.envelope.decay":"Decay","amp.envelope.sustain":"Sustain","amp.envelope.release":"Release","amp.envelope.reset":"Env Reset","amp.delaySend":"Delay Send","amp.reverbSend":"Reverb Send","amp.chorusSend":"Chorus Send","amp.portamento.enabled":"Portamento On/Off","amp.portamento.time":"Portamento Time","fx.bitReduction":"Bit Reduction","fx.sampleRateReduction":"Sample Rate Reduction","fx.srrRouting":"SRR Routing","fx.overdrive":"Overdrive","lfo1.speed":"Speed","lfo1.multiplier":"Multiplier","lfo1.fade":"Fade","lfo1.destination":"Destination","lfo1.waveform":"Waveform","lfo1.startPhase":"Start Phase","lfo1.trigMode":"Trig Mode","lfo1.depth":"Depth","lfo2.speed":"Speed","lfo2.multiplier":"Multiplier","lfo2.fade":"Fade","lfo2.destination":"Destination","lfo2.waveform":"Waveform","lfo2.startPhase":"Start Phase","lfo2.trigMode":"Trig Mode","lfo2.depth":"Depth","lfo3.speed":"Speed","lfo3.multiplier":"Multiplier","lfo3.fade":"Fade","lfo3.destination":"Destination","lfo3.waveform":"Waveform","lfo3.startPhase":"Start Phase","lfo3.trigMode":"Trig Mode","lfo3.depth":"Depth","trigger.note":"Note","trigger.velocity":"Velocity","trigger.length":"Length","trigger.filter.restart":"Filter Trig","trigger.lfo.restart":"LFO Restart","track.level":"Level","track.mute":"Global Mute","track.patternMute":"Pattern Mute","delay.time":"Delay Time","delay.pingpong":"Pingpong","delay.width":"Width","delay.feedback":"Feedback","delay.hpf":"HP Filter","delay.lpf":"LP Filter","delay.reverbSend":"Reverb Send","delay.mix":"Mix Volume","reverb.predelay":"Predelay","reverb.decay":"Decay Time","reverb.shelfFreq":"Shelf Freq","reverb.shelfGain":"Shelf Gain","reverb.hpf":"HP Filter","reverb.lpf":"LP Filter","reverb.mix":"Mix Volume","chorus.depth":"Depth","chorus.speed":"Speed","chorus.hpf":"HP Filter","chorus.width":"Width","chorus.delaySend":"Delay Send","chorus.reverbSend":"Reverb Send","chorus.mix":"Mix Volume","comp.threshold":"Comp Threshold","comp.attack":"Comp Attack","comp.release":"Comp Release","comp.makeup":"Comp Makeup","comp.ratio":"Comp Ratio","comp.scSource":"Sidechain Source","comp.scFilter":"Sidechain Filter","comp.mix":"Comp Mix","comp.patternVol":"Pattern Volume","ext.dualMono":"Ext Dual Mono","ext.inL_level":"Ext In L/LR Level","ext.inL_pan":"Ext In L/LR Pan","ext.inR_level":"Ext In R Level","ext.inR_pan":"Ext In R Pan","master.overdrive":"Master Overdrive","meta.snap_load":"Load Snapshot","meta.snap_save":"Save Snapshot","meta.snap_slot":"Select Snapshot Slot","meta.arm":"Arm / Safe","meta.sync":"Sync Digitakt II","meta.push_fdbk":"Push Feedback LEDs","meta.panic":"Panic Reset","meta.morph":"Morph Snapshot","sys.armed":"Armed State","sys.snap_slot":"Active Snapshot Slot","sys.syncing":"Sync Active","sys.snap_1":"Snapshot 1 Filled","sys.snap_2":"Snapshot 2 Filled","sys.snap_3":"Snapshot 3 Filled","sys.snap_4":"Snapshot 4 Filled","sys.lstsnc":"Last Sync Filled","sys.morph":"Morph Position"};function Si(a){const n=a.replace(/[^A-Za-z0-9]/g,"").toUpperCase();return n?n.slice(0,3):"PRM"}function Ls(a){return a?jm[a]??Si(a):"PRM"}function Ni(a,n){return a?Ym[a]??n??a:n??""}function aa(a,n){if(!a)return Si(n??"");const r=Gm[a];if(r)return r;if(n){const o=n.trim().split(/\s+/);return Si(o[o.length-1]||n)}const l=a.split(".");return Si(l[l.length-1]||a)}function Rl(a,n){return a?Vm[a]??n??a:n??""}var Hm=O('<div class="scope-empty svelte-1pme8qr"><p><strong> </strong> is empty. Hold the top <strong> </strong> button on LIVE or tap <strong>SAVE</strong> above to capture all active mappings.</p></div>'),Km=O('<div><button type="button" class="scope-row-main svelte-1pme8qr"><div class="scope-row-left svelte-1pme8qr"><span></span> <div class="scope-row-info svelte-1pme8qr"><span class="scope-label svelte-1pme8qr"> </span> <span class="scope-meta svelte-1pme8qr"> </span></div></div> <div class="scope-row-right svelte-1pme8qr"><span class="tabular scope-val svelte-1pme8qr"> </span> <span class="scope-state svelte-1pme8qr"> </span></div></button> <button type="button" class="scope-del-btn svelte-1pme8qr">×</button></div>'),zm=O('<div class="scope-grid svelte-1pme8qr"></div>'),Xm=O('<section class="scope-wrap svelte-1pme8qr"><div class="scope-panel svelte-1pme8qr"><!></div></section>'),Wm=O('<header class="subnav svelte-1pme8qr"><div class="subnav-primary svelte-1pme8qr"><div class="subnav-left svelte-1pme8qr"><button type="button" class="subnav-btn back-always svelte-1pme8qr" aria-label="Back to Live">←</button> <span class="subnav-title subnav-title-pad truncate svelte-1pme8qr"> </span></div> <div class="subnav-actions svelte-1pme8qr"><div class="subnav-meter-cell svelte-1pme8qr" title="Active / Stored parameters"> </div> <button type="button" class="subnav-btn scope-btn svelte-1pme8qr">SAVE</button> <button type="button" class="subnav-btn clear-btn svelte-1pme8qr">CLEAR</button></div></div> <div class="scope-hint-row svelte-1pme8qr"><span class="scope-hint-text truncate svelte-1pme8qr"> </span></div></header> <!>',1),Jm=O('<span class="safe-txt svelte-1pme8qr">· SAFE</span>'),bc=O('<span class="mgmt-count tabular svelte-1pme8qr"> </span>'),Qm=O('<div class="snap-mgmt-cap svelte-1pme8qr"><span class="mgmt-cap-lbl svelte-1pme8qr">AUTO</span> <!></div>'),Zm=O('<span class="hold-fill svelte-1pme8qr"></span>'),eh=O('<button type="button"><!> <span class="mgmt-inner svelte-1pme8qr"><span class="mgmt-tag svelte-1pme8qr"> </span> <!></span></button>'),nh=O('<span class="dock-ghost-lbl svelte-1pme8qr"> </span>'),th=O('<span class="pull-grip svelte-1pme8qr" aria-hidden="true">▾</span>'),rh=O('<div aria-hidden="true"> </div>'),ah=O('<div class="snap-col svelte-1pme8qr"><!> <div class="snap-perf-wrap svelte-1pme8qr"><div aria-hidden="true"><!></div> <div aria-hidden="true"><div class="snap-rail-line svelte-1pme8qr"></div> <div></div></div> <button type="button"><span class="snap-btn-inner svelte-1pme8qr"><span class="slot-lbl"> </span> <span></span></span> <!></button> <!></div></div>'),sh=O('<div class="snap-recall-hud svelte-1pme8qr"><span class="snap-recall-kicker svelte-1pme8qr">SNAPSHOT LOADED</span> <span class="snap-recall-slot tabular svelte-1pme8qr"> </span> <span class="snap-recall-meta tabular svelte-1pme8qr"> <!></span></div>'),lh=O('<div class="snap-recall-stage svelte-1pme8qr" role="status" aria-live="polite"><!></div>'),oh=O('<span class="mru-bar-center svelte-1pme8qr"></span>'),ih=O('<span class="mru-pickup-anchor svelte-1pme8qr"></span>'),uh=O("<div><!> <span></span> <!></div>"),ch=O('<div><div class="mru-head svelte-1pme8qr"><span class="mru-src tabular svelte-1pme8qr"> </span> <span class="mru-arrow svelte-1pme8qr" aria-hidden="true">→</span> <div class="mru-dest-wrap svelte-1pme8qr"><!></div> <span class="mru-val tabular svelte-1pme8qr"> </span></div> <div class="mru-bars svelte-1pme8qr" aria-hidden="true"><div class="mru-bar-track is-src svelte-1pme8qr"><span class="mru-bar-fill is-src svelte-1pme8qr"></span></div> <!></div></div>'),dh=O('<div class="mru-hud svelte-1pme8qr" aria-label="Recent triggered mappings"></div>'),_h=O('<header class="subnav svelte-1pme8qr"><div><div class="subnav-left svelte-1pme8qr"><div class="live-title-stack svelte-1pme8qr"><span class="subnav-title truncate svelte-1pme8qr">SNAPSHOTS<!></span> <div class="subnav-hints svelte-1pme8qr"><span class="subnav-subtitle truncate svelte-1pme8qr">TOP: HOLD SAVE · 2×TAP EDIT</span> <span class="subnav-hint-sep svelte-1pme8qr" aria-hidden="true">·</span> <span class="subnav-subtitle truncate svelte-1pme8qr">BTM: 2×TAP LOAD · DRAG ▼ MORPH</span></div></div></div></div></header> <div class="live-stage svelte-1pme8qr"><!> <div class="snap-faders-row svelte-1pme8qr"></div> <div class="live-canvas svelte-1pme8qr"><!></div></div>',1),fh=O('<div class="live-page svelte-1pme8qr"><!></div>');function ph(a,n){var xe,Qe;ga(n,!0);const r=850,l=160,o=10,d=320,p=1800,v=L(()=>E.snapshot),g=L(()=>{var H;return((H=e(v))==null?void 0:H.snapshots)??[]}),k=L(()=>{var H;return((H=e(v))==null?void 0:H.active_snap_slot)??1}),b=L(()=>{var H;return((H=e(v))==null?void 0:H.config.armed)??!0}),T=L(()=>{var H;return((H=e(v))==null?void 0:H.last_snap_recall)??null}),q=L(()=>{var H;return(((H=e(v))==null?void 0:H.mru)??[]).filter(me=>me.last_hit_ms>0).slice(0,4)}),j=L(()=>{var H;return e(T)!==null?e(q):(((H=e(v))==null?void 0:H.mru)??[]).slice(0,4)}),K=L(()=>e(j)[0]??null);let Y=de(null);const F=L(()=>e(Y)!==null?e(g).find(H=>H.slot===e(Y))??null:null);let fe=de(null),ie=de(200),D=de(null),pe=de(0),ke=de(null),ae=de(null),Ie=de(0),$=0,He=0,he=!1,le=-1,De=null,we=0,be=0,Ke=!1,qe=-1,Oe=0,We=null,sn=-1,Ge=null,cn=0,Ae=0,Je=0,Z=!1,i=!1,c=-1,R=0,N=null;function ne(){N!==null&&(clearTimeout(N),N=null)}function Re(){We!==null&&(clearTimeout(We),We=null)}function Ne(){if(!e(fe))return;const H=e(fe).getBoundingClientRect().height;H>0&&f(ie,Math.max(130,Math.min(320,Math.round((H-84)*.52))),!0)}Vs(()=>{var me;if((me=e(v))!=null&&me.morph.active&&e(v).morph.target_slot!==null&&e(v).morph.pos>0&&(f(D,e(v).morph.target_slot,!0),f(pe,e(v).morph.pos,!0)),Ne(),!e(fe)||typeof ResizeObserver>"u")return;const H=new ResizeObserver(()=>Ne());return H.observe(e(fe)),()=>H.disconnect()});let Le=de(!1),oe=((Qe=(xe=E.snapshot)==null?void 0:xe.last_snap_recall)==null?void 0:Qe.seq)??0,ge=null;function Be(){ge!==null&&(clearTimeout(ge),ge=null)}cr(()=>{var me;const H=((me=e(T))==null?void 0:me.seq)??0;H>oe&&(oe=H,f(Le,!0),Be(),ge=setTimeout(()=>{ge=null,f(Le,!1)},p))}),Hs(()=>{ye(),ne(),Re(),Be()});function ye(){$&&(cancelAnimationFrame($),$=0),f(ae,null),f(Ie,0)}function z(H=!0){f(D,null),f(pe,0),f(ke,null),H&&E.resetMorph()}const ve=L(()=>e(D)!==null&&e(pe)>.005),Te=L(()=>e(Le)&&e(T)!==null&&e(q).length===0&&!e(ve)),hn=L(()=>Om(e(K),e(ve),e(pe))),dn=L(()=>{var tn,Ue,Hn;if(e(ve)){const Nn=Math.max(0,Math.min(1,e(pe)));return[Nn,Nn*1.45%1,1-Nn,.2+Nn*.7]}const H=((tn=e(K))==null?void 0:tn.norm)??((Ue=e(K))==null?void 0:Ue.source_norm)??.5,me=((Hn=e(K))==null?void 0:Hn.targets)??[],Fe=(Nn,Gn)=>{var Tn;const ln=(Tn=me[Nn])==null?void 0:Tn.norm;return ln??Gn};return[Fe(0,H),Fe(1,H),Fe(2,1-H*.6),Fe(3,H*.8)]}),Zn=L(()=>{var H,me;return e(ve)?e(pe):((H=e(K))==null?void 0:H.source_norm)??((me=e(K))==null?void 0:me.norm)??.5});function xt(H){return String(Math.max(0,Math.floor(H))).padStart(2,"0")}function yr(H){const me=H.source;if(!me)return(H.source_compact||"---").toUpperCase();if(me.type==="none")return"WATCH";const Fe=me.port?`P${xt(me.port)}`:"P**";return me.type==="cc"?me.enc_fmt==="twos-complement"||me.enc_fmt==="relative-1"?`${Fe} 2CM${xt(me.number)}`:me.enc_fmt==="binary-offset"?`${Fe} BOF${xt(me.number)}`:me.enc_fmt==="sign-magnitude"?`${Fe} SMG${xt(me.number)}`:`${Fe} CC${xt(me.number)}`:me.type==="note"?`${Fe} NT${xt(me.number)}`:me.type==="nrpn"?`${Fe} NR${me.number}`:me.type==="pitchbend"?`${Fe} PB`:me.type==="channel-pressure"?`${Fe} CAT`:me.type==="poly-pressure"?`${Fe} PAT${xt(me.number)}`:`${Fe} ${String(me.type).toUpperCase()}`}function St(H){const me=H.targets??[];return me.length===0?H.label.toUpperCase():me.map(Fe=>Fe.track==="sys"?`SYS · ${aa(Fe.parameter_id)}`:`${Fe.track==="fx"?"FX":Fe.track==="current"?"CUR":Fe.track==="auto"?"AUT":`T${xt(Number(Fe.track))}`} · ${Ls(Fe.section)} · ${aa(Fe.parameter_id)}`).join("   /   ")}function gt(H,me){if(H==null||!Number.isFinite(H))return{left:0,width:0};const Fe=Math.max(0,Math.min(1,H));return me?Fe>=.5?{left:50,width:(Fe-.5)*100}:{left:Fe*100,width:(.5-Fe)*100}:{left:0,width:Fe*100}}function Mr(H){return`${H.track==="fx"?"FX":H.track==="current"?"CUR":H.track==="auto"?"AUT":`T${String(Number(H.track)).padStart(2,"0")}`} · ${Ls(H.section)} · ${aa(H.parameter_id)}`}function Hr(H){return!!(H.filled&&H.count>0)}function Ye(H){return!!(H.filled&&(H.active_count??H.count)>0)}function bt(H){H.slot<=0||(E.selectSnapSlot(H.slot),Hr(H)?E.askConfirm({title:`SNAPSHOT S${H.slot}`,message:`Overwrite S${H.slot} with current Digitakt II parameter values, or clear this slot?`,confirmLabel:"OVERWRITE",onConfirm:()=>{E.captureSnapshot(H.slot),z(!0)},secondaryLabel:"CLEAR",secondaryDanger:!0,onSecondary:()=>{E.clearSnapshot(H.slot),z(!0)}}):(E.captureSnapshot(H.slot),z(!0)))}function sa(H){E.askConfirm({title:`CLEAR S${H}?`,message:`Remove all stored parameter values from snapshot S${H}?`,confirmLabel:"CLEAR",danger:!0,onConfirm:()=>{E.clearSnapshot(H),z(!0)}})}function la(H){ye(),f(ae,H.slot,!0),f(Ie,0),He=performance.now(),he=!1;const me=()=>{if(e(ae)!==H.slot||Ke)return;const Fe=performance.now()-He;if(Fe>=r){he=!0,ye(),bt(H);return}f(Ie,Fe<=l?0:Math.min(1,(Fe-l)/(r-l)),!0),$=requestAnimationFrame(me)};$=requestAnimationFrame(me)}function J(H,me){if(me.slot<=0)return;H.preventDefault(),Re(),H.currentTarget.setPointerCapture(H.pointerId),le=H.pointerId,De=me.slot,we=H.clientX,be=H.clientY,Ke=!1,he=!1,la(me)}function Ee(H,me){if(H.pointerId!==le||De!==me.slot||he)return;const Fe=H.clientX-we,tn=H.clientY-be;Math.hypot(Fe,tn)>o&&(Ke=!0,ye())}function ft(H,me,Fe){var Gn;if(H.pointerId!==le||De!==me.slot)return;const tn=H.currentTarget;(Gn=tn.hasPointerCapture)!=null&&Gn.call(tn,H.pointerId)&&tn.releasePointerCapture(H.pointerId);const Ue=he,Hn=Ke;if(ye(),le=-1,De=null,Ke=!1,Ue||Hn||Fe)return;const Nn=performance.now();qe===me.slot&&Nn-Oe<d?(Re(),qe=-1,Oe=0,E.selectSnapSlot(me.slot),f(Y,me.slot,!0)):(qe=me.slot,Oe=Nn,Re(),We=setTimeout(()=>{We=null,E.showToast(`Hold ${me.label} to save · 2×tap to inspect`,"info",1600)},d))}function Yt(H,me){if(!Ye(me))return;H.preventDefault(),ne(),H.currentTarget.setPointerCapture(H.pointerId),sn=H.pointerId,Ge=me.slot,H.clientX,cn=H.clientY,Ae=e(D)===me.slot?e(pe):0,Je=H.clientY-Ae*e(ie),Z=!1,i=!1}function dr(H,me){if(H.pointerId!==sn||Ge!==me.slot)return;const Fe=H.clientY-cn;if(!Z){const tn=Math.abs(Fe)>=o,Ue=Ae>0||Fe>0;tn&&Ue&&(Z=!0,f(ke,me.slot,!0),c=-1,e(D)!==me.slot&&(f(D,me.slot,!0),f(pe,0),Ae=0),Je=H.clientY-Ae*e(ie),!e(b)&&!i&&(i=!0,E.showToast("SAFE MODE — hold SAFE to arm output","warn",1800)))}if(Z){const tn=Math.max(0,Math.min(1,(H.clientY-Je)/e(ie)));f(D,me.slot,!0),f(pe,tn,!0),E.setMorph(tn,me.slot)}}function Lt(H,me,Fe){var Nn;if(H.pointerId!==sn||Ge!==me.slot)return;const tn=H.currentTarget;(Nn=tn.hasPointerCapture)!=null&&Nn.call(tn,H.pointerId)&&tn.releasePointerCapture(H.pointerId);const Ue=Z;if(sn=-1,Ge=null,Z=!1,f(ke,null),Fe)return;if(Ue){e(D)===me.slot&&e(pe)<=.015&&z(!0);return}if(!Ye(me))return;const Hn=performance.now();c===me.slot&&Hn-R<d?(ne(),c=-1,R=0,me.slot>0&&E.selectSnapSlot(me.slot),E.recallSnapshot(me.slot),z(!0)):(c=me.slot,R=Hn,ne(),N=setTimeout(()=>{N=null,E.showToast("2×tap to load · Drag down to morph","info",1500)},d))}var Kr=fh(),Jr=y(Kr);{var Qr=H=>{const me=L(()=>e(F).entries??[]),Fe=L(()=>e(F).active_count??e(me).length),tn=L(()=>e(me).length);var Ue=Wm(),Hn=yn(Ue),Nn=y(Hn),Gn=y(Nn),ln=y(Gn),Tn=h(ln,2),Mn=ee(Tn),B=h(Gn,2),Pn=y(B),_n=ee(Pn),qn=h(Pn,2),ct=h(qn,2),Ct=h(Nn,2),zn=y(Ct),en=ee(zn),Se=h(Hn,2);bs(Se,{children:(Ze,kn)=>{var Kn=Xm(),at=y(Kn),Wn=y(at);{var Xn=xn=>{var An=Hm(),st=y(An),rn=y(st),vn=ee(rn),et=h(rn,2),gn=ee(et);V(()=>{Q(vn,`S${e(Y)??""}`),Q(gn,`S${e(Y)??""}`)}),S(xn,An)},In=xn=>{var An=zm();vt(An,21,()=>e(me),st=>st.key,(st,rn)=>{var vn=Km();let et;var gn=y(vn),Jn=y(gn),nr=y(Jn);let yt;var fn=h(nr,2),Rn=y(fn),Ln=ee(Rn,!0),lt=h(Rn,2),tr=ee(lt),Ft=h(Jn,2),Vt=y(Ft),Ur=ee(Vt,!0),ya=h(Vt,2),pt=ee(ya,!0),Ar=h(gn,2);V((zr,on,Br)=>{et=te(vn,1,"scope-row svelte-1pme8qr",null,et,{excluded:e(rn).excluded}),ce(gn,"title",e(rn).excluded?`Include ${e(rn).label} in S${e(Y)}`:`Mute ${e(rn).label} in S${e(Y)}`),yt=te(nr,1,"scope-dot svelte-1pme8qr",null,yt,{on:!e(rn).excluded}),Q(Ln,zr),Q(tr,`${on??""} · ${Br??""}`),Q(Ur,e(rn).formatted_val),Q(pt,e(rn).excluded?"MUTED":"ON"),ce(Ar,"aria-label",`Remove ${e(rn).label??""} from S${e(Y)??""}`),ce(Ar,"title",`Remove from S${e(Y)??""}`)},[()=>Mr(e(rn)),()=>Ni(e(rn).section),()=>Rl(e(rn).parameter_id)]),P("click",gn,()=>E.toggleSnapshotKeyExcluded(e(Y),e(rn).key)),P("click",Ar,()=>E.removeSnapshotKey(e(Y),e(rn).key)),S(st,vn)}),S(xn,An)};X(Wn,xn=>{e(me).length===0?xn(Xn):xn(In,-1)})}S(Ze,Kn)},$$slots:{default:!0}}),V(()=>{Q(Mn,`SNAPSHOT S${e(Y)??""}`),Q(_n,`${e(Fe)??""}/${e(tn)??""}`),ce(qn,"title",`Capture or overwrite S${e(Y)??""} with current DT2 values`),ct.disabled=e(tn)===0,ce(ct,"title",`Clear all values in S${e(Y)??""}`),Q(en,`TAP PARAMETER TO ENABLE / MUTE IN S${e(Y)??""} · × TO REMOVE`)}),P("click",ln,()=>f(Y,null)),P("click",qn,()=>bt(e(F))),P("click",ct,()=>sa(e(Y))),S(H,Ue)},_e=H=>{var me=_h(),Fe=yn(me),tn=y(Fe);let Ue;var Hn=y(tn),Nn=y(Hn),Gn=y(Nn),ln=h(y(Gn));{var Tn=zn=>{var en=Jm();S(zn,en)};X(ln,zn=>{e(b)||zn(Tn)})}var Mn=h(Fe,2),B=y(Mn);{let zn=L(()=>{var Se,Ze;return(((Se=e(v))==null?void 0:Se.last_routed_seq)??0)+(((Ze=e(T))==null?void 0:Ze.seq)??0)}),en=L(()=>e(Y)===null);Dm(B,{get mode(){return e(hn)},get values(){return e(dn)},get sourceNorm(){return e(Zn)},get hitSeq(){return e(zn)},get active(){return e(en)}})}var Pn=h(B,2);vt(Pn,23,()=>e(g),zn=>zn.slot,(zn,en,Se)=>{const Ze=L(()=>Hr(e(en))),kn=L(()=>Ye(e(en))),Kn=L(()=>e(en).active_count??e(en).count),at=L(()=>e(en).count),Wn=L(()=>e(kn)&&e(en).slot===e(k)&&e(D)===null),Xn=L(()=>e(kn)&&e(D)===e(en).slot&&e(pe)>0),In=L(()=>e(kn)&&e(ke)===e(en).slot),xn=L(()=>e(ae)===e(en).slot),An=L(()=>e(kn)&&e(D)===e(en).slot?e(pe):0),st=L(()=>e(An)*e(ie)),rn=L(()=>Math.round(e(An)*100)),vn=L(()=>e(Se)===e(g).length-1);var et=ah(),gn=y(et);{var Jn=un=>{var Fn=Qm(),it=h(y(Fn),2);{var $r=Aa=>{var xs=bc(),A=ee(xs,!0);V(()=>Q(A,e(at))),S(Aa,xs)};X(it,Aa=>{e(Ze)&&Aa($r)})}V(()=>ce(Fn,"title",e(Ze)?`Last Sync (${e(at)} params)`:"Last Sync empty — tap SYNC")),S(un,Fn)},nr=un=>{var Fn=eh();let it;var $r=y(Fn);{var Aa=Ve=>{var mt=Zm();let Cn;V(()=>Cn=Qa(mt,"",Cn,{width:`${e(Ie)*100}%`})),S(Ve,mt)};X($r,Ve=>{e(xn)&&e(Ie)>0&&Ve(Aa)})}var xs=h($r,2),A=y(xs),U=ee(A,!0),G=h(A,2);{var $e=Ve=>{var mt=bc(),Cn=ee(mt,!0);V(()=>Q(Cn,e(Kn)<e(at)?`${e(Kn)}/${e(at)}`:e(at))),S(Ve,mt)};X(G,Ve=>{e(Ze)&&Ve($e)})}V(()=>{it=te(Fn,1,`snap-mgmt-btn slot-mgmt-${e(Se)??""}`,"svelte-1pme8qr",it,{filled:e(Ze),holding:e(xn)&&e(Ie)>0}),ce(Fn,"title",e(Ze)?`Hold: overwrite/clear ${e(en).label} • 2×tap: inspect (${e(Kn)}/${e(at)})`:`Hold: save ${e(en).label} • 2×tap: inspect`),Q(U,e(Ze)?"EDIT":"SAVE")}),P("pointerdown",Fn,Ve=>J(Ve,e(en))),P("pointermove",Fn,Ve=>Ee(Ve,e(en))),P("pointerup",Fn,Ve=>ft(Ve,e(en),!1)),kt("pointercancel",Fn,Ve=>ft(Ve,e(en),!0)),kt("lostpointercapture",Fn,Ve=>ft(Ve,e(en),!0)),P("keydown",Fn,Ve=>{(Ve.key==="Enter"||Ve.key===" ")&&(Ve.preventDefault(),E.selectSnapSlot(e(en).slot),f(Y,e(en).slot,!0))}),P("contextmenu",Fn,Ve=>Ve.preventDefault()),S(un,Fn)};X(gn,un=>{e(en).slot===0?un(Jn):un(nr,-1)})}var yt=h(gn,2),fn=y(yt),Rn=y(fn);{var Ln=un=>{var Fn=nh(),it=ee(Fn,!0);V(()=>Q(it,e(en).label)),S(un,Fn)};X(Rn,un=>{(e(Xn)||e(In))&&un(Ln)})}var lt=h(fn,2);let tr,Ft;var Vt=h(y(lt),2);let Ur,ya;var pt=h(lt,2);let Ar,zr;var on=y(pt),Br=y(on),Zr=ee(Br,!0),Ga=h(Br,2);let Da;var es=h(on,2);{var ws=un=>{var Fn=th();S(un,Fn)};X(es,un=>{e(kn)&&un(ws)})}var Ks=h(pt,2);{var nt=un=>{var Fn=rh();let it,$r;var Aa=ee(Fn);V(()=>{it=te(Fn,1,"morph-pct-badge tabular svelte-1pme8qr",null,it,{"side-left":e(vn),"no-anim":e(In),dragging:e(In)}),$r=Qa(Fn,"",$r,{transform:`translateY(${e(st)??""}px)`}),Q(Aa,`${e(rn)??""}%`)}),S(un,Fn)};X(Ks,un=>{(e(Xn)||e(In))&&un(nt)})}V(()=>{te(fn,1,`snap-dock slot-dock-${e(Se)??""}`,"svelte-1pme8qr"),tr=te(lt,1,"snap-track svelte-1pme8qr",null,tr,{"is-filled":e(kn),"is-active":e(Xn)||e(In)}),Ft=Qa(lt,"",Ft,{height:`${e(ie)??""}px`}),Ur=te(Vt,1,"snap-ribbon svelte-1pme8qr",null,Ur,{"no-anim":e(In)}),ya=Qa(Vt,"",ya,{height:`${e(st)??""}px`}),Ar=te(pt,1,`snap-fader-btn slot-step-${e(Se)??""}`,"svelte-1pme8qr",Ar,{filled:e(kn),selected:e(Wn),pulled:e(Xn),dragging:e(In),"no-anim":e(In)}),pt.disabled=!e(kn),ce(pt,"title",e(en).slot===0?e(kn)?"Double-tap: load Last Sync • Drag down: morph":"Last Sync empty — run SYNC first":e(kn)?`Double-tap: load ${e(en).label} • Drag down: morph`:`${e(en).label} empty — hold top button to save`),zr=Qa(pt,"",zr,{transform:`translateY(${e(st)??""}px)`}),Q(Zr,e(en).label),Da=te(Ga,1,"slot-dot svelte-1pme8qr",null,Da,{on:e(kn)})}),P("pointerdown",pt,un=>Yt(un,e(en))),P("pointermove",pt,un=>dr(un,e(en))),P("pointerup",pt,un=>Lt(un,e(en),!1)),kt("pointercancel",pt,un=>Lt(un,e(en),!0)),kt("lostpointercapture",pt,un=>Lt(un,e(en),!0)),P("contextmenu",pt,un=>un.preventDefault()),S(zn,et)});var _n=h(Pn,2),qn=y(_n);{var ct=zn=>{var en=lh(),Se=y(en);js(Se,()=>e(T).seq,Ze=>{var kn=sh(),Kn=h(y(kn),2),at=ee(Kn,!0),Wn=h(Kn,2),Xn=y(Wn),In=h(Xn);{var xn=An=>{var st=po();st.nodeValue=" · SAFE",S(An,st)};X(In,An=>{e(b)||An(xn)})}V(()=>{Q(at,e(T).label),Q(Xn,`${e(T).count??""}
                  ${e(T).count===1?"PARAM":"PARAMS"}`)}),Vr(1,kn,()=>xu,()=>({y:28,duration:280,opacity:0,easing:qd})),Vr(2,kn,()=>xu,()=>({y:-28,duration:260,opacity:0,easing:bp})),S(Ze,kn)}),S(zn,en)},Ct=zn=>{var en=dh();vt(en,23,()=>e(j),Se=>Se.mapping_id,(Se,Ze,kn)=>{const Kn=L(()=>e(kn)===0&&e(Ze).last_hit_ms>0),at=L(()=>gt(e(Ze).source_norm,!1)),Wn=L(()=>e(Ze).targets&&e(Ze).targets.length>0?e(Ze).targets:[{track:e(Ze).track??"",parameter_id:e(Ze).param_id??"",section:e(Ze).section??"",norm:e(Ze).norm,formatted_val:e(Ze).formatted_val,bipolar:e(Ze).bipolar,waiting_pickup:e(Ze).waiting_pickup,anchor_norm:e(Ze).anchor_norm}]);var Xn=ch();let In;var xn=y(Xn),An=y(xn),st=ee(An,!0),rn=h(An,4),vn=y(rn);{let Ln=L(()=>St(e(Ze)));$m(vn,{get text(){return e(Ln)}})}var et=h(rn,2),gn=ee(et,!0),Jn=h(xn,2),nr=y(Jn),yt=y(nr);let fn;var Rn=h(nr,2);vt(Rn,17,()=>e(Wn),ur,(Ln,lt)=>{const tr=L(()=>gt(e(lt).norm,e(lt).bipolar));var Ft=uh();let Vt;var Ur=y(Ft);{var ya=Zr=>{var Ga=oh();S(Zr,Ga)};X(Ur,Zr=>{e(lt).bipolar&&Zr(ya)})}var pt=h(Ur,2);let Ar,zr;var on=h(pt,2);{var Br=Zr=>{var Ga=ih();let Da;V(es=>Da=Qa(Ga,"",Da,{left:es}),[()=>`${Math.max(0,Math.min(100,e(lt).anchor_norm*100))}%`]),S(Zr,Ga)};X(on,Zr=>{e(lt).waiting_pickup&&e(lt).anchor_norm!==null&&Zr(Br)})}V(()=>{Vt=te(Ft,1,"mru-bar-track is-dst svelte-1pme8qr",null,Vt,{"is-pickup":e(lt).waiting_pickup}),Ar=te(pt,1,"mru-bar-fill is-dst svelte-1pme8qr",null,Ar,{"is-pickup":e(lt).waiting_pickup}),zr=Qa(pt,"",zr,{left:`${e(tr).left??""}%`,width:`${e(tr).width??""}%`})}),S(Ln,Ft)}),V(Ln=>{In=te(Xn,1,"mru-row svelte-1pme8qr",null,In,{"is-latest":e(Kn),"is-idle":e(Ze).last_hit_ms===0}),Q(st,Ln),Q(gn,e(Ze).formatted_val),fn=Qa(yt,"",fn,{left:`${e(at).left??""}%`,width:`${e(at).width??""}%`})},[()=>yr(e(Ze))]),S(Se,Xn)}),S(zn,en)};X(qn,zn=>{e(Te)&&e(T)?zn(ct):e(j).length>0&&zn(Ct,1)})}gl(Mn,zn=>f(fe,zn),()=>e(fe)),V(()=>Ue=te(tn,1,"subnav-primary svelte-1pme8qr",null,Ue,{"is-safe-mode":!e(b)})),S(H,me)};X(Jr,H=>{e(Y)!==null&&e(F)?H(Qr):H(_e,-1)})}S(a,Kr),ba()}Za(["click","pointerdown","pointermove","pointerup","keydown","contextmenu"]);var yc=O("<span> </span>"),mh=O('<span class="digit-slot svelte-8ae3s2"><!></span>'),hh=O('<div role="button"><div class="stepper-inner svelte-8ae3s2"><button type="button" class="step-btn step-dec svelte-8ae3s2">−</button> <div class="stepper-center svelte-8ae3s2"><span aria-hidden="true">▴</span> <div class="value-stack svelte-8ae3s2"><span><!> <!></span> <span class="stepper-label truncate svelte-8ae3s2"> </span></div> <span aria-hidden="true">▾</span></div> <button type="button" class="step-btn step-inc svelte-8ae3s2">+</button></div></div>');function pa(a,n){ga(n,!0);let r=Rt(n,"step",3,1),l=Rt(n,"digits",19,()=>Math.max(3,String(Math.max(Math.abs(n.min),Math.abs(n.max))).length)),o=Rt(n,"disabled",3,!1),d=Rt(n,"guidedParam",3,null),p=Rt(n,"formatValue",3,void 0);const v=L(()=>n.min<0),g=L(()=>Math.max(n.min,Math.min(n.max,Math.round(n.value)))),k=L(()=>e(v)?e(g)<0?"−":e(g)>0?"+":" ":""),b=L(()=>String(Math.abs(e(g))).padStart(l(),"0"));let T=de("none"),q=de(Ir([])),j=Number.NaN,K="";cr(()=>{const ve=e(b),Te=e(g);if(K===""||K.length!==ve.length){f(q,Array.from({length:ve.length},()=>0),!0),f(T,"none"),K=ve,j=Te;return}if(ve!==K){f(T,Te>=j?"up":"down",!0);const hn=e(q).slice();for(let dn=0;dn<ve.length;dn++)ve[dn]!==K[dn]&&(hn[dn]=(hn[dn]??0)+1);f(q,hn,!0),K=ve,j=Te}});const Y=L(()=>{const ve=e(b).split("");let Te=!1;return ve.map((hn,dn)=>{const Zn=dn===ve.length-1;return hn!=="0"&&(Te=!0),{ch:hn,isLeadingZero:!Te&&!Zn&&hn==="0",key:e(q)[dn]??0}})});function F(ve){const Te=Math.max(n.min,Math.min(n.max,Math.round(ve)));Te!==e(g)&&n.onchange(Te)}let fe=null,ie=null;function D(){fe&&(clearTimeout(fe),fe=null),ie&&(clearInterval(ie),ie=null)}function pe(ve,Te){o()||(Te.preventDefault(),Te.stopPropagation(),F(e(g)+ve*r()),D(),fe=setTimeout(()=>{ie=setInterval(()=>{F(e(g)+ve*r())},65)},320))}let ke=!1,ae=de(!1),Ie=de(null),$=!1,He=0,he=0,le=0,De=-1;function we(){o()||E.openNumpad({title:n.label,value:e(g),min:n.min,max:n.max,digits:l(),guidedParam:d(),formatValue:p(),onConfirm:ve=>F(ve)})}const be=L(()=>{const ve=Math.max(1,(n.max-n.min)/Math.max(1,r()));return ve<=20?14:ve<=160?5.5:1.5});function Ke(ve){var Te;o()||(Te=ve.target)!=null&&Te.closest("button")||(ke=!0,f(ae,!1),$=!1,f(Ie,null),He=ve.clientX,he=ve.clientY,le=e(g),De=ve.pointerId,ve.currentTarget.setPointerCapture(ve.pointerId))}function qe(ve){if(!ke||ve.pointerId!==De)return;const Te=ve.clientX-He,hn=he-ve.clientY,dn=Math.abs(hn)>=Math.abs(Te)?hn:Te;if(!e(ae)&&Math.hypot(Te,hn)>=6&&(f(ae,!0),$=!0),!e(ae))return;const xt=(n.max-n.min)/Math.max(1,r())>500&&Math.abs(dn)>80?3:1,yr=Math.trunc(dn/e(be)*xt),St=Math.max(n.min,Math.min(n.max,le+yr*r()));St!==e(g)&&(f(Ie,St>e(g)?"up":"down",!0),F(St))}function Oe(ve){var dn;if(!ke||ve.pointerId!==De)return;const Te=ve.currentTarget;(dn=Te.hasPointerCapture)!=null&&dn.call(Te,ve.pointerId)&&Te.releasePointerCapture(ve.pointerId);const hn=e(ae);ke=!1,f(ae,!1),f(Ie,null),De=-1,hn&&Te.blur()}function We(ve){var Te;if(!o()&&!((Te=ve.target)!=null&&Te.closest("button"))){if($){$=!1;return}we()}}function sn(ve){var hn;const Te=ve.currentTarget;De>=0&&((hn=Te.hasPointerCapture)!=null&&hn.call(Te,De))&&Te.releasePointerCapture(De),ke=!1,f(ae,!1),f(Ie,null),De=-1,Te.blur()}Hs(()=>{D()});var Ge=hh();let cn;var Ae=y(Ge),Je=y(Ae),Z=h(Je,2),i=y(Z);let c;var R=h(i,2),N=y(R);let ne;var Re=y(N);{var Ne=ve=>{var Te=yc();let hn;var dn=ee(Te,!0);V(()=>{hn=te(Te,1,"sign-char svelte-8ae3s2",null,hn,{dim:e(g)===0}),Q(dn,e(k))}),S(ve,Te)};X(Re,ve=>{e(v)&&ve(Ne)})}var Le=h(Re,2);vt(Le,17,()=>e(Y),ur,(ve,Te)=>{var hn=mh(),dn=y(hn);js(dn,()=>e(Te).key,Zn=>{var xt=yc();let yr;var St=ee(xt,!0);V(()=>{yr=te(xt,1,"digit-char svelte-8ae3s2",null,yr,{dim:e(Te).isLeadingZero,"roll-up":e(T)==="up"&&e(Te).key>0,"roll-down":e(T)==="down"&&e(Te).key>0}),Q(St,e(Te).ch)}),S(Zn,xt)}),S(ve,hn)});var oe=h(N,2),ge=ee(oe,!0),Be=h(R,2);let ye;var z=h(Z,2);V(()=>{cn=te(Ge,1,"stepper-card svelte-8ae3s2",null,cn,{scrubbing:e(ae),disabled:o()}),ce(Ge,"tabindex",o()?-1:0),ce(Ge,"aria-disabled",o()),ce(Ge,"aria-label",o()?`${n.label}: disabled`:`${n.label}: ${e(b)}. Tap for keypad or drag to adjust.`),ce(Ge,"title",o()?`${n.label} unavailable for current type`:"Tap for keypad • Drag up/down or left/right to adjust"),Je.disabled=o()||e(g)<=n.min,ce(Je,"aria-label",`Decrease ${n.label??""}`),c=te(i,1,"vert-arrow svelte-8ae3s2",null,c,{lit:e(ae)&&e(Ie)==="up"}),ne=te(N,1,"odometer tabular svelte-8ae3s2",null,ne,{"compact-digits":l()>=4||e(v)}),Q(ge,n.label),ye=te(Be,1,"vert-arrow svelte-8ae3s2",null,ye,{lit:e(ae)&&e(Ie)==="down"}),z.disabled=o()||e(g)>=n.max,ce(z,"aria-label",`Increase ${n.label??""}`)}),P("pointerdown",Ge,Ke),P("pointermove",Ge,qe),P("pointerup",Ge,Oe),kt("pointercancel",Ge,sn),kt("lostpointercapture",Ge,sn),P("click",Ge,We),P("contextmenu",Ge,ve=>ve.preventDefault()),P("keydown",Ge,ve=>{o()||(ve.key==="Enter"||ve.key===" "?(ve.preventDefault(),we()):ve.key==="ArrowUp"||ve.key==="ArrowRight"?(ve.preventDefault(),F(e(g)+r())):(ve.key==="ArrowDown"||ve.key==="ArrowLeft")&&(ve.preventDefault(),F(e(g)-r())))}),P("pointerdown",Je,ve=>pe(-1,ve)),P("pointerup",Je,D),kt("pointerleave",Je,D),kt("pointercancel",Je,D),P("contextmenu",Je,ve=>ve.preventDefault()),P("pointerdown",z,ve=>pe(1,ve)),P("pointerup",z,D),kt("pointerleave",z,D),kt("pointercancel",z,D),P("contextmenu",z,ve=>ve.preventDefault()),S(a,Ge),ba()}Za(["pointerdown","pointermove","pointerup","click","contextmenu","keydown"]);var vh=O("<span> </span>"),gh=O('<div role="button"><div class="option-inner svelte-1aubavm"><span aria-hidden="true">▴</span> <div class="value-stack svelte-1aubavm"><span class="code-slot svelte-1aubavm"><!></span> <span class="option-label truncate svelte-1aubavm"> </span></div> <span aria-hidden="true">▾</span></div></div>');function or(a,n){ga(n,!0);let r=Rt(n,"disabled",3,!1);const l=L(()=>{const Ae=n.options.findIndex(Je=>Je.value===n.value);return Ae>=0?Ae:0}),o=L(()=>n.options[e(l)]??n.options[0]??null),d=L(()=>{var Ae;return((Ae=e(o))==null?void 0:Ae.code)??"----"});let p=de("none"),v=de(0),g=-1,k="";cr(()=>{const Ae=e(l),Je=e(d);if(k===""){g=Ae,k=Je,f(p,"none");return}Je!==k&&(f(p,Ae>=g?"up":"down",!0),f(v,e(v)+1),g=Ae,k=Je)});function b(Ae){if(r()||n.options.length===0)return;const Je=Math.max(0,Math.min(n.options.length-1,Ae)),Z=n.options[Je];Z&&Z.value!==n.value&&n.onchange(Z.value)}function T(){r()||n.options.length===0||E.openSelect({title:n.label,value:n.value,options:n.options,onSelect:Ae=>{Ae!==n.value&&n.onchange(Ae)}})}let q=!1,j=de(!1),K=de(null),Y=!1,F=0,fe=0,ie=0,D=-1;const pe=22;function ke(Ae){r()||(q=!0,f(j,!1),Y=!1,f(K,null),F=Ae.clientX,fe=Ae.clientY,ie=e(l),D=Ae.pointerId,Ae.currentTarget.setPointerCapture(Ae.pointerId))}function ae(Ae){if(!q||Ae.pointerId!==D)return;const Je=Ae.clientX-F,Z=fe-Ae.clientY,i=Math.abs(Z)>=Math.abs(Je)?Z:Je;if(!e(j)&&Math.hypot(Je,Z)>=6&&(f(j,!0),Y=!0),!e(j))return;const c=Math.trunc(i/pe),R=Math.max(0,Math.min(n.options.length-1,ie+c));R!==e(l)&&(f(K,R>e(l)?"up":"down",!0),b(R))}function Ie(Ae){var i;if(!q||Ae.pointerId!==D)return;const Je=Ae.currentTarget;(i=Je.hasPointerCapture)!=null&&i.call(Je,Ae.pointerId)&&Je.releasePointerCapture(Ae.pointerId);const Z=e(j);q=!1,f(j,!1),f(K,null),D=-1,Z&&Je.blur()}function $(){if(!r()){if(Y){Y=!1;return}T()}}function He(Ae){var Z;const Je=Ae.currentTarget;D>=0&&((Z=Je.hasPointerCapture)!=null&&Z.call(Je,D))&&Je.releasePointerCapture(D),q=!1,f(j,!1),f(K,null),D=-1,Je.blur()}var he=gh();let le;var De=y(he),we=y(De);let be;var Ke=h(we,2),qe=y(Ke),Oe=y(qe);js(Oe,()=>e(v),Ae=>{var Je=vh();let Z;var i=ee(Je,!0);V(()=>{Z=te(Je,1,"code-val tabular svelte-1aubavm",null,Z,{"roll-up":e(p)==="up"&&e(v)>0,"roll-down":e(p)==="down"&&e(v)>0}),Q(i,e(d))}),S(Ae,Je)});var We=h(qe,2),sn=ee(We,!0),Ge=h(Ke,2);let cn;V(()=>{var Ae;le=te(he,1,"option-card svelte-1aubavm",null,le,{scrubbing:e(j),disabled:r()}),ce(he,"tabindex",r()?-1:0),ce(he,"aria-disabled",r()),ce(he,"aria-label",r()?`${n.label}: disabled`:`${n.label}: ${((Ae=e(o))==null?void 0:Ae.label)??e(d)}. Tap for list or drag to switch.`),ce(he,"title",r()?`${n.label} unavailable`:"Tap for list • Drag up/down or left/right to switch"),be=te(we,1,"vert-arrow svelte-1aubavm",null,be,{lit:e(j)&&e(K)==="up"}),Q(sn,n.label),cn=te(Ge,1,"vert-arrow svelte-1aubavm",null,cn,{lit:e(j)&&e(K)==="down"})}),P("pointerdown",he,ke),P("pointermove",he,ae),P("pointerup",he,Ie),kt("pointercancel",he,He),kt("lostpointercapture",he,He),P("click",he,$),P("contextmenu",he,Ae=>Ae.preventDefault()),P("keydown",he,Ae=>{r()||(Ae.key==="Enter"||Ae.key===" "?(Ae.preventDefault(),T()):Ae.key==="ArrowUp"||Ae.key==="ArrowRight"?(Ae.preventDefault(),b(e(l)+1)):(Ae.key==="ArrowDown"||Ae.key==="ArrowLeft")&&(Ae.preventDefault(),b(e(l)-1)))}),S(a,he),ba()}Za(["pointerdown","pointermove","pointerup","click","contextmenu","keydown"]);var bh=ti('<line stroke="#4a4a4a" stroke-width="1"></line>'),yh=O('<div aria-label="Transfer curve preview"><svg class="curve-circle-svg svelte-152zii0"><line stroke="#262626" stroke-dasharray="2 3"></line><line stroke="#262626" stroke-dasharray="2 3"></line><!><path fill="none" stroke-width="2.4" stroke-linecap="round"></path><circle r="2.6"></circle><circle r="2.8"></circle></svg></div>'),kh=ti('<line stroke="#444444" stroke-width="1"></line>'),wh=ti('<line stroke="#92e1e6" stroke-opacity="0.35" stroke-width="1"></line><circle r="3.5" fill="#92e1e6"></circle>',1),xh=O('<span class="inv svelte-152zii0">INV</span>'),Sh=O('<span class="rel svelte-152zii0">REL Δ</span>'),Th=O('<div class="curve-box svelte-152zii0"><svg class="curve-svg svelte-152zii0" aria-label="Transfer curve preview"><rect fill="#080808" stroke="#262626" stroke-width="1"></rect><line stroke="#1c1c1c" stroke-dasharray="2 3"></line><line stroke="#1c1c1c" stroke-dasharray="2 3"></line><!><circle r="2.8"></circle><circle r="2.8"></circle><path fill="none" stroke-width="2" stroke-linecap="round"></path><!></svg> <div class="curve-meta svelte-152zii0"><span> </span> <!> <!></div></div>');function kc(a,n){let r=Rt(n,"domainMin",3,0),l=Rt(n,"domainMax",3,127),o=Rt(n,"curve",3,"linear"),d=Rt(n,"rangeRel",3,!1),p=Rt(n,"liveNorm",3,null),v=Rt(n,"circular",3,!1),g=Rt(n,"dimmed",3,!1);const k=L(()=>v()?80:160),b=L(()=>v()?80:84),T=L(()=>v()?15:10);function q(ke){const ae=Math.max(0,Math.min(1,ke));return o()==="exponential"?ae*ae:o()==="logarithmic"?Math.sqrt(ae):ae}function j(ke){const ae=d()?-(l()-r()):r(),Ie=d()?l()-r():l(),$=Math.max(1,Ie-ae),He=Math.max(0,Math.min(1,(ke-ae)/$));return e(b)-e(T)-He*(e(b)-e(T)*2)}const K=L(()=>{const ae=[];for(let Ie=0;Ie<=32;Ie++){const $=Ie/32,He=q($),he=n.min+(n.max-n.min)*He,le=e(T)+$*(e(k)-e(T)*2),De=j(he);ae.push(`${Ie===0?"M":"L"}${le.toFixed(1)},${De.toFixed(1)}`)}return ae.join(" ")}),Y=L(()=>n.min>n.max),F=L(()=>d()?j(0):null);var fe=Er(),ie=yn(fe);{var D=ke=>{var ae=yh();let Ie;var $=y(ae),He=y($),he=h(He),le=h(he);{var De=qe=>{var Oe=bh();V(()=>{ce(Oe,"x1",e(T)),ce(Oe,"y1",e(F)),ce(Oe,"x2",e(k)-e(T)),ce(Oe,"y2",e(F))}),S(qe,Oe)};X(le,qe=>{e(F)!==null&&qe(De)})}var we=h(le),be=h(we),Ke=h(be);V((qe,Oe)=>{Ie=te(ae,1,"curve-circle svelte-152zii0",null,Ie,{dimmed:g()}),ce($,"viewBox",`0 0 ${e(k)??""} ${e(b)??""}`),ce(He,"x1",e(k)/2),ce(He,"y1",e(T)),ce(He,"x2",e(k)/2),ce(He,"y2",e(b)-e(T)),ce(he,"x1",e(T)),ce(he,"y1",e(b)/2),ce(he,"x2",e(k)-e(T)),ce(he,"y2",e(b)/2),ce(we,"d",e(K)),ce(we,"stroke",e(Y)?"#fbe601":"var(--section-accent)"),ce(be,"cx",e(T)),ce(be,"cy",qe),ce(be,"fill",e(Y)?"#fbe601":"#8a8a8a"),ce(Ke,"cx",e(k)-e(T)),ce(Ke,"cy",Oe),ce(Ke,"fill",e(Y)?"#fbe601":"#ffffff")},[()=>j(n.min),()=>j(n.max)]),S(ke,ae)},pe=ke=>{var ae=Th(),Ie=y(ae),$=y(Ie),He=h($),he=h(He),le=h(he);{var De=i=>{var c=kh();V(()=>{ce(c,"x1",e(T)),ce(c,"y1",e(F)),ce(c,"x2",e(k)-e(T)),ce(c,"y2",e(F))}),S(i,c)};X(le,i=>{e(F)!==null&&i(De)})}var we=h(le),be=h(we),Ke=h(be),qe=h(Ke);{var Oe=i=>{const c=L(()=>e(b)-e(T)-Math.max(0,Math.min(1,p()))*(e(b)-e(T)*2));var R=wh(),N=yn(R),ne=h(N);V(()=>{ce(N,"x1",e(T)),ce(N,"y1",e(c)),ce(N,"x2",e(k)-e(T)),ce(N,"y2",e(c)),ce(ne,"cx",e(k)-e(T)),ce(ne,"cy",e(c))}),S(i,R)};X(qe,i=>{p()!==null&&i(Oe)})}var We=h(Ie,2),sn=y(We),Ge=ee(sn,!0),cn=h(sn,2);{var Ae=i=>{var c=xh();S(i,c)};X(cn,i=>{e(Y)&&i(Ae)})}var Je=h(cn,2);{var Z=i=>{var c=Sh();S(i,c)};X(Je,i=>{d()&&i(Z)})}V((i,c)=>{ce(Ie,"viewBox",`0 0 ${e(k)??""} ${e(b)??""}`),ce($,"x",e(T)),ce($,"y",e(T)),ce($,"width",e(k)-e(T)*2),ce($,"height",e(b)-e(T)*2),ce(He,"x1",e(k)/2),ce(He,"y1",e(T)),ce(He,"x2",e(k)/2),ce(He,"y2",e(b)-e(T)),ce(he,"x1",e(T)),ce(he,"y1",e(b)/2),ce(he,"x2",e(k)-e(T)),ce(he,"y2",e(b)/2),ce(we,"cx",e(T)),ce(we,"cy",i),ce(we,"fill",e(Y)?"#fbe601":"#8a8a8a"),ce(be,"cx",e(k)-e(T)),ce(be,"cy",c),ce(be,"fill",e(Y)?"#fbe601":"#ffffff"),ce(Ke,"d",e(K)),ce(Ke,"stroke",e(Y)?"#fbe601":"#ffffff"),Q(Ge,o()==="exponential"?"EXP":o()==="logarithmic"?"LOG":"LIN")},[()=>j(n.min),()=>j(n.max)]),S(ke,ae)};X(ie,ke=>{v()?ke(D):ke(pe,-1)})}S(a,fe)}var Eh=O('<div class="ortho-sub svelte-1hcvd3r"> </div>'),Mh=O('<span class="placeholder svelte-1hcvd3r"> </span><span class="caret svelte-1hcvd3r"></span>',1),Ah=O('<span class="typed svelte-1hcvd3r"> </span><span class="caret svelte-1hcvd3r"></span>',1),Rh=O('<button type="button" class="compact ghost clr-btn svelte-1hcvd3r">CLR</button>'),Lh=O('<button type="button" class="key key-bksp svelte-1hcvd3r" aria-label="Backspace">⌫</button>'),Ch=O('<button type="button"> </button>'),Oh=O('<div class="ortho-wrap svelte-1hcvd3r"><div class="ortho-inner svelte-1hcvd3r"><div class="ortho-head svelte-1hcvd3r"><div><div class="ortho-title svelte-1hcvd3r"> </div> <!></div> <span class="ortho-count tabular svelte-1hcvd3r"> </span></div> <div class="display-box svelte-1hcvd3r" aria-live="polite"><div class="display-text svelte-1hcvd3r"><!></div> <!></div> <div class="ortho-grid svelte-1hcvd3r" role="group" aria-label="On-screen ortholinear keyboard"><!> <button type="button" class="key key-cancel svelte-1hcvd3r">CANCEL</button> <button type="button" class="key key-space svelte-1hcvd3r">SPACE</button> <button type="button" class="key key-ok svelte-1hcvd3r"> </button></div></div></div>');function ju(a,n){ga(n,!0);let r=Rt(n,"subtitle",3,""),l=Rt(n,"initialValue",3,""),o=Rt(n,"placeholder",3,"TYPE NAME..."),d=Rt(n,"allowEmpty",3,!1),p=Rt(n,"maxLength",3,32),v=Rt(n,"confirmLabel",3,"OK"),g=de("");cr(()=>{f(g,l().toUpperCase().slice(0,p()),!0)});const k=[["1","2","3","4","5","6","7","8","9","0"],["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L","-"],["Z","X","C","V","B","N","M","+","_","BKSP"]],b=/^[A-Z0-9 +_-]$/;let T=null,q=null;function j(ae){e(g).length>=p()||f(g,e(g)+ae)}function K(){e(g).length!==0&&f(g,e(g).slice(0,-1),!0)}function Y(){f(g,"")}function F(){T&&(clearTimeout(T),T=null),q&&(clearInterval(q),q=null)}function fe(ae){ae.preventDefault(),K(),F(),T=setTimeout(()=>{q=setInterval(K,70)},340)}const ie=L(()=>e(g).trim().toUpperCase()),D=L(()=>d()||e(ie).length>0);function pe(){e(D)&&n.onConfirm(e(ie))}function ke(ae){if(ae.metaKey||ae.ctrlKey||ae.altKey)return;if(ae.key==="Escape"){ae.preventDefault(),ae.stopPropagation(),n.onCancel();return}if(ae.key==="Enter"){ae.preventDefault(),ae.stopPropagation(),pe();return}if(ae.key==="Backspace"){ae.preventDefault(),ae.stopPropagation(),K();return}const Ie=ae.key.toUpperCase();Ie.length===1&&b.test(Ie)&&(ae.preventDefault(),ae.stopPropagation(),j(Ie))}Vs(()=>{window.addEventListener("keydown",ke,!0)}),Hs(()=>{F(),window.removeEventListener("keydown",ke,!0)}),bs(a,{class:"ortho-scroll",children:(ae,Ie)=>{var $=Oh(),He=y($),he=y(He),le=y(he),De=y(le),we=ee(De,!0),be=h(De,2);{var Ke=Ne=>{var Le=Eh(),oe=ee(Le,!0);V(()=>Q(oe,r())),S(Ne,Le)};X(be,Ne=>{r()&&Ne(Ke)})}var qe=h(le,2),Oe=ee(qe),We=h(he,2),sn=y(We),Ge=y(sn);{var cn=Ne=>{var Le=Mh(),oe=yn(Le),ge=ee(oe,!0);V(()=>Q(ge,o())),S(Ne,Le)},Ae=Ne=>{var Le=Ah(),oe=yn(Le),ge=ee(oe,!0);V(()=>Q(ge,e(g))),S(Ne,Le)};X(Ge,Ne=>{e(g).length===0?Ne(cn):Ne(Ae,-1)})}var Je=h(sn,2);{var Z=Ne=>{var Le=Rh();P("click",Le,Y),S(Ne,Le)};X(Je,Ne=>{e(g).length>0&&Ne(Z)})}var i=h(We,2),c=y(i);vt(c,17,()=>k,ur,(Ne,Le)=>{var oe=Er(),ge=yn(oe);vt(ge,17,()=>e(Le),ur,(Be,ye)=>{var z=Er(),ve=yn(z);{var Te=dn=>{var Zn=Lh();P("pointerdown",Zn,fe),P("pointerup",Zn,F),kt("pointerleave",Zn,F),kt("pointercancel",Zn,F),S(dn,Zn)},hn=dn=>{var Zn=Ch();let xt;var yr=ee(Zn,!0);V(()=>{xt=te(Zn,1,"key svelte-1hcvd3r",null,xt,{"key-sym":e(ye)==="-"||e(ye)==="+"||e(ye)==="_"}),Q(yr,e(ye))}),P("pointerdown",Zn,St=>{St.preventDefault(),j(e(ye))}),S(dn,Zn)};X(ve,dn=>{e(ye)==="BKSP"?dn(Te):dn(hn,-1)})}S(Be,z)}),S(Ne,oe)});var R=h(c,2),N=h(R,2),ne=h(N,2),Re=ee(ne,!0);V(()=>{Q(we,n.title),Q(Oe,`${e(g).length??""}/${p()??""}`),ne.disabled=!e(D),Q(Re,v())}),P("click",R,function(...Ne){var Le;(Le=n.onCancel)==null||Le.apply(this,Ne)}),P("pointerdown",N,Ne=>{Ne.preventDefault(),j(" ")}),P("click",ne,pe),S(ae,$)},$$slots:{default:!0}}),ba()}Za(["click","pointerdown","pointerup"]);var Nh=O('<span class="hdr-flt-badge tabular svelte-1l0tawc"> </span>'),Ph=O('<span class="subnav-title truncate svelte-1l0tawc">CONTROL MAPPINGS</span> <span class="hdr-hold-cue svelte-1l0tawc"><!> <span aria-hidden="true">▾</span></span>',1),Ih=O('<span class="rec-dot svelte-1l0tawc" aria-hidden="true"></span>STOP',1),Fh=O('<div class="bulk-watch-bar svelte-1l0tawc" role="status" aria-live="polite"><div class="bulk-watch-info svelte-1l0tawc"><span class="rec-dot amber svelte-1l0tawc" aria-hidden="true"></span> <span class="bulk-watch-text truncate svelte-1l0tawc"><!></span></div> <div class="bulk-watch-meta tabular svelte-1l0tawc"><span class="bulk-watch-count svelte-1l0tawc"> </span></div></div>'),Dh=O('<span class="filter-label svelte-1l0tawc">FILTER LIST</span>'),qh=O('<button type="button" class="active-chip svelte-1l0tawc"><span class="svelte-1l0tawc"> </span><span class="chip-x svelte-1l0tawc">×</span></button>'),Uh=O('<button type="button" class="filter-act-btn fstep-2 svelte-1l0tawc">CLEAR</button>'),Bh=O('<div class="filter-inline svelte-1l0tawc"><div class="filter-chips-wrap svelte-1l0tawc"><!></div> <div class="filter-actions svelte-1l0tawc"><button type="button" class="filter-act-btn fstep-1 svelte-1l0tawc">+ ADD</button> <!></div></div>'),ql=O('<button type="button"> </button>'),$h=O('<span class="filter-empty svelte-1l0tawc">NO CC MAPPINGS YET</span>'),jh=O('<span class="filter-empty svelte-1l0tawc">NO NOTE MAPPINGS YET</span>'),Yh=O('<div class="picker-values svelte-1l0tawc"><!></div>'),Gh=O('<div class="picker-cats svelte-1l0tawc"><!> <button type="button" class="cat-done svelte-1l0tawc" title="Close filter picker">DONE</button></div> <!>',1),Vh=O('<div class="subnav-left svelte-1l0tawc"><button type="button" class="subnav-btn subnav-back-always svelte-1l0tawc" aria-label="Exit select mode">←</button> <span class="subnav-title subnav-title-pad truncate svelte-1l0tawc"> </span></div> <div class="subnav-actions svelte-1l0tawc"><button type="button" class="subnav-btn step-1 svelte-1l0tawc" title="Select or deselect all mappings matching current filter"> </button> <button type="button" class="subnav-btn step-2 svelte-1l0tawc"> </button> <button type="button" class="subnav-btn svc-danger svelte-1l0tawc">DEL</button></div>',1),Hh=O('<div class="subnav-left svelte-1l0tawc"><span class="batch-label svelte-1l0tawc">EDIT LIST</span></div> <div class="subnav-actions svelte-1l0tawc"><button type="button" class="subnav-btn select-trigger svelte-1l0tawc" title="Start batch edit for filtered mappings">START</button></div>',1),Kh=O('<div class="subnav-drawer svelte-1l0tawc"><div><!></div> <div><!></div></div>'),zh=O('<div class="empty-list svelte-1l0tawc"> </div>'),Xh=O('<button type="button"><span class="led-bar svelte-1l0tawc"></span></button>'),Wh=O('<span class="row-hold-fill svelte-1l0tawc"></span>'),Jh=O("<span> </span>"),wc=O('<span class="dest-code truncate svelte-1l0tawc"> </span>'),Qh=O('<span class="row-draft-badge svelte-1l0tawc">DRAFT</span>'),Zh=O('<div class="row-edit-meta svelte-1l0tawc" aria-hidden="true"><!> <span class="row-edit-arrow svelte-1l0tawc">▸</span></div>'),ev=O('<div class="row-actions svelte-1l0tawc"><button type="button" class="ra-btn ra-clone svelte-1l0tawc">CLONE</button> <button type="button" class="ra-btn ra-del svelte-1l0tawc">DEL</button></div>'),nv=O('<article><div class="map-row-shell svelte-1l0tawc"><!> <div role="button" tabindex="0"><!> <!> <div class="map-src svelte-1l0tawc"><span class="src-code svelte-1l0tawc"> </span> <span class="src-arrow svelte-1l0tawc">→</span></div> <div class="map-dests svelte-1l0tawc"></div> <!></div></div> <!></article>'),tv=O('<article class="map-item draft-row svelte-1l0tawc" data-draft-row="true"><div class="map-row-shell svelte-1l0tawc"><div class="led-bypass-btn draft-led svelte-1l0tawc" aria-hidden="true"><span class="led-bar svelte-1l0tawc"></span></div> <div class="map-row draft-card-row svelte-1l0tawc" role="status" aria-label="New mapping draft"><div class="map-src svelte-1l0tawc"><span class="src-code svelte-1l0tawc"> </span> <span class="src-arrow svelte-1l0tawc">→</span></div> <div class="map-dests svelte-1l0tawc"></div> <div class="row-edit-meta svelte-1l0tawc" aria-hidden="true"><span class="row-draft-badge svelte-1l0tawc">DRAFT</span> <span class="row-edit-arrow svelte-1l0tawc">▸</span></div></div></div></article>'),rv=O('<div class="hud-legend svelte-1l0tawc" aria-hidden="true"> </div> <!> <!>',1),av=O('<div class="list-body svelte-1l0tawc"><!></div>'),sv=O('<div class="empty-detail svelte-1l0tawc"><div class="empty-title svelte-1l0tawc">SELECT OR CREATE A MAPPING</div> <button type="button" class="primary svelte-1l0tawc">+ NEW MAPPING</button></div>'),lv=O('<span class="dirty-star svelte-1l0tawc">*</span>'),ov=O(`<div class="info-strip svelte-1l0tawc">WATCH ONLY — tracks destination parameter(s) for S1..S4
                    snapshots without a MIDI controller input.</div>`),Ul=ti('<svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" class="svelte-1l0tawc"></path></svg>'),xc=O('<span class="learn-main svelte-1l0tawc"> </span> <span class="learn-sub svelte-1l0tawc">ESC</span>',1),iv=O('<span class="learn-main svelte-1l0tawc">LEARN</span> <span class="learn-sub svelte-1l0tawc">VAL</span>',1),uv=O('<div class="collapse-body svelte-1l0tawc"><div class="source-quad svelte-1l0tawc"><!> <!> <!> <!> <button type="button" title="Learn Value Source from MIDI controller"><!></button></div></div>'),cv=O('<span class="learn-main svelte-1l0tawc">LEARN</span> <span class="learn-sub svelte-1l0tawc">GATE</span>',1),dv=O('<div class="collapse-body svelte-1l0tawc"><div class="source-quad svelte-1l0tawc"><!> <!> <!> <!> <button type="button" title="Learn Gate Source from MIDI controller"><!></button></div></div>'),_v=O('<div class="collapse-pair svelte-1l0tawc"><div data-panel="value"><button type="button"><span class="collapse-title svelte-1l0tawc">VALUE</span> <span class="collapse-right svelte-1l0tawc"><span class="collapse-summary tabular truncate svelte-1l0tawc"> </span> <!></span></button> <!></div> <div data-panel="gate"><button type="button"><span class="collapse-title svelte-1l0tawc">GATE</span> <span class="collapse-right svelte-1l0tawc"><span class="collapse-summary tabular truncate svelte-1l0tawc"> </span> <!></span></button> <!></div></div>'),fv=O('<button type="button"><span class="surface-rail-label svelte-1l0tawc">SOURCE</span> <!></button>'),pv=O('<div class="surface-rail svelte-1l0tawc" aria-hidden="true"><span class="surface-rail-label svelte-1l0tawc">SOURCE</span></div>'),mv=O('<span class="dest-center-count tabular svelte-1l0tawc"> </span>'),hv=O('<span><span class="dest-center-val truncate svelte-1l0tawc"> </span> <!></span>'),vv=O('<button type="button" class="dest-strip-act act-del svelte-1l0tawc" title="Remove current target" aria-label="Remove current target">−</button>'),gv=O('<span class="learn-main svelte-1l0tawc">TURN</span> <span class="learn-sub svelte-1l0tawc">ESC</span>',1),bv=O('<span class="learn-main svelte-1l0tawc">LEARN</span> <span class="learn-sub svelte-1l0tawc">DST</span>',1),yv=O('<div class="collapse-body svelte-1l0tawc"><div class="source-quad svelte-1l0tawc"><!> <!> <!> <!> <button type="button" title="Learn DT2 destination parameter"><!></button></div></div>'),gi=O('<div class="shaping-steppers svelte-1l0tawc"><!></div>'),kv=O('<div class="shaping-steppers svelte-1l0tawc"><!></div> <button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">MOMENTARY</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>',1),wv=O('<button type="button" role="switch" aria-label="Range or Delta mode"><span class="curve-bg-layer svelte-1l0tawc" aria-hidden="true"><!></span> <span class="curve-rel-overlay svelte-1l0tawc" aria-hidden="true"><span class="curve-rel-main svelte-1l0tawc"> </span></span></button>'),xv=O('<div class="curve-center-badge svelte-1l0tawc" aria-hidden="true"><!></div>'),Sv=O('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">ON RELEASE: RETURN BACK</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Tv=O('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">INVERT DIRECTION</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Ev=O('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">INVERT TOGGLE</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Mv=O('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">MOMENTARY (RESTORE ON RELEASE)</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>'),Av=O('<button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">CYCLE WRAP</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button> <button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">DIRECTION: DOWN (−)</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button>',1),Rv=O('<div class="source-quad svelte-1l0tawc"><!> <!> <!> <!> <!></div> <!> <!> <!> <!> <!>',1),Lv=O('<div class="collapse-body svelte-1l0tawc"><div class="shaping-stack svelte-1l0tawc"><!></div></div>'),Cv=O('<div class="collapse-pair svelte-1l0tawc"><div data-panel="target"><button type="button"><span class="collapse-title svelte-1l0tawc">DEST</span> <span class="collapse-right svelte-1l0tawc"><span class="collapse-summary tabular truncate svelte-1l0tawc"> </span> <!></span></button> <!></div> <div data-panel="shaping"><button type="button"><span class="collapse-title svelte-1l0tawc"> </span> <span class="collapse-right svelte-1l0tawc"><span class="collapse-summary tabular truncate svelte-1l0tawc"> </span> <!></span></button> <!></div></div>'),Ov=O('<button type="button"><span class="surface-rail-label svelte-1l0tawc">TARGET</span> <!></button>'),Nv=O('<div class="surface-rail svelte-1l0tawc" aria-hidden="true"><span class="surface-rail-label svelte-1l0tawc">TARGET</span></div>'),Pv=O('<div class="detail-body svelte-1l0tawc"><div class="inspector-grid svelte-1l0tawc"><section class="surface-block surface-src svelte-1l0tawc"><div class="surface-stack svelte-1l0tawc"><button type="button" role="switch"><span class="toggle-label svelte-1l0tawc">NO MIDI SOURCE</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1l0tawc"></span></span></button> <!></div> <!></section> <section class="surface-block surface-dest svelte-1l0tawc"><div class="surface-stack svelte-1l0tawc"><div class="dest-carousel svelte-1l0tawc"><button type="button" class="dest-nav-btn svelte-1l0tawc" aria-label="Previous target">◂</button> <button type="button" class="dest-center-btn svelte-1l0tawc" title="Tap for targets list • Swipe left/right to switch"><!></button> <button type="button" class="dest-nav-btn svelte-1l0tawc" aria-label="Next target">▸</button> <!> <button type="button" class="dest-strip-act act-add svelte-1l0tawc" title="Add target" aria-label="Add target">+</button></div> <!></div> <!></section></div></div>'),Iv=O('<header class="subnav svelte-1l0tawc"><div><div class="subnav-left svelte-1l0tawc"><button type="button"> </button> <button type="button" class="name-trigger svelte-1l0tawc" title="Tap to rename mapping"><span class="subnav-title truncate svelte-1l0tawc"> <!></span> <span class="rename-glyph svelte-1l0tawc" aria-hidden="true">RENAME</span></button></div> <div class="subnav-actions svelte-1l0tawc"><button type="button" class="subnav-btn svc-save svelte-1l0tawc">SAVE</button></div></div></header> <!>',1),Fv=O('<div><section class="list-pane svelte-1l0tawc"><header class="subnav svelte-1l0tawc"><div class="subnav-primary svelte-1l0tawc"><div class="subnav-left svelte-1l0tawc"><!></div> <div class="subnav-actions svelte-1l0tawc"><button type="button" title="Follow MIDI: auto-select mapping when moving physical controller">FOLLOW</button> <button type="button"><!></button> <button type="button" class="subnav-btn svc-accent svelte-1l0tawc">+ NEW</button></div></div> <!> <!></header> <!></section> <section class="detail-pane svelte-1l0tawc"><!></section></div>');function Dv(a,n){ga(n,!0);const r=L(()=>E.snapshot),l=L(()=>E.catalog),o=L(()=>{var _;return((_=e(r))==null?void 0:_.mappings)??[]}),d=L(()=>{var _;return(_=e(r))==null?void 0:_.learn});let p=de(Ir([])),v=de(!1),g=de("port"),k=de(!1),b=de(!0);function T(){e(k)?(f(k,!1),f(v,!1),e(ae)&&In()):f(k,!0)}let q=de("list"),j=de(Ir(typeof window<"u"?window.matchMedia("(max-width: 859px)").matches:!0)),K=de(Ir(typeof window<"u"?window.matchMedia("(orientation: landscape)").matches:!1)),Y=de(Ir(typeof window<"u"?window.matchMedia("(min-width: 1024px)").matches:!1));const F=L(()=>e(K)||!e(j));let fe=de(null);Vs(()=>{const _=window.matchMedia("(max-width: 859px)"),w=window.matchMedia("(orientation: landscape)"),C=window.matchMedia("(min-width: 1024px)"),ue=()=>{f(j,_.matches,!0),f(K,w.matches,!0),f(Y,C.matches,!0)};return ue(),_.addEventListener("change",ue),w.addEventListener("change",ue),C.addEventListener("change",ue),E.draftLeaveGuard=()=>e(le)?{title:"DISCARD DRAFT?",message:"You have unsaved edits in the current mapping draft. Discard changes?",onDiscard:()=>{E.stopLearn(),f(le,!1),f(He,!1)}}:null,()=>{_.removeEventListener("change",ue),w.removeEventListener("change",ue),C.removeEventListener("change",ue)}}),cr(()=>{E.hideBottomBar=!e(K)&&(e(j)&&e(q)==="detail"||e(le))}),Hs(()=>{var _;(_=E.snapshot)!=null&&_.learn.active&&E.snapshot.learn.mode==="watch_bulk"&&E.stopLearn(),E.hideBottomBar=!1,E.draftLeaveGuard=null,Br(),on&&(clearTimeout(on),on=null)});const ie=L(()=>{var _;return!!((_=e(d))!=null&&_.active&&e(d).mode==="watch_bulk")});let D=de(0),pe=de(null),ke=new Set;cr(()=>{e(ie)||(ke.clear(),f(D,0),f(pe,null))});let ae=de(!1),Ie=de(Ir([])),$=de(null),He=de(!1),he=de(null),le=de(!1),De=de(0),we=de(0),be=de("none"),Ke=de(0),qe=de(null),Oe=de(null);const We=L(()=>e(Y)?e(qe)==="value"||e(qe)==="gate":e(qe)==="value"),sn=L(()=>e(Y)&&e(qe)==="value"||e(qe)==="gate"),Ge=L(()=>e(Y)?e(qe)==="target"||e(qe)==="shaping":e(qe)==="target");function cn(_){if(e(Y)){if(_==="value"||_==="gate"){f(qe,e(qe)==="value"||e(qe)==="gate"?null:"value",!0);return}if(_==="target"||_==="shaping"){f(qe,e(qe)==="target"||e(qe)==="shaping"?null:"target",!0);return}}f(qe,e(qe)===_?null:_,!0)}cr(()=>{const _=e(qe),w=e(Oe);if(!_||!w)return;const C=setTimeout(()=>{const ue=w.querySelector(`[data-panel="${_}"]`);if(!ue)return;const ze=w.getBoundingClientRect(),t=ue.getBoundingClientRect();if(t.top<ze.top||t.bottom>ze.bottom){const s=w.scrollTop+(t.top-ze.top);w.scrollTo({top:Math.max(0,s),behavior:"smooth"})}},160);return()=>clearTimeout(C)});let Ae=de(!1),Je=null,Z=0;cr(()=>{if(!(!e(r)||!e(b)||e(le))&&e(r).last_routed_seq>Z&&e(r).last_routed_mapping_id!==null){Z=e(r).last_routed_seq;const _=e(o).findIndex(w=>w.id===e(r).last_routed_mapping_id);_>=0&&(E.selectedMappingIdx=_)}});let i="";function c(_){return JSON.stringify({id:_.id,name:_.name,enabled:_.enabled,snap_include:_.snap_include,source:_.source,targets:_.targets})}cr(()=>{const _=E.selectedMappingIdx;if(!(e(le)||e(He)))if(_!==null&&e(o)[_]){const w=e(o)[_],C=c(w),ue=e($)!==null&&e(he)===_&&e($).id===w.id;if(ue&&C===i)return;N(_,ue)}else f($,null),f(he,null),i=""});function R(_){return JSON.parse(JSON.stringify({id:_.id,name:_.name,enabled:_.enabled,snap_include:_.snap_include,source:_.source,targets:_.targets}))}function N(_,w=!1){const C=e(o)[_];if(!C)return;const ue=R(C);i=c(C),f($,ue,!0),f(He,!1),f(he,_,!0),f(le,!1),f(Ae,!1),w?f(we,Math.max(0,Math.min(e(we),Math.max(0,ue.targets.length-1))),!0):(f(De,e(De)+1),Je=null,f(we,0),f(qe,null))}function ne(_){if(!e(He)&&e(he)===_&&e($)!==null){f(q,"detail");return}if(e(le)){E.askConfirm({title:"DISCARD DRAFT?",message:"You have unsaved edits in the current mapping draft. Discard changes?",confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{E.stopLearn(),f(le,!1),f(He,!1),E.selectedMappingIdx=_,N(_),f(q,"detail")}});return}E.stopLearn(),E.selectedMappingIdx=_,N(_),f(q,"detail")}function Re(_="pickup"){return{track:"",parameter_id:"",mode:_,min:0,max:127,range_rel:!1,curve:"linear",invert:!1,mom:!1,enc_scale:1,nudge_step:1,nudge_cycle:!1,attr_beats:8,attr_return:!1}}function Ne(){if(e(le)){E.showToast("Save or Cancel current draft first","warn");return}e(ae)&&In(),E.stopLearn(),Je=null,f($,{id:0,name:"",enabled:!0,snap_include:!0,source:{port:null,port_name:null,type:"cc",enc_fmt:null,channel:1,number:0,gate_type:"none",gate_timeout_ms:0},targets:[Re("pickup")]},!0),f(De,e(De)+1),f(He,!0),f(he,null),f(le,!0),f(Ae,!1),f(we,0),f(qe,null),f(q,"detail")}function Le(){E.stopLearn(),E.selectedMappingIdx=null,f($,null),f(he,null),f(He,!1),f(le,!1),f(Ae,!1),f(qe,null),i="",f(q,"list")}function oe(){const _=e(He);E.stopLearn(),f(le,!1),f(He,!1),f(Ae,!1),E.selectedMappingIdx!==null&&e(o)[E.selectedMappingIdx]?(N(E.selectedMappingIdx),_&&f(q,"list")):(E.selectedMappingIdx=null,f($,null),f(he,null),f(qe,null),i="",f(q,"list")),E.showToast(_?"New mapping cancelled":"Changes reverted","info")}function ge(_){return!_||_.track===""||_.track==="sys"||!_.parameter_id?null:_.track==="fx"?`FX:${_.parameter_id}`:_.track==="auto"?`AUTO:${_.parameter_id}`:_.track==="current"?`CUR:${_.parameter_id}`:`${_.track}:${_.parameter_id}`}function Be(){var C;if(!e($))return;const _=e($).targets.filter(ue=>ue.track!==""&&ue.parameter_id!=="");if(_.length===0){E.showToast("Pick or Learn a Target first","warn");return}const w={...e($),name:(e($).name.trim()||sa(_)).toUpperCase(),targets:_};if(E.stopLearn(),e(He)||e(he)===null){E.addMapping(w),f(He,!1),f(le,!1);const ue=(((C=E.snapshot)==null?void 0:C.mappings.length)??1)-1;f(he,ue),E.selectedMappingIdx=ue,N(ue),E.showToast("Mapping created","ok")}else E.replaceMapping(e(he),w),f(le,!1),N(e(he),!0),E.showToast("Mapping saved","ok")}function ye(_){e($)&&(_(e($)),f(le,!0))}const z=L(()=>{var _,w;return((_=e($))==null?void 0:_.targets[e(we)])??((w=e($))==null?void 0:w.targets[0])??null}),ve=L(()=>{if(!e(l)||!e(z)||e(z).track==="sys")return null;for(const _ of e(l).dt2_sections){const w=_.params.find(C=>C.id===e(z).parameter_id);if(w)return w}return null}),Te=L(()=>!e(l)||!e(z)||e(z).track!=="sys"?null:e(l).meta_actions.find(_=>_.id===e(z).parameter_id)??null),hn=L(()=>{var _,w;return!!(((_=e($))==null?void 0:_.source.type)==="cc"&&((w=e($))!=null&&w.source.enc_fmt))}),dn=L(()=>{var _;return!!((_=e($))!=null&&_.source.gate_type&&e($).source.gate_type!=="none")});function Zn(_){if(_.type==="cc"&&_.enc_fmt){if(_.enc_fmt==="twos-complement"||_.enc_fmt==="relative-1")return"2cm";if(_.enc_fmt==="binary-offset")return"bof";if(_.enc_fmt==="sign-magnitude")return"smg"}return _.type}function xt(_){e($)&&(_&&e($).source.type!=="none"?(Je=JSON.parse(JSON.stringify(e($).source)),E.stopLearn(),ye(w=>{w.source={port:null,port_name:null,type:"none",enc_fmt:null,channel:1,number:0,gate_type:"none",gate_timeout_ms:0},w.snap_include=!0}),(e(qe)==="value"||e(qe)==="gate"||e(qe)==="shaping")&&f(qe,null)):!_&&e($).source.type==="none"&&ye(w=>{Je&&Je.type!=="none"?w.source=JSON.parse(JSON.stringify(Je)):w.source={port:null,port_name:null,type:"cc",enc_fmt:null,channel:1,number:0,gate_type:"none",gate_timeout_ms:0};for(const C of w.targets){if(C.track==="sys"||C.track==="")continue;const ue=St(w.source,C);ue.includes(C.mode)||(C.mode=ue[0])}}))}function yr(_){ye(w=>{_==="2cm"?(w.source.type="cc",w.source.enc_fmt="twos-complement"):_==="bof"?(w.source.type="cc",w.source.enc_fmt="binary-offset"):_==="smg"?(w.source.type="cc",w.source.enc_fmt="sign-magnitude"):(w.source.type=_,w.source.enc_fmt=null);for(const C of w.targets){if(C.track==="sys")continue;const ue=St(w.source,C);ue.includes(C.mode)||(C.mode=ue[0])}})}function St(_,w){var C;if(w.track==="sys"){const ue=(C=e(l))==null?void 0:C.meta_actions.find(ze=>ze.id===w.parameter_id);return(ue==null?void 0:ue.modes)??["trigger"]}return _.type==="none"?["absolute"]:_.type==="cc"&&_.enc_fmt?["absolute","toggle","nudge"]:_.type==="note"?["toggle","set","nudge","glide","absolute"]:["pickup","absolute","scale","glide","toggle","set","nudge"]}function gt(_,w){return _==="absolute"?w.type==="note"?"VEL":w.type==="cc"&&w.enc_fmt?"REL":"ABS":{pickup:"PCK",scale:"SCL",glide:"GLD",toggle:"TOG",set:"SET",nudge:"NDG",trigger:"TRG"}[_]??_.toUpperCase()}function Mr(_){var x,I;if(!_.parameter_id||_.track===void 0||_.track==="")return;const w=e(tn).get(_.parameter_id),C={...Re("absolute"),track:_.track,parameter_id:_.parameter_id,min:(w==null?void 0:w.min)??0,max:(w==null?void 0:w.max)??127},ue=ge(C);if(!ue||ke.has(ue))return;ke.add(ue);const ze=ft(C);if((((x=E.snapshot)==null?void 0:x.mappings)??[]).some(re=>(re.enabled||re.source.type==="none")&&re.targets.some(Ce=>ge(Ce)===ue))){E.showToast(`Already mapped: ${ze}`,"info",1600);return}const u={name:sa([C]).toUpperCase(),enabled:!0,snap_include:!0,source:{port:null,port_name:null,type:"none",enc_fmt:null,channel:1,number:0,gate_type:"none",gate_timeout_ms:0},targets:[C]};if(E.addMapping(u)){f(D,e(D)+1),f(pe,ze,!0),E.showToast(`+ WATCH: ${ze}`,"ok",1800);const re=(((I=E.snapshot)==null?void 0:I.mappings.length)??1)-1;requestAnimationFrame(()=>{var Xe;const Ce=(Xe=e(fe))==null?void 0:Xe.querySelector(`[data-map-index="${re}"]`);Ce==null||Ce.scrollIntoView({block:"nearest",behavior:"smooth"})})}}function Hr(){var _;if(e(ie)){const w=e(D);E.stopLearn(),E.showToast(w>0?`Watch learn stopped (+${w} added)`:"Watch learn stopped",w>0?"ok":"info",2e3);return}if(e(le)){E.showToast("Save or Cancel current draft first","warn");return}e(ae)&&In(),ke.clear(),f(D,0),f(pe,null),E.startLearn("watch_bulk",Mr),(_=e(r))!=null&&_.dt2_connected?E.showToast("WATCH LEARN ON — turn knobs on Digitakt II","info",2600):E.showToast("WATCH LEARN ON — connect Digitakt II & turn knobs","warn",3e3)}function Ye(_){var w;if((w=e(d))!=null&&w.active&&e(d).mode===_){E.stopLearn();return}E.startLearn(_,C=>{if(_==="src"){ye(ze=>{if(ze.source.port=C.port??ze.source.port,ze.source.port_name=C.port_name??ze.source.port_name,ze.source.type=C.type??"cc",ze.source.enc_fmt=C.enc_fmt??null,ze.source.channel=C.channel??1,ze.source.number=C.number??0,C.gate_type){ze.source.gate_type=C.gate_type,ze.source.gate_channel=C.gate_channel??C.channel??1,ze.source.gate_number=C.gate_number??0,f(qe,"gate");for(const t of ze.targets)t.track!=="sys"&&(t.mode="scale")}else if(C.type==="note")for(const t of ze.targets)t.track!=="sys"&&(t.mode="toggle");else if(C.enc_fmt)for(const t of ze.targets)t.track!=="sys"&&(t.mode="absolute")});const ue=C.gate_type?"PAIRED POS+GATE":C.enc_fmt?`SRC: ${C.enc_fmt.toUpperCase()}`:`SRC LEARNED (CH${C.channel} #${C.number})`;E.showToast(ue,"ok")}else _==="gate"?(ye(ue=>{const ze=C.type==="cc"&&C.enc_fmt==="twos-complement"?"2cm":C.type==="cc"&&C.enc_fmt==="binary-offset"?"bof":C.type==="cc"&&C.enc_fmt==="sign-magnitude"?"smg":C.type??"cc";ue.source.gate_type=ze,ue.source.gate_port=C.port??null,ue.source.gate_port_name=C.port_name??null,ue.source.gate_channel=C.channel??1,ue.source.gate_number=C.number??0,f(qe,"gate")}),E.showToast(`GATE LEARNED (CH${C.channel} #${C.number})`,"ok")):_==="dst"&&C.parameter_id&&(ye(ue=>{const ze=ue.targets[e(we)];ze&&(ze.track=C.track??1,ze.parameter_id=C.parameter_id,bt(ze),e(He)&&(ue.name=sa(ue.targets)))}),E.showToast(`DST: ${C.track} ${C.parameter_id}`,"ok"))})}function bt(_){if(!e(l))return;if(_.track==="sys"){const C=e(l).meta_actions.find(ue=>ue.id===_.parameter_id)??e(l).meta_actions[0];C&&(_.parameter_id=C.id,_.mode=C.default_mode,_.meta_arg=C.default_arg,_.meta_arg2=C.default_arg2);return}let w;for(const C of e(l).dt2_sections)if(w=C.params.find(ue=>ue.id===_.parameter_id),w)break;w&&(_.range_rel=!1,_.min=w.min,_.max=w.max)}function sa(_){var t,s;if(!_.length)return"MAPPING";const w=_[0],C=w.track==="sys"?"SYS":w.track==="fx"?"FX":w.track==="auto"?"AUT":w.track==="current"?"CUR":`T${w.track}`,ue=e(tn).get(w.parameter_id),ze=w.track==="sys"?aa(w.parameter_id,(s=(t=e(l))==null?void 0:t.meta_actions.find(u=>u.id===w.parameter_id))==null?void 0:s.short):`${Ls(ue==null?void 0:ue.section)} ${aa(w.parameter_id,ue==null?void 0:ue.short)}`;return _.length>1?`${C} ${ze} +${_.length-1}`:`${C} ${ze}`}function la(){ye(_=>{const w=_.source.type==="note"?"toggle":_.source.type==="cc"&&_.source.enc_fmt?"absolute":"pickup";_.targets.push(Re(w)),f(be,"left"),f(Ke,e(Ke)+1),f(we,_.targets.length-1)})}function J(_){!e($)||e($).targets.length<=1||ye(w=>{w.targets.splice(_,1),f(be,"right"),f(Ke,e(Ke)+1),f(we,Math.max(0,Math.min(e(we),w.targets.length-1)),!0)})}function Ee(_){if(!e($))return;const w=Math.max(0,Math.min(e($).targets.length-1,_));w!==e(we)&&(f(be,w>e(we)?"left":"right",!0),f(Ke,e(Ke)+1),f(we,w,!0))}function ft(_){var t;if(!_.track||!_.parameter_id)return"UNASSIGNED";if(_.track==="sys"){const s=(t=e(l))==null?void 0:t.meta_actions.find(u=>u.id===_.parameter_id);return`SYS · ${aa(_.parameter_id,s==null?void 0:s.short)}`}const w=_.track==="fx"?"FX":_.track==="current"?"CUR":_.track==="auto"?"AUT":`T${Ue(Number(_.track))}`,C=e(tn).get(_.parameter_id),ue=Ls(C==null?void 0:C.section),ze=aa(_.parameter_id,C==null?void 0:C.short);return`${w} · ${ue} · ${ze}`}function Yt(_){var ue;if(!_.track||!_.parameter_id)return"Unassigned";if(_.track==="sys"){const ze=(ue=e(l))==null?void 0:ue.meta_actions.find(t=>t.id===_.parameter_id);return`SYS — ${Rl(_.parameter_id,ze==null?void 0:ze.label)}`}const w=_.track==="fx"?"FX":_.track==="current"?"Active Track":_.track==="auto"?"Auto Ch":`Track ${_.track}`,C=e(tn).get(_.parameter_id);return C?`${w} — ${Ni(C.section)}: ${Rl(C.id,C.label)}`:`${w} — ${_.parameter_id}`}function dr(){if(!e($))return;const _=e($).targets.map((w,C)=>({value:String(C),code:Ue(C+1),label:Yt(w)}));E.openSelect({title:"TARGETS",value:String(e(we)),options:_,onSelect:w=>{var ue;const C=Number(w);!Number.isNaN(C)&&C>=0&&C<(((ue=e($))==null?void 0:ue.targets.length)??0)&&Ee(C)}})}let Lt=!1,Kr=0,Jr=-1,Qr=!1;function _e(_){Lt=!0,Qr=!1,Kr=_.clientX,Jr=_.pointerId,_.currentTarget.setPointerCapture(_.pointerId)}function xe(_){if(!Lt||_.pointerId!==Jr||!e($)||e($).targets.length<=1)return;const w=_.clientX-Kr;Math.abs(w)>=34&&(Qr=!0,Kr=_.clientX,Ee(e(we)+(w<0?1:-1)))}function Qe(_){!Lt||_.pointerId!==Jr||(Lt=!1,Jr=-1)}function H(){if(Qr){Qr=!1;return}dr()}function me(_){ye(w=>{var u;const C=w.targets[e(we)];if(!C||!e(l))return;if(!_){C.track="",C.parameter_id="";return}const ue=_==="fx"||_==="auto"||_==="current"||_==="sys"?_:Number(_),ze=C.track==="fx",t=C.track==="sys",s=C.track===""||!C.parameter_id;if(C.track=ue,ue==="sys")C.parameter_id=((u=e(l).meta_actions[0])==null?void 0:u.id)??"meta.snap_load",bt(C);else if(ue==="fx"&&(!ze||s)){const m=e(l).dt2_sections.find(x=>x.is_fx);m!=null&&m.params[0]&&(C.parameter_id=m.params[0].id,bt(C))}else ue!=="fx"&&(ze||t||s)&&(C.parameter_id="filter.frequency",C.mode=St(w.source,C)[0],bt(C))})}function Fe(){ye(_=>{const w=_.targets[e(we)];if(!w||!e(ve))return;const C=Math.max(1,e(ve).max-e(ve).min);w.range_rel=!w.range_rel,w.range_rel?(w.min=0,w.max=Math.min(32,C)):(w.min=e(ve).min,w.max=e(ve).max)})}const tn=L(()=>{const _=new Map;if(!e(l))return _;for(const w of e(l).dt2_sections)for(const C of w.params)_.set(C.id,C);return _});function Ue(_){return String(Math.max(0,Math.floor(_))).padStart(2,"0")}function Hn(_){if(_.type==="none")return"WATCH";const w=_.port?`P${_.port}: `:"P*: ";return _.type==="cc"?_.enc_fmt==="twos-complement"||_.enc_fmt==="relative-1"?`${w}2CM${Ue(_.number)}`:_.enc_fmt==="binary-offset"?`${w}BOF${Ue(_.number)}`:_.enc_fmt==="sign-magnitude"?`${w}SMG${Ue(_.number)}`:`${w}CC${Ue(_.number)}`:_.type==="note"?`${w}NT${Ue(_.number)}`:_.type==="nrpn"?`${w}NR${_.number}`:_.type==="pitchbend"?`${w}PB`:_.type==="channel-pressure"?`${w}CAT`:_.type==="poly-pressure"?`${w}PAT${Ue(_.number)}`:`${w}${String(_.type).toUpperCase()}`}function Nn(_){var s;const w=_.port?`P${Ue(_.port)}`:"ANY",C=`CH${Ue(_.channel||1)}`,ue=Zn(_),ze=((s=un.find(u=>u.value===ue))==null?void 0:s.code)??ue.toUpperCase();if(_.type==="pitchbend"||_.type==="channel-pressure")return`${w} · ${C} · ${ze}`;const t=_.type==="nrpn"?String(_.number||0).padStart(5,"0"):String(_.number||0).padStart(3,"0");return`${w} · ${C} · ${ze} ${t}`}function Gn(_){var t;const w=_.gate_type??"none";if(w==="none")return"NONE";const C=((t=Fn.find(s=>s.value===w))==null?void 0:t.code)??w.toUpperCase();if(w==="timeout"){const s=String(_.gate_timeout_ms??300).padStart(4,"0");return`${C} · ${s}MS`}const ue=`CH${Ue(_.gate_channel??_.channel??1)}`;if(w==="pitchbend"||w==="channel-pressure")return`${ue} · ${C}`;const ze=String(_.gate_number??0).padStart(3,"0");return`${ue} · ${C} ${ze}`}function ln(_){const w=_;ye(C=>{C.source.gate_type=w,w==="timeout"&&!(C.source.gate_timeout_ms&&C.source.gate_timeout_ms>0)&&(C.source.gate_timeout_ms=300)})}function Tn(_){var t;if(!_.track||!_.parameter_id)return"---";if(_.track==="sys"){const s=(t=e(l))==null?void 0:t.meta_actions.find(u=>u.id===_.parameter_id);return`SYS: ${aa(_.parameter_id,s==null?void 0:s.short)}`}const w=e(tn).get(_.parameter_id),C=Ls(w==null?void 0:w.section),ue=aa(_.parameter_id,w==null?void 0:w.short);return _.track==="fx"?`FX|${C}|${ue}`:`${_.track==="current"?"CUR":_.track==="auto"?"AUT":`T${_.track}`}: ${C}: ${ue}`}function Mn(_,w,C){const ue=`${_}:${w}`;e(p).some(t=>t.id===ue)?f(p,e(p).filter(t=>t.id!==ue),!0):f(p,[...e(p),{id:ue,category:_,value:w,label:C}],!0)}function B(_){f(p,e(p).filter(w=>w.id!==_),!0)}function Pn(){f(p,[],!0),f(v,!1)}function _n(_,w){return e(p).some(C=>C.id===`${_}:${w}`)}const qn=L(()=>{const _=new Set([1,2,3,4]);for(const w of E.ports)w.slot!==null&&_.add(w.slot);for(const w of e(o))w.source.port&&_.add(w.source.port);return Array.from(_).sort((w,C)=>w-C)}),ct=L(()=>{const _=new Set;for(const w of e(o))w.source.type==="cc"&&_.add(w.source.number);return Array.from(_).sort((w,C)=>w-C)}),Ct=L(()=>{const _=new Set;for(const w of e(o))w.source.type==="note"&&_.add(w.source.number);return Array.from(_).sort((w,C)=>w-C)}),zn=[...Array.from({length:16},(_,w)=>[`T${w+1}`,`T${w+1}`]),["CUR","CUR"],["AUT","AUT"],["FX","FX"],["DLY","DLY"],["REV","REV"],["CHR","CHR"],["MIX","MIX"],["SYS","SYS"]],en=[["CAT","CAT"],["PAT","PAT"],["PB","PB"],["REL","REL"],["GATE","GATE"],["MACRO","MACRO"]];function Se(_,w){if(w.category==="port")return String(_.source.port??"")===w.value;if(w.category==="cc")return _.source.type==="cc"&&String(_.source.number)===w.value;if(w.category==="note")return _.source.type==="note"&&String(_.source.number)===w.value;if(w.category==="tracks"){if(w.value==="CUR")return _.targets.some(C=>C.track==="current");if(w.value==="AUT")return _.targets.some(C=>C.track==="auto");if(w.value==="FX")return _.targets.some(C=>C.track==="fx");if(w.value==="SYS")return _.targets.some(C=>C.track==="sys");if(["DLY","REV","CHR","MIX"].includes(w.value))return _.targets.some(C=>{const ue=e(tn).get(C.parameter_id);return ue?Ls(ue.section)===w.value:!1});if(w.value.startsWith("T")){const C=Number(w.value.slice(1));return _.targets.some(ue=>ue.track===C)}return!1}return w.category==="aftrtch"?w.value==="CAT"?_.source.type==="channel-pressure":w.value==="PAT"?_.source.type==="poly-pressure":w.value==="PB"?_.source.type==="pitchbend":w.value==="REL"?_.source.type==="cc"&&!!_.source.enc_fmt:w.value==="GATE"?!!(_.source.gate_type&&_.source.gate_type!=="none"):w.value==="MACRO"?_.targets.length>1:!1:!0}const Ze=L(()=>{if(e(p).length===0)return e(o).map((w,C)=>({m:w,index:C}));const _=new Map;for(const w of e(p)){const C=_.get(w.category)??[];C.push(w),_.set(w.category,C)}return e(o).map((w,C)=>({m:w,index:C})).filter(({m:w})=>{for(const C of _.values())if(!C.some(ue=>Se(w,ue)))return!1;return!0})}),kn=L(()=>e(F)&&!e(ae)&&e(He)&&e($)!==null);cr(()=>{const _=e(F),w=e(kn),C=e(he),ue=e(fe);if(!_||!ue||!w&&C===null)return;const ze=requestAnimationFrame(()=>{const t=w?ue.querySelector('[data-draft-row="true"]'):ue.querySelector(`[data-map-index="${C}"]`);t==null||t.scrollIntoView({block:"nearest",behavior:"smooth"})});return()=>cancelAnimationFrame(ze)});const Kn=L(()=>e(Ze).filter(({m:_})=>e(Ie).includes(_.id))),at=L(()=>e(Ze).length>0&&e(Kn).length===e(Ze).length),Wn=L(()=>e(Kn).some(({m:_})=>!_.enabled));function Xn(){e(ie)&&E.stopLearn(),Br(),f(yt,null),f(ae,!0),f(Ie,[],!0)}function In(){f(ae,!1),f(Ie,[],!0)}function xn(_){e(Ie).includes(_)?f(Ie,e(Ie).filter(w=>w!==_),!0):f(Ie,[...e(Ie),_],!0)}function An(){const _=e(Ze).map(({m:w})=>w.id);e(at)?f(Ie,e(Ie).filter(w=>!_.includes(w)),!0):f(Ie,Array.from(new Set([...e(Ie),..._])),!0)}function st(){const _=e(Kn).map(({index:w})=>w);_.length!==0&&E.setMappingsEnabled(_,e(Wn))}function rn(){const _=e(Kn).map(({index:C})=>C);if(_.length===0)return;const w=_.length;E.askConfirm({title:`DELETE ${w} MAPPING${w===1?"":"S"}?`,message:`Permanently delete ${w} selected mapping${w===1?"":"s"}?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{E.deleteMappings(_),In()}})}function vn(){f(b,!e(b)),E.showToast(e(b)?"Follow MIDI ON — selects touched control":"Follow MIDI OFF","info",1600)}function et(_){var ue;f(Ae,!1);const w=_.trim().toUpperCase(),C=(((ue=e($))==null?void 0:ue.name)||"").trim().toUpperCase();w!==C&&ye(ze=>{ze.name=w})}const gn=550,Jn=140,nr=10;let yt=de(null),fn=de(null),Rn=de(0),Ln=0,lt=0,tr=!1,Ft=-1,Vt=null,Ur=0,ya=0,pt=!1,Ar=-1,zr=0,on=null;function Br(){Ln&&(cancelAnimationFrame(Ln),Ln=0),f(fn,null),f(Rn,0)}function Zr(_){const w=e(o)[_];if(!w)return;if(e(ae)){xn(w.id);return}e(yt)!==null&&e(yt)!==w.id&&f(yt,null);const C=performance.now(),ue=e(j)&&!e(K);if(Ar===_&&C-zr<320){on&&(clearTimeout(on),on=null),Ar=-1,zr=0,E.toggleMapping(_);return}Ar=_,zr=C,ue?(on&&clearTimeout(on),on=setTimeout(()=>{on=null,f(yt,null),ne(_)},240)):(f(yt,null),ne(_))}function Ga(_,w){if(_.button!==0&&_.pointerType==="mouse"||(Br(),Vt=w,Ft=_.pointerId,Ur=_.clientX,ya=_.clientY,pt=!1,tr=!1,e(ae)))return;f(fn,w,!0),f(Rn,0),lt=performance.now();const C=()=>{if(e(fn)!==w||pt)return;const ue=performance.now()-lt;if(ue>=gn){tr=!0,Br(),on&&(clearTimeout(on),on=null),Ar=-1,zr=0,f(yt,e(yt)===w?null:w,!0);return}f(Rn,ue<=Jn?0:Math.min(1,(ue-Jn)/(gn-Jn)),!0),Ln=requestAnimationFrame(C)};Ln=requestAnimationFrame(C)}function Da(_,w){Vt!==w||_.pointerId!==Ft||!pt&&Math.hypot(_.clientX-Ur,_.clientY-ya)>nr&&(pt=!0,Br())}function es(_,w,C){if(Vt!==w||_.pointerId!==Ft)return;const ue=pt,ze=tr;Br(),Vt=null,Ft=-1,pt=!1,!(ze||ue)&&Zr(C)}function ws(_){Vt===_&&(Br(),Vt=null,Ft=-1,pt=!1)}function Ks(_){const w=e(o)[_];if(!w)return;const C=R(w),ue=(C.name||"").trim().toUpperCase(),ze={name:ue?`${ue} COPY`:"",enabled:C.enabled,snap_include:C.snap_include,source:C.source,targets:C.targets},t=E.addMapping(ze);t&&E.showToast(`Cloned: ${t.mapping.name||"MAPPING"}`,"ok")}function nt(_){const w=e(o)[_];if(!w)return;const C=w.name||`M${_+1}`;E.askConfirm({title:"DELETE MAPPING?",message:`Permanently delete "${C}"?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{e(he)===_?(E.stopLearn(),f(le,!1),f(He,!1),f($,null),f(he,null),f(Ae,!1),f(qe,null),i="",f(q,"list")):e(he)!==null&&_<e(he)&&f(he,e(he)-1),E.deleteMapping(_)}})}const un=[{value:"cc",code:"CCAB",label:"CC (Absolute)"},{value:"2cm",code:"2CMR",label:"2CM Relative (1 / 127)"},{value:"bof",code:"BOFR",label:"BOF Relative (65 / 63)"},{value:"smg",code:"SMGR",label:"SMG Relative (1 / 65)"},{value:"note",code:"NOTE",label:"Note"},{value:"nrpn",code:"NRPN",label:"NRPN (14-bit)"},{value:"pitchbend",code:"BEND",label:"Pitch Bend"},{value:"channel-pressure",code:"CHAF",label:"Channel Aftertouch (CAT)"},{value:"poly-pressure",code:"PLAF",label:"Polyphonic Aftertouch (PAT)"}],Fn=[{value:"none",code:"NONE",label:"None (Off)"},{value:"timeout",code:"TMO",label:"Activity Timeout"},{value:"cc",code:"CCAB",label:"CC (Absolute)"},{value:"note",code:"NOTE",label:"Note"},{value:"2cm",code:"2CMR",label:"2CM Relative (1 / 127)"},{value:"bof",code:"BOFR",label:"BOF Relative (65 / 63)"},{value:"smg",code:"SMGR",label:"SMG Relative (1 / 65)"},{value:"pitchbend",code:"BEND",label:"Pitch Bend"},{value:"channel-pressure",code:"CHAF",label:"Channel Aftertouch (CAT)"},{value:"poly-pressure",code:"PLAF",label:"Polyphonic Aftertouch (PAT)"}],it=[{value:"",code:"----",label:"Unassigned (Select or LEARN DST)"},{value:"current",code:"CUR",label:"Active Track (Current)"},{value:"auto",code:"AUT",label:"Auto Channel"},{value:"fx",code:"FX",label:"Global FX Channel"},{value:"sys",code:"SYS",label:"System Meta Action"},...Array.from({length:16},(_,w)=>({value:String(w+1),code:`T${Ue(w+1)}`,label:`Track ${w+1}`}))],$r={pickup:"Pickup (Soft Takeover)",absolute:"Absolute (Direct)",scale:"Scale (Proportional)",glide:"Glide (Beat Ramp)",toggle:"Toggle (Min / Max)",set:"Set (Jump to Value)",nudge:"Nudge (Step +/-)",trigger:"Trigger (Fire Action)"},Aa=[{value:"linear",code:"LIN",label:"Linear"},{value:"exponential",code:"EXP",label:"Exponential"},{value:"logarithmic",code:"LOG",label:"Logarithmic"}],xs=[{value:"stay",code:"STAY",label:"Stay at Target"},{value:"back",code:"BACK",label:"Return to Previous"}],A=[{value:"cur",code:"CUR",label:"Current Slot"},{value:"0",code:"LS",label:"LS (Last Sync)"},{value:"1",code:"S01",label:"Slot 1"},{value:"2",code:"S02",label:"Slot 2"},{value:"3",code:"S03",label:"Slot 3"},{value:"4",code:"S04",label:"Slot 4"}],U=[{value:"cur",code:"CUR",label:"Current Slot"},{value:"1",code:"S01",label:"Slot 1"},{value:"2",code:"S02",label:"Slot 2"},{value:"3",code:"S03",label:"Slot 3"},{value:"4",code:"S04",label:"Slot 4"}],G=[{value:"1",code:"S01",label:"Slot 1"},{value:"2",code:"S02",label:"Slot 2"},{value:"3",code:"S03",label:"Slot 3"},{value:"4",code:"S04",label:"Slot 4"}],$e=[{value:"arm",code:"ARM",label:"Arm Output"},{value:"safe",code:"SAFE",label:"Safe Mode (Mute)"}],Ve=[{value:"cur",code:"CUR",label:"Current Setting"},{value:"smart",code:"SMRT",label:"Smart Sync"},{value:"active",code:"ACTV",label:"Active Track"},{value:"full",code:"FULL",label:"Full Sync"}],mt=L(()=>{var w;const _=[{value:"0",code:"ANY",label:"Any Controller"}];for(const C of E.ports)C.slot!==null&&!C.isDt2&&_.push({value:String(C.slot),code:`P${Ue(C.slot)}`,label:C.name});return(w=e($))!=null&&w.source.port&&!E.ports.some(C=>{var ue;return C.slot===((ue=e($))==null?void 0:ue.source.port)})&&_.push({value:String(e($).source.port),code:`P${Ue(e($).source.port)}`,label:`${e($).source.port_name||"Offline"} (Offline)`}),_}),Cn=L(()=>{if(!e(l)||!e(z))return[];const _=e(z).track==="fx";return e(l).dt2_sections.filter(w=>w.is_fx===_)}),vr=L(()=>!e(z)||e(z).track===""||e(z).track==="sys"||e(Cn).length===0?null:e(Cn).find(_=>_.params.some(w=>w.id===e(z).parameter_id))??e(Cn)[0]),oa=L(()=>!e(z)||e(z).track===""?[{value:"",code:"---",label:"Select Track First"}]:e(z).track==="sys"?[{value:"sys",code:"SYS",label:"System Meta Actions"}]:e(Cn).map(_=>({value:_.id,code:Ls(_.id),label:Ni(_.id,_.label)}))),Ra=L(()=>{if(!e(z)||!e(l)||e(z).track==="")return[{value:"",code:"---",label:"Select Track First"}];if(e(z).track==="sys")return e(l).meta_actions.map(w=>({value:w.id,code:aa(w.id,w.short),label:Rl(w.id,w.label)}));const _=e(vr);return _?_.params.map(w=>({value:w.id,code:aa(w.id,w.short),label:`${Rl(w.id,w.label)} (CC ${w.cc})`})):[{value:"",code:"---",label:"No Parameters"}]}),ns=L(()=>!e($)||!e(z)||e(z).track===""?[{value:"pickup",code:"----",label:"Select Track First"}]:e($).source.type==="none"?[{value:"absolute",code:"WTCH",label:"Watch Only (Snapshots)"}]:St(e($).source,e(z)).map(_=>{let w=$r[_]??_.toUpperCase();return _==="absolute"&&(e($).source.type==="note"?w="Velocity (Note Velocity)":e(hn)&&(w="Relative (Encoder Delta)")),{value:_,code:gt(_,e($).source),label:w}})),Ss=L(()=>{var _;return(((_=e(l))==null?void 0:_.glide_rates)??[]).map(w=>({value:String(w.beats),code:w.label.toUpperCase(),label:`Glide Rate: ${w.label}`}))}),jr=L(()=>{var _;return(((_=e(l))==null?void 0:_.enc_scales)??[]).map(w=>({value:String(w.scale),code:w.label.toUpperCase(),label:`Encoder Step: ${w.label}`}))}),rr=L(()=>{if(!e(z)||e(z).track!=="sys"||!e(Te))return!1;const _=e(Te).id;return _==="meta.snap_load"||_==="meta.morph"||_==="meta.snap_save"||_==="meta.sync"||_==="meta.snap_slot"&&e(z).mode==="trigger"||_==="meta.arm"&&e(z).mode==="set"}),M=L(()=>!e($)||!e(z)||e($).source.type==="none"?!0:e(z).track==="sys"?!(e(rr)&&e(Te)):!e(ve)),Vn=L(()=>!e(M)&&(e(Y)&&e(qe)==="target"||e(qe)==="shaping"));cr(()=>{e(qe)==="shaping"&&e(M)&&f(qe,null)});function _r(_){const w=e(Cn).find(C=>C.id===_);!w||!w.params[0]||ye(C=>{const ue=C.targets[e(we)];ue&&(ue.parameter_id=w.params[0].id,bt(ue))})}function ar(_,w){var s;if(!_.track||!_.parameter_id)return"UNASSIGNED";if(_.track==="sys"){const u=(s=e(l))==null?void 0:s.meta_actions.find(x=>x.id===_.parameter_id),m=aa(_.parameter_id,u==null?void 0:u.short);return w.type==="none"?`SYS · ${m}`:`SYS · ${m} · ${gt(_.mode,w)}`}const C=_.track==="fx"?"FX":_.track==="current"?"CUR":_.track==="auto"?"AUT":`T${Ue(Number(_.track))}`,ue=e(tn).get(_.parameter_id),ze=Ls(ue==null?void 0:ue.section),t=aa(_.parameter_id,ue==null?void 0:ue.short);return w.type==="none"?`${C} · ${ze} · ${t}`:`${C} · ${ze} · ${t} · ${gt(_.mode,w)}`}function Ut(_){var t,s,u,m;if(((t=e($))==null?void 0:t.source.type)==="none")return"WATCH ONLY";if(!_.track||!_.parameter_id)return"NONE";if(_.track==="sys"&&e(Te)){if(!e(rr))return"NO ARGS";const x=e(Te).id;if(x==="meta.snap_load"||x==="meta.morph"||x==="meta.snap_save"){const I=String(_.meta_arg??"cur");return`SLOT ${I==="cur"?"CUR":I==="0"?"LS":`S${Ue(Number(I))}`}`}return x==="meta.snap_slot"?`SLOT S${Ue(Number(_.meta_arg??1))}`:x==="meta.arm"?`${_.meta_arg==="arm"?"ARM":"SAFE"}${_.mom?" · MOM":""}`:x==="meta.sync"?`MODE ${String(_.meta_arg??"cur").toUpperCase()}`:"NO ARGS"}if(!e(ve))return"NONE";const C=_.mode==="set"||_.mode==="glide"&&(!e(dn)||((s=e($))==null?void 0:s.source.type)==="note")?Wt(_.max):`${Wt(_.min)}..${Wt(_.max)}`;if(_.mode==="nudge")return`${C} · STEP ${_.nudge_step??1}`;const ue=((u=Aa.find(x=>x.value===(_.curve??"linear")))==null?void 0:u.code)??"LIN";return["pickup","absolute","scale"].includes(_.mode)&&!e(hn)||_.mode==="glide"&&(!e(dn)||((m=e($))==null?void 0:m.source.type)==="note")?`${C} · ${ue}`:C}const Xt=L(()=>{if(!e(ve)||!e(z))return{lo:0,hi:127};if(e(z).range_rel){const _=Math.max(1,e(ve).max-e(ve).min);return{lo:-_,hi:_}}return{lo:e(ve).min,hi:e(ve).max}});function Wt(_){return!e(z)||!e(ve)?String(_):e(z).range_rel?_>0?`+${_}`:String(_):E.formatParamValue(e(ve).id,_)}var sr=Fv();let Ht;var Bt=y(sr),kr=y(Bt),Yr=y(kr),Dt=y(Yr),ir=y(Dt);ji(ir,{class:"subnav-title-hold",holdMs:500,onTrigger:T,onTap:()=>E.showToast(e(k)?"Hold title to hide filter & edit":"Hold title for filter & batch edit","info",1400),title:"Hold to show or hide Filter & Edit List",children:(_,w)=>{var C=Ph(),ue=h(yn(C),2),ze=y(ue);{var t=m=>{var x=Nh(),I=ee(x,!0);V(()=>Q(I,e(p).length)),S(m,x)};X(ze,m=>{!e(k)&&e(p).length>0&&m(t)})}var s=h(ze,2);let u;V(()=>u=te(s,1,"hdr-chevron svelte-1l0tawc",null,u,{open:e(k)})),S(_,C)},$$slots:{default:!0}});var ia=h(Dt,2),Gt=y(ia);let fr;var Un=h(Gt,2);let pr;var ka=y(Un);{var wr=_=>{var w=Ih();S(_,w)},Rr=_=>{var w=po("+ WATCH");S(_,w)};X(ka,_=>{e(ie)?_(wr):_(Rr,-1)})}var Xr=h(Un,2),wa=h(Yr,2);{var ua=_=>{var w=Fh(),C=y(w),ue=h(y(C),2),ze=y(ue);{var t=I=>{var re=po();V(()=>Q(re,`WATCHING DT2 · ${e(pe)??""}`)),S(I,re)},s=I=>{var re=po("TURN KNOBS ON DIGITAKT II TO ADD WATCH");S(I,re)};X(ze,I=>{e(pe)?I(t):I(s,-1)})}var u=h(C,2),m=y(u),x=ee(m);V(()=>Q(x,`+${e(D)??""}`)),Vr(3,w,()=>ha,()=>({duration:150})),S(_,w)};X(wa,_=>{e(ie)&&_(ua)})}var Va=h(wa,2);{var ts=_=>{var w=Kh(),C=y(w);let ue;var ze=y(C);{var t=Ce=>{var Xe=Bh(),Me=y(Xe),je=y(Me);{var Pe=Bn=>{var tt=Dh();S(Bn,tt)},wn=Bn=>{var tt=Er(),Tt=yn(tt);vt(Tt,17,()=>e(p),xr=>xr.id,(xr,Qt)=>{var Dn=qh(),dt=y(Dn),Ot=ee(dt,!0);V(()=>{ce(Dn,"title",`Remove ${e(Qt).label??""} filter`),Q(Ot,e(Qt).label)}),P("click",Dn,()=>B(e(Qt).id)),S(xr,Dn)}),S(Bn,tt)};X(je,Bn=>{e(p).length===0?Bn(Pe):Bn(wn,-1)})}var W=h(Me,2),an=y(W),nn=h(an,2);{var mn=Bn=>{var tt=Uh();P("click",tt,Pn),S(Bn,tt)};X(nn,Bn=>{e(p).length>0&&Bn(mn)})}P("click",an,()=>f(v,!0)),S(Ce,Xe)},s=Ce=>{var Xe=Gh(),Me=yn(Xe),je=y(Me);vt(je,16,()=>[["port","PORT"],["tracks","TRACKS"],["cc","CCXX"],["note","NTXX"],["aftrtch","AFTRTCH"]],ur,(W,an)=>{var nn=L(()=>co(an,2));let mn=()=>e(nn)[0],Bn=()=>e(nn)[1];var tt=ql();let Tt;var xr=ee(tt,!0);V(()=>{Tt=te(tt,1,"cat-tab svelte-1l0tawc",null,Tt,{active:e(g)===mn()}),Q(xr,Bn())}),P("click",tt,()=>f(g,mn(),!0)),S(W,tt)});var Pe=h(je,2),wn=h(Me,2);bs(wn,{class:"picker-values-scroll",children:(W,an)=>{var nn=Yh(),mn=y(nn);{var Bn=Dn=>{var dt=Er(),Ot=yn(dt);vt(Ot,17,()=>e(qn),ur,(ea,na)=>{var Kt=ql();let gr;var xa=ee(Kt,!0);V(Cr=>{gr=te(Kt,1,"val-chip svelte-1l0tawc",null,gr,{selected:Cr}),Q(xa,e(na))},[()=>_n("port",String(e(na)))]),P("click",Kt,()=>Mn("port",String(e(na)),`P${e(na)}`)),S(ea,Kt)}),S(Dn,dt)},tt=Dn=>{var dt=Er(),Ot=yn(dt);vt(Ot,17,()=>zn,ur,(ea,na)=>{var Kt=L(()=>co(e(na),2));let gr=()=>e(Kt)[0],xa=()=>e(Kt)[1];var Cr=ql();let ht;var Et=ee(Cr,!0);V(Nt=>{ht=te(Cr,1,"val-chip svelte-1l0tawc",null,ht,{selected:Nt}),Q(Et,xa())},[()=>_n("tracks",gr())]),P("click",Cr,()=>Mn("tracks",gr(),xa())),S(ea,Cr)}),S(Dn,dt)},Tt=Dn=>{var dt=Er(),Ot=yn(dt);{var ea=Kt=>{var gr=$h();S(Kt,gr)},na=Kt=>{var gr=Er(),xa=yn(gr);vt(xa,17,()=>e(ct),ur,(Cr,ht)=>{var Et=ql();let Nt;var Ka=ee(Et,!0);V((za,Xa)=>{Nt=te(Et,1,"val-chip svelte-1l0tawc",null,Nt,{selected:za}),Q(Ka,Xa)},[()=>_n("cc",String(e(ht))),()=>Ue(e(ht))]),P("click",Et,()=>Mn("cc",String(e(ht)),`CC${Ue(e(ht))}`)),S(Cr,Et)}),S(Kt,gr)};X(Ot,Kt=>{e(ct).length===0?Kt(ea):Kt(na,-1)})}S(Dn,dt)},xr=Dn=>{var dt=Er(),Ot=yn(dt);{var ea=Kt=>{var gr=jh();S(Kt,gr)},na=Kt=>{var gr=Er(),xa=yn(gr);vt(xa,17,()=>e(Ct),ur,(Cr,ht)=>{var Et=ql();let Nt;var Ka=ee(Et,!0);V((za,Xa)=>{Nt=te(Et,1,"val-chip svelte-1l0tawc",null,Nt,{selected:za}),Q(Ka,Xa)},[()=>_n("note",String(e(ht))),()=>Ue(e(ht))]),P("click",Et,()=>Mn("note",String(e(ht)),`NT${Ue(e(ht))}`)),S(Cr,Et)}),S(Kt,gr)};X(Ot,Kt=>{e(Ct).length===0?Kt(ea):Kt(na,-1)})}S(Dn,dt)},Qt=Dn=>{var dt=Er(),Ot=yn(dt);vt(Ot,17,()=>en,ur,(ea,na)=>{var Kt=L(()=>co(e(na),2));let gr=()=>e(Kt)[0],xa=()=>e(Kt)[1];var Cr=ql();let ht;var Et=ee(Cr,!0);V(Nt=>{ht=te(Cr,1,"val-chip svelte-1l0tawc",null,ht,{selected:Nt}),Q(Et,xa())},[()=>_n("aftrtch",gr())]),P("click",Cr,()=>Mn("aftrtch",gr(),xa())),S(ea,Cr)}),S(Dn,dt)};X(mn,Dn=>{e(g)==="port"?Dn(Bn):e(g)==="tracks"?Dn(tt,1):e(g)==="cc"?Dn(Tt,2):e(g)==="note"?Dn(xr,3):e(g)==="aftrtch"&&Dn(Qt,4)})}S(W,nn)},$$slots:{default:!0}}),P("click",Pe,()=>f(v,!1)),S(Ce,Xe)};X(ze,Ce=>{e(v)?Ce(s,-1):Ce(t)})}var u=h(C,2);let m;var x=y(u);{var I=Ce=>{var Xe=Vh(),Me=yn(Xe),je=y(Me),Pe=h(je,2),wn=ee(Pe),W=h(Me,2),an=y(W),nn=ee(an,!0),mn=h(an,2),Bn=ee(mn,!0),tt=h(mn,2);V(()=>{Q(wn,`${e(Kn).length??""} SEL`),an.disabled=e(Ze).length===0,Q(nn,e(at)?"NONE":"ALL"),mn.disabled=e(Kn).length===0,Q(Bn,e(Wn)?"ENABLE":"DISABLE"),tt.disabled=e(Kn).length===0}),P("click",je,In),P("click",an,An),P("click",mn,st),P("click",tt,rn),S(Ce,Xe)},re=Ce=>{var Xe=Hh(),Me=h(yn(Xe),2),je=ee(Me);V(()=>je.disabled=e(Ze).length===0),P("click",je,Xn),S(Ce,Xe)};X(x,Ce=>{e(ae)?Ce(I):Ce(re,-1)})}V(()=>{ue=te(C,1,"subnav-context filter-bar svelte-1l0tawc",null,ue,{picking:e(v)}),m=te(u,1,"subnav-select-row svelte-1l0tawc",null,m,{active:e(ae)})}),Vr(3,w,()=>ha,()=>({duration:150})),S(_,w)};X(Va,_=>{e(k)&&_(ts)})}var zs=h(kr,2);bs(zs,{get viewport(){return e(fe)},set viewport(_){f(fe,_,!0)},children:(_,w)=>{var C=av(),ue=y(C);{var ze=s=>{var u=zh(),m=ee(u,!0);V(()=>Q(m,e(ie)?`Listening to Digitakt II...
Turn any knob to add a watch-only mapping.`:e(o).length===0?`No mappings yet.
Tap + NEW or + WATCH to start.`:"No mappings match active filters.")),S(s,u)},t=s=>{var u=rv(),m=yn(u),x=ee(m,!0),I=h(m,2);vt(I,17,()=>e(Ze),({m:Xe,index:Me})=>Xe.id,(Xe,Me)=>{let je=()=>e(Me).m,Pe=()=>e(Me).index;const wn=L(()=>e(F)&&!e(ae)&&!e(He)&&e(he)===Pe()),W=L(()=>e(wn)&&e(le)),an=L(()=>e(W)&&e($)?e($):je()),nn=L(()=>e(ae)&&e(Ie).includes(je().id)),mn=L(()=>{var $n;return(($n=e(r))==null?void 0:$n.last_routed_mapping_id)===je().id&&e(r).now_ms-(je().last_hit_ms??0)<900}),Bn=L(()=>!e(ae)&&e(yt)===je().id),tt=L(()=>e(fn)===je().id);var Tt=nv();let xr;var Qt=y(Tt),Dn=y(Qt);{var dt=$n=>{var lr=Xh();let Fr;V(()=>{Fr=te(lr,1,"led-bypass-btn svelte-1l0tawc",null,Fr,{on:je().enabled}),ce(lr,"title",je().enabled?"Enabled — tap LED to bypass":"Bypassed — tap LED to enable"),ce(lr,"aria-label",je().enabled?"Disable mapping":"Enable mapping")}),P("click",lr,()=>E.toggleMapping(Pe())),S($n,lr)};X(Dn,$n=>{e(ae)||$n(dt)})}var Ot=h(Dn,2);let ea;var na=y(Ot);{var Kt=$n=>{var lr=Wh();let Fr;V(()=>Fr=Qa(lr,"",Fr,{width:`${e(Rn)*100}%`})),S($n,lr)};X(na,$n=>{e(tt)&&e(Rn)>0&&$n(Kt)})}var gr=h(na,2);{var xa=$n=>{var lr=Jh();let Fr;var rs=ee(lr,!0);V(()=>{Fr=te(lr,1,"select-check svelte-1l0tawc",null,Fr,{checked:e(nn)}),Q(rs,e(nn)?"✓":"")}),S($n,lr)};X(gr,$n=>{e(ae)&&$n(xa)})}var Cr=h(gr,2),ht=y(Cr),Et=ee(ht,!0),Nt=h(Cr,2);vt(Nt,21,()=>e(an).targets,ur,($n,lr)=>{var Fr=wc(),rs=ee(Fr,!0);V(Ts=>Q(rs,Ts),[()=>Tn(e(lr))]),S($n,Fr)});var Ka=h(Nt,2);{var za=$n=>{var lr=Zh(),Fr=y(lr);{var rs=Ts=>{var Or=Qh();S(Ts,Or)};X(Fr,Ts=>{e(W)&&Ts(rs)})}S($n,lr)};X(Ka,$n=>{e(wn)&&$n(za)})}var Xa=h(Qt,2);{var Xs=$n=>{var lr=ev(),Fr=y(lr),rs=h(Fr,2);P("click",Fr,()=>{f(yt,null),Ks(Pe())}),P("click",rs,()=>{f(yt,null),nt(Pe())}),Vr(3,lr,()=>ha,()=>({duration:140})),S($n,lr)};X(Xa,$n=>{e(Bn)&&$n(Xs)})}V($n=>{xr=te(Tt,1,"map-item svelte-1l0tawc",null,xr,{selected:e(nn),editing:e(wn),dirty:e(W),hot:e(mn),expanded:e(Bn)}),ce(Tt,"data-map-index",Pe()),ea=te(Ot,1,"map-row svelte-1l0tawc",null,ea,{disabled:!je().enabled}),ce(Ot,"aria-current",e(wn)?"true":void 0),ce(Ot,"title",e(ae)?"Tap to select / deselect":"Tap to edit • Double-tap to toggle • Hold for Clone / Del"),Q(Et,$n)},[()=>Hn(e(an).source)]),P("pointerdown",Ot,$n=>Ga($n,je().id)),P("pointermove",Ot,$n=>Da($n,je().id)),P("pointerup",Ot,$n=>es($n,je().id,Pe())),kt("pointercancel",Ot,()=>ws(je().id)),kt("pointerleave",Ot,()=>ws(je().id)),P("contextmenu",Ot,$n=>$n.preventDefault()),P("keydown",Ot,$n=>{$n.key==="Enter"?Zr(Pe()):$n.key===" "&&!e(ae)&&($n.preventDefault(),E.toggleMapping(Pe()))}),S(Xe,Tt)});var re=h(I,2);{var Ce=Xe=>{var Me=tv(),je=y(Me),Pe=h(y(je),2),wn=y(Pe),W=y(wn),an=ee(W,!0),nn=h(wn,2);vt(nn,21,()=>e($).targets,ur,(mn,Bn)=>{var tt=wc(),Tt=ee(tt,!0);V(xr=>Q(Tt,xr),[()=>Tn(e(Bn))]),S(mn,tt)}),V(mn=>Q(an,mn),[()=>Hn(e($).source)]),S(Xe,Me)};X(re,Xe=>{e(kn)&&e($)&&Xe(Ce)})}V(()=>Q(x,e(ae)?"TAP ROW TO SELECT  ·  SCOPED TO FILTER":"TAP EDIT  ·  2×TAP BYPASS  ·  HOLD FOR EXTRA ACTIONS")),S(s,u)};X(ue,s=>{e(Ze).length===0&&!e(kn)?s(ze):s(t,-1)})}S(_,C)},$$slots:{default:!0}});var Ha=h(Bt,2),Qn=y(Ha);{var Jt=_=>{var w=sv(),C=h(y(w),2);P("click",C,Ne),S(_,w)},Lr=_=>{{let w=L(()=>e($).name?`CURRENT: ${e($).name.toUpperCase()}`:"LEAVE EMPTY FOR AUTO NAME"),C=L(()=>(e($).name||"").toUpperCase());ju(_,{title:"RENAME MAPPING",get subtitle(){return e(w)},get initialValue(){return e(C)},placeholder:"AUTO NAME...",allowEmpty:!0,confirmLabel:"OK",onConfirm:et,onCancel:()=>f(Ae,!1)})}},La=_=>{var w=Iv(),C=yn(w),ue=y(C);let ze;var t=y(ue),s=y(t);let u;var m=ee(s,!0),x=h(s,2),I=y(x),re=y(I),Ce=h(re);{var Xe=wn=>{var W=lv();S(wn,W)};X(Ce,wn=>{e(le)&&wn(Xe)})}var Me=h(t,2),je=ee(Me),Pe=h(C,2);js(Pe,()=>e(De),wn=>{bs(wn,{get viewport(){return e(Oe)},set viewport(W){f(Oe,W,!0)},children:(W,an)=>{var nn=Pv(),mn=y(nn),Bn=y(mn),tt=y(Bn),Tt=y(tt);let xr;var Qt=h(y(Tt),2);let Dn;var dt=h(Tt,2);{var Ot=Sn=>{var jn=ov();S(Sn,jn)},ea=Sn=>{var jn=_v(),Nr=y(jn);let ca;var da=y(Nr);let rt;var mr=h(y(da),2),Mt=y(mr),_a=ee(Mt,!0),as=h(Mt,2);{var fa=ra=>{var Dr=Ul();let ds;V(()=>ds=te(Dr,0,"collapse-chevron svelte-1l0tawc",null,ds,{open:e(We)})),S(ra,Dr)};X(as,ra=>{e(Y)||ra(fa)})}var ta=h(da,2);{var Yi=ra=>{var Dr=uv(),ds=y(Dr),xl=y(ds);{let $t=L(()=>String(e($).source.port??0));or(xl,{label:"PORT",get value(){return e($t)},get options(){return e(mt)},onchange:Zt=>{const Sa=Number(Zt),Ua=E.ports.find(zt=>zt.slot===Sa);ye(zt=>{zt.source.port=Sa===0?null:Sa,zt.source.port_name=(Ua==null?void 0:Ua.name)??null})}})}var Pl=h(xl,2);{let $t=L(()=>Zn(e($).source));or(Pl,{label:"TYPE",get value(){return e($t)},get options(){return un},onchange:Zt=>yr(Zt)})}var Sr=h(Pl,2);{let $t=L(()=>e($).source.channel||1);pa(Sr,{label:"CHANNEL",get value(){return e($t)},min:1,max:16,digits:3,onchange:Zt=>ye(Sa=>Sa.source.channel=Zt)})}var Wr=h(Sr,2);{let $t=L(()=>e($).source.type==="note"?"NOTE #":e($).source.type==="nrpn"?"NRPN #":"CC #"),Zt=L(()=>e($).source.number||0),Sa=L(()=>e($).source.type==="nrpn"?16383:127),Ua=L(()=>e($).source.type==="nrpn"?5:3),zt=L(()=>e($).source.type==="pitchbend"||e($).source.type==="channel-pressure");pa(Wr,{get label(){return e($t)},get value(){return e(Zt)},min:0,get max(){return e(Sa)},get digits(){return e(Ua)},get disabled(){return e(zt)},onchange:ut=>ye(jt=>jt.source.number=ut)})}var Ca=h(Wr,2);let Ps;var Ws=y(Ca);{var Js=$t=>{var Zt=xc(),Sa=yn(Zt),Ua=ee(Sa,!0);V(()=>Q(Ua,e(d).probing?"PROB":"STOP")),S($t,Zt)},qa=$t=>{var Zt=iv();S($t,Zt)};X(Ws,$t=>{var Zt;(Zt=e(d))!=null&&Zt.active&&e(d).mode==="src"?$t(Js):$t(qa,-1)})}V(()=>{var $t,Zt;return Ps=te(Ca,1,"learn-center-btn amber svelte-1l0tawc",null,Ps,{solid:(($t=e(d))==null?void 0:$t.active)&&e(d).mode==="src","pulse-amber":((Zt=e(d))==null?void 0:Zt.active)&&e(d).mode==="src"})}),P("click",Ca,()=>Ye("src")),Vr(3,Dr,()=>ha,()=>({duration:140})),S(ra,Dr)};X(ta,ra=>{e(We)&&ra(Yi)})}var ri=h(Nr,2);let ai;var rl=y(ri);let Zl;var si=h(y(rl),2),Ns=y(si),li=ee(Ns,!0),oi=h(Ns,2);{var Gi=ra=>{var Dr=Ul();let ds;V(()=>ds=te(Dr,0,"collapse-chevron svelte-1l0tawc",null,ds,{open:e(sn)})),S(ra,Dr)};X(oi,ra=>{e(Y)||ra(Gi)})}var Vi=h(rl,2);{var ii=ra=>{const Dr=L(()=>e($).source.gate_type??"none"),ds=L(()=>e(Dr)==="none"),xl=L(()=>!e(ds)&&e(Dr)!=="timeout"),Pl=L(()=>e(xl)&&e(Dr)!=="pitchbend"&&e(Dr)!=="channel-pressure");var Sr=dv(),Wr=y(Sr),Ca=y(Wr);or(Ca,{label:"TYPE",get value(){return e(Dr)},get options(){return Fn},onchange:zt=>ln(zt)});var Ps=h(Ca,2);{let zt=L(()=>e($).source.gate_timeout_ms??(e(Dr)==="timeout"?300:0)),ut=L(()=>e(Dr)==="timeout"?100:0);pa(Ps,{label:"TIMEOUT MS",get value(){return e(zt)},get min(){return e(ut)},max:1500,step:10,digits:4,get disabled(){return e(ds)},onchange:jt=>ye(At=>At.source.gate_timeout_ms=jt)})}var Ws=h(Ps,2);{let zt=L(()=>e($).source.gate_channel??e($).source.channel??1),ut=L(()=>!e(xl));pa(Ws,{label:"CHANNEL",get value(){return e(zt)},min:1,max:16,digits:3,get disabled(){return e(ut)},onchange:jt=>ye(At=>At.source.gate_channel=jt)})}var Js=h(Ws,2);{let zt=L(()=>e(Dr)==="note"?"NOTE #":"CC #"),ut=L(()=>e($).source.gate_number??0),jt=L(()=>!e(Pl));pa(Js,{get label(){return e(zt)},get value(){return e(ut)},min:0,max:127,digits:3,get disabled(){return e(jt)},onchange:At=>ye(qr=>qr.source.gate_number=At)})}var qa=h(Js,2);let $t;var Zt=y(qa);{var Sa=zt=>{var ut=xc(),jt=yn(ut),At=ee(jt,!0);V(()=>Q(At,e(d).probing?"PROB":"STOP")),S(zt,ut)},Ua=zt=>{var ut=cv();S(zt,ut)};X(Zt,zt=>{var ut;(ut=e(d))!=null&&ut.active&&e(d).mode==="gate"?zt(Sa):zt(Ua,-1)})}V(()=>{var zt,ut;return $t=te(qa,1,"learn-center-btn amber svelte-1l0tawc",null,$t,{solid:((zt=e(d))==null?void 0:zt.active)&&e(d).mode==="gate","pulse-amber":((ut=e(d))==null?void 0:ut.active)&&e(d).mode==="gate"})}),P("click",qa,()=>Ye("gate")),Vr(3,Sr,()=>ha,()=>({duration:140})),S(ra,Sr)};X(Vi,ra=>{e(sn)&&ra(ii)})}V((ra,Dr)=>{ca=te(Nr,1,"collapse-group svelte-1l0tawc",null,ca,{open:e(We)}),rt=te(da,1,"collapse-head svelte-1l0tawc",null,rt,{"desktop-static":e(Y)}),ce(da,"tabindex",e(Y)?-1:0),ce(da,"aria-expanded",e(We)),Q(_a,ra),ai=te(ri,1,"collapse-group svelte-1l0tawc",null,ai,{open:e(sn)}),Zl=te(rl,1,"collapse-head svelte-1l0tawc",null,Zl,{"desktop-static":e(Y)}),ce(rl,"tabindex",e(Y)?-1:0),ce(rl,"aria-expanded",e(sn)),Q(li,Dr)},[()=>Nn(e($).source),()=>Gn(e($).source)]),P("click",da,()=>!e(Y)&&cn("value")),P("click",rl,()=>!e(Y)&&cn("gate")),S(Sn,jn)};X(dt,Sn=>{e($).source.type==="none"?Sn(Ot):Sn(ea,-1)})}var na=h(tt,2);{var Kt=Sn=>{var jn=fv();let Nr;var ca=h(y(jn),2);{var da=rt=>{var mr=Ul();let Mt;V(()=>Mt=te(mr,0,"rail-chevron svelte-1l0tawc",null,Mt,{open:e(We)})),S(rt,mr)};X(ca,rt=>{e($).source.type!=="none"&&rt(da)})}V(()=>{Nr=te(jn,1,"surface-rail surface-rail-btn svelte-1l0tawc",null,Nr,{open:e(We)}),jn.disabled=e($).source.type==="none",ce(jn,"aria-expanded",e($).source.type!=="none"&&e(We)),ce(jn,"aria-label",e(We)?"Collapse Source controls":"Expand Source controls")}),P("click",jn,()=>cn("value")),S(Sn,jn)},gr=Sn=>{var jn=pv();S(Sn,jn)};X(na,Sn=>{e(Y)?Sn(Kt):Sn(gr,-1)})}var xa=h(Bn,2),Cr=y(xa),ht=y(Cr),Et=y(ht),Nt=h(Et,2),Ka=y(Nt);js(Ka,()=>e(Ke),Sn=>{var jn=hv();let Nr;var ca=y(jn),da=ee(ca,!0),rt=h(ca,2);{var mr=Mt=>{var _a=mv(),as=ee(_a);V((fa,ta)=>Q(as,`${fa??""}/${ta??""}`),[()=>Ue(e(we)+1),()=>Ue(e($).targets.length)]),S(Mt,_a)};X(rt,Mt=>{e($).targets.length>1&&Mt(mr)})}V(Mt=>{Nr=te(jn,1,"dest-center-top svelte-1l0tawc",null,Nr,{"slide-left":e(be)==="left"&&e(Ke)>0,"slide-right":e(be)==="right"&&e(Ke)>0}),Q(da,Mt)},[()=>e(z)?ft(e(z)):"UNASSIGNED"]),S(Sn,jn)});var za=h(Nt,2),Xa=h(za,2);{var Xs=Sn=>{var jn=vv();P("click",jn,()=>J(e(we))),S(Sn,jn)};X(Xa,Sn=>{e($).targets.length>1&&Sn(Xs)})}var $n=h(Xa,2),lr=h(ht,2);{var Fr=Sn=>{var jn=Er(),Nr=yn(jn);js(Nr,()=>`${e($).id}-${e(we)}`,ca=>{var da=Cv(),rt=y(da);let mr;var Mt=y(rt);let _a;var as=h(y(Mt),2),fa=y(as),ta=ee(fa,!0),Yi=h(fa,2);{var ri=Sr=>{var Wr=Ul();let Ca;V(()=>Ca=te(Wr,0,"collapse-chevron svelte-1l0tawc",null,Ca,{open:e(Ge)})),S(Sr,Wr)};X(Yi,Sr=>{e(Y)||Sr(ri)})}var ai=h(Mt,2);{var rl=Sr=>{var Wr=yv(),Ca=y(Wr),Ps=y(Ca);{let ut=L(()=>String(e(z).track));or(Ps,{label:"TRACK",get value(){return e(ut)},get options(){return it},onchange:jt=>me(jt)})}var Ws=h(Ps,2);{let ut=L(()=>{var At;return e(z).track==="sys"?"sys":((At=e(vr))==null?void 0:At.id)??""}),jt=L(()=>e(z).track===""||e(z).track==="sys");or(Ws,{label:"SECTION",get value(){return e(ut)},get options(){return e(oa)},get disabled(){return e(jt)},onchange:At=>_r(At)})}var Js=h(Ws,2);{let ut=L(()=>e(z).track==="sys"?"ACTION":"PARAM"),jt=L(()=>e(z).track==="");or(Js,{get label(){return e(ut)},get value(){return e(z).parameter_id},get options(){return e(Ra)},get disabled(){return e(jt)},onchange:At=>ye(qr=>{const Oa=qr.targets[e(we)];Oa.parameter_id=At,bt(Oa)})})}var qa=h(Js,2);{let ut=L(()=>e($).source.type==="none"?"absolute":e(z).mode),jt=L(()=>e($).source.type==="none"||e(z).track==="");or(qa,{label:"MODE",get value(){return e(ut)},get options(){return e(ns)},get disabled(){return e(jt)},onchange:At=>ye(qr=>{qr.targets[e(we)].mode=At})})}var $t=h(qa,2);let Zt;var Sa=y($t);{var Ua=ut=>{var jt=gv();S(ut,jt)},zt=ut=>{var jt=bv();S(ut,jt)};X(Sa,ut=>{var jt;(jt=e(d))!=null&&jt.active&&e(d).mode==="dst"?ut(Ua):ut(zt,-1)})}V(()=>{var ut,jt;return Zt=te($t,1,"learn-center-btn amber svelte-1l0tawc",null,Zt,{solid:((ut=e(d))==null?void 0:ut.active)&&e(d).mode==="dst","pulse-amber":((jt=e(d))==null?void 0:jt.active)&&e(d).mode==="dst"})}),P("click",$t,()=>Ye("dst")),Vr(3,Wr,()=>ha,()=>({duration:140})),S(Sr,Wr)};X(ai,Sr=>{e(Ge)&&Sr(rl)})}var Zl=h(rt,2);let si;var Ns=y(Zl);let li;var oi=y(Ns),Gi=ee(oi,!0),Vi=h(oi,2),ii=y(Vi),ra=ee(ii,!0),Dr=h(ii,2);{var ds=Sr=>{var Wr=Ul();let Ca;V(()=>Ca=te(Wr,0,"collapse-chevron svelte-1l0tawc",null,Ca,{open:e(Vn)})),S(Sr,Wr)};X(Dr,Sr=>{e(Y)||Sr(ds)})}var xl=h(Ns,2);{var Pl=Sr=>{var Wr=Lv(),Ca=y(Wr),Ps=y(Ca);{var Ws=qa=>{var $t=Er(),Zt=yn($t);{var Sa=At=>{var qr=gi(),Oa=y(qr);{let _s=L(()=>String(e(z).meta_arg??"cur"));or(Oa,{label:"TARGET SLOT",get value(){return e(_s)},get options(){return A},onchange:Ta=>ye(ss=>{ss.targets[e(we)].meta_arg=Ta==="cur"?"cur":Number(Ta)})})}S(At,qr)},Ua=At=>{var qr=gi(),Oa=y(qr);{let _s=L(()=>String(e(z).meta_arg??"cur"));or(Oa,{label:"SAVE SLOT",get value(){return e(_s)},get options(){return U},onchange:Ta=>ye(ss=>{ss.targets[e(we)].meta_arg=Ta==="cur"?"cur":Number(Ta)})})}S(At,qr)},zt=At=>{var qr=gi(),Oa=y(qr);{let _s=L(()=>String(e(z).meta_arg??1));or(Oa,{label:"SELECT SLOT",get value(){return e(_s)},get options(){return G},onchange:Ta=>ye(ss=>{ss.targets[e(we)].meta_arg=Number(Ta)})})}S(At,qr)},ut=At=>{var qr=kv(),Oa=yn(qr),_s=y(Oa);{let al=L(()=>e(z).meta_arg==="arm"?"arm":"safe");or(_s,{label:"SET VALUE",get value(){return e(al)},get options(){return $e},onchange:eo=>ye(Il=>{Il.targets[e(we)].meta_arg=eo})})}var Ta=h(Oa,2);let ss;var ui=h(y(Ta),2);let ci;V((al,eo,Il)=>{ce(Ta,"aria-checked",al),ss=te(Ta,1,"toggle-row svelte-1l0tawc",null,ss,{on:eo}),ci=te(ui,1,"toggle-track svelte-1l0tawc",null,ci,{on:Il})},[()=>!!e(z).mom,()=>!!e(z).mom,()=>!!e(z).mom]),P("click",Ta,()=>ye(al=>al.targets[e(we)].mom=!al.targets[e(we)].mom)),S(At,qr)},jt=At=>{var qr=gi(),Oa=y(qr);{let _s=L(()=>String(e(z).meta_arg??"cur"));or(Oa,{label:"SYNC MODE",get value(){return e(_s)},get options(){return Ve},onchange:Ta=>ye(ss=>{ss.targets[e(we)].meta_arg=Ta})})}S(At,qr)};X(Zt,At=>{e(Te).id==="meta.snap_load"||e(Te).id==="meta.morph"?At(Sa):e(Te).id==="meta.snap_save"?At(Ua,1):e(Te).id==="meta.snap_slot"&&e(z).mode==="trigger"?At(zt,2):e(Te).id==="meta.arm"&&e(z).mode==="set"?At(ut,3):e(Te).id==="meta.sync"&&At(jt,4)})}S(qa,$t)},Js=qa=>{const $t=L(()=>e(z).mode==="set"||e(z).mode==="glide"&&(!e(dn)||e($).source.type==="note")),Zt=L(()=>["pickup","absolute","scale"].includes(e(z).mode)&&!e(hn)||e(z).mode==="glide"&&(!e(dn)||e($).source.type==="note")),Sa=L(()=>e(z).mode==="glide"),Ua=L(()=>e(dn)&&["pickup","absolute","scale"].includes(e(z).mode)),zt=L(()=>e(hn)&&e(z).mode==="absolute"),ut=L(()=>e(z).mode==="nudge"),jt=L(()=>e(ve).machines&&!e(z).range_rel?e(ve):null),At=L(()=>Math.max(3,String(Math.max(Math.abs(e(Xt).lo),Math.abs(e(Xt).hi))).length)),qr=L(()=>!e(hn)&&e(z).mode!=="nudge");var Oa=Rv(),_s=yn(Oa),Ta=y(_s);{let Yn=L(()=>e(z).range_rel?"dMIN":"MIN");pa(Ta,{get label(){return e(Yn)},get value(){return e(z).min},get min(){return e(Xt).lo},get max(){return e(Xt).hi},get digits(){return e(At)},get disabled(){return e($t)},get guidedParam(){return e(jt)},formatValue:Wt,onchange:On=>ye(wt=>wt.targets[e(we)].min=On)})}var ss=h(Ta,2);{let Yn=L(()=>e($t)?e(z).range_rel?e(z).mode==="set"?"dVAL":"dTGT":e(z).mode==="set"?"VAL":"TARGET":e(z).range_rel?"dMAX":"MAX");pa(ss,{get label(){return e(Yn)},get value(){return e(z).max},get min(){return e(Xt).lo},get max(){return e(Xt).hi},get digits(){return e(At)},get guidedParam(){return e(jt)},formatValue:Wt,onchange:On=>ye(wt=>wt.targets[e(we)].max=On)})}var ui=h(ss,2);{var ci=Yn=>{{let On=L(()=>String(e(z).enc_scale??1));or(Yn,{label:"ENC STEP",get value(){return e(On)},get options(){return e(jr)},onchange:wt=>ye(br=>br.targets[e(we)].enc_scale=Number(wt))})}},al=Yn=>{{let On=L(()=>e(z).nudge_step??1),wt=L(()=>Math.min(64,Math.max(1,e(ve).max-e(ve).min)));pa(Yn,{label:"NUDGE STEP",get value(){return e(On)},min:1,get max(){return e(wt)},digits:3,onchange:br=>ye(Pr=>Pr.targets[e(we)].nudge_step=br)})}},eo=Yn=>{{let On=L(()=>e(z).curve??"linear"),wt=L(()=>!e(Zt));or(Yn,{label:"CURVE",get value(){return e(On)},get options(){return Aa},get disabled(){return e(wt)},onchange:br=>ye(Pr=>Pr.targets[e(we)].curve=br)})}};X(ui,Yn=>{e(zt)?Yn(ci):e(ut)?Yn(al,1):Yn(eo,-1)})}var Il=h(ui,2);{var Ud=Yn=>{{let On=L(()=>String(e(z).attr_beats??8));or(Yn,{label:"GLIDE RATE",get value(){return e(On)},get options(){return e(Ss)},onchange:wt=>ye(br=>br.targets[e(we)].attr_beats=Number(wt))})}},Bd=Yn=>{{let On=L(()=>e(z).attr_return?"back":"stay"),wt=L(()=>!e(Ua));or(Yn,{label:"ON RELEASE",get value(){return e(On)},get options(){return xs},get disabled(){return e(wt)},onchange:br=>ye(Pr=>Pr.targets[e(we)].attr_return=br==="back")})}};X(Il,Yn=>{e(Sa)?Yn(Ud):Yn(Bd,-1)})}var $d=h(Il,2);{var jd=Yn=>{var On=wv();let wt;var br=y(On),Pr=y(br);{let no=L(()=>!e(Zt)),Fl=L(()=>e($t)?e(Xt).lo:e(z).min),Qs=L(()=>e(z).curve??"linear");kc(Pr,{circular:!0,get dimmed(){return e(no)},get min(){return e(Fl)},get max(){return e(z).max},get domainMin(){return e(ve).min},get domainMax(){return e(ve).max},get curve(){return e(Qs)},get rangeRel(){return e(z).range_rel}})}var hr=h(br,2),Wa=y(hr),fs=ee(Wa,!0);V((no,Fl)=>{ce(On,"aria-checked",no),wt=te(On,1,"curve-center-badge curve-center-btn svelte-1l0tawc",null,wt,{"is-rel":Fl}),ce(On,"title",e(z).range_rel?"DELTA mode (dMIN / dMAX) — tap to switch to RANGE":"RANGE mode (MIN / MAX) — tap to switch to DELTA"),Q(fs,e(z).range_rel?"DELTA":"RANGE")},[()=>!!e(z).range_rel,()=>!!e(z).range_rel]),P("click",On,Fe),S(Yn,On)},Yd=Yn=>{var On=xv(),wt=y(On);{let br=L(()=>!e(Zt)),Pr=L(()=>e($t)?e(Xt).lo:e(z).min),hr=L(()=>e(z).curve??"linear");kc(wt,{circular:!0,get dimmed(){return e(br)},get min(){return e(Pr)},get max(){return e(z).max},get domainMin(){return e(ve).min},get domainMax(){return e(ve).max},get curve(){return e(hr)},get rangeRel(){return e(z).range_rel}})}S(Yn,On)};X($d,Yn=>{e(qr)?Yn(jd):Yn(Yd,-1)})}var Yu=h(_s,2);{var Gd=Yn=>{var On=Sv();let wt;var br=h(y(On),2);let Pr;V((hr,Wa,fs)=>{ce(On,"aria-checked",hr),wt=te(On,1,"toggle-row svelte-1l0tawc",null,wt,{on:Wa}),Pr=te(br,1,"toggle-track svelte-1l0tawc",null,Pr,{on:fs})},[()=>!!e(z).attr_return,()=>!!e(z).attr_return,()=>!!e(z).attr_return]),P("click",On,()=>ye(hr=>hr.targets[e(we)].attr_return=!hr.targets[e(we)].attr_return)),S(Yn,On)};X(Yu,Yn=>{e(z).mode==="glide"&&Yn(Gd)})}var Gu=h(Yu,2);{var Vd=Yn=>{var On=Tv();let wt;var br=h(y(On),2);let Pr;V((hr,Wa,fs)=>{ce(On,"aria-checked",hr),wt=te(On,1,"toggle-row svelte-1l0tawc",null,wt,{on:Wa}),Pr=te(br,1,"toggle-track svelte-1l0tawc",null,Pr,{on:fs})},[()=>!!e(z).invert,()=>!!e(z).invert,()=>!!e(z).invert]),P("click",On,()=>ye(hr=>hr.targets[e(we)].invert=!hr.targets[e(we)].invert)),S(Yn,On)};X(Gu,Yn=>{e(hn)&&e(z).mode==="absolute"&&Yn(Vd)})}var Vu=h(Gu,2);{var Hd=Yn=>{var On=Ev();let wt;var br=h(y(On),2);let Pr;V((hr,Wa,fs)=>{ce(On,"aria-checked",hr),wt=te(On,1,"toggle-row svelte-1l0tawc",null,wt,{on:Wa}),Pr=te(br,1,"toggle-track svelte-1l0tawc",null,Pr,{on:fs})},[()=>!!e(z).invert,()=>!!e(z).invert,()=>!!e(z).invert]),P("click",On,()=>ye(hr=>hr.targets[e(we)].invert=!hr.targets[e(we)].invert)),S(Yn,On)};X(Vu,Yn=>{e(z).mode==="toggle"&&Yn(Hd)})}var Hu=h(Vu,2);{var Kd=Yn=>{var On=Mv();let wt;var br=h(y(On),2);let Pr;V((hr,Wa,fs)=>{ce(On,"aria-checked",hr),wt=te(On,1,"toggle-row svelte-1l0tawc",null,wt,{on:Wa}),Pr=te(br,1,"toggle-track svelte-1l0tawc",null,Pr,{on:fs})},[()=>!!e(z).mom,()=>!!e(z).mom,()=>!!e(z).mom]),P("click",On,()=>ye(hr=>hr.targets[e(we)].mom=!hr.targets[e(we)].mom)),S(Yn,On)};X(Hu,Yn=>{e(z).mode==="set"&&Yn(Kd)})}var zd=h(Hu,2);{var Xd=Yn=>{var On=Av(),wt=yn(On);let br;var Pr=h(y(wt),2);let hr;var Wa=h(wt,2);let fs;var no=h(y(Wa),2);let Fl;V((Qs,Wd,Jd,Qd,Zd,e_)=>{ce(wt,"aria-checked",Qs),br=te(wt,1,"toggle-row svelte-1l0tawc",null,br,{on:Wd}),hr=te(Pr,1,"toggle-track svelte-1l0tawc",null,hr,{on:Jd}),ce(Wa,"aria-checked",Qd),fs=te(Wa,1,"toggle-row svelte-1l0tawc",null,fs,{on:Zd}),Fl=te(no,1,"toggle-track svelte-1l0tawc",null,Fl,{on:e_})},[()=>!!e(z).nudge_cycle,()=>!!e(z).nudge_cycle,()=>!!e(z).nudge_cycle,()=>!!e(z).invert,()=>!!e(z).invert,()=>!!e(z).invert]),P("click",wt,()=>ye(Qs=>Qs.targets[e(we)].nudge_cycle=!Qs.targets[e(we)].nudge_cycle)),P("click",Wa,()=>ye(Qs=>Qs.targets[e(we)].invert=!Qs.targets[e(we)].invert)),S(Yn,On)};X(zd,Yn=>{e(z).mode==="nudge"&&Yn(Xd)})}S(qa,Oa)};X(Ps,qa=>{e(z).track==="sys"&&e(Te)?qa(Ws):e(ve)&&qa(Js,1)})}Vr(3,Wr,()=>ha,()=>({duration:140})),S(Sr,Wr)};X(xl,Sr=>{e(Vn)&&Sr(Pl)})}V((Sr,Wr)=>{mr=te(rt,1,"collapse-group svelte-1l0tawc",null,mr,{open:e(Ge)}),_a=te(Mt,1,"collapse-head svelte-1l0tawc",null,_a,{"desktop-static":e(Y)}),ce(Mt,"tabindex",e(Y)?-1:0),ce(Mt,"aria-expanded",e(Ge)),Q(ta,Sr),si=te(Zl,1,"collapse-group svelte-1l0tawc",null,si,{open:e(Vn)}),li=te(Ns,1,"collapse-head svelte-1l0tawc",null,li,{"desktop-static":e(Y)}),ce(Ns,"tabindex",e(Y)?-1:0),Ns.disabled=e(M),ce(Ns,"aria-expanded",e(Vn)),Q(Gi,e(z).track==="sys"?"ACTION":"SHAPING"),Q(ra,Wr)},[()=>ar(e(z),e($).source),()=>Ut(e(z))]),P("click",Mt,()=>!e(Y)&&cn("target")),P("click",Ns,()=>!e(Y)&&cn("shaping")),S(ca,da)}),S(Sn,jn)};X(lr,Sn=>{e(z)&&e(l)&&Sn(Fr)})}var rs=h(Cr,2);{var Ts=Sn=>{var jn=Ov();let Nr;var ca=h(y(jn),2);{var da=rt=>{var mr=Ul();let Mt;V(()=>Mt=te(mr,0,"rail-chevron svelte-1l0tawc",null,Mt,{open:e(Ge)})),S(rt,mr)};X(ca,rt=>{e(z)&&e(l)&&rt(da)})}V(rt=>{Nr=te(jn,1,"surface-rail surface-rail-btn svelte-1l0tawc",null,Nr,{open:e(Ge)}),jn.disabled=!e(z)||!e(l),ce(jn,"aria-expanded",rt),ce(jn,"aria-label",e(Ge)?"Collapse Target controls":"Expand Target controls")},[()=>!!(e(z)&&e(l))&&e(Ge)]),P("click",jn,()=>cn("target")),S(Sn,jn)},Or=Sn=>{var jn=Nv();S(Sn,jn)};X(rs,Sn=>{e(Y)?Sn(Ts):Sn(Or,-1)})}V(()=>{ce(Tt,"aria-checked",e($).source.type==="none"),xr=te(Tt,1,"toggle-row svelte-1l0tawc",null,xr,{on:e($).source.type==="none"}),Dn=te(Qt,1,"toggle-track svelte-1l0tawc",null,Dn,{on:e($).source.type==="none"}),Et.disabled=e(we)<=0,za.disabled=e(we)>=e($).targets.length-1}),P("click",Tt,()=>{var Sn;return xt(((Sn=e($))==null?void 0:Sn.source.type)!=="none")}),P("click",Et,()=>Ee(e(we)-1)),P("pointerdown",Nt,_e),P("pointermove",Nt,xe),P("pointerup",Nt,Qe),kt("pointercancel",Nt,Qe),P("click",Nt,H),P("contextmenu",Nt,Sn=>Sn.preventDefault()),P("click",za,()=>Ee(e(we)+1)),P("click",$n,la),S(W,nn)},$$slots:{default:!0}})}),V(()=>{ze=te(ue,1,"subnav-primary svelte-1l0tawc",null,ze,{"is-dirty":e(le)}),u=te(s,1,"subnav-btn detail-lead-btn svelte-1l0tawc",null,u,{"is-cancel":e(le)}),ce(s,"aria-label",e(le)?"Cancel edits":e(K)?"Close mapping editor":"Back to mappings list"),Q(m,e(le)?"CANCEL":e(K)?"CLOSE":"← BACK"),Q(re,e($).name||(e(He)?"NEW MAPPING":`M${(e(he)??0)+1}`)),je.disabled=!e(le)}),P("click",s,()=>{e(le)?oe():e(K)?Le():f(q,"list")}),P("click",x,()=>f(Ae,!0)),P("click",je,Be),S(_,w)};X(Qn,_=>{e($)?e(Ae)?_(Lr,1):_(La,-1):_(Jt)})}V(()=>{Ht=te(sr,1,"ctrl-shell svelte-1l0tawc",null,Ht,{"show-detail":e(q)==="detail"}),fr=te(Gt,1,"subnav-btn step-1 svelte-1l0tawc",null,fr,{"follow-on":e(b)}),pr=te(Un,1,"subnav-btn step-2 svelte-1l0tawc",null,pr,{"watch-rec":e(ie)}),ce(Un,"aria-pressed",e(ie)),ce(Un,"title",e(ie)?"Stop listening for Digitakt II knobs":"Bulk Watch Learn: turn knobs on Digitakt II to auto-add watch-only mappings")}),P("click",Gt,vn),P("click",Un,Hr),P("click",Xr,Ne),S(a,sr),ba()}Za(["click","pointerdown","pointermove","pointerup","contextmenu","keydown"]);var qv=O('<span class="hdr-flt-badge tabular svelte-1qq7y6g"> </span>'),Uv=O('<span class="subnav-title truncate svelte-1qq7y6g">FEEDBACK MAPPINGS</span> <span class="hdr-hold-cue svelte-1qq7y6g"><!> <span aria-hidden="true">▾</span></span>',1),Bv=O('<span class="filter-label svelte-1qq7y6g">FILTER LIST</span>'),$v=O('<button type="button" class="active-chip svelte-1qq7y6g"><span> </span><span class="chip-x svelte-1qq7y6g">×</span></button>'),jv=O('<button type="button" class="filter-act-btn fstep-2 svelte-1qq7y6g">CLEAR</button>'),Yv=O('<div class="filter-inline svelte-1qq7y6g"><div class="filter-chips-wrap svelte-1qq7y6g"><!></div> <div class="filter-actions svelte-1qq7y6g"><button type="button" class="filter-act-btn fstep-1 svelte-1qq7y6g">+ ADD</button> <!></div></div>'),ro=O('<button type="button"> </button>'),Gv=O('<span class="filter-empty svelte-1qq7y6g">NO CC LED RULES YET</span>'),Vv=O('<span class="filter-empty svelte-1qq7y6g">NO NOTE LED RULES YET</span>'),Hv=O('<div class="picker-values svelte-1qq7y6g"><!></div>'),Kv=O('<div class="picker-cats svelte-1qq7y6g"><!> <button type="button" class="cat-done svelte-1qq7y6g" title="Close filter picker">DONE</button></div> <!>',1),zv=O('<div class="subnav-left svelte-1qq7y6g"><button type="button" class="subnav-btn subnav-back-always svelte-1qq7y6g" aria-label="Exit batch edit">←</button> <span class="subnav-title subnav-title-pad truncate svelte-1qq7y6g"> </span></div> <div class="subnav-actions svelte-1qq7y6g"><button type="button" class="subnav-btn step-1 svelte-1qq7y6g" title="Select or deselect all rules matching current filter"> </button> <button type="button" class="subnav-btn step-2 svelte-1qq7y6g"> </button> <button type="button" class="subnav-btn svc-danger svelte-1qq7y6g">DEL</button></div>',1),Xv=O('<div class="subnav-left svelte-1qq7y6g"><span class="batch-label svelte-1qq7y6g">EDIT LIST</span></div> <div class="subnav-actions svelte-1qq7y6g"><button type="button" class="subnav-btn select-trigger svelte-1qq7y6g" title="Start batch edit for filtered feedback rules">START</button></div>',1),Wv=O('<div class="subnav-drawer svelte-1qq7y6g"><div><!></div> <div><!></div></div>'),Jv=O('<div class="empty-list svelte-1qq7y6g"> </div>'),Qv=O('<button type="button"><span class="led-bar svelte-1qq7y6g"></span></button>'),Zv=O('<span class="row-hold-fill svelte-1qq7y6g"></span>'),eg=O("<span> </span>"),Sc=O('<span class="dest-code truncate svelte-1qq7y6g"> </span>'),ng=O('<span class="row-draft-badge svelte-1qq7y6g">DRAFT</span>'),tg=O('<div class="row-edit-meta svelte-1qq7y6g" aria-hidden="true"><!> <span class="row-edit-arrow svelte-1qq7y6g">▸</span></div>'),rg=O('<div class="row-actions svelte-1qq7y6g"><button type="button" class="ra-btn ra-clone svelte-1qq7y6g">CLONE</button> <button type="button" class="ra-btn ra-del svelte-1qq7y6g">DEL</button></div>'),ag=O('<article><div class="rule-row-shell svelte-1qq7y6g"><!> <div role="button" tabindex="0"><!> <!> <div class="rule-src svelte-1qq7y6g"><span class="src-code svelte-1qq7y6g"> </span> <span class="arrow svelte-1qq7y6g">→</span></div> <div class="rule-dests svelte-1qq7y6g"></div> <!></div></div> <!></article>'),sg=O('<article class="rule-item draft-row svelte-1qq7y6g" data-draft-row="true"><div class="rule-row-shell svelte-1qq7y6g"><div class="led-bypass-btn draft-led svelte-1qq7y6g" aria-hidden="true"><span class="led-bar svelte-1qq7y6g"></span></div> <div class="rule-row draft-card-row svelte-1qq7y6g" role="status" aria-label="New feedback rule draft"><div class="rule-src svelte-1qq7y6g"><span class="src-code svelte-1qq7y6g"> </span> <span class="arrow svelte-1qq7y6g">→</span></div> <div class="rule-dests svelte-1qq7y6g"></div> <div class="row-edit-meta svelte-1qq7y6g" aria-hidden="true"><span class="row-draft-badge svelte-1qq7y6g">DRAFT</span> <span class="row-edit-arrow svelte-1qq7y6g">▸</span></div></div></div></article>'),lg=O('<div class="hud-legend svelte-1qq7y6g" aria-hidden="true"> </div> <!> <!>',1),og=O('<div class="list-body svelte-1qq7y6g"><!></div>'),ig=O('<div class="empty-detail svelte-1qq7y6g"><div class="empty-title svelte-1qq7y6g">SELECT OR CREATE A FEEDBACK RULE</div> <button type="button" class="primary">+ NEW RULE</button></div>'),ug=O('<span class="dirty-star svelte-1qq7y6g">*</span>'),ao=ti('<svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg>'),cg=O('<span class="learn-main svelte-1qq7y6g">TURN</span> <span class="learn-sub svelte-1qq7y6g">ESC</span>',1),dg=O('<span class="learn-main svelte-1qq7y6g">LEARN</span> <span class="learn-sub svelte-1qq7y6g">DT2</span>',1),_g=O('<div class="collapse-body svelte-1qq7y6g"><div class="source-quad svelte-1qq7y6g"><!> <!> <!> <div class="now-tile svelte-1qq7y6g" aria-label="Live parameter value and domain"><div class="now-inner svelte-1qq7y6g"><span class="now-val tabular truncate svelte-1qq7y6g"> </span> <span class="now-lbl tabular truncate svelte-1qq7y6g"> </span></div></div> <button type="button" title="Learn DT2 source parameter"><!></button></div></div>'),fg=O('<button type="button"><span class="surface-rail-label svelte-1qq7y6g">SOURCE</span> <!></button>'),pg=O('<div class="surface-rail svelte-1qq7y6g" aria-hidden="true"><span class="surface-rail-label svelte-1qq7y6g">SOURCE</span></div>'),mg=O('<span class="dest-center-count tabular svelte-1qq7y6g"> </span>'),hg=O('<span><span class="dest-center-val truncate svelte-1qq7y6g"> </span> <!></span>'),vg=O('<span class="dest-center-sub truncate svelte-1qq7y6g"> </span>'),gg=O('<button type="button" class="dest-strip-act act-del svelte-1qq7y6g" title="Remove current LED target" aria-label="Remove current LED target">−</button>'),bg=O('<span class="learn-main svelte-1qq7y6g">PRESS</span> <span class="learn-sub svelte-1qq7y6g">ESC</span>',1),yg=O('<span class="learn-main svelte-1qq7y6g">LEARN</span> <span class="learn-sub svelte-1qq7y6g">LED</span>',1),kg=O('<div class="collapse-body svelte-1qq7y6g"><div class="source-quad svelte-1qq7y6g"><!> <!> <!> <!> <button type="button" title="Learn LED output from MIDI controller"><!></button></div></div>'),Tc=O("<!> <!>",1),wg=O('<div class="collapse-body svelte-1qq7y6g"><div class="shaping-stack svelte-1qq7y6g"><div class="source-quad svelte-1qq7y6g"><!> <!> <!></div> <button type="button" role="switch"><span class="toggle-label svelte-1qq7y6g">INVERT LED</span> <span aria-hidden="true"><span class="toggle-thumb svelte-1qq7y6g"></span></span></button></div></div>'),xg=O('<div class="collapse-pair svelte-1qq7y6g"><div data-panel="midi"><button type="button"><span class="collapse-title svelte-1qq7y6g">MIDI OUT</span> <span class="collapse-right svelte-1qq7y6g"><span class="collapse-summary tabular truncate svelte-1qq7y6g"> </span> <!></span></button> <!></div> <div data-panel="shaping"><button type="button"><span class="collapse-title svelte-1qq7y6g">SHAPING</span> <span class="collapse-right svelte-1qq7y6g"><span class="collapse-summary tabular truncate svelte-1qq7y6g"> </span> <!></span></button> <!></div></div>'),Sg=O('<button type="button"><span class="surface-rail-label svelte-1qq7y6g">TARGET</span> <!></button>'),Tg=O('<div class="surface-rail svelte-1qq7y6g" aria-hidden="true"><span class="surface-rail-label svelte-1qq7y6g">TARGET</span></div>'),Eg=O('<div class="detail-body svelte-1qq7y6g"><div class="inspector-grid svelte-1qq7y6g"><section class="surface-block surface-src svelte-1qq7y6g"><div class="surface-stack svelte-1qq7y6g"><div data-panel="source"><button type="button"><span class="collapse-title svelte-1qq7y6g">PARAM</span> <span class="collapse-right svelte-1qq7y6g"><span class="collapse-summary tabular truncate svelte-1qq7y6g"> </span> <!></span></button> <!></div></div> <!></section> <section class="surface-block surface-dest svelte-1qq7y6g"><div class="surface-stack svelte-1qq7y6g"><div class="dest-carousel svelte-1qq7y6g"><button type="button" class="dest-nav-btn svelte-1qq7y6g" aria-label="Previous LED target">◂</button> <button type="button" class="dest-center-btn svelte-1qq7y6g" title="Tap for LED targets list • Swipe left/right to switch"><!> <!></button> <button type="button" class="dest-nav-btn svelte-1qq7y6g" aria-label="Next LED target">▸</button> <!> <button type="button" class="dest-strip-act act-add svelte-1qq7y6g" title="Add LED target" aria-label="Add LED target">+</button></div> <!> <button type="button" class="test-led-row svelte-1qq7y6g"><span>TEST LED</span> <span class="test-led-sub svelte-1qq7y6g">PULSE</span></button></div> <!></section></div></div>'),Mg=O('<header class="subnav svelte-1qq7y6g"><div><div class="subnav-left svelte-1qq7y6g"><button type="button"> </button> <button type="button" class="name-trigger svelte-1qq7y6g" title="Tap to rename feedback rule"><span class="subnav-title truncate svelte-1qq7y6g"> <!></span> <span class="rename-glyph svelte-1qq7y6g" aria-hidden="true">RENAME</span></button></div> <div class="subnav-actions svelte-1qq7y6g"><button type="button" class="subnav-btn svc-save svelte-1qq7y6g">SAVE</button></div></div></header> <!>',1),Ag=O('<div><section class="list-pane svelte-1qq7y6g"><header class="subnav svelte-1qq7y6g"><div class="subnav-primary svelte-1qq7y6g"><div class="subnav-left svelte-1qq7y6g"><!></div> <div class="subnav-actions svelte-1qq7y6g"><button type="button" class="subnav-btn step-1 svelte-1qq7y6g" title="Push all current LED states to controllers">PUSH</button> <button type="button" class="subnav-btn svc-accent svelte-1qq7y6g">+ NEW</button></div></div> <!></header> <!></section> <section class="detail-pane svelte-1qq7y6g"><!></section></div>');function Rg(a,n){ga(n,!0);const r=L(()=>E.snapshot),l=L(()=>E.catalog),o=L(()=>{var A;return((A=e(r))==null?void 0:A.feedback_rules)??[]}),d=L(()=>{var A;return(A=e(r))==null?void 0:A.learn});let p=de(Ir([])),v=de(!1),g=de("port"),k=de(!1),b=de(!1),T=de(Ir([]));function q(){e(k)?(f(k,!1),f(v,!1),e(b)&&qn()):f(k,!0)}let j=de("list"),K=de(Ir(typeof window<"u"?window.matchMedia("(max-width: 859px)").matches:!0)),Y=de(Ir(typeof window<"u"?window.matchMedia("(orientation: landscape)").matches:!1)),F=de(Ir(typeof window<"u"?window.matchMedia("(min-width: 1024px)").matches:!1));const fe=L(()=>e(Y)||!e(K));let ie=de(null),D=de(null),pe=de(!1),ke=de(null),ae=de(!1),Ie=de(0),$=de(0),He=de("none"),he=de(0),le=de(!1),De=de(null),we=de(null);const be=L(()=>e(F)?e(De)==="midi"||e(De)==="shaping":e(De)==="midi"),Ke=L(()=>e(F)&&e(De)==="midi"||e(De)==="shaping");function qe(A){if(e(F)&&(A==="midi"||A==="shaping")){f(De,e(De)==="midi"||e(De)==="shaping"?null:"midi",!0);return}f(De,e(De)===A?null:A,!0)}Vs(()=>{const A=window.matchMedia("(max-width: 859px)"),U=window.matchMedia("(orientation: landscape)"),G=window.matchMedia("(min-width: 1024px)"),$e=()=>{f(K,A.matches,!0),f(Y,U.matches,!0),f(F,G.matches,!0)};return $e(),A.addEventListener("change",$e),U.addEventListener("change",$e),G.addEventListener("change",$e),E.draftLeaveGuard=()=>e(ae)?{title:"DISCARD DRAFT?",message:"Discard unsaved edits to this feedback rule?",onDiscard:()=>{E.stopLearn(),f(ae,!1),f(pe,!1)}}:null,()=>{A.removeEventListener("change",$e),U.removeEventListener("change",$e),G.removeEventListener("change",$e)}}),cr(()=>{E.hideBottomBar=!e(Y)&&(e(K)&&e(j)==="detail"||e(ae))}),Hs(()=>{E.hideBottomBar=!1,E.draftLeaveGuard=null,Rn(),fn&&(clearTimeout(fn),fn=null)}),cr(()=>{const A=e(De),U=e(we);if(!A||!U)return;const G=setTimeout(()=>{const $e=U.querySelector(`[data-panel="${A}"]`);if(!$e)return;const Ve=U.getBoundingClientRect(),mt=$e.getBoundingClientRect();if(mt.top<Ve.top||mt.bottom>Ve.bottom){const Cn=U.scrollTop+(mt.top-Ve.top);U.scrollTo({top:Math.max(0,Cn),behavior:"smooth"})}},160);return()=>clearTimeout(G)});let Oe="";function We(A){return JSON.stringify({id:A.id,name:A.name,enabled:A.enabled,source:A.source,dests:A.dests})}cr(()=>{const A=E.selectedFeedbackIdx;if(!(e(ae)||e(pe)))if(A!==null&&e(o)[A]){const U=e(o)[A],G=We(U),$e=e(D)!==null&&e(ke)===A&&e(D).id===U.id;if($e&&G===Oe)return;sn(A,$e)}else f(D,null),f(ke,null),Oe=""});function sn(A,U=!1){const G=e(o)[A];if(!G)return;const $e=JSON.parse(JSON.stringify({id:G.id,name:G.name,enabled:G.enabled,source:G.source,dests:G.dests}));Oe=We(G),f(D,$e,!0),f(pe,!1),f(ke,A,!0),f(ae,!1),f(le,!1),U?f($,Math.max(0,Math.min(e($),Math.max(0,$e.dests.length-1))),!0):(f(Ie,e(Ie)+1),f($,0),f(De,null))}function Ge(A){if(!e(pe)&&e(ke)===A&&e(D)!==null){f(j,"detail");return}if(e(ae)){E.askConfirm({title:"DISCARD DRAFT?",message:"Discard unsaved edits to this feedback rule?",confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{E.stopLearn(),f(ae,!1),f(pe,!1),E.selectedFeedbackIdx=A,sn(A),f(j,"detail")}});return}E.stopLearn(),E.selectedFeedbackIdx=A,sn(A),f(j,"detail")}function cn(){return{port:null,port_name:null,type:"note",channel:1,number:0,mode:"gate",min:0,max:127,threshold:1,out_val:127,invert:!1}}function Ae(){if(e(ae)){E.showToast("Save or Cancel current draft first","warn");return}e(b)&&qn(),E.stopLearn(),f(D,{id:0,name:"",enabled:!0,source:{track:"",parameter_id:""},dests:[cn()]},!0),f(Ie,e(Ie)+1),f(pe,!0),f(ke,null),f(ae,!0),f(le,!1),f($,0),f(De,null),f(j,"detail")}function Je(){E.stopLearn(),E.selectedFeedbackIdx=null,f(D,null),f(ke,null),f(pe,!1),f(ae,!1),f(le,!1),f(De,null),Oe="",f(j,"list")}function Z(){const A=e(pe);E.stopLearn(),f(ae,!1),f(pe,!1),f(le,!1),E.selectedFeedbackIdx!==null&&e(o)[E.selectedFeedbackIdx]?(sn(E.selectedFeedbackIdx),A&&f(j,"list")):(E.selectedFeedbackIdx=null,f(D,null),f(ke,null),f(De,null),Oe="",f(j,"list")),E.showToast(A?"New rule cancelled":"Changes reverted","info")}function i(){var U;if(!e(D))return;if(!e(D).source.track||!e(D).source.parameter_id){E.showToast("Pick or Learn a DT2 / SYS Source first","warn");return}E.stopLearn();const A={...e(D),name:(e(D).name||"").trim().toUpperCase()};if(e(pe)||e(ke)===null){E.addFeedback(A),f(pe,!1),f(ae,!1);const G=(((U=E.snapshot)==null?void 0:U.feedback_rules.length)??1)-1;f(ke,G),E.selectedFeedbackIdx=G,sn(G),E.showToast("Feedback rule created","ok")}else E.replaceFeedback(e(ke),A),f(ae,!1),sn(e(ke),!0),E.showToast("Feedback rule saved","ok")}function c(A){e(D)&&(A(e(D)),f(ae,!0))}const R=L(()=>{var A,U;return((A=e(D))==null?void 0:A.dests[e($)])??((U=e(D))==null?void 0:U.dests[0])??null}),N=L(()=>{if(!e(l)||!e(D))return null;if(e(D).source.track==="sys")return e(l).sys_states.find(A=>A.id===e(D).source.parameter_id)??null;for(const A of e(l).dt2_sections){const U=A.params.find(G=>G.id===e(D).source.parameter_id);if(U)return U}return null}),ne=L(()=>{var A;return((A=e(N))==null?void 0:A.min)??0}),Re=L(()=>{var A;return((A=e(N))==null?void 0:A.max)??127}),Ne=L(()=>{if(!e(l)||!e(D))return[];const A=e(D).source.track==="fx";return e(l).dt2_sections.filter(U=>U.is_fx===A)});function Le(A){var U;if((U=e(d))!=null&&U.active&&e(d).mode===A){E.stopLearn();return}E.startLearn(A,G=>{A==="fdbk_src"&&G.parameter_id?(c($e=>{$e.source.track=G.track??1,$e.source.parameter_id=G.parameter_id}),E.showToast(`FDBK SRC: ${G.track} ${G.parameter_id}`,"ok")):A==="fdbk_dst"&&(c($e=>{const Ve=$e.dests[e($)];Ve&&(Ve.port=G.port??Ve.port,Ve.port_name=G.port_name??Ve.port_name,Ve.type=G.type==="note"?"note":"cc",Ve.channel=G.channel??1,Ve.number=G.number??0)}),E.showToast(`LED DST LEARNED (CH${G.channel} #${G.number})`,"ok"))})}function oe(){c(A=>{A.dests.push(cn()),f(He,"left"),f(he,e(he)+1),f($,A.dests.length-1)})}function ge(A){!e(D)||e(D).dests.length<=1||c(U=>{U.dests.splice(A,1),f(He,"right"),f(he,e(he)+1),f($,Math.max(0,Math.min(e($),U.dests.length-1)),!0)})}function Be(A){if(!e(D))return;const U=Math.max(0,Math.min(e(D).dests.length-1,A));U!==e($)&&(f(He,U>e($)?"left":"right",!0),f(he,e(he)+1),f($,U,!0))}const ye=L(()=>{const A=new Map;if(!e(l))return A;for(const U of e(l).dt2_sections)for(const G of U.params)A.set(G.id,G);return A}),z=[{value:"",code:"---",label:"Unassigned (Select or LEARN DT2)"},{value:"sys",code:"SYS",label:"System Greipr State"},{value:"current",code:"CUR",label:"Active Track (Current)"},{value:"auto",code:"AUT",label:"Auto Channel"},{value:"fx",code:"FX",label:"Global FX Channel"},...Array.from({length:16},(A,U)=>({value:String(U+1),code:`T${xe(U+1)}`,label:`Track ${U+1}`}))],ve=[{value:"note",code:"NOTE",label:"Note (LED Pad / Button)"},{value:"cc",code:"CCAB",label:"CC (LED Ring / Meter)"}],Te=[{value:"value",code:"VAL",label:"Value — Scale 0..127"},{value:"gate",code:"GAT",label:"Gate — On/Off Threshold"},{value:"range",code:"RNG",label:"Range — Active Window"}],hn=L(()=>!e(D)||e(D).source.track===""||e(D).source.track==="sys"||e(Ne).length===0?null:e(Ne).find(A=>A.params.some(U=>U.id===e(D).source.parameter_id))??e(Ne)[0]),dn=L(()=>!e(D)||e(D).source.track===""?[{value:"",code:"---",label:"Select Track First"}]:e(D).source.track==="sys"?[{value:"sys",code:"SYS",label:"System Greipr States"}]:e(Ne).map(A=>({value:A.id,code:Ls(A.id),label:Ni(A.id,A.label)}))),Zn=L(()=>{if(!e(D)||!e(l)||e(D).source.track==="")return[{value:"",code:"---",label:"Select Track First"}];if(e(D).source.track==="sys")return e(l).sys_states.map(U=>({value:U.id,code:aa(U.id,U.short),label:Rl(U.id,U.label)}));const A=e(hn);return A?A.params.map(U=>({value:U.id,code:aa(U.id,U.short),label:`${Rl(U.id,U.label)} (CC ${U.cc})`})):[{value:"",code:"---",label:"No Parameters"}]}),xt=L(()=>{var U;const A=[{value:"0",code:"NONE",label:"None (Output Disabled)"}];for(const G of E.ports)G.slot!==null&&!G.isDt2&&A.push({value:String(G.slot),code:`P${xe(G.slot)}`,label:G.name});return(U=e(R))!=null&&U.port&&!E.ports.some(G=>{var $e;return G.slot===(($e=e(R))==null?void 0:$e.port)})&&A.push({value:String(e(R).port),code:`P${xe(e(R).port)}`,label:`${e(R).port_name||"Offline"} (Offline)`}),A});function yr(A){if(!e(l))return;if(!A){c(G=>{G.source.track="",G.source.parameter_id=""});return}const U=A==="fx"||A==="auto"||A==="current"||A==="sys"?A:Number(A);c(G=>{var $e;if(G.source.track=U,U==="sys")G.source.parameter_id=(($e=e(l).sys_states[0])==null?void 0:$e.id)??"sys.armed";else if(U==="fx"){const Ve=e(l).dt2_sections.find(mt=>mt.is_fx);Ve!=null&&Ve.params[0]&&(G.source.parameter_id=Ve.params[0].id)}else(!G.source.parameter_id||G.source.parameter_id.startsWith("sys."))&&(G.source.parameter_id="track.mute")})}function St(A){const U=e(Ne).find(G=>G.id===A);!U||!U.params[0]||c(G=>{G.source.parameter_id=U.params[0].id})}function gt(A){c(U=>{const G=U.dests[e($)];G&&(G.mode=A,A==="range"?(G.min=e(ne),G.max=e(Re)):(G.min=0,G.max=127))})}function Mr(A){var mt;if(!A.source.track||!A.source.parameter_id)return"UNASSIGNED";if(A.source.track==="sys"){const Cn=(mt=e(l))==null?void 0:mt.sys_states.find(vr=>vr.id===A.source.parameter_id);return`SYS · ${aa(A.source.parameter_id,Cn==null?void 0:Cn.short)}`}const U=A.source.track==="fx"?"FX":A.source.track==="current"?"CUR":A.source.track==="auto"?"AUT":`T${xe(Number(A.source.track))}`,G=e(ye).get(A.source.parameter_id),$e=Ls(G==null?void 0:G.section),Ve=aa(A.source.parameter_id,G==null?void 0:G.short);return`${U} · ${$e} · ${Ve}`}function Hr(A){var mt;if(!A.source.track||!A.source.parameter_id)return"---";if(A.source.track==="sys"){const Cn=(mt=e(l))==null?void 0:mt.sys_states.find(vr=>vr.id===A.source.parameter_id);return`SYS: ${aa(A.source.parameter_id,Cn==null?void 0:Cn.short)}`}const U=e(ye).get(A.source.parameter_id),G=Ls(U==null?void 0:U.section),$e=aa(A.source.parameter_id,U==null?void 0:U.short);return A.source.track==="fx"?`FX|${G}|${$e}`:`${A.source.track==="current"?"CUR":A.source.track==="auto"?"AUT":`T${A.source.track}`}: ${G}: ${$e}`}function Ye(A){const U=A.port?String(A.port):"*",G=A.type==="note"?"N":"CC",$e=Number(A.number??0),Ve=Number(A.channel??1),mt=(A.mode??"val").slice(0,3).toUpperCase();return`P${U} ${G}${$e} ch${Ve} [${mt}]`}function bt(A){const U=A.port?`P${xe(A.port)}`:"NONE",G=A.type==="note"?"NT":"CC",$e=String(A.number||0).padStart(3,"0");return`${U} · ${G}${$e}`}function sa(A){const U=A.port?`P${xe(A.port)}`:"No Port",G=A.type==="note"?"Note":"CC",$e=`CH${xe(A.channel||1)}`,Ve=String(A.number||0).padStart(3,"0"),mt=A.mode==="value"?"VAL":A.mode==="range"?"RNG":"GAT";return`${U} · ${$e} · ${G} ${Ve} (${mt})`}function la(A){const U=A.port?`P${xe(A.port)}`:"NONE",G=`CH${xe(A.channel||1)}`,$e=A.type==="note"?"NOTE":"CCAB",Ve=String(A.number||0).padStart(3,"0");return`${U} · ${G} · ${$e} ${Ve}`}function J(A){const U=A.invert?" · INV":"";return A.mode==="value"?`VAL · ${A.min}..${A.max}${U}`:A.mode==="range"?`RNG · ${A.min}..${A.max}${U}`:`GAT · THR ${A.threshold??1}${U}`}function Ee(){if(!e(D))return;const A=e(D).dests.map((U,G)=>({value:String(G),code:xe(G+1),label:sa(U)}));E.openSelect({title:"LED TARGETS",value:String(e($)),options:A,onSelect:U=>{var $e;const G=Number(U);!Number.isNaN(G)&&G>=0&&G<((($e=e(D))==null?void 0:$e.dests.length)??0)&&Be(G)}})}let ft=!1,Yt=0,dr=-1,Lt=!1;function Kr(A){ft=!0,Lt=!1,Yt=A.clientX,dr=A.pointerId,A.currentTarget.setPointerCapture(A.pointerId)}function Jr(A){if(!ft||A.pointerId!==dr||!e(D)||e(D).dests.length<=1)return;const U=A.clientX-Yt;Math.abs(U)>=34&&(Lt=!0,Yt=A.clientX,Be(e($)+(U<0?1:-1)))}function Qr(A){!ft||A.pointerId!==dr||(ft=!1,dr=-1)}function _e(){if(Lt){Lt=!1;return}Ee()}function xe(A){return String(Math.max(0,Math.floor(A))).padStart(2,"0")}const Qe=[...Array.from({length:16},(A,U)=>[String(U+1),`T${U+1}`]),["current","CUR"],["auto","AUT"],["fx","FX"],["sys","SYS"]],H=L(()=>{const A=new Set([1,2,3,4]);for(const U of e(o))for(const G of U.dests)G.port&&G.port>0&&A.add(G.port);return Array.from(A).sort((U,G)=>U-G)}),me=L(()=>{const A=new Set;for(const U of e(o))for(const G of U.dests)G.type==="cc"&&G.number!==void 0&&A.add(G.number);return Array.from(A).sort((U,G)=>U-G)}),Fe=L(()=>{const A=new Set;for(const U of e(o))for(const G of U.dests)G.type==="note"&&G.number!==void 0&&A.add(G.number);return Array.from(A).sort((U,G)=>U-G)});function tn(A,U){return e(p).some(G=>G.category===A&&G.value===U)}function Ue(A,U,G){const $e=`${A}:${U}`;e(p).some(Ve=>Ve.id===$e)?f(p,e(p).filter(Ve=>Ve.id!==$e),!0):f(p,[...e(p),{id:$e,category:A,value:U,label:G}],!0)}function Hn(A){f(p,e(p).filter(U=>U.id!==A),!0)}function Nn(){f(p,[],!0)}function Gn(A,U){if(U.category==="port"){const G=Number(U.value);return A.dests.some($e=>($e.port??0)===G)}return U.category==="tracks"?String(A.source.track)===U.value:U.category==="cc"?A.dests.some(G=>G.type==="cc"&&String(G.number??0)===U.value):U.category==="note"?A.dests.some(G=>G.type==="note"&&String(G.number??0)===U.value):!0}const ln=L(()=>{if(e(p).length===0)return e(o).map((U,G)=>({r:U,index:G}));const A=new Map;for(const U of e(p)){const G=A.get(U.category)??[];G.push(U),A.set(U.category,G)}return e(o).map((U,G)=>({r:U,index:G})).filter(({r:U})=>{for(const G of A.values())if(!G.some($e=>Gn(U,$e)))return!1;return!0})}),Tn=L(()=>e(fe)&&!e(b)&&e(pe)&&e(D)!==null);cr(()=>{const A=e(fe),U=e(Tn),G=e(ke),$e=e(ie);if(!A||!$e||!U&&G===null)return;const Ve=requestAnimationFrame(()=>{const mt=U?$e.querySelector('[data-draft-row="true"]'):$e.querySelector(`[data-rule-index="${G}"]`);mt==null||mt.scrollIntoView({block:"nearest",behavior:"smooth"})});return()=>cancelAnimationFrame(Ve)});const Mn=L(()=>e(ln).filter(({r:A})=>e(T).includes(A.id))),B=L(()=>e(ln).length>0&&e(Mn).length===e(ln).length),Pn=L(()=>e(Mn).some(({r:A})=>!A.enabled));function _n(){Rn(),f(Wn,null),f(b,!0),f(T,[],!0)}function qn(){f(b,!1),f(T,[],!0)}function ct(A){e(T).includes(A)?f(T,e(T).filter(U=>U!==A),!0):f(T,[...e(T),A],!0)}function Ct(){const A=e(ln).map(({r:U})=>U.id);e(B)?f(T,e(T).filter(U=>!A.includes(U)),!0):f(T,Array.from(new Set([...e(T),...A])),!0)}function zn(){const A=e(Mn).map(({index:U})=>U);A.length!==0&&E.setFeedbacksEnabled(A,e(Pn))}function en(){const A=e(Mn).map(({index:G})=>G);if(A.length===0)return;const U=A.length;E.askConfirm({title:`DELETE ${U} RULE${U===1?"":"S"}?`,message:`Permanently delete ${U} selected feedback rule${U===1?"":"s"}?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{E.deleteFeedbacks(A),qn()}})}const Se=L(()=>!e(D)||e(D).dests.length===0?{enabled:!1,reason:"Add an LED destination first"}:e(D).dests.some(U=>U.port!==null&&U.port!==void 0)?{enabled:!0,reason:"Send test LED pulse to controller"}:{enabled:!1,reason:"Select a MIDI output port on an LED destination first"});function Ze(A){var $e;f(le,!1);const U=A.trim().toUpperCase(),G=((($e=e(D))==null?void 0:$e.name)||"").trim().toUpperCase();U!==G&&c(Ve=>{Ve.name=U})}const kn=550,Kn=140,at=10;let Wn=de(null),Xn=de(null),In=de(0),xn=0,An=0,st=!1,rn=-1,vn=null,et=0,gn=0,Jn=!1,nr=-1,yt=0,fn=null;function Rn(){xn&&(cancelAnimationFrame(xn),xn=0),f(Xn,null),f(In,0)}function Ln(A){const U=e(o)[A];if(!U)return;if(e(b)){ct(U.id);return}e(Wn)!==null&&e(Wn)!==U.id&&f(Wn,null);const G=performance.now(),$e=e(K)&&!e(Y);if(nr===A&&G-yt<320){fn&&(clearTimeout(fn),fn=null),nr=-1,yt=0,E.toggleFeedback(A);return}nr=A,yt=G,$e?(fn&&clearTimeout(fn),fn=setTimeout(()=>{fn=null,f(Wn,null),Ge(A)},240)):(f(Wn,null),Ge(A))}function lt(A,U){if(A.button!==0&&A.pointerType==="mouse"||(Rn(),vn=U,rn=A.pointerId,et=A.clientX,gn=A.clientY,Jn=!1,st=!1,e(b)))return;f(Xn,U,!0),f(In,0),An=performance.now();const G=()=>{if(e(Xn)!==U||Jn)return;const $e=performance.now()-An;if($e>=kn){st=!0,Rn(),fn&&(clearTimeout(fn),fn=null),nr=-1,yt=0,f(Wn,e(Wn)===U?null:U,!0);return}f(In,$e<=Kn?0:Math.min(1,($e-Kn)/(kn-Kn)),!0),xn=requestAnimationFrame(G)};xn=requestAnimationFrame(G)}function tr(A,U){vn!==U||A.pointerId!==rn||!Jn&&Math.hypot(A.clientX-et,A.clientY-gn)>at&&(Jn=!0,Rn())}function Ft(A,U,G){if(vn!==U||A.pointerId!==rn)return;const $e=Jn,Ve=st;Rn(),vn=null,rn=-1,Jn=!1,!(Ve||$e)&&Ln(G)}function Vt(A){vn===A&&(Rn(),vn=null,rn=-1,Jn=!1)}function Ur(A){const U=e(o)[A];if(!U)return;const G=JSON.parse(JSON.stringify({name:U.name,enabled:U.enabled,source:U.source,dests:U.dests})),$e=(G.name||"").trim().toUpperCase();G.name=$e?`${$e} COPY`:"";const Ve=E.addFeedback(G);Ve&&E.showToast(`Cloned: ${Ve.name||"RULE"}`,"ok")}function ya(A){const U=e(o)[A];if(!U)return;const G=U.name||`F${A+1}`;E.askConfirm({title:"DELETE FEEDBACK RULE?",message:`Permanently delete "${G}"?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{e(ke)===A?(E.stopLearn(),f(ae,!1),f(pe,!1),f(D,null),f(ke,null),f(le,!1),f(De,null),Oe="",f(j,"list")):e(ke)!==null&&A<e(ke)&&f(ke,e(ke)-1),E.deleteFeedback(A)}})}var pt=Ag();let Ar;var zr=y(pt),on=y(zr),Br=y(on),Zr=y(Br),Ga=y(Zr);ji(Ga,{class:"subnav-title-hold",holdMs:500,onTrigger:q,onTap:()=>E.showToast(e(k)?"Hold title to hide filter & edit":"Hold title for filter & batch edit","info",1400),title:"Hold to show or hide Filter & Edit List",children:(A,U)=>{var G=Uv(),$e=h(yn(G),2),Ve=y($e);{var mt=oa=>{var Ra=qv(),ns=ee(Ra,!0);V(()=>Q(ns,e(p).length)),S(oa,Ra)};X(Ve,oa=>{!e(k)&&e(p).length>0&&oa(mt)})}var Cn=h(Ve,2);let vr;V(()=>vr=te(Cn,1,"hdr-chevron svelte-1qq7y6g",null,vr,{open:e(k)})),S(A,G)},$$slots:{default:!0}});var Da=h(Zr,2),es=y(Da),ws=h(es,2),Ks=h(Br,2);{var nt=A=>{var U=Wv(),G=y(U);let $e;var Ve=y(G);{var mt=jr=>{var rr=Yv(),M=y(rr),Vn=y(M);{var _r=Ht=>{var Bt=Bv();S(Ht,Bt)},ar=Ht=>{var Bt=Er(),kr=yn(Bt);vt(kr,17,()=>e(p),Yr=>Yr.id,(Yr,Dt)=>{var ir=$v(),ia=y(ir),Gt=ee(ia,!0);V(()=>{ce(ir,"title",`Remove ${e(Dt).label??""} filter`),Q(Gt,e(Dt).label)}),P("click",ir,()=>Hn(e(Dt).id)),S(Yr,ir)}),S(Ht,Bt)};X(Vn,Ht=>{e(p).length===0?Ht(_r):Ht(ar,-1)})}var Ut=h(M,2),Xt=y(Ut),Wt=h(Xt,2);{var sr=Ht=>{var Bt=jv();P("click",Bt,Nn),S(Ht,Bt)};X(Wt,Ht=>{e(p).length>0&&Ht(sr)})}P("click",Xt,()=>f(v,!0)),S(jr,rr)},Cn=jr=>{var rr=Kv(),M=yn(rr),Vn=y(M);vt(Vn,16,()=>[["port","PORT"],["tracks","TRACKS"],["cc","CCXX"],["note","NTXX"]],ur,(Ut,Xt)=>{var Wt=L(()=>co(Xt,2));let sr=()=>e(Wt)[0],Ht=()=>e(Wt)[1];var Bt=ro();let kr;var Yr=ee(Bt,!0);V(()=>{kr=te(Bt,1,"cat-tab svelte-1qq7y6g",null,kr,{active:e(g)===sr()}),Q(Yr,Ht())}),P("click",Bt,()=>f(g,sr(),!0)),S(Ut,Bt)});var _r=h(Vn,2),ar=h(M,2);bs(ar,{class:"picker-values-scroll",children:(Ut,Xt)=>{var Wt=Hv(),sr=y(Wt);{var Ht=Dt=>{var ir=Er(),ia=yn(ir);vt(ia,17,()=>e(H),ur,(Gt,fr)=>{var Un=ro();let pr;var ka=ee(Un,!0);V(wr=>{pr=te(Un,1,"val-chip svelte-1qq7y6g",null,pr,{selected:wr}),Q(ka,e(fr))},[()=>tn("port",String(e(fr)))]),P("click",Un,()=>Ue("port",String(e(fr)),`P${e(fr)}`)),S(Gt,Un)}),S(Dt,ir)},Bt=Dt=>{var ir=Er(),ia=yn(ir);vt(ia,17,()=>Qe,ur,(Gt,fr)=>{var Un=L(()=>co(e(fr),2));let pr=()=>e(Un)[0],ka=()=>e(Un)[1];var wr=ro();let Rr;var Xr=ee(wr,!0);V(wa=>{Rr=te(wr,1,"val-chip svelte-1qq7y6g",null,Rr,{selected:wa}),Q(Xr,ka())},[()=>tn("tracks",pr())]),P("click",wr,()=>Ue("tracks",pr(),ka())),S(Gt,wr)}),S(Dt,ir)},kr=Dt=>{var ir=Er(),ia=yn(ir);{var Gt=Un=>{var pr=Gv();S(Un,pr)},fr=Un=>{var pr=Er(),ka=yn(pr);vt(ka,17,()=>e(me),ur,(wr,Rr)=>{var Xr=ro();let wa;var ua=ee(Xr,!0);V((Va,ts)=>{wa=te(Xr,1,"val-chip svelte-1qq7y6g",null,wa,{selected:Va}),Q(ua,ts)},[()=>tn("cc",String(e(Rr))),()=>xe(e(Rr))]),P("click",Xr,()=>Ue("cc",String(e(Rr)),`CC${xe(e(Rr))}`)),S(wr,Xr)}),S(Un,pr)};X(ia,Un=>{e(me).length===0?Un(Gt):Un(fr,-1)})}S(Dt,ir)},Yr=Dt=>{var ir=Er(),ia=yn(ir);{var Gt=Un=>{var pr=Vv();S(Un,pr)},fr=Un=>{var pr=Er(),ka=yn(pr);vt(ka,17,()=>e(Fe),ur,(wr,Rr)=>{var Xr=ro();let wa;var ua=ee(Xr,!0);V((Va,ts)=>{wa=te(Xr,1,"val-chip svelte-1qq7y6g",null,wa,{selected:Va}),Q(ua,ts)},[()=>tn("note",String(e(Rr))),()=>xe(e(Rr))]),P("click",Xr,()=>Ue("note",String(e(Rr)),`NT${xe(e(Rr))}`)),S(wr,Xr)}),S(Un,pr)};X(ia,Un=>{e(Fe).length===0?Un(Gt):Un(fr,-1)})}S(Dt,ir)};X(sr,Dt=>{e(g)==="port"?Dt(Ht):e(g)==="tracks"?Dt(Bt,1):e(g)==="cc"?Dt(kr,2):e(g)==="note"&&Dt(Yr,3)})}S(Ut,Wt)},$$slots:{default:!0}}),P("click",_r,()=>f(v,!1)),S(jr,rr)};X(Ve,jr=>{e(v)?jr(Cn,-1):jr(mt)})}var vr=h(G,2);let oa;var Ra=y(vr);{var ns=jr=>{var rr=zv(),M=yn(rr),Vn=y(M),_r=h(Vn,2),ar=ee(_r),Ut=h(M,2),Xt=y(Ut),Wt=ee(Xt,!0),sr=h(Xt,2),Ht=ee(sr,!0),Bt=h(sr,2);V(()=>{Q(ar,`${e(Mn).length??""} SEL`),Xt.disabled=e(ln).length===0,Q(Wt,e(B)?"NONE":"ALL"),sr.disabled=e(Mn).length===0,Q(Ht,e(Pn)?"ENABLE":"DISABLE"),Bt.disabled=e(Mn).length===0}),P("click",Vn,qn),P("click",Xt,Ct),P("click",sr,zn),P("click",Bt,en),S(jr,rr)},Ss=jr=>{var rr=Xv(),M=h(yn(rr),2),Vn=ee(M);V(()=>Vn.disabled=e(ln).length===0),P("click",Vn,_n),S(jr,rr)};X(Ra,jr=>{e(b)?jr(ns):jr(Ss,-1)})}V(()=>{$e=te(G,1,"subnav-context filter-bar svelte-1qq7y6g",null,$e,{picking:e(v)}),oa=te(vr,1,"subnav-select-row svelte-1qq7y6g",null,oa,{active:e(b)})}),Vr(3,U,()=>ha,()=>({duration:150})),S(A,U)};X(Ks,A=>{e(k)&&A(nt)})}var un=h(on,2);bs(un,{get viewport(){return e(ie)},set viewport(A){f(ie,A,!0)},children:(A,U)=>{var G=og(),$e=y(G);{var Ve=Cn=>{var vr=Jv(),oa=ee(vr,!0);V(()=>Q(oa,e(o).length===0?`No feedback rules yet.
Tap + NEW or mirror from CNTR.`:"No rules match active filters.")),S(Cn,vr)},mt=Cn=>{var vr=lg(),oa=yn(vr),Ra=ee(oa,!0),ns=h(oa,2);vt(ns,17,()=>e(ln),({r:rr,index:M})=>rr.id,(rr,M)=>{let Vn=()=>e(M).r,_r=()=>e(M).index;const ar=L(()=>e(fe)&&!e(b)&&!e(pe)&&e(ke)===_r()),Ut=L(()=>e(ar)&&e(ae)),Xt=L(()=>e(Ut)&&e(D)?e(D):Vn()),Wt=L(()=>e(Ut)&&e(D)?e(D).dests.map(Ye):Vn().dst_labels),sr=L(()=>e(b)&&e(T).includes(Vn().id)),Ht=L(()=>!e(b)&&e(Wn)===Vn().id),Bt=L(()=>e(Xn)===Vn().id);var kr=ag();let Yr;var Dt=y(kr),ir=y(Dt);{var ia=Qn=>{var Jt=Qv();let Lr;V(()=>{Lr=te(Jt,1,"led-bypass-btn svelte-1qq7y6g",null,Lr,{on:Vn().enabled}),ce(Jt,"title",Vn().enabled?"Enabled — tap LED to bypass":"Bypassed — tap LED to enable"),ce(Jt,"aria-label",Vn().enabled?"Disable feedback rule":"Enable feedback rule")}),P("click",Jt,()=>E.toggleFeedback(_r())),S(Qn,Jt)};X(ir,Qn=>{e(b)||Qn(ia)})}var Gt=h(ir,2);let fr;var Un=y(Gt);{var pr=Qn=>{var Jt=Zv();let Lr;V(()=>Lr=Qa(Jt,"",Lr,{width:`${e(In)*100}%`})),S(Qn,Jt)};X(Un,Qn=>{e(Bt)&&e(In)>0&&Qn(pr)})}var ka=h(Un,2);{var wr=Qn=>{var Jt=eg();let Lr;var La=ee(Jt,!0);V(()=>{Lr=te(Jt,1,"select-check svelte-1qq7y6g",null,Lr,{checked:e(sr)}),Q(La,e(sr)?"✓":"")}),S(Qn,Jt)};X(ka,Qn=>{e(b)&&Qn(wr)})}var Rr=h(ka,2),Xr=y(Rr),wa=ee(Xr,!0),ua=h(Rr,2);vt(ua,21,()=>e(Wt),ur,(Qn,Jt)=>{var Lr=Sc(),La=ee(Lr,!0);V(()=>Q(La,e(Jt))),S(Qn,Lr)});var Va=h(ua,2);{var ts=Qn=>{var Jt=tg(),Lr=y(Jt);{var La=_=>{var w=ng();S(_,w)};X(Lr,_=>{e(Ut)&&_(La)})}S(Qn,Jt)};X(Va,Qn=>{e(ar)&&Qn(ts)})}var zs=h(Dt,2);{var Ha=Qn=>{var Jt=rg(),Lr=y(Jt),La=h(Lr,2);P("click",Lr,()=>{f(Wn,null),Ur(_r())}),P("click",La,()=>{f(Wn,null),ya(_r())}),Vr(3,Jt,()=>ha,()=>({duration:140})),S(Qn,Jt)};X(zs,Qn=>{e(Ht)&&Qn(Ha)})}V(Qn=>{Yr=te(kr,1,"rule-item svelte-1qq7y6g",null,Yr,{selected:e(sr),editing:e(ar),dirty:e(Ut),expanded:e(Ht)}),ce(kr,"data-rule-index",_r()),fr=te(Gt,1,"rule-row svelte-1qq7y6g",null,fr,{disabled:!Vn().enabled}),ce(Gt,"aria-current",e(ar)?"true":void 0),ce(Gt,"title",e(b)?"Tap to select / deselect":"Tap to edit • Double-tap to toggle • Hold for Clone / Del"),Q(wa,Qn)},[()=>Hr(e(Xt))]),P("pointerdown",Gt,Qn=>lt(Qn,Vn().id)),P("pointermove",Gt,Qn=>tr(Qn,Vn().id)),P("pointerup",Gt,Qn=>Ft(Qn,Vn().id,_r())),kt("pointercancel",Gt,()=>Vt(Vn().id)),kt("pointerleave",Gt,()=>Vt(Vn().id)),P("contextmenu",Gt,Qn=>Qn.preventDefault()),P("keydown",Gt,Qn=>{Qn.key==="Enter"?Ln(_r()):Qn.key===" "&&!e(b)&&(Qn.preventDefault(),E.toggleFeedback(_r()))}),S(rr,kr)});var Ss=h(ns,2);{var jr=rr=>{var M=sg(),Vn=y(M),_r=h(y(Vn),2),ar=y(_r),Ut=y(ar),Xt=ee(Ut,!0),Wt=h(ar,2);vt(Wt,21,()=>e(D).dests,ur,(sr,Ht)=>{var Bt=Sc(),kr=ee(Bt,!0);V(Yr=>Q(kr,Yr),[()=>Ye(e(Ht))]),S(sr,Bt)}),V(sr=>Q(Xt,sr),[()=>Hr(e(D))]),S(rr,M)};X(Ss,rr=>{e(Tn)&&e(D)&&rr(jr)})}V(()=>Q(Ra,e(b)?"TAP ROW TO SELECT  ·  SCOPED TO FILTER":"TAP EDIT  ·  2×TAP BYPASS  ·  HOLD FOR EXTRA ACTIONS")),S(Cn,vr)};X($e,Cn=>{e(ln).length===0&&!e(Tn)?Cn(Ve):Cn(mt,-1)})}S(A,G)},$$slots:{default:!0}});var Fn=h(zr,2),it=y(Fn);{var $r=A=>{var U=ig(),G=h(y(U),2);P("click",G,Ae),S(A,U)},Aa=A=>{{let U=L(()=>e(D).name?`CURRENT: ${e(D).name.toUpperCase()}`:"LEAVE EMPTY FOR AUTO NAME"),G=L(()=>(e(D).name||"").toUpperCase());ju(A,{title:"RENAME FEEDBACK RULE",get subtitle(){return e(U)},get initialValue(){return e(G)},placeholder:"AUTO NAME...",allowEmpty:!0,confirmLabel:"OK",onConfirm:Ze,onCancel:()=>f(le,!1)})}},xs=A=>{var U=Mg(),G=yn(U),$e=y(G);let Ve;var mt=y($e),Cn=y(mt);let vr;var oa=ee(Cn,!0),Ra=h(Cn,2),ns=y(Ra),Ss=y(ns),jr=h(Ss);{var rr=ar=>{var Ut=ug();S(ar,Ut)};X(jr,ar=>{e(ae)&&ar(rr)})}var M=h(mt,2),Vn=ee(M),_r=h(G,2);js(_r,()=>e(Ie),ar=>{bs(ar,{get viewport(){return e(we)},set viewport(Ut){f(we,Ut,!0)},children:(Ut,Xt)=>{var Wt=Eg(),sr=y(Wt),Ht=y(sr),Bt=y(Ht),kr=y(Bt);let Yr;var Dt=y(kr);let ir;var ia=h(y(Dt),2),Gt=y(ia),fr=ee(Gt,!0),Un=h(Gt,2);{var pr=x=>{var I=ao();let re;V(()=>re=te(I,0,"collapse-chevron svelte-1qq7y6g",null,re,{open:e(De)==="source"})),S(x,I)};X(Un,x=>{e(F)||x(pr)})}var ka=h(Dt,2);{var wr=x=>{const I=L(()=>!e(pe)&&e(ke)!==null?e(o)[e(ke)]:null);var re=_g(),Ce=y(re),Xe=y(Ce);{let Dn=L(()=>String(e(D).source.track));or(Xe,{label:"TRACK",get value(){return e(Dn)},get options(){return z},onchange:dt=>yr(dt)})}var Me=h(Xe,2);{let Dn=L(()=>{var Ot;return e(D).source.track==="sys"?"sys":((Ot=e(hn))==null?void 0:Ot.id)??""}),dt=L(()=>e(D).source.track===""||e(D).source.track==="sys");or(Me,{label:"SECTION",get value(){return e(Dn)},get options(){return e(dn)},get disabled(){return e(dt)},onchange:Ot=>St(Ot)})}var je=h(Me,2);{let Dn=L(()=>e(D).source.track==="sys"?"STATE":"PARAM"),dt=L(()=>e(D).source.track==="");or(je,{get label(){return e(Dn)},get value(){return e(D).source.parameter_id},get options(){return e(Zn)},get disabled(){return e(dt)},onchange:Ot=>c(ea=>ea.source.parameter_id=Ot)})}var Pe=h(je,2),wn=y(Pe),W=y(wn),an=ee(W,!0),nn=h(W,2),mn=ee(nn,!0),Bn=h(Pe,2);let tt;var Tt=y(Bn);{var xr=Dn=>{var dt=cg();S(Dn,dt)},Qt=Dn=>{var dt=dg();S(Dn,dt)};X(Tt,Dn=>{var dt;(dt=e(d))!=null&&dt.active&&e(d).mode==="fdbk_src"?Dn(xr):Dn(Qt,-1)})}V(()=>{var Dn,dt;Q(an,e(I)?e(I).src_formatted:"---"),Q(mn,e(D).source.track?`NOW · ${e(ne)}..${e(Re)}`:"DOMAIN"),tt=te(Bn,1,"learn-center-btn amber svelte-1qq7y6g",null,tt,{solid:((Dn=e(d))==null?void 0:Dn.active)&&e(d).mode==="fdbk_src","pulse-amber":((dt=e(d))==null?void 0:dt.active)&&e(d).mode==="fdbk_src"})}),P("click",Bn,()=>Le("fdbk_src")),Vr(3,re,()=>ha,()=>({duration:140})),S(x,re)};X(ka,x=>{e(De)==="source"&&e(l)&&x(wr)})}var Rr=h(Bt,2);{var Xr=x=>{var I=fg();let re;var Ce=h(y(I),2);{var Xe=Me=>{var je=ao();let Pe;V(()=>Pe=te(je,0,"rail-chevron svelte-1qq7y6g",null,Pe,{open:e(De)==="source"})),S(Me,je)};X(Ce,Me=>{e(l)&&Me(Xe)})}V(Me=>{re=te(I,1,"surface-rail surface-rail-btn svelte-1qq7y6g",null,re,{open:e(De)==="source"}),I.disabled=!e(l),ce(I,"aria-expanded",Me),ce(I,"aria-label",e(De)==="source"?"Collapse Source controls":"Expand Source controls")},[()=>!!e(l)&&e(De)==="source"]),P("click",I,()=>qe("source")),S(x,I)},wa=x=>{var I=pg();S(x,I)};X(Rr,x=>{e(F)?x(Xr):x(wa,-1)})}var ua=h(Ht,2),Va=y(ua),ts=y(Va),zs=y(ts),Ha=h(zs,2),Qn=y(Ha);js(Qn,()=>e(he),x=>{var I=hg();let re;var Ce=y(I),Xe=ee(Ce,!0),Me=h(Ce,2);{var je=Pe=>{var wn=mg(),W=ee(wn);V((an,nn)=>Q(W,`${an??""}/${nn??""}`),[()=>xe(e($)+1),()=>xe(e(D).dests.length)]),S(Pe,wn)};X(Me,Pe=>{e(D).dests.length>1&&Pe(je)})}V(Pe=>{re=te(I,1,"dest-center-top svelte-1qq7y6g",null,re,{"slide-left":e(He)==="left"&&e(he)>0,"slide-right":e(He)==="right"&&e(he)>0}),Q(Xe,Pe)},[()=>e(R)?bt(e(R)):"NONE"]),S(x,I)});var Jt=h(Qn,2);{var Lr=x=>{var I=vg(),re=ee(I,!0);V(Ce=>Q(re,Ce),[()=>J(e(R))]),S(x,I)};X(Jt,x=>{e(R)&&x(Lr)})}var La=h(Ha,2),_=h(La,2);{var w=x=>{var I=gg();P("click",I,()=>ge(e($))),S(x,I)};X(_,x=>{e(D).dests.length>1&&x(w)})}var C=h(_,2),ue=h(ts,2);{var ze=x=>{var I=Er(),re=yn(I);js(re,()=>`${e(D).id}-${e($)}`,Ce=>{var Xe=xg(),Me=y(Xe);let je;var Pe=y(Me);let wn;var W=h(y(Pe),2),an=y(W),nn=ee(an,!0),mn=h(an,2);{var Bn=ht=>{var Et=ao();let Nt;V(()=>Nt=te(Et,0,"collapse-chevron svelte-1qq7y6g",null,Nt,{open:e(be)})),S(ht,Et)};X(mn,ht=>{e(F)||ht(Bn)})}var tt=h(Pe,2);{var Tt=ht=>{var Et=kg(),Nt=y(Et),Ka=y(Nt);{let Or=L(()=>String(e(R).port??0));or(Ka,{label:"PORT",get value(){return e(Or)},get options(){return e(xt)},onchange:Sn=>{const jn=Number(Sn),Nr=E.ports.find(ca=>ca.slot===jn);c(ca=>{ca.dests[e($)].port=jn===0?null:jn,ca.dests[e($)].port_name=(Nr==null?void 0:Nr.name)??null})}})}var za=h(Ka,2);or(za,{label:"TYPE",get value(){return e(R).type},get options(){return ve},onchange:Or=>c(Sn=>Sn.dests[e($)].type=Or)});var Xa=h(za,2);{let Or=L(()=>e(R).channel||1);pa(Xa,{label:"CHANNEL",get value(){return e(Or)},min:1,max:16,digits:3,onchange:Sn=>c(jn=>jn.dests[e($)].channel=Sn)})}var Xs=h(Xa,2);{let Or=L(()=>e(R).type==="note"?"NOTE #":"CC #"),Sn=L(()=>e(R).number||0);pa(Xs,{get label(){return e(Or)},get value(){return e(Sn)},min:0,max:127,digits:3,onchange:jn=>c(Nr=>Nr.dests[e($)].number=jn)})}var $n=h(Xs,2);let lr;var Fr=y($n);{var rs=Or=>{var Sn=bg();S(Or,Sn)},Ts=Or=>{var Sn=yg();S(Or,Sn)};X(Fr,Or=>{var Sn;(Sn=e(d))!=null&&Sn.active&&e(d).mode==="fdbk_dst"?Or(rs):Or(Ts,-1)})}V(()=>{var Or,Sn;return lr=te($n,1,"learn-center-btn amber svelte-1qq7y6g",null,lr,{solid:((Or=e(d))==null?void 0:Or.active)&&e(d).mode==="fdbk_dst","pulse-amber":((Sn=e(d))==null?void 0:Sn.active)&&e(d).mode==="fdbk_dst"})}),P("click",$n,()=>Le("fdbk_dst")),Vr(3,Et,()=>ha,()=>({duration:140})),S(ht,Et)};X(tt,ht=>{e(be)&&ht(Tt)})}var xr=h(Me,2);let Qt;var Dn=y(xr);let dt;var Ot=h(y(Dn),2),ea=y(Ot),na=ee(ea,!0),Kt=h(ea,2);{var gr=ht=>{var Et=ao();let Nt;V(()=>Nt=te(Et,0,"collapse-chevron svelte-1qq7y6g",null,Nt,{open:e(Ke)})),S(ht,Et)};X(Kt,ht=>{e(F)||ht(gr)})}var xa=h(Dn,2);{var Cr=ht=>{const Et=L(()=>e(N)&&"cc"in e(N)&&e(N).machines?e(N):null),Nt=L(()=>Math.max(3,String(Math.max(Math.abs(e(ne)),Math.abs(e(Re)))).length));var Ka=wg(),za=y(Ka),Xa=y(za),Xs=y(Xa);or(Xs,{label:"MODE",get value(){return e(R).mode},get options(){return Te},onchange:rt=>gt(rt)});var $n=h(Xs,2);{var lr=rt=>{{let mr=L(()=>Math.max(e(ne),Math.min(e(Re),e(R).threshold??1)));pa(rt,{label:"THRESHOLD",get value(){return e(mr)},get min(){return e(ne)},get max(){return e(Re)},get digits(){return e(Nt)},get guidedParam(){return e(Et)},formatValue:Mt=>{var _a;return E.formatParamValue(((_a=e(D))==null?void 0:_a.source.parameter_id)??"",Mt)},onchange:Mt=>c(_a=>_a.dests[e($)].threshold=Mt)})}},Fr=rt=>{{let mr=L(()=>e(R).out_val??127);pa(rt,{label:"LIT OUT",get value(){return e(mr)},min:0,max:127,digits:3,onchange:Mt=>c(_a=>_a.dests[e($)].out_val=Mt)})}},rs=rt=>{{let mr=L(()=>e(R).threshold??1);pa(rt,{label:"THRESHOLD",get value(){return e(mr)},get min(){return e(ne)},get max(){return e(Re)},get digits(){return e(Nt)},disabled:!0,onchange:()=>{}})}};X($n,rt=>{e(R).mode==="gate"?rt(lr):e(R).mode==="range"?rt(Fr,1):rt(rs,-1)})}var Ts=h($n,2);{var Or=rt=>{var mr=Tc(),Mt=yn(mr);{let as=L(()=>Math.max(e(ne),Math.min(e(Re),e(R).min)));pa(Mt,{label:"SRC MIN",get value(){return e(as)},get min(){return e(ne)},get max(){return e(Re)},get digits(){return e(Nt)},get guidedParam(){return e(Et)},formatValue:fa=>{var ta;return E.formatParamValue(((ta=e(D))==null?void 0:ta.source.parameter_id)??"",fa)},onchange:fa=>c(ta=>ta.dests[e($)].min=fa)})}var _a=h(Mt,2);{let as=L(()=>Math.max(e(ne),Math.min(e(Re),e(R).max)));pa(_a,{label:"SRC MAX",get value(){return e(as)},get min(){return e(ne)},get max(){return e(Re)},get digits(){return e(Nt)},get guidedParam(){return e(Et)},formatValue:fa=>{var ta;return E.formatParamValue(((ta=e(D))==null?void 0:ta.source.parameter_id)??"",fa)},onchange:fa=>c(ta=>ta.dests[e($)].max=fa)})}S(rt,mr)},Sn=rt=>{var mr=Tc(),Mt=yn(mr);{let as=L(()=>e(R).mode==="gate"?"OFF OUT":"OUT MIN");pa(Mt,{get label(){return e(as)},get value(){return e(R).min},min:0,max:127,digits:3,onchange:fa=>c(ta=>ta.dests[e($)].min=fa)})}var _a=h(Mt,2);{let as=L(()=>e(R).mode==="gate"?"ON OUT":"OUT MAX");pa(_a,{get label(){return e(as)},get value(){return e(R).max},min:0,max:127,digits:3,onchange:fa=>c(ta=>ta.dests[e($)].max=fa)})}S(rt,mr)};X(Ts,rt=>{e(R).mode==="range"?rt(Or):rt(Sn,-1)})}var jn=h(Xa,2);let Nr;var ca=h(y(jn),2);let da;V((rt,mr,Mt)=>{ce(jn,"aria-checked",rt),Nr=te(jn,1,"toggle-row svelte-1qq7y6g",null,Nr,{on:mr}),da=te(ca,1,"toggle-track svelte-1qq7y6g",null,da,{on:Mt})},[()=>!!e(R).invert,()=>!!e(R).invert,()=>!!e(R).invert]),P("click",jn,()=>c(rt=>rt.dests[e($)].invert=!rt.dests[e($)].invert)),Vr(3,Ka,()=>ha,()=>({duration:140})),S(ht,Ka)};X(xa,ht=>{e(Ke)&&ht(Cr)})}V((ht,Et)=>{je=te(Me,1,"collapse-group svelte-1qq7y6g",null,je,{open:e(be)}),wn=te(Pe,1,"collapse-head svelte-1qq7y6g",null,wn,{"desktop-static":e(F)}),ce(Pe,"tabindex",e(F)?-1:0),ce(Pe,"aria-expanded",e(be)),Q(nn,ht),Qt=te(xr,1,"collapse-group svelte-1qq7y6g",null,Qt,{open:e(Ke)}),dt=te(Dn,1,"collapse-head svelte-1qq7y6g",null,dt,{"desktop-static":e(F)}),ce(Dn,"tabindex",e(F)?-1:0),ce(Dn,"aria-expanded",e(Ke)),Q(na,Et)},[()=>la(e(R)),()=>J(e(R))]),P("click",Pe,()=>!e(F)&&qe("midi")),P("click",Dn,()=>!e(F)&&qe("shaping")),S(Ce,Xe)}),S(x,I)};X(ue,x=>{e(R)&&x(ze)})}var t=h(ue,2),s=h(Va,2);{var u=x=>{var I=Sg();let re;var Ce=h(y(I),2);{var Xe=Me=>{var je=ao();let Pe;V(()=>Pe=te(je,0,"rail-chevron svelte-1qq7y6g",null,Pe,{open:e(be)})),S(Me,je)};X(Ce,Me=>{e(R)&&Me(Xe)})}V(Me=>{re=te(I,1,"surface-rail surface-rail-btn svelte-1qq7y6g",null,re,{open:e(be)}),I.disabled=!e(R),ce(I,"aria-expanded",Me),ce(I,"aria-label",e(be)?"Collapse Target controls":"Expand Target controls")},[()=>!!e(R)&&e(be)]),P("click",I,()=>qe("midi")),S(x,I)},m=x=>{var I=Tg();S(x,I)};X(s,x=>{e(F)?x(u):x(m,-1)})}V(x=>{Yr=te(kr,1,"collapse-group svelte-1qq7y6g",null,Yr,{open:e(De)==="source"}),ir=te(Dt,1,"collapse-head svelte-1qq7y6g",null,ir,{"desktop-static":e(F)}),ce(Dt,"tabindex",e(F)?-1:0),ce(Dt,"aria-expanded",e(De)==="source"),Q(fr,x),zs.disabled=e($)<=0,La.disabled=e($)>=e(D).dests.length-1,t.disabled=!e(Se).enabled,ce(t,"title",e(Se).reason)},[()=>Mr(e(D))]),P("click",Dt,()=>!e(F)&&qe("source")),P("click",zs,()=>Be(e($)-1)),P("pointerdown",Ha,Kr),P("pointermove",Ha,Jr),P("pointerup",Ha,Qr),kt("pointercancel",Ha,Qr),P("click",Ha,_e),P("contextmenu",Ha,x=>x.preventDefault()),P("click",La,()=>Be(e($)+1)),P("click",C,oe),P("click",t,()=>{var x;return e(D)&&E.previewFeedback(e(D),((x=e(R))==null?void 0:x.mode)==="range"?e(R).min:e(Re))}),S(Ut,Wt)},$$slots:{default:!0}})}),V(()=>{Ve=te($e,1,"subnav-primary svelte-1qq7y6g",null,Ve,{"is-dirty":e(ae)}),vr=te(Cn,1,"subnav-btn detail-lead-btn svelte-1qq7y6g",null,vr,{"is-cancel":e(ae)}),ce(Cn,"aria-label",e(ae)?"Cancel edits":e(Y)?"Close feedback editor":"Back to feedback list"),Q(oa,e(ae)?"CANCEL":e(Y)?"CLOSE":"← BACK"),Q(Ss,e(D).name||(e(pe)?"NEW RULE":`F${(e(ke)??0)+1}`)),Vn.disabled=!e(ae)}),P("click",Cn,()=>{e(ae)?Z():e(Y)?Je():f(j,"list")}),P("click",Ra,()=>f(le,!0)),P("click",Vn,i),S(A,U)};X(it,A=>{e(D)?e(le)?A(Aa,1):A(xs,-1):A($r)})}V(()=>{Ar=te(pt,1,"fdbk-shell svelte-1qq7y6g",null,Ar,{"show-detail":e(j)==="detail"}),es.disabled=e(o).length===0}),P("click",es,()=>E.pushAllFeedback()),P("click",ws,Ae),S(a,pt),ba()}Za(["click","pointerdown","pointermove","pointerup","contextmenu","keydown"]);var Lg=O('<span class="hdr-flt-badge svelte-1s9rvhp">FLT</span>'),Cg=O('<span class="subnav-title truncate svelte-1s9rvhp">PROFILES</span> <span class="hdr-hold-cue svelte-1s9rvhp"><!> <span aria-hidden="true">▾</span></span>',1),Og=O('<span class="dirty-star svelte-1s9rvhp">*</span>'),Ng=O('<span class="rename-glyph svelte-1s9rvhp" aria-hidden="true">REN</span>'),Pg=O('<button type="button" class="active-chip svelte-1s9rvhp" title="Tap to clear name filter"><span class="truncate svelte-1s9rvhp"> </span> <span class="chip-x svelte-1s9rvhp">×</span></button>'),Ig=O('<span class="filter-label truncate svelte-1s9rvhp">FILTER LIST</span>'),Fg=O('<button type="button" class="subnav-btn step-1 svelte-1s9rvhp" title="Clear name filter">CLEAR</button>'),Dg=O('<div class="subnav-left svelte-1s9rvhp"><button type="button" class="subnav-btn step-1 svelte-1s9rvhp">CANCEL</button> <span class="meta-label tabular truncate svelte-1s9rvhp"> </span></div> <div class="subnav-actions svelte-1s9rvhp"><button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Select or deselect all currently visible profiles"> </button> <button type="button" class="subnav-btn svc-danger svelte-1s9rvhp">DEL</button></div>',1),qg=O('<div class="subnav-left svelte-1s9rvhp"><span class="meta-label truncate svelte-1s9rvhp">EDIT LIST</span></div> <div class="subnav-actions svelte-1s9rvhp"><button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Select multiple profiles to delete">START</button></div>',1),Ug=O('<div class="subnav-drawer svelte-1s9rvhp"><div class="subnav-filter-row svelte-1s9rvhp"><div class="filter-chips-wrap svelte-1s9rvhp"><!></div> <div class="subnav-actions svelte-1s9rvhp"><!> <button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Filter profiles by name">FIND</button> <button type="button" class="subnav-btn step-3 svelte-1s9rvhp" title="Change profile sort order"> </button></div></div> <div><!></div></div>'),Ec=O("<li> </li>"),Bg=O('<ul class="report-list err-list svelte-1s9rvhp"></ul>'),$g=O('<ul class="report-list warn-list svelte-1s9rvhp"></ul>'),jg=O('<div><div class="report-head svelte-1s9rvhp"><strong class="truncate svelte-1s9rvhp"> </strong> <button type="button" class="report-close svelte-1s9rvhp" aria-label="Dismiss report">×</button></div> <!> <!></div>'),Yg=O('<span>NO OTHER PROFILES SAVED</span> <span class="empty-sub svelte-1s9rvhp">Tap <strong>+ NEW</strong>, <strong>IMPORT</strong>, or drop a <code>.yaml</code> file here.</span>',1),Gg=O('<span> </span> <button type="button" class="clear-empty-btn svelte-1s9rvhp">CLEAR FILTER</button>',1),Vg=O('<div class="empty-profiles svelte-1s9rvhp"><!></div>'),Hg=O('<span class="row-hold-fill svelte-1s9rvhp"></span>'),Kg=O("<span> </span>"),zg=O('<span class="row-rename-glyph svelte-1s9rvhp" aria-hidden="true">REN</span>'),Xg=O('<div class="profile-actions svelte-1s9rvhp"><button type="button" class="pa-btn pa-step-2 svelte-1s9rvhp">CLONE</button> <button type="button" class="pa-btn pa-step-3 svelte-1s9rvhp">.YAML</button> <button type="button" class="pa-btn pa-del svelte-1s9rvhp">DEL</button></div>'),Wg=O('<article><div class="profile-head svelte-1s9rvhp" role="button" tabindex="0"><!> <div class="profile-head-main svelte-1s9rvhp"><!> <div class="profile-head-left svelte-1s9rvhp"><span class="profile-name-row svelte-1s9rvhp"><strong class="profile-name truncate svelte-1s9rvhp"> </strong> <!></span> <span class="profile-date tabular svelte-1s9rvhp"> </span></div></div> <span class="profile-counts tabular svelte-1s9rvhp"> </span></div> <!></article>'),Jg=O('<div class="hud-legend svelte-1s9rvhp" aria-hidden="true"> </div> <div class="profile-list svelte-1s9rvhp"></div>',1),Qg=O('<section class="prfl-body svelte-1s9rvhp"><!> <!></section>'),Zg=O('<div class="drop-overlay svelte-1s9rvhp" aria-hidden="true"><span>DROP .YAML PROFILE TO IMPORT</span></div>'),eb=O('<header class="subnav svelte-1s9rvhp"><div class="subnav-primary svelte-1s9rvhp"><div class="subnav-left svelte-1s9rvhp"><!></div> <div class="subnav-actions svelte-1s9rvhp"><button type="button" class="subnav-btn step-1 svelte-1s9rvhp" title="Export full JSON backup of all profiles">BACKUP</button> <button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Import .yaml profile">IMPORT</button> <button type="button" class="subnav-btn svc-accent svelte-1s9rvhp">+ NEW</button></div></div> <div><button type="button" class="active-name-trigger svelte-1s9rvhp"><span class="active-title-line truncate svelte-1s9rvhp"><span class="active-name-txt truncate svelte-1s9rvhp"> </span><!> <!></span> <span class="active-meta-line tabular svelte-1s9rvhp"> </span></button> <div class="subnav-actions svelte-1s9rvhp"><button type="button" class="subnav-btn svc-save svelte-1s9rvhp" title="Save active profile">SAVE</button> <button type="button" class="subnav-btn step-2 svelte-1s9rvhp" title="Clone active profile">CLONE</button> <button type="button" class="subnav-btn step-3 svelte-1s9rvhp" title="Export active profile as .yaml">.YAML</button></div></div> <!></header> <!> <!>',1),nb=O('<div role="region" aria-label="Profiles manager"><input type="file" accept=".yaml,.yml,text/yaml,application/x-yaml,text/plain" class="hidden-input svelte-1s9rvhp"/> <!></div>');function tb(a,n){ga(n,!0);const r=L(()=>E.snapshot),l=L(()=>{var J;return((J=e(r))==null?void 0:J.config.active_profile)??null}),o=L(()=>{var J;return((J=e(r))==null?void 0:J.dirty)??!1}),d=L(()=>E.profiles.filter(J=>J.name!==e(l)));let p=de("");const v=L(()=>{const J=e(p).trim().toUpperCase();return J?e(d).filter(Ee=>Ee.name.toUpperCase().includes(J)):e(d)});let g=de(!1),k=de(!1),b=de(Ir([]));function T(){e(g)?(f(g,!1),e(k)&&we()):f(g,!0)}const q=L(()=>e(v).filter(J=>e(b).includes(J.name))),j=L(()=>e(v).length>0&&e(q).length===e(v).length);let K=de(null),Y=de(!1),F=de(null),fe=de(null);const ie=[{value:"date_desc",code:"DATE ↓",label:"Newest First (Date ↓)"},{value:"date_asc",code:"DATE ↑",label:"Oldest First (Date ↑)"},{value:"name_asc",code:"A – Z",label:"Name Ascending (A–Z)"},{value:"name_desc",code:"Z – A",label:"Name Descending (Z–A)"}],D=L(()=>{var J;return((J=ie.find(Ee=>Ee.value===E.profileSort))==null?void 0:J.code)??"DATE ↓"});cr(()=>{E.hideBottomBar=e(K)!==null}),Hs(()=>{E.hideBottomBar=!1,hn(),Te&&(clearTimeout(Te),Te=null)});function pe(J){return J?new Date(J*1e3).toLocaleDateString(void 0,{month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"}):"—"}function ke(){E.openSelect({title:"SORT PROFILES",value:E.profileSort,options:ie,onSelect:J=>{E.setProfileSort(J)}})}function ae(J){e(o)?E.askConfirm({title:"UNSAVED CHANGES",message:`Current profile "${e(l)??"Untitled"}" has unsaved changes. Load "${J}" anyway?`,confirmLabel:"LOAD",danger:!0,onConfirm:()=>E.loadProfileByName(J)}):E.loadProfileByName(J)}function Ie(){e(o)?E.askConfirm({title:"UNSAVED CHANGES",message:"Create a blank profile and discard unsaved changes in the active session?",confirmLabel:"CONTINUE",danger:!0,onConfirm:()=>{f(K,{kind:"new"},!0)}}):f(K,{kind:"new"},!0)}function $(J){f(K,{kind:"rename",oldName:J},!0)}function He(J){f(K,{kind:"clone",sourceName:J},!0)}function he(){f(K,{kind:"filter"},!0)}function le(){f(p,"")}function De(){hn(),dn(),f(R,null),f(k,!0),f(b,[],!0)}function we(){f(k,!1),f(b,[],!0)}function be(J){e(b).includes(J)?f(b,e(b).filter(Ee=>Ee!==J),!0):f(b,[...e(b),J],!0)}function Ke(){const J=e(v).map(Ee=>Ee.name);e(j)?f(b,e(b).filter(Ee=>!J.includes(Ee)),!0):f(b,Array.from(new Set([...e(b),...J])),!0)}function qe(){const J=e(q).map(ft=>ft.name);if(J.length===0)return;const Ee=J.length;E.askConfirm({title:`DELETE ${Ee} PROFILE${Ee===1?"":"S"}?`,message:`Permanently delete ${Ee} selected profile${Ee===1?"":"s"} from local browser storage?`,confirmLabel:"DELETE",danger:!0,onConfirm:async()=>{await E.deleteProfilesByNames(J),we()}})}async function Oe(J){const Ee=e(K);f(K,null),Ee&&(Ee.kind==="filter"?f(p,J.trim().toUpperCase(),!0):Ee.kind==="new"?await E.createNewProfile(J):Ee.kind==="clone"?await E.cloneProfile(Ee.sourceName,J):await E.renameProfile(Ee.oldName,J))}function We(J){if(J===e(l)){E.showToast("Active profile is locked","warn");return}E.askConfirm({title:`DELETE "${J}"?`,message:"This profile will be permanently removed from local browser storage.",confirmLabel:"DELETE",danger:!0,onConfirm:()=>E.deleteProfileByName(J)})}function sn(J,Ee,ft="text/plain;charset=utf-8"){const Yt=new Blob([Ee],{type:ft}),dr=URL.createObjectURL(Yt),Lt=document.createElement("a");Lt.href=dr,Lt.download=J,Lt.click(),setTimeout(()=>URL.revokeObjectURL(dr),1e3)}async function Ge(J){const Ee=await E.exportProfileAsYaml(J);Ee&&(sn(Ee.filename,Ee.content,"text/yaml;charset=utf-8"),E.showToast(`Exported ${Ee.filename}`,"ok"))}async function cn(){const J=await E.exportFullBackup(),Ee=new Date().toISOString().slice(0,10);sn(`greipr-backup-${Ee}.json`,J,"application/json"),E.showToast("Backup exported","ok")}async function Ae(J){if(!(!J||J.length===0)){f(F,null);for(const Ee of Array.from(J)){const ft=await Ee.text(),Yt=await E.importYamlProfile(Ee.name,ft);f(F,{file:Ee.name,report:Yt},!0)}}}const Je=550,Z=140,i=270,c=10;let R=de(null),N=de(null),ne=de(0),Re=0,Ne=0,Le=!1,oe=null,ge=-1,Be=0,ye=0,z=!1,ve="",Te=null;function hn(){Re&&(cancelAnimationFrame(Re),Re=0),f(N,null),f(ne,0)}function dn(){Te&&(clearTimeout(Te),Te=null),ve=""}function Zn(J,Ee){if(J.button!==0&&J.pointerType==="mouse"||(hn(),oe=Ee,ge=J.pointerId,Be=J.clientX,ye=J.clientY,z=!1,Le=!1,e(k)))return;f(N,Ee,!0),f(ne,0),Ne=performance.now();const ft=()=>{if(e(N)!==Ee||z)return;const Yt=performance.now()-Ne;if(Yt>=Je){Le=!0,hn(),dn(),f(R,e(R)===Ee?null:Ee,!0);return}f(ne,Yt<=Z?0:Math.min(1,(Yt-Z)/(Je-Z)),!0),Re=requestAnimationFrame(ft)};Re=requestAnimationFrame(ft)}function xt(J,Ee){oe!==Ee||J.pointerId!==ge||!z&&Math.hypot(J.clientX-Be,J.clientY-ye)>c&&(z=!0,hn())}function yr(J,Ee){if(oe!==Ee||J.pointerId!==ge)return;const ft=z,Yt=Le;if(hn(),oe=null,ge=-1,z=!1,!(Yt||ft)){if(e(k)){be(Ee);return}ve===Ee&&Te!==null?(dn(),f(R,null),ae(Ee)):(dn(),ve=Ee,Te=setTimeout(()=>{Te=null,ve="",$(Ee)},i))}}function St(J){oe===J&&(hn(),oe=null,ge=-1,z=!1)}const gt=L(()=>{var J;return((J=e(r))==null?void 0:J.snapshots.filter(Ee=>Ee.slot>0&&Ee.filled).length)??0});var Mr=nb();let Hr;var Ye=y(Mr);gl(Ye,J=>f(fe,J),()=>e(fe));var bt=h(Ye,2);{var sa=J=>{{let Ee=L(()=>e(K).kind==="new"?"NEW PROFILE":e(K).kind==="clone"?"CLONE PROFILE":e(K).kind==="filter"?"FILTER PROFILES":"RENAME PROFILE"),ft=L(()=>e(K).kind==="rename"?`CURRENT: ${e(K).oldName.toUpperCase()}`:e(K).kind==="clone"?`SOURCE: ${(e(K).sourceName||e(l)||"CURRENT").toUpperCase()} • EMPTY FOR AUTO`:e(K).kind==="filter"?"MATCH BY NAME SUBSTRING • EMPTY TO CLEAR":"LEAVE EMPTY FOR DATE-TIME NAME"),Yt=L(()=>e(K).kind==="rename"?e(K).oldName.toUpperCase():e(K).kind==="filter"?e(p):""),dr=L(()=>e(K).kind==="rename"?"ENTER NEW NAME...":e(K).kind==="filter"?"TYPE NAME FILTER...":"AUTO DATE-TIME..."),Lt=L(()=>e(K).kind!=="rename");ju(J,{get title(){return e(Ee)},get subtitle(){return e(ft)},get initialValue(){return e(Yt)},get placeholder(){return e(dr)},get allowEmpty(){return e(Lt)},confirmLabel:"OK",onConfirm:Kr=>void Oe(Kr),onCancel:()=>f(K,null)})}},la=J=>{var Ee=eb(),ft=yn(Ee),Yt=y(ft),dr=y(Yt),Lt=y(dr);ji(Lt,{class:"subnav-title-hold",holdMs:500,onTrigger:T,onTap:()=>E.showToast(e(g)?"Hold title to hide filter & edit":"Hold title for filter & batch edit","info",1400),title:"Hold to show or hide Filter & Edit List",children:(Se,Ze)=>{var kn=Cg(),Kn=h(yn(kn),2),at=y(Kn);{var Wn=xn=>{var An=Lg();S(xn,An)};X(at,xn=>{!e(g)&&e(p)&&xn(Wn)})}var Xn=h(at,2);let In;V(()=>In=te(Xn,1,"hdr-chevron svelte-1s9rvhp",null,In,{open:e(g)})),S(Se,kn)},$$slots:{default:!0}});var Kr=h(dr,2),Jr=y(Kr),Qr=h(Jr,2),_e=h(Qr,2),xe=h(Yt,2);let Qe;var H=y(xe),me=y(H),Fe=y(me),tn=ee(Fe,!0),Ue=h(Fe);{var Hn=Se=>{var Ze=Og();S(Se,Ze)};X(Ue,Se=>{e(o)&&Se(Hn)})}var Nn=h(Ue,2);{var Gn=Se=>{var Ze=Ng();S(Se,Ze)};X(Nn,Se=>{e(l)&&Se(Gn)})}var ln=h(me,2),Tn=ee(ln),Mn=h(H,2),B=y(Mn),Pn=h(B,2),_n=h(Pn,2),qn=h(xe,2);{var ct=Se=>{var Ze=Ug(),kn=y(Ze),Kn=y(kn),at=y(Kn);{var Wn=fn=>{var Rn=Pg(),Ln=y(Rn),lt=ee(Ln,!0);V(()=>Q(lt,e(p))),P("click",Rn,le),S(fn,Rn)},Xn=fn=>{var Rn=Ig();S(fn,Rn)};X(at,fn=>{e(p)?fn(Wn):fn(Xn,-1)})}var In=h(Kn,2),xn=y(In);{var An=fn=>{var Rn=Fg();P("click",Rn,le),S(fn,Rn)};X(xn,fn=>{e(p)&&fn(An)})}var st=h(xn,2),rn=h(st,2),vn=ee(rn,!0),et=h(kn,2);let gn;var Jn=y(et);{var nr=fn=>{var Rn=Dg(),Ln=yn(Rn),lt=y(Ln),tr=h(lt,2),Ft=ee(tr),Vt=h(Ln,2),Ur=y(Vt),ya=ee(Ur,!0),pt=h(Ur,2);V(()=>{Q(Ft,`${e(q).length??""} SEL`),Ur.disabled=e(v).length===0,Q(ya,e(j)?"NONE":"ALL"),pt.disabled=e(q).length===0}),P("click",lt,we),P("click",Ur,Ke),P("click",pt,qe),S(fn,Rn)},yt=fn=>{var Rn=qg(),Ln=h(yn(Rn),2),lt=ee(Ln);V(()=>lt.disabled=e(v).length===0),P("click",lt,De),S(fn,Rn)};X(Jn,fn=>{e(k)?fn(nr):fn(yt,-1)})}V(()=>{Q(vn,e(D)),gn=te(et,1,"subnav-select-row svelte-1s9rvhp",null,gn,{active:e(k)})}),P("click",st,he),P("click",rn,ke),Vr(3,Ze,()=>ha,()=>({duration:150})),S(Se,Ze)};X(qn,Se=>{e(g)&&Se(ct)})}var Ct=h(ft,2);bs(Ct,{class:"prfl-body-scroll",children:(Se,Ze)=>{var kn=Qg(),Kn=y(kn);{var at=xn=>{var An=jg();let st;var rn=y(An),vn=y(rn),et=ee(vn),gn=h(vn,2),Jn=h(rn,2);{var nr=Rn=>{var Ln=Bg();vt(Ln,21,()=>e(F).report.errors,ur,(lt,tr)=>{var Ft=Ec(),Vt=ee(Ft,!0);V(()=>Q(Vt,e(tr))),S(lt,Ft)}),S(Rn,Ln)};X(Jn,Rn=>{e(F).report.errors.length>0&&Rn(nr)})}var yt=h(Jn,2);{var fn=Rn=>{var Ln=$g();vt(Ln,21,()=>e(F).report.warnings,ur,(lt,tr)=>{var Ft=Ec(),Vt=ee(Ft,!0);V(()=>Q(Vt,e(tr))),S(lt,Ft)}),S(Rn,Ln)};X(yt,Rn=>{e(F).report.warnings.length>0&&Rn(fn)})}V(()=>{st=te(An,1,"report-banner svelte-1s9rvhp",null,st,{err:!e(F).report.ok}),Q(et,`${e(F).report.ok?"IMPORTED:":"VALIDATION FAILED:"}
              ${e(F).file??""}`)}),P("click",gn,()=>f(F,null)),S(xn,An)};X(Kn,xn=>{e(F)&&xn(at)})}var Wn=h(Kn,2);{var Xn=xn=>{var An=Vg(),st=y(An);{var rn=et=>{var gn=Yg();S(et,gn)},vn=et=>{var gn=Gg(),Jn=yn(gn),nr=ee(Jn),yt=h(Jn,2);V(()=>Q(nr,`NO PROFILES MATCH "${e(p)??""}"`)),P("click",yt,le),S(et,gn)};X(st,et=>{e(d).length===0?et(rn):et(vn,-1)})}S(xn,An)},In=xn=>{var An=Jg(),st=yn(An),rn=ee(st,!0),vn=h(st,2);vt(vn,21,()=>e(v),et=>et.name,(et,gn)=>{const Jn=L(()=>e(k)&&e(b).includes(e(gn).name)),nr=L(()=>!e(k)&&e(R)===e(gn).name),yt=L(()=>!e(k)&&e(N)===e(gn).name);var fn=Wg();let Rn;var Ln=y(fn),lt=y(Ln);{var tr=nt=>{var un=Hg();let Fn;V(()=>Fn=Qa(un,"",Fn,{width:`${e(ne)*100}%`})),S(nt,un)};X(lt,nt=>{e(yt)&&e(ne)>0&&nt(tr)})}var Ft=h(lt,2),Vt=y(Ft);{var Ur=nt=>{var un=Kg();let Fn;var it=ee(un,!0);V(()=>{Fn=te(un,1,"select-check svelte-1s9rvhp",null,Fn,{checked:e(Jn)}),Q(it,e(Jn)?"✓":"")}),S(nt,un)};X(Vt,nt=>{e(k)&&nt(Ur)})}var ya=h(Vt,2),pt=y(ya),Ar=y(pt),zr=ee(Ar,!0),on=h(Ar,2);{var Br=nt=>{var un=zg();S(nt,un)};X(on,nt=>{e(k)||nt(Br)})}var Zr=h(pt,2),Ga=ee(Zr,!0),Da=h(Ft,2),es=ee(Da),ws=h(Ln,2);{var Ks=nt=>{var un=Xg(),Fn=y(un),it=h(Fn,2),$r=h(it,2);P("click",Fn,()=>{f(R,null),He(e(gn).name)}),P("click",it,()=>{f(R,null),Ge(e(gn).name)}),P("click",$r,()=>{f(R,null),We(e(gn).name)}),Vr(3,un,()=>ha,()=>({duration:140})),S(nt,un)};X(ws,nt=>{e(nr)&&nt(Ks)})}V(nt=>{Rn=te(fn,1,"profile-item svelte-1s9rvhp",null,Rn,{expanded:e(nr),selected:e(Jn)}),ce(Ln,"title",e(k)?"Tap to select / deselect":"Tap: rename • Double-tap: load • Hold: clone / export / delete"),Q(zr,e(gn).name),Q(Ga,nt),Q(es,`${e(gn).mapping_count??""}M · ${e(gn).feedback_count??""}F · ${e(gn).snapshot_count??""}S`)},[()=>pe(e(gn).updated_at)]),P("pointerdown",Ln,nt=>Zn(nt,e(gn).name)),P("pointermove",Ln,nt=>xt(nt,e(gn).name)),P("pointerup",Ln,nt=>yr(nt,e(gn).name)),kt("pointercancel",Ln,()=>St(e(gn).name)),kt("pointerleave",Ln,()=>St(e(gn).name)),P("contextmenu",Ln,nt=>nt.preventDefault()),P("keydown",Ln,nt=>{if(e(k)){(nt.key==="Enter"||nt.key===" ")&&(nt.preventDefault(),be(e(gn).name));return}nt.key==="Enter"?ae(e(gn).name):nt.key===" "&&(nt.preventDefault(),f(R,e(R)===e(gn).name?null:e(gn).name,!0))}),S(et,fn)}),V(()=>Q(rn,e(k)?"TAP ROW TO SELECT  ·  SCOPED TO FILTER":"TAP RENAME  ·  2×TAP LOAD  ·  HOLD FOR EXTRA ACTIONS")),S(xn,An)};X(Wn,xn=>{e(v).length===0?xn(Xn):xn(In,-1)})}S(Se,kn)},$$slots:{default:!0}});var zn=h(Ct,2);{var en=Se=>{var Ze=Zg();S(Se,Ze)};X(zn,Se=>{e(Y)&&Se(en)})}V(Se=>{var Ze,kn;Qe=te(xe,1,"subnav-active-row svelte-1s9rvhp",null,Qe,{"is-dirty":e(o)}),H.disabled=!e(l),ce(H,"title",e(l)?"Tap to rename active profile":"Save profile to name it"),Q(tn,e(l)??"UNTITLED"),Q(Tn,`${((Ze=e(r))==null?void 0:Ze.mappings.length)??0??""}M · ${((kn=e(r))==null?void 0:kn.feedback_rules.length)??0??""}F
            · ${e(gt)??""}/4S`),B.disabled=Se},[()=>!e(o)&&!!e(l)]),P("click",Jr,cn),P("click",Qr,()=>{var Se;return(Se=e(fe))==null?void 0:Se.click()}),P("click",_e,Ie),P("click",H,()=>e(l)&&$(e(l))),P("click",B,()=>E.saveActiveProfile()),P("click",Pn,()=>He()),P("click",_n,()=>Ge()),S(J,Ee)};X(bt,J=>{e(K)?J(sa):J(la,-1)})}V(()=>Hr=te(Mr,1,"prfl-shell svelte-1s9rvhp",null,Hr,{dragover:e(Y)})),kt("dragover",Mr,J=>{J.preventDefault(),f(Y,!0)}),kt("dragleave",Mr,J=>{J.currentTarget===J.target&&f(Y,!1)}),kt("drop",Mr,J=>{var Ee;J.preventDefault(),f(Y,!1),Ae(((Ee=J.dataTransfer)==null?void 0:Ee.files)??null)}),P("change",Ye,J=>void Ae(J.target.files)),S(a,Mr),ba()}Za(["change","click","pointerdown","pointermove","pointerup","contextmenu","keydown"]);var rb=O('<span class="header-warn-tag svelte-71v60x"> </span>'),ab=O('<div class="status-box warn svelte-71v60x"><div class="status-title svelte-71v60x"> </div> <div class="status-desc svelte-71v60x"> </div></div> <button type="button" class="flush-row-btn amber svelte-71v60x"><span>RETRY MIDI ACCESS</span> <span class="row-sub svelte-71v60x">RECONNECT</span></button>',1),sb=O('<div class="info-bar ok svelte-71v60x"><span> </span> <span class="tabular"> </span></div>'),lb=O(`<div class="empty-bar svelte-71v60x">NO USB MIDI DEVICES DETECTED — CONNECT DIGITAKT II /
                  CONTROLLERS VIA USB</div>`),ob=O('<span class="ptag cyan svelte-71v60x">DT2</span>'),ib=O('<span class="ptag svelte-71v60x">IN</span>'),ub=O('<span class="ptag svelte-71v60x">OUT</span>'),cb=O('<span class="ptag dim svelte-71v60x">OFF</span>'),db=O('<div><div class="port-meta svelte-71v60x"><span class="port-name truncate svelte-71v60x"> </span> <span class="port-tags svelte-71v60x"><!> <!> <!> <!></span></div> <button type="button"> </button></div>'),_b=O('<div class="ports-list svelte-71v60x"></div>'),fb=O('<div class="collapse-body svelte-71v60x"><div class="panel-stack svelte-71v60x"><!> <!> <!> <button type="button" class="flush-row-btn svelte-71v60x"><span>IDENTIFY DT2</span> <span class="row-sub svelte-71v60x">SYSEX ID</span></button></div></div>'),pb=O(`<div class="status-box ok svelte-71v60x">DT2 MIDI OK — USB I/O, Encoder Dest, Trig Key Dest & Mute
                    Dest verified.</div>`),mb=O("<li> </li>"),hb=O('<div class="status-box err svelte-71v60x"><div class="status-title svelte-71v60x"> </div> <ul class="issue-list svelte-71v60x"></ul> <div class="status-desc svelte-71v60x">Check Digitakt II: <strong>SETTINGS → MIDI CONFIG → PORT CONFIG</strong></div></div>'),vb=O('<div class="empty-bar svelte-71v60x">0x54 PROJECT SETTINGS NOT READ YET — TAP GET 0x54 + SYNC</div>'),gb=O('<div class="trk-cell svelte-71v60x"><span class="trk-num svelte-71v60x"> </span> <span class="trk-ch tabular svelte-71v60x"> </span></div>'),bb=O('<div class="trk-grid svelte-71v60x"></div>'),yb=O('<div class="meta-grid svelte-71v60x"><div class="meta-cell svelte-71v60x"><span class="meta-val tabular svelte-71v60x"> </span> <span class="meta-lbl svelte-71v60x">AUTO CH</span></div> <div class="meta-cell svelte-71v60x"><span class="meta-val tabular svelte-71v60x"> </span> <span class="meta-lbl svelte-71v60x">FX CH</span></div> <div class="meta-cell svelte-71v60x"><span class="meta-val svelte-71v60x"> </span> <span class="meta-lbl svelte-71v60x">OUT CH</span></div> <div class="meta-cell svelte-71v60x"><span class="meta-val svelte-71v60x"> </span> <span class="meta-lbl svelte-71v60x">USB I/O</span></div></div> <!>',1),kb=O("<!> <!>",1),wb=O('<div class="collapse-body svelte-71v60x"><div class="panel-stack svelte-71v60x"><button type="button" class="flush-row-btn accent svelte-71v60x"><span> </span> <span class="row-sub svelte-71v60x">READ DT2</span></button> <!></div></div>'),xb=O('<div class="collapse-body svelte-71v60x"><div class="panel-stack svelte-71v60x"><div class="steppers-grid svelte-71v60x"><!> <!> <!> <!> <!></div> <button type="button" role="switch"><span class="toggle-label svelte-71v60x">SYNC ON PROGRAM CHANGE</span> <span aria-hidden="true"><span class="toggle-thumb svelte-71v60x"></span></span></button></div></div>'),Sb=O('<div class="collapse-body svelte-71v60x"><div class="panel-stack svelte-71v60x"><div class="steppers-grid svelte-71v60x"><!> <!></div> <button type="button" class="flush-row-btn tap-tempo-btn svelte-71v60x"><span>TAP TEMPO</span> <span class="row-sub tabular svelte-71v60x"> </span></button> <div class="info-bar svelte-71v60x"><span> </span> <span> </span></div> <button type="button" class="flush-row-btn danger svelte-71v60x"><span>RESET ALL DATA</span> <span class="row-sub svelte-71v60x">WIPE STORAGE</span></button></div></div>'),Tb=O('<div class="settings-body svelte-71v60x"><div class="settings-stack svelte-71v60x"><section data-panel="ports"><button type="button" class="collapse-head svelte-71v60x"><span class="collapse-title svelte-71v60x">MIDI PORTS</span> <span class="collapse-right svelte-71v60x"><span> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></section> <section data-panel="dt2"><button type="button" class="collapse-head svelte-71v60x"><span class="collapse-title svelte-71v60x">DT2 CONFIG (0x54)</span> <span class="collapse-right svelte-71v60x"><span> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></section> <section data-panel="engine"><button type="button" class="collapse-head svelte-71v60x"><span class="collapse-title svelte-71v60x">ENGINE</span> <span class="collapse-right svelte-71v60x"><span class="collapse-summary tabular truncate svelte-71v60x"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></section> <section data-panel="clock"><button type="button" class="collapse-head svelte-71v60x"><span class="collapse-title svelte-71v60x">CLOCK & SYSTEM</span> <span class="collapse-right svelte-71v60x"><span class="collapse-summary tabular truncate svelte-71v60x"> </span> <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true"><path d="M1.5 1.5L6 6L10.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"></path></svg></span></button> <!></section></div></div>'),Eb=O('<div class="settings-page svelte-71v60x"><header class="subnav svelte-71v60x"><div class="subnav-primary svelte-71v60x"><div class="subnav-left svelte-71v60x"><span class="subnav-title subnav-title-pad truncate svelte-71v60x">SETTINGS</span> <!></div> <div class="subnav-actions svelte-71v60x"><button type="button" class="subnav-btn step-1 svelte-71v60x" title="Rescan USB MIDI ports">RESCAN</button> <button type="button" class="subnav-btn svc-danger svelte-71v60x" title="Send MIDI Panic / Reset router state">PANIC</button></div></div></header> <!></div>');function Mb(a,n){ga(n,!0);const r=L(()=>E.snapshot),l=L(()=>{var Oe;return(Oe=e(r))==null?void 0:Oe.config}),o=L(()=>{var Oe;return(Oe=e(r))==null?void 0:Oe.diagnostics}),d=L(()=>{var Oe;return(Oe=e(r))==null?void 0:Oe.dt2_device_info});let p=de(null),v=de(null);function g(Oe){f(p,e(p)===Oe?null:Oe,!0)}cr(()=>{const Oe=e(p),We=e(v);if(!Oe||!We)return;const sn=setTimeout(()=>{const Ge=We.querySelector(`[data-panel="${Oe}"]`);if(!Ge)return;const cn=We.getBoundingClientRect(),Ae=Ge.getBoundingClientRect();if(Ae.top<cn.top||Ae.bottom>cn.bottom){const Je=We.scrollTop+(Ae.top-cn.top);We.scrollTo({top:Math.max(0,Je),behavior:"smooth"})}},160);return()=>clearTimeout(sn)});function k(Oe){return String(Math.max(0,Math.floor(Oe))).padStart(2,"0")}const b=[{value:"0",code:"NONE",label:"None (Unassigned / Disabled)"},...Array.from({length:16},(Oe,We)=>({value:String(We+1),code:`P${k(We+1)}`,label:`Port Slot ${We+1}`}))],T=[{value:"smart",code:"SMRT",label:"Smart Sync (Active + Mapped)"},{value:"active",code:"ACTV",label:"Active Track Only"},{value:"full",code:"FULL",label:"Full Sync (All 16 Tracks)"}],q=[{value:"needed",code:"NEED",label:"Needed (When Missing)"},{value:"always",code:"ALWS",label:"Always On Boot"},{value:"off",code:"OFF",label:"Off (Manual Only)"}],j=[{value:"off",code:"OFF",label:"Off"},{value:"1/4",code:"1/4",label:"1/4 Note"},{value:"1/8",code:"1/8",label:"1/8 Note"},{value:"1/16",code:"1/16",label:"1/16 Note"}],K=[{value:"center",code:"CNTR",label:"Center (64)"},{value:"wait",code:"WAIT",label:"Wait For Sync"}],Y=[{value:"off",code:"OFF",label:"Off (Block Unmapped)"},{value:"notes",code:"NOTE",label:"Notes Only"},{value:"all",code:"ALL",label:"All Messages"}],F=[{value:"auto",code:"AUTO",label:"Auto (MIDI Clock 0xF8)"},{value:"manual",code:"MANL",label:"Manual BPM"}];function fe(Oe,We){E.openSelect({title:Oe.toUpperCase(),value:String(We??0),options:b,onSelect:sn=>{const Ge=Number(sn);E.reassignPortSlot(Oe,Ge===0?null:Ge)}})}const ie=L(()=>E.ports.filter(Oe=>Oe.slot!==null).length),D=L(()=>{var We;if(E.midiStatus==="unsupported"||E.midiStatus==="denied"||E.midiStatus==="error")return`MIDI ${E.midiStatus.toUpperCase()}`;const Oe=(We=e(r))!=null&&We.dt2_connected?"DT2 OK":"NO DT2";return`${e(ie)}/${E.ports.length} · ${Oe}`}),pe=L(()=>e(o)?e(o).issues.length>0?`${e(o).issues.length} ISSUES`:e(o).ready&&e(o).ok?"VERIFIED OK":"NOT READ":"UNKNOWN"),ke=L(()=>{var Ge,cn;if(!e(l))return"---";const Oe=((Ge=T.find(Ae=>Ae.value===e(l).sync_mode))==null?void 0:Ge.code)??e(l).sync_mode.toUpperCase(),We=e(l).sync_on_pc?"PC ON":"PC OFF",sn=((cn=Y.find(Ae=>Ae.value===e(l).passthrough))==null?void 0:cn.code)??e(l).passthrough.toUpperCase();return`${Oe} · ${We} · PT ${sn}`}),ae=L(()=>`${Math.round(E.bpm)} BPM · ${E.clockLocked?"0xF8":E.clockSource==="auto"?"AUTO":"MANL"}`);var Ie=Eb(),$=y(Ie),He=y($),he=y(He),le=h(y(he),2);{var De=Oe=>{var We=rb(),sn=ee(We);V(()=>{var Ge;return Q(sn,`${((Ge=e(o))==null?void 0:Ge.issues.length)??""} ISSUES`)}),S(Oe,We)};X(le,Oe=>{var We;(((We=e(o))==null?void 0:We.issues.length)??0)>0&&Oe(De)})}var we=h(he,2),be=y(we),Ke=h(be,2),qe=h($,2);bs(qe,{class:"settings-body-scroll",get viewport(){return e(v)},set viewport(Oe){f(v,Oe,!0)},children:(Oe,We)=>{var sn=Tb(),Ge=y(sn),cn=y(Ge);let Ae;var Je=y(cn),Z=h(y(Je),2),i=y(Z);let c;var R=ee(i,!0),N=h(i,2);let ne;var Re=h(Je,2);{var Ne=xe=>{var Qe=fb(),H=y(Qe),me=y(H);{var Fe=Tn=>{var Mn=ab(),B=yn(Mn),Pn=y(B),_n=ee(Pn),qn=h(Pn,2),ct=ee(qn,!0),Ct=h(B,2);V(zn=>{Q(_n,`WEB MIDI: ${zn??""}`),Q(ct,E.midiError||"MIDI permissions required with SysEx enabled.")},[()=>E.midiStatus.toUpperCase()]),P("click",Ct,()=>E.reconnectMidi()),S(Tn,Mn)};X(me,Tn=>{(E.midiStatus==="unsupported"||E.midiStatus==="denied"||E.midiStatus==="error")&&Tn(Fe)})}var tn=h(me,2);{var Ue=Tn=>{var Mn=sb(),B=y(Mn),Pn=ee(B,!0),_n=h(B,2),qn=ee(_n);V(()=>{Q(Pn,e(d).name??"DIGITAKT II"),Q(qn,`OS ${e(d).os??"?"??""}${e(d).build?` (${e(d).build})`:""}`)}),S(Tn,Mn)};X(tn,Tn=>{var Mn,B;((Mn=e(d))!=null&&Mn.name||(B=e(d))!=null&&B.os)&&Tn(Ue)})}var Hn=h(tn,2);{var Nn=Tn=>{var Mn=lb();S(Tn,Mn)},Gn=Tn=>{var Mn=_b();vt(Mn,21,()=>E.ports,B=>B.name,(B,Pn)=>{var _n=db();let qn;var ct=y(_n),Ct=y(ct),zn=ee(Ct,!0),en=h(Ct,2),Se=y(en);{var Ze=rn=>{var vn=ob();S(rn,vn)};X(Se,rn=>{e(Pn).isDt2&&rn(Ze)})}var kn=h(Se,2);{var Kn=rn=>{var vn=ib();S(rn,vn)};X(kn,rn=>{e(Pn).inputId&&rn(Kn)})}var at=h(kn,2);{var Wn=rn=>{var vn=ub();S(rn,vn)};X(at,rn=>{e(Pn).outputId&&rn(Wn)})}var Xn=h(at,2);{var In=rn=>{var vn=cb();S(rn,vn)};X(Xn,rn=>{e(Pn).slot===null&&rn(In)})}var xn=h(ct,2);let An;var st=ee(xn,!0);V(rn=>{qn=te(_n,1,"port-row svelte-71v60x",null,qn,{unassigned:e(Pn).slot===null}),Q(zn,e(Pn).name),An=te(xn,1,"slot-pick-btn tabular svelte-71v60x",null,An,{"is-none":e(Pn).slot===null}),ce(xn,"aria-label",`Port slot for ${e(Pn).name??""}`),Q(st,rn)},[()=>e(Pn).slot===null?"NONE":`P${k(e(Pn).slot)}`]),P("click",xn,()=>fe(e(Pn).name,e(Pn).slot)),S(B,_n)}),S(Tn,Mn)};X(Hn,Tn=>{E.ports.length===0?Tn(Nn):Tn(Gn,-1)})}var ln=h(Hn,2);V(()=>{var Tn;return ln.disabled=!((Tn=e(r))!=null&&Tn.dt2_connected)}),P("click",ln,()=>E.requestIdentify()),Vr(3,Qe,()=>ha,()=>({duration:140})),S(xe,Qe)};X(Re,xe=>{e(p)==="ports"&&xe(Ne)})}var Le=h(cn,2);let oe;var ge=y(Le),Be=h(y(ge),2),ye=y(Be);let z;var ve=ee(ye,!0),Te=h(ye,2);let hn;var dn=h(ge,2);{var Zn=xe=>{var Qe=wb(),H=y(Qe),me=y(H),Fe=y(me),tn=ee(Fe,!0),Ue=h(me,2);{var Hn=Nn=>{var Gn=kb(),ln=yn(Gn);{var Tn=qn=>{var ct=pb();S(qn,ct)},Mn=qn=>{var ct=hb(),Ct=y(ct),zn=ee(Ct),en=h(Ct,2);vt(en,21,()=>e(o).issues,ur,(Se,Ze)=>{var kn=mb(),Kn=ee(kn,!0);V(()=>Q(Kn,e(Ze))),S(Se,kn)}),V(()=>Q(zn,`DT2 MIDI CONFIG ISSUES (${e(o).issues.length??""})`)),S(qn,ct)},B=qn=>{var ct=vb();S(qn,ct)};X(ln,qn=>{e(o).ready&&e(o).ok?qn(Tn):e(o).issues.length>0?qn(Mn,1):e(o).ready||qn(B,2)})}var Pn=h(ln,2);{var _n=qn=>{var ct=yb(),Ct=yn(ct),zn=y(Ct),en=y(zn),Se=ee(en,!0),Ze=h(zn,2),kn=y(Ze),Kn=ee(kn,!0),at=h(Ze,2),Wn=y(at),Xn=ee(Wn,!0),In=h(at,2),xn=y(In),An=ee(xn,!0),st=h(Ct,2);{var rn=vn=>{var et=bb();vt(et,21,()=>e(l).track_channels,ur,(gn,Jn,nr)=>{var yt=gb(),fn=y(yt),Rn=ee(fn),Ln=h(fn,2),lt=ee(Ln,!0);V((tr,Ft)=>{Q(Rn,`T${tr??""}`),Q(lt,Ft)},[()=>k(nr+1),()=>e(Jn)>0?k(e(Jn)):"--"]),S(gn,yt)}),S(vn,et)};X(st,vn=>{var et;(et=e(l))!=null&&et.track_channels&&vn(rn)})}V((vn,et,gn,Jn)=>{Q(Se,vn),Q(Kn,et),Q(Xn,gn),Q(An,Jn)},[()=>{var vn;return(vn=e(l))!=null&&vn.auto_channel?k(e(l).auto_channel):"--"},()=>{var vn;return(vn=e(l))!=null&&vn.fx_channel?k(e(l).fx_channel):"--"},()=>{var vn;return(((vn=e(o).port_config)==null?void 0:vn.output_ch)??"--").toUpperCase()},()=>{var vn;return(((vn=e(o).port_config)==null?void 0:vn.output_to)??"--").toUpperCase()}]),S(qn,ct)};X(Pn,qn=>{(e(o).port_config||e(l))&&qn(_n)})}S(Nn,Gn)};X(Ue,Nn=>{e(o)&&Nn(Hn)})}V(()=>{var Nn,Gn;me.disabled=!((Nn=e(r))!=null&&Nn.dt2_connected),Q(tn,(Gn=e(r))!=null&&Gn.sync.reading_settings?"READING 0x54...":"GET 0x54 + SYNC")}),P("click",me,()=>E.requestSettings(!0)),Vr(3,Qe,()=>ha,()=>({duration:140})),S(xe,Qe)};X(dn,xe=>{e(p)==="dt2"&&xe(Zn)})}var xt=h(Le,2);let yr;var St=y(xt),gt=h(y(St),2),Mr=y(gt),Hr=ee(Mr,!0),Ye=h(Mr,2);let bt;var sa=h(St,2);{var la=xe=>{var Qe=xb(),H=y(Qe),me=y(H),Fe=y(me);or(Fe,{label:"SYNC MODE",get value(){return e(l).sync_mode},get options(){return T},onchange:B=>E.updateConfig({sync_mode:B})});var tn=h(Fe,2);or(tn,{label:"BOOT SYNC",get value(){return e(l).startup_sync},get options(){return q},onchange:B=>E.updateConfig({startup_sync:B})});var Ue=h(tn,2);or(Ue,{label:"TRK POLL",get value(){return e(l).active_track_poll},get options(){return j},onchange:B=>E.updateConfig({active_track_poll:B})});var Hn=h(Ue,2);or(Hn,{label:"REL INIT",get value(){return e(l).rel_fallback},get options(){return K},onchange:B=>E.updateConfig({rel_fallback:B})});var Nn=h(Hn,2);or(Nn,{label:"PASSTHRU",get value(){return e(l).passthrough},get options(){return Y},onchange:B=>E.updateConfig({passthrough:B})});var Gn=h(me,2);let ln;var Tn=h(y(Gn),2);let Mn;V(()=>{ce(Gn,"aria-checked",e(l).sync_on_pc),ln=te(Gn,1,"toggle-row svelte-71v60x",null,ln,{on:e(l).sync_on_pc}),Mn=te(Tn,1,"toggle-track svelte-71v60x",null,Mn,{on:e(l).sync_on_pc})}),P("click",Gn,()=>E.updateConfig({sync_on_pc:!e(l).sync_on_pc})),Vr(3,Qe,()=>ha,()=>({duration:140})),S(xe,Qe)};X(sa,xe=>{e(p)==="engine"&&e(l)&&xe(la)})}var J=h(xt,2);let Ee;var ft=y(J),Yt=h(y(ft),2),dr=y(Yt),Lt=ee(dr,!0),Kr=h(dr,2);let Jr;var Qr=h(ft,2);{var _e=xe=>{var Qe=Sb(),H=y(Qe),me=y(H),Fe=y(me);or(Fe,{label:"CLOCK SRC",get value(){return E.clockSource},get options(){return F},onchange:_n=>E.setClockSource(_n)});var tn=h(Fe,2);{let _n=L(()=>Math.round(E.bpm));pa(tn,{label:"BPM",get value(){return e(_n)},min:40,max:240,digits:3,onchange:qn=>{E.setClockSource("manual"),E.setManualBpm(qn)}})}var Ue=h(me,2),Hn=h(y(Ue),2),Nn=ee(Hn),Gn=h(Ue,2),ln=y(Gn),Tn=ee(ln),Mn=h(ln,2),B=ee(Mn),Pn=h(Gn,2);V((_n,qn)=>{Q(Nn,`${_n??""} BPM`),Q(Tn,`WAKE LOCK: ${E.wakeLockActive?"ACTIVE":"OFF"}`),Q(B,`SYNC FSM: ${qn??""}`)},[()=>E.bpm.toFixed(1),()=>{var _n;return(((_n=e(r))==null?void 0:_n.sync.fsm)??"IDLE").toUpperCase()}]),P("click",Ue,()=>E.tapTempo()),P("click",Pn,()=>E.askConfirm({title:"RESET ALL APP DATA?",message:"This will permanently delete all saved profiles, settings, MIDI port bindings, and the current session, then reload the app.",confirmLabel:"WIPE ALL",danger:!0,onConfirm:()=>E.resetAllAppData()})),Vr(3,Qe,()=>ha,()=>({duration:140})),S(xe,Qe)};X(Qr,xe=>{e(p)==="clock"&&xe(_e)})}V(xe=>{var Qe;Ae=te(cn,1,"collapse-group svelte-71v60x",null,Ae,{open:e(p)==="ports"}),ce(Je,"aria-expanded",e(p)==="ports"),c=te(i,1,"collapse-summary tabular truncate svelte-71v60x",null,c,{"is-warn":E.midiStatus==="denied"||E.midiStatus==="unsupported"||E.midiStatus==="error"}),Q(R,e(D)),ne=te(N,0,"collapse-chevron svelte-71v60x",null,ne,{open:e(p)==="ports"}),oe=te(Le,1,"collapse-group svelte-71v60x",null,oe,{open:e(p)==="dt2"}),ce(ge,"aria-expanded",e(p)==="dt2"),z=te(ye,1,"collapse-summary tabular truncate svelte-71v60x",null,z,{"is-ok":xe,"is-warn":(((Qe=e(o))==null?void 0:Qe.issues.length)??0)>0}),Q(ve,e(pe)),hn=te(Te,0,"collapse-chevron svelte-71v60x",null,hn,{open:e(p)==="dt2"}),yr=te(xt,1,"collapse-group svelte-71v60x",null,yr,{open:e(p)==="engine"}),St.disabled=!e(l),ce(St,"aria-expanded",e(p)==="engine"),Q(Hr,e(ke)),bt=te(Ye,0,"collapse-chevron svelte-71v60x",null,bt,{open:e(p)==="engine"}),Ee=te(J,1,"collapse-group svelte-71v60x",null,Ee,{open:e(p)==="clock"}),ce(ft,"aria-expanded",e(p)==="clock"),Q(Lt,e(ae)),Jr=te(Kr,0,"collapse-chevron svelte-71v60x",null,Jr,{open:e(p)==="clock"})},[()=>{var xe,Qe;return!!((xe=e(o))!=null&&xe.ready&&((Qe=e(o))!=null&&Qe.ok))}]),P("click",Je,()=>g("ports")),P("click",ge,()=>g("dt2")),P("click",St,()=>g("engine")),P("click",ft,()=>g("clock")),S(Oe,sn)},$$slots:{default:!0}}),P("click",be,()=>E.reconnectMidi()),P("click",Ke,()=>E.panicReset()),S(a,Ie),ba()}Za(["click"]);var Ab=O('<span class="dirty-mark svelte-1n46o8q">*</span>'),Rb=O('<span class="diag-badge svelte-1n46o8q"> </span>'),Lb=O('<span class="dt2-dot svelte-1n46o8q" title="Digitakt II not connected"></span>'),Cb=O('<div class="boot-state err svelte-1n46o8q"><div class="boot-title svelte-1n46o8q">ENGINE BOOT ERROR</div> <p> </p></div>'),Ob=O('<div class="boot-state svelte-1n46o8q"><div class="boot-title svelte-1n46o8q">LOADING GREIPR WASM CORE...</div></div>'),Nb=O('<button type="button"><span class="bottom-btn-lbl svelte-1n46o8q"> </span></button>'),Pb=O('<div class="bottom-dock svelte-1n46o8q"><nav class="bottom-bar svelte-1n46o8q" aria-label="Primary navigation"></nav></div>'),Ib=O('<button type="button" aria-label="Dismiss notification"><span class="toast-text truncate svelte-1n46o8q" role="status" aria-live="polite"> </span></button>'),Fb=O('<div class="app-shell svelte-1n46o8q"><header class="topbar svelte-1n46o8q"><button type="button" title="Manage profiles"><span class="profiles-btn-title svelte-1n46o8q">PROFILES</span> <span class="profiles-btn-sub truncate svelte-1n46o8q"> <!></span></button> <div class="topbar-actions svelte-1n46o8q"><button type="button" title="Read-only SysEx sync from Digitakt II"> </button> <!> <button type="button" aria-label="Settings and Diagnostics"><span>STNG</span> <!></button></div></header> <div class="body-stage svelte-1n46o8q"><main class="screen-stage svelte-1n46o8q"><!></main> <!> <!> <!> <!></div> <!> <!></div>');function Db(a,n){ga(n,!0);const r=[{id:"CTRL",label:"CNTR",theme:"cntr"},{id:"FBCK",label:"FDBK",theme:"fdbk"},{id:"LIVE",label:"LIVE",theme:"live"}],l=L(()=>E.snapshot),o=L(()=>{var oe;return((oe=e(l))==null?void 0:oe.config.armed)??!0}),d=L(()=>{var oe,ge;return((ge=(oe=e(l))==null?void 0:oe.diagnostics.issues)==null?void 0:ge.length)??0}),p=L(()=>!E.settingsOpen&&E.activeTab==="PRFL"),v=L(()=>E.settingsOpen?"neutral":E.activeTab==="CTRL"?"cntr":E.activeTab==="FBCK"?"fdbk":E.activeTab==="LIVE"?"live":"neutral");let g=de(Ir(typeof window<"u"?window.matchMedia("(orientation: landscape)").matches:!1));const k=L(()=>e(g)||!E.hideBottomBar||E.settingsOpen);function b(oe){var Be,ye;const ge=(Be=oe.target)==null?void 0:Be.tagName;if(!(ge==="INPUT"||ge==="TEXTAREA"||ge==="SELECT")){if(oe.key==="Escape"){E.confirmDialog?E.closeConfirm():E.numpad?E.closeNumpad():E.selectPicker?E.closeSelect():(ye=e(l))!=null&&ye.learn.active?E.stopLearn():E.settingsOpen&&E.toggleSettings();return}if((oe.metaKey||oe.ctrlKey)&&oe.key.toLowerCase()==="s"){oe.preventDefault(),E.saveActiveProfile();return}!oe.metaKey&&!oe.ctrlKey&&!oe.altKey&&e(k)&&(oe.key==="1"?E.setTab("CTRL"):oe.key==="2"?E.setTab("FBCK"):oe.key==="3"?E.setTab("LIVE"):oe.key==="4"&&E.setTab("PRFL"))}}Vs(()=>{E.init(),window.addEventListener("keydown",b);const oe=window.matchMedia("(orientation: landscape)"),ge=()=>{f(g,oe.matches,!0)};return ge(),oe.addEventListener("change",ge),()=>{oe.removeEventListener("change",ge)}}),Hs(()=>{window.removeEventListener("keydown",b)});var T=Fb(),q=y(T),j=y(q);let K;var Y=h(y(j),2),F=y(Y),fe=h(F);{var ie=oe=>{var ge=Ab();S(oe,ge)};X(fe,oe=>{var ge;(ge=e(l))!=null&&ge.dirty&&oe(ie)})}var D=h(j,2),pe=y(D);let ke;var ae=ee(pe,!0),Ie=h(pe,2);{let oe=L(()=>e(o)?"is-armed":"is-safe");ji(Ie,{get class(){return`top-action arm-btn ${e(oe)??""}`},holdMs:800,onTrigger:()=>E.setArmed(!e(o)),onTap:()=>E.showToast("Hold to toggle ARMD / SAFE","info",1400),title:"Hold to switch ARMD / SAFE",children:(ge,Be)=>{var ye=po();V(()=>Q(ye,e(o)?"ARMD":"SAFE")),S(ge,ye)},$$slots:{default:!0}})}var $=h(Ie,2);let He;var he=h(y($),2);{var le=oe=>{var ge=Rb(),Be=ee(ge,!0);V(()=>Q(Be,e(d))),S(oe,ge)},De=oe=>{var ge=Lb();S(oe,ge)};X(he,oe=>{var ge;e(d)>0?oe(le):(ge=e(l))!=null&&ge.dt2_connected||oe(De,1)})}var we=h(q,2),be=y(we),Ke=y(be);{var qe=oe=>{var ge=Cb(),Be=h(y(ge),2),ye=ee(Be,!0);V(()=>Q(ye,E.bootError)),S(oe,ge)},Oe=oe=>{var ge=Ob();S(oe,ge)},We=oe=>{Mb(oe,{})},sn=oe=>{ph(oe,{})},Ge=oe=>{Dv(oe,{})},cn=oe=>{Rg(oe,{})},Ae=oe=>{tb(oe,{})};X(Ke,oe=>{E.bootError?oe(qe):E.ready?E.settingsOpen?oe(We,2):E.activeTab==="LIVE"?oe(sn,3):E.activeTab==="CTRL"?oe(Ge,4):E.activeTab==="FBCK"?oe(cn,5):E.activeTab==="PRFL"&&oe(Ae,6):oe(Oe,1)})}var Je=h(be,2);{var Z=oe=>{var ge=Pb(),Be=y(ge);vt(Be,21,()=>r,ur,(ye,z)=>{var ve=Nb();let Te;var hn=y(ve),dn=ee(hn,!0);V(()=>{Te=te(ve,1,`bottom-btn tab-${e(z).theme??""}`,"svelte-1n46o8q",Te,{active:!E.settingsOpen&&E.activeTab===e(z).id}),Q(dn,e(z).label)}),P("click",ve,()=>E.setTab(e(z).id)),S(ye,ve)}),S(oe,ge)};X(Je,oe=>{e(k)&&oe(Z)})}var i=h(Je,2);{var c=oe=>{var ge=Ib(),Be=y(ge),ye=ee(Be,!0);V(()=>{te(ge,1,`toast-overlay ${E.toast.tone??""}`,"svelte-1n46o8q"),Q(ye,E.toast.text)}),P("click",ge,()=>E.dismissToast()),Vr(3,ge,()=>xu,()=>({y:64,duration:210,opacity:1,easing:qd})),S(oe,ge)};X(i,oe=>{E.toast&&oe(c)})}var R=h(i,2);{var N=oe=>{Mm(oe,{get title(){return E.numpad.title},get value(){return E.numpad.value},get min(){return E.numpad.min},get max(){return E.numpad.max},get digits(){return E.numpad.digits},get guidedParam(){return E.numpad.guidedParam},get formatValue(){return E.numpad.formatValue},onConfirm:ge=>{var ye;const Be=(ye=E.numpad)==null?void 0:ye.onConfirm;E.closeNumpad(),Be==null||Be(ge)},onCancel:()=>E.closeNumpad()})};X(R,oe=>{E.numpad&&oe(N)})}var ne=h(R,2);{var Re=oe=>{Cm(oe,{get title(){return E.selectPicker.title},get value(){return E.selectPicker.value},get options(){return E.selectPicker.options},onSelect:ge=>{var ye;const Be=(ye=E.selectPicker)==null?void 0:ye.onSelect;E.closeSelect(),Be==null||Be(ge)},onCancel:()=>E.closeSelect()})};X(ne,oe=>{E.selectPicker&&oe(Re)})}var Ne=h(we,2);lm(Ne,{});var Le=h(Ne,2);{let oe=L(()=>{var Be;return((Be=e(l))==null?void 0:Be.sync.active)??!1}),ge=L(()=>{var Be;return((Be=e(l))==null?void 0:Be.sync.status)??""});im(Le,{get active(){return e(oe)},get status(){return e(ge)}})}V(oe=>{var ge,Be;ce(T,"data-section",e(v)),K=te(j,1,"profiles-top-btn svelte-1n46o8q",null,K,{"active-prfl":e(p)}),Q(F,oe),ke=te(pe,1,"top-action sync-btn svelte-1n46o8q",null,ke,{"is-syncing":(ge=e(l))==null?void 0:ge.sync.active}),Q(ae,(Be=e(l))!=null&&Be.sync.active?"SYNC...":"SYNC"),He=te($,1,"top-action stng-btn svelte-1n46o8q",null,He,{"active-stng":E.settingsOpen,"has-warn":!E.settingsOpen&&(e(d)>0||E.midiStatus==="unsupported"||E.midiStatus==="denied")})},[()=>{var oe;return(((oe=e(l))==null?void 0:oe.config.active_profile)??"UNTITLED").toUpperCase()}]),P("click",j,()=>E.setTab("PRFL")),P("click",pe,()=>E.requestSync()),P("click",$,()=>E.toggleSettings()),S(a,T),ba()}Za(["click"]);Jf(Db,{target:document.getElementById("app")});const qb=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));
